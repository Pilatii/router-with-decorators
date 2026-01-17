import "reflect-metadata";
import { createServer } from "node:http";
import { jsonResponse } from "./shared/jsonResponse";
import { router } from "./core/router";
import { HttpMethod } from "./core/type";
import { loadControllers } from "./core/loadControllers";


export async function startServer(PORT: number = 3000) {
	await loadControllers(__dirname)

	const server = createServer((req, res) => {
		if (!req.url || !req.method) {
			return jsonResponse(res, 400, { error: "Bad Request" })
		}

		const cleanUrl = req.url.split('?')[0].replace(/\/$/, '') || '/';
		const route = router.findRoute(req.method as HttpMethod, cleanUrl)

		if (!route || !route.handler) {
			return jsonResponse(res, 404, { error: "Not Found" })
		}

		const controllerInstance = new route.handler.controller()
		const handlerFunction = controllerInstance[route.handler.handlerName] as Function

		if (typeof handlerFunction !== "function") {
			return jsonResponse(res, 500, { error: "Internal Server Error" })
		}

		try {
			const result = handlerFunction.call(controllerInstance, req, res, route.params)

			if (result && typeof result.then === "function") {
				result
					.then((responseData: any) => {
						if (res.writableEnded) return

						if (responseData !== undefined) {
							return jsonResponse(res, 200, responseData)
						}
					})
					.catch((error: any) => {
						console.error(error)
						jsonResponse(res, 500, { error: "Internal Server Error" })
					})
			} else if (result !== undefined && !res.writableEnded) {
				jsonResponse(res, 200, result)
			}
		} catch (error) {
			console.error(error)
			jsonResponse(res, 500, { error: "Internal Server Error" })
		}
	})


	server.listen(PORT, () => {
		console.log(`Server rodando em http://localhost:${PORT}`)
	})
}

startServer(3000)