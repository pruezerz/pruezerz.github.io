export type StockStatus = 'ACCUMULATE' | 'NEAR_RESISTANCE' | 'BREAKOUT' | 'STOP_LOSS' | 'NEUTRAL';

export type TradingPlan = {
  id: string;
  symbol: string;
  name: string;
  exchange: string;
  price: number;
  change: number;
  buyLow: number;
  buyHigh: number;
  resistance: number;
  stopLoss: number;
  volume: string;
  note: string;
  lastUpdated: string;
  status: StockStatus;
  priceSource: 'live' | 'seed';
};

export type PlanSeed = Omit<TradingPlan, 'id' | 'price' | 'change' | 'lastUpdated' | 'status' | 'priceSource'>;

export function computeStatus(price: number, plan: Pick<TradingPlan, 'buyLow' | 'buyHigh' | 'resistance' | 'stopLoss'>): StockStatus {
  if (price < plan.stopLoss) {
    return 'STOP_LOSS';
  }

  if (price >= plan.buyLow && price <= plan.buyHigh) {
    return 'ACCUMULATE';
  }

  const nearResistance = (plan.resistance - price) / plan.resistance <= 0.015 && price < plan.resistance;
  if (nearResistance) {
    return 'NEAR_RESISTANCE';
  }

  if (price > plan.resistance) {
    return 'BREAKOUT';
  }

  return 'NEUTRAL';
}

export function formatPrice(value: number) {
  return value.toFixed(2);
}

export function formatChange(value: number) {
  const prefix = value > 0 ? '+' : '';
  return `${prefix}${value.toFixed(2)}%`;
}

export function statusLabel(status: StockStatus) {
  switch (status) {
    case 'ACCUMULATE':
      return 'โซนน่าสะสม';
    case 'NEAR_RESISTANCE':
      return 'ใกล้แนวต้าน';
    case 'BREAKOUT':
      return 'Breakout';
    case 'STOP_LOSS':
      return 'Stop Loss';
    default:
      return 'รอดูทิศทาง';
  }
}

export const seedPlans: PlanSeed[] = [
  {
    symbol: 'PTT',
    name: 'PTT Public Company Limited',
    exchange: 'SET',
    buyLow: 30.4,
    buyHigh: 31.0,
    resistance: 32.4,
    stopLoss: 29.6,
    volume: '38.4M',
    note: 'ราคาอยู่ในกรอบสะสมและเริ่มเข้าใกล้ฐานของรอบสั้น',
  },
  {
    symbol: 'AOT',
    name: 'Airports of Thailand',
    exchange: 'SET',
    buyLow: 60.9,
    buyHigh: 61.4,
    resistance: 64.1,
    stopLoss: 59.8,
    volume: '21.7M',
    note: 'ราคาอยู่ใกล้แนวต้านและควรเฝ้าดูแรงซื้อบริเวณนี้',
  },
  {
    symbol: 'BDMS',
    name: 'Bangkok Dusit Medical Services',
    exchange: 'SET',
    buyLow: 27.3,
    buyHigh: 27.9,
    resistance: 28.2,
    stopLoss: 26.8,
    volume: '44.1M',
    note: 'ทะลุแนวต้านพร้อมโมเมนตัมดี เหมาะกับการติดตามต่อ',
  },
  {
    symbol: 'DELTA',
    name: 'Delta Electronics',
    exchange: 'SET',
    buyLow: 77.0,
    buyHigh: 78.0,
    resistance: 80.5,
    stopLoss: 76.8,
    volume: '17.9M',
    note: 'หลุดจุดตัดขาดทุนแล้ว ควรลดความเสี่ยงก่อน',
  },
  {
    symbol: 'CPALL',
    name: 'CP All',
    exchange: 'SET',
    buyLow: 53.8,
    buyHigh: 54.2,
    resistance: 55.6,
    stopLoss: 53.0,
    volume: '15.3M',
    note: 'อยู่ในเขตสะสมใกล้ฐาน โดยยังมีพื้นที่ถึงแนวต้าน',
  },
  {
    symbol: 'KBANK',
    name: 'Kasikornbank',
    exchange: 'SET',
    buyLow: 126.2,
    buyHigh: 127.0,
    resistance: 129.4,
    stopLoss: 124.8,
    volume: '9.2M',
    note: 'อยู่ห่างแนวต้านไม่มาก เหมาะกับการดู follow-through',
  },
];
