import React from 'react';
import { Lock, Globe, TriangleAlert } from 'lucide-react';
import { bucketData } from '../data/initialState';

const BucketCard = ({ isPublic }) => {
  return (
    <div className="bg-[#111827] border border-[#1F2937] rounded-lg p-6 w-full transition-all duration-300">
      {/* Header Section: Title and Status Badge */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-xl font-bold text-white mb-1">Bucket: {bucketData.name}</h2>
          <div className="flex items-center gap-2">
            <span className="text-gray-400 text-sm">Status:</span>
            {isPublic ? (
              <span className="flex items-center gap-1 text-red-500 font-semibold bg-red-500/10 px-2 py-1 rounded text-sm">
                <Globe size={16} /> PUBLIC
              </span>
            ) : (
              <span className="flex items-center gap-1 text-green-500 font-semibold bg-green-500/10 px-2 py-1 rounded text-sm">
                <Lock size={16} /> PRIVATE
              </span>
            )}
          </div>
        </div>
        
        {/* Risk Level Indicator */}
        <div className="text-right">
           <span className="text-gray-400 text-sm">Risk Level:</span>
           <div className={`font-bold ${isPublic ? 'text-red-500' : 'text-green-500'}`}>
             {isPublic ? 'HIGH' : 'LOW'}
           </div>
        </div>
      </div>

      {/* Misconfiguration Warning Alert (Visible only in Public state) */}
      {isPublic && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-md flex items-center gap-2 mb-4 text-sm animate-pulse">
          <TriangleAlert size={18} />
          Warning: This bucket is publicly accessible to the internet.
        </div>
      )}

      {/* Bucket Contents Section */}
      <div>
        <h3 className="text-gray-400 text-sm mb-2 font-semibold border-b border-[#1F2937] pb-1">Contents</h3>
        <ul className="space-y-2">
          {bucketData.files.map((file, idx) => (
            <li key={idx} className="text-gray-300 font-mono text-sm bg-[#0B1220] p-2 rounded flex items-center gap-2">
               📄 {file.name} {/* Updated to access .name from the file object */}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default BucketCard;