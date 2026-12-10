import {type} from "arktype";
export const schema = type({
	"AccountId?": type.or(type(`number`), type(`null`)),
	"AccountNumber?": type.or(type(`string`), type(`null`)),
	"AddedAutomaticly?": type(`boolean`),
	"Archived?": type(`boolean`),
	"Bank?": type.or(type(`string`), type(`null`)),
	"ContractorId?": type.or(type(`number`), type(`null`)),
	"CurrencyId?": type.or(type(`number`), type(`null`)),
	"Default?": type(`boolean`),
	"DocumentTypeId?": type.or(type(`number`), type(`null`)),
	"FactorId?": type.or(type(`number`), type(`null`)),
	"Id?": type(`number`),
	"OwnerId?": type.or(type(`number`), type(`null`)),
	"PersonId?": type.or(type(`number`), type(`null`)),
	"SWIFT?": type.or(type(`string`), type(`null`)),
	"Type?": type.or(type(`string`), type(`null`)),
});
