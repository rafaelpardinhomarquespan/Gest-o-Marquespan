import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TeamRole, MembroEquipe } from '../../types';
import {
  User,
  Lock,
  Mail,
  Phone,
  Shield,
  KeyRound,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Smartphone,
  Eye,
  EyeOff,
  Building2,
  ChevronRight,
  UserPlus,
  LogIn
} from 'lucide-react';
import marquespanBg from '../../assets/images/marquespan_login_bg_1785695786788.jpg';

type AuthMode = 'login' | 'register' | 'forgot';
type ResetMethod = 'email' | 'whatsapp';

export const LoginScreen: React.FC = () => {
  const {
    login,
    quickLoginAsUser,
    registerUser,
    requestPasswordResetOTP,
    verifyOTPAndResetPassword,
    equipe
  } = useApp();

  // Screen State
  const [mode, setMode] = useState<AuthMode>('login');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(null);

  // Login Form
  const [loginIdentifier, setLoginIdentifier] = useState<string>('grasiela.marques');
  const [loginPassword, setLoginPassword] = useState<string>('123');

  // Register Form
  const [regNome, setRegNome] = useState<string>('');
  const [regUsername, setRegUsername] = useState<string>('');
  const [regEmail, setRegEmail] = useState<string>('');
  const [regWhatsapp, setRegWhatsapp] = useState<string>('');
  const [regCargo, setRegCargo] = useState<TeamRole>('Consultor');
  const [regPassword, setRegPassword] = useState<string>('');
  const [regConfirmPassword, setRegConfirmPassword] = useState<string>('');

  // Forgot Password Form
  const [forgotStep, setForgotStep] = useState<1 | 2>(1);
  const [forgotIdentifier, setForgotIdentifier] = useState<string>('');
  const [forgotMethod, setForgotMethod] = useState<ResetMethod>('whatsapp');
  const [simulatedOTP, setSimulatedOTP] = useState<string | null>(null);
  const [targetDestination, setTargetDestination] = useState<string>('');
  const [enteredOTP, setEnteredOTP] = useState<string>('');
  const [newPassword, setNewPassword] = useState<string>('');
  const [confirmNewPassword, setConfirmNewPassword] = useState<string>('');

  // Handlers
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (!loginIdentifier.trim() || !loginPassword.trim()) {
      setStatusMessage({ type: 'error', text: 'Por favor, preencha o Nome de Usuário/E-mail/WhatsApp e a Senha.' });
      return;
    }

    const res = login(loginIdentifier, loginPassword);
    if (!res.success) {
      setStatusMessage({ type: 'error', text: res.message });
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (!regNome.trim() || !regUsername.trim() || !regEmail.trim() || !regWhatsapp.trim() || !regPassword) {
      setStatusMessage({ type: 'error', text: 'Todos os campos são de preenchimento obrigatório.' });
      return;
    }

    if (regPassword !== regConfirmPassword) {
      setStatusMessage({ type: 'error', text: 'A confirmação da senha não confere com a senha digitada.' });
      return;
    }

    if (regPassword.length < 3) {
      setStatusMessage({ type: 'error', text: 'A senha deve conter no mínimo 3 caracteres.' });
      return;
    }

    const res = registerUser({
      nome: regNome,
      username: regUsername,
      email: regEmail,
      whatsapp: regWhatsapp,
      cargo: regCargo,
      password: regPassword
    });

    if (!res.success) {
      setStatusMessage({ type: 'error', text: res.message });
    }
  };

  const handleRequestOTP = (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (!forgotIdentifier.trim()) {
      setStatusMessage({ type: 'error', text: 'Informe seu Nome de Usuário, E-mail ou WhatsApp.' });
      return;
    }

    const res = requestPasswordResetOTP(forgotIdentifier, forgotMethod);
    if (!res.success) {
      setStatusMessage({ type: 'error', text: res.message });
    } else {
      setSimulatedOTP(res.otpCode || null);
      setTargetDestination(res.targetValue || '');
      setForgotStep(2);
      setStatusMessage({
        type: 'info',
        text: `Código enviado com sucesso via ${forgotMethod === 'whatsapp' ? 'WhatsApp' : 'E-mail'}!`
      });
    }
  };

  const handleVerifyOTPAndReset = (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (!enteredOTP.trim() || !newPassword) {
      setStatusMessage({ type: 'error', text: 'Informe o código de 6 dígitos e a nova senha.' });
      return;
    }

    if (newPassword !== confirmNewPassword) {
      setStatusMessage({ type: 'error', text: 'A confirmação da nova senha não confere.' });
      return;
    }

    const res = verifyOTPAndResetPassword(forgotIdentifier, enteredOTP, newPassword);
    if (!res.success) {
      setStatusMessage({ type: 'error', text: res.message });
    } else {
      setStatusMessage({ type: 'success', text: res.message });
      // Reset forms and switch to login
      setTimeout(() => {
        setLoginIdentifier(forgotIdentifier);
        setLoginPassword(newPassword);
        setMode('login');
        setForgotStep(1);
        setEnteredOTP('');
        setSimulatedOTP(null);
      }, 1500);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-slate-950 font-sans p-4 overflow-hidden selection:bg-amber-500 selection:text-slate-950">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={marquespanBg}
          alt="Sede Marquespan Alimentos"
          className="w-full h-full object-cover object-center scale-105 filter brightness-75 contrast-110"
          referrerPolicy="no-referrer"
        />
        {/* Dark Luxury Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-900/60 backdrop-blur-[2px]" />
        <div className="absolute inset-0 bg-radial from-transparent via-slate-950/40 to-slate-950" />
      </div>

      {/* Main Glassmorphic Container */}
      <div className="relative z-10 w-full max-w-xl my-6">
        <div className="bg-slate-900/90 border border-slate-700/70 shadow-2xl shadow-emerald-950/50 rounded-2xl p-6 sm:p-8 backdrop-blur-xl transition-all duration-300">
          
          {/* Marquespan Brand Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-900/80 via-slate-800 to-red-900/80 px-4 py-2 rounded-full border border-emerald-500/30 mb-3 shadow-md">
              <span className="text-red-500 text-lg font-black">❤</span>
              <span className="text-white font-extrabold tracking-wider text-sm sm:text-base">
                MARQUESPAN <span className="text-emerald-400 font-semibold">ALIMENTOS</span>
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Portal Comercial & Rotas
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-md mx-auto">
              Gestão de Clientes, Tabela de Produtos, Assistência Técnica e Logística
            </p>
          </div>

          {/* Feedback Status Alert */}
          {statusMessage && (
            <div
              className={`mb-6 p-3.5 rounded-xl text-xs sm:text-sm font-medium flex items-start gap-3 border ${
                statusMessage.type === 'error'
                  ? 'bg-red-950/80 text-red-200 border-red-800/80'
                  : statusMessage.type === 'success'
                  ? 'bg-emerald-950/80 text-emerald-200 border-emerald-800/80'
                  : 'bg-amber-950/80 text-amber-200 border-amber-800/80'
              }`}
            >
              {statusMessage.type === 'error' && <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />}
              {statusMessage.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />}
              {statusMessage.type === 'info' && <Sparkles className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />}
              <div className="flex-1">{statusMessage.text}</div>
            </div>
          )}

          {/* 1. LOGIN MODE */}
          {mode === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Usuário, E-mail ou WhatsApp
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    value={loginIdentifier}
                    onChange={(e) => setLoginIdentifier(e.target.value)}
                    placeholder="Ex: grasiela.marques ou (51) 99900-1122"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-950/80 border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent placeholder-slate-500 transition-all"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    Senha
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setMode('forgot');
                      setStatusMessage(null);
                    }}
                    className="text-xs font-medium text-amber-400 hover:text-amber-300 hover:underline transition-colors"
                  >
                    Esqueceu a senha?
                  </button>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Sua senha de acesso"
                    className="w-full pl-10 pr-10 py-2.5 bg-slate-950/80 border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent placeholder-slate-500 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-200"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-900/40 hover:shadow-emerald-800/60 flex items-center justify-center gap-2 transition-all text-sm mt-2 active:scale-[0.99]"
              >
                <LogIn className="w-4 h-4" />
                Entrar no Sistema Marquespan
              </button>

              {/* Quick Login Section for Easy Testing */}
              <div className="mt-6 pt-6 border-t border-slate-800/80">
                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider text-center mb-3">
                  Acesso Rápido por Perfil (Ambiente de Demonstração):
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {equipe.slice(0, 4).map((member) => (
                    <button
                      key={member.id}
                      type="button"
                      onClick={() => quickLoginAsUser(member)}
                      className="text-left p-2.5 bg-slate-800/50 hover:bg-slate-800 border border-slate-700/60 rounded-xl flex items-center gap-2.5 transition-all group"
                    >
                      <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-white text-xs font-bold shrink-0 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                        {member.nome.charAt(0)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-slate-200 truncate group-hover:text-amber-400 transition-colors">
                          {member.nome}
                        </p>
                        <p className="text-[10px] text-slate-400 truncate">
                          {member.cargo}
                        </p>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-200 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="text-center pt-4">
                <p className="text-xs text-slate-400">
                  Novo colaborador ou representante?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('register');
                      setStatusMessage(null);
                    }}
                    className="text-amber-400 font-semibold hover:underline"
                  >
                    Cadastre-se aqui
                  </button>
                </p>
              </div>
            </form>
          )}

          {/* 2. REGISTER MODE */}
          {mode === 'register' && (
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
              <div className="flex items-center gap-2 mb-2 pb-2 border-b border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setStatusMessage(null);
                  }}
                  className="p-1.5 text-slate-400 hover:text-white rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div>
                  <h2 className="text-base font-bold text-white">Criar Nova Conta de Usuário</h2>
                  <p className="text-xs text-slate-400">Preencha seus dados corporativos</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    Nome Completo *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                      <User className="w-3.5 h-3.5" />
                    </div>
                    <input
                      type="text"
                      value={regNome}
                      onChange={(e) => setRegNome(e.target.value)}
                      placeholder="Ex: Roberto Silva"
                      className="w-full pl-9 pr-3 py-2 bg-slate-950/80 border border-slate-700 rounded-xl text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    Nome de Usuário *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                      <UserPlus className="w-3.5 h-3.5" />
                    </div>
                    <input
                      type="text"
                      value={regUsername}
                      onChange={(e) => setRegUsername(e.target.value)}
                      placeholder="Ex: roberto.silva"
                      className="w-full pl-9 pr-3 py-2 bg-slate-950/80 border border-slate-700 rounded-xl text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    E-mail Corporativo *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                      <Mail className="w-3.5 h-3.5" />
                    </div>
                    <input
                      type="email"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      placeholder="roberto@marquespan.com.br"
                      className="w-full pl-9 pr-3 py-2 bg-slate-950/80 border border-slate-700 rounded-xl text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    Número WhatsApp *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                      <Smartphone className="w-3.5 h-3.5" />
                    </div>
                    <input
                      type="text"
                      value={regWhatsapp}
                      onChange={(e) => setRegWhatsapp(e.target.value)}
                      placeholder="(11) 98888-9999"
                      className="w-full pl-9 pr-3 py-2 bg-slate-950/80 border border-slate-700 rounded-xl text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
                      required
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                  Cargo / Função no Sistema *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                    <Shield className="w-3.5 h-3.5" />
                  </div>
                  <select
                    value={regCargo}
                    onChange={(e) => setRegCargo(e.target.value as TeamRole)}
                    className="w-full pl-9 pr-3 py-2 bg-slate-950/80 border border-slate-700 rounded-xl text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
                  >
                    <option value="Consultor">Consultor Comercial / Vendedor</option>
                    <option value="Supervisor">Supervisor de Vendas / Região</option>
                    <option value="Técnico em Panificação">Técnico em Panificação / Padeiro</option>
                    <option value="Técnico Junior">Técnico Junior / Apoio</option>
                    <option value="Técnico em Manutenção">Técnico em Manutenção de Equipamentos</option>
                    <option value="Administrador">Administrador do Sistema</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    Senha *
                  </label>
                  <input
                    type="password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="Crie sua senha"
                    className="w-full px-3 py-2 bg-slate-950/80 border border-slate-700 rounded-xl text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    Confirmar Senha *
                  </label>
                  <input
                    type="password"
                    value={regConfirmPassword}
                    onChange={(e) => setRegConfirmPassword(e.target.value)}
                    placeholder="Repita a senha"
                    className="w-full px-3 py-2 bg-slate-950/80 border border-slate-700 rounded-xl text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-900/40 flex items-center justify-center gap-2 transition-all text-xs mt-3"
              >
                <UserPlus className="w-4 h-4" />
                Cadastrar e Acessar Sistema
              </button>
            </form>
          )}

          {/* 3. FORGOT PASSWORD MODE */}
          {mode === 'forgot' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-2 pb-2 border-b border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setStatusMessage(null);
                    setForgotStep(1);
                  }}
                  className="p-1.5 text-slate-400 hover:text-white rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div>
                  <h2 className="text-base font-bold text-white">Recuperação de Senha</h2>
                  <p className="text-xs text-slate-400">
                    {forgotStep === 1 ? 'Escolha a forma de confirmação' : 'Digite o código de verificação recebido'}
                  </p>
                </div>
              </div>

              {forgotStep === 1 ? (
                <form onSubmit={handleRequestOTP} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                      Nome de Usuário, E-mail ou WhatsApp
                    </label>
                    <input
                      type="text"
                      value={forgotIdentifier}
                      onChange={(e) => setForgotIdentifier(e.target.value)}
                      placeholder="Ex: grasiela.marques ou (51) 99900-1122"
                      className="w-full px-3.5 py-2.5 bg-slate-950/80 border border-slate-700 rounded-xl text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Método de Confirmação:
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setForgotMethod('whatsapp')}
                        className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all ${
                          forgotMethod === 'whatsapp'
                            ? 'bg-emerald-950/70 border-emerald-500 text-emerald-300 ring-2 ring-emerald-500/30'
                            : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <Smartphone className="w-5 h-5 text-emerald-400" />
                        <span className="text-xs font-semibold">Via WhatsApp</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setForgotMethod('email')}
                        className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all ${
                          forgotMethod === 'email'
                            ? 'bg-amber-950/70 border-amber-500 text-amber-300 ring-2 ring-amber-500/30'
                            : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <Mail className="w-5 h-5 text-amber-400" />
                        <span className="text-xs font-semibold">Via E-mail</span>
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold rounded-xl shadow-lg shadow-amber-950/40 flex items-center justify-center gap-2 transition-all text-xs"
                  >
                    <KeyRound className="w-4 h-4" />
                    Enviar Código de Confirmação
                  </button>
                </form>
              ) : (
                <form onSubmit={handleVerifyOTPAndReset} className="space-y-4">
                  {/* Simulated OTP Notification Banner */}
                  {simulatedOTP && (
                    <div className="p-3 bg-emerald-950/80 border border-emerald-500/40 rounded-xl text-xs text-emerald-200 flex items-start gap-2.5 animate-pulse">
                      <Smartphone className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-white">
                          [SIMULAÇÃO] Código enviado para {targetDestination}:
                        </p>
                        <p className="text-lg font-mono font-extrabold text-amber-300 tracking-widest my-0.5">
                          {simulatedOTP}
                        </p>
                        <p className="text-[10px] text-emerald-300">
                          Copie e digite o código de 6 dígitos no campo abaixo.
                        </p>
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                      Código de Verificação (6 Dígitos) *
                    </label>
                    <input
                      type="text"
                      maxLength={6}
                      value={enteredOTP}
                      onChange={(e) => setEnteredOTP(e.target.value)}
                      placeholder="Ex: 849201"
                      className="w-full px-3.5 py-2 bg-slate-950/80 border border-slate-700 rounded-xl text-amber-400 font-mono text-center tracking-widest text-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                        Nova Senha *
                      </label>
                      <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Digite a nova senha"
                        className="w-full px-3 py-2 bg-slate-950/80 border border-slate-700 rounded-xl text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-1">
                        Confirmar Nova Senha *
                      </label>
                      <input
                        type="password"
                        value={confirmNewPassword}
                        onChange={(e) => setConfirmNewPassword(e.target.value)}
                        placeholder="Repita a nova senha"
                        className="w-full px-3 py-2 bg-slate-950/80 border border-slate-700 rounded-xl text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-900/40 flex items-center justify-center gap-2 transition-all text-xs"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Confirmar e Redefinir Senha
                  </button>
                </form>
              )}
            </div>
          )}

        </div>

        {/* Footer Credit */}
        <div className="text-center mt-6">
          <p className="text-[11px] text-slate-400 font-medium">
            Marquespan Alimentos © 2026 • Sistema de Gestão Comercial
          </p>
        </div>
      </div>
    </div>
  );
};
