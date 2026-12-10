import {type} from "arktype";
export const schema = type({
	"Archive?": type(`boolean`),
	"Id?": type(`number`),
	"InvoiceAttachment?": type(`boolean`),
	"Name?": type.or(type(`string`), type(`null`)),
	"TransportDocument?": type(`boolean`),
	"Type?": type.or(type(`string`), type(`null`)),
	"VisibleInPortal?": type(`boolean`),
});
