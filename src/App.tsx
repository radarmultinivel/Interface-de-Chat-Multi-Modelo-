/* Desenvolvido por L. A. Leandro Sao Jose dos Campos- SP */
/* Data: 18/05/2026 */

import { ChatProvider, useChat } from './context/ChatContext';
import { ModelSelector } from './components/ModelSelector';
import { ChatColumn } from './components/ChatColumn';
import { UnifiedInput } from './components/UnifiedInput';
import { MessageSquareDiff } from 'lucide-react';

function AppContent() {
  const { state, clearColumn } = useChat();

  return (
    <div className="flex h-screen flex-col bg-gray-950">
      <header className="flex items-center gap-3 border-b border-gray-800 px-6 py-3">
        <MessageSquareDiff className="h-6 w-6 text-blue-500" />
        <h1 className="text-lg font-semibold text-gray-100">
          Multi-LLM Chat Compare
        </h1>
        <span className="rounded-full bg-gray-800 px-3 py-0.5 text-xs text-gray-400">
          Side-by-Side
        </span>
      </header>

      <main className="flex flex-1 overflow-hidden">
        <div className="grid flex-1 grid-cols-1 divide-y divide-gray-800 md:grid-cols-2 md:divide-x md:divide-y-0">
          {state.columns.map((col) => (
            <div key={col.id} className="flex flex-col">
              <div className="border-b border-gray-800 px-4 py-2">
                <ModelSelector columnId={col.id} current={col.model} />
              </div>
              <ChatColumn
                columnId={col.id}
                messages={state.messages[col.id] || []}
                modelName={col.model.name}
                onClear={() => clearColumn(col.id)}
              />
            </div>
          ))}
        </div>
      </main>

      <UnifiedInput />
    </div>
  );
}

export default function App() {
  return (
    <ChatProvider>
      <AppContent />
    </ChatProvider>
  );
}
