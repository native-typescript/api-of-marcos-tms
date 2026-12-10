import {type} from "arktype";
export const schema = type({
	"PayerFAAccount?": type.or(type(`string`), type(`null`)),
});
