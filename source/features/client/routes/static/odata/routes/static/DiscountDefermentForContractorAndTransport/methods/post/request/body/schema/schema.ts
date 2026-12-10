import {type} from "arktype";
export const schema = type({
	"Deferment?": type(`number`),
	"Discount?": type.or(type(`number`), type(`null`)),
	"Id?": type(`number`),
	"IdCustomer?": type(`number`),
	"IdTransport?": type(`number`),
	"Type?": type.or(type(`string`), type(`null`)),
});
