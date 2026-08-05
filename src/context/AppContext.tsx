import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  collection,
  onSnapshot,
  doc,
  setDoc,
  deleteDoc,
  writeBatch,
  getDocs
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import {
  Cliente,
  Atendimento,
  RegistroVendaBonificacao,
  EquipamentoComodatado,
  AgendamentoManutencao,
  MembroEquipe,
  EscalaTecnicaSemanal,
  Produto,
  ChatMessage,
  ChatChannel,
  DriveFolder,
  TeamRole
} from '../types';
import {
  INITIAL_CLIENTES,
  INITIAL_EQUIPE,
  INITIAL_EQUIPAMENTOS,
  INITIAL_MANUTENCOES,
  INITIAL_VENDAS_BONIFICACOES,
  INITIAL_ATENDIMENTOS,
  INITIAL_ESCALA_SEMANAL,
  INITIAL_PRODUTOS,
  INITIAL_CHAT_MESSAGES,
  INITIAL_CHAT_CHANNELS,
  INITIAL_DRIVE_FOLDERS
} from '../mockData';

interface AppContextType {
  // Authentication & Session
  isAuthenticated: boolean;
  login: (identifier: string, password: string) => { success: boolean; message: string };
  logout: () => void;
  quickLoginAsUser: (user: MembroEquipe) => void;
  registerUser: (newUser: {
    nome: string;
    username: string;
    email: string;
    whatsapp: string;
    cargo: TeamRole;
    password: string;
  }) => { success: boolean; message: string };
  requestPasswordResetOTP: (
    identifier: string,
    method: 'email' | 'whatsapp'
  ) => { success: boolean; message: string; otpCode?: string; targetValue?: string };
  verifyOTPAndResetPassword: (
    identifier: string,
    otpCode: string,
    newPassword: string
  ) => { success: boolean; message: string };

  // Active User Account & Permissions
  currentUser: MembroEquipe;
  setCurrentUser: (user: MembroEquipe) => void;
  isAdmin: boolean;

  // Data Collections
  clientes: Cliente[];
  equipe: MembroEquipe[];
  equipamentos: EquipamentoComodatado[];
  manutencoes: AgendamentoManutencao[];
  vendasBonificacoes: RegistroVendaBonificacao[];
  atendimentos: Atendimento[];
  escalaTecnica: EscalaTecnicaSemanal[];
  produtos: Produto[];
  chatMessages: ChatMessage[];
  chatChannels: ChatChannel[];
  driveFolders: DriveFolder[];
  
  // Navigation & UI State
  activeTab: string;
  setActiveTab: (tab: string) => void;
  
  isDrawerOpen: boolean;
  setIsDrawerOpen: (open: boolean | ((prev: boolean) => boolean)) => void;

  isAndroidFrame: boolean;
  setIsAndroidFrame: (frame: boolean | ((prev: boolean) => boolean)) => void;
  
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  
  selectedCityFilter: string;
  setSelectedCityFilter: (city: string) => void;
  
  selectedRouteFilter: string;
  setSelectedRouteFilter: (route: string) => void;
  
  selectedClientId: string | null;
  setSelectedClientId: (id: string | null) => void;
  
  // CRUD Actions
  // 1. Clientes
  addCliente: (cliente: Omit<Cliente, 'id'>) => string;
  updateCliente: (cliente: Cliente) => boolean;
  deleteCliente: (id: string) => boolean;
  
  // 2. Atendimentos
  addAtendimento: (atendimento: Omit<Atendimento, 'id'>) => void;
  deleteAtendimento: (id: string) => boolean;
  
  // 3. Vendas & Bonificações
  addVendaBonificacao: (item: Omit<RegistroVendaBonificacao, 'id'>) => void;
  deleteVendaBonificacao: (id: string) => boolean;
  
  // 4. Equipamentos Comodatados
  addEquipamento: (equipamento: Omit<EquipamentoComodatado, 'id'>) => void;
  updateEquipamento: (equipamento: EquipamentoComodatado) => boolean;
  deleteEquipamento: (id: string) => boolean;
  
  // 5. Agendamento Manutenção
  addManutencao: (manutencao: Omit<AgendamentoManutencao, 'id'>) => void;
  updateStatusManutencao: (id: string, status: AgendamentoManutencao['status'], obsTecnico?: string) => boolean;
  deleteManutencao: (id: string) => boolean;
  
  // 6. Equipe
  addMembroEquipe: (membro: Omit<MembroEquipe, 'id'>) => void;
  updateMembroEquipe: (membro: MembroEquipe) => boolean;
  deleteMembroEquipe: (id: string) => boolean;
  
