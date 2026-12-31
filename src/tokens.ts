import { TOKENS_LOG_MEANS } from "./constants.ts";
import { models } from "./data.ts";

export type UsageResult = {
	readonly ratio: number;
	readonly count: number;
};

type TokenBenchmark = "cursorBench" | "frontierCode" | "programBench" | "teslaBench" | "tmlDestructiveActions" | "tmlSafeAgent" | "vibe";

const benchmarks: readonly TokenBenchmark[] = ["cursorBench", "frontierCode", "programBench", "teslaBench", "tmlDestructiveActions", "tmlSafeAgent", "vibe"];

export const usageTotal = benchmarks.length;

const logMeans = TOKENS_LOG_MEANS;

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

export const usageUncertainTotal = benchmarks.length - 2;

export function usageUncertainCount(model: string): number {
	const entry = models[model];
	if (entry === undefined) {
		throw new Error(`Unknown model: ${model}`);
	}
	const b = entry.benchmarks;
	const standalone = (["frontierCode", "programBench", "vibe"] as const).filter(
		(key) => b[key].tokens !== null,
	).length;
	const hasCursorTesla = b.cursorBench.tokens !== null || b.teslaBench.tokens !== null ? 1 : 0;
	const hasTml = b.tmlDestructiveActions.tokens !== null || b.tmlSafeAgent.tokens !== null ? 1 : 0;
	return standalone + hasCursorTesla + hasTml;
}
