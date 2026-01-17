import { HttpMethod } from "../core/type";

function createMethodDecorator(method: HttpMethod) {
	return function (path: string = ""): MethodDecorator {
		return (target, propertyKey) => {
			const controller = target.constructor
			const routes = Reflect.getMetadata("routes", controller) ?? []

			routes.push({
				controller,
				handlerName: propertyKey as string,
				method,
				path
			})

			Reflect.defineMetadata("routes", routes, controller)
		}
	}
}

export const Get = createMethodDecorator("GET");
export const Post = createMethodDecorator("POST");
export const Put = createMethodDecorator("PUT");
export const Delete = createMethodDecorator("DELETE");