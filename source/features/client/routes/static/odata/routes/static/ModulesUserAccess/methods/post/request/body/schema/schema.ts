import {type} from "arktype";
export const schema = type({
	"Id?": type(`number`),
	"IdUser?": type.or(type(`number`), type(`null`)),
	"ProgramName?": type.or(type(`string`), type(`null`)),
});
