import { HandlerInfo, HttpMethod, RouteNode } from "./type";

class Router {
	private root = { children: new Map<string, RouteNode>(), handlers: {} } as RouteNode

	registryRoute(params: { method: HttpMethod, path: string, controller: any, handlerName: string }) {
		let node = this.root
		const segments = params.path.split("/").filter(Boolean)

		for (const segment of segments) {
			
			// Parâmetro dinâmico
			if (segment.startsWith(":")) {
				if (!node.paramChild) {
					node.paramChild = { children: new Map(), handlers: {} }
					node.paramName = segment.slice(1)
				}
				node = node.paramChild

				// Wildcard
			} else if (segment === "*") {
				if (!node.wildcardChild) {
					node.wildcardChild = { children: new Map(), handlers: {} }
				}
				node = node.wildcardChild

				// Segmento estático
			} else {
				if (!node.children.has(segment)) {
					node.children.set(segment, { children: new Map(), handlers: {} })
				}
				node = node.children.get(segment)!;
			}
		}

		node.handlers[params.method] = { controller: params.controller, handlerName: params.handlerName }
	}

	findRoute(method: HttpMethod, path: string): { handler?: HandlerInfo, params: Record<string, string> } | null {
		const segments = path.split("/").filter(Boolean)
		let node = this.root
		const params: Record<string, string> = {}

		for (let i = 0; i < segments.length; i++) {
			const seg = segments[i]

			if (node.children.has(seg)) {
				node = node.children.get(seg)!
				continue
			}

			if (node.paramChild) {
				params[node.paramName!] = seg.slice(1)
				node = node.paramChild
				continue
			}

			if (node.wildcardChild) {
				node = node.wildcardChild
				break
			}

			return null
		}

		const handler = node.handlers[method]
		return handler ? { handler, params } : null
	}
}

export const router = new Router()