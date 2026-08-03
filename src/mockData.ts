import {
  Cliente,
  Atendimento,
  RegistroVendaBonificacao,
  EquipamentoComodatado,
  AgendamentoManutencao,
  MembroEquipe,
  EscalaTecnicaSemanal,
  Produto,
  ChatMessage,
  ChatChannel,
  DriveFolder
} from './types';

export const INITIAL_CLIENTES: Cliente[] = [
  {
    id: 'cli-1',
    codigoCadastro: 'MQP-1001',
    nomeFantasia: 'Supermercado Ouro Verde',
    razaoSocial: 'Ouro Verde Comercio de Alimentos Ltda',
    cnpj: '12.345.678/0001-90',
    cidade: 'Campinas',
    uf: 'SP',
    endereco: 'Av. Francisco Glicério, 1420 - Centro',
    tipoSegmento: 'Supermercado',
    dataCadastro: '2024-02-15',
    consultorId: 'eq-2',
    consultorNome: 'Carlos Eduardo Santos',
    contatoNome: 'Roberto Matos (Gerente de Padaria)',
    telefone: '(19) 98765-4321',
    email: 'padaria@ouroverdesuper.com.br',
    status: 'Ativo',
    
    // Marquespan Fields
    nomeSupervisor: 'Fernando Rossi',
    numeroRota: 'Rota 101 - Campinas Centro',
    vendaPaesDiaria: '1.200 un/dia (60 kg/dia)',
    estimativaVendasDiaria: '1.500 un/dia (75 kg/dia)',
    trabalhaCom: 'Pão Francês Tradicional 50g, Pão de Queijo 30g, Croissant Manteiga',
    precoNegociado: 'R$ 11,80 / kg',
    prazoNegociado: '28 dias boleto faturado',
    retornoComercialBoleto: '3,5% desc. pontualidade',
    equipamentos: '2x Forno Turbo 10E Wictory, 2x Armário Crescimento, 2x Freezer 550L',
    bonificacao: '5 caixas Pão Francês / mês',
    
    observacoes: 'Consumo alto de Pão Francês 50g (800kg/mês). Possui 2 fornos e 1 câmara congelada.'
  },
  {
    id: 'cli-2',
    codigoCadastro: 'MQP-1002',
    nomeFantasia: 'Panificadora Pão D\'Oro',
    razaoSocial: 'Panificadora Pao D Oro de Sorocaba Eireli',
    cnpj: '98.765.432/0001-10',
    cidade: 'Sorocaba',
    uf: 'SP',
    endereco: 'Rua Afonso Vergueiro, 890 - Vila Hortênsia',
    tipoSegmento: 'Panificadora',
    dataCadastro: '2024-03-01',
    consultorId: 'eq-2',
    consultorNome: 'Carlos Eduardo Santos',
    contatoNome: 'Dona Maria Oliveira (Proprietária)',
    telefone: '(15) 99123-8877',
    email: 'contato@paodoro.com.br',
    status: 'Ativo',
    
    // Marquespan Fields
    nomeSupervisor: 'Fernando Rossi',
    numeroRota: 'Rota 102 - Sorocaba Norte',
    vendaPaesDiaria: '800 un/dia (40 kg/dia)',
    estimativaVendasDiaria: '1.000 un/dia (50 kg/dia)',
    trabalhaCom: 'Pão Francês Extra Crocante 65g, Croissant Manteiga 60g, Pão Doce Creme',
    precoNegociado: 'R$ 12,50 / kg',
    prazoNegociado: '21 dias boleto',
    retornoComercialBoleto: '2,0% bonificação comercial',
    equipamentos: '1x Climatizadora 40E, 3x Estante Aberta Inox',
    bonificacao: '3 caixas Croissant Manteiga na abertura',
    
    observacoes: 'Foco em folheados e pães especiais congelados. Climatizadora em comodato.'
  },
  {
    id: 'cli-3',
    codigoCadastro: 'MQP-1003',
    nomeFantasia: 'Conveniência Posto Rota 101',
    razaoSocial: 'Auto Posto e Conveniencia Rota 101 Ltda',
    cnpj: '45.112.334/0001-55',
    cidade: 'Ribeirão Preto',
    uf: 'SP',
    endereco: 'Rodovia Anhanguera, Km 305 - Posto Shell',
    tipoSegmento: 'Conveniência de Posto',
    dataCadastro: '2024-05-10',
    consultorId: 'eq-3',
    consultorNome: 'Mariana Lima',
    contatoNome: 'Lucas Ferraz',
    telefone: '(16) 99765-1122',
    email: 'conveniencia@rota101.com.br',
    status: 'Ativo',
    
    // Marquespan Fields
    nomeSupervisor: 'Fernando Rossi',
    numeroRota: 'Rota 103 - Ribeirão Preto Anhanguera',
    vendaPaesDiaria: '450 un/dia (22 kg/dia)',
    estimativaVendasDiaria: '600 un/dia (30 kg/dia)',
    trabalhaCom: 'Pão de Queijo Tradicional 30g, Croissant Manteiga, Salgados Assados',
    precoNegociado: 'R$ 13,20 / kg',
    prazoNegociado: '14 dias boleto',
    retornoComercialBoleto: 'Retorno 2% em mercadoria',
    equipamentos: '1x Forno Convecção Prática 4E, 1x Freezer Vitrine 400L',
    bonificacao: '2 caixas Pão de Queijo em campanhas',
    
    observacoes: 'Forno compacto e freezer vertical de vitrine. Venda forte de pão de queijo e croissants.'
  },
  {
    id: 'cli-4',
    codigoCadastro: 'MQP-1004',
    nomeFantasia: 'Supermercado Vila Real',
    razaoSocial: 'Vila Real Supermercados S/A',
    cnpj: '33.888.999/0001-44',
    cidade: 'Santos',
    uf: 'SP',
    endereco: 'Av. Ana Costa, 510 - Gonzaga',
    tipoSegmento: 'Supermercado',
    dataCadastro: '2024-01-20',
    consultorId: 'eq-3',
    consultorNome: 'Mariana Lima',
    contatoNome: 'Sérgio Nogueira (Comprador)',
    telefone: '(13) 98111-2233',
    email: 'compras@vilarealsuper.com.br',
    status: 'Ativo',
    
    // Marquespan Fields
    nomeSupervisor: 'Fernando Rossi',
    numeroRota: 'Rota 104 - Santos Litoral',
    vendaPaesDiaria: '2.000 un/dia (100 kg/dia)',
    estimativaVendasDiaria: '2.500 un/dia (125 kg/dia)',
    trabalhaCom: 'Pão Francês 50g, Mini Pão Francês 25g, Ciabatta, Bolo Bisnaga',
    precoNegociado: 'R$ 11,20 / kg',
    prazoNegociado: '28 dias faturado',
    retornoComercialBoleto: '4,0% desconto via boleto',
    equipamentos: '1x Mini Câmara Frigorífica, 30x Esteiras, 15x Formas Lisas',
    bonificacao: '8 caixas Pão Francês no aniversário da loja',
    
    observacoes: 'Equipamento mini câmara e armário de crescimento instalados em Jan/2024.'
  },
  {
    id: 'cli-5',
    codigoCadastro: 'MQP-1005',
    nomeFantasia: 'Padaria & Confeitaria Estrela',
    razaoSocial: 'Estrela Confeitaria e Paes Ltda',
    cnpj: '21.444.555/0001-88',
    cidade: 'São José dos Campos',
    uf: 'SP',
    endereco: 'Rua São José, 230 - Centro',
    tipoSegmento: 'Panificadora',
    dataCadastro: '2024-06-18',
    consultorId: 'eq-2',
    consultorNome: 'Carlos Eduardo Santos',
    contatoNome: 'Fábio Alencar',
    telefone: '(12) 99654-3322',
    email: 'fabio@padariaestrela.com.br',
    status: 'Em Prospecção',
    
    // Marquespan Fields
    nomeSupervisor: 'Fernando Rossi',
    numeroRota: 'Rota 105 - Vale do Paraíba',
    vendaPaesDiaria: '500 un/dia (25 kg/dia)',
    estimativaVendasDiaria: '800 un/dia (40 kg/dia)',
    trabalhaCom: 'Pão Francês, Bolos Bisnaga, Sonho de Confeitaria',
    precoNegociado: 'R$ 12,00 / kg (Em negociação)',
    prazoNegociado: '21 dias boleto',
    retornoComercialBoleto: '3,0% bonificação em boleto',
    equipamentos: 'Proposta: 1x Forno Turbo 10E + 1x Freezer Horizontal',
    bonificacao: '3 caixas para teste inicial',
    
    observacoes: 'Aguardando aprovação de comodato para Forno Turbo e Freezer Horizontal.'
  }
];

