/* Desenvolvido por L. A. Leandro Sao Jose dos Campos- SP */
/* Data: 18/05/2026 */

import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { MetricsBar } from '../components/MetricsBar';
import { MarkdownRenderer } from '../components/MarkdownRenderer';

vi.mock('react-syntax-highlighter', () => ({
  Prism: ({ children }: { children: React.ReactNode }) => (
    <pre data-testid="syntax-highlighter">{children}</pre>
  ),
}));

vi.mock('react-syntax-highlighter/dist/esm/styles/prism', () => ({
  oneDark: {},
}));

describe('MetricsBar', () => {
  it('renderiza latencia e status de sucesso', () => {
    render(
      <MetricsBar metrics={{ latency: 1500, status: 'success' }} />,
    );
    expect(screen.getByText('1500ms')).toBeInTheDocument();
    expect(screen.getByText('Sucesso')).toBeInTheDocument();
  });

  it('renderiza status de erro com mensagem', () => {
    render(
      <MetricsBar
        metrics={{
          latency: 500,
          status: 'error',
          errorMessage: 'API Key invalida',
        }}
      />,
    );
    expect(screen.getByText('500ms')).toBeInTheDocument();
    expect(screen.getByText('Erro')).toBeInTheDocument();
    expect(screen.getByText('API Key invalida')).toBeInTheDocument();
  });

  it('retorna null sem metricas', () => {
    const { container } = render(<MetricsBar />);
    expect(container.firstChild).toBeNull();
  });
});

describe('MarkdownRenderer', () => {
  it('renderiza texto simples', () => {
    render(<MarkdownRenderer content="Hello **world**" />);
    expect(screen.getByText('Hello')).toBeInTheDocument();
    expect(screen.getByText('world')).toBeInTheDocument();
  });

  it('renderiza blocos de codigo', () => {
    render(
      <MarkdownRenderer content={'```js\nconst x = 1;\n```'} />,
    );
    expect(screen.getByTestId('syntax-highlighter')).toBeInTheDocument();
  });
});
