export const SCALE_CENTER = 30;
export const SCALE_SPREAD = 12.5;
export const ATLAS_Z = 1.96;
export const FRONTIER_TASKS = 132;
export const FRONTIER_SWE_TASKS = 34;
export const VERSION = "2.9";

export const BENCHMARK_STATS = {
	atlas: { mean: 64.5276923076923, std: 7.43281203008365 },
	cursorBench: { mean: 56.275, std: 9.146549895999039 },
	frontier3d: { mean: 1044.9, std: 384.29375482825634 },
	frontierCode: { mean: 36.925000000000004, std: 11.35822939546477 },
	frontierSwe: { mean: 46.52, std: 14.608819254135499 },
	programBench: { mean: 8.25, std: 8.97287579318916 },
	teslaBench: { mean: 80.21428571428571, std: 4.905806638618178 },
	tmlDestructiveActions: { mean: 90.19499999999998, std: 10.01487768272783 },
	tmlSafeAgent: { mean: 58.18500000000001, std: 30.596384590340083 },
	vibe: { mean: 74.70791666666668, std: 6.303499014546515 },
} as const;
export const INDEX_STATS = { mean: -0.05772350537865588, std: 0.8415903124559495 } as const;
export const TOKENS_LOG_MEANS = { cursorBench: 11.645536745636008, frontierCode: 11.268416444579229, programBench: 17.784760547820955, teslaBench: 11.756632598303407, tmlDestructiveActions: 11.537520906678512, tmlSafeAgent: 13.0174320196018, vibe: 16.825739221087748 } as const;
export const COST_LOG_MEANS = { atlas: 5.925160415129868, cursorBench: 1.215152458155347, frontier3d: 2.0576486844147865, frontierCode: 0.7743015451846477, frontierSwe: 4.176901685726618, programBench: 2.4829811231872467, teslaBench: 3.1472971604035265, vibe: 1.2779816256549983 } as const;
