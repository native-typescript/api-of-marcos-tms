import {type} from "arktype";
export const schema = type({
	"Extension?": type.or(type(`string`), type(`null`)),
	"Id?": type(`number`),
});
