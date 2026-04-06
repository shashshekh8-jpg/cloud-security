import React, { useState } from 'react';
import { Terminal, ShieldAlert, ShieldCheck, FileText } from 'lucide-react';
import { bucketData } from '../data/initialState';

const AttackSimulator = ({ isPublic, triggerAttack }) => {
  const [lastAttack, setLastAttack] = useState(null);

  const handleAttack = () => {
    const success = isPublic;
    // Mathematically honest IP generation [cite: 137, 138]
    setLastAttack({ success, ip: `185.${Math.floor(Math.random() * 256)}.54.12` });
    triggerAttack(success);
  };

  return (
    <div className="bg-[#111827] border border-[#1F2937] rounded-lg w-full flex flex-col h-full overflow-hidden">
      <div className="p-4 border-b border-[#1F2937] flex items-center gap-2">
        <Terminal className="text-gray-400" size={18} />
        <h3 className="text-white font-semibold">External Attack Simulator</h3>
      </div>
      
      <div className="p-6 flex-grow flex flex-col">
        <button 
          onClick={handleAttack}
          className="w-full bg-gray-800 hover:bg-gray-700 text-white font-bold py-3 px-4 rounded transition-all hover:scale-[1.02] border border-gray-600 mb-6"
        >
          Simulate Unauthorized Request
        </button>

        {lastAttack && (
          <div className={`p-4 rounded-md border flex-grow overflow-hidden ${lastAttack.success ? 'bg-red-500/10 border-red-500/30' : 'bg-green-500/10 border-green-500/30'}`}>
            <div className="flex items-center gap-2 mb-2">
              {lastAttack.success ? (
                <ShieldAlert className="text-red-500" size={20} />
              ) : (
                <ShieldCheck className="text-green-500" size={20} />
              )}
              <h4 className={`font-bold ${lastAttack.success ? 'text-red-500' : 'text-green-500'}`}>
                {lastAttack.success ? '🚨 Access Granted (Breach)' : '✅ Access Denied (Secure)'}
              </h4>
            </div>
            
            <div className="text-gray-300 text-sm font-mono mt-3 space-y-4">
              <p>Target IP: {lastAttack.ip}</p>
              
              {/* Conditional rendering of sensitive content [cite: 140, 141] */}
              {lastAttack.success && (
                <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                  <p className="text-red-400 font-bold border-b border-red-500/30 pb-1">Exfiltrated Data:</p>
                  {bucketData.files.map((file, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-gray-400">
                        <FileText size={14} />
                        <span>{file.name}</span>
                      </div>
                      <pre className="bg-[#0B1220] p-3 rounded text-[10px] leading-relaxed overflow-x-auto border border-[#1F2937] text-gray-300">
                        {file.content}
                      </pre>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AttackSimulator;