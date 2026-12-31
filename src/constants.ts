export const SCALE_CENTER = 30;
export const SCALE_SPREAD = 12.5;
export const ATLAS_Z = 1.96;
export const FRONTIER_TASKS = 132;
export const FRONTIER_SWE_TASKS = 34;
export const VERSION = "2.9";

export const BENCHMARK_STATS = {
	atlas: { mean: 64.7275, std: 7.702699878397619 },
	cursorBench: { mean: 56.78666666666666, std: 9.22213761674712 },
	frontier3d: { mean: 1096.5555555555557, std: 370.6855843826892 },
	frontierCode: { mean: 37.46, std: 11.533880526518384 },
	frontierSwe: { mean: 47.73571428571429, std: 14.369839801416276 },
	programBench: { mean: 9.11111111111111, std: 9.057770690216397 },
	teslaBench: { mean: 82.10000000000001, std: 1.7851237118661156 },
	tmlDestructiveActions: { mean: 93.22714285714285, std: 6.408970753752037 },
	tmlSafeAgent: { mean: 61.66714285714287, std: 31.190868954270076 },
	vibe: { mean: 74.95304347826087, std: 6.326102883589692 },
} as const;
export const INDEX_STATS = { mean: -0.09644393943402839, std: 0.8453630732177837 } as const;
export const TOKENS_LOG_MEANS = { cursorBench: 11.661203308525621, frontierCode: 11.24527873733149, programBench: 17.92177795296652, teslaBench: 11.774760179234413, tmlDestructiveActions: 11.571067016357931, tmlSafeAgent: 13.066617386422774, vibe: 16.837451770618106 } as const;
export const COST_LOG_MEANS = { atlas: 5.880211985255177, cursorBench: 1.1414021655500612, frontier3d: 1.9679369882484434, frontierCode: 0.6482918772889522, frontierSwe: 3.97845566649216, programBench: 2.332285999574441, teslaBench: 3.127935569104768, vibe: 1.2134631366011757 } as const;
