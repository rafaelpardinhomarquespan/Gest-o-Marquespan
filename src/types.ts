export type SegmentType = 
  | 'Supermercado' 
  | 'Panificadora' 
  | 'Conveniência de Posto' 
  | 'Restaurante/Lanchonete' 
  | 'Outro';

export type ClientStatus = 'Ativo' | 'Inativo' | 'Em Prospecção';

export interface Cliente {
  id: string;
  codigoCadastro: string;
  nomeFantasia: string;
  razaoSocial: string;
  cnpj: string;
  cidade: string;
  uf: string;
  endereco: string;
  tipoSegmento: SegmentType;
  dataCadastro: string;
  consultorId: string;
  consultorNome: string;
  contatoNome: string;
  telefone: string;
  email: string;
  status: ClientStatus;
  
  // Marquespan Specific Fields
  nomeSupervisor: string;             // Nome do supervisor que atende a região
  numeroRota: string;                 // Número/Nome da Rota
  vendaPaesDiaria: string;            // Venda de pães diária (ex: 1.200 un/dia)
  estimativaVendasDiaria: string;     // Estimativa de vendas diária
  trabalhaCom: string;                // Linhas com que trabalha (ex: Pão Francês, Pão de Queijo)
  precoNegociado: string;             // Preço negociado (ex: R$ 11,90/kg)
  prazoNegociado: string;             // Prazo negociado (ex: 28 dias boleto)
  retornoComercialBoleto: string;     // Retorno comercial no boleto
  equipamentos: string;               // Equipamentos instalados
  bonificacao: string;                // Bonificação acordada
  
  observacoes?: string;
}

export type InteractionType = 
  | 'Visita Comercial' 
  | 'Degustação e Teste' 
  | 'Treinamento de Equipe' 
  | 'Entrega de Pedido' 
  | 'Suporte Técnico';

export interface Atendimento {
  id: string;
  clienteId: string;
  clienteNome: string;
  cidade: string;
  dataHora: string;
  responsavelNome: string;
  responsavelCargo: string;
  tipo: InteractionType;
  descricao: string;
  proximaAcao?: string;
  status: 'Realizado' | 'Agendado' | 'Cancelado';
}

export type OperationType = 'Venda' | 'Bonificação/Amostra';

export type BonusJustification = 
  | 'Degustação Inicial' 
  | 'Compensação Avaria' 
  | 'Incentivo Comercial' 
  | 'Apoio a Evento' 
  | 'Treinamento Forno';

export interface RegistroVendaBonificacao {
  id: string;
  clienteId: string;
  clienteNome: string;
  cidade: string;
  data: string;
  tipoOperacao: OperationType;
  produto: string;
  quantidadeKg: number;
  quantidadeCaixas: number;
  valorTotal: number;
  justificativaBonificacao?: BonusJustification;
  autorizadoPor?: string;
}

export type EquipmentType = 
  | 'Forno' 
  | 'Freezer' 
  | 'Armário' 
  | 'Climatizadora' 
  | 'Mini Câmara' 
  | 'Esteiras' 
  | 'Formas Lisas' 
  | 'Moinho'
  | 'Estante Aberta';

export interface EquipamentoComodatado {
  id: string;
  clienteId: string;
  clienteNome: string;
  cidade: string;
  tipoEquipamento: EquipmentType;
  modeloMarca: string;
  numeroSerie: string;
  dataInstalacao: string;
  estadoConservacao: 'Novo' | 'Ótimo' | 'Bom' | 'Necessita Manutenção' | 'Inoperante';
  quantidade: number;
  observacoes?: string;
}

export type MaintenanceEquipmentType = 
  | 'Forno' 
  | 'Freezer' 
  | 'Armário' 
  | 'Climatizadora' 
  | 'Mini Câmara' 
  | 'Moinho'
  | 'Estante Aberta';

export type MaintenanceType = 'Preventiva' | 'Corretiva' | 'Calibração/Ajuste' | 'Emergencial';

