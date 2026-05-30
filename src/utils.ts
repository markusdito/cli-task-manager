import {writeFile, readFile} from "node:fs/promises";

const FILE_PATH = "./src/data/data.json";
type Format = {
    id: number,
    task?: string,
    status?: string
}

export async function addTask(task: string): Promise<void> {
    const tasks = await checksFile(FILE_PATH, "creating...")
    const parsed = Array.isArray(tasks) ? tasks : []

    const lastId = parsed.length != 0 ? parsed[parsed.length - 1].id : 0;
    const format: Format = {
        "id": lastId + 1,
        "task": task,
        "status": "todo",
    }

    parsed.push(format);
    await writeFile(FILE_PATH, JSON.stringify(parsed, null, 2))
    const parsedFormat = JSON.parse(JSON.stringify(format))
    console.log(`Task "${task}" added to the task manager, with id ${parsedFormat.id}`);
}

export async function updateTask( { id, task, status }: Format ): Promise<void> {
    let tasks = await checksFile(FILE_PATH, "create first")
    const taskIndex = tasks.findIndex((task: any) => task.id === id);

    if (taskIndex === -1) {
        console.log(`Task with id ${id} does not exist`);
        return;
    }

    if (task !== undefined) {
        tasks[taskIndex] = {
            ...tasks[taskIndex],
            task: task,
        };
    }

    if (status !== undefined) {
        tasks[taskIndex] = {
            ...tasks[taskIndex],
            status: status,
        };
    }

    await writeFile(FILE_PATH, JSON.stringify(tasks, null, 2))
    console.log(task !== undefined ? `Task with id ${id} updated to ${task}` : `Task with id ${id} updated to ${status}`)
}

export async function deleteTask(taskId: number) {
    const tasks = await checksFile(FILE_PATH, "create first")
    const taskIndex = tasks.findIndex((task: any) => task.id === taskId);

    if (taskIndex === -1) {
        console.log(`Task with id ${taskId} does not exist`);
        return;
    }

    tasks.splice(taskIndex, 1);

    await writeFile(FILE_PATH, JSON.stringify(tasks, null, 2))
    console.log(`Task with id ${taskId} deleted from task manager`);
}

export async function listTask(status: string = "plain") {
    const tasks = await checksFile(FILE_PATH, "create first")

    if (status === "plain") {
        tasks.forEach(printTask)
    } else {
        tasks
            .filter(task => task.status === status)
            .forEach(printTask)
    }
}

async function checksFile(filePath: string, customText: string): Promise<any[]> {
    try {
        const data = await readFile(filePath, "utf-8");
        return JSON.parse(data);
    } catch (e) {
        console.log(`File doesn't exist, ${customText}`)
        return [];
    }
}

function printTask(task: Format) {
    console.log(`ID: ${task.id},\ntask: ${task.task},\nstatus: ${task.status}\n`);
}