  // 7. Escala Técnica
  addEscalaItem: (item: Omit<EscalaTecnicaSemanal, 'id'>) => void;
  updateEscalaStatus: (id: string, status: EscalaTecnicaSemanal['status']) => boolean;
  deleteEscalaItem: (id: string) => boolean;

  // 8. Produtos
  addProduto: (produto: Omit<Produto, 'id'>) => void;
  updateProduto: (produto: Produto) => boolean;
  deleteProduto: (id: string) => boolean;

  // 9. Chat Equipe
  addChatMessage: (mensagem: Omit<ChatMessage, 'id' | 'dataHora'>) => void;
  updateChatMessage: (id: string, newText: string) => void;
  deleteChatMessage: (id: string) => void;
  addChatChannel: (channel: Omit<ChatChannel, 'id'>) => void;
  deleteChatChannel: (channelId: string) => boolean;

  // 10. Drive Folders
  addDriveFolder: (folder: Omit<DriveFolder, 'id' | 'dataAtualizacao'>) => void;
  deleteDriveFolder: (id: string) => boolean;
  
  resetToDefaultData: () => void;
  notifyAdminOnlyRestriction: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY_PREFIX = 'marquespan_app_v2_';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Team Members State
  const [equipe, setEquipe] = useState<MembroEquipe[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}equipe`);
    return saved ? JSON.parse(saved) : INITIAL_EQUIPE;
  });

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    const savedAuth = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}isAuthenticated`);
    return savedAuth ? JSON.parse(savedAuth) : false; // Start on Login page by default
  });

  // Current Logged-In User Profile (Default: Grasiela Marques - Administrador)
  const [currentUser, setCurrentUser] = useState<MembroEquipe>(() => {
    const savedUserId = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}currentUserId`);
    if (savedUserId) {
      const found = equipe.find(e => e.id === savedUserId);
      if (found) return found;
    }
    return equipe[0] || INITIAL_EQUIPE[0];
  });

  // Pending OTP Store for Password Reset (In Memory)
  const [pendingResetOTP, setPendingResetOTP] = useState<{
    identifier: string;
    otpCode: string;
    method: 'email' | 'whatsapp';
  } | null>(null);

  const isAdmin = currentUser.cargo === 'Administrador' || !!currentUser.isAdmin;

  // Sync current user ID & auth status to local storage
  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}currentUserId`, currentUser.id);
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}isAuthenticated`, JSON.stringify(isAuthenticated));
  }, [isAuthenticated]);

  // Auth Methods
  const login = (identifier: string, pass: string): { success: boolean; message: string } => {
    const cleanId = identifier.trim().toLowerCase();
    const cleanDigits = identifier.replace(/\D/g, '');

    const foundUser = equipe.find(u => {
      const uName = (u.username || '').toLowerCase();
      const uEmail = (u.email || '').toLowerCase();
      const uPhone = (u.telefone || '').replace(/\D/g, '');
      const uWhatsapp = (u.whatsapp || '').replace(/\D/g, '');

      const matchId = 
        uName === cleanId || 
        uEmail === cleanId || 
        (cleanDigits.length >= 8 && (uPhone.includes(cleanDigits) || uWhatsapp.includes(cleanDigits)));
      
      return matchId;
    });

    if (!foundUser) {
      return { success: false, message: 'Usuário, e-mail ou WhatsApp não cadastrado no sistema.' };
    }

    // Default password for preloaded users is '123' if not set
    const validPassword = foundUser.password || '123';
    if (pass !== validPassword) {
      return { success: false, message: 'Senha incorreta. Verifique suas credenciais e tente novamente.' };
    }

    setCurrentUser(foundUser);
    setIsAuthenticated(true);
    return { success: true, message: `Bem-vindo de volta, ${foundUser.nome}!` };
  };

  const quickLoginAsUser = (user: MembroEquipe) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const registerUser = (newUser: {
    nome: string;
    username: string;
    email: string;
    whatsapp: string;
    cargo: TeamRole;
    password: string;
  }): { success: boolean; message: string } => {
    const cleanUsername = newUser.username.trim().toLowerCase();
    const cleanEmail = newUser.email.trim().toLowerCase();
    const cleanWhatsapp = newUser.whatsapp.replace(/\D/g, '');

    // Check duplicate username or email
    const duplicate = equipe.find(
      u => (u.username || '').toLowerCase() === cleanUsername || (u.email || '').toLowerCase() === cleanEmail
    );

    if (duplicate) {
      return { success: false, message: 'Já existe um usuário cadastrado com este Nome de Usuário ou E-mail.' };
    }

    const createdMember: MembroEquipe = {
      id: `eq-${Date.now()}`,
      nome: newUser.nome.trim(),
      cargo: newUser.cargo,
      email: cleanEmail,
      telefone: newUser.whatsapp,
      whatsapp: cleanWhatsapp,
      username: cleanUsername,
      password: newUser.password,
      cidadesAtendidas: ['Todas as Regiões'],
      status: 'Ativo',
      isAdmin: newUser.cargo === 'Administrador'
    };

    setEquipe(prev => [...prev, createdMember]);
    setCurrentUser(createdMember);
    setIsAuthenticated(true);

    return { success: true, message: `Conta criada com sucesso! Seja bem-vindo(a), ${createdMember.nome}.` };
  };

  const requestPasswordResetOTP = (
    identifier: string,
    method: 'email' | 'whatsapp'
  ): { success: boolean; message: string; otpCode?: string; targetValue?: string } => {
    const cleanId = identifier.trim().toLowerCase();
    const cleanDigits = identifier.replace(/\D/g, '');

    const foundUser = equipe.find(u => {
      const uName = (u.username || '').toLowerCase();
      const uEmail = (u.email || '').toLowerCase();
      const uPhone = (u.telefone || '').replace(/\D/g, '');
      const uWhatsapp = (u.whatsapp || '').replace(/\D/g, '');

      return (
        uName === cleanId ||
        uEmail === cleanId ||
        (cleanDigits.length >= 8 && (uPhone.includes(cleanDigits) || uWhatsapp.includes(cleanDigits)))
      );
    });

    if (!foundUser) {
      return { success: false, message: 'Usuário não encontrado com os dados informados.' };
    }

    // Generate random 6-digit OTP code
    const generatedCode = Math.floor(100000 + Math.random() * 900000).toString();
    
    setPendingResetOTP({
      identifier: foundUser.username || foundUser.email,
      otpCode: generatedCode,
      method
    });

    const targetVal = method === 'whatsapp' 
      ? (foundUser.whatsapp || foundUser.telefone || 'seu número de WhatsApp')
      : (foundUser.email || 'seu e-mail');

    return {
      success: true,
      message: `Código de verificação de 6 dígitos enviado para ${targetVal}!`,
      otpCode: generatedCode,
      targetValue: targetVal
    };
  };

  const verifyOTPAndResetPassword = (
    identifier: string,
    otpCode: string,
    newPassword: string
  ): { success: boolean; message: string } => {
    if (!pendingResetOTP || pendingResetOTP.otpCode !== otpCode.trim()) {
      return { success: false, message: 'Código de verificação inválido ou expirado. Verifique o código e tente novamente.' };
    }

    const cleanId = identifier.trim().toLowerCase();
    const cleanDigits = identifier.replace(/\D/g, '');

    const foundUser = equipe.find(u => {
      const uName = (u.username || '').toLowerCase();
      const uEmail = (u.email || '').toLowerCase();
      const uPhone = (u.telefone || '').replace(/\D/g, '');
      const uWhatsapp = (u.whatsapp || '').replace(/\D/g, '');

      return (
        uName === cleanId ||
        uEmail === cleanId ||
        (cleanDigits.length >= 8 && (uPhone.includes(cleanDigits) || uWhatsapp.includes(cleanDigits)))
      );
    });

    if (!foundUser) {
      return { success: false, message: 'Usuário não encontrado.' };
    }

    // Update password in team list
    setEquipe(prev =>
      prev.map(u => (u.id === foundUser.id ? { ...u, password: newPassword } : u))
    );

    // Clear reset token
    setPendingResetOTP(null);

    return { success: true, message: 'Sua senha foi redefinida com sucesso! Você já pode fazer login.' };
  };

  // Clients State
  const [clientes, setClientes] = useState<Cliente[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}clientes`);
    return saved ? JSON.parse(saved) : INITIAL_CLIENTES;
  });

  // Equipment State
  const [equipamentos, setEquipamentos] = useState<EquipamentoComodatado[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}equipamentos`);
    return saved ? JSON.parse(saved) : INITIAL_EQUIPAMENTOS;
  });

  // Maintenance State
  const [manutencoes, setManutencoes] = useState<AgendamentoManutencao[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}manutencoes`);
    return saved ? JSON.parse(saved) : INITIAL_MANUTENCOES;
  });

  // Sales & Bonuses State
  const [vendasBonificacoes, setVendasBonificacoes] = useState<RegistroVendaBonificacao[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}vendasBonificacoes`);
    return saved ? JSON.parse(saved) : INITIAL_VENDAS_BONIFICACOES;
  });

  // Interactions State
  const [atendimentos, setAtendimentos] = useState<Atendimento[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}atendimentos`);
    return saved ? JSON.parse(saved) : INITIAL_ATENDIMENTOS;
  });

  // Weekly Technical Schedule State
  const [escalaTecnica, setEscalaTecnica] = useState<EscalaTecnicaSemanal[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}escalaTecnica`);
    return saved ? JSON.parse(saved) : INITIAL_ESCALA_SEMANAL;
  });

  // Products Catalog State
  const [produtos, setProdutos] = useState<Produto[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}produtos`);
    return saved ? JSON.parse(saved) : INITIAL_PRODUTOS;
  });

  // Chat Messages & Channels State
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}chatMessages`);
    return saved ? JSON.parse(saved) : INITIAL_CHAT_MESSAGES;
  });

  const [chatChannels, setChatChannels] = useState<ChatChannel[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}chatChannels`);
    return saved ? JSON.parse(saved) : INITIAL_CHAT_CHANNELS;
  });

  // Drive Folders State
  const [driveFolders, setDriveFolders] = useState<DriveFolder[]>(() => {
    const saved = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}driveFolders`);
    return saved ? JSON.parse(saved) : INITIAL_DRIVE_FOLDERS;
  });

  // UI Filters & Active View State
  const [activeTab, setActiveTab] = useState<string>('clientes');
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [isAndroidFrame, setIsAndroidFrame] = useState<boolean>(true); // Default to Android Phone view
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCityFilter, setSelectedCityFilter] = useState<string>('Todas');
  const [selectedRouteFilter, setSelectedRouteFilter] = useState<string>('Todas');
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);

  // Helper for Firestore Sync
  const cleanDataForFirestore = (obj: any): any => {
    if (obj === null || obj === undefined) return null;
    if (Array.isArray(obj)) {
      return obj.map(item => cleanDataForFirestore(item));
    }
    if (typeof obj === 'object' && !(obj instanceof Date)) {
      const cleaned: any = {};
      Object.keys(obj).forEach(key => {
        const val = obj[key];
        if (val !== undefined) {
          cleaned[key] = cleanDataForFirestore(val);
        }
      });
      return cleaned;
    }
    return obj;
  };

  const saveToFirestore = async (colName: string, id: string, data: any) => {
    try {
      const cleaned = cleanDataForFirestore(data);
      await setDoc(doc(db, colName, id), cleaned, { merge: true });
    } catch (err) {
      console.error(`Error saving to Firestore [${colName}]:`, err);
    }
  };

  const deleteFromFirestore = async (colName: string, id: string) => {
    try {
      await deleteDoc(doc(db, colName, id));
    } catch (err) {
      console.error(`Error deleting from Firestore [${colName}]:`, err);
    }
  };

  // 1. Initial Firestore Seed & Real-Time Sync Listeners
  useEffect(() => {
    const seedAndSubscribe = async () => {
      // Helper to seed if empty
      const seedIfEmpty = async <T extends { id: string }>(colName: string, initialData: T[]) => {
        try {
          const snap = await getDocs(collection(db, colName));
          if (snap.empty) {
            const batch = writeBatch(db);
            initialData.forEach(item => {
              const cleaned = cleanDataForFirestore(item);
              batch.set(doc(db, colName, item.id), cleaned);
            });
            await batch.commit();
          }
        } catch (e) {
          console.warn(`Firestore seed skipped for ${colName}`, e);
        }
      };

      await seedIfEmpty('clientes', INITIAL_CLIENTES);
      await seedIfEmpty('equipe', INITIAL_EQUIPE);
      await seedIfEmpty('equipamentos', INITIAL_EQUIPAMENTOS);
      await seedIfEmpty('manutencoes', INITIAL_MANUTENCOES);
      await seedIfEmpty('vendasBonificacoes', INITIAL_VENDAS_BONIFICACOES);
      await seedIfEmpty('atendimentos', INITIAL_ATENDIMENTOS);
      await seedIfEmpty('escalaTecnica', INITIAL_ESCALA_SEMANAL);
      await seedIfEmpty('produtos', INITIAL_PRODUTOS);
      await seedIfEmpty('chatMessages', INITIAL_CHAT_MESSAGES);
      await seedIfEmpty('chatChannels', INITIAL_CHAT_CHANNELS);
      await seedIfEmpty('driveFolders', INITIAL_DRIVE_FOLDERS);
    };

    seedAndSubscribe();

    // Subscribe to real-time Firestore updates across all devices
    const unsubClientes = onSnapshot(
      collection(db, 'clientes'),
      (snap) => {
        const items = snap.docs.map(doc => ({ ...doc.data(), id: doc.id } as Cliente));
        if (items.length > 0) setClientes(items);
      },
      (err) => console.error('Firestore Clientes Error:', err)
    );

    const unsubEquipe = onSnapshot(
      collection(db, 'equipe'),
      (snap) => {
        const items = snap.docs.map(doc => ({ ...doc.data(), id: doc.id } as MembroEquipe));
        if (items.length > 0) setEquipe(items);
      },
      (err) => console.error('Firestore Equipe Error:', err)
    );

    const unsubEquipamentos = onSnapshot(
      collection(db, 'equipamentos'),
      (snap) => {
        const items = snap.docs.map(doc => ({ ...doc.data(), id: doc.id } as EquipamentoComodatado));
        if (items.length > 0) setEquipamentos(items);
      },
      (err) => console.error('Firestore Equipamentos Error:', err)
    );

    const unsubManutencoes = onSnapshot(
      collection(db, 'manutencoes'),
      (snap) => {
        const items = snap.docs.map(doc => ({ ...doc.data(), id: doc.id } as AgendamentoManutencao));
        if (items.length > 0) setManutencoes(items);
      },
      (err) => console.error('Firestore Manutenções Error:', err)
    );

    const unsubVendas = onSnapshot(
      collection(db, 'vendasBonificacoes'),
      (snap) => {
        const items = snap.docs.map(doc => ({ ...doc.data(), id: doc.id } as RegistroVendaBonificacao));
        if (items.length > 0) setVendasBonificacoes(items);
      },
      (err) => console.error('Firestore Vendas Error:', err)
    );

    const unsubAtendimentos = onSnapshot(
      collection(db, 'atendimentos'),
      (snap) => {
        const items = snap.docs.map(doc => ({ ...doc.data(), id: doc.id } as Atendimento));
        if (items.length > 0) setAtendimentos(items);
      },
      (err) => console.error('Firestore Atendimentos Error:', err)
    );

    const unsubEscala = onSnapshot(
      collection(db, 'escalaTecnica'),
      (snap) => {
        const items = snap.docs.map(doc => ({ ...doc.data(), id: doc.id } as EscalaTecnicaSemanal));
        if (items.length > 0) setEscalaTecnica(items);
      },
      (err) => console.error('Firestore Escala Error:', err)
    );

    const unsubProdutos = onSnapshot(
      collection(db, 'produtos'),
      (snap) => {
        const items = snap.docs.map(doc => ({ ...doc.data(), id: doc.id } as Produto));
        if (items.length > 0) setProdutos(items);
      },
      (err) => console.error('Firestore Produtos Error:', err)
    );

    const unsubChatMsg = onSnapshot(
      collection(db, 'chatMessages'),
      (snap) => {
        const items = snap.docs.map(doc => ({ ...doc.data(), id: doc.id } as ChatMessage));
        if (items.length > 0) setChatMessages(items);
      },
      (err) => console.error('Firestore ChatMsg Error:', err)
    );

    const unsubChatChan = onSnapshot(
      collection(db, 'chatChannels'),
      (snap) => {
        const items = snap.docs.map(doc => ({ ...doc.data(), id: doc.id } as ChatChannel));
        if (items.length > 0) setChatChannels(items);
      },
      (err) => console.error('Firestore ChatChan Error:', err)
    );

    const unsubDrive = onSnapshot(
      collection(db, 'driveFolders'),
      (snap) => {
        const items = snap.docs.map(doc => ({ ...doc.data(), id: doc.id } as DriveFolder));
        if (items.length > 0) setDriveFolders(items);
      },
      (err) => console.error('Firestore Drive Error:', err)
    );

    return () => {
      unsubClientes();
      unsubEquipe();
      unsubEquipamentos();
      unsubManutencoes();
      unsubVendas();
      unsubAtendimentos();
      unsubEscala();
      unsubProdutos();
      unsubChatMsg();
      unsubChatChan();
      unsubDrive();
    };
  }, []);

  // Sync state to local storage backup
  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}clientes`, JSON.stringify(clientes));
  }, [clientes]);

  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}equipe`, JSON.stringify(equipe));
  }, [equipe]);

  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}equipamentos`, JSON.stringify(equipamentos));
  }, [equipamentos]);

  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}manutencoes`, JSON.stringify(manutencoes));
  }, [manutencoes]);

  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}vendasBonificacoes`, JSON.stringify(vendasBonificacoes));
  }, [vendasBonificacoes]);

  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}atendimentos`, JSON.stringify(atendimentos));
  }, [atendimentos]);

  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}escalaTecnica`, JSON.stringify(escalaTecnica));
  }, [escalaTecnica]);

  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}produtos`, JSON.stringify(produtos));
  }, [produtos]);

  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}chatMessages`, JSON.stringify(chatMessages));
  }, [chatMessages]);

  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}chatChannels`, JSON.stringify(chatChannels));
  }, [chatChannels]);

  useEffect(() => {
    localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}driveFolders`, JSON.stringify(driveFolders));
  }, [driveFolders]);

  // Helper notification when non-admin attempts an edit/delete
  const notifyAdminOnlyRestriction = () => {
    alert(`🔒 Acesso Restrito: Apenas o Administrador possui permissão para alterar ou excluir registros. Seu perfil atual é "${currentUser.cargo}". Qualquer membro da equipe pode criar e inserir novas informações.`);
  };

  // CRUD Implementations with Permission Enforcement

  // 1. Clientes
  const addCliente = (clienteData: Omit<Cliente, 'id'>): string => {
    // Everyone can create/insert
    const newId = `cli-${Date.now()}`;
    const newCliente: Cliente = { ...clienteData, id: newId };
    setClientes((prev) => [newCliente, ...prev]);
    saveToFirestore('clientes', newId, newCliente);
    return newId;
  };

  const updateCliente = (cliente: Cliente): boolean => {
    if (!isAdmin) {
      notifyAdminOnlyRestriction();
      return false;
    }
    setClientes((prev) => prev.map((c) => (c.id === cliente.id ? cliente : c)));
    saveToFirestore('clientes', cliente.id, cliente);
    return true;
  };

  const deleteCliente = (id: string): boolean => {
    if (!isAdmin) {
      notifyAdminOnlyRestriction();
      return false;
    }
    setClientes((prev) => prev.filter((c) => c.id !== id));
    deleteFromFirestore('clientes', id);
    return true;
  };

  // 2. Atendimentos
  const addAtendimento = (atendimentoData: Omit<Atendimento, 'id'>) => {
    const newId = `atd-${Date.now()}`;
    const newAtd: Atendimento = { ...atendimentoData, id: newId };
    setAtendimentos((prev) => [newAtd, ...prev]);
    saveToFirestore('atendimentos', newId, newAtd);
  };

  const deleteAtendimento = (id: string): boolean => {
    if (!isAdmin) {
      notifyAdminOnlyRestriction();
      return false;
    }
    setAtendimentos((prev) => prev.filter((a) => a.id !== id));
    deleteFromFirestore('atendimentos', id);
    return true;
  };

  // 3. Vendas & Bonificações
  const addVendaBonificacao = (itemData: Omit<RegistroVendaBonificacao, 'id'>) => {
    const newId = `vb-${Date.now()}`;
    const newItem: RegistroVendaBonificacao = { ...itemData, id: newId };
    setVendasBonificacoes((prev) => [newItem, ...prev]);
    saveToFirestore('vendasBonificacoes', newId, newItem);
  };

  const deleteVendaBonificacao = (id: string): boolean => {
    if (!isAdmin) {
      notifyAdminOnlyRestriction();
      return false;
    }
    setVendasBonificacoes((prev) => prev.filter((v) => v.id !== id));
    deleteFromFirestore('vendasBonificacoes', id);
    return true;
  };

  // 4. Equipamentos
  const addEquipamento = (equipamentoData: Omit<EquipamentoComodatado, 'id'>) => {
    const newId = `eqp-${Date.now()}`;
    const newEqp: EquipamentoComodatado = { ...equipamentoData, id: newId };
    setEquipamentos((prev) => [newEqp, ...prev]);
    saveToFirestore('equipamentos', newId, newEqp);
  };

  const updateEquipamento = (equipamento: EquipamentoComodatado): boolean => {
    if (!isAdmin) {
      notifyAdminOnlyRestriction();
      return false;
    }
    setEquipamentos((prev) => prev.map((e) => (e.id === equipamento.id ? equipamento : e)));
    saveToFirestore('equipamentos', equipamento.id, equipamento);
    return true;
  };

  const deleteEquipamento = (id: string): boolean => {
    if (!isAdmin) {
      notifyAdminOnlyRestriction();
      return false;
    }
    setEquipamentos((prev) => prev.filter((e) => e.id !== id));
    deleteFromFirestore('equipamentos', id);
    return true;
  };

  // 5. Manutenções
  const addManutencao = (manutencaoData: Omit<AgendamentoManutencao, 'id'>) => {
    const newId = `man-${Date.now()}`;
    const newMan: AgendamentoManutencao = { ...manutencaoData, id: newId };
    setManutencoes((prev) => [newMan, ...prev]);
    saveToFirestore('manutencoes', newId, newMan);
  };

  const updateStatusManutencao = (id: string, status: AgendamentoManutencao['status'], obsTecnico?: string): boolean => {
    let updatedMan: AgendamentoManutencao | undefined;
    setManutencoes((prev) =>
      prev.map((m) => {
        if (m.id === id) {
          updatedMan = { ...m, status, ...(obsTecnico !== undefined ? { observacoesTecnico: obsTecnico } : {}) };
          return updatedMan;
        }
        return m;
      })
    );
    if (updatedMan) {
      saveToFirestore('manutencoes', id, updatedMan);
    }
    return true;
  };

  const deleteManutencao = (id: string): boolean => {
    if (!isAdmin) {
      notifyAdminOnlyRestriction();
      return false;
    }
    setManutencoes((prev) => prev.filter((m) => m.id !== id));
    deleteFromFirestore('manutencoes', id);
    return true;
  };

  // 6. Equipe
  const addMembroEquipe = (membroData: Omit<MembroEquipe, 'id'>) => {
    const newId = `eq-${Date.now()}`;
    const newMembro: MembroEquipe = { ...membroData, id: newId };
    setEquipe((prev) => [...prev, newMembro]);
    saveToFirestore('equipe', newId, newMembro);
  };

  const updateMembroEquipe = (membro: MembroEquipe): boolean => {
    if (!isAdmin) {
      notifyAdminOnlyRestriction();
      return false;
    }
    setEquipe((prev) => prev.map((m) => (m.id === membro.id ? membro : m)));
    saveToFirestore('equipe', membro.id, membro);
    return true;
  };

  const deleteMembroEquipe = (id: string): boolean => {
    if (!isAdmin) {
      notifyAdminOnlyRestriction();
      return false;
    }
    setEquipe((prev) => prev.filter((m) => m.id !== id));
    deleteFromFirestore('equipe', id);
    return true;
  };

  // 7. Escala Técnica
  const addEscalaItem = (itemData: Omit<EscalaTecnicaSemanal, 'id'>) => {
    const newId = `esc-${Date.now()}`;
    const newItem: EscalaTecnicaSemanal = { ...itemData, id: newId };
    setEscalaTecnica((prev) => [newItem, ...prev]);
    saveToFirestore('escalaTecnica', newId, newItem);
  };

  const updateEscalaStatus = (id: string, status: EscalaTecnicaSemanal['status']): boolean => {
    let updated: EscalaTecnicaSemanal | undefined;
    setEscalaTecnica((prev) => prev.map((e) => {
      if (e.id === id) {
        updated = { ...e, status };
        return updated;
      }
      return e;
    }));
    if (updated) {
      saveToFirestore('escalaTecnica', id, updated);
    }
    return true;
  };

  const deleteEscalaItem = (id: string): boolean => {
    if (!isAdmin) {
      notifyAdminOnlyRestriction();
      return false;
    }
    setEscalaTecnica((prev) => prev.filter((e) => e.id !== id));
    deleteFromFirestore('escalaTecnica', id);
    return true;
  };

  // 8. Produtos
  const addProduto = (produtoData: Omit<Produto, 'id'>) => {
    const newId = `prod-${Date.now()}`;
    const newProd: Produto = { ...produtoData, id: newId };
    setProdutos((prev) => [newProd, ...prev]);
    saveToFirestore('produtos', newId, newProd);
  };

  const updateProduto = (produto: Produto): boolean => {
    if (!isAdmin) {
      notifyAdminOnlyRestriction();
      return false;
    }
    setProdutos((prev) => prev.map((p) => (p.id === produto.id ? produto : p)));
    saveToFirestore('produtos', produto.id, produto);
    return true;
  };

  const deleteProduto = (id: string): boolean => {
    if (!isAdmin) {
      notifyAdminOnlyRestriction();
      return false;
    }
    setProdutos((prev) => prev.filter((p) => p.id !== id));
    deleteFromFirestore('produtos', id);
    return true;
  };

  // 9. Chat
  const addChatMessage = (msgData: Omit<ChatMessage, 'id' | 'dataHora'>) => {
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const newMsg: ChatMessage = {
      ...msgData,
      id: `msg-${Date.now()}`,
      dataHora: formattedDate
    };
    setChatMessages((prev) => [...prev, newMsg]);
    saveToFirestore('chatMessages', newMsg.id, newMsg);
  };

  const updateChatMessage = (id: string, newText: string) => {
    let updated: ChatMessage | undefined;
    setChatMessages((prev) =>
      prev.map((msg) => {
        if (msg.id === id) {
          updated = { ...msg, mensagem: newText, editada: true };
          return updated;
        }
        return msg;
      })
    );
    if (updated) {
      saveToFirestore('chatMessages', id, updated);
    }
  };

  const deleteChatMessage = (id: string) => {
    setChatMessages((prev) => prev.filter((msg) => msg.id !== id));
    deleteFromFirestore('chatMessages', id);
  };

  const addChatChannel = (channelData: Omit<ChatChannel, 'id'>) => {
    const formattedId = channelData.label
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]/g, '-');
    const channelId = `#${formattedId}-${Date.now().toString().slice(-4)}`;
    
    const newChannel: ChatChannel = {
      ...channelData,
      id: channelId
    };
    setChatChannels((prev) => [...prev, newChannel]);
    saveToFirestore('chatChannels', channelId, newChannel);
  };

  const deleteChatChannel = (channelId: string): boolean => {
    if (!isAdmin) {
      notifyAdminOnlyRestriction();
      return false;
    }
    setChatChannels((prev) => prev.filter((c) => c.id !== channelId));
    deleteFromFirestore('chatChannels', channelId);
    setChatMessages((prev) => prev.filter((m) => m.canal !== channelId));
    return true;
  };

  // 10. Drive Folders
  const addDriveFolder = (folderData: Omit<DriveFolder, 'id' | 'dataAtualizacao'>) => {
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const newFolder: DriveFolder = {
      ...folderData,
      id: `drive-${Date.now()}`,
      dataAtualizacao: formattedDate
    };
    setDriveFolders((prev) => [newFolder, ...prev]);
    saveToFirestore('driveFolders', newFolder.id, newFolder);
  };

  const deleteDriveFolder = (id: string): boolean => {
    if (!isAdmin) {
      notifyAdminOnlyRestriction();
      return false;
    }
    setDriveFolders((prev) => prev.filter((f) => f.id !== id));
    deleteFromFirestore('driveFolders', id);
    return true;
  };

  const resetToDefaultData = () => {
    if (window.confirm('Deseja restaurar todos os dados para a versão padrão da Marquespan Alimentos?')) {
      setClientes(INITIAL_CLIENTES);
      setEquipe(INITIAL_EQUIPE);
      setCurrentUser(INITIAL_EQUIPE[0]);
      setEquipamentos(INITIAL_EQUIPAMENTOS);
      setManutencoes(INITIAL_MANUTENCOES);
      setVendasBonificacoes(INITIAL_VENDAS_BONIFICACOES);
      setAtendimentos(INITIAL_ATENDIMENTOS);
      setEscalaTecnica(INITIAL_ESCALA_SEMANAL);
      setProdutos(INITIAL_PRODUTOS);
      setChatMessages(INITIAL_CHAT_MESSAGES);
      setChatChannels(INITIAL_CHAT_CHANNELS);
      setDriveFolders(INITIAL_DRIVE_FOLDERS);
      localStorage.clear();
    }
  };

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        login,
        logout,
        quickLoginAsUser,
        registerUser,
        requestPasswordResetOTP,
        verifyOTPAndResetPassword,
        currentUser,
        setCurrentUser,
        isAdmin,
        clientes,
        equipe,
        equipamentos,
        manutencoes,
        vendasBonificacoes,
        atendimentos,
        escalaTecnica,
        produtos,
        chatMessages,
        chatChannels,
        driveFolders,
        activeTab,
        setActiveTab,
        isDrawerOpen,
        setIsDrawerOpen,
        isAndroidFrame,
        setIsAndroidFrame,
        searchTerm,
        setSearchTerm,
        selectedCityFilter,
        setSelectedCityFilter,
        selectedRouteFilter,
        setSelectedRouteFilter,
        selectedClientId,
        setSelectedClientId,
        addCliente,
        updateCliente,
        deleteCliente,
        addAtendimento,
        deleteAtendimento,
        addVendaBonificacao,
        deleteVendaBonificacao,
        addEquipamento,
        updateEquipamento,
        deleteEquipamento,
        addManutencao,
        updateStatusManutencao,
        deleteManutencao,
        addMembroEquipe,
        updateMembroEquipe,
        deleteMembroEquipe,
        addEscalaItem,
        updateEscalaStatus,
        deleteEscalaItem,
        addProduto,
        updateProduto,
        deleteProduto,
        addChatMessage,
        updateChatMessage,
        deleteChatMessage,
        addChatChannel,
        deleteChatChannel,
        addDriveFolder,
        deleteDriveFolder,
        resetToDefaultData,
        notifyAdminOnlyRestriction
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
