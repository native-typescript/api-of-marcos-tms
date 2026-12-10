import {type} from "arktype";
export const schema = type({
	"Driver1Id?": type.or(type(`number`), type(`null`)),
	"Driver2Id?": type.or(type(`number`), type(`null`)),
	"Id?": type(`number`),
	"TransportNumber?": type.or(type(`string`), type(`null`)),
	"TruckId?": type.or(type(`number`), type(`null`)),
});
