import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Cliente } from '../../types';
import { 
  Map, 
  MapPin, 
  Store, 
  Users, 
  Flame, 
  Package, 
  ChevronRight, 
  Phone, 
  Calendar, 
  MessageSquare,
  Search,
  Building2,
  TrendingUp,
  ShieldCheck
} from 'lucide-react';

export const RoutesTab: React.FC = () => {
  const { 
    clientes, 
    equipamentos, 
    manutencoes, 
    setActiveTab, 
    setSelectedClientId, 
    searchTerm, 
    setSearchTerm 
  } = useApp();

  const [selectedRouteName, setSelectedRouteName] = useState<string | null>(null);

  // Group clients by route number/name
  const routeGroups = clientes.reduce<Record<string, Cliente[]>>((acc, client) => {
    const routeName = client.numeroRota || 'Rota Geral / Não Classificada';
    if (!acc[routeName]) {
      acc[routeName] = [];
    }
    acc[routeName].push(client);
    return acc;
  }, {});

  const routeNames = Object.keys(routeGroups).sort();

  // Filter routes based on search term
  const filteredRouteNames = routeNames.filter((routeName) => {
    const routeClients = routeGroups[routeName];
    const matchesRouteName = routeName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesClient = routeClients.some(
      (c) =>
        c.nomeFantasia.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.cidade.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.nomeSupervisor.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return matchesRouteName || matchesClient;
  });

  return (
    <div className="space-y-6">
      
      {/* Top Banner & Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-slate-100 shadow-xl">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center border border-sky-500/30">
                <Map className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-black tracking-tight text-white">Rotas Comerciais & Logística Marquespan</h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Agrupamento de clientes por rotas regionais, supervisão de vendas, controle de frotas e distribuição de pães congelados.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-sky-400 bg-sky-500/10 px-3 py-1.5 rounded-xl border border-sky-500/20">
              {routeNames.length} Rotas Ativas
            </span>
            <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-3 py-1.5 rounded-xl border border-amber-500/20">
              {clientes.length} Clientes Mapeados
            </span>
          </div>
        </div>
      </div>

      {/* Search Input Bar */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Pesquisar por número de rota, nome de supervisor, cidade ou cliente..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-900 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
        />
      </div>

      {/* Routes List */}
      <div className="space-y-6">
        {filteredRouteNames.map((routeName) => {
          const routeClients = routeGroups[routeName];
          const supervisorName = routeClients[0]?.nomeSupervisor || 'Supervisor Regional';
          const citiesOnRoute = Array.from(new Set(routeClients.map((c) => c.cidade))).join(', ');

          // Total equipment count on this route
          const routeClientIds = new Set(routeClients.map((c) => c.id));
          const equipmentCountOnRoute = equipamentos.filter((eq) => routeClientIds.has(eq.clienteId)).length;

          return (
            <div
              key={routeName}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl transition-all"
            >
              {/* Route Summary Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold font-mono px-3 py-1 rounded-lg bg-sky-500/20 text-sky-300 border border-sky-500/30">
                      {routeName}
                    </span>
                    <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-amber-400" /> {citiesOnRoute}
                    </span>
                  </div>

                  <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-300">
                    <div>
                      <span className="text-slate-500">Supervisor Responsável:</span>{' '}
                      <strong className="text-amber-300">{supervisorName}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500">Clientes Atendidos:</span>{' '}
                      <strong className="text-white">{routeClients.length} estabelecimentos</strong>
                    </div>
                    <div>
                      <span className="text-slate-500">Equipamentos Comodatados:</span>{' '}
                      <strong className="text-emerald-400">{equipmentCountOnRoute} máquinas</strong>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveTab('chat')}
                    className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-2 rounded-xl text-xs font-semibold border border-slate-700 transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Chat da Rota</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('escala')}
                    className="flex items-center gap-1.5 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 px-3 py-2 rounded-xl text-xs font-semibold border border-amber-500/30 transition-colors"
                  >
                    <Calendar className="w-3.5 h-3.5 text-amber-400" />
                    <span>Escalar Técnico</span>
                  </button>
                </div>
              </div>

              {/* Stores / Clients List on Route */}
              <div className="mt-4 flex flex-col gap-2.5">
                {routeClients.map((client) => {
                  const clientEquipment = equipamentos.filter((e) => e.clienteId === client.id);
                  return (
                    <div
                      key={client.id}
                      className="bg-slate-950/80 border border-slate-800 hover:border-amber-500/40 p-3.5 rounded-xl transition-all group w-full"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[10px] font-mono font-bold text-amber-300 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded">
                              {client.codigoCadastro}
                            </span>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-amber-400 font-bold border border-slate-700">
                              {client.tipoSegmento}
                            </span>
                            <span className="text-xs text-slate-400">
                              {client.cidade} - {client.endereco}
                            </span>
                          </div>

                          <h4 className="font-bold text-slate-100 text-sm sm:text-base group-hover:text-amber-300 transition-colors">
                            {client.nomeFantasia}
                          </h4>

                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-300 pt-0.5">
                            <span>Venda Diária: <strong className="text-amber-300">{client.vendaPaesDiaria}</strong></span>
                            <span>Trabalha com: <strong className="text-slate-200">{client.trabalhaCom}</strong></span>
                            <span>Preço / Prazo: <strong className="text-emerald-400">{client.precoNegociado} ({client.prazoNegociado})</strong></span>
                          </div>

                          {clientEquipment.length > 0 && (
                            <div className="text-[11px] text-slate-400 flex items-center gap-1 pt-0.5">
                              <Package className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                              <span className="truncate">
                                Equipamentos: {clientEquipment.map((e) => e.tipoEquipamento).join(', ')}
                              </span>
                            </div>
                          )}
                        </div>

                        <button
                          onClick={() => {
                            setSelectedClientId(client.id);
                            setActiveTab('clientes');
                          }}
                          className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center justify-center gap-1 transition-colors cursor-pointer shrink-0"
                        >
                          <span>Ficha Completa</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {filteredRouteNames.length === 0 && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400">
          <Map className="w-10 h-10 mx-auto text-slate-600 mb-2" />
          <p className="font-bold text-slate-300">Nenhuma rota encontrada para a busca.</p>
        </div>
      )}

    </div>
  );
};
