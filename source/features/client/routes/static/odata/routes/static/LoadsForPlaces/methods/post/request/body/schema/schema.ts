import {type} from "arktype";
export const schema = type({
	"IdPlace?": type.or(type(`number`), type(`null`)),
	"MeasurementUnit?": type.or(type(`string`), type(`null`)),
});
