import { useState, useEffect, useRef, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, CheckCircle2, XCircle, RefreshCw } from 'lucide-react';
import { useTTS } from '../hooks/useTTS';

interface Word {
  word: string;
  meaning: string;
}

interface SpellingPracticeProps {
  words: Word[];
  onComplete: (score: number) => void;
}

export const SpellingPractice = ({ words, onComplete }: SpellingPracticeProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [score, setScore] = useState(0);
  const { speak } = useTTS();
  const inputRef = useRef<HTMLInputElement>(null);

  const currentWord = words[currentIndex];

  useEffect(() => {
    // Speak the word when it changes
    const timer = setTimeout(() => {
      speak(currentWord.word);
    }, 500);
    return () => clearTimeout(timer);
  }, [currentIndex, currentWord.word, speak]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (feedback) return;

    const isCorrect = userInput.trim().toLowerCase() === currentWord.word.toLowerCase();
    
    if (isCorrect) {
      setFeedback('correct');
      setScore(s => s + 1);
    } else {
      setFeedback('incorrect');
    }

    setTimeout(() => {
      if (currentIndex < words.length - 1) {
        setCurrentIndex(i => i + 1);
        setUserInput('');
        setFeedback(null);
        inputRef.current?.focus();
      } else {
        onComplete(isCorrect ? score + 1 : score);
      }
    }, 2000);
  };

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-md">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-black text-sky-800">Listen & Type</h2>
        <p className="text-sky-500 font-bold">Word {currentIndex + 1} of {words.length}</p>
      </div>

      <motion.div
        key={currentIndex}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-8 rounded-3xl shadow-xl w-full border-b-8 border-sky-100 flex flex-col items-center gap-6"
      >
        <button
          onClick={() => speak(currentWord.word)}
          className="w-24 h-24 bg-yellow-400 hover:bg-yellow-500 text-white rounded-full shadow-lg flex items-center justify-center transition-all active:scale-90"
        >
          <Volume2 size={48} />
        </button>

        <p className="text-xl text-gray-500 italic">"{currentWord.meaning}"</p>

        <form onSubmit={handleSubmit} className="w-full space-y-4">
          <input
            ref={inputRef}
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            disabled={!!feedback}
            placeholder="Type the word here..."
            className={`w-full text-center text-3xl font-bold p-4 rounded-2xl border-4 outline-none transition-all ${
              feedback === 'correct' ? 'border-green-400 bg-green-50 text-green-600' :
              feedback === 'incorrect' ? 'border-red-400 bg-red-50 text-red-600' :
              'border-sky-100 focus:border-yellow-400'
            }`}
            autoFocus
          />
          
          <button
            type="submit"
            disabled={!userInput.trim() || !!feedback}
            className="w-full py-4 bg-sky-600 hover:bg-sky-700 disabled:bg-gray-200 text-white rounded-2xl font-black text-xl shadow-lg transition-all active:scale-95"
          >
            Check Answer
          </button>
        </form>

        <AnimatePresence>
          {feedback && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 font-bold text-xl"
            >
              {feedback === 'correct' ? (
                <span className="text-green-500 flex items-center gap-2">
                  <CheckCircle2 /> Great job!
                </span>
              ) : (
                <div className="text-center">
                  <span className="text-red-500 flex items-center justify-center gap-2 mb-1">
                    <XCircle /> Not quite!
                  </span>
                  <span className="text-gray-400 text-sm">Correct spelling: </span>
                  <span className="text-sky-600">{currentWord.word}</span>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <button
        onClick={() => speak(currentWord.word)}
        className="flex items-center gap-2 text-sky-500 font-bold hover:underline"
      >
        <RefreshCw size={18} /> Replay Audio
      </button>
    </div>
  );
};
