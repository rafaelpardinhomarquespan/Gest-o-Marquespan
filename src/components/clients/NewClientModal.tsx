import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SegmentType, ClientStatus, EquipmentType } from '../../types';
import { Store, X, Plus, Building2, Map, DollarSign, Package, Trash2, Wrench, CheckCircle2 } from 'lucide-react';

interface NewClientModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Catalog of available equipment stock options for Comodato
const EQUIPMENT_STOCK_CATALOG: { tipo: EquipmentType; modelo: string }[] = [
  { tipo: 'Forno', modelo: 'Forno Turbo 10 Esteiras Wictory Pro' },
  { tipo: 'Forno', modelo: 'Forno Convecção 4 Esteiras Prática Mini' },
  { tipo: 'Forno', modelo: 'Forno Turbo 8 Esteiras Venâncio' },
  { tipo: 'Freezer', modelo: 'Freezer Gelopar 550L Vertical' },
  { tipo: 'Freezer', modelo: 'Freezer Vitrine Metalfrio 400L' },
  { tipo: 'Freezer', modelo: 'Mini Câmara Frigorífica Refrimate 1000L' },
  { tipo: 'Climatizadora', modelo: 'Climatizadora Klimatronic 40 Esteiras' },
  { tipo: 'Armário', modelo: 'Armário de Crescimento para 20 Esteiras' },
  { tipo: 'Moinho', modelo: 'Moinho de Pão e Torradas Inox 1.5CV' },
  { tipo: 'Estante Aberta', modelo: 'Estante Aberta Inox para 16 Esteiras' },
  { tipo: 'Esteiras', modelo: 'Jogo de 30x Esteiras de Alumínio 58x68cm' },
  { tipo: 'Formas Lisas', modelo: 'Jogo de 15x Formas Lisas 40x60cm' },
];

interface SelectedEquipmentItem {
  id: string;
  tipoEquipamento: EquipmentType;
  modeloMarca: string;
  quantidade: number;
  estadoConservacao: 'Novo' | 'Ótimo' | 'Bom' | 'Necessita Manutenção' | 'Inoperante';
  numeroSerie: string;
}

