import {type} from "arktype";
export const schema = type({
	"Archived?": type(`boolean`),
	"BeginingDate?": type.or(type(`string`), type(`null`)),
	"Category?": type.or(type(`string`), type(`null`)),
	"DocumentNumber?": type.or(type(`string`), type(`null`)),
	"DocumentSerie?": type.or(type(`string`), type(`null`)),
	"EndDate?": type.or(type(`string`), type(`null`)),
	"Id?": type(`number`),
	"Issuer?": type.or(type(`string`), type(`null`)),
	"PersonId?": type(`number`),
	"Type?": type.or(type(`string`), type(`null`)),
	"TypeId?": type.or(type(`number`), type(`null`)),
});
