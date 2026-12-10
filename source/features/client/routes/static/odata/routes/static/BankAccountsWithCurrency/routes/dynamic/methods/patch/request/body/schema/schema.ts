import {type} from "arktype";
export const schema = type({
	"AccountNumber?": type.or(type(`string`), type(`null`)),
	"Archived?": type(`boolean`),
	"Bank?": type.or(type(`string`), type(`null`)),
	"ContractorId?": type.or(type(`number`), type(`null`)),
	"CurrencyId?": type.or(type(`number`), type(`null`)),
	"CurrencySymbol?": type.or(type(`string`), type(`null`)),
	"Default?": type(`boolean`),
	"Id?": type(`number`),
	"SWIFT?": type.or(type(`string`), type(`null`)),
	"Type?": type.or(type(`string`), type(`null`)),
});
