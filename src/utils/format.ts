export const euro = (value: number) => value.toLocaleString('pt-PT', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})
