import { ChatGroq } from '@langchain/groq'
import rl from 'readline/promises'
import 'dotenv/config'
import { stdin, stdout } from 'process'

const readline = rl.createInterface({
    input: stdin,
    output: stdout,
})

let userInput = readline.question("What is TypeScript")

console.log(userInput)

readline.close()


