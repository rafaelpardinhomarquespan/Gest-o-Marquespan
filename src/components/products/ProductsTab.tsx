import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ProductLine, Produto } from '../../types';
import { 
  ShoppingBag, 
  Plus, 
  Search, 
  Flame, 
  PackageCheck, 
  DollarSign, 
  ChefHat, 
  FileText, 
  Tag, 
  Edit3, 
  Trash2,
  CheckCircle2,
  ShieldAlert,
  Sparkles
} from 'lucide-react';

export const ProductsTab: React.FC = () => {
  const { 
    produtos, 
    addProduto, 
    updateProduto, 
    deleteProduto, 
    isAdmin, 
    notifyAdminOnlyRestriction 
  } = useApp();

  const [selectedLineFilter, setSelectedLineFilter] = useState<string>('Todas');
  const [searchTerm, setSearchTerm] = useState<string>('');
  
  // Modal states
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduto, setEditingProduto] = useState<Produto | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    codigo: '',
    nome: '',
    linha: 'Linha Tradicional' as ProductLine,
    pesoUnitarioGramas: 50,
    unidadesPorCaixa: 200,
    pesoCaixaKg: 10,
    precoBaseKg: 12.00,
    precoBaseCaixa: 120.00,
    modoPreparo: '',
    descricao: ''
  });

  const lines: ProductLine[] = [
    'Linha Tradicional',
    'Linha Extra',
    'Linha Premium',
    'Linha Gourmet',
    'Confeitaria',
    'Bolos Bisnaga',
    'Pão de Queijo',
    'Salgados'
  ];

  const filteredProdutos = produtos.filter((p) => {
    const matchesLine = selectedLineFilter === 'Todas' || p.linha === selectedLineFilter;
    const matchesSearch = 
      p.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.codigo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.linha.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesLine && matchesSearch;
  });

  const handleOpenAddModal = () => {
    setFormData({
      codigo: `MQP-PROD-${Date.now().toString().slice(-4)}`,
      nome: '',
      linha: 'Linha Tradicional',
      pesoUnitarioGramas: 50,
      unidadesPorCaixa: 200,
      pesoCaixaKg: 10,
      precoBaseKg: 12.00,
      precoBaseCaixa: 120.00,
      modoPreparo: '',
      descricao: ''
    });
    setEditingProduto(null);
    setShowAddModal(true);
  };

  const handleOpenEditModal = (p: Produto) => {
    if (!isAdmin) {
      notifyAdminOnlyRestriction();
      return;
    }
    setEditingProduto(p);
    setFormData({
      codigo: p.codigo,
      nome: p.nome,
      linha: p.linha,
      pesoUnitarioGramas: p.pesoUnitarioGramas,
      unidadesPorCaixa: p.unidadesPorCaixa,
      pesoCaixaKg: p.pesoCaixaKg,
      precoBaseKg: p.precoBaseKg,
      precoBaseCaixa: p.precoBaseCaixa,
      modoPreparo: p.modoPreparo || '',
      descricao: p.descricao || ''
    });
    setShowAddModal(true);
  };

  const handleDelete = (id: string) => {
    if (!isAdmin) {
      notifyAdminOnlyRestriction();
      return;
    }
    if (window.confirm('Tem certeza que deseja excluir este produto do catálogo?')) {
      deleteProduto(id);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nome.trim()) return;

    if (editingProduto) {
      updateProduto({
        ...editingProduto,
        ...formData
      });
    } else {
      addProduto({
        ...formData,
        ativo: true
      });
    }

    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header & Actions */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-slate-100 shadow-xl">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-black tracking-tight text-white">Catálogo de Produtos Marquespan</h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Catálogo completo de pães congelados, salgados, confeitaria e bolos bisnaga com dados técnicos e tabelas.
            </p>
          </div>

          <button
            onClick={handleOpenAddModal}
            className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-bold px-4 py-2.5 rounded-xl shadow-lg shadow-amber-500/20 text-xs transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Cadastrar Novo Produto</span>
          </button>
        </div>

        {/* Product Lines Filter Tabs */}
        <div className="mt-6 pt-4 border-t border-slate-800 flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedLineFilter('Todas')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              selectedLineFilter === 'Todas'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Todas as Linhas ({produtos.length})
          </button>

          {lines.map((line) => {
            const count = produtos.filter(p => p.linha === line).length;
            const isActive = selectedLineFilter === line;
            return (
              <button
                key={line}
                onClick={() => setSelectedLineFilter(line)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {line} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Search Input Bar */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Pesquisar por nome do produto, código de catálogo ou linha..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-900 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
        />
      </div>

      {/* Products Horizontal Cards List */}
      <div className="flex flex-col gap-3">
        {filteredProdutos.map((p) => (
          <div
            key={p.id}
            className="bg-slate-900 border border-slate-800 hover:border-amber-500/40 rounded-xl p-3.5 sm:p-4 shadow-lg transition-all group w-full"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {/* Product Info */}
              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex items-center gap-2 flex-wrap text-xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 shrink-0">
                    {p.linha}
                  </span>
                  <span className="text-[11px] font-mono font-bold text-slate-400 shrink-0">
                    Cód: {p.codigo}
                  </span>
                  <span className="flex items-center gap-1 text-emerald-400 font-semibold text-[10px] bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20 shrink-0">
                    <CheckCircle2 className="w-3 h-3" /> Ativo
                  </span>
                </div>

                <div>
                  <h3 className="font-bold text-slate-100 text-sm sm:text-base group-hover:text-amber-300 transition-colors leading-snug">
                    {p.nome}
                  </h3>
                  {p.descricao && (
                    <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">
                      {p.descricao}
                    </p>
                  )}
                </div>

                {/* Technical Specs Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80 text-[11px]">
                  <div>
                    <span className="text-slate-400 block text-[10px]">Peso Unitário</span>
                    <span className="font-semibold text-slate-200">{p.pesoUnitarioGramas}g</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Qtd / Caixa</span>
                    <span className="font-semibold text-slate-200">{p.unidadesPorCaixa} un ({p.pesoCaixaKg}kg)</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Preço / Kg Base</span>
                    <span className="font-bold text-amber-400">R$ {p.precoBaseKg.toFixed(2)}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Preço / Caixa Base</span>
                    <span className="font-bold text-emerald-400">R$ {p.precoBaseCaixa.toFixed(2)}</span>
                  </div>
                </div>

                {p.modoPreparo && (
                  <div className="text-[11px] bg-slate-800/50 p-2 rounded-lg border border-slate-800/80 text-slate-300">
                    <div className="flex items-center gap-1 font-bold text-amber-300 text-[10px] uppercase">
                      <ChefHat className="w-3 h-3 shrink-0" /> Modo de Forneamento:
                    </div>
                    <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-2">{p.modoPreparo}</p>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex sm:flex-col items-center justify-end gap-1.5 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800 shrink-0">
                <button
                  onClick={() => handleOpenEditModal(p)}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-amber-300 rounded-lg text-xs font-semibold flex items-center gap-1 border border-slate-700 transition-colors cursor-pointer"
                  title="Editar Produto"
                >
                  <Edit3 className="w-3.5 h-3.5" /> Editar
                </button>
                <button
                  onClick={() => handleDelete(p.id)}
                  className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-slate-800 rounded-lg border border-slate-800 transition-colors cursor-pointer"
                  title="Excluir Produto"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProdutos.length === 0 && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400 space-y-3">
          <ShoppingBag className="w-10 h-10 mx-auto text-slate-600" />
          <p className="font-bold text-slate-300">Nenhum produto encontrado nesta linha ou busca.</p>
          <p className="text-xs">Tente selecionar outra linha de produtos ou limpe o campo de busca.</p>
        </div>
      )}

      {/* Add / Edit Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl text-slate-100 my-8">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="font-bold text-base text-white flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-amber-400" />
                {editingProduto ? 'Editar Produto do Catálogo' : 'Cadastrar Novo Produto'}
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-xs">
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Código do Catálogo</label>
                  <input
                    type="text"
                    required
                    value={formData.codigo}
                    onChange={(e) => setFormData({ ...formData, codigo: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Linha do Produto</label>
                  <select
                    value={formData.linha}
                    onChange={(e) => setFormData({ ...formData, linha: e.target.value as ProductLine })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
                  >
                    {lines.map((l) => (
                      <option key={l} value={l}>{l}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Nome Completo do Produto</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Pão Francês Tradicional 50g"
                  value={formData.nome}
                  onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Peso Unit. (g)</label>
                  <input
                    type="number"
                    required
                    value={formData.pesoUnitarioGramas}
                    onChange={(e) => setFormData({ ...formData, pesoUnitarioGramas: Number(e.target.value) })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Unid. / Caixa</label>
                  <input
                    type="number"
                    required
                    value={formData.unidadesPorCaixa}
                    onChange={(e) => setFormData({ ...formData, unidadesPorCaixa: Number(e.target.value) })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Peso Caixa (kg)</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={formData.pesoCaixaKg}
                    onChange={(e) => setFormData({ ...formData, pesoCaixaKg: Number(e.target.value) })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Preço Base (R$ / kg)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={formData.precoBaseKg}
                    onChange={(e) => setFormData({ ...formData, precoBaseKg: Number(e.target.value) })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Preço Base Caixa (R$)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={formData.precoBaseCaixa}
                    onChange={(e) => setFormData({ ...formData, precoBaseCaixa: Number(e.target.value) })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Instruções de Forneamento / Preparo</label>
                <textarea
                  rows={2}
                  placeholder="Tempo de descongelamento, temperatura do forno, vapor..."
                  value={formData.modoPreparo}
                  onChange={(e) => setFormData({ ...formData, modoPreparo: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Descrição Comercial</label>
                <textarea
                  rows={2}
                  placeholder="Diferenciais do produto, características de sabor e textura..."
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
                  {editingProduto ? 'Salvar Alterações' : 'Cadastrar Produto'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
