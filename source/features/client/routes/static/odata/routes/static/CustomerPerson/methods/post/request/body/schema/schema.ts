import {type} from "arktype";
export const schema = type({
	"Department?": type.or(type(`string`), type(`null`)),
	"Email?": type.or(type(`string`), type(`null`)),
	"Fax?": type.or(type(`string`), type(`null`)),
	"Id?": type(`number`),
	"MobilePhone?": type.or(type(`string`), type(`null`)),
	"Name?": type.or(type(`string`), type(`null`)),
	"Phone?": type.or(type(`string`), type(`null`)),
	"Position?": type.or(type(`string`), type(`null`)),
	"Surname?": type.or(type(`string`), type(`null`)),
});
