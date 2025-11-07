'use client';

import { useRef, useEffect } from 'react';
import { useRive, useStateMachineInput } from '@rive-app/react-canvas';

export default function Planet({ className = '' }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { RiveComponent, rive } = useRive({
    src: '/assets/lottie/cute/robot.riv',
    autoplay: true,
    stateMachines: 'State Machine 1',
  });

  const xInput = useStateMachineInput(rive, 'State Machine 1', 'x');
  const yInput = useStateMachineInput(rive, 'State Machine 1', 'y');

  useEffect(() => {
    if (!rive || !xInput || !yInput) return;

    const handleMouseMove = (e: MouseEvent) => {
      xInput.value = e.clientX;
      yInput.value = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [rive, xInput, yInput]);

  return (
    <div ref={containerRef} className={`${className} relative w-40 h-40 md:w-60 md:h-60`}>
      <RiveComponent />
    </div>
  );
}
