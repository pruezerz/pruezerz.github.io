import { computeStatus, formatPrice, seedPlans, type PlanSeed, type TradingPlan } from './trading';

const YAHOO_QUOTE_URL = 'https://query1.finance.yahoo.com/v7/finance/quote';

async function fetchYahooQuote(symbol: string) {
  const url = new URL(YAHOO_QUOTE_URL);
  url.searchParams.set('symbols', `${symbol}.BK`);

  const response = await fetch(url.toString(), {
    headers: {
      accept: 'application/json',
      'user-agent': 'Mozilla/5.0',
    },
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`Yahoo quote request failed for ${symbol}`);
  }

  const data = await response.json();
  const quote = data?.quoteResponse?.result?.[0];

  if (!quote) {
    throw new Error(`No quote returned for ${symbol}`);
  }

  const price = Number(quote.regularMarketPrice ?? quote.postMarketPrice ?? quote.preMarketPrice);
  const previousClose = Number(quote.regularMarketPreviousClose ?? price);
  const change = previousClose ? ((price - previousClose) / previousClose) * 100 : 0;
  const volume = Number(quote.regularMarketVolume ?? 0);

  return {
    price,
    change,
    volume,
    currency: quote.currency ?? 'THB',
    timestamp: quote.regularMarketTime ? new Date(quote.regularMarketTime * 1000).toISOString() : new Date().toISOString(),
  };
}

async function maybeFetchLivePlan(seed: PlanSeed) {
  try {
    const quote = await fetchYahooQuote(seed.symbol);
    const price = Number.isFinite(quote.price) ? quote.price : (seed.buyLow + seed.buyHigh) / 2;
    return {
      id: seed.symbol,
      ...seed,
      price,
      change: quote.change,
      lastUpdated: quote.timestamp,
      status: computeStatus(price, seed),
      priceSource: 'live' as const,
      volume: quote.volume > 0 ? `${(quote.volume / 1_000_000).toFixed(1)}M` : seed.volume,
    } satisfies TradingPlan;
  } catch {
    const fallbackPrice = (seed.buyLow + seed.buyHigh) / 2;
    return {
      id: seed.symbol,
      ...seed,
      price: fallbackPrice,
      change: 0,
      lastUpdated: new Date().toISOString(),
      status: computeStatus(fallbackPrice, seed),
      priceSource: 'seed' as const,
      volume: seed.volume,
    } satisfies TradingPlan;
  }
}

export async function loadMarketPlans() {
  return Promise.all(seedPlans.map((seed) => maybeFetchLivePlan(seed)));
}

export function summarizePlans(plans: TradingPlan[]) {
  return {
    planActive: plans.length,
    nearSupport: plans.filter((plan) => plan.status === 'ACCUMULATE').length,
    breakout: plans.filter((plan) => plan.status === 'BREAKOUT').length,
    stopLoss: plans.filter((plan) => plan.status === 'STOP_LOSS').length,
    avgPrice: plans.length ? plans.reduce((sum, plan) => sum + plan.price, 0) / plans.length : 0,
  };
}

export function stockLabelWithExchange(plan: TradingPlan) {
  return `${plan.symbol}.${plan.exchange === 'SET' ? 'BK' : plan.exchange}`;
}

export function displayPrice(plan: TradingPlan) {
  return formatPrice(plan.price);
}
