import fs from 'fs/promises'

const data = await fs.readFile('file.txt')
console.log(String(data))
console.log('hello')

await fs.writeFile('file2.txt', 'this is my first written file')

