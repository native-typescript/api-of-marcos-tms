import {type} from "arktype";
export const schema = type({
	"Geoposition?": type.or(
		type({
			"Latitude": type.or(type(`number`), type(`null`)),
			"Longitude": type.or(type(`number`), type(`null`)),
		}),
		type(`null`),
	),
	"Id?": type(`number`),
	"IdTelematics?": type.or(type(`number`), type(`null`)),
	"IdVehicle?": type(`number`),
	"RegistrationNumber?": type.or(type(`string`), type(`null`)),
	"Telematics?": type.or(type(`string`), type(`null`)),
});
