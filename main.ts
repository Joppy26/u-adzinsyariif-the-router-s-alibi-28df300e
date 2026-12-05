import { mkdirSync, writeFileSync } from "node:fs";
// The alibi: the router drops the call and blames the microwave next door.
const entry = `Sorry, I dropped you right before your big line because the microwave next door winked at me and, well, routers have needs too.`;
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
