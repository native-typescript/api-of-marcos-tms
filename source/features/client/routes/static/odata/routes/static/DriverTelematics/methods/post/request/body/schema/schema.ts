import {type} from "arktype";
export const schema = type({
	"ContractorId?": type.or(type(`number`), type(`null`)),
	"FirstName?": type.or(type(`string`), type(`null`)),
	"Id?": type(`number`),
	"LastName?": type.or(type(`string`), type(`null`)),
	"Telematics?": type.or(type(`string`), type(`null`)),
	"TelematicsId?": type.or(type(`number`), type(`null`)),
	"TraPersonId?": type.or(type(`number`), type(`null`)),
});
