# Generative Ai Playlist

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