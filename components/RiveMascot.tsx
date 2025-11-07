'use client';

import { useRef, useEffect } from 'react';
import { useRive } from '@rive-app/react-canvas';
import { useBlob } from './BlobAssistant';

export default function RiveMascot({ className = '' }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { mood } = useBlob();
  
  const { RiveComponent, rive } = useRive({
    src: '/assets/lottie/cute/3920-8202-cat-following-the-mouse.riv',
    autoplay: true,
    stateMachines: 'State Machine 1',
  });

  useEffect(() => {
    if (rive) {
      const inputs = rive.stateMachineInputs('State Machine 1');
      if (inputs) {
        const trigger = inputs.find(i => i.name === mood);
        if (trigger) {
          trigger.fire();
        }
      }
    }
  }, [rive, mood]);

  return (
    <div ref={containerRef} className={`${className} relative w-40 h-40 md:w-60 md:h-60`}>
      <RiveComponent />
    </div>
  );
}
