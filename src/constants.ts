export const SCALE_CENTER = 30;
export const SCALE_SPREAD = 12.5;
export const ATLAS_Z = 1.96;
export const FRONTIER_TASKS = 132;
export const FRONTIER_SWE_TASKS = 34;
export const VERSION = "2.6";

export const BENCHMARK_STATS = {
	atlas: { mean: 63.906666666666666, std: 7.405189996812296 },
	cursorBench: { mean: 55.107142857142854, std: 9.130753707405875 },
	frontier3d: { mean: 1128.375, std: 377.31384068835854 },
	frontierCode: { mean: 37.27857142857143, std: 11.983749626141263 },
	frontierSwe: { mean: 43.88333333333333, std: 14.231118094591945 },
	programBench: { mean: 8.25, std: 8.97287579318916 },
	vibe: { mean: 74.60900000000001, std: 5.9150147083502675 },
} as const;
export const INDEX_STATS = { mean: -0.07250893977272503, std: 0.8658751612607398 } as const;
export const TOKENS_LOG_MEANS = { cursorBench: 11.645344330334714, frontierCode: 11.212731556150302, programBench: 17.784760547820955, vibe: 16.775053016990867 } as const;
export const COST_LOG_MEANS = { atlas: 5.865954487603507, cursorBench: 1.0886855285048973, frontier3d: 2.274326261834926, frontierCode: 0.8120896886876219, frontierSwe: 4.183546704058334, programBench: 2.4829811231872467, vibe: 1.2079313220824477 } as const;
