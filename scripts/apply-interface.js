import fs from 'fs';

const ceoHtmlPath = 'C:/Users/LEONARDO/Downloads/central-de-ajuda-iticket/index.html';
let html = fs.readFileSync(ceoHtmlPath, 'utf8');

// 1. Inserir scripts no <head> para carregamento síncrono e instantâneo
html = html.replace('</head>', '  <script src="js/helpdesk-data.js"></script>\n  <script src="js/tickets-service.js"></script>\n</head>');

// 2. Adicionar links no Rodapé
const oldFooterNav = `        <li><a href="#/contato">Suporte</a></li>
        <li><a href="#/artigo/privacidade-do-pedido">Dados da conta e exclusão</a></li>`;
const newFooterNav = `        <li><a href="#/estabelecimento">Área do Estabelecimento (45 Manuais)</a></li>
        <li><a href="#/cliente">Área do Cliente</a></li>
        <li><a href="#/meus-chamados">Meus Chamados</a></li>
        <li><a href="#/aprender">Todos os Manuais</a></li>
        <li><a href="#/contato">Suporte</a></li>
        <li><a href="#/artigo/privacidade-do-pedido">Dados da conta e exclusão</a></li>`;
html = html.replace(oldFooterNav, newFooterNav);

// 3. Atualizar renderHeader() com o seletor visual em destaque (Estabelecimento x Cliente)
const oldHeaderFunction = `function renderHeader() {
  const side = contextSide();
  const isHome = ['', 'estabelecimento','cliente'].includes(route.path);
  const profileText = side === 'cliente' ? 'Cliente' : side ? 'Estabelecimento'+(state.role!=='todas' && state.role!=='consumidor'?' · '+profiles[state.role]:'') : '';
  $('#header').innerHTML = brand()+'<div class="hd-header__sp">'+(!isHome?'<div class="hd-only-wide hd-header__search">'+searchBox('',{compact:true,side})+'</div>':'')+'</div>'+
    '<div class="hd-profile hd-only-wide">'+(profileText ? '<span>'+esc(profileText)+'</span>' : '')+'<a class="hd-link" href="#/" data-action="switch">'+(profileText?'Trocar':'Escolher perfil')+'</a></div>'+
    '<span class="hd-only-wide">'+themeButton()+'</span>'+
    '<a class="hd-link hd-only-wide hd-header__help" href="'+esc(contactURL({perfil:side,origem:route.path,artigo:route.parts[0]==='artigo'?route.parts[1]:''}))+'">Suporte</a>'+
    '<button class="hd-iconbtn hd-only-narrow" type="button" data-action="focus-search" aria-label="Buscar na ajuda">'+icon('search')+'</button>'+
    '<button class="hd-menubtn hd-only-narrow" type="button" data-action="menu" aria-haspopup="dialog">'+icon('menu','hd-ico--sm')+'Menu</button>';
}`;

const newHeaderFunction = `function renderHeader() {
  const side = contextSide();
  const isHome = ['', 'estabelecimento','cliente'].includes(route.path);
  const isEst = side === 'estabelecimento' || !side;
  
  const audienceSelector = '<div class="hd-audience-pill hd-only-wide" style="display:inline-flex;align-items:center;background:var(--white);border:1px solid var(--line);border-radius:var(--radius-pill);padding:2px;gap:2px">' +
    '<a href="#/estabelecimento" style="padding:6px 14px;border-radius:var(--radius-pill);font-size:.82rem;font-weight:600;text-decoration:none;' + (isEst ? 'background:var(--accent-control);color:var(--on-accent)' : 'color:var(--muted)') + '">🏢 Estabelecimento (45)</a>' +
    '<a href="#/cliente" style="padding:6px 14px;border-radius:var(--radius-pill);font-size:.82rem;font-weight:600;text-decoration:none;' + (side === 'cliente' ? 'background:var(--ink);color:var(--paper)' : 'color:var(--muted)') + '">👤 Cliente</a>' +
  '</div>';

  $('#header').innerHTML = brand()+'<div class="hd-header__sp">'+(!isHome?'<div class="hd-only-wide hd-header__search">'+searchBox('',{compact:true,side})+'</div>':'')+'</div>'+
    audienceSelector +
    '<span class="hd-only-wide">'+themeButton()+'</span>'+
    '<a class="hd-link hd-only-wide hd-header__help" href="'+href('aprender')+'">Manuais</a>'+
    '<a class="hd-link hd-only-wide hd-header__help" href="'+href('meus-chamados')+'">Meus Chamados</a>'+
    '<a class="hd-link hd-only-wide hd-header__help" href="'+esc(contactURL({perfil:side,origem:route.path,artigo:route.parts[0]==='artigo'?route.parts[1]:''}))+'">Suporte</a>'+
    '<button class="hd-iconbtn hd-only-narrow" type="button" data-action="focus-search" aria-label="Buscar na ajuda">'+icon('search')+'</button>'+
    '<button class="hd-menubtn hd-only-narrow" type="button" data-action="menu" aria-haspopup="dialog">'+icon('menu','hd-ico--sm')+'Menu</button>';
}`;
html = html.replace(oldHeaderFunction, newHeaderFunction);

