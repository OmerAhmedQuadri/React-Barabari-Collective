import readline from 'readline-sync'
import fs from 'fs/promises'

const db = './users.json'

const data = await fs.readFile(db, 'utf-8')
const users = JSON.parse(data)

async function addUsers () {
    const user = {
        name: readline.question("Please enter the name of the user: "),
        age: readline.questionFloat('Please enter the age of the user: '),
        city: readline.question("Please enter the address of this user: ")
    }

    users.push(user)
    await saveUsers(users)

}

async function saveUsers(users) {
    console.log(users)
    await fs.writeFile(db, JSON.stringify(users, null, 4))
}

async function displayUsers(users) {
    console.log(users)
}


async function start() {
    console.log('\nHey welcome to the users repository!\n')

    while (true) {        
        console.log('\n1. Display existing users')
        console.log('2. Add a new user')
        console.log('3. Exit\n')
        const choice = readline.question('Please enter your choice: ')
        
        if(choice == 1){
            await displayUsers(users)
        } else if (choice == 2) {
            await addUsers()
        } else if (choice == 3) {
            return
        } else {
            console.log('Invalid choice')
        }
    }

}

await start()