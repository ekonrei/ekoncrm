"""Shared head, nav and footer for every EKON CRM page."""
import html as _h

SITE = 'https://ekoncrm.com'
DEMO = 'https://calendly.com/ekonrei/ekoncrm'
V = '20261204d'  # bump to refresh cached css/js

ARR = '<svg class="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'

NAV = [('index.html#platform', 'Platform'), ('index.html#send-blast', 'Send Blast'), ('index.html#results', 'Results'),
       ('index.html#connect-ai', 'Connect AI'), ('plans.html', 'Pricing'), ('learn.html', 'Learn'), ('affiliate.html', 'Affiliates')]

def head(name, meta):
    title = _h.escape(meta['title'], quote=True)
    desc = _h.escape(meta.get('desc', ''), quote=True)
    canon = meta.get('canonical') or (SITE + '/' + ('' if name == 'index.html' else name))
    og_title = _h.escape(meta.get('og_title', meta['title']), quote=True)
    og_desc = _h.escape(meta.get('og_desc', meta.get('desc', '')), quote=True)
    og_img = meta.get('og_image', SITE + '/img/og-ekon.jpg')
    robots = '<meta name="robots" content="noindex">\n' if meta.get('noindex') else ''
    extra = meta.get('head', '')
    conv = ''
    if meta.get('gtag', True):
        conv = '''<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=AW-18386871033"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'AW-18386871033');
  /* Conversion tracking. Paste the label from Google Ads > Goals > Conversions (the part after "AW-18386871033/") to count these as conversions. */
  window.EKON_CONV={demoClick:'',demoBooked:''};
  window.ekonConv=function(name,params){try{gtag('event',name,params||{});var l=EKON_CONV[name==='book_demo_click'?'demoClick':name==='demo_booked'?'demoBooked':''];if(l)gtag('event','conversion',{send_to:'AW-18386871033/'+l});}catch(e){}};
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href*="calendly.com"]');if(a)ekonConv('book_demo_click',{page_path:location.pathname,link_text:(a.textContent||'').trim().slice(0,60)});},true);
</script>

<!-- Rewardful affiliate tracking -->
<script>(function(w,r){w._rwq=r;w[r]=w[r]||function(){(w[r].q=w[r].q||[]).push(arguments)}})(window,'rewardful');</script>
<script async src="https://r.wdfl.co/rw.js" data-rewardful="f3e0b3"></script>
'''
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
{conv}
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<script>document.documentElement.className='js';</script>
<title>{title}</title>
<meta name="description" content="{desc}">
{robots}<meta property="og:title" content="{og_title}">
<meta property="og:description" content="{og_desc}">
<meta property="og:type" content="website">
<meta property="og:url" content="{canon}">
<meta property="og:site_name" content="EKON CRM">
<meta property="og:image" content="{og_img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="{og_img}">
<link rel="canonical" href="{canon}">
<link rel="icon" type="image/x-icon" href="favicon.ico">
<link rel="apple-touch-icon" href="img/ekon-logo-192.png">
<meta name="theme-color" content="#04060B">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@1&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/ekon.css?v={V}">
{extra}</head>
'''

def nav(name):
    links = ''.join(f'<a href="{h}">{t}</a>' for h, t in NAV)
    sheet = ''.join(f'<a class="s-l" style="--i:{i}" href="{h}">{t}<span>0{i+1}</span></a>' for i, (h, t) in enumerate(NAV))
    return f'''<header class="nav" id="nav">
  <div class="nav-in">
    <a class="brand" href="index.html" aria-label="EKON CRM home"><img src="img/ekon-logo.webp" width="32" height="32" alt=""><span>EKON <i>CRM</i></span></a>
    <nav class="nav-links" aria-label="Main">{links}</nav>
    <div class="nav-cta">
      <a class="btn btn-s btn-sm hide-m" href="checkout.html">Start EKON CRM</a>
      <a class="btn btn-p btn-sm" href="{DEMO}" target="_blank" rel="noopener">Book a demo {ARR}</a>
      <button type="button" class="burger" aria-label="Menu" aria-expanded="false"><span><i></i><i></i><i></i></span></button>
    </div>
  </div>
