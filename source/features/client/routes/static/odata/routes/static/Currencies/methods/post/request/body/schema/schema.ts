import {type} from "arktype";
export const schema = type({
	"Active?": type.or(type(`string`), type(`null`)),
	"Country?": type.or(type(`string`), type(`null`)),
	"DateOfExclusion?": type.or(type(`string`), type(`null`)),
	"Excluded?": type.or(type(`boolean`), type(`null`)),
	"Factor?": type.or(type(`number`), type(`null`)),
	"Id?": type(`number`),
	"Symbol?": type.or(type(`string`), type(`null`)),
});
