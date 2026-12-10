import {decodingThenParsingBodyOfResponse} from "../decoding-then-parsing-body-of-response/module.ts";
export async function readThenValidate<Body>(
	request: Response,
	schema: {assert(data: unknown): Body},
): Promise<Body> {
	const bodyOfRequest: Uint8Array<ArrayBufferLike> = await request.bytes();
	const parsedDecodedBodyOfRequest: unknown =
		decodingThenParsingBodyOfResponse.decodeThenParse(bodyOfRequest);
	const validatedDecodedBodyOfRequest: Body = schema.assert(
		parsedDecodedBodyOfRequest,
	);
	return validatedDecodedBodyOfRequest;
}
