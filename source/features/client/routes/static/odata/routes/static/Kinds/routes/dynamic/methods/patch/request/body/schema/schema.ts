import {type} from "arktype";
export const schema = type({
	"Archive?": type.or(type(`boolean`), type(`null`)),
	"Id?": type(`number`),
	"Name?": type.or(type(`string`), type(`null`)),
	"ShipmentKindId?": type.or(type(`number`), type(`null`)),
	"ShortName?": type.or(type(`string`), type(`null`)),
	"Type?": type.or(type(`number`), type(`null`)),
});
