import html
P=html.escape(open('prompt.txt').read(),quote=False)
CMD='bash &lt;(curl -fsSL https://raw.githubusercontent.com/leonardorlf/site-johnatan-luccas/main/ligar.sh)'
def ol(l):return '<ol>'+''.join(f'<li><b>{a}</b><span>{b}</span></li>' for a,b in l)+'</ol>'
def L(u,t=None):return f'<a href="{u}">{t or u.split("//")[1].rstrip("/")}</a>'
def cod(i,t,b):return f'<code id="{i}">{t}</code><button type="button" data-c="{i}">{b}</button>'
T=f'''<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>Guia do site do Johnatan Luccas</title><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><meta property="og:title" content="Guia do seu site"><meta property="og:description" content="Todos os passos para o site ser 100% seu, com a ajuda da sua IA."><meta property="og:image" content="https://leonardorlf.github.io/johnatan-luccas/compartilhar.jpg?2"><link rel="icon" href="../icone.svg?2" type="image/svg+xml">
<style>
@font-face{{font-family:Marca;src:url(../site/assets/outfit.woff2) format('woff2');font-weight:100 900;font-display:swap}}
:root{{color-scheme:dark}}*{{box-sizing:border-box;min-width:0}}html{{scroll-behavior:smooth}}
body{{margin:0;background:#000;color:#fff;font:400 18px/1.55 Marca,Outfit,system-ui,sans-serif}}
main,header,footer{{max-width:780px;margin:auto;padding:0 20px}}header{{padding-top:44px}}header img{{display:block;width:min(100%,330px);height:auto;margin-bottom:34px}}
h1,h2,h3,p,ol,ul{{margin:0}}h1{{font-weight:400;font-size:clamp(34px,8vw,54px);line-height:1.06;letter-spacing:-.02em;text-wrap:balance}}h2{{font-weight:500;font-size:clamp(27px,6vw,36px);line-height:1.12;text-wrap:balance}}h3{{font-weight:500;font-size:21px}}
.p{{color:#cdbcaf}}header .p{{margin-top:16px}}a{{color:#f0c493;text-underline-offset:3px;overflow-wrap:anywhere}}
section{{padding:54px 0 0;display:grid;gap:16px;scroll-margin-top:0}}
nav ul{{list-style:none;padding:0;margin-top:28px;display:grid;border-top:1px solid #3a2a20}}nav a{{display:block;padding:13px 0;border-bottom:1px solid #3a2a20;color:#fff;text-decoration:none}}nav a:hover{{color:#f0c493}}
ol{{list-style:none;padding:0;counter-reset:n;display:grid}}li{{line-height:1.5}}ol>li{{counter-increment:n;position:relative;padding:16px 0 16px 50px;border-top:1px solid #3a2a20;display:grid;gap:4px}}ol>li::before{{content:counter(n);position:absolute;left:0;top:13px;font-size:28px;line-height:1.2;color:#d99a6c}}ol b{{font-weight:500;font-size:19px}}ol span{{color:#cdbcaf}}ol span b,.p b{{font-size:inherit;color:#fff;font-weight:500}}
.q{{list-style:none;padding:0;display:grid}}.q li{{border-top:1px solid #3a2a20;padding:14px 0;display:grid;gap:2px}}.q b{{font-weight:500;font-size:19px}}.q span{{color:#cdbcaf}}
code{{display:block;margin:10px 0 12px;padding:14px 16px;border-radius:12px;background:#24140c;color:#fff;font:15px/1.6 ui-monospace,Menlo,Consolas,monospace;overflow-wrap:anywhere;white-space:pre-wrap}}#ia{{max-height:320px;overflow:auto;font-size:14px}}
button{{justify-self:start;min-height:50px;padding:0 26px;border-radius:50px;border:0;background:#fff;color:#000;font:500 17px Marca,Outfit,sans-serif;cursor:pointer}}:focus-visible{{outline:3px solid #d99a6c;outline-offset:3px}}
.av{{background:#24140c;border-radius:14px;padding:16px 18px;color:#e9dcd2}}
details{{border-top:1px solid #3a2a20;padding:14px 0}}summary{{cursor:pointer;font-weight:500;font-size:19px}}details p{{margin-top:8px;color:#cdbcaf}}footer{{padding:60px 20px 70px;color:#cdbcaf}}
@media (prefers-reduced-motion:reduce){{html{{scroll-behavior:auto}}}}
</style></head><body>
<header><img src="../logo.svg" alt="Johnatan Luccas" width="1020" height="137"><h1>O site é seu. Aqui está como mandar nele.</h1><p class="p">O site, o painel e o domínio já estão no seu nome. Falta guardar o código no seu GitHub e ligar a sua IA. Você faz uma vez só, em um computador, e depois cuida de tudo pelo celular.</p>
<nav aria-label="Partes do guia"><ul><li><a href="#tem">O que já é seu</a></li><li><a href="#contas">Passo 1. Proteger as suas contas</a></li><li><a href="#github">Passo 2. Criar o GitHub e ligar ao site</a></li><li><a href="#suaia">Passo 3. Ligar a sua IA, Claude ou Codex</a></li><li><a href="#mudar">Passo 4. Pedir uma mudança, aprovar e desfazer</a></li><li><a href="#painel">Mudar agenda e músicas sem IA</a></li><li><a href="#todo-ano">O que lembrar todo ano</a></li><li><a href="#prova">Conferir se está tudo no seu nome</a></li><li><a href="#ajuda">Se algo der errado</a></li></ul></nav></header>
<main>
<section id="tem"><h2>O que já é seu</h2><ul class="q">
<li><b>O site</b><span>{L('https://johnatanluccas.com.br')}</span></li>
<li><b>O painel</b><span>{L('https://jluccas.web.app/painel/')}. Entra com o seu Google. Muda agenda, músicas, clipes, telefone e história.</span></li>
<li><b>A hospedagem</b><span>Firebase, do Google, projeto <b>jluccas</b>. É gratuita. Entra com o mesmo Google.</span></li>
<li><b>O domínio</b><span>johnatanluccas.com.br, no KingHost, registrado no seu nome.</span></li>
<li><b>O código</b><span>Vai para o seu GitHub no passo 2.</span></li></ul></section>

<section id="contas"><h2>Passo 1. Proteger as suas contas</h2><p class="p">Quem entra nessas contas manda no site. Use uma senha diferente em cada uma e não passe para ninguém, nem para a IA.</p>{ol([
('Google','Entre em '+L('https://myaccount.google.com/security')+' com o Gmail que você usou no Firebase. Ative a <b>verificação em duas etapas</b> e confira o telefone de recuperação. O Google exige isso para o passo 2.'),
('KingHost','Entre em '+L('https://painel.kinghost.com.br')+' e veja se a senha está guardada. Essa conta controla o seu endereço.'),
('E-mail do KingHost','É o johnatanluccas@outlook.com. O aviso de renovação chega nele, então ative a verificação em duas etapas nele também.')])}</section>

<section id="github"><h2>Passo 2. Criar o GitHub e ligar ao site</h2><p class="p">O GitHub guarda o código e o histórico de tudo que muda. Depois de ligado, o que você aprovar ali vai ao ar sozinho.</p>{ol([
('Crie a conta','Entre em '+L('https://github.com/signup')+', com o mesmo Gmail. O plano gratuito basta. Escolha um nome de usuário simples, porque ele aparece no endereço.'),
('Ative a verificação em duas etapas','Em '+L('https://github.com/settings/security')+'. Guarde os códigos de recuperação que ele mostrar.'),
('Abra o terminal do Google','Clique em '+L('https://shell.cloud.google.com/?show=terminal','Cloud Shell')+' e entre com o Google do Firebase. Abre uma tela preta, dentro do navegador. Não instala nada. Se pedir para aceitar os termos ou autorizar, é você quem confirma.'),
('Cole este comando e aperte Enter',cod('cmd',CMD,'Copiar comando')),
('Siga a tela','Ela mostra um código de 8 letras e números. Copie, aperte Enter, abra '+L('https://github.com/login/device')+', cole e toque em <b>Authorize</b>. Volte à tela preta e responda <b>s</b> se o usuário for o seu.'),
('Espere o PRONTO','Leva alguns minutos. O programa copia o site para o seu GitHub, liga ao Firebase e publica. No fim aparece o endereço do seu código. Guarde.')])}
<p class="av">Se parar no meio, rode o mesmo comando de novo. Ele continua de onde parou, e o site que está no ar não cai.</p></section>

<section id="suaia"><h2>Passo 3. Ligar a sua IA</h2><p class="p">Escolha uma das duas. As duas leem sozinhas as regras do site, que já estão no seu GitHub. Precisa de um plano pago: <b>Claude Pro</b> ou acima, ou <b>ChatGPT Plus</b> ou acima.</p>
<h3>Se for o Claude</h3>{ol([
('Abra o Claude Code','Entre em '+L('https://claude.ai/code')+'. No celular, é a aba <b>Code</b> do aplicativo do Claude.'),
('Conecte o GitHub','Ele pede para entrar no GitHub. Autorize.'),
('Escolha o site','Toque no seletor de repositório, perto da caixa de texto, e escolha <b>site-johnatan-luccas</b>.'),
('Cole o texto para a IA','É o texto logo abaixo. Depois é só conversar.')])}
<h3>Se for o Codex, do ChatGPT</h3>{ol([
('Abra o Codex','Entre em '+L('https://chatgpt.com/codex')+' com a sua conta do ChatGPT.'),
('Conecte o GitHub','Autorize e libere o repositório <b>site-johnatan-luccas</b>.'),
('Crie o ambiente','Escolha esse repositório e deixe as opções como vierem. É uma vez só.'),
('Cole o texto para a IA','É o texto abaixo. Depois é só conversar.')])}
<h3>Texto para a IA</h3><p class="p">Também serve em uma conversa comum, para tirar dúvidas ou ser guiado em qualquer passo deste guia.</p><code id="ia">{P}</code><button type="button" data-c="ia">Copiar o texto</button></section>

<section id="mudar"><h2>Passo 4. Pedir, aprovar e desfazer</h2>{ol([
('Peça','Escreva como falaria com uma pessoa. Exemplos: "Troque a foto da biografia por esta", "Coloque um botão do TikTok no rodapé", "O título está cortado no meu celular, veja a foto".'),
('Peça o pull request','Quando a IA terminar, diga: <b>abra o pull request</b>. É o pedido de mudança, que fica esperando a sua aprovação. Nada mudou no site ainda.'),
('Aprove','Abra o pedido no GitHub. Se estiver com o sinal verde, toque em <b>Merge pull request</b> e em <b>Confirm merge</b>. Se estiver vermelho, não aprove: mande o erro para a IA.'),
('Confira','Espere uns 3 minutos e abra o site no celular.'),
('Desfaça, se não gostar','No mesmo pedido, toque em <b>Revert</b> e aprove o novo pedido que ele cria. O site volta ao que era.')])}</section>

<section id="painel"><h2>Mudar agenda e músicas sem IA</h2><p class="p">Para o dia a dia, use o painel. É mais rápido.</p><ul class="q">
<li><b>Entrar</b><span>{L('https://jluccas.web.app/painel/')}, com o seu Google. Salve na tela inicial do celular.</span></li>
<li><b>Agenda</b><span>Data, cidade e local. Show que já passou sai sozinho.</span></li>
<li><b>Músicas</b><span>Cole o link do Spotify e o do YouTube.</span></li>
<li><b>Clipes</b><span>Cole o link do YouTube e toque em Usar na abertura.</span></li>
<li><b>Publicar</b><span>Nada muda até tocar em Publicar no site. Se errar, toque em Desfazer.</span></li></ul></section>

<section id="todo-ano"><h2>O que lembrar todo ano</h2><ul class="q">
<li><b>Renovar o domínio</b><span>No KingHost, antes de 25 de dezembro. Se não renovar, o endereço para de funcionar e outra pessoa pode registrar. É a única conta do site.</span></li>
<li><b>Não aceitar o que não precisa</b><span>Hospedagem do KingHost, plano Blaze do Firebase e plano pago do GitHub não são necessários.</span></li>
<li><b>Limite de visitas</b><span>O plano gratuito do Firebase aguenta em torno de 200 visitas novas por dia. Se um dia lotar, o site volta no dia seguinte. Se virar rotina, peça à sua IA para mostrar as opções.</span></li></ul></section>

<section id="prova"><h2>Conferir se está tudo no seu nome</h2>{ol([
('Firebase','Em '+L('https://console.firebase.google.com/project/jluccas/settings/iam','Usuários e permissões')+', você aparece como <b>Proprietário</b>.'),
('Domínio','Em '+L('https://registro.br/tecnologia/ferramentas/whois/?search=johnatanluccas.com.br','registro.br')+', o titular é você.'),
('GitHub','No seu perfil aparece o repositório <b>site-johnatan-luccas</b>. Em <b>Actions</b>, a última publicação está com o sinal verde.'),
('Painel','Mude algo pequeno, publique e veja no site.'),
('Computador do Léo','A sua conta ficou ligada ao programa de publicação no computador dele. Quando o GitHub estiver publicando, peça para ele desligar.')])}</section>

<section id="ajuda"><h2>Se algo der errado</h2>
<details><summary>O comando do passo 2 parou</summary><p>Rode de novo. Se repetir, copie a tela inteira e mande para a sua IA junto com o texto do passo 3. Confira antes se você entrou com o mesmo Google do Firebase.</p></details>
<details><summary>O pedido ficou vermelho no GitHub</summary><p>É a conferência automática: ela achou algo quebrado e não deixou publicar. O site no ar continua normal. Diga à IA: "a conferência deu erro, veja e corrija".</p></details>
<details><summary>O site saiu do ar</summary><p>Veja se o domínio está pago no KingHost. Depois abra {L('https://jluccas.web.app')}: se ele abrir, o problema é no domínio. Se não abrir, veja o uso no Firebase, em Hosting.</p></details>
<details><summary>Não consigo entrar no painel</summary><p>Ele só aceita o Google que você usou no Firebase. Saia das outras contas ou abra em uma janela anônima.</p></details>
<details><summary>Quero trocar de IA</summary><p>É só conectar a outra ao GitHub e colar o mesmo texto. O site não depende de nenhuma delas.</p></details></section>
</main><footer>Feito pelo Léo, de presente de Natal, em 2026.</footer>
<script>document.addEventListener('click',function(e){{var b=e.target.closest('[data-c]');if(!b)return;var el=document.getElementById(b.dataset.c),t=el.textContent,v=b.textContent;function ok(){{b.textContent='Copiado';setTimeout(function(){{b.textContent=v}},2200)}}function sel(){{var r=document.createRange();r.selectNodeContents(el);var s=getSelection();s.removeAllRanges();s.addRange(r);try{{document.execCommand('copy')?ok():0}}catch(x){{}}}}navigator.clipboard?navigator.clipboard.writeText(t).then(ok,sel):sel()}})</script>
</body></html>'''
import os;os.makedirs('guia',exist_ok=True);open('guia/index.html','w').write(T)
