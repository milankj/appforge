import fs from "fs-extra";
import path from "path";
import { fileURLToPath } from "url";


export async function create_project(name: string, app: string, language: string) {
    const project_path = path.join(process.cwd(), name);
    console.log(project_path);
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);

    const templatePath = path.join(
        __dirname,
        "../../templates",
        app,
        language,
    );

    const projectPath = path.join(
        process.cwd(),
        name
    );

    try {
        await fs.access(projectPath);
        console.error(`Directory "${name}" already exists`);
        process.exit(1);
    } catch {
        // Folder doesn't exist, continue
    }

    try {
        await fs.copy(templatePath, projectPath);

        console.log(
            `\n✅ Created project: ${app} at ${projectPath}`
        );

    } catch (error) {
        console.error("Error Creating new app. Please try Again!.\n", error);
        process.exit(1);
    }
}