export const INITIAL_EQUIPE: MembroEquipe[] = [
  // 0. Administradora da Conta
  {
    id: 'eq-0',
    nome: 'Grasiela Marques',
    cargo: 'Administrador',
    email: 'grasiela.marques@marquespan.com.br',
    telefone: '(51) 99900-1122',
    whatsapp: '51999001122',
    username: 'grasiela.marques',
    password: '123',
    cidadesAtendidas: ['Todas as Regiões', 'Campinas', 'Sorocaba', 'Ribeirão Preto', 'Santos'],
    status: 'Ativo',
    isAdmin: true
  },
  // 1. Supervisores
  {
    id: 'eq-1',
    nome: 'Fernando Rossi',
    cargo: 'Supervisor',
    email: 'fernando.rossi@marquespan.com.br',
    telefone: '(11) 99888-7711',
    whatsapp: '11998887711',
    username: 'fernando.rossi',
    password: '123',
    cidadesAtendidas: ['Campinas', 'Sorocaba', 'Ribeirão Preto', 'Santos', 'São José dos Campos'],
    status: 'Ativo',
    isAdmin: false
  },
  // 2. Consultores
  {
    id: 'eq-2',
    nome: 'Carlos Eduardo Santos',
    cargo: 'Consultor',
    email: 'carlos.santos@marquespan.com.br',
    telefone: '(19) 98822-3344',
    whatsapp: '19988223344',
    username: 'carlos.santos',
    password: '123',
    cidadesAtendidas: ['Campinas', 'Sorocaba', 'São José dos Campos'],
    status: 'Em Campo',
    isAdmin: false
  },
  {
    id: 'eq-3',
    nome: 'Mariana Lima',
    cargo: 'Consultor',
    email: 'mariana.lima@marquespan.com.br',
    telefone: '(16) 99111-4455',
    whatsapp: '16991114455',
    username: 'mariana.lima',
    password: '123',
    cidadesAtendidas: ['Ribeirão Preto', 'Santos'],
    status: 'Ativo',
    isAdmin: false
  },
  // 3. Técnico em Panificação
  {
    id: 'eq-4',
    nome: 'Chef Mestre André Pires',
    cargo: 'Técnico em Panificação',
    email: 'andre.pires@marquespan.com.br',
    telefone: '(11) 97654-8899',
    whatsapp: '11976548899',
    username: 'andre.pires',
    password: '123',
    cidadesAtendidas: ['Campinas', 'Sorocaba', 'Ribeirão Preto'],
    status: 'Em Campo',
    isAdmin: false
  },
  // 4. Técnico Junior
  {
    id: 'eq-5',
    nome: 'Lucas Mendes',
    cargo: 'Técnico Junior',
    email: 'lucas.mendes@marquespan.com.br',
    telefone: '(19) 99344-5566',
    whatsapp: '19993445566',
    username: 'lucas.mendes',
    password: '123',
    cidadesAtendidas: ['Campinas', 'São José dos Campos'],
    status: 'Ativo',
    isAdmin: false
  },
  // 5. Técnico em Manutenção
  {
    id: 'eq-6',
    nome: 'Ricardo Viana (Refrigeração & Fornos)',
    cargo: 'Técnico em Manutenção',
    email: 'ricardo.viana@marquespan.com.br',
    telefone: '(11) 98222-9900',
    whatsapp: '11982229900',
    username: 'ricardo.viana',
    password: '123',
    cidadesAtendidas: ['Campinas', 'Sorocaba', 'Ribeirão Preto', 'Santos'],
    status: 'Em Campo',
    isAdmin: false
  }
];

