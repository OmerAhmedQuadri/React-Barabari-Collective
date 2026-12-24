import rs from 'readline-sync'
import fs from 'fs/promises'

const db = './user.json'

export const createNewUser = async () => {

    const user = {
        name: rs.question('Enter your name: '),
        age: rs.questionInt('Enter your age: '),
        city: rs.question('Enter your city: '),
    }
    
    await fs.writeFile(db, JSON.stringify(user, null, 4))

}