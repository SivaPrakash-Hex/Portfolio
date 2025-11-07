"use client";
import { useRive } from '@rive-app/react-canvas';

export default function RiveTestPage() {
  const { RiveComponent } = useRive({
    src: '/assets/lottie/cute/cat.riv',
    autoplay: true,
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-80 h-80">
        <RiveComponent />
      </div>
    </div>
  );
}
