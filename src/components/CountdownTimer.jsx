import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { formatTime } from '../utils/delayManager';

export default function CountdownTimer({ initialSeconds, onComplete }) {
  const [seconds, setSeconds] = useState(initialSeconds);

  useEffect(() => {
    if (seconds <= 0) {
      onComplete?.();
      return;
    }

    const timer = setInterval(() => {
      setSeconds(prev => {
        if (prev <= 1) {
          onComplete?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [seconds, onComplete]);

  if (seconds <= 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-gradient-to-br from-lavender-50 to-pearl-100 rounded-2xl p-6 border border-lavender-200"
    >
      <div className="text-center">
        <p className="text-gray-600 mb-3">⏰ Anda dapat menggunakan tools ini lagi dalam</p>
        <AnimatePresence mode="wait">
          <motion.div
            key={seconds}
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="text-4xl font-bold bg-gradient-to-r from-lavender-600 to-lavender-400 bg-clip-text text-transparent"
          >
            {formatTime(seconds)}
          </motion.div>
        </AnimatePresence>
        <p className="text-sm text-gray-500 mt-3">
          Atau upgrade ke PRO untuk akses unlimited!
        </p>
      </div>
    </motion.div>
  );
}
