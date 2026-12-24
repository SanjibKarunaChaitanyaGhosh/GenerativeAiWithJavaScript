import { ChatGroq } from "@langchain/groq"
import 'dotenv/config'

const llm = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey: process.env.GROQ_API_KEY,
})

const aiMsg = await llm.invoke('I love programming, and you ?')

console.log(aiMsg.content)