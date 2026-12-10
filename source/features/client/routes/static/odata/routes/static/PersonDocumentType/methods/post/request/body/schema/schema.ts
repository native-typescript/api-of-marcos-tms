import {type} from "arktype";
export const schema = type({
	"Archived?": type(`boolean`),
	"Description?": type.or(type(`string`), type(`null`)),
	"DisplayOnVehicles?": type(`boolean`),
	"DriverCard?": type(`boolean`),
	"EventType?": type.or(type(`string`), type(`null`)),
	"EventTypeId?": type.or(type(`number`), type(`null`)),
	"Id?": type(`number`),
	"Name?": type.or(type(`string`), type(`null`)),
});
