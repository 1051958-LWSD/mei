import { COST_LOG_MEANS } from "./constants.ts";
import { models } from "./data.ts";

export type CostResult = {
	readonly ratio: number;
	readonly count: number;
};

type CostBenchmark = "atlas" | "cursorBench" | "frontier3d" | "frontierCode" | "frontierSwe" | "programBench" | "teslaBench" | "vibe";

const benchmarks: readonly CostBenchmark[] = ["atlas", "cursorBench", "frontier3d", "frontierCode", "frontierSwe", "programBench", "teslaBench", "vibe"];

export const costTotal = benchmarks.length;

const logMeans = COST_LOG_MEANS;

const costs = Object.fromEntries(
	Object.keys(models).map((model) => {
		const diffs = benchmarks
			.map((key) => {
				const spend = models[model]!.benchmarks[key].cost;
				return spend === null ? null : Math.log(spend) - logMeans[key];
			})
			.filter((diff): diff is number => diff !== null);
		const ratio = Math.exp(diffs.reduce((sum, diff) => sum + diff, 0) / diffs.length);
		return [model, { count: diffs.length, ratio }] as const;
	}),
);

export function cost(model: string): CostResult {
	const value = costs[model];
	if (value === undefined) {
		throw new Error(`Unknown model: ${model}`);
	}
	return value;
}
