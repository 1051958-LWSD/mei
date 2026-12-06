import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { readme } from "./doc.ts";
import { costs, costsToIndex, index, tokens, tokensToIndex } from "./svg.ts";

const root = join(import.meta.dirname, "..");
const directory = join(root, "out");

const files: Readonly<Record<string, () => string>> = {
	"costs-to-index.svg": costsToIndex,
	"costs.svg": costs,
	"index.svg": index,
	"tokens-to-index.svg": tokensToIndex,
	"tokens.svg": tokens,
};

await mkdir(directory, { recursive: true });

await Promise.all([
	...Object.entries(files).map(([name, render]) => writeFile(join(directory, name), `${render()}\n`)),
	writeFile(join(root, "README.md"), `${readme()}\n`),
]);
