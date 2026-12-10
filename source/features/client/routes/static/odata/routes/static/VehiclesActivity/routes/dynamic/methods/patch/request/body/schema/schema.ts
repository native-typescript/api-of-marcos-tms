import {type} from "arktype";
export const schema = type({
	"Driver?": type.or(type(`string`), type(`null`)),
	"Geoposition?": type.or(
		type({
			"Latitude": type.or(type(`number`), type(`null`)),
			"Longitude": type.or(type(`number`), type(`null`)),
		}),
		type(`null`),
	),
	"Id?": type(`number`),
	"IdDriver?": type.or(type(`number`), type(`null`)),
	"IdTransport?": type(`number`),
	"IdVehicle?": type.or(type(`number`), type(`null`)),
	"LoadingCity?": type.or(type(`string`), type(`null`)),
	"LoadingCountry?": type.or(type(`string`), type(`null`)),
	"LoadingDate?": type.or(type(`string`), type(`null`)),
	"RegistrationNumber?": type.or(type(`string`), type(`null`)),
	"RemainingDailyTimeForADriver?": type.or(type(`number`), type(`null`)),
	"UnloadingCity?": type.or(type(`string`), type(`null`)),
	"UnloadingCountry?": type.or(type(`string`), type(`null`)),
	"UnloadingDate?": type.or(type(`string`), type(`null`)),
});
