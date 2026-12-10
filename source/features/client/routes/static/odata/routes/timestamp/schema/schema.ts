import type {Timestamp} from "../Timestamp.ts";
import {type} from "arktype";
export const schema = type(`string > 0`).pipe(function decodeTimestamp(
	timestamp: string,
): Timestamp {
	const parsedTimestamp: Timestamp = new Date(timestamp);
	return parsedTimestamp;
});