export const INITIAL_PRODUTOS: Produto[] = [
  // Linha Tradicional
  {
    id: 'prod-1',
    codigo: 'MQP-TR-01',
    nome: 'Pão Francês Tradicional 50g',
    linha: 'Linha Tradicional',
    pesoUnitarioGramas: 50,
    unidadesPorCaixa: 200,
    pesoCaixaKg: 10,
    precoBaseKg: 11.80,
    precoBaseCaixa: 118.00,
    modoPreparo: 'Descongelar por 25min, fermentar até dobrar e assar a 180°C por 16-18min com vapor.',
    descricao: 'Carro-chefe da Marquespan Alimentos. Miolo alvinho, pestana alta e casca dourada e crocante.',
    ativo: true
  },
  {
    id: 'prod-2',
    codigo: 'MQP-TR-02',
    nome: 'Mini Pão Francês 25g',
    linha: 'Linha Tradicional',
    pesoUnitarioGramas: 25,
    unidadesPorCaixa: 400,
    pesoCaixaKg: 10,
    precoBaseKg: 12.50,
    precoBaseCaixa: 125.00,
    modoPreparo: 'Descongelar 15min, assar a 180°C por 12-14min com jato de vapor.',
    descricao: 'Ideal para buffet, café da manhã de hotéis e coquetéis.',
    ativo: true
  },
  {
    id: 'prod-3',
    codigo: 'MQP-TR-03',
    nome: 'Pão Baguete Tradicional 120g',
    linha: 'Linha Tradicional',
    pesoUnitarioGramas: 120,
    unidadesPorCaixa: 80,
    pesoCaixaKg: 9.6,
    precoBaseKg: 13.00,
    precoBaseCaixa: 124.80,
    modoPreparo: 'Descongelar 30min, fermentar e assar a 185°C por 20min.',
    descricao: 'Baguete longa com excelente acabamento e miolo macio.',
    ativo: true
  },

  // Linha Extra
  {
    id: 'prod-4',
    codigo: 'MQP-EX-01',
    nome: 'Pão Francês Extra Crocante 65g',
    linha: 'Linha Extra',
    pesoUnitarioGramas: 65,
    unidadesPorCaixa: 160,
    pesoCaixaKg: 10.4,
    precoBaseKg: 12.90,
    precoBaseCaixa: 134.16,
    modoPreparo: 'Descongelar 30min, fermentar e assar com vapor forte a 190°C.',
    descricao: 'Crocância estendida no balcão por até 8 horas pós-assamento.',
    ativo: true
  },
  {
    id: 'prod-5',
    codigo: 'MQP-EX-02',
    nome: 'Baguetinha Extra Gergelim 80g',
    linha: 'Linha Extra',
    pesoUnitarioGramas: 80,
    unidadesPorCaixa: 120,
    pesoCaixaKg: 9.6,
    precoBaseKg: 14.20,
    precoBaseCaixa: 136.32,
    modoPreparo: 'Descongelar 25min, assar a 180°C por 18min.',
    descricao: 'Baguetinha recheada de sabor com cobertura de gergelim selecionado.',
    ativo: true
  },

  // Linha Premium
  {
    id: 'prod-6',
    codigo: 'MQP-PR-01',
    nome: 'Pão Australiano 60g',
    linha: 'Linha Premium',
    pesoUnitarioGramas: 60,
    unidadesPorCaixa: 120,
    pesoCaixaKg: 7.2,
    precoBaseKg: 22.00,
    precoBaseCaixa: 158.40,
    modoPreparo: 'Descongelar 20min, assar a 170°C por 12-14min sem vapor.',
    descricao: 'Massa escura levemente adocicada com cacau e mel. Sucesso em hambúrgueres e aperitivos.',
    ativo: true
  },
  {
    id: 'prod-7',
    codigo: 'MQP-PR-02',
    nome: 'Ciabatta Rústica 90g',
    linha: 'Linha Premium',
    pesoUnitarioGramas: 90,
    unidadesPorCaixa: 100,
    pesoCaixaKg: 9.0,
    precoBaseKg: 21.50,
    precoBaseCaixa: 193.50,
    modoPreparo: 'Descongelar 25min, assar em pedra ou forno turbo a 190°C por 15min.',
    descricao: 'Massa com alta hidratação, grandes alvéolos e aroma marcante.',
    ativo: true
  },

  // Linha Gourmet
  {
    id: 'prod-8',
    codigo: 'MQP-GT-01',
    nome: 'Croissant Manteiga Congelado 60g',
    linha: 'Linha Gourmet',
    pesoUnitarioGramas: 60,
    unidadesPorCaixa: 100,
    pesoCaixaKg: 6.0,
    precoBaseKg: 28.50,
    precoBaseCaixa: 171.00,
    modoPreparo: 'Descongelar 20min, fermentar e assar a 165°C por 18min.',
    descricao: 'Folhado legítimo com manteiga puríssima. Camadas estaladiças.',
    ativo: true
  },
  {
    id: 'prod-9',
    codigo: 'MQP-GT-02',
    nome: 'Folhado de Frango com Requeijão 90g',
    linha: 'Linha Gourmet',
    pesoUnitarioGramas: 90,
    unidadesPorCaixa: 80,
    pesoCaixaKg: 7.2,
    precoBaseKg: 26.00,
    precoBaseCaixa: 187.20,
    modoPreparo: 'Descongelar 25min, assar a 170°C por 20min.',
    descricao: 'Recheio farto de frango desfiado temperado com requeijão cremoso.',
    ativo: true
  },

  // Confeitaria
  {
    id: 'prod-10',
    codigo: 'MQP-CF-01',
    nome: 'Sonho Recheado com Creme 60g',
    linha: 'Confeitaria',
    pesoUnitarioGramas: 60,
    unidadesPorCaixa: 120,
    pesoCaixaKg: 7.2,
    precoBaseKg: 24.00,
    precoBaseCaixa: 172.80,
    modoPreparo: 'Fritar congelado a 160°C por 4 minutos ou assar em forno convecção.',
    descricao: 'Massa fofinha com recheio tradicional de creme de baunilha.',
    ativo: true
  },
  {
    id: 'prod-11',
    codigo: 'MQP-CF-02',
    nome: 'Carolina Recheada Doce de Leite 30g',
    linha: 'Confeitaria',
    pesoUnitarioGramas: 30,
    unidadesPorCaixa: 200,
    pesoCaixaKg: 6.0,
    precoBaseKg: 29.00,
    precoBaseCaixa: 174.00,
    modoPreparo: 'Pronta para consumo após descongelar 30min em temperatura ambiente.',
    descricao: 'Massa choux leve e recheio generoso de doce de leite cremoso.',
    ativo: true
  },

  // Bolos Bisnaga
  {
    id: 'prod-12',
    codigo: 'MQP-BB-01',
    nome: 'Bolo de Cenoura Bisnaga 400g',
    linha: 'Bolos Bisnaga',
    pesoUnitarioGramas: 400,
    unidadesPorCaixa: 15,
    pesoCaixaKg: 6.0,
    precoBaseKg: 19.50,
    precoBaseCaixa: 117.00,
    modoPreparo: 'Cortar o bico da bisnaga, aplicar na forma untada e assar a 160°C por 35min.',
    descricao: 'Massa líquida pronta congelada em bisnaga de fácil aplicação sem sujeira.',
    ativo: true
  },
  {
    id: 'prod-13',
    codigo: 'MQP-BB-02',
    nome: 'Bolo de Chocolate Bisnaga 400g',
    linha: 'Bolos Bisnaga',
    pesoUnitarioGramas: 400,
    unidadesPorCaixa: 15,
    pesoCaixaKg: 6.0,
    precoBaseKg: 20.00,
    precoBaseCaixa: 120.00,
    modoPreparo: 'Descongelar bisnaga sob refrigeração, despejar na fôrma e assar a 160°C por 35min.',
    descricao: 'Bolo úmido de chocolate com 50% cacau na massa.',
    ativo: true
  },
  {
    id: 'prod-14',
    codigo: 'MQP-BB-03',
    nome: 'Bolo de Fubá com Goiabada Bisnaga 400g',
    linha: 'Bolos Bisnaga',
    pesoUnitarioGramas: 400,
    unidadesPorCaixa: 15,
    pesoCaixaKg: 6.0,
    precoBaseKg: 18.80,
    precoBaseCaixa: 112.80,
    modoPreparo: 'Dosar na forma, assar a 165°C por 30min.',
    descricao: 'Sabor caseiro tradicional com pedacinhos de goiabada derretida.',
    ativo: true
  },

  // Pão de Queijo
  {
    id: 'prod-15',
    codigo: 'MQP-PQ-01',
    nome: 'Pão de Queijo Tradicional 30g',
    linha: 'Pão de Queijo',
    pesoUnitarioGramas: 30,
    unidadesPorCaixa: 300,
    pesoCaixaKg: 9.0,
    precoBaseKg: 18.00,
    precoBaseCaixa: 162.00,
    modoPreparo: 'Assar congelado a 170°C por 18-20min.',
    descricao: 'Feito com queijo Canastra e meia cura. Casquinha crocante e miolo puxa-puxa.',
    ativo: true
  },
  {
    id: 'prod-16',
    codigo: 'MQP-PQ-02',
    nome: 'Pão de Queijo Lanche 80g',
    linha: 'Pão de Queijo',
    pesoUnitarioGramas: 80,
    unidadesPorCaixa: 100,
    pesoCaixaKg: 8.0,
    precoBaseKg: 17.50,
    precoBaseCaixa: 140.00,
    modoPreparo: 'Assar direto do freezer a 170°C por 22-25min.',
    descricao: 'Tamanho avantajado perfeito para rechear com requeijão ou presunto e queijo.',
    ativo: true
  },

  // Salgados
  {
    id: 'prod-17',
    codigo: 'MQP-SG-01',
    nome: 'Coxinha Assada de Frango 100g',
    linha: 'Salgados',
    pesoUnitarioGramas: 100,
    unidadesPorCaixa: 60,
    pesoCaixaKg: 6.0,
    precoBaseKg: 22.50,
    precoBaseCaixa: 135.00,
    modoPreparo: 'Assar a 180°C por 18min até dourar a superfície.',
    descricao: 'Opção assada e saudável com recheio suculento de frango.',
    ativo: true
  },
  {
    id: 'prod-18',
    codigo: 'MQP-SG-02',
    nome: 'Empada de Frango com Requeijão 80g',
    linha: 'Salgados',
    pesoUnitarioGramas: 80,
    unidadesPorCaixa: 80,
    pesoCaixaKg: 6.4,
    precoBaseKg: 24.00,
    precoBaseCaixa: 153.60,
    modoPreparo: 'Pincelar gema e assar a 175°C por 20min.',
    descricao: 'Massa podre tradicional que derrete na boca.',
    ativo: true
  }
];

