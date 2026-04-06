import React from 'react';

const AccessToggle = ({ isPublic, onToggle }) => {
  return (
    <div className="bg-[#111827] border border-[#1F2937] rounded-lg p-6 w-full flex items-center justify-between">
      <div>
        <h3 className="text-white font-semibold">Access Control Policy</h3>
        <p className="text-gray-400 text-sm">Modify bucket exposure settings</p>
      </div>

      <div className="flex items-center gap-3">
        <span className={`text-sm font-semibold ${!isPublic ? 'text-green-500' : 'text-gray-500'}`}>
          PRIVATE
        </span>
        
        <button 
          onClick={onToggle}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${isPublic ? 'bg-red-500' : 'bg-green-500'}`}
        >
          <span 
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isPublic ? 'translate-x-6' : 'translate-x-1'}`}
          />
        </button>

        <span className={`text-sm font-semibold ${isPublic ? 'text-red-500' : 'text-gray-500'}`}>
          PUBLIC
        </span>
      </div>
    </div>
  );
};

export default AccessToggle;