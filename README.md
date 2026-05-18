<!-- Desenvolvido por L. A. Leandro Sao Jose dos Campos- SP -->
<!-- Data: 18/05/2026 -->

# Multi-LLM Chat Compare

**Comparador de respostas de modelos de linguagem lado a lado em tempo real.**

Aplicacao SPA desenvolvida em React + TypeScript + Tailwind CSS que permite enviar um unico prompt para multiplos modelos de IA simultaneamente e comparar as respostas em colunas paralelas com metricas de performance.

---

## Sumario

1.  [Objetivo do Programa](#objetivo-do-programa)
2.  [Requisitos](#requisitos)
3.  [Especificacoes Tecnicas](#especificacoes-tecnicas)
4.  [Fluxograma da Arquitetura](#fluxograma-da-arquitetura)
5.  [Stacks e Tecnologias](#stacks-e-tecnologias)
6.  [Dependencias](#dependencias)
7.  [Instalacao](#instalacao)
8.  [Manual do Usuario](#manual-do-usuario)
9.  [Testes](#testes)
10. [Estrutura do Projeto](#estrutura-do-projeto)
11. [Modelos Suportados](#modelos-suportados)
12. [Licenca](#licenca)

---

## Objetivo do Programa

O Multi-LLM Chat Compare foi desenvolvido para facilitar a auditoria, comparacao e analise de desempenho entre diferentes modelos de linguagem (LLMs). O usuario digita um prompt uma unica vez e o sistema dispara requisicoes paralelas para cada modelo configurado, exibindo as respostas lado a lado com indicadores de latencia e status. Ideal para:

-   **Pesquisadores e desenvolvedores** que precisam comparar saidas de diferentes modelos.
-   **Testes de regressao** para verificar se alteracoes em prompts afetam modelos de forma consistente.
-   **Analise de custo-beneficio** entre versoes Flash, Pro, GPT-4o, GPT-4o Mini, etc.
-   **Benchmarking** rapido de provedores de IA.

---

## Requisitos

### Funcionais

-   RF01 - O sistema deve permitir selecionar um modelo de IA diferente para cada coluna.
-   RF02 - O campo de input deve ser unico e disparar o mesmo prompt para todas as colunas.
-   RF03 - As requisicoes devem ser executadas em paralelo sem travar a interface.
-   RF04 - Cada resposta deve exibir tempo de latencia e status (sucesso/erro).
-   RF05 - Respostas em Markdown devem ser renderizadas com blocos de codigo formatados.
-   RF06 - O layout deve ser responsivo (empilhamento em telas menores).
-   RF07 - Erros isolados em um modelo nao devem interferir nas demais colunas.

### Nao Funcionais

-   RNF01 - Interface de pagina unica (SPA) com React.
-   RNF02 - Tipagem estatica com TypeScript.
-   RNF03 - Estilizacao com Tailwind CSS.
-   RNF04 - Testes automatizados com Vitest e React Testing Library.
-   RNF05 - Compatibilidade com navegadores modernos (Chrome, Firefox, Edge).

---

## Especificacoes Tecnicas

| Caracteristica | Detalhe |
|---|---|
| Arquitetura | SPA (Single Page Application) |
| Framework | React 18 com hooks (useState, useReducer, useContext) |
| Linguagem | TypeScript 5.6 |
| Bundler | Vite 6 |
| Estilos | Tailwind CSS 3 |
| Gerenciamento de Estado | Context API + useReducer |
| Integracao Gemini | SDK `@google/generative-ai` |
| Integracao OpenAI | Fetch API para endpoint REST |
| Testes | Vitest 2 + React Testing Library 16 |
| Markdown | react-markdown + remark-gfm |
| Syntax Highlight | react-syntax-highlighter (Prism + oneDark) |
| Icones | Lucide React |

---

## Fluxograma da Arquitetura

```
+----------------------------------------------------+
|                    index.html                       |
|                    main.tsx                         |
+----------------------------------------------------+
                        |
                  +-----v------+
                  |    App     |
                  |  (Layout)  |
                  +-----+------+
                        |
          +-------------+-------------+
          |                           |
  +-------v--------+          +-------v--------+
  |  ChatProvider   |          |  UnifiedInput  |
  | (Context + Red.)|          |  (Input Bar)   |
  +-------+--------+          +----------------+
          |
  +-------v--------+
  |   AppContent    |
  | (Split Screen)  |
  +-------+--------+
          |
  +-------v---------+---------+
  |                  |         |
  v                  v         v
+--------+      +--------+  (n colunas)
| Coluna |      | Coluna |
|   1    |      |   2    |
+---+----+      +---+----+
    |               |
    v               v
+-----------+   +-----------+
| Model     |   | Model     |
| Selector  |   | Selector  |
+-----------+   +-----------+
| Chat      |   | Chat      |
| Column    |   | Column    |
| + Msg     |   | + Msg     |
| Bubble    |   | Bubble    |
| + Metrics |   | + Metrics |
| Bar       |   | Bar       |
| + Markdown|   | + Markdown|
| Renderer  |   | Renderer  |
+-----------+   +-----------+
                    ^
                    |
            +-------+--------+
            |  services/api   |
            | (dispatchToAll) |
            +-------+--------+
                    |
          +---------+---------+
          |                   |
  +-------v-------+   +-------v-------+
  | services/     |   | services/     |
  | gemini.ts     |   | openai.ts     |
  | (Google SDK)  |   | (REST fetch)  |
  +---------------+   +---------------+
```

### Fluxo de Execucao

1.  Usuario digita prompt no `UnifiedInput` e pressiona Enter.
2.  `ChatContext.sendPrompt()` e chamado.
3.  Mensagens do usuario sao adicionadas a cada coluna via dispatch.
4.  `dispatchToAll()` em `services/api.ts` e invocado com Promise.allSettled.
5.  Cada coluna chama o servico correspondente (gemini.ts ou openai.ts).
6.  Ao finalizar, mensagens do assistente sao adicionadas com metricas de latencia.
7.  `ChatColumn` renderiza as mensagens com `MessageBubble`, `MarkdownRenderer` e `MetricsBar`.

---

## Stacks e Tecnologias

| Nivel | Tecnologia | Versao | Finalidade |
|---|---|---|---|
| Frontend | React | 18.3.1 | Interface de usuario |
| Linguagem | TypeScript | 5.6.2 | Tipagem estatica |
| Bundler | Vite | 6.4 | Servidor dev e build |
| Estilos | Tailwind CSS | 3.4.17 | Utilitarios CSS |
| Estado | Context API + useReducer | React 18 | Gerenciamento de estado |
| Gemini | @google/generative-ai | 0.21 | SDK Google Gemini |
| OpenAI | Fetch (REST) | nativo | API compativel OpenAI |
| Markdown | react-markdown | 9.0 | Renderizacao markdown |
| Tabelas MD | remark-gfm | 4.0 | Suporte GFM markdown |
| Syntax Highlight | react-syntax-highlighter | 15.6 | Blocos de codigo |
| Icones | lucide-react | 0.460 | Icones da interface |
| Test Runner | Vitest | 2.1 | Execucao de testes |
| Test Library | @testing-library/react | 16.1 | Testes de componentes |
| Eventos | @testing-library/user-event | 14.5 | Simulacao de eventos |
| DOM | jsdom | 25.0 | Ambiente DOM para testes |

---

## Dependencias

### Producao

```json
{
  "@google/generative-ai": "^0.21.0",
  "lucide-react": "^0.460.0",
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "react-markdown": "^9.0.1",
  "react-syntax-highlighter": "^15.6.1",
  "remark-gfm": "^4.0.0"
}
```

### Desenvolvimento

```json
{
  "@testing-library/jest-dom": "^6.6.3",
  "@testing-library/react": "^16.1.0",
  "@testing-library/user-event": "^14.5.2",
  "@types/react": "^18.3.12",
  "@types/react-dom": "^18.3.1",
  "@types/react-syntax-highlighter": "^15.5.13",
  "@vitejs/plugin-react": "^4.3.4",
  "autoprefixer": "^10.4.20",
  "jsdom": "^25.0.1",
  "postcss": "^8.4.49",
  "tailwindcss": "^3.4.17",
  "typescript": "~5.6.2",
  "vite": "^6.0.0",
  "vitest": "^2.1.8"
}
```

---

## Instalacao

### Pre-requisitos

-   Node.js 18 ou superior
-   npm 9 ou superior

### Passo a passo

```bash
# 1. Clone o repositorio
git clone https://github.com/seu-usuario/multi-llm-chat-compare.git
cd multi-llm-chat-compare

# 2. Instale as dependencias
npm install

# 3. Configure as variaveis de ambiente
cp .env.example .env
```

Edite o arquivo `.env` com suas chaves de API:

```env
VITE_GEMINI_API_KEY=sua_chave_gemini_aqui
VITE_OPENAI_API_KEY=sua_chave_openai_aqui
VITE_OPENAI_BASE_URL=https://api.openai.com/v1
```

### Obtencao de chaves

| Provedor | URL |
|---|---|
| Google Gemini | https://makersuite.google.com/app/apikey |
| OpenAI | https://platform.openai.com/api-keys |

### Iniciar servidor local

```bash
npm run dev
```

Acesse `http://localhost:5173` no navegador.

### Build de producao

```bash
npm run build
npm run preview
```

---

## Manual do Usuario

### Como usar

1.  **Inicie o servidor** com `npm run dev`.
2.  A interface exibe duas colunas, cada uma com um seletor de modelo no topo.
3.  Selecione um modelo diferente para cada coluna usando os dropdowns.
4.  Digite seu prompt no campo de texto centralizado na parte inferior da tela.
5.  Pressione **Enter** ou clique no botao **Enviar**.
6.  As respostas aparecerao simultaneamente em cada coluna.
7.  Abaixo de cada resposta, visualize a **latencia em milissegundos** e o **status** (Sucesso/Erro).
8.  Se um modelo falhar, a mensagem de erro aparece apenas naquela coluna -- as demais continuam funcionando.
9.  Use o botao de **lixeira** no topo de cada coluna para limpar o historico.

### Atalhos

| Acao | Atalho |
|---|---|
| Enviar prompt | Enter |
| Nova linha no prompt | Shift + Enter |

### Selecao de modelos disponiveis

-   Gemini 2.0 Flash
-   Gemini 2.5 Pro
-   GPT-4o
-   GPT-4o Mini

---

## Testes

O projeto utiliza **Vitest** + **React Testing Library** com o ambiente **jsdom** para simulacao do DOM.

### Executar testes

```bash
# Executar uma vez
npm test

# Modo watch (re-executa ao alterar arquivos)
npm run test:watch
```

### Cobertura de testes

| Arquivo | Testes | Cobertura |
|---|---|---|
| `UnifiedInput.test.tsx` | 3 | Renderizacao, Enter envia, limpa apos envio |
| `ChatColumn.test.tsx` | 2 | Renderiza mensagens, estado vazio |
| `api.test.ts` | 3 | Chamadas paralelas, erro isolado, metricas de latencia |
| `components.test.tsx` | 5 | MetricsBar (3) + MarkdownRenderer (2) |

### Cenario de erro isolado

Um dos testes mais importantes (`api.test.ts`) verifica que, quando **Gemini falha** (ex: chave de API invalida) e **OpenAI sucede**, a coluna do Gemini exibe status de erro enquanto a coluna do OpenAI continua normalmente com a resposta e status de sucesso.

---

## Estrutura do Projeto

```
multi-llm-chat-compare/
+-- .env.example              # Exemplo de variaveis de ambiente
+-- .gitignore                # Arquivos ignorados pelo git
+-- index.html                # HTML principal
+-- package.json              # Dependencias e scripts
+-- postcss.config.js         # Configuracao do PostCSS
+-- tailwind.config.js        # Configuracao do Tailwind
+-- vite.config.ts            # Configuracao do Vite
+-- vitest.config.ts          # Configuracao do Vitest
+-- tsconfig.json             # Configuracao do TypeScript (referencias)
+-- tsconfig.app.json         # Configuracao TS para src/
+-- tsconfig.node.json        # Configuracao TS para node/
+-- LICENSE                   # Licenca MIT
+-- public/
|   +-- favicon.svg           # Favicon
+-- src/
    +-- main.tsx              # Entry point da aplicacao
    +-- App.tsx               # Componente principal (layout)
    +-- index.css             # Estilos globais e Tailwind
    +-- types.ts              # Tipos e interfaces TypeScript
    +-- config.ts             # Configuracao de modelos padrao
    +-- test-setup.ts         # Setup do ambiente de testes
    +-- vite-env.d.ts         # Tipos do Vite + env
    +-- context/
    |   +-- ChatContext.tsx   # Contexto global (useReducer)
    +-- services/
    |   +-- api.ts            # Orquestrador de chamadas paralelas
    |   +-- gemini.ts         # Integracao Google Gemini SDK
    |   +-- openai.ts         # Integracao OpenAI (REST)
    +-- components/
    |   +-- ChatColumn.tsx    # Coluna de chat com mensagens
    |   +-- MarkdownRenderer.tsx # Renderizador Markdown
    |   +-- MetricsBar.tsx    # Barra de metricas de performance
    |   +-- ModelSelector.tsx # Dropdown de selecao de modelo
    |   +-- UnifiedInput.tsx  # Campo de input unificado
    +-- __tests__/
        +-- UnifiedInput.test.tsx   # Testes do input
        +-- ChatColumn.test.tsx     # Testes da coluna
        +-- api.test.ts             # Testes da API
        +-- components.test.tsx     # Testes de componentes
```

---

## Modelos Suportados

| Provedor | Modelos | Tipo de Integracao |
|---|---|---|
| Google Gemini | Gemini 2.0 Flash, Gemini 2.5 Pro | SDK (`@google/generative-ai`) |
| OpenAI Compativel | GPT-4o, GPT-4o Mini | REST API (fetch) |

> **OpenAI Compativel**: Qualquer provedor que implemente a API no formato OpenAI (ex: Together AI, Groq, Azure OpenAI) pode ser usado alterando a URL base em `VITE_OPENAI_BASE_URL`.

---

## Licenca

Distribuido sob a licenca MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

*Desenvolvido por L. A. Leandro - Sao Jose dos Campos - SP*
