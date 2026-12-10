import {type} from "arktype";
export const schema = type({
	"Code?": type(`number`),
	"Message?": type.or(type(`string`), type(`null`)),
});
