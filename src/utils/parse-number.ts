/**
 * Kullanıcının yazdığı sayıyı okur; ondalık ayırıcı olarak hem nokta hem virgül kabul edilir.
 *
 * - "12,5" ve "12.5" → 12,5
 * - Tek tür ayırıcı birden çok geçiyorsa binlik ayırıcıdır: "1.234.567" / "1,234,567" → 1234567
 * - İki tür birlikte geçiyorsa en sondaki ondalıktır: "1.234,56" / "1,234.56" → 1234,56
 *
 * Geçersizse `null` döner.
 */
export function parseLocaleNumber(raw: string): number | null {
  const compact = raw.trim().replace(/[\s\u00a0']/g, '')
  if (!compact) return null

  const lastComma = compact.lastIndexOf(',')
  const lastDot = compact.lastIndexOf('.')
  let normalized = compact

  if (lastComma !== -1 && lastDot !== -1) {
    const decimal = lastComma > lastDot ? ',' : '.'
    const thousands = decimal === ',' ? '.' : ','
    normalized = compact.split(thousands).join('').replace(decimal, '.')
  } else {
    const separator = lastComma !== -1 ? ',' : lastDot !== -1 ? '.' : null
    if (separator) {
      const count = compact.split(separator).length - 1
      normalized = count > 1 ? compact.split(separator).join('') : compact.replace(separator, '.')
    }
  }

  if (!/^[-+]?(\d+\.?\d*|\.\d+)$/.test(normalized)) return null
  const parsed = Number(normalized)
  return Number.isFinite(parsed) ? parsed : null
}
