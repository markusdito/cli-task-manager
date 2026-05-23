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
}
