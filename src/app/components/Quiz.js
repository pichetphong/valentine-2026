'use client';
import { useState } from 'react';
import { questions } from '@/app/data/questions.js';
import { motion, AnimatePresence } from 'framer-motion';

export default function StageQuiz({ onComplete }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState({ me: 0, you: 0 });
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [isAnswering, setIsAnswering] = useState(false);

  const handleAnswer = (index) => {
    if (isAnswering) return;

    setIsAnswering(true);
    setSelectedIdx(index);
    setScores((prev) => ({ ...prev, me: prev.me + 1 }));

    setTimeout(() => {
      if (currentQ + 1 < questions.length) {
        setCurrentQ(currentQ + 1);
        setSelectedIdx(null);
        setIsAnswering(false);
      } else {
        onComplete();
      }
    }, 2500);
  };

  const correctIdx = questions[currentQ].correct;

  return (
    <div className="w-full max-w-lg p-4 flex flex-col gap-4">
      <div className="w-full flex flex-col items-end gap-2 mb-2 border-b pb-4 border-yellow-100/50">
        <div className="flex items-center gap-3">
          <img
            src="/images/mew.jpg"
            alt="Mew"
            className="w-10 h-10 object-cover rounded-lg shadow-sm"
          />
          <span className="text-xl font-bold text-gray-500 font-mono">
            : {scores.you}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <img
            src="/images/mew.jpg"
            alt="Karn"
            className="w-10 h-10 object-cover rounded-lg shadow-sm"
          />
          <span className="text-xl font-bold text-gray-500 font-mono">
            : {scores.me}
          </span>
        </div>
      </div>

      <div className="text-center">
        <h2 className="text-lg font-bold text-yellow-600 mb-6">
          ใครรักมากกว่า? ({currentQ + 1} / {questions.length})
        </h2>

        <p className="text-xl mb-8 text-gray-800 font-semibold min-h-15 flex items-center justify-center">
          {questions[currentQ].question}
        </p>

        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {questions[currentQ].options.map((option, idx) => {
              const isCorrectOption = idx === correctIdx;

              if (isCorrectOption && !isAnswering) return null;

              let btnClass =
                'border-2 border-yellow-500 text-yellow-600 hover:bg-yellow-500 hover:text-white';
              let initialAnim = { opacity: 1, scale: 1 };

              if (isAnswering) {
                if (idx === selectedIdx) {
                  btnClass = 'opacity-30';
                } else if (isCorrectOption) {
                  btnClass = 'bg-yellow-500 text-white border-yellow-500';
                  initialAnim = { opacity: 0, scale: 0.5, y: 20 };
                } else {
                  btnClass = 'opacity-30';
                }
              }

              return (
                <motion.button
                  key={idx}
                  layout
                  initial={initialAnim}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                  onClick={() => handleAnswer(idx)}
                  disabled={isAnswering}
                  className={`w-full py-4 rounded-xl text-lg transition-colors duration-300 font-medium ${btnClass}`}
                >
                  {option}
                  {isAnswering && idx === selectedIdx}
                  {isAnswering && isCorrectOption}
                </motion.button>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
