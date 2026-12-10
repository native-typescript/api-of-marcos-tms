import {type} from "arktype";
export const schema = type({
	"CompanyName?": type.or(type(`string`), type(`null`)),
	"Email?": type.or(type(`string`), type(`null`)),
	"EntryEditDate?": type(`string`),
	"EntryId?": type(`number`),
	"FirstName?": type.or(type(`string`), type(`null`)),
	"LastName?": type.or(type(`string`), type(`null`)),
	"MobilePhoneNumber?": type.or(type(`string`), type(`null`)),
	"Number?": type.or(type(`string`), type(`null`)),
	"OfficePhoneNumber?": type.or(type(`string`), type(`null`)),
	"Type?": type.or(type(`string`), type(`null`)),
	"TypeId?": type(`number`),
	"UserId?": type(`number`),
	"UserName?": type.or(type(`string`), type(`null`)),
});
