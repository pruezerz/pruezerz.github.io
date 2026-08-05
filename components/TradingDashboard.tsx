'use client';

import { useMemo, useState } from 'react';

type StockStatus = 'ACCUMULATE' | 'NEAR_RESISTANCE' | 'BREAKOUT' | 'STOP_LOSS';

type Stock = {
  symbol: string;
  name: string;
  price: number;
  change: number;
  buyLow: number;
  buyHigh: number;
  resistance: number;
  stopLoss: number;
  volume: string;
  status: StockStatus;
  note: string;
};

const stocks: Stock[] = [
  {
    symbol: 'PTT',
    name: 'PTT Public Company Limited',
    price: 31.2,
    change: 0.42,
    buyLow: 30.4,
    buyHigh: 31.0,
    resistance: 32.4,
    stopLoss: 29.6,
    volume: '38.4M',
    status: 'ACCUMULATE',
    note: 'ราคาอยู่ในกรอบสะสมและเริ่มเข้าใกล้ฐานของรอบสั้น',
  },
  {
    symbol: 'AOT',
    name: 'Airports of Thailand',
    price: 61.8,
    change: -0.18,
    buyLow: 60.9,
    buyHigh: 61.4,
    resistance: 64.1,
    stopLoss: 59.8,
    volume: '21.7M',
    status: 'NEAR_RESISTANCE',
    note: 'ราคาอยู่ใกล้แนวต้านและควรเฝ้าดูแรงซื้อบริเวณนี้',
  },
  {
    symbol: 'BDMS',
    name: 'Bangkok Dusit Medical Services',
    price: 28.4,
    change: 1.14,
    buyLow: 27.3,
    buyHigh: 27.9,
    resistance: 28.2,
    stopLoss: 26.8,
    volume: '44.1M',
    status: 'BREAKOUT',
    note: 'ทะลุแนวต้านพร้อมโมเมนตัมดี เหมาะกับการติดตามต่อ',
  },
  {
    symbol: 'DELTA',
    name: 'Delta Electronics',
    price: 76.2,
    change: -2.08,
    buyLow: 77.0,
    buyHigh: 78.0,
    resistance: 80.5,
    stopLoss: 76.8,
    volume: '17.9M',
    status: 'STOP_LOSS',
    note: 'หลุดจุดตัดขาดทุนแล้ว ควรลดความเสี่ยงก่อน',
  },
  {
    symbol: 'CPALL',
    name: 'CP All',
    price: 54.3,
    change: 0.25,
    buyLow: 53.8,
    buyHigh: 54.2,
    resistance: 55.6,
    stopLoss: 53.0,
    volume: '15.3M',
    status: 'ACCUMULATE',
    note: 'อยู่ในเขตสะสมใกล้ฐาน โดยยังมีพื้นที่ถึงแนวต้าน',
  },
  {
    symbol: 'KBANK',
    name: 'Kasikornbank',
    price: 127.5,
    change: 0.77,
    buyLow: 126.2,
    buyHigh: 127.0,
    resistance: 129.4,
    stopLoss: 124.8,
    volume: '9.2M',
    status: 'NEAR_RESISTANCE',
    note: 'อยู่ห่างแนวต้านไม่มาก เหมาะกับการดู follow-through',
  },
];

const statusLabel: Record<StockStatus, string> = {
  ACCUMULATE: 'โซนน่าสะสม',
  NEAR_RESISTANCE: 'ใกล้แนวต้าน',
  BREAKOUT: 'Breakout',
  STOP_LOSS: 'Stop Loss',
};

const statusStyle: Record<StockStatus, string> = {
  ACCUMULATE: 'border-emerald-400/20 bg-emerald-400/15 text-emerald-300',
  NEAR_RESISTANCE: 'border-amber-400/20 bg-amber-400/15 text-amber-300',
  BREAKOUT: 'border-sky-400/20 bg-sky-400/15 text-sky-300',
  STOP_LOSS: 'border-rose-400/20 bg-rose-400/15 text-rose-300',
};

