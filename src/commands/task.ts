import { Command } from "commander";
import {addTask, updateTask, deleteTask, listTask} from "../utils";


export function loadCommands(program: Command) {
    program
        .command("desc")
        .description("Describe system information")
        .action (() => {
            console.log("System is running smoothly. No issues detected.");
        })

    program
        .command("help")
        .description("List of all features")
        .action (() => {
            console.log("List of all features");
        })

    program
        .command("add <task>")
        .description("Add task to the task manager")
        .action (async (task) => {
            await addTask(task)
        })

    program
        .command("update <id> <task>")
        .description("Update task to the task manager")
        .action(async (id: number, task: string) => {
            await updateTask({ id: Number(id), task: task });
        })

    program
        .command("delete <id>")
        .description("Delete task")
        .action(async (id: number) => {
            await deleteTask(Number(id));
        })

    program
        .command("list [status]")
        .description("List tasks for task")
        .action(async (status: string) => {
            await listTask(status)
        })

    program
        .command("mark-in-progress <id>")
        .description("Mark in-progress for task")
        .action(async (id: number) => updateTask({ id: Number(id), status: "in-progress" }));

    program
        .command("mark-done <id>")
        .description("Mark done for task")
        .action(async (id: number) => updateTask({ id: Number(id), status: "done" }));
}