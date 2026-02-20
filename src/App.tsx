import { useState } from 'react';
import { AppShell } from './layouts/AppShell';
import { Dashboard } from './features/dashboard/Dashboard';
import { Driver } from './features/driver/Driver';
import { Technician } from './features/technician/Technician';
import { Engineer } from './features/engineer/Engineer';
import { Explorer } from './features/explorer/Explorer';
import { Viewer3D } from './features/viewer/Viewer3D';
import { DeepDive } from './features/analytics/DeepDive';
import { ServoSim } from './features/servo/ServoSim';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'driver': return <Driver />;
      case 'technician': return <Technician />;
      case 'engineer': return <Engineer />;
      case 'explorer': return <Explorer />;
      case 'viewer': return <Viewer3D />;
      case 'deep-dive': return <DeepDive />;
      case 'servo': return <ServoSim />;
      default: return <div className="p-10 text-slate-400 font-bold orbitron">Module en cours de développement.</div>;
    }
  };

  return (
    <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </AppShell>
  );
}

export default App;