const filterOptions: Array<{ label: string; value: 'all' | StockStatus }> = [
  { label: 'ทั้งหมด', value: 'all' },
  { label: 'โซนน่าสะสม', value: 'ACCUMULATE' },
  { label: 'ใกล้แนวต้าน', value: 'NEAR_RESISTANCE' },
  { label: 'Breakout', value: 'BREAKOUT' },
  { label: 'Stop Loss', value: 'STOP_LOSS' },
];

function formatPrice(value: number) {
  return value.toFixed(2);
}

function formatChange(value: number) {
  const prefix = value > 0 ? '+' : '';
  return `${prefix}${value.toFixed(2)}%`;
}

function TradingCard({ stock }: { stock: Stock }) {
  return (
    <article className="rounded-[22px] border border-border/80 bg-[linear-gradient(180deg,rgba(18,27,47,0.98),rgba(11,18,34,0.86))] p-5 shadow-glow">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h4 className="font-display text-[1.18rem] tracking-[-0.03em]">{stock.symbol}</h4>
          <p className="mt-1 text-sm text-muted">{stock.name}</p>
        </div>
        <span className={`rounded-full border px-3 py-2 text-[0.78rem] font-bold ${statusStyle[stock.status]}`}>
          {statusLabel[stock.status]}
        </span>
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-3">
        <strong className="font-display text-[1.8rem] tracking-[-0.03em]">{formatPrice(stock.price)}</strong>
        <span className={stock.change > 0 ? 'text-emerald-300' : stock.change < 0 ? 'text-rose-300' : 'text-muted'}>
          {formatChange(stock.change)}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-white/5 p-3">
          <span className="block text-xs text-muted">Buy Zone</span>
          <strong className="mt-1 block text-sm">{formatPrice(stock.buyLow)} - {formatPrice(stock.buyHigh)}</strong>
        </div>
        <div className="rounded-2xl bg-white/5 p-3">
          <span className="block text-xs text-muted">Resistance</span>
          <strong className="mt-1 block text-sm">{formatPrice(stock.resistance)}</strong>
        </div>
        <div className="rounded-2xl bg-white/5 p-3">
          <span className="block text-xs text-muted">Stop Loss</span>
          <strong className="mt-1 block text-sm">{formatPrice(stock.stopLoss)}</strong>
        </div>
        <div className="rounded-2xl bg-white/5 p-3">
          <span className="block text-xs text-muted">Volume</span>
          <strong className="mt-1 block text-sm">{stock.volume}</strong>
        </div>
      </div>

      <p className="mt-4 text-sm leading-6 text-muted">{stock.note}</p>
    </article>
  );
}

