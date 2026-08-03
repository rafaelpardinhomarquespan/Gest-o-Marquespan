import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { DriveFolder } from '../../types';
import { 
  FolderGit2, 
  ExternalLink, 
  Copy, 
  Check, 
  Plus, 
  Folder, 
  FileText, 
  Search,
  BookOpen,
  DollarSign,
  ShieldCheck,
  MapPin,
  Sparkles,
  Trash2
} from 'lucide-react';

export const DriveTab: React.FC = () => {
  const { driveFolders, addDriveFolder, deleteDriveFolder } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Modal
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    titulo: '',
    categoria: 'Manuais Técnicos' as DriveFolder['categoria'],
    urlDrive: 'https://drive.google.com/drive/folders/',
    descricao: ''
  });

  const categories = [
    'Manuais Técnicos',
    'Tabela de Preços',
    'Contratos de Comodato',
    'Fichas Técnicas',
    'Marketing & Banners',
    'Rotas e Logística'
  ];

  const filteredFolders = driveFolders.filter(f => {
    const matchesCat = selectedCategory === 'Todas' || f.categoria === selectedCategory;
    const matchesSearch = 
      f.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.descricao.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.categoria.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleCopyLink = (folder: DriveFolder) => {
    navigator.clipboard.writeText(folder.urlDrive);
    setCopiedId(folder.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.titulo.trim() || !formData.urlDrive.trim()) return;

    addDriveFolder({
      titulo: formData.titulo,
      categoria: formData.categoria,
      urlDrive: formData.urlDrive,
      descricao: formData.descricao
    });

    setFormData({
      titulo: '',
      categoria: 'Manuais Técnicos',
      urlDrive: 'https://drive.google.com/drive/folders/',
      descricao: ''
    });

    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner & Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-slate-100 shadow-xl">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-teal-500/20 text-teal-400 flex items-center justify-center border border-teal-500/30">
                <FolderGit2 className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-black tracking-tight text-white">Drive de Documentos Marquespan</h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Repositório oficial de manuais técnicos, tabelas de preço, minutas de comodato, fichas técnicas e materiais de marketing.
            </p>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2.5 rounded-xl shadow-lg shadow-amber-500/20 text-xs transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Inserir Novo Documento / Drive</span>
          </button>
        </div>

        {/* Category Filters */}
        <div className="mt-6 pt-4 border-t border-slate-800 flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory('Todas')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              selectedCategory === 'Todas'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Todas as Pastas ({driveFolders.length})
          </button>

          {categories.map((cat) => {
            const count = driveFolders.filter(f => f.categoria === cat).length;
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Pesquisar documento por título, categoria ou palavra-chave..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-900 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
        />
      </div>

      {/* Drive Folders Horizontal Cards List */}
      <div className="flex flex-col gap-3">
        {filteredFolders.map((folder) => (
          <div
            key={folder.id}
            className="bg-slate-900 border border-slate-800 hover:border-amber-500/40 rounded-xl p-3.5 sm:p-4 shadow-lg transition-all group w-full"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {/* Folder Details */}
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-teal-500/10 text-teal-300 border border-teal-500/20 shrink-0">
                    {folder.categoria}
                  </span>
                  <span className="text-[10px] text-slate-500 shrink-0">
                    Atualizado: {folder.dataAtualizacao}
                  </span>
                </div>

                <div className="flex items-start gap-2.5 pt-1">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/20 group-hover:scale-105 transition-transform">
                    <Folder className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-white text-sm sm:text-base group-hover:text-amber-300 transition-colors">
                      {folder.titulo}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5 leading-relaxed line-clamp-2">
                      {folder.descricao}
                    </p>
                  </div>
                </div>
              </div>

              {/* Drive Action Buttons */}
              <div className="flex items-center gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800 shrink-0">
                <a
                  href={folder.urlDrive}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-2 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all shadow-md shadow-amber-500/10"
                >
                  <span>Abrir no Drive</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  onClick={() => handleCopyLink(folder)}
                  className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl border border-slate-700 transition-colors cursor-pointer"
                  title="Copiar Link do Google Drive"
                >
                  {copiedId === folder.id ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>

                <button
                  onClick={() => deleteDriveFolder(folder.id)}
                  className="p-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-xl border border-red-500/30 transition-colors cursor-pointer flex items-center gap-1 font-bold text-xs"
                  title="Excluir Pasta/Documento (Apenas Administrador)"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredFolders.length === 0 && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400">
          <Folder className="w-10 h-10 mx-auto text-slate-600 mb-2" />
          <p className="font-bold text-slate-300">Nenhum documento ou pasta encontrada.</p>
        </div>
      )}

      {/* Add New Folder Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl text-slate-100">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="font-bold text-base text-white flex items-center gap-2">
                <FolderGit2 className="w-5 h-5 text-amber-400" />
                Adicionar Novo Documento / Drive
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Título do Documento / Pasta</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Tabela de Preços Região Sul 2026"
                  value={formData.titulo}
                  onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Categoria</label>
                <select
                  value={formData.categoria}
                  onChange={(e) => setFormData({ ...formData, categoria: e.target.value as DriveFolder['categoria'] })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Link URL do Google Drive</label>
                <input
                  type="url"
                  required
                  placeholder="https://drive.google.com/drive/folders/..."
                  value={formData.urlDrive}
                  onChange={(e) => setFormData({ ...formData, urlDrive: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Descrição</label>
                <textarea
                  rows={3}
                  placeholder="Breve resumo do conteúdo contido no documento..."
                  value={formData.descricao}
                  onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
                />
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold"
                >
                  Inserir Link
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