export const INITIAL_EQUIPAMENTOS: EquipamentoComodatado[] = [
  {
    id: 'eqp-1',
    clienteId: 'cli-1',
    clienteNome: 'Supermercado Ouro Verde',
    cidade: 'Campinas',
    tipoEquipamento: 'Forno',
    modeloMarca: 'Forno Turbo 10 Esteiras Wictory Pro',
    numeroSerie: 'FT-2023-8891',
    dataInstalacao: '2024-02-18',
    estadoConservacao: 'Ótimo',
    quantidade: 2,
    observacoes: 'Ajuste fino de injeção de vapor realizado em Julho/2026.'
  },
  {
    id: 'eqp-2',
    clienteId: 'cli-1',
    clienteNome: 'Supermercado Ouro Verde',
    cidade: 'Campinas',
    tipoEquipamento: 'Freezer',
    modeloMarca: 'Freezer Gelopar 550L Vertical',
    numeroSerie: 'FZ-99182',
    dataInstalacao: '2024-02-18',
    estadoConservacao: 'Bom',
    quantidade: 2
  },
  {
    id: 'eqp-3',
    clienteId: 'cli-1',
    clienteNome: 'Supermercado Ouro Verde',
    cidade: 'Campinas',
    tipoEquipamento: 'Armário',
    modeloMarca: 'Armário de Crescimento para 20 Esteiras',
    numeroSerie: 'ARM-5501',
    dataInstalacao: '2024-02-20',
    estadoConservacao: 'Ótimo',
    quantidade: 2
  },
  {
    id: 'eqp-4',
    clienteId: 'cli-2',
    clienteNome: 'Panificadora Pão D\'Oro',
    cidade: 'Sorocaba',
    tipoEquipamento: 'Climatizadora',
    modeloMarca: 'Climatizadora Klimatronic 40 Esteiras',
    numeroSerie: 'CLM-7702',
    dataInstalacao: '2024-03-05',
    estadoConservacao: 'Necessita Manutenção',
    quantidade: 1,
    observacoes: 'Vazamento leve na mangueira de drenagem de umidade.'
  },
  {
    id: 'eqp-5',
    clienteId: 'cli-2',
    clienteNome: 'Panificadora Pão D\'Oro',
    cidade: 'Sorocaba',
    tipoEquipamento: 'Estante Aberta',
    modeloMarca: 'Estante Aberta Inox para 16 Esteiras',
    numeroSerie: 'EST-1092',
    dataInstalacao: '2024-03-05',
    estadoConservacao: 'Ótimo',
    quantidade: 3
  },
  {
    id: 'eqp-9',
    clienteId: 'cli-5',
    clienteNome: 'Padaria & Confeitaria Estrela',
    cidade: 'São José dos Campos',
    tipoEquipamento: 'Moinho',
    modeloMarca: 'Moinho de Pão e Torradas Inox 1.5CV',
    numeroSerie: 'MOI-3042',
    dataInstalacao: '2024-04-10',
    estadoConservacao: 'Novo',
    quantidade: 1
  },
  {
    id: 'eqp-6',
    clienteId: 'cli-3',
    clienteNome: 'Conveniência Posto Rota 101',
    cidade: 'Ribeirão Preto',
    tipoEquipamento: 'Forno',
    modeloMarca: 'Forno Convecção 4 Esteiras Prática Mini',
    numeroSerie: 'FCN-4410',
    dataInstalacao: '2024-05-12',
    estadoConservacao: 'Novo',
    quantidade: 1
  },
  {
    id: 'eqp-7',
    clienteId: 'cli-3',
    clienteNome: 'Conveniência Posto Rota 101',
    cidade: 'Ribeirão Preto',
    tipoEquipamento: 'Freezer',
    modeloMarca: 'Freezer Vitrine Metalfrio 400L',
    numeroSerie: 'FZM-3390',
    dataInstalacao: '2024-05-12',
    estadoConservacao: 'Ótimo',
    quantidade: 1
  },
  {
    id: 'eqp-8',
    clienteId: 'cli-4',
    clienteNome: 'Supermercado Vila Real',
    cidade: 'Santos',
    tipoEquipamento: 'Mini Câmara',
    modeloMarca: 'Mini Câmara Frigorífica 2x2m Congelados',
    numeroSerie: 'MCF-2024-01',
    dataInstalacao: '2024-01-25',
    estadoConservacao: 'Ótimo',
    quantidade: 1
  }
];

