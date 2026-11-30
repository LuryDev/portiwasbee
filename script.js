/* ==========================================================
   WasBee — portfólio
   1) CONTATOS: preencha (vazio = não aparece)
   2) SERVIÇOS: textos dos cartões
   3) PROJETOS: para adicionar, copie o bloco do Plannexus.
      Aparecem na ordem da lista (página Projetos e destaques do início).
      O topo do início usa o primeiro com formato 'celular'.
      Prints: coloque os arquivos na pasta projetos/ (de preferência .webp,
      que é leve) e confira se o nome no 'src' é igual ao do arquivo.
      Se 'link' tiver um endereço, aparece o botão "Ver no ar".
   4) DÚVIDAS: perguntas frequentes da página inicial
   ========================================================== */

const CONTATOS = {
  whatsapp: '5513996460498',   // só números, com DDI e DDD. Ex.: '5511987654321' (liga o formulário e o botão flutuante)
  email: '',      // ex.: 'contato@wasbee.com.br'
  instagram: '',  // só o usuário, sem @
};

const SERVICOS = [
  { nome: 'Portfólio digital', novo: true, cor: 'var(--vermelho)',
    texto: 'Seu trabalho em fotos grandes, com botão para o WhatsApp. O link da bio.',
    para: 'Fotógrafos, arquitetos, confeiteiras' },
  { nome: 'Landing page', cor: 'var(--laranja)',
    texto: 'Uma página para vender um curso, lotar um evento ou captar contatos.',
    para: 'Lançamentos e campanhas' },
  { nome: 'Sistema básico', cor: 'var(--azul)',
    texto: 'Clientes, agenda, estoque ou pedidos num lugar só, no lugar da planilha.',
    para: 'Comércios, clínicas, salões' },
  { nome: 'Sistema complexo', cor: 'var(--vermelho)',
    texto: 'Plataformas com login, perfis de acesso e pagamento on-line.',
    para: 'Portais e marketplaces' },
  { nome: 'Aplicativo', cor: 'var(--amarelo)',
    texto: 'App para celular, da primeira tela até a publicação.',
    para: 'Pedidos, agendamentos, assinaturas' },
  { nome: 'Design', cor: 'var(--laranja)',
    texto: 'Logo, identidade da marca, telas e posts para as redes.',
    para: 'Marcas novas ou renovadas' },
  { nome: 'Banco de dados', cor: 'var(--azul)',
    texto: 'Informações espalhadas organizadas num lugar seguro, com cópia.',
    para: 'Quem tem muito dado e não acha nada' },
  { nome: 'Manutenção', cor: 'var(--vermelho)',
    texto: 'Correções, atualizações e alguém para chamar. Plano mensal.',
    para: 'Quem já tem algo no ar' },
];

