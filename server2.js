import rl from 'readline/promises'
import 'dotenv/config'
import { stdin, stdout } from 'process'

const readline = rl.createInterface({
    input: stdin,
    output: stdout,
})

try {
    // Use 'await' to pause execution until the user presses Enter
    const userInput = await readline.question('What is TypeScript? ');
    console.log('You entered:', userInput);
    
} finally {
    readline.close();
}