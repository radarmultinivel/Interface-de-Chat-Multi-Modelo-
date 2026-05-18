/* Desenvolvido por L. A. Leandro Sao Jose dos Campos- SP */
/* Data: 18/05/2026 */

import { useState } from 'react';
import { useChat } from '../context/ChatContext';

export function UnifiedInput() {
  const [text, setText] = useState('');
  const { sendPrompt, state } = useChat();

  const handleSubmit = () => {
    const trimmed = text.trim();
    if (!trimmed || state.streaming) return;
    sendPrompt(trimmed);
    setText('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="border-t border-gray-800 bg-gray-900 p-4">
      <div className="mx-auto flex max-w-4xl gap-3">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Digite seu prompt e pressione Enter para comparar..."
          rows={1}
          className="flex-1 resize-none rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-gray-100 placeholder-gray-500 outline-none transition-colors focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          disabled={state.streaming}
        />
        <button
          onClick={handleSubmit}
          disabled={!text.trim() || state.streaming}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {state.streaming ? 'Enviando...' : 'Enviar'}
        </button>
      </div>
    </div>
  );
}
