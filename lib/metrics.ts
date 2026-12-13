/** A metric as Metric renders it. */
export type MetricText = { value: string; label: string; detail: string; qualifier: string }

/**
 * Picks the named metrics out of a messages block and refuses any without a qualifier:
 * no bare numbers (spec #33, story 8). The type already demands the field; this catches
 * the empty string a content edit could leave behind.
 */
export function buildMetrics<K extends string>(
  keys: readonly K[],
  text: Partial<Record<K, Partial<MetricText>>>,
): MetricText[] {
  return keys.map((key) => {
    const m = text[key]
    for (const field of ['value', 'label', 'detail', 'qualifier'] as const) {
      if (!m?.[field]?.trim()) throw new Error(`metric "${key}": missing ${field}`)
    }
    return m as MetricText
  })
}
