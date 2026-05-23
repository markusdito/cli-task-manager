#!/usr/bin/env node
import { Command } from "commander";
import { loadCommands } from "./commands/task";

const program = new Command();

program
.name('ts-task-manager')
.description('A simple task manager CLI built with TypeScript')
.version('1.0.0');

loadCommands(program);
program.parse(process.argv);
