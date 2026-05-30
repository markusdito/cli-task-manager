"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addTask = addTask;
exports.updateTask = updateTask;
exports.deleteTask = deleteTask;
exports.listTask = listTask;
const promises_1 = require("node:fs/promises");
const FILE_PATH = "./src/data/data.json";
async function addTask(task) {
    const tasks = await checksFile(FILE_PATH, "creating...");
    const parsed = Array.isArray(tasks) ? tasks : [];
    const lastId = parsed.length != 0 ? parsed[parsed.length - 1].id : 0;
    const format = {
        "id": lastId + 1,
        "task": task,
        "status": "todo",
    };
    parsed.push(format);
    await (0, promises_1.writeFile)(FILE_PATH, JSON.stringify(parsed, null, 2));
    const parsedFormat = JSON.parse(JSON.stringify(format));
    console.log(`Task "${task}" added to the task manager, with id ${parsedFormat.id}`);
}
async function updateTask({ id, task, status }) {
    let tasks = await checksFile(FILE_PATH, "create first");
    const taskIndex = tasks.findIndex((task) => task.id === id);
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
    await (0, promises_1.writeFile)(FILE_PATH, JSON.stringify(tasks, null, 2));
    console.log(task !== undefined ? `Task with id ${id} updated to ${task}` : `Task with id ${id} updated to ${status}`);
}
async function deleteTask(taskId) {
    const tasks = await checksFile(FILE_PATH, "create first");
    const taskIndex = tasks.findIndex((task) => task.id === taskId);
    if (taskIndex === -1) {
        console.log(`Task with id ${taskId} does not exist`);
        return;
    }
    tasks.splice(taskIndex, 1);
    await (0, promises_1.writeFile)(FILE_PATH, JSON.stringify(tasks, null, 2));
    console.log(`Task with id ${taskId} deleted from task manager`);
}
async function listTask(status = "plain") {
    const tasks = await checksFile(FILE_PATH, "create first");
    if (status === "plain") {
        tasks.forEach(printTask);
    }
    else {
        tasks
            .filter(task => task.status === status)
            .forEach(printTask);
    }
}
async function checksFile(filePath, customText) {
    try {
        const data = await (0, promises_1.readFile)(filePath, "utf-8");
        return JSON.parse(data);
    }
    catch (e) {
        console.log(`File doesn't exist, ${customText}`);
        return [];
    }
}
function printTask(task) {
    console.log(`ID: ${task.id},\ntask: ${task.task},\nstatus: ${task.status}\n`);
}