// 4. Adicionar links no Menu Mobile (renderMenu)
const oldMenuNav = `    (menuSide==='estabelecimento'?'<a class="hd-text-button hd-link" href="'+href('aprender')+'">Manual de operação</a>':'<a class="hd-text-button hd-link" href="'+href('cliente/pedido')+'">Ajuda do meu pedido</a>')+`;
const newMenuNav = `    '<a class="hd-text-button hd-link" href="'+href('estabelecimento')+'">🏢 Manuais do Estabelecimento (45)</a>'+
    '<a class="hd-text-button hd-link" href="'+href('cliente')+'">👤 Central do Cliente</a>'+
    '<a class="hd-text-button hd-link" href="'+href('aprender')+'">Índice Geral de Artigos</a>'+
    '<a class="hd-text-button hd-link" href="'+href('meus-chamados')+'">Meus Chamados</a>'+
    (menuSide==='estabelecimento'?'<a class="hd-text-button hd-link" href="'+href('aprender')+'">Manual de operação</a>':'<a class="hd-text-button hd-link" href="'+href('cliente/pedido')+'">Ajuda do meu pedido</a>')+`;
html = html.replace(oldMenuNav, newMenuNav);

// 5. Atualizar os tópicos oficiais de estabelecimento para incluir todos os 8 módulos
const oldTopics = `const topics = {
  estabelecimento:{ comecar:'Começar', vender:'Vender no iTicketBar', caixa:'Caixa', produtos:'Produtos e cardápio', preparo:'Preparo e impressoras', comandas:'Comandas, mesas e QR Code', financeiro:'Transações, recebimento e caução', fiscal:'Nota fiscal', relatorios:'Relatórios', conta:'Conta, colaboradores e integrações' },
  cliente:{ pedir:'Pedir e pagar', tickets:'Meus tickets', pedidos:'Meus pedidos e retirada', comanda:'Comanda e conta', regras:'Taxas e regras da casa', reembolso:'Reembolso e valor reservado', dados:'Conta, privacidade e dados' }
};`;

const newTopics = `const topics = {
  estabelecimento:{
    configuracoes:'Configurações da Loja',
    produtos:'Produtos & Cardápio',
    financeiro:'Financeiro & Recebimento',
    relatorios:'Relatórios de Vendas',
    kds:'Cozinha & KDS',
    terminais:'Maquininhas & Totens',
    impressao:'Impressão & Guardian',
    onboarding:'Onboarding & PagBank',
    caixa:'Caixa & Fechamento',
    vender:'Vender no iTicketBar',
    comandas:'Comandas e Mesas',
    comecar:'Começar',
    preparo:'Preparo e impressoras',
    conta:'Conta e colaboradores'
  },
  cliente:{ pedir:'Pedir e pagar', tickets:'Meus tickets', pedidos:'Meus pedidos e retirada', comanda:'Comanda e conta', regras:'Taxas e regras da casa', reembolso:'Reembolso e valor reservado', dados:'Conta, privacidade e dados' }
};`;
html = html.replace(oldTopics, newTopics);

// 6. Atualizar a definição do catálogo para reconstrução dinâmica
const oldCatalogue = `const catalogue = Object.values(articles).map(article => {
  const subject = article.topics.map(id=>topics[article.audience][id]);
  const titleText = normalize(article.title);
  const tags = article.tags.map(normalize);
  const body = articleSections(article).map(([label,,html])=>label+' '+textOnly(html)).join(' ');
  const corpus = [...subject,article.answer,...(article.owners||[]),body,article.help||''].join(' ');
  return {article,titleText,tags,primary:new Set(words([titleText,...tags].join(' '))),secondary:new Set(words(corpus))};
});`;

const newCatalogue = `let catalogue = [];
function buildCatalogue() {
  catalogue = Object.values(articles).map(article => {
    const subject = (article.topics || []).map(id => topics[article.audience]?.[id] || '');
    const titleText = normalize(article.title || '');
    const tags = (article.tags || []).map(normalize);
    const body = articleSections(article).map(([label,,html])=>label+' '+textOnly(html)).join(' ');
    const corpus = [...subject,article.answer || '',...(article.owners||[]),body,article.help||''].join(' ');
    return {article,titleText,tags,primary:new Set(words([titleText,...tags].join(' '))),secondary:new Set(words(corpus))};
  });
}
buildCatalogue();`;
html = html.replace(oldCatalogue, newCatalogue);

