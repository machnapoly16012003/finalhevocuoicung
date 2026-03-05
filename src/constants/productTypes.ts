export const PRODUCT_TYPE_LABELS: Record<string, string> = {
  '01': 'Basic',
  '02': 'Urban',
  '03': 'Cargo',
  '04': 'Fleet'
}

export function getProductTypeLabel(code?: string): string {
  if (!code) return ''
  return PRODUCT_TYPE_LABELS[code] || code
}