</header>
<div class="sheet" id="sheet">
  {sheet}
  <div class="s-sub"><a href="compare.html">Compare</a><a href="scripts.html">Free text scripts</a><a href="markets.html">Markets</a><a href="https://discord.gg/GQHkDfzHP2" target="_blank" rel="noopener">Discord</a><a href="privacy.html">Privacy</a><a href="terms.html">Terms</a></div>
  <a class="btn btn-p btn-lg" href="{DEMO}" target="_blank" rel="noopener">Book a demo {ARR}</a>
</div>
'''

def footer(meta):
    mbar = '' if meta.get('no_mbar') else f'''<div class="mbar"><a class="btn btn-s" href="plans.html">Pricing</a><a class="btn btn-p" href="{DEMO}" target="_blank" rel="noopener">Book a demo</a></div>
'''
    return f'''<footer class="foot">
  <div class="wrap">
    <div class="foot-g">
      <div>
        <a class="brand" href="index.html"><img src="img/ekon-logo.webp" width="32" height="32" alt=""><span>EKON <i>CRM</i></span></a>
        <p>The operating system for wholesale real estate: marketing, acquisitions, dispositions, team management and AI, built for you.</p>
      </div>
      <div><h4>Product</h4><ul>
        <li><a href="index.html#platform">Platform</a></li>
        <li><a href="index.html#send-blast">Send Blast</a></li>
        <li><a href="index.html#connect-ai">Connect AI</a></li>
        <li><a href="plans.html">Pricing</a></li>
        <li><a href="plans.html#compare">Compare plans</a></li>
      </ul></div>
      <div><h4>Company</h4><ul>
        <li><a href="affiliate.html">Affiliates</a></li>
        <li><a href="https://discord.gg/GQHkDfzHP2" target="_blank" rel="noopener">Discord</a></li>
        <li><a href="mailto:support@ekoncrm.com">support@ekoncrm.com</a></li>
        <li><a href="{DEMO}" target="_blank" rel="noopener">Book a demo</a></li>
      </ul></div>
      <div><h4>Resources</h4><ul>
        <li><a href="compare.html">Compare EKON</a></li>
        <li><a href="learn.html">Video lessons</a></li>
        <li><a href="scripts.html">Free text scripts</a></li>
        <li><a href="markets.html">Markets</a></li>
      </ul></div>
      <div><h4>Legal</h4><ul>
        <li><a href="privacy.html">Privacy</a></li>
        <li><a href="terms.html">Terms</a></li>
      </ul></div>
    </div>
    <div class="foot-b"><span>© 2026 EKON Software LLC. All rights reserved.</span><span>Built on GoHighLevel · Built for real estate wholesalers.</span></div>
  </div>
  <div class="foot-mark" aria-hidden="true">EKON</div>
