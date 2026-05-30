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
        .command("add <task>")
        .description("Add task to the task manager")
        .action (async (task) => {
            await addTask(task)
        })

    program
        .command("update <id> <task>")
        .description("Update task to the task manager")
        .action(async (id: number, task: string) => {
            await updateTask(Number(id), task);
        })

    program
        .command("delete <task>")
        .description("Delete task")
        .action(async (id: number) => {
            await deleteTask(Number(id));
        })

    program
        .command("list")
        .description("List tasks for task")
        .action(async () => {
            await listTask()
        })
}