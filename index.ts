#!/usr/bin/env node
import inquirer from "inquirer";
import { create_project } from "./utils/create-project.js";
import { execSync } from "child_process";
import path from "path";

const answers = await inquirer.prompt([
    {
        type: "input",
        name: "name",
        message: "App Name",
        choices: [
            { name: "App Name", value: "name" }
        ]
    },
    {
        type: "select",
        name: "app",
        message: "Select App",
        choices: [
            { name: "Node", value: "node-app" }
        ]
    },
    {
        type: "select",
        name: "language",
        message: "Select Language",
        choices: [
            { name: "Typescript (CommonJS)", value: "typescript" },
            { name: "Javascript", value: "javascript" }
        ]
    }
]);

const { name, app, language } = answers;

if (!name || !app || !language) {
    console.log("Missing required fields");
    process.exit(1);
}
await create_project(name, app, language);

const projectPath = path.join(process.cwd(), name);
console.log(`Installing dependencies in ${projectPath}...`);
try {
    execSync("npm install", { cwd: projectPath, stdio: "inherit" });
    execSync("npm run start dev", { cwd: projectPath, stdio: "inherit" });
    console.log("Dependencies installed successfully!");
} catch (error) {
    console.error("Failed to install dependencies.");
    process.exit(1);
}