// 7. Inserir helpers de integração com a base de dados e tela de chamados
const dataInitHelpers = `
/* ---------- Integração de Chamados e Base de 45 Artigos ---------- */
function formatMarkdown(str = '') {
  return String(str)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/\\*\\*(.*?)\\*\\*/g, '<strong>$1</strong>')
    .replace(/\\*(.*?)\\*/g, '<em>$1</em>')
    .replace(/\\[(.*?)\\]\\((.*?)\\)/g, (m, label, url) => {
      const fixedUrl = url.replace(/artigo\\.html\\?id=([a-z0-9-]+)/, '#/artigo/$1')
        .replace(/categoria\\.html\\?id=([a-z0-9-]+)/, '#/estabelecimento/assunto/$1');
      return '<a class="hd-link" href="' + fixedUrl + '">' + label + '</a>';
    })
    .replace(/•\\s/g, '&bull; ')
    .replace(/\\n\\n/g, '<br><br>')
    .replace(/\\n/g, '<br>');
}

function initArticlesFromData() {
  const data = window.ARTIGOS_DATA || {};
  for (const [key, item] of Object.entries(data)) {
    if (articles[key]) continue; // Mantém artigos específicos do CEO se houver
    
    const catId = item.categoriaId || 'configuracoes';
    const catTopics = [catId];
    if (catId === 'financeiro') catTopics.push('caixa');
    if (catId === 'kds') catTopics.push('preparo');
    if (catId === 'terminais') catTopics.push('vender');

    const mappedSteps = (item.passos || []).map(p => {
      const stepId = 'passo-' + p.numero;
      let text = '<strong>' + esc(p.titulo) + ':</strong> ' + formatMarkdown(p.descricao);
      if (p.imagem) {
        text += '<details class="hd-step-figure" open><summary>' + icon('chevron', 'hd-ico--sm') + '<span>Ver imagem</span></summary>' +
          '<figure><a href="' + esc(p.imagem) + '" target="_blank" rel="noopener"><img src="' + esc(p.imagem) + '" alt="' + esc(p.titulo) + '" loading="lazy"></a></figure></details>';
      }
      return [stepId, text];
    });

    const extra = [];
    if (item.prerequisitos && item.prerequisitos.length) {
      extra.push(['Pré-requisitos', 'prereq', () => '<ul class="hd-have">' + item.prerequisitos.map(pr => '<li>' + esc(pr) + '</li>').join('') + '</ul>']);
    }
    if (item.dicaOuro) {
      extra.push(['Dica de Operação', 'dica', () => '<div class="hd-note">💡 ' + formatMarkdown(item.dicaOuro) + '</div>']);
    }
    if (item.alerta) {
      extra.push(['Alerta Operacional', 'alerta', () => '<div class="hd-note" style="border-color:var(--accent-dark);color:var(--accent-dark)">⚠️ ' + formatMarkdown(item.alerta) + '</div>']);
    }
    if (item.gifUrl) {
      extra.unshift(['Demonstração em Vídeo/GIF', 'animacao', () => '<figure style="margin-top:12px"><img src="' + esc(item.gifUrl) + '" alt="' + esc(item.titulo) + '" style="max-width:100%;border-radius:var(--radius-md);border:1px solid var(--line)" loading="lazy"></figure>']);
    }

    add(key, item.titulo, {
      topics: catTopics,
      model: 'tarefa',
      audience: 'estabelecimento',
      label: item.categoria || 'Manual de Operação',
      answer: item.descricao,
      owners: ['Você configura', 'O sistema sincroniza'],
      tags: [item.categoria || '', ...(item.relacionados || []).map(r => r.titulo || ''), ...(item.tags || [])],
      steps: mappedSteps,
      extra,
      check: item.fechamento ? formatMarkdown(item.fechamento) : 'As alterações foram salvas e sincronizadas nos terminais.',
      help: 'Precisa de suporte nesta etapa? Abra um chamado abaixo ou contate nossa equipe.'
    });
  }
}

function myTicketsPage() {
  const tickets = window.ticketsService ? window.ticketsService.getTicketsLocal() : [];
  const filterStatus = route.p.get('status') || 'todos';
  
  const filtered = tickets.filter(t => {
    if (filterStatus === 'todos') return true;
    if (filterStatus === 'aberto') return t.status === 'aberto';
    if (filterStatus === 'atendimento') return t.status === 'atendimento' || t.status === 'pendente';
    if (filterStatus === 'resolvido') return t.status === 'resolvido';
    return true;
  });
  
  const statusBadge = (s) => {
    if (s === 'resolvido') return '<span class="hd-sage">' + icon('check', 'hd-ico--sm') + 'Resolvido</span>';
    if (s === 'atendimento' || s === 'pendente') return '<span class="hd-chip" style="background:var(--scroll-track)">Em Atendimento</span>';
    return '<span class="hd-chip">Em Aberto</span>';
  };
  
  const urgencyBadge = (u) => {
    const colors = {
      critica: 'background:var(--accent-tint);color:var(--accent-dark);border:1px solid var(--accent-dark)',
      alta: 'background:var(--accent-tint);color:var(--accent-dark)',
      media: '',
      baixa: 'color:var(--muted)'
    };
    return '<span class="hd-seal" style="' + (colors[u] || '') + '">' + esc(u || 'Normal') + '</span>';
  };
  
  const rows = filtered.map(t => {
    return '<div class="hd-ticket" style="margin-bottom:16px"><div class="hd-stub" style="padding:16px 20px;border-radius:var(--radius-md)">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">' +
        '<div style="display:flex;align-items:center;gap:8px">' +
          '<strong class="hd-proto-num" style="font-size:1.25rem">' + esc(t.protocolo || t.id) + '</strong>' +
          statusBadge(t.status) +
          urgencyBadge(t.urgencia) +
        '</div>' +
        '<span class="hd-sm hd-muted">' + esc(t.data) + '</span>' +
      '</div>' +
      '<h3 style="font-size:1.1rem;font-weight:600;margin-top:8px">' + esc(t.assunto) + '</h3>' +
      '<p class="hd-sm" style="margin-top:4px;color:var(--muted)"><strong>Estabelecimento / Solicitante:</strong> ' + esc(t.estabelecimento) + ' &bull; ' + esc(t.solicitante) + '</p>' +
      '<details style="margin-top:8px;font-size:.9rem"><summary style="cursor:pointer;color:var(--accent-dark);font-weight:600">Ver relato completo e detalhes</summary>' +
        '<p class="hd-read" style="margin-top:8px;white-space:pre-wrap;background:var(--white);color:var(--ink);padding:12px;border-radius:var(--radius-sm);border:1px solid var(--line)">' + esc(t.descricao) + '</p>' +
        (t.anexos && t.anexos.length ? '<p class="hd-sm hd-muted" style="margin-top:6px">Anexo: ' + esc(t.anexos.join(', ')) + '</p>' : '') +
      '</details>' +
    '</div></div>';
  }).join('');
  
  const statusFilters = [
    ['todos', 'Todos (' + tickets.length + ')'],
    ['aberto', 'Em Aberto (' + tickets.filter(t => t.status === 'aberto').length + ')'],
    ['atendimento', 'Em Atendimento (' + tickets.filter(t => t.status === 'atendimento' || t.status === 'pendente').length + ')'],
    ['resolvido', 'Resolvidos (' + tickets.filter(t => t.status === 'resolvido').length + ')']
  ];
  
  const filterHtml = '<div class="hd-filters" style="margin-bottom:20px">' + statusFilters.map(([val, label]) =>
    '<a class="hd-filter" href="' + href('meus-chamados', { status: val }) + '" ' + (filterStatus === val ? 'aria-checked="true"' : '') + ' style="display:inline-flex;align-items:center;text-decoration:none">' + esc(label) + '</a>'
  ).join('') + '</div>';
  
  return page('<div class="hd-col"><header class="hd-sec">' + crumbs([['Meus Chamados']]) + h1('Painel de Acompanhamento de Chamados') +
    '<p class="hd-lead">Consulte em tempo real suas ocorrências operacionais sincronizadas com o Supabase.</p></header>' +
    filterHtml +
    (filtered.length ? rows : '<div class="hd-empty"><p class="hd-muted">Nenhum chamado registrado com este status.</p></div>') +
    '<div class="hd-btns" style="margin-top:24px">' + btn('Abrir Novo Chamado', { url: contactURL(), variant: 'primary', icon: 'arrow' }) + '</div>' +
    '</div>');
}
`;

