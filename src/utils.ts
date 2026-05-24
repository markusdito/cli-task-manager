import { writeFile, readFile } from "node:fs/promises";

const filePath = "./src/data/data.json";

export async function addTask(task: string): Promise<void> {
    let tasks = []
    let format = {}

    try {
        const data = await readFile(filePath, "utf-8");
        tasks = JSON.parse(data);
    } catch (e) {
        console.log("File doesn't exist, creating...");
        await writeFile(filePath, JSON.stringify(format, null, 2))
    }

    format = {
        "id": tasks.length + 1,
        "task": task,
        "done": false
    }

    tasks.push(format)
    await writeFile(filePath, JSON.stringify(tasks, null, 2))
    const parsedFormat = JSON.parse(JSON.stringify(format))

    console.log(`Task "${task}" added to the task manager, with id ${parsedFormat.id}`);
}

export async function updateTask( taskId: number, newTask: string) {
    let tasks = []

    try {
        const data = await readFile(filePath, "utf-8");
        tasks = JSON.parse(data);
    } catch (e) {
        console.log("File doesn't exist, create first");
        return;
    }

    tasks = tasks.map((task: any) =>
        task.id === taskId
            ? {...task, task: newTask }
            : task
    )

    await writeFile(filePath, JSON.stringify(tasks, null, 2))
    console.log(`Task with id ${taskId} updated to ${newTask}`);
}

export async function deleteTask(taskId: number) {
    let tasks = []

    try {
        const data = await readFile(filePath, "utf-8");
        tasks = JSON.parse(data);
    } catch (e) {
        console.log("File doesn't exist, create first");
        return;
    }

    const taskIndex = tasks.findIndex((task: any) => task.id === taskId);
    tasks.splice(taskIndex, 1);

    await writeFile(filePath, JSON.stringify(tasks, null, 2))
    console.log(`Task with id ${taskId} deleted from task manager`);
}


async function checksFile(filePath: string, customText: string): Promise<any> {
    let tasks = []

    try {
        const data = await readFile(filePath, "utf-8");
        tasks = JSON.parse(data);
    } catch (e) {
        console.log(`File doesn't exist, ${ customText }`)
        return;
    }

    return tasks;
}