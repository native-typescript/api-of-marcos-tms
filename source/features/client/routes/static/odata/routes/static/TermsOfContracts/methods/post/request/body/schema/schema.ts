import {type} from "arktype";
export const schema = type({
	"AutomaticAcceptance?": type(`boolean`),
	"Date?": type.or(type(`string`), type(`null`)),
	"Id?": type(`number`),
	"IdContractor?": type.or(type(`number`), type(`null`)),
	"IdTransport?": type.or(type(`number`), type(`null`)),
	"State?": type.or(type(`number`), type(`null`)),
	"Terms?": type.or(type(`string`), type(`null`)),
	"TermsHTML?": type.or(type(`string`), type(`null`)),
});
