(() => {
  'use strict';
  const key = 'honvax_analytics_choice_v1';
  let choice = null;
  try { choice = localStorage.getItem(key); } catch (_) {}
  // Owner-only browser opt-out. Strip the control parameter before loading any analytics.
  const testKey = 'honvax_analytics_test_v1';
  let testMode = false;
  try {
    const url = new URL(location.href);
    const flag = url.searchParams.get('honvax_test');
    if (flag === '1' || flag === '0') {
      localStorage.setItem(testKey, flag);
      url.searchParams.delete('honvax_test');
      history.replaceState(history.state, '', url.pathname + url.search + url.hash);
    }
    testMode = localStorage.getItem(testKey) === '1';
  } catch (_) {}
  const layer = window.dataLayer = window.dataLayer || [];
  function gtag(){ layer.push(arguments); }
  const consent = allowed => ({analytics_storage: allowed ? 'granted' : 'denied', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'});
  gtag('consent','default',consent(false));
  let loaded = false;
  function start(){
    if (loaded || testMode) return;
    loaded = true;
    gtag('consent','update',consent(true));
    layer.push({'gtm.start': Date.now(), event:'gtm.js'});
    const s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-KP6WF6GR';
    document.head.append(s);
  }
  if (choice === 'accepted') start();
  window.honvaxAnalyticsAllowed = () => choice === 'accepted' && loaded && !testMode;
  window.honvaxTrack = function(event, params){
    if (choice !== 'accepted' || !loaded || testMode) return false;
    layer.push(Object.assign({event}, params || {}));
    return true;
  };
  function init(){
    const panel = document.createElement('section');
    panel.className='hv-consent'; panel.hidden=true;
    panel.setAttribute('aria-label','Analytics preferences');
    panel.innerHTML='<strong>Website analytics</strong><p>Optional analytics help us understand site visits and product interest. Declining does not affect enquiries. <a href="privacy.html">Privacy notice</a>.</p><div><button type="button" data-choice="accepted">Accept analytics</button><button type="button" data-choice="declined">Decline analytics</button></div>';
    document.body.append(panel);
    const settings=document.createElement('button'); settings.type='button'; settings.className='hv-consent-settings'; settings.textContent='Analytics preferences';
    const footer=document.querySelector('.footer-bottom') || document.querySelector('footer') || document.body;
    footer.append(settings);
    if(testMode){const note=document.createElement('span');note.textContent='Test traffic excluded';note.className='hv-test-note';footer.append(note);}
    settings.addEventListener('click',()=>{panel.hidden=false;panel.querySelector('button').focus();});
    panel.addEventListener('click',e=>{
      const next=e.target.dataset.choice; if(!next)return;
      choice=next; try{localStorage.setItem(key,next);}catch(_){}
      panel.hidden=true;
      if(next==='accepted')start();
      else if(loaded){
        gtag('consent','update',consent(false));
        for(const item of document.cookie.split(';')){
          const name=item.split('=')[0].trim();
          if(/^_ga(?:_|$)/.test(name)) for(const domain of ['',location.hostname,'.honvax.com']) document.cookie=name+'=; Max-Age=0; path=/'+(domain?'; domain='+domain:'');
        }
        location.reload();
      }
      settings.focus();
    });
    if(choice!=='accepted' && choice!=='declined')panel.hidden=false;
    document.addEventListener('click',e=>{
      const a=e.target.closest && e.target.closest('a[href]'); if(!a)return;
      const u=new URL(a.href,location.href);
      if(['wa.me','api.whatsapp.com','web.whatsapp.com'].includes(u.hostname))window.honvaxTrack('whatsapp_click');
      else if(u.protocol==='mailto:')window.honvaxTrack('email_click');
      else if(u.origin===location.origin && /\/catalogues\/[^?]+\.pdf$/i.test(u.pathname))window.honvaxTrack('catalogue_click',{catalogue_path:u.pathname});
      else if(u.origin===location.origin && /\/(send-your-rfq|service-enquiry)\.html$/.test(u.pathname))window.honvaxTrack('enquiry_click',{enquiry_page:u.pathname});
    },true);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
