import {type} from "arktype";
export const schema = type({
	"Address?": type.or(type(`string`), type(`null`)),
	"AddressTypeId?": type.or(type(`number`), type(`null`)),
	"Building?": type.or(type(`string`), type(`null`)),
	"City?": type.or(type(`string`), type(`null`)),
	"Country?": type.or(type(`string`), type(`null`)),
	"FAAccount?": type.or(type(`string`), type(`null`)),
	"Headquarters?": type(`boolean`),
	"Id?": type(`number`),
	"IdContractor?": type.or(type(`number`), type(`null`)),
	"Name?": type.or(type(`string`), type(`null`)),
	"Room?": type.or(type(`string`), type(`null`)),
	"ShortName?": type.or(type(`string`), type(`null`)),
	"ZipCode?": type.or(type(`string`), type(`null`)),
});
