import {type} from "arktype";
export const schema = type({
	"DateFinsh?": type.or(type(`string`), type(`null`)),
	"DateStart?": type.or(type(`string`), type(`null`)),
	"Description?": type.or(type(`string`), type(`null`)),
	"Id?": type(`number`),
	"IdClientAPI?": type.or(type(`number`), type(`null`)),
	"IdPerson?": type.or(type(`number`), type(`null`)),
	"IdRecord?": type.or(type(`number`), type(`null`)),
	"Reason?": type.or(type(`string`), type(`null`)),
	"Type?": type.or(type(`number`), type(`null`)),
});
