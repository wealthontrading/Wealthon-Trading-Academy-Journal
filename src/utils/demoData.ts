import { DEFAULT_STRATEGY_ITEMS, DEFAULT_TRADING_RULES } from '../data/constants';
import {
  DailyNote,
  StrategyItem,
  StudentAccount,
  Trade,
  TraderProfile,
  TradingGoal,
  TradingRule,
} from '../types';

export const DEMO_CREDENTIALS = {
  email: 'demo@free.com',
  password: '123456',
  name: 'demo',
};

export function isDemoAccount(email?: string | null): boolean {
  return (email || '').trim().toLowerCase() === DEMO_CREDENTIALS.email;
}

export const DEMO_STUDENT_RECORD: StudentAccount = {
  id: 'demo_free_com',
  email: DEMO_CREDENTIALS.email,
  name: DEMO_CREDENTIALS.name,
  password: DEMO_CREDENTIALS.password,
  status: 'approved',
  registeredAt: 1735689600000, // Static base timestamp
  approvedAt: 1735689600000,
  isDemo: true,
  notes: 'Official Read-Only Demo Account (1 Device at a Time)',
};

export const DEMO_PROFILE: TraderProfile = {
  name: DEMO_CREDENTIALS.name,
  platform: 'Zerodha (Kite)',
  instituteName: 'WealthOn Trading Academy',
  isFirstLaunchCompleted: true,
  capital: 500000,
};

function formatDateYYYYMM(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
}

function getDemoDateInCurrentMonth(daysAgo: number, fallbackMonthOffset = 0): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() - fallbackMonthOffset;
  const targetDay = Math.max(1, now.getDate() - daysAgo);
  const d = new Date(year, month, targetDay, 12, 0, 0);
  // Avoid weekend dates for realistic market data
  if (d.getDay() === 0) d.setDate(Math.max(1, d.getDate() - 2));
  if (d.getDay() === 6) d.setDate(Math.max(1, d.getDate() - 1));
  const yStr = d.getFullYear();
  const mStr = String(d.getMonth() + 1).padStart(2, '0');
  const dStr = String(d.getDate()).padStart(2, '0');
  return `${yStr}-${mStr}-${dStr}`;
}

function getDemoDateLastMonth(dayOfMonth: number): string {
  const now = new Date();
  const d = new Date(now.getFullYear(), now.getMonth() - 1, Math.min(28, Math.max(1, dayOfMonth)), 12, 0, 0);
  const yStr = d.getFullYear();
  const mStr = String(d.getMonth() + 1).padStart(2, '0');
  const dStr = String(d.getDate()).padStart(2, '0');
  return `${yStr}-${mStr}-${dStr}`;
}

