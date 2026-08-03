import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TeamRole, MembroEquipe } from '../../types';
import { 
  Users, 
  Plus, 
  Mail, 
  Phone, 
  MapPin, 
  CheckCircle2, 
  Briefcase, 
  X, 
  UserCheck, 
  Award, 
  Wrench, 
  ChefHat, 
  GraduationCap,
  Pencil,
  Trash2,
  Lock,
  KeyRound,
  ShieldCheck,
  ShieldAlert
} from 'lucide-react';

export const TeamTab: React.FC = () => {
  const { equipe, addMembroEquipe, updateMembroEquipe, deleteMembroEquipe, clientes, escalaTecnica, currentUser, setCurrentUser, isAdmin } = useApp();

  const [selectedRoleTab, setSelectedRoleTab] = useState<string>('Todos');
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<MembroEquipe | null>(null);

  // Admin Password Security Modal State
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [adminPasswordInput, setAdminPasswordInput] = useState('');
  const [pendingAction, setPendingAction] = useState<{ type: 'edit' | 'delete'; member: MembroEquipe } | null>(null);
  const [passwordError, setPasswordError] = useState('');

  // Change User Password Modal State
  const [changePasswordModalOpen, setChangePasswordModalOpen] = useState(false);
  const [changePasswordMember, setChangePasswordMember] = useState<MembroEquipe | null>(null);
  const [currentOrAdminPassword, setCurrentOrAdminPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [changePasswordError, setChangePasswordError] = useState('');

  const [formData, setFormData] = useState({
    nome: '',
    cargo: 'Consultor' as TeamRole,
    email: '',
    telefone: '',
    cidadesAtendidasStr: 'Campinas, Sorocaba',
    status: 'Ativo' as 'Ativo' | 'Em Campo' | 'Em Férias'
  });

  const rolesList: { role: TeamRole; icon: any; color: string }[] = [
    { role: 'Supervisor', icon: Award, color: 'text-amber-400 bg-amber-500/10 border-amber-500/30' },
    { role: 'Consultor', icon: Briefcase, color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30' },
    { role: 'Técnico em Panificação', icon: ChefHat, color: 'text-purple-400 bg-purple-500/10 border-purple-500/30' },
    { role: 'Técnico Junior', icon: GraduationCap, color: 'text-blue-400 bg-blue-500/10 border-blue-500/30' },
    { role: 'Técnico em Manutenção', icon: Wrench, color: 'text-orange-400 bg-orange-500/10 border-orange-500/30' }
  ];

  const filteredEquipe = selectedRoleTab === 'Todos'
    ? equipe
    : equipe.filter(m => m.cargo === selectedRoleTab);

  const handleStartEdit = (member: MembroEquipe) => {
    setPendingAction({ type: 'edit', member });
    setAdminPasswordInput('');
    setPasswordError('');
    setPasswordModalOpen(true);
  };

  const handleStartDelete = (member: MembroEquipe) => {
    setPendingAction({ type: 'delete', member });
    setAdminPasswordInput('');
    setPasswordError('');
    setPasswordModalOpen(true);
  };

  const handleOpenChangePassword = (member: MembroEquipe) => {
    setChangePasswordMember(member);
    setCurrentOrAdminPassword('');
    setNewPassword('');
    setConfirmNewPassword('');
    setChangePasswordError('');
    setChangePasswordModalOpen(true);
  };

  const verifyAdminPasswordAndProceed = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Valid passwords for admin check: AdmMarquespan180992 or current user's password if admin
    const isPasswordValid = 
      adminPasswordInput === 'AdmMarquespan180992' ||
      (currentUser.isAdmin && adminPasswordInput === currentUser.password);

    if (!isPasswordValid) {
      setPasswordError('Senha de Administrador incorreta! Digite a senha do Administrador para autorizar.');
      return;
    }

    // Password is valid!
    if (pendingAction?.type === 'edit') {
      const m = pendingAction.member;
      setEditingMember(m);
      setFormData({
        nome: m.nome,
        cargo: m.cargo,
        email: m.email,
        telefone: m.telefone,
        cidadesAtendidasStr: m.cidadesAtendidas.join(', '),
        status: m.status
      });
      setPasswordModalOpen(false);
    } else if (pendingAction?.type === 'delete') {
      const targetId = pendingAction.member.id;
      deleteMembroEquipe(targetId);
      setPasswordModalOpen(false);
      alert(`Colaborador "${pendingAction.member.nome}" excluído com sucesso pelo Administrador.`);
    }

    setPendingAction(null);
  };

  const handleConfirmChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!changePasswordMember) return;

    if (newPassword !== confirmNewPassword) {
      setChangePasswordError('A nova senha e a confirmação de senha não coincidem!');
      return;
    }

    if (newPassword.trim().length < 3) {
      setChangePasswordError('A nova senha deve possuir pelo menos 3 caracteres.');
      return;
    }

    const memberOwnPassword = changePasswordMember.password || '';
    const isPasswordAuthorized = 
      currentOrAdminPassword === memberOwnPassword || 
      currentOrAdminPassword === 'AdmMarquespan180992' ||
      (currentUser.isAdmin && currentOrAdminPassword === currentUser.password);

    if (!isPasswordAuthorized) {
      setChangePasswordError('Senha incorreta! É necessária a senha atual do próprio usuário ou a senha do Administrador.');
      return;
    }

    const updatedMember: MembroEquipe = {
      ...changePasswordMember,
      password: newPassword
    };

    updateMembroEquipe(updatedMember);

    if (changePasswordMember.id === currentUser.id) {
      setCurrentUser(updatedMember);
    }

    setChangePasswordModalOpen(false);
    setChangePasswordMember(null);
    alert(`Senha do usuário ${changePasswordMember.nome} alterada com sucesso!`);
  };

  const handleSubmitNewOrEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nome || !formData.email) {
      alert('Por favor, informe o Nome e o E-mail.');
      return;
    }

    const cidadesAtendidas = formData.cidadesAtendidasStr.split(',').map(c => c.trim()).filter(Boolean);

    if (editingMember) {
      // Update existing user
      updateMembroEquipe({
        ...editingMember,
        nome: formData.nome,
        cargo: formData.cargo,
        email: formData.email,
        telefone: formData.telefone,
        cidadesAtendidas,
        status: formData.status
      });
      setEditingMember(null);
      alert(`Dados de ${formData.nome} atualizados com sucesso!`);
    } else {
      // Add new user
      addMembroEquipe({
        nome: formData.nome,
        cargo: formData.cargo,
        email: formData.email,
        telefone: formData.telefone,
        cidadesAtendidas,
        status: formData.status
      });
      setIsNewModalOpen(false);
      alert(`Colaborador ${formData.nome} cadastrado com sucesso!`);
    }

    setFormData({
      nome: '',
      cargo: 'Consultor',
      email: '',
      telefone: '',
      cidadesAtendidasStr: 'Campinas, Sorocaba',
      status: 'Ativo'
    });
  };

  return (
    <div className="space-y-6">
      
      {/* Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-4 sm:p-6 rounded-2xl shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              <Users className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-black text-white">Equipe de Vendas & Suporte Técnico</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Quadro de colaboradores organizados por função: Supervisores, Consultores, Técnicos em Panificação, Técnicos Junior e Técnicos em Manutenção
          </p>
        </div>

        <button
          onClick={() => setIsNewModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition-all cursor-pointer text-xs"
        >
          <Plus className="w-4 h-4" /> Cadastrar Colaborador
        </button>
      </div>

      {/* Mandatory Role Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
        <button
          onClick={() => setSelectedRoleTab('Todos')}
          className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
            selectedRoleTab === 'Todos'
              ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-md'
              : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
          }`}
        >
          <span className="text-xs font-extrabold">Todas as Funções</span>
          <span className={`text-sm font-black mt-1 ${selectedRoleTab === 'Todos' ? 'text-slate-950' : 'text-amber-400'}`}>
            {equipe.length} membros
          </span>
        </button>

        {rolesList.map(({ role, icon: Icon, color }) => {
          const count = equipe.filter(m => m.cargo === role).length;
          const isSelected = selectedRoleTab === role;
          return (
            <button
              key={role}
              onClick={() => setSelectedRoleTab(role)}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-md'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold truncate max-w-[110px]">{role}</span>
                <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-slate-950' : 'text-amber-400'}`} />
              </div>
              <span className={`text-sm font-black mt-1 ${isSelected ? 'text-slate-950' : 'text-amber-400'}`}>
                {count} membro(s)
              </span>
            </button>
          );
        })}
      </div>

      {/* Team Horizontal Cards List */}
      <div className="flex flex-col gap-3">
        {filteredEquipe.map((member) => {
          const matchedRole = rolesList.find(r => r.role === member.cargo) || rolesList[1];
          const RoleIcon = matchedRole.icon;
          
          const assignedClientsCount = clientes.filter(c => c.consultorId === member.id || c.consultorNome === member.nome).length;
          const assignedEscalaCount = escalaTecnica.filter(e => e.tecnicoId === member.id || e.tecnicoNome === member.nome).length;

          return (
            <div
              key={member.id}
              className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl p-3.5 sm:p-4 shadow-md transition-all w-full"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                {/* Member Info */}
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-amber-400 shrink-0">
                      {member.nome.charAt(0)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-extrabold text-white text-sm sm:text-base">{member.nome}</h3>
                        <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border ${matchedRole.color}`}>
                          <RoleIcon className="w-3 h-3 shrink-0" /> {member.cargo}
                        </span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          member.status === 'Ativo' ? 'bg-emerald-500/20 text-emerald-400' :
                          member.status === 'Em Campo' ? 'bg-amber-500/20 text-amber-400' :
                          'bg-slate-800 text-slate-400'
                        }`}>
                          {member.status}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-300 mt-1">
                        <span className="flex items-center gap-1">
                          <Mail className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                          <span className="truncate">{member.email}</span>
                        </span>
                        <span className="flex items-center gap-1">
                          <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{member.telefone}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Cities & Stats Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-800/60 text-xs">
                    <div className="flex items-center gap-1 flex-wrap">
                      <span className="text-slate-400 text-[11px] mr-1">Atuação:</span>
                      {member.cidadesAtendidas.map((city) => (
                        <span key={city} className="bg-slate-800 text-slate-200 border border-slate-700/80 rounded px-2 py-0.5 text-[10px] font-medium">
                          {city}
                        </span>
                      ))}
                    </div>

                    <div className="text-[11px] text-slate-400 font-medium">
                      {member.cargo === 'Consultor' || member.cargo === 'Supervisor' ? (
                        <span>Clientes: <strong className="text-white">{assignedClientsCount}</strong></span>
                      ) : (
                        <span>Visitas da semana: <strong className="text-amber-400">{assignedEscalaCount}</strong></span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action Controls: WhatsApp, Admin Edit, Change Password & Delete */}
                <div className="pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800 shrink-0 flex items-center gap-2 justify-end">
                  <a
                    href={`https://wa.me/55${member.telefone.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold hover:bg-emerald-500/30 transition-colors inline-flex items-center gap-1"
                  >
                    WhatsApp
                  </a>

                  {/* Alterar Senha Button */}
                  <button
                    onClick={() => handleOpenChangePassword(member)}
                    className="px-2.5 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
                    title="Alterar Senha de Acesso (Requer senha do próprio usuário ou do Administrador)"
                  >
                    <KeyRound className="w-3.5 h-3.5 text-amber-400" /> <span className="hidden sm:inline">Senha</span>
                  </button>

                  {/* Admin Edit Button */}
                  <button
                    onClick={() => handleStartEdit(member)}
                    className="px-2.5 py-1.5 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 border border-blue-500/30 text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
                    title="Alterar colaborador (Requer Senha do Administrador)"
                  >
                    <Pencil className="w-3.5 h-3.5" /> <span className="hidden md:inline">Editar</span>
                  </button>

                  {/* Admin Delete Button */}
                  <button
                    onClick={() => handleStartDelete(member)}
                    className="px-2.5 py-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
                    title="Excluir colaborador (Requer Senha do Administrador)"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> <span className="hidden md:inline">Excluir</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Admin Password Verification Modal */}
      {passwordModalOpen && pendingAction && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 text-slate-100 shadow-2xl animate-fade-in">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2 text-amber-400">
                <ShieldAlert className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-base text-white">Confirmação de Segurança Administrador</h3>
              </div>
              <button 
                onClick={() => {
                  setPasswordModalOpen(false);
                  setPendingAction(null);
                }} 
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={verifyAdminPasswordAndProceed} className="mt-4 space-y-4">
              <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 text-xs text-amber-200 flex items-start gap-2">
                <KeyRound className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white mb-0.5">
                    {pendingAction.type === 'edit' ? 'Alteração de Usuário' : 'Exclusão de Usuário'}
                  </p>
                  <p>
                    Para {pendingAction.type === 'edit' ? 'alterar os dados de' : 'excluir permanentemente'} <strong className="text-white">"{pendingAction.member.nome}"</strong>, informe a Senha do Usuario Administrador.
                  </p>
                </div>
              </div>

              {passwordError && (
                <div className="p-3 rounded-xl bg-red-950/80 border border-red-800/80 text-red-200 text-xs font-semibold">
                  ⚠️ {passwordError}
                </div>
              )}

              <div>
                <label className="block text-slate-300 font-bold mb-1.5 text-xs flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5 text-amber-400" /> Senha do Administrador *
                </label>
                <input
                  type="password"
                  placeholder="Digite a senha do Administrador..."
                  value={adminPasswordInput}
                  onChange={(e) => {
                    setAdminPasswordInput(e.target.value);
                    setPasswordError('');
                  }}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-slate-100 text-sm focus:border-amber-500 focus:outline-none"
                  autoFocus
                  required
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setPasswordModalOpen(false);
                    setPendingAction(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 font-semibold text-xs cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className={`px-5 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-lg cursor-pointer ${
                    pendingAction.type === 'delete'
                      ? 'bg-red-600 hover:bg-red-500 text-white shadow-red-600/20'
                      : 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/20'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4" /> Autorizar e Continuar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {changePasswordModalOpen && changePasswordMember && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 text-slate-100 shadow-2xl animate-fade-in">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2 text-amber-400">
                <KeyRound className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-base text-white">Alterar Senha de Acesso</h3>
              </div>
              <button 
                onClick={() => {
                  setChangePasswordModalOpen(false);
                  setChangePasswordMember(null);
                }} 
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleConfirmChangePassword} className="mt-4 space-y-4">
              <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 text-xs text-amber-200 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-amber-500 text-slate-950 font-black text-sm flex items-center justify-center shrink-0">
                  {changePasswordMember.nome.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-white text-sm">{changePasswordMember.nome}</p>
                  <p className="text-[11px] text-amber-300">{changePasswordMember.cargo}</p>
                </div>
              </div>

              {changePasswordError && (
                <div className="p-3 rounded-xl bg-red-950/80 border border-red-800/80 text-red-200 text-xs font-semibold">
                  ⚠️ {changePasswordError}
                </div>
              )}

              <div>
                <label className="block text-slate-300 font-bold mb-1 text-xs">
                  Senha Atual do Usuário ou Senha do Administrador *
                </label>
                <input
                  type="password"
                  placeholder="Digite a senha atual do usuário ou a senha do Administrador..."
                  value={currentOrAdminPassword}
                  onChange={(e) => {
                    setCurrentOrAdminPassword(e.target.value);
                    setChangePasswordError('');
                  }}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-slate-100 text-xs focus:border-amber-500 focus:outline-none"
                  required
                />
                <p className="text-[10px] text-slate-400 mt-1">
                  Requer a senha do próprio usuário ou a senha do Administrador para autorizar a alteração.
                </p>
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1 text-xs">
                  Nova Senha *
                </label>
                <input
                  type="password"
                  placeholder="Digite a nova senha..."
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    setChangePasswordError('');
                  }}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-slate-100 text-xs focus:border-amber-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1 text-xs">
                  Confirmar Nova Senha *
                </label>
                <input
                  type="password"
                  placeholder="Re-digite a nova senha..."
                  value={confirmNewPassword}
                  onChange={(e) => {
                    setConfirmNewPassword(e.target.value);
                    setChangePasswordError('');
                  }}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-slate-100 text-xs focus:border-amber-500 focus:outline-none"
                  required
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setChangePasswordModalOpen(false);
                    setChangePasswordMember(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 font-semibold text-xs cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-amber-500/20 cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" /> Salvar Nova Senha
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* New or Edit Team Member Modal */}
      {(isNewModalOpen || editingMember) && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 text-slate-100 shadow-2xl my-8">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-lg text-white">
                  {editingMember ? `Alterar Usuário (${editingMember.nome})` : 'Cadastrar Novo Colaborador'}
                </h3>
              </div>
              <button 
                onClick={() => {
                  setIsNewModalOpen(false);
                  setEditingMember(null);
                }} 
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitNewOrEdit} className="mt-4 space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Nome Completo *</label>
                <input
                  type="text"
                  placeholder="Ex: João Roberto"
                  value={formData.nome}
                  onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Função / Cargo *</label>
                  <select
                    value={formData.cargo}
                    onChange={(e) => setFormData({ ...formData, cargo: e.target.value as TeamRole })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                  >
                    <option value="Administrador">Administrador</option>
                    <option value="Supervisor">Supervisor de Vendas</option>
                    <option value="Consultor">Consultor de Vendas</option>
                    <option value="Técnico em Panificação">Técnico em Panificação</option>
                    <option value="Técnico Junior">Técnico Junior</option>
                    <option value="Técnico em Manutenção">Técnico em Manutenção</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Status *</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                  >
                    <option value="Ativo">Ativo</option>
                    <option value="Em Campo">Em Campo</option>
                    <option value="Em Férias">Em Férias</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">E-mail Corporativo *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Telefone / WhatsApp *</label>
                  <input
                    type="text"
                    placeholder="(00) 00000-0000"
                    value={formData.telefone}
                    onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Cidades Atendidas (Separadas por vírgula)</label>
                <input
                  type="text"
                  placeholder="Campinas, Sorocaba, Ribeirão Preto"
                  value={formData.cidadesAtendidasStr}
                  onChange={(e) => setFormData({ ...formData, cidadesAtendidasStr: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setIsNewModalOpen(false);
                    setEditingMember(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 font-semibold cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold flex items-center gap-1.5 shadow-lg shadow-amber-500/20 cursor-pointer"
                >
                  {editingMember ? 'Salvar Alterações' : 'Cadastrar Colaborador'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
