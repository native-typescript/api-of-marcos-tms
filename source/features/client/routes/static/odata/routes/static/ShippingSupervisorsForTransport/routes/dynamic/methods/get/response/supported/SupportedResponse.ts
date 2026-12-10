import type {response} from "../../../../../../../../../../../../response/module.ts";
import type {implementations} from "../implementations/module.ts";
export type SupportedResponse =
	implementations.ok.Response | response.Response<null, 204>;
