import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Cliente, SegmentType } from '../../types';
import { NewClientModal } from './NewClientModal';
import { ClientDetailModal } from './ClientDetailModal';
import { 
  Store, 
  Plus, 
  Search, 
  MapPin, 
  Calendar, 
  UserCheck, 
  Phone, 
  Eye, 
  Trash2, 
  Package, 
  Filter,
  CheckCircle2,
  Clock
} from 'lucide-react';

export const ClientsTab: React.FC = () => {
  const { 
    clientes, 
    equipamentos, 
    deleteCliente, 
    searchTerm, 
    setSearchTerm, 
    selectedCityFilter, 
    setSelectedCityFilter,
    selectedClientId,
    setSelectedClientId
  } = useApp();

  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [segmentFilter, setSegmentFilter] = useState<string>('Todos');

  // Filter clients based on search term, city filter, and segment filter
  const filteredClientes = clientes.filter((client) => {
    const matchesSearch = 
      client.nomeFantasia.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.razaoSocial.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.cnpj.includes(searchTerm) ||
      client.codigoCadastro.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.cidade.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.consultorNome.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCity = selectedCityFilter === 'Todas' || client.cidade === selectedCityFilter;
    const matchesSegment = segmentFilter === 'Todos' || client.tipoSegmento === segmentFilter;

    return matchesSearch && matchesCity && matchesSegment;
  });

  const cities = Array.from(new Set(clientes.map(c => c.cidade))).sort();

  return (
    <div className="space-y-6">
      
      {/* Top Banner & Action Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900 border border-slate-800 p-3.5 sm:p-5 rounded-2xl shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold shrink-0">
              <Store className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <h2 className="text-base sm:text-xl font-black text-white tracking-tight">
              Lista de Clientes Cadastrados
            </h2>
          </div>
          <p className="text-[11px] sm:text-xs text-slate-400 mt-1 leading-normal">
            Supermercados, panificadoras, conveniências e comércios com fornos e pães congelados
          </p>
        </div>

        <button
          onClick={() => setIsNewModalOpen(true)}
          className="w-full sm:w-auto px-4 py-2 sm:py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-lg shadow-amber-500/20 transition-all cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4 stroke-[3]" /> Novo Cliente
        </button>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 bg-slate-900/80 border border-slate-800 p-2.5 sm:p-3 rounded-xl text-xs">
        <div className="flex flex-wrap items-center gap-2 flex-1 min-w-0">
          <div className="flex items-center gap-1 text-slate-400 font-semibold pr-2 border-r border-slate-800 text-[11px] shrink-0">
            <Filter className="w-3.5 h-3.5 text-amber-400" /> Filtros:
          </div>

          {/* Segment Filter */}
          <select
            value={segmentFilter}
            onChange={(e) => setSegmentFilter(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1 text-slate-200 text-[11px] sm:text-xs focus:outline-none focus:border-amber-500 flex-1 sm:flex-none min-w-[120px] max-w-full truncate"
          >
            <option value="Todos">Todos os Segmentos</option>
            <option value="Supermercado">Supermercados</option>
            <option value="Panificadora">Panificadoras</option>
            <option value="Conveniência de Posto">Conveniências de Posto</option>
            <option value="Restaurante/Lanchonete">Restaurantes / Lanchonetes</option>
            <option value="Outro">Outros</option>
          </select>

          {/* City Filter */}
          <select
            value={selectedCityFilter}
            onChange={(e) => setSelectedCityFilter(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1 text-slate-200 text-[11px] sm:text-xs focus:outline-none focus:border-amber-500 flex-1 sm:flex-none min-w-[120px] max-w-full truncate"
          >
            <option value="Todas">Todas as Cidades ({cities.length})</option>
            {cities.map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>

          {(searchTerm || selectedCityFilter !== 'Todas' || segmentFilter !== 'Todos') && (
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCityFilter('Todas');
                setSegmentFilter('Todos');
              }}
              className="text-amber-400 hover:underline font-semibold text-[10px] sm:text-[11px] ml-auto sm:ml-1"
            >
              Limpar Filtros
            </button>
          )}
        </div>

        <div className="text-slate-400 font-medium text-[10px] sm:text-xs shrink-0">
          Exibindo <span className="text-white font-bold">{filteredClientes.length}</span> de {clientes.length}
        </div>
      </div>

      {/* Clients Cards Horizontal List */}
      {filteredClientes.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 sm:p-12 text-center text-slate-400">
          <Store className="w-10 h-10 sm:w-12 sm:h-12 mx-auto text-slate-600 mb-3" />
          <p className="font-bold text-slate-300 text-sm sm:text-base">Nenhum cliente encontrado.</p>
          <p className="text-xs mt-1">Tente ajustar os termos da busca ou os filtros de cidade e segmento.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filteredClientes.map((client) => {
            const clientEqCount = equipamentos.filter(e => e.clienteId === client.id).length;

            return (
              <div
                key={client.id}
                className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl p-3.5 sm:p-4 transition-all hover:shadow-xl group w-full"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  {/* Main Information */}
                  <div className="min-w-0 flex-1 space-y-2">
                    {/* Badges & Code Row */}
                    <div className="flex items-center gap-2 flex-wrap text-xs">
                      <span className="font-mono text-xs font-extrabold px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-amber-300 shrink-0">
                        {client.codigoCadastro}
                      </span>
                      <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full shrink-0 ${
                        client.status === 'Ativo' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                        client.status === 'Em Prospecção' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                        'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                      }`}>
                        {client.status}
                      </span>
                      <span className="text-xs font-medium px-2 py-0.5 rounded-md bg-slate-950 text-slate-300 border border-slate-800">
                        {client.tipoSegmento}
                      </span>
                      {client.numeroRota && (
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-sky-950/60 text-sky-300 border border-sky-800/60">
                          {client.numeroRota}
                        </span>
                      )}
                    </div>

                    {/* Client Name & Corporate Name */}
                    <div>
                      <h3 className="font-extrabold text-sm sm:text-base text-white group-hover:text-amber-300 transition-colors leading-snug">
                        {client.nomeFantasia}
                      </h3>
                      {client.razaoSocial && client.razaoSocial !== client.nomeFantasia && (
                        <p className="text-xs text-slate-400 truncate mt-0.5">
                          {client.razaoSocial}
                        </p>
                      )}
                    </div>

                    {/* Metadata Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-300 pt-1">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span className="truncate">{client.cidade} - {client.uf}</span>
                      </div>
                      <div className="flex items-center gap-1.5 min-w-0">
                        <UserCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span className="truncate"><strong className="text-slate-400">Consultor:</strong> {client.consultorNome}</span>
                      </div>
                      <div className="flex items-center gap-1.5 min-w-0 text-slate-400">
                        <span className="font-mono truncate">CNPJ: {client.cnpj}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Comodato & Action Buttons */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800/80 shrink-0">
                    <div className="flex items-center gap-1.5 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800 text-xs">
                      <Package className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span className="text-slate-400 font-medium">Comodato:</span>
                      <span className="font-bold text-white">{clientEqCount} item(ns)</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedClientId(client.id)}
                        className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer border border-slate-700/60"
                      >
                        <Eye className="w-3.5 h-3.5" /> Detalhes
                      </button>

                      <button
                        onClick={() => {
                          if (window.confirm(`Deseja remover o cliente ${client.nomeFantasia}?`)) {
                            deleteCliente(client.id);
                          }
                        }}
                        className="p-1.5 rounded-xl bg-slate-800/80 hover:bg-rose-950/50 hover:text-rose-400 text-slate-400 border border-slate-700/60 transition-colors cursor-pointer"
                        title="Excluir Cliente"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modals */}
      <NewClientModal
        isOpen={isNewModalOpen}
        onClose={() => setIsNewModalOpen(false)}
      />

      <ClientDetailModal
        clientId={selectedClientId}
        onClose={() => setSelectedClientId(null)}
      />

    </div>
  );
};
