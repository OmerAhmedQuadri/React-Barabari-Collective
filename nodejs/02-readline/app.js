import readlineSync from 'readline-sync'
import fs from 'fs/promises'

const name = readlineSync.question('Enter your name: ')

// console.log(name)
const age = readlineSync.questionInt('Enter your age: ')

const output = `\nYou are ${name} of ${age} years old`

console.log(output)
fs.appendFile('userinput.log', output)
