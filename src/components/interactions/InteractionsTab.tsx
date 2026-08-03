import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { InteractionType } from '../../types';
import { 
  ClipboardList, 
  Plus, 
  Search, 
  MapPin, 
  Calendar, 
  UserCheck, 
  X, 
  CheckCircle2, 
  Clock, 
  FileText,
  Filter,
  Trash2
} from 'lucide-react';

export const InteractionsTab: React.FC = () => {
  const { 
    atendimentos, 
    clientes, 
    equipe, 
    addAtendimento, 
    deleteAtendimento,
    selectedCityFilter, 
    setSelectedCityFilter,
    searchTerm,
    setSearchTerm,
    isAdmin
  } = useApp();

  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [typeFilter, setTypeFilter] = useState<string>('Todos');

  const [formData, setFormData] = useState({
    clienteId: clientes[0]?.id || '',
    clienteNome: clientes[0]?.nomeFantasia || '',
    cidade: clientes[0]?.cidade || 'Campinas',
    dataHora: new Date().toISOString().slice(0, 16).replace('T', ' '),
    responsavelNome: equipe[0]?.nome || 'Carlos Eduardo Santos',
    responsavelCargo: equipe[0]?.cargo || 'Consultor',
    tipo: 'Visita Comercial' as InteractionType,
    descricao: '',
    proximaAcao: '',
    status: 'Realizado' as 'Realizado' | 'Agendado' | 'Cancelado'
  });

  const handleClientChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = e.target.value;
    const found = clientes.find(c => c.id === selectedId);
    if (found) {
      setFormData(prev => ({
        ...prev,
        clienteId: selectedId,
        clienteNome: found.nomeFantasia,
        cidade: found.cidade
      }));
    }
  };

  const handleResponsavelChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = e.target.value;
    const found = equipe.find(m => m.id === selectedId);
    if (found) {
      setFormData(prev => ({
        ...prev,
        responsavelNome: found.nome,
        responsavelCargo: found.cargo
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.descricao) {
      alert('Por favor, descreva o atendimento realizado.');
      return;
    }
    addAtendimento(formData);
    setIsNewModalOpen(false);
    setFormData(prev => ({ ...prev, descricao: '', proximaAcao: '' }));
  };

  // Filters
  const filteredAtendimentos = atendimentos.filter(a => {
    const matchesSearch = 
      a.clienteNome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.descricao.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.cidade.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.responsavelNome.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCity = selectedCityFilter === 'Todas' || a.cidade === selectedCityFilter;
    const matchesType = typeFilter === 'Todos' || a.tipo === typeFilter;

    return matchesSearch && matchesCity && matchesType;
  });

  return (
    <div className="space-y-6">
      
      {/* Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-4 sm:p-6 rounded-2xl shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              <ClipboardList className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-black text-white">Histórico de Atendimentos & Visitas</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Registro detalhado de visitas comerciais, degustações, treinamentos de forneamento e suporte técnico
          </p>
        </div>

        <button
          onClick={() => setIsNewModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
        >
          <Plus className="w-5 h-5" /> Registrar Atendimento
        </button>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/80 border border-slate-800 p-3 rounded-xl text-xs">
        <div className="flex flex-wrap items-center gap-2 flex-1">
          <span className="flex items-center gap-1 text-slate-400 font-semibold pr-2 border-r border-slate-800">
            <Filter className="w-3.5 h-3.5 text-amber-400" /> Tipo de Atendimento:
          </span>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-200 focus:outline-none"
          >
            <option value="Todos">Todos os Tipos</option>
            <option value="Visita Comercial">Visita Comercial</option>
            <option value="Degustação e Teste">Degustação e Teste</option>
            <option value="Treinamento de Equipe">Treinamento de Equipe</option>
            <option value="Entrega de Pedido">Entrega de Pedido</option>
            <option value="Suporte Técnico">Suporte Técnico</option>
          </select>

          <select
            value={selectedCityFilter}
            onChange={(e) => setSelectedCityFilter(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-200 focus:outline-none"
          >
            <option value="Todas">Todas Cidades</option>
            {Array.from(new Set(clientes.map(c => c.cidade))).map(city => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>

        <div className="text-slate-400">
          Total de registros: <span className="font-bold text-white">{filteredAtendimentos.length}</span>
        </div>
      </div>

      {/* Interactions Feed */}
      {filteredAtendimentos.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400">
          <ClipboardList className="w-12 h-12 mx-auto text-slate-600 mb-3" />
          <p className="font-bold text-slate-300">Nenhum atendimento encontrado.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredAtendimentos.map((atd) => (
            <div
              key={atd.id}
              className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-4 sm:p-5 transition-all space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-extrabold text-base text-white">{atd.clienteNome}</span>
                  <span className="flex items-center gap-1 text-xs text-slate-400">
                    <MapPin className="w-3 h-3 text-amber-400" /> {atd.cidade}
                  </span>
                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                    atd.tipo === 'Visita Comercial' ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30' :
                    atd.tipo === 'Degustação e Teste' ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' :
                    atd.tipo === 'Treinamento de Equipe' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                    'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  }`}>
                    {atd.tipo}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-400 shrink-0">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>{atd.dataHora}</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20 text-[10px]">
                    {atd.status}
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-200 leading-relaxed whitespace-pre-wrap">
                {atd.descricao}
              </p>

              {atd.proximaAcao && (
                <div className="bg-emerald-950/30 border border-emerald-800/40 p-2.5 rounded-xl text-xs text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span><strong>Próxima ação:</strong> {atd.proximaAcao}</span>
                </div>
              )}

              <div className="text-[11px] text-slate-400 pt-2 border-t border-slate-800/60 flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <UserCheck className="w-3.5 h-3.5 text-amber-400" />
                  <span>Responsável: <strong className="text-white">{atd.responsavelNome}</strong> ({atd.responsavelCargo})</span>
                </div>

                <button
                  onClick={() => deleteAtendimento(atd.id)}
                  className="px-2.5 py-1 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 font-bold text-[11px] flex items-center gap-1 transition-colors cursor-pointer"
                  title="Excluir Atendimento (Apenas Administrador)"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Excluir Atendimento
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* New Attendance Modal */}
      {isNewModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full p-6 text-slate-100 shadow-2xl my-8">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <ClipboardList className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-lg text-white">Registrar Novo Atendimento</h3>
              </div>
              <button onClick={() => setIsNewModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Cliente Atendido *</label>
                <select
                  value={formData.clienteId}
                  onChange={handleClientChange}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                >
                  {clientes.map(c => (
                    <option key={c.id} value={c.id}>{c.nomeFantasia} - {c.cidade} ({c.codigoCadastro})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Data e Horário *</label>
                  <input
                    type="text"
                    value={formData.dataHora}
                    onChange={(e) => setFormData({ ...formData, dataHora: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Tipo de Atendimento *</label>
                  <select
                    value={formData.tipo}
                    onChange={(e) => setFormData({ ...formData, tipo: e.target.value as InteractionType })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                  >
                    <option value="Visita Comercial">Visita Comercial</option>
                    <option value="Degustação e Teste">Degustação e Teste de Assamento</option>
                    <option value="Treinamento de Equipe">Treinamento de Equipe de Padaria</option>
                    <option value="Entrega de Pedido">Entrega de Pedido</option>
                    <option value="Suporte Técnico">Suporte Técnico de Forno/Freezer</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Membro Responsável *</label>
                <select
                  value={equipe.find(m => m.nome === formData.responsavelNome)?.id || ''}
                  onChange={handleResponsavelChange}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                >
                  {equipe.map(m => (
                    <option key={m.id} value={m.id}>{m.nome} - {m.cargo}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Descrição / Histórico da Visita *</label>
                <textarea
                  rows={4}
                  placeholder="Informe os detalhes do atendimento, ajustes de forno, pães degustados, acordos comerciais..."
                  value={formData.descricao}
                  onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Próxima Ação / Compromisso</label>
                <input
                  type="text"
                  placeholder="Ex: Retornar telefone na sexta-feira para fechar pedido"
                  value={formData.proximaAcao}
                  onChange={(e) => setFormData({ ...formData, proximaAcao: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsNewModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 font-semibold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold flex items-center gap-1.5 shadow-lg shadow-amber-500/20"
                >
                  Salvar Atendimento
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
