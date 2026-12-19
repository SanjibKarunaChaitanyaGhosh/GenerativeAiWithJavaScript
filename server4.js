import { ChatGroq } from '@langchain/groq'
import rl from 'readline/promises'
import 'dotenv/config'
import { stdin, stdout } from 'process'

const readline = rl.createInterface({
    input: stdin,
    output: stdout,
})

const llm = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey: process.env.GROQ_API_KEY,
})

const messages = [
    ["system", "You are a helpful assistant."],
]

while ( true ) {
    const userInput = await readline.question("Enter your message here : ")

    if (userInput.trim().toLowerCase() === "exit") {
        break
    }

    messages.push(["human", userInput])

    const response = await llm.invoke(messages)

    messages.push(["ai", response.content])

    console.log(response.content)
}

readline.close()


// multi - turn chat history

// Move the messages array outside the while (true) loop and push each new "human" and "ai" tuple onto it on every turn.

// Because LLM APIs like Groq are stateless, the model only knows what is inside the array you pass to llm.invoke(messages) on that specific call.Keeping one growing array in memory gives the model the full conversation on every reply.