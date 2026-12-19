/*
 * Small number-theory helpers for the "Primes plus palindromes" pages.
 * Everything here is computed at build time (plots) or in the browser (explorer):
 * no numbers on the site are typed in by hand from these functions' output.
 */

export function sieve(n: number): Uint8Array {
  const isPrime = new Uint8Array(n + 1).fill(1);
  isPrime[0] = 0;
  if (n >= 1) isPrime[1] = 0;
  for (let i = 2; i * i <= n; i++) {
    if (isPrime[i]) for (let j = i * i; j <= n; j += i) isPrime[j] = 0;
  }
  return isPrime;
}

/** All decimal palindromes 1..n in increasing order, built by mirroring halves. */
export function palindromes(n: number): number[] {
  const out: number[] = [];
  for (let len = 1; ; len++) {
    if (10 ** (len - 1) > n) break;
    const k = Math.ceil(len / 2);
    for (let half = 10 ** (k - 1); half < 10 ** k; half++) {
      const s = String(half);
      const mirror = (len % 2 ? s.slice(0, -1) : s).split('').reverse().join('');
      const p = Number(s + mirror);
      if (p > n) return out;
      out.push(p);
    }
  }
  return out;
}

/** r(n) for every 3 <= n <= N. Index i holds r(i). */
export function representationCounts(N: number): Uint16Array {
  const isPrime = sieve(N);
  const pals = palindromes(N);
  const r = new Uint16Array(N + 1);
  for (let n = 3; n <= N; n++) {
    let c = 0;
    for (const q of pals) {
      if (q > n - 2) break;
      if (isPrime[n - q]) c++;
    }
    r[n] = c;
  }
  return r;
}

/** The heuristic E(n) from the manuscript (Cramér model with both filters), as in its Listing 3. */
export function modelE(n: number, pals: number[]): number {
  let total = 0;
  for (const q of pals) {
    if (q > n - 2) break;
    if ((n - q) % 2 === 0) continue;
    if (n % 11 === 0 && String(q).length % 2 === 0) continue;
    total += 2 / Math.log(n - q);
  }
  return total;
}
