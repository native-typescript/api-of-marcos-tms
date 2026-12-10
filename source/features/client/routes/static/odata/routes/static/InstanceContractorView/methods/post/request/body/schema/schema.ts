import {type} from "arktype";
export const schema = type({
	"ClientNumber?": type(`number`),
	"ContractorId?": type(`number`),
	"ContractorTin?": type.or(type(`string`), type(`null`)),
	"Id?": type(`number`),
});
