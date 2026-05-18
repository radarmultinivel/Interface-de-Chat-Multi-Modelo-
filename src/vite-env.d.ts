/* Desenvolvido por L. A. Leandro Sao Jose dos Campos- SP */
/* Data: 18/05/2026 */

/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GEMINI_API_KEY: string;
  readonly VITE_OPENAI_API_KEY: string;
  readonly VITE_OPENAI_BASE_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
