import {type} from "arktype";
export const schema = type({
	"BenefitInEUR?": type.or(type(`number`), type(`null`)),
	"BenefitInPLN?": type.or(type(`number`), type(`null`)),
	"Employee?": type.or(type(`string`), type(`null`)),
	"EndDate?": type.or(type(`string`), type(`null`)),
	"Id?": type(`number`),
	"LicensePlate?": type.or(type(`string`), type(`null`)),
	"Name?": type.or(type(`string`), type(`null`)),
	"StartDate?": type.or(type(`string`), type(`null`)),
	"TotalAllowance?": type.or(type(`number`), type(`null`)),
	"TotalAmountInPLN?": type.or(type(`number`), type(`null`)),
});
