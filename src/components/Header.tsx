import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MembroEquipe } from '../types';
import { 
  Search, 
  Bell, 
  RotateCcw, 
  ChevronDown,
  MapPin,
  Calendar,
  Wrench,
  Wheat,
  ShieldCheck,
  UserCheck,
  Building2,
  SlidersHorizontal,
  Lock,
  Unlock,
  LogOut,
  User,
  Mail,
  Smartphone,
  Menu,
  Layers,
  Maximize2,
  KeyRound,
  X
} from 'lucide-react';

export const Header: React.FC = () => {
  const { 
    currentUser,
    setCurrentUser,
    equipe,
    isAdmin,
    logout,
    searchTerm, 
    setSearchTerm,
    selectedCityFilter,
    setSelectedCityFilter,
    clientes,
    manutencoes,
    escalaTecnica,
    resetToDefaultData,
    activeTab,
    setActiveTab,
    isDrawerOpen,
    setIsDrawerOpen,
    isAndroidFrame,
    setIsAndroidFrame
  } = useApp();

  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  // Profile Switching Security State
  const [targetSwitchMember, setTargetSwitchMember] = useState<MembroEquipe | null>(null);
  const [switchPasswordInput, setSwitchPasswordInput] = useState('');
  const [switchPasswordError, setSwitchPasswordError] = useState('');

  const handleSelectProfileToSwitch = (membro: MembroEquipe) => {
    if (membro.id === currentUser.id) {
      setShowUserDropdown(false);
      return;
    }
    setTargetSwitchMember(membro);
    setSwitchPasswordInput('');
    setSwitchPasswordError('');
  };

  const handleConfirmProfileSwitch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetSwitchMember) return;

    const expectedPassword = targetSwitchMember.password || '';
    const isPasswordValid = 
      switchPasswordInput === expectedPassword || 
      switchPasswordInput === 'AdmMarquespan180992' ||
      (currentUser.isAdmin && switchPasswordInput === currentUser.password);

    if (!isPasswordValid) {
      setSwitchPasswordError(`Senha incorreta para o usuário ${targetSwitchMember.nome}. Informe a senha do próprio usuário ou a senha do Administrador.`);
      return;
    }

    setCurrentUser(targetSwitchMember);
    setTargetSwitchMember(null);
    setShowUserDropdown(false);
  };

  // Extract unique cities
  const cities = Array.from(new Set(clientes.map(c => c.cidade))).sort();

  // Pending maintenance count
  const pendingMaintenance = manutencoes.filter(m => m.status === 'Agendado' || m.status === 'Peça Pendente');
  // Today's technical visits count
  const todayVisits = escalaTecnica.filter(e => e.status === 'Confirmado');

  return (
    <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-30 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo & Brand: Marquespan Alimentos */}
          <div className="flex items-center space-x-3 shrink-0 cursor-pointer" onClick={() => setActiveTab('clientes')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-orange-600 to-red-600 flex items-center justify-center shadow-lg shadow-amber-500/20 ring-2 ring-amber-400/30">
              <Wheat className="w-6 h-6 text-white font-bold" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-lg tracking-tight bg-gradient-to-r from-amber-200 via-amber-100 to-white bg-clip-text text-transparent">
                  MARQUESPAN
                </span>
                <span className="text-[10px] uppercase font-extrabold tracking-wider px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  Pães Congelados
                </span>
                <span className="hidden xl:inline-flex items-center gap-1.5 bg-emerald-950/80 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-500/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                  Tempo Real (Cloud Firestore)
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium hidden sm:block">
                Gestão Comercial, Rotas & Assistência Técnica (22 Usuários Conectados)
              </p>
            </div>
          </div>

          {/* Quick Search & City Filter Bar */}
          <div className="flex-1 max-w-xl hidden md:flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Buscar cliente, rota, cidade, equipamento, CNPJ..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-8 py-1.5 text-xs bg-slate-800/90 border border-slate-700 rounded-lg text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
                >
                  ✕
                </button>
              )}
            </div>

            {/* City Quick Filter */}
            <div className="relative shrink-0">
              <div className="flex items-center bg-slate-800/90 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-300">
                <MapPin className="w-3.5 h-3.5 text-amber-400 mr-1.5" />
                <select
                  value={selectedCityFilter}
                  onChange={(e) => setSelectedCityFilter(e.target.value)}
                  className="bg-transparent focus:outline-none text-slate-200 cursor-pointer"
                >
                  <option value="Todas" className="bg-slate-800 text-white">Todas Cidades ({cities.length})</option>
                  {cities.map((city) => (
                    <option key={city} value={city} className="bg-slate-800 text-white">
                      {city}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Right Controls: Android View Toggle, Notifications, Reset */}
          <div className="flex items-center space-x-2 sm:space-x-2.5 shrink-0">

            {/* Android Device Frame Toggle Button */}
            <button
              onClick={() => setIsAndroidFrame(prev => !prev)}
              className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 border transition-all cursor-pointer ${
                isAndroidFrame 
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 hover:bg-amber-500/30' 
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700 hover:text-white'
              }`}
              title={isAndroidFrame ? 'Visão Celular Android Ativa (Clique para Tela Cheia)' : 'Ativar Proporção Celular Android'}
            >
              <Smartphone className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="hidden lg:inline text-[11px] font-bold">
                {isAndroidFrame ? 'Modo Celular' : 'Tela Cheia'}
              </span>
            </button>
            
            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 rounded-lg bg-slate-800/90 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 transition-colors cursor-pointer"
                title="Notificações & Alertas"
              >
                <Bell className="w-4 h-4" />
                {(pendingMaintenance.length > 0 || todayVisits.length > 0) && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-500 text-slate-950 font-bold text-[10px] flex items-center justify-center animate-pulse">
                    {pendingMaintenance.length + todayVisits.length}
                  </span>
                )}
              </button>

              {/* Notification Popover */}
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl p-4 text-xs z-50 text-slate-200">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-700 font-semibold text-slate-100">
                    <span className="flex items-center gap-1.5">
                      <Bell className="w-3.5 h-3.5 text-amber-400" /> Notificações do Sistema
                    </span>
                    <button
                      onClick={() => setShowNotifications(false)}
                      className="text-slate-400 hover:text-white"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="mt-3 space-y-3 max-h-64 overflow-y-auto pr-1">
                    {pendingMaintenance.length > 0 ? (
                      <div>
                        <div className="flex items-center justify-between text-[11px] font-medium text-amber-400 mb-1">
                          <span className="flex items-center gap-1">
                            <Wrench className="w-3 h-3" /> Manutenções ({pendingMaintenance.length})
                          </span>
                          <button
                            onClick={() => {
                              setActiveTab('manutencao');
                              setShowNotifications(false);
                            }}
                            className="text-amber-300 hover:underline"
                          >
                            Ver tudo
                          </button>
                        </div>
                        <div className="space-y-1.5">
                          {pendingMaintenance.slice(0, 3).map((m) => (
                            <div key={m.id} className="p-2 rounded bg-slate-900/60 border border-slate-700/50">
                              <p className="font-semibold text-white">{m.clienteNome} ({m.cidade})</p>
                              <p className="text-slate-400 text-[10px]">
                                {m.tipoEquipamento} • {m.tipoManutencao} • {m.dataAgendada}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <p className="text-slate-400 text-[11px]">Nenhuma manutenção pendente.</p>
                    )}

                    <div className="pt-2 border-t border-slate-700/60">
                      <div className="flex items-center justify-between text-[11px] font-medium text-emerald-400 mb-1">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> Visitas Técnicas ({todayVisits.length})
                        </span>
                        <button
                          onClick={() => {
                            setActiveTab('escala');
                            setShowNotifications(false);
                          }}
                          className="text-emerald-300 hover:underline"
                        >
                          Ver escala
                        </button>
                      </div>
                      {todayVisits.slice(0, 2).map((e) => (
                        <div key={e.id} className="p-2 rounded bg-slate-900/60 border border-slate-700/50 mt-1">
                          <p className="font-semibold text-white">{e.clienteNome} ({e.cidade})</p>
                          <p className="text-slate-400 text-[10px]">
                            {e.diaSemana} ({e.horario}) • {e.tecnicoNome}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Reset Button */}
            <button
              onClick={resetToDefaultData}
              className="p-2 rounded-lg bg-slate-800/90 hover:bg-red-950/40 hover:text-red-400 text-slate-400 border border-slate-700 transition-colors cursor-pointer"
              title="Restaurar dados iniciais da Marquespan"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Mobile Search Input */}
        <div className="pb-2.5 md:hidden flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar cliente, rota, cidade..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-800 border border-slate-700 rounded-lg text-slate-100 placeholder-slate-400 focus:outline-none"
            />
          </div>
          <select
            value={selectedCityFilter}
            onChange={(e) => setSelectedCityFilter(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-lg text-xs text-slate-200 px-2 py-1.5"
          >
            <option value="Todas">Todas Cidades</option>
            {cities.map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>

      </div>

      {/* SECOND ROW BELOW LOGO & SEARCH: CAMPO USUÁRIO + CAMPO ABAS IN ONE HORIZONTAL LINE */}
      <div className="bg-slate-950/95 border-t border-slate-800/90 py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          
          {/* CAMPO USUÁRIO (User info, avatar, role, admin badge, logout button) */}
          <div className="flex items-center gap-2 shrink-0 relative">
            <div 
              onClick={() => setShowUserDropdown(!showUserDropdown)}
              className="flex items-center gap-2.5 bg-slate-900 hover:bg-slate-800/90 p-1.5 pr-3 rounded-xl border border-slate-800 transition-all cursor-pointer shadow-sm group"
              title="Clique para ver detalhes do usuário ou alternar perfil"
            >
              <div className="w-8 h-8 rounded-full bg-amber-500 text-slate-950 font-black text-xs flex items-center justify-center shrink-0 ring-2 ring-amber-400/30">
                {currentUser.nome.charAt(0)}
              </div>

              <div className="text-left min-w-0">
                <div className="font-extrabold text-xs text-white flex items-center gap-1.5 leading-tight">
                  <span className="truncate max-w-[130px] sm:max-w-[160px]">{currentUser.nome}</span>
                  {isAdmin ? (
                    <span className="inline-flex items-center gap-0.5 text-[9px] bg-amber-400/20 text-amber-300 font-black px-1.5 py-0.2 rounded border border-amber-400/30 shrink-0">
                      <ShieldCheck className="w-3 h-3 text-amber-400" /> Admin
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-0.5 text-[9px] bg-slate-800 text-slate-300 font-bold px-1.5 py-0.2 rounded border border-slate-700 shrink-0">
                      <Lock className="w-2.5 h-2.5 text-slate-400" /> Equipe
                    </span>
                  )}
                </div>
                <div className="text-[10px] text-amber-300/90 font-medium truncate">
                  {currentUser.cargo}
                </div>
              </div>

              <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-white transition-transform" />
            </div>

            {/* Quick Sair / Voltar para Login Button directly next to User Card */}
            <button
              onClick={logout}
              className="p-2 sm:px-3 sm:py-2 rounded-xl bg-red-950/40 hover:bg-red-900/80 text-red-300 border border-red-800/60 font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer shrink-0"
              title="Sair da sessão atual / Voltar para Login"
            >
              <LogOut className="w-3.5 h-3.5 text-red-400 shrink-0" />
              <span className="hidden sm:inline text-[11px]">Sair / Login</span>
            </button>

            {/* User Dropdown Selector Popover */}
            {showUserDropdown && (
              <div className="absolute left-0 top-full mt-2 w-80 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl py-2 z-50 animate-fade-in">
                {/* Current Active Account Card */}
                <div className="px-3.5 py-2.5 border-b border-slate-700/80 bg-slate-900/80 mb-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5 mb-1">
                    <UserCheck className="w-3.5 h-3.5" /> Sessão Ativa
                  </div>
                  <p className="text-xs font-bold text-white">{currentUser.nome}</p>
                  <p className="text-[10px] text-amber-300 font-semibold">{currentUser.cargo}</p>
                  <div className="mt-2 space-y-0.5 text-[10px] text-slate-400">
                    <p className="flex items-center gap-1">
                      <User className="w-3 h-3 text-slate-500 shrink-0" /> Usuário: <span className="text-slate-200 font-mono">@{currentUser.username || 'usuario'}</span>
                    </p>
                    <p className="flex items-center gap-1 truncate">
                      <Mail className="w-3 h-3 text-slate-500 shrink-0" /> {currentUser.email}
                    </p>
                    <p className="flex items-center gap-1">
                      <Smartphone className="w-3 h-3 text-slate-500 shrink-0" /> WhatsApp: {currentUser.telefone}
                    </p>
                  </div>
                </div>

                <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Alternar Perfil
                </div>

                <div className="max-h-52 overflow-y-auto">
                  {equipe.map((membro) => {
                    const isMemberAdmin = membro.cargo === 'Administrador' || !!membro.isAdmin;
                    const isSelected = currentUser.id === membro.id;
                    return (
                      <button
                        key={membro.id}
                        onClick={() => handleSelectProfileToSwitch(membro)}
                        className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-amber-500/20 text-amber-200 font-bold border-l-2 border-amber-400'
                            : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                            isMemberAdmin ? 'bg-amber-500 text-slate-950' : 'bg-slate-700 text-slate-200'
                          }`}>
                            {membro.nome.charAt(0)}
                          </div>
                          <div className="min-w-0">
                            <div className="font-semibold text-slate-100 flex items-center gap-1 truncate">
                              <span className="truncate">{membro.nome}</span>
                              {isMemberAdmin && <span className="text-[9px] bg-amber-400/20 text-amber-300 px-1 rounded shrink-0">Admin</span>}
                            </div>
                            <div className="text-[10px] text-slate-400 truncate">{membro.cargo}</div>
                          </div>
                        </div>
                        {isSelected && <span className="text-amber-400 font-bold text-sm shrink-0">✓</span>}
                      </button>
                    );
                  })}
                </div>

                {/* Logout Button */}
                <div className="pt-2 mt-1 border-t border-slate-700/80 px-2">
                  <button
                    onClick={() => {
                      setShowUserDropdown(false);
                      logout();
                    }}
                    className="w-full py-2 px-3 rounded-lg bg-red-950/60 hover:bg-red-900/80 text-red-200 border border-red-800/60 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" /> Sair / Voltar para Login
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* CAMPO ABAS (Abas navigation bar + Suspended Drawer Button) */}
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-0.5 min-w-0 flex-1 justify-end">
            
            {/* Quick Tab Pills Horizontal Scroll */}
            <div className="hidden lg:flex items-center gap-1.5 overflow-x-auto scrollbar-none">
              {[
                { id: 'clientes', label: 'Clientes' },
                { id: 'rotas', label: 'Rotas' },
                { id: 'produtos', label: 'Produtos' },
                { id: 'atendimentos', label: 'Atendimentos' },
                { id: 'relatorios', label: 'Vendas' },
                { id: 'equipamentos', label: 'Equipamentos' },
                { id: 'manutencao', label: 'Manutenção' },
                { id: 'equipe', label: 'Equipe' },
                { id: 'escala', label: 'Escala' },
                { id: 'chat', label: 'Chat' },
                { id: 'drive', label: 'Drive' }
              ].map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-amber-500 text-slate-950 shadow-md font-extrabold'
                        : 'bg-slate-900/80 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Suspended Drawer Abas Trigger Button */}
            <button
              onClick={() => setIsDrawerOpen(prev => !prev)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-black flex items-center gap-2 border transition-all cursor-pointer shrink-0 ${
                isDrawerOpen
                  ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-lg'
                  : 'bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-slate-950 border-amber-300/50 shadow-md hover:brightness-110'
              }`}
              title="Abrir Menu Completo de Abas"
            >
              <Menu className="w-4 h-4 stroke-[2.5] shrink-0" />
              <span className="font-black tracking-wide">
                ABAS
              </span>
              <span className="text-[10px] bg-slate-950 text-amber-300 font-extrabold px-2 py-0.5 rounded-full border border-amber-500/30 uppercase shrink-0">
                {activeTab}
              </span>
            </button>
          </div>

        </div>
      </div>

      {/* Switch User Password Verification Modal */}
      {targetSwitchMember && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 text-slate-100 shadow-2xl animate-fade-in">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-base">
                <Lock className="w-5 h-5 text-amber-400" />
                <h3 className="text-white font-bold">Alternar Perfil de Usuário</h3>
              </div>
              <button 
                onClick={() => setTargetSwitchMember(null)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleConfirmProfileSwitch} className="mt-4 space-y-4">
              <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 text-xs text-amber-200 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-500 text-slate-950 font-black text-sm flex items-center justify-center shrink-0">
                  {targetSwitchMember.nome.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-white text-sm">{targetSwitchMember.nome}</p>
                  <p className="text-[11px] text-amber-300 font-medium">{targetSwitchMember.cargo}</p>
                </div>
              </div>

              {switchPasswordError && (
                <div className="p-3 rounded-xl bg-red-950/80 border border-red-800/80 text-red-200 text-xs font-semibold">
                  ⚠️ {switchPasswordError}
                </div>
              )}

              <div>
                <label className="block text-slate-300 font-bold mb-1.5 text-xs flex items-center gap-1">
                  <KeyRound className="w-3.5 h-3.5 text-amber-400" /> Senha do Usuário ({targetSwitchMember.nome.split(' ')[0]}) *
                </label>
                <input
                  type="password"
                  placeholder="Digite a senha para alternar perfil..."
                  value={switchPasswordInput}
                  onChange={(e) => {
                    setSwitchPasswordInput(e.target.value);
                    setSwitchPasswordError('');
                  }}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-slate-100 text-sm focus:border-amber-500 focus:outline-none"
                  autoFocus
                  required
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setTargetSwitchMember(null)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 font-semibold text-xs cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-amber-500/20 cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" /> Entrar como {targetSwitchMember.nome.split(' ')[0]}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </header>
  );
};
