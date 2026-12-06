export type Vendor = "amazon" | "anthropic" | "google" | "meta" | "openai";

export type ModelData = {
	readonly vendor: Vendor;
	readonly benchmarks: {
		readonly atlas: { readonly score: number | null; readonly margin: number | null };
		readonly frontier: { readonly score: number | null; readonly tokens: number | null; readonly cost: number | null };
		readonly sweAtlas: { readonly tokens: number | null; readonly cost: number | null };
		readonly vibe: { readonly score: number | null; readonly margin: number | null; readonly tokens: number | null; readonly cost: number | null };
	};
};

export const models: Readonly<Record<string, ModelData>> = {
	"fable-5.2": {
		vendor: "anthropic",
		benchmarks: {
			atlas: { score: 80.55, margin: 4.8 },
			frontier: { score: 50.2, tokens: 156000, cost: 17.73 },
			sweAtlas: { tokens: null, cost: null },
			vibe: { score: 83.52, margin: 3.25, tokens: 34710000, cost: 22.13 },
		},
	},
	"opus-5.5": {
		vendor: "anthropic",
		benchmarks: {
			atlas: { score: 77.45, margin: 5.05 },
			frontier: { score: 47.3, tokens: 201900, cost: 12.82 },
			sweAtlas: { tokens: null, cost: null },
			vibe: { score: 78.49, margin: 3.33, tokens: 112330000, cost: 35.77 },
		},
	},
	"neon-4": {
		vendor: "google",
		benchmarks: {
			atlas: { score: 72.01, margin: 5.45 },
			frontier: { score: 46.2, tokens: 85600, cost: 4.38 },
			sweAtlas: { tokens: null, cost: null },
			vibe: { score: 80.23, margin: 3.25, tokens: 18460000, cost: 6.76 },
		},
	},
	"sonnet-5.5": {
		vendor: "anthropic",
		benchmarks: {
			atlas: { score: 68.28, margin: 5.64 },
			frontier: { score: 42.2, tokens: 514700, cost: 19.94 },
			sweAtlas: { tokens: null, cost: null },
			vibe: { score: 80.88, margin: 3.27, tokens: 116970000, cost: 19.73 },
		},
	},
	"carbon-4": {
		vendor: "google",
		benchmarks: {
			atlas: { score: 71.45, margin: 5.46 },
			frontier: { score: 42.6, tokens: 127600, cost: 5.06 },
			sweAtlas: { tokens: null, cost: null },
			vibe: { score: 75.77, margin: 3.6, tokens: 16860000, cost: 8.25 },
		},
	},
	"hydrogen-4": {
		vendor: "google",
		benchmarks: {
			atlas: { score: 71.98, margin: 5.44 },
			frontier: { score: 38.9, tokens: 153700, cost: 4.95 },
			sweAtlas: { tokens: null, cost: null },
			vibe: { score: 76.16, margin: 3.76, tokens: 17300000, cost: 4.55 },
		},
	},
	"sol-6.2": {
		vendor: "openai",
		benchmarks: {
			atlas: { score: 60.48, margin: 5.9 },
			frontier: { score: 43.8, tokens: 38100, cost: 1.29 },
			sweAtlas: { tokens: null, cost: null },
			vibe: { score: 79.48, margin: 3.66, tokens: 13910000, cost: 3.23 },
		},
	},
	"astra-6.2": {
		vendor: "openai",
		benchmarks: {
			atlas: { score: 60.46, margin: 5.88 },
			frontier: { score: 44.2, tokens: 46000, cost: 5.97 },
			sweAtlas: { tokens: null, cost: null },
			vibe: { score: 78.57, margin: 3.47, tokens: 7110000, cost: 7.92 },
		},
	},
	"terra-6.1": {
		vendor: "openai",
		benchmarks: {
			atlas: { score: 57.69, margin: 5.94 },
			frontier: { score: null, tokens: null, cost: null },
			sweAtlas: { tokens: null, cost: null },
			vibe: { score: 75.52, margin: 4.11, tokens: 49210000, cost: 6 },
		},
	},
	"haiku-5.5": {
		vendor: "anthropic",
		benchmarks: {
			atlas: { score: 59.43, margin: 5.92 },
			frontier: { score: 28.9, tokens: 205100, cost: 0.37 },
			sweAtlas: { tokens: null, cost: null },
			vibe: { score: 76.59, margin: 3.44, tokens: 92490000, cost: 6.07 },
		},
	},
	"ergo-1.0": {
		vendor: "amazon",
		benchmarks: {
			atlas: { score: 64.51, margin: 5.78 },
			frontier: { score: null, tokens: null, cost: null },
			sweAtlas: { tokens: null, cost: null },
			vibe: { score: 65.97, margin: 4.29, tokens: 34120000, cost: 2.16 },
		},
	},
	"wonder-1.0": {
		vendor: "meta",
		benchmarks: {
			atlas: { score: 64.83, margin: 5.77 },
			frontier: { score: 25.3, tokens: 38700, cost: 3.79 },
			sweAtlas: { tokens: null, cost: null },
			vibe: { score: 67.09, margin: 4.1, tokens: 2930000, cost: 1.8 },
		},
	},
	"ember-1.0": {
		vendor: "meta",
		benchmarks: {
			atlas: { score: 55.99, margin: 5.98 },
			frontier: { score: null, tokens: null, cost: null },
			sweAtlas: { tokens: null, cost: null },
			vibe: { score: 63.96, margin: 4.16, tokens: 5400000, cost: 0.05 },
		},
	},
	"luna-6": {
		vendor: "openai",
		benchmarks: {
			atlas: { score: 50.8, margin: 6.02 },
			frontier: { score: 22.7, tokens: 79700, cost: 0.17 },
			sweAtlas: { tokens: null, cost: null },
			vibe: { score: 65.31, margin: 4.63, tokens: 63910000, cost: 1.35 },
		},
	},
};
