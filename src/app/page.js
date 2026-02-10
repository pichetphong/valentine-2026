'use client';

import { useState } from 'react';
import Intro from './components/Intro';
import Quiz from './components/Quiz';
import Success from './components/Success';
import { AnimatePresence, motion } from 'framer-motion';

export default function Home() {
  const [stage, setStage] = useState('intro');

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-yellow-50 p-4 overflow-hidden">
      <AnimatePresence mode="wait">
        {stage === 'intro' && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-md"
          >
            <Intro onNext={() => setStage('quiz')} />
          </motion.div>
        )}

        {stage === 'quiz' && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="w-full max-w-md"
          >
            <Quiz onComplete={() => setStage('success')} />
          </motion.div>
        )}

        {stage === 'success' && (
          <motion.div
            key="success"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-md"
          >
            <Success />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
