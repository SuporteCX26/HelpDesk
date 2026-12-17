window.CATEGORIAS_DATA = {
  "configuracoes": {
    "id": "configuracoes",
    "modulo": "Módulo 01",
    "nome": "Configurando seu Estabelecimento",
    "tituloCurto": "Configurações da Loja",
    "descricao": "Bem-vindo ao controle do seu negócio! O menu Configurações é o \"chassi\" da sua plataforma. É aqui que definimos a identidade, as regras, cadastro de colaboradores e permissões de acesso da sua equipe.",
    "icone": "storefront",
    "corTheme": "primary",
    "corIconeBg": "bg-primary/10 text-primary",
    "badgeBg": "bg-primary-fixed text-on-primary-fixed"
  },
  "produtos": {
    "id": "produtos",
    "modulo": "Módulo 02",
    "nome": "Produtos, Estoque & Cardápio Digital",
    "tituloCurto": "Produtos & Cardápio",
    "descricao": "Cadastre itens, combos, controle o estoque em tempo real e organize as abas do cardápio digital por arrastar-e-soltar.",
    "icone": "restaurant_menu",
    "corTheme": "tertiary",
    "corIconeBg": "bg-tertiary/10 text-tertiary",
    "badgeBg": "bg-tertiary-fixed text-on-tertiary-fixed"
  },
  "financeiro": {
    "id": "financeiro",
    "modulo": "Módulo 03",
    "nome": "Financeiro, Pré-Autorizadas e Recebimento",
    "tituloCurto": "Financeiro & Recebimento",
    "descricao": "Gerencie abertura e sangrias de caixa, monitore pré-autorizações de comandas e acompanhe as previsões de depósitos bancários.",
    "icone": "payments",
    "corTheme": "secondary",
    "corIconeBg": "bg-secondary/10 text-secondary",
    "badgeBg": "bg-secondary-fixed text-on-secondary-fixed"
  },
  "relatorios": {
    "id": "relatorios",
    "modulo": "Módulo 04",
    "nome": "Relatórios de Vendas e Fechamento",
    "tituloCurto": "Relatórios de Vendas",
    "descricao": "Consulte o histórico de transações, analise fechamento de caixas, produtividade por colaborador e conciliação de maquininhas.",
    "icone": "analytics",
    "corTheme": "primary",
    "corIconeBg": "bg-primary/10 text-primary",
    "badgeBg": "bg-primary-fixed text-on-primary-fixed"
  },
  "kds": {
    "id": "kds",
    "modulo": "Módulo 05",
    "nome": "Operação e Cozinha",
    "tituloCurto": "Operação e Cozinha",
    "descricao": "Gerencie a fila de preparo de pratos no KDS (Cozinha e Bar), cadastre locais e mesas com QR Code e monitore comandas abertas.",
    "icone": "soup_kitchen",
    "corTheme": "tertiary",
    "corIconeBg": "bg-tertiary/10 text-tertiary",
    "badgeBg": "bg-tertiary-fixed text-on-tertiary-fixed"
  },
  "terminais": {
    "id": "terminais",
    "modulo": "Módulo 06",
    "nome": "Maquininhas, Totens e Ponto de Venda",
    "tituloCurto": "Maquininhas & Totens",
    "descricao": "Aprenda a operar as maquininhas SmartPOS PagBank, solucionar erros de transação na hora do pagamento, parear totens de autoatendimento e manter o aplicativo sempre atualizado.",
    "icone": "point_of_sale",
    "corTheme": "primary",
    "corIconeBg": "bg-amber-50 text-amber-600 border border-amber-200/70",
    "badgeBg": "bg-amber-100 text-amber-900"
  },
  "impressao": {
    "id": "impressao",
    "modulo": "Módulo 07",
    "nome": "Impressão de Comandas e Guardian",
    "tituloCurto": "Impressão & Guardian",
    "descricao": "Configure suas impressoras térmicas de comanda, conecte o software Guardian na rede do estabelecimento e resolva falhas de impressão e corte de fichas.",
    "icone": "print",
    "corTheme": "secondary",
    "corIconeBg": "bg-sky-50 text-sky-600 border border-sky-200/70",
    "badgeBg": "bg-sky-100 text-sky-900"
  },
  "onboarding": {
    "id": "onboarding",
    "modulo": "Módulo 08",
    "nome": "Ativação, PagBank e Fiscal",
    "tituloCurto": "Onboarding & PagBank",
    "descricao": "Roteiro de formalização inicial, ativação de novas maquininhas recebidas, identificador de marketplace PagBank, configuração de Split e habilitação fiscal NFC-e.",
    "icone": "hub",
    "corTheme": "tertiary",
    "corIconeBg": "bg-emerald-50 text-emerald-600 border border-emerald-200/70",
    "badgeBg": "bg-emerald-100 text-emerald-900"
  }
}
;
window.ARTIGOS_DATA = {
  "configuracoes-identidade": {
    "id": "configuracoes-identidade",
    "titulo": "Informações Gerais e Identidade Visual",
    "categoria": "Configurações da Loja",
    "categoriaId": "configuracoes",
    "icone": "palette",
    "corIconeBg": "bg-rose-50 text-rose-600 border border-rose-200/70",
    "tempoLeitura": "2 min de leitura",
    "atualizadoEm": "Dezembro, 2026",
    "videoUrl": "",
    "gifUrl": "images/artigos/configuracoes_iniciais.gif",
    "descricao": "Configure os dados principais, horários de funcionamento e a identidade visual da sua marca. Essas informações são sincronizadas automaticamente com o Cardápio Digital, totens de autoatendimento, comandas e comprovantes emitidos nas maquininhas.",
    "prerequisitos": [],
    "passos": [
      {
        "numero": 1,
        "titulo": "Acesse as Configurações da Loja",
        "descricao": "Na **Página Inicial** do Portal iTicket, localize o card do seu estabelecimento e clique no botão rosa **Configurações ⚙** (ou clique no ícone de engrenagem no cabeçalho superior). O sistema abrirá diretamente na aba **Dados gerais**."
      },
      {
        "numero": 2,
        "titulo": "Preencha os Dados do Negócio e Imagens",
        "descricao": "No formulário principal, configure os dados visíveis aos clientes:\n\n• **Nome *:** Digite o nome oficial do estabelecimento (impresso em comandas, cupons fiscais e totens).\n• **Categoria e Tipo de Local:** Selecione o segmento da operação (ex.: *Gastronômico* / *Restaurante*).\n• **Logomarca (Perfil):** Clique em **Trocar** e envie seu logo quadrado (**512 × 512 px**).\n• **Capa (Banner):** Clique em **Trocar** e envie a foto da fachada ou banner da casa (**1600 × 900 px**).\n\n⚠️ **Formatos aceitos:** Imagens nítidas em **PNG** ou **JPG** de até **3 MB**."
      },
      {
        "numero": 3,
        "titulo": "Defina os Horários e o Endereço",
        "descricao": "Complete a grade operacional do estabelecimento:\n\n• **Horário de Funcionamento:** Ative as chaves dos dias de atendimento e defina os horários de **Abertura** e **Fechamento**.\n• **Horário Recorrente:** Mantenha ativado para que a escala se repita automaticamente toda semana.\n• **Endereço:** Digite o **CEP** para buscar a rua e o bairro, completando com o **Número** e **Complemento**.\n\n💡 **Dica de Operação:** Programe o encerramento do sistema no iTicket para **15 a 30 minutos após o fechamento da cozinha e do bar**. Esse intervalo permite que a equipe feche mesas e faça sangrias no salão sem bloqueio de turno."
      },
      {
        "numero": 4,
        "titulo": "Salve as Alterações",
        "descricao": "Ao editar qualquer informação, uma barra preta flutuante surgirá no canto inferior direito informando **Alterações não salvas**.\n\nClique no botão rosa **Salvar**. As atualizações serão sincronizadas imediatamente em todos os pontos de venda (PDVs), totens e maquininhas ativas da casa."
      }
    ],
    "dicaOuro": "",
    "alerta": "",
    "fechamento": "Pronto! Dados gerais salvos. O próximo passo recomendado é configurar seu [Cardápio Digital](artigo.html?id=regras-operacao) ou cadastrar a sua [Equipe de Colaboradores](artigo.html?id=cadastro-colaboradores).",
    "relacionados": [
      {
        "id": "cadastro-colaboradores",
        "titulo": "Como Cadastrar Colaboradores e Funções"
      },
      {
        "id": "regras-operacao",
        "titulo": "Configurações Avançadas de Operação e Regras"
      },
      {
        "id": "relatorios-transacoes",
        "titulo": "Consulta de Transações e Vendas em Tempo Real"
      }
    ]
  },
  "regras-operacao": {
    "id": "regras-operacao",
    "titulo": "Configurações Avançadas e Regras",
    "categoria": "Configurações da Loja",
    "categoriaId": "configuracoes",
    "icone": "tune",
    "corIconeBg": "bg-amber-50 text-amber-600 border border-amber-200/70",
    "tempoLeitura": "2 min de leitura",
    "atualizadoEm": "Dezembro, 2026",
    "videoUrl": "",
    "gifUrl": "images/artigos/configuracoes_avancadas.gif",
    "descricao": "Defina o comportamento do Cardápio Digital, as regras de envio de pedidos para a cozinha/bar e as formas de pagamento online aceitas. Essas regras automatizam a produção de ponta a ponta e evitam gargalos no atendimento.",
    "prerequisitos": [],
    "passos": [
      {
        "numero": 1,
        "titulo": "Acesse as Configurações no Menu Lateral",
        "descricao": "No painel do iTicket, acesse as **Configurações** da sua casa. No menu lateral esquerdo, você encontrará as abas dedicadas para **Cardápio digital** e **Pedidos e preparo**."
      },
      {
        "numero": 2,
        "titulo": "Configure as Regras do Cardápio Digital e Pagamentos",
        "descricao": "Na aba **Cardápio digital**, defina o comportamento de venda da plataforma:\n\n• **Apenas Cardápio Digital:** Ative caso queira usar o link apenas para visualização/consulta de itens na mesa, sem fechamento de compras online pelo celular do cliente.\n• **Formas de Pagamento:** Ative as chaves de **Cartão de crédito e débito** e **Pix** para receber pagamentos digitais instantâneos."
      },
      {
        "numero": 3,
        "titulo": "Ajuste o Fluxo de Preparo e Notificações (Cozinha e Bar)",
        "descricao": "Na aba **Pedidos e preparo**, automatize a produção dos pedidos:\n\n• **Envio Automático para as Filas:** Envia o pedido diretamente para os monitores da cozinha (KDS) ou impressoras assim que o pagamento for confirmado.\n• **Fichas de Preparo Individuais:** Gera fichas separadas por item para balcões de alta rotatividade.\n• **Aviso via WhatsApp / SMS:** Notifica o cliente no celular assim que a cozinha marcar o pedido como pronto para retirada.\n\n💡 **Dica de Operação:** A combinação de **Envio Automático** com **Aviso via WhatsApp/SMS** reduz até 70% das filas de balcão, permitindo que os clientes aguardem na mesa ou pista com tranquilidade."
      },
      {
        "numero": 4,
        "titulo": "Salve as Regras de Operação",
        "descricao": "Ao alterar qualquer chave ou regra, a barra preta flutuante **Alterações não salvas** será exibida no canto inferior direito.\n\nClique no botão rosa **Salvar**. As novas regras de fluxo passam a valer imediatamente para todo o sistema."
      }
    ],
    "dicaOuro": "",
    "alerta": "",
    "fechamento": "Pronto! Regras operacionais salvas. O próximo passo recomendado é cadastrar a sua [Equipe de Colaboradores](artigo.html?id=cadastro-colaboradores) ou organizar seus [Terminais e Impressoras](artigo.html?id=terminais-impressoras).",
    "relacionados": [
      {
        "id": "configuracoes-identidade",
        "titulo": "Informações Gerais e Identidade Visual"
      },
      {
        "id": "cadastro-colaboradores",
        "titulo": "Como Cadastrar Colaboradores e Funções"
      },
      {
        "id": "relatorios-transacoes",
        "titulo": "Consulta de Transações e Vendas em Tempo Real"
      }
    ]
  },
  "equipe-permissoes": {
    "id": "equipe-permissoes",
    "titulo": "Cadastrar Novo Colaborador",
    "categoria": "Configurações da Loja",
    "categoriaId": "configuracoes",
    "icone": "person_add",
    "corIconeBg": "bg-indigo-50 text-indigo-600 border border-indigo-200/70",
    "tempoLeitura": "2 min de leitura",
    "atualizadoEm": "Setembro, 2026",
    "descricao": "Defina quem tem acesso ao painel e aos terminais de venda da sua casa, garantindo que cada operador veja apenas o necessário para a sua função no turno.",
    "prerequisitos": [
      "Nome, e-mail e telefone do colaborador.",
      "Definição da função (Bar, Cozinha, Caixa, Administrador ou Contabilidade).",
      "Tipo de vínculo (Fixo ou Freelancer)."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Acesse a tela de Colaboradores",
        "descricao": "No menu lateral, clique em **Colaboradores**. Na tela inicial, você acompanha a lista completa da equipe e pode filtrar por Nome, Tipo, Função e Status. Para incluir um novo membro, clique no botão rosa **+ Cadastrar** no canto superior direito.",
        "imagem": "images/artigos/passo_1_acesse_colaboradores.png"
      },
      {
        "numero": 2,
        "titulo": "Preencha os dados e defina o vínculo",
        "descricao": "Informe o **Nome**, **E-mail**, **CPF**, **Celular** e crie uma **Senha** de acesso para o operador. Logo abaixo, selecione se o colaborador é **Fixo** ou **Freelancer** — essa separação facilita o controle de escalas e fechamento de pagamentos.",
        "imagem": "images/artigos/passo_2_preencha_dados_e_vinculo.png"
      },
      {
        "numero": 3,
        "titulo": "Defina a Função e salve",
        "descricao": "No campo **Função**, selecione o perfil de acesso correspondente à rotina do operador (**Bar**, **Cozinha**, **Caixa**, **Administrador** ou **Contabilidade**). Para finalizar o cadastro, clique no botão rosa **Salvar**.",
        "imagem": "images/artigos/passo_3_defina_funcao_e_salve.png"
      }
    ],
    "dicaOuro": "Definir o tipo de vínculo (Fixo ou Freelancer) agiliza a conferência de diárias e relatórios de comissões nos dias de evento.",
    "alerta": "Operadores inativados perdem o acesso aos terminais de PDV e telas de preparo imediatamente.",
    "relacionados": [
      {
        "id": "permissoes-colaboradores",
        "titulo": "Permissões dos Colaboradores"
      },
      {
        "id": "redefinir-senha-equipe",
        "titulo": "Gestão de Colaboradores"
      }
    ]
  },
  "redefinir-senha-equipe": {
    "id": "redefinir-senha-equipe",
    "titulo": "Gestão de Colaboradores",
    "categoria": "Configurações da Loja",
    "categoriaId": "configuracoes",
    "icone": "manage_accounts",
    "corIconeBg": "bg-indigo-50 text-indigo-600 border border-indigo-200/70",
    "tempoLeitura": "2 min de leitura",
    "atualizadoEm": "Setembro, 2026",
    "descricao": "Consulte a lista da sua equipe, aplique filtros rápidos por função e tipo de contrato, edite informações de contato ou exclua acessos quando necessário.",
    "prerequisitos": [
      "Acesso com perfil de Administrador no painel iTicket.",
      "Colaborador previamente cadastrado no sistema."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Acesse a lista e filtre o colaborador desejado",
        "descricao": "No menu lateral, clique em **Colaboradores**. No topo da tela, utilize os filtros de busca rápida por **Nome do Colaborador**, **Tipo** (Fixo/Freelancer) ou **Função** (Bar, Caixa, Cozinha, etc.) para encontrar o operador na lista. Na coluna **Ação**, utilize os ícones para editar os dados ou excluir o colaborador.",
        "imagem": "images/artigos/passo_1_acesse_colaboradores.png"
      },
      {
        "numero": 2,
        "titulo": "Edite os dados, atualize a função e salve",
        "descricao": "Ao clicar no ícone de edição, altere os dados necessários como **Nome**, **Celular**, **Função** ou vínculo contratual. Após realizar os ajustes, clique no botão rosa **Salvar** para aplicar as mudanças imediatamente nos acessos do sistema.",
        "imagem": "images/artigos/passo_2_preencha_dados_e_vinculo.png"
      }
    ],
    "dicaOuro": "Utilize a busca rápida por Função antes do início do turno para conferir se todos os caixas e bartenders escalados para a noite estão com os acessos ativos.",
    "alerta": "Ao excluir um colaborador ou alterar sua função, as permissões nos terminais e painéis são atualizadas em tempo real.",
    "relacionados": [
      {
        "id": "permissoes-colaboradores",
        "titulo": "Permissões dos Colaboradores"
      },
      {
        "id": "equipe-permissoes",
        "titulo": "Cadastrar Novo Colaborador"
      }
    ]
  },
  "permissoes-colaboradores": {
    "id": "permissoes-colaboradores",
    "titulo": "Permissões dos Colaboradores",
    "categoria": "Configurações da Loja",
    "categoriaId": "configuracoes",
    "icone": "shield_person",
    "corIconeBg": "bg-indigo-50 text-indigo-600 border border-indigo-200/70",
    "tempoLeitura": "3 min de leitura",
    "atualizadoEm": "Setembro, 2026",
    "descricao": "Proteja os dados estratégicos e financeiros do seu bar definindo o perfil de acesso correto para cada operador nos terminais de atendimento e no painel web.",
    "prerequisitos": [
      "Perfil de Administrador no sistema.",
      "Definição da escala e das responsabilidades de cada operador no turno."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Entenda os 4 Perfis de Acesso do Sistema",
        "descricao": "Para garantir máxima segurança operacional e restringir relatórios estratégicos, o iTicket conta com perfis dedicados:\n\n• **Administrador (Gestor/Dono)**: Acesso total e irrestrito. Visualiza e edita menus críticos (Financeiro, Relatórios, Configurações, Cupons), autoriza estornos/cancelamentos e realiza o fechamento global de período do caixa.\n• **Bar**: Acesso restrito à tela inicial e ao menu **Produtos > Estoque** em modo de visualização. Não altera preços nem edita colaboradores. Ideal para o chefe de bar acompanhar a disponibilidade de insumos.\n• **Cozinha (KDS)**: Acesso exclusivo à tela do **KDS (Kitchen Display System)** e tela inicial. Ideal para tablets de bancada na produção, onde a equipe apenas visualiza e despacha os pedidos, sem dados financeiros.\n• **Caixa (Operador de Terminal)**: Perfil voltado para maquininhas PagBank e PDVs físicos. Permite abrir e fechar a gaveta local, lançar vendas no balcão e validar fichas ou QR Codes de consumo.",
        "imagem": "images/artigos/passo_3_defina_funcao_e_salve.png"
      },
      {
        "numero": 2,
        "titulo": "Selecione a Função e Salve o Acesso",
        "descricao": "No formulário do colaborador (seja no cadastro ou na edição), abra o campo **Função**, selecione o perfil planejado para a rotina dele e clique no botão rosa **Salvar**. As permissões entram em vigor no mesmo instante nos terminais.",
        "imagem": "images/artigos/passo_3b_funcao_selecionada_e_cadastrar.png"
      }
    ],
    "dicaOuro": "Nunca compartilhe o login de Administrador com operadores de pista. Para atendentes de caixa e bartenders, utilize sempre os perfis Caixa e Bar com senhas individuais.",
    "alerta": "Ao alterar a função de um usuário logado em um terminal de vendas, oriente o operador a sincronizar ou reiniciar o aplicativo para atualizar as permissões na hora.",
    "relacionados": [
      {
        "id": "equipe-permissoes",
        "titulo": "Cadastrar Novo Colaborador"
      },
      {
        "id": "redefinir-senha-equipe",
        "titulo": "Gestão de Colaboradores"
      }
    ]
  },
  "cadastro-produtos": {
    "id": "cadastro-produtos",
    "titulo": "Cadastrando Produtos",
    "categoria": "Produtos & Cardápio",
    "categoriaId": "produtos",
    "icone": "restaurant_menu",
    "corIconeBg": "bg-orange-50 text-orange-600 border border-orange-200/70",
    "tempoLeitura": "3 min de leitura",
    "atualizadoEm": "Setembro, 2026",
    "descricao": "Agora que o ambiente já tem identidade e sabemos como você vai operar, precisamos alimentar o sistema com o coração do seu estabelecimento: o seu cardápio. Sem os produtos estruturados, com preço e os dados fiscais preenchidos, as maquininhas e os totens não têm o que vender.",
    "prerequisitos": [
      "Nome, preço de venda e categoria do item.",
      "Informação do setor de produção (Cozinha).",
      "Foto do item em formato PNG ou JPG (até 3MB).",
      "Dados fiscais (código NCM) orientados pela sua contabilidade."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Selecionando o Tipo de Produto",
        "descricao": "No menu lateral do Dashboard, acesse **Produtos > Estoque** e clique no botão rosa **+ Adicionar Produto** no canto superior direito. Na janela exibida, selecione o tipo correto para o item:\n\n• **Consumo**: Produtos vendidos diretamente ao cliente (ex: refrigerante em lata, cerveja, água mineral).\n• **Insumo**: Ingredientes usados exclusivamente para fabricar receitas e que não são vendidos sozinhos (ex: gelo, hortelã, xaropes, limão).\n• **Ambos**: Produtos vendidos sozinhos no balcão, mas que também servem de ingrediente para outras receitas da casa (ex: dose de vodka ou lata de água tônica).",
        "imagem": "/images/artigos/passo2-addprodutoestoque.jpg"
      },
      {
        "numero": 2,
        "titulo": "Preenchendo as Configurações Gerais e [Regras de Preparo](artigo.html?id=gerenciar-estoque)",
        "descricao": "Insira o **Nome do Produto**, **Preço**, **Categoria** e a quantidade de **Estoque** inicial.\n\n• Se o item precisa ser montado ou finalizado na hora pelo time, marque a opção **Produto de Preparo** (consulte o guia de [Regras de Preparo](artigo.html?id=gerenciar-estoque)).\n• Selecione o setor de destino (**Cozinha**) para direcionar o pedido diretamente ao KDS ou impressora.\n• Defina o **Tempo de Preparo** estimado em minutos para que a equipe acompanhe os tempos de entrega com precisão.",
        "imagem": "/images/artigos/passo 3-criandoproduto.jpg"
      },
      {
        "numero": 3,
        "titulo": "Inserindo Foto e Descrição do Produto",
        "descricao": "Na aba **Foto e Descrição**, arraste uma imagem atraente para a caixa tracejada ou clique na área para selecionar o arquivo do seu computador (PNG ou JPG até 3MB).\n\nNa caixa de texto enriquecido, capriche na **Descrição**: detalhe os ingredientes, notas de sabor, alertas de alergênicos e o tamanho da porção. Um descritivo acolhedor e claro aumenta as vendas por autoatendimento e reduz dúvidas no salão.",
        "imagem": "/images/artigos/passo4-addfotoproduto.jpg"
      },
      {
        "numero": 4,
        "titulo": "Informações Fiscais e Finalização",
        "descricao": "Na etapa de configurações fiscais, insira o código **NCM** do produto conforme a orientação do seu contador.\n\nVocê também pode utilizar o recurso inteligente clicando no botão azul **Preencher com IA** no topo da tela para carregar os códigos tributários padrão automaticamente e agilizar o cadastro. Para finalizar e disponibilizar o item no sistema, clique no botão rosa **Salvar**.",
        "imagem": "images/artigos/passo3-confirguracaofiiscal.jpg"
      }
    ],
    "dicaOuro": "Se o seu produto cobra taxa de embalagem para pedidos para viagem, marque a caixa Para Viagem e preencha o campo Preço da Embalagem com o valor adicional.",
    "alerta": "Ao zerar o estoque de um produto no painel, o item é pausado automaticamente no cardápio digital e nas maquininhas para evitar vender itens esgotados.",
    "relacionados": [
      {
        "id": "estrategias-cadastro",
        "titulo": "Estratégias de Cadastro"
      },
      {
        "id": "cadastro-insumos",
        "titulo": "Cadastrando insumos e ingredientes"
      },
      {
        "id": "gerenciar-estoque",
        "titulo": "Ficha Técnica e Regras de Preparo"
      },
      {
        "id": "organizar-cardapio",
        "titulo": "Organizando o Cardápio"
      }
    ]
  },
  "estrategias-cadastro": {
    "id": "estrategias-cadastro",
    "titulo": "Estratégias de Cadastro",
    "categoria": "Produtos & Cardápio",
    "categoriaId": "produtos",
    "icone": "dataset",
    "corIconeBg": "bg-orange-50 text-orange-600 border border-orange-200/70",
    "tempoLeitura": "3 min de leitura",
    "atualizadoEm": "Setembro, 2026",
    "descricao": "Escolha o método ideal para alimentar o cardápio da sua casa: cadastre item a item pela interface para controle total ou utilize a importação acelerada em planilha CSV para grandes volumes.",
    "prerequisitos": [
      "Definição dos itens e preços do cardápio.",
      "Planilha padrão iTicket preenchida caso opte pela importação acelerada (CSV).",
      "Classificação fiscal (código NCM) de cada produto com sua contabilidade."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Opção A: Cadastro Manual (Dashboard)",
        "descricao": "Este é o caminho ideal para quem tem um cardápio mais enxuto ou quer aprender na prática como a nossa interface funciona. Todo o processo de criação e gestão acontece diretamente na sua tela de Produtos.\n\n**Passo a passo para iniciar o cadastro:**\n1. No menu lateral esquerdo, acesse a opção **Produtos > Estoque**.\n2. No canto superior direito da tela, clique no botão rosa **+ Adicionar Produto**.\n3. Uma tela inicial se abrirá solicitando o tipo do item. Selecione a opção que se encaixa na sua venda (**Consumo**, **Insumo** ou **Ambos**) e avance para a tela de configurações para preencher nome, foto, [regras de preparo](artigo.html?id=gerenciar-estoque) e dados fiscais.\n\n👉 Para conferir o guia completo e detalhado campo a campo, acesse o nosso tutorial de [Cadastrando Produtos](artigo.html?id=cadastro-produtos).",
        "imagem": "images/artigos/passo1-produtosestoque.jpg"
      },
      {
        "numero": 2,
        "titulo": "Opção B: Cadastro Acelerado (Planilha CSV em Massa)",
        "descricao": "Importação em massa usando um arquivo padronizado. Para garantir que não ocorram erros na sua operação logo no primeiro dia, a planilha deve seguir este rigoroso padrão:\n\n• **Colunas Limpas**: Não utilize colunas de \"código ID\" preenchidas previamente (o sistema gera os IDs automaticamente).\n• **Formatação de Preços**: Utilize apenas formato numérico simples (ex: 36 ou 36.00, sem símbolos de moeda).\n• **Estoque Inicial**: Deve vir preenchido para evitar furos operacionais no primeiro dia de vendas.\n• **Dados Fiscais**: Certifique-se de incluir o NCM correto para cada produto.",
        "imagem": "images/artigos/modeloplaninhaprod.jpg",
        "rodape": "📥 [Baixar Planilha Modelo CSV](/downloads/modelo-importacao-produtos-iticket.csv) para preencher seus dados no formato correto.\n\n💬 **Precisa de apoio na importação?** [Acione o Suporte no WhatsApp (31 98367-4025)](https://wa.me/5531983674025) para envio e validação do seu arquivo em massa."
      }
    ],
    "dicaOuro": "Recomendamos o uso do nosso gabarito CSV padronizado para que você possa organizar seus produtos de forma autônoma e eficiente. Se precisar de auxílio com a integração financeira (PagBank/Split), consulte nossa equipe de suporte para os materiais de apoio específicos via WhatsApp (31 98367-4025).",
    "alerta": "Antes de importar o arquivo CSV, confirme se os nomes das categorias e setores de preparo (Cozinha/Bar) estão exatamente iguais para evitar cadastros duplicados.",
    "relacionados": [
      {
        "id": "cadastro-produtos",
        "titulo": "Cadastrando Produtos"
      },
      {
        "id": "cadastro-insumos",
        "titulo": "Cadastrando insumos e ingredientes"
      },
      {
        "id": "gerenciar-estoque",
        "titulo": "Ficha Técnica e Regras de Preparo"
      }
    ]
  },
  "cadastro-insumos": {
    "id": "cadastro-insumos",
    "titulo": "Cadastrando insumos e ingredientes",
    "categoria": "Produtos & Cardápio",
    "categoriaId": "produtos",
    "icone": "inventory_2",
    "corIconeBg": "bg-amber-50 text-amber-600 border border-amber-200/70",
    "tempoLeitura": "3 min de leitura",
    "atualizadoEm": "Setembro, 2026",
    "descricao": "Neste artigo, você aprenderá a cadastrar as matérias-primas e insumos (como camarão, salmão, queijo, banana, etc.) no seu sistema iTicket. Esse cadastro é o primeiro passo para montar a ficha técnica dos seus pratos e ter a baixa automática de estoque a cada venda realizada.",
    "prerequisitos": [
      "Acesso ao painel administrativo do iTicket com perfil Administrador.",
      "Definição da lista de matérias-primas e ingredientes da cozinha ou bar.",
      "Unidades de medida (kg, g, un, L) e custos de compra por unidade."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Acessar a Tela de Estoque",
        "descricao": "No menu lateral esquerdo do iTicket, clique na aba **Produtos**.\n\nEm seguida, selecione a opção **Estoque**.\n\nNo canto superior direito da tela, clique no botão rosa **+ Adicionar Produto**.",
        "imagem": "/images/artigos/addinsumo.jpg"
      },
      {
        "numero": 2,
        "titulo": "Selecionar o Tipo do Item",
        "descricao": "Na tela que se abrirá, você deve definir como o sistema deve tratar esse item:\n\n• Marque a opção **Insumo** (utilizado como matéria-prima que compõe outros pratos/receitas).\n\n💡 **Dica**: Se o item for vendido tanto diretamente no balcão quanto usado em receitas *(ex: uma lata de refrigerante ou uma garrafa de água)*, você pode marcar a opção **Ambos**.\n\nClique no botão rosa **Avançar**.",
        "imagem": "/images/artigos/selecinandoinsumos.jpg"
      },
      {
        "numero": 3,
        "titulo": "Preencher as Informações Básicas do Insumo",
        "descricao": "Preencha os campos obrigatórios do formulário para garantir o cálculo correto de custos e quantidades:\n\n• **Nome do Insumo**: Digite o nome da matéria-prima *(ex: Camarão, Banana, Farinha de Trigo)*.\n• **Categoria**: Selecione a categoria correspondente *(ex: Especialidade, Hortifruti, Proteínas)*.\n• **Unidade de Medida**: Escolha como esse item é medido na sua cozinha *(ex: kg, g, un, L)*.\n• **Custo (R$)**: Insira o valor pago por unidade de medida para o sistema calcular o custo exato do seu prato (CMV).\n• **Quantidade em Estoque**: Digite a quantidade física atual disponível no seu estabelecimento.\n• **Estoque Mínimo**: Defina a quantidade limite para que o sistema emita um alerta automático quando o item estiver acabando.",
        "imagem": "/images/artigos/dadosdoinsumo.jpg"
      },
      {
        "numero": 4,
        "titulo": "Dados Fiscais do Insumo",
        "descricao": "Se você precisar emitir notas de entrada/saída desse insumo, preencha a seção de Dados Fiscais:\n\n• Preencha os campos de **NCM**, **CEST**, **CFOP** e alíquotas tributárias (**ICMS**, **PIS**, **COFINS**).\n• **Preenchimento Automático por IA**: Para facilitar, você pode clicar no botão azul **✨ Preencher com IA**. O sistema identificará automaticamente os códigos fiscais padrão para o insumo digitado.",
        "imagem": "/images/artigos/insumosdadosfiscais.jpg"
      },
      {
        "numero": 5,
        "titulo": "Salvar o Cadastro",
        "descricao": "Após conferir todas as informações, clique no botão rosa **Salvar** no rodapé da tela.\n\nPronto! Seu insumo já está cadastrado no estoque e disponível para ser vinculado às fichas técnicas dos seus produtos de consumo no cardápio.",
        "imagem": "/images/artigos/produtoaddd.jpg"
      }
    ],
    "dicaOuro": "Cadastre insumos com suas unidades de medida fracionadas reais (kg, g, L). Isso permite criar fichas técnicas com gramaturas exatas, reduzindo o desperdício na cozinha e automatizando a reposição de compras.",
    "alerta": "Ao definir o Estoque Mínimo, o painel do iTicket sinaliza quando o insumo estiver perto de esgotar, evitando rupturas no cardápio durante o atendimento.",
    "relacionados": [
      {
        "id": "gerenciar-estoque",
        "titulo": "Ficha Técnica e Regras de Preparo"
      },
      {
        "id": "cadastro-produtos",
        "titulo": "Cadastrando Produtos"
      },
      {
        "id": "organizar-cardapio",
        "titulo": "Organizando o Cardápio"
      }
    ]
  },
  "gerenciar-estoque": {
    "id": "gerenciar-estoque",
    "titulo": "Ficha Técnica e Regras de Preparo",
    "categoria": "Produtos & Cardápio",
    "categoriaId": "produtos",
    "icone": "dinner_dining",
    "corIconeBg": "bg-emerald-50 text-emerald-600 border border-emerald-200/70",
    "tempoLeitura": "3 min de leitura",
    "atualizadoEm": "Setembro, 2026",
    "descricao": "Aprenda a cadastrar a ficha técnica dos seus pratos para controle de CMV e baixa automática de estoque, além de configurar as regras de preparo para Cozinha ou Bar.",
    "prerequisitos": [
      "Insumos e matérias-primas previamente cadastrados no menu Estoque.",
      "Definição das porções e receitas dos pratos.",
      "Setor de produção responsável (Cozinha ou Bar)."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Regras de Preparo e Setor",
        "descricao": "Na tela de **Configurações Gerais** do produto, defina a dinâmica de produção do item para que a cozinha e o bar trabalhem sincronizados:\n\n• **Produto de Preparo**: Ative esta opção sempre que o item exigir montagem, cocção ou preparo artesanal pela equipe *(pratos, lanches, porções e coquetéis)*. Se for um produto de entrega imediata (lata fechada), mantenha desmarcado.\n• **Setor de Destino**: Selecione para onde o pedido deve ser enviado assim que for pago (**Cozinha** ou **Bar**). O sistema envia a comanda instantaneamente para a tela do KDS ou para a impressora de produção do setor correspondente.\n• **Tempo de Preparo**: Indique o tempo médio estimado em minutos para orientar a equipe e sincronizar o fluxo de atendimento com o salão.",
        "imagem": "/images/artigos/passo 3-criandoproduto.jpg"
      },
      {
        "numero": 2,
        "titulo": "Cadastrando o Produto como Ficha Técnica",
        "descricao": "Para controlar o estoque de receitas e pratos que utilizam ingredientes variados, monte a ficha técnica do produto:\n\n• **Tipo de Estoque**: No cadastro do produto, altere o campo **Tipo de Estoque** para **Ficha Técnica**.\n• **Adicionar Insumos**: No campo **Nome do Insumo**, busque e selecione os insumos previamente cadastrados que compõem a receita *(ex: Banana, Farinha, Queijo)*.\n• **Definir Quantidades e Proporções**: Para cada ingrediente adicionado na lista, informe a quantidade exata utilizada por unidade vendida *(ex: 0,2 kg de Banana)*. O sistema calcula a dedução proporcional e o CMV automaticamente a cada venda efetuada no PDV.",
        "imagens": [
          {
            "src": "/images/artigos/fichatech.jpg",
            "titulo": "Selecionando Tipo de Estoque: Ficha Técnica",
            "legenda": "No cadastro do produto, defina o Tipo de Estoque como Ficha Técnica e localize o seletor Nome do Insumo."
          },
          {
            "src": "/images/artigos/qntfichatech.jpg",
            "titulo": "Adicionando Insumo e Quantidade da Receita",
            "legenda": "Selecione o insumo desejado e informe a quantidade consumida por unidade do produto (ex: 0,2 kg)."
          }
        ]
      }
    ],
    "dicaOuro": "Itens com Ficha Técnica dão baixa instantânea nos insumos cadastrados a cada pedido pago, permitindo acompanhar o estoque real de matérias-primas sem precisar contar pratos prontos.",
    "alerta": "Certifique-se de vincular o Setor de Destino correto (Bar ou Cozinha) para evitar que pedidos de drinks cheguem à chapa da cozinha ou pratos quentes saiam na impressora do bar.",
    "relacionados": [
      {
        "id": "cadastro-insumos",
        "titulo": "Cadastrando insumos e ingredientes"
      },
      {
        "id": "cadastro-produtos",
        "titulo": "Cadastrando Produtos"
      },
      {
        "id": "organizar-cardapio",
        "titulo": "Organizando o Cardápio"
      }
    ]
  },
  "organizar-cardapio": {
    "id": "organizar-cardapio",
    "titulo": "Organizando o Cardápio",
    "categoria": "Produtos & Cardápio",
    "categoriaId": "produtos",
    "icone": "view_column",
    "corIconeBg": "bg-purple-50 text-purple-600 border border-purple-200/70",
    "tempoLeitura": "2 min de leitura",
    "atualizadoEm": "Setembro, 2026",
    "descricao": "Organize seu cardápio em colunas fáceis de navegar (ex: \"Bebidas\", \"Porções\", \"Drinks\") para estruturar a exibição nas maquininhas e no menu digital.",
    "prerequisitos": [
      "Produtos já cadastrados no Estoque (ou você pode criá-los na hora).",
      "Estrutura de categorias planejada (ex: Entradas, Pratos Principais, Bebidas)."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Acessando a tela do Cardápio",
        "descricao": "No menu lateral esquerdo do seu Dashboard, acesse a opção **Produtos** e clique na aba **Cardápio**. Você verá uma tela estruturada em colunas verticais com as posições de exibição do seu menu.",
        "imagem": "images/artigos/PASSO1-CARDAPIO.jpg"
      },
      {
        "numero": 2,
        "titulo": "Criando uma nova Aba/Categoria",
        "descricao": "No canto superior direito, clique no botão azul **+ Adicionar Aba** (ou no ícone de **+** no topo de uma das colunas). Digite o nome da categoria (ex: *Cervejas*, *Pizzas*, *Drinks*) e clique em **+ Adicionar**.",
        "imagem": "images/artigos/passo2-addaba.jpg"
      },
      {
        "numero": 3,
        "titulo": "Adicionando produtos à categoria",
        "descricao": "Dentro da coluna da aba recém-criada, selecione os produtos do seu estoque que pertencem a essa categoria para vinculá-los à exibição no menu. Você também pode associar os itens sem aba diretamente pela janela de criação marcando os produtos desejados.",
        "imagem": "images/artigos/abadd.jpg"
      }
    ],
    "dicaOuro": "Tudo o que você configura nesta tela é refletido instantaneamente no aplicativo das maquininhas (iTicket Bar) e no Cardápio Digital via QR Code dos seus clientes!",
    "alerta": "Lembre-se de clicar no botão rosa 'Salvar' no topo direito da tela sempre que alterar ou reordenar as abas para fixar as posições no cardápio.",
    "relacionados": [
      {
        "id": "cadastro-produtos",
        "titulo": "Cadastrando Produtos"
      },
      {
        "id": "gerenciar-estoque",
        "titulo": "Ficha Técnica e Regras de Preparo"
      },
      {
        "id": "cadastro-insumos",
        "titulo": "Cadastrando insumos e ingredientes"
      },
      {
        "id": "estrategias-cadastro",
        "titulo": "Estratégias de Cadastro"
      }
    ]
  },
  "consultar-transacoes": {
    "id": "consultar-transacoes",
    "titulo": "Como consultar e exportar o histórico de Transações",
    "categoria": "Relatórios de Vendas",
    "categoriaId": "relatorios",
    "icone": "receipt_long",
    "corIconeBg": "bg-teal-50 text-teal-600 border border-teal-200/70",
    "tempoLeitura": "3 min de leitura",
    "atualizadoEm": "Setembro, 2026",
    "descricao": "Sabemos que na hora do fechamento de caixa, ter todas as vendas organizadas, batendo centavo por centavo, salva a vida da sua operação. Na tela de Transações, você consegue acompanhar em tempo real cada pedido feito, rastrear de onde o dinheiro veio e facilitar o envio de informações para a sua contabilidade.",
    "prerequisitos": [
      "Acesso ao menu Financeiro com permissão de Gerente ou Administrador.",
      "Vendas registradas no sistema para consulta e conciliação."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Acessando a tela de Transações",
        "descricao": "No menu lateral, sob **Gerencial & Analítico**, acesse a seção **Financeiro** e clique em **Transações**. Aqui você acompanha em tempo real cada pedido realizado, rastreia as entradas do salão e gerencia todo o faturamento da casa.",
        "imagem": "images/artigos/transacoes_passo_1_acessando_tela.png"
      },
      {
        "numero": 2,
        "titulo": "Área de Buscas e Filtros (Período, Pedido, Cliente e Origem)",
        "descricao": "Utilize a área de buscas e filtros no topo da tela para encontrar vendas específicas com rapidez:\n\n• **Filtro de Data (Período)**: Defina o intervalo exato de busca (data inicial e final). Por padrão o painel exibe o dia atual, mas você pode selecionar dias anteriores, finais de semana ou o mês completo para conciliação.\n• **Número do Pedido ou Nome do Cliente**: Localize uma transação diretamente digitando o código da compra ou o nome da pessoa.\n• **Filtro de Origem**: Separe as vendas pelo canal de entrada na sua operação — filtre pelo **iTicket App** (online), pelas maquininhas do **iTicket Bar** (físico) ou por **Venda Manual**.",
        "imagem": "images/artigos/transacoes_passo_2_filtros_e_origem.png"
      },
      {
        "numero": 3,
        "titulo": "Formas de Pagamento e Status da compra",
        "descricao": "Sabemos que fechar o caixa no fim da noite exige precisão e agilidade. Para te ajudar a bater os valores exatos e conferir rapidamente quanto entrou de cartão, Pix ou espécie, o filtro de **Forma de Pagamento** é o seu melhor amigo!\n\n• **Formas de Pagamento**: Filtre por Crédito, Débito, Pix ou Dinheiro para cruzar os totais por método com os comprovantes físicos e fechamentos de lote.\n• **Status da Compra**: Monitore em tempo real o que foi **Aprovado** e o que foi **Cancelado** durante a operação, auditando estornos e pedidos descontinuados com clareza.",
        "imagem": "images/artigos/transacoes_passo_3_forma_pagamento.png"
      },
      {
        "numero": 4,
        "titulo": "Detalhes da Venda",
        "descricao": "Clique no botão azul **Detalhes**, na última coluna à direita da venda, para abrir o extrato completo do pedido.\n\nVocê verá os dados do cliente, itens consumidos, forma de pagamento, NSU e o horário exato da cobrança — ideal para tirar dúvidas no balcão ou conferir estornos.",
        "imagem": "images/artigos/transacoes_passo_4_detalhes_da_venda.png"
      },
      {
        "numero": 5,
        "titulo": "Fechamento Contábil: Exportar XML e Planilhas",
        "descricao": "Se precisar fazer o fechamento do mês para a contabilidade ou conferir o caixa do turno, utilize os botões no canto superior direito:\n\n• **Exportar XML**: Baixe em massa os arquivos das notas fiscais emitidas no período.\n• **Exportar (Planilha)**: Gere uma planilha completa (Excel ou Google Sheets) contendo todas as vendas filtradas para conciliação contábil detalhada.",
        "imagem": "images/artigos/transacoes_passo_5_exportar_relatorio.png"
      }
    ],
    "dicaOuro": "Confie no Filtro de Data e Origem! Na correria, é comum acharmos que uma venda \"sumiu\" do sistema. Antes de se preocupar, verifique sempre o filtro de Data (no canto direito dos filtros) para garantir que você está olhando para o período correto. Além disso, usar o filtro de Origem é a maneira mais prática de separar o que foi vendido no balcão físico do que entrou online, evitando qualquer gargalo na hora de fechar as contas.",
    "alerta": "",
    "fechamento": "Ficou com alguma dúvida na hora de bater os valores, exportar seu XML ou achar um pedido perdido? Nosso time de suporte está sempre pronto para te ajudar no chat!",
    "relacionados": [
      {
        "id": "relatorio-periodo",
        "titulo": "Relatório por Período"
      },
      {
        "id": "relatorio-taxas-pagamento",
        "titulo": "Relatório por Meio de Pagamento"
      },
      {
        "id": "operacao-tempo-real",
        "titulo": "Como monitorar o ritmo de vendas ao vivo"
      }
    ]
  },
  "gerenciar-caixa": {
    "id": "gerenciar-caixa",
    "titulo": "Como gerenciar o caixa: Abertura, Sangria, Suprimento e Fechamento",
    "categoria": "Financeiro & Recebimento",
    "categoriaId": "financeiro",
    "icone": "point_of_sale",
    "corIconeBg": "bg-teal-50 text-teal-600 border border-teal-200/70",
    "tempoLeitura": "4 min de leitura",
    "atualizadoEm": "Setembro, 2026",
    "descricao": "Começou o turno e precisa preparar a gaveta para os clientes, ou o movimento bombou e é hora de retirar o excesso de dinheiro por segurança? O módulo de Caixa do iTicket foi desenhado para ser rápido e à prova de erros, garantindo que cada centavo bata perfeitamente no fechamento do dia. Acompanhe o passo a passo completo.",
    "prerequisitos": [
      "Acesso ao menu Caixa com perfil de Operador, Gerente ou Administrador.",
      "Fundo de troco inicial em dinheiro contado para a abertura do turno.",
      "Senha de acesso ao sistema (para casos em que a operação exige validação de perfil)."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Localizando Terminais e Abrindo o Período",
        "descricao": "No menu lateral esquerdo do sistema, acesse a opção **Caixa**:\n\n• **Localizar Terminal:** Na grade de caixas do estabelecimento *(ex: CAIXA 1, CAIXA 2, BAR EXT 1, CARRINHO)*, localize o terminal físico ou virtual correspondente ao seu posto de trabalho.\n• **Status Atual:** Verifique se o indicador exibe a etiqueta laranja **Fechado** e o nome do último operador registrado.\n• **Iniciar Período:** No topo da tela, clique no botão **Abrir Período** (com o ícone de chave) para dar início à rotina do caixa.",
        "imagem": {
          "src": "images/artigos/caixa-abrirperiodo.jpg",
          "titulo": "Localizando o Terminal e Clicando em Abrir Período",
          "legenda": "No menu lateral esquerdo, acesse Caixa, localize o terminal desejado e clique no botão 'Abrir Período' no cabeçalho."
        }
      },
      {
        "numero": 2,
        "titulo": "Autenticando e Digitando o Fundo de Troco",
        "descricao": "Na janela de confirmação de abertura, siga as etapas de identificação e lançamento de valores:\n\n• **Validação de Senha:** O sistema vai exigir a autenticação de segurança, digite a sua **Senha de acesso ao sistema** na caixa pop-up e clique em **Abrir Período**.\n• **Dinheiro no Caixa (Fundo de Troco):** No campo obrigatório **Dinheiro no Caixa\\***, informe o valor físico exato colocado na gaveta para iniciar as operações *(ex: R$ 500,00)*.\n• **Aporte ou Retirada Imediata:** Caso haja um reforço inicial ou ajuste prévio, preencha os campos adicionais **Suprimento de Abertura** ou **Sangria de Abertura** *(podendo marcar 'Guardado no Cofre')*.\n• **Observações:** Escreva qualquer observação relevante para a auditoria do turno e confirme no botão **Abrir Período**.",
        "imagens": [
          {
            "src": "images/artigos/caixa-senhaadim.jpg",
            "titulo": "Autenticação por Senha de Acesso",
            "legenda": "Insira a senha cadastrada do colaborador para liberar a abertura do caixa com segurança."
          },
          {
            "src": "images/artigos/caixa-preenchendo-dados.jpg",
            "titulo": "Informe de Valores e Fundo de Troco",
            "legenda": "Digite o valor inicial em espécie (ex: R$ 500,00), ajustes de suprimento/sangria e registre observações."
          }
        ]
      },
      {
        "numero": 3,
        "titulo": "Realizando Sangrias e Suprimentos Durante o Expediente",
        "descricao": "Com o terminal aberto e operando, o painel exibirá o saldo consolidado em dinheiro *(ex: R$ 500,00)* e o operador ativo. Utilize os botões azuis do painel superior direito para movimentações avulsas:\n\n• **Suprimento (Adicionar Dinheiro):** Quando o troco estiver acabando ou a gerência enviar cédulas/moedas extras, clique no botão azul **Suprimento**. Digite o valor inserido na gaveta, descreva o motivo nas **Observações** *(ex: 'Troco de R$ 100 em notas de R$ 5 e moedas')* e clique em **Salvar**.\n• **Sangria (Retirar Dinheiro):** Quando a gaveta acumular muitas notas altas, clique no botão azul **Sangria**. Informe a quantia retirada, marque a caixa **Guardado no Cofre** *(se o valor for transferido diretamente para a tesouraria/cofre central)*, insira o motivo nas **Observações** e confirme em **Salvar**.",
        "imagens": [
          {
            "src": "images/artigos/xaixa-aberto.jpg",
            "titulo": "Painel de Controle do Caixa Aberto",
            "legenda": "Visão geral com valor atual em espécie (R$ 500,00), operador logado e botões rápidos de ação."
          },
          {
            "src": "images/artigos/caixa-suprimento.jpg",
            "titulo": "Tela de Lançamento de Suprimento",
            "legenda": "Informe a quantia de reforço de troco e a descrição da movimentação."
          },
          {
            "src": "images/artigos/caixa-sangria.jpg",
            "titulo": "Tela de Lançamento de Sangria",
            "legenda": "Registre a retirada de dinheiro para o cofre e marque a opção 'Guardado no Cofre'."
          }
        ]
      },
      {
        "numero": 4,
        "titulo": "Auditando o Histórico e Movimentações em Tempo Real",
        "descricao": "Mantenha o controle estrito de cada centavo movimentado ao longo de todo o expediente antes de encerrar o caixa:\n\n• **Acessar Histórico:** No canto superior direito da tela do caixa, clique no atalho **Ver Histórico** para acompanhar o extrato detalhado do dia.\n• **Linha do Tempo e Totalizadores:** Consulte a relação de cada operação realizada no turno *(Abertura, Sangrias, Suprimentos e Vendas em Dinheiro)*, com o horário exato e o card lateral **Totais** com o consolidado de retiradas e aportes.\n• **Filtros de Auditoria:** Utilize os seletores de **Nome do Colaborador**, **Tipo de Quebra** e **Período** para auditar divergências e tirar dúvidas com os operadores antes do encerramento.",
        "imagem": {
          "src": "images/artigos/caixa-historico.jpg",
          "titulo": "Extrato de Histórico e Totais do Dia",
          "legenda": "Linha do tempo com horário exato, tipo de operação, valores e totalizadores consolidados de sangria e suprimento."
        }
      },
      {
        "numero": 5,
        "titulo": "Fechando o Período e Conferência Final da Gaveta",
        "descricao": "Ao término do expediente ou na troca de turno entre operadores, realize o fechamento seguro do caixa:\n\n• **Acionar o Fechamento:** No canto superior direito do painel do caixa, clique no botão  **Fechar Período**.\n• **Conferência Física (Dinheiro no Caixa):** Conte fisicamente todas as cédulas e moedas presentes na gaveta. No campo obrigatório **Dinheiro no Caixa\\***, digite o valor real apurado *(ex: R$ 500,00)*.\n• **Ajustes de Fechamento (Suprimento ou Sangria):** Se houver uma retirada final de numerário para envio à tesouraria/cofre central, preencha o campo **Sangria de Fechamento** e marque a caixa **Guardado no Cofre**. Se houver um reforço deixado para o próximo turno, informe em **Suprimento de Fechamento**.\n• **Consultar Vendas em Dinheiro:** Caso queira comparar o valor digitado com o sistema antes de salvar, clique no atalho azul **Vendas em dinheiro →**.\n• **Observações e Confirmação:** Descreva observações pertinentes sobre o turno *(ex: 'Turno encerrado sem divergências, sangria final entregue ao gerente')* e clique no botão **Fechar Período** (com o ícone de chave).\n• **Validação no Histórico:** O terminal passará imediatamente para o status **○ Fechado**. Ao abrir o histórico, a linha do tempo exibirá o evento de **Fechamento** com o horário exato, os valores apurados e a auditoria de quebra de caixa.",
        "imagens": [
          {
            "src": "images/artigos/caixa-fecharperiodo.jpg",
            "titulo": "Acionando o Botão Fechar Período no Painel",
            "legenda": "No canto superior direito da tela do caixa, clique no botão 'Fechar Período'."
          },
          {
            "src": "images/artigos/caixa-fechandoperiodo.jpg",
            "titulo": "Formulário de Fechamento de Período e Conferência",
            "legenda": "Informe o valor físico contado na gaveta, realize eventuais sangrias para o cofre e adicione observações do fechamento."
          },
          {
            "src": "images/artigos/caixa-fechadao.jpg",
            "titulo": "Terminal Fechado e Conciliado no Histórico",
            "legenda": "O período passa para o status Fechado, com registro do horário de encerramento e conferência dos totais."
          }
        ]
      }
    ],
    "dicaOuro": "Ganhe tempo e proteja o seu balcão! Crie o hábito de fazer Sangrias periódicas sempre que a gaveta acumular muitas notas de valor alto. Isso reduz riscos de segurança durante o evento e deixa a contagem final do caixa no fechamento muito mais simples e rápida.",
    "alerta": "Atenção na conferência do fechamento: digite no campo 'Dinheiro no Caixa' exatamente o valor físico que você contou na gaveta. O sistema fará o cruzamento automático com as vendas registradas no sistema, apontando com precisão eventuais quebras ou sobras no histórico da gerência.",
    "fechamento": "Pronto! Com o controle de Abertura, Suprimento, Sangria e Fechamento do iTicket, seu caixa opera blindado contra quebras e pronto para qualquer auditoria.",
    "relacionados": [
      {
        "id": "consultar-transacoes",
        "titulo": "Como consultar e exportar o histórico de Transações"
      },
      {
        "id": "pre-autorizadas",
        "titulo": "Pré-Autorizadas e limites retidos em comandas"
      },
      {
        "id": "recebimentos-taxas",
        "titulo": "Recebimentos Bancários e Fatura de Taxas"
      },
      {
        "id": "cancelar-estornar-venda",
        "titulo": "Como Cancelar e Estornar uma Venda"
      }
    ]
  },
  "pre-autorizadas": {
    "id": "pre-autorizadas",
    "titulo": "Pré-Autorizadas e limites retidos em comandas",
    "categoria": "Financeiro & Recebimento",
    "categoriaId": "financeiro",
    "icone": "credit_score",
    "corIconeBg": "bg-cyan-50 text-cyan-600 border border-cyan-200/70",
    "tempoLeitura": "3 min de leitura",
    "atualizadoEm": "Setembro, 2026",
    "descricao": "Tenha controle em tempo real sobre os valores temporariamente reservados nos cartões dos clientes que estão com comandas abertas ou no modelo cashless.",
    "prerequisitos": [
      "Módulo de Pré-autorização / Comanda Pós-Paga ativo no contrato.",
      "Acesso ao painel com perfil de Administrador ou Financeiro."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Entendendo os totalizadores no topo da tela",
        "descricao": "No menu lateral, acesse **Financeiro > Pré-autorizadas**. No painel superior, você verá três indicadores principais:\n\n• **Total de Pré-autorizadas**: O número de clientes no salão com comanda aberta e cartão pré-aprovado no momento.\n• **Valor Total Reservado**: A soma de todo o dinheiro limite retido temporariamente nos cartões para garantir o consumo da casa.\n• **Botão Atualizar**: No canto superior direito, clique em **Atualizar** para recarregar o status das comandas em tempo real.",
        "imagem": "images/artigos/financeiro-preautorizadas.jpg"
      },
      {
        "numero": 2,
        "titulo": "Auditando o alerta de pré-autorizações antigas (> 8 horas)",
        "descricao": "Fique atento ao indicador **Aguardando + de 8h** no canto direito dos totalizadores:\n\n• Ele sinaliza quantas comandas estão abertas por um tempo excessivo no sistema.\n• Ajuda a identificar rapidamente se um cliente foi embora sem fechar a conta no caixa ou se ocorreu algum erro/esquecimento no encerramento do consumo pelo operador.",
        "imagem": ""
      },
      {
        "numero": 3,
        "titulo": "Encerramento e liberação de saldo no cartão",
        "descricao": "Ao fechar a conta do cliente na maquininha ou caixa:\n\n• O sistema captura apenas o valor efetivamente consumido em produtos e taxas.\n• O saldo restante que havia sido reservado no cartão é liberado automaticamente de volta para o cliente pela operadora.",
        "imagem": ""
      }
    ],
    "dicaOuro": "No final de cada turno ou evento, verifique se o contador 'Aguardando + de 8h' está zerado. Isso assegura que nenhuma comanda ficou esquecida aberta e evita reclamações de limite retido desnecessariamente.",
    "alerta": "Se uma pré-autorização ultrapassar o tempo limite do evento sem encerramento, realize a conferência pelo extrato de consumo antes de efetuar a captura ou o cancelamento manual.",
    "fechamento": "Precisa de ajuda para configurar valores de retenção de comanda ou auditar limites pré-autorizados? Fale com a equipe iTicket no chat de suporte!",
    "relacionados": [
      {
        "id": "consultar-transacoes",
        "titulo": "Como consultar e exportar o histórico de Transações"
      },
      {
        "id": "recebimentos-taxas",
        "titulo": "Recebimentos Bancários e Fatura de Taxas"
      }
    ]
  },
  "recebimentos-taxas": {
    "id": "recebimentos-taxas",
    "titulo": "Recebimentos Bancários e Fatura de Taxas",
    "categoria": "Financeiro & Recebimento",
    "categoriaId": "financeiro",
    "icone": "account_balance",
    "corIconeBg": "bg-emerald-50 text-emerald-600 border border-emerald-200/70",
    "tempoLeitura": "3 min de leitura",
    "atualizadoEm": "Setembro, 2026",
    "descricao": "Funciona como o seu \"extrato bancário\" no iTicket, mostrando exatamente quando o dinheiro das vendas cairá na sua conta bancária e detalhando o desconto de taxas.",
    "prerequisitos": [
      "Acesso ao painel com perfil de Administrador ou Financeiro.",
      "Conta bancária cadastrada e validada para liquidação de repasses."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Comparando Faturamento Bruto vs. Recebimento Total",
        "descricao": "No menu lateral esquerdo, acesse **Financeiro > Recebimento**. No topo da tela, compare os dois valores principais:\n\n• **Faturamento Bruto Total**: O valor total \"cheio\" das vendas realizadas no período.\n• **Recebimento Total**: O valor líquido que efetivamente vai cair na sua conta bancária, já com os descontos da maquininha e da plataforma iTicket.",
        "imagem": "images/artigos/recebimentoheader.jpg"
      },
      {
        "numero": 2,
        "titulo": "Consultando as datas de depósito por dia de trabalho",
        "descricao": "Na **Tabela de Recebimento**, cada linha representa um dia de funcionamento da sua casa ou evento:\n\n• Verifique a coluna **Data do Recebimento** para saber a data exata em que o valor líquido daquele dia estará disponível na sua conta bancária.\n• Ideal para previsibilidade de fluxo de caixa e conciliação de depósitos futuros.",
        "imagem": "images/artigos/Consultando as datas de depósito por dia de trabalho.jpg"
      },
      {
        "numero": 3,
        "titulo": "Visualizando o detalhamento de taxas (A Fatura)",
        "descricao": "Clique no **ícone de olho (Visualizar)** no final de qualquer linha da tabela para abrir a **Fatura detalhada**:\n\n• A tela exibirá a quebra completa por meio de pagamento (**Crédito**, **Débito**, **Pix**).\n• Você confere o percentual exato e o valor descontado pela adquirente (**PagBank**) e pela plataforma **iTicket**.",
        "imagem": "images/artigos/olhoicone.jpg"
      }
    ],
    "dicaOuro": "Concilie a coluna Data do Recebimento com o extrato da sua conta bancária. Como vendas no Pix e no crédito possuem prazos de liquidação distintos, a Fatura mostra exatamente quanto corresponde a cada lote creditado.",
    "alerta": "Mantenha sempre os dados da chave Pix ou conta bancária titular atualizados nas configurações para evitar falhas ou atrasos nos depósitos programados.",
    "fechamento": "Ficou com alguma dúvida sobre as datas de depósito ou quer entender o cálculo das taxas da sua fatura? Nosso time de suporte está sempre pronto para te ajudar no chat!",
    "relacionados": [
      {
        "id": "consultar-transacoes",
        "titulo": "Como consultar e exportar o histórico de Transações"
      },
      {
        "id": "cancelar-estornar-venda",
        "titulo": "Como Cancelar e Estornar uma Venda"
      }
    ]
  },
  "cancelar-estornar-venda": {
    "id": "cancelar-estornar-venda",
    "titulo": "Como Cancelar e Estornar uma Venda",
    "categoria": "Financeiro & Recebimento",
    "categoriaId": "financeiro",
    "icone": "assignment_return",
    "corIconeBg": "bg-rose-50 text-rose-600 border border-rose-200/70",
    "tempoLeitura": "3 min de leitura",
    "atualizadoEm": "Setembro, 2026",
    "descricao": "Sabemos que erros acontecem no meio da correria do atendimento, seja uma cobrança com o valor errado ou um cliente que precisou desistir do pedido. Para não deixar o seu fechamento de caixa furado no fim da noite, o sistema permite que você estorne a transação de forma rápida e segura!",
    "prerequisitos": [
      "Acesso ao menu Financeiro com perfil de Gerente ou Administrador.",
      "Senha de usuário com permissão administrativa para liberação de estornos."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Localizando a Venda na tela de Transações",
        "descricao": "No menu esquerdo do sistema, acesse a aba **Financeiro > Transações**.\n\n• Utilize a barra de buscas ou os filtros no topo da tela para encontrar o pedido exato que precisa ser desfeito.\n• Clique no botão azul **Detalhes**, localizado na última coluna da direita.",
        "imagem": "images/artigos/transacoes_passo_2_filtros_e_origem.png"
      },
      {
        "numero": 2,
        "titulo": "Clicando no botão vermelho \"Estornar\"",
        "descricao": "Na janela com o resumo da compra (**Detalhes da Compra**), vá até a tabela inferior onde estão os dados do pagamento efetuado:\n\n• Localize a linha do valor pago e clique no botão vermelho **Estornar**, posicionado na coluna Ações.",
        "imagem": "images/artigos/transacoes_passo_4_detalhes_da_venda.png"
      },
      {
        "numero": 3,
        "titulo": "Confirmando a Senha de Administrador",
        "descricao": "Uma nova tela de segurança vai aparecer solicitando a autorização do responsável:\n\n• Digite a sua senha de acesso ao sistema (senha de administrador).\n• Clique no botão vermelho **Confirmar** para autorizar a devolução do valor e finalizar o cancelamento da compra.",
        "imagem": "images/artigos/senhapraextornar.jpg"
      },
      {
        "numero": 4,
        "titulo": "Conferindo o Status Cancelado",
        "descricao": "Assim que a senha é validada, o sistema encerra a transação com sucesso:\n\n• Na listagem principal, a coluna **Ambiente/Status** exibirá o selo vermelho **Cancelado**.\n• O valor é imediatamente deduzido do faturamento líquido da casa para que seu caixa feche sem inconsistências.",
        "imagem": "images/artigos/vendacancelada.jpg"
      }
    ],
    "dicaOuro": "Ação irreversível e restrita à gerência! Como o estorno devolve o dinheiro ao cliente e cancela a venda permanentemente, não é possível desfazer essa ação caso você clique por engano. Para proteger a sua operação e evitar cancelamentos indevidos por parte da equipe, essa funcionalidade é bloqueada e só pode ser concluída com a senha de um usuário administrador.",
    "alerta": "Ao realizar o cancelamento de uma venda paga em dinheiro no caixa físico, certifique-se de devolver a quantia da gaveta ao cliente para que a contagem de numerário bata com precisão no fechamento do turno.",
    "fechamento": "Ficou com alguma dúvida ao cancelar uma transação ou estornar um pagamento? Nosso time de suporte está sempre pronto para te ajudar no chat!",
    "relacionados": [
      {
        "id": "consultar-transacoes",
        "titulo": "Como consultar e exportar o histórico de Transações"
      },
      {
        "id": "trocar-editar-produto",
        "titulo": "Como trocar ou editar um produto após a venda"
      }
    ]
  },
  "trocar-editar-produto": {
    "id": "trocar-editar-produto",
    "titulo": "Como trocar ou editar um produto após a venda",
    "categoria": "Financeiro & Recebimento",
    "categoriaId": "financeiro",
    "icone": "swap_horiz",
    "corIconeBg": "bg-amber-50 text-amber-600 border border-amber-200/70",
    "tempoLeitura": "3 min de leitura",
    "atualizadoEm": "Setembro, 2026",
    "descricao": "O cliente pediu uma bebida, mas mudou de ideia na última hora e quer outra? Acontece muito! Para facilitar a rotina no balcão, você pode fazer a troca dos itens diretamente no sistema, sem precisar cancelar toda a venda e começar de novo.",
    "prerequisitos": [
      "Acesso ao menu Financeiro com permissão de Gerente ou Administrador.",
      "Venda cadastrada e confirmada no sistema para edição de itens."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Localizando a Venda e Clicando em \"Editar Produtos\"",
        "descricao": "No menu esquerdo do sistema, acesse a aba **Financeiro > Transações**:\n\n• Utilize a barra de buscas ou os filtros no topo da tela para encontrar o pedido exato que precisa ser alterado e clique no botão azul **Detalhes**.\n• Na janela **Detalhes da Compra**, vá até a seção **Produtos** e clique no link azul **Editar Produtos** (ao lado do ícone de lápis).",
        "imagem": "images/artigos/trocar produto.jpg"
      },
      {
        "numero": 2,
        "titulo": "Selecionando o Novo Produto Desejado",
        "descricao": "Na tela de **Troca de Produtos Após a Venda**:\n\n• Clique no campo de busca **Nome do Produto** para abrir a lista completa dos itens disponíveis.\n• Localize e selecione o novo produto que o cliente escolheu.",
        "imagem": "images/artigos/selecionando novoproduto.jpg"
      },
      {
        "numero": 3,
        "titulo": "Removendo o Item Antigo e Calculando a Diferença",
        "descricao": "Após inserir o novo item:\n\n• Remova o produto antigo que o cliente não quer mais, clicando no **ícone de lixeira (vermelho)** ao lado dele.\n• Verifique o cálculo automático da tela: **Total Pago**, diferença **A Pagar** (se houver) e o **Valor Final**.\n• Insira a forma de pagamento da diferença e clique no botão vermelho **Salvar** para registrar a alteração.",
        "imagem": "images/artigos/valoredatroca.jpg"
      },
      {
        "numero": 4,
        "titulo": "Conferindo a Transação Atualizada",
        "descricao": "Pronto! O sistema salva a modificação e atualiza a listagem de Transações instantaneamente:\n\n• O novo item aparecerá registrado na venda com a observação **Venda Manual: Online - Troca de Produto**.\n• O valor total da compra e o controle de estoque ficam devidamente atualizados.",
        "imagem": "images/artigos/trocarealizada.jpg"
      }
    ],
    "dicaOuro": "Regras de Notas Fiscais e Cobrança: Fique de olho no aviso do sistema! Ao remover um produto da venda, a ficha de preparo dele deixará de existir e será emitida uma nota fiscal de devolução automaticamente. Ao mesmo tempo, uma nova nota fiscal e novas fichas de preparo serão geradas para os produtos que você acabou de inserir. O sistema calcula a diferença de valor entre os itens, mas lembre-se: você é o único responsável por cobrar essa diferença diretamente do consumidor!",
    "alerta": "Se o novo produto tiver um valor menor do que o original, combine o estorno parcial da diferença ou o lançamento de crédito em comanda para o cliente no caixa.",
    "fechamento": "Teve alguma dúvida ao fazer a substituição de itens ou acertar a diferença de valores na troca? Fale com a nossa equipe no chat de suporte!",
    "relacionados": [
      {
        "id": "consultar-transacoes",
        "titulo": "Como consultar e exportar o histórico de Transações"
      },
      {
        "id": "cancelar-estornar-venda",
        "titulo": "Como Cancelar e Estornar uma Venda"
      }
    ]
  },
  "relatorio-periodo": {
    "id": "relatorio-periodo",
    "titulo": "Relatório por Período",
    "categoria": "Relatórios de Vendas",
    "categoriaId": "relatorios",
    "icone": "calendar_month",
    "corIconeBg": "bg-blue-50 text-blue-600 border border-blue-200/70",
    "tempoLeitura": "4 min de leitura",
    "atualizadoEm": "Setembro, 2026",
    "descricao": "Esta é a visão principal dos seus relatórios. Ela agrupa as vendas por turnos ou dias de trabalho, funcionando como o seu diário de bordo financeiro para avaliar o desempenho diário da casa.",
    "prerequisitos": [
      "Acesso ao menu Relatório de Vendas com perfil Administrativo ou Gerencial.",
      "Turnos e caixas registrados no período a ser consultado."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Refinando sua busca com os filtros",
        "descricao": "Antes de analisar a tabela, utilize a barra superior para encontrar exatamente o que precisa:\n\n• **Origem**: Filtre entre **Interno** (vendas realizadas no caixa, maquininha ou app) ou **Externo** (vendas inseridas manualmente).\n• **Aberto por**: Selecione o nome de um funcionário para visualizar apenas os caixas e turnos abertos por ele.\n• **Colaborador**: Isole e visualize as vendas de um operador específico no período.\n• **Data**: Defina o intervalo de dias que deseja investigar.",
        "imagem": "images/artigos/02porperioo-filtrosheader.jpg"
      },
      {
        "numero": 2,
        "titulo": "Analisando a barra de Totalizadores",
        "descricao": "Logo abaixo dos filtros, você encontra o painel de **Totalizadores** com a consolidação geral da sua pesquisa. Clique na setinha no canto superior direito do bloco para expandir e conferir os indicadores fundamentais:\n\n• **Valor Bruto**: Faturamento total gerado no período filtrado, sem descontar taxas.\n• **Valor Líquido**: Valor real a receber após a dedução das taxas do iTicket e da adquirente (PagBank).\n• **Fora de Período**: Lançamentos ou acertos financeiros realizados fora da janela oficial de abertura/fechamento do caixa.\n• **Valor Cancelado**: Soma em Reais de todas as vendas estornadas ou canceladas.\n• **Pedidos Efetivados**: Quantidade total de comandas e compras concluídas com sucesso.\n• **Produtos Vendidos**: Quantidade total de itens físicos comercializados.\n• **Fichas Validadas**: Total de fichas de consumo ou QR Codes lidos/queimados pela equipe de atendimento.\n• **Pedidos Cancelados**: Número total de ordens de venda que foram canceladas.",
        "imagem": "images/artigos/03porperiodo-totalizador.jpg"
      },
      {
        "numero": 3,
        "titulo": "Lendo os dados da Tabela de Turnos",
        "descricao": "Na tabela principal, cada linha representa um \"período de trabalho\" (um dia ou turno de funcionamento):\n\n• **Abertura**: Exibe a data e hora exatas em que o caixa foi aberto e encerrado.\n• **Aberto por**: Nome do operador responsável por aquele turno.\n• **Bruto**: Valor total vendido naquele turno específico.\n• **Líquido**: Valor bruto descontadas as taxas aplicadas.\n• **Cancelado**: Montante total de cancelamentos ocorridos no turno.",
        "imagem": "images/artigos/04-PORPERIODOABERTURA.jpg"
      },
      {
        "numero": 4,
        "titulo": "Detalhando as formas de pagamento",
        "descricao": "Para entender como o dinheiro entrou na casa, clique no **ícone da setinha (v)** no final da linha do turno:\n\n• O sistema expandirá a linha mostrando a divisão exata dos valores recebidos por **Dinheiro**, **Crédito**, **Débito** e **Pix**.\n• Essencial para conferir o saldo das gavetas físicas e conciliar os lotes das máquinas de cartão.",
        "imagem": "images/artigos/05-porperiododetalhes.jpg"
      }
    ],
    "dicaOuro": "Acompanhe sempre a coluna Cancelado! Um volume elevado de cancelamentos em um mesmo turno é um sinal de alerta para verificar se houve erro de operação na maquininha ou se é necessária uma auditoria com a equipe.",
    "alerta": "Fique atento a valores lançados como 'Fora de Período'. Movimentações efetuadas com caixas já fechados demandam atenção para não desalinhar a contabilidade do dia.",
    "fechamento": "Precisa de apoio para auditar os números dos seus turnos ou conferir cancelamentos da noite? Nosso time de suporte está disponível no chat!",
    "relacionados": [
      {
        "id": "relatorio-desempenho-itens",
        "titulo": "Como analisar o desempenho de cada item"
      },
      {
        "id": "relatorio-colaborador",
        "titulo": "Relatório por Colaborador: Produtividade e cálculo de comissões"
      }
    ]
  },
  "relatorio-desempenho-itens": {
    "id": "relatorio-desempenho-itens",
    "titulo": "Relatório por Produto",
    "categoria": "Relatórios de Vendas",
    "categoriaId": "relatorios",
    "icone": "leaderboard",
    "corIconeBg": "bg-emerald-50 text-emerald-600 border border-emerald-200/70",
    "tempoLeitura": "3 min de leitura",
    "atualizadoEm": "Setembro, 2026",
    "descricao": "Analise o desempenho individual do seu cardápio e identifique rapidamente quais pratos e bebidas são os campeões de vendas e os responsáveis pelo maior faturamento da casa.",
    "prerequisitos": [
      "Acesso ao menu Relatório de Vendas no painel administrativo.",
      "Produtos com vendas lançadas no período selecionado."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Refinando sua pesquisa com os Filtros",
        "descricao": "Na parte superior da tela de Itens Vendidos, utilize os filtros de busca para isolar exatamente a análise que deseja fazer:\n\n• **Data**: Selecione o período exato (ex: hoje, última semana ou o mês fechado).\n• **Nome do Produto**: Digite o nome de um item específico para ver exclusivamente as vendas dele.\n• **Aba do Menu / Categoria**: Filtre por grupos completos (ex: apenas \"Bebidas\", \"Doses\" ou \"Pizzas\").\n• **Caixas**: Visualize as saídas registradas por um PDV, maquininha ou operador específico.",
        "imagem": "images/artigos/01-porproduto.jpg"
      },
      {
        "numero": 2,
        "titulo": "Analisando os Totalizadores (Resumo Geral)",
        "descricao": "Logo abaixo dos filtros, localize a barra de **Totalizadores**. Clique na setinha para baixo no canto direito para expandir o painel e conferir os dados consolidados da sua pesquisa:\n\n• **Total de Itens Vendidos**: A soma geral de todas as unidades comercializadas no filtro ativo.\n• **Faturamento Bruto Total**: O montante financeiro total acumulado por esses produtos no período.",
        "imagem": "images/artigos/02 porproduo-totaliz.jpg"
      },
      {
        "numero": 3,
        "titulo": "Lendo a Tabela de Vendas e Exportando Dados",
        "descricao": "A área central organiza os dados do cardápio em quatro colunas detalhadas:\n\n• **Produto**: Nome do item (clique no cabeçalho para ordenar em ordem alfabética).\n• **Quantidade**: Unidades exatas vendidas no período.\n• **Unitário**: Preço de venda individual do produto.\n• **Bruto**: Faturamento total do item (**Quantidade × Valor Unitário**).\n\nPara salvar as informações no seu computador ou enviar para a contabilidade, clique no botão vermelho **Exportar** no canto superior direito.",
        "imagens": [
          {
            "src": "images/artigos/03 porproduto-tabela.jpg",
            "titulo": "Tabela de Vendas & Faturamento",
            "legenda": "Ranking detalhado de itens com quantidade e faturamento bruto"
          },
          {
            "src": "images/artigos/04porproduo - export.jpg",
            "titulo": "Botão de Exportação",
            "legenda": "Exportação dos dados para planilha no canto superior direito"
          }
        ]
      }
    ],
    "dicaOuro": "Classifique a tabela clicando no cabeçalho da coluna Bruto para identificar a curva ABC do seu cardápio: muitas vezes itens com menos unidades vendidas (como garrafas de destilados ou combos premium) trazem mais lucro e faturamento bruto que itens de alto giro!",
    "alerta": "Se constatar itens com valor unitário R$ 0,00 ou divergente do cardápio regular, verifique se foram aplicados cupons promocionais ou cortesias autorizadas pelos operadores durante o turno.",
    "fechamento": "Quer otimizar ainda mais as vendas do seu cardápio ou precisa de auxílio para exportar relatórios customizados? Nosso time de atendimento está à disposição no chat!",
    "relacionados": [
      {
        "id": "relatorio-periodo",
        "titulo": "Relatório por Período: Fechamento de turnos e cancelamentos"
      },
      {
        "id": "relatorio-colaborador",
        "titulo": "Relatório por Colaborador: Produtividade e cálculo de comissões"
      }
    ]
  },
  "relatorio-taxas-pagamento": {
    "id": "relatorio-taxas-pagamento",
    "titulo": "Relatório por Meio de Pagamento",
    "categoria": "Relatórios de Vendas",
    "categoriaId": "relatorios",
    "icone": "payments",
    "corIconeBg": "bg-blue-50 text-blue-600 border border-blue-200/70",
    "tempoLeitura": "3 min de leitura",
    "atualizadoEm": "Setembro, 2026",
    "descricao": "Entenda como os seus clientes estão pagando, detalhe os custos de cada modalidade e obtenha o valor líquido real do seu faturamento.",
    "prerequisitos": [
      "Acesso à aba de Formas de Pagamento no menu Relatório de Vendas.",
      "Vendas processadas com diferentes meios de pagamento no período."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Refinando sua pesquisa com os Filtros",
        "descricao": "Na parte superior da tela, utilize os filtros para personalizar sua busca:\n\n• **Ambiente**: Escolha entre vendas presenciais (**PDV**) ou vendas à distância (**Online**).\n• **Meio de Pagamento**: Filtre por formas específicas (**Crédito**, **Débito**, **Pix**, **Dinheiro** ou **Gratuito**).\n• **Data**: Selecione o período do fechamento (ex: dia anterior ou mês inteiro).\n• **Caixa / Colaborador**: Isole os resultados de uma maquininha específica ou de um operador.",
        "imagem": "images/artigos/01-pormeiodepag.jpg"
      },
      {
        "numero": 2,
        "titulo": "Analisando os Totalizadores (Visão Geral Financeira)",
        "descricao": "Clique na setinha para expandir a barra de **Totalizadores** e conferir o resumo financeiro consolidado:\n\n• **Transações**: Número total de vendas realizadas no período.\n• **Valor Bruto**: Faturamento total sem nenhum desconto.\n• **Valor Taxa**: Montante total retido em taxas pelas maquininhas e adquirentes.\n• **Valor Líquido**: Valor real que entrará na conta do seu negócio (**Valor Bruto − Taxas**).\n• **Valor Cancelado**: Soma total de vendas estornadas ou canceladas.",
        "imagem": "images/artigos/02-meiodepagtotal.jpg"
      },
      {
        "numero": 3,
        "titulo": "Lendo a Tabela de Detalhamento",
        "descricao": "A tabela central quebra os valores linha a linha por forma de pagamento:\n\n• **Meio de Pagamento**: Exibe o método e a origem (ex: *Crédito Maquininha*, *Pix iTicket*).\n• **Transações**: Quantidade de vendas processadas naquela modalidade.\n• **Bruto, Taxa e Líquido**: Abertura financeira detalhada do método.\n• **Cancelado**: Valor de estornos ocorridos especificamente naquela forma de pagamento.\n\nPara enviar esses dados ao setor financeiro ou contabilidade para conciliação bancária, clique no botão vermelho **Exportar** no canto superior direito.",
        "imagem": "images/artigos/Por meio de gag-tabela.jpg"
      }
    ],
    "dicaOuro": "Compare o Valor Taxa entre as modalidades de cartão e Pix. Isso ajuda a identificar o impacto das taxas de recebimento na margem do seu estabelecimento e a incentivar formas de pagamento mais lucrativas no balcão!",
    "alerta": "Transações identificadas como 'Gratuito' correspondem a autorizações especiais de cortesia ou consumo interno. Audite esses itens com frequência para evitar desvios.",
    "fechamento": "Tem dúvidas sobre as taxas contratadas da sua maquininha ou fechamento por modalidade? Fale com a equipe no chat!",
    "relacionados": [
      {
        "id": "relatorio-periodo",
        "titulo": "Relatório por Período: Fechamento de turnos e cancelamentos"
      },
      {
        "id": "relatorio-maquininhas",
        "titulo": "Como realizar o fechamento e conferência das maquininhas"
      }
    ]
  },
  "relatorio-colaborador": {
    "id": "relatorio-colaborador",
    "titulo": "Relatório por Colaborador",
    "categoria": "Relatórios de Vendas",
    "categoriaId": "relatorios",
    "icone": "groups",
    "corIconeBg": "bg-violet-50 text-violet-600 border border-violet-200/70",
    "tempoLeitura": "4 min de leitura",
    "atualizadoEm": "Setembro, 2026",
    "descricao": "Meça o desempenho individual da sua equipe, descubra o volume de vendas gerado por cada garçom ou operador de caixa e tenha dados precisos para o cálculo de comissões e bonificações.",
    "prerequisitos": [
      "Colaboradores vinculados aos pedidos durante o atendimento.",
      "Acesso ao menu Relatório de Vendas > Desempenho por Colaborador."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Refinando sua busca com os Filtros",
        "descricao": "Na parte superior da tela, utilize os filtros para focar a análise em colaboradores ou cenários específicos:\n\n• **Nome do Colaborador**: Digite o nome do funcionário para isolar exclusivamente as vendas dele.\n• **Produto**: Selecione um item específico do cardápio para descobrir quem é o \"campeão de vendas\" daquele prato ou drink.\n• **Modalidade**: Filtre pelo tipo de vínculo da equipe (**Contratado** ou **Freelancer**).\n• **Data**: Selecione o período de dias exato que deseja avaliar.",
        "imagem": "images/artigos/01-porcolaborador.jpg"
      },
      {
        "numero": 2,
        "titulo": "Lendo a Tabela de Resultados (Raio-X da Produtividade)",
        "descricao": "A tabela central apresenta os dados financeiros detalhados por operador:\n\n• **Colaborador / Modalidade**: Nome do funcionário e o seu tipo de vínculo no sistema.\n• **Bruto**: Valor total (cheio) de vendas realizadas pelo operador, sem descontar taxas.\n• **Líquido**: Valor real faturado após o desconto das taxas (ideal para regras de comissionamento sobre o valor líquido).\n• **Cancelado**: Soma em Reais das vendas estornadas ou canceladas por esse operador.",
        "imagem": "images/artigos/02-colaboradortabela.jpg"
      },
      {
        "numero": 3,
        "titulo": "Auditando o Volume de Atendimentos e Entregas",
        "descricao": "Analise as métricas operacionais para entender o fluxo de trabalho de cada funcionário:\n\n• **Qtd Transações**: Número de vendas/passagens de cartão finalizadas pelo operador.\n• **Qtd Validações**: Quantidade de fichas ou QR Codes que o colaborador leu/queimou usando a câmera do aplicativo (ótimo para medir entregas no balcão ou acessos na portaria).\n• **Qtd Produtos**: Total de itens individuais vendidos pelo colaborador no período.\n\nPara encaminhar as comissões apuradas para a folha de pagamento, utilize o botão vermelho **Exportar** no canto superior direito.",
        "imagem": "images/artigos/03=colaboradorauditando.jpg"
      }
    ],
    "dicaOuro": "Acompanhe a coluna Qtd Validações para avaliar quem são os colaboradores mais ágeis na entrega física de produtos no balcão, e monitore a coluna Cancelado para identificar se algum operador precisa de retreinamento no manuseio da maquininha.",
    "alerta": "Se o seu modelo de comissão é baseado no faturamento líquido da casa, utilize a coluna 'Líquido' para abater automaticamente as taxas de cartão antes do repasse.",
    "fechamento": "Quer mais detalhes sobre regras de comissionamento ou cálculo de equipes extras? Estamos prontos para ajudar no chat!",
    "relacionados": [
      {
        "id": "relatorio-gorjetas-servico",
        "titulo": "Como calcular o rateio de gorjetas e taxa de serviço"
      },
      {
        "id": "relatorio-periodo",
        "titulo": "Relatório por Período: Fechamento de turnos e cancelamentos"
      }
    ]
  },
  "relatorio-maquininhas": {
    "id": "relatorio-maquininhas",
    "titulo": "Relatório por Terminal",
    "categoria": "Relatórios de Vendas",
    "categoriaId": "relatorios",
    "icone": "point_of_sale",
    "corIconeBg": "bg-amber-50 text-amber-600 border border-amber-200/70",
    "tempoLeitura": "3 min de leitura",
    "atualizadoEm": "Setembro, 2026",
    "descricao": "Faça o fechamento de turno de cada ponto de venda e realize a \"conferência cega\" das maquininhas físicas (PDVs, bares ou caixas móveis) para garantir que o dinheiro e as vias de cartão batam centavo por centavo com o sistema.",
    "prerequisitos": [
      "Maquininhas Smart POS vinculadas aos terminais do estabelecimento.",
      "Vias e comprovantes de fechamento emitidos pelos aparelhos ao fim do turno."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Refinando sua busca com os Filtros",
        "descricao": "Na barra superior, selecione os parâmetros para direcionar a sua auditoria:\n\n• **Caixa**: Escolha o equipamento específico que deseja conferir (ex: \"CARRINHO 1\" ou \"CAIXA 3\").\n• **Meio de Pagamento**: Isole e filtre por modalidades específicas de recebimento (**Crédito**, **Débito**, **Pix**, etc.).\n• **Data de Início e Término**: Defina a janela do turno (ex: movimento da manhã vs. movimento da noite ou final de semana).",
        "imagem": "images/artigos/01-porterminal refinando.jpg"
      },
      {
        "numero": 2,
        "titulo": "Analisando os Totalizadores (Resumo Analítico)",
        "descricao": "Confira o painel de **Totalizadores** logo abaixo dos filtros para obter o balanço rápido dos equipamentos filtrados:\n\n• **Valor Líquido**: Montante real faturado pelas maquininhas que entrará na conta bancária.\n• **Valor Cancelado**: Soma total de estornos efetuados nesses terminais.",
        "imagem": "images/artigos/02-porterminal total.jpg"
      },
      {
        "numero": 3,
        "titulo": "Auditando a Tabela e Detalhando as Vendas por Equipamento",
        "descricao": "A tabela central apresenta os dados individuais de cada maquininha física:\n\n• **Terminal**: Nome atribuído ao equipamento no sistema (ex: *Caixa Balcão*, *Bar Ext 2*).\n• **Bruto**: Faturamento bruto total processado pelo terminal.\n• **Líquido**: Faturamento real após dedução das taxas do adquirente e plataforma.\n• **Cancelado**: Total de estornos vinculados exclusivamente àquele equipamento.\n\nPara ver a lista exata de cada operador que fez a venda no equipamento sem sair da tela, clique na **setinha para baixo (⌄)** localizada no final de qualquer linha.",
        "imagem": "images/artigos/03-porterminal tabela.jpg"
      }
    ],
    "dicaOuro": "Realize sempre o fechamento cego: peça para o operador anotar os totais da maquininha antes de conferir no painel do iTicket, garantindo auditoria rigorosa de caixa sem viés.",
    "alerta": "Diferenças nos valores de cartão costumam indicar transações canceladas diretamente na maquininha sem comunicação offline com o sistema central.",
    "fechamento": "Precisa de ajuda para sincronizar maquininhas ou auditar turnos? Nosso time de suporte está online!",
    "relacionados": [
      {
        "id": "relatorio-taxas-pagamento",
        "titulo": "Como conferir taxas e formas de recebimento"
      },
      {
        "id": "relatorio-periodo",
        "titulo": "Relatório por Período: Fechamento de turnos e cancelamentos"
      }
    ]
  },
  "relatorio-cupons-promocoes": {
    "id": "relatorio-cupons-promocoes",
    "titulo": "Relatório por Cupom",
    "categoria": "Relatórios de Vendas",
    "categoriaId": "relatorios",
    "icone": "loyalty",
    "corIconeBg": "bg-pink-50 text-pink-600 border border-pink-200/70",
    "tempoLeitura": "3 min de leitura",
    "atualizadoEm": "Setembro, 2026",
    "descricao": "Acompanhe o desempenho das suas campanhas de marketing, meça a quantidade de resgates de cada código promocional e saiba exatamente quanto dinheiro foi concedido em descontos no seu caixa.",
    "prerequisitos": [
      "Campanhas ou cupons de desconto criados no iTicket.",
      "Acesso à aba Vendas por Cupom em Relatório de Vendas."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Refinando a pesquisa e analisando os Totalizadores",
        "descricao": "No menu de **Relatório de Vendas**, acesse a aba **Vendas por Cupom** para auditar suas campanhas promocionais:\n\n• **Filtros de Busca**: Utilize o campo **Nome do Cupom** para pesquisar um código específico (ex: `TESTPRODUTO1`) ou selecione o **Período** de vigência no calendário.\n• **Painel de Totalizadores**: Clique na setinha lateral para expandir e conferir o resumo consolidado:\n  - **Quantidade**: Total de vezes que os cupons foram aplicados nas compras do período.\n  - **Valor Descontado**: Montante financeiro total (em R$) cedido em descontos aos clientes da casa.\n• **Exportar Relatório**: Clique no botão vermelho **Exportar** no canto superior direito para baixar a planilha para o setor financeiro ou contabilidade.",
        "imagem": "images/artigos/01-por cupom.jpg"
      },
      {
        "numero": 2,
        "titulo": "Auditando a Tabela e Detalhando os Itens em 'Ver Produtos'",
        "descricao": "A tabela central apresenta a prestação de contas de cada código promocional registrado:\n\n• **Colunas Principais**:\n  - **Cupom**: Nome ou código do cupom no sistema.\n  - **Valor do Desconto**: Regra ou valor facial original do cupom (ex: R$ 20).\n  - **Quantidade Utilizada**: Quantas vendas ou comandas concluíram a compra usando o código.\n  - **Valor Descontado**: Total real abatido nas vendas finalizadas (ex: R$ 19,99).\n  - **Status**: Indicador de vigência da promoção.\n• **Raio-X de Itens (Botão 'Ver Produtos')**:\n  - Clique no botão azul **Ver Produtos** ao final da linha do cupom para abrir o modal de auditoria detalhada.\n  - A janela exibirá a lista exata dos itens comprados com o desconto (ex: *Água*, *Copo Session*, *Guaraná Antarctica*), a **Quantidade** de cada um e o **Valor descontado** absorvido individualmente por produto.",
        "imagem": "images/artigos/02 pocupom-prod.jpg"
      }
    ],
    "dicaOuro": "O botão azul Ver Produtos é o seu maior aliado de auditoria! Abra a listagem para certificar-se de que a sua equipe configurou as travas de categoria corretamente, garantindo que descontos promocionais não sejam concedidos em produtos de alta margem fora da promoção.",
    "alerta": "Se constatar que o 'Valor Descontado' efetivo (ex: R$ 19,99) ficou inferior ao 'Valor do Desconto' facial (ex: R$ 20,00), isso significa que o consumo do cliente foi menor que o saldo do cupom ou que parte dos itens da comanda não era elegível ao benefício.",
    "fechamento": "Quer criar novas campanhas promocionais ou auditar o retorno de cupons exclusivos? Conte com o suporte do iTicket!",
    "relacionados": [
      {
        "id": "relatorio-desempenho-itens",
        "titulo": "Relatório por Produto"
      },
      {
        "id": "relatorio-periodo",
        "titulo": "Relatório por Período"
      }
    ]
  },
  "relatorio-gorjetas-servico": {
    "id": "relatorio-gorjetas-servico",
    "titulo": "Relatório por Taxa de Serviço",
    "categoria": "Relatórios de Vendas",
    "categoriaId": "relatorios",
    "icone": "volunteer_activism",
    "corIconeBg": "bg-teal-50 text-teal-600 border border-teal-200/70",
    "tempoLeitura": "3 min de leitura",
    "atualizadoEm": "Setembro, 2026",
    "descricao": "Isole o valor arrecadado de taxa de serviço do restante do faturamento da casa, facilitando o cálculo exato e o repasse (rateio) de gorjetas para a equipe no fechamento da semana ou do mês.",
    "prerequisitos": [
      "Taxa de serviço configurada nas vendas ou comandas do estabelecimento.",
      "Acesso à aba Por Taxa de Serviço em Relatório de Vendas."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Filtrando os dados para o cálculo de rateio",
        "descricao": "No menu **Relatório de Vendas**, acesse a aba **Por Taxa de Serviço**:\n\n• **Colaborador**: Selecione o nome de um garçom específico caso sua regra de comissionamento seja individual (onde cada operador recebe a taxa do que vendeu). Para um rateio global entre toda a equipe, mantenha o campo desmarcado para visualizar o montante geral da casa.\n• **Data**: Selecione a janela exata de fechamento do ciclo de gorjetas (ex: semanal, quinzenal ou mensal).",
        "imagem": "images/artigos/01-portaxadeserv.jpg"
      },
      {
        "numero": 2,
        "titulo": "Conferindo os valores e exportando para pagamento",
        "descricao": "Analise os resultados consolidados na tabela central para realizar o fechamento do período:\n\n• Verifique a soma total arrecadada em taxas de serviço para rateio.\n• Para compartilhar o demonstrativo do cálculo com a equipe ou enviar para a contabilidade, clique no botão vermelho **Exportar** no canto superior direito para baixar a planilha.",
        "imagem": "images/artigos/01-portaxatotaliza.jpg"
      }
    ],
    "dicaOuro": "Exportar o relatório e disponibilizá-lo para consulta da equipe de salão dá total transparência ao fechamento e evita questionamentos sobre o rateio no final do mês.",
    "alerta": "Certifique-se de que todas as vendas do período estão devidamente fechadas antes de rodar o relatório de taxa de serviço para pagamento.",
    "fechamento": "Dúvidas sobre cálculo de taxa de serviço ou rateio de equipe? Estamos à disposição no chat de suporte!",
    "relacionados": [
      {
        "id": "relatorio-colaborador",
        "titulo": "Como medir a produtividade e calcular comissões do seu time"
      },
      {
        "id": "relatorio-periodo",
        "titulo": "Relatório por Período: Fechamento de turnos e cancelamentos"
      }
    ]
  },
  "operacao-tempo-real": {
    "id": "operacao-tempo-real",
    "titulo": "Como monitorar o ritmo de vendas ao vivo",
    "categoria": "Relatórios de Vendas",
    "categoriaId": "relatorios",
    "icone": "monitoring",
    "corIconeBg": "bg-blue-50 text-blue-600 border border-blue-200/70",
    "tempoLeitura": "3 min de leitura",
    "atualizadoEm": "Setembro, 2026",
    "descricao": "A tela Em Tempo Real é o seu painel de controle ao vivo. Ela foi projetada para ficar aberta em um computador ou tablet durante todo o horário de funcionamento, permitindo que você acompanhe a \"pulsação\" das vendas exatamente à medida que elas acontecem.",
    "prerequisitos": [
      "Acesso ao painel iTicket com perfil de Administrador ou Gerente.",
      "Turno ou caixas com movimentação de vendas no dia."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Acompanhando os Totais até o Momento",
        "descricao": "No topo da tela, você tem o resumo instantâneo do seu dia, desde a abertura do caixa até o minuto atual. Ele exibe três indicadores fundamentais para o acompanhamento ao vivo:\n\n• **Transações**: O número total de vendas (pedidos fechados) realizadas.\n• **Produtos Vendidos**: A soma de todos os itens físicos entregues (Ex: uma única venda contendo 2 cervejas e 1 porção conta como apenas 1 transação, mas soma 3 produtos vendidos).\n• **Faturamento**: O montante total em dinheiro (R$) arrecadado em todas as vendas até aquele exato momento.",
        "imagem": [
          {
            "src": "/images/artigos/em-tempo-real-totais.jpg",
            "titulo": "Resumo Instantâneo: Transações, Produtos e Faturamento",
            "legenda": "Indicadores no topo da tela com o consolidado de vendas e faturamento em tempo real."
          }
        ]
      },
      {
        "numero": 2,
        "titulo": "Analisando o Gráfico de Vendas e Filtros",
        "descricao": "Na área principal da tela, um gráfico desenha o ritmo do seu faturamento e da saída de produtos ao longo do expediente. Você pode customizar essa visualização usando os controles no topo do gráfico:\n\n• **Aba Faturamento**: A linha do gráfico detalha a evolução do dinheiro entrando em reais (R$) por horário.\n• **Aba Produtos Vendidos & Ranking**: Exibe a curva de volume de itens entregues e, no rodapé, lista o **Total até o momento** com o ranking dos produtos mais vendidos.\n• **Filtro de Intervalo (Plotagem)**: Define a frequência dos pontos de medição (ex: 30 min ou 60 min), revelando com clareza os picos de movimento.\n• **Filtro de Período (Janela de Tempo)**: A opção **Desde a Abertura** permite visualizar o filme completo da operação desde o início do dia.",
        "imagens": [
          {
            "src": "/images/artigos/tempo-real-faturamento.jpg",
            "titulo": "Aba Faturamento: Curva Financeira (R$)",
            "legenda": "Visualize o ritmo de faturamento em reais e acompanhe os horários de maior arrecadação."
          },
          {
            "src": "/images/artigos/tempo-real-produtos.jpg",
            "titulo": "Aba Produtos Vendidos & Ranking de Itens",
            "legenda": "Acompanhe o volume físico expedido e confira a quantidade exata vendida por produto no rodapé."
          }
        ]
      },
      {
        "numero": 3,
        "titulo": "Tomando Decisões Rápidas na Operação",
        "descricao": "Com o fluxo de pedidos atualizado em tempo real, utilize os dados para calibrar o salão e a retaguarda:\n\n• **Alocação de Equipe**: Ao perceber a curva de aceleração de pedidos na plotagem, reforce garçons e apoios de bar antes da formação de gargalos.\n• **Antecipação de Cozinha e Bar**: Identifique a velocidade de saída de itens de maior giro para adiantar pré-preparos e repor geladeiras.\n• **Metas do Turno**: Compartilhe o faturamento acumulado com o time para motivar o atingimento das metas do dia.",
        "imagem": ""
      }
    ],
    "dicaOuro": "Mantenha a tela Em Tempo Real aberta em um tablet ou monitor dedicado na gerência com o filtro 'Desde a Abertura' e intervalo de '30 min'. Isso permite antecipar a curva de movimento antes do salão lotar!",
    "alerta": "O painel contabiliza vendas aprovadas em tempo real. Se houver algum estorno ou cancelamento no caixa, os totalizadores e o faturamento do gráfico reajustam automaticamente na atualização do gráfico.",
    "fechamento": "Pronto! Agora você tem o pulso exato do seu estabelecimento batendo em tempo real na sua tela.",
    "relacionados": [
      {
        "id": "relatorio-periodo",
        "titulo": "Relatório por Período"
      },
      {
        "id": "relatorio-desempenho-itens",
        "titulo": "Relatório por Produto"
      },
      {
        "id": "operacao-kds",
        "titulo": "Como gerenciar a Fila de Preparo no dia a dia (Tela da Cozinha/Bar)"
      }
    ]
  },
  "operacao-kds": {
    "id": "operacao-kds",
    "titulo": "Como gerenciar a Fila de Preparo no dia a dia.",
    "categoria": "Operação e Cozinha",
    "categoriaId": "kds",
    "icone": "soup_kitchen",
    "corIconeBg": "bg-red-50 text-red-600 border border-red-200/70",
    "tempoLeitura": "3 min de leitura",
    "atualizadoEm": "Setembro, 2026",
    "videoUrl": "",
    "gifUrl": "",
    "descricao": "Esta é a tela que ficará aberta no tablet ou no monitor dentro da sua cozinha ou bar. Ela exibe os pedidos em tempo real, organizando a fila por ordem de chegada e alertando sobre o tempo de preparo.",
    "prerequisitos": [
      "Tablet ou monitor touch com navegador compatível instalado dentro da cozinha ou bar.",
      "Terminal autenticado no painel iTicket com perfil de Operação, Cozinha ou Administrador."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Acessando a Fila de Pedidos (Preparo Central)",
        "descricao": "No menu lateral esquerdo, clique no módulo **Preparo** e selecione a opção **Preparo Central** (indicada pela seta roxa). Esta tela exibe todas as comandas e itens lançados em tempo real, organizando a esteira de produção por ordem cronológica de chegada.",
        "imagem": {
          "src": "images/artigos/kds-passo-1-preparo-central.jpg",
          "titulo": "Menu Lateral: Acesso ao Preparo Central",
          "legenda": "No menu lateral esquerdo, clique em Preparo e acesse a fila do Preparo Central."
        }
      },
      {
        "numero": 2,
        "titulo": "Entendendo a Tabela do Pedido (O que preparar?)",
        "descricao": "Cada linha na tabela representa um item ou pedido a ser produzido. Leia as informações da esquerda para a direita:\n\n• **Pedido:** Exibe a quantidade e o nome do item (ex: *1x Feijoada*, *1x Cebola e Gruyere (Pequena)*) acompanhado da etiqueta em amarelo *Em Preparo*.\n• **Cliente/Mesa:** Identifica de onde veio o pedido: se foi uma venda presencial (*Balcão*), o nome do cliente (*Alik Rodrigues*), telefone ou o número da mesa (*MESA 12*).\n• **Tempo em Andamento:** O cronômetro vital da cozinha. Ele mostra há quantos minutos o pedido está aguardando na fila. O badge em vermelho alerta sobre pedidos que estão demorando muito.\n• **Nº do Pedido:** Código numérico de localização (ex: *2508003*) para conferência rápida.",
        "imagem": {
          "src": "images/artigos/kds-passo-2-tabela-pedidos.jpg",
          "titulo": "Colunas da Tabela de Preparo da Cozinha",
          "legenda": "Tabela com as colunas essenciais: Pedido, Cliente/Mesa, Tempo em Andamento e Nº do Pedido."
        }
      },
      {
        "numero": 3,
        "titulo": "Dando baixa no pedido (Pedido Pronto e Impressão)",
        "descricao": "Assim que a montagem do prato ou bebida for concluída pelo cozinheiro ou barman:\n\n• **Botão Rosa (PEDIDO PRONTO):** Clique nele (indicado pela seta roxa) para dar baixa. O item sai imediatamente desta fila e é transferido para a aba **PEDIDOS PRONTOS**, disparando a notificação para o garçom e atualizando a chamada no painel de senhas dos clientes.\n• **Botão Azul (Imprimir):** Caso precise da via física em papel para pregar na embalagem de viagem ou conferir no balcão, clique em **Imprimir** para emitir o ticket na impressora térmica da praça.",
        "imagem": {
          "src": "images/artigos/kds-passo-3-pedido-pronto.jpg",
          "titulo": "Ações do Pedido: Botão Rosa Pedido Pronto e Botão Azul Imprimir",
          "legenda": "Clique no botão rosa PEDIDO PRONTO para dar baixa ou no botão azul Imprimir para emitir a comanda física."
        }
      },
      {
        "numero": 4,
        "titulo": "Consultando e Gerenciando a aba PEDIDOS PRONTOS",
        "descricao": "No canto superior direito da tela, clique na aba **⚠️ PEDIDOS PRONTOS** (em destaque azul) para gerenciar todos os pedidos finalizados que aguardam retirada:\n\n• **Tempo de Espera:** Acompanhe há quantos minutos o prato pronto está aguardando no balcão de expedição (ex: *14399 Minutos*).\n• **Avisar Novamente (Botão Rosa):** Se o cliente demorar a retirar ou não ouvir a chamada, clique em **Avisar Novamente** para enviar um novo alerta sonoro e visual ao salão.\n• **WhatsApp (Ícone Verde):** Clique no ícone do WhatsApp para disparar uma mensagem direta no celular do cliente avisando que o pedido já está pronto para consumo.\n• **Excluir / Baixa Final (Ícone da Lixeira Vermelha):** Clique na lixeira para remover o item do histórico assim que ele for entregue em mãos ao cliente ou retirado pelo garçom.",
        "imagem": {
          "src": "images/artigos/kds-passo-4-pedidos-prontos.jpg",
          "titulo": "Aba PEDIDOS PRONTOS: Tempo de Espera, Avisar Novamente, WhatsApp e Lixeira",
          "legenda": "Tela da aba PEDIDOS PRONTOS com as opções de Avisar Novamente, contato por WhatsApp e exclusão definitiva."
        }
      }
    ],
    "dicaOuro": "Monitore o **Tempo de Espera** na aba **⚠️ PEDIDOS PRONTOS**. Se um cliente esquecer de buscar o lanche no balcão, utilize o botão **Avisar Novamente** ou acione o cliente diretamente pelo **WhatsApp** para garantir que a refeição seja entregue quentinha e no ponto perfeito!",
    "relacionados": [
      {
        "id": "terminais-producao",
        "titulo": "Como criar Terminais de Produção e configurar Impressoras"
      },
      {
        "id": "operacao-tempo-real",
        "titulo": "Como monitorar o ritmo de vendas ao vivo"
      },
      {
        "id": "cadastro-produtos",
        "titulo": "Cadastrando Produtos"
      }
    ]
  },
  "terminais-producao": {
    "id": "terminais-producao",
    "titulo": "Como criar Terminais de Produção",
    "categoria": "Operação e Cozinha",
    "categoriaId": "kds",
    "icone": "print",
    "corIconeBg": "bg-rose-50 text-rose-600 border border-rose-200/70",
    "tempoLeitura": "3 min de leitura",
    "atualizadoEm": "Setembro, 2026",
    "videoUrl": "",
    "gifUrl": "",
    "descricao": "Se o seu estabelecimento possui áreas de preparo separadas (ex: uma cozinha para pratos quentes, outra para sushis e um bar para drinks), você precisa criar Terminais de Produção para organizar e direcionar automaticamente para onde cada pedido deve ir.",
    "prerequisitos": [
      "Acesso ao painel iTicket com perfil de Administrador ou Gerente Operacional.",
      "Impressora térmica de papel (80mm ou 58mm compatível com rede Ethernet/Wi-Fi) conectada ao mesmo roteador do sistema.",
      "Endereço IP local (IPv4) atribuído à impressora na rede."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Acessando a Gestão de Cozinhas (Filas e Impressoras)",
        "descricao": "No menu lateral esquerdo, clique no módulo **Preparo** e depois selecione a opção **Filas e Impressoras** (indicada pela seta roxa).\n\nNa aba superior **TERMINAIS DE PRODUÇÃO**, você verá as cozinhas e praças que já estão configuradas, visualizando o nome de cada setor, o status e o endereço IP da impressora conectada.",
        "blocos": [
          {
            "texto": "No menu lateral esquerdo, clique no módulo **Preparo** e depois selecione a opção **Filas e Impressoras** (indicada pela seta roxa).",
            "imagem": {
              "src": "images/artigos/fila e impressoras.jpg",
              "titulo": "Menu Lateral: Acessando Filas e Impressoras",
              "legenda": "No menu lateral esquerdo, acesse o módulo Preparo e selecione Filas e Impressoras."
            }
          },
          {
            "texto": "Na aba superior **TERMINAIS DE PRODUÇÃO**, você verá as cozinhas e praças que já estão configuradas, visualizando o nome de cada setor, o status e o endereço IP da impressora conectada.",
            "imagem": {
              "src": "images/artigos/kds-terminais-passo-1.jpg",
              "titulo": "Gestão de Cozinhas: Aba Terminais de Produção",
              "legenda": "Visualização da aba TERMINAIS DE PRODUÇÃO com as cozinhas cadastradas e seus respectivos IPs de impressão local."
            }
          }
        ]
      },
      {
        "numero": 2,
        "titulo": "Adicionando um novo Terminal (Nova Cozinha/Bar)",
        "descricao": "Para criar um novo setor de preparo, localize e clique no botão rosa **+ Adicionar Cozinha** no canto superior direito (indicado pela seta roxa). Uma janela de configuração (modal) será aberta na tela.\n\nPreencha os dados do Terminal e da Impressora:\n\n• **Nome da Cozinha:** Digite o nome do setor (ex: *\"Pizzaria\"*, *\"Hamburgueria\"*, *\"Bar Externo\"*, *\"Sushi Bar\"*).\n• **IP da Impressora Local:** Se este setor usa impressora térmica de papel, digite o endereço de rede (IP) dela aqui (ex: *192.168.1.108*). Certifique-se de que a impressora está conectada na mesma rede Wi-Fi/Cabo que o sistema.\n• **Selecionar Ícone:** Escolha um desenho que represente bem a praça (talheres, taça de drink, pizza, forno, etc.) para facilitar a identificação visual rápida na tela de preparo e nos tickets.\n\nPor fim, clique no botão rosa **Salvar** para finalizar e ativar a praça.",
        "imagem": {
          "src": "images/artigos/kds-terminais-passo-2.jpg",
          "titulo": "Modal de Cadastro da Cozinha e IP da Impressora Local",
          "legenda": "Preencha o Nome da Cozinha, o IP da Impressora de rede, selecione o ícone da praça e clique em Salvar."
        }
      }
    ],
    "dicaOuro": "Configure uma reserva de IP (DHCP Lease) no roteador para o endereço MAC da impressora térmica. Dessa forma, caso o roteador seja reiniciado ou falte energia, o IP da impressora nunca será alterado, garantindo que os pedidos continuem sendo impressos sem nenhuma interrupção!",
    "alerta": "Se a impressora não imprimir os pedidos de teste, certifique-se de que o cabo de rede está conectado firmemente com a luz de rede piscando e que o terminal ou tablet está conectado exatamente na mesma rede Wi-Fi/cabeada que a impressora.",
    "fechamento": "Pronto! O novo Terminal de Produção está ativo. Agora, ao cadastrar produtos, basta vincular a praça correspondente para que cada item seja enviado diretamente à sua respectiva cozinha ou bar.",
    "relacionados": [
      {
        "id": "vinculo-produtos-cozinha",
        "titulo": "Como vincular Produtos para a Cozinha ou Bar"
      },
      {
        "id": "operacao-kds",
        "titulo": "Como gerenciar a Fila de Preparo no dia a dia (Tela da Cozinha/Bar)"
      },
      {
        "id": "operacao-tempo-real",
        "titulo": "Como monitorar o ritmo de vendas ao vivo"
      },
      {
        "id": "cadastro-produtos",
        "titulo": "Cadastrando Produtos"
      }
    ]
  },
  "vinculo-produtos-cozinha": {
    "id": "vinculo-produtos-cozinha",
    "titulo": "Como vincular produtos para a Cozinha ou Bar",
    "categoria": "Operação e Cozinha",
    "categoriaId": "kds",
    "icone": "alt_route",
    "corIconeBg": "bg-rose-50 text-rose-600 border border-rose-200/70",
    "tempoLeitura": "3 min de leitura",
    "atualizadoEm": "Setembro, 2026",
    "videoUrl": "",
    "gifUrl": "",
    "descricao": "Não adianta criar o terminal do \"Bar\" se o pedido do \"Hambúrguer\" continuar saindo na impressora do barman, certo? Nesta tela, você define com precisão as regras de direcionamento e quais produtos, categorias ou menus inteiros devem aparecer na fila de preparo de cada terminal de produção e em suas respectivas impressoras.",
    "prerequisitos": [
      "Ter cadastrado previamente ao menos um Terminal de Produção (ex: Cozinha, Bar, Pizzaria) em Preparo > Filas e Impressoras.",
      "Cardápio com produtos, abas e categorias já cadastrados no sistema.",
      "Acesso ao painel iTicket com perfil de Administrador ou Gerente Operacional."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Acessando os Vínculos de Impressão",
        "descricao": "Ainda dentro do menu lateral **Preparo > Filas e Impressoras**, após criar ou selecionar o seu terminal de produção (ex: *\"PIZZARIA\"* ou *\"FORNO A LENHA\"*), localize as abas de navegação na parte superior e clique na aba **Vínculos de Impressão** (indicada pela seta roxa na tela).\n\nÉ nesta área que ficam centralizadas todas as regras de direcionamento e roteamento dos pedidos do seu estabelecimento.",
        "imagem": {
          "src": "images/artigos/vinculo de impressão.jpg",
          "titulo": "Acessando a aba Vínculos de Impressão",
          "legenda": "No menu lateral Preparo > Filas e Impressoras, clique na aba superior 'VÍNCULOS DE IMPRESSÃO'."
        }
      },
      {
        "numero": 2,
        "titulo": "Criando e Gerenciando Regras de Direcionamento",
        "descricao": "Na tela de **Regras de Direcionamento**, você define para qual terminal de produção cada item do cardápio deve ser enviado. Você pode aplicar regras para menus completos ou produtos individuais.\n\nPara cadastrar uma nova rota de preparo:\n\n1. Clique no botão rosa **+ Adicionar Regra de Vínculo** localizado no canto superior direito.\n2. Uma janela suspensa (modal) será aberta com os seguintes campos:\n• **Tipo de Vínculo:** Escolha se deseja vincular um **Menu (Aba)** inteira ou um **Produto** específico.\n• **Selecione o Menu / Produto:** Escolha a aba do cardápio ou o item que deseja direcionar (ex: *\"PIZZA G\"*).\n• **Cozinha de Destino:** Selecione a praça ou bar correspondente (ex: *\"FORNO A LENHA\"*, *\"Bar Externo\"*, *\"Pizzaria\"*).\n3. Clique no botão **Salvar** para registrar a nova regra de impressão imediatamente.",
        "blocos": [
          {
            "texto": "Na tela de **Regras de Direcionamento**, localize o cabeçalho superior e clique no botão rosa **+ Adicionar Regra de Vínculo** para abrir o formulário de direcionamento.",
            "imagem": {
              "src": "images/artigos/adicionar vinculo.jpg",
              "titulo": "Tela de Regras de Direcionamento",
              "legenda": "Visão geral da tela de Regras de Direcionamento com o botão '+ Adicionar Regra de Vínculo'."
            }
          },
          {
            "texto": "Na janela de configuração que se abre, preencha o **Tipo de Vínculo** (Menu ou Produto), escolha a opção desejada no campo **Selecione o Menu / Produto** (ex: *\"PIZZA G\"*) e aponte a **Cozinha de Destino** (ex: *\"FORNO A LENHA\"*). Finalize clicando no botão rosa **Salvar**.",
            "imagem": {
              "src": "images/artigos/add regras e vinculo.jpg",
              "titulo": "Modal Adicionar Regra de Vínculo",
              "legenda": "Formulário para definir o menu/produto e a respectiva cozinha ou bar de destino."
            }
          }
        ]
      },
      {
        "numero": 3,
        "titulo": "Ativando e Desativando os Itens da Praça (Chaves e Estoque)",
        "descricao": "Ao acessar a lista detalhada de produtos da praça, você verá todos os itens cadastrados no seu sistema. A lógica de operação é visual e simples:\n\n• **Chavinhas Rosas (Coluna Ativar/Inativar):** Use as chaves seletoras rosas para ligar apenas os produtos que **DEVEM** ser preparados por este terminal específico.\n• **Exemplo Prático:** Se você está configurando o terminal *\"Pizzaria\"*, deixe a chave rosa ativada nas *\"Pizzas G\"*, *\"Calabresa Nduja\"*, etc., e certifique-se de manter desativados os itens de outras praças, como *\"Cervejas\"*, *\"Drinks\"* e *\"Refrigerantes\"*.\n• **Monitoramento de Estoque:** A coluna **Quantidade** exibe o saldo de estoque atual de cada item em tempo real, permitindo rápido controle operacional.",
        "imagem": {
          "src": "images/artigos/vinculo-produtos flag.jpg",
          "titulo": "Ativando e desativando itens da praça nas chaves seletoras",
          "legenda": "Chaves rosas na coluna Ativar/Inativar para ligar apenas os produtos da praça e coluna Quantidade para estoque em tempo real."
        }
      }
    ],
    "dicaOuro": "A coluna **Quantidade** exibe o estoque atual de cada item em tempo real! Isso ajuda o gestor da cozinha ou o chef de praça a verificar rapidamente se os itens e ingredientes da sua estação estão acabando durante o movimento da operação, sem precisar interromper o serviço para ir até o módulo geral de Estoque.",
    "alerta": "Regras específicas de produto possuem **prioridade máxima** sobre categorias e menus! Por exemplo: se você definir uma regra geral vinculando a aba \"Bebidas\" ao \"Bar\", mas criar uma regra específica direcionando o produto \"Chopp Artesanal\" para a \"Cozinha Externa\", o Chopp será enviado exclusivamente para a Cozinha Externa.",
    "fechamento": "Pronto! Agora cada item do seu cardápio está corretamente roteado. Quando um pedido for lançado por um garçom na comanda ou diretamente pelo cliente no cardápio digital, ele será impresso e exibido apenas na praça responsável, garantindo agilidade e precisão no serviço!",
    "relacionados": [
      {
        "id": "terminais-producao",
        "titulo": "Como criar Terminais de Produção"
      },
      {
        "id": "operacao-kds",
        "titulo": "Como gerenciar a Fila de Preparo no dia a dia (Tela da Cozinha/Bar)"
      },
      {
        "id": "operacao-tempo-real",
        "titulo": "Como monitorar o ritmo de vendas ao vivo"
      },
      {
        "id": "cadastro-produtos",
        "titulo": "Cadastrando Produtos"
      }
    ]
  },
  "locais-e-mesas": {
    "id": "locais-e-mesas",
    "titulo": "Como cadastrar e gerenciar Locais e Mesas",
    "categoria": "Operação e Cozinha",
    "categoriaId": "kds",
    "icone": "table_restaurant",
    "corIconeBg": "bg-amber-50 text-amber-600 border border-amber-200/70",
    "tempoLeitura": "3 min de leitura",
    "atualizadoEm": "Setembro, 2026",
    "descricao": "Quer organizar a disposição do seu salão, camarote, área externa ou criar pontos de apoio internos para a equipe? No módulo Locais e Mesas do iTicket, você cadastra cada espaço em poucos segundos e o sistema gera automaticamente um QR Code exclusivo para cardápio digital e pedidos na mesa. Veja como é simples!",
    "prerequisitos": [
      "Acesso ao painel administrativo do iTicket com perfil de Gerente ou Administrador.",
      "Mapeamento prévio dos nomes das mesas e das praças/setores da sua casa (ex: Salão Principal, Cozinha, Bar, Varanda, Camarote VIP).",
      "Chave de Pedidos na Mesa habilitada em Configurações Avançadas (caso deseje permitir pedidos via QR Code pelos clientes)."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Acessando o Menu e Clicando em \"Adicionar Local/Mesa\"",
        "descricao": "No menu lateral esquerdo do sistema iTicket, acesse a opção **Locais e Mesas**:\n\n• **Visão Geral do Salão:** Na tela principal, você verá a grade com todos os pontos de atendimento e mesas já criados na sua operação *(ex: MESA 1, MESA 2, MESA 15 Bruna, etc.)*.\n• **Novo Ponto de Atendimento:** Para cadastrar um novo espaço, localize e clique no primeiro card destacado com linha pontilhada: **+ Adicionar Local/Mesa**.",
        "imagens": [
          {
            "src": "images/artigos/locaisemesas.jpg",
            "titulo": "Menu Lateral: Acesso a Locais e Mesas",
            "legenda": "No menu lateral esquerdo, clique na opção 'Locais e Mesas'."
          },
          {
            "src": "images/artigos/add-localemesa.jpg",
            "titulo": "Grade de Mesas e Card Adicionar",
            "legenda": "Clique no primeiro card pontilhado '+ Adicionar Local/Mesa' para abrir o cadastro."
          }
        ]
      },
      {
        "numero": 2,
        "titulo": "Preenchendo o Nome e a Praça do Local",
        "descricao": "Na janela modal **Adicionar Local/Mesa**, defina as características do ponto de atendimento:\n\n• **Nome:** Digite a identificação visual que os clientes, garçons e a equipe da cozinha verão *(ex: 'MESA INTERNA', 'Mesa 15', 'Camarote VIP 01')*.\n• **Praça:** Informe o setor de atendimento ou produção vinculado a esse espaço *(ex: 'COZINHA', 'Bar Principal', 'Salão Deck')*. Essa vinculação direciona para onde os pedidos deste local devem ser encaminhados e agiliza a operação.\n• **Salvar Cadastro:** Após preencher os dois campos, clique no botão magenta **Salvar** para registrar o novo local.",
        "imagem": {
          "src": "images/artigos/CONFIGLOCAISEMESA.jpg",
          "titulo": "Formulário de Cadastro: Nome e Praça",
          "legenda": "Informe o Nome do local (ex: MESA INTERNA), a Praça vinculada (ex: COZINHA) e clique em Salvar."
        }
      },
      {
        "numero": 3,
        "titulo": "Visualizando o Card Salvo e o QR Code Gerado",
        "descricao": "Após clicar em salvar, você retornará para o painel de gerenciamento com o novo ponto integrado ao salão:\n\n• **Card do Local Ativo:** O novo card estará visível na grade exibindo o **Nome** e a **Praça** configurados *(ex: MESA INTERNA / COZINHA)*.\n• **QR Code Exclusivo Instantâneo:** No canto direito do card, o iTicket gera automaticamente um **QR Code único** para aquele local. Esse código conecta diretamente a mesa ao cardápio digital do seu estabelecimento.\n• **Edição Rápida:** Caso precise alterar o nome, praça ou reatribuir o local no futuro, basta clicar no **ícone de lápis** azul ao lado do nome da mesa.",
        "imagem": {
          "src": "images/artigos/MESASALVA.jpg",
          "titulo": "Card Salvo na Grade com QR Code Automático",
          "legenda": "A mesa é inserida na grade com seu QR Code exclusivo gerado para cardápio digital e pedidos automáticos."
        }
      }
    ],
    "dicaOuro": "Aproveite ao máximo a automação! Baixe ou imprima a imagem dos QR Codes gerados para aplicar nos displays de acrílico das mesas. Quando você ativa a chave de **Pedidos na Mesa** no menu de Configurações Avançadas, o cliente pode escanear o código com o próprio celular, visualizar o cardápio e fazer o pedido diretamente para a cozinha sem precisar aguardar um garçom!",
    "alerta": "Ao definir a **Praça** da mesa, certifique-se de usar o mesmo padrão de nomenclatura dos setores da cozinha e bar configurados nos seus Terminais de Produção, garantindo que os pedidos saiam na impressora ou tela certa.",
    "fechamento": "Pronto! Agora seu salão está mapeado, organizado e pronto para operar com atendimento presencial, comanda digital ou autoatendimento via QR Code na mesa!",
    "relacionados": [
      {
        "id": "gerenciar-comandas",
        "titulo": "Como monitorar e gerenciar Comandas abertas no salão"
      },
      {
        "id": "operacao-kds",
        "titulo": "Como gerenciar a Fila de Preparo no dia a dia (Tela da Cozinha/Bar)"
      },
      {
        "id": "terminais-producao",
        "titulo": "Como criar Terminais de Produção"
      },
      {
        "id": "vinculo-produtos-cozinha",
        "titulo": "Como vincular produtos para a Cozinha ou Bar"
      },
      {
        "id": "regras-operacao",
        "titulo": "Configurações Avançadas e Regras"
      }
    ]
  },
  "gerenciar-comandas": {
    "id": "gerenciar-comandas",
    "titulo": "Como monitorar e gerenciar Comandas abertas no salão",
    "categoria": "Operação e Cozinha",
    "categoriaId": "kds",
    "icone": "receipt_long",
    "corIconeBg": "bg-indigo-50 text-indigo-600 border border-indigo-200/70",
    "tempoLeitura": "4 min de leitura",
    "atualizadoEm": "Setembro, 2026",
    "descricao": "Quer ter a visão ao vivo do consumo do seu estabelecimento sem perder o controle de nenhuma mesa? A tela de Comandas do iTicket permite que você acompanhe em tempo real tudo o que está sendo pedido na casa, centralizando os consumos abertos para um atendimento rápido e um fechamento de conta sem erros.",
    "prerequisitos": [
      "Acesso ao menu Comandas com perfil de Atendente, Operador de Caixa, Gerente ou Administrador.",
      "Mapeamento de mesas e locais cadastrados previamente no módulo Locais e Mesas."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Navegando pela Grade e Identificando o Status das Mesas",
        "descricao": "No menu lateral esquerdo do sistema, acesse a opção **Comandas** para ter a visão geral do salão em tempo real:\n\n• **Visão em Grade:** A tela organiza automaticamente cada ponto do seu mapa em blocos ou cartões visuais *(ex: MESA 1, MESA 10, MESA 13, CAMAROTE VIP)*.\n• **Barra de Pesquisa:** Use o campo **Buscar por local...** no canto superior direito para localizar qualquer mesa instantaneamente pelo número ou nome.\n• **Mesas Livres (Contas Zeradas):** Cartões com fundo claro, mensagem em azul *\"Nenhum item na comanda\"* e *Total R$ 0,00* indicam que o espaço está liberado para receber novos clientes.\n• **Mesas Ocupadas (Status: ABERTA):** Mesas com consumo ativo recebem a etiqueta azul **ABERTA**, exibem a data e a hora exata em que o primeiro item foi lançado *(para controle do tempo de permanência)*, o resumo dos pedidos e o **Total** parcial acumulado em cor magenta *(ex: R$ 14,00)*.",
        "imagem": {
          "src": "images/artigos/comandas.jpg",
          "titulo": "Painel Geral de Comandas, Busca por Local e Status das Mesas",
          "legenda": "Visão geral com a busca por mesa no topo, blocos livres com Total R$ 0,00 e mesa ocupada com badge azul ABERTA."
        }
      },
      {
        "numero": 2,
        "titulo": "Abrindo e Auditando os Detalhes da Comanda",
        "descricao": "Clique sobre o cartão de qualquer mesa com consumo ativo para abrir a janela modal **Detalhes da Comanda**:\n\n• **Identificação e Status:** O cabeçalho exibe a mesa selecionada e a etiqueta de status **OPEN** em laranja.\n• **Auditoria do Atendimento:** Acompanhe a data e hora de **Criação** com o operador responsável *(ex: maycon)*, o horário de **Última Atualização** *(ex: Leandro Daniel)* e a **Localização** física cadastrada.\n• **Conferência da Conta:** Visualize a tabela com os campos **PRODUTO**, **QTD**, **UNITÁRIO**, o total por item e o valor consolidado em **Total Geral** *(ex: R$ 14,00)*.",
        "imagem": {
          "src": "images/artigos/vercomanda.jpg",
          "titulo": "Modal Detalhes da Comanda: Auditoria de Operadores e Produtos Lançados",
          "legenda": "Consulte os horários de criação e atualização da mesa, colaboradores responsáveis e relação de itens consumidos."
        }
      },
      {
        "numero": 3,
        "titulo": "Cancelando ou Removendo Produtos da Comanda",
        "descricao": "Caso algum item tenha sido lançado por engano ou o cliente solicite o cancelamento antes do preparo e pagamento:\n\n• **Selecionar o Item:** Na tabela da modal *Detalhes da Comanda*, marque a caixa de seleção *(checkbox)* ao lado do nome do produto que deseja estornar.\n• **Remover Produto:** Clique no ícone de lixeira vermelha na coluna de ações *(com o indicador 'Remover produto')* para cancelar o lançamento.\n• **Recálculo Automático:** O sistema recalcula o *Total Geral* da comanda imediatamente, mantendo a conta da mesa 100% precisa para o fechamento.",
        "imagem": {
          "src": "images/artigos/excluir-produto.jpg",
          "titulo": "Remoção de Produto Lançado na Comanda pelo Ícone de Lixeira",
          "legenda": "Selecione o produto na lista e clique no ícone da lixeira vermelha para estornar o item da conta da mesa."
        }
      }
    ],
    "dicaOuro": "Fique atento ao Horário de Início registrado nos cartões abertos! Esse marcador é ideal para monitorar mesas que estão há muito tempo sem fazer novos pedidos ou identificar comandas esquecidas abertas no final do expediente, garantindo um giro de salão muito mais eficiente.",
    "alerta": "Ao excluir um produto da comanda pelo ícone de lixeira, certifique-se de avisar a equipe do Bar ou Cozinha caso o item já tenha sido enviado para a esteira de preparo no KDS, evitando desperdício de insumos.",
    "fechamento": "Pronto! Com a tela de Comandas do iTicket, sua equipe tem controle total e em tempo real de cada mesa, acelerando o atendimento e garantindo um fechamento de conta transparente e preciso!",
    "relacionados": [
      {
        "id": "locais-e-mesas",
        "titulo": "Como cadastrar e gerenciar Locais e Mesas"
      },
      {
        "id": "operacao-kds",
        "titulo": "Como gerenciar a Fila de Preparo no dia a dia (Tela da Cozinha/Bar)"
      },
      {
        "id": "pre-autorizadas",
        "titulo": "Pré-Autorizadas e limites retidos em comandas"
      },
      {
        "id": "cancelar-estornar-venda",
        "titulo": "Como Cancelar e Estornar uma Venda"
      }
    ]
  },
  "notificacoes-push": {
    "id": "notificacoes-push",
    "titulo": "Como enviar notificações Push para clientes",
    "categoria": "Configurações da Loja",
    "categoriaId": "configuracoes",
    "icone": "campaign",
    "corIconeBg": "bg-rose-50 text-rose-600 border border-rose-200/70",
    "tempoLeitura": "3 min de leitura",
    "atualizadoEm": "Setembro, 2026",
    "videoUrl": "",
    "gifUrl": "",
    "descricao": "Crie campanhas segmentadas de marketing e envie mensagens direto para o celular dos seus clientes com base no histórico de frequência, preferências de consumo e ticket médio.",
    "prerequisitos": [
      "Histórico de clientes cadastrados e movimentações registradas na base do iTicket.",
      "Acesso ao painel administrativo com perfil de Administrador ou Gerente com permissão de Divulgação.",
      "Canal de aplicativo próprio ou serviço de notificações push ativado no estabelecimento."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Acessando a tela e aplicando os Filtros de Segmentação",
        "descricao": "No menu lateral esquerdo do Dashboard, clique em **Divulgação** (Envio de Notificação Push). Para disparar uma campanha, você deve obrigatoriamente selecionar **pelo menos 1 filtro** no topo da tela para definir com precisão o público-alvo:\n\n• **Última Visita:** Segmente por recência da visita (ex: clientes que visitaram entre *\"0 - 1 semana\"*, *\"1 - 2 semanas\"* ou clientes sumidos há mais tempo, como *\"+30 dias\"*).\n• **Categoria Mais Comprada:** Mire no gosto específico do público (ex: clientes que mais consomem itens da categoria *\"Lager Puro Malte\"*, *\"Equilibrista\"* ou *\"Drinks\"*).\n• **Ticket Médio:** Filtre pelo valor médio gasto por visita (ex: selecionar apenas clientes com consumo acima de *\"R$ 100,00\"* ou *\"R$ 200,00\"*).",
        "imagem": {
          "src": "images/artigos/menudivulg.jpg",
          "titulo": "Painel de Divulgação e Envio de Notificação Push",
          "legenda": "No menu lateral clique em Divulgação e selecione pelo menos um dos filtros de segmentação no topo da tela."
        }
      },
      {
        "numero": 2,
        "titulo": "Escrevendo o texto da Notificação",
        "descricao": "No campo **Mensagem**, digite o texto curto e chamativo que aparecerá diretamente na tela do celular do cliente. Seja objetivo para garantir que a notificação prenda a atenção logo nas primeiras palavras.\n\n• **Exemplo Prático:** *\"SAUDADES DO QUE AINDA NÃO VIVEMOS. VEM APROVEITAR A SEMANA DO 3 POR 5.\"*\n• **Boas Práticas de Texto:** Aposte em mensagens diretas, com chamadas para ação claras (CTA) e benefícios evidentes para incentivar a visita imediata.",
        "imagem": {
          "src": "images/artigos/msgdivulg.jpg",
          "titulo": "Painel de Divulgação e Envio de Notificação Push",
          "legenda": "No menu lateral clique em Divulgação e selecione pelo menos um dos filtros de segmentação no topo da tela."
        }
      },
      {
        "numero": 3,
        "titulo": "Disparando a campanha de Notificação Push",
        "descricao": "Confira se os filtros selecionados cobrem o público desejado e revise a ortografia da mensagem. Em seguida, clique no botão rosa **DISPARAR NOTIFICAÇÃO** no canto inferior direito para enviar os disparos em tempo real para os celulares dos clientes elegíveis.",
        "imagem": {
          "src": "images/artigos/MENUDIVULGAÇÃO.jpg",
          "titulo": "Revisão e Disparo da Notificação Push",
          "legenda": "Após preencher a mensagem e selecionar os filtros, clique no botão rosa DISPARAR NOTIFICAÇÃO no canto inferior direito."
        }
      }
    ],
    "dicaOuro": "Combine filtros para criar ofertas altamente estratégicas! Por exemplo: filtre **Última Visita: +30 dias** com **Ticket Médio: R$ 100,00** para enviar um incentivo exclusivo para trazer de volta os clientes de alto valor que não frequentam a casa há algum tempo.",
    "alerta": "O disparo da notificação push é enviado imediatamente aos clientes que atendem aos filtros selecionados e não pode ser cancelado após a confirmação. Sempre valide a mensagem e os filtros antes de disparar.",
    "fechamento": "Pronto! Utilizando os filtros inteligentes de divulgação, você se comunica de maneira personalizada com sua base de clientes, aumentando a fidelidade e o ticket médio da sua casa.",
    "relacionados": [
      {
        "id": "configuracoes-identidade",
        "titulo": "Informações Gerais e Identidade Visual"
      },
      {
        "id": "regras-operacao",
        "titulo": "Configurações Avançadas e Regras"
      },
      {
        "id": "relatorio-cupons-promocoes",
        "titulo": "Relatório de Cupons e Campanhas Promocionais"
      },
      {
        "id": "operacao-tempo-real",
        "titulo": "Como monitorar o ritmo de vendas ao vivo"
      }
    ]
  },
  "atualizar-app-maquininha": {
    "id": "atualizar-app-maquininha",
    "titulo": "Como Atualizar o Aplicativo iTicket na Maquininha PagBank",
    "categoria": "Maquininhas & Totens",
    "categoriaId": "terminais",
    "icone": "system_update",
    "corIconeBg": "bg-amber-50 text-amber-600 border border-amber-200/70",
    "tempoLeitura": "2 min de leitura",
    "atualizadoEm": "Dezembro, 2026",
    "descricao": "Mantenha o aplicativo iTicket atualizado no seu terminal SmartPOS para ter acesso às últimas correções de velocidade, estabilidade na leitura de cartões e novos recursos operacionais.",
    "prerequisitos": [
      "Maquininha SmartPOS PagBank ligada e carregada.",
      "Conexão ativa à internet (Wi-Fi estável ou chip 4G com sinal)."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Acesse a Tela Inicial do Terminal",
        "descricao": "Se estiver com o app iTicket aberto em tela cheia, saia para o menu principal do sistema operacional da maquininha clicando no botão circular de início ou no botão de voltar."
      },
      {
        "numero": 2,
        "titulo": "Abra a Loja de Apps PagBank",
        "descricao": "Na grade de aplicativos instalados, localize e toque no aplicativo **Loja de Apps** (em alguns modelos PagBank, a loja fica localizada dentro do menu **Suporte**)."
      },
      {
        "numero": 3,
        "titulo": "Verifique Atualizações Disponíveis",
        "descricao": "Localize o aplicativo **iTicket** na lista. Se houver uma nova versão liberada para o seu terminal, surgirá um aviso em destaque com o botão **Atualizar**."
      },
      {
        "numero": 4,
        "titulo": "Inicie o Download e Conclua",
        "descricao": "Toque em **Atualizar** e aguarde a barra de progresso. O download e a instalação levam menos de 1 minuto. Assim que terminar, toque em **Abrir** para retornar à tela de vendas."
      }
    ],
    "dicaOuro": "Realize essa verificação sempre no início do expediente (quinta ou sexta-feira à tarde), garantindo que todas as máquinas estejam 100% preparadas antes do pico da noite.",
    "alerta": "Nunca desligue ou reinicie a maquininha enquanto o download da atualização estiver em andamento.",
    "fechamento": "Pronto! O aplicativo iTicket está na versão mais recente. Caso o botão de atualizar não apareça mesmo com novidades anunciadas, [entre em contato com o Suporte](novo-ticket.html) com o número de série (SN) da máquina.",
    "relacionados": [
      {
        "id": "erro-sv05-maquininha",
        "titulo": "Erro SV05 na Maquininha: O que Fazer e Como Resolver"
      },
      {
        "id": "maquininha-logout-sessao",
        "titulo": "Sessão Encerrada no Terminal: Por que Acontece e Como Reconectar"
      }
    ]
  },
  "erro-sv05-maquininha": {
    "id": "erro-sv05-maquininha",
    "titulo": "Erro SV05 na Maquininha: O que Fazer e Como Resolver",
    "categoria": "Maquininhas & Totens",
    "categoriaId": "terminais",
    "icone": "wifi_off",
    "corIconeBg": "bg-rose-50 text-rose-600 border border-rose-200/70",
    "tempoLeitura": "2 min de leitura",
    "atualizadoEm": "Dezembro, 2026",
    "descricao": "O erro SV05 é uma mensagem temporária da rede de pagamentos que indica instabilidade ou perda momentânea de comunicação com a operadora de cartões na hora da cobrança.",
    "prerequisitos": [
      "Maquininha com chip de dados ativo e rede Wi-Fi disponível."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Alterne a Conexão de Internet",
        "descricao": "Arraste a barra superior da maquininha para baixo. Se o terminal estiver no **Wi-Fi**, desligue o Wi-Fi para que ele assuma o **4G do chip**. Caso já esteja no chip e o sinal local esteja fraco, conecte à rede Wi-Fi do bar."
      },
      {
        "numero": 2,
        "titulo": "Reinicie o Aplicativo iTicket",
        "descricao": "Feche o aplicativo iTicket na visualização de multitarefas ou desligue e ligue o terminal pelo botão lateral de energia para limpar a memória temporária."
      },
      {
        "numero": 3,
        "titulo": "Faça um Teste Rápido de R$ 1,00",
        "descricao": "Abra o aplicativo **PagVendas** ou o próprio **iTicket** e passe uma venda de teste de **R$ 1,00** no débito. Se passar com sucesso, a conexão foi restabelecida e o caixa pode voltar a operar normalmente."
      }
    ],
    "dicaOuro": "Durante horários de pico em salões cheios, a rede Wi-Fi costuma sofrer interferência de celulares de clientes. Manter as maquininhas operando pelo 4G do chip próprio é a prática mais segura.",
    "alerta": "Se o erro ocorrer em todas as máquinas ao mesmo tempo, pode se tratar de uma oscilação geral na adquirente. Use outra maquininha reserva enquanto a rede se estabiliza.",
    "fechamento": "Se o erro persistir após os 3 passos, anote o **Número de Série (SN)** gravado na etiqueta atrás da maquininha e [abra um ticket no suporte](novo-ticket.html).",
    "relacionados": [
      {
        "id": "atualizar-app-maquininha",
        "titulo": "Como Atualizar o Aplicativo iTicket na Maquininha PagBank"
      },
      {
        "id": "erro-r62-maquininha",
        "titulo": "Erro R-62 na Maquininha: Recusa Bancária e Como Proceder"
      }
    ]
  },
  "erro-r62-maquininha": {
    "id": "erro-r62-maquininha",
    "titulo": "Erro R-62 na Maquininha: Recusa Bancária e Como Proceder",
    "categoria": "Maquininhas & Totens",
    "categoriaId": "terminais",
    "icone": "credit_card_off",
    "corIconeBg": "bg-rose-50 text-rose-600 border border-rose-200/70",
    "tempoLeitura": "2 min de leitura",
    "atualizadoEm": "Dezembro, 2026",
    "descricao": "O erro R-62 ocorre quando a instituição bancária do cliente bloqueia preventivamente a transação (por suspeita de segurança, limite ou horário) ou quando há divergência no chip do cartão.",
    "prerequisitos": [
      "Operador de caixa ou atendente com acesso ao terminal."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Oriente o Cliente com Calma",
        "descricao": "Explique com empatia que a recusa partiu do banco emissor do cartão. Peça para o cliente checar o aplicativo do banco no celular (frequentemente há uma notificação solicitando autorização imediata da compra)."
      },
      {
        "numero": 2,
        "titulo": "Ofereça Método Alternativo de Pagamento",
        "descricao": "Para não reter a fila do caixa, ofereça imediatamente pagar por **Pix**, **outro cartão de crédito/débito** ou aproximar pelo celular (Apple Pay / Carteira do Google)."
      },
      {
        "numero": 3,
        "titulo": "Verifique se o Erro é Específico",
        "descricao": "Passe o cartão de outro cliente em seguida. Se os outros cartões passarem normalmente, o terminal está 100% íntegro e a ocorrência era restrita àquele cartão pontual."
      }
    ],
    "dicaOuro": "Nunca diga ao cliente de forma ríspida que o cartão 'não tem limite'. A abordagem recomendada é: *'O banco solicitou uma confirmação de segurança no seu app, podemos tentar por Pix ou outro cartão enquanto você valida?'*.",
    "alerta": "Caso o erro R-62 passe a acontecer em todos os cartões de clientes diferentes na mesma máquina, reinicie o terminal imediatamente.",
    "fechamento": "Operação segura e fila fluindo! Para dúvidas sobre cancelamentos de vendas com erro, confira [Como Cancelar e Estornar uma Venda](artigo.html?id=cancelar-estornar-venda).",
    "relacionados": [
      {
        "id": "erro-sv05-maquininha",
        "titulo": "Erro SV05 na Maquininha: O que Fazer e Como Resolver"
      },
      {
        "id": "cancelar-estornar-venda",
        "titulo": "Como Cancelar e Estornar uma Venda"
      }
    ]
  },
  "totem-pareamento-maquininha": {
    "id": "totem-pareamento-maquininha",
    "titulo": "Como Vincular a Maquininha ao Totem de Autoatendimento",
    "categoria": "Maquininhas & Totens",
    "categoriaId": "terminais",
    "icone": "devices",
    "corIconeBg": "bg-sky-50 text-sky-600 border border-sky-200/70",
    "tempoLeitura": "3 min de leitura",
    "atualizadoEm": "Dezembro, 2026",
    "descricao": "Aprenda a parear o terminal de pagamento SmartPOS PagBank ao totem de autoatendimento para que as cobranças dos pedidos sejam processadas com total autonomia pelos clientes.",
    "prerequisitos": [
      "Totem de autoatendimento ligado e conectado à rede do bar.",
      "Maquininha de cartão conectada à mesma rede Wi-Fi do totem.",
      "Aplicativo do Totem atualizado na versão mais recente."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Prepare a Maquininha",
        "descricao": "Ligue a maquininha PagBank, abra o aplicativo **iTicket** e confirme que ela está logada no estabelecimento correto e conectada à mesma rede Wi-Fi do Totem."
      },
      {
        "numero": 2,
        "titulo": "Acesse as Configurações do Totem",
        "descricao": "Na tela do totem, toque no canto superior (ou mantenha pressionado o rodapé conforme instrução do seu modelo) e insira a senha de gerente para abrir o menu de configurações."
      },
      {
        "numero": 3,
        "titulo": "Vincule o Terminal de Pagamento",
        "descricao": "Na aba **Terminais de Pagamento**, o totem fará uma varredura automática dos aparelhos disponíveis na rede local. Localize o nome ou o Número de Série (SN) da sua maquininha e toque em **Conectar / Vincular**."
      },
      {
        "numero": 4,
        "titulo": "Realize uma Venda Teste",
        "descricao": "Selecione um item de baixo valor no cardápio do totem e avance para o pagamento. O valor deve ser transferido instantaneamente para a tela da maquininha pareada, aguardando aproximação ou inserção do cartão."
      }
    ],
    "dicaOuro": "Mantenha o totem e a maquininha sempre conectados na mesma frequência de Wi-Fi (preferencialmente 5GHz para menor latência na resposta de pagamentos Pix).",
    "alerta": "Se o totem exibir a mensagem 'Nenhum evento disponível', verifique se o estabelecimento está com turno ativo e cardápio publicado no painel web.",
    "fechamento": "Totem pronto para acelerar suas vendas de balcão! Confira também [Como Organizar o Cardápio](artigo.html?id=organizar-cardapio) para destacar os itens mais vendidos na tela inicial.",
    "relacionados": [
      {
        "id": "totem-atualizar-apk-pendrive",
        "titulo": "Como Atualizar o Totem via Pendrive e Corrigir Rotação de Tela"
      },
      {
        "id": "organizar-cardapio",
        "titulo": "Organizando o Cardápio"
      }
    ]
  },
  "totem-atualizar-apk-pendrive": {
    "id": "totem-atualizar-apk-pendrive",
    "titulo": "Como Atualizar o Totem via Pendrive e Corrigir Rotação de Tela",
    "categoria": "Maquininhas & Totens",
    "categoriaId": "terminais",
    "icone": "screen_rotation",
    "corIconeBg": "bg-indigo-50 text-indigo-600 border border-indigo-200/70",
    "tempoLeitura": "3 min de leitura",
    "atualizadoEm": "Dezembro, 2026",
    "descricao": "Guia prático para realizar a atualização manual do aplicativo do totem utilizando um pendrive USB e corrigir a orientação de tela (retrato vs. paisagem) caso fique invertida.",
    "prerequisitos": [
      "Pendrive USB formatado em FAT32 contendo o arquivo APK fornecido pelo Suporte iTicket.",
      "Acesso às portas USB traseiras ou inferiores da estrutura do totem."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Conecte o Pendrive no Totem",
        "descricao": "Insira o pendrive com o arquivo atualizado na porta USB disponível do totem. Saia do aplicativo iTicket acessando a área de trabalho do Android com a senha administrativa."
      },
      {
        "numero": 2,
        "titulo": "Instale a Nova Versão do APK",
        "descricao": "Abra o aplicativo **Gerenciador de Arquivos** do Android, selecione a pasta **USB**, toque sobre o instalador do iTicket Totem e clique em **Instalar** (substituir versão atual)."
      },
      {
        "numero": 3,
        "titulo": "Ajuste a Rotação de Tela (se necessário)",
        "descricao": "Se ao abrir o app a tela estiver deitada ou invertida, acesse as **Configurações do Android > Tela > Rotação** ou abra o app auxiliar de rotação e selecione **Retrato (Portrait 90° ou 270°)** até o encaixe ficar perfeito."
      }
    ],
    "dicaOuro": "Após concluir a instalação, remova o pendrive e guarde-o em local seguro para que clientes não mexam nas conexões físicas traseiras do equipamento.",
    "alerta": "Caso o Android solicite permissão de 'Instalar aplicativos de fontes desconhecidas', ative a permissão para o Gerenciador de Arquivos e prossiga.",
    "fechamento": "Totem atualizado e calibrado na vertical! Em caso de dúvidas no pareamento de periféricos, veja [Como Vincular a Maquininha ao Totem](artigo.html?id=totem-pareamento-maquininha).",
    "relacionados": [
      {
        "id": "totem-pareamento-maquininha",
        "titulo": "Como Vincular a Maquininha ao Totem de Autoatendimento"
      }
    ]
  },
  "maquininha-logout-sessao": {
    "id": "maquininha-logout-sessao",
    "titulo": "Sessão Encerrada no Terminal: Por que Acontece e Como Reconectar",
    "categoria": "Maquininhas & Totens",
    "categoriaId": "terminais",
    "icone": "lock_open",
    "corIconeBg": "bg-slate-50 text-slate-600 border border-slate-200/70",
    "tempoLeitura": "2 min de leitura",
    "atualizadoEm": "Dezembro, 2026",
    "descricao": "Entenda por que o aplicativo do terminal solicita login periodicamente e saiba como restabelecer o acesso do operador de forma rápida e segura.",
    "prerequisitos": [
      "E-mail ou usuário e senha cadastrados do operador.",
      "Terminal conectado à internet."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Compreenda a Política de Segurança",
        "descricao": "Para proteger os dados financeiros do seu estabelecimento e evitar lançamentos indevidos após a troca de turnos, o iTicket encerra a sessão ativa após longos períodos de inatividade ou na virada de data."
      },
      {
        "numero": 2,
        "titulo": "Insira as Credenciais do Operador",
        "descricao": "Na tela de login exibida, digite o e-mail ou código de usuário e a senha definida no cadastro de colaboradores. Toque em **Entrar**."
      },
      {
        "numero": 3,
        "titulo": "Selecione o Terminal e Caixa",
        "descricao": "Selecione o nome do terminal correspondente à sua posição de trabalho (ex.: *Caixa Bar 01*) e confirme para iniciar a operação normalmente."
      }
    ],
    "dicaOuro": "Oriente cada colaborador a utilizar sua própria senha. Isso assegura que o Relatório de Vendas por Colaborador aponte com 100% de exatidão quem realizou cada transação.",
    "alerta": "Se o colaborador esqueceu a senha, o administrador pode redefini-la em poucos segundos no painel web em Colaboradores.",
    "fechamento": "Login restabelecido com sucesso! Veja também [Como Cadastrar Colaboradores e Funções](artigo.html?id=cadastro-colaboradores).",
    "relacionados": [
      {
        "id": "equipe-permissoes",
        "titulo": "Cadastrar Novo Colaborador"
      },
      {
        "id": "redefinir-senha-equipe",
        "titulo": "Gestão de Colaboradores"
      }
    ]
  },
  "guardian-instalacao-conexao": {
    "id": "guardian-instalacao-conexao",
    "titulo": "Como Instalar e Conectar a Impressora de Comandas no Guardian",
    "categoria": "Impressão & Guardian",
    "categoriaId": "impressao",
    "icone": "settings_ethernet",
    "corIconeBg": "bg-sky-50 text-sky-600 border border-sky-200/70",
    "tempoLeitura": "3 min de leitura",
    "atualizadoEm": "Dezembro, 2026",
    "descricao": "O Guardian é o serviço que conecta o sistema iTicket às impressoras térmicas da sua cozinha e bar, disparando a impressão de fichas e comandas de preparo instantaneamente.",
    "prerequisitos": [
      "Computador Windows local conectado à mesma rede Wi-Fi/cabo das impressoras.",
      "Impressoras térmicas (Epson, Bematech, Elgin, etc.) ligadas com bobina de papel instalada.",
      "Instalador do iTicket Guardian."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Instale o Guardian no Computador",
        "descricao": "Execute o instalador do Guardian no computador da gerência ou caixa principal. Siga os passos na tela e confirme a inicialização do programa."
      },
      {
        "numero": 2,
        "titulo": "Identifique as Impressoras na Rede",
        "descricao": "Abra o painel do Guardian. O software identificará automaticamente as impressoras térmicas instaladas no Windows (via USB ou IP de rede)."
      },
      {
        "numero": 3,
        "titulo": "Vincule o Setor de Produção",
        "descricao": "No painel do iTicket Web (Configurações > Impressoras), associe cada impressora ao seu respectivo setor: defina qual impressora é responsável pela **Cozinha** e qual atende as bebidas do **Bar**."
      },
      {
        "numero": 4,
        "titulo": "Envie uma Impressão de Teste",
        "descricao": "No painel do Guardian, clique no botão **Imprimir Página de Teste**. A comandeira emitirá uma ficha com data, hora e status de conexão aprovado."
      }
    ],
    "dicaOuro": "Fixe o endereço de IP da impressora de rede no roteador do bar para evitar que uma reinicialização de modem altere o caminho de impressão.",
    "alerta": "O computador que roda o Guardian deve permanecer ligado durante todo o horário de atendimento para que as impressões da pista não sejam interrompidas.",
    "fechamento": "Comunicação entre iTicket e comandeiras ativada! Em caso de interrupções na impressão durante o evento, consulte [Impressora Parou de Imprimir](artigo.html?id=guardian-impressora-parou).",
    "relacionados": [
      {
        "id": "guardian-impressora-parou",
        "titulo": "Impressora Parou de Imprimir Comandas: Passo a Passo Rápido"
      },
      {
        "id": "guardian-desperdicio-papel-corte",
        "titulo": "Ajuste de Corte e Economia de Bobina nas Comandeiras Térmicas"
      }
    ]
  },
  "guardian-impressora-parou": {
    "id": "guardian-impressora-parou",
    "titulo": "Impressora Parou de Imprimir Comandas: Passo a Passo Rápido",
    "categoria": "Impressão & Guardian",
    "categoriaId": "impressao",
    "icone": "print_disabled",
    "corIconeBg": "bg-rose-50 text-rose-600 border border-rose-200/70",
    "tempoLeitura": "2 min de leitura",
    "atualizadoEm": "Dezembro, 2026",
    "descricao": "Se os pedidos da cozinha ou bar pararam de sair na impressora térmica no meio da operação, siga este checklist direto para destravar a fila de impressão.",
    "prerequisitos": [
      "Acesso ao computador onde o Guardian está instalado e às impressoras físicas."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Checagem Física da Impressora",
        "descricao": "Verifique se a luz da comandeira está acesa na cor azul/verde. Se estiver vermelha piscando, a bobina de papel acabou ou a tampa está mal fechada. Substitua a bobina e feche com firmeza."
      },
      {
        "numero": 2,
        "titulo": "Confira se o Guardian está Aberto",
        "descricao": "No computador local, veja se o ícone do **Guardian** está ativo perto do relógio do Windows. Se estiver fechado, abra o Guardian pelo ícone na Área de Trabalho."
      },
      {
        "numero": 3,
        "titulo": "Verifique Pop-ups de Inicialização",
        "descricao": "Em alguns computadores, ao reiniciar o sistema surge uma janela de confirmação na tela. Clique em **OK** nessa janela para que o serviço libere o envio das fichas pendentes."
      },
      {
        "numero": 4,
        "titulo": "Reinicie a Impressora",
        "descricao": "Desligue a impressora térmica no botão frontal, aguarde 5 segundos e ligue novamente. O Guardian reenviará os pedidos que estavam represados na fila."
      }
    ],
    "dicaOuro": "Enquanto normaliza a impressora física, a equipe pode visualizar todos os pedidos entrando normalmente pelo monitor da cozinha (KDS).",
    "alerta": "Nunca puxe o papel térmico com a tampa fechada para não danificar as engrenagens da guilhotina de corte.",
    "fechamento": "Fila destravada e cozinha a todo vapor! Para monitorar os pedidos em tempo real na tela, veja [Como Gerenciar a Fila no KDS](artigo.html?id=operacao-kds).",
    "relacionados": [
      {
        "id": "guardian-instalacao-conexao",
        "titulo": "Como Instalar e Conectar a Impressora de Comandas no Guardian"
      },
      {
        "id": "operacao-kds",
        "titulo": "Como gerenciar a Fila de Preparo no dia a dia."
      }
    ]
  },
  "guardian-desperdicio-papel-corte": {
    "id": "guardian-desperdicio-papel-corte",
    "titulo": "Ajuste de Corte e Economia de Bobina nas Comandeiras Térmicas",
    "categoria": "Impressão & Guardian",
    "categoriaId": "impressao",
    "icone": "content_cut",
    "corIconeBg": "bg-emerald-50 text-emerald-600 border border-emerald-200/70",
    "tempoLeitura": "2 min de leitura",
    "atualizadoEm": "Dezembro, 2026",
    "descricao": "Aprenda a calibrar o avanço de papel e o acionamento da guilhotina para evitar desperdício de bobina térmica e evitar cortes cortando o texto dos pedidos.",
    "prerequisitos": [
      "Acesso ao aplicativo Guardian no computador do caixa."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Abra as Configurações de Layout no Guardian",
        "descricao": "No painel do Guardian, clique no menu **Configurações de Impressão** e selecione o modelo da sua impressora comandeira."
      },
      {
        "numero": 2,
        "titulo": "Ajuste as Linhas de Salto (Feed)",
        "descricao": "Se a impressora estiver cortando muito longe do texto (gastando papel em branco), reduza as **Linhas de Avanço Final** para **2 ou 3**. Se estiver cortando em cima da última linha de itens, aumente para **4**."
      },
      {
        "numero": 3,
        "titulo": "Salve e Valide com um Teste",
        "descricao": "Clique em **Salvar Parâmetros** e dispare um teste de comanda. O corte deve acontecer logo após o rodapé com os dados do cliente e da mesa."
      }
    ],
    "dicaOuro": "Utilizar o avanço calibrado reduz em até 30% o consumo mensal de bobinas térmicas em operações de alto volume.",
    "alerta": "Utilize sempre bobinas térmicas de boa qualidade (gramatura 48g a 55g) para preservar a cabeça de impressão e manter a nitidez do texto.",
    "fechamento": "Impressão econômica e nítida configurada com sucesso!",
    "relacionados": [
      {
        "id": "guardian-instalacao-conexao",
        "titulo": "Como Instalar e Conectar a Impressora de Comandas no Guardian"
      }
    ]
  },
  "pagbank-identificador-marketplace": {
    "id": "pagbank-identificador-marketplace",
    "titulo": "Como Obter o Identificador de Marketplace (Token PagBank)",
    "categoria": "Onboarding & PagBank",
    "categoriaId": "onboarding",
    "icone": "key",
    "corIconeBg": "bg-emerald-50 text-emerald-600 border border-emerald-200/70",
    "tempoLeitura": "2 min de leitura",
    "atualizadoEm": "Dezembro, 2026",
    "descricao": "O Identificador para Marketplace (código iniciado em ACCO_) é o código de integração que autoriza o iTicket a repassar suas vendas direto para a sua conta PagBank.",
    "prerequisitos": [
      "Conta PagBank aprovada vinculada ao CNPJ do estabelecimento.",
      "Acesso à conta pelo navegador de um computador (desktop/notebook)."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Acesse a Conta PagBank pelo Computador",
        "descricao": "Abra o navegador no seu computador e acesse o site oficial do **PagBank (pagbank.com.br)**. Faça login com o e-mail e senha do titular da conta PJ."
      },
      {
        "numero": 2,
        "titulo": "Navegue até a Seção de Vendas",
        "descricao": "No menu lateral esquerdo da tela principal, clique na opção **Vendas**."
      },
      {
        "numero": 3,
        "titulo": "Localize o Identificador para Marketplace",
        "descricao": "Role a página de Vendas até encontrar o bloco **Identificador para Marketplace**."
      },
      {
        "numero": 4,
        "titulo": "Copie e Compartilhe o Código",
        "descricao": "Copie o código gerado na tela (ele inicia com **ACCO_** seguido de uma sequência alfanumérica). Envie esse código para o seu especialista de onboarding iTicket junto com o e-mail de cadastro."
      }
    ],
    "dicaOuro": "Essa opção de Marketplace **não aparece no aplicativo de celular do PagBank**. É obrigatório realizar o acesso pelo navegador do computador.",
    "alerta": "O responsável legal da conta PagBank precisa constar no Quadro Societário (QSA) do CNPJ contratual para garantir a liberação das vendas sem bloqueios bancários.",
    "fechamento": "Com o código ACCO_ em mãos, nossa equipe configurará os repasses automáticos na sua conta em instantes!",
    "relacionados": [
      {
        "id": "ativar-novas-maquininhas",
        "titulo": "Como Ativar as Novas Maquininhas PagBank na Entrega"
      },
      {
        "id": "split-repasses-automaticos",
        "titulo": "Como Funciona o Split de Pagamentos e Repasse Automático"
      }
    ]
  },
  "ativar-novas-maquininhas": {
    "id": "ativar-novas-maquininhas",
    "titulo": "Como Ativar as Novas Maquininhas PagBank na Entrega",
    "categoria": "Onboarding & PagBank",
    "categoriaId": "onboarding",
    "icone": "check_circle",
    "corIconeBg": "bg-emerald-50 text-emerald-600 border border-emerald-200/70",
    "tempoLeitura": "2 min de leitura",
    "atualizadoEm": "Dezembro, 2026",
    "descricao": "Ao receber seus terminais SmartPOS da transportadora, siga este passo a passo conjunto com a equipe de onboarding para vinculá-los à sua operação.",
    "prerequisitos": [
      "Maquininhas físicas em mãos com bateria carregada.",
      "Contrato de prestação de serviços com assinatura digital Gov.br concluída.",
      "Acesso ao gerente ou titular da conta PagBank."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Ligue o Equipamento",
        "descricao": "Pressione o botão liga/desliga lateral do terminal por 3 segundos. Aguarde o carregamento do sistema e avance da tela inicial de Boas-Vindas."
      },
      {
        "numero": 2,
        "titulo": "Localize o Código de Ativação",
        "descricao": "A maquininha exibirá na tela uma solicitação de **Código de Ativação**. Esse código vincula o terminal exclusivamente à sua conta bancária PagBank."
      },
      {
        "numero": 3,
        "titulo": "Confirme com o Especialista iTicket",
        "descricao": "Informe a numeração de ativação e o Número de Série (SN gravado no verso do aparelho) ao especialista de Suporte/Onboarding da iTicket para que a retaguarda libere os aplicativos de venda."
      }
    ],
    "dicaOuro": "Numere cada maquininha fisicamente com uma pequena etiqueta (ex.: Maquininha 01, Maquininha 02). Isso facilita a auditoria de turnos e fechamentos de operadores.",
    "alerta": "Guarde a embalagem original e os carregadores dos terminais para eventuais manutenções logísticas.",
    "fechamento": "Maquininha pronta para vender! Em seguida, confira [Como Atualizar o Aplicativo na Maquininha](artigo.html?id=atualizar-app-maquininha).",
    "relacionados": [
      {
        "id": "atualizar-app-maquininha",
        "titulo": "Como Atualizar o Aplicativo iTicket na Maquininha PagBank"
      },
      {
        "id": "pagbank-identificador-marketplace",
        "titulo": "Como Obter o Identificador de Marketplace (Token PagBank)"
      }
    ]
  },
  "split-repasses-automaticos": {
    "id": "split-repasses-automaticos",
    "titulo": "Como Funciona o Split de Pagamentos e Repasse Automático",
    "categoria": "Onboarding & PagBank",
    "categoriaId": "onboarding",
    "icone": "call_split",
    "corIconeBg": "bg-indigo-50 text-indigo-600 border border-indigo-200/70",
    "tempoLeitura": "3 min de leitura",
    "atualizadoEm": "Dezembro, 2026",
    "descricao": "Entenda como funciona o Split de pagamentos no iTicket para divisão transparente de receitas, taxas de administração e repasses bancários.",
    "prerequisitos": [
      "Identificador de Marketplace (ACCO_) cadastrado e validado na plataforma."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "O que é o Split Automático?",
        "descricao": "O Split é uma funcionalidade que divide automaticamente o valor de cada transação de cartão ou Pix entre as contas cadastradas, sem necessidade de transferências manuais ao fim da noite."
      },
      {
        "numero": 2,
        "titulo": "Acompanhamento no Painel",
        "descricao": "Acesse a aba **Financeiro > Recebimentos** no Portal iTicket para auditar o valor bruto de cada venda, as taxas processadas e o valor líquido exato destinado à sua conta."
      },
      {
        "numero": 3,
        "titulo": "Prazo de Compensação",
        "descricao": "As vendas por **Pix** caem em poucos minutos. As vendas em **Débito e Crédito** seguem a grade de liquidação contratada junto à adquirente PagBank."
      }
    ],
    "dicaOuro": "Acompanhe seus repasses diretamente pelo extrato da conta PJ PagBank para conciliação bancária simplificada.",
    "alerta": "Alterações de taxas ou de contas receptoras exigem termo de aditivo e validação prévia de segurança.",
    "fechamento": "Gestão financeira transparente e sem trabalho manual!",
    "relacionados": [
      {
        "id": "recebimentos-taxas",
        "titulo": "Recebimentos Bancários e Fatura de Taxas"
      },
      {
        "id": "consultar-transacoes",
        "titulo": "Como consultar e exportar o histórico de Transações"
      }
    ]
  },
  "habilitacao-fiscal-nfce": {
    "id": "habilitacao-fiscal-nfce",
    "titulo": "Documentos e Certificado Digital A1 para Emissão de NFC-e",
    "categoria": "Onboarding & PagBank",
    "categoriaId": "onboarding",
    "icone": "receipt_long",
    "corIconeBg": "bg-emerald-50 text-emerald-600 border border-emerald-200/70",
    "tempoLeitura": "3 min de leitura",
    "atualizadoEm": "Dezembro, 2026",
    "descricao": "Saiba quais arquivos fiscais você deve solicitar ao seu contador para que o sistema emita os cupons fiscais eletrônicos (NFC-e) de forma legal e automática nas maquininhas.",
    "prerequisitos": [
      "Apoio do escritório de contabilidade do estabelecimento.",
      "Empresa habilitada para emissão de NFC-e na SEFAZ do seu estado."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Certificado Digital A1 (.pfx)",
        "descricao": "Solicite ao seu contador o arquivo do **Certificado Digital modelo A1** (formato `.pfx` ou `.p12`) acompanhado da respectiva senha de instalação. O certificado é o que assina juridicamente as notas fiscais."
      },
      {
        "numero": 2,
        "titulo": "Código de Segurança do Contribuinte (CSC e ID do Token)",
        "descricao": "O contador deve emitir no portal da SEFAZ estadual o **Identificador do Token CSC** (ex.: 000001) e o **Código CSC** (sequência alfanumérica). Eles são exigidos pela Receita para imprimir o QR Code de consulta no cupom."
      },
      {
        "numero": 3,
        "titulo": "Inscrição Estadual e Regime Tributário",
        "descricao": "Informe o número da **Inscrição Estadual (IE)** ativa da sua casa e o enquadramento tributário (Simples Nacional, Lucro Presumido ou Lucro Real)."
      },
      {
        "numero": 4,
        "titulo": "Classificação Fiscal dos Produtos (NCM e CEST)",
        "descricao": "No cadastro de produtos do cardápio, preencha os dados tributários ou utilize a nossa ferramenta de **Preencher com IA** para sugestão automática dos códigos padrão de alimentação e bebidas."
      }
    ],
    "dicaOuro": "Peça para o contador enviar os arquivos fiscais diretamente por e-mail para o onboarding iTicket, economizando tempo de validação.",
    "alerta": "Sempre confirme os códigos fiscais (NCM/CST/CFOP) com o contador da casa para evitar multas tributárias por classificação inadequada de itens.",
    "fechamento": "Retaguarda fiscal 100% blindada e em conformidade com a SEFAZ!",
    "relacionados": [
      {
        "id": "cadastro-produtos",
        "titulo": "Cadastrando Produtos"
      }
    ]
  },
  "cozinha-kds-pausada": {
    "id": "cozinha-kds-pausada",
    "titulo": "Como Reativar a Cozinha quando os Pedidos Estiverem Pausados",
    "categoria": "Operação e Cozinha",
    "categoriaId": "kds",
    "icone": "play_circle",
    "corIconeBg": "bg-rose-50 text-rose-600 border border-rose-200/70",
    "tempoLeitura": "2 min de leitura",
    "atualizadoEm": "Dezembro, 2026",
    "descricao": "Saiba o que fazer caso a tela de preparo (KDS) ou os totens indiquem que a produção da cozinha está pausada por segurança em momentos de alta demanda.",
    "prerequisitos": [
      "Acesso ao monitor de preparo KDS na cozinha ou ao painel de controle do gestor."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Entenda a Pausa de Emergência",
        "descricao": "O botão de pausa existe para que o chefe de cozinha possa interromper temporariamente a entrada de novos pedidos nos totens e cardápio digital quando a praça estiver sobrecarregada."
      },
      {
        "numero": 2,
        "titulo": "Localize o Botão no Topo do KDS",
        "descricao": "Na barra superior da tela de preparo KDS, observe a barra de alerta amarela ou vermelha com o aviso **Produção Pausada**."
      },
      {
        "numero": 3,
        "titulo": "Clique em Reativar Pedidos",
        "descricao": "Clique no botão verde **Reativar Cozinha** (ou **Retomar Pedidos**). Imediatamente o status voltará para normal e os clientes nos totens e no salão poderão voltar a fazer pedidos."
      }
    ],
    "dicaOuro": "Antes de reativar, garanta que os pratos que estavam represados na tela foram finalizados e marcados como 'Pronto' para despoluir a visão da equipe.",
    "alerta": "Enquanto a cozinha estiver pausada, os itens de preparo aparecem como temporariamente indisponíveis nos totens.",
    "fechamento": "Produção liberada! Veja também [Como Gerenciar a Fila de Preparo](artigo.html?id=operacao-kds).",
    "relacionados": [
      {
        "id": "operacao-kds",
        "titulo": "Como gerenciar a Fila de Preparo no dia a dia."
      }
    ]
  },
  "divergencia-data-relatorio-caixa-aberto": {
    "id": "divergencia-data-relatorio-caixa-aberto",
    "titulo": "Divergência de Datas no Relatório de Vendas: Como Fechar Caixas Antigos",
    "categoria": "Relatórios de Vendas",
    "categoriaId": "relatorios",
    "icone": "date_range",
    "corIconeBg": "bg-primary/10 text-primary border border-primary/20",
    "tempoLeitura": "2 min de leitura",
    "atualizadoEm": "Dezembro, 2026",
    "descricao": "Aprenda por que algumas vendas de sábado aparecem com data de domingo ou segunda-feira nos relatórios gerenciais e veja como fechar os períodos corretamente.",
    "prerequisitos": [
      "Perfil de Administrador ou Gerente Financeiro."
    ],
    "passos": [
      {
        "numero": 1,
        "titulo": "Compreenda o Período de Caixa",
        "descricao": "O sistema iTicket agrupa as vendas pelo **Período de Caixa Aberto**, e não apenas pelo relógio. Se um caixa aberto na sexta-feira à noite não for encerrado ao fim da madrugada, todas as vendas do sábado continuarão sendo computadas no mesmo relatório da sexta!"
      },
      {
        "numero": 2,
        "titulo": "Acesse a Gestão de Caixas",
        "descricao": "No menu lateral, vá em **Financeiro > Caixas**. Veja se há algum caixa com status **Aberto há mais de 12 horas**."
      },
      {
        "numero": 3,
        "titulo": "Realize o Fechamento do Turno",
        "descricao": "Clique no botão de opções do caixa aberto e selecione **Fechar Caixa**. Confira os totais em dinheiro, cartões e Pix, insira a sangria final e confirme o encerramento."
      },
      {
        "numero": 4,
        "titulo": "Consulte os Relatórios com Período Corrigido",
        "descricao": "Ao abrir um novo caixa para o dia corrente, cada relatório registrará o faturamento rigorosamente dentro da sua respectiva data de atendimento."
      }
    ],
    "dicaOuro": "Crie o hábito operacional de fechar todos os caixas no término de cada turno (ao final da noite ou na troca de equipes da tarde/noite). Isso garante relatórios diários impecáveis para a contabilidade.",
    "alerta": "Nunca deixe um caixa aberto de um fim de semana para a semana seguinte para não distorcer o cálculo de comissões e taxas.",
    "fechamento": "Relatórios auditados e datas organizadas! Para mais detalhes, confira [Relatório por Período](artigo.html?id=relatorio-periodo).",
    "relacionados": [
      {
        "id": "gerenciar-caixa",
        "titulo": "Como gerenciar o caixa: Abertura, Sangria, Suprimento e Fechamento"
      },
      {
        "id": "relatorio-periodo",
        "titulo": "Relatório por Período"
      }
    ]
  }
};
