import {type} from "arktype";
export const schema = type({
	"ClientsShipmentId?": type.or(type(`number`), type(`null`)),
	"Driver1Id?": type.or(type(`number`), type(`null`)),
	"Driver2Id?": type.or(type(`number`), type(`null`)),
	"FullNumber?": type.or(type(`string`), type(`null`)),
	"IdShipmentInfo?": type(`number`),
	"SemiTrailer?": type.or(type(`string`), type(`null`)),
});
