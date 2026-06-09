// Free FX via Frankfurter (https://frankfurter.dev) — open, no key, ECB
// reference rates. Caveat: Frankfurter caches at the daily granularity, so
// rates are not real-time intraday quotes — fine for a planning tool.

export interface FxQuote {
  amount: number
  from: string
  to: string
  /** Converted amount. */
  result: number
  /** Rate used (1 unit of `from` = rate units of `to`). */
  rate: number
  /** ISO date of the rate (Frankfurter returns this). */
  date: string
}

export interface SupportedCurrency {
  code: string
  name: string
}

/** Snapshot of Frankfurter's supported currencies — embedded to skip a request
 *  on first load. Add new ones here when ECB adds them (rare). */
export const CURRENCIES: SupportedCurrency[] = [
  { code: 'AUD', name: 'Australian Dollar' },
  { code: 'BGN', name: 'Bulgarian Lev' },
  { code: 'BRL', name: 'Brazilian Real' },
  { code: 'CAD', name: 'Canadian Dollar' },
  { code: 'CHF', name: 'Swiss Franc' },
  { code: 'CNY', name: 'Chinese Yuan' },
  { code: 'CZK', name: 'Czech Koruna' },
  { code: 'DKK', name: 'Danish Krone' },
  { code: 'EUR', name: 'Euro' },
  { code: 'GBP', name: 'British Pound' },
  { code: 'HKD', name: 'Hong Kong Dollar' },
  { code: 'HUF', name: 'Hungarian Forint' },
  { code: 'IDR', name: 'Indonesian Rupiah' },
  { code: 'ILS', name: 'Israeli Shekel' },
  { code: 'INR', name: 'Indian Rupee' },
  { code: 'ISK', name: 'Icelandic Krona' },
  { code: 'JPY', name: 'Japanese Yen' },
  { code: 'KRW', name: 'South Korean Won' },
  { code: 'MXN', name: 'Mexican Peso' },
  { code: 'MYR', name: 'Malaysian Ringgit' },
  { code: 'NOK', name: 'Norwegian Krone' },
  { code: 'NZD', name: 'New Zealand Dollar' },
  { code: 'PHP', name: 'Philippine Peso' },
  { code: 'PLN', name: 'Polish Zloty' },
  { code: 'RON', name: 'Romanian Leu' },
  { code: 'SEK', name: 'Swedish Krona' },
  { code: 'SGD', name: 'Singapore Dollar' },
  { code: 'THB', name: 'Thai Baht' },
  { code: 'TRY', name: 'Turkish Lira' },
  { code: 'USD', name: 'US Dollar' },
  { code: 'ZAR', name: 'South African Rand' },
]

interface FrankfurterLatest {
  amount: number
  base: string
  date: string
  rates: Record<string, number>
}

export async function convertCurrency(
  amount: number,
  from: string,
  to: string,
  signal?: AbortSignal,
): Promise<FxQuote | null> {
  if (!Number.isFinite(amount) || amount <= 0) return null
  if (!from || !to) return null
  if (from === to) {
    return {
      amount,
      from,
      to,
      result: amount,
      rate: 1,
      date: new Date().toISOString().slice(0, 10),
    }
  }
  try {
    const url = new URL('https://api.frankfurter.dev/v1/latest')
    url.searchParams.set('amount', String(amount))
    url.searchParams.set('from', from)
    url.searchParams.set('to', to)
    const res = await fetch(url.toString(), { signal })
    if (!res.ok) return null
    const data = (await res.json()) as FrankfurterLatest
    const converted = data.rates?.[to]
    if (typeof converted !== 'number') return null
    return {
      amount,
      from,
      to,
      result: converted,
      rate: converted / amount,
      date: data.date,
    }
  } catch {
    return null
  }
}
