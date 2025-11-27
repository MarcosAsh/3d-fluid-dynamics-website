'use client';

import { useState } from 'react';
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
}

export default function Home() {
  const [params, setParams] = useState<SimulationParams>({
    windSpeed: 1.0,
    vizMode: 1,
    duration: 10,
    collisionMode: 1,
  });
  
  const [status, setStatus] = useState<JobStatus>('idle');
  const [jobId, setJobId] = useState<string | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const startRender = async () => {
    try {
      setStatus('starting');
      setError(null);
      setVideoUrl(null);

      // TODO: Replace with actual API call
      const response = await fetch('/api/render', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });

      if (!response.ok) throw new Error('Failed to start render');

      const data = await response.json();
      setJobId(data.jobId);
      setStatus('rendering');

      // Poll for completion
      pollStatus(data.jobId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
      setStatus('error');
    }
  };

  const pollStatus = async (id: string) => {
    const interval = setInterval(async () => {
      try {
        const response = await fetch(`/api/status/${id}`);
        const data = await response.json();

        if (data.status === 'complete') {
          clearInterval(interval);
          setVideoUrl(data.videoUrl);
          setStatus('complete');
        } else if (data.status === 'error') {
          clearInterval(interval);
          setError(data.message);
          setStatus('error');
        }
      } catch (err) {
        clearInterval(interval);
        setError('Failed to check status');
        setStatus('error');
      }
    }, 3000); // Poll every 3 seconds
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center mb-2">
          3D Fluid Dynamics Simulator
        </h1>
        <p className="text-gray-400 text-center mb-8">
          GPU-accelerated wind tunnel simulation
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Controls */}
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

          {/* Right: Video */}
          <VideoPlayer videoUrl={videoUrl} status={status} />
        </div>
      </div>
    </main>
  );
}
