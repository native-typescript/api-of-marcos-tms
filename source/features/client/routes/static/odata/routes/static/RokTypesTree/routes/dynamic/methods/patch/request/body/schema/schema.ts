import {type} from "arktype";
export const schema = type({
	"Category?": type.or(type(`number`), type(`null`)),
	"DescriptionFromUpperGroupExist?": type.or(type(`boolean`), type(`null`)),
	"Id?": type(`number`),
	"Name?": type.or(type(`string`), type(`null`)),
	"NumberIts?": type.or(type(`string`), type(`null`)),
	"ParentId?": type.or(type(`number`), type(`null`)),
	"TrailerTypeId?": type.or(type(`number`), type(`null`)),
});
