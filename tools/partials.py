"""Shared head, nav and footer for every EKON CRM page."""
import html as _h

SITE = 'https://ekoncrm.com'
DEMO = 'https://calendly.com/ekonrei/ekoncrm'
V = '20261204a'  # bump to refresh cached css/js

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
    <div class="foot-b"><span>© 2026 EKON Software LLC. All rights reserved.</span><span>Built for real estate wholesalers.</span></div>
  </div>
  <div class="foot-mark" aria-hidden="true">EKON</div>
</footer>
{mbar}<script src="assets/ekon.js?v={V}" defer></script>
'''

def page(name, meta, body):
    body = body.replace('{{DEMO}}', DEMO).replace('{{ARR}}', ARR)
    return head(name, meta) + '<body>\n' + nav(name) + '<main>\n' + body.strip() + '\n</main>\n' + footer(meta) + (meta.get('tail', '')) + '</body>\n</html>\n'
