import {type} from "arktype";
export const schema = type({
	"Archived?": type(`boolean`),
	"Description?": type.or(type(`string`), type(`null`)),
	"Exported?": type(`boolean`),
	"Id?": type(`number`),
	"NameUserFriendly?": type.or(type(`string`), type(`null`)),
	"Program?": type.or(type(`string`), type(`null`)),
	"Version?": type.or(type(`string`), type(`null`)),
});
