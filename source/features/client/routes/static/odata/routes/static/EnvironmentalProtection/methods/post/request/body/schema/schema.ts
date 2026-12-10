import {type} from "arktype";
export const schema = type({
	"Description?": type.or(type(`string`), type(`null`)),
	"Id?": type(`number`),
	"Name?": type.or(type(`string`), type(`null`)),
});
