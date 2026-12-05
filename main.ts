// A Poem for the Last Message You Never Sent
// Writes one original poem to /output/entry.txt.
// No network, no extra files, no reading from anywhere else:
// the poem is embedded below, written for this entry.

import { mkdirSync, writeFileSync } from "node:fs";

const POEM = `I called you once, in November,
and let it ring until the beep.
Three seconds of breathing —
that was all I sent.

The words I never wrote
lived in my throat instead,
a stone in a river,
smoothed smaller every year.

Behind me, the kettle clicked off.
Rain worked the window.
Somewhere a dog shook itself dry.
Ordinary evening. Ordinary me.

If you had heard it, you would have known:
the pause was the message.
The silence was me, saying
what I could never write:
forgive me.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", POEM, "utf8");

// Self-check against the sealed gate: 1 to 1000 UTF-8 characters,
// not only white space. Fail loudly rather than ship an invalid entry.
if (POEM.length < 1 || POEM.length > 1000 || POEM.trim().length === 0) {
  throw new Error(`entry.txt gate failed: ${POEM.length} characters`);
}
