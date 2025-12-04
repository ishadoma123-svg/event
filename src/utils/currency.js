const formatter = new Intl.NumberFormat('en-PH', {
  style: 'currency',
  currency: 'PHP',
})

export const formatCurrency = (value) => formatter.format(value)

