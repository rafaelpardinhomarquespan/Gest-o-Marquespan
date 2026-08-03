import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MaintenanceEquipmentType, MaintenanceType, MaintenanceStatus } from '../../types';
import { 
  Wrench, 
  Plus, 
  Search, 
  MapPin, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  X, 
  UserCheck, 
  Filter,
  Flame,
  Snowflake,
  Package,
  Trash2
} from 'lucide-react';

export const MaintenanceTab: React.FC = () => {
  const { 
    manutencoes, 
    clientes, 
    equipamentos, 
    equipe, 
    addManutencao, 
    updateStatusManutencao,
    deleteManutencao,
    selectedCityFilter, 
    setSelectedCityFilter,
    searchTerm,
    setSearchTerm,
    isAdmin 
  } = useApp();

  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>('Todos');
  const [equipmentTypeFilter, setEquipmentTypeFilter] = useState<string>('Todos');
  const [updatingTicketId, setUpdatingTicketId] = useState<string | null>(null);
  const [techNoteInput, setTechNoteInput] = useState<string>('');

  const maintTechs = equipe.filter(m => m.cargo === 'Técnico em Manutenção' || m.cargo === 'Técnico Junior');

  const [formData, setFormData] = useState({
    clienteId: clientes[0]?.id || '',
    clienteNome: clientes[0]?.nomeFantasia || '',
    cidade: clientes[0]?.cidade || 'Campinas',
    equipamentoId: '',
    tipoEquipamento: 'Forno' as MaintenanceEquipmentType,
    numeroSerie: '',
    tipoManutencao: 'Preventiva' as MaintenanceType,
    dataAgendada: new Date().toISOString().split('T')[0],
    horario: '09:00',
    tecnicoId: maintTechs[0]?.id || '',
    tecnicoNome: maintTechs[0]?.nome || 'Ricardo Viana',
    descricaoProblema: '',
    status: 'Agendado' as MaintenanceStatus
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

  const handleTechChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = e.target.value;
    const found = equipe.find(m => m.id === selectedId);
    if (found) {
      setFormData(prev => ({
        ...prev,
        tecnicoId: selectedId,
        tecnicoNome: found.nome
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.descricaoProblema) {
      alert('Por favor, informe a descrição da manutenção ou problema.');
      return;
    }

    addManutencao(formData);
    setIsNewModalOpen(false);
    setFormData(prev => ({ ...prev, descricaoProblema: '' }));
  };

  const requiredEquipmentList: MaintenanceEquipmentType[] = [
    'Forno',
    'Freezer',
    'Armário',
    'Climatizadora',
    'Mini Câmara',
    'Estante Aberta'
  ];

  // Filtering
  const filteredManutencoes = manutencoes.filter(m => {
    const matchesSearch = 
      m.clienteNome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.cidade.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.tecnicoNome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.descricaoProblema.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCity = selectedCityFilter === 'Todas' || m.cidade === selectedCityFilter;
    const matchesStatus = statusFilter === 'Todos' || m.status === statusFilter;
    const matchesEqType = equipmentTypeFilter === 'Todos' || m.tipoEquipamento === equipmentTypeFilter;

    return matchesSearch && matchesCity && matchesStatus && matchesEqType;
  });

  return (
    <div className="space-y-6">
      
      {/* Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-4 sm:p-6 rounded-2xl shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              <Wrench className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-black text-white">Agendamento de Manutenção de Equipamentos</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Controle de chamados e assistência técnica para: Forno, Freezer, Armário, Climatizadora, Mini Câmara e Estante Aberta
          </p>
        </div>

        <button
          onClick={() => setIsNewModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition-all cursor-pointer text-xs"
        >
          <Plus className="w-4 h-4" /> Agendar Manutenção
        </button>
      </div>

      {/* Required Equipment Types Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
        {requiredEquipmentList.map((eqType) => {
          const count = manutencoes.filter(m => m.tipoEquipamento === eqType).length;
          const isSelected = equipmentTypeFilter === eqType;
          return (
            <button
              key={eqType}
              onClick={() => setEquipmentTypeFilter(isSelected ? 'Todos' : eqType)}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-md'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold">{eqType}</span>
                {eqType === 'Forno' ? <Flame className="w-3.5 h-3.5 text-orange-400" /> :
                 eqType === 'Freezer' || eqType === 'Mini Câmara' ? <Snowflake className="w-3.5 h-3.5 text-blue-400" /> :
                 <Package className="w-3.5 h-3.5 text-amber-400" />}
              </div>
              <span className={`text-sm font-black mt-1 ${isSelected ? 'text-slate-950' : 'text-amber-400'}`}>
                {count} chamado(s)
              </span>
            </button>
          );
        })}
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/80 border border-slate-800 p-3 rounded-xl text-xs">
        <div className="flex flex-wrap items-center gap-2 flex-1">
          <span className="flex items-center gap-1 text-slate-400 font-semibold pr-2 border-r border-slate-800">
            <Filter className="w-3.5 h-3.5 text-amber-400" /> Status:
          </span>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-200 focus:outline-none"
          >
            <option value="Todos">Todos os Status</option>
            <option value="Agendado">Agendado</option>
            <option value="Em Atendimento">Em Atendimento</option>
            <option value="Peça Pendente">Peça Pendente</option>
            <option value="Concluído">Concluído</option>
            <option value="Cancelado">Cancelado</option>
          </select>

          <select
            value={equipmentTypeFilter}
            onChange={(e) => setEquipmentTypeFilter(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-200 focus:outline-none"
          >
            <option value="Todos">Todos Equipamentos</option>
            {requiredEquipmentList.map(eq => (
              <option key={eq} value={eq}>{eq}</option>
            ))}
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
          Chamados encontrados: <span className="font-bold text-white">{filteredManutencoes.length}</span>
        </div>
      </div>

      {/* Tickets List */}
      {filteredManutencoes.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400">
          <Wrench className="w-12 h-12 mx-auto text-slate-600 mb-3" />
          <p className="font-bold text-slate-300">Nenhum agendamento de manutenção encontrado.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredManutencoes.map((m) => (
            <div
              key={m.id}
              className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-4 sm:p-5 space-y-3 transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-extrabold text-base text-white">{m.clienteNome}</span>
                  <span className="flex items-center gap-1 text-xs text-slate-400">
                    <MapPin className="w-3 h-3 text-amber-400" /> {m.cidade}
                  </span>
                  <span className="font-extrabold text-amber-300 text-xs px-2.5 py-0.5 rounded bg-slate-800 border border-slate-700">
                    Equipamento: {m.tipoEquipamento}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-amber-400" /> {m.dataAgendada} às {m.horario}
                  </span>
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                    m.status === 'Concluído' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                    m.status === 'Agendado' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                    m.status === 'Em Atendimento' ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30' :
                    'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                  }`}>
                    {m.status}
                  </span>
                </div>
              </div>

              <div className="text-xs text-slate-200 space-y-1">
                <p><strong>Tipo de Manutenção:</strong> {m.tipoManutencao}</p>
                <p><strong>Descrição do Problema / Serviço:</strong> {m.descricaoProblema}</p>
                {m.numeroSerie && (
                  <p className="text-slate-400 font-mono text-[11px]">Nº de Série: {m.numeroSerie}</p>
                )}
                {m.observacoesTecnico && (
                  <div className="bg-emerald-950/40 border border-emerald-800/40 p-2.5 rounded-xl text-emerald-300 text-[11px] mt-2">
                    ✓ <strong>Laudo / Obs do Técnico:</strong> {m.observacoesTecnico}
                  </div>
                )}
              </div>

              {/* Status Update Control */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-800 text-xs">
                <div className="flex items-center gap-2 text-slate-400">
                  <UserCheck className="w-3.5 h-3.5 text-amber-400" />
                  <span>Técnico Responsável: <strong className="text-white">{m.tecnicoNome}</strong></span>
                </div>

                <div className="flex items-center gap-2">
                  {m.status !== 'Concluído' && (
                    <button
                      onClick={() => {
                        setUpdatingTicketId(m.id);
                        setTechNoteInput(m.observacoesTecnico || '');
                      }}
                      className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> Atualizar / Concluir
                    </button>
                  )}

                  <button
                    onClick={() => deleteManutencao(m.id)}
                    className="px-3 py-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 font-bold text-xs flex items-center gap-1 transition-colors cursor-pointer"
                    title="Excluir Chamado (Apenas Administrador)"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Excluir
                  </button>
                </div>
              </div>

              {/* Update Status Inline Prompt */}
              {updatingTicketId === m.id && (
                <div className="bg-slate-800/90 p-3 rounded-xl border border-slate-700 space-y-2 mt-2">
                  <h4 className="font-bold text-amber-300 text-xs">Atualizar Status do Chamado</h4>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        updateStatusManutencao(m.id, 'Concluído', techNoteInput);
                        setUpdatingTicketId(null);
                      }}
                      className="px-3 py-1 rounded bg-emerald-500 text-slate-950 font-bold text-xs"
                    >
                      Marcar Concluído
                    </button>
                    <button
                      onClick={() => {
                        updateStatusManutencao(m.id, 'Peça Pendente', techNoteInput);
                        setUpdatingTicketId(null);
                      }}
                      className="px-3 py-1 rounded bg-amber-500 text-slate-950 font-bold text-xs"
                    >
                      Peça Pendente
                    </button>
                    <button
                      onClick={() => setUpdatingTicketId(null)}
                      className="px-3 py-1 rounded bg-slate-700 text-slate-200 text-xs"
                    >
                      Cancelar
                    </button>
                  </div>
                  <input
                    type="text"
                    placeholder="Parecer técnico / Peças substituídas..."
                    value={techNoteInput}
                    onChange={(e) => setTechNoteInput(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-white"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* New Maintenance Schedule Modal */}
      {isNewModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full p-6 text-slate-100 shadow-2xl my-8">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Wrench className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-lg text-white">Agendar Manutenção de Equipamento</h3>
              </div>
              <button onClick={() => setIsNewModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Cliente *</label>
                <select
                  value={formData.clienteId}
                  onChange={handleClientChange}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                >
                  {clientes.map(c => (
                    <option key={c.id} value={c.id}>{c.nomeFantasia} ({c.cidade})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Equipamento para Manutenção *</label>
                  <select
                    value={formData.tipoEquipamento}
                    onChange={(e) => setFormData({ ...formData, tipoEquipamento: e.target.value as MaintenanceEquipmentType })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                  >
                    {requiredEquipmentList.map(eq => (
                      <option key={eq} value={eq}>{eq}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Tipo de Manutenção *</label>
                  <select
                    value={formData.tipoManutencao}
                    onChange={(e) => setFormData({ ...formData, tipoManutencao: e.target.value as MaintenanceType })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                  >
                    <option value="Preventiva">Preventiva</option>
                    <option value="Corretiva">Corretiva</option>
                    <option value="Calibração/Ajuste">Calibração / Ajuste</option>
                    <option value="Emergencial">Emergencial</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Data Agendada *</label>
                  <input
                    type="date"
                    value={formData.dataAgendada}
                    onChange={(e) => setFormData({ ...formData, dataAgendada: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Horário Previsto *</label>
                  <input
                    type="time"
                    value={formData.horario}
                    onChange={(e) => setFormData({ ...formData, horario: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Técnico em Manutenção Responsável *</label>
                <select
                  value={formData.tecnicoId}
                  onChange={handleTechChange}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                >
                  {equipe.map(m => (
                    <option key={m.id} value={m.id}>{m.nome} ({m.cargo})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Descrição do Problema / Chamado *</label>
                <textarea
                  rows={3}
                  placeholder="Relate os sintomas do equipamento (ex: forno não atinge temperatura, vazamento em climatizadora...)"
                  value={formData.descricaoProblema}
                  onChange={(e) => setFormData({ ...formData, descricaoProblema: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                  required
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
                  Confirmar Agendamento
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
