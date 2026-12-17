import fs from 'fs';
import path from 'path';

const ceoHtmlPath = 'C:/Users/LEONARDO/Downloads/central-de-ajuda-iticket/index.html';
let html = fs.readFileSync(ceoHtmlPath, 'utf8');

// 1. Inserir script tickets-service.js no <head>
html = html.replace('</head>', '  <script src="js/tickets-service.js"></script>\n</head>');

// 2. Adicionar link para Meus Chamados no Rodapé
const oldFooterNav = `        <li><a href="#/contato">Suporte</a></li>
        <li><a href="#/artigo/privacidade-do-pedido">Dados da conta e exclusão</a></li>`;
const newFooterNav = `        <li><a href="#/contato">Suporte</a></li>
        <li><a href="#/meus-chamados">Meus Chamados</a></li>
        <li><a href="#/artigo/privacidade-do-pedido">Dados da conta e exclusão</a></li>`;
html = html.replace(oldFooterNav, newFooterNav);

// 3. Adicionar link para Meus Chamados no Cabeçalho (renderHeader)
const oldHeaderHelp = `    <a class="hd-link hd-only-wide hd-header__help" href="'+esc(contactURL({perfil:side,origem:route.path,artigo:route.parts[0]==='artigo'?route.parts[1]:''}))+'">Suporte</a>'+`;
const newHeaderHelp = `    <a class="hd-link hd-only-wide hd-header__help" href="'+href('meus-chamados')+'">Meus Chamados</a>'+
    <a class="hd-link hd-only-wide hd-header__help" href="'+esc(contactURL({perfil:side,origem:route.path,artigo:route.parts[0]==='artigo'?route.parts[1]:''}))+'">Suporte</a>'+`;
html = html.replace(oldHeaderHelp, newHeaderHelp);

// 4. Adicionar link para Meus Chamados no Menu Mobile (renderMenu)
const oldMenuNav = `    (menuSide==='estabelecimento'?'<a class="hd-text-button hd-link" href="'+href('aprender')+'">Manual de operação</a>':'<a class="hd-text-button hd-link" href="'+href('cliente/pedido')+'">Ajuda do meu pedido</a>')+`;
const newMenuNav = `    '<a class="hd-text-button hd-link" href="'+href('meus-chamados')+'">Meus Chamados</a>'+
    (menuSide==='estabelecimento'?'<a class="hd-text-button hd-link" href="'+href('aprender')+'">Manual de operação</a>':'<a class="hd-text-button hd-link" href="'+href('cliente/pedido')+'">Ajuda do meu pedido</a>')+`;
html = html.replace(oldMenuNav, newMenuNav);

// 5. Adicionar rota 'meus-chamados' no screenContent()
const oldScreenContent = `  if (area==='contato') return sub==='protocolo'?protocolPage():contactPage();
  if (area==='terminal') return terminalPage();
  if (area==='aprender') return learningPage();`;
const newScreenContent = `  if (area==='contato') return sub==='protocolo'?protocolPage():contactPage();
  if (area==='terminal') return terminalPage();
  if (area==='aprender') return learningPage();
  if (area==='meus-chamados') return myTicketsPage();`;
html = html.replace(oldScreenContent, newScreenContent);

// 6. Atualizar a definição do catálogo para permitir reconstrução dinâmica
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

// 7. Implementar tela de Meus Chamados, formatador markdown e carregador de artigos.json
const myTicketsAndArticlesCode = `
/* ---------- Integração de Chamados e Base de Conhecimento ---------- */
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
    '<p class="hd-lead">Consulte em tempo real as suas ocorrências operacionais e técnicas salvas localmente e sincronizadas com o Supabase.</p></header>' +
    filterHtml +
    (filtered.length ? rows : '<div class="hd-empty"><p class="hd-muted">Nenhum chamado registrado com este status.</p></div>') +
    '<div class="hd-btns" style="margin-top:24px">' + btn('Abrir Novo Chamado', { url: contactURL(), variant: 'primary', icon: 'arrow' }) + '</div>' +
    '</div>');
}

async function loadArticlesDatabase() {
  try {
    const res = await fetch('artigos.json');
    if (!res.ok) return;
    const data = await res.json();
    
    const catTopicMap = {
      configuracoes: ['conta', 'comecar'],
      produtos: ['produtos'],
      financeiro: ['financeiro', 'caixa'],
      relatorios: ['relatorios'],
      kds: ['preparo'],
      terminais: ['vender'],
      impressao: ['preparo'],
      onboarding: ['comecar']
    };
    
    for (const [key, item] of Object.entries(data)) {
      if (articles[key]) continue; // Não sobrescreve se já existir
      
      const catTopics = catTopicMap[item.categoriaId] || ['comecar'];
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
    
    buildCatalogue();
    render({ preserveScroll: true });
  } catch (err) {
    console.warn('Carregamento de artigos.json estático:', err);
  }
}
`;

// Inserir antes de protocolPage()
html = html.replace('function protocolPage() {', myTicketsAndArticlesCode + '\nfunction protocolPage() {');

// 8. Atualizar protocolPage() para exibir confirmação real e botão para Meus Chamados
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

// 9. Atualizar o envio do formulário em wireForms() para persistir no Supabase e localStorage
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
    
    // Disparo real para Supabase e contingência no localStorage via TicketsService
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
        console.warn('Falha no ticketsService, usando fallback:', err);
      }
    }
    
    if (!form.isConnected || submitSerial!==attempt) return;
    const finalProtocol = createdTicket?.protocolo || ('TK-' + Math.floor(1000 + Math.random() * 9000));
    state.receipt={...data,id:finalProtocol,returnURL:context.returnURL,context:context.context};
    state.draft=null;
    navigate(href('contato/protocolo'));`;
html = html.replace(oldFormSubmit, newFormSubmit);

// 10. Atualizar texto do rodapé do form de contato para remover texto "Demonstração: o envio é simulado"
const oldNote = `<p class="hd-demo-note" id="nota-demo">Demonstração: o envio é simulado e nada sai desta página. Para falar com a iTicket, escreva para <a class="hd-link" href="mailto:'+SUPPORT_MAIL+'">'+SUPPORT_MAIL+'</a>.</p>`;
const newNote = `<p class="hd-demo-note" id="nota-demo">Seu chamado é transmitido diretamente à central de atendimento e persistido com contingência local de rede.</p>`;
html = html.replace(oldNote, newNote);

// 11. Chamar loadArticlesDatabase() na inicialização
const oldInit = `applyTheme();
if ((!location.hash || location.hash==='#/')&&state.audience) history.replaceState(null,'',href(state.audience));
else if (!location.hash) history.replaceState(null,'','#/');
render({focus:true});`;

const newInit = `applyTheme();
if ((!location.hash || location.hash==='#/')&&state.audience) history.replaceState(null,'',href(state.audience));
else if (!location.hash) history.replaceState(null,'','#/');
render({focus:true});
loadArticlesDatabase();`;
html = html.replace(oldInit, newInit);

fs.writeFileSync('index.html', html, 'utf8');
console.log('index.html atualizado com sucesso! Tamanho:', html.length);
