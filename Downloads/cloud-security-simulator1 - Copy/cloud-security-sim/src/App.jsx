import React, { useState } from 'react';
import { Shield } from 'lucide-react';
import BucketCard from './components/BucketCard';
import AccessToggle from './components/AccessToggle';
import AttackSimulator from './components/AttackSimulator';
import LogsPanel from './components/LogsPanel';
import { initialLogs } from './data/initialState';
import { generateLog } from './utils/logger';

function App() {
  const [isPublic, setIsPublic] = useState(false);
  const [logs, setLogs] = useState(initialLogs);

  const addLog = (level, message) => {
    setLogs(prev => [...prev, generateLog(level, message)]);
  };

  const handleToggleAccess = () => {
    const newState = !isPublic;
    setIsPublic(newState);
    if (newState) {
      addLog("WARN", "Configuration changed: Bucket set to PUBLIC exposure.");
    } else {
      addLog("INFO", "Configuration changed: Bucket secured (PRIVATE).");
    }
  };

  const handleAttackSimulation = (wasSuccessful) => {
    if (wasSuccessful) {
      addLog("CRITICAL", "Unauthorized access successful! Sensitive files exfiltrated.");
    } else {
      addLog("ALERT", "Unauthorized access attempt blocked by bucket policies.");
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1220] text-gray-200 p-6 font-sans">
      <nav className="max-w-6xl mx-auto mb-8 flex justify-between items-center border-b border-[#1F2937] pb-4">
        <div className="flex items-center gap-3">
          <Shield className={isPublic ? "text-red-500" : "text-green-500"} size={28} />
          <h1 className="text-2xl font-bold text-white">Cloud Security Simulator</h1>
        </div>
        <div>
          <span className={`px-3 py-1 rounded-full text-sm font-semibold border ${isPublic ? 'bg-red-500/10 text-red-500 border-red-500/30' : 'bg-green-500/10 text-green-500 border-green-500/30'}`}>
            {isPublic ? 'System Risk Detected' : 'System Secure'}
          </span>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 flex flex-col gap-6">
          <BucketCard isPublic={isPublic} />
          <AccessToggle isPublic={isPublic} onToggle={handleToggleAccess} />
          <div className="flex-grow">
            <AttackSimulator isPublic={isPublic} triggerAttack={handleAttackSimulation} />
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col">
          <LogsPanel logs={logs} />
        </div>
      </main>
    </div>
  );
}

export default App;