'use client';
import { useEffect } from 'react';
import confetti from 'canvas-confetti';

export default function Success() {
  useEffect(() => {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;

    const interval = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        particleCount,
        startVelocity: 30,
        spread: 360,
        origin: { x: Math.random(), y: Math.random() - 0.2 },
      });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold text-yellow-600 mb-6 drop-shadow-md">
        เย้! เค้ารักมากกว่า 🤍
      </h1>

      <div className="bg-white p-4 rounded-2xl shadow-lg rotate-2 mb-6 inline-block">
        <img
          src="/images/mew_b.jpeg"
          alt="Love"
          className="rounded-xl max-w-62.5 mx-auto"
        />
      </div>
    </div>
  );
}
