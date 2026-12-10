import {type} from "arktype";
export const schema = type({
	"Archive?": type.or(type(`boolean`), type(`null`)),
	"Default?": type.or(type(`boolean`), type(`null`)),
	"Id?": type(`number`),
	"IdCustomer?": type.or(type(`number`), type(`null`)),
	"IdKind?": type.or(type(`number`), type(`null`)),
	"Name?": type.or(type(`string`), type(`null`)),
});
