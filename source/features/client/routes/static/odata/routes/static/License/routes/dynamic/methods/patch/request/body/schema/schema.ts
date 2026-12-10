import {type} from "arktype";
export const schema = type({
	"Number?": type(`string`),
	"Type?": type.or(type(`'Demo' | 'Production'`), type(`null`)),
});
