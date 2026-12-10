import {type} from "arktype";
export const schema = type({
	"DatabaseId?": type(`number`),
	"DeviceName?": type.or(type(`string`), type(`null`)),
	"Id?": type(`number`),
	"LoginDate?": type(`string`),
	"LogoutDate?": type.or(type(`string`), type(`null`)),
	"MacAddress?": type.or(type(`string`), type(`null`)),
});