export const INITIAL_MANUTENCOES: AgendamentoManutencao[] = [
  {
    id: 'man-1',
    clienteId: 'cli-2',
    clienteNome: 'Panificadora Pão D\'Oro',
    cidade: 'Sorocaba',
    equipamentoId: 'eqp-4',
    tipoEquipamento: 'Climatizadora',
    numeroSerie: 'CLM-7702',
    tipoManutencao: 'Corretiva',
    dataAgendada: '2026-08-04',
    horario: '09:00',
    tecnicoId: 'eq-6',
    tecnicoNome: 'Ricardo Viana (Refrigeração & Fornos)',
    descricaoProblema: 'Vazamento de água na calha do dreno de umidade da câmara climatizadora.',
    status: 'Agendado',
    observacoesTecnico: 'Troca da mangueira sanfonada e calibração de umidostato.'
  },
  {
    id: 'man-2',
    clienteId: 'cli-1',
    clienteNome: 'Supermercado Ouro Verde',
    cidade: 'Campinas',
    equipamentoId: 'eqp-1',
    tipoEquipamento: 'Forno',
    numeroSerie: 'FT-2023-8891',
    tipoManutencao: 'Preventiva',
    dataAgendada: '2026-08-05',
    horario: '14:00',
    tecnicoId: 'eq-6',
    tecnicoNome: 'Ricardo Viana (Refrigeração & Fornos)',
    descricaoProblema: 'Revisão periódica de turbina, vedações da porta e teste do vaporizador.',
    status: 'Agendado'
  },
  {
    id: 'man-3',
    clienteId: 'cli-4',
    clienteNome: 'Supermercado Vila Real',
    cidade: 'Santos',
    equipamentoId: 'eqp-8',
    tipoEquipamento: 'Mini Câmara',
    numeroSerie: 'MCF-2024-01',
    tipoManutencao: 'Calibração/Ajuste',
    dataAgendada: '2026-07-28',
    horario: '10:30',
    tecnicoId: 'eq-6',
    tecnicoNome: 'Ricardo Viana (Refrigeração & Fornos)',
    descricaoProblema: 'Ajuste de degelo automático da unidade condensadora.',
    status: 'Concluído',
    observacoesTecnico: 'Degelo ajustado para 4 ciclos diários de 20 minutos. Temperatura estabilizada em -18°C.'
  }
];

