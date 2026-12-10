import {type} from "arktype";
export const schema = type({
	"Archive?": type(`boolean`),
	"Id?": type(`number`),
	"Name?": type.or(type(`string`), type(`null`)),
	"Type?": type.or(type(`string`), type(`null`)),
});
