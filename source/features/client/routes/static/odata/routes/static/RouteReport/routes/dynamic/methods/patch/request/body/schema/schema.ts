import {type} from "arktype";
export const schema = type({
	"ActiveVehiclesCount?": type.or(type(`number`), type(`null`)),
	"ContractorId?": type(`number`),
	"DateOfIssue?": type.or(type(`string`), type(`null`)),
	"Id?": type(`number`),
	"LicenseExpirationDate?": type.or(type(`string`), type(`null`)),
	"ModuleId?": type.or(type(`number`), type(`null`)),
	"ProgramId?": type(`number`),
	"ReportDate?": type.or(type(`string`), type(`null`)),
	"RoutesCount?": type.or(type(`number`), type(`null`)),
	"StationsCount?": type.or(type(`number`), type(`null`)),
});
