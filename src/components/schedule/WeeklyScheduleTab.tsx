import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DayOfWeek, EscalaTecnicaSemanal } from '../../types';
import { 
  Calendar, 
  Plus, 
  Search, 
  MapPin, 
  Clock, 
  UserCheck, 
  CheckCircle2, 
  Filter, 
  X, 
  Building2,
  ChefHat,
  Wrench,
  GraduationCap,
  Trash2
} from 'lucide-react';

export const WeeklyScheduleTab: React.FC = () => {
  const { 
    escalaTecnica, 
    clientes, 
    equipe, 
    addEscalaItem, 
    updateEscalaStatus, 
    deleteEscalaItem,
    selectedCityFilter, 
    setSelectedCityFilter,
    searchTerm,
    setSearchTerm 
  } = useApp();

  const [selectedDayFilter, setSelectedDayFilter] = useState<string>('Todos');
  const [selectedTechFilter, setSelectedTechFilter] = useState<string>('Todos');
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);

  // Filter technicians
  const technicians = equipe.filter(m => 
    m.cargo === 'Técnico em Panificação' || 
    m.cargo === 'Técnico Junior' || 
    m.cargo === 'Técnico em Manutenção'
  );

  const [formData, setFormData] = useState({
    tecnicoId: technicians[0]?.id || '',
    tecnicoNome: technicians[0]?.nome || 'Chef Mestre André Pires',
    tecnicoCargo: (technicians[0]?.cargo || 'Técnico em Panificação') as any,
    diaSemana: 'Segunda-feira' as DayOfWeek,
    data: new Date().toISOString().split('T')[0],
    clienteId: clientes[0]?.id || '',
    clienteNome: clientes[0]?.nomeFantasia || '',
    cidade: clientes[0]?.cidade || 'Campinas',
    horario: '08:30 - 11:30',
    objetivoApoio: 'Treinamento de Forneamento e Teste de Pão Congelado',
    status: 'Confirmado' as 'Confirmado' | 'Realizado' | 'Em Trânsito' | 'Reagendado' | 'Pendente'
  });

  const handleTechChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = e.target.value;
    const found = equipe.find(m => m.id === selectedId);
    if (found) {
      setFormData(prev => ({
        ...prev,
        tecnicoId: selectedId,
        tecnicoNome: found.nome,
        tecnicoCargo: found.cargo as any
      }));
    }
  };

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.objetivoApoio) {
      alert('Por favor, descreva o objetivo do apoio técnico.');
      return;
    }

    addEscalaItem(formData);
    setIsNewModalOpen(false);
  };

  const daysList: DayOfWeek[] = [
    'Segunda-feira',
    'Terça-feira',
    'Quarta-feira',
    'Quinta-feira',
    'Sexta-feira',
    'Sábado'
  ];

  // Filtering
  const filteredEscala = escalaTecnica.filter(e => {
    const matchesSearch = 
      e.clienteNome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.cidade.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.tecnicoNome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.objetivoApoio.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCity = selectedCityFilter === 'Todas' || e.cidade === selectedCityFilter;
    const matchesDay = selectedDayFilter === 'Todos' || e.diaSemana === selectedDayFilter;
    const matchesTech = selectedTechFilter === 'Todos' || e.tecnicoId === selectedTechFilter;

    return matchesSearch && matchesCity && matchesDay && matchesTech;
  });

  return (
    <div className="space-y-6">
      
      {/* Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-4 sm:p-6 rounded-2xl shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              <Calendar className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-black text-white">Escala Técnica Semanal para Clientes</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Cronograma semanal de suporte presencial: nome do mercado, cidade, horário e técnico escalado
          </p>
        </div>

        <button
          onClick={() => setIsNewModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition-all cursor-pointer text-xs"
        >
          <Plus className="w-4 h-4" /> Inserir Agendamento Semanal
        </button>
      </div>

      {/* Days of Week Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
        <button
          onClick={() => setSelectedDayFilter('Todos')}
          className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
            selectedDayFilter === 'Todos'
              ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-md'
              : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
          }`}
        >
          <span className="text-xs font-bold">Semana Toda</span>
          <span className={`text-sm font-black mt-1 ${selectedDayFilter === 'Todos' ? 'text-slate-950' : 'text-amber-400'}`}>
            {escalaTecnica.length} visitas
          </span>
        </button>

        {daysList.map((day) => {
          const count = escalaTecnica.filter(e => e.diaSemana === day).length;
          const isSelected = selectedDayFilter === day;
          return (
            <button
              key={day}
              onClick={() => setSelectedDayFilter(day)}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-md'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
              }`}
            >
              <span className="text-xs font-bold truncate">{day.replace('-feira', '')}</span>
              <span className={`text-sm font-black mt-1 ${isSelected ? 'text-slate-950' : 'text-amber-400'}`}>
                {count} visita(s)
              </span>
            </button>
          );
        })}
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/80 border border-slate-800 p-3 rounded-xl text-xs">
        <div className="flex flex-wrap items-center gap-2 flex-1">
          <span className="flex items-center gap-1 text-slate-400 font-semibold pr-2 border-r border-slate-800">
            <Filter className="w-3.5 h-3.5 text-amber-400" /> Filtrar Técnico:
          </span>

          <select
            value={selectedTechFilter}
            onChange={(e) => setSelectedTechFilter(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-200 focus:outline-none"
          >
            <option value="Todos">Todos os Técnicos</option>
            {technicians.map(t => (
              <option key={t.id} value={t.id}>{t.nome} ({t.cargo})</option>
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
          Agendamentos na lista: <span className="font-bold text-white">{filteredEscala.length}</span>
        </div>
      </div>

      {/* Weekly Schedule Grid */}
      {filteredEscala.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400">
          <Calendar className="w-12 h-12 mx-auto text-slate-600 mb-3" />
          <p className="font-bold text-slate-300">Nenhum agendamento técnico para o dia/filtro selecionado.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredEscala.map((item) => (
            <div
              key={item.id}
              className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-4 sm:p-5 space-y-3 shadow-md transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono text-xs px-2.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-amber-300 font-bold">
                    {item.diaSemana}
                  </span>
                  <span className="font-extrabold text-base text-white">{item.clienteNome}</span>
                  <span className="flex items-center gap-1 text-xs text-slate-400">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" /> Mercado em {item.cidade}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-slate-950 border border-slate-800 text-amber-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> Horário: {item.horario}
                  </span>
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                    item.status === 'Realizado' ? 'bg-emerald-500/20 text-emerald-400' :
                    item.status === 'Confirmado' ? 'bg-amber-500/20 text-amber-300' :
                    'bg-slate-800 text-slate-400'
                  }`}>
                    {item.status}
                  </span>
                </div>
              </div>

              <div className="text-xs text-slate-200 space-y-1">
                <p className="font-semibold text-slate-100">
                  Apoio / Objetivo Técnico: <span className="font-normal text-slate-300">{item.objetivoApoio}</span>
                </p>
                <p className="text-[11px] text-slate-400">Data Prevista: {item.data}</p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-800 text-xs">
                <div className="flex items-center gap-2">
                  {item.tecnicoCargo === 'Técnico em Panificação' ? <ChefHat className="w-4 h-4 text-purple-400" /> :
                   item.tecnicoCargo === 'Técnico em Manutenção' ? <Wrench className="w-4 h-4 text-orange-400" /> :
                   <GraduationCap className="w-4 h-4 text-blue-400" />}
                  <span>
                    Técnico Escalado: <strong className="text-white">{item.tecnicoNome}</strong> ({item.tecnicoCargo})
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {item.status !== 'Realizado' && (
                    <button
                      onClick={() => updateEscalaStatus(item.id, 'Realizado')}
                      className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> Confirmar Realizado
                    </button>
                  )}

                  <button
                    onClick={() => {
                      if (window.confirm('Deseja remover este agendamento da escala semanal?')) {
                        deleteEscalaItem(item.id);
                      }
                    }}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-950/50 hover:text-rose-400 text-slate-400 transition-colors"
                    title="Excluir da escala"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* New Weekly Schedule Modal */}
      {isNewModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full p-6 text-slate-100 shadow-2xl my-8">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-lg text-white">Inserir Agendamento Técnico Semanal</h3>
              </div>
              <button onClick={() => setIsNewModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Técnico Escalado *</label>
                <select
                  value={formData.tecnicoId}
                  onChange={handleTechChange}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                >
                  {technicians.map(t => (
                    <option key={t.id} value={t.id}>{t.nome} - {t.cargo}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Mercado / Cliente *</label>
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

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Dia da Semana *</label>
                  <select
                    value={formData.diaSemana}
                    onChange={(e) => setFormData({ ...formData, diaSemana: e.target.value as DayOfWeek })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                  >
                    {daysList.map(day => (
                      <option key={day} value={day}>{day}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Data Específica *</label>
                  <input
                    type="date"
                    value={formData.data}
                    onChange={(e) => setFormData({ ...formData, data: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Horário Previsto *</label>
                  <input
                    type="text"
                    placeholder="Ex: 08:30 - 11:30"
                    value={formData.horario}
                    onChange={(e) => setFormData({ ...formData, horario: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Objetivo do Apoio Técnico no Cliente *</label>
                <textarea
                  rows={3}
                  placeholder="Treinamento de forneamento, regulagem de temperatura e umidade, teste de pão de queijo, etc."
                  value={formData.objetivoApoio}
                  onChange={(e) => setFormData({ ...formData, objetivoApoio: e.target.value })}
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
                  Confirmar Agendamento na Escala
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