export const INITIAL_VENDAS_BONIFICACOES: RegistroVendaBonificacao[] = [
  {
    id: 'vb-1',
    clienteId: 'cli-1',
    clienteNome: 'Supermercado Ouro Verde',
    cidade: 'Campinas',
    data: '2026-07-25',
    tipoOperacao: 'Venda',
    produto: 'Pão Francês Tradicional 50g',
    quantidadeKg: 400,
    quantidadeCaixas: 40,
    valorTotal: 4720.00
  },
  {
    id: 'vb-2',
    clienteId: 'cli-1',
    clienteNome: 'Supermercado Ouro Verde',
    cidade: 'Campinas',
    data: '2026-07-25',
    tipoOperacao: 'Venda',
    produto: 'Pão de Queijo Tradicional 30g',
    quantidadeKg: 120,
    quantidadeCaixas: 12,
    valorTotal: 2160.00
  },
  {
    id: 'vb-3',
    clienteId: 'cli-1',
    clienteNome: 'Supermercado Ouro Verde',
    cidade: 'Campinas',
    data: '2026-07-25',
    tipoOperacao: 'Bonificação/Amostra',
    produto: 'Croissant Manteiga Congelado 60g',
    quantidadeKg: 20,
    quantidadeCaixas: 2,
    valorTotal: 570.00,
    justificativaBonificacao: 'Degustação Inicial',
    autorizadoPor: 'Fernando Rossi (Supervisor)'
  },
  {
    id: 'vb-4',
    clienteId: 'cli-2',
    clienteNome: 'Panificadora Pão D\'Oro',
    cidade: 'Sorocaba',
    data: '2026-07-20',
    tipoOperacao: 'Venda',
    produto: 'Croissant Manteiga Congelado 60g',
    quantidadeKg: 150,
    quantidadeCaixas: 15,
    valorTotal: 4275.00
  }
];

