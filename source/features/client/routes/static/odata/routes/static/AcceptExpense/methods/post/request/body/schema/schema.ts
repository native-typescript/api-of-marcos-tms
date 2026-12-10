import {type} from "arktype";
export const schema = type({
	"Errors?": type.or(type(`string`).array(), type(`null`)),
	"Id?": type(`number`),
	"Questions?": type.or(type(`string`).array(), type(`null`)),
});
