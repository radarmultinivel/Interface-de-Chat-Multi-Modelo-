/* Desenvolvido por L. A. Leandro Sao Jose dos Campos- SP */
/* Data: 18/05/2026 */

export type ModelProvider = 'gemini' | 'openai';

export interface ModelOption {
  id: string;
  name: string;
  provider: ModelProvider;
}

export interface ColumnConfig {
  id: string;
  model: ModelOption;
}

export interface Metrics {
  latency: number;
  status: 'success' | 'error';
  errorMessage?: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  metrics?: Metrics;
}

export interface ChatState {
  columns: ColumnConfig[];
  messages: Record<string, Message[]>;
  streaming: boolean;
}

export type ChatAction =
  | { type: 'ADD_USER_MESSAGE'; columnId: string; message: Message }
  | { type: 'ADD_ASSISTANT_MESSAGE'; columnId: string; message: Message }
  | { type: 'UPDATE_COLUMN_MODEL'; columnId: string; model: ModelOption }
  | { type: 'CLEAR_COLUMN'; columnId: string }
  | { type: 'SET_STREAMING'; streaming: boolean };
