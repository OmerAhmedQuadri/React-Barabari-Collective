import fs from 'fs/promises'
const db = './scoreboard.json'

export async function readScoreboard() {
    const data = await fs.readFile(db, 'utf-8')
    const scoreboard = JSON.parse(data)

    return scoreboard
}




export async function updateScoreboard(newScore) {
    const scoreboard = await readScoreboard()
    scoreboard.push(newScore)
    scoreboard.sort((a, b) => b.score - a.score)
    const data = JSON.stringify(scoreboard, null, 4)
    await fs.writeFile(db, data)
}