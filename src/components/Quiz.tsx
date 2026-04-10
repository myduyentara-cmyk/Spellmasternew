import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, Trophy } from 'lucide-react';

interface Word {
  word: string;
  meaning: string;
}

interface QuizProps {
  words: Word[];
  allWords: Word[];
  onComplete: (score: number) => void;
}

export const Quiz = ({ words, allWords, onComplete }: QuizProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [options, setOptions] = useState<string[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);

  const currentWord = words[currentIndex];

  useEffect(() => {
    // Generate options: 1 correct + 3 random incorrect
    const correct = currentWord.word;
    const incorrect = allWords
      .map(w => w.word)
      .filter(w => w !== correct)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);
    
    setOptions([correct, ...incorrect].sort(() => 0.5 - Math.random()));
    setSelectedOption(null);
    setIsCorrect(null);
  }, [currentIndex, currentWord, allWords]);

  const handleSelect = (option: string) => {
    if (selectedOption) return;
    
    setSelectedOption(option);
    const correct = option === currentWord.word;
    setIsCorrect(correct);
    
    if (correct) setScore(s => s + 1);

    setTimeout(() => {
      if (currentIndex < words.length - 1) {
        setCurrentIndex(i => i + 1);
      } else {
        onComplete(correct ? score + 1 : score);
      }
    }, 1500);
  };

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-md">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-black text-sky-800">Spelling Quiz</h2>
        <p className="text-sky-500 font-bold">Question {currentIndex + 1} of {words.length}</p>
      </div>

      <motion.div
        key={currentIndex}
        initial={{ x: 20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="bg-white p-8 rounded-3xl shadow-xl w-full border-b-8 border-sky-100 flex flex-col items-center gap-6"
      >
        <div className="text-center space-y-2">
          <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">What is the spelling for:</p>
          <h3 className="text-4xl font-black text-sky-600">"{currentWord.meaning}"</h3>
        </div>

        <div className="grid grid-cols-1 gap-4 w-full">
          {options.map((option) => (
            <button
              key={option}
              onClick={() => handleSelect(option)}
              disabled={!!selectedOption}
              className={`p-4 rounded-2xl text-xl font-bold border-4 transition-all text-left flex justify-between items-center ${
                selectedOption === option
                  ? isCorrect
                    ? 'border-green-400 bg-green-50 text-green-600'
                    : 'border-red-400 bg-red-50 text-red-600'
                  : selectedOption && option === currentWord.word
                  ? 'border-green-400 bg-green-50 text-green-600'
                  : 'border-sky-50 bg-sky-50 text-sky-800 hover:border-yellow-400 hover:bg-white'
              }`}
            >
              {option}
              {selectedOption === option && (
                isCorrect ? <CheckCircle2 className="text-green-500" /> : <XCircle className="text-red-500" />
              )}
              {selectedOption && option === currentWord.word && option !== selectedOption && (
                <CheckCircle2 className="text-green-500" />
              )}
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
};