export const INITIAL_ATENDIMENTOS: Atendimento[] = [
  {
    id: 'atd-1',
    clienteId: 'cli-1',
    clienteNome: 'Supermercado Ouro Verde',
    cidade: 'Campinas',
    dataHora: '2026-07-28 10:00',
    responsavelNome: 'Chef Mestre André Pires',
    responsavelCargo: 'Técnico em Panificação',
    tipo: 'Treinamento de Equipe',
    descricao: 'Treinamento presencial de fermentação e assamento para a equipe da padaria do supermercado. Foram ajustados o tempo de pré-aquecimento do forno turbo para 200°C e vapor por 8 segundos.',
    proximaAcao: 'Acompanhar relatório de desperdício na próxima semana',
    status: 'Realizado'
  },
  {
    id: 'atd-2',
    clienteId: 'cli-2',
    clienteNome: 'Panificadora Pão D\'Oro',
    cidade: 'Sorocaba',
    dataHora: '2026-07-20 14:30',
    responsavelNome: 'Carlos Eduardo Santos',
    responsavelCargo: 'Consultor',
    tipo: 'Visita Comercial',
    descricao: 'Apresentação da nova linha de Croissant folhado congelado Marquespan. Cliente aceitou pedido experimental e solicitou amostra de bonificação.',
    proximaAcao: 'Enviar pedido de faturamento no dia 01/08',
    status: 'Realizado'
  }
];

export const INITIAL_ESCALA_SEMANAL: EscalaTecnicaSemanal[] = [
  {
    id: 'esc-1',
    tecnicoId: 'eq-4',
    tecnicoNome: 'Chef Mestre André Pires',
    tecnicoCargo: 'Técnico em Panificação',
    diaSemana: 'Segunda-feira',
    data: '2026-08-03',
    clienteId: 'cli-1',
    clienteNome: 'Supermercado Ouro Verde',
    cidade: 'Campinas',
    horario: '08:30 - 11:30',
    objetivoApoio: 'Treinamento de Forneamento e Teste de Novo Croissant Folhado Marquespan',
    status: 'Confirmado'
  },
  {
    id: 'esc-2',
    tecnicoId: 'eq-4',
    tecnicoNome: 'Chef Mestre André Pires',
    tecnicoCargo: 'Técnico em Panificação',
    diaSemana: 'Terça-feira',
    data: '2026-08-04',
    clienteId: 'cli-2',
    clienteNome: 'Panificadora Pão D\'Oro',
    cidade: 'Sorocaba',
    horario: '09:00 - 12:00',
    objetivoApoio: 'Regulagem de Fermentação na Climatizadora e Teste Pão Doce',
    status: 'Confirmado'
  },
  {
    id: 'esc-3',
    tecnicoId: 'eq-6',
    tecnicoNome: 'Ricardo Viana (Refrigeração & Fornos)',
    tecnicoCargo: 'Técnico em Manutenção',
    diaSemana: 'Terça-feira',
    data: '2026-08-04',
    clienteId: 'cli-2',
    clienteNome: 'Panificadora Pão D\'Oro',
    cidade: 'Sorocaba',
    horario: '09:00 - 11:00',
    objetivoApoio: 'Manutenção Corretiva na Climatizadora KLM-7702 (Dreno de Água)',
    status: 'Confirmado'
  }
];

export const INITIAL_CHAT_CHANNELS: ChatChannel[] = [
  { 
    id: '#geral', 
    label: 'Geral & Comunicados', 
    desc: 'Avisos gerais e alinhamentos da equipe',
    color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    membrosIds: []
  },
  { 
    id: '#vendas', 
    label: 'Vendas & Metas', 
    desc: 'Negociações, pedidos e prazos de boletos',
    color: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    membrosIds: []
  },
  { 
    id: '#suporte-tecnico', 
    label: 'Suporte Técnico & Padeiros', 
    desc: 'Testes de forneamento, fermentação e regulagem',
    color: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    membrosIds: []
  },
  { 
    id: '#rotas-e-logistica', 
    label: 'Rotas & Logística', 
    desc: 'Status de frota, entregas e ordem de atendimento',
    color: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    membrosIds: []
  },
  { 
    id: '#comodato-equipamentos', 
    label: 'Comodato & Assistência', 
    desc: 'Fornos, freezers, climatizadoras e chamados',
    color: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
    membrosIds: []
  }
];