export const NewClientModal: React.FC<NewClientModalProps> = ({ isOpen, onClose }) => {
  const { addCliente, addEquipamento, equipe } = useApp();

  const consultores = equipe.filter(e => e.cargo === 'Consultor' || e.cargo === 'Supervisor');
  const supervisores = equipe.filter(e => e.cargo === 'Supervisor' || e.cargo === 'Administrador');

  // Draft equipment list initialized with default stock selections
  const [selectedEquipments, setSelectedEquipments] = useState<SelectedEquipmentItem[]>([
    {
      id: 'draft-1',
      tipoEquipamento: 'Forno',
      modeloMarca: 'Forno Turbo 10 Esteiras Wictory Pro',
      quantidade: 1,
      estadoConservacao: 'Novo',
      numeroSerie: `FT-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`
    },
    {
      id: 'draft-2',
      tipoEquipamento: 'Freezer',
      modeloMarca: 'Freezer Gelopar 550L Vertical',
      quantidade: 1,
      estadoConservacao: 'Ótimo',
      numeroSerie: `FZ-${Math.floor(10000 + Math.random() * 90000)}`
    }
  ]);

  // Controls for adding equipment from stock catalog
  const [catalogIndex, setCatalogIndex] = useState<string>('0');
  const [eqQuantity, setEqQuantity] = useState<number>(1);
  const [eqCondition, setEqCondition] = useState<'Novo' | 'Ótimo' | 'Bom' | 'Necessita Manutenção'>('Novo');
  const [eqSerial, setEqSerial] = useState<string>('');
  const [isCustomEquipment, setIsCustomEquipment] = useState<boolean>(false);
  const [customModel, setCustomModel] = useState<string>('');
  const [customType, setCustomType] = useState<EquipmentType>('Forno');

  const [formData, setFormData] = useState({
    codigoCadastro: `MQP-${Math.floor(1000 + Math.random() * 9000)}`,
    nomeFantasia: '',
    razaoSocial: '',
    cnpj: '',
    cidade: 'Campinas',
    uf: 'SP',
    endereco: '',
    tipoSegmento: 'Supermercado' as SegmentType,
    dataCadastro: new Date().toISOString().split('T')[0],
    consultorId: consultores[0]?.id || '',
    consultorNome: consultores[0]?.nome || '',
    contatoNome: '',
    telefone: '',
    email: '',
    status: 'Ativo' as ClientStatus,
    
    // Marquespan Specific Fields
    nomeSupervisor: supervisores[0]?.nome || 'Fernando Rossi',
    numeroRota: 'Rota 101 - Campinas Centro',
    vendaPaesDiaria: '1.000 un/dia (50 kg/dia)',
    estimativaVendasDiaria: '1.200 un/dia (60 kg/dia)',
    trabalhaCom: 'Pão Francês Tradicional 50g, Pão de Queijo 30g',
    precoNegociado: 'R$ 11,80 / kg',
    prazoNegociado: '28 dias boleto faturado',
    retornoComercialBoleto: '3,0% desconto por pontualidade',
    equipamentos: '1x Forno Turbo 10 Esteiras Wictory Pro, 1x Freezer Gelopar 550L Vertical',
    bonificacao: '3 caixas Pão Francês na abertura',
    
    observacoes: ''
  });

  if (!isOpen) return null;

  const handleAddEquipment = () => {
    let tipo: EquipmentType = 'Forno';
    let modelo = '';

    if (isCustomEquipment) {
      if (!customModel.trim()) {
        alert('Por favor, informe o modelo/marca do equipamento.');
        return;
      }
      tipo = customType;
      modelo = customModel.trim();
    } else {
      const selected = EQUIPMENT_STOCK_CATALOG[parseInt(catalogIndex, 10)];
      if (selected) {
        tipo = selected.tipo;
        modelo = selected.modelo;
      }
    }

    const serial = eqSerial.trim() || `EQP-${Math.floor(10000 + Math.random() * 90000)}`;

    const newItem: SelectedEquipmentItem = {
      id: `draft-${Date.now()}-${Math.random()}`,
      tipoEquipamento: tipo,
      modeloMarca: modelo,
      quantidade: Math.max(1, eqQuantity),
      estadoConservacao: eqCondition,
      numeroSerie: serial
    };

    const updated = [...selectedEquipments, newItem];
    setSelectedEquipments(updated);

    const summary = updated.map(e => `${e.quantidade}x ${e.modeloMarca}`).join(', ');
    setFormData(prev => ({ ...prev, equipamentos: summary }));

    // Reset temporary fields
    setEqSerial('');
    setCustomModel('');
  };

  const handleRemoveEquipment = (id: string) => {
    const updated = selectedEquipments.filter(e => e.id !== id);
    setSelectedEquipments(updated);

    const summary = updated.length > 0
      ? updated.map(e => `${e.quantidade}x ${e.modeloMarca}`).join(', ')
      : '';
    setFormData(prev => ({ ...prev, equipamentos: summary }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nomeFantasia || !formData.cnpj || !formData.cidade) {
      alert('Por favor, preencha o Nome Fantasia, CNPJ e Cidade.');
      return;
    }

    const summaryText = selectedEquipments.length > 0
      ? selectedEquipments.map(e => `${e.quantidade}x ${e.modeloMarca}`).join(', ')
      : formData.equipamentos;

    const finalClientData = {
      ...formData,
      equipamentos: summaryText
    };

    // 1. Save new client & receive created client ID
    const newClientId = addCliente(finalClientData);

    // 2. Automatically populate Equipment Stock / Comodato inventory for this client
    selectedEquipments.forEach(eq => {
      addEquipamento({
        clienteId: newClientId,
        clienteNome: formData.nomeFantasia,
        cidade: formData.cidade,
        tipoEquipamento: eq.tipoEquipamento,
        modeloMarca: eq.modeloMarca,
        numeroSerie: eq.numeroSerie,
        dataInstalacao: formData.dataCadastro || new Date().toISOString().split('T')[0],
        estadoConservacao: eq.estadoConservacao,
        quantidade: eq.quantidade,
        observacoes: `Comodato instalado no cadastro inicial do cliente (${formData.nomeFantasia}).`
      });
    });

    onClose();
  };

  const handleConsultorChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = e.target.value;
    const found = consultores.find(c => c.id === selectedId);
    setFormData(prev => ({
      ...prev,
      consultorId: selectedId,
      consultorNome: found ? found.nome : ''
    }));
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-3xl w-full p-6 text-slate-100 shadow-2xl my-8">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold border border-amber-500/30">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">Cadastrar Novo Cliente Marquespan</h3>
              <p className="text-xs text-slate-400">Supermercado, Panificadora, Conveniência de Posto e similares</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-xs max-h-[75vh] overflow-y-auto pr-1">
          
          {/* Main Info */}
          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/80 space-y-3">
            <h4 className="font-bold text-amber-400 uppercase tracking-wider text-[10px]">Dados Cadastrais Principais</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Código de Cadastro *</label>
                <input
                  type="text"
                  value={formData.codigoCadastro}
                  onChange={(e) => setFormData({ ...formData, codigoCadastro: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 font-mono focus:border-amber-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Status *</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as ClientStatus })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                >
                  <option value="Ativo">Ativo</option>
                  <option value="Em Prospecção">Em Prospecção</option>
                  <option value="Inativo">Inativo</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Data de Cadastro *</label>
                <input
                  type="date"
                  value={formData.dataCadastro}
                  onChange={(e) => setFormData({ ...formData, dataCadastro: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Nome Fantasia *</label>
                <input
                  type="text"
                  placeholder="Ex: Supermercado Ouro Verde"
                  value={formData.nomeFantasia}
                  onChange={(e) => setFormData({ ...formData, nomeFantasia: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Razão Social</label>
                <input
                  type="text"
                  placeholder="Ex: Ouro Verde Comercio Ltda"
                  value={formData.razaoSocial}
                  onChange={(e) => setFormData({ ...formData, razaoSocial: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-300 font-medium mb-1">CNPJ *</label>
                <input
                  type="text"
                  placeholder="00.000.000/0001-00"
                  value={formData.cnpj}
                  onChange={(e) => setFormData({ ...formData, cnpj: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Segmento do Cliente *</label>
                <select
                  value={formData.tipoSegmento}
                  onChange={(e) => setFormData({ ...formData, tipoSegmento: e.target.value as SegmentType })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                >
                  <option value="Supermercado">Supermercado</option>
                  <option value="Panificadora">Panificadora</option>
                  <option value="Conveniência de Posto">Conveniência de Posto</option>
                  <option value="Restaurante/Lanchonete">Restaurante / Lanchonete</option>
                  <option value="Outro">Outro</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-slate-300 font-medium mb-1">Endereço Completo</label>
                <input
                  type="text"
                  placeholder="Av. Principal, 123 - Centro"
                  value={formData.endereco}
                  onChange={(e) => setFormData({ ...formData, endereco: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Cidade *</label>
                <input
                  type="text"
                  placeholder="Ex: Campinas"
                  value={formData.cidade}
                  onChange={(e) => setFormData({ ...formData, cidade: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                  required
                />
              </div>
            </div>
          </div>

          {/* Supervisors & Routes Section */}
          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/80 space-y-3">
            <h4 className="font-bold text-sky-400 uppercase tracking-wider text-[10px]">Supervisão, Rotas & Atendimento</h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Supervisor Responsável</label>
                <input
                  type="text"
                  placeholder="Ex: Fernando Rossi"
                  value={formData.nomeSupervisor}
                  onChange={(e) => setFormData({ ...formData, nomeSupervisor: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Número / Nome da Rota</label>
                <input
                  type="text"
                  placeholder="Ex: Rota 101 - Campinas Centro"
                  value={formData.numeroRota}
                  onChange={(e) => setFormData({ ...formData, numeroRota: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Consultor Atendente *</label>
                <select
                  value={formData.consultorId}
                  onChange={handleConsultorChange}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                >
                  {consultores.map(c => (
                    <option key={c.id} value={c.id}>{c.nome} ({c.cargo})</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Nome Gerente / Contato</label>
                <input
                  type="text"
                  placeholder="Ex: Roberto Matos (Gerente de Padaria)"
                  value={formData.contatoNome}
                  onChange={(e) => setFormData({ ...formData, contatoNome: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Telefone / WhatsApp</label>
                <input
                  type="text"
                  placeholder="(00) 00000-0000"
                  value={formData.telefone}
                  onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">E-mail Comercial</label>
                <input
                  type="email"
                  placeholder="padaria@cliente.com.br"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Commercial Terms & Volume */}
          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/80 space-y-3">
            <h4 className="font-bold text-emerald-400 uppercase tracking-wider text-[10px]">Condições Comerciais, Volume & Equipamentos</h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Venda de Pães Diária Actual</label>
                <input
                  type="text"
                  placeholder="Ex: 1.200 un/dia (60 kg/dia)"
                  value={formData.vendaPaesDiaria}
                  onChange={(e) => setFormData({ ...formData, vendaPaesDiaria: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Estimativa de Vendas Diária</label>
                <input
                  type="text"
                  placeholder="Ex: 1.500 un/dia (75 kg/dia)"
                  value={formData.estimativaVendasDiaria}
                  onChange={(e) => setFormData({ ...formData, estimativaVendasDiaria: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">Trabalha com (Linhas / Produtos)</label>
              <input
                type="text"
                placeholder="Ex: Pão Francês 50g, Pão de Queijo 30g, Croissant Manteiga"
                value={formData.trabalhaCom}
                onChange={(e) => setFormData({ ...formData, trabalhaCom: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Preço Negociado</label>
                <input
                  type="text"
                  placeholder="Ex: R$ 11,80 / kg"
                  value={formData.precoNegociado}
                  onChange={(e) => setFormData({ ...formData, precoNegociado: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Prazo Negociado</label>
                <input
                  type="text"
                  placeholder="Ex: 28 dias boleto faturado"
                  value={formData.prazoNegociado}
                  onChange={(e) => setFormData({ ...formData, prazoNegociado: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Retorno Comercial no Boleto</label>
                <input
                  type="text"
                  placeholder="Ex: 3,5% desc. pontualidade"
                  value={formData.retornoComercialBoleto}
                  onChange={(e) => setFormData({ ...formData, retornoComercialBoleto: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Equipment Selection & Stock Integration Section */}
            <div className="bg-slate-900/90 p-3.5 rounded-xl border border-amber-500/20 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-amber-400" />
                  <label className="text-slate-200 font-bold text-xs">
                    Equipamentos em Comodato (Seleção do Estoque)
                  </label>
                </div>
                <span className="text-[10px] text-amber-400 font-medium bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                  Integrado ao Estoque de Equipamentos
                </span>
              </div>

              {/* Controls to pick equipment from stock dropdown */}
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-2">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-end">
                  <div className="sm:col-span-5">
                    <label className="block text-slate-400 text-[10px] mb-1 font-medium">
                      Selecionar Equipamento no Estoque
                    </label>
                    <select
                      value={isCustomEquipment ? 'custom' : catalogIndex}
                      onChange={(e) => {
                        if (e.target.value === 'custom') {
                          setIsCustomEquipment(true);
                        } else {
                          setIsCustomEquipment(false);
                          setCatalogIndex(e.target.value);
                        }
                      }}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-100 text-xs focus:border-amber-500 focus:outline-none"
                    >
                      <optgroup label="--- Equipamentos em Estoque Comodato ---">
                        {EQUIPMENT_STOCK_CATALOG.map((item, idx) => (
                          <option key={idx} value={idx}>
                            [{item.tipo}] {item.modelo}
                          </option>
                        ))}
                      </optgroup>
                      <option value="custom">+ Outro Equipamento Personalizado...</option>
                    </select>
                  </div>

                  {isCustomEquipment && (
                    <>
                      <div className="sm:col-span-3">
                        <label className="block text-slate-400 text-[10px] mb-1 font-medium">Tipo</label>
                        <select
                          value={customType}
                          onChange={(e) => setCustomType(e.target.value as EquipmentType)}
                          className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-100 text-xs focus:border-amber-500 focus:outline-none"
                        >
                          <option value="Forno">Forno</option>
                          <option value="Freezer">Freezer</option>
                          <option value="Armário">Armário</option>
                          <option value="Climatizadora">Climatizadora</option>
                          <option value="Mini Câmara">Mini Câmara</option>
                          <option value="Moinho">Moinho</option>
                          <option value="Estante Aberta">Estante Aberta</option>
                          <option value="Esteiras">Esteiras</option>
                          <option value="Formas Lisas">Formas Lisas</option>
                        </select>
                      </div>
                      <div className="sm:col-span-4">
                        <label className="block text-slate-400 text-[10px] mb-1 font-medium">Modelo / Marca</label>
                        <input
                          type="text"
                          placeholder="Ex: Forno Turbo 12E Venâncio"
                          value={customModel}
                          onChange={(e) => setCustomModel(e.target.value)}
                          className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-slate-100 text-xs focus:border-amber-500 focus:outline-none"
                        />
                      </div>
                    </>
                  )}

                  <div className="sm:col-span-2">
                    <label className="block text-slate-400 text-[10px] mb-1 font-medium">Qtd</label>
                    <input
                      type="number"
                      min="1"
                      max="50"
                      value={eqQuantity}
                      onChange={(e) => setEqQuantity(parseInt(e.target.value, 10) || 1)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2 py-1.5 text-slate-100 text-xs text-center focus:border-amber-500 focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-3">
                    <label className="block text-slate-400 text-[10px] mb-1 font-medium">Estado Conservação</label>
                    <select
                      value={eqCondition}
                      onChange={(e) => setEqCondition(e.target.value as any)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-2 py-1.5 text-slate-100 text-xs focus:border-amber-500 focus:outline-none"
                    >
                      <option value="Novo">Novo</option>
                      <option value="Ótimo">Ótimo</option>
                      <option value="Bom">Bom</option>
                      <option value="Necessita Manutenção">Necessita Manutenção</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <button
                      type="button"
                      onClick={handleAddEquipment}
                      className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-1.5 px-2 rounded-lg text-xs flex items-center justify-center gap-1 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5 stroke-[3]" /> Adicionar
                    </button>
                  </div>
                </div>

                <div className="pt-1">
                  <input
                    type="text"
                    placeholder="Nº de Série (opcional, ex: FT-2026-8801 - gerado automaticamente se vazio)"
                    value={eqSerial}
                    onChange={(e) => setEqSerial(e.target.value)}
                    className="w-full bg-slate-800/80 border border-slate-700/80 rounded-lg px-2.5 py-1 text-slate-200 text-[11px] focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* List of selected equipment in draft */}
              {selectedEquipments.length > 0 ? (
                <div className="space-y-1.5">
                  <p className="text-[11px] font-semibold text-slate-300">
                    Equipamentos selecionados para instalação ({selectedEquipments.length}):
                  </p>
                  <div className="space-y-1 max-h-36 overflow-y-auto pr-1">
                    {selectedEquipments.map((eq) => (
                      <div
                        key={eq.id}
                        className="flex items-center justify-between bg-slate-800/80 border border-slate-700 px-3 py-1.5 rounded-lg text-xs"
                      >
                        <div className="flex items-center gap-2 overflow-hidden">
                          <span className="bg-amber-500/20 text-amber-300 font-bold px-2 py-0.5 rounded text-[10px] shrink-0 border border-amber-500/30">
                            {eq.quantidade}x
                          </span>
                          <span className="font-semibold text-white truncate">{eq.modeloMarca}</span>
                          <span className="text-[10px] text-slate-400 font-mono shrink-0">
                            ({eq.numeroSerie})
                          </span>
                          <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded shrink-0">
                            {eq.estadoConservacao}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveEquipment(eq.id)}
                          className="text-red-400 hover:text-red-300 p-1 rounded hover:bg-red-500/10 transition-colors ml-2 shrink-0 cursor-pointer"
                          title="Remover equipamento"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-xs text-amber-300/80 italic">
                  Nenhum equipamento selecionado. Selecione no menu acima para vincular ao estoque.
                </p>
              )}

              {/* Summary Text field & Bonificação */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-slate-400 text-[11px] font-medium mb-1">
                    Resumo de Equipamentos (Gerado Automaticamente)
                  </label>
                  <input
                    type="text"
                    value={formData.equipamentos}
                    onChange={(e) => setFormData({ ...formData, equipamentos: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-100 text-xs focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 text-[11px] font-medium mb-1">
                    Bonificação / Amostras Acordadas
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: 5 caixas Pão Francês / mês"
                    value={formData.bonificacao}
                    onChange={(e) => setFormData({ ...formData, bonificacao: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-100 text-xs focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-slate-300 font-medium mb-1">Observações do Cliente</label>
            <textarea
              rows={2}
              placeholder="Especificações técnicas de forno, horários de entrega, observações de apoio técnico..."
              value={formData.observacoes}
              onChange={(e) => setFormData({ ...formData, observacoes: e.target.value })}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end space-x-2 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 font-semibold"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold flex items-center gap-1.5 shadow-lg shadow-amber-500/20 cursor-pointer"
            >
              <Plus className="w-4 h-4 stroke-[3]" /> Cadastrar Cliente
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
