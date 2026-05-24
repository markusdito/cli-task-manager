"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadCommands = loadCommands;
function loadCommands(program) {
    program
        .command("desc")
        .description("Describe system information")
        .action(() => {
        console.log("System is running smoothly. No issues detected.");
    });
    program
        .command("list")
        .description("Lists tasks")
        .action(() => {
        console.log("1. Task One - Due: Tomorrow");
        console.log("2. Task Two - Due: Next Week");
    });
}
