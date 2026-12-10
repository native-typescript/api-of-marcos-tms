import {type} from "arktype";
export const schema = type({
	"Content?": type.or(type(`string`), type(`null`)),
	"Contractor?": type.or(type(`string`), type(`null`)),
	"CreationDate?": type(`string`),
	"Finished?": type(`boolean`),
	"Id?": type(`number`),
	"Object?": type.or(type(`string`), type(`null`)),
	"ObjectId?": type(`number`),
	"ObjectKind?": type.or(type(`string`), type(`null`)),
	"ObjectType?": type.or(type(`string`), type(`null`)),
	"Type?": type.or(type(`string`), type(`null`)),
	"User?": type.or(type(`string`), type(`null`)),
});
