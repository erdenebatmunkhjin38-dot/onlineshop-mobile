const money = new Intl.NumberFormat('mn-MN', { maximumFractionDigits: 2 });

/** 3299000 → "3,299,000₮", -5000 → "−5,000₮" */
export function formatMoney(amount: number) {
  const sign = amount < 0 ? '−' : '';
  return `${sign}${money.format(Math.abs(amount))}₮`;
}

export function formatDate(iso: string) {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())} ${pad(
    d.getHours(),
  )}:${pad(d.getMinutes())}`;
}
/** "дөнгөж сая", "5 минутын өмнө", "3 цагийн өмнө", "өчигдөр", "4 хоногийн өмнө" */
export function formatRelative(iso: string, now: Date = new Date()) {
  const diffMs = now.getTime() - new Date(iso).getTime();
  const minutes = Math.floor(diffMs / 60000);

  if (minutes < 1) return 'дөнгөж сая';
  if (minutes < 60) return `${minutes} минутын өмнө`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} цагийн өмнө`;

  const days = Math.floor(hours / 24);
  if (days === 1) return 'өчигдөр';
  if (days < 7) return `${days} хоногийн өмнө`;

  return formatDate(iso);
}
