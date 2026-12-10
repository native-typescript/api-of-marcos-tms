import {type} from "arktype";
export const schema = type({
	"Carrier?": type.or(type(`boolean`), type(`null`)),
	"FAAccount?": type.or(type(`string`), type(`null`)),
	"Id?": type(`number`),
	"TIN?": type.or(type(`string`), type(`null`)),
	"VATNumber?": type.or(type(`string`), type(`null`)),
});