export default function TradingDashboard() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | StockStatus>('all');

  const filteredStocks = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return stocks.filter((stock) => {
      const matchesFilter = activeFilter === 'all' || stock.status === activeFilter;
      const matchesSearch = !query || `${stock.symbol} ${stock.name}`.toLowerCase().includes(query);
      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchTerm]);

  const isEmpty = filteredStocks.length === 0;

  return (
    <main className="relative mx-auto max-w-[1480px] px-4 py-7 sm:px-5 lg:px-6">
      <div className="pointer-events-none absolute left-[-80px] top-[70px] h-[340px] w-[340px] rounded-full bg-blue-500/20 blur-[78px]" />
      <div className="pointer-events-none absolute right-0 top-[120px] h-[280px] w-[280px] rounded-full bg-emerald-400/15 blur-[78px]" />

      <header className="relative z-10 mb-5 grid gap-5 lg:grid-cols-[minmax(0,1.7fr)_minmax(320px,1fr)] lg:items-end">
        <div>
          <p className="mb-2 text-xs uppercase tracking-[0.18em] text-muted/90">Active Data / Trading Plan</p>
          <h1 className="max-w-[13ch] font-display text-[clamp(2rem,4vw,3.75rem)] leading-[1.03] tracking-[-0.03em] text-text">
            ดูแนวรับ-แนวต้านแบบอ่านสถานะได้ทันที
          </h1>
          <p className="mt-4 max-w-[62ch] text-base leading-7 text-muted">
            หน้าจอเดียวสำหรับดูโซนน่าสะสม, breakout, stop loss และ watchlist ที่พร้อมใช้งานบนมือถือ iPad และ PC
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-3">
          {[
            { label: 'Plan Active', value: '24', note: 'หุ้นที่มีแผนล่าสุด' },
            { label: 'Near Support', value: '8', note: 'กำลังเข้าโซนติดตาม' },
            { label: 'Breakout', value: '5', note: 'ทะลุแนวต้านแล้ว' },
          ].map((item) => (
            <article key={item.label} className="rounded-[22px] border border-border bg-[linear-gradient(180deg,rgba(17,26,46,0.92),rgba(11,17,32,0.72))] p-5 shadow-glow">
              <span className="text-sm text-muted">{item.label}</span>
              <strong className="mt-2 block font-display text-[1.7rem] tracking-[-0.03em]">{item.value}</strong>
              <small className="mt-1 block text-sm text-muted">{item.note}</small>
            </article>
          ))}
        </div>
      </header>

      <div className="relative z-10 grid gap-5">
        <section className="rounded-[28px] border border-border bg-[linear-gradient(180deg,rgba(14,22,40,0.88),rgba(9,15,28,0.86))] p-5 shadow-glow backdrop-blur-[18px] sm:p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.18em] text-muted/90">Market pulse</p>
              <h2 className="font-display text-[clamp(1.25rem,2.4vw,2rem)] tracking-[-0.03em]">สถานะที่เห็นแล้วตัดสินใจต่อได้เลย</h2>
              <p className="mt-3 max-w-[62ch] text-base leading-7 text-muted">
                การ์ดแบบ compact สำหรับมือถือ และ table แบบ density สูงสำหรับจอใหญ่ ช่วยให้สแกนหุ้นได้เร็วโดยไม่ต้องตีกราฟเอง
              </p>
            </div>

            <div className="flex flex-wrap gap-2 md:justify-end">
              {['โซนน่าสะสม', 'ใกล้แนวต้าน', 'Stop Loss', 'Breakout'].map((label) => (
                <span
                  key={label}
                  className={`rounded-full border px-4 py-2 text-sm font-bold ${
                    label === 'โซนน่าสะสม'
                      ? 'border-emerald-400/18 bg-emerald-400/16 text-emerald-300'
                      : label === 'ใกล้แนวต้าน'
                        ? 'border-amber-400/18 bg-amber-400/16 text-amber-300'
                        : label === 'Stop Loss'
                          ? 'border-rose-400/18 bg-rose-400/16 text-rose-300'
                          : 'border-sky-400/18 bg-sky-400/16 text-sky-300'
                  }`}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-[28px] border border-border bg-[linear-gradient(180deg,rgba(14,22,40,0.88),rgba(9,15,28,0.86))] p-5 shadow-glow backdrop-blur-[18px] sm:p-6">
          <div className="grid gap-4">
            <label className="grid gap-2 text-sm text-muted">
              ค้นหาหุ้น
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="เช่น PTT, AOT, BDMS"
                className="w-full rounded-2xl border border-border bg-[rgba(6,10,20,0.62)] px-4 py-4 text-base text-text outline-none transition focus:border-sky-400/50 focus:shadow-[0_0_0_4px_rgba(119,183,255,0.1)]"
              />
            </label>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter trading plan status">
              {filterOptions.map((option) => {
                const active = activeFilter === option.value;
                return (
                  <button
                    key={option.label}
                    type="button"
                    onClick={() => setActiveFilter(option.value)}
                    className={`rounded-full border px-4 py-3 text-sm font-bold transition ${
                      active
                        ? 'border-sky-400/28 bg-sky-400/16 text-text'
                        : 'border-white/10 bg-white/5 text-muted hover:border-white/15 hover:bg-white/7 hover:text-text'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className="rounded-[28px] border border-border bg-[linear-gradient(180deg,rgba(14,22,40,0.88),rgba(9,15,28,0.86))] p-5 shadow-glow backdrop-blur-[18px] sm:p-6">
          <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.18em] text-muted/90">Watchlist</p>
              <h3 className="font-display text-[clamp(1.1rem,1.9vw,1.4rem)] tracking-[-0.03em]">หุ้นที่ถูกประเมินสถานะอัตโนมัติ</h3>
            </div>

            <div className="flex flex-wrap gap-4 text-sm text-muted">
              <span className="inline-flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-emerald-400" />โซนน่าสะสม</span>
              <span className="inline-flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-amber-400" />ใกล้แนวต้าน</span>
              <span className="inline-flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-rose-400" />Stop Loss</span>
              <span className="inline-flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-sky-400" />Breakout</span>
            </div>
          </div>

          <div className="grid gap-4 md:hidden">
            {isEmpty ? (
              <div className="rounded-[22px] border border-dashed border-white/15 bg-white/5 p-6 text-sm text-muted">
                ไม่พบหุ้นที่ตรงกับเงื่อนไขค้นหา/ตัวกรองปัจจุบัน
              </div>
            ) : (
              filteredStocks.map((stock) => <TradingCard key={stock.symbol} stock={stock} />)
            )}
          </div>

          <div className="hidden overflow-auto md:block">
            <table className="min-w-[1080px] w-full border-collapse">
              <thead>
                <tr className="text-left text-[0.82rem] uppercase tracking-[0.08em] text-muted">
                  <th className="pb-3 pr-4 font-semibold">Symbol</th>
                  <th className="pb-3 pr-4 font-semibold">Last Price</th>
                  <th className="pb-3 pr-4 font-semibold">Buy Zone</th>
                  <th className="pb-3 pr-4 font-semibold">Resistance</th>
                  <th className="pb-3 pr-4 font-semibold">Stop Loss</th>
                  <th className="pb-3 pr-4 font-semibold">Status</th>
                  <th className="pb-3 pr-4 font-semibold">Volume</th>
                </tr>
              </thead>
              <tbody>
                {filteredStocks.map((stock) => {
                  const changeClass = stock.change > 0 ? 'text-emerald-300' : stock.change < 0 ? 'text-rose-300' : 'text-muted';
                  return (
                    <tr key={stock.symbol} className="border-t border-white/10">
                      <td className="py-4 pr-4 align-middle">
                        <div className="flex flex-col gap-1">
                          <strong>{stock.symbol}</strong>
                          <small className="text-muted">{stock.name}</small>
                        </div>
                      </td>
                      <td className="py-4 pr-4 align-middle">
                        <strong className="block">{formatPrice(stock.price)}</strong>
                        <span className={changeClass}>{formatChange(stock.change)}</span>
                      </td>
                      <td className="py-4 pr-4 align-middle">{formatPrice(stock.buyLow)} - {formatPrice(stock.buyHigh)}</td>
                      <td className="py-4 pr-4 align-middle">{formatPrice(stock.resistance)}</td>
                      <td className="py-4 pr-4 align-middle">{formatPrice(stock.stopLoss)}</td>
                      <td className="py-4 pr-4 align-middle">
                        <span className={`inline-flex rounded-full border px-3 py-2 text-xs font-bold ${statusStyle[stock.status]}`}>
                          {statusLabel[stock.status]}
                        </span>
                      </td>
                      <td className="py-4 pr-4 align-middle">
                        <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-2 text-sm text-text">{stock.volume}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {isEmpty ? (
              <div className="border-t border-white/10 px-1 py-6 text-sm text-muted">
                ไม่พบหุ้นที่ตรงกับเงื่อนไขค้นหา/ตัวกรองปัจจุบัน
              </div>
            ) : null}
          </div>
        </section>
      </div>
    </main>
  );
}
