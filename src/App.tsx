import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { ClientsTab } from './components/clients/ClientsTab';
import { InteractionsTab } from './components/interactions/InteractionsTab';
import { ReportsTab } from './components/reports/ReportsTab';
import { EquipmentTab } from './components/equipment/EquipmentTab';
import { MaintenanceTab } from './components/maintenance/MaintenanceTab';
import { TeamTab } from './components/team/TeamTab';
import { WeeklyScheduleTab } from './components/schedule/WeeklyScheduleTab';
import { ProductsTab } from './components/products/ProductsTab';
import { ChatTab } from './components/chat/ChatTab';
import { DriveTab } from './components/drive/DriveTab';
import { RoutesTab } from './components/routes/RoutesTab';
import { LoginScreen } from './components/auth/LoginScreen';
import { AndroidPhoneShell } from './components/layout/AndroidPhoneShell';

const MainContent: React.FC = () => {
  const { activeTab } = useApp();

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {activeTab === 'clientes' && <ClientsTab />}
      {activeTab === 'produtos' && <ProductsTab />}
      {activeTab === 'rotas' && <RoutesTab />}
      {activeTab === 'chat' && <ChatTab />}
      {activeTab === 'drive' && <DriveTab />}
      {activeTab === 'atendimentos' && <InteractionsTab />}
      {activeTab === 'relatorios' && <ReportsTab />}
      {activeTab === 'equipamentos' && <EquipmentTab />}
      {activeTab === 'manutencao' && <MaintenanceTab />}
      {activeTab === 'equipe' && <TeamTab />}
      {activeTab === 'escala' && <WeeklyScheduleTab />}
    </main>
  );
};

const AppContent: React.FC = () => {
  const { isAuthenticated } = useApp();

  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  return (
    <AndroidPhoneShell>
      <div className="min-h-full bg-slate-950 text-slate-100 font-sans selection:bg-amber-500 selection:text-slate-950 antialiased flex flex-col">
        <Header />
        <Navigation />
        <div className="flex-1">
          <MainContent />
        </div>

        {/* Footer */}
        <footer className="border-t border-slate-900 bg-slate-950 py-4 text-center text-xs text-slate-500 mt-8 shrink-0">
          <div className="px-4 flex flex-col items-center justify-between gap-1">
            <p className="font-semibold text-slate-400 text-[11px]">
              Marquespan Alimentos © 2026
            </p>
            <p className="text-[10px] text-slate-500">
              Gestão Comercial, Rotas & Assistência Técnica
            </p>
          </div>
        </footer>
      </div>
    </AndroidPhoneShell>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
