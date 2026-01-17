import fs from "node:fs"
import path from "node:path"

export async function loadControllers(dir: string) {
	const files = fs.readdirSync(dir)

	for (const file of files) {
		const fullPath = path.join(dir, file)

		if (fs.statSync(fullPath).isDirectory()) {
			await loadControllers(fullPath)
		} else if (file.endsWith(".controller.ts") || file.endsWith(".controller.js")) {
			await import(fullPath)
		}
	}
}
