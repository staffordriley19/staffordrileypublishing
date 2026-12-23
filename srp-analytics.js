(() => {
  'use strict';
  const id = 'G-05QFRC4L0H';
  const key = 'srp-analytics-choice';
  let choice = null;
  try { choice = localStorage.getItem(key); } catch {}
  const panel = document.createElement('section');
  panel.setAttribute('aria-label', 'Website analytics');
  panel.style.cssText = 'background:#f8f5ee;color:#183d3a;padding:14px 20px;text-align:center;font:15px/1.5 Arial,sans-serif;';
  panel.innerHTML = '<div>May we use Google Analytics cookies to measure visits, campaign traffic and checkout clicks? <a style="color:inherit;text-decoration:underline" href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">How Google uses data</a></div>';
  function button(parent, label, action) {
    const el = document.createElement('button');
    el.type = 'button';
    el.textContent = label;
    el.style.cssText = 'font:14px Arial,sans-serif;color:#183d3a;background:white;border:1px solid #183d3a;border-radius:5px;padding:9px 12px;margin:5px;cursor:pointer';
    el.onclick = action;
    parent.append(el);
    return el;
  }
  function select(value) {
    try { localStorage.setItem(key, value); } catch {}
    panel.hidden = true;
    if (value === 'yes') start();
    else if (active) {
      window['ga-disable-' + id] = true;
      location.reload();
    }
  }
  button(panel, 'Allow analytics', () => select('yes'));
  button(panel, 'Decline', () => select('no'));
  panel.hidden = choice === 'yes' || choice === 'no';
  document.body.prepend(panel);
  const settings = button(document.querySelector('footer') || document.body, 'Analytics settings', () => {
    panel.hidden = false;
    panel.querySelector('button').focus();
  });
  settings.style.display = 'block';
  settings.style.margin = '8px auto';
  let active = false;
  function start() {
    if (active) return;
    active = true;
    window.dataLayer = window.dataLayer || [];
    function send() { window.dataLayer.push(arguments); }
    send('consent', 'default', {analytics_storage:'granted', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'});
    send('js', new Date());
    const page = new URL(location.pathname, location.origin);
    for (const [name, value] of new URLSearchParams(location.search)) {
      if (/^utm_(source|medium|campaign|content|term)$/.test(name) && /^[A-Za-z0-9_-]{1,150}$/.test(value)) page.searchParams.set(name, value);
    }
    send('config', id, {page_location:page.href, allow_google_signals:false, allow_ad_personalization_signals:false});
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(tag);
    document.addEventListener('click', e => {
      const link = e.target.closest('article.product a.buy');
      if (!link || link.origin !== 'https://buy.stripe.com') return;
      const product = link.closest('article');
      const price = Number(product.querySelector('.price')?.textContent.replace('$',''));
      if (!(price > 0)) return;
      send('event', 'begin_checkout', {currency:'USD', value:price, items:[{
        item_id:product.id, item_name:product.querySelector('h3').textContent, price, quantity:1
      }]});
    }, true);
  }
  if (choice === 'yes') start();
})();