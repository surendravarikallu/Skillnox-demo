import React from 'react';
import { AlertTriangle } from 'lucide-react';

export const Banner: React.FC = () => {
  return (
    <div className="bg-amber-50 border-y border-amber-200 py-3 px-4 flex items-center justify-center gap-3 text-amber-800 text-sm font-medium">
      <AlertTriangle className="w-4 h-4 text-amber-600" />
      <span>This is a demo version. The full system is actively used in a college environment.</span>
    </div>
  );
};
