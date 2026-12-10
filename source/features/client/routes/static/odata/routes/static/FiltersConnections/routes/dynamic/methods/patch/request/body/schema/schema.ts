import {type} from "arktype";
export const schema = type({
	"Archive?": type.or(type(`boolean`), type(`null`)),
	"DisplayOrder?": type.or(type(`number`), type(`null`)),
	"Filter?": type.or(type(`string`), type(`null`)),
	"Id?": type(`number`),
	"IdGroup?": type.or(type(`number`), type(`null`)),
	"IdUser?": type.or(type(`number`), type(`null`)),
	"Name?": type.or(type(`string`), type(`null`)),
	"Type?": type.or(type(`number`), type(`null`)),
	"TypeName?": type.or(type(`string`), type(`null`)),
});
