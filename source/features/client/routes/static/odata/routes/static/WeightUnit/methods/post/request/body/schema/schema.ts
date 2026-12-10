import {type} from "arktype";
export const schema = type({
	"Id?": type(`number`),
	"KilogramMultiplier?": type.or(type(`number`), type(`null`)),
	"Name?": type.or(type(`string`), type(`null`)),
	"ShortName?": type.or(type(`string`), type(`null`)),
});
