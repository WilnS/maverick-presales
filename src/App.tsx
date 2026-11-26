import { Sidebar } from './components/layout/Sidebar';
import { Topbar } from './components/layout/Topbar';
import { AppProvider } from './context/AppContext';
import { useAppContext } from './context/useAppContext';
import { AgentsModule } from './modules/agents/AgentsModule';
import { AiChatModule } from './modules/ai-chat/AiChatModule';
import { DashboardModule } from './modules/dashboard/DashboardModule';
import { KnowledgeModule } from './modules/knowledge/KnowledgeModule';
import { ProjectsModule } from './modules/projects/ProjectsModule';
import { SettingsModule } from './modules/settings/SettingsModule';

function ActiveModuleView() {
  const { activeModule } = useAppContext();

  switch (activeModule) {
    case 'dashboard':
      return <DashboardModule />;
    case 'ai-chat':
      return <AiChatModule />;
    case 'projects':
      return <ProjectsModule />;
    case 'agents':
      return <AgentsModule />;
    case 'knowledge':
      return <KnowledgeModule />;
    case 'settings':
      return <SettingsModule />;
  }
}

export function App() {
  return (
    <AppProvider>
      <div className="electric-grid-bg flex min-h-screen bg-[#070B14] text-slate-100">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <Topbar />
          <main className="mx-auto w-full max-w-[1480px] flex-1 p-4 sm:p-6">
            <ActiveModuleView />
          </main>
        </div>
      </div>
    </AppProvider>
  );
}

export default App;
