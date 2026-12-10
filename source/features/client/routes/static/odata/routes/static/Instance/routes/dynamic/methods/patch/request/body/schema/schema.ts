import {type} from "arktype";
export const schema = type({
	"Archive?": type(`boolean`),
	"ClientNumber?": type(`number`),
	"ContractorId?": type(`number`),
	"Id?": type(`number`),
	"MsSqlVersion?": type.or(type(`string`), type(`null`)),
	"Name?": type.or(type(`string`), type(`null`)),
	"Report?": type.or(type(`boolean`), type(`null`)),
});