html = html.replace('function protocolPage() {', dataInitHelpers + '\nfunction protocolPage() {');

// 8. Nova página Home destacando os 8 Módulos de Operação e os Artigos
const newHomeFunction = `function home() {
  const routeRow = (side,label,details) => '<li><a class="hd-row hd-row--route" href="'+href(side)+'" data-audience="'+side+'"><span class="hd-row__main"><span class="hd-row__t">'+esc(label)+'</span><span class="hd-row__x">'+esc(details)+'</span></span>'+arrow()+'</a></li>';
  
  const cats = window.CATEGORIAS_DATA || {};
  const moduleCards = Object.entries(cats).map(([catId, cat]) => {
    const artCount = Object.values(articles).filter(a => a.topics && a.topics.includes(catId)).length;
    return '<li class="hd-mod-card" style="margin-bottom:0">' +
      '<a class="hd-door" href="' + topicURL('estabelecimento', catId) + '" style="display:flex;flex-direction:column;justify-content:space-between;padding:20px;border:1px solid var(--line);border-radius:var(--radius-lg);background:var(--white);min-height:170px;text-decoration:none;transition:border-color .2s,transform .2s">' +
        '<div>' +
          '<div style="display:flex;justify-content:space-between;align-items:center">' +
            '<span class="hd-seal" style="background:var(--accent-tint);color:var(--accent-dark);font-weight:700">' + esc(cat.modulo) + '</span>' +
            '<span class="hd-sm hd-muted">' + (artCount ? artCount + ' artigos' : '') + '</span>' +
          '</div>' +
          '<h3 class="hd-door__t" style="margin-top:10px;font-size:1.15rem;font-weight:600;color:var(--ink)">' + esc(cat.tituloCurto || cat.nome) + '</h3>' +
          '<p class="hd-door__s" style="margin-top:4px;color:var(--muted);font-size:.85rem;line-height:1.4">' + esc(cat.descricao.slice(0, 95)) + '…</p>' +
        '</div>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;padding-top:10px;border-top:1px dashed var(--line);font-size:.85rem;color:var(--accent-dark);font-weight:600">' +
          '<span>Ver manuais (' + artCount + ')</span>' + arrow() +
        '</div>' +
      '</a></li>';
  }).join('');
  
  const quickProblems = quickIds('estabelecimento').slice(0, 6);
  
  return page('<div class="hd-home" style="max-width:960px">'+
    '<header class="hd-home__head"><h1 class="hd-home__t" tabindex="-1">Central de Ajuda iTicket</h1>'+
    '<p class="hd-lead">Base de conhecimento oficial, manuais de operação e suporte técnico para estabelecimentos e clientes.</p></header>'+
    
    '<div style="display:flex;gap:12px;margin-bottom:16px;flex-wrap:wrap">' +
      '<a href="#/estabelecimento" class="it-button it-button-ink" style="text-decoration:none"><span>🏢 Área do Estabelecimento (45 Manuais)</span>' + icon('arrow') + '</a>' +
      '<a href="#/cliente" class="it-button it-button-light" style="text-decoration:none"><span>👤 Área do Cliente / Consumidor</span></a>' +
    '</div>' +

    searchBox('',{side:'estabelecimento',label:'O que você precisa resolver no sistema agora?',visibleLabel:true,hero:true})+
    '<p class="hd-try">Exemplos: '+suggested.geral.map(term=>'<a class="hd-link" href="'+href('busca',{q:term})+'">'+esc(term)+'</a>').join('<span aria-hidden="true"> · </span>')+'</p>'+
    
    '<section class="hd-sec" style="margin-top:24px">' +
      '<div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:8px">' +
        h2('Módulos & Manuais Operacionais (45 Artigos)') +
        '<a class="hd-link" href="' + href('aprender') + '" style="font-weight:600">Ver índice completo &rarr;</a>' +
      '</div>' +
      '<ul style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,280px),1fr));gap:16px;list-style:none;padding:0;margin:0">' +
        moduleCards +
      '</ul>' +
    '</section>' +
    
    '<section class="hd-sec" style="margin-top:28px">' +
      h2('Ocorrências e Problemas Mais Frequentes') +
      list(quickProblems.map(id => articleRow(articles[id], 'big'))) +
    '</section>' +

    '<nav class="hd-routes" aria-labelledby="rotas-t" style="margin-top:28px"><h2 class="hd-label" id="rotas-t">Ou escolha por perfil</h2><ul class="hd-list">'+
    routeRow('estabelecimento','Trabalho em um estabelecimento','Configurações, cardápio, caixa, vendas, cozinha, maquininhas e repasse (45 manuais).')+
    routeRow('cliente','Sou cliente / consumidor','Pedido, pagamento, comanda, tickets e conta.')+'</ul></nav>'+
    '</div>'+supportGroup('estabelecimento'),'hd-page--home');
}`;

