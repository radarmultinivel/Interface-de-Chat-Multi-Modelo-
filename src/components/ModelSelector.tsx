/* Desenvolvido por L. A. Leandro Sao Jose dos Campos- SP */
/* Data: 18/05/2026 */

import { useChat } from '../context/ChatContext';
import type { ModelOption } from '../types';
import { AVAILABLE_MODELS } from '../config';
import { ChevronDown } from 'lucide-react';

interface ModelSelectorProps {
  columnId: string;
  current: ModelOption;
}

export function ModelSelector({ columnId, current }: ModelSelectorProps) {
  const { updateColumnModel } = useChat();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const model = AVAILABLE_MODELS.find((m) => m.id === e.target.value);
    if (model) {
      updateColumnModel(columnId, model);
    }
  };

  return (
    <div className="relative">
      <select
        value={current.id}
        onChange={handleChange}
        className="w-full appearance-none rounded-lg border border-gray-700 bg-gray-800 px-4 py-2 pr-10 text-sm text-gray-200 outline-none transition-colors focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
      >
        {AVAILABLE_MODELS.map((model) => (
          <option key={model.id} value={model.id}>
            {model.name} ({model.provider.toUpperCase()})
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
    </div>
  );
}