const PROJETOS = [
  {
    id: 'atrazul',
    nome: 'Atrazul e Azuli',
    chamada: '1º lugar na apresentação de projetos da Azul',
    formato: 'navegador',
    tags: ['Companhia aérea', 'Premiado', 'Seletiva Azul 2026'],
    premio: {
      titulo: '1º lugar na apresentação de projetos da Azul',
      texto: 'Seletiva Azul 2026, na visita técnica à companhia.',
    },
    resumo: 'Sistema que descobre por que cada voo atrasou, com a Azuli, uma assistente que sugere o motivo.',
    desafio: 'Quando o primeiro voo de um avião atrasa, todos os seguintes atrasam junto, como dominó. No fim do dia, ninguém sabe qual foi o problema de verdade.',
    solucao: 'Um painel que segue o dia de cada avião e aponta onde o atraso começou. O funcionário conta o que houve com as próprias palavras e a Azuli sugere o motivo. Ela aprende a cada confirmação.',
    funcionalidades: [
      'Todos os voos do dia, avião por avião',
      'Relatório de tempo perdido e por quê',
      'Áreas separadas para equipe e passageiros',
    ],
    dificuldades: [
      'Separar a causa dos atrasos em cadeia',
      'Entender o mesmo problema escrito de jeitos diferentes',
    ],
    ficha: { 'Para quem': 'Companhia aérea', Ano: '2026' },
    link: '',                      // endereço do site; se preencher, aparece o botão "Ver no ar"
    cor: '#0A1B4D',
    botao: 'Quero um sistema assim',
    prints: [
      { src: 'projetos/atrazul-tela-1-login.webp', legenda: 'Tela de acesso da equipe' },
      { src: 'projetos/azul-2.webp', legenda: 'Azuli sugerindo o motivo' },
      { src: 'projetos/azul-3.webp', legenda: 'Confirmação dos motivos' },
      { src: 'projetos/azul-4.webp', legenda: 'Relatório do dia' },
      { src: 'projetos/azul-certificado.webp', legenda: 'Certificado de 1º lugar' },
    ],
  },
  {
    id: 'analytica',
    nome: 'Analytica',
    chamada: 'Recrutamento com ajuda de inteligência artificial',
    formato: 'navegador',
    tags: ['Recrutamento', 'Inteligência artificial', 'Sistema on-line'],
    resumo: 'Sistema para empresas contratarem com mais precisão: organiza as vagas e analisa currículos com ajuda de inteligência artificial.',
    desafio: 'Uma vaga pode receber centenas de currículos. Ler um por um leva dias, e a escolha acaba dependendo de impressão.',
    solucao: 'O Analytica lê os currículos, compara com o que a vaga pede e mostra por que cada candidato combina ou não. A decisão continua com o recrutador, agora com dados.',
    funcionalidades: [
      'Até 50 currículos analisados de uma vez, sem cadastro',
      'Nota de cada candidato, com o motivo de cada ponto',
      'Áreas separadas para empresas e candidatos',
    ],
    ficha: { 'Para quem': 'Equipes de recrutamento', Status: 'No ar' },
    link: 'https://analytica-indol.vercel.app/',
    cor: '#1A2FC4',
    botao: 'Quero um sistema assim',
    prints: [
      { src: 'projetos/analytica-1.webp', legenda: 'Página inicial' },
      { src: 'projetos/analytica-2.webp', legenda: 'Por que usar o Analytica' },
      { src: 'projetos/analytica-3.webp', legenda: 'Triagem de currículos' },
    ],
  },
  {
    id: 'aumor',
    nome: 'Clínica Au-mor',
    chamada: 'Site para clínica veterinária e pet shop',
    formato: 'navegador',
    tags: ['Site institucional', 'Pet shop e veterinária', 'Demonstração'],
    resumo: 'Site para clínica veterinária e pet shop: mostra os serviços, as fotos dos pets atendidos e leva o cliente direto para o WhatsApp.',
    desafio: 'Muita clínica e pet shop tem site difícil de achar, confuso e que não aparece no Google. O cliente desiste antes de marcar o banho.',
    solucao: 'Um site leve e alegre, com os serviços separados por tipo, um mural de fotos dos pets e um formulário que monta a mensagem de agendamento e envia pelo WhatsApp.',
    funcionalidades: [
      'Serviços separados: banho e tosa, saúde e loja',
      'Mural com fotos dos pets atendidos',
      'Mensagem de agendamento pronta no WhatsApp',
    ],
    ficha: { 'Para quem': 'Clínicas e pet shops', Tipo: 'Site de demonstração' },
    link: '',
    cor: '#0058CC',
    botao: 'Quero um site assim',
    prints: [
      { src: 'projetos/aumor-1.webp', legenda: 'Página inicial' },
      { src: 'projetos/aumor-2.webp', legenda: 'Sobre a clínica' },
      { src: 'projetos/aumor-3.webp', legenda: 'Serviços' },
      { src: 'projetos/aumor-4.webp', legenda: 'Mural de pets' },
      { src: 'projetos/aumor-5.webp', legenda: 'Contato e agendamento' },
    ],
  },
  {
    id: 'plannexus',
    nome: 'Plannexus',
    chamada: 'Aplicativo para organizar festas e eventos',
    formato: 'celular',            // 'celular' (prints de app) ou 'navegador' (prints de site)
    tags: ['Aplicativo', 'Projeto de TCC', 'Eventos'],
    resumo: 'App para organizar festas e eventos, com o Nexus, um assistente que ajuda a planejar.',
    desafio: 'Convidados no WhatsApp, orçamento no caderno, tarefas de cabeça. Algo sempre fica para a última hora.',
    solucao: 'Tudo do evento num lugar só, e o Nexus sugerindo o que fazer.',
    funcionalidades: [
      'Eventos com data, local e contagem para o dia',
      'Tarefas com barra de progresso',
      'Orçamento e saldo do evento',
    ],
    ficha: { Origem: 'Projeto de TCC', Ano: '2026' },
    link: 'https://plannexus.vercel.app/index.html',
    cor: '#4B2BB8',
    botao: 'Quero um app assim',
    prints: [
      { src: 'projetos/plannexus-1.webp', legenda: 'Painel de eventos' },
      { src: 'projetos/plannexus-2.webp', legenda: 'Página do evento' },
      { src: 'projetos/plannexus-3.webp', legenda: 'Tarefas e financeiro' },
    ],
  },
  {
    id: 'nosso-cantinho',
    nome: 'Nosso Cantinho',
    chamada: 'Um cantinho online para casais passarem o tempo juntos',
    formato: 'navegador',
    tags: ['Projeto pessoal', 'Site e aplicativo', 'Para casais'],
    resumo: 'Site e aplicativo para casais passarem o tempo juntos: cartinhas, listas, calendário, memórias, cinema e jogos num só lugar.',
    desafio: 'Mensagem num app, fotos em outro, filme combinado em outro. As coisas do casal ficam espalhadas e se perdem.',
    solucao: 'Um espaço só dos dois, no computador e no celular. Dá para escrever cartinhas, guardar memórias, assistir a um vídeo do YouTube juntos com chat e jogar sem sair do site.',
    funcionalidades: [
      'Cartinhas com rascunhos, enviadas e recebidas',
      'Cinema para assistir junto, com chat',
      'Pergunta do dia, jogo da velha, forca e quadro branco',
    ],
    ficha: { Tipo: 'Projeto pessoal', Autor: 'Luiz Miguel' },
    link: '',
    cor: '#1F56C4',
    botao: 'Quero algo assim',
    prints: [
      { src: 'projetos/nosso-cantinho-capa.webp', legenda: 'Telas do Nosso Cantinho: início, cartinhas, cinema e diversão' },
      { src: 'projetos/nosso-cantinho-inicio.webp', legenda: 'Início' },
      { src: 'projetos/nosso-cantinho-cartinhas.webp', legenda: 'Cartinhas' },
      { src: 'projetos/nosso-cantinho-cinema.webp', legenda: 'Cinema' },
      { src: 'projetos/nosso-cantinho-diversao.webp', legenda: 'Diversão' },
    ],
  },
];

