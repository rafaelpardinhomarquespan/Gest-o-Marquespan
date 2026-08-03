import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Cliente } from '../../types';
import { 
  Store, 
  X, 
  Package, 
  BarChart3, 
  Wrench, 
  Calendar, 
  ClipboardList, 
  MapPin, 
  Phone, 
  Mail, 
  UserCheck, 
  Edit3,
  DollarSign,
  Truck,
  TrendingUp,
  Gift,
  Building2,
  Lock,
  ShieldCheck,
  CheckCircle2,
  Trash2
} from 'lucide-react';

interface ClientDetailModalProps {
  clientId: string | null;
  onClose: () => void;
}

export const ClientDetailModal: React.FC<ClientDetailModalProps> = ({ clientId, onClose }) => {
  const { 
    clientes, 
    equipamentos, 
    vendasBonificacoes, 
    atendimentos, 
    manutencoes, 
    escalaTecnica,
    updateCliente,
    deleteVendaBonificacao,
    isAdmin,
    notifyAdminOnlyRestriction
  } = useApp();

  const [activeTab, setActiveTab] = useState<'geral' | 'comercial' | 'equipamentos' | 'vendas' | 'atendimentos' | 'manutencao'>('geral');
  const [isEditing, setIsEditing] = useState(false);

  const client = clientes.find(c => c.id === clientId);

  const [editFormData, setEditFormData] = useState<Cliente | null>(null);

  if (!clientId || !client) return null;

  // Initialize edit form if switching to edit mode
  const handleStartEdit = () => {
    if (!isAdmin) {
      notifyAdminOnlyRestriction();
      return;
    }
    setEditFormData({ ...client });
    setIsEditing(true);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editFormData) return;
    const success = updateCliente(editFormData);
    if (success) {
      setIsEditing(false);
    }
  };

  // Client related data
  const clientEquipments = equipamentos.filter(e => e.clienteId === client.id);
  const clientSales = vendasBonificacoes.filter(v => v.clienteId === client.id);
  const clientAtendimentos = atendimentos.filter(a => a.clienteId === client.id);
  const clientManutencoes = manutencoes.filter(m => m.clienteId === client.id);
  const clientEscala = escalaTecnica.filter(e => e.clienteId === client.id);

  // Sales totals
  const totalVendasKg = clientSales.reduce((acc, curr) => acc + (curr.tipoOperacao === 'Venda' ? curr.quantidadeKg : 0), 0);
  const totalVendasRs = clientSales.reduce((acc, curr) => acc + (curr.tipoOperacao === 'Venda' ? curr.valorTotal : 0), 0);
  const totalBonificacoesKg = clientSales.reduce((acc, curr) => acc + (curr.tipoOperacao === 'Bonificação/Amostra' ? curr.quantidadeKg : 0), 0);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-2 sm:p-6 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-4xl w-full p-3.5 sm:p-6 text-slate-100 shadow-2xl my-4 sm:my-6 max-h-[92vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="flex items-start justify-between pb-3 sm:pb-4 border-b border-slate-800 shrink-0 gap-2">
          <div className="flex items-start gap-2.5 sm:gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-base sm:text-lg shrink-0 mt-0.5 border border-amber-500/30">
              <Store className="w-5 h-5 sm:w-7 sm:h-7" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h2 className="font-black text-base sm:text-xl text-white truncate max-w-[200px] sm:max-w-none">{client.nomeFantasia}</h2>
                <span className="font-mono text-[10px] sm:text-xs px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-amber-300 font-bold">
                  {client.codigoCadastro}
                </span>
                <span className={`text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  client.status === 'Ativo' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                  client.status === 'Em Prospecção' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                  'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                }`}>
                  {client.status}
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-400 mt-1 flex items-center gap-2 sm:gap-3 flex-wrap leading-tight">
                <span><strong>CNPJ:</strong> {client.cnpj}</span>
                <span className="hidden sm:inline">•</span>
                <span className="flex items-center gap-1 text-slate-300">
                  <MapPin className="w-3 h-3 text-amber-400 shrink-0" /> {client.cidade} - {client.uf}
                </span>
                <span className="hidden sm:inline">•</span>
                <span className="text-sky-300 font-semibold">{client.numeroRota || 'Sem Rota Definida'}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {!isEditing && (
              <button
                onClick={handleStartEdit}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold border transition-all cursor-pointer ${
                  isAdmin
                    ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 border-amber-400'
                    : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
                }`}
                title={isAdmin ? 'Editar cadastro do cliente' : 'Apenas Administrador pode editar informações'}
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{isAdmin ? 'Editar Cliente' : 'Alteração (Admin)'}</span>
                <span className="sm:hidden">{isAdmin ? 'Editar' : 'Admin'}</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1.5 sm:p-2 rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
        </div>

        {/* Quick KPI Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 py-3 border-b border-slate-800/80 bg-slate-950/40 -mx-4 sm:-mx-6 px-4 sm:px-6 my-2 shrink-0 text-xs">
          <div className="p-2 rounded-lg bg-slate-800/60 border border-slate-700/50">
            <span className="text-slate-400 text-[10px] block">Supervisor da Região</span>
            <span className="font-extrabold text-amber-300 text-xs truncate block">{client.nomeSupervisor || 'Não informado'}</span>
          </div>
          <div className="p-2 rounded-lg bg-slate-800/60 border border-slate-700/50">
            <span className="text-slate-400 text-[10px] block">Venda Diária Atual</span>
            <span className="font-extrabold text-emerald-400 text-xs truncate block">{client.vendaPaesDiaria || 'Não informada'}</span>
          </div>
          <div className="p-2 rounded-lg bg-slate-800/60 border border-slate-700/50">
            <span className="text-slate-400 text-[10px] block">Preço / Prazo</span>
            <span className="font-extrabold text-sky-300 text-xs truncate block">{client.precoNegociado || 'N/A'} ({client.prazoNegociado || 'À vista'})</span>
          </div>
          <div className="p-2 rounded-lg bg-slate-800/60 border border-slate-700/50">
            <span className="text-slate-400 text-[10px] block">Consultor Responsável</span>
            <span className="font-extrabold text-white text-xs truncate block">{client.consultorNome}</span>
          </div>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex space-x-2 border-b border-slate-800 pb-2 overflow-x-auto shrink-0 text-xs font-semibold">
          <button
            onClick={() => { setActiveTab('geral'); setIsEditing(false); }}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors ${
              activeTab === 'geral' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Store className="w-3.5 h-3.5" /> Informações do Cliente
          </button>
          <button
            onClick={() => { setActiveTab('comercial'); setIsEditing(false); }}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors ${
              activeTab === 'comercial' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" /> Dados Comerciais & Rota
          </button>
          <button
            onClick={() => { setActiveTab('equipamentos'); setIsEditing(false); }}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors ${
              activeTab === 'equipamentos' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Package className="w-3.5 h-3.5" /> Equipamentos ({clientEquipments.length})
          </button>
          <button
            onClick={() => { setActiveTab('vendas'); setIsEditing(false); }}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors ${
              activeTab === 'vendas' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" /> Vendas & Bonificações ({clientSales.length})
          </button>
          <button
            onClick={() => { setActiveTab('atendimentos'); setIsEditing(false); }}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors ${
              activeTab === 'atendimentos' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <ClipboardList className="w-3.5 h-3.5" /> Atendimentos ({clientAtendimentos.length})
          </button>
          <button
            onClick={() => { setActiveTab('manutencao'); setIsEditing(false); }}
            className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors ${
              activeTab === 'manutencao' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Wrench className="w-3.5 h-3.5" /> Manutenção & Escala ({clientManutencoes.length + clientEscala.length})
          </button>
        </div>

        {/* Tab Content Body */}
        <div className="flex-1 overflow-y-auto py-4 pr-1 text-xs space-y-4">
          
          {/* EDIT FORM (Admin Mode) */}
          {isEditing && editFormData && (
            <form onSubmit={handleSaveEdit} className="space-y-4 bg-slate-950 p-4 rounded-xl border border-amber-500/40">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-amber-300 font-bold">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" /> Editando Dados de {client.nomeFantasia} (Modo Administrador)
                </span>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="text-slate-400 hover:text-white"
                >
                  Cancelar Edição
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">Nome Fantasia</label>
                  <input
                    type="text"
                    value={editFormData.nomeFantasia}
                    onChange={(e) => setEditFormData({ ...editFormData, nomeFantasia: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Razão Social</label>
                  <input
                    type="text"
                    value={editFormData.razaoSocial}
                    onChange={(e) => setEditFormData({ ...editFormData, razaoSocial: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">Supervisor da Região</label>
                  <input
                    type="text"
                    value={editFormData.nomeSupervisor}
                    onChange={(e) => setEditFormData({ ...editFormData, nomeSupervisor: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Número / Nome da Rota</label>
                  <input
                    type="text"
                    value={editFormData.numeroRota}
                    onChange={(e) => setEditFormData({ ...editFormData, numeroRota: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Consultor Atendente</label>
                  <input
                    type="text"
                    value={editFormData.consultorNome}
                    onChange={(e) => setEditFormData({ ...editFormData, consultorNome: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">Venda de Pães Diária</label>
                  <input
                    type="text"
                    value={editFormData.vendaPaesDiaria}
                    onChange={(e) => setEditFormData({ ...editFormData, vendaPaesDiaria: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Estimativa de Vendas Diária</label>
                  <input
                    type="text"
                    value={editFormData.estimativaVendasDiaria}
                    onChange={(e) => setEditFormData({ ...editFormData, estimativaVendasDiaria: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Trabalha Com (Linhas/Produtos)</label>
                <input
                  type="text"
                  value={editFormData.trabalhaCom}
                  onChange={(e) => setEditFormData({ ...editFormData, trabalhaCom: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">Preço Negociado</label>
                  <input
                    type="text"
                    value={editFormData.precoNegociado}
                    onChange={(e) => setEditFormData({ ...editFormData, precoNegociado: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Prazo Negociado</label>
                  <input
                    type="text"
                    value={editFormData.prazoNegociado}
                    onChange={(e) => setEditFormData({ ...editFormData, prazoNegociado: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Retorno Comercial Boleto</label>
                  <input
                    type="text"
                    value={editFormData.retornoComercialBoleto}
                    onChange={(e) => setEditFormData({ ...editFormData, retornoComercialBoleto: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold hover:bg-amber-400"
                >
                  Salvar Dados Alterados
                </button>
              </div>
            </form>
          )}

          {/* TAB 1: INFORMACÕES DO CLIENTE */}
          {!isEditing && activeTab === 'geral' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/60 space-y-2">
                  <h4 className="font-bold text-amber-400 text-sm border-b border-slate-700/60 pb-1.5 flex items-center justify-between">
                    <span>Dados Cadastrais Principais</span>
                    <Store className="w-4 h-4 text-amber-400" />
                  </h4>
                  <p><strong>Razão Social:</strong> {client.razaoSocial || client.nomeFantasia}</p>
                  <p><strong>CNPJ:</strong> {client.cnpj}</p>
                  <p><strong>Data de Cadastro:</strong> {client.dataCadastro}</p>
                  <p><strong>Segmento:</strong> {client.tipoSegmento}</p>
                  <p><strong>Endereço:</strong> {client.endereco || 'Não informado'}</p>
                  <p><strong>Cidade/UF:</strong> {client.cidade} - {client.uf}</p>
                </div>

                <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/60 space-y-2">
                  <h4 className="font-bold text-amber-400 text-sm border-b border-slate-700/60 pb-1.5 flex items-center justify-between">
                    <span>Contatos e Atendimento</span>
                    <Phone className="w-4 h-4 text-amber-400" />
                  </h4>
                  <p className="flex items-center gap-1.5">
                    <UserCheck className="w-3.5 h-3.5 text-slate-400" />
                    <strong>Gerente/Contato:</strong> {client.contatoNome || 'Não informado'}
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-emerald-400" />
                    <strong>Telefone/WhatsApp:</strong> {client.telefone || 'Não informado'}
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-blue-400" />
                    <strong>E-mail Comercial:</strong> {client.email || 'Não informado'}
                  </p>
                  <p className="text-amber-300 font-semibold pt-1">
                    <strong>Consultor de Vendas:</strong> {client.consultorNome}
                  </p>
                </div>
              </div>

              {client.observacoes && (
                <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50">
                  <h4 className="font-bold text-slate-300 text-xs mb-1">Observações e Histórico</h4>
                  <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">{client.observacoes}</p>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: DADOS COMERCIAIS & ROTA */}
          {!isEditing && activeTab === 'comercial' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/60 space-y-2.5">
                  <h4 className="font-bold text-sky-400 text-sm border-b border-slate-700/60 pb-1.5 flex items-center justify-between">
                    <span>Supervisão & Logística</span>
                    <Truck className="w-4 h-4 text-sky-400" />
                  </h4>
                  <p><strong>Supervisor Responsável:</strong> <span className="text-amber-300 font-bold">{client.nomeSupervisor || 'Não definido'}</span></p>
                  <p><strong>Rota Atendida:</strong> <span className="text-sky-300 font-bold">{client.numeroRota || 'Não definida'}</span></p>
                  <p><strong>Cidade / Região:</strong> {client.cidade} - {client.uf}</p>
                  <p><strong>Consultor em Campo:</strong> {client.consultorNome}</p>
                </div>

                <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/60 space-y-2.5">
                  <h4 className="font-bold text-emerald-400 text-sm border-b border-slate-700/60 pb-1.5 flex items-center justify-between">
                    <span>Volumes de Venda de Pães</span>
                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                  </h4>
                  <p><strong>Venda Diária Atual:</strong> <span className="text-emerald-400 font-bold">{client.vendaPaesDiaria || 'Não informada'}</span></p>
                  <p><strong>Estimativa de Vendas Diária:</strong> <span className="text-amber-300 font-bold">{client.estimativaVendasDiaria || 'Não informada'}</span></p>
                  <p><strong>Trabalha Com:</strong> <span className="text-slate-200">{client.trabalhaCom || 'Produtos variados Marquespan'}</span></p>
                </div>
              </div>

              <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/60 space-y-3">
                <h4 className="font-bold text-amber-300 text-sm border-b border-slate-700/60 pb-1.5">
                  Condições Negociadas, Boleto & Bonificação
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <span className="text-slate-400 block text-[10px]">Preço Negociado</span>
                    <span className="font-bold text-white text-sm">{client.precoNegociado || 'R$ 11,80 / kg'}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Prazo Negociado</span>
                    <span className="font-bold text-emerald-400 text-sm">{client.prazoNegociado || '28 dias boleto'}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Retorno Comercial no Boleto</span>
                    <span className="font-bold text-purple-300 text-sm">{client.retornoComercialBoleto || 'Nenhum'}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-700/60 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <span className="text-slate-400 block text-[10px]">Equipamentos Instalados</span>
                    <span className="font-semibold text-slate-200">{client.equipamentos || 'Ver aba Equipamentos'}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Bonificação Acordada</span>
                    <span className="font-semibold text-amber-300">{client.bonificacao || 'Nenhuma bonificação recorrente'}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: EQUIPAMENTOS COMODATADOS */}
          {!isEditing && activeTab === 'equipamentos' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-slate-200">Equipamentos Instalados em Comodato</h4>
                <span className="text-slate-400 text-[11px]">{clientEquipments.length} equipamento(s) registrado(s)</span>
              </div>

              {clientEquipments.length === 0 ? (
                <p className="text-slate-400 italic text-center py-6">Nenhum equipamento em comodato registrado para este cliente.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {clientEquipments.map((eq) => (
                    <div key={eq.id} className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-amber-300">{eq.tipoEquipamento}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300 font-mono">
                          Nº {eq.numeroSerie}
                        </span>
                      </div>
                      <p className="text-slate-100 font-medium">{eq.modeloMarca}</p>
                      <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
                        <span>Instalado em: {eq.dataInstalacao}</span>
                        <span className={`font-semibold ${
                          eq.estadoConservacao === 'Novo' || eq.estadoConservacao === 'Ótimo' ? 'text-emerald-400' :
                          eq.estadoConservacao === 'Bom' ? 'text-blue-400' : 'text-rose-400'
                        }`}>
                          Estado: {eq.estadoConservacao}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: VENDAS E BONIFICACOES */}
          {!isEditing && activeTab === 'vendas' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-slate-200">Histórico de Pedidos e Amostras/Bonificações</h4>
              </div>

              {clientSales.length === 0 ? (
                <p className="text-slate-400 italic text-center py-6">Nenhuma venda ou bonificação registrada para este cliente.</p>
              ) : (
                <div className="space-y-2">
                  {clientSales.map((v) => (
                    <div 
                      key={v.id} 
                      className={`p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                        v.tipoOperacao === 'Venda' 
                          ? 'bg-slate-800/60 border-slate-700/80' 
                          : 'bg-purple-950/30 border-purple-800/50'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className={`font-bold px-2 py-0.5 rounded text-[10px] ${
                            v.tipoOperacao === 'Venda' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-purple-500/20 text-purple-300'
                          }`}>
                            {v.tipoOperacao}
                          </span>
                          <span className="font-semibold text-white">{v.produto}</span>
                        </div>
                        <p className="text-slate-400 text-[10px] mt-1">
                          Data: {v.data} • {v.quantidadeKg} kg ({v.quantidadeCaixas} caixas)
                          {v.justificativaBonificacao && (
                            <span className="text-purple-300 font-medium ml-2">
                              • Justificativa: {v.justificativaBonificacao}
                            </span>
                          )}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <div className="text-right">
                          <p className="font-bold text-emerald-400">
                            R$ {v.valorTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </p>
                          {v.autorizadoPor && (
                            <p className="text-[10px] text-slate-400">Autorizado: {v.autorizadoPor}</p>
                          )}
                        </div>

                        <button
                          onClick={() => {
                            if (window.confirm(`Tem certeza que deseja excluir este lançamento de ${v.tipoOperacao}?`)) {
                              deleteVendaBonificacao(v.id);
                            }
                          }}
                          className="p-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 transition-colors cursor-pointer text-xs font-bold flex items-center gap-1"
                          title="Excluir Registro (Apenas Administrador)"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 5: ATENDIMENTOS */}
          {!isEditing && activeTab === 'atendimentos' && (
            <div className="space-y-3">
              <h4 className="font-bold text-slate-200">Visitas Comerciais & Suporte Técnico</h4>

              {clientAtendimentos.length === 0 ? (
                <p className="text-slate-400 italic text-center py-6">Nenhum atendimento registrado para este cliente.</p>
              ) : (
                <div className="space-y-3">
                  {clientAtendimentos.map((a) => (
                    <div key={a.id} className="p-3 bg-slate-800/70 rounded-xl border border-slate-700/80 space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-amber-300">{a.tipo}</span>
                        <span className="text-slate-400 text-[10px]">{a.dataHora}</span>
                      </div>
                      <p className="text-slate-200 leading-relaxed">{a.descricao}</p>
                      {a.proximaAcao && (
                        <p className="text-emerald-400 text-[11px] font-medium pt-1">
                          ✓ Próxima ação: {a.proximaAcao}
                        </p>
                      )}
                      <p className="text-[10px] text-slate-400 pt-1">
                        Atendido por: {a.responsavelNome} ({a.responsavelCargo})
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 6: MANUTENÇÃO & ESCALA */}
          {!isEditing && activeTab === 'manutencao' && (
            <div className="space-y-4">
              <div>
                <h4 className="font-bold text-amber-400 mb-2">Agendamentos de Manutenção de Equipamento</h4>
                {clientManutencoes.length === 0 ? (
                  <p className="text-slate-400 italic">Nenhum chamado de manutenção para este cliente.</p>
                ) : (
                  <div className="space-y-2">
                    {clientManutencoes.map((m) => (
                      <div key={m.id} className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-white">{m.tipoEquipamento} - {m.tipoManutencao}</span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                            m.status === 'Concluído' ? 'bg-emerald-500/20 text-emerald-400' :
                            m.status === 'Agendado' ? 'bg-amber-500/20 text-amber-400' :
                            'bg-rose-500/20 text-rose-400'
                          }`}>
                            {m.status}
                          </span>
                        </div>
                        <p className="text-slate-300">{m.descricaoProblema}</p>
                        <p className="text-[10px] text-slate-400">
                          Data: {m.dataAgendada} às {m.horario} • Técnico: {m.tecnicoNome}
                        </p>
                        {m.observacoesTecnico && (
                          <p className="text-[11px] text-emerald-300 italic pt-1">
                            Obs Técnico: {m.observacoesTecnico}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-slate-800">
                <h4 className="font-bold text-purple-400 mb-2">Visitas Técnicas Agendadas na Escala Semanal</h4>
                {clientEscala.length === 0 ? (
                  <p className="text-slate-400 italic">Nenhuma visita técnica semanal na escala para este cliente.</p>
                ) : (
                  <div className="space-y-2">
                    {clientEscala.map((e) => (
                      <div key={e.id} className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-white">{e.diaSemana} ({e.horario})</span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-500/20 text-purple-300">
                            {e.status}
                          </span>
                        </div>
                        <p className="text-slate-300">{e.objetivoApoio}</p>
                        <p className="text-[10px] text-slate-400">Técnico escalado: {e.tecnicoNome} ({e.tecnicoCargo})</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-between shrink-0">
          <span className="text-slate-400 text-xs hidden sm:inline">
            Marquespan Alimentos • Sistema Comercial, Rotas e Assistência
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold ml-auto"
          >
            Fechar Visualização
          </button>
        </div>

      </div>
    </div>
  );
};
