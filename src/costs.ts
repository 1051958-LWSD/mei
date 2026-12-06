import { models } from "./data.ts";

export type CostResult = {
	readonly ratio: number;
	readonly count: number;
};

type CostBenchmark = "frontierCode" | "frontierSwe" | "vibe";

const benchmarks: readonly CostBenchmark[] = ["frontierCode", "frontierSwe", "vibe"];

export const costTotal = benchmarks.length;

const logMeans = Object.fromEntries(
	benchmarks.map((key) => {
		const logs = Object.values(models)
			.map((data) => data.benchmarks[key].cost)
			.filter((spend): spend is number => spend !== null)
			.map((spend) => Math.log(spend));
		const mean = logs.reduce((sum, value) => sum + value, 0) / logs.length;
		return [key, mean] as const;
	}),
) as Readonly<Record<CostBenchmark, number>>;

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
