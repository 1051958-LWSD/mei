export const SCALE_CENTER = 30;
export const SCALE_SPREAD = 12.5;
export const ATLAS_Z = 1.96;
export const FRONTIER_TASKS = 132;
export const FRONTIER_SWE_TASKS = 34;
export const VERSION = "2.2";

export const BENCHMARK_STATS = {
	atlas: { mean: 65.04615384615384, std: 8.295020321263689 },
	frontierCode: { mean: 38.266666666666666, std: 9.006324938002676 },
	frontierSwe: { mean: 51.79, std: 13.638507982913675 },
	vibe: { mean: 74.968, std: 6.481963899930328 },
} as const;
export const INDEX_STATS = { mean: -0.05953176152945933, std: 0.9372884217896292 } as const;
export const TOKENS_LOG_MEANS = { frontierCode: 11.519363719663033, vibe: 17.02985011778353 } as const;
export const COST_LOG_MEANS = { atlas: 5.872469554569987, frontierCode: 1.227923936062963, frontierSwe: 4.477250976531775, vibe: 1.5670823398692266 } as const;
