import {type} from "arktype";
export const schema = type({
	"Completed?": type(`boolean`),
	"Content?": type.or(type(`string`), type(`null`)),
	"CreationDate?": type.or(type(`string`), type(`null`)),
	"Id?": type(`number`),
	"IdType?": type.or(type(`number`), type(`null`)),
	"NoteDate?": type.or(type(`string`), type(`null`)),
	"ObjectId?": type(`number`),
	"ObjectType?": type.or(type(`string`), type(`null`)),
	"Type?": type.or(type(`string`), type(`null`)),
	"UserFullName?": type.or(type(`string`), type(`null`)),
	"UserId?": type(`number`),
});
