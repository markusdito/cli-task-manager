"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadCommands = loadCommands;
const utils_1 = require("../utils");
function loadCommands(program) {
    program
        .command("desc")
        .description("Describe system information")
        .action(() => {
        console.log("System is running smoothly. No issues detected.");
    });
    program
        .command("add <task>")
        .description("Add task to the task manager")
        .action(async (task) => {
        await (0, utils_1.addTask)(task);
    });
    program
        .command("update <id> <task>")
        .description("Update task to the task manager")
        .action(async (id, task) => {
        await (0, utils_1.updateTask)(Number(id), task);
    });
    program
        .command("delete <task>")
        .description("Delete task")
        .action(async (id) => {
        await (0, utils_1.deleteTask)(Number(id));
    });
}