const DUVIDAS = [
  ['Quanto custa?', 'Depende do que o projeto precisa. Depois da primeira conversa você recebe o valor fechado, por escrito.'],
  ['Quanto tempo demora?', 'Uma landing page ou portfólio fica pronto em poucas semanas. Sistemas e apps, a gente combina por etapas.'],
  ['Preciso ter domínio e hospedagem?', 'Não. A gente orienta e cuida da publicação para você.'],
  ['Consigo mudar textos e fotos depois?', 'Sim. Você pode pedir ajustes ou ter o plano de manutenção mensal.'],
  ['Vocês atendem fora da minha cidade?', 'Sim. Tudo é feito on-line, por chamada e WhatsApp.'],
];

/* ---------------- daqui para baixo não precisa mexer ---------------- */
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const $ = (id) => document.getElementById(id);
const zapNumero = CONTATOS.whatsapp.replace(/\D/g, '');
const linkZap = (texto) => `https://wa.me/${zapNumero}?text=${encodeURIComponent(texto)}`;

// ---- Tema claro/escuro ----
const raiz = document.documentElement;
const botaoTema = $('tema');
const atualizaBotao = () => {
  const escuro = raiz.dataset.tema === 'escuro';
  botaoTema.setAttribute('aria-label', escuro ? 'Ativar tema claro' : 'Ativar tema escuro');
  botaoTema.setAttribute('aria-pressed', String(escuro));
};
botaoTema.addEventListener('click', () => {
  const escuro = raiz.dataset.tema !== 'escuro';
  if (escuro) raiz.dataset.tema = 'escuro'; else delete raiz.dataset.tema;
  try { localStorage.setItem('wasbee-tema', escuro ? 'escuro' : 'claro'); } catch (e) { /* sem armazenamento */ }
  atualizaBotao();
});
atualizaBotao();

// ---- Botões de WhatsApp: com número, abrem o WhatsApp; sem número, levam ao formulário ----
function ligaZap(raizEl = document) {
  if (!zapNumero) return;
  raizEl.querySelectorAll('[data-zap]').forEach((a) => {
    a.href = linkZap(a.dataset.zap);
    a.target = '_blank'; a.rel = 'noopener';
  });
}

// ---- Tela ampliada ----
const zoom = $('zoom');
const abrirZoom = (src, alt) => {
  const img = $('zoom-img');
  img.src = src; img.alt = alt;
  if (zoom.showModal) zoom.showModal(); else window.open(src, '_blank');
};
$('zoom-fechar').addEventListener('click', () => zoom.close());
zoom.addEventListener('click', (e) => { if (e.target === zoom) zoom.close(); });

// ---- Projetos ----
function prepara(p) {
  const lista = (p.prints || []).filter(Boolean).map((x) => (typeof x === 'string' ? { src: x, legenda: '' } : x)).filter((x) => x.src);
  return { ...p, okPrints: lista };
}

// Topo do início: os celulares sobem para o lugar quando as telas terminam de carregar (uma vez só)
function vitrine(p) {
  const v = $('vitrine');
  const tres = p.okPrints.slice(0, 3);
  if (!v || !tres.length) return;
  v.innerHTML = tres.map((x) => `<div class="celular"><img src="${esc(x.src)}" alt="" /></div>`).join('');
  const imagens = [...v.querySelectorAll('img')].map((i) => (i.decode ? i.decode().catch(() => {}) : Promise.resolve()));
  Promise.race([Promise.all(imagens), new Promise((r) => setTimeout(r, 1500))]).then(() => v.classList.add('entra'));
}

// capa com o nome do projeto, usada enquanto não houver prints
function capaHTML(p) {
  return `<div class="capa" style="--cor:${esc(p.cor)}"><strong>${esc(p.nome)}</strong><span>${esc(p.chamada || '')}</span></div>`;
}

function galeria(p) {
  if (!p.okPrints.length) return `<div class="navegador"><div class="nav-barra"><i></i><i></i><i></i></div>${capaHTML(p)}</div>`;
  if (p.formato === 'navegador') {
    const [prim, ...resto] = p.okPrints;
    const bt = (x, cls) => `<button type="button" class="${cls}" data-zoom-src="${esc(x.src)}" aria-label="Ampliar: ${esc(x.legenda || p.nome)}"><img src="${esc(x.src)}" alt="${esc(x.legenda || p.nome)}" loading="lazy" /></button>`;
    return `<div class="navegador"><div class="nav-barra"><i></i><i></i><i></i></div>${bt(prim, 'tela')}</div>
      ${resto.length ? `<div class="telas-extra">${resto.map((x) => `<figure>${bt(x, 'tela-p')}<figcaption>${esc(x.legenda)}</figcaption></figure>`).join('')}</div>` : ''}`;
  }
  return `<div class="galeria-celular" style="--cor:${esc(p.cor)}">
      ${p.okPrints.map((x, i) => `<button type="button" data-zoom-src="${esc(x.src)}" aria-label="Ampliar tela ${i + 1}: ${esc(x.legenda || p.nome)}"><div class="celular"><img src="${esc(x.src)}" alt="${esc(x.legenda || `Tela ${i + 1} do ${p.nome}`)}" loading="lazy" /></div></button>`).join('')}
    </div>
    <p class="galeria-legenda">${p.okPrints.map((x) => esc(x.legenda)).filter(Boolean).join(' / ')}</p>`;
}

function caseHTML(p) {
  const el = document.createElement('article');
  el.className = 'case';
  if (p.id) el.id = p.id;
  el.innerHTML = `
    <div class="case-galeria">${galeria(p)}</div>
    <div class="case-info">
      <div class="tags">${(p.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
      <h2>${esc(p.nome)}</h2>
      <p class="resumo">${esc(p.resumo)}</p>
      ${p.premio ? `<div class="premio"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10v4a5 5 0 0 1-10 0V3Zm-3 1h3v3a3 3 0 0 1-3-3Zm13 0h3a3 3 0 0 1-3 3V4Zm-6 9h2v3h3v3H8v-3h3v-3Z"/></svg><div><strong>${esc(p.premio.titulo)}</strong><p>${esc(p.premio.texto)}</p></div></div>` : ''}
      ${p.desafio ? `<div class="bloco"><h3>O problema</h3><p>${esc(p.desafio)}</p></div>` : ''}
      ${p.solucao ? `<div class="bloco"><h3>O que construímos</h3><p>${esc(p.solucao)}</p>${p.funcionalidades?.length ? `<ul>${p.funcionalidades.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}</div>` : ''}
      ${p.dificuldades?.length ? `<div class="bloco"><h3>O mais difícil</h3><ul>${p.dificuldades.map((f) => `<li>${esc(f)}</li>`).join('')}</ul></div>` : ''}
      ${p.ficha ? `<dl class="ficha">${Object.entries(p.ficha).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''}
      <div class="acoes">
        <a class="btn btn-laranja" href="index.html#orcamento" data-zap="${esc(`Oi, WasBee! Vi o ${p.nome} no site e quero algo parecido.`)}">${esc(p.botao || 'Quero um projeto assim')}</a>
        ${p.link ? `<a class="btn btn-contorno-escuro" href="${esc(p.link)}" target="_blank" rel="noopener">Ver no ar<span class="so-leitor"> (abre em outra aba)</span></a>` : ''}
      </div>
    </div>`;
  el.querySelectorAll('[data-zoom-src]').forEach((b) => b.addEventListener('click', () => abrirZoom(b.dataset.zoomSrc, b.getAttribute('aria-label'))));
  return el;
}

function destaqueHTML(p) {
  const capa = p.okPrints[0];
  return `<a class="destaque" href="projetos.html#${esc(p.id)}" style="--cor:${esc(p.cor)}">
      <div class="destaque-img ${p.formato === 'celular' ? 'em-celular' : ''}">${!capa ? `<div class="capa capa-mini"><strong>${esc(p.nome)}</strong></div>` : ''}${capa ? (p.formato === 'celular'
        ? p.okPrints.slice(0, 3).map((x) => `<div class="celular"><img src="${esc(x.src)}" alt="" loading="lazy" /></div>`).join('')
        : `<img src="${esc(capa.src)}" alt="" loading="lazy" />`) : ''}</div>
      <div class="destaque-txt">
        ${p.premio ? '<span class="tag tag-premio">Premiado</span>' : `<span class="tag">${esc((p.tags || [])[0] || '')}</span>`}
        <h3>${esc(p.nome)}</h3>
        <p>${esc(p.chamada || p.resumo)}</p>
        <span class="link-seta">Ver projeto</span>
      </div>
    </a>`;
}

(() => {
  if (!$('vitrine') && !$('grade-destaques') && !$('lista-projetos')) return;
  const projetos = PROJETOS.map(prepara);
  const destaque = projetos.find((p) => p.formato === 'celular' && p.okPrints.length);
  if (destaque) vitrine(destaque);
  if ($('grade-destaques')) { $('grade-destaques').innerHTML = projetos.map(destaqueHTML).join(''); } // todos os projetos; se a quantidade for ímpar, o último ocupa a linha inteira
  const lista = $('lista-projetos');
  if (lista) {
    projetos.forEach((p) => lista.appendChild(caseHTML(p)));
    ligaZap(lista);
    if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
  }
})();

// ---- Serviços (início) ----
if ($('grade-servicos')) {
  $('grade-servicos').innerHTML = SERVICOS.map((s) =>
    `<li style="--c:${s.cor}" class="${s.novo ? 'novo' : ''}">${s.novo ? '<span class="selo">Novo</span>' : ''}<h3>${esc(s.nome)}</h3><p>${esc(s.texto)}</p><p class="para">Para: ${esc(s.para)}</p><a class="link-seta" href="#orcamento" data-servico="${esc(s.nome)}" data-zap="${esc(`Oi, WasBee! Quero um orçamento de ${s.nome.toLowerCase()}.`)}">Pedir orçamento</a></li>`).join('');
  // sem WhatsApp configurado: o link leva ao formulário já com o serviço escolhido
  $('grade-servicos').addEventListener('click', (e) => {
    const a = e.target.closest('[data-servico]');
    if (a && !zapNumero) $('sel-servico').value = a.dataset.servico;
  });
}
if ($('sel-servico')) {
  $('sel-servico').insertAdjacentHTML('beforeend',
    SERVICOS.map((s) => `<option>${esc(s.nome)}</option>`).join('') + '<option>Ainda não sei, quero ajuda para decidir</option>');
}

// ---- Dúvidas (início) ----
if ($('lista-duvidas')) {
  $('lista-duvidas').innerHTML = DUVIDAS.map(([p, r]) => `<details><summary>${esc(p)}</summary><p>${esc(r)}</p></details>`).join('');
}

// ---- Contatos no rodapé ----
const canais = [];
if (zapNumero) canais.push(`<li><a href="https://wa.me/${zapNumero}" target="_blank" rel="noopener">WhatsApp</a></li>`);
if (CONTATOS.email) canais.push(`<li><a href="mailto:${esc(CONTATOS.email)}">${esc(CONTATOS.email)}</a></li>`);
if (CONTATOS.instagram) canais.push(`<li><a href="https://instagram.com/${esc(CONTATOS.instagram.replace('@', ''))}" target="_blank" rel="noopener">@${esc(CONTATOS.instagram.replace('@', ''))}</a></li>`);
$('canais').innerHTML = canais.join('');
ligaZap();

// ---- Formulário: monta a mensagem e abre o WhatsApp (ou o e-mail) ----
if ($('form-orcamento')) {
  $('form-orcamento').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const erro = $('form-erro');
    if (!f.get('nome').trim() || !f.get('mensagem').trim()) { erro.textContent = 'Preencha seu nome e conte um pouco da ideia.'; return; }
    erro.textContent = '';
    const texto = [
      'Oi, WasBee! Vim pelo site e quero um orçamento.',
      `Nome: ${f.get('nome')}`,
      f.get('empresa') && `Empresa/profissão: ${f.get('empresa')}`,
      f.get('whats') && `WhatsApp: ${f.get('whats')}`,
      f.get('servico') && `Serviço: ${f.get('servico')}`,
      `Ideia: ${f.get('mensagem')}`,
    ].filter(Boolean).join('\n');
    if (zapNumero) window.open(linkZap(texto), '_blank', 'noopener');
    else if (CONTATOS.email) window.location.href = `mailto:${CONTATOS.email}?subject=${encodeURIComponent('Orçamento pelo site')}&body=${encodeURIComponent(texto)}`;
    else erro.textContent = 'O WhatsApp da WasBee ainda não foi configurado no site.';
  });
}

$('ano').textContent = `© ${new Date().getFullYear()} WasBee`;
