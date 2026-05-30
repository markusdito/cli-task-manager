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
        await (0, utils_1.updateTask)({ id: Number(id), task: task });
    });
    program
        .command("delete <id>")
        .description("Delete task")
        .action(async (id) => {
        await (0, utils_1.deleteTask)(Number(id));
    });
    program
        .command("list [status]")
        .description("List tasks for task")
        .action(async (status) => {
        await (0, utils_1.listTask)(status);
    });
    program
        .command("mark-in-progress <id>")
        .description("Mark in-progress for task")
        .action(async (id) => (0, utils_1.updateTask)({ id: Number(id), status: "in-progress" }));
    program
        .command("mark-done <id>")
        .description("Mark done for task")
        .action(async (id) => (0, utils_1.updateTask)({ id: Number(id), status: "done" }));
}
