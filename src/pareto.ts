export function pareto<T extends { readonly ratio: number; readonly score: number }>(points: readonly T[]): T[] {
	let best = Number.NEGATIVE_INFINITY;
	const front = points
		.toSorted((a, b) => a.ratio - b.ratio || b.score - a.score)
		.filter((point) => {
			if (point.score > best) {
				best = point.score;
				return true;
			}
			return false;
		});
	const hull: T[] = [];
	for (const point of front) {
		while (hull.length >= 2) {
			const a = hull[hull.length - 2]!;
			const b = hull[hull.length - 1]!;
			const cross = (b.ratio - a.ratio) * (point.score - a.score) - (b.score - a.score) * (point.ratio - a.ratio);
			if (cross < 0) {
				break;
			}
			hull.pop();
		}
		hull.push(point);
	}
	return hull;
}
