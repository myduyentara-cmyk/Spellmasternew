import { motion } from 'motion/react';

interface ProgressBarProps {
  current: number;
  total: number;
  color?: string;
}

export const ProgressBar = ({ current, total, color = 'bg-yellow-400' }: ProgressBarProps) => {
  const percentage = Math.min(Math.max((current / total) * 100, 0), 100);

  return (
    <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden shadow-inner">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`h-full ${color} rounded-full`}
      />
    </div>
  );
};
