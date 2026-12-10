import {type} from "arktype";
export const schema = type({
	"Active?": type(`boolean`),
	"DateOfCreated?": type.or(type(`string`), type(`null`)),
	"FilterValue?": type.or(type(`string`), type(`null`)),
	"Id?": type(`number`),
	"IdUser?": type.or(type(`number`), type(`null`)),
	"Name?": type.or(type(`string`), type(`null`)),
	"Type?": type.or(type(`string`), type(`null`)),
});
