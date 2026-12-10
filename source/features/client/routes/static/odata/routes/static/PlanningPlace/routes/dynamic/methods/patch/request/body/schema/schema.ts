import {type} from "arktype";
export const schema = type({
	"ActionType?": type.or(type(`number`), type(`null`)),
	"Address?": type.or(type(`string`), type(`null`)),
	"AddressName?": type.or(type(`string`), type(`null`)),
	"AddressNameShort?": type.or(type(`string`), type(`null`)),
	"ContactPerson?": type.or(type(`string`), type(`null`)),
	"ContactPersonNumber?": type.or(type(`string`), type(`null`)),
	"Date?": type.or(type(`string`), type(`null`)),
	"GEOPOSITION?": type.or(
		type({
			"Latitude": type.or(type(`number`), type(`null`)),
			"Longitude": type.or(type(`number`), type(`null`)),
		}),
		type(`null`),
	),
	"Id?": type(`number`),
	"LoadingNumber?": type.or(type(`string`), type(`null`)),
	"OrderId?": type.or(type(`number`), type(`null`)),
	"PlaceId?": type.or(type(`number`), type(`null`)),
	"Precision?": type.or(type(`string`), type(`null`)),
	"RealDate?": type.or(type(`string`), type(`null`)),
	"RegistrationNumber?": type.or(type(`string`), type(`null`)),
	"State?": type.or(type(`number`), type(`null`)),
	"ToCancel?": type.or(type(`number`), type(`null`)),
});
