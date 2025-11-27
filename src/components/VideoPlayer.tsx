'use client';

import { useEffect, useRef, useState } from 'react';
import { JobStatus } from '../app/page';

interface VideoPlayerProps {
  videoUrl: string | null;
  status: JobStatus;
}

export default function VideoPlayer({ videoUrl, status }: VideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const onChange = () => {
      setIsFullscreen(document.fullscreenElement === containerRef.current);
    };
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  const toggleFullscreen = async () => {
    const el = containerRef.current;
    if (!el) return;

    try {
      if (document.fullscreenElement === el) {
        await document.exitFullscreen();
      } else {
        await el.requestFullscreen();
      }
    } catch (err) {
      console.error('Fullscreen toggle failed', err);
    }
  };

  return (
    <div
      ref={containerRef}
      className="bg-gray-800/80 rounded-lg p-6 shadow-lg border border-white/5 backdrop-blur"
    >
      <h2 className="text-xl font-semibold mb-4">Preview</h2>

      <div className="aspect-video bg-gray-900/70 rounded-lg overflow-hidden flex items-center justify-center border border-gray-700/70 backdrop-blur">
        {videoUrl ? (
          <video
            src={videoUrl}
            controls
            autoPlay
            loop
            className="w-full h-full object-contain"
          />
        ) : (
          <div className="text-center text-gray-500">
            {status === 'idle' && (
              <>
                <div className="text-6xl mb-4">🚗💨</div>
                <p>Configure parameters and click "Start Render"</p>
              </>
            )}
            {status === 'starting' && (
              <>
                <div className="text-6xl mb-4 animate-pulse">⚡</div>
                <p>Starting GPU instance...</p>
              </>
            )}
            {status === 'rendering' && (
              <>
                <div className="text-6xl mb-4 animate-spin">⚙️</div>
                <p>Rendering simulation...</p>
                <p className="text-sm mt-2">This may take a minute</p>
              </>
            )}
            {status === 'error' && (
              <>
                <div className="text-6xl mb-4">❌</div>
                <p>Render failed</p>
              </>
            )}
          </div>
        )}
      </div>

      {videoUrl && (
        <div className="mt-4 flex gap-4">
          <a
            href={videoUrl}
            download
            className="flex-1 bg-green-600 hover:bg-green-700 text-center py-2 px-4 rounded-lg font-semibold transition-colors"
          >
            Download Video
          </a>
          <button
            onClick={() => navigator.clipboard.writeText(videoUrl)}
            className="bg-gray-700 hover:bg-gray-600 py-2 px-4 rounded-lg transition-colors"
          >
            Copy URL
          </button>
          <button
            onClick={toggleFullscreen}
            className="bg-gray-700 hover:bg-gray-600 py-2 px-4 rounded-lg transition-colors"
          >
            {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
          </button>
        </div>
      )}
    </div>
  );
}
