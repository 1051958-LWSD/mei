import { models } from "./data.ts";

export type UsageResult = {
	readonly ratio: number;
	readonly count: number;
};

type TokenBenchmark = "frontierCode" | "vibe";

const benchmarks: readonly TokenBenchmark[] = ["frontierCode", "vibe"];

export const usageTotal = benchmarks.length;

const logMeans = Object.fromEntries(
	benchmarks.map((key) => {
		const logs = Object.values(models)
			.map((data) => data.benchmarks[key].tokens)
			.filter((tokens): tokens is number => tokens !== null)
			.map((tokens) => Math.log(tokens));
		const mean = logs.reduce((sum, value) => sum + value, 0) / logs.length;
		return [key, mean] as const;
	}),
) as Readonly<Record<TokenBenchmark, number>>;

const usages = Object.fromEntries(
	Object.keys(models).map((model) => {
		const diffs = benchmarks
			.map((key) => {
				const tokens = models[model]!.benchmarks[key].tokens;
				return tokens === null ? null : Math.log(tokens) - logMeans[key];
			})
			.filter((diff): diff is number => diff !== null);
		const ratio = Math.exp(diffs.reduce((sum, diff) => sum + diff, 0) / diffs.length);
		return [model, { count: diffs.length, ratio }] as const;
	}),
);

export function usage(model: string): UsageResult {
	const value = usages[model];
	if (value === undefined) {
		throw new Error(`Unknown model: ${model}`);
	}
	return value;
}
