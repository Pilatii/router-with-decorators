import { ServerResponse } from "node:http";

export function jsonResponse(res: ServerResponse, statusCode: number, body: any) {
	res.statusCode = statusCode
	res.end(JSON.stringify(body))
}