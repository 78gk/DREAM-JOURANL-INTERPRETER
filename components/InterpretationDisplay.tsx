
import React from 'react';
import { DreamEntry } from '../types';
import { SparklesIcon } from './icons/SparklesIcon';

interface InterpretationDisplayProps {
  dream: DreamEntry;
  onInterpret: (id: string) => void;
  isLoading: boolean;
}

const LoadingSpinner: React.FC = () => (
    <div className="flex items-center justify-center gap-3 text-slate-300">
      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-purple-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      Analyzing symbols...
    </div>
);

const InterpretationDisplay: React.FC<InterpretationDisplayProps> = ({ dream, onInterpret, isLoading }) => {
  return (
    <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-xl shadow-lg p-6 min-h-[400px]">
      <div className="space-y-6">
        <div>
          <h3 className="font-display text-2xl font-bold text-slate-100 mb-2">Dream from {dream.date}</h3>
          <p className="text-slate-300 whitespace-pre-wrap leading-relaxed">
            {dream.text}
          </p>
        </div>
        <div className="border-t border-slate-700/50 pt-6">
            <h4 className="font-display text-xl font-bold text-purple-300 mb-4 flex items-center gap-2">
                <SparklesIcon className="w-5 h-5"/>
                AI Interpretation
            </h4>
            {isLoading ? (
                <LoadingSpinner />
            ) : dream.interpretation ? (
                <div className="prose prose-invert prose-p:text-slate-300 prose-headings:text-slate-100 prose-strong:text-purple-300">
                   {dream.interpretation.split('\n').map((paragraph, index) => {
                      if (paragraph.startsWith('### ')) {
                        return <h3 key={index} className="font-display text-lg font-semibold mt-4 mb-2">{paragraph.substring(4)}</h3>
                      }
                      if (paragraph.startsWith('## ')) {
                        return <h2 key={index} className="font-display text-xl font-bold mt-6 mb-2">{paragraph.substring(3)}</h2>
                      }
                      if (paragraph.startsWith('- ')) {
                        return <li key={index} className="ml-4 list-disc">{paragraph.substring(2)}</li>
                      }
                      return <p key={index} className="mb-4">{paragraph}</p>
                   })}
                </div>
            ) : (
                <button
                    onClick={() => onInterpret(dream.id)}
                    className="flex items-center justify-center gap-2 px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-indigo-500 transition-all duration-200"
                >
                    <SparklesIcon className="w-5 h-5" />
                    Interpret with AI
                </button>
            )}
        </div>
      </div>
    </div>
  );
};

export default InterpretationDisplay;
