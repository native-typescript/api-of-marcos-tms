import {type} from "arktype";
export const schema = type({
	"Description?": type.or(type(`string`), type(`null`)),
	"Id?": type(`number`),
	"IdUser?": type.or(type(`number`), type(`null`)),
	"Name?": type.or(type(`string`), type(`null`)),
	"Section?": type.or(type(`string`), type(`null`)),
	"Value?": type.or(type(`string`), type(`null`)),
});
