# CLI Task Manager

A simple command-line task manager built with TypeScript and Commander.

Tasks are stored locally in `src/data/data.json`.

## Requirements

- Node.js
- npm

## Install

Install project dependencies:

```bash
npm install
```

## Build

Compile the TypeScript source into `dist/`:

```bash
npx tsc
```

## Usage

Run commands from the project root so the CLI can read and write `src/data/data.json`.

```bash
node dist/index.js <command>
```

Show help:

```bash
node dist/index.js help
```

## Commands

### Add a Task

```bash
node dist/index.js add "Buy groceries"
```

New tasks are created with the `todo` status.

### List Tasks

List all tasks:

```bash
node dist/index.js list
```

List tasks by status:

```bash
node dist/index.js list todo
node dist/index.js list in-progress
node dist/index.js list done
```

### Update a Task

Update the task text by ID:

```bash
node dist/index.js update 1 "Buy groceries and cook dinner"
```

### Mark a Task In Progress

```bash
node dist/index.js mark-in-progress 1
```

### Mark a Task Done

```bash
node dist/index.js mark-done 1
```

### Delete a Task

```bash
node dist/index.js delete 1
```

### Check System Description

```bash
node dist/index.js desc
```

## Task Statuses

Supported task statuses are:

- `todo`
- `in-progress`
- `done`

## Data File

Task data is saved in:

```text
src/data/data.json
```

Example task data:

```json
[
  {
    "id": 1,
    "task": "Buy groceries",
    "status": "todo"
  }
]
```
