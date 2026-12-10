import {handlingUnexpectedStatusCode} from "../../../../../../../../../handling-unexpected-status-code/module.ts";
import {readingThenValidatingBodyOfRequest} from "../../../../../../../../../reading-then-validating-body-of-request/module.ts";
import type {delete_} from "./delete/module.ts";
import {get} from "./get/module.ts";
import {patch} from "./patch/module.ts";
export class Methods {
	public constructor(url: string) {
		this.url = url;
	}
	public async delete(
		apiKey: string,
	): Promise<delete_.response.supported.SupportedResponse> {
		const response: Response = await fetch(this.url, {
			headers: {"ApiKey": apiKey},
			method: `DELETE`,
		});
		switch (response.status) {
			case 204: {
				return {body: null, status: response.status};
			}
			default: {
				handlingUnexpectedStatusCode.handle(response);
			}
		}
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
			case 204: {
				return {body: null, status: response.status};
			}
			default: {
				handlingUnexpectedStatusCode.handle(response);
			}
		}
	}
	public async patch(
		apiKey: string,
		bodyOfRequest: patch.request.body.Body,
	): Promise<patch.response.supported.SupportedResponse> {
		const encodedBodyOfRequest: Uint8Array<ArrayBuffer> =
			new TextEncoder().encode(JSON.stringify(bodyOfRequest));
		const response: Response = await fetch(this.url, {
			body: encodedBodyOfRequest,
			headers: {"ApiKey": apiKey, "Content-Type": `application/json`},
			method: `PATCH`,
		});
		switch (response.status) {
			case 200: {
				const validatedBodyOfResponse: patch.response.implementations.ok.body.Body =
					await readingThenValidatingBodyOfRequest.readThenValidate<patch.response.implementations.ok.body.Body>(
						response,
						patch.response.implementations.ok.body.schema.schema,
					);
				return {body: validatedBodyOfResponse, status: response.status};
			}
			case 204: {
				return {body: null, status: response.status};
			}
			default: {
				handlingUnexpectedStatusCode.handle(response);
			}
		}
	}
	private readonly url: string;
}
