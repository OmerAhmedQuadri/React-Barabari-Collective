import rs from 'readline-sync'
import fs from 'fs/promises'
import { createNewUser } from './create-new-user.js'

const db = './user.json'

const data = await fs.readFile(db, 'utf-8')
const user = JSON.parse(data || '{}')

if(data){ 
    console.log(user)
    const choice = rs.question('User details found, do you want to update the user details? (y/n): ')
    if(choice == 'y'){
        createNewUser()
        console.log('New user saved successfully')
    } else {
        console.log('Exiting...')
    }
    
} else {
    const choice = rs.question('User details not found, do you want to create a new user? (y/n): ')
    if(choice == 'y'){
        createNewUser()
        console.log('New user saved successfully')
    } else {
        console.log('Exiting...')
    }
}