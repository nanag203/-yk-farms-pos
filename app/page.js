'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase, createClient } from '@/lib/supabaseClient';
import BottomNav from '@/components/BottomNav';
import CountUp from '@/components/CountUp';
import { useRouter } from 'next/navigation';

function money(n) {
  return Number(n || 0).toLocaleString('en-GH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

function todayLabel() {
  return new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
}

const quickActions = [
  {
    href: '/sale',
    label: 'New Sale',
    icon: <path d="M12 5v14M5 12h14" />,
    primary: true,
  },
  {
    href: '/purchases',
    label: 'Purchase',
    icon: (
      <>
        <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L20 8H6" />
        <circle cx="9" cy="20" r="1.2" />
        <circle cx="17" cy="20" r="1.2" />
      </>
    ),
  },
  {
    href: '/expenses',
    label: 'Expense',
    icon: (
      <>
        <path d="M6 3h9l3 3v15l-2.5-1.5L13 21l-2.5-1.5L8 21l-2-1V4a1 1 0 0 1 1-1Z" />
        <path d="M9 8h6M9 12h6" />
      </>
    ),
  },
  {
    href: '/assistant',
    label: 'Ask AI',
    icon: (
      <>
        <path d="M11 3l1.8 5.2L18 10l-5.2 1.8L11 17l-1.8-5.2L4 10l5.2-1.8L11 3Z" />
        <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
      </>
    ),
  },
];

function Icon({ children, size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [todaySales, setTodaySales] = useState(0);
  const [todayCount, setTodayCount] = useState(0);
  const [totalDebt, setTotalDebt] = useState(0);
  const [lowStock, setLowStock] = useState([]);
  const [error, setError] = useState(null);
  const router = useRouter();

  async function handleLogout() {
    const supabaseAuth = createClient();
    await supabaseAuth.auth.signOut();
    router.push('/login');
    router.refresh();
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard() {
    setLoading(true);
    setError(null);
    try {
      const startOfDay = new Date();
      startOfDay.setHours(0, 0, 0, 0);

      const { data: sales, error: salesErr } = await supabase
        .from('sales')
        .select('total_amount')
        .gte('sale_date', startOfDay.toISOString());
      if (salesErr) throw salesErr;

      const total = (sales || []).reduce((sum, s) => sum + Number(s.total_amount), 0);
      setTodaySales(total);
      setTodayCount((sales || []).length);

      const { data: debts, error: debtErr } = await supabase
        .from('debts')
        .select('balance');
      if (debtErr) throw debtErr;
      setTotalDebt((debts || []).reduce((sum, d) => sum + Number(d.balance), 0));

      const { data: products, error: prodErr } = await supabase
        .from('products')
        .select('name, current_stock, low_stock_alert');
      if (prodErr) throw prodErr;
      setLowStock((products || []).filter(p => p.current_stock <= p.low_stock_alert));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="max-w-md mx-auto min-h-screen">
      {/* Header */}
      <header className="relative overflow-hidden bg-forest text-cream px-5 pt-10 pb-24 rounded-b-[28px]">
        {/* soft decorative circles */}
        <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-forest-light opacity-60 float-a" />
        <div className="absolute top-20 -right-6 w-24 h-24 rounded-full bg-gold opacity-10 float-b" />
        <div className="absolute bottom-6 -left-10 w-28 h-28 rounded-full bg-forest-light opacity-40 float-b" style={{ animationDelay: '1.5s' }} />

        <div className="relative flex justify-between items-center mb-6">
          <div className="flex items-center gap-2.5">
            <img
              src="/IMG_2335.jpeg"
              alt="YK Farms"
              className="w-10 h-10 rounded-full object-cover ring-2 ring-gold/60 pop-in"
            />
            <div>
              <p className="text-[11px] tracking-[0.14em] uppercase text-gold font-semibold leading-none">
                YK Farms
              </p>
              <p className="text-xs text-cream/60 mt-1 leading-none">{todayLabel()}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="text-cream/80 text-xs font-medium bg-cream/10 rounded-full px-3.5 py-2 hover:bg-cream/20"
          >
            Log out
          </button>
        </div>

        <div className="relative fade-up" style={{ animationDelay: '120ms' }}>
          <h1 className="text-2xl font-semibold leading-tight">{greeting()} <span className="wave">👋</span></h1>
          <p className="text-sm text-cream/70 mt-1">Here's how the farm is doing today.</p>
        </div>
      </header>

      <div className="px-5 -mt-16 relative">
        {error && (
          <div className="receipt-card p-4 mb-4 !border-clay/40 bg-clay/5 fade-up">
            <p className="text-sm text-clay font-medium">Couldn't load dashboard: {error}</p>
            <button
              onClick={loadDashboard}
              className="mt-2 text-xs font-semibold text-clay underline underline-offset-2"
            >
              Try again
            </button>
          </div>
        )}

        {/* Today's sales hero */}
        <div className="metric-card shadow-card p-5 mb-4 fade-up shine">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs uppercase tracking-wider text-ink/50 font-semibold">Today's Sales</p>
            <span className="text-[11px] font-semibold text-moss bg-moss/10 rounded-full px-2.5 py-1">
              {loading ? '…' : `${todayCount} sale${todayCount !== 1 ? 's' : ''}`}
            </span>
          </div>
          {loading ? (
            <div className="h-10 w-40 bg-ink/5 rounded-lg animate-pulse" />
          ) : (
            <p className="tabular text-[34px] leading-none font-bold text-forest">
              <span className="text-lg font-semibold text-forest/60 mr-1 align-top">GH₵</span>
              <CountUp value={todaySales} format={money} />
            </p>
          )}
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-4 gap-2.5 mb-5 fade-up" style={{ animationDelay: '60ms' }}>
          {quickActions.map((a, i) => (
            <Link
              key={a.href}
              href={a.href}
              className="flex flex-col items-center gap-1.5 active:scale-95 transition-transform pop-in"
              style={{ animationDelay: `${180 + i * 70}ms` }}
            >
              <span
                className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                  a.primary
                    ? 'bg-gold text-forest shadow-lift pulse-ring'
                    : 'bg-white text-forest shadow-card border border-forest/5'
                }`}
              >
                <Icon>{a.icon}</Icon>
              </span>
              <span className="text-[11.5px] font-medium text-ink/75">{a.label}</span>
            </Link>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 mb-4 fade-up" style={{ animationDelay: '120ms' }}>
          <Link href="/debts" className="metric-card p-4 block active:scale-[0.98] transition-transform">
            <div className="w-9 h-9 rounded-xl bg-clay/10 text-clay flex items-center justify-center mb-3">
              <Icon size={18}>
                <path d="M8 4h8a1 1 0 0 1 1 1v15l-3-2-2 2-2-2-2 2-3-2V5a1 1 0 0 1 1-1Z" />
                <path d="M9 9h6M9 12h6" />
              </Icon>
            </div>
            <p className="text-xs text-ink/50 font-medium">Customers owe</p>
            {loading ? (
              <div className="h-6 w-24 bg-ink/5 rounded animate-pulse mt-1" />
            ) : (
              <p className="tabular text-lg font-bold text-clay mt-0.5">GH₵<CountUp value={totalDebt} format={money} /></p>
            )}
          </Link>

          <Link href="/stock" className="metric-card p-4 block active:scale-[0.98] transition-transform">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${
                lowStock.length > 0 ? 'bg-gold-soft text-gold-dark' : 'bg-moss/10 text-moss'
              }`}
            >
              <Icon size={18}>
                <path d="M21 8 12 3 3 8m18 0-9 5m9-5v8l-9 5m0-13L3 8m9 5v8m-9-5V8l9 5" />
              </Icon>
            </div>
            <p className="text-xs text-ink/50 font-medium">Low stock</p>
            {loading ? (
              <div className="h-6 w-12 bg-ink/5 rounded animate-pulse mt-1" />
            ) : (
              <p className={`tabular text-lg font-bold mt-0.5 ${lowStock.length > 0 ? 'text-gold-dark' : 'text-forest'}`}>
                {lowStock.length === 0 ? 'All good' : `${lowStock.length} item${lowStock.length !== 1 ? 's' : ''}`}
              </p>
            )}
          </Link>
        </div>

        {/* Restock list */}
        {!loading && lowStock.length > 0 && (
          <div className="receipt-card p-4 mb-4 fade-up" style={{ animationDelay: '180ms' }}>
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-semibold text-forest">Needs restocking</p>
              <Link href="/purchases" className="text-xs font-semibold text-moss">
                Restock →
              </Link>
            </div>
            <ul className="divide-y divide-forest/5">
              {lowStock.map((p, i) => (
                <li key={i} className="py-2.5 flex items-center justify-between">
                  <span className="text-sm text-ink/80">{p.name}</span>
                  <span className="tabular text-xs font-semibold text-clay bg-clay/10 rounded-full px-2.5 py-1">
                    {p.current_stock} left
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && todayCount === 0 && (
          <Link
            href="/sale"
            className="receipt-card p-5 mb-4 flex items-center gap-4 fade-up"
            style={{ animationDelay: '220ms' }}
          >
            <span className="text-3xl wobble">🥚</span>
            <div className="flex-1">
              <p className="text-sm font-semibold text-forest">No sales yet today</p>
              <p className="text-xs text-ink/50 mt-0.5">Tap here to record your first one.</p>
            </div>
            <span className="text-moss text-lg">→</span>
          </Link>
        )}
      </div>

      <BottomNav />
    </main>
  );
}
