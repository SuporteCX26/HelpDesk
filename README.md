# HelpDesk CX — Central de Ajuda & Suporte Técnico iTicket

Portal oficial de autoatendimento, base de conhecimento e abertura de chamados técnicos para parceiros, bares, restaurantes e eventos que utilizam o ecossistema **iTicket**.

> *"Casa cheia. Operação leve. Feita para quem vive de servir bem."*

---

## 🎯 Sobre o Projeto

O **HelpDesk CX** foi desenvolvido com um design acolhedor e focado na operação real de restaurantes e bares. Em momentos de pico ou problemas na operação, a interface transmite calma, clareza e caminhos rápidos para resolução.

### Funcionalidades Principais
- **Base de Conhecimento com 30 Artigos Oficiais:** Cobertura completa de Configurações, Equipe, Cardápio, Gestão de Insumos, Caixa & Sangria, Pré-Autorizações, Conciliação de Maquininhas, KDS e Relatórios.
- **Páginas de Categoria Dinâmicas (`categoria.html`):** Navegação entre módulos (`configuracoes`, `produtos`, `financeiro`, `relatorios`, `kds`) com suporte a modo de blocos ou lista, e busca contextual.
- **Busca em Tempo Real Integrada:** A barra de busca da Home (`index.html`) redireciona para a Base de Conhecimento (`faq.html?q=termo`) com filtro instantâneo e feedback amigável para termos não localizados.
- **Abertura de Chamados Operacionais (`novo-ticket.html`):**
  - Validação de dados (estabelecimento, solicitante, contato, categoria, urgência).
  - Alerta empático para paradas críticas na operação.
  - Validação de anexos (PNG, JPG, PDF até 10 MB, máximo de 5 arquivos).
  - Geração de protocolo único `#TK-XXXX`.
- **Persistência Híbrida de Chamados (`js/tickets-service.js`):**
  - Envio via REST API para o backend **Supabase**.
  - Fallback resiliente no `localStorage` do navegador para manter o atendimento operante mesmo em contingência de rede.
- **Painel de Acompanhamento (`meus-chamados.html`):**
  - Filtros por status (*Todos*, *Em Aberto*, *Em Atendimento*, *Aguardando Você*, *Resolvidos*) com contadores reativos.
  - Busca interna combinada em tempo real.
  - Modal com visualização completa dos dados da ocorrência e anexos.
- **Servidor Node.js Express Integrado (`server.js`):** Suporte tanto para execução via servidor Express (porta 3000) quanto como site estático no GitHub Pages.

---

## 📁 Estrutura do Repositório

```text
HelpDesk/
├── index.html              # Landing page editorial com busca e cartões de módulos
├── faq.html                # Base de conhecimento com busca geral e navegação por âncoras
├── categoria.html          # Visão detalhada de módulos específicos e lista de artigos
├── artigo.html             # Leitor de artigos com timeline de passos, GIFs e vídeos
├── novo-ticket.html        # Abertura de chamados com validação e anexos
├── meus-chamados.html      # Painel de acompanhamento e consulta de tickets
├── termos.html             # Termos de uso oficiais do portal
├── privacidade.html        # Política de privacidade em conformidade com a LGPD
├── artigos.json            # Base de dados estruturada com os 30 tutoriais
├── categorias.json         # Metadados e definições visuais das categorias
├── server.js               # Servidor Express com suporte a rotas estáticas
├── package.json            # Dependências e scripts do projeto
├── js/
│   └── tickets-service.js  # Serviço central de chamados (Supabase + localStorage)
├── images/                 # Assets de imagens e capturas de tela dos tutoriais
└── downloads/              # Arquivos complementares de apoio operacional
```

---

## 🚀 Como Executar Localmente

### Opção 1: Via Servidor Node.js (Express)
```bash
# 1. Instale as dependências (Express)
npm install

# 2. Inicie o servidor
npm run dev
# Ou:
npm start
```
Acesse no seu navegador: `http://localhost:3000`

### Opção 2: Via Python 3
```bash
python -m http.server 3000
```

---

## 🔌 Configuração da Integração Supabase

O serviço de persistência está configurado em `js/tickets-service.js`:

```javascript
const SUPABASE_CONFIG = {
  url: 'https://mzwyvgsycaothyadlayb.supabase.co',
  publishableKey: 'sb_publishable_6BfYVsirtcbvsQ9iFLBrQg_x8JfYp60',
  tableName: 'tickets_cx'
};
```

Quando um chamado é aberto, ele:
1. Registra os dados no `localStorage` (`iticket_chamados`) imediatamente.
2. Faz o disparo via `fetch` para a tabela `tickets_cx` no Supabase com nível de dor mapeado (`BAIXO`, `MEDIO`, `ALTO`, `CRITICO`).

---

## 📝 Como Cadastrar ou Editar Artigos (`artigos.json`)

Para criar ou atualizar um manual, adicione um objeto em `artigos.json`:

```json
{
  "meu-tutorial": {
    "id": "meu-tutorial",
    "titulo": "Como Criar Combos com Desconto no Cardápio",
    "categoria": "Produtos, Estoque & Cardápio Digital",
    "categoriaId": "produtos",
    "tempoLeitura": "4 min de leitura",
    "atualizadoEm": "Novembro, 2026",
    "descricao": "Passo a passo para cadastrar combos promocionais.",
    "prerequisitos": [
      "Produtos simples já cadastrados previamente no sistema."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Criar novo item do tipo Combo",
        "descricao": "Selecione a opção **Combo** no painel de produtos e defina o valor fixo promocional.",
        "imagem": "images/meu-combo.png"
      }
    ],
    "dicaOuro": "Defina limites de escolha para evitar custos operacionais imprevistos.",
    "relacionados": [
      {
        "id": "cadastro-produtos",
        "titulo": "Como cadastrar novos produtos"
      }
    ]
  }
}
```

---

## 🏛️ Institucional & Suporte

**iTicket Tecnologia LTDA**  
Rua Professora Bartira Mourão, 386 • Bairro Buritis • CEP 30492-025  
Belo Horizonte, Minas Gerais  
Plantão de Atendimento: `suporte@iticket.live` • `+55 (31) 97514-9565`  
Website: [iticket.live](https://iticket.live)
