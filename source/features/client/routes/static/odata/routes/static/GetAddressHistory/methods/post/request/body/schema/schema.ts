import {type} from "arktype";
export const schema = type({
	"Account?": type.or(type(`string`), type(`null`)),
	"ModificationDate?": type.or(type(`string`), type(`null`)),
	"TaxNumber?": type.or(type(`string`), type(`null`)),
});
