/* V63.45 release migration: retire isolated QA sessions; never modify real saves. */
(function(g){
'use strict';
const FLAG='echoes-qa-active-v633',PREFIX='echoes-qa-data-v633:',RETURN='echoes-qa-return-v633';
try{
 const session=g.sessionStorage,active=session.getItem(FLAG)==='1';
 const raw=session.getItem(RETURN)||'index.html';
 const target=/^(?:index|guild|campaign-finale|quest-(?:[2-9]|1[012]))\.html$/.test(raw)?raw:'index.html';
 for(let i=session.length-1;i>=0;i--){const k=session.key(i);if(k?.startsWith(PREFIX))session.removeItem(k)}
 session.removeItem(FLAG);session.removeItem(RETURN);
 if(active && g.location.pathname.split('/').pop()!==target)g.location.replace(target+'?v=63.45');
}catch(e){console.warn('Unable to retire old isolated test session',e)}
})(window);