export function getDemoTrades(): Trade[] {
  const baseCreated = Date.now() - 1000 * 60 * 60 * 24;
  const currentMonthDates = [
    getDemoDateInCurrentMonth(0),
    getDemoDateInCurrentMonth(0),
    getDemoDateInCurrentMonth(1),
    getDemoDateInCurrentMonth(2),
    getDemoDateInCurrentMonth(3),
    getDemoDateInCurrentMonth(4),
    getDemoDateInCurrentMonth(6),
    getDemoDateInCurrentMonth(7),
    getDemoDateInCurrentMonth(9),
    getDemoDateInCurrentMonth(10),
  ];
  const prevMonthDates = [
    getDemoDateLastMonth(24),
    getDemoDateLastMonth(21),
    getDemoDateLastMonth(17),
    getDemoDateLastMonth(12),
  ];

  // Ensure current month dates stay strictly inside current YYYY-MM even on day 1-3 of month
  const currentMonthPrefix = formatDateYYYYMM(new Date());
  const safeCurrentDate = (idx: number): string => {
    const candidate = currentMonthDates[idx];
    if (candidate && candidate.startsWith(currentMonthPrefix)) return candidate;
    return `${currentMonthPrefix}-01`;
  };

  const specs: Array<{
    id: string;
    date: string;
    time: string;
    platform: string;
    segment: Trade['segment'];
    indexOrStock: string;
    strikePrice: string;
    buyOrSell: Trade['buyOrSell'];
    entryPrice: number;
    exitPrice: number;
    quantity: number;
    brokerage: number;
    taxes: number;
    strategy: string;
    emotion: Trade['emotion'];
    tradeType: Trade['tradeType'];
    otherTradeTypeReason?: string;
    notes: string;
    holdingTimeMinutes: number;
    orderOffset: number;
  }> = [
    {
      id: 'demo_trade_1',
      date: safeCurrentDate(0),
      time: '09:35',
      platform: 'Zerodha (Kite)',
      segment: 'Options',
      indexOrStock: 'NIFTY',
      strikePrice: '24800 CE',
      buyOrSell: 'Buy',
      entryPrice: 124,
      exitPrice: 168,
      quantity: 150,
      brokerage: 40,
      taxes: 85,
      strategy: 'Option Buying - Momentum',
      emotion: 'Confident',
      tradeType: 'Manual Trading',
      notes: 'Clean 5-min ORB breakout above VWAP with strong volume surge.',
      holdingTimeMinutes: 28,
      orderOffset: 1,
    },
    {
      id: 'demo_trade_2',
      date: safeCurrentDate(1),
      time: '13:45',
      platform: 'Zerodha (Kite)',
      segment: 'Options',
      indexOrStock: 'BANKNIFTY',
      strikePrice: '52400 PE',
      buyOrSell: 'Buy',
      entryPrice: 215,
      exitPrice: 274,
      quantity: 60,
      brokerage: 40,
      taxes: 76,
      strategy: 'VWAP Bounce / Rejection',
      emotion: 'Calm',
      tradeType: 'Manual Trading',
      notes: 'Rejection candle right at VWAP resistance; trailed SL smoothly.',
      holdingTimeMinutes: 34,
      orderOffset: 2,
    },
    {
      id: 'demo_trade_3',
      date: safeCurrentDate(2),
      time: '10:15',
      platform: 'Zerodha (Kite)',
      segment: 'Options',
      indexOrStock: 'NIFTY',
      strikePrice: '24750 PE',
      buyOrSell: 'Buy',
      entryPrice: 142,
      exitPrice: 118,
      quantity: 150,
      brokerage: 40,
      taxes: 62,
      strategy: 'Option Buying - Scalping',
      emotion: 'FOMO',
      tradeType: 'Manual Trading',
      notes: 'Entered slightly early before candle close; honored system SL strictly.',
      holdingTimeMinutes: 11,
      orderOffset: 3,
    },
    {
      id: 'demo_trade_4',
      date: safeCurrentDate(3),
      time: '09:22',
      platform: 'Dhan',
      segment: 'Options',
      indexOrStock: 'FINNIFTY',
      strikePrice: '23600 CE',
      buyOrSell: 'Sell',
      entryPrice: 165,
      exitPrice: 108,
      quantity: 130,
      brokerage: 40,
      taxes: 92,
      strategy: 'Option Selling - Intraday Straddle/Strangle',
      emotion: 'Calm',
      tradeType: 'Algo Trading',
      notes: 'Automated 9:20 straddle leg captured steady theta decay on rangebound session.',
      holdingTimeMinutes: 195,
      orderOffset: 4,
    },
    {
      id: 'demo_trade_5',
      date: safeCurrentDate(4),
      time: '11:05',
      platform: 'Zerodha (Kite)',
      segment: 'Options',
      indexOrStock: 'BANKNIFTY',
      strikePrice: '52100 CE',
      buyOrSell: 'Buy',
      entryPrice: 188,
      exitPrice: 245,
      quantity: 60,
      brokerage: 40,
      taxes: 74,
      strategy: 'CPR Reversal',
      emotion: 'Confident',
      tradeType: 'Manual Trading',
      notes: 'Price bounced cleanly from central pivot range with higher-low structure.',
      holdingTimeMinutes: 42,
      orderOffset: 5,
    },
    {
      id: 'demo_trade_6',
      date: safeCurrentDate(5),
      time: '14:18',
      platform: 'Angel One',
      segment: 'Options',
      indexOrStock: 'NIFTY',
      strikePrice: '24900 CE',
      buyOrSell: 'Buy',
      entryPrice: 96,
      exitPrice: 134,
      quantity: 225,
      brokerage: 40,
      taxes: 105,
      strategy: 'Option Buying - Breakout/Breakdown',
      emotion: 'Confident',
      tradeType: 'Copy Trading',
      notes: 'Afternoon short-covering rally breakout above previous day high.',
      holdingTimeMinutes: 39,
      orderOffset: 6,
    },
    {
      id: 'demo_trade_7',
      date: safeCurrentDate(6),
      time: '10:42',
      platform: 'Zerodha (Kite)',
      segment: 'Options',
      indexOrStock: 'SENSEX',
      strikePrice: '81200 PE',
      buyOrSell: 'Buy',
      entryPrice: 260,
      exitPrice: 215,
      quantity: 40,
      brokerage: 40,
      taxes: 58,
      strategy: 'Support & Resistance Bounce',
      emotion: 'Fear',
      tradeType: 'Manual Trading',
      notes: 'Exited on initial pullback when resistance held; small controlled loss.',
      holdingTimeMinutes: 16,
      orderOffset: 7,
    },
    {
      id: 'demo_trade_8',
      date: safeCurrentDate(7),
      time: '09:48',
      platform: 'Dhan',
      segment: 'Options',
      indexOrStock: 'NIFTY',
      strikePrice: '24650 PE',
      buyOrSell: 'Buy',
      entryPrice: 112,
      exitPrice: 158,
      quantity: 150,
      brokerage: 40,
      taxes: 82,
      strategy: 'Option Buying - Momentum',
      emotion: 'Calm',
      tradeType: 'Algo Trading',
      notes: 'Algo momentum trigger after 15-min support breakdown.',
      holdingTimeMinutes: 31,
      orderOffset: 8,
    },
    {
      id: 'demo_trade_9',
      date: safeCurrentDate(8),
      time: '12:15',
      platform: 'Zerodha (Kite)',
      segment: 'Options',
      indexOrStock: 'BANKNIFTY',
      strikePrice: '52600 CE',
      buyOrSell: 'Buy',
      entryPrice: 195,
      exitPrice: 172,
      quantity: 60,
      brokerage: 40,
      taxes: 55,
      strategy: 'VWAP Bounce / Rejection',
      emotion: 'Greed',
      tradeType: 'Manual Trading',
      notes: 'Lunch hour chop triggered stop-loss. Lesson: avoid low-volume noon setups.',
      holdingTimeMinutes: 22,
      orderOffset: 9,
    },
    {
      id: 'demo_trade_10',
      date: safeCurrentDate(9),
      time: '10:05',
      platform: 'Zerodha (Kite)',
      segment: 'Options',
      indexOrStock: 'NIFTY',
      strikePrice: '24700 CE',
      buyOrSell: 'Buy',
      entryPrice: 132,
      exitPrice: 174,
      quantity: 150,
      brokerage: 40,
      taxes: 80,
      strategy: 'CPR Reversal',
      emotion: 'Confident',
      tradeType: 'Copy Trading',
      notes: 'Followed rule checklist completely; booked target at R1 pivot.',
      holdingTimeMinutes: 46,
      orderOffset: 10,
    },
    {
      id: 'demo_trade_11',
      date: prevMonthDates[0],
      time: '09:32',
      platform: 'Zerodha (Kite)',
      segment: 'Options',
      indexOrStock: 'NIFTY',
      strikePrice: '24500 CE',
      buyOrSell: 'Buy',
      entryPrice: 118,
      exitPrice: 164,
      quantity: 150,
      brokerage: 40,
      taxes: 84,
      strategy: 'Option Buying - Momentum',
      emotion: 'Confident',
      tradeType: 'Manual Trading',
      notes: 'Clean opening momentum impulse following gap-up hold.',
      holdingTimeMinutes: 29,
      orderOffset: 11,
    },
    {
      id: 'demo_trade_12',
      date: prevMonthDates[1],
      time: '11:20',
      platform: 'Dhan',
      segment: 'Options',
      indexOrStock: 'BANKNIFTY',
      strikePrice: '51800 PE',
      buyOrSell: 'Sell',
      entryPrice: 240,
      exitPrice: 175,
      quantity: 60,
      brokerage: 40,
      taxes: 72,
      strategy: 'Option Selling - Directional Spreads',
      emotion: 'Calm',
      tradeType: 'Algo Trading',
      notes: 'Bearish call spread / put hedge captured steady trend move.',
      holdingTimeMinutes: 140,
      orderOffset: 12,
    },
    {
      id: 'demo_trade_13',
      date: prevMonthDates[2],
      time: '13:10',
      platform: 'Zerodha (Kite)',
      segment: 'Options',
      indexOrStock: 'FINNIFTY',
      strikePrice: '23400 PE',
      buyOrSell: 'Buy',
      entryPrice: 108,
      exitPrice: 82,
      quantity: 130,
      brokerage: 40,
      taxes: 58,
      strategy: 'Option Buying - Scalping',
      emotion: 'FOMO',
      tradeType: 'Manual Trading',
      notes: 'Chased breakdown candle after rapid drop; cut quickly at SL.',
      holdingTimeMinutes: 9,
      orderOffset: 13,
    },
    {
      id: 'demo_trade_14',
      date: prevMonthDates[3],
      time: '14:30',
      platform: 'Zerodha (Kite)',
      segment: 'Options',
      indexOrStock: 'NIFTY',
      strikePrice: '24600 CE',
      buyOrSell: 'Buy',
      entryPrice: 105,
      exitPrice: 149,
      quantity: 150,
      brokerage: 40,
      taxes: 80,
      strategy: 'Option Buying - Breakout/Breakdown',
      emotion: 'Calm',
      tradeType: 'Others',
      otherTradeTypeReason: 'Mentor Live Session',
      notes: 'Executed breakout setup during academy live market practice session.',
      holdingTimeMinutes: 35,
      orderOffset: 14,
    },
  ];

  return specs.map((s) => {
    const rawDiff = s.buyOrSell === 'Buy' ? s.exitPrice - s.entryPrice : s.entryPrice - s.exitPrice;
    const grossPnL = Math.round(rawDiff * s.quantity);
    const netPnL = grossPnL - s.brokerage - s.taxes;
    const status: Trade['status'] = netPnL > 0 ? 'Profit' : netPnL < 0 ? 'Loss' : 'Breakeven';
    return {
      id: s.id,
      date: s.date,
      time: s.time,
      platform: s.platform,
      segment: s.segment,
      indexOrStock: s.indexOrStock,
      strikePrice: s.strikePrice,
      buyOrSell: s.buyOrSell,
      entryPrice: s.entryPrice,
      exitPrice: s.exitPrice,
      quantity: s.quantity,
      brokerage: s.brokerage,
      taxes: s.taxes,
      otherCharges: 0,
      grossPnL,
      netPnL,
      status,
      strategy: s.strategy,
      emotion: s.emotion,
      tradeType: s.tradeType,
      otherTradeTypeReason: s.otherTradeTypeReason,
      notes: s.notes,
      holdingTimeMinutes: s.holdingTimeMinutes,
      createdAt: baseCreated - s.orderOffset * 3600000,
    };
  });
}