export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-1',
    autorId: 'eq-0',
    autorNome: 'Grasiela Marques',
    autorRole: 'Administrador',
    canal: '#geral',
    mensagem: 'Bem-vindos ao chat interno Marquespan Alimentos! Toda a equipe pode consultar informações, registrar ocorrências e se comunicar em tempo real.',
    dataHora: '2026-08-02 08:00'
  },
  {
    id: 'msg-2',
    autorId: 'eq-1',
    autorNome: 'Fernando Rossi',
    autorRole: 'Supervisor',
    canal: '#vendas',
    mensagem: 'Atenção consultores: a tabela do Pão Francês Extra Crocante 65g foi atualizada no Drive de Documentos.',
    dataHora: '2026-08-02 08:45'
  },
  {
    id: 'msg-3',
    autorId: 'eq-2',
    autorNome: 'Carlos Eduardo Santos',
    autorRole: 'Consultor',
    canal: '#rotas-e-logistica',
    mensagem: 'Finalizando atendimento no Supermercado Ouro Verde (Rota 101). Solicitei visita preventiva de técnico para o Forno 10E.',
    dataHora: '2026-08-02 09:15',
    clienteAnexoId: 'cli-1',
    clienteAnexoNome: 'Supermercado Ouro Verde'
  },
  {
    id: 'msg-4',
    autorId: 'eq-6',
    autorNome: 'Ricardo Viana',
    autorRole: 'Técnico em Manutenção',
    canal: '#suporte-tecnico',
    mensagem: 'Chamado do Ouro Verde anotado. Estarei lá na Quarta-feira às 14:00.',
    dataHora: '2026-08-02 09:30'
  }
];

export const INITIAL_DRIVE_FOLDERS: DriveFolder[] = [
  {
    id: 'drive-1',
    titulo: 'Manual de Operação dos Fornos e Climatizadoras',
    categoria: 'Manuais Técnicos',
    urlDrive: 'https://drive.google.com/drive/folders/1_Marquespan_Manuais_Tecnicos_2026',
    descricao: 'Manuais completos de instalação, vaporização, diagrama elétrico e manutenção preventiva de Fornos Turbo, Convecção e Climatizadoras.',
    dataAtualizacao: '2026-07-15'
  },
  {
    id: 'drive-2',
    titulo: 'Tabela de Preços Oficial Marquespan Alimentos 2026',
    categoria: 'Tabela de Preços',
    urlDrive: 'https://drive.google.com/drive/folders/2_Marquespan_Tabela_Precos_Oficial',
    descricao: 'Tabela faturada por kg e caixa para todas as linhas (Tradicional, Extra, Premium, Gourmet, Confeitaria, Pão de Queijo e Salgados).',
    dataAtualizacao: '2026-08-01'
  },
  {
    id: 'drive-3',
    titulo: 'Modelos de Contrato de Comodato de Equipamentos',
    categoria: 'Contratos de Comodato',
    urlDrive: 'https://drive.google.com/drive/folders/3_Marquespan_Contratos_Comodato',
    descricao: 'Minuta padrão de comodato de fornos, freezers e câmaras frias, termo de vistoria técnica e devolução.',
    dataAtualizacao: '2026-06-20'
  },
  {
    id: 'drive-4',
    titulo: 'Fichas Técnicas dos Produtos Congelados',
    categoria: 'Fichas Técnicas',
    urlDrive: 'https://drive.google.com/drive/folders/4_Marquespan_Fichas_Tecnicas_Produtos',
    descricao: 'Fichas de especificação com peso, rendimento por caixa, tabela nutricional, alérgenos e instrução passo a passo de forneamento.',
    dataAtualizacao: '2026-07-30'
  },
  {
    id: 'drive-5',
    titulo: 'Material de Marketing & Banners para Ponto de Venda',
    categoria: 'Marketing & Banners',
    urlDrive: 'https://drive.google.com/drive/folders/5_Marquespan_Marketing_PDV_Banners',
    descricao: 'Logotipos em alta resolução, cartazes para balcão de padaria, faixas de promoção de pão quentinho e artes para encartes.',
    dataAtualizacao: '2026-07-10'
  },
  {
    id: 'drive-6',
    titulo: 'Roteiros de Entregas & Mapeamento de Rotas',
    categoria: 'Rotas e Logística',
    urlDrive: 'https://drive.google.com/drive/folders/6_Marquespan_Rotas_Entregas_Logistica',
    descricao: 'Mapas de apoio, ordem das rotas de frota refrigerada e contatos dos motoristas da logística Marquespan.',
    dataAtualizacao: '2026-08-02'
  }
];
