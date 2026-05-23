'use client';

import { useState } from 'react';

export default function VideoPlayer({ src }: { src: string }) {
  const [quality, setQuality] = useState('720p');

  return (
    <div className="relative aspect-video bg-black rounded-lg overflow-hidden border border-gray-800 shadow-2xl">
      <div className="absolute inset-0 flex items-center justify-center text-white">
        {/* Placeholder for video content */}
        <div className="text-center">
          <p className="text-sm opacity-50 mb-2">Adaptive Streaming Active</p>
          <p className="font-mono text-xl">VIDEO_SOURCE: {src}</p>
        </div>
      </div>
      
      {/* Quality Selector (UI for Adaptive Bitrate concept) */}
      <div className="absolute bottom-4 right-4 flex gap-2">
        {['360p', '480p', '720p', 'Auto'].map((q) => (
          <button
            key={q}
            onClick={() => setQuality(q)}
            className={`px-2 py-1 text-[10px] font-bold rounded ${
              quality === q 
                ? 'bg-blue-600 text-white' 
                : 'bg-white/20 text-white hover:bg-white/40'
            } transition-colors`}
          >
            {q}
          </button>
        ))}
      </div>

      <div className="absolute bottom-4 left-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-[10px] text-white font-medium">Low Bandwidth Mode Active</span>
        </div>
      </div>
    </div>
  );
}
