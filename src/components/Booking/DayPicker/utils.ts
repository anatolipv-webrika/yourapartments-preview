export function normalizeRange(range?: {
  from: Date
  to?: Date
}): { from: Date; to?: Date } | undefined {
  if (!range) return
  const { from, to } = range
  if (!to || to >= from) return { from, to: to ?? from }
  return { from: to, to: from }
}