export function getDemoDailyNotes(): DailyNote[] {
  const currentMonthPrefix = formatDateYYYYMM(new Date());
  const d0 = getDemoDateInCurrentMonth(0);
  const d1 = getDemoDateInCurrentMonth(1);
  const d3 = getDemoDateInCurrentMonth(3);
  const safe = (d: string) => (d.startsWith(currentMonthPrefix) ? d : `${currentMonthPrefix}-01`);

  return [
    {
      id: 'demo_note_1',
      date: safe(d0),
      preMarketPlan:
        'NIFTY key support near 24,700 and resistance at 24,950. Wait for 9:30 AM candle confirmation before initiating momentum longs.',
      marketCondition: 'Bullish',
      mindsetRating: 5,
      notes:
        'Followed trading plan with full discipline. Captured opening momentum on NIFTY CE and caught afternoon BankNifty VWAP rejection without overtrading.',
      lessonsLearned: ['Waited for Setup', 'Followed Stop-Loss', 'Took Profit at Target'],
      mistakes: [],
      improvements: ['Maintain 1:2 R:R', 'Max 2 trades/day'],
    },
    {
      id: 'demo_note_2',
      date: safe(d1),
      preMarketPlan: 'Watch BANKNIFTY opening range high/low; avoid trading choppy 12 PM - 1:30 PM zone.',
      marketCondition: 'Volatile',
      mindsetRating: 3,
      notes:
        'Took one early scalp on NIFTY PE before candle closure. System stop-loss saved capital from bigger drawdown. Stopped trading after reviewing mistake.',
      lessonsLearned: ['Followed Stop-Loss'],
      mistakes: ['Chased Entry (FOMO)'],
      improvements: ['Wait for 9:30 AM', 'Stop after 2 losses'],
    },
    {
      id: 'demo_note_3',
      date: safe(d3),
      preMarketPlan: 'Low VIX rangebound outlook — focus on neutral option selling and CPR bounces.',
      marketCondition: 'Rangebound',
      mindsetRating: 5,
      notes:
        'Algo straddle executed smoothly at 9:22 AM and decayed steadily until close. CPR reversal trade in BankNifty hit full target.',
      lessonsLearned: ['Waited for Setup', 'Controlled Emotion'],
      mistakes: [],
      improvements: ['Continue journaling every session'],
    },
  ];
}

