import {type} from "arktype";
export const schema = type({
	"Id?": type(`number`),
	"IdGroup?": type.or(type(`number`), type(`null`)),
	"IdUsers?": type(`number`).array(),
	"ProgramName?": type.or(type(`string`), type(`null`)),
});
