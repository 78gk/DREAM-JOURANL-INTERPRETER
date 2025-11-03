
import React from 'react';
import { DreamEntry } from '../types';
import { BookOpenIcon } from './icons/BookOpenIcon';
import { TrashIcon } from './icons/TrashIcon';

interface DreamLogProps {
  dreams: DreamEntry[];
  selectedDreamId: string | null;
  onSelectDream: (id: string) => void;
  onDeleteDream: (id: string) => void;
}

const DreamLog: React.FC<DreamLogProps> = ({ dreams, selectedDreamId, onSelectDream, onDeleteDream }) => {
  return (
    <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-xl shadow-lg h-full max-h-[80vh] overflow-hidden flex flex-col">
      <h2 className="font-display text-2xl font-semibold text-slate-200 p-4 border-b border-slate-700/50 flex items-center gap-3">
        <BookOpenIcon className="w-6 h-6 text-purple-400" />
        Dream Log
      </h2>
      <div className="overflow-y-auto flex-grow">
        {dreams.length === 0 ? (
          <p className="text-slate-400 text-center p-6">Your saved dreams will appear here.</p>
        ) : (
          <ul className="divide-y divide-slate-700/50">
            {dreams.map((dream) => (
              <li key={dream.id}>
                <button
                  onClick={() => onSelectDream(dream.id)}
                  className={`w-full text-left p-4 transition-colors duration-200 group flex justify-between items-start gap-2 ${
                    selectedDreamId === dream.id ? 'bg-purple-900/30' : 'hover:bg-slate-700/20'
                  }`}
                >
                  <div className="flex-grow">
                    <p className="font-semibold text-slate-200">{dream.date}</p>
                    <p className="text-sm text-slate-400 truncate pr-2">
                      {dream.text}
                    </p>
                  </div>
                   <button 
                    onClick={(e) => { e.stopPropagation(); onDeleteDream(dream.id); }} 
                    className="p-1 rounded-full text-slate-500 hover:text-red-400 hover:bg-red-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label="Delete dream"
                    >
                        <TrashIcon className="w-4 h-4" />
                    </button>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default DreamLog;