export function getDemoRules(): TradingRule[] {
  const categories: TradingRule['category'][] = [
    'Execution',
    'Risk Management',
    'Psychology',
    'Risk Management',
    'Execution',
    'Strategy',
    'Psychology',
  ];
  return DEFAULT_TRADING_RULES.map((text, idx) => ({
    id: `demo_rule_${idx + 1}`,
    text,
    active: true,
    category: categories[idx % categories.length],
    severity: idx < 4 ? 'Strict' : 'Standard',
  }));
}

export function getDemoGoals(): TradingGoal[] {
  const trades = getDemoTrades();
  const currentMonthPrefix = formatDateYYYYMM(new Date());
  const monthTrades = trades.filter((t) => t.date.startsWith(currentMonthPrefix));
  const monthPnL = Math.max(0, monthTrades.reduce((acc, t) => acc + t.netPnL, 0));
  const wins = trades.filter((t) => t.netPnL > 0).length;
  const winRate = trades.length > 0 ? Math.round((wins / trades.length) * 100) : 0;

  return [
    {
      id: 'demo_goal_1',
      title: 'Monthly Net Profit Target',
      targetValue: 50000,
      currentValue: monthPnL,
      unit: '₹',
      period: 'Monthly',
      achieved: monthPnL >= 50000,
      category: 'Profit',
    },
    {
      id: 'demo_goal_2',
      title: 'Monthly Win Rate Target',
      targetValue: 65,
      currentValue: winRate,
      unit: '%',
      period: 'Monthly',
      achieved: winRate >= 65,
      category: 'Win Rate',
    },
    {
      id: 'demo_goal_3',
      title: 'Disciplined Trades Executed',
      targetValue: 20,
      currentValue: trades.length,
      unit: 'Trades',
      period: 'Monthly',
      achieved: trades.length >= 20,
      category: 'Consistency',
    },
  ];
}

