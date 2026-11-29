/**
 * iTicket Help - Serviço de Chamados (Tickets)
 * Suporta persistência via Supabase REST API com contingência automática em localStorage.
 */

const SUPABASE_CONFIG = {
  url: 'https://mzwyvgsycaothyadlayb.supabase.co',
  publishableKey: 'sb_publishable_6BfYVsirtcbvsQ9iFLBrQg_x8JfYp60',
  tableName: 'tickets_cx' // Tabela do Supabase
};

const STORAGE_KEY = 'iticket_chamados';

const DEFAULT_TICKETS = [
  {
    id: '#TK-1082',
    protocolo: 'TK-1082',
    assunto: 'Dúvida sobre fechamento de turno e conferência de maquininhas',
    categoria: 'Relatórios & Fechamento',
    categoriaId: 'relatorios',
    estabelecimento: 'Bar do Ponto - Savassi',
    solicitante: 'Carlos Eduardo',
    email: 'carlos@restauranteexemplo.com.br',
    urgencia: 'alta',
    data: 'Hoje às 14:20',
    status: 'aberto',
    descricao: 'Precisamos entender como exportar o relatório consolidado com a segregação de gorjetas dos garçons no turno da noite.',
    anexos: ['fechamento_turno.png']
  },
  {
    id: '#TK-1079',
    protocolo: 'TK-1079',
    assunto: 'Solicitação de alteração no limite de usuários do módulo Cozinha (KDS)',
    categoria: 'Equipe & Permissões',
    categoriaId: 'equipe',
    estabelecimento: 'Restaurante Estação Grill',
    solicitante: 'Mariana Pires',
    email: 'mariana@barperola.com',
    urgencia: 'media',
    data: 'Ontem às 18:45',
    status: 'pendente',
    descricao: 'Adicionamos dois novos cozinheiros no turno e precisamos criar logins independentes na tela do KDS.',
    anexos: []
  },
  {
    id: '#TK-1065',
    protocolo: 'TK-1065',
    assunto: 'Atualização da logo no comprovante impresso de comanda',
    categoria: 'Configurações da Loja',
    categoriaId: 'configuracoes',
    estabelecimento: 'Pizzaria della Nonna',
    solicitante: 'Roberto Dias',
    email: 'financeiro@fornodasaudade.com.br',
    urgencia: 'baixa',
    data: '02 de Set, 2026',
    status: 'atendimento',
    descricao: 'Enviamos o novo arquivo monocromático para impressão térmica em bobina de 80mm.',
    anexos: []
  },
  {
    id: '#TK-0980',
    protocolo: 'TK-0980',
    assunto: 'Configuração de taxa de serviço de 10% nas comandas de salão',
    categoria: 'Financeiro & Repasses',
    categoriaId: 'financeiro',
    estabelecimento: 'Vila Bohemia Boteco',
    solicitante: 'Fernanda Lima',
    email: 'gerencia@choperia.com',
    urgencia: 'media',
    data: '28 de Ago, 2026',
    status: 'resolvido',
    descricao: 'Regra operacional cadastrada e validada com sucesso em todos os terminais do salão.',
    anexos: []
  }
];

class TicketsService {
  constructor() {
    this._initStorage();
  }

  _initStorage() {
    try {
      const existing = localStorage.getItem(STORAGE_KEY);
      if (!existing) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_TICKETS));
      }
    } catch (e) {
      console.warn('LocalStorage inacessível:', e);
    }
  }

  getTicketsLocal() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : DEFAULT_TICKETS;
    } catch (e) {
      return DEFAULT_TICKETS;
    }
  }

  saveTicketsLocal(tickets) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
    } catch (e) {
      console.error('Erro ao salvar no localStorage:', e);
    }
  }

  generateProtocol() {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    return `TK-${randomNum}`;
  }

  async createTicket(ticketData) {
    const proto = this.generateProtocol();
    const idWithHash = `#${proto}`;
    const agora = new Date();
    const horaStr = agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

    const novoTicket = {
      id: idWithHash,
      protocolo: proto,
      assunto: ticketData.assunto,
      categoria: ticketData.categoriaNome || ticketData.categoria,
      categoriaId: ticketData.categoria,
      estabelecimento: ticketData.estabelecimento || 'Não informado',
      solicitante: ticketData.solicitante || 'Solicitante',
      email: ticketData.email || '',
      urgencia: ticketData.urgencia || 'media',
      descricao: ticketData.descricao,
      data: `Hoje às ${horaStr}`,
      status: 'aberto',
      anexos: ticketData.anexos || []
    };

    // 1. Persistência local imediata
    const tickets = this.getTicketsLocal();
    tickets.unshift(novoTicket);
    this.saveTicketsLocal(tickets);

    // 2. Persistência remota via Supabase REST API
    if (SUPABASE_CONFIG.url && SUPABASE_CONFIG.publishableKey) {
      try {
        const payload = {
          cliente_nome: novoTicket.estabelecimento ? `${novoTicket.estabelecimento} (${novoTicket.solicitante})` : novoTicket.solicitante,
          descricao: `[${novoTicket.protocolo}] ${novoTicket.assunto} - ${novoTicket.descricao} (Email: ${novoTicket.email})`,
          nivel_dor: this._mapUrgenciaToNivelDor(novoTicket.urgencia),
          status: 'BACKLOG',
          created_at: agora.toISOString()
        };

        const res = await fetch(`${SUPABASE_CONFIG.url}/rest/v1/${SUPABASE_CONFIG.tableName}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'apikey': SUPABASE_CONFIG.publishableKey,
            'Authorization': `Bearer ${SUPABASE_CONFIG.publishableKey}`,
            'Prefer': 'return=minimal'
          },
          body: JSON.stringify(payload)
        });

        if (res.ok) {
          console.info('Ticket sincronizado com Supabase com sucesso.');
        } else {
          console.warn('Supabase status:', res.status);
        }
      } catch (err) {
        console.warn('Operando com fallback seguro no localStorage:', err);
      }
    }

    return novoTicket;
  }

  _mapUrgenciaToNivelDor(urgencia) {
    const mapa = {
      'baixa': 'BAIXO',
      'media': 'MEDIO',
      'alta': 'ALTO',
      'critica': 'CRITICO'
    };
    return mapa[urgencia] || 'MEDIO';
  }
}

window.ticketsService = new TicketsService();
