# Generative AI Playlist (LangChain.js + Groq)

A step-by-step Node.js repository demonstrating how to build terminal-based Generative AI applications with [LangChain.js](https://docs.langchain.com/oss/javascript/langchain/install) and [Groq](https://docs.langchain.com/oss/javascript/integrations/providers/overview)—progressing from a single prompt to a multi-turn, sliding-window, streaming CLI chatbot.

---

## step-1 
```bash
npm init
```

```bash
npm i dotenv
```

```bash
npm install --save-dev nodemon
```

## Step-2
* https://docs.langchain.com/oss/javascript/langchain/install

```bash
npm install langchain @langchain/core
```

## Step-3
* https://docs.langchain.com/oss/javascript/integrations/providers/overview

```bash
npm install @langchain/groq
```

## Step-4
* Server1.js
```bash
import { ChatGroq } from "@langchain/groq"
import 'dotenv/config'

const llm = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey: process.env.GROQ_API_KEY,
})

const aiMsg = await llm.invoke('I love programming')

console.log(aiMsg.content)
```

## Step-5
* Server2.js
* readline

```bash
npm i readline
```



## Prerequisites

* **Node.js 22+** (required by `langchain` and `@langchain/core`)
* A **Groq API Key** stored in a `.env` file at the project root:

```env
GROQ_API_KEY=your_groq_api_key_here
```

* Ensure `"type": "module"` is set in your `package.json` to support ES module `import` syntax.

---

## Setup & Installation

### 1. Initialize the Project
```bash
npm init -y
npm install dotenv
npm install --save-dev nodemon
```

### 2. Install LangChain Core Packages
Follow the [LangChain JavaScript Installation Guide](https://docs.langchain.com/oss/javascript/langchain/install):
```bash
npm install langchain @langchain/core
```

### 3. Install the Groq Provider Integration
See the [LangChain JavaScript Integrations Overview](https://docs.langchain.com/oss/javascript/integrations/providers/overview) for provider packages:
```bash
npm install @langchain/groq
```

> **Note:** `readline/promises` and `process` are built directly into Node.js—you do not need to install `readline` from npm.

---

## Learning Progression (`server1.js` → `server6.js`)

| File | Concept Introduced | Key APIs / Techniques |
| :--- | :--- | :--- |
| **`server1.js`** | Basic LLM invocation | `new ChatGroq()`, `llm.invoke()` |
| **`server2.js`** | Interactive terminal input | `node:readline/promises`, `rl.createInterface()` |
| **`server3.js`** | Continuous CLI chat loop | `while (true)`, system/human message tuples, `"exit"` command |
| **`server4.js`** | Multi-turn conversation memory | Persistent `messages` array storing `["human", ...]` & `["ai", ...]` |
| **`server5.js`** | Sliding-window context management | `MAX_HISTORY = 10` (preserves system prompt + last 5 turns) |
| **`server6.js`** | Real-time token streaming | `llm.stream()`, `for await...of`, `stdout.write()` |

---

## File Breakdown

### Step 1: Single Prompt (`server1.js`)
Sends a single hardcoded prompt to Groq (`openai/gpt-oss-120b`) and logs the full response once complete.
```bash
node server1.js
```

### Step 2: Reading User Input (`server2.js`)
Uses Node's built-in `readline/promises` with `try...finally` to pause execution, capture user input from `stdin`, and cleanly close the interface.
```bash
node server2.js
```

### Step 3: Stateless Chat Loop (`server3.js`)
Combines `readline/promises` with `ChatGroq` inside a `while (true)` loop. Each turn passes a fresh `[system, human]` message array (no memory of previous turns). Type `exit` to quit.
```bash
node server3.js
```

### Step 4: Multi-Turn Chat History (`server4.js`)
Moves the `messages` array outside the `while (true)` loop. Because LLM APIs are stateless, appending both `"human"` and `"ai"` tuples on every turn gives the model full conversation context.
```bash
node server4.js
```

### Step 5: Sliding-Window Memory (`server5.js`)
Prevents token-limit overflows and unnecessary API costs in long conversations by keeping index `0` (the `"system"` prompt) alongside only the most recent `MAX_HISTORY` (10) messages:
```javascript
const recentMessages = [
    messages[0],
    ...messages.slice(-MAX_HISTORY)
];
```
```bash
node server5.js
```

### Step 6: Streaming Output (`server6.js`)
Replaces `await llm.invoke(messages)` with `await llm.stream(messages)`. Writes each string chunk directly to `stdout` in real time while accumulating `fullReply` so the complete assistant response is still saved to `messages` for multi-turn memory.
```bash
node server6.js
```

---

## References
* [LangChain JavaScript Installation Docs](https://docs.langchain.com/oss/javascript/langchain/install)
* [LangChain JavaScript Provider Integrations](https://docs.langchain.com/oss/javascript/integrations/providers/overview)
