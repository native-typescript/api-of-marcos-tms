import {type} from "arktype";
export const schema = type({
	"Archive?": type.or(type(`boolean`), type(`null`)),
	"Group?": type.or(type(`string`), type(`null`)),
	"IconNumber?": type.or(type(`number`), type(`null`)),
	"Id?": type(`number`),
	"Kind?": type.or(type(`number`), type(`null`)),
	"Name?": type.or(type(`string`), type(`null`)),
	"Value?": type.or(type(`string`), type(`null`)),
});
