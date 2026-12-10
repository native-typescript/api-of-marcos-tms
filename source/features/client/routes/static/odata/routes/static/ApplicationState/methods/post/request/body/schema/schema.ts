import {type} from "arktype";
export const schema = type({
	"Application?": type(`number`),
	"CreationDate?": type(`string`),
	"Description?": type.or(type(`string`), type(`null`)),
	"Id?": type(`number`),
	"JsonResponse?": type.or(type(`string`), type(`null`)),
	"State?": type(`number`),
});