</footer>
{mbar}<script src="assets/ekon.js?v={V}" defer></script>
'''

def page(name, meta, body):
    body = body.replace('{{DEMO}}', DEMO).replace('{{ARR}}', ARR)
    if meta.get('bare'):
        return head(name, meta) + '<body>\n' + body.strip() + '\n' + meta.get('tail', '') + '</body>\n</html>\n'
    return head(name, meta) + '<body>\n' + nav(name) + '<main>\n' + body.strip() + '\n</main>\n' + footer(meta) + (meta.get('tail', '')) + '</body>\n</html>\n'


# ---------------------------------------------------------------- markets + city pages
import json as _json, pathlib as _pl
_CK = '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><symbol id="i-check" viewBox="0 0 16 16"><path d="M3.5 8.4l3 3 6-6.4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol></svg>\n'

def _join(codes):
    c = [x.strip() for x in codes.split('·')]
    return c[0] if len(c) == 1 else ', '.join(c[:-1]) + ' and ' + c[-1]

def _city(c, allc):
    city, st, state, tz, codes = c['city'], c['st'], c['state'], c['tz'], c['codes']
    cj = _join(codes)
    plural = 'code' if '·' not in codes else 'codes'
    faq = [
        (f'Does EKON CRM work for wholesaling in {city}?', f'Yes. EKON CRM is built for wholesalers in any US market, including {city}, {state}. Your pipelines, Send Blast and buyer lists are set up for how you work your {city} leads.'),
        (f'Can I text {city} sellers from local numbers?', f'Yes. You can add local numbers in the {cj} area {plural}, and Send Blast rotates them so no single number carries the whole blast.'),
        ('What time will my texts go out?', f"Send Blast sends inside each contact's own local hours. For most {city} sellers that is {tz}."),
        ('How much does it cost?', 'EKON CRM is $125 a month with no setup fee, month-to-month. Texts and calls are billed as you use them, and email is included.'),
    ]
    ld = _json.dumps({'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [
        {'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in faq]})
    qa = ''.join(f'<div class="qa"><button type="button" aria-expanded="false">{_h.escape(q)}<i></i></button><div class="qa-a"><div><p>{_h.escape(a)}</p></div></div></div>' for q, a in faq)
    feats = [
        (f'Send Blast for {city} lists', f'Upload your {city} absentee, vacant or probate list. Send Blast cleans it, rotates your numbers and pauses before your opt-out rate gets your account restricted.'),
        (f'Texts land in {tz} hours', f'Every seller is texted inside their own local hours, so a homeowner in {city} is not getting a text at 7 AM or 10 PM.'),
        ('Local numbers', f'Use local numbers with {cj} area {plural} so your texts and calls look like they come from {city}, not across the country.'),
        ('Pipelines built for wholesaling', 'Positive Replies, Acquisitions, Follow Up, contracts and Dispositions are set up for you on day one.'),
        (f'Buyer Blast to {city} buyers', 'Keep your cash buyers tagged by area and price range, and blast a new contract to the right ones by SMS and email.'),
        ('Connect your own AI', 'Connect Muse, Claude or Grok to write notes, run follow up and keep every lead moving.'),
    ]
    fc = ''.join(f'<div class="card spot pad" data-rv style="--d:{i%3}"><h3 class="h3" style="font-size:19px">{t}</h3><p class="muted" style="margin-top:8px;font-size:14.5px">{p}</p></div>' for i, (t, p) in enumerate(feats))
    others = ''.join(f'<a href="wholesale-crm-{o["slug"]}.html"{" aria-current=\"page\"" if o["slug"]==c["slug"] else ""}>{o["city"]}, {o["st"]}</a>' for o in allc)
    body = _CK + f'''<section class="phero center">
  <div class="aura"></div>
  <div class="wrap center">
    <span class="eyebrow" data-rv>{city}, {st}</span>
    <h1 class="h1" data-rv style="--d:1">The wholesale CRM for <em>{city} investors.</em></h1>
    <p class="lede" data-rv style="--d:2">Text {city} sellers from local numbers in their own hours, work every positive reply and blast deals to your {city} buyers, all from one system that is built for you.</p>
    <div class="btn-row" data-rv style="--d:3"><a class="btn btn-p btn-lg" href="{{{{DEMO}}}}" target="_blank" rel="noopener">Book a demo {{{{ARR}}}}</a><a class="btn btn-s btn-lg" href="plans.html">See pricing</a></div>
  </div>
</section>
<section class="strip">
  <div class="wrap strip-in" style="grid-template-columns:repeat(3,1fr)">
    <div data-rv><b>{codes}</b><span>{city} area {plural}</span></div>
    <div data-rv style="--d:1"><b>{tz}</b><span>Texts go out in {city} local hours</span></div>
    <div data-rv style="--d:2"><b>$125/mo</b><span>Everything included, no setup fee</span></div>
  </div>
