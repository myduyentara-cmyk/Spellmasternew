import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, BookOpen, PenTool, BrainCircuit, Trophy, ArrowLeft, Volume2, Sparkles } from 'lucide-react';
import vocabularyData from './data/vocabulary.json';
import { TopicCard } from './components/TopicCard';
import { WordCard } from './components/WordCard';
import { SpellingPractice } from './components/SpellingPractice';
import { Quiz } from './components/Quiz';
import { ProgressBar } from './components/ProgressBar';
import { useTTS } from './hooks/useTTS';

type View = 'home' | 'topic-detail' | 'learn' | 'practice' | 'quiz' | 'result';

interface Word {
  word: string;
  ipa: string;
  meaning: string;
  example: string;
  audio: string;
}

interface Topic {
  id: string;
  topic: string;
  icon: string;
  words: Word[];
}

export default function App() {
  const [view, setView] = useState<View>('home');
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [quizType, setQuizType] = useState<'practice' | 'quiz' | null>(null);
  const [practiceWords, setPracticeWords] = useState<Word[]>([]);
  const { speak } = useTTS();

  const allWords = useMemo(() => {
    return vocabularyData.topics.flatMap(t => t.words);
  }, []);

  const wordOfTheDay = useMemo(() => {
    const date = new Date();
    const dateString = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
    let hash = 0;
    for (let i = 0; i < dateString.length; i++) {
      hash = (hash << 5) - hash + dateString.charCodeAt(i);
      hash |= 0;
    }
    const index = Math.abs(hash) % allWords.length;
    return allWords[index];
  }, [allWords]);

  const handleTopicSelect = (topic: Topic) => {
    setSelectedTopic(topic);
    setView('topic-detail');
  };

  const startMode = (mode: View, customWords?: Word[]) => {
    setCurrentIndex(0);
    setScore(0);
    setPracticeWords(customWords || selectedTopic?.words || []);
    setView(mode);
    if (mode === 'practice') setQuizType('practice');
    if (mode === 'quiz') setQuizType('quiz');
  };

  const handleComplete = (finalScore: number) => {
    setScore(finalScore);
    setView('result');
  };

  const goHome = () => {
    setView('home');
    setSelectedTopic(null);
  };

  return (
    <div className="min-h-screen bg-sky-50 font-sans text-gray-900 selection:bg-yellow-200">
      {/* Header */}
      <header className="bg-white border-b-4 border-sky-100 p-4 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <button 
            onClick={goHome}
            className="flex items-center gap-2 group"
          >
            <div className="bg-yellow-400 p-2 rounded-xl group-hover:rotate-12 transition-transform">
              <Home className="text-white" size={24} />
            </div>
            <h1 className="text-2xl font-black text-sky-600 tracking-tight">{vocabularyData.appName.split(' ')[0]} <span className="text-yellow-500">{vocabularyData.appName.split(' ')[1]}</span></h1>
          </button>
          
          {selectedTopic && (
            <div className="hidden md:flex items-center gap-3 bg-sky-50 px-4 py-2 rounded-2xl border-2 border-sky-100">
              <span className="text-2xl">{selectedTopic.icon}</span>
              <span className="font-black text-sky-800 uppercase tracking-wider text-sm">{selectedTopic.topic}</span>
            </div>
          )}

          <div className="flex items-center gap-4">
             <div className="hidden sm:block text-right">
                <p className="text-xs font-bold text-gray-400 uppercase">Student</p>
                <p className="text-sm font-black text-sky-600">Duyen VM</p>
             </div>
             <div className="w-10 h-10 bg-sky-200 rounded-full border-2 border-white shadow-sm overflow-hidden">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Duyen" alt="Avatar" referrerPolicy="no-referrer" />
             </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-6 md:p-12 min-h-[calc(100vh-80px)] flex flex-col items-center">
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full space-y-12"
            >
              <div className="text-center space-y-4">
                <div className="inline-block bg-yellow-100 text-yellow-700 px-4 py-1 rounded-full text-sm font-black uppercase tracking-widest mb-2">
                  Level: {vocabularyData.level}
                </div>
                <h2 className="text-4xl md:text-6xl font-black text-sky-900 leading-tight">
                  What do you want to <br />
                  <span className="text-yellow-500 underline decoration-sky-200 underline-offset-8">learn today?</span>
                </h2>
                <p className="text-xl text-sky-600 font-medium">Pick a topic and start your adventure!</p>
              </div>

              {/* Word of the Day */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-[32px] p-6 md:p-8 shadow-xl border-4 border-yellow-200 relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Sparkles size={120} className="text-yellow-500" />
                </div>
                
                <div className="relative flex flex-col md:flex-row items-center gap-8">
                  <div className="bg-yellow-400 text-white p-6 rounded-3xl shadow-lg">
                    <Sparkles size={40} />
                  </div>
                  
                  <div className="flex-1 text-center md:text-left space-y-2">
                    <h3 className="text-xs font-black text-yellow-600 uppercase tracking-[0.2em]">Word of the Day</h3>
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                      <h4 className="text-4xl font-black text-sky-900">{wordOfTheDay.word}</h4>
                      <span className="text-xl font-mono text-sky-300">{wordOfTheDay.ipa}</span>
                      <button 
                        onClick={() => speak(wordOfTheDay.word)}
                        className="p-2 bg-sky-100 text-sky-600 rounded-xl hover:bg-sky-200 transition-colors"
                      >
                        <Volume2 size={20} />
                      </button>
                    </div>
                    <p className="text-lg font-bold text-gray-600 italic">"{wordOfTheDay.meaning}"</p>
                  </div>

                  <button 
                    onClick={() => startMode('practice', [wordOfTheDay])}
                    className="px-8 py-4 bg-sky-600 hover:bg-sky-700 text-white rounded-2xl font-black shadow-lg transition-all active:scale-95 whitespace-nowrap"
                  >
                    Practice Now
                  </button>
                </div>
              </motion.div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {vocabularyData.topics.map((topic) => (
                  <TopicCard
                    key={topic.id}
                    name={topic.topic}
                    icon={topic.icon}
                    wordCount={topic.words.length}
                    onClick={() => handleTopicSelect(topic as Topic)}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {view === 'topic-detail' && selectedTopic && (
            <motion.div
              key="topic-detail"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-4xl space-y-8"
            >
              <button 
                onClick={goHome}
                className="flex items-center gap-2 text-sky-500 font-bold hover:text-sky-600 transition-colors"
              >
                <ArrowLeft size={20} /> Back to Topics
              </button>

              <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-xl border-b-8 border-sky-100 flex flex-col md:flex-row items-center gap-12">
                <div className="text-center md:text-left space-y-6 flex-1">
                  <div className="space-y-2">
                    <span className="text-7xl">{selectedTopic.icon}</span>
                    <h2 className="text-5xl font-black text-sky-900">{selectedTopic.topic}</h2>
                    <p className="text-xl text-gray-500 font-medium">Master {selectedTopic.words.length} essential words about {selectedTopic.topic.toLowerCase()}.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <button 
                      onClick={() => startMode('learn')}
                      className="flex flex-col items-center gap-3 p-6 bg-sky-50 hover:bg-sky-100 rounded-3xl border-2 border-sky-100 transition-all group"
                    >
                      <div className="p-4 bg-white rounded-2xl shadow-sm group-hover:scale-110 transition-transform">
                        <BookOpen className="text-sky-500" size={32} />
                      </div>
                      <span className="font-black text-sky-800">Learn</span>
                    </button>
                    <button 
                      onClick={() => startMode('practice')}
                      className="flex flex-col items-center gap-3 p-6 bg-yellow-50 hover:bg-yellow-100 rounded-3xl border-2 border-yellow-100 transition-all group"
                    >
                      <div className="p-4 bg-white rounded-2xl shadow-sm group-hover:scale-110 transition-transform">
                        <PenTool className="text-yellow-500" size={32} />
                      </div>
                      <span className="font-black text-yellow-800">Practice</span>
                    </button>
                    <button 
                      onClick={() => startMode('quiz')}
                      className="flex flex-col items-center gap-3 p-6 bg-purple-50 hover:bg-purple-100 rounded-3xl border-2 border-purple-100 transition-all group"
                    >
                      <div className="p-4 bg-white rounded-2xl shadow-sm group-hover:scale-110 transition-transform">
                        <BrainCircuit className="text-purple-500" size={32} />
                      </div>
                      <span className="font-black text-purple-800">Quiz</span>
                    </button>
                  </div>
                </div>

                <div className="w-full md:w-64 bg-sky-50 rounded-3xl p-6 border-2 border-sky-100 space-y-4">
                  <h4 className="font-black text-sky-800 uppercase tracking-widest text-xs">Word List</h4>
                  <div className="max-h-64 overflow-y-auto pr-2 space-y-2 custom-scrollbar">
                    {selectedTopic.words.map((w, idx) => (
                      <div key={idx} className="flex justify-between items-center bg-white p-3 rounded-xl shadow-sm">
                        <span className="font-bold text-sky-900">{w.word}</span>
                        <span className="text-xs text-gray-400 font-mono">{w.ipa}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'learn' && selectedTopic && (
            <div className="w-full flex flex-col items-center gap-8">
              <div className="w-full max-w-md space-y-4">
                <div className="flex justify-between items-end">
                  <h3 className="font-black text-sky-800">Learning Progress</h3>
                  <span className="text-sky-500 font-bold">{currentIndex + 1} / {practiceWords.length}</span>
                </div>
                <ProgressBar current={currentIndex + 1} total={practiceWords.length} />
              </div>
              
              <WordCard
                word={practiceWords[currentIndex]}
                isFirst={currentIndex === 0}
                isLast={currentIndex === practiceWords.length - 1}
                onNext={() => {
                  if (currentIndex < practiceWords.length - 1) {
                    setCurrentIndex(currentIndex + 1);
                  } else {
                    setView('topic-detail');
                  }
                }}
                onPrev={() => currentIndex > 0 && setCurrentIndex(currentIndex - 1)}
              />
            </div>
          )}

          {view === 'practice' && (
            <SpellingPractice 
              words={practiceWords} 
              onComplete={handleComplete} 
            />
          )}

          {view === 'quiz' && selectedTopic && (
            <Quiz 
              words={practiceWords} 
              allWords={allWords} 
              onComplete={handleComplete} 
            />
          )}

          {view === 'result' && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white p-12 rounded-[40px] shadow-2xl border-b-8 border-yellow-200 text-center space-y-8 max-w-md w-full"
            >
              <div className="relative inline-block">
                <div className="absolute -inset-4 bg-yellow-400 rounded-full blur-xl opacity-20 animate-pulse"></div>
                <Trophy size={100} className="text-yellow-400 relative" />
              </div>
              
              <div className="space-y-2">
                <h2 className="text-4xl font-black text-sky-900">Amazing Work!</h2>
                <p className="text-xl text-gray-500 font-medium">You finished the {quizType}!</p>
              </div>

              <div className="bg-sky-50 rounded-3xl p-8 border-4 border-sky-100">
                <p className="text-sm font-bold text-sky-400 uppercase tracking-widest mb-1">Your Score</p>
                <p className="text-6xl font-black text-sky-600">{score} <span className="text-2xl text-sky-300">/ {practiceWords.length}</span></p>
              </div>

              <div className="flex flex-col gap-3">
                <button
                  onClick={() => startMode(quizType as View, practiceWords)}
                  className="w-full py-4 bg-yellow-400 hover:bg-yellow-500 text-white rounded-2xl font-black text-xl shadow-lg transition-all active:scale-95"
                >
                  Try Again
                </button>
                <button
                  onClick={goHome}
                  className="w-full py-4 bg-sky-100 hover:bg-sky-200 text-sky-600 rounded-2xl font-black text-xl transition-all"
                >
                  Back to Topics
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="p-8 text-center text-sky-300 font-bold text-sm">
        <p>© 2026 {vocabularyData.appName} • Made with ❤️ for curious minds</p>
      </footer>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #bae6fd;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #7dd3fc;
        }
      `}</style>
    </div>
  );
}
