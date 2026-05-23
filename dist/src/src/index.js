#!/usr/bin/env node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const task_1 = require("./commands/task");
const program = new commander_1.Command();
program
    .name('ts-task-manager')
    .description('A simple task manager CLI built with TypeScript')
    .version('1.0.0');
(0, task_1.loadCommands)(program);
program.parse(process.argv);
