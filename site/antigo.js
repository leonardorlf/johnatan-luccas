/* completa o que falta nos navegadores antigos de televisão e celular; nos atuais não faz nada */
(function(){var E=Element.prototype,D=DocumentFragment.prototype;
function no(x){return x instanceof Node?x:document.createTextNode(String(x))}
[E,D].forEach(function(P){if(!P.append)P.append=function(){for(var i=0;i<arguments.length;i++)this.appendChild(no(arguments[i]))};
if(!P.prepend)P.prepend=function(){for(var i=arguments.length-1;i>=0;i--)this.insertBefore(no(arguments[i]),this.firstChild)}});
if(!E.before)E.before=function(){for(var i=0;i<arguments.length;i++)this.parentNode.insertBefore(no(arguments[i]),this)};
[E,CharacterData.prototype].forEach(function(P){if(!P.replaceWith)P.replaceWith=function(x){this.parentNode.replaceChild(no(x),this)};if(!P.remove)P.remove=function(){if(this.parentNode)this.parentNode.removeChild(this)}});
if(!E.closest)E.closest=function(s){var e=this;while(e&&e.nodeType===1){if((e.matches||e.webkitMatchesSelector).call(e,s))return e;e=e.parentNode}return null};
if(!Object.assign)Object.assign=function(o){for(var i=1;i<arguments.length;i++){var x=arguments[i];if(x)for(var k in x)if(Object.prototype.hasOwnProperty.call(x,k))o[k]=x[k]}return o};
/* rolagem suave de listas */
if(!E.scrollTo)E.scrollTo=function(a,b){var e=this,x=typeof a==='object'?a.left:a,y=typeof a==='object'?a.top:b,suave=typeof a==='object'&&a.behavior==='smooth';if(y!==undefined)e.scrollTop=y;if(x===undefined)return;clearInterval(e._r);if(!suave){e.scrollLeft=x;return}var d=e.scrollLeft,n=0;e._r=setInterval(function(){n++;var k=1-Math.pow(1-n/18,3);e.scrollLeft=d+(x-d)*k;if(n>=18)clearInterval(e._r)},20)};
try{window.scrollTo({top:window.pageYOffset||0})}catch(e){var W=window.scrollTo;window.scrollTo=function(a,b){if(a&&typeof a==='object')W.call(window,a.left||0,a.top||0);else W.call(window,a,b)}}
/* percebe o que está na tela */
if(!window.IntersectionObserver||!('isIntersecting' in (window.IntersectionObserverEntry||function(){}).prototype)){var T=[];window.IntersectionObserver=function(f,o){var s=this,m=String(o&&o.rootMargin||'0px').split(' ').map(parseFloat),pc=/%/.test(o&&o.rootMargin||'');s.f=f;s.l=[];s.th=[].concat(o&&o.threshold||0)[0]||0;s.c=m[0]||0;s.b=m.length>2?m[2]:m[0]||0;s.pc=pc;T.push(s)};
var O=window.IntersectionObserver.prototype;O.observe=function(e){this.l.push({e:e,v:null});agenda()};O.unobserve=function(e){this.l=this.l.filter(function(x){return x.e!==e})};O.disconnect=function(){this.l=[]};
var q=0;function agenda(){if(!q)q=setTimeout(ve,80)}function ve(){q=0;var H=window.innerHeight;T.forEach(function(s){var c=s.pc?H*s.c/100:s.c,b=s.pc?H*s.b/100:s.b,L=[];s.l.forEach(function(x){var r=x.e.getBoundingClientRect(),t=Math.max(r.top,-c),z=Math.min(r.bottom,H+b),v=z>=t&&(r.height===0||(z-t)/r.height>=Math.min(s.th,.99));if(v!==x.v){x.v=v;L.push({target:x.e,isIntersecting:v,boundingClientRect:r})}});if(L.length)s.f(L,s)})}
addEventListener('scroll',agenda,{passive:true});addEventListener('resize',agenda);addEventListener('load',agenda)}
})();
