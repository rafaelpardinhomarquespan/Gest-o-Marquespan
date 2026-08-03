import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Store, 
  Map, 
  ShoppingBag, 
  BarChart3, 
  Package, 
  Wrench, 
  Briefcase, 
  Calendar, 
  MessageSquare, 
  FolderGit2,
  Headphones,
  X,
  Search,
  ChevronRight,
  Menu,
  Sparkles,
  Layers
} from 'lucide-react';

export const Navigation: React.FC = () => {
  const { 
    activeTab, 
    setActiveTab,
    isDrawerOpen,
    setIsDrawerOpen,
    clientes,
    equipamentos,
    manutencoes,
    escalaTecnica,
    equipe,
    produtos,
    chatMessages,
    driveFolders,
    atendimentos
  } = useApp();

  const [tabFilterTerm, setTabFilterTerm] = useState('');

  // Pending maintenance count
  const pendingMaintenanceCount = manutencoes.filter(m => m.status === 'Agendado' || m.status === 'Peça Pendente').length;
  // Extract unique routes
  const uniqueRoutesCount = Array.from(new Set(clientes.map(c => c.numeroRota).filter(Boolean))).length;

  const navItems = [
    {
      id: 'clientes',
      label: 'Clientes',
      description: 'Gestão de Supermercados, Padarias & Contatos',
      icon: Store,
      badge: `${clientes.length} Cadastrados`,
      badgeColor: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
    },
    {
      id: 'rotas',
      label: 'Rotas & Entregas',
      description: 'Mapeamento regional de rotas logísticas',
      icon: Map,
      badge: `${uniqueRoutesCount} Rotas`,
      badgeColor: 'bg-sky-500/10 text-sky-400 border border-sky-500/20'
    },
    {
      id: 'produtos',
      label: 'Produtos',
      description: 'Catálogo de Pães Congelados Marquespan',
      icon: ShoppingBag,
      badge: `${produtos.length} Produtos`,
      badgeColor: 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
    },
    {
      id: 'atendimentos',
      label: 'Atendimentos Comercial',
      description: 'Registro de visitas e solicitações técnicas',
      icon: Headphones,
      badge: `${atendimentos.length} Registros`,
      badgeColor: 'bg-orange-500/10 text-orange-400 border border-orange-500/20'
    },
    {
      id: 'relatorios',
      label: 'Vendas & Bonificações',
      description: 'Relatórios de volume, cortes e bonificações',
      icon: BarChart3,
      badge: 'Relatórios',
      badgeColor: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
    },
    {
      id: 'equipamentos',
      label: 'Equipamentos Comodato',
      description: 'Fornos, câmaras de fermentação e congeladores',
      icon: Package,
      badge: `${equipamentos.length} Fornos`,
      badgeColor: 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
    },
    {
      id: 'manutencao',
      label: 'Agendamento Manutenção',
      description: 'Ordens de serviço e chamados técnicos',
      icon: Wrench,
      badge: pendingMaintenanceCount > 0 ? `${pendingMaintenanceCount} Pendentes` : 'Tudo OK',
      badgeColor: pendingMaintenanceCount > 0 ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-400'
    },
    {
      id: 'equipe',
      label: 'Equipe por Cargos',
      description: 'Consultores, supervisores e técnicos',
      icon: Briefcase,
      badge: `${equipe.length} Colaboradores`,
      badgeColor: 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
    },
    {
      id: 'escala',
      label: 'Escala Técnica',
      description: 'Programação semanal de visitas em campo',
      icon: Calendar,
      badge: `${escalaTecnica.length} Agendamentos`,
      badgeColor: 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
    },
    {
      id: 'chat',
      label: 'Chat Interno',
      description: 'Comunicação direta em tempo real com a equipe',
      icon: MessageSquare,
      badge: `${chatMessages.length} Mensagens`,
      badgeColor: 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
    },
    {
      id: 'drive',
      label: 'Drive Documentos',
      description: 'Fichas técnicas, manuais e materiais de apoio',
      icon: FolderGit2,
      badge: `${driveFolders.length} Pastas`,
      badgeColor: 'bg-teal-500/10 text-teal-400 border border-teal-500/20'
    }
  ];

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isDrawerOpen) {
        setIsDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDrawerOpen, setIsDrawerOpen]);

  // Filtered items in drawer
  const filteredNavItems = navItems.filter(item =>
    item.label.toLowerCase().includes(tabFilterTerm.toLowerCase()) ||
    item.description.toLowerCase().includes(tabFilterTerm.toLowerCase())
  );

  const activeItemObj = navItems.find(i => i.id === activeTab) || navItems[0];
  const ActiveIcon = activeItemObj.icon;

  return (
    <>
      {/* Floating Drawer Trigger Button (Bottom-Right or Header Quick Action) */}
      <div className="fixed bottom-6 right-6 z-40 sm:bottom-8 sm:right-8">
        <button
          onClick={() => setIsDrawerOpen(prev => !prev)}
          className="group flex items-center gap-2.5 px-4 py-3 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-extrabold text-xs sm:text-sm rounded-full shadow-2xl shadow-amber-500/40 border border-amber-300/40 hover:scale-105 active:scale-95 transition-all cursor-pointer"
          title="Abrir Lista Lateral de Módulos e Abas"
        >
          <div className="p-1.5 bg-slate-950/20 rounded-full shrink-0">
            <Menu className="w-4 h-4 text-slate-950 stroke-[2.5]" />
          </div>
          <span className="hidden sm:inline font-black tracking-wide">
            MENU DE ABAS
          </span>
          <span className="bg-slate-950 text-amber-300 text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-amber-500/30 shrink-0">
            {activeItemObj.label.split(' ')[0]}
          </span>
        </button>
      </div>

      {/* Backdrop Overlay */}
      {isDrawerOpen && (
        <div
          onClick={() => setIsDrawerOpen(false)}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 transition-opacity duration-300 animate-fade-in"
        />
      )}

      {/* Suspended Right Side Drawer */}
      <aside
        className={`fixed inset-y-0 right-0 z-50 w-full sm:w-96 bg-slate-900 border-l border-slate-800/90 shadow-2xl flex flex-col transform transition-transform duration-300 ease-out ${
          isDrawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 bg-slate-950 border-b border-slate-800/90 flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-extrabold text-white flex items-center gap-1.5">
                Módulos do Sistema
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              </h2>
              <p className="text-[11px] text-slate-400">
                Selecione uma aba para navegar
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsDrawerOpen(false)}
            className="p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800/80 hover:bg-slate-800 transition-colors border border-slate-700/60 cursor-pointer"
            title="Fechar menu lateral"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Active Tab Summary Banner */}
        <div className="px-4 py-3 bg-gradient-to-r from-slate-950 via-slate-900 to-amber-950/30 border-b border-slate-800/80 shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ActiveIcon className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="text-xs font-bold text-slate-200">Aba Ativa Agora:</span>
            </div>
            <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-amber-500 text-slate-950">
              {activeItemObj.label}
            </span>
          </div>
        </div>

        {/* Search Input for Quick Navigation */}
        <div className="p-3 bg-slate-900/90 border-b border-slate-800/60 shrink-0">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Filtrar aba (ex: clientes, rotas, produtos)..."
              value={tabFilterTerm}
              onChange={(e) => setTabFilterTerm(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-950 border border-slate-700/80 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
            {tabFilterTerm && (
              <button
                onClick={() => setTabFilterTerm('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* List of Navigation Tabs */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1.5 custom-scrollbar">
          {filteredNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsDrawerOpen(false);
                }}
                className={`w-full text-left p-3 rounded-xl transition-all flex items-center justify-between group cursor-pointer border ${
                  isActive
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 border-amber-300/50 shadow-lg shadow-amber-500/20 font-bold scale-[1.01]'
                    : 'bg-slate-800/40 hover:bg-slate-800/90 text-slate-300 border-slate-800/60 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start space-x-3 min-w-0 pr-2">
                  <div className={`p-2 rounded-lg shrink-0 mt-0.5 ${
                    isActive
                      ? 'bg-slate-950/20 text-slate-950'
                      : 'bg-slate-900 text-slate-400 group-hover:text-amber-400 group-hover:bg-slate-800'
                  }`}>
                    <Icon className="w-4 h-4 stroke-[2.2]" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-bold truncate ${isActive ? 'text-slate-950' : 'text-slate-100'}`}>
                        {item.label}
                      </span>
                    </div>
                    <p className={`text-[11px] leading-tight line-clamp-1 mt-0.5 ${
                      isActive ? 'text-slate-900/80 font-medium' : 'text-slate-400'
                    }`}>
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2 shrink-0">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    isActive ? 'bg-slate-950/20 text-slate-950' : item.badgeColor
                  }`}>
                    {item.badge}
                  </span>
                  <ChevronRight className={`w-4 h-4 ${isActive ? 'text-slate-950' : 'text-slate-500 group-hover:text-slate-300'}`} />
                </div>
              </button>
            );
          })}

          {filteredNavItems.length === 0 && (
            <div className="p-8 text-center text-slate-500 text-xs">
              Nenhuma aba encontrada para &quot;{tabFilterTerm}&quot;.
            </div>
          )}
        </div>

        {/* Drawer Footer Status */}
        <div className="p-3 bg-slate-950 border-t border-slate-800/90 text-center shrink-0">
          <p className="text-[10px] text-slate-400 font-medium">
            Marquespan Alimentos • 11 Módulos Ativos
          </p>
        </div>
      </aside>
    </>
  );
};
