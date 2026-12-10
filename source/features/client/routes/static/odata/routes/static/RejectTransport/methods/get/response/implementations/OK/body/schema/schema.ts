import {value} from "./value/module.ts";
import {type} from "arktype";
export const schema = type({
	"@odata.context": type(`string`),
	"value": value.schema,
}).pipe(function extractValue(body) {
	return body.value;
});
