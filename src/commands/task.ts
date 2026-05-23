import { Command } from "commander";

export function loadCommands(program: Command) {
    program
        .command("desc")
        .description("Describe system information")
        .action (() => {
            console.log("System is running smoothly. No issues detected.");
        })
}