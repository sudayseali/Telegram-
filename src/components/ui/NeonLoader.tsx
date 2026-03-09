import React from 'react';

interface NeonLoaderProps {
  text?: string;
}

export function NeonLoader({ text }: NeonLoaderProps) {
  return (
    <div className="flex flex-col items-center justify-center space-y-6">
      <div className="w-16 h-16 border-4 border-[#00ff00] border-t-transparent rounded-full animate-spin shadow-[0_0_15px_#00ff00]"></div>
      {text && <p className="text-[#00ff00] font-medium tracking-wide animate-pulse">{text}</p>}
    </div>
  );
}
