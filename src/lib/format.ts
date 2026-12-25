const TIME_ZONE = "America/Sao_Paulo";

const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const wholeCurrency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
const decimal = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 });
const date = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "short", year: "numeric", timeZone: TIME_ZONE });
const list = new Intl.ListFormat("pt-BR", { type: "conjunction" });
// O formato sv-SE é AAAA-MM-DD.
const isoDay = new Intl.DateTimeFormat("sv-SE", { dateStyle: "short", timeZone: TIME_ZONE });

export const formatPrice = (value: number) => currency.format(value);
/** Preço sem os centavos, para faixas (ex.: "R$ 3.000"). */
export const formatWholePrice = (value: number) => wholeCurrency.format(value);
export const formatDecimal = (value: number) => decimal.format(value);
/** Ex.: "10x de R$ 179,09". */
export const formatInstallments = ({ count, value }: { count: number; value: number }) => `${count}x de ${formatPrice(value)}`;
export const formatDate = (iso: string) => date.format(new Date(iso)).replaceAll(" de ", " ").replace(".", "");
export const formatList = (items: string[]) => list.format(items);
export const formatCount = (count: number, singular: string, plural: string) => `${count} ${count === 1 ? singular : plural}`;

/** "hoje", "ontem" ou "há 5 dias", contando dias do calendário de Brasília. */
export function formatDaysAgo(iso: string, now = new Date()) {
  const days = Math.round((Date.parse(isoDay.format(now)) - Date.parse(isoDay.format(new Date(iso)))) / 86_400_000);
  if (days <= 0) return "hoje";
  return days === 1 ? "ontem" : `há ${days} dias`;
}
