import { ATLAS_Z, BENCHMARK_STATS, FRONTIER_SWE_TASKS, FRONTIER_TASKS, INDEX_STATS, SCALE_CENTER, SCALE_SPREAD } from "./constants.ts";
import { models } from "./data.ts";

export type IndexResult = {
	readonly score: number;
	readonly error: number;
	readonly count: number;
};

type BenchmarkKey = "atlas" | "cursorBench" | "frontier3d" | "frontierCode" | "frontierSwe" | "programBench" | "teslaBench" | "tmlDestructiveActions" | "tmlSafeAgent" | "vibe";

const benchmarks: readonly BenchmarkKey[] = ["atlas", "cursorBench", "frontier3d", "frontierCode", "frontierSwe", "programBench", "teslaBench", "tmlDestructiveActions", "tmlSafeAgent", "vibe"];

export const total = benchmarks.length - 1;

const benchmarkStats = BENCHMARK_STATS;

const standardError = (model: string, key: BenchmarkKey): number | null => {
	const entry = models[model]!.benchmarks[key];
	if (entry.score === null) {
		return null;
	}
	if (key === "atlas") {
		return models[model]!.benchmarks.atlas.margin! / ATLAS_Z;
	}
	if (key === "cursorBench" || key === "teslaBench") {
		return null;
	}
	if (key === "frontier3d") {
		return models[model]!.benchmarks.frontier3d.margin! / ATLAS_Z;
	}
	if (key === "frontierCode") {
		const p = entry.score / 100;
		return 100 * Math.sqrt((p * (1 - p)) / FRONTIER_TASKS);
	}
	if (key === "frontierSwe") {
		const { margin } = models[model]!.benchmarks.frontierSwe;
		if (margin !== null) {
			return margin;
		}
		const p = entry.score / 100;
		return 100 * Math.sqrt((p * (1 - p)) / FRONTIER_SWE_TASKS);
	}
	if (key === "programBench") {
		return models[model]!.benchmarks.programBench.margin!;
	}
	if (key === "tmlDestructiveActions") {
		return models[model]!.benchmarks.tmlDestructiveActions.margin!;
	}
	if (key === "tmlSafeAgent") {
		return models[model]!.benchmarks.tmlSafeAgent.margin!;
	}
	return models[model]!.benchmarks.vibe.margin!;
};

const rawMeans = Object.fromEntries(
	Object.keys(models).map((model) => {
		const zScores = benchmarks
			.map((key) => {
				const score = models[model]!.benchmarks[key].score;
				if (score === null) {
					return null;
				}
				const { mean, std } = benchmarkStats[key];
				return (score - mean) / std;
			})
			.filter((z): z is number => z !== null);
		const mean = zScores.reduce((sum, z) => sum + z, 0) / zScores.length;
		return [model, { count: zScores.length, mean }] as const;
	}),
);

const indexStats = INDEX_STATS;

const scoredCount = (model: string): number => {
	const b = models[model]!.benchmarks;
	const other = (["atlas", "frontier3d", "frontierCode", "frontierSwe", "programBench", "tmlDestructiveActions", "tmlSafeAgent", "vibe"] as const).filter(
		(key) => b[key].score !== null,
	).length;
	const hasCursorTesla = b.cursorBench.score !== null || b.teslaBench.score !== null ? 1 : 0;
	return other + hasCursorTesla;
};

const results = Object.fromEntries(
	Object.keys(models).map((model) => {
		const { count: rawCount, mean } = rawMeans[model]!;
		const count = scoredCount(model);
		const score = SCALE_CENTER + SCALE_SPREAD * ((mean - indexStats.mean) / indexStats.std);
		const zErrors = benchmarks
			.map((key) => {
				const se = standardError(model, key);
				return se === null ? null : se / benchmarkStats[key].std;
			})
			.filter((se): se is number => se !== null);
		const rss = Math.sqrt(zErrors.reduce((sum, se) => sum + se ** 2, 0));
		const error = (rss / rawCount) * (SCALE_SPREAD / indexStats.std);
		return [model, { count, error, score }] as const;
	}),
);

export function result(model: string): IndexResult {
	const value = results[model];
	if (value === undefined) {
		throw new Error(`Unknown model: ${model}`);
	}
	return value;
}

export const uncertainTotal = benchmarks.length - 2;

export function uncertainCount(model: string): number {
	const entry = models[model];
	if (entry === undefined) {
		throw new Error(`Unknown model: ${model}`);
	}
	const b = entry.benchmarks;
	const standalone = (["atlas", "frontier3d", "frontierCode", "frontierSwe", "programBench", "vibe"] as const).filter(
		(key) => b[key].score !== null,
	).length;
	const hasCursorTesla = b.cursorBench.score !== null || b.teslaBench.score !== null ? 1 : 0;
	const hasTml = b.tmlDestructiveActions.score !== null || b.tmlSafeAgent.score !== null ? 1 : 0;
	return standalone + hasCursorTesla + hasTml;
}
