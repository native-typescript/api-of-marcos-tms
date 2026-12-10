import {type} from "arktype";
export const schema = type({
	"Id?": type(`number`),
	"RegisterName?": type(`string`),
	"RegisterSettings?": type.or(type(`string`), type(`null`)),
	"ToolbarOptions?": type.or(
		type({"FilterRowVisible": type(`boolean`)}),
		type(`null`),
	),
	"UserId?": type.or(type(`number`), type(`null`)),
});
