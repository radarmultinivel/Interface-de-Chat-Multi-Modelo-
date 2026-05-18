/* Desenvolvido por L. A. Leandro Sao Jose dos Campos- SP */
/* Data: 18/05/2026 */

import { Trash2 } from 'lucide-react';
import type { Message } from '../types';
import { MarkdownRenderer } from './MarkdownRenderer';
import { MetricsBar } from './MetricsBar';

interface MessageBubbleProps {
  message: Message;
}

function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[90%] rounded-2xl px-4 py-3 ${
          isUser
            ? 'rounded-br-md bg-blue-600/20 text-gray-100'
            : 'rounded-bl-md bg-gray-800/60 text-gray-200'
        }`}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap text-sm">{message.content}</p>
        ) : message.content ? (
          <MarkdownRenderer content={message.content} />
        ) : (
          <p className="italic text-gray-500">Sem resposta</p>
        )}

        <MetricsBar metrics={message.metrics} />
      </div>
    </div>
  );
}

interface ChatColumnProps {
  columnId: string;
  messages: Message[];
  modelName: string;
  onClear: () => void;
}

export function ChatColumn({
  columnId,
  messages,
  modelName,
  onClear,
}: ChatColumnProps) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-gray-800 px-4 py-2">
        <span className="text-sm font-medium text-gray-300">{modelName}</span>
        <button
          onClick={onClear}
          title="Limpar conversa"
          className="rounded p-1 text-gray-500 transition-colors hover:bg-gray-800 hover:text-gray-300"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {messages.length === 0 ? (
          <div className="mt-16 text-center text-sm text-gray-600">
            As respostas aparecerao aqui
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
