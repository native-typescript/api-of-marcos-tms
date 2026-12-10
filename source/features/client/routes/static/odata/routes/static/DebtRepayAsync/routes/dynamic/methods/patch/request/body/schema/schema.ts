import {type} from "arktype";
export const schema = type({
	"Amount?": type.or(type(`number`), type(`null`)),
	"Currency?": type.or(type(`string`), type(`null`)),
	"CurrencyId?": type.or(type(`number`), type(`null`)),
	"DateOfPaid?": type.or(type(`string`), type(`null`)),
	"ExchangeRate?": type.or(type(`number`), type(`null`)),
	"Id?": type(`number`),
	"InvoiceId?": type.or(type(`number`), type(`null`)),
	"Remarks?": type.or(type(`string`), type(`null`)),
	"RepaymentFraction?": type.or(type(`number`), type(`null`)),
	"UserId?": type.or(type(`number`), type(`null`)),
});
