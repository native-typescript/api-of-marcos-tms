import {type} from "arktype";
export const schema = type({
	"Driver1?": type.or(type(`string`), type(`null`)),
	"Forwarder?": type.or(type(`string`), type(`null`)),
	"FreightEurNet?": type.or(type(`number`), type(`null`)),
	"FreightPlnNet?": type.or(type(`number`), type(`null`)),
	"Id?": type(`number`),
	"Number?": type.or(type(`string`), type(`null`)),
	"Orderer?": type.or(type(`string`), type(`null`)),
	"RouteCode?": type.or(type(`string`), type(`null`)),
	"Trailer?": type.or(type(`string`), type(`null`)),
	"Truck?": type.or(type(`string`), type(`null`)),
	"Vehicle2Dispatcher?": type.or(type(`string`), type(`null`)),
	"VehicleDispatcher?": type.or(type(`string`), type(`null`)),
});
