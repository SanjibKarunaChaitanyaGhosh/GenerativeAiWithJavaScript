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


while (true) {
    let userInput = await readline.question("Enter your message here : ")
    
    if (userInput.trim().toLowerCase() === "exit") {
        break
    }

    // Pass a string or an array of messages — NOT an object
    const response = await llm.invoke([
        ["system", "You are a helpful assistant."],
        ["human", userInput],
    ])


    console.log(response.content)
}

readline.close()
