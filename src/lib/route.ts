/*
 * Nearest-neighbour construction followed by first-improvement 2-opt on an open path
 * that starts at a fixed depot. This mirrors the structure of BusRoute's RoutingService,
 * applied here to straight-line distances so the illustration can be computed at build time.
 */
export type Pt = [number, number];

export function nearestNeighbour(pts: Pt[], dist: (i: number, j: number) => number) {
  const unvisited = new Set(pts.map((_, i) => i).slice(1));
  const tour = [0];
  let cur = 0;
  while (unvisited.size) {
    let best = -1;
    let bestD = Infinity;
    for (const c of unvisited) {
      const d = dist(cur, c);
      if (d < bestD) {
        bestD = d;
        best = c;
      }
    }
    tour.push(best);
    unvisited.delete(best);
    cur = best;
  }
  return tour;
}

/** Returns the improved tour and the list of 2-opt moves applied (as [i, j] index pairs). */
export function twoOpt(start: number[], dist: (i: number, j: number) => number) {
  const tour = [...start];
  const moves: [number, number][] = [];
  let improved = true;
  while (improved) {
    improved = false;
    const n = tour.length;
    outer: for (let i = 1; i < n - 1; i++) {
      for (let j = i + 1; j < n; j++) {
        const a = tour[i - 1], b = tour[i], c = tour[j];
        const d = j + 1 < n ? tour[j + 1] : -1;
        const cur = dist(a, b) + (d >= 0 ? dist(c, d) : 0);
        const next = dist(a, c) + (d >= 0 ? dist(b, d) : 0);
        if (next < cur - 1e-9) {
          for (let x = i, y = j; x < y; x++, y--) [tour[x], tour[y]] = [tour[y], tour[x]];
          moves.push([i, j]);
          improved = true;
          break outer;
        }
      }
    }
  }
  return { tour, moves };
}

export const pathLength = (tour: number[], dist: (i: number, j: number) => number) =>
  tour.slice(1).reduce((s, v, k) => s + dist(tour[k], v), 0);