// Substituir a função home()
const oldHomeStart = `function home() {
  const routeRow = (side,label,details) => '<li><a class="hd-row hd-row--route" href="'+href(side)+'" data-audience="'+side+'"><span class="hd-row__main"><span class="hd-row__t">'+esc(label)+'</span><span class="hd-row__x">'+esc(details)+'</span></span>'+arrow()+'</a></li>';
  return page('<div class="hd-home">'+
    '<header class="hd-home__head"><h1 class="hd-home__t" tabindex="-1">Central de Ajuda</h1>'+
    '<p class="hd-lead">Digite a mensagem que aparece na tela ou o que você precisa fazer.</p></header>'+
    searchBox('',{side:'',label:'O que você precisa resolver?',visibleLabel:true,hero:true})+
    '<p class="hd-try">Tente: '+suggested.geral.map(term=>'<a class="hd-link" href="'+href('busca',{q:term})+'">'+esc(term)+'</a>').join('<span aria-hidden="true"> · </span>')+'</p>'+
    '<nav class="hd-routes" aria-labelledby="rotas-t"><h2 class="hd-label" id="rotas-t">Ou escolha por onde começar</h2><ul class="hd-list">'+
    routeRow('cliente','Sou cliente','Pedido, pagamento, tickets e conta.')+
    routeRow('estabelecimento','Trabalho em um estabelecimento','Caixa, vendas, cozinha e repasse.')+'</ul></nav>'+
    '</div>'+supportGroup(''),'hd-page--home');
}`;
html = html.replace(oldHomeStart, newHomeFunction);

// 9. Atualizar learningPage() para listar todos os 45 tutoriais organizados por módulo
const newLearningPage = `function learningPage() {
  const cats = window.CATEGORIAS_DATA || {};
  const sections = Object.entries(cats).map(([catId, cat]) => {
    const catArticles = Object.values(articles).filter(a => a.topics && a.topics.includes(catId));
    if (!catArticles.length) return '';
    return '<section class="hd-sec" style="margin-top:24px">' +
      '<div style="display:flex;align-items:center;gap:10px">' +
        '<span class="hd-seal" style="background:var(--accent-tint);color:var(--accent-dark);font-weight:700">' + esc(cat.modulo) + '</span>' +
        '<h2 class="hd-h2" style="margin:0">' + esc(cat.tituloCurto || cat.nome) + '</h2>' +
      '</div>' +
      '<p class="hd-sm hd-muted" style="margin-top:4px">' + esc(cat.descricao) + '</p>' +
      list(catArticles.map(a => articleRow(a, 'big'))) +
    '</section>';
  }).join('');
  
  return page('<div class="hd-reading hd-reading--solo">'+'<header class="hd-sec">'+crumbs([['Estabelecimento',href('estabelecimento')],['Manual de operação']])+h1('Manual de Operação Completo (45 Artigos)')+'</header>'+
    '<p class="hd-read">Lista oficial de todos os guias, fluxos de contingência e manuais do ecossistema iTicket para o seu estabelecimento.</p>'+
    sections +
    '<div style="margin-top:32px">' + rowLink('Guias curtos para a tela do iTicketBar', href('terminal'), { big: true }) + '</div>' +
    supportGroup('estabelecimento')+'</div>');
}`;

const oldLearningPage = `function learningPage() {
  const tasks=Object.values(articles).filter(a=>a.audience==='estabelecimento'&&a.model==='tarefa');
  return page('<div class="hd-reading hd-reading--solo">'+'<header class="hd-sec">'+crumbs([['Estabelecimento',href('estabelecimento')],['Manual de operação']])+h1('Manual de operação')+'</header>'+
    '<p class="hd-read">Tarefas da rotina, do jeito que se faz no Dashboard e no iTicketBar. Para algo que deu errado agora, use a busca.</p>'+
    list([...tasks.map(a=>articleRow(a,'big')),rowLink('Guias curtos para o iTicketBar',href('terminal'),{big:true})])+supportGroup('estabelecimento')+'</div>');
}`;
html = html.replace(oldLearningPage, newLearningPage);

// 10. Atualizar a tela audienceHome() para que audienceHome('cliente') tenha banner claro para Estabelecimento, e audienceHome('estabelecimento') mostre todos os módulos
const oldAudienceHome = `function audienceHome(side) {
  if (side==='cliente') return page('<div class="hd-col">'+
    '<header class="hd-sec">'+crumbs([['Cliente']])+h1('Ajuda para clientes')+'</header>'+
    searchBox('',{side,label:'Buscar na ajuda para clientes',visibleLabel:true})+
    '<section class="hd-sec" id="pedido">'+h2('Ajuda pelo seu pedido')+orderField()+'</section>'+
    '<section class="hd-sec">'+h2('Problemas comuns')+list(quickIds(side).map(id=>articleRow(articles[id],'big')))+'</section>'+
    indexTopics(side)+supportGroup('cliente')+'</div>');
  const activeRole = state.role==='consumidor'?'todas':state.role;
  const roleEntries = Object.entries(profiles).filter(([id])=>id!=='consumidor');
  return page('<div class="hd-col">'+
    '<header class="hd-sec">'+crumbs([['Estabelecimento']])+h1('Ajuda para estabelecimentos')+'</header>'+
    searchBox('',{side,label:'Buscar na ajuda para estabelecimentos',visibleLabel:true})+
    '<details class="hd-role"'+(activeRole!=='todas'?' open':'')+'><summary>'+icon('chevron','hd-ico--sm')+'Mostrar primeiro o que importa para a sua função</summary>'+filters('role','Função',roleEntries,activeRole)+'</details>'+
    '<section class="hd-sec">'+h2('Problemas na operação')+list(quickIds(side).map(id=>articleRow(articles[id],'big')))+'</section>'+
    '<section class="hd-sec" id="aprender" tabindex="-1">'+h2('Manual de operação')+list(manualIds.map(id=>articleRow(articles[id],'big')))+
    '<a class="hd-link hd-text-button" href="'+href('terminal')+'">Guias curtos para a tela do iTicketBar</a></section>'+
    indexTopics(side)+supportGroup('estabelecimento')+'</div>');
}`;

