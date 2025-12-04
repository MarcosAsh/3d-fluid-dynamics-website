'use client';
import { useState } from 'react';
import Link from 'next/link';
import ControlPanel from '../components/ControlPanel';
import VideoPlayer from '../components/VideoPlayer';
import StatusDisplay from '../components/StatusDisplay';
import AboutSection from '../components/AboutSection';

export type JobStatus = 'idle' | 'starting' | 'rendering' | 'complete' | 'error';

export interface SimulationParams {
  windSpeed: number;
  vizMode: number;
  duration: number;
  collisionMode: number;
  model: string;
}

export default function Home() {
  const [params, setParams] = useState<SimulationParams>({
    windSpeed: 1.0,
    vizMode: 1,
    duration: 10,
    collisionMode: 1,
    model: 'car',
  });
  
  const [status, setStatus] = useState<JobStatus>('idle');
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const startRender = async () => {
    try {
      setStatus('starting');
      setError(null);
      setVideoUrl(null);

      setStatus('rendering');

      const response = await fetch('/api/render', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });

      const data = await response.json();

      if (data.status === 'complete' && data.video_url) {
        setVideoUrl(data.video_url);
        setStatus('complete');
      } else if (data.status === 'error') {
        setError(data.error || 'Render failed');
        setStatus('error');
      } else {
        setError('Unexpected response');
        setStatus('error');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
      setStatus('error');
    }
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      {/* Navigation */}
      <nav className="border-b border-gray-800 bg-gray-900/95 backdrop-blur sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">3D Fluid Dynamics Simulator</h1>
          <Link 
            href="/docs" 
            className="text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-2"
          >
            📄 Documentation
          </Link>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">
            GPU-Accelerated Wind Tunnel Simulation
          </h2>
          <p className="text-gray-400">
            Real-time CFD using Lattice Boltzmann Methods and OpenGL Compute Shaders
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <ControlPanel
              params={params}
              setParams={setParams}
              onRender={startRender}
              disabled={status === 'starting' || status === 'rendering'}
            />
            <StatusDisplay status={status} error={error} />
            <AboutSection />
          </div>
          <VideoPlayer videoUrl={videoUrl} status={status} />
        </div>
      </div>
    </main>
  );
}