</section>
<section class="sec">
  <div class="wrap">
    <div class="head center"><span class="eyebrow" data-rv>Built for {city}</span><h2 class="h2" data-rv style="--d:1">Everything you need to wholesale <em>in {city}.</em></h2><p class="lede" data-rv style="--d:2">{_h.escape(c["para"])}</p></div>
    <div class="g3">{fc}</div>
  </div>
</section>
<section class="sec" style="padding-top:0">
  <div class="wrap">
    <div class="head center"><span class="eyebrow" data-rv>Questions</span><h2 class="h2" data-rv style="--d:1">{city} wholesalers <em>ask us.</em></h2></div>
    <div class="faq" data-rv>{qa}</div>
  </div>
</section>
<section class="sec-sm" style="padding-top:0">
  <div class="wrap">
    <div class="cta" data-rv="scale">
      <span class="eyebrow">{city}, {st}</span>
      <h2 class="h2">Start wholesaling {city} <em>from one system.</em></h2>
      <p class="lede">$125 a month, no setup fee. We build it, register your texting and train your team.</p>
      <div class="btn-row"><a class="btn btn-w btn-lg" href="{{{{DEMO}}}}" target="_blank" rel="noopener">Book a demo {{{{ARR}}}}</a><a class="btn btn-s btn-lg" href="checkout.html">Start EKON CRM</a></div>
    </div>
    <p class="eyebrow" style="display:flex;justify-content:center;margin:48px 0 18px">Other markets</p>
    <div class="pills">{others}</div>
  </div>
</section>
'''
    meta = {'title': f'Wholesale Real Estate CRM for {city}, {st} Investors | EKON CRM', 'desc': c['desc'],
            'head': f'<script type="application/ld+json">{ld}</script>\n'}
    return meta, body

def _markets(root, only):
    allc = _json.loads((_pl.Path(__file__).parent / 'cities.json').read_text())
    done = []
    for c in allc:
        name = f'wholesale-crm-{c["slug"]}.html'
        if only and name not in only: continue
        meta, body = _city(c, allc)
        (root / name).write_text(page(name, meta, body)); done.append(name)
    name = 'markets.html'
    if not only or name in only:
        cards = ''.join(f'<a class="card spot mkt" href="wholesale-crm-{c["slug"]}.html" data-rv style="--d:{i%3}"><h3>{c["city"]}, {c["st"]} {ARR}</h3><span class="mono">{c["codes"]}</span><span class="z">{c["tz"]}</span></a>' for i, c in enumerate(allc))
        body = f'''<section class="phero center">
  <div class="aura"></div>
  <div class="wrap center">
    <span class="eyebrow" data-rv>Markets</span>
    <h1 class="h1" data-rv style="--d:1">Wholesale in <em>any market.</em></h1>
    <p class="lede" data-rv style="--d:2">EKON CRM works anywhere in the US. Local numbers, local sending hours and a buyer list for every area you work.</p>
    <div class="btn-row" data-rv style="--d:3"><a class="btn btn-p btn-lg" href="{{{{DEMO}}}}" target="_blank" rel="noopener">Book a demo {{{{ARR}}}}</a><a class="btn btn-s btn-lg" href="plans.html">See pricing</a></div>
  </div>
</section>
<section class="sec-sm" style="padding-top:0">
  <div class="wrap">
    <div class="g3">{cards}</div>
    <p class="lede center" style="margin:40px auto 0;font-size:16.5px">Don't see your city? EKON works in every US market. <a class="link" style="display:inline-flex" href="{{{{DEMO}}}}" target="_blank" rel="noopener">Book a demo</a> and we'll set it up for yours.</p>
  </div>
</section>
'''
        meta = {'title': 'EKON CRM Markets – Wholesale CRM by City', 'desc': 'EKON CRM works in every US market. See how wholesalers use it in ' + ', '.join(c['city'] for c in allc) + '.'}
        (root / name).write_text(page(name, meta, body)); done.append(name)
    return done

GENERATED = [_markets]
