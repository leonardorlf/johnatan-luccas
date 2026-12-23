/* Conteúdo do site. Com o Firebase ligado, vale o que for publicado em /painel. */
var CONTEUDO_PADRAO = {
  whatsapp: '5541996505062', // telefone de shows publicado no Instagram dele
  email: 'contatojluccas@gmail.com',
  abertura: 'dDpAcXFo8-4',
  historia: '',
  /* nome, ano, Spotify, capa, áudio completo no YouTube oficial (canal Topic, da distribuidora) */
  musicas: [
    ['Saidinha', 2021, 'track:40DKmM32CYA62IMO8I0K11', 'https://i.scdn.co/image/ab67616d0000b2738c0ab0c45294edc2c688de8b', 'Cti-l7P3nH8'],
    ['Virando Freguês', 2020, 'album:05wAfyIvIoIan6FVk2prEX', 'https://i.scdn.co/image/ab67616d0000b273f57cc99a0eb06b9e30add60c', 'kM11O88tyqM'],
    ['Tô Indo Te Buscar', 2016, 'album:148RiezoJiL7GFtgOQdwd3', 'https://i.scdn.co/image/ab67616d0000b273b4cd8262a41cb12b9558e213', 'EmXTJC3oc-o'],
    ['Recomeçar', 2016, 'album:3jWjaQCbZDGjByJDi3fgLf', 'https://i.scdn.co/image/ab67616d0000b27323c98ab4b2494962ba342449', '8kNQXbvOCnQ'],
    ['É o Que Tem pra Hoje', 2016, 'album:6c7eGZ7QOERfnJlGX8wvfF', 'https://i.scdn.co/image/ab67616d0000b273380c0ad91aedc05ef71d9107', 'qwqDUwsSgcs'],
    ['Vem Que Tem', '', 'album:3y8LWkQK7bayVcCOfaZxuG', 'https://i.scdn.co/image/ab67616d0000b2736e43b50c1a15aed08c4bca89', '5fpwhyKwEcs']
  ],
  clipes: [
    ['N2cstR5-d50', 'Virando Freguês'], ['dDpAcXFo8-4', 'Saidinha'], ['-98hemQpc5I', 'Tô Indo Te Buscar'],
    ['ePs0Euf2dHA', 'Mil Anos, de Jorge e Mateus'], ['UAwFl3TrcVo', '10%, de Maiara e Maraisa']
  ],
  shows: []
};
var LOCAL = /^(localhost|127\.0\.0\.1|.*\.github\.io)$/.test(location.hostname);
/* o Firebase Hosting entrega a configuração do projeto neste endereço */
function configFirebase() {
  return fetch('/__/firebase/init.json').then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
}
function juntar(x) { return Object.assign({}, CONTEUDO_PADRAO, x || {}); }
function buscarPublicado() {
  if (LOCAL) { try { return Promise.resolve(JSON.parse(localStorage.getItem('jl-conteudo'))); } catch (e) { return Promise.resolve(null); } }
  return configFirebase().then(function (c) {
    if (!c) return null;
    return fetch('https://firestore.googleapis.com/v1/projects/' + c.projectId + '/databases/(default)/documents/site/publico?key=' + c.apiKey)
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { return d && JSON.parse(d.fields.json.stringValue); });
  }).catch(function () { return null; });
}
/* nunca deixa a página esperando mais de 2 segundos */
function carregarConteudo() {
  return Promise.race([buscarPublicado(), new Promise(function (ok) { setTimeout(ok, 2000); })]).then(juntar);
}
