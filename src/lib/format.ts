const money = new Intl.NumberFormat('mn-MN', { maximumFractionDigits: 2 });

/** 3299000 → "3,299,000₮" */
export function formatMoney(amount: number) {
  return `${money.format(amount)}₮`;
}

export function formatDate(iso: string) {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())} ${pad(
    d.getHours(),
  )}:${pad(d.getMinutes())}`;
}