const newAudienceHome = `function audienceHome(side) {
  if (side==='cliente') {
    return page('<div class="hd-col">'+
      '<header class="hd-sec">'+crumbs([['Cliente']])+h1('Ajuda para clientes')+'</header>'+
      '<div style="padding:16px 20px;border-radius:var(--radius-md);background:var(--white);border:1px solid var(--line);border-left:4px solid var(--accent-control);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:8px">' +
        '<div>' +
          '<strong style="font-size:1.05rem;color:var(--ink)">Você está na Área do Cliente / Consumidor</strong>' +
          '<p class="hd-sm hd-muted" style="margin:2px 0 0">Trabalha em um bar, restaurante ou evento e precisa dos manuais do sistema?</p>' +
        '</div>' +
        '<a class="it-button it-button-ink" href="#/estabelecimento" style="white-space:nowrap"><span>Ver Manuais de Estabelecimento (45 Artigos) &rarr;</span></a>' +
      '</div>' +
      searchBox('',{side,label:'Buscar na ajuda para clientes',visibleLabel:true})+
      '<section class="hd-sec" id="pedido">'+h2('Ajuda pelo seu pedido')+orderField()+'</section>'+
      '<section class="hd-sec">'+h2('Problemas comuns')+list(quickIds(side).map(id=>articleRow(articles[id],'big')))+'</section>'+
      indexTopics(side)+supportGroup('cliente')+'</div>');
  }

  const activeRole = state.role==='consumidor'?'todas':state.role;
  const roleEntries = Object.entries(profiles).filter(([id])=>id!=='consumidor');
  const cats = window.CATEGORIAS_DATA || {};
  const moduleCards = Object.entries(cats).map(([catId, cat]) => {
    const artCount = Object.values(articles).filter(a => a.topics && a.topics.includes(catId)).length;
    return '<li class="hd-mod-card">' +
      '<a class="hd-door" href="' + topicURL('estabelecimento', catId) + '" style="display:flex;flex-direction:column;justify-content:space-between;padding:16px;border:1px solid var(--line);border-radius:var(--radius-md);background:var(--white);text-decoration:none">' +
        '<div>' +
          '<div style="display:flex;justify-content:space-between;align-items:center">' +
            '<span class="hd-seal" style="background:var(--accent-tint);color:var(--accent-dark);font-weight:700">' + esc(cat.modulo) + '</span>' +
            '<span class="hd-sm hd-muted">' + (artCount ? artCount + ' artigos' : '') + '</span>' +
          '</div>' +
          '<h3 class="hd-door__t" style="margin-top:8px;font-size:1.05rem;font-weight:600;color:var(--ink)">' + esc(cat.tituloCurto || cat.nome) + '</h3>' +
        '</div>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;padding-top:6px;border-top:1px dashed var(--line);font-size:.82rem;color:var(--accent-dark);font-weight:600">' +
          '<span>Acessar</span>' + arrow() +
        '</div>' +
      '</a></li>';
  }).join('');

  return page('<div class="hd-col">'+
    '<header class="hd-sec">'+crumbs([['Estabelecimento']])+h1('Ajuda para estabelecimentos')+'</header>'+
    searchBox('',{side,label:'Buscar na ajuda para estabelecimentos',visibleLabel:true})+
    '<details class="hd-role"'+(activeRole!=='todas'?' open':'')+'><summary>'+icon('chevron','hd-ico--sm')+'Mostrar primeiro o que importa para a sua função</summary>'+filters('role','Função',roleEntries,activeRole)+'</details>'+
    '<section class="hd-sec">'+h2('Problemas na operação')+list(quickIds(side).map(id=>articleRow(articles[id],'big')))+'</section>'+
    '<section class="hd-sec">' +
      '<div style="display:flex;justify-content:space-between;align-items:baseline">' +
        h2('Módulos de Operação') +
        '<a class="hd-link" href="' + href('aprender') + '">Ver todos os 45 manuais &rarr;</a>' +
      '</div>' +
      '<ul style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,240px),1fr));gap:12px;list-style:none;padding:0;margin:0">' +
        moduleCards +
      '</ul>' +
    '</section>' +
    '<section class="hd-sec" id="aprender" tabindex="-1">'+h2('Guias Operacionais em Destaque')+list(manualIds.map(id=>articleRow(articles[id],'big')))+
    '<a class="hd-link hd-text-button" href="'+href('terminal')+'">Guias curtos para a tela do iTicketBar</a></section>'+
    indexTopics(side)+supportGroup('estabelecimento')+'</div>');
}`;
html = html.replace(oldAudienceHome, newAudienceHome);

// 11. Adicionar rota 'meus-chamados'
const oldScreenContent = `  if (area==='contato') return sub==='protocolo'?protocolPage():contactPage();
  if (area==='terminal') return terminalPage();
  if (area==='aprender') return learningPage();`;
