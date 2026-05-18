/* Desenvolvido por L. A. Leandro Sao Jose dos Campos- SP */
/* Data: 18/05/2026 */

import type { ColumnConfig, Metrics } from '../types';
import * as gemini from './gemini';
import * as openai from './openai';

async function callModel(
  column: ColumnConfig,
  prompt: string
): Promise<{ content: string; metrics: Metrics }> {
  const start = performance.now();

  try {
    let content: string;

    switch (column.model.provider) {
      case 'gemini':
        content = await gemini.sendMessage(column.model.id, prompt);
        break;
      case 'openai':
        content = await openai.sendMessage(column.model.id, prompt);
        break;
      default:
        throw new Error('Provedor nao suportado');
    }

    const latency = performance.now() - start;

    return {
      content,
      metrics: { latency: Math.round(latency), status: 'success' },
    };
  } catch (err) {
    const latency = performance.now() - start;
    const errorMessage =
      err instanceof Error ? err.message : 'Erro desconhecido';

    return {
      content: '',
      metrics: {
        latency: Math.round(latency),
        status: 'error',
        errorMessage,
      },
    };
  }
}

export async function dispatchToAll(
  columns: ColumnConfig[],
  prompt: string
): Promise<Map<string, { content: string; metrics: Metrics }>> {
  const results = await Promise.allSettled(
    columns.map((col) => callModel(col, prompt))
  );

  const map = new Map<string, { content: string; metrics: Metrics }>();

  columns.forEach((col, i) => {
    const res = results[i];
    if (res.status === 'fulfilled') {
      map.set(col.id, res.value);
    } else {
      map.set(col.id, {
        content: '',
        metrics: {
          latency: 0,
          status: 'error',
          errorMessage: res.reason?.message || 'Falha na requisicao',
        },
      });
    }
  });

  return map;
}
