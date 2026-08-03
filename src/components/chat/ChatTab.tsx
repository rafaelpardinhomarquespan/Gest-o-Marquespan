import React, { useState, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { ChatMessage, ChatChannel, ChatAttachment, TeamRole } from '../../types';
import { 
  MessageSquare, 
  Send, 
  Hash, 
  Users, 
  Store, 
  Paperclip, 
  Clock, 
  ShieldCheck, 
  Sparkles,
  CheckCheck,
  Plus,
  Pencil,
  Trash2,
  Lock,
  Globe,
  FileText,
  Image as ImageIcon,
  FileAudio,
  FileVideo,
  X,
  Download,
  Eye,
  Check
} from 'lucide-react';

export const ChatTab: React.FC = () => {
  const { 
    currentUser, 
    chatMessages, 
    chatChannels,
    addChatMessage, 
    updateChatMessage,
    deleteChatMessage,
    addChatChannel,
    deleteChatChannel,
    equipe,
    clientes 
  } = useApp();

  const [activeChannel, setActiveChannel] = useState<string>('#geral');
  const [newMessageText, setNewMessageText] = useState<string>('');
  const [selectedClientAttachmentId, setSelectedClientAttachmentId] = useState<string>('');
  const [pendingAttachments, setPendingAttachments] = useState<ChatAttachment[]>([]);
  const [showMobileList, setShowMobileList] = useState<boolean>(true);

  // Edit Message State
  const [editingMessageId, setEditingMessageId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState<string>('');

  // Create Channel Modal State
  const [isCreateChannelOpen, setIsCreateChannelOpen] = useState<boolean>(false);
  const [newChannelLabel, setNewChannelLabel] = useState<string>('');
  const [newChannelDesc, setNewChannelDesc] = useState<string>('');
  const [newChannelColor, setNewChannelColor] = useState<string>('bg-amber-500/20 text-amber-400 border-amber-500/30');
  const [isRestricted, setIsRestricted] = useState<boolean>(false);
  const [selectedMemberIds, setSelectedMemberIds] = useState<string[]>([]);

  // Image Preview Modal
  const [previewImageUrl, setPreviewImageUrl] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Access Control for Channels:
  // Admin sees ALL channels. Non-admin users see public channels or channels where they are listed in membrosIds.
  const visibleChannels = chatChannels.filter(ch => {
    if (currentUser.isAdmin) return true;
    if (!ch.membrosIds || ch.membrosIds.length === 0) return true;
    return ch.membrosIds.includes(currentUser.id);
  });

  const channelMessages = chatMessages.filter(m => m.canal === activeChannel);
  const currentChannelObj = chatChannels.find(c => c.id === activeChannel) || chatChannels[0];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessageText.trim() && pendingAttachments.length === 0) return;

    const attachedClient = clientes.find(c => c.id === selectedClientAttachmentId);

    addChatMessage({
      autorId: currentUser.id,
      autorNome: currentUser.nome,
      autorRole: currentUser.cargo as TeamRole,
      canal: activeChannel,
      mensagem: newMessageText.trim(),
      clienteAnexoId: attachedClient ? attachedClient.id : undefined,
      clienteAnexoNome: attachedClient ? attachedClient.nomeFantasia : undefined,
      anexos: pendingAttachments.length > 0 ? pendingAttachments : undefined
    });

    setNewMessageText('');
    setSelectedClientAttachmentId('');
    setPendingAttachments([]);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file: File) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const url = event.target?.result as string;
        let type: ChatAttachment['type'] = 'document';

        if (file.type.startsWith('image/')) type = 'image';
        else if (file.type.startsWith('audio/')) type = 'audio';
        else if (file.type.startsWith('video/')) type = 'video';

        const sizeInMb = (file.size / (1024 * 1024)).toFixed(2);
        const formattedSize = file.size > 1024 * 1024 ? `${sizeInMb} MB` : `${Math.round(file.size / 1024)} KB`;

        const newAttachment: ChatAttachment = {
          type,
          name: file.name,
          url,
          size: formattedSize
        };

        setPendingAttachments((prev) => [...prev, newAttachment]);
      };
      reader.readAsDataURL(file);
    });

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRemovePendingAttachment = (index: number) => {
    setPendingAttachments((prev) => prev.filter((_, i) => i !== index));
  };

  const handleStartEditMessage = (msg: ChatMessage) => {
    setEditingMessageId(msg.id);
    setEditingText(msg.mensagem);
  };

  const handleSaveEditMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMessageId || !editingText.trim()) return;

    updateChatMessage(editingMessageId, editingText.trim());
    setEditingMessageId(null);
    setEditingText('');
  };

  const handleDeleteMessage = (msgId: string) => {
    if (window.confirm('Tem certeza que deseja excluir esta mensagem para todos os usuários do chat?')) {
      deleteChatMessage(msgId);
    }
  };

  const handleCreateChannel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChannelLabel.trim()) return;

    const channelData: Omit<ChatChannel, 'id'> = {
      label: newChannelLabel.trim(),
      desc: newChannelDesc.trim() || 'Canal exclusivo da equipe Marquespan',
      color: newChannelColor,
      membrosIds: isRestricted ? selectedMemberIds : [],
      criadorId: currentUser.id,
      criadorNome: currentUser.nome
    };

    addChatChannel(channelData);

    setNewChannelLabel('');
    setNewChannelDesc('');
    setIsRestricted(false);
    setSelectedMemberIds([]);
    setIsCreateChannelOpen(false);
  };

  const toggleMemberSelection = (memberId: string) => {
    setSelectedMemberIds((prev) =>
      prev.includes(memberId)
        ? prev.filter((id) => id !== memberId)
        : [...prev, memberId]
    );
  };

  const presetMessages = [
    'Visita técnica realizada com sucesso no cliente.',
    'Equipamento regulado e liberado para forneamento.',
    'Aguardando aprovação de comodato do forno turbo.',
    'Consulte a nova tabela de preços no Drive de Documentos.',
    'Rota concluída no período da manhã.'
  ];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden min-h-[600px] flex flex-col md:flex-row">
      
      {/* Sidebar: Channels & Group List */}
      <div className={`w-full md:w-80 bg-slate-950 border-r border-slate-800 p-3 sm:p-4 shrink-0 flex flex-col justify-between ${
        !showMobileList ? 'hidden md:flex' : 'flex'
      }`}>
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30 font-bold shrink-0">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-bold text-slate-100 text-sm truncate">WhatsApp Equipe Marquespan</h3>
                <p className="text-[10px] text-slate-400">Canais de Conversa Internos</p>
              </div>
            </div>
          </div>

          {/* Action Bar: Create Group / Channel Button */}
          <div className="mt-3 mb-2 flex items-center justify-between">
            <span className="text-[11px] uppercase font-bold text-slate-500 px-1">Canais da Equipe</span>
            <button
              onClick={() => setIsCreateChannelOpen(true)}
              className="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-[11px] font-bold flex items-center gap-1 shadow-md shadow-amber-500/20 transition-all cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Criar Canal
            </button>
          </div>

          {/* Channels List */}
          <div className="space-y-1.5 overflow-y-auto max-h-[400px] pr-1 scrollbar-thin">
            {visibleChannels.map((ch) => {
              const msgs = chatMessages.filter(m => m.canal === ch.id);
              const count = msgs.length;
              const lastMsg = msgs[msgs.length - 1];
              const isActive = activeChannel === ch.id;
              const isPrivateChannel = ch.membrosIds && ch.membrosIds.length > 0;

              return (
                <div key={ch.id} className="relative group">
                  <button
                    onClick={() => {
                      setActiveChannel(ch.id);
                      setShowMobileList(false);
                    }}
                    className={`w-full text-left p-2.5 rounded-xl transition-all cursor-pointer border flex items-center gap-2.5 relative ${
                      isActive
                        ? 'bg-amber-500/15 border-amber-500/50 text-white shadow-md'
                        : 'bg-slate-900/60 border-slate-800/80 text-slate-300 hover:bg-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {/* Channel Icon */}
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 border font-bold ${ch.color || 'bg-slate-800 text-slate-300 border-slate-700'}`}>
                      <Hash className="w-4 h-4" />
                    </div>

                    {/* Channel Details */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 min-w-0">
                          <h4 className={`text-xs font-bold truncate ${isActive ? 'text-amber-300' : 'text-slate-100'}`}>
                            {ch.id}
                          </h4>
                          {isPrivateChannel ? (
                            <Lock className="w-3 h-3 text-amber-400 shrink-0" title="Canal Restrito a Integrantes" />
                          ) : (
                            <Globe className="w-3 h-3 text-slate-500 shrink-0" title="Canal Público para Toda Equipe" />
                          )}
                        </div>

                        {lastMsg && (
                          <span className="text-[9px] text-slate-500 shrink-0 ml-1">
                            {lastMsg.dataHora.split(' ')[1] || lastMsg.dataHora}
                          </span>
                        )}
                      </div>

                      <p className="text-[10px] text-slate-400 truncate mt-0.5 leading-tight">
                        {lastMsg ? `${lastMsg.autorNome.split(' ')[0]}: ${lastMsg.mensagem}` : ch.desc}
                      </p>
                    </div>

                    {/* Message Badge Counter */}
                    {count > 0 && (
                      <div className={`text-[10px] font-black px-2 py-0.5 rounded-full shrink-0 ${
                        isActive ? 'bg-amber-400 text-slate-950' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      }`}>
                        {count}
                      </div>
                    )}
                  </button>

                  {/* Delete Channel Option (Admin Only - available for any channel except #geral) */}
                  {currentUser.isAdmin && ch.id !== '#geral' && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (window.confirm(`Deseja realmente excluir o canal ${ch.id} e todas as suas mensagens?`)) {
                          deleteChatChannel(ch.id);
                          if (activeChannel === ch.id) setActiveChannel('#geral');
                        }
                      }}
                      className="p-1.5 text-red-400 hover:text-red-200 hover:bg-red-950/80 bg-slate-900 border border-slate-700 hover:border-red-600 rounded-lg shrink-0 transition-colors cursor-pointer"
                      title="Excluir Canal (Apenas Administrador)"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Current Active Account Card */}
        <div className="mt-4 pt-3 border-t border-slate-800 text-xs text-slate-300 bg-slate-900/80 p-3 rounded-xl border border-slate-800">
          <div className="text-[10px] text-slate-400 uppercase font-bold">Logado como:</div>
          <div className="font-bold text-amber-300 mt-0.5 flex items-center gap-1">
            {currentUser.nome}
            {currentUser.cargo === 'Administrador' && <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />}
          </div>
          <div className="text-[10px] text-slate-400">{currentUser.cargo}</div>
        </div>
      </div>

      {/* Main Chat Feed Area */}
      <div className={`flex-1 flex flex-col justify-between bg-slate-900 ${
        showMobileList ? 'hidden md:flex' : 'flex'
      }`}>
        
        {/* Channel Header Bar */}
        <div className="bg-slate-900 border-b border-slate-800 px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowMobileList(true)}
              className="md:hidden px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 hover:text-white text-xs font-bold border border-slate-700"
            >
              ← Canais
            </button>

            <div className="w-8 h-8 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold border border-amber-500/30 shrink-0">
              <Hash className="w-4 h-4" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-white text-sm sm:text-base">
                  {activeChannel}
                </h4>
                {currentChannelObj?.membrosIds && currentChannelObj.membrosIds.length > 0 ? (
                  <span className="text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-full flex items-center gap-1 font-bold">
                    <Lock className="w-3 h-3" /> Restrito ({currentChannelObj.membrosIds.length} integrantes)
                  </span>
                ) : (
                  <span className="text-[10px] bg-slate-800 text-slate-400 border border-slate-700 px-2 py-0.5 rounded-full flex items-center gap-1 font-medium">
                    <Globe className="w-3 h-3" /> Toda Equipe
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-400 truncate max-w-[220px] sm:max-w-none">
                {currentChannelObj?.desc}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {currentUser.isAdmin && activeChannel !== '#geral' && (
              <button
                onClick={() => {
                  if (window.confirm(`Deseja realmente excluir o canal ${activeChannel} e todas as suas mensagens?`)) {
                    deleteChatChannel(activeChannel);
                    setActiveChannel('#geral');
                  }
                }}
                className="px-2.5 py-1 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
                title="Excluir este Canal (Apenas Administrador)"
              >
                <Trash2 className="w-3.5 h-3.5" /> Excluir Canal
              </button>
            )}
            <span className="text-xs text-slate-400 bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-700">
              {channelMessages.length} mensagem(s)
            </span>
          </div>
        </div>

        {/* Messages Feed */}
        <div className="p-4 sm:p-6 space-y-4 overflow-y-auto max-h-[450px] flex-1 bg-slate-950/40">
          {channelMessages.length === 0 ? (
            <div className="text-center py-16 text-slate-500 text-xs space-y-2">
              <MessageSquare className="w-10 h-10 mx-auto text-slate-600" />
              <p className="font-semibold text-slate-400">Nenhuma mensagem neste canal ainda.</p>
              <p className="text-slate-500">Inicie a conversa com a equipe enviando uma mensagem abaixo!</p>
            </div>
          ) : (
            channelMessages.map((msg) => {
              const isSelf = msg.autorId === currentUser.id;
              const isAdminMsg = msg.autorRole === 'Administrador';
              const canModify = isSelf || currentUser.isAdmin;

              return (
                <div
                  key={msg.id}
                  className={`flex gap-2.5 text-xs group ${isSelf ? 'justify-end' : 'justify-start'}`}
                >
                  {!isSelf && (
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0 text-slate-950 ${
                      isAdminMsg ? 'bg-amber-400' : 'bg-slate-700 text-slate-200'
                    }`}>
                      {msg.autorNome.charAt(0)}
                    </div>
                  )}

                  <div className={`max-w-md rounded-2xl p-3.5 shadow-md relative ${
                    isSelf
                      ? 'bg-amber-500 text-slate-950 font-medium'
                      : 'bg-slate-800 text-slate-100 border border-slate-700/80'
                  }`}>
                    {/* Header Info */}
                    <div className="flex items-center justify-between gap-3 text-[10px] mb-1 font-semibold opacity-90">
                      <div className="flex items-center gap-1.5">
                        <span>{msg.autorNome}</span>
                        <span className={`px-1.5 py-0.2 rounded text-[9px] ${
                          isSelf ? 'bg-slate-950/20 text-slate-950 font-bold' : 'bg-slate-700 text-slate-300'
                        }`}>
                          {msg.autorRole}
                        </span>
                      </div>
                      <span className="flex items-center gap-1">
                        {msg.dataHora}
                        {msg.editada && <span className="italic text-[9px] opacity-75">(editada)</span>}
                        {isSelf && <CheckCheck className="w-3 h-3 text-slate-950 inline" />}
                      </span>
                    </div>

                    {/* Inline Editing Mode */}
                    {editingMessageId === msg.id ? (
                      <form onSubmit={handleSaveEditMessage} className="mt-2 space-y-2">
                        <textarea
                          value={editingText}
                          onChange={(e) => setEditingText(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-700 rounded-xl p-2 text-xs text-white focus:outline-none"
                          rows={2}
                          autoFocus
                        />
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => setEditingMessageId(null)}
                            className="px-2.5 py-1 bg-slate-700 text-slate-200 rounded-lg text-[10px] font-bold"
                          >
                            Cancelar
                          </button>
                          <button
                            type="submit"
                            className="px-2.5 py-1 bg-amber-600 text-slate-950 rounded-lg text-[10px] font-bold"
                          >
                            Salvar
                          </button>
                        </div>
                      </form>
                    ) : (
                      <>
                        <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap">
                          {msg.mensagem}
                        </p>

                        {/* Render Attached Files / Media */}
                        {msg.anexos && msg.anexos.length > 0 && (
                          <div className="mt-2.5 space-y-2 border-t border-slate-950/20 pt-2">
                            {msg.anexos.map((anx, idx) => (
                              <div key={idx} className="rounded-xl overflow-hidden">
                                {anx.type === 'image' && (
                                  <div className="relative group/img cursor-pointer" onClick={() => setPreviewImageUrl(anx.url)}>
                                    <img 
                                      src={anx.url} 
                                      alt={anx.name} 
                                      className="max-h-48 w-full object-cover rounded-xl border border-slate-950/30" 
                                    />
                                    <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/img:opacity-100 flex items-center justify-center text-white text-xs font-bold transition-opacity rounded-xl gap-1">
                                      <Eye className="w-4 h-4" /> Expandir Imagem
                                    </div>
                                  </div>
                                )}

                                {anx.type === 'audio' && (
                                  <div className="p-2 bg-slate-950/40 rounded-xl border border-slate-950/30 space-y-1">
                                    <div className="flex items-center gap-1.5 text-[10px] font-bold">
                                      <FileAudio className="w-3.5 h-3.5" /> {anx.name} ({anx.size})
                                    </div>
                                    <audio controls src={anx.url} className="w-full h-8" />
                                  </div>
                                )}

                                {anx.type === 'video' && (
                                  <div className="p-2 bg-slate-950/40 rounded-xl border border-slate-950/30 space-y-1">
                                    <div className="flex items-center gap-1.5 text-[10px] font-bold">
                                      <FileVideo className="w-3.5 h-3.5" /> {anx.name} ({anx.size})
                                    </div>
                                    <video controls src={anx.url} className="w-full max-h-48 rounded-lg" />
                                  </div>
                                )}

                                {anx.type === 'document' && (
                                  <div className={`p-2.5 rounded-xl border text-xs flex items-center justify-between gap-2 ${
                                    isSelf ? 'bg-slate-950/20 border-slate-950/30' : 'bg-slate-950/50 border-slate-700'
                                  }`}>
                                    <div className="flex items-center gap-2 min-w-0">
                                      <FileText className="w-4 h-4 shrink-0 text-amber-400" />
                                      <div className="min-w-0">
                                        <p className="font-bold text-[11px] truncate">{anx.name}</p>
                                        <p className="text-[9px] opacity-75">{anx.size}</p>
                                      </div>
                                    </div>
                                    <a
                                      href={anx.url}
                                      download={anx.name}
                                      className="p-1.5 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors shrink-0"
                                      title="Baixar Documento"
                                    >
                                      <Download className="w-3.5 h-3.5" />
                                    </a>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Render Attached Client */}
                        {msg.clienteAnexoNome && (
                          <div className={`mt-2 p-2 rounded-lg border text-[10px] flex items-center gap-1.5 ${
                            isSelf
                              ? 'bg-slate-950/20 border-slate-950/30 text-slate-950 font-semibold'
                              : 'bg-slate-950/60 border-slate-700 text-amber-300'
                          }`}>
                            <Store className="w-3 h-3 shrink-0" />
                            <span>Cliente Anexado: <strong>{msg.clienteAnexoNome}</strong></span>
                          </div>
                        )}
                      </>
                    )}

                    {/* Edit / Delete Action Buttons */}
                    {canModify && editingMessageId !== msg.id && (
                      <div className={`mt-2 pt-1.5 border-t flex items-center justify-end gap-2 text-[10px] font-bold ${
                        isSelf ? 'border-slate-950/20 text-slate-950' : 'border-slate-700 text-slate-400'
                      }`}>
                        <button
                          onClick={() => handleStartEditMessage(msg)}
                          className="hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <Pencil className="w-3 h-3" /> Editar
                        </button>
                        <span>•</span>
                        <button
                          onClick={() => handleDeleteMessage(msg.id)}
                          className="hover:underline text-red-700 hover:text-red-900 flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" /> Excluir
                        </button>
                      </div>
                    )}
                  </div>

                  {isSelf && (
                    <div className="w-8 h-8 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center justify-center font-bold shrink-0 text-xs">
                      {currentUser.nome.charAt(0)}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Quick Presets Bar */}
        <div className="px-4 sm:px-6 py-2 bg-slate-950/80 border-t border-slate-800 flex items-center gap-2 overflow-x-auto scrollbar-none">
          <span className="text-[10px] font-bold text-slate-500 shrink-0 uppercase">Respostas Rápidas:</span>
          {presetMessages.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => setNewMessageText(preset)}
              className="text-[10px] shrink-0 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white px-2.5 py-1 rounded-full border border-slate-700/80 transition-colors cursor-pointer"
            >
              + {preset}
            </button>
          ))}
        </div>

        {/* Pending File Attachments Preview Bar */}
        {pendingAttachments.length > 0 && (
          <div className="px-4 sm:px-6 py-2 bg-slate-950/90 border-t border-slate-800 flex items-center gap-2 overflow-x-auto">
            <span className="text-[10px] font-bold text-amber-400 shrink-0 uppercase">Anexos Prontos:</span>
            {pendingAttachments.map((anx, idx) => (
              <div key={idx} className="bg-slate-800 text-slate-200 border border-slate-700 rounded-lg px-2.5 py-1 text-[11px] flex items-center gap-2 shrink-0">
                {anx.type === 'image' && <ImageIcon className="w-3.5 h-3.5 text-blue-400" />}
                {anx.type === 'audio' && <FileAudio className="w-3.5 h-3.5 text-emerald-400" />}
                {anx.type === 'video' && <FileVideo className="w-3.5 h-3.5 text-purple-400" />}
                {anx.type === 'document' && <FileText className="w-3.5 h-3.5 text-amber-400" />}
                <span className="max-w-[120px] truncate font-medium">{anx.name}</span>
                <button
                  type="button"
                  onClick={() => handleRemovePendingAttachment(idx)}
                  className="text-slate-400 hover:text-red-400 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Input Message Form */}
        <form onSubmit={handleSendMessage} className="p-3 sm:p-4 bg-slate-900 border-t border-slate-800 space-y-2">
          
          {/* Client Attachment & Media File Attachment Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 bg-slate-800/80 border border-slate-700/80 rounded-lg px-2 py-1">
              <Store className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <select
                value={selectedClientAttachmentId}
                onChange={(e) => setSelectedClientAttachmentId(e.target.value)}
                className="bg-transparent text-[11px] text-slate-300 focus:outline-none cursor-pointer max-w-[200px] sm:max-w-xs"
              >
                <option value="" className="bg-slate-900 text-slate-300">Nenhum cliente anexado</option>
                {clientes.map((cli) => (
                  <option key={cli.id} value={cli.id} className="bg-slate-900 text-slate-300">
                    {cli.nomeFantasia} ({cli.cidade})
                  </option>
                ))}
              </select>
            </div>

            {/* Hidden File Input */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              className="hidden"
              multiple
            />

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 border border-slate-700/80 rounded-lg text-[11px] text-slate-200 font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Paperclip className="w-3.5 h-3.5 text-amber-400" /> Anexar Mídia / Doc
            </button>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder={`Escrever mensagem em ${activeChannel}...`}
              value={newMessageText}
              onChange={(e) => setNewMessageText(e.target.value)}
              className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
            <button
              type="submit"
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs sm:text-sm flex items-center gap-1.5 shadow-lg shadow-amber-500/20 transition-all cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Enviar</span>
            </button>
          </div>
        </form>

      </div>

      {/* Create Channel / Group Modal */}
      {isCreateChannelOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 text-slate-100 shadow-2xl animate-fade-in my-8">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-base">
                <Hash className="w-5 h-5 text-amber-400" />
                <h3 className="text-white font-bold">Criar Novo Canal / Grupo</h3>
              </div>
              <button 
                onClick={() => setIsCreateChannelOpen(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateChannel} className="mt-4 space-y-4">
              <div>
                <label className="block text-slate-300 font-bold mb-1 text-xs">
                  Nome do Canal ou Grupo *
                </label>
                <input
                  type="text"
                  placeholder="Ex: Comercial Litoral, Padeiros Técnicos..."
                  value={newChannelLabel}
                  onChange={(e) => setNewChannelLabel(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-slate-100 text-xs focus:border-amber-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1 text-xs">
                  Descrição do Canal
                </label>
                <input
                  type="text"
                  placeholder="Ex: Grupo restrito para alinhamento regional"
                  value={newChannelDesc}
                  onChange={(e) => setNewChannelDesc(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-slate-100 text-xs focus:border-amber-500 focus:outline-none"
                />
              </div>

              {/* Privacy Setting Toggle */}
              <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {isRestricted ? (
                      <Lock className="w-4 h-4 text-amber-400" />
                    ) : (
                      <Globe className="w-4 h-4 text-emerald-400" />
                    )}
                    <span className="font-bold text-xs text-slate-200">
                      {isRestricted ? 'Canal Restrito (Privado)' : 'Canal Público (Toda Equipe)'}
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={isRestricted}
                    onChange={(e) => setIsRestricted(e.target.checked)}
                    className="w-4 h-4 rounded accent-amber-500 cursor-pointer"
                  />
                </div>
                <p className="text-[11px] text-slate-400">
                  {isRestricted 
                    ? 'Apenas os integrantes selecionados e o Administrador terão acesso a este canal.'
                    : 'Todos os colaboradores cadastrados poderão ver e participar das conversas.'}
                </p>
              </div>

              {/* Member Selection if Restricted */}
              {isRestricted && (
                <div>
                  <label className="block text-slate-300 font-bold mb-2 text-xs flex items-center justify-between">
                    <span>Selecionar Integrantes Permitidos *</span>
                    <span className="text-[10px] text-amber-400 font-normal">
                      (Administrador possui acesso automático)
                    </span>
                  </label>
                  <div className="max-h-48 overflow-y-auto space-y-1.5 p-2 bg-slate-950/80 rounded-xl border border-slate-800">
                    {equipe.map((membro) => {
                      const isSelected = selectedMemberIds.includes(membro.id);
                      return (
                        <div
                          key={membro.id}
                          onClick={() => toggleMemberSelection(membro.id)}
                          className={`p-2 rounded-lg border text-xs flex items-center justify-between cursor-pointer transition-colors ${
                            isSelected
                              ? 'bg-amber-500/20 border-amber-500/50 text-amber-200 font-bold'
                              : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-slate-700 text-slate-200 flex items-center justify-center text-[10px] font-bold">
                              {membro.nome.charAt(0)}
                            </div>
                            <div>
                              <p className="text-xs">{membro.nome}</p>
                              <p className="text-[10px] text-slate-400 font-normal">{membro.cargo}</p>
                            </div>
                          </div>
                          {isSelected && <Check className="w-4 h-4 text-amber-400" />}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsCreateChannelOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 font-semibold text-xs cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-amber-500/20 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Criar Canal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Image Zoom Preview Modal */}
      {previewImageUrl && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-3xl max-h-[90vh] overflow-hidden rounded-2xl bg-slate-900 border border-slate-800 p-2 shadow-2xl">
            <button
              onClick={() => setPreviewImageUrl(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-slate-950/80 text-white hover:text-amber-400 rounded-full border border-slate-700 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img src={previewImageUrl} alt="Preview" className="max-h-[80vh] w-auto mx-auto object-contain rounded-xl" />
          </div>
        </div>
      )}

    </div>
  );
};
