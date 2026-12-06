import { ATLAS_Z, FRONTIER_SWE_TASKS, FRONTIER_TASKS, SCALE_CENTER, SCALE_SPREAD } from "./constants.ts";
import { models } from "./data.ts";

export type IndexResult = {
	readonly score: number;
	readonly error: number;
	readonly count: number;
};

type BenchmarkKey = "atlas" | "frontierCode" | "frontierSwe" | "vibe";

const benchmarks: readonly BenchmarkKey[] = ["atlas", "frontierCode", "frontierSwe", "vibe"];

export const total = benchmarks.length;

const stats = (values: readonly number[]): { readonly mean: number; readonly std: number } => {
	const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
	const variance = values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / values.length;
	return { mean, std: Math.sqrt(variance) };
};

const benchmarkStats = Object.fromEntries(
	benchmarks.map((key) => {
		const scores = Object.values(models)
			.map((data) => data.benchmarks[key].score)
			.filter((score): score is number => score !== null);
		return [key, stats(scores)] as const;
	}),
) as Readonly<Record<BenchmarkKey, { readonly mean: number; readonly std: number }>>;

const standardError = (model: string, key: BenchmarkKey): number | null => {
	const entry = models[model]!.benchmarks[key];
	if (entry.score === null) {
		return null;
	}
	if (key === "atlas") {
		return models[model]!.benchmarks.atlas.margin! / ATLAS_Z;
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

const indexStats = stats(Object.values(rawMeans).map((entry) => entry.mean));

const results = Object.fromEntries(
	Object.keys(models).map((model) => {
		const { count, mean } = rawMeans[model]!;
		const score = SCALE_CENTER + SCALE_SPREAD * ((mean - indexStats.mean) / indexStats.std);
		const zErrors = benchmarks
			.map((key) => {
				const se = standardError(model, key);
				return se === null ? null : se / benchmarkStats[key].std;
			})
			.filter((se): se is number => se !== null);
		const rss = Math.sqrt(zErrors.reduce((sum, se) => sum + se ** 2, 0));
		const error = (rss / count) * (SCALE_SPREAD / indexStats.std);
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
