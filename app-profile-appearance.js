(function(){
  'use strict';
  var generation=0,ownRequest=null,ownData=null,dialog=null,loadedAt=0;
  function apply(root,data){if(!root)return;var hallEntry=root.querySelector('[data-player-hall-open]');if(hallEntry)hallEntry.remove();if(window.PokerGarage?.canEnterVilla(window.__pokerTelegramAuth)&&data&&data.accountId&&root!==ownRoot()){var hallButton=document.createElement('button');hallButton.type='button';hallButton.className='social-button profile-villa-entry';hallButton.dataset.playerHallOpen=data.accountId;hallButton.innerHTML='<strong>Зайти на Виллу</strong><span>Посмотреть кубки и достижения</span>';var hallHome=root.querySelector('#chatUserModalRatingArt')||root.querySelector('.chat-user-modal__hero')||root;hallHome.prepend(hallButton);}if(window.pokerRenderProfileHero)window.pokerRenderProfileHero(root,data&&data.portrait!=='avatar'&&data.hero);var avatar=root.querySelector('.chat-user-modal__avatar-wrap');if(avatar)avatar.dataset.appearanceFrame=data&&data.frame||'none';var old=root.querySelector('.profile-featured-achievement');if(old)old.remove();if(root===ownRoot()){root.dataset.portrait=data&&data.portrait||'character';if(typeof profilePublicShowcaseSyncKnownArt==='function')profilePublicShowcaseSyncKnownArt(profilePublicShowcaseData);return;}if(data&&data.achievement){var badge=document.createElement('div');badge.className='profile-featured-achievement';badge.textContent=data.achievement.icon+' '+data.achievement.title;badge.setAttribute('aria-label','Витринная ачивка: '+data.achievement.title);var title=root.querySelector('.chat-user-modal__title-block');if(title)title.appendChild(badge);}}
  function ownRoot(){return document.getElementById('profilePublicShowcase');}
  window.pokerRefreshOwnAppearance=function(force){
    if(!ownRoot())return Promise.resolve(null);
    if(typeof pokerApiHasCredential!=='function'||!pokerApiHasCredential()){apply(ownRoot(),null);return Promise.resolve(null);}
    if(ownRequest)return ownRequest;
    if(!force&&ownData&&Date.now()-loadedAt<15000){apply(ownRoot(),ownData);return Promise.resolve(ownData);}
    var gen=generation;
    var request=pokerSocialRequest('profile-appearance',{action:'get'}).then(function(d){if(gen!==generation)return null;ownData=d.appearance;loadedAt=Date.now();apply(ownRoot(),ownData);return ownData;}).finally(function(){if(ownRequest===request)ownRequest=null;});ownRequest=request;return request;
  };
  window.pokerApplyMemberAppearance=function(id,root){if(!root)return;apply(root,null);var key=String(id)+':'+Math.random();root._appearanceRequest=key;var gen=generation;pokerSocialRequest('profile-appearance',{action:'get',targetId:id}).then(function(d){if(gen===generation&&root._appearanceRequest===key){apply(root,d.appearance);}}).catch(function(){});};
  function releaseIdentity(){
    var settings=document.getElementById('profileAppearanceIdentitySettings');
    var home=document.getElementById('profileAppearanceIdentityHome');
    if(settings&&home)home.appendChild(settings);
  }
  function mountIdentity(){
    var settings=document.getElementById('profileAppearanceIdentitySettings');
    var slot=dialog.querySelector('.appearance-identity-slot');
    if(settings&&slot)slot.appendChild(settings);
    var editor=document.getElementById('profileChatNameEditor');
    if(editor)editor.hidden=false;
    var input=document.getElementById('profileChatDisplayNameInput');
    if(input&&typeof pokerPreferredProfileDisplayName==='function')input.value=pokerPreferredProfileDisplayName()||'';
  }
  function showSavedBirthday(){
    var field=document.getElementById('profileBirthDateInput');
    var date=document.getElementById('identityBirthday');
    if(!date||!field)return;
    date.hidden=!field.disabled||!field.value;
    date.textContent=date.hidden?'':field.value.split('-').reverse().join('.');
  }
  function open(){
    if(dialog?.open || !document.getElementById('profileAppearanceIdentitySettings'))return;
    if(!dialog){
      dialog=document.createElement('dialog');
      dialog.className='appearance-dialog';
      dialog.setAttribute('aria-labelledby','appearanceTitle');
      dialog.innerHTML=`
        <header class="identity-banner">
          <h2 id="appearanceTitle">О себе</h2>
          <form method="dialog"><button aria-label="Закрыть" autofocus>×</button></form>
        </header>
        <div class="appearance-identity-slot"></div>`;
      document.body.appendChild(dialog);
      var observer=new MutationObserver(showSavedBirthday);
      observer.observe(dialog,{subtree:true,attributes:true,attributeFilter:['disabled']});
      dialog.addEventListener('close',function(){if(!dialog.open)releaseIdentity();});
    }
    mountIdentity();
    showSavedBirthday();
    dialog.showModal();
    dialog.scrollTop=0;
  }
  document.addEventListener('click',function(e){
    if(e.target.closest('[data-profile-appearance-open]'))open();
  });
  window.addEventListener('poker-hero-updated',function(e){if(!ownData)return;ownData.hero=e.detail;apply(ownRoot(),ownData);});
  window.addEventListener('poker-telegram-auth',function(){generation++;ownData=null;ownRequest=null;loadedAt=0;apply(ownRoot(),null);var modal=document.getElementById('chatUserModal');if(modal){modal._appearanceRequest='';apply(modal,null);}releaseIdentity();if(dialog)dialog.close();});
})();
