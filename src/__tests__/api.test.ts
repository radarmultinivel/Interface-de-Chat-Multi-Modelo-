/* Desenvolvido por L. A. Leandro Sao Jose dos Campos- SP */
/* Data: 18/05/2026 */

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { dispatchToAll } from '../services/api';
import type { ColumnConfig } from '../types';

vi.mock('../services/gemini', () => ({
  sendMessage: vi.fn(),
}));

vi.mock('../services/openai', () => ({
  sendMessage: vi.fn(),
}));

const geminiModule = await import('../services/gemini');
const openaiModule = await import('../services/openai');

describe('dispatchToAll', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('dispara chamadas em paralelo para todos os modelos', async () => {
    vi.mocked(geminiModule.sendMessage).mockResolvedValue('Resposta Gemini');
    vi.mocked(openaiModule.sendMessage).mockResolvedValue('Resposta OpenAI');

    const columns: ColumnConfig[] = [
      { id: 'col-1', model: { id: 'gemini-2.0-flash', name: 'Gemini Flash', provider: 'gemini' } },
      { id: 'col-2', model: { id: 'gpt-4o', name: 'GPT-4o', provider: 'openai' } },
    ];

    const results = await dispatchToAll(columns, 'Test prompt');

    expect(results.size).toBe(2);
    expect(results.get('col-1')?.content).toBe('Resposta Gemini');
    expect(results.get('col-2')?.content).toBe('Resposta OpenAI');
  });

  it('trata erro isolado sem afetar outras colunas', async () => {
    vi.mocked(geminiModule.sendMessage).mockRejectedValue(new Error('API Key invalida'));
    vi.mocked(openaiModule.sendMessage).mockResolvedValue('Resposta OK');

    const columns: ColumnConfig[] = [
      { id: 'col-1', model: { id: 'gemini-2.0-flash', name: 'Gemini', provider: 'gemini' } },
      { id: 'col-2', model: { id: 'gpt-4o', name: 'GPT-4o', provider: 'openai' } },
    ];

    const results = await dispatchToAll(columns, 'Teste');

    const col1 = results.get('col-1')!;
    expect(col1.metrics.status).toBe('error');
    expect(col1.metrics.errorMessage).toContain('API Key invalida');
    expect(col1.content).toBe('');

    const col2 = results.get('col-2')!;
    expect(col2.metrics.status).toBe('success');
    expect(col2.content).toBe('Resposta OK');
  });

  it('retorna metricas de latencia para cada modelo', async () => {
    vi.mocked(geminiModule.sendMessage).mockImplementation(
      () => new Promise((r) => setTimeout(() => r('Resp'), 10)),
    );
    vi.mocked(openaiModule.sendMessage).mockResolvedValue('Resp');

    const columns: ColumnConfig[] = [
      { id: 'col-1', model: { id: 'gemini-2.0-flash', name: 'Gemini', provider: 'gemini' } },
    ];

    const results = await dispatchToAll(columns, 'p');
    const metrics = results.get('col-1')!.metrics;
    expect(metrics.latency).toBeGreaterThanOrEqual(0);
    expect(metrics.status).toBe('success');
  });
});
