/** Normalisasi: huruf kecil, tanpa tanda baca/aksen. "BOLA!" == "bola". */
export function normalisasi(s: string): string {
  return s
    .toLocaleLowerCase('id-ID')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

export function jarakEdit(a: string, b: string): number {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)])
  for (let j = 1; j <= b.length; j++) dp[0][j] = j
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
  return dp[a.length][b.length]
}

/** Cocok bila salah satu alternatif hasil mengandung kata target (toleransi 1 huruf untuk kata ≥ 5 huruf). */
export function cocok(target: string, varian: string[] | undefined, hasil: string[]): boolean {
  const sasaran = [target, ...(varian ?? [])].map(normalisasi)
  for (const h of hasil.map(normalisasi)) {
    const kata = [h, ...h.split(' ')]
    for (const s of sasaran) {
      for (const k of kata) {
        const batas = s.length >= 5 ? 1 : 0
        if (jarakEdit(k, s) <= batas) return true
      }
    }
  }
  return false
}
