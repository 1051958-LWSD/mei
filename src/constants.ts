export const SCALE_CENTER = 30;
export const SCALE_SPREAD = 12.5;
export const ATLAS_Z = 1.96;
export const FRONTIER_TASKS = 132;
export const FRONTIER_SWE_TASKS = 34;
export const VERSION = "2.4";

export const BENCHMARK_STATS = {
	atlas: { mean: 63.29769230769231, std: 7.420836728528616 },
	frontierCode: { mean: 37.27857142857143, std: 11.983749626141263 },
	frontierSwe: { mean: 45.760000000000005, std: 14.713612744666078 },
	programBench: { mean: 9.11111111111111, std: 9.057770690216397 },
	vibe: { mean: 74.64611111111111, std: 6.503054102060123 },
} as const;
export const INDEX_STATS = { mean: -0.0032904350592516366, std: 0.903524730361906 } as const;
export const TOKENS_LOG_MEANS = { frontierCode: 11.212731556150302, programBench: 17.784760547820955, vibe: 16.79320222193344 } as const;
export const COST_LOG_MEANS = { atlas: 5.620218466767131, frontierCode: 0.8120896886876219, frontierSwe: 4.183546704058334, programBench: 2.386073087634635, vibe: 1.3283273955186525 } as const;
