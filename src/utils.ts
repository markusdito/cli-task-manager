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

export async function updateTask( id: number, task: string) {

}
