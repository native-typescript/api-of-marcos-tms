import {type} from "arktype";
export const schema = type({
	"Code?": type.or(type(`string`), type(`null`)),
	"ContractorValue?": type.or(type(`number`), type(`null`)),
	"Id?": type(`number`),
	"Name?": type.or(type(`string`), type(`null`)),
	"OwnerValue?": type.or(type(`number`), type(`null`)),
	"UserValue?": type.or(type(`number`), type(`null`)),
});
