import { router } from "../core/router"

export function Controller(basePath: string): ClassDecorator {
	return target => {
		const routes = Reflect.getMetadata("routes", target) ?? []

		for (const route of routes) {
			router.registryRoute({
				controller: target,
				handlerName: route.handlerName,
				method: route.method,
				path: basePath + route.path,
			})
		}
	}
}
