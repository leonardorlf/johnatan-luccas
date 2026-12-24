carregarConteudo().then(function(C){
  var $=function(s){return document.getElementById(s)}, raiz=document.documentElement;
  var calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MUSICAS=C.musicas, CLIPES=C.clipes, ABRE=clipeDaTela(C.abertura), PROPRIO=temFita(ABRE), FONE=raiz.classList.contains('fone'), TV=!!window.TELAO, ANTIGO=raiz.classList.contains('antigo'), ZAP=C.whatsapp;
  /* capas originais em alta, guardadas no site; música nova usa a do Spotify */
  function capa(u,tam){var h=(u||'').slice(-24);return /^(8c0ab0c45294edc2c688de8b|f57cc99a0eb06b9e30add60c|b4cd8262a41cb12b9558e213|23c98ab4b2494962ba342449|380c0ad91aedc05ef71d9107|6e43b50c1a15aed08c4bca89)$/.test(h)?'fotos/capas/'+h+(tam||'')+'.webp':u}

  /* imagens fora da abertura esperam o clipe entrar, para não disputar internet com ele */
  var fila=[];function solta(){if(!fila.forEach)return;var f=fila;fila={push:function(g){g()}};f.forEach(function(g){g()})}

  /* trabalho pesado (players, Instagram) espera a pessoa parar de rolar: assim a rolagem não trava */
  var mexeu=0;addEventListener('scroll',function(){mexeu=performance.now()},{passive:true,capture:true});
  function quieto(f,ate){var t0=performance.now();(function v(){var n=performance.now();if(n-mexeu>260||n-t0>(ate||1e9))f();else setTimeout(v,90)})()}
  /* aparelho que não dá conta do vidro sobre o vídeo passa sozinho para a versão leve do efeito */
  function alivia(){if(raiz.classList.contains('leve'))return;raiz.classList.add('leve');try{sessionStorage.setItem('jl-leve','1')}catch(e){}}
  try{if(sessionStorage.getItem('jl-leve')||navigator.deviceMemory<=3)raiz.classList.add('leve')}catch(e){}
  function mede(){if(mede.on||raiz.classList.contains('leve'))return;mede.on=true;var u=0,n=0,ruim=0,t0=performance.now();requestAnimationFrame(function f(t){if(document.hidden){mede.on=false;return}if(u&&t-u<400){n++;if(t-u>28)ruim++}u=t;if(n>=70){mede.on=false;if(ruim>n*.4)alivia();return}if(t-t0>4000){mede.on=false;return}requestAnimationFrame(f)})}
  addEventListener('scroll',mede,{passive:true});

  /* conteúdo vindo do painel */
  if(C.historia)$('conta').textContent=C.historia;
  if(MUSICAS[0]){$('d-nome').textContent=MUSICAS[0][0];if(!/8c0ab0c45294edc2c688de8b$/.test(MUSICAS[0][3]))$('d-capa').src=capa(MUSICAS[0][3],'-p')}else $('lancamento').hidden=$('musicas').hidden=true;
  if(ZAP){var n=ZAP.replace(/^55/,''),u='https://wa.me/'+ZAP;$('c-fone').href='tel:+'+ZAP;$('c-fone').removeAttribute('target');$('c-fone').removeAttribute('rel');$('c-zap').href=u+'?text='+encodeURIComponent('Olá! Gostaria de contratar o show do Johnatan Luccas.');$('c-fone').textContent='('+n.slice(0,2)+') '+n.slice(2,-4)+'-'+n.slice(-4);$('c-zap').textContent='Falar no WhatsApp'}
  if(C.email){$('c-mail').hidden=false;$('c-mail').href='mailto:'+C.email;$('c-mail').textContent=C.email}

  /* ---------- noite com o Leo: três vídeos próprios num só <video>. Na tela, passa mudo; no toque, recomeça com som; no fim, vem o próximo ---------- */
  var leo=(function(){var v=$('leo'),cx=$('noite'),L=[[1,4],[2,17],[3,24]],n=0,k=0,som=false,vendo=false,bs=cx.querySelectorAll('[data-leo]'),MID=(window.MIDIA||['midia/']).concat('midia/');
    function fonte(t){v.src=MID[k]+'leo-'+L[n][0]+'.mp4'+(t?'#t='+t:'')}
    function roda(){var r=v.play();if(r&&r.catch)r.catch(function(){})}
    function escolhe(i){n=i;v.poster='fotos/leo-'+L[i][0]+'.webp';[].forEach.call(bs,function(b,j){b.setAttribute('aria-pressed',j===i)})}
    function amostra(){if(som||!vendo||calmo||TV||document.hidden||(navigator.connection||{}).saveData)return;v.muted=true;v.loop=true;if(!v.getAttribute('src'))fonte(L[n][1]);roda()}
    function toca(i){cala();if(TV&&musica)musica.pauseVideo();paraMusica(true);if(FONE){if(tv)largaTV();esfria()}fechaVideo();var outro=i!==n||!v.getAttribute('src');escolhe(i);som=true;cx.classList.add('som-on');v.muted=false;v.volume=1;v.loop=false;v.controls=true;if(outro)fonte(0);else try{v.currentTime=0}catch(e){}v.defaultMuted=false;v.muted=false;roda()}
    function para(){if(!som)return;som=false;cx.classList.remove('som-on');v.controls=false;v.pause();v.muted=true}
    v.addEventListener('error',function(){if(!v.getAttribute('src')||k>=MID.length-1)return;k++;fonte(som?0:L[n][1]);if(som||vendo)roda()});
    v.addEventListener('ended',function(){if(!som)return;if(n<L.length-1)toca(n+1);else{if(document.fullscreenElement)document.exitFullscreen();para();escolhe(0);fonte(L[0][1]);amostra()}});
    /* navegador antigo volta para mudo ao trocar de vídeo */
    ['loadedmetadata','playing'].forEach(function(e){v.addEventListener(e,function(){if(som&&v.muted&&!v._mexeu)v.muted=false})});v.addEventListener('volumechange',function(){if(som&&v.muted&&!v.paused&&v.currentTime>1)v._mexeu=true});
    v.addEventListener('waiting',function(){cx.classList.add('espera')});['playing','pause','error'].forEach(function(e){v.addEventListener(e,function(){cx.classList.remove('espera')})});
    $('leo-ver').onclick=function(){toca(n)};[].forEach.call(bs,function(b,i){b.onclick=function(){toca(i)}});
    new IntersectionObserver(function(x){vendo=x[x.length-1].isIntersecting;if(vendo){if(!som)quieto(amostra)}else if(!document.fullscreenElement)v.pause()},{threshold:.35}).observe(v);
    document.addEventListener('visibilitychange',function(){if(!som){if(document.hidden)v.pause();else amostra()}});
    return{para:para,tocando:function(){return som&&!v.paused}}})();

  /* ---------- som: o clipe entra mudo na hora; o som abre em seguida se o navegador deixar, senão no primeiro toque ---------- */
  var musica=null,sp=null,ligado=false,esperando=false,vontade=true,escolheu=false,rodou=false;
  try{localStorage.removeItem('jl-som')}catch(e){} // desligar o som vale só para esta visita
  var tocaTV=false;
  function mostra(on){ligado=on;$('som').classList.toggle('on',on);$('som').setAttribute('aria-label',on?'Desligar o som':'Ligar o som');pinta()}
  /* arquivo próprio (vídeo ou música) com os mesmos comandos do player do YouTube */
  var SOM={'Cti-l7P3nH8':'saidinha.m4a'},TRECHO=98.72; // segundo da música em que começa o trecho do vídeo
  function aparelho(el,ev,som){var p={proprio:true,el:el,som:som,
    getPlayerState:function(){return el.ended?0:el.paused?2:el.readyState<3?3:1},playVideo:function(){var r=el.play();if(r&&r.catch)r.catch(function(){})},pauseVideo:function(){el.pause()},
    seekTo:function(t){try{el.currentTime=t}catch(e){}},getCurrentTime:function(){return el.currentTime||0},getDuration:function(){return isFinite(el.duration)?el.duration:0},getPlaybackQuality:function(){return 'hd1080'},
    /* o som do clipe é a música inteira, começando no mesmo ponto do vídeo; depois ela segue até o fim */
    unMute:function(){if(TV&&el.tagName==='VIDEO'){el.muted=false;el.volume=1;return}if(!som)return;if(som.paused){som.currentTime=som.volta?som.currentTime:TRECHO+el.currentTime;som.volta=true;var r=som.play();if(r&&r.catch)r.catch(function(e){som.volta=false;if(e&&e.name==='NotAllowedError'&&musica===p){mostra(false);esperando=vontade}})}},
    mute:function(){if(TV&&el.tagName==='VIDEO')el.muted=true;if(som)som.pause()},isMuted:function(){return TV&&el.tagName==='VIDEO'?el.muted:!som||som.paused},setVolume:function(){},loadVideoById:function(){}};
    var manda=function(n){return function(){ev.onStateChange({data:n,target:p})}};
    el.addEventListener('playing',manda(1));el.addEventListener('pause',manda(2));el.addEventListener('ended',manda(0));el.addEventListener('error',function(){ev.onError(p)});return p}
  /* imagem acompanha o som enquanto o trecho não acaba */
  setInterval(function(){if(!PROPRIO||!ligado||!musica||!musica.som||musica.som.paused||musica.som.seeking)return;var q=musica.som.currentTime-TRECHO,v=musica.el;if(q>0&&q<(v.duration||0)-.6&&Math.abs(v.currentTime-q)>.3&&!v.seeking)v.currentTime=q+.05},1500);
  function musicaPropria(nome){var a=new Audio(),L=MIDIA.slice(),k=0,quer=false;a.preload='none';a.src=L[k]+nome;a.addEventListener('play',function(){quer=true});a.addEventListener('error',function(e){if(++k<L.length){e.stopImmediatePropagation();var t=a.currentTime;a.src=L[k]+nome;if(t)a.currentTime=t;if(quer)a.play().catch(function(){})}});return a}
  function mesma(){return !PROPRIO&&MUSICAS[0]&&CLIPES.some(function(c){return c[0]===ABRE&&c[1]===MUSICAS[0][0]})}
  function toca(doInicio){if(FONE&&!musica){fechaVideo();paraMusica(true);pedeSom=true;mostra(true);remonta();return}if(!musica||!musica.unMute)return;escolheu=true;fechaVideo();paraMusica();if(doInicio)musica.seekTo(0,true);musica.unMute();musica.setVolume(100);if(doInicio||musica.getPlayerState()!==1){cobre();musica.playVideo()}esperando=false;mostra(true)}
  /* todo comando faz o YouTube mostrar um ícone por uns segundos: nesse tempo a foto dele fica por cima */
  var cobrindo=0;function cobre(){clearTimeout(cobrindo);if(PROPRIO){raiz.classList.add('rodando');return}raiz.classList.remove('rodando');raiz.classList.remove('pano');
    var pano=FONE&&innerHeight>innerWidth*1.4;if(pano)raiz.classList.add('pano');
    /* celular em pé: o ícone fica no centro do vídeo, então o clipe entra já, enquadrado do lado, e desliza para o centro quando o ícone some.
       E só aparece em 720p ou mais; até lá passam as fotos em movimento */
    cobrindo=setTimeout(function ve(){
      var q='';try{q=musica.getPlaybackQuality()}catch(x){}
      if(musica&&musica.getPlayerState&&musica.getPlayerState()!==1||FONE&&!/^(hd|high)/.test(q)){cobrindo=setTimeout(ve,120);return}raiz.classList.add('rodando');
      if(pano)cobrindo=setTimeout(function(){raiz.classList.remove('pano')},4000)},pano?60:3200)}
  if(FONE&&!calmo&&!PROPRIO)[['fotos/bar.webp','34%'],['fotos/contato.webp','62%']].forEach(function(f,i){var im=new Image();im.alt='';im.className='filme';im.style.animationDelay=(2+i*3)+'s';im.style.objectPosition=f[1]+' 0';if(i)fila.push(function(){im.src=f[0]});else im.src=f[0];document.querySelector('.quadro .vid').before(im)});
  function cala(){escolheu=true;esperando=false;if(musica&&musica.mute){musica.mute();if(!naTela)musica.pauseVideo()}mostra(false)}
  $('som').onclick=function(){vontade=!ligado;if(ligado)cala();else toca(false)};
  /* voltou ao topo e nada mais está tocando: o som do clipe volta, a não ser que a pessoa o tenha desligado */
  var tocou=false;function volta(){if(!vontade||!tocou||ligado||!rodou||!naTela||tvPedida||pedida||aberto||leo.tocando())return;toca(false)}
  ['pointerup','click','keydown'].forEach(function(t){addEventListener(t,function(){tocou=true},{passive:true,capture:true})});
  function primeiro(e){if(!esperando)return;if(e.target.closest&&e.target.closest('#som,[data-ouvir],#rolo button,#noite,a[target],a[href^="tel:"],a[href^="mailto:"]')){esperando=false;return}toca(false)}
  ['pointerup','touchend','click','keydown'].forEach(function(t){addEventListener(t,primeiro,{passive:true})});
  addEventListener('pointerdown',function(e){if(e.pointerType==='mouse')primeiro(e)},{passive:true});
  function semLegenda(p){try{p.unloadModule('captions');p.setOption('captions','track',{})}catch(x){}}
  /* pergunta ao navegador, com um áudio vazio, se a página pode tocar som sem toque */
  function podeSom(){try{var a=new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');return Promise.resolve(a.play()).then(function(){a.pause();return true},function(){return false})}catch(e){return Promise.resolve(false)}}
  function entrou(p){if(rodou)return;rodou=true;semLegenda(p);cobre();depois();setTimeout(mede,1200);
    if(pedeSom){pedeSom=false;escolheu=true;p.unMute();p.setVolume(100);mostra(true);return}
    if(!vontade||escolheu)return;podeSom().then(function(ok){if(escolheu)return;if(!ok){esperando=true;return}
      p.unMute();p.setVolume(100);mostra(true);setTimeout(function(){if(ligado&&!escolheu&&(p.isMuted()||p.getPlayerState()===2)){p.mute();p.playVideo();mostra(false);esperando=true}},900)})}
  var naTela=true,pedeSom=false,saiu=0;
  /* celular: um player do YouTube de cada vez, porque dois ou três juntos estouram a memória do navegador */
  function desmonta(){if(PROPRIO)return;if(!musica&&!$('yt-abre'))return;clearTimeout(cobrindo);raiz.classList.remove('rodando','pano');musica=null;rodou=false;esperando=false;if(ligado)mostra(false);var f=$('yt-abre');if(f)f.remove();setTimeout(preparaTV,0)}
  function remonta(){if(PROPRIO){if(naTela&&musica)musica.playVideo();return}if($('yt-abre')||tvPedida||pedida||aberto)return;if(tv)largaTV();montaClipe(ABRE);if(window.YT&&YT.Player)clipe()}
  function fitaPropria(){var d=$('yt-abre'),som=TV?null:musicaPropria(SOM['Cti-l7P3nH8']);if(som){som.preload='metadata';som.loop=true}
    if(som)som.addEventListener('pause',function(){if(ligado&&musica&&musica.proprio)mostra(false)});
    var eu=musica=aparelho(d,{onStateChange:function(e){if(eu===musica&&e.data===1)entrou(eu)},onError:falha},som);
    function falha(){if(eu!==musica)return;if(MIDIA.length>1){MIDIA.shift();d.src=fita();musica.playVideo();return}
      MIDIA=[];d.remove();if(som)som.pause();PROPRIO=false;musica=null;rodou=false;raiz.classList.remove('rodando');ABRE=clipeDaTela(C.abertura);montaClipe(ABRE);if(window.YT&&YT.Player)clipe();else window.onYouTubeIframeAPIReady=clipe;pedeYT()}
    /* girou o celular: troca pelo corte certo, no mesmo segundo */
    var gir=matchMedia('(max-aspect-ratio:1/1)');if(gir.addEventListener&&!TV)gir.addEventListener('change',function(){if(!PROPRIO)return;var t=d.currentTime;d.src=fita();d.currentTime=t;musica.playVideo()});
    /* internet caiu de ritmo: troca o Full HD pela versão leve no mesmo segundo */
    setTimeout(function(){if(PROPRIO&&!rodou&&!fitaLeve&&d.readyState<3&&!(d.buffered.length&&d.buffered.end(0)>1.5)){fitaLeve=true;var n=fita();if(d.src.indexOf(n)<0){d.src=n;musica.playVideo()}}},3500);
    var preso=0;d.addEventListener('waiting',function(){clearTimeout(preso);preso=setTimeout(function(){if(!PROPRIO||fitaLeve||d.readyState>2)return;fitaLeve=true;var n=fita();if(d.src.indexOf(n)>=0)return;var t=d.currentTime;d.src=n;d.currentTime=t;musica.playVideo()},2500)});
    if(d.falhou||d.error)falha();else if(!d.paused&&d.readyState>2)entrou(eu);else musica.playVideo()}
  function clipe(){if(musica||!$('yt-abre'))return;if(PROPRIO){fitaPropria();return}var baixo=false,refez=false,eu=musica=new YT.Player('yt-abre',{events:{
    onReady:function(e){if(eu!==musica)return;var p=e.target;if($('yt-abre').dataset.v!==ABRE)p.loadVideoById(ABRE);else if(p.getPlayerState()===1)entrou(p);else p.playVideo()},
    onApiChange:function(e){semLegenda(e.target)},
    /* o YouTube anuncia HD mas ainda mostra uns 6 segundos baixados em 360p; recarregar nessa hora traz HD desde o primeiro quadro */
    onPlaybackQualityChange:function(e){if(eu!==musica||refez)return;if(!/^(hd|high)/.test(e.data)){baixo=true;return}
      if(!baixo)return;refez=true;if(e.target.getCurrentTime()>inicioDoClipe(ABRE)+6)return;clearTimeout(cobrindo);raiz.classList.remove('rodando','pano');rodou=false;e.target.loadVideoById({videoId:ABRE,startSeconds:inicioDoClipe(ABRE)})},
    onStateChange:function(e){if(eu!==musica)return;if(e.data===1)entrou(e.target);if(e.data===0){cobre();e.target.seekTo(inicioDoClipe(ABRE),true);e.target.playVideo()}}}})}
  try{localStorage.setItem('jl-abre',C.abertura)}catch(e){}
  if($('yt-abre')&&$('yt-abre').dataset.v!==ABRE&&(PROPRIO||$('yt-abre').tagName==='VIDEO')){$('yt-abre').remove();montaClipe(ABRE)}
  /* com o vídeo próprio, o YouTube só é chamado depois que ele entrou */
  function pedeYT(){if(!pedeYT.ja){pedeYT.ja=true;script('https://www.youtube.com/iframe_api')}}
  if(PROPRIO){window.onYouTubeIframeAPIReady=function(){preparaTV()};clipe()}else{if(window.YT&&YT.Player)clipe();else window.onYouTubeIframeAPIReady=clipe;pedeYT()}
  setInterval(function(){if(!PROPRIO&&naTela&&musica&&musica.getDuration&&musica.getDuration()>0&&musica.getDuration()-musica.getCurrentTime()<2){cobre();musica.seekTo(inicioDoClipe(ABRE),true)}},900);
  /* mudo e fora da tela, o clipe descansa */
  new IntersectionObserver(function(x){naTela=x[x.length-1].isIntersecting;
    if(FONE&&!PROPRIO){clearTimeout(saiu);if(naTela){if(aberto)fechaVideo();remonta()}else saiu=setTimeout(function(){if(!naTela&&!ligado)desmonta()},1200);return}
    if(!rodou||ligado)return;if(naTela){cobre();musica.playVideo();setTimeout(volta,350)}else musica.pauseVideo()}).observe($('inicio'));
  /* vigia: se o navegador derrubar o quadro do YouTube, a foto volta na hora e o player é refeito */
  var sinais=new Map(),quedas=0;
  addEventListener('message',function(e){if(e.origin==='https://www.youtube.com')sinais.set(e.source,0)});
  document.addEventListener('visibilitychange',function(){sinais.clear()});
  /* conta batidas do relógio, e não segundos: página lenta não é confundida com queda */
  function caiu(p){try{var w=p.getIframe().contentWindow,n=sinais.get(w);if(n===undefined||p.getPlayerState()!==1)return false;sinais.set(w,n+1);return n>=5}catch(x){return false}}
  setInterval(function(){if(document.hidden)return;
    if(musica&&rodou&&caiu(musica)){var som=ligado;desmonta();if(quedas++<3)setTimeout(function(){if(naTela||som){pedeSom=som;remonta()}},1500)}
    if(tv&&tvPedida&&caiu(tv)){var i=tvIndice;largaTV();paraMusica(true);if(quedas++<3)abreTV(i);else abre(i)}
    if(aberto&&aberto.p&&caiu(aberto.p)){var t=aberto;fechaVideo();larga(t)}},700);
  /* clipe parado esperando internet: entram as fotos em movimento e ele volta ao começo do trecho, que já está baixado; se nem assim andar, recarrega */
  var tAntes=-1,parado=0;
  setInterval(function(){if(PROPRIO||document.hidden||!musica||!rodou||!naTela||!musica.getCurrentTime||musica.getPlayerState()===2){parado=0;return}
    var t=musica.getCurrentTime(),ini=inicioDoClipe(ABRE);if(t!==tAntes){tAntes=t;if(parado>=3&&musica.getPlayerState()===1){cobre();parado=0}else if(parado<3)parado=0;return}
    parado++;if(parado===3){clearTimeout(cobrindo);raiz.classList.remove('rodando')}
    if(parado===4)musica.seekTo(ini,true);
    if(parado%24===0)musica.loadVideoById({videoId:ABRE,startSeconds:ini})},500);
  function script(u,erro){var s=document.createElement('script');s.src=u;s.async=true;s.onerror=erro||null;document.head.append(s)}
  /* o resto só carrega depois que o clipe entrou, e quando a pessoa chega perto */
  function depois(){if(depois.ja)return;depois.ja=true;solta();pedeYT();
    var perto=function(el,m,f){new IntersectionObserver(function(x,o){if(x[0].isIntersecting){o.disconnect();quieto(f)}},{rootMargin:m}).observe(el)};
    if(!FONE&&MUSICAS.length)perto($('musicas'),'200px',function(){if(MUSICAS.some(audio)&&window.YT&&YT.Player)criaTV(audio(MUSICAS[0])||audio(MUSICAS.filter(audio)[0]),false)});
    if(!FONE&&CLIPES.length)perto($('videos'),'300px',function(){var t=$('rolo').querySelector('.tela');if(t&&t.prepara)t.prepara()});
    if(!FONE&&!TV)[].forEach.call(document.querySelectorAll('iframe[data-src]'),function(f){perto(f.parentNode,'1400px',function(){vez=vez.then(function(){return new Promise(function(ok){quieto(function(){instagram(f,ok)},1e9)})})})})}
  /* Instagram: a foto com o link já está na tela; as publicações entram por cima só quando ele avisa que abriu de verdade */
  var vez=Promise.resolve(); // um de cada vez, e só com a página parada
  function instagram(f,ok){f.src=f.dataset.src;setTimeout(ok,6000);addEventListener('message',function ve(e){if(e.source!==f.contentWindow||!/^https:\/\/www\.instagram\.com$/.test(e.origin))return;var d=e.data;try{if(typeof d==='string')d=JSON.parse(d)}catch(x){return}
    if(d&&d.type==='MEASURE'&&d.details&&d.details.height>200){removeEventListener('message',ve);setTimeout(function(){f.parentNode.classList.add('pronto');ok()},250)}})}
  setTimeout(depois,5000);addEventListener('scroll',function(){solta()},{passive:true,once:true});

  /* ---------- carrossel de capas: a mais nova no centro, as outras alternando dos lados ---------- */
  var faixa=$('faixa'),ordem=[],atual=-1,cores=document.querySelectorAll('.cor'),frente=0;
  MUSICAS.forEach(function(m,i){if(i%2)ordem.push(i);else ordem.unshift(i)});
  /* áudio completo no YouTube; música sem ele cai no Spotify */
  function audio(m){if(!m)return'';if(m[4])return m[4];var p=CONTEUDO_PADRAO.musicas.filter(function(x){return x[2]===m[2]})[0];return p?p[4]:''}
  function ouve(i){cala();if(TV&&musica)musica.pauseVideo();fechaVideo();paraMusica(true);if(FONE)desmonta();if(i!==atual&&faixa.children[ordem.indexOf(i)])centro(faixa,faixa.children[ordem.indexOf(i)],true);
    var a=audio(MUSICAS[i]);if(a&&(SOM[a]&&MIDIA.length||window.YT&&YT.Player))abreTV(i);else abre(i)}
  function centro(ul,li,suave){ul.scrollTo({left:li.offsetLeft-(ul.clientWidth-li.offsetWidth)/2,behavior:suave&&!calmo?'smooth':'auto'})}
  ordem.forEach(function(i){var m=MUSICAS[i],li=document.createElement('li'),b=document.createElement('button'),im=new Image();
    b.type='button';b.setAttribute('aria-label',m[0]);im.alt='';im.width=im.height=1080;im.decoding='async';im.onerror=function(){im.onerror=null;im.src='icone.svg'};fila.push(function(){im.src=capa(m[3],FONE?'-m':'')||'icone.svg'});
    b.append(im);li.append(b);faixa.append(li);b.onclick=function(){if(atual===i)aciona(i);else centro(faixa,li,true)}});
  var pos=[],larg=1,ds=[];
  function gira(){if(!pos.length)return;var meio=faixa.scrollLeft+faixa.clientWidth/2,perto=0,menor=1e9,l=faixa.children;
    pos.forEach(function(c,k){var d=Math.abs((c-meio)/larg),v=Math.min(1,d).toFixed(3);if(ds[k]!==v){ds[k]=v;l[k].style.setProperty('--d',v)}if(d<menor){menor=d;perto=k}});
    var i=ordem[perto];if(i===atual||i===undefined)return;atual=i;[].forEach.call(l,function(li,k){li.classList.toggle('meio',k===perto)});if(FONE){clearTimeout(gira.t);gira.t=setTimeout(preparaTV,250)}pinta();$('m-nome').textContent=MUSICAS[i][0];$('m-ano').textContent=MUSICAS[i][1]||'\u00a0';
    frente=1-frente;(function(c){fila.push(function(){c.src=capa(MUSICAS[i][3],'-p')||'icone.svg'})})(cores[frente]);cores[frente].classList.add('vem');cores[1-frente].classList.remove('vem')}
  function arruma(){pos=[].map.call(faixa.children,function(li){return li.offsetLeft+li.offsetWidth/2});larg=faixa.children[0]?faixa.children[0].offsetWidth||1:1;var k=ordem.indexOf(atual<0?0:atual);if(faixa.children[k])centro(faixa,faixa.children[k]);gira()}
  faixa.addEventListener('scroll',function(){if(!gira.q){gira.q=true;requestAnimationFrame(function(){gira.q=false;gira()})}},{passive:true});addEventListener('resize',arruma);arruma();
  $('m-ouvir').onclick=function(){aciona(atual)};$('d-ouvir').onclick=function(){if(tvPedida&&tvIndice===0)aciona(0);else if(ligado&&mesma())cala();else if((rodou||FONE)&&mesma())toca(true);else ouve(0)};
  [].forEach.call(document.querySelectorAll('[data-ir]'),function(b){b.onclick=function(){var ul=$(b.dataset.de),l=ul.children,meio=ul.scrollLeft+ul.clientWidth/2,k=0,menor=1e9;
    [].forEach.call(l,function(li,n){var d=Math.abs(li.offsetLeft+li.offsetWidth/2-meio);if(d<menor){menor=d;k=n}});var a=l[k+Number(b.dataset.ir)];if(a)centro(ul,a,true)}});
  /* ---------- música completa: só o som, na barra do próprio site ---------- */
  function pinta(){[].forEach.call($('faixa').children,function(li,k){li.classList.toggle('toca',!!tocaTV&&ordem[k]===tvIndice)});$('barra').classList.toggle('soando',!!tocaTV);$('t-toca').setAttribute('aria-label',tocaTV?'Pausar':'Tocar');
    $('m-ouvir').textContent=tocaTV&&tvIndice===atual?'Pausar':'Ouvir';$('d-ouvir').textContent=(ligado&&mesma())||(tocaTV&&tvIndice===0)?'Pausar':'Ouvir'}
  function aciona(i){if(tvPedida&&tvIndice===i&&tvPronta){if(tocaTV)tv.pauseVideo();else{cala();fechaVideo();tv.playVideo()}}else if(!tvPedida||tvIndice!==i)ouve(i)}
  function espera(on){clearTimeout(espera.t);$('barra').classList.toggle('espera',on);if(on)espera.t=setTimeout(function(){espera(false)},7000)}
  $('t-toca').onclick=function(){aciona(tvIndice)};$('t-prox').onclick=function(){ouve((tvIndice+1)%MUSICAS.length)};
  var mexe=false;$('t-tempo').oninput=function(){mexe=true;this.style.setProperty('--f',this.value/10+'%')};
  $('t-tempo').onchange=function(){mexe=false;if(tvPronta&&tvPedida)tv.seekTo(this.value/1000*(tv.getDuration()||0),true)};
  setInterval(function(){if(mexe||!tvPronta||!tvPedida||!tv.getDuration)return;var d=tv.getDuration(),v=d?tv.getCurrentTime()/d*1000:0;$('t-tempo').value=v;$('t-tempo').style.setProperty('--f',v/10+'%')},500);
  var tv=null,tvPronta=false,tvPedida='',tvIndice=0;
  function criaTV(id,ja){if(tv||!id)return;
    if(SOM[id]&&MIDIA.length){var a=musicaPropria(SOM[id]);a.preload='metadata';var meu=tv=aparelho(a,{onStateChange:function(e){if(meu!==tv)return;if(e.data===1&&tvPedida){clearTimeout(vigia);espera(false);tocaTV=true;pinta();if(ligado)cala();fechaVideo();setTimeout(aquece,1500)}if(e.data===2){tocaTV=false;pinta()}if(e.data===0&&tvPedida)ouve((tvIndice+1)%MUSICAS.length)},
      onError:function(){if(meu!==tv)return;SOM[id]='';var i=tvIndice,q=tvPedida;largaTV();if(q)abreTV(i)}});tvPronta=true;if(tvPedida)tv.playVideo();return}
    if(quente){tv=quente;quente=null;tvPronta=!!tv.pronta;if(tvPronta&&tvPedida)tv.loadVideoById(tvPedida);return}
    tv=criaYT(id,ja)}
  /* com a música própria tocando, o player do YouTube da próxima já fica pronto */
  var quente=null;
  function aquece(){if(quente||tv&&!tv.proprio||aberto||!window.YT||!YT.Player||musica&&!PROPRIO&&FONE)return;var i=tvPedida?tvIndice:atual,m=MUSICAS.slice(i+1).concat(MUSICAS).filter(function(x){var a=audio(x);return a&&!SOM[a]})[0];if(m)quente=criaYT(audio(m),false)}
  function esfria(){if(quente){quente=null;$('barra').querySelector('.tv').innerHTML='<div id="tv"></div>'}}
  function criaYT(id,ja){var eu=new YT.Player('tv',{videoId:id,playerVars:{autoplay:ja?1:0,playsinline:1,rel:0,iv_load_policy:3,controls:0,disablekb:1},events:{
    onReady:function(){eu.pronta=true;if(eu!==tv)return;tvPronta=true;var q=$('barra').querySelector('.tv iframe');q.title='Áudio da música';q.tabIndex=-1;if(tvPedida){if(tvPedida!==id||!ja)tv.loadVideoById(tvPedida);else tv.playVideo()}},
    onStateChange:function(e){if(eu!==tv)return;if(e.data===1){if(!tvPedida){tv.pauseVideo();return}clearTimeout(vigia);espera(false);tocaTV=true;pinta();if(ligado)cala();fechaVideo()}if(e.data===2){tocaTV=false;pinta()}if(e.data===0&&tvPedida)ouve((tvIndice+1)%MUSICAS.length)},
    onError:function(){if(eu===quente){esfria();return}if(tvPedida){var i=tvIndice;paraMusica();abre(i)}}}});return eu}
  function abreTV(i){tvPedida=audio(MUSICAS[i]);tvIndice=i;uri='spotify:'+MUSICAS[i][2];nomeFaixa=MUSICAS[i][0];$('nome').textContent=nomeFaixa;$('t-capa').src=capa(MUSICAS[i][3],'-p')||'icone.svg';$('t-tempo').value=0;$('t-tempo').style.setProperty('--f','0%');espera(true);
    $('barra').classList.add('ativa','video');raiz.classList.add('tocador','com-tv');
    clearTimeout(vigia);vigia=setTimeout(function(){if(tvPedida&&!tvPronta){paraMusica();abre(i)}},9000);
    if('mediaSession' in navigator)try{navigator.mediaSession.metadata=new MediaMetadata({title:nomeFaixa,artist:'Johnatan Luccas',artwork:[{src:new URL(capa(MUSICAS[i][3])||'icone-512.png',location.href).href}]})}catch(x){}
    if(tv&&!!tv.proprio!==!!SOM[tvPedida])largaTV();
    if(tv&&tv.proprio){tv.seekTo(0);tv.playVideo()}else if(tvPronta)tv.loadVideoById(tvPedida);else criaTV(tvPedida,true)}
  /* celular: ao chegar nas músicas o som já fica pronto, para tocar no primeiro toque; ao sair, é solto */
  var nasMusicas=false;
  function preparaTV(){var q=audio(MUSICAS[atual]);if(tv&&!tvPedida&&!!tv.proprio!==!!SOM[q])largaTV();if(FONE&&nasMusicas&&!tv&&(!musica||PROPRIO)&&!aberto&&!tvPedida&&!pedida&&(SOM[q]&&MIDIA.length||window.YT&&YT.Player)){criaTV(q||audio(MUSICAS.filter(audio)[0]),false);if(tv&&tv.proprio)setTimeout(function(){quieto(aquece)},600)}}
  if(FONE&&MUSICAS.length)new IntersectionObserver(function(x){nasMusicas=x[x.length-1].isIntersecting;if(nasMusicas)quieto(function(){if(nasMusicas)preparaTV()});else if(!tvPedida){if(tv)largaTV();esfria()}},{threshold:.15}).observe($('musicas'));
  function largaTV(){if(tv&&tv.proprio){tv.pauseVideo();tv=null;tvPronta=false;return}tv=null;tvPronta=false;$('barra').querySelector('.tv').innerHTML='<div id="tv"></div>'}
  function paraMusica(segue){var tinha=tvPedida||pedida;tvPedida='';tocaTV=false;espera(false);pinta();if(tvPronta)tv.pauseVideo();if(FONE&&!segue&&tinha){if(naTela){if(tv)largaTV();setTimeout(remonta,0)}else if(!nasMusicas&&tv)largaTV()}paraSpotify();$('barra').classList.remove('video');raiz.classList.remove('com-tv')}
  $('fecha').onclick=function(){paraMusica();if(TV&&naTela&&musica)musica.playVideo()};

  /* ---------- Spotify (reserva): a faixa pedida é sempre a que está no player; barra fechada é silêncio ----------
     sp = controle da API oficial. Sem a API, entra o embed simples, refeito a cada faixa, com link direto. */
  var uri='spotify:'+(MUSICAS[0]||[])[2],feita='',nomeFaixa='',pedida=false,pronto=false,reserva=false,vigia=0;
  function caminho(){return uri.slice(8).replace(':','/')}
  function link(on){$('direto').hidden=!on;$('direto').href='https://open.spotify.com/'+caminho();$('direto').textContent=tvPedida?'Spotify':'Abrir '+nomeFaixa+' no Spotify';$('direto').setAttribute('aria-label','Abrir '+nomeFaixa+' no Spotify')}
  function abre(i){uri='spotify:'+MUSICAS[i][2];nomeFaixa=MUSICAS[i][0];pedida=true;link(false);$('barra').classList.add('ativa');raiz.classList.add('tocador');
    clearTimeout(vigia);vigia=setTimeout(function(){if(pedida&&!pronto&&!reserva){if(sp)link(true);else simples()}},6000);
    if(reserva)simples();else if(sp){if(pronto){sp.loadUri(uri);feita=uri;sp.play()}}else prepara()}
  function paraSpotify(){pedida=false;clearTimeout(vigia);if(sp)sp.pause();else if($('spot'))$('spot').textContent='';link(false);$('barra').classList.remove('ativa');raiz.classList.remove('tocador')}
  function prepara(){if(prepara.ja)return;prepara.ja=true;script('https://open.spotify.com/embed/iframe-api/v1',function(){reserva=true;if(pedida)simples()})}
  window.onSpotifyIframeApiReady=function(api){if(reserva||!$('spot'))return;feita=uri;api.createController($('spot'),{uri:uri,width:'100%',height:80,theme:'dark'},function(c){sp=c;
    c.addListener('ready',function(){if(pronto)return;pronto=true;clearTimeout(vigia);link(false);if(!pedida)return;if(feita!==uri){c.loadUri(uri);feita=uri}c.play()});
    c.addListener('playback_update',function(e){var d=e.data||{};if(d.isPaused!==false)return;if(!pedida)c.pause();else if(ligado)cala()})})};
  function simples(){var el=$('spot');if(sp||!el||!pedida)return;reserva=true;var f=document.createElement('iframe');f.src='https://open.spotify.com/embed/'+caminho()+'?theme=0';f.title='Spotify: '+nomeFaixa;f.allow='autoplay; encrypted-media';el.textContent='';el.append(f);link(true)}

  /* ---------- vídeos: cada um toca no próprio cartão; o player fica pronto antes do toque ---------- */
  var aberto=null;
  function fechaVideo(){leo.para();var t=aberto;if(!t)return;aberto=null;t.classList.remove('tocando','rodou');if(t.p){if(t.p.pauseVideo)t.p.pauseVideo()}else t.querySelector('.q').textContent='';if(FONE)larga(t)}
  function larga(t){t.p=null;t.ok=false;t.querySelector('.q').textContent=''}
  CLIPES.forEach(function(c){var li=document.createElement('li'),b=document.createElement('button'),im=new Image(),q=document.createElement('div'),n=document.createElement('p');
    b.type='button';b.setAttribute('aria-label','Assistir '+c[1]);im.alt='';im.loading='lazy';fila.push(function(){im.src='https://i.ytimg.com/vi/'+c[0]+'/maxresdefault.jpg'});
    im.onload=function(){if(im.naturalWidth<200)im.src='https://i.ytimg.com/vi/'+c[0]+'/hqdefault.jpg'};im.onerror=function(){im.onerror=function(){im.remove()};im.src='https://i.ytimg.com/vi/'+c[0]+'/hqdefault.jpg'};
    b.innerHTML='<i class="vidro"><svg width="22" height="22" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 2.5v15l12-7.5z" fill="currentColor"/></svg></i>';b.prepend(im);
    q.className='q';n.textContent=c[1];var t=document.createElement('div');t.className='tela';t.append(b,q);li.append(t,n);$('rolo').append(li);
    t.prepara=function(){if(t.p||!(window.YT&&YT.Player))return;var d=document.createElement('div');q.textContent='';q.append(d);
      t.p=new YT.Player(d,{videoId:c[0],playerVars:{playsinline:1,rel:0,iv_load_policy:3},events:{onReady:function(e){t.ok=true;e.target.getIframe().title=c[1];if(aberto===t)e.target.playVideo()},
        onStateChange:function(e){if(e.data===0&&aberto===t){fechaVideo();return}if(e.data!==1)return;if(aberto!==t){e.target.pauseVideo();return}t.classList.add('rodou');if(ligado)cala();if(tvPedida||pedida)paraMusica()}}})};
    if(!FONE)b.onpointerenter=b.onpointerdown=b.onfocus=t.prepara;
    b.onclick=function(){clearTimeout(t.demora);t.demora=setTimeout(function(){if(aberto!==t||t.classList.contains('rodou')||t.querySelector('.fora-yt'))return;var a=document.createElement('a');a.className='bt fora-yt';a.href='https://www.youtube.com/watch?v='+c[0];a.target='_blank';a.rel='noopener';a.textContent='Abrir no YouTube';t.append(a)},9000);if(TV&&musica)musica.pauseVideo();cala();paraMusica(true);if(FONE){if(tv)largaTV();esfria();desmonta()}fechaVideo();aberto=t;t.classList.add('tocando');centro($('rolo'),li,true);t.prepara();
      if(t.ok)t.p.playVideo();
      if(!t.p){var f=document.createElement('iframe');f.src='https://www.youtube.com/embed/'+c[0]+'?autoplay=1&playsinline=1';f.title=c[1];f.allow='autoplay; fullscreen';q.textContent='';q.append(f)}
      /* se o navegador pedir mais um toque, mostra o player do YouTube */
      setTimeout(function(){if(aberto===t)t.classList.add('rodou')},t.p?3500:0)}});

  /* ---------- agenda ---------- */
  (function(a){var d=new Date(),hoje=new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
    a=(a||[]).filter(function(s){return s.date>=hoje&&s.status!=='draft'}).sort(function(x,z){return x.date<z.date?-1:1});if(!a.length)return;
    a.forEach(function(s){var li=document.createElement('li'),t=document.createElement('time');t.dateTime=s.date;t.textContent=new Date(s.date+'T12:00').toLocaleDateString('pt-BR',{day:'2-digit',month:'short'}).replace('.','').replace(' de ',' ');
      var v=document.createElement('div'),b=document.createElement('b');b.textContent=s.city||'';v.append(b,s.venue||'');li.append(t,v);
      if(s.status==='sold-out'){var x=document.createElement('em');x.textContent='Esgotado';li.append(x)}else if(/^https:/.test(s.url||'')){var l=document.createElement('a');l.className='bt';l.href=s.url;l.target='_blank';l.rel='noopener';l.textContent='Ingressos';l.setAttribute('aria-label','Ingressos para '+(s.city||'o show')+' (abre em outra aba)');li.append(l)}$('shows').append(li)});
    $('sem').hidden=true})(C.shows);


  /* ---------- menu e rolagem ---------- */
  function menu(on){raiz.classList.toggle('aberto',on);$('burger').setAttribute('aria-expanded',on);$('burger').setAttribute('aria-label',on?'Fechar menu':'Abrir menu')}
  $('burger').onclick=function(){menu(!raiz.classList.contains('aberto'))};
  addEventListener('keydown',function(e){if(e.key==='Escape')menu(false)});
  /* ---------- rolagem: o clipe recolhe e a biografia acende ---------- */
  var ab=$('inicio'),bio=$('biografia'),conta=$('conta'),pal=[];
  if(!calmo&&!ANTIGO){var tx=conta.textContent.split(/\s+/);conta.textContent='';tx.forEach(function(w,k){var s=document.createElement('span');s.textContent=w;conta.append(s,k<tx.length-1?' ':'');pal.push(s)})}
  var quadro=document.querySelector('.quadro'),lanc=$('lancamento'),marca=document.querySelector('.marca'),med={},ult=-1,naBio=true;
  function medidas(){med={h:innerHeight,ab:ab.offsetHeight,bio:bio.offsetHeight,conta:conta.offsetHeight}}
  function rola(){rola.q=false;var h=med.h,p=calmo?0:Math.max(0,Math.min(1,scrollY/(med.ab-h||1)));
    if(p!==ult){ult=p;var v=p.toFixed(4);[quadro,lanc,marca].forEach(function(e){e.style.setProperty('--p',v)})}
    if(!naBio||!pal.length)return;
    var q=med.bio>h*1.25?-bio.getBoundingClientRect().top/(med.bio-h)*1.25+.1:(h*.75-conta.getBoundingClientRect().top)/(med.conta+h*.12);
    pal.forEach(function(s,k){var o=Math.max(.22,Math.min(1,.22+(q*pal.length-k)*.25)).toFixed(2);if(s._o!==o){s._o=o;s.style.opacity=o}})}
  function pede(){if(!rola.q){rola.q=true;requestAnimationFrame(rola)}}
  addEventListener('scroll',pede,{passive:true});addEventListener('resize',function(){medidas();ult=-1;pede()});addEventListener('load',function(){medidas();pede()});medidas();rola();
  new IntersectionObserver(function(x){naBio=x[x.length-1].isIntersecting;if(naBio){medidas();pede()}},{rootMargin:'200px'}).observe(bio);

  /* celular: o Instagram embutido estoura a memória do navegador (carinha triste); fica a foto, e o toque abre o aplicativo */
  if(FONE||TV)[].forEach.call(document.querySelectorAll('iframe[data-src]'),function(f){f.remove()});
  new IntersectionObserver(function(x){raiz.classList.toggle('fora',!x[x.length-1].isIntersecting)},{rootMargin:'-90px 0px 0px'}).observe(ab);

  /* ---------- movimento: cada parte entra do seu jeito quando aparece; funciona em qualquer navegador ---------- */
  function palavras(el,classe){var k=0;[].slice.call(el.childNodes).forEach(function(n){if(n.nodeType!==3)return;var f=document.createDocumentFragment();n.textContent.split(/(\s+)/).forEach(function(w){if(!w)return;if(/^\s+$/.test(w)){f.append(' ');return}
    var a=document.createElement('span'),b=document.createElement('span');a.className=classe;b.textContent=w;b.style.setProperty('--i',k++);a.append(b);f.append(a)});n.replaceWith(f)})}
  if(!calmo&&!ANTIGO){var chega=new IntersectionObserver(function(x){x.forEach(function(e){if(e.isIntersecting||e.boundingClientRect.top<0){chega.unobserve(e.target);e.target.classList.add('veio')}})},{rootMargin:'0px 0px -9% 0px',threshold:.06});
    [].forEach.call(document.querySelectorAll('main h2'),function(h){palavras(h,'pl')});palavras(document.querySelector('.destaque blockquote'),'ac');
    [].forEach.call(document.querySelectorAll('main h2,.faixa,.ficha,.rolo,.destaque p,.destaque blockquote,.destaque .bts,.noite,.painel,.dentro,.ig,.insta .bt,.assina'),function(e){e.classList.add('sai');chega.observe(e)});
    /* chegou ao fim da página: nada fica escondido */
    new IntersectionObserver(function(x){if(x[0].isIntersecting)document.querySelector('.assina').classList.add('veio')}).observe(document.querySelector('.pe'))}
  /* fora da tela, as animações descansam */
  var sono=new IntersectionObserver(function(x){x.forEach(function(e){e.target.classList.toggle('dorme',!e.isIntersecting)})},{rootMargin:'80px'});
  [].forEach.call(document.querySelectorAll('main>section,footer'),function(e){sono.observe(e)});
  /* o menu do topo mostra onde a pessoa está */
  (function(){var nav=document.querySelector('.nav'),pil=document.createElement('i'),aqui=null;pil.className='pil';nav.prepend(pil);
    function poe(){if(aqui&&aqui.offsetWidth){pil.style.width=aqui.offsetWidth+'px';pil.style.transform='translateX('+aqui.offsetLeft+'px)'}pil.style.opacity=aqui?1:0}
    var o=new IntersectionObserver(function(x){x.forEach(function(e){if(!e.isIntersecting)return;if(aqui)aqui.removeAttribute('aria-current');aqui=nav.querySelector('a[href="#'+e.target.id+'"]');if(aqui)aqui.setAttribute('aria-current','true');poe()})},{rootMargin:'-45% 0px -54% 0px'});
    [].forEach.call(document.querySelectorAll('main>section'),function(e){o.observe(e)});addEventListener('resize',poe)})();
  /* a capa do centro acompanha o mouse */
  if(!calmo&&matchMedia('(hover:hover)').matches)faixa.addEventListener('pointermove',function(e){var b=e.target.closest('button');[].forEach.call(faixa.children,function(li,k){var c=li.firstChild;if(c!==b||ordem[k]!==atual){c.style.setProperty('--x',0);c.style.setProperty('--y',0)}});
    if(!b||ordem[[].indexOf.call(faixa.children,b.parentNode)]!==atual)return;var r=b.getBoundingClientRect();b.style.setProperty('--x',((e.clientX-r.left)/r.width-.5).toFixed(3));b.style.setProperty('--y',((e.clientY-r.top)/r.height-.5).toFixed(3))});
  faixa.addEventListener('pointerleave',function(){[].forEach.call(faixa.children,function(li){li.firstChild.style.setProperty('--x',0);li.firstChild.style.setProperty('--y',0)})});
  function vai(el){scrollTo({top:el.getBoundingClientRect().top+scrollY-(/agenda|contato/.test(el.id)?92:0),behavior:calmo?'auto':'smooth'})}
  document.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(!a)return;var t=document.querySelector(a.getAttribute('href'));if(t){e.preventDefault();menu(false);vai(t);history.replaceState(null,'',a.getAttribute('href'))}});

  /* ---------- identificador de aparelho: confere o próprio resultado ----------
     Se a página desenhada não bater com o esperado (menu caído ou tela correndo para o lado), passa para o estilo compatível na hora. */
  function confere(){if(ANTIGO||raiz.classList.contains('antigo'))return;var n=document.querySelector('.nav').getBoundingClientRect(),m=marca.getBoundingClientRect(),ruim=innerWidth>1200&&(n.width===0||n.top>m.bottom)||getComputedStyle(document.querySelector('.topo')).position!=='fixed';
    if(ruim){raiz.classList.add('antigo','leve');trocaEstilo();setTimeout(function(){medidas();arruma();pede()},900)}}
  if(document.readyState==='complete')setTimeout(confere,300);else addEventListener('load',function(){setTimeout(confere,300)});
  /* entrada: contorno de foco só para quem usa controle remoto ou teclado */
  addEventListener('keydown',function(e){if(/^(Arrow|Tab|Enter)/.test(e.key||'')||e.keyCode>=37&&e.keyCode<=40||e.keyCode===9)raiz.classList.add('controle')},true);
  ['mousedown','touchstart','mousemove'].forEach(function(t){addEventListener(t,function(e){if(t!=='mousemove'||Math.abs(e.movementX||0)+Math.abs(e.movementY||0)>2)raiz.classList.remove('controle')},{passive:true})});
  /* controle remoto: as setas levam ao botão mais próximo naquela direção e a página acompanha */
  if(TV)addEventListener('keydown',function(e){var K=e.keyCode||{ArrowLeft:37,ArrowUp:38,ArrowRight:39,ArrowDown:40}[e.key];if(!(K>=37&&K<=40)||e.altKey||e.ctrlKey)return;
    var a=document.activeElement,topo=$('topo'),dx=K===37?-1:K===39?1:0,dy=K===38?-1:K===40?1:0,H=innerHeight,r=a&&a!==document.body?a.getBoundingClientRect():null;
    if(a&&a.type==='range'&&dx||a&&a.id==='leo'&&a.controls)return;
    if(r&&!topo.contains(a)&&(r.bottom<-H||r.top>2*H))r=null;
    var noTopo=r&&topo.contains(a),x=r?r.left+r.width/2:innerWidth/2,y=r?r.top+r.height/2:dy>0?0:H/2,melhor=null,menor=1e9;
    if(noTopo&&dy>0){y=0;x=innerWidth/2}
    [].forEach.call(document.querySelectorAll('a[href],button'),function(b){if(b===a)return;var t=topo.contains(b),v=b.getBoundingClientRect(),c=getComputedStyle(b);if(!v.width||!v.height||c.visibility==='hidden'||c.pointerEvents==='none'||b.closest('.menu'))return;
      if(t&&!(noTopo&&dx)&&!(dy<0&&scrollY<H*.6&&!noTopo))return;if(noTopo&&dx&&!t)return;
      var lista=b.closest('.faixa,.rolo');if(!lista&&!t&&(v.right<0||v.left>innerWidth))return;
      var X=v.left+v.width/2-x,Y=v.top+v.height/2-y,f=dx?X*dx:Y*dy,l=Math.abs(dx?Y:X);if(f<4||dx&&l>Math.max(v.height,r?r.height:0)*.75||dy&&f>H*1.6)return;
      if(r&&dy&&lista&&lista===a.closest('.faixa,.rolo'))return;
      var d=f+l*(dx?3:.45)+(lista&&dy&&!b.closest('.meio')&&lista===faixa?H:0);if(d<menor){menor=d;melhor=b}});
    if(!melhor)return;e.preventDefault();var y0=scrollY;melhor.focus();var li=melhor.closest('li'),ul=melhor.closest('.faixa,.rolo');if(li&&ul)centro(ul,li,true);
    if(topo.contains(melhor)){if(dy<0)desliza(0);return}if(ab.contains(melhor)){desliza(0,y0);return}var v=melhor.closest('.noite,.painel,.tela')||melhor;v=v.getBoundingClientRect();desliza(scrollY+v.top+v.height/2-H*.54,y0)});
  function desliza(y,de){clearInterval(desliza.t);var a=de===undefined?scrollY:de,n=0;y=Math.max(0,y);window.scrollTo(0,a);desliza.t=setInterval(function(){n++;var k=1-Math.pow(1-n/16,3);window.scrollTo(0,a+(y-a)*k);if(n>=16)clearInterval(desliza.t)},20)}
  /* ?aparelho no fim do endereço: mostra o que foi reconhecido, para conferir em qualquer aparelho */
  if(/[?&]aparelho\b/.test(location.search)){var A=APARELHO,U=navigator.userAgent,ver=(U.match(/(Chrome|CriOS|Firefox|FxiOS|Version)\/(\d+)/)||[]),cx=document.createElement('div');cx.className='ficha-ap';
    [['Aparelho',{tv:'Televisão',celular:'Celular',tablet:'Tablet',computador:TV?'Televisão ou computador antigo':'Computador'}[A.tipo]],['Reconhecido por',A.como],['Navegador',(ver[1]==='Version'?'Safari':ver[1]||'outro')+' '+(ver[2]||'')],['Tela',screen.width+' x '+screen.height+', área '+innerWidth+' x '+innerHeight],['Estilo',ANTIGO?'compatível':'completo'],['Falta no navegador',A.falta.join(', ')||'nada'],['Efeitos',raiz.classList.contains('leve')?'leves':'todos'],['Vídeo da abertura',PROPRIO?fita().split('/').pop().split('?')[0]:'YouTube'],['Controle',TV?'setas do controle remoto':A.toque?'toque':'mouse e teclado']].forEach(function(l){var p=document.createElement('p'),b=document.createElement('b');b.textContent=l[0];p.append(b,l[1]);cx.append(p)});
    var id=document.createElement('small');id.textContent=U;var x=document.createElement('button');x.type='button';x.className='bt';x.textContent='Fechar';x.onclick=function(){cx.remove()};cx.append(id,x);document.body.append(cx)}

  /* ---------- vidro líquido: a borda desvia a imagem de trás, como lente ----------
     Só Chrome, Edge, Brave e afins aceitam o desvio; nos outros fica o vidro fosco do CSS. */
  var lente=0,NS='http://www.w3.org/2000/svg';
  function vidro(el){var w=Math.round(el.offsetWidth),h=Math.round(el.offsetHeight);if(w<8||h<8||el._w===w+'x'+h)return;el._w=w+'x'+h;
    var k=Math.max(w,h)>420?.5:1,W=Math.max(2,Math.round(w*k)),H=Math.max(2,Math.round(h*k)),r=Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius)||0,w/2,h/2)*k,
      aro=Math.min(30,Math.min(w,h)*.36)*k,cv=document.createElement('canvas'),cx,d,x,y;cv.width=W;cv.height=H;cx=cv.getContext('2d');d=cx.createImageData(W,H);
    for(y=0;y<H;y++)for(x=0;x<W;x++){var px=x+.5-W/2,py=y+.5-H/2,qx=Math.abs(px)-(W/2-r),qy=Math.abs(py)-(H/2-r),fora=Math.hypot(Math.max(qx,0),Math.max(qy,0)),dist=-(fora+Math.min(Math.max(qx,qy),0)-r),nx,ny;
      if(qx>0&&qy>0){nx=qx/(fora||1)*Math.sign(px);ny=qy/(fora||1)*Math.sign(py)}else if(qx>qy){nx=Math.sign(px);ny=0}else{nx=0;ny=Math.sign(py)}
      var t=Math.max(0,1-dist/aro),f=t*t*(1-.15*t),o=(y*W+x)*4;d.data[o]=128-nx*f*127;d.data[o+1]=128-ny*f*127;d.data[o+2]=128;d.data[o+3]=255}
    cx.putImageData(d,0,0);
    if(!el._id){el._id='lente'+(++lente);var f0=document.createElementNS(NS,'filter');f0.id=el._id;f0.setAttribute('filterUnits','userSpaceOnUse');f0.setAttribute('primitiveUnits','userSpaceOnUse');f0.setAttribute('color-interpolation-filters','sRGB');$('lentes').append(f0)}
    var fl=$(el._id);['x','y'].forEach(function(a){fl.setAttribute(a,0)});fl.setAttribute('width',w);fl.setAttribute('height',h);
    var forte=Math.min(90,Math.max(34,Math.min(w,h)*.55)),fosco=el.dataset.fosco||2.2;
    fl.innerHTML='<feGaussianBlur in="SourceGraphic" stdDeviation="'+fosco+'" result="b"/><feImage href="'+cv.toDataURL()+'" x="0" y="0" width="'+w+'" height="'+h+'" preserveAspectRatio="none" result="m"/><feDisplacementMap in="b" in2="m" scale="'+forte+'" xChannelSelector="R" yChannelSelector="G" result="d"/><feColorMatrix in="d" type="saturate" values="1.35"/>';
    el.style.backdropFilter='url(#'+el._id+')'}
  if(!FONE&&!raiz.classList.contains('leve')&&navigator.userAgentData&&navigator.userAgentData.brands.some(function(b){return b.brand==='Chromium'})&&window.ResizeObserver){
    var ro=new ResizeObserver(function(l){l.forEach(function(e){try{vidro(e.target)}catch(x){e.target.style.backdropFilter=''}})});
    [].forEach.call(document.querySelectorAll('.vidro'),function(e){ro.observe(e)})}
});
