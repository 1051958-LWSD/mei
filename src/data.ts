export type Vendor = "amazon" | "anthropic" | "google" | "meta" | "minimax" | "moonshot" | "openai" | "spacexsi" | "thinkingmachines";

export type ModelData = {
	readonly vendor: Vendor;
	readonly benchmarks: {
		readonly atlas: { readonly score: number | null; readonly margin: number | null; readonly tokens: number | null; readonly cost: number | null };
		readonly frontierCode: { readonly score: number | null; readonly tokens: number | null; readonly cost: number | null };
		readonly frontierSwe: { readonly score: number | null; readonly margin: number | null; readonly tokens: number | null; readonly cost: number | null };
		readonly vibe: { readonly score: number | null; readonly margin: number | null; readonly tokens: number | null; readonly cost: number | null };
	};
};

export const models: Readonly<Record<string, ModelData>> = {
	"opus-5.6": {
		vendor: "anthropic",
		benchmarks: {
			atlas: { score: null, margin: null, tokens: null, cost: null },
			frontierCode: { score: 57.6, tokens: 60500, cost: 3.12 },
			frontierSwe: { score: null, margin: null, tokens: null, cost: null },
			vibe: { score: 80.47, margin: 3.67, tokens: 4230000, cost: 5.53 },
		},
	},
	"sonnet-5.6": {
		vendor: "anthropic",
		benchmarks: {
			atlas: { score: null, margin: null, tokens: null, cost: null },
			frontierCode: { score: 52.1, tokens: 67000, cost: 1.61 },
			frontierSwe: { score: null, margin: null, tokens: null, cost: null },
			vibe: { score: 83.29, margin: 2.8, tokens: 9830000, cost: 4.17 },
		},
	},
	"fable-5.2": {
		vendor: "anthropic",
		benchmarks: {
			atlas: { score: 80.55, margin: 4.8, tokens: null, cost: 4382.6 },
			frontierCode: { score: 50.2, tokens: 156000, cost: 17.73 },
			frontierSwe: { score: 69.9, margin: 8.6, tokens: null, cost: 168.78 },
			vibe: { score: 83.52, margin: 3.25, tokens: 34710000, cost: 22.13 },
		},
	},
	"opus-5.5": {
		vendor: "anthropic",
		benchmarks: {
			atlas: { score: 77.45, margin: 5.05, tokens: null, cost: 1298.86 },
			frontierCode: { score: 47.3, tokens: 201900, cost: 12.82 },
			frontierSwe: { score: 62.3, margin: 9.8, tokens: null, cost: 98.87 },
			vibe: { score: 78.49, margin: 3.33, tokens: 112330000, cost: 35.77 },
		},
	},
	"neon-4": {
		vendor: "google",
		benchmarks: {
			atlas: { score: 72.01, margin: 5.45, tokens: null, cost: 991.4 },
			frontierCode: { score: 46.2, tokens: 85600, cost: 4.38 },
			frontierSwe: { score: 62.4, margin: 8.4, tokens: null, cost: 96.13 },
			vibe: { score: 80.23, margin: 3.25, tokens: 18460000, cost: 6.76 },
		},
	},
	"sonnet-5.5": {
		vendor: "anthropic",
		benchmarks: {
			atlas: { score: 68.28, margin: 5.64, tokens: null, cost: 992.45 },
			frontierCode: { score: 42.2, tokens: 514700, cost: 19.94 },
			frontierSwe: { score: 61.9, margin: 10.4, tokens: null, cost: 110.45 },
			vibe: { score: 80.88, margin: 3.27, tokens: 116970000, cost: 19.73 },
		},
	},
	"carbon-4": {
		vendor: "google",
		benchmarks: {
			atlas: { score: 71.45, margin: 5.46, tokens: null, cost: 949.11 },
			frontierCode: { score: 42.6, tokens: 127600, cost: 5.06 },
			frontierSwe: { score: 61.2, margin: 5.3, tokens: null, cost: 61.93 },
			vibe: { score: 75.77, margin: 3.6, tokens: 16860000, cost: 8.25 },
		},
	},
	"helium": {
		vendor: "google",
		benchmarks: {
			atlas: { score: null, margin: null, tokens: null, cost: null },
			frontierCode: { score: 37, tokens: 60600, cost: 1.24 },
			frontierSwe: { score: 55.2, margin: 8.6, tokens: null, cost: 44.15 },
			vibe: { score: 74.88, margin: 3.9, tokens: 6760000, cost: 2.1 },
		},
	},
	"sol-6.2": {
		vendor: "openai",
		benchmarks: {
			atlas: { score: 60.48, margin: 5.9, tokens: null, cost: 194.83 },
			frontierCode: { score: 43.8, tokens: 38100, cost: 1.29 },
			frontierSwe: { score: null, margin: null, tokens: null, cost: null },
			vibe: { score: 79.48, margin: 3.66, tokens: 13910000, cost: 3.23 },
		},
	},
	"astra-6.3": {
		vendor: "openai",
		benchmarks: {
			atlas: { score: null, margin: null, tokens: null, cost: null },
			frontierCode: { score: 44.1, tokens: 37700, cost: 4.56 },
			frontierSwe: { score: null, margin: null, tokens: null, cost: null },
			vibe: { score: 85.22, margin: 2.62, tokens: 21690000, cost: 16.01 },
		},
	},
	"terra-6.1": {
		vendor: "openai",
		benchmarks: {
			atlas: { score: 57.69, margin: 5.94, tokens: null, cost: 176.16 },
			frontierCode: { score: null, tokens: null, cost: null },
			frontierSwe: { score: null, margin: null, tokens: null, cost: null },
			vibe: { score: 75.52, margin: 4.11, tokens: 49210000, cost: 6 },
		},
	},
	"haiku-5.5": {
		vendor: "anthropic",
		benchmarks: {
			atlas: { score: 59.43, margin: 5.92, tokens: null, cost: 219.18 },
			frontierCode: { score: 28.9, tokens: 205100, cost: 0.37 },
			frontierSwe: { score: 43.8, margin: 9.1, tokens: null, cost: 20.55 },
			vibe: { score: 76.59, margin: 3.44, tokens: 92490000, cost: 6.07 },
		},
	},
	"ergo-1.0": {
		vendor: "amazon",
		benchmarks: {
			atlas: { score: 64.51, margin: 5.78, tokens: null, cost: 338.36 },
			frontierCode: { score: null, tokens: null, cost: null },
			frontierSwe: { score: 31.5, margin: null, tokens: null, cost: null },
			vibe: { score: 68.51, margin: 4.25, tokens: 42130000, cost: 2.44 },
		},
	},
	"wonder-1.0": {
		vendor: "meta",
		benchmarks: {
			atlas: { score: 64.83, margin: 5.77, tokens: null, cost: 658.67 },
			frontierCode: { score: 25.3, tokens: 38700, cost: 3.79 },
			frontierSwe: { score: 40.2, margin: 10.2, tokens: null, cost: 99.65 },
			vibe: { score: 67.09, margin: 4.1, tokens: 2930000, cost: 1.8 },
		},
	},
	"grok-4.7": {
		vendor: "spacexsi",
		benchmarks: {
			atlas: { score: 62.13, margin: 5.79, tokens: null, cost: 641.97 },
			frontierCode: { score: 28.9, tokens: 110800, cost: 14.36 },
			frontierSwe: { score: 29.5, margin: 12.6, tokens: null, cost: 318.77 },
			vibe: { score: 69.07, margin: 4.61, tokens: 15500000, cost: 15.83 },
		},
	},
	"ember-1.0": {
		vendor: "meta",
		benchmarks: {
			atlas: { score: 55.99, margin: 5.98, tokens: null, cost: 14.46 },
			frontierCode: { score: null, tokens: null, cost: null },
			frontierSwe: { score: null, margin: null, tokens: null, cost: null },
			vibe: { score: 63.96, margin: 4.16, tokens: 5400000, cost: 0.05 },
		},
	},
	"luna-6": {
		vendor: "openai",
		benchmarks: {
			atlas: { score: 50.8, margin: 6.02, tokens: null, cost: 17.27 },
			frontierCode: { score: 22.7, tokens: 79700, cost: 0.17 },
			frontierSwe: { score: null, margin: null, tokens: null, cost: null },
			vibe: { score: 65.31, margin: 4.63, tokens: 63910000, cost: 1.35 },
		},
	},
	"small-2": {
		vendor: "thinkingmachines",
		benchmarks: {
			atlas: { score: 61.89, margin: 5.83, tokens: null, cost: 130.95 },
			frontierCode: { score: 22.6, tokens: 95400, cost: 0.58 },
			frontierSwe: { score: 25.1, margin: 12, tokens: null, cost: 11.84 },
			vibe: { score: 66.83, margin: 4.14, tokens: 51080000, cost: 1.9 },
		},
	},
	"k3.1-pro": {
		vendor: "moonshot",
		benchmarks: {
			atlas: { score: 61.11, margin: 5.88, tokens: null, cost: 370.68 },
			frontierCode: { score: 19.9, tokens: 37200, cost: 3.03 },
			frontierSwe: { score: null, margin: null, tokens: null, cost: null },
			vibe: { score: 71.46, margin: 4.31, tokens: 28140000, cost: 7.49 },
		},
	},
	"m4": {
		vendor: "minimax",
		benchmarks: {
			atlas: { score: null, margin: null, tokens: null, cost: null },
			frontierCode: { score: null, tokens: null, cost: null },
			frontierSwe: { score: 38.8, margin: null, tokens: null, cost: null },
			vibe: { score: 76.43, margin: 4, tokens: 47870000, cost: 3.22 },
		},
	},
};
