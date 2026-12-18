(() => {
  'use strict';
  const id = 'G-4F1L9QB9KC', key = 'sco-analytics-v1';
  const live = ['studychessopenings.com','www.studychessopenings.com'].includes(location.hostname) && location.protocol === 'https:';
  const panel = document.querySelector('#analytics-choice');
  const manage = document.querySelector('#analytics-manage');
  const allow = document.querySelector('#analytics-yes'), decline = document.querySelector('#analytics-no');
  let active = false, installed = false, choice = null;
  function tag(){window.dataLayer.push(arguments)}
  const noAds = { ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied' };
  function enable(){
    if (!live || active) return;
    window['ga-disable-'+id] = false;
    window.dataLayer = window.dataLayer || [];
    if (!installed) {
      tag('consent','default',{...noAds,analytics_storage:'denied'});
      tag('js',new Date());
    }
    tag('consent','update',{...noAds,analytics_storage:'granted'});
    active = true;
    if (installed) return;
    installed = true;
    tag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:15552000});
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id='+id;
    document.head.appendChild(script);
  }
  function disable(){
    window['ga-disable-'+id] = true;
    if(active) tag('consent','update',{...noAds,analytics_storage:'denied'});
    active = false;
    if(!live) return;
    try {
      for(const entry of document.cookie.split(';')){
        const name = entry.trim().split('=')[0];
        if(name !== '_ga' && name !== '_ga_'+id.slice(2)) continue;
        for(const suffix of ['', '; Domain=studychessopenings.com','; Domain='+location.hostname])
          document.cookie = name+'=; Max-Age=0; Path=/'+suffix;
      }
    } catch {}
  }
  function apply(value){
    choice = value==='yes'||value==='no' ? value : null;
    if(choice==='yes') enable(); else disable();
    panel.hidden = !!choice;
    manage.textContent = choice ? 'Analytics settings · '+(choice==='yes'?'On':'Off') : 'Analytics settings';
  }
  function choose(value){
    try{localStorage.setItem(key,value)}catch{}
    const fromSettings = panel.openedByUser;
    apply(value);
    if(fromSettings) manage.focus();
  }
  manage.onclick = () => {
    panel.openedByUser = true;
    panel.hidden = false;
    panel.scrollIntoView({block:'center'});
    (choice==='yes'?allow:decline).focus();
  };
  allow.onclick = () => choose('yes');
  decline.onclick = () => choose('no');
  window.addEventListener('storage',e=>{if(e.key===key||e.key===null)apply(e.newValue)});
  window.addEventListener('pageshow',e=>{if(e.persisted)restore()});
  function restore(){try{apply(localStorage.getItem(key))}catch{apply(null)}}
  window.scoMeasure = (event,opening,mode,side) => {
    if(!active || !['opening_select','practice_start','lesson_complete'].includes(event)) return;
    tag('event',event,{opening_name:opening,training_mode:mode,player_color:side==='w'?'white':'black'});
  };
  restore();
})();
