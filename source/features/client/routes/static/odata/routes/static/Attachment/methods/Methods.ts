import {handlingUnexpectedStatusCode} from "../../../../../../../handling-unexpected-status-code/module.ts";
import {readingThenValidatingBodyOfRequest} from "../../../../../../../reading-then-validating-body-of-request/module.ts";
import {get} from "./get/module.ts";
import {post} from "./post/module.ts";
export class Methods {
	public constructor(url: string) {
		this.url = url;
	}
	public async get(
		apiKey: string,
	): Promise<get.response.supported.SupportedResponse> {
		const response: Response = await fetch(this.url, {
			headers: {"ApiKey": apiKey},
			method: `GET`,
		});
		switch (response.status) {
			case 200: {
				const validatedBodyOfResponse: get.response.implementations.ok.body.Body =
					await readingThenValidatingBodyOfRequest.readThenValidate<get.response.implementations.ok.body.Body>(
						response,
						get.response.implementations.ok.body.schema.schema,
					);
				return {body: validatedBodyOfResponse, status: response.status};
			}
			default: {
				handlingUnexpectedStatusCode.handle(response);
			}
		}
	}
	public async post(
		apiKey: string,
		bodyOfRequest: post.request.body.Body,
	): Promise<post.response.supported.SupportedResponse> {
		const encodedBodyOfRequest: Uint8Array<ArrayBuffer> =
			new TextEncoder().encode(JSON.stringify(bodyOfRequest));
		const response: Response = await fetch(this.url, {
			body: encodedBodyOfRequest,
			headers: {"ApiKey": apiKey, "Content-Type": `application/json`},
			method: `POST`,
		});
		switch (response.status) {
			case 200: {
				const validatedBodyOfResponse: post.response.implementations.ok.body.Body =
					await readingThenValidatingBodyOfRequest.readThenValidate<post.response.implementations.ok.body.Body>(
						response,
						post.response.implementations.ok.body.schema.schema,
					);
				return {body: validatedBodyOfResponse, status: response.status};
			}
			default: {
				handlingUnexpectedStatusCode.handle(response);
			}
		}
	}
	private readonly url: string;
}
