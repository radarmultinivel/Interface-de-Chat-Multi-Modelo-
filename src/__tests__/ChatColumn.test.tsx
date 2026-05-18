/* Desenvolvido por L. A. Leandro Sao Jose dos Campos- SP */
/* Data: 18/05/2026 */

import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { ChatColumn } from '../components/ChatColumn';
import type { Message } from '../types';

describe('ChatColumn', () => {
  const messages: Message[] = [
    {
      id: 'u-1',
      role: 'user',
      content: 'Ola',
      timestamp: Date.now(),
    },
    {
      id: 'a-1',
      role: 'assistant',
      content: 'Resposta **markdown**',
      timestamp: Date.now(),
      metrics: { latency: 1200, status: 'success' },
    },
  ];

  it('renderiza mensagens e nome do modelo', () => {
    render(
      <ChatColumn
        columnId="col-1"
        messages={messages}
        modelName="Gemini Flash"
        onClear={() => {}}
      />,
    );

    expect(screen.getByText('Gemini Flash')).toBeInTheDocument();
    expect(screen.getByText('Ola')).toBeInTheDocument();
  });

  it('exibe estado vazio quando nao ha mensagens', () => {
    render(
      <ChatColumn
        columnId="col-1"
        messages={[]}
        modelName="GPT-4o"
        onClear={() => {}}
      />,
    );

    expect(screen.getByText(/as respostas aparecerao aqui/i)).toBeInTheDocument();
  });
});
