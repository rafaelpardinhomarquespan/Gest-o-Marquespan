import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { EquipmentType } from '../../types';
import { 
  Package, 
  Plus, 
  Search, 
  MapPin, 
  Calendar, 
  Wrench, 
  Filter, 
  X, 
  Building2,
  CheckCircle2,
  AlertTriangle,
  Flame,
  Snowflake,
  Layers,
  Box,
  Trash2
} from 'lucide-react';

export const EquipmentTab: React.FC = () => {
  const { 
    equipamentos, 
    clientes, 
    addEquipamento, 
    deleteEquipamento,
    addManutencao, 
    equipe,
    selectedCityFilter, 
    setSelectedCityFilter,
    searchTerm,
    setSearchTerm,
    setActiveTab,
    isAdmin
  } = useApp();

  const [typeFilter, setTypeFilter] = useState<string>('Todos');
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    clienteId: clientes[0]?.id || '',
    clienteNome: clientes[0]?.nomeFantasia || '',
    cidade: clientes[0]?.cidade || 'Campinas',
    tipoEquipamento: 'Forno' as EquipmentType,
    modeloMarca: 'Forno Turbo 10 Esteiras Wictory',
    numeroSerie: `EQP-${Math.floor(10000 + Math.random() * 90000)}`,
    dataInstalacao: new Date().toISOString().split('T')[0],
    estadoConservacao: 'Novo' as 'Novo' | 'Ótimo' | 'Bom' | 'Necessita Manutenção' | 'Inoperante',
    quantidade: 1,
    observacoes: ''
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.modeloMarca || !formData.numeroSerie) {
      alert('Por favor, preencha o Modelo/Marca e o Número de Série.');
      return;
    }

    addEquipamento(formData);
    setIsNewModalOpen(false);
  };

  // Quick maintenance trigger from equipment list
  const triggerMaintenanceRequest = (eq: typeof equipamentos[0]) => {
    const maintTech = equipe.find(m => m.cargo === 'Técnico em Manutenção') || equipe[0];
    
    addManutencao({
      clienteId: eq.clienteId,
      clienteNome: eq.clienteNome,
      cidade: eq.cidade,
      equipamentoId: eq.id,
      tipoEquipamento: (['Forno', 'Freezer', 'Armário', 'Climatizadora', 'Mini Câmara', 'Moinho', 'Estante Aberta'].includes(eq.tipoEquipamento)
        ? eq.tipoEquipamento
        : 'Forno') as any,
      numeroSerie: eq.numeroSerie,
      tipoManutencao: 'Corretiva',
      dataAgendada: new Date().toISOString().split('T')[0],
      horario: '10:00',
      tecnicoId: maintTech ? maintTech.id : '',
      tecnicoNome: maintTech ? maintTech.nome : 'Ricardo Viana',
      descricaoProblema: `Chamado preventivo/corretivo gerado para equipamento ${eq.tipoEquipamento} (${eq.modeloMarca}) - Nº Série ${eq.numeroSerie}`,
      status: 'Agendado'
    });

    alert(`Solicitação de manutenção aberta com sucesso para o ${eq.tipoEquipamento} (${eq.clienteNome})!`);
    setActiveTab('manutencao');
  };

  // Required equipment categories check list (9 items total)
  const equipmentTypesList: EquipmentType[] = [
    'Forno',
    'Freezer',
    'Armário',
    'Climatizadora',
    'Mini Câmara',
    'Esteiras',
    'Formas Lisas',
    'Moinho',
    'Estante Aberta'
  ];

  // Filtering
  const filteredEquipments = equipamentos.filter(eq => {
    const matchesSearch = 
      eq.clienteNome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      eq.modeloMarca.toLowerCase().includes(searchTerm.toLowerCase()) ||
      eq.numeroSerie.toLowerCase().includes(searchTerm.toLowerCase()) ||
      eq.cidade.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCity = selectedCityFilter === 'Todas' || eq.cidade === selectedCityFilter;
    const matchesType = typeFilter === 'Todos' || eq.tipoEquipamento === typeFilter;

    return matchesSearch && matchesCity && matchesType;
  });

  return (
    <div className="space-y-6">
      
      {/* Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-4 sm:p-6 rounded-2xl shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              <Package className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-black text-white">Estoque de Equipamentos Comodatados</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Gestão do patrimônio cedido aos clientes: fornos, freezers, armários, climatizadoras, mini câmaras, esteiras, formas, moinhos e estantes
          </p>
        </div>

        <button
          onClick={() => setIsNewModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition-all cursor-pointer text-xs"
        >
          <Plus className="w-4 h-4" /> Cadastrar Comodato
        </button>
      </div>

      {/* Equipment Categories Grid - 3 por 3 (3 Colunas x 3 Linhas = 9 Botões) */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
        {equipmentTypesList.map((type) => {
          const count = equipamentos.filter(e => e.tipoEquipamento === type).length;
          const isSelected = typeFilter === type;
          return (
            <button
              key={type}
              onClick={() => setTypeFilter(isSelected ? 'Todos' : type)}
              className={`p-2.5 sm:p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                isSelected 
                  ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-md' 
                  : 'bg-slate-900/90 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-800/80'
              }`}
            >
              <span className="text-xs sm:text-sm font-semibold truncate block leading-tight">{type}</span>
              <span className={`text-xs sm:text-base font-black mt-1 ${isSelected ? 'text-slate-950' : 'text-amber-400'}`}>
                {count} un
              </span>
            </button>
          );
        })}
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/80 border border-slate-800 p-3 rounded-xl text-xs">
        <div className="flex flex-wrap items-center gap-2 flex-1">
          <span className="flex items-center gap-1 text-slate-400 font-semibold pr-2 border-r border-slate-800">
            <Filter className="w-3.5 h-3.5 text-amber-400" /> Categoria:
          </span>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-200 focus:outline-none"
          >
            <option value="Todos">Todas as Categorias</option>
            {equipmentTypesList.map(t => (
              <option key={t} value={t}>{t}</option>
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
          Total alocado: <span className="font-bold text-white">{filteredEquipments.length}</span> equipamento(s)
        </div>
      </div>

      {/* Equipment Horizontal List */}
      {filteredEquipments.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 sm:p-12 text-center text-slate-400">
          <Package className="w-10 h-10 sm:w-12 sm:h-12 mx-auto text-slate-600 mb-3" />
          <p className="font-bold text-slate-300 text-sm sm:text-base">Nenhum equipamento cadastrado para estes filtros.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filteredEquipments.map((eq) => (
            <div
              key={eq.id}
              className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl p-3.5 sm:p-4 shadow-md transition-all w-full"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                {/* Equipment Info */}
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-extrabold text-amber-300 text-xs sm:text-sm flex items-center gap-1">
                      {eq.tipoEquipamento === 'Forno' ? <Flame className="w-3.5 h-3.5 text-orange-400 shrink-0" /> :
                       eq.tipoEquipamento === 'Freezer' || eq.tipoEquipamento === 'Mini Câmara' ? <Snowflake className="w-3.5 h-3.5 text-blue-400 shrink-0" /> :
                       <Package className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                      {eq.tipoEquipamento}
                    </span>
                    <span className="font-mono text-[10px] sm:text-[11px] px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300">
                      Nº {eq.numeroSerie}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      eq.estadoConservacao === 'Novo' || eq.estadoConservacao === 'Ótimo' ? 'bg-emerald-500/20 text-emerald-400' :
                      eq.estadoConservacao === 'Bom' ? 'bg-blue-500/20 text-blue-400' : 'bg-rose-500/20 text-rose-400'
                    }`}>
                      {eq.estadoConservacao}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-bold text-white text-sm sm:text-base">{eq.modeloMarca}</h3>
                    <p className="text-xs text-amber-400 font-semibold mt-0.5 truncate">
                      Cliente: {eq.clienteNome} ({eq.cidade})
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400 pt-1">
                    <span>Instalado em: <strong className="text-slate-200">{eq.dataInstalacao}</strong></span>
                    {eq.observacoes && (
                      <span className="text-slate-400 italic truncate max-w-[280px]">
                        Obs: {eq.observacoes}
                      </span>
                    )}
                  </div>
                </div>

                {/* Maintenance & Delete Buttons */}
                <div className="pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800 shrink-0 flex items-center gap-2">
                  <button
                    onClick={() => triggerMaintenanceRequest(eq)}
                    className="w-full sm:w-auto px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer border border-slate-700"
                  >
                    <Wrench className="w-3.5 h-3.5 text-amber-400 shrink-0" /> Chamado de Manutenção
                  </button>

                  <button
                    onClick={() => deleteEquipamento(eq.id)}
                    className="px-2.5 py-2 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 font-bold text-xs flex items-center justify-center gap-1 transition-colors cursor-pointer"
                    title="Excluir Equipamento (Apenas Administrador)"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> <span className="hidden md:inline">Excluir</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* New Equipment Modal */}
      {isNewModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full p-6 text-slate-100 shadow-2xl my-8">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-lg text-white">Cadastrar Equipamento em Comodato</h3>
              </div>
              <button onClick={() => setIsNewModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Cliente Destino *</label>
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
                  <label className="block text-slate-300 font-medium mb-1">Tipo de Equipamento *</label>
                  <select
                    value={formData.tipoEquipamento}
                    onChange={(e) => setFormData({ ...formData, tipoEquipamento: e.target.value as EquipmentType })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                  >
                    {equipmentTypesList.map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Número de Série / Tombamento *</label>
                  <input
                    type="text"
                    value={formData.numeroSerie}
                    onChange={(e) => setFormData({ ...formData, numeroSerie: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 font-mono focus:border-amber-500 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Modelo e Marca *</label>
                <input
                  type="text"
                  placeholder="Ex: Forno Turbo 10 Esteiras Wictory / Freezer Gelopar 550L"
                  value={formData.modeloMarca}
                  onChange={(e) => setFormData({ ...formData, modeloMarca: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Data de Instalação *</label>
                  <input
                    type="date"
                    value={formData.dataInstalacao}
                    onChange={(e) => setFormData({ ...formData, dataInstalacao: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Estado de Conservação *</label>
                  <select
                    value={formData.estadoConservacao}
                    onChange={(e) => setFormData({ ...formData, estadoConservacao: e.target.value as any })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                  >
                    <option value="Novo">Novo</option>
                    <option value="Ótimo">Ótimo</option>
                    <option value="Bom">Bom</option>
                    <option value="Necessita Manutenção">Necessita Manutenção</option>
                    <option value="Inoperante">Inoperante</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Observações Técnicas do Equipamento</label>
                <textarea
                  rows={2}
                  placeholder="Voltagem (220V/380V), estado do termostato, quantidade de esteiras acompanhando..."
                  value={formData.observacoes}
                  onChange={(e) => setFormData({ ...formData, observacoes: e.target.value })}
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
                  Salvar Equipamento
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
