import {type} from "arktype";
export const schema = type({
	"Id?": type(`number`),
	"Name?": type.or(type(`string`), type(`null`)),
});
