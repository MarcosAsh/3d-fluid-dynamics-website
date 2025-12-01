'use client';

import { JobStatus } from '../app/page';

interface StatusDisplayProps {
  status: JobStatus;
  error: string | null;
}

const statusConfig = {
  idle: { color: 'bg-gray-600', text: 'Ready' },
  starting: { color: 'bg-yellow-600', text: 'Starting Instance...' },
  rendering: { color: 'bg-blue-600', text: 'Rendering...' },
  complete: { color: 'bg-green-600', text: 'Complete!' },
  error: { color: 'bg-red-600', text: 'Error' },
};

export default function StatusDisplay({ status, error }: StatusDisplayProps) {
  const config = statusConfig[status];

  return (
    <div className="bg-gray-800/80 rounded-lg p-4 shadow-lg border border-white/5 backdrop-blur">
      <div className="flex items-center gap-3">
        <div className={`w-3 h-3 rounded-full ${config.color} ${
          status === 'starting' || status === 'rendering' ? 'animate-pulse' : ''
        }`} />
        <span className="font-medium">{config.text}</span>
      </div>

      {error && (
        <div className="mt-3 p-3 bg-red-900/50 border border-red-700 rounded-lg text-sm">
          {error}
        </div>
      )}

      {status === 'rendering' && (
        <div className="mt-3">
          <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 rounded-full animate-pulse w-2/3" />
          </div>
        </div>
      )}
    </div>
  );
}
