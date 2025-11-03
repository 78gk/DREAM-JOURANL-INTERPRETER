
import React, { useState } from 'react';
import { PlusIcon } from './icons/PlusIcon';

interface DreamInputFormProps {
  onSaveDream: (text: string) => void;
}

const DreamInputForm: React.FC<DreamInputFormProps> = ({ onSaveDream }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onSaveDream(text);
      setText('');
    }
  };

  return (
    <div className="bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-xl shadow-lg">
      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        <label htmlFor="dream-input" className="block text-lg font-display font-semibold text-slate-200">
          What did you dream about?
        </label>
        <textarea
          id="dream-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Describe your dream here..."
          rows={6}
          className="w-full bg-slate-900/70 border border-slate-700 rounded-lg p-3 text-slate-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200 resize-none placeholder-slate-500"
        />
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={!text.trim()}
            className="flex items-center justify-center gap-2 px-6 py-2 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-purple-500 transition-all duration-200 disabled:bg-slate-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <PlusIcon className="w-5 h-5"/>
            Save Dream
          </button>
        </div>
      </form>
    </div>
  );
};

export default DreamInputForm;
