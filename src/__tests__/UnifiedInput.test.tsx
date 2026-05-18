/* Desenvolvido por L. A. Leandro Sao Jose dos Campos- SP */
/* Data: 18/05/2026 */

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { UnifiedInput } from '../components/UnifiedInput';

const mockSendPrompt = vi.fn();

vi.mock('../context/ChatContext', () => ({
  useChat: () => ({
    sendPrompt: mockSendPrompt,
    state: { streaming: false },
  }),
}));

describe('UnifiedInput', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('renderiza campo de texto e botao', () => {
    render(<UnifiedInput />);
    expect(
      screen.getByPlaceholderText(/digite seu prompt/i),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /enviar/i })).toBeInTheDocument();
  });

  it('chama sendPrompt ao pressionar Enter', async () => {
    const user = userEvent.setup();
    render(<UnifiedInput />);
    const input = screen.getByPlaceholderText(/digite seu prompt/i);
    await user.type(input, 'Hello');
    await user.keyboard('{Enter}');
    expect(mockSendPrompt).toHaveBeenCalledWith('Hello');
  });

  it('limpa o input apos enviar', async () => {
    const user = userEvent.setup();
    render(<UnifiedInput />);
    const input = screen.getByPlaceholderText(/digite seu prompt/i);
    await user.type(input, 'Teste');
    await user.keyboard('{Enter}');
    expect(input).toHaveValue('');
  });
});
