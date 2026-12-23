type Quote = {
  dataHoraCotacao: string;
  cotacaoVenda: number;
  tipoBoletim: string;
};
export type Closing = { date: string; usd: number; eur: number; brl: number };
export function since(date: string, months: number) {
  const d = new Date(date + "T00:00:00Z");
  const day = d.getUTCDate();
  d.setUTCMonth(d.getUTCMonth() - months, 1);
  const last = new Date(
    Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0),
  ).getUTCDate();
  d.setUTCDate(Math.min(day, last));
  return d.toISOString().slice(0, 10);
}
function american(date: string) {
  const [y, m, d] = date.split("-");
  return "'" + m + "-" + d + "-" + y + "'";
}
async function quotes(currency: string, end: string, signal: AbortSignal) {
  const query = new URLSearchParams({
    "@moeda": "'" + currency + "'",
    "@dataInicial": american(since(end, 13)),
    "@dataFinalCotacao": american(end),
    $format: "json",
    $filter: "tipoBoletim eq 'Fechamento'",
  });
  const res = await fetch(
    "https://olinda.bcb.gov.br/olinda/servico/PTAX/versao/v1/odata/CotacaoMoedaPeriodo(moeda=@moeda,dataInicial=@dataInicial,dataFinalCotacao=@dataFinalCotacao)?" +
      query.toString().replaceAll("+", "%20"),
    { signal },
  );
  if (!res.ok) throw Error("PTAX unavailable");
  const { value }: { value: Quote[] } = await res.json();
  const rates = new Map<string, number>();
  for (const row of value) {
    if (
      row.tipoBoletim === "Fechamento" &&
      Number.isFinite(row.cotacaoVenda) &&
      row.cotacaoVenda > 0
    )
      rates.set(row.dataHoraCotacao.slice(0, 10), row.cotacaoVenda);
  }
  return rates;
}
export async function loadClosings(cancel: AbortSignal): Promise<Closing[]> {
  const signal = AbortSignal.any([cancel, AbortSignal.timeout(20000)]);
  const today = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "America/Sao_Paulo",
  }).format(new Date());
  const [dollars, euros] = await Promise.all(
    ["USD", "EUR"].map((code) => quotes(code, today, signal)),
  );
  const result: Closing[] = [];
  for (const date of [...dollars.keys()].sort()) {
    const usd = dollars.get(date)!;
    const eur = euros.get(date);
    if (eur) result.push({ date, usd, eur, brl: 1 / usd });
  }
  if (result.length < 2) throw Error("Insufficient history");
  return result;
}
