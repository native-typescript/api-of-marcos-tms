import {type} from "arktype";
export const schema = type({
	"RecipientId?": type(`number`),
	"RecipientType?": type(`'Vehicle' | 'Driver'`),
});
