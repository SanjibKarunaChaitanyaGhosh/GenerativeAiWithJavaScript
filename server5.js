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

while (true) {
    const userInput = await readline.question("Enter your message here : ")

    if (userInput.trim().toLowerCase() === "exit") {
        break
    }

    messages.push(["human", userInput])

    const stream = await llm.stream(messages)
    let fullReply = ""

    for await (const chunk of stream) {
        const text = typeof chunk.content === "string" ? chunk.content : ""
        stdout.write(text)
        fullReply += text
    }

    stdout.write("\n")
    messages.push(["ai", fullReply])
}

readline.close()


// streaming output

// Replace await llm.invoke(messages) with for await (const chunk of await llm.stream(messages)), write each chunk to stdout, and collect the chunks into fullReply so your multi - turn messages array still saves the full answer.
