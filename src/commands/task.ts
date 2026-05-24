import { Command } from "commander";

export function loadCommands(program: Command) {
    program
        .command("desc")
        .description("Describe system information")
        .action (() => {
            console.log("System is running smoothly. No issues detected.");
        })

    program
        .command("list")
        .description("Lists tasks")
        .action(() => {
            console.log("1. Task One - Due: Tomorrow");
            console.log("2. Task Two - Due: Next Week");
        })
}