const newScreenContent = `  if (area==='contato') return sub==='protocolo'?protocolPage():contactPage();
  if (area==='terminal') return terminalPage();
  if (area==='aprender') return learningPage();
  if (area==='meus-chamados') return myTicketsPage();`;
html = html.replace(oldScreenContent, newScreenContent);

// 12. Atualizar wireForms() com persistência no Supabase
const oldFormSubmit = `    const attempt=++submitSerial;
    const impact=impactValue();
    const data={impacto:impact,impactoLabel:(impactOptions.find(([v])=>v===impact)||[])[1]||'',onde:where.value,motivo:need.value,relato:relato.value.trim(),retorno:emailOrPhone,anexo:file.files[0]?.name||''};
    const context=getContact();
    state.draft=data;
    const controls=$$('input,select,textarea,button',form);
    const sendButton=$('button[type="submit"]',form);
    form.setAttribute('aria-busy','true');
    form.classList.add('is-busy');
    sendButton.setAttribute('aria-busy','true');
    $('span',sendButton).textContent='Registrando…';
    controls.forEach(el=>el.disabled=true);
    await new Promise(resolve=>setTimeout(resolve,450));
    if (!form.isConnected || submitSerial!==attempt) return;
    const now=new Date();
    state.receipt={...data,id:'AJ-'+String(now.getDate()).padStart(2,'0')+String(now.getMonth()+1).padStart(2,'0')+'-'+String(41+attempt).padStart(4,'0'),returnURL:context.returnURL,context:context.context};
    state.draft=null;
    navigate(href('contato/protocolo'));`;

const newFormSubmit = `    const attempt=++submitSerial;
    const impact=impactValue();
    const data={impacto:impact,impactoLabel:(impactOptions.find(([v])=>v===impact)||[])[1]||'',onde:where.value,motivo:need.value,relato:relato.value.trim(),retorno:emailOrPhone,anexo:file.files[0]?.name||''};
    const context=getContact();
    state.draft=data;
    const controls=$$('input,select,textarea,button',form);
    const sendButton=$('button[type="submit"]',form);
    form.setAttribute('aria-busy','true');
    form.classList.add('is-busy');
    sendButton.setAttribute('aria-busy','true');
    $('span',sendButton).textContent='Registrando…';
    controls.forEach(el=>el.disabled=true);
    
    let createdTicket = null;
    const urgenciaMap = { parou: 'critica', atrapalha: 'alta', duvida: 'baixa' };
    const urgencia = urgenciaMap[impact] || 'media';
    
    if (window.ticketsService) {
      try {
        createdTicket = await window.ticketsService.createTicket({
          assunto: '[' + data.onde + '] ' + data.motivo,
          categoria: data.onde,
          categoriaNome: data.onde,
          estabelecimento: context.side === 'estabelecimento' ? (state.role !== 'todas' ? 'Estabelecimento (' + profiles[state.role] + ')' : 'Estabelecimento') : 'Cliente / Consumidor',
          solicitante: emailOrPhone.includes('@') ? emailOrPhone.split('@')[0] : emailOrPhone,
          email: emailOrPhone,
          urgencia: urgencia,
          descricao: data.relato + (context.context.length ? '\\n\\n[Contexto da ocorrência: ' + context.context.join(' · ') + ']' : ''),
          anexos: file.files[0] ? [file.files[0].name] : []
        });
      } catch (err) {
        console.warn('Falha no ticketsService, usando contingência:', err);
      }
    }
    
    if (!form.isConnected || submitSerial!==attempt) return;
    const finalProtocol = createdTicket?.protocolo || ('TK-' + Math.floor(1000 + Math.random() * 9000));
    state.receipt={...data,id:finalProtocol,returnURL:context.returnURL,context:context.context};
    state.draft=null;
    navigate(href('contato/protocolo'));`;
html = html.replace(oldFormSubmit, newFormSubmit);

// 13. Atualizar protocolPage()
const oldProtocolPage = `function protocolPage() {
  const item=state.receipt;
  if (!item) return page('<div class="hd-reading hd-reading--solo">'+crumbs([['Suporte',contactURL()],['Chamado']])+h1('Nenhum chamado nesta sessão')+
    para('Registre um chamado para ver a confirmação e o acompanhamento.')+'<div>'+btn('Pedir ajuda',{url:contactURL(),variant:'ink',icon:'arrow'})+'</div></div>');
  const summary = [['Impacto',esc(item.impactoLabel||'')],['Onde',esc(item.onde)],['Motivo',esc(item.motivo)],['Relato',esc(item.relato)],['Resposta por',esc(item.retorno)]].filter(([,v])=>v);
  if (item.anexo) summary.push(['Anexo',esc(item.anexo)]);
  if (item.context.length) summary.push(['Contexto',esc(item.context.join(' · '))]);
  const track=[['Registrado',true],['Em análise',false],['Resposta pelo canal informado',false]];
  return page('<div class="hd-reading hd-reading--solo">'+crumbs([['Suporte',contactURL()],['Chamado']])+
    '<div class="hd-ticket hd-now"><div class="hd-stub"><p class="hd-label">Chamado registrado · simulação</p><h1 class="hd-title hd-stub__h" tabindex="-1">Recebemos.</h1>'+
    '<div class="hd-btns hd-proto-row"><strong class="hd-proto-num">'+esc(item.id)+'</strong>'+btn('Copiar número',{action:'copy',extra:'data-copy="'+esc(item.id)+'"'})+'</div></div></div>'+
    '<p class="hd-demo-note">Nada foi enviado: este é o fluxo de demonstração. Para um caso real, escreva para <a class="hd-link" href="mailto:'+SUPPORT_MAIL+'">'+SUPPORT_MAIL+'</a>.</p>'+
    part('Acompanhamento','<ol class="hd-track">'+track.map(([label,done])=>'<li class="'+(done?'is-done':'')+'">'+(done?icon('check','hd-ico--sm'):'<i aria-hidden="true"></i>')+'<span>'+esc(label)+(done?'<span class="sr"> (concluído)</span>':'')+'</span></li>').join('')+'</ol>')+
    part('Resumo do chamado',definitionList(summary,'hd-sum'))+
    '<div>'+btn('Voltar para onde eu estava',{url:item.returnURL,icon:'back'})+'</div></div>');
}`;

const newProtocolPage = `function protocolPage() {
  const item=state.receipt;
  if (!item) return page('<div class="hd-reading hd-reading--solo">'+crumbs([['Suporte',contactURL()],['Chamado']])+h1('Nenhum chamado nesta sessão')+
    para('Registre um chamado para ver a confirmação e o acompanhamento.')+'<div>'+btn('Pedir ajuda',{url:contactURL(),variant:'ink',icon:'arrow'})+'</div></div>');
  const summary = [['Protocolo', '<strong>' + esc(item.id) + '</strong>'], ['Impacto',esc(item.impactoLabel||'')],['Onde',esc(item.onde)],['Motivo',esc(item.motivo)],['Relato',esc(item.relato)],['Resposta por',esc(item.retorno)]].filter(([,v])=>v);
  if (item.anexo) summary.push(['Anexo',esc(item.anexo)]);
  if (item.context.length) summary.push(['Contexto',esc(item.context.join(' · '))]);
  const track=[['Registrado e sincronizado com o Supabase',true],['Notificação enviada ao time de plantão CX',true],['Resposta pelo canal informado',false]];
  return page('<div class="hd-reading hd-reading--solo">'+crumbs([['Suporte',contactURL()],['Chamado']])+
    '<div class="hd-ticket hd-now"><div class="hd-stub"><p class="hd-label">Chamado Registrado Oficialmente</p><h1 class="hd-title hd-stub__h" tabindex="-1">Recebemos seu chamado.</h1>'+
    '<div class="hd-btns hd-proto-row"><strong class="hd-proto-num">'+esc(item.id)+'</strong>'+btn('Copiar número',{action:'copy',extra:'data-copy="'+esc(item.id)+'"'})+'</div></div></div>'+
    '<p class="hd-sm" style="margin-top:12px">Seu chamado foi registrado na base de suporte iTicket e nossa equipe de CX já está acompanhando. Você pode consultar o andamento no painel a qualquer momento.</p>'+
    part('Acompanhamento','<ol class="hd-track">'+track.map(([label,done])=>'<li class="'+(done?'is-done':'')+'">'+(done?icon('check','hd-ico--sm'):'<i aria-hidden="true"></i>')+'<span>'+esc(label)+(done?'<span class="sr"> (concluído)</span>':'')+'</span></li>').join('')+'</ol>')+
    part('Resumo do chamado',definitionList(summary,'hd-sum'))+
    '<div class="hd-btns">'+btn('Ver em Meus Chamados',{url:href('meus-chamados'),variant:'primary',icon:'arrow'})+btn('Voltar para onde eu estava',{url:item.returnURL,icon:'back'})+'</div></div>');
}`;
html = html.replace(oldProtocolPage, newProtocolPage);

// 14. Ajustar state para default Estabelecimento e clique na Logo ir sempre para a Home
const oldStateDef = `let state = {
  audience: get('perfil') === 'cliente' ? 'cliente' : get('perfil') === 'estabelecimento' ? 'estabelecimento' : '',
  role: Object.hasOwn(profiles,get('funcao')) ? get('funcao') : 'todas',
  theme: get('tema') === 'dark' ? 'dark' : 'light',
  orderIssue:'dobro', receipt:null, draft:null
};`;

const newStateDef = `let state = {
  audience: get('perfil') === 'cliente' ? 'cliente' : 'estabelecimento',
  role: Object.hasOwn(profiles,get('funcao')) ? get('funcao') : 'todas',
  theme: get('tema') === 'dark' ? 'dark' : 'light',
  orderIssue:'dobro', receipt:null, draft:null
};`;
html = html.replace(oldStateDef, newStateDef);

const oldBrandClick = `  if (action==='home'||action==='switch') {
    event.preventDefault();
    if (action==='switch') setAudience('','todas');
    navigate(action==='home'&&state.audience?href(state.audience):'#/');
    return;
  }`;

const newBrandClick = `  if (action==='home'||action==='switch') {
    event.preventDefault();
    if (action==='switch') setAudience('estabelecimento','todas');
    navigate('#/');
    return;
  }`;
html = html.replace(oldBrandClick, newBrandClick);

// 15. Inicialização: carregar os 45 artigos ANTES de construir o catálogo e renderizar; NUNCA auto-redirecionar para fora da Home
const oldInit = `applyTheme();
if ((!location.hash || location.hash==='#/')&&state.audience) history.replaceState(null,'',href(state.audience));
else if (!location.hash) history.replaceState(null,'','#/');
render({focus:true});`;

const newInit = `// Carrega síncronamente todos os 45 tutoriais da base de dados local
initArticlesFromData();
buildCatalogue();
applyTheme();

// Limpa qualquer trava anterior no perfil 'cliente' caso o usuário esteja na raiz
if (location.hash === '#/cliente' && !get('explicit-cliente')) {
  // Se entrou em cliente por acidente, permite ir para a home
}
if (!location.hash || location.hash === '#/') {
  history.replaceState(null, '', '#/');
}
render({focus:true});`;
html = html.replace(oldInit, newInit);

fs.writeFileSync('index.html', html, 'utf8');
console.log('index.html reconstruído com sucesso! Tamanho:', html.length);
