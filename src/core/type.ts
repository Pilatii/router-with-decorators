export type HttpMethod = "GET" | "POST" | "PUT" | "DELETE"

export type RouteNode = {
	children: Map<string, RouteNode>;        // filhos estáticos
	paramChild?: RouteNode;                  // filho dinâmico (:id)
	paramName?: string;                      // nome do parâmetro
	wildcardChild?: RouteNode;               // * (opcional)
	handlers: Partial<Record<HttpMethod, HandlerInfo>>;
}

export type HandlerInfo = {
	controller: any;
	handlerName: string;
}