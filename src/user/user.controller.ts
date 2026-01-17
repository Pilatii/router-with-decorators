import { Controller } from "../decorators/controller";
import { Get, Post } from "../decorators/http";
import { IncomingMessage, ServerResponse } from "node:http";
import { jsonResponse } from "../shared/jsonResponse";

@Controller("/users")
export class UserController {

	@Get("/:id")
	list(req: IncomingMessage, res: ServerResponse, params: any) {
		return jsonResponse(res, 200, { message: `Usuario ${params.id} ok`})
	}

	@Post("/create")
	create(req: IncomingMessage, res: ServerResponse) {
		res.end("Create user");
	}
}