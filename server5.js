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

const MAX_HISTORY = 10; // Keep last 10 messages (5 turns)

const messages = [
    ["system", "You are a helpful assistant."],
]

while (true) {
    const userInput = await readline.question("Enter your message here : ");

    if (userInput.trim().toLowerCase() === "exit") {
        break;
    }

    messages.push(["human", userInput]);

    // Always keep index 0 (system prompt) + the most recent messages
    const recentMessages = [
        messages[0],
        ...messages.slice(-MAX_HISTORY)
    ];

    const response = await llm.invoke(recentMessages);

    messages.push(["ai", response.content]);
    console.log(response.content);
}

readline.close()
