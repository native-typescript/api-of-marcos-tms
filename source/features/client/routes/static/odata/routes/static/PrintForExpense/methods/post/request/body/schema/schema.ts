import {type} from "arktype";
export const schema = type({
	"ContentType?": type.or(type(`string`), type(`null`)),
	"File?": type.or(
		type({
			"Capacity": type(`number`),
			"Position": type(`number`),
			"ReadTimeout": type(`number`),
			"WriteTimeout": type(`number`),
		}),
		type(`null`),
	),
	"FileName?": type.or(type(`string`), type(`null`)),
	"Id?": type(`number`),
	"PrintId?": type(`number`),
});
