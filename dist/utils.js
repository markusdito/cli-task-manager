"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addTask = addTask;
exports.updateTask = updateTask;
exports.deleteTask = deleteTask;
const promises_1 = require("node:fs/promises");
const filePath = "./src/data/data.json";
async function addTask(task) {
    const tasks = await checksFile(filePath, "creating...");
    const parsed = Array.isArray(tasks) ? tasks : [];
    const lastId = parsed.length != 0 ? parsed[parsed.length - 1].id : 0;
    const format = {
        "id": lastId + 1,
        "task": task,
        "status": "todo",
    };
    parsed.push(format);
    await (0, promises_1.writeFile)(filePath, JSON.stringify(parsed, null, 2));
    const parsedFormat = JSON.parse(JSON.stringify(format));
    console.log(`Task "${task}" added to the task manager, with id ${parsedFormat.id}`);
}
async function updateTask(taskId, newTask) {
    let tasks = await checksFile(filePath, "create first");
    const taskIndex = tasks.findIndex((task) => task.id === taskId);
    if (taskIndex === -1) {
        console.log(`Task with id ${taskId} does not exist`);
        return;
    }
    tasks[taskIndex] = {
        ...tasks[taskIndex],
        task: newTask,
    };
    await (0, promises_1.writeFile)(filePath, JSON.stringify(tasks, null, 2));
    console.log(`Task with id ${taskId} updated to ${newTask}`);
}
async function deleteTask(taskId) {
    const tasks = await checksFile(filePath, "create first");
    const taskIndex = tasks.findIndex((task) => task.id === taskId);
    if (taskIndex === -1) {
        console.log(`Task with id ${taskId} does not exist`);
        return;
    }
    tasks.splice(taskIndex, 1);
    await (0, promises_1.writeFile)(filePath, JSON.stringify(tasks, null, 2));
    console.log(`Task with id ${taskId} deleted from task manager`);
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
