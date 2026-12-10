import {type} from "arktype";
export const schema = type({
	"ApplicationId?": type(`number`),
	"Id?": type(`number`),
	"Timestamp?": type(`string`),
	"Token?": type.or(type(`string`), type(`null`)),
	"UserId?": type(`number`),
});
