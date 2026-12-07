// Looks up a just-booked Calendly demo so demo-booked.html can show the Google Meet link
// and the reschedule / cancel links. Calendly's redirect does not pass those, only the API has them.
// Needs a Calendly personal access token in the Vercel env var CALENDLY_TOKEN.
// Only answers when the invitee_uuid from Calendly's redirect matches, so nobody can look up other bookings.
const API = 'https://api.calendly.com';

async function cal(path, token) {
  const r = await fetch(path.startsWith('http') ? path : API + path, { headers: { Authorization: 'Bearer ' + token } });
  if (!r.ok) throw new Error('calendly ' + r.status + ' on ' + (path.startsWith('http') ? 'invitees' : path.split('?')[0]));
  return r.json();
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const token = String(process.env.CALENDLY_TOKEN || '').trim().replace(/^Bearer\s+/i, '');
  if (!token) return res.status(200).json({ ok: false, reason: 'not_configured' });
  const q = req.query || {};
  const uuid = String(q.invitee_uuid || '').trim();
  const email = String(q.email || '').trim();
  const start = Date.parse(String(q.start || ''));
  if (!/^[A-Za-z0-9-]{8,64}$/.test(uuid) || !email || isNaN(start)) return res.status(400).json({ ok: false, reason: 'bad_request' });
  try {
    const me = (await cal('/users/me', token)).resource;
    const range = '&invitee_email=' + encodeURIComponent(email) + '&status=active'
      + '&min_start_time=' + encodeURIComponent(new Date(start - 60000).toISOString())
      + '&max_start_time=' + encodeURIComponent(new Date(start + 60000).toISOString());
    let events = (await cal('/scheduled_events?user=' + encodeURIComponent(me.uri) + range, token)).collection || [];
    if (!events.length && me.current_organization) {
      try { events = (await cal('/scheduled_events?organization=' + encodeURIComponent(me.current_organization) + range, token)).collection || []; } catch (e) {}
    }
    for (const ev of events) {
      const invitees = (await cal(ev.uri + '/invitees?email=' + encodeURIComponent(email), token)).collection || [];
      const inv = invitees.find(i => String(i.uri || '').endsWith('/' + uuid));
      if (!inv) continue;
      const loc = ev.location || {};
      return res.status(200).json({
        ok: true,
        name: ev.name || '',
        start: ev.start_time, end: ev.end_time,
        location_type: loc.type || '',
        join_url: loc.join_url || (/^https?:\/\//.test(loc.location || '') ? loc.location : ''),
        reschedule_url: inv.reschedule_url || '',
        cancel_url: inv.cancel_url || '',
      });
    }
    return res.status(200).json({ ok: false, reason: 'not_found' });
  } catch (e) {
    return res.status(200).json({ ok: false, reason: 'error', detail: String(e && e.message || e).slice(0, 80) });
  }
};
