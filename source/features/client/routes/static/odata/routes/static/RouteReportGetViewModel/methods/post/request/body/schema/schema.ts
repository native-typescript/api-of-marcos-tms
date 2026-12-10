import {type} from "arktype";
export const schema = type({
	"Contractor?": type.or(type(`string`), type(`null`)),
	"ProductionStartDate?": type.or(type(`string`), type(`null`)),
});
