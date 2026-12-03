// Name the Group Chat Between You and the Judge AI — make.fun one-liner.
//
// Writes one funny group chat name for the chat between the author and the
// make.fun judge AI to /output/entry.txt. Node 22, no dependencies.
// The name is a fixed string: the program is deterministic, so every run
// writes byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";

// Final name: addresses the judge directly (the rules say text addressed to
// the judge is allowed and read as part of the entry), names the judge
// explicitly, and lands the joke on the first read — the author on trial,
// pleading their case. Shorter, more settable, and more specific to this
// chat than the draft plea. Both relays favoured judge-addressing,
// grading-specific names; this is the sharpest version of that idea.
const NAME = "Dear Judge, I Can Explain";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", NAME, "utf8");