export function getDemoStrategies(): StrategyItem[] {
  return DEFAULT_STRATEGY_ITEMS;
}

export const DEMO_DEVICE_DURATION_MS = 12 * 60 * 60 * 1000; // 12 hours per device
const DEMO_DEVICE_WINDOW_STORAGE_KEY = 'wealthon_demo_device_window';

export const DEMO_WHATSAPP_BUY_URL =
  'https://wa.me/918547742160?text=' +
  encodeURIComponent(
    'Hi WealthOn Team, I am previewing the 12-hour Demo Account and would like to buy a full WealthOn Trading Journal plan.'
  );

export interface DemoDeviceWindow {
  startedAt: number;
  expiresAt: number;
}

export function getDemoDeviceWindow(): DemoDeviceWindow | null {
  try {
    const raw = localStorage.getItem(DEMO_DEVICE_WINDOW_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      typeof parsed?.startedAt === 'number' &&
      typeof parsed?.expiresAt === 'number' &&
      parsed.expiresAt > parsed.startedAt
    ) {
      return { startedAt: parsed.startedAt, expiresAt: parsed.expiresAt };
    }
    return null;
  } catch {
    return null;
  }
}

export function getOrInitDemoDeviceWindow(): DemoDeviceWindow & { isExpired: boolean; remainingMs: number } {
  const now = Date.now();
  const existing = getDemoDeviceWindow();
  if (existing) {
    const remainingMs = Math.max(0, existing.expiresAt - now);
    return {
      ...existing,
      isExpired: remainingMs <= 0,
      remainingMs,
    };
  }
  const fresh: DemoDeviceWindow = {
    startedAt: now,
    expiresAt: now + DEMO_DEVICE_DURATION_MS,
  };
  try {
    localStorage.setItem(DEMO_DEVICE_WINDOW_STORAGE_KEY, JSON.stringify(fresh));
  } catch {
    // ignore storage quota errors
  }
  return {
    ...fresh,
    isExpired: false,
    remainingMs: DEMO_DEVICE_DURATION_MS,
  };
}

export function formatDemoCountdown(remainingMs: number): {
  hours: string;
  minutes: string;
  seconds: string;
  formatted: string;
  compact: string;
} {
  const safeMs = Math.max(0, remainingMs);
  const totalSeconds = Math.floor(safeMs / 1000);
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  const hours = String(h).padStart(2, '0');
  const minutes = String(m).padStart(2, '0');
  const seconds = String(s).padStart(2, '0');
  return {
    hours,
    minutes,
    seconds,
    formatted: `${hours}:${minutes}:${seconds}`,
    compact: `${h}h ${minutes}m ${seconds}s`,
  };
}
