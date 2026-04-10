import { motion } from 'motion/react';
import { Volume2, ChevronRight, ChevronLeft } from 'lucide-react';
import { useTTS } from '../hooks/useTTS';

interface Word {
  word: string;
  ipa: string;
  meaning: string;
  example: string;
}

interface WordCardProps {
  word: Word;
  onNext: () => void;
  onPrev: () => void;
  isFirst: boolean;
  isLast: boolean;
}

export const WordCard = ({ word, onNext, onPrev, isFirst, isLast }: WordCardProps) => {
  const { speak } = useTTS();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-white rounded-3xl shadow-xl p-8 max-w-md w-full border-b-8 border-sky-200"
    >
      <div className="flex flex-col items-center text-center gap-6">
        <div className="flex items-center gap-4">
          <h2 className="text-5xl font-black text-sky-600 tracking-tight">{word.word}</h2>
          <button
            onClick={() => speak(word.word)}
            className="p-3 bg-yellow-400 hover:bg-yellow-500 text-white rounded-2xl shadow-md transition-all active:scale-90"
            title="Listen"
          >
            <Volume2 size={32} />
          </button>
        </div>

        <div className="space-y-2">
          <p className="text-xl font-mono text-sky-400">{word.ipa}</p>
          <p className="text-2xl font-bold text-gray-700">{word.meaning}</p>
        </div>

        <div className="bg-sky-50 p-6 rounded-2xl border-2 border-sky-100 w-full">
          <p className="text-lg italic text-sky-800 leading-relaxed">
            "{word.example}"
          </p>
          <button
            onClick={() => speak(word.example)}
            className="mt-3 flex items-center gap-2 text-sky-500 hover:text-sky-600 font-bold text-sm"
          >
            <Volume2 size={16} /> Listen to sentence
          </button>
        </div>

        <div className="flex justify-between w-full mt-4">
          <button
            onClick={onPrev}
            disabled={isFirst}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all ${
              isFirst ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-sky-100 text-sky-600 hover:bg-sky-200'
            }`}
          >
            <ChevronLeft size={24} /> Back
          </button>
          <button
            onClick={onNext}
            className="flex items-center gap-2 px-8 py-3 bg-yellow-400 hover:bg-yellow-500 text-white rounded-2xl font-bold shadow-lg transition-all active:scale-95"
          >
            {isLast ? 'Finish' : 'Next'} <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
