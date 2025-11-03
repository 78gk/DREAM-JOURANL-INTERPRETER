
import React, { useState, useEffect, useCallback } from 'react';
import { DreamEntry } from './types';
import { interpretDream } from './services/geminiService';
import DreamInputForm from './components/DreamInputForm';
import DreamLog from './components/DreamLog';
import InterpretationDisplay from './components/InterpretationDisplay';
import { BookOpenIcon } from './components/icons/BookOpenIcon';
import { SparklesIcon } from './components/icons/SparklesIcon';

const App: React.FC = () => {
  const [dreams, setDreams] = useState<DreamEntry[]>([]);
  const [selectedDreamId, setSelectedDreamId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isLogVisible, setIsLogVisible] = useState(true);

  useEffect(() => {
    try {
      const storedDreams = localStorage.getItem('dreamJournalEntries');
      if (storedDreams) {
        const parsedDreams: DreamEntry[] = JSON.parse(storedDreams);
        setDreams(parsedDreams);
        if (parsedDreams.length > 0 && !selectedDreamId) {
          setSelectedDreamId(parsedDreams[0].id);
        }
      }
    } catch (e) {
      console.error("Failed to parse dreams from localStorage", e);
      setDreams([]);
    }
  }, [selectedDreamId]);

  useEffect(() => {
    try {
      localStorage.setItem('dreamJournalEntries', JSON.stringify(dreams));
    } catch (e) {
      console.error("Failed to save dreams to localStorage", e);
    }
  }, [dreams]);

  const handleSaveDream = (text: string) => {
    const newDream: DreamEntry = {
      id: new Date().toISOString(),
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      text: text,
    };
    const updatedDreams = [newDream, ...dreams];
    setDreams(updatedDreams);
    setSelectedDreamId(newDream.id);
  };
  
  const handleDeleteDream = (id: string) => {
    const updatedDreams = dreams.filter(dream => dream.id !== id);
    setDreams(updatedDreams);
    if(selectedDreamId === id) {
        setSelectedDreamId(updatedDreams.length > 0 ? updatedDreams[0].id : null);
    }
  };

  const handleInterpretDream = useCallback(async (id: string) => {
    const dreamToInterpret = dreams.find(dream => dream.id === id);
    if (!dreamToInterpret || dreamToInterpret.interpretation) return;

    setIsLoading(true);
    setError(null);
    try {
      const interpretation = await interpretDream(dreamToInterpret.text);
      setDreams(prevDreams =>
        prevDreams.map(dream =>
          dream.id === id ? { ...dream, interpretation } : dream
        )
      );
    } catch (err) {
      setError('Failed to interpret dream. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [dreams]);

  const selectedDream = dreams.find(dream => dream.id === selectedDreamId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950 text-slate-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <SparklesIcon className="w-8 h-8 text-purple-400" />
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-100 tracking-wider">
              Dream Journal AI
            </h1>
          </div>
           <button 
            onClick={() => setIsLogVisible(!isLogVisible)} 
            className="p-2 rounded-md hover:bg-slate-700/50 focus:outline-none focus:ring-2 focus:ring-purple-500 lg:hidden"
            aria-label="Toggle Dream Log"
          >
            <BookOpenIcon className="w-6 h-6"/>
          </button>
        </header>
        
        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <aside className={`lg:col-span-1 lg:block ${isLogVisible ? 'block' : 'hidden'}`}>
             <DreamLog 
                dreams={dreams} 
                selectedDreamId={selectedDreamId} 
                onSelectDream={setSelectedDreamId}
                onDeleteDream={handleDeleteDream}
            />
          </aside>
          
          <div className="lg:col-span-2 space-y-8">
            <DreamInputForm onSaveDream={handleSaveDream} />
            {selectedDream ? (
              <InterpretationDisplay 
                key={selectedDream.id}
                dream={selectedDream} 
                onInterpret={handleInterpretDream}
                isLoading={isLoading}
              />
            ) : (
                <div className="min-h-[400px] flex flex-col items-center justify-center bg-slate-800/30 border border-slate-700/50 rounded-xl p-8 text-center">
                  <BookOpenIcon className="w-16 h-16 text-slate-500 mb-4"/>
                  <h3 className="text-xl font-semibold text-slate-300">No dreams yet</h3>
                  <p className="text-slate-400 mt-2">Write down your first dream to begin your journey.</p>
                </div>
            )}
            {error && <p className="text-red-400 text-center">{error}</p>}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
