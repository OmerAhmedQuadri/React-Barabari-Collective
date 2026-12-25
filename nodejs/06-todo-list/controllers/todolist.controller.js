import readline from 'readline-sync'
import chalk from 'chalk'
import fs from 'fs/promises'

const db = './db/todolist.json'


export async function getAllTasks() {
    const data = await fs.readFile(db, 'utf-8')
    const tasks = JSON.parse(data)
    console.log(tasks)
    return tasks
}

export async function addTask() {
    const newTask = {
        id: Date.now(),
        title: readline.question('Please enter the task: '),
        deadline: readline.question('Please enter the deadline: '),
        completed: false
    }

    const data = await fs.readFile(db, 'utf-8')
    const tasks = JSON.parse(data)
    tasks.push(newTask)
    await fs.writeFile(db, JSON.stringify(tasks, null, 4))
    console.log(chalk.greenBright('Task added successfully!'))
}

export async function deleteTask() {
    const data = await fs.readFile(db, 'utf-8')
    let tasks = JSON.parse(data)
    if(tasks.length == 0){
        console.log(chalk.redBright('Tasks array is already empty!'))
        return
    }

    const id = readline.question('Please enter the task id: ')
    
    // simple way of deleting
    // tasks = tasks.filter(task => task.id != id)
    
    const taskIndex = tasks.findIndex(task => task.id == id)
    if(taskIndex == -1) {
        console.log(chalk.redBright('Invalid task id!'))
        return
    }
    tasks = tasks.filter(task => task.id != id)
    
    await fs.writeFile(db, JSON.stringify(tasks, null, 4))

    console.log(chalk.green('Task deleted successfully!'))
}

export async function markComplete() {
    const data = await fs.readFile(db, 'utf-8')
    let tasks = JSON.parse(data)

    if(tasks.length == 0){
        console.log(chalk.redBright('Tasks array is empty!'))
        return
    }

    const id = readline.question('Please enter the task id: ')
    
    const taskIndex = tasks.findIndex(task => task.id == id)
    if(taskIndex == -1) {
        console.log(chalk.redBright('Invalid task id!'))
        return
    }

    tasks[taskIndex].completed = true

    await fs.writeFile(db, JSON.stringify(tasks, null, 4))

    console.log(chalk.green('Task marked as completed!'))    
}

export async function updateTask() {
    const data = await fs.readFile(db, 'utf-8')
    let tasks = JSON.parse(data)

    if(tasks.length == 0){
        console.log(chalk.redBright('Tasks array is empty!'))
        return
    }

    const id = readline.question('Please enter the task id: ')
    
    const taskIndex = tasks.findIndex(task => task.id == id)
    if(taskIndex == -1) {
        console.log(chalk.redBright('Invalid task id!'))
        return
    }
    if(tasks[taskIndex].completed == true) {
        console.log(chalk.red('Only incomplete tasks can be updated!'))
        return
    }
    
    tasks[taskIndex].title = readline.question('Enter the task name: ')
    tasks[taskIndex].deadline = readline.question('Enter the deadline: ')


    await fs.writeFile(db, JSON.stringify(tasks, null, 4))

    console.log(chalk.green('Task updated successfully!'))   
}