import {type} from "arktype";
export const schema = type({
	"AccessEndDate?": type.or(type(`string`), type(`null`)),
	"AccessStartDate?": type.or(type(`string`), type(`null`)),
	"Code?": type.or(type(`string`), type(`null`)),
	"Fraza?": type.or(type(`string`), type(`null`)),
	"Id?": type(`number`),
});
