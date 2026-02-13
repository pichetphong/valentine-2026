'use client';
import { useState } from 'react';

export default function Intro({ onNext }) {
  const [position, setPosition] = useState({ top: 'auto', left: 'auto' });
  const [isMoved, setIsMoved] = useState(false);
  const [scale, setScale] = useState(1);

  const moveButton = () => {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 100);

    setPosition({ top: `${y}px`, left: `${x}px` });
    setIsMoved(true);

    setScale((prev) => Math.max(prev - 0.1, 0.4));
  };

  return (
    <div className="text-center">
      <img
        src="/images/mew_c.jpeg"
        alt="Mew"
        className="w-48 h-48 object-cover rounded-full mx-auto mb-6 border-4 border-white shadow-lg"
      />

      <h1 className="text-2xl font-bold text-yellow-600 mb-8">
        Would you be my Valentine?
      </h1>

      <div className="flex gap-4 justify-center relative h-16 items-center">
        <button
          onClick={onNext}
          className="bg-yellow-500 px-8 py-3 rounded-full hover:bg-yellow-600 hover:scale-105 transition shadow-lg z-10"
        >
          🤍
        </button>

        <button
          onMouseEnter={moveButton}
          onClick={moveButton}
          style={{
            position: isMoved ? 'fixed' : 'static',
            top: isMoved ? position.top : 'auto',
            left: isMoved ? position.left : 'auto',
            transform: `scale(${scale})`,
            transition: 'all 0.3s ease-out',
          }}
          className="bg-gray-200 text-gray-500 px-8 py-3 rounded-full hover:bg-gray-300 transition z-20"
        >
          No
        </button>
      </div>
    </div>
  );
}
