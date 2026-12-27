'use strict';
(()=>{
 const box=document.getElementById('webLoading');
 const warning=()=>{if(!box.isConnected)return;box.hidden=false;box.querySelector('span').textContent='还没打开，请检查网络';box.querySelector('button').hidden=false};
 window.showLaunchError=warning;
 box.querySelector('button').onclick=()=>location.reload();
 const wait=setTimeout(()=>{if(box.isConnected)box.hidden=false},700);
 for(const b of document.querySelectorAll('#startmenu button,#quick button'))b.addEventListener('click',()=>{if(box.isConnected)box.hidden=false});
 setTimeout(warning,18000)
})();