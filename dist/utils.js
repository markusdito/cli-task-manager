"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addTask = addTask;
exports.updateTask = updateTask;
const promises_1 = require("node:fs/promises");
const filePath = "./src/data/data.json";
async function addTask(task) {
    let tasks = [];
    let format = {};
    try {
        const data = await (0, promises_1.readFile)(filePath, "utf-8");
        tasks = JSON.parse(data);
    }
    catch (e) {
        console.log("File doesn't exist, creating...");
        await (0, promises_1.writeFile)(filePath, JSON.stringify(format, null, 2));
    }
    format = {
        "id": tasks.length + 1,
        "task": task,
        "done": false
    };
    tasks.push(format);
    await (0, promises_1.writeFile)(filePath, JSON.stringify(tasks, null, 2));
    const parsedFormat = JSON.parse(JSON.stringify(format));
    console.log(`Task "${task}" added to the task manager, with id ${parsedFormat.id}`);
}
async function updateTask(taskId, newTask) {
    let tasks = [];
    try {
        const data = await (0, promises_1.readFile)(filePath, "utf-8");
        tasks = JSON.parse(data);
    }
    catch (e) {
        console.log("File doesn't exist, create first");
        return;
    }
    // for (let i = 0; i < tasks.length; i++) {
    //     if (tasks[i].id === taskId) {
    //         tasks[i].task = newTask;
    //         break;
    //     }
    // }
    tasks = tasks.map((task) => task.id === taskId
        ? { ...task, task: newTask }
        : task);
    await (0, promises_1.writeFile)(filePath, JSON.stringify(tasks, null, 2));
    console.log(`Task with id ${taskId} updated to ${newTask}`);
}