export type MaintenanceStatus = 'Agendado' | 'Em Atendimento' | 'Concluído' | 'Peça Pendente' | 'Cancelado';

export interface AgendamentoManutencao {
  id: string;
  clienteId: string;
  clienteNome: string;
  cidade: string;
  equipamentoId?: string;
  tipoEquipamento: MaintenanceEquipmentType;
  numeroSerie?: string;
  tipoManutencao: MaintenanceType;
  dataAgendada: string;
  horario: string;
  tecnicoId: string;
  tecnicoNome: string;
  descricaoProblema: string;
  status: MaintenanceStatus;
  observacoesTecnico?: string;
}

export type TeamRole = 
  | 'Administrador'
  | 'Supervisor' 
  | 'Consultor' 
  | 'Técnico em Panificação' 
  | 'Técnico Junior' 
  | 'Técnico em Manutenção';

export interface MembroEquipe {
  id: string;
  nome: string;
  cargo: TeamRole;
  email: string;
  telefone: string;
  whatsapp?: string;
  username?: string;
  password?: string;
  cidadesAtendidas: string[];
  status: 'Ativo' | 'Em Campo' | 'Em Férias';
  avatarUrl?: string;
  isAdmin?: boolean;
}

export type DayOfWeek = 
  | 'Segunda-feira' 
  | 'Terça-feira' 
  | 'Quarta-feira' 
  | 'Quinta-feira' 
  | 'Sexta-feira' 
  | 'Sábado';

export interface EscalaTecnicaSemanal {
  id: string;
  tecnicoId: string;
  tecnicoNome: string;
  tecnicoCargo: 'Técnico em Panificação' | 'Técnico Junior' | 'Técnico em Manutenção';
  diaSemana: DayOfWeek;
  data: string;
  clienteId: string;
  clienteNome: string;
  cidade: string;
  horario: string;
  objetivoApoio: string;
  status: 'Confirmado' | 'Realizado' | 'Em Trânsito' | 'Reagendado' | 'Pendente';
}

// Product Lines for Marquespan Alimentos
export type ProductLine = 
  | 'Linha Tradicional'
  | 'Linha Extra'
  | 'Linha Premium'
  | 'Linha Gourmet'
  | 'Confeitaria'
  | 'Bolos Bisnaga'
  | 'Pão de Queijo'
  | 'Salgados';

export interface Produto {
  id: string;
  codigo: string;
  nome: string;
  linha: ProductLine;
  pesoUnitarioGramas: number;
  unidadesPorCaixa: number;
  pesoCaixaKg: number;
  precoBaseKg: number;
  precoBaseCaixa: number;
  modoPreparo?: string;
  descricao?: string;
  ativo: boolean;
}

// Internal Team Chat
export interface ChatAttachment {
  type: 'image' | 'audio' | 'video' | 'document';
  name: string;
  url: string;
  size?: string;
}

export interface ChatMessage {
  id: string;
  autorId: string;
  autorNome: string;
  autorRole: TeamRole;
  canal: string;
  mensagem: string;
  dataHora: string;
  clienteAnexoId?: string;
  clienteAnexoNome?: string;
  anexos?: ChatAttachment[];
  editada?: boolean;
}

export interface ChatChannel {
  id: string; // e.g. '#geral' or '#grupo-campinas'
  label: string;
  desc: string;
  icon?: string;
  color?: string;
  membrosIds?: string[]; // Allowed team member IDs. Empty array means public to all.
  criadorId?: string;
  criadorNome?: string;
}

// Google Drive Documents Folder
export interface DriveFolder {
  id: string;
  titulo: string;
  categoria: 'Manuais Técnicos' | 'Tabela de Preços' | 'Contratos de Comodato' | 'Fichas Técnicas' | 'Marketing & Banners' | 'Rotas e Logística';
  urlDrive: string;
  descricao: string;
  dataAtualizacao: string;
}
