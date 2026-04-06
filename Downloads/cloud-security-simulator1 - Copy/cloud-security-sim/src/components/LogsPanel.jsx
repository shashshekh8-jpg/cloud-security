import React, { useEffect, useRef } from 'react';
import { LOG_COLORS } from '../utils/logger';

const LogsPanel = ({ logs }) => {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="bg-[#111827] border border-[#1F2937] rounded-lg flex flex-col h-full overflow-hidden">
      <div className="p-4 border-b border-[#1F2937]">
        <h3 className="text-white font-semibold">Security Event Logs</h3>
      </div>
      
      <div className="p-4 flex-grow overflow-y-auto font-mono text-sm space-y-2 max-h-[600px]">
        {logs.map((log) => (
          <div key={log.id} className="animate-fade-in flex gap-3 border-b border-[#1F2937]/50 pb-2">
            <span className="text-gray-500 whitespace-nowrap">[{log.timestamp}]</span>
            <span className={`font-bold w-20 ${LOG_COLORS[log.level]}`}>[{log.level}]</span>
            <span className="text-gray-300">{log.message}</span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
};

export default LogsPanel;