import {type} from "arktype";
export const schema = type({
	"Archived?": type(`boolean`),
	"ContractorId?": type.or(type(`number`), type(`null`)),
	"ContractorName?": type.or(type(`string`), type(`null`)),
	"CRC?": type(`number`),
	"Id?": type(`number`),
	"LicenseNumber?": type.or(type(`string`), type(`null`)),
	"Modules?": type.or(type(`string`), type(`null`)),
	"ProductionStartDate?": type.or(type(`string`), type(`null`)),
	"ProgramId?": type.or(type(`number`), type(`null`)),
	"ProgramName?": type.or(type(`string`), type(`null`)),
	"RegistrationDate?": type(`string`),
	"StationsCount?": type.or(type(`string`), type(`null`)),
	"VehiclesCount?": type.or(type(`string`), type(`null`)),
});
