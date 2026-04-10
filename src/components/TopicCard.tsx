import React from 'react';
import { motion } from 'motion/react';

interface TopicCardProps {
  name: string;
  icon: string;
  wordCount: number;
  onClick: () => void;
}

export const TopicCard: React.FC<TopicCardProps> = ({ name, icon, wordCount, onClick }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05, translateY: -5 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="bg-white p-6 rounded-3xl shadow-lg border-4 border-sky-100 hover:border-yellow-400 transition-colors flex flex-col items-center justify-center gap-3 w-full aspect-square"
    >
      <span className="text-5xl mb-2">{icon}</span>
      <h3 className="text-xl font-bold text-sky-800">{name}</h3>
      <span className="text-sm font-medium text-sky-400 bg-sky-50 px-3 py-1 rounded-full">
        {wordCount} words
      </span>
    </motion.button>
  );
};
