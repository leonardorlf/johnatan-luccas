import html
P=html.escape(open('prompt.txt').read(),quote=False)
S='site'
def passos(l):return '<ol>'+''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a,b in l)+'</ol>'
pub=passos([
('Escolha a sua conta do Google','Tem que ser sua, para sempre. Pode ser um Gmail que você já usa ou uma conta do Google criada com o johnatanluccas@outlook.com.'),
('Crie o projeto no Firebase','Em um computador, entre em <a href="https://console.firebase.google.com">console.firebase.google.com</a>, crie um projeto com o nome Johnatan Luccas e aceite os termos. É o plano gratuito, sem cartão.'),
('Abra o Cloud Shell','É um terminal dentro do próprio Firebase, no menu da página. Não precisa instalar nada.'),
('Cole este comando e aperte Enter','Ele baixa o seu site e abre o assistente.<code id="cmd">cd ~ &amp;&amp; curl -fLO https://leonardorlf.github.io/johnatan-luccas/johnatan-site.zip &amp;&amp; unzip -o johnatan-site.zip -d site &amp;&amp; cd site &amp;&amp; bash assistente.sh</code><button type="button" data-c="cmd">Copiar comando</button>'),
('Digite 1 e siga a tela','Ele mostra um link. Entre com a mesma conta, copie o código e cole no terminal. Só você faz essa parte.'),
('Anote os dois endereços','No fim aparecem o endereço do site e o do painel, já no seu nome.')])
pai=''.join(f'<div><h3>{a}</h3><p>{b}</p></div>' for a,b in[
('Entrar','Abra o endereço do seu site com /painel no final, entre com o Google e salve na tela inicial do celular.'),
('Marcar um show','Aba Agenda. Coloque data, cidade e local. Show que já passou sai sozinho.'),
('Colocar uma música','Aba Músicas. Cole o link do Spotify e o do YouTube. A capa e o nome vêm sozinhos.'),
('Trocar o vídeo da abertura','Aba Clipes. Adicione o link do YouTube e toque em Usar na abertura.'),
('Publicar','Nada muda no site até você tocar em Publicar no site. Se errar, toque em Desfazer.')])
dom=passos([
('Domínio comprado','O johnatanluccas.com.br já está no seu nome, no KingHost. Primeiro publique o site na sua conta, no passo a passo acima.'),
('Ligue ao site','Abra o assistente de novo no Cloud Shell, com <code>cd ~/site && bash assistente.sh</code>, escolha a opção 2 e aperte Enter para usar o johnatanluccas.com.br.'.replace('&&','&amp;&amp;')),
('Copie os códigos','No KingHost, toque no domínio e em Gerenciar DNS. Adicione cada código igual ao da tela.'),
('Confira','A opção 3 diz o que falta. Leva algumas horas, às vezes um dia.')])
T=f'''<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><title>Um presente para Johnatan</title>
<meta name="claude:search" content="Página de entrega do site do cantor Johnatan Luccas. Reúne o link do site, o do painel, o passo a passo para publicar na conta dele, usar o painel e ligar o domínio, e um texto pronto para copiar e colar em uma IA. Visual preto e marrom com foto de palco. Guia, manual, handover.">
<meta property="og:title" content="Um presente para você, Johnatan"><meta property="og:description" content="Clique para abrir."><meta property="og:image" content="https://leonardorlf.github.io/johnatan-luccas/presente.jpg?3"><link rel="icon" href="icone.svg?2" type="image/svg+xml"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;800&display=swap">
<style>
:root{{color-scheme:dark;--bg:#000;--m:#2a160d;--c:#efe6df;--t:#c9b8ab}}
*{{box-sizing:border-box;min-width:0}}
@media (prefers-reduced-motion:reduce){{*,*::before,*::after{{animation:none!important;transition:none!important}}}}
html{{scroll-padding-top:20px}}
body{{margin:0;background:var(--bg);color:#fff;font:400 17px/1.55 Outfit,system-ui,sans-serif;overflow-x:clip}}
a{{color:inherit;text-underline-offset:3px;overflow-wrap:anywhere}}h1,h2,h3,p,ol{{margin:0}}h2{{font:500 clamp(30px,5vw,46px)/1.08 Outfit,sans-serif;text-wrap:balance}}h3{{font-weight:500;font-size:20px}}
section,header .in,footer{{padding:clamp(44px,7vw,92px) max(5vw,20px)}}.in{{max-width:1160px;margin:auto}}
.b,button{{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:0 26px;border-radius:50px;border:0;background:#fff;color:#000;font:500 17px Outfit,sans-serif;text-decoration:none;cursor:pointer}}
.b.v{{background:rgba(255,255,255,.14);color:#fff;border:1px solid rgba(255,255,255,.35)}}:focus-visible{{outline:3px solid #d99a6c;outline-offset:3px}}
code{{font:15px/1.6 ui-monospace,Menlo,Consolas,monospace;overflow-wrap:anywhere}}.p{{color:var(--t);max-width:62ch}}
</style></head><body>
@@PRESENTE@@
<style>
header{{position:relative;min-height:min(86svh,820px);display:grid;align-items:end;background:#000 url(palco.webp) 62% 0/cover}}
header::before{{content:"";position:absolute;inset:0;background:linear-gradient(transparent 30%,rgba(0,0,0,.72) 62%,#000)}}
header .in{{position:relative;width:100%;margin:0 auto;display:grid;gap:18px}}h1{{font:300 clamp(34px,8.4vw,76px)/1 Outfit,sans-serif;letter-spacing:-.01em}}h1 b{{font-weight:800}}.bs{{display:flex;flex-wrap:wrap;gap:12px}}
</style>
<header><div class="in"><h1><img src="logo.svg" alt="Johnatan Luccas" width="1020" height="137" style="display:block;width:min(100%,680px);height:auto"></h1><p style="max-width:52ch;font-size:19px">Seu site, seu painel e tudo o que você precisa para cuidar deles.</p>
<div class="bs"><a class="b" href="{S}/">Abrir o site</a><a class="b v" href="{S}/painel/">Abrir o painel</a><a class="b v" href="johnatan-site.zip" download>Baixar o site completo</a><a class="b v" href="#ia">Texto para a IA</a></div></div></header>
<style>.av{{background:var(--m)}}.av .in{{display:grid;gap:14px}}.av a{{display:block}}</style>
<section class="av"><div class="in"><h2>Hoje é uma apresentação. O oficial nasce na sua conta.</h2>
<p class="p">Os dois botões acima abrem a versão que o Léo preparou para você ver. Nela o painel abre sem login, e o que você mudar fica só no seu aparelho.</p>
<p class="p">Quando você publicar com o seu Google, o site passa a ser seu de verdade: só a sua conta entra no painel e ninguém mais muda nada.</p></div></section>
<style>
.g{{display:grid;gap:clamp(24px,4vw,64px)}}@media(min-width:860px){{.g{{grid-template-columns:minmax(0,5fr) minmax(0,7fr)}}}}.g>div:first-child{{display:grid;gap:14px;align-content:start}}
ol{{list-style:none;padding:0;counter-reset:n;display:grid}}li{{counter-increment:n;position:relative;padding:18px 0 18px 58px;border-top:1px solid rgba(255,255,255,.18);display:grid;gap:4px}}li::before{{content:counter(n);position:absolute;left:0;top:14px;font:300 34px/1 Outfit,sans-serif;color:#d99a6c}}li b{{font-weight:500;font-size:19px}}li span{{color:var(--t)}}
#cmd{{display:block;margin:8px 0 12px;padding:14px 16px;border-radius:14px;background:var(--m);color:#fff}}
</style>
<section id="publicar"><div class="in g"><div><h2>Colocar o site no seu nome</h2><p class="p">Você faz uma vez só. Dá para fazer com o Léo ou com a sua IA guiando, usando o texto do fim da página.</p></div>{pub}</div></section>
<style>.pn{{background:var(--c);color:#1b100a}}.pn .in{{display:grid;gap:32px}}.pn .q{{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:28px 40px}}.pn .q div{{display:grid;gap:6px;align-content:start;border-top:1px solid #1b100a;padding-top:14px}}.pn p{{color:#4a372c}}</style>
<section class="pn" id="painel"><div class="in"><h2>Mudar agenda, músicas e vídeos</h2><div class="q">{pai}</div></div></section>
<section id="dominio"><div class="in g"><div><h2>Ligar o johnatanluccas.com.br</h2><p class="p">É a única coisa paga, uma vez por ano. Não precisa contratar hospedagem.</p></div>{dom}</div></section>
<style>.ia{{background:var(--m)}}.ia .in{{display:grid;gap:18px}}.ia button{{justify-self:start}}pre{{margin:0;max-height:440px;overflow:auto;white-space:pre-wrap;overflow-wrap:anywhere;padding:22px;border-radius:18px;background:#000;color:#eadfd7;font:15px/1.6 Outfit,sans-serif}}footer{{color:var(--t)}}</style>
<section class="ia" id="ia"><div class="in"><h2>Texto para colar na sua IA</h2>
<p class="p">Copie, cole em uma conversa nova e, se ela aceitar arquivos, anexe o <a href="johnatan-site.zip" download>johnatan-site.zip</a>. Ela vai te guiar um passo de cada vez. Nunca digite sua senha na conversa.</p>
<button type="button" data-c="pr">Copiar o texto</button><pre id="pr" tabindex="0">{P}</pre></div></section>
<footer><div class="in"><p>Baixe e guarde o <a href="johnatan-site.zip" download>johnatan-site.zip</a>. Ele é a cópia completa do seu site.</p></div></footer>
<script>{{
document.querySelectorAll('[data-c]').forEach(b=>{{const t=b.textContent;b.onclick=async()=>{{const e=document.getElementById(b.dataset.c);
try{{await navigator.clipboard.writeText(e.textContent);b.textContent='Copiado'}}catch(x){{const r=document.createRange();r.selectNodeContents(e);const s=getSelection();s.removeAllRanges();s.addRange(r);b.textContent='Selecionado, agora toque em Copiar'}}
setTimeout(()=>b.textContent=t,3500)}}}})
}}</script><style>/* TV e navegador antigo */@supports not (width:min(1px,2px)){{html{{font-size:1.25vw}}body{{font-size:1.25vw}}.in{{max-width:none}}section,header .in,footer{{padding:5vw 8vw!important}}header{{min-height:92vh;display:flex;align-items:flex-end}}header::before{{top:0;right:0;bottom:0;left:0}}h1 img{{width:46vw!important;height:6.2vw!important}}h2{{font-size:2.8vw;margin-bottom:1.2vw}}h3,li b{{display:block;font-size:1.5vw!important}}header p{{font-size:1.5vw!important;margin:1.4vw 0}}.b,button{{display:inline-block;height:3.4vw;line-height:3.4vw;min-height:0;padding:0 1.8vw;font-size:1.2vw;margin:0 .8vw .8vw 0}}.p{{max-width:62vw;margin-bottom:1vw}}li{{padding:1.4vw 0 1.4vw 4vw}}.pn .q div{{margin-top:1.8vw}}pre{{max-height:60vh;font-size:1.1vw;margin-top:1vw}}code{{font-size:1.1vw}}}}
@media (max-width:760px){{@supports not (width:min(1px,2px)){{html,body{{font-size:17px}}h1 img{{width:86vw!important;height:11.6vw!important}}h2{{font-size:30px}}h3,li b,header p{{font-size:19px!important}}.b,button{{height:50px;line-height:50px;padding:0 24px;font-size:17px;margin:0 10px 10px 0}}.p{{max-width:none}}li{{padding:18px 0 18px 50px}}pre,code{{font-size:15px}}}}}}</style></body></html>'''
open('index.html','w').write(T.replace('@@PRESENTE@@',open('presente.html').read()))
