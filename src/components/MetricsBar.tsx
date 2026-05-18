/* Desenvolvido por L. A. Leandro Sao Jose dos Campos- SP */
/* Data: 18/05/2026 */

import { Clock, CheckCircle, XCircle } from 'lucide-react';
import type { Metrics } from '../types';

interface MetricsBarProps {
  metrics?: Metrics;
}

export function MetricsBar({ metrics }: MetricsBarProps) {
  if (!metrics) return null;

  const isError = metrics.status === 'error';

  return (
    <div
      className={`mt-3 flex items-center gap-4 rounded-md px-3 py-1.5 text-xs ${
        isError
          ? 'bg-red-900/20 text-red-400'
          : 'bg-gray-800/50 text-gray-400'
      }`}
    >
      <span className="flex items-center gap-1">
        <Clock className="h-3 w-3" />
        {metrics.latency}ms
      </span>

      <span className="flex items-center gap-1">
        {isError ? (
          <>
            <XCircle className="h-3 w-3 text-red-400" />
            Erro
          </>
        ) : (
          <>
            <CheckCircle className="h-3 w-3 text-green-400" />
            Sucesso
          </>
        )}
      </span>

      {metrics.errorMessage && (
        <span className="ml-2 truncate text-red-400" title={metrics.errorMessage}>
          {metrics.errorMessage}
        </span>
      )}
    </div>
  );
}
