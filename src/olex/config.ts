import type { HatPreset } from "./season";

// Where the shared pet total lives. Public by nature; empty means "personal count only".
// Local dev never touches the live counter unless PUBLIC_OLEX_COUNTER_URL says so
// (e.g. http://localhost:8787/pets for `wrangler dev`).
const LIVE = "https://olex-counter.francistaino.workers.dev/pets";
export const COUNTER_URL: string = import.meta.env.PUBLIC_OLEX_COUNTER_URL ?? (import.meta.env.DEV ? "" : LIVE);

// Santa hat preset. "december" puts it on for the whole of December (visitor's local time)
// and takes it off by itself after; true/false force it on or off all year.
export const HAT: HatPreset = "december";
