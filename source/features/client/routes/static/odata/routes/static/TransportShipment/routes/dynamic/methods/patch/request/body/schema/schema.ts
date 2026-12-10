import {type} from "arktype";
export const schema = type({
	"Id?": type(`number`),
	"ShipmentId?": type.or(type(`number`), type(`null`)),
	"TransportId?": type.or(type(`number`), type(`null`)),
});
