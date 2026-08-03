import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { OperationType, BonusJustification } from '../../types';
import { 
  BarChart3, 
  Plus, 
  Gift, 
  TrendingUp, 
  Package, 
  DollarSign, 
  Filter, 
  Download, 
  X,
  Building2,
  CheckCircle2,
  FileSpreadsheet,
  Trash2
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';

export const ReportsTab: React.FC = () => {
  const { 
    vendasBonificacoes, 
    clientes, 
    addVendaBonificacao, 
    deleteVendaBonificacao,
    selectedCityFilter, 
    setSelectedCityFilter,
    isAdmin 
  } = useApp();

  const [filterType, setFilterType] = useState<string>('Todos'); // 'Todos' | 'Venda' | 'Bonificação/Amostra'
  const [selectedClientFilter, setSelectedClientFilter] = useState<string>('Todos');
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    clienteId: clientes[0]?.id || '',
    clienteNome: clientes[0]?.nomeFantasia || '',
    cidade: clientes[0]?.cidade || 'Campinas',
    data: new Date().toISOString().split('T')[0],
    tipoOperacao: 'Venda' as OperationType,
    produto: 'Pão Francês Congelado 50g',
    quantidadeKg: 100,
    quantidadeCaixas: 10,
    valorTotal: 1200.00,
    justificativaBonificacao: 'Degustação Inicial' as BonusJustification,
    autorizadoPor: 'Fernando Rossi (Supervisor)'
  });

  const handleClientChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = e.target.value;
    const found = clientes.find(c => c.id === selectedId);
    if (found) {
      setFormData(prev => ({
        ...prev,
        clienteId: selectedId,
        clienteNome: found.nomeFantasia,
        cidade: found.cidade
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.quantidadeKg <= 0) {
      alert('A quantidade em kg deve ser maior que zero.');
      return;
    }

    addVendaBonificacao(formData);
    setIsNewModalOpen(false);
  };

  // Filter dataset
  const filteredData = vendasBonificacoes.filter(item => {
    const matchesCity = selectedCityFilter === 'Todas' || item.cidade === selectedCityFilter;
    const matchesType = filterType === 'Todos' || item.tipoOperacao === filterType;
    const matchesClient = selectedClientFilter === 'Todos' || item.clienteId === selectedClientFilter;
    return matchesCity && matchesType && matchesClient;
  });

  // Calculate Aggregates
  const totalVendasKg = filteredData.reduce((acc, curr) => acc + (curr.tipoOperacao === 'Venda' ? curr.quantidadeKg : 0), 0);
  const totalVendasRs = filteredData.reduce((acc, curr) => acc + (curr.tipoOperacao === 'Venda' ? curr.valorTotal : 0), 0);
  
  const bonificacoesList = filteredData.filter(i => i.tipoOperacao === 'Bonificação/Amostra');
  const totalBonificacoesKg = bonificacoesList.reduce((acc, curr) => acc + curr.quantidadeKg, 0);
  const totalBonificacoesRs = bonificacoesList.reduce((acc, curr) => acc + curr.valorTotal, 0);

  // Chart 1: Sales Revenue per Client
  const clientRevenueMap: Record<string, { name: string; vendasRs: number; bonificacaoKg: number }> = {};
  filteredData.forEach(item => {
    if (!clientRevenueMap[item.clienteNome]) {
      clientRevenueMap[item.clienteNome] = { name: item.clienteNome, vendasRs: 0, bonificacaoKg: 0 };
    }
    if (item.tipoOperacao === 'Venda') {
      clientRevenueMap[item.clienteNome].vendasRs += item.valorTotal;
    } else {
      clientRevenueMap[item.clienteNome].bonificacaoKg += item.quantidadeKg;
    }
  });
  const clientChartData = Object.values(clientRevenueMap);

  // Chart 2: Product Breakdown (by Kg)
  const productKgMap: Record<string, number> = {};
  filteredData.forEach(item => {
    productKgMap[item.produto] = (productKgMap[item.produto] || 0) + item.quantidadeKg;
  });
  const productChartData = Object.entries(productKgMap).map(([name, value]) => ({ name, value }));

  const COLORS = ['#f59e0b', '#10b981', '#8b5cf6', '#3b82f6', '#ec4899', '#f97316'];

  // Export CSV Function
  const exportCSV = () => {
    const headers = ['ID', 'Cliente', 'Cidade', 'Data', 'Tipo', 'Produto', 'Qtd (Kg)', 'Caixas', 'Valor (R$)', 'Justificativa Bonificação', 'Autorizado Por'];
    const rows = filteredData.map(item => [
      item.id,
      `"${item.clienteNome}"`,
      item.cidade,
      item.data,
      item.tipoOperacao,
      `"${item.produto}"`,
      item.quantidadeKg,
      item.quantidadeCaixas,
      item.valorTotal,
      `"${item.justificativaBonificacao || ''}"`,
      `"${item.autorizadoPor || ''}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `relatorio_vendas_bonificacoes_paogel.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner & Control */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-4 sm:p-6 rounded-2xl shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              <BarChart3 className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-black text-white">Relatórios de Vendas & Bonificações</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Métricas de faturamento, volume de pães congelados vendidos e controle de bonificações de degustação por cliente
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={exportCSV}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" /> Exportar CSV
          </button>

          <button
            onClick={() => setIsNewModalOpen(true)}
            className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition-all cursor-pointer text-xs"
          >
            <Plus className="w-4 h-4" /> Lançar Venda/Bonificação
          </button>
        </div>
      </div>

      {/* KPI Cards (2 por 2) */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        <div className="bg-slate-900 border border-slate-800 p-3.5 sm:p-5 rounded-2xl shadow-md flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span className="font-medium text-slate-300">Faturamento Vendas</span>
            <DollarSign className="w-4 h-4 text-emerald-400 shrink-0" />
          </div>
          <p className="text-lg sm:text-2xl font-black text-emerald-400 truncate">
            R$ {totalVendasRs.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
          <p className="text-[10px] sm:text-xs text-slate-400 mt-1 truncate">
            Volume total: <strong className="text-white">{totalVendasKg} kg</strong> de pão
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-3.5 sm:p-5 rounded-2xl shadow-md flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span className="font-medium text-slate-300">Volume Bonificações</span>
            <Gift className="w-4 h-4 text-purple-400 shrink-0" />
          </div>
          <p className="text-lg sm:text-2xl font-black text-purple-400 truncate">
            {totalBonificacoesKg} kg
          </p>
          <p className="text-[10px] sm:text-xs text-slate-400 mt-1 truncate">
            Investido: <strong className="text-purple-300">R$ {totalBonificacoesRs.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</strong>
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-3.5 sm:p-5 rounded-2xl shadow-md flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span className="font-medium text-slate-300">Amostras & Degustações</span>
            <Package className="w-4 h-4 text-amber-400 shrink-0" />
          </div>
          <p className="text-lg sm:text-2xl font-black text-amber-400 truncate">
            {bonificacoesList.length} lançamentos
          </p>
          <p className="text-[10px] sm:text-xs text-slate-400 mt-1 truncate">
            Apoio e treinamentos
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-3.5 sm:p-5 rounded-2xl shadow-md flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span className="font-medium text-slate-300">Clientes Atendidos</span>
            <Building2 className="w-4 h-4 text-blue-400 shrink-0" />
          </div>
          <p className="text-lg sm:text-2xl font-black text-blue-400 truncate">
            {Array.from(new Set(filteredData.map(i => i.clienteId))).length} clientes
          </p>
          <p className="text-[10px] sm:text-xs text-slate-400 mt-1 truncate">
            Registros na seleção
          </p>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/80 border border-slate-800 p-3 rounded-xl text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1 text-slate-400 font-semibold pr-2 border-r border-slate-800">
            <Filter className="w-3.5 h-3.5 text-amber-400" /> Tipo de Operação:
          </span>

          <button
            onClick={() => setFilterType('Todos')}
            className={`px-3 py-1 rounded-lg font-bold transition-colors ${
              filterType === 'Todos' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Todos
          </button>
          <button
            onClick={() => setFilterType('Venda')}
            className={`px-3 py-1 rounded-lg font-bold transition-colors ${
              filterType === 'Venda' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Apenas Vendas
          </button>
          <button
            onClick={() => setFilterType('Bonificação/Amostra')}
            className={`px-3 py-1 rounded-lg font-bold transition-colors ${
              filterType === 'Bonificação/Amostra' ? 'bg-purple-500 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Apenas Bonificações
          </button>

          <select
            value={selectedClientFilter}
            onChange={(e) => setSelectedClientFilter(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1 text-slate-200 focus:outline-none ml-2"
          >
            <option value="Todos">Todos os Clientes</option>
            {clientes.map(c => (
              <option key={c.id} value={c.id}>{c.nomeFantasia}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Recharts Analytics Section - Lista Vertical (2 Gráficos Empilhados) */}
      <div className="flex flex-col gap-6">
        
        {/* Bar Chart: Sales Revenue per Client */}
        <div className="bg-slate-900 border border-slate-800 p-4 sm:p-5 rounded-2xl space-y-3">
          <h3 className="font-bold text-white text-sm sm:text-base flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-emerald-400" />
            Faturamento de Vendas por Cliente (R$)
          </h3>

          <div className="h-64 sm:h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={clientChartData}>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff', fontSize: '12px' }} 
                  formatter={(value: any) => [`R$ ${Number(value).toLocaleString('pt-BR')}`, 'Faturamento']}
                />
                <Bar dataKey="vendasRs" fill="#10b981" radius={[6, 6, 0, 0]} name="Vendas R$" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Donut Chart: Product Distribution */}
        <div className="bg-slate-900 border border-slate-800 p-4 sm:p-5 rounded-2xl space-y-3">
          <h3 className="font-bold text-white text-sm sm:text-base flex items-center gap-2">
            <Package className="w-4 h-4 text-amber-400" />
            Distribuição por Linha de Pão (Kg)
          </h3>

          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="h-64 w-full md:w-1/2 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={productChartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {productChartData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff', fontSize: '11px' }}
                    formatter={(value: any) => [`${value} kg`, 'Volume']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="w-full md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {productChartData.map((item, idx) => (
                <div key={item.name} className="flex items-center justify-between p-2 rounded-lg bg-slate-950/60 border border-slate-800 text-slate-300">
                  <span className="flex items-center gap-2 truncate">
                    <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></span>
                    <span className="truncate">{item.name}</span>
                  </span>
                  <span className="font-bold text-white shrink-0 ml-2">{item.value} kg</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Bonificações & Sales Transactions Detailed Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-lg">
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-white text-base flex items-center gap-2">
            <Gift className="w-5 h-5 text-purple-400" />
            Registro Detalhado de Vendas e Bonificações
          </h3>
          <span className="text-xs text-slate-400">{filteredData.length} transação(ões)</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950/60 uppercase font-mono text-[10px] text-slate-400 border-b border-slate-800">
              <tr>
                <th className="py-2.5 px-3">Cliente / Cidade</th>
                <th className="py-2.5 px-3">Data</th>
                <th className="py-2.5 px-3">Operação</th>
                <th className="py-2.5 px-3">Produto</th>
                <th className="py-2.5 px-3 text-right">Qtd (Kg / Cxs)</th>
                <th className="py-2.5 px-3 text-right">Valor Total</th>
                <th className="py-2.5 px-3">Justificativa / Autorizador</th>
                <th className="py-2.5 px-3 text-center">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredData.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-500 italic">
                    Nenhum registro encontrado para os filtros selecionados.
                  </td>
                </tr>
              ) : (
                filteredData.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-3">
                      <p className="font-bold text-white">{item.clienteNome}</p>
                      <p className="text-[10px] text-slate-400">{item.cidade}</p>
                    </td>
                    <td className="py-3 px-3 text-slate-400">{item.data}</td>
                    <td className="py-3 px-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        item.tipoOperacao === 'Venda'
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                      }`}>
                        {item.tipoOperacao}
                      </span>
                    </td>
                    <td className="py-3 px-3 font-medium text-slate-200">{item.produto}</td>
                    <td className="py-3 px-3 text-right font-mono font-bold text-amber-300">
                      {item.quantidadeKg} kg <span className="text-slate-400 font-normal">({item.quantidadeCaixas} cxs)</span>
                    </td>
                    <td className="py-3 px-3 text-right font-mono font-bold text-emerald-400">
                      R$ {item.valorTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="py-3 px-3 text-[11px]">
                      {item.justificativaBonificacao ? (
                        <div>
                          <span className="text-purple-300 font-medium block">
                            • {item.justificativaBonificacao}
                          </span>
                          <span className="text-[10px] text-slate-400">
                            Aut: {item.autorizadoPor || 'Supervisor'}
                          </span>
                        </div>
                      ) : (
                        <span className="text-slate-500">-</span>
                      )}
                    </td>
                    <td className="py-3 px-3 text-center">
                      <button
                        onClick={() => {
                          if (window.confirm(`Tem certeza que deseja excluir o registro de ${item.tipoOperacao} de ${item.clienteNome}?`)) {
                            deleteVendaBonificacao(item.id);
                          }
                        }}
                        className="p-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 transition-colors cursor-pointer inline-flex items-center gap-1 text-[11px] font-bold"
                        title="Excluir lançamento (Apenas Administrador)"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Excluir</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* New Sale/Bonus Modal */}
      {isNewModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full p-6 text-slate-100 shadow-2xl my-8">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-lg text-white">Lançar Venda ou Bonificação</h3>
              </div>
              <button onClick={() => setIsNewModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Cliente *</label>
                <select
                  value={formData.clienteId}
                  onChange={handleClientChange}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                >
                  {clientes.map(c => (
                    <option key={c.id} value={c.id}>{c.nomeFantasia} ({c.cidade})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Tipo de Operação *</label>
                  <select
                    value={formData.tipoOperacao}
                    onChange={(e) => setFormData({ ...formData, tipoOperacao: e.target.value as OperationType })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                  >
                    <option value="Venda">Venda Comercial</option>
                    <option value="Bonificação/Amostra">Bonificação / Amostra Grátis</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Data *</label>
                  <input
                    type="date"
                    value={formData.data}
                    onChange={(e) => setFormData({ ...formData, data: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Produto Pão Congelado *</label>
                <select
                  value={formData.produto}
                  onChange={(e) => setFormData({ ...formData, produto: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                >
                  <option value="Pão Francês Congelado 50g">Pão Francês Congelado 50g</option>
                  <option value="Mini Pão Francês 25g">Mini Pão Francês 25g</option>
                  <option value="Pão de Queijo Tradicional 30g">Pão de Queijo Tradicional 30g</option>
                  <option value="Croissant Manteiga Congelado 60g">Croissant Manteiga Congelado 60g</option>
                  <option value="Pão Doce Creme Congelado 80g">Pão Doce Creme Congelado 80g</option>
                  <option value="Baguete Tradicional Congelada 120g">Baguete Tradicional Congelada 120g</option>
                  <option value="Brioche Fatiado Congelado">Brioche Fatiado Congelado</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Quantidade (Kg) *</label>
                  <input
                    type="number"
                    value={formData.quantidadeKg}
                    onChange={(e) => setFormData({ ...formData, quantidadeKg: Number(e.target.value) })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Caixas *</label>
                  <input
                    type="number"
                    value={formData.quantidadeCaixas}
                    onChange={(e) => setFormData({ ...formData, quantidadeCaixas: Number(e.target.value) })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Valor Total (R$) *</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.valorTotal}
                    onChange={(e) => setFormData({ ...formData, valorTotal: Number(e.target.value) })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                    required
                  />
                </div>
              </div>

              {formData.tipoOperacao === 'Bonificação/Amostra' && (
                <div className="p-3 bg-purple-950/40 border border-purple-800/50 rounded-xl space-y-3">
                  <h4 className="font-bold text-purple-300">Especificações da Bonificação</h4>
                  
                  <div>
                    <label className="block text-slate-300 font-medium mb-1">Justificativa *</label>
                    <select
                      value={formData.justificativaBonificacao}
                      onChange={(e) => setFormData({ ...formData, justificativaBonificacao: e.target.value as BonusJustification })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                    >
                      <option value="Degustação Inicial">Degustação Inicial</option>
                      <option value="Compensação Avaria">Compensação Avaria</option>
                      <option value="Incentivo Comercial">Incentivo Comercial</option>
                      <option value="Apoio a Evento">Apoio a Evento</option>
                      <option value="Treinamento Forno">Treinamento Forno</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-300 font-medium mb-1">Autorizado por *</label>
                    <input
                      type="text"
                      value={formData.autorizadoPor}
                      onChange={(e) => setFormData({ ...formData, autorizadoPor: e.target.value })}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                </div>
              )}

              <div className="flex items-center justify-end space-x-2 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsNewModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 font-semibold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold flex items-center gap-1.5 shadow-lg shadow-amber-500/20"
                >
                  Confirmar Lançamento
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
