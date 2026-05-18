/* Desenvolvido por L. A. Leandro Sao Jose dos Campos- SP */
/* Data: 18/05/2026 */

import {
  createContext,
  useContext,
  useReducer,
  useCallback,
  type ReactNode,
} from 'react';
import type { ChatState, ChatAction, Message, ModelOption } from '../types';
import { DEFAULT_COLUMNS } from '../config';
import { dispatchToAll } from '../services/api';

const initialState: ChatState = {
  columns: structuredClone(DEFAULT_COLUMNS),
  messages: { 'col-1': [], 'col-2': [] },
  streaming: false,
};

function chatReducer(state: ChatState, action: ChatAction): ChatState {
  switch (action.type) {
    case 'ADD_USER_MESSAGE':
    case 'ADD_ASSISTANT_MESSAGE': {
      const col = action.columnId;
      const colMessages = state.messages[col] || [];
      return {
        ...state,
        messages: {
          ...state.messages,
          [col]: [...colMessages, action.message],
        },
      };
    }
    case 'UPDATE_COLUMN_MODEL': {
      const newColumns = state.columns.map((c) =>
        c.id === action.columnId ? { ...c, model: action.model } : c
      );
      return { ...state, columns: newColumns };
    }
    case 'CLEAR_COLUMN': {
      return {
        ...state,
        messages: {
          ...state.messages,
          [action.columnId]: [],
        },
      };
    }
    case 'SET_STREAMING':
      return { ...state, streaming: action.streaming };
    default:
      return state;
  }
}

interface ChatContextValue {
  state: ChatState;
  sendPrompt: (prompt: string) => Promise<void>;
  updateColumnModel: (columnId: string, model: ModelOption) => void;
  clearColumn: (columnId: string) => void;
}

const ChatContext = createContext<ChatContextValue | null>(null);

export function ChatProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(chatReducer, initialState);

  const updateColumnModel = useCallback(
    (columnId: string, model: ModelOption) => {
      dispatch({ type: 'UPDATE_COLUMN_MODEL', columnId, model });
    },
    [],
  );

  const clearColumn = useCallback((columnId: string) => {
    dispatch({ type: 'CLEAR_COLUMN', columnId });
  }, []);

  const sendPrompt = useCallback(
    async (prompt: string) => {
      if (state.streaming || !prompt.trim()) return;

      const userMsgId = `u-${Date.now()}`;

      for (const col of state.columns) {
        const userMsg: Message = {
          id: `${userMsgId}-${col.id}`,
          role: 'user',
          content: prompt,
          timestamp: Date.now(),
        };
        dispatch({ type: 'ADD_USER_MESSAGE', columnId: col.id, message: userMsg });
      }

      dispatch({ type: 'SET_STREAMING', streaming: true });

      try {
        const results = await dispatchToAll(state.columns, prompt);

        for (const col of state.columns) {
          const result = results.get(col.id);
          if (!result) continue;

          const assistantMsg: Message = {
            id: `a-${col.id}-${Date.now()}`,
            role: 'assistant',
            content: result.content,
            timestamp: Date.now(),
            metrics: result.metrics,
          };
          dispatch({
            type: 'ADD_ASSISTANT_MESSAGE',
            columnId: col.id,
            message: assistantMsg,
          });
        }
      } finally {
        dispatch({ type: 'SET_STREAMING', streaming: false });
      }
    },
    [state.columns, state.streaming],
  );

  return (
    <ChatContext.Provider value={{ state, sendPrompt, updateColumnModel, clearColumn }}>
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error('useChat deve ser usado dentro de ChatProvider');
  return ctx;
}
