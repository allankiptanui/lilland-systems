'use client';
import { useEffect, useMemo, useState } from 'react';
import { Download, RefreshCw, TrendingUp, Users, ShoppingBag, MessageSquare, Calendar, Trash2 } from 'lucide-react';
import { getAllEvents, clearEvents, type DemoEvent, type DemoSlug } from '@/lib/events';

const businessLabels: Record<DemoSlug, string> = {
  salon: 'Lilland Salon',
  restaurant: 'Lilland Butchery & Restaurant',
  cleaning: 'Lilland Cleaning Co.'
};

const typeLabels: Record<string, string> = {
  view: 'Page view',
  service_view: 'Service view',
  add_to_cart: 'Add to cart',
  order: 'Order placed',
  book_click: 'Book click',
  booking: 'Booking',
  quote_click: 'Quote click',
  quote: 'Quote request',
  reservation: 'Reservation',
  chat_open: 'Chat opened',
  chat_message: 'Chat message'
};

export default function AnalyticsPage() {
  const [events, setEvents] = useState<DemoEvent[]>([]);
  const [businessFilter, setBusinessFilter] = useState<'all' | DemoSlug>('all');
  const [rangeDays, setRangeDays] = useState(30);

  function refresh() { setEvents(getAllEvents()); }
  useEffect(() => {
    refresh();
    const handler = () => refresh();
    window.addEventListener('lilland:event', handler);
    window.addEventListener('storage', handler);
    return () => {
      window.removeEventListener('lilland:event', handler);
      window.removeEventListener('storage', handler);
    };
  }, []);

  const filtered = useMemo(() => {
    const cutoff = Date.now() - rangeDays * 86400000;
    return events.filter((e) => e.ts >= cutoff && (businessFilter === 'all' || e.demo === businessFilter));
  }, [events, businessFilter, rangeDays]);

  const byBusiness = useMemo(() => {
    const map: Record<DemoSlug, number> = { salon: 0, restaurant: 0, cleaning: 0 };
    filtered.forEach((e) => { map[e.demo]++; });
    return map;
  }, [filtered]);

  const byType = useMemo(() => {
    const map: Record<string, number> = {};
    filtered.forEach((e) => { map[e.type] = (map[e.type] || 0) + 1; });
    return map;
  }, [filtered]);

  const funnel = useMemo(() => {
  const count = (types: string[]) => filtered.filter((e) => types.includes(e.type)).length;
  const views = count(['view']);
  const clicks = count(['add_to_cart', 'book_click', 'quote_click']);
  const conversions = count(['booking', 'order', 'quote', 'reservation']);
  const sum = (type: string, key: string) =>
    filtered.filter((e) => e.type === type).reduce((s, e) => s + Number(e.meta?.[key] ?? 0), 0);
  return { views, clicks, conversions, revenue: sum('order', 'total'), pipeline: sum('quote', 'estimate'),
           conversionRate: views > 0 ? Math.min(100, (conversions / views) * 100) : 0 };
}, [filtered]);

  const topServices = useMemo(() => {
    const map: Record<string, number> = {};
    filtered.forEach((e) => {
      const svc = e.meta?.service ?? e.meta?.item;
      if (svc) map[String(svc)] = (map[String(svc)] || 0) + 1;
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, 5);
  }, [filtered]);

  const insights = useMemo(() => {
    const list: string[] = [];
    if (filtered.length === 0) {
      list.push('No events yet. Open the salon, restaurant, or cleaning demos and interact with them — events will appear here immediately.');
    } else {
      const topBiz = (Object.entries(byBusiness) as [DemoSlug, number][]).sort((a, b) => b[1] - a[1])[0];
      if (topBiz[1] > 0) list.push(`${businessLabels[topBiz[0]]} generated the most activity (${topBiz[1]} events).`);
      const topType = Object.entries(byType).sort((a, b) => b[1] - a[1])[0];
      if (topType) list.push(`Most common action: ${typeLabels[topType[0]] ?? topType[0]} (${topType[1]} times).`);
      if (funnel.views > 0) list.push(`Conversion rate: ${funnel.conversionRate.toFixed(1)}% (${funnel.conversions} conversions from ${funnel.views} views).`);
      if (funnel.revenue > 0) list.push(`Total tracked value: KES ${funnel.revenue.toLocaleString()}. These are demo events — real revenue would come from your payment provider.`);
      if (topServices[0]) list.push(`Most mentioned item: ${topServices[0][0]} (${topServices[0][1]} interactions).`);
      const chatCount = byType.chat_message || 0;
      if (chatCount > 0) list.push(`Chatbot handled ${chatCount} message${chatCount === 1 ? '' : 's'} — real production analytics would break this down by intent.`);
    }
    return list;
  }, [filtered, byBusiness, byType, funnel, topServices]);

  function exportCsv() {
    const header = 'id,demo,type,meta,ts_iso\n';
    const cell = (v: unknown) => { const s = String(v); return `"${(/^[=+\-@]/.test(s) ? "'" + s : s).replace(/"/g, '""')}"`; };
    const rows = filtered
      .map((e) => [e.id, e.demo, e.type, JSON.stringify(e.meta ?? {}), new Date(e.ts).toISOString()].map(cell).join(','))
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lilland-analytics-${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function reset() {
    if (!confirm('Clear all tracked events from this browser? This cannot be undone.')) return;
    clearEvents();
    refresh();
  }

  return (
    <main className="bg-bone pb-16">
      <div className="mx-auto max-w-content px-5 py-8 sm:px-6 md:py-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone">Lilland Analytics · demo dashboard</p>
            <h1 className="mt-2 font-display text-display-lg text-savanna">Business intelligence.</h1>
            <p className="mt-2 max-w-2xl text-sm text-savanna/70">
              Live events from the three demo businesses. Open the salon, restaurant, or cleaning demos, interact with them, then come back here. All data is stored in your browser only.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button onClick={refresh} className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-savanna/15 px-4 text-xs font-medium hover:bg-savanna hover:text-bone">
              <RefreshCw size={14} /> Refresh
            </button>
            <button onClick={exportCsv} disabled={filtered.length === 0} className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-savanna px-4 text-xs font-medium text-bone hover:bg-gold hover:text-savanna disabled:opacity-40">
              <Download size={14} /> Export CSV
            </button>
            <button onClick={reset} className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-red-300 px-4 text-xs font-medium text-red-600 hover:bg-red-50">
              <Trash2 size={14} /> Clear
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-full border border-savanna/15 p-1">
            {(['all', 'salon', 'restaurant', 'cleaning'] as const).map((b) => (
              <button key={b} onClick={() => setBusinessFilter(b)} className={`min-h-8 rounded-full px-3 text-xs font-medium capitalize transition ${businessFilter === b ? 'bg-savanna text-bone' : 'text-savanna/60 hover:text-savanna'}`}>
                {b === 'all' ? 'All businesses' : businessLabels[b].split(' ')[1]}
              </button>
            ))}
          </div>
          <div className="inline-flex rounded-full border border-savanna/15 p-1">
            {[7, 30, 90].map((d) => (
              <button key={d} onClick={() => setRangeDays(d)} className={`min-h-8 rounded-full px-3 text-xs font-medium transition ${rangeDays === d ? 'bg-savanna text-bone' : 'text-savanna/60 hover:text-savanna'}`}>
                {d}d
              </button>
            ))}
          </div>
        </div>

        {/* KPI cards */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Kpi icon={TrendingUp} label="Total events" value={filtered.length.toLocaleString()} sub={`Last ${rangeDays} days`} />
          <Kpi icon={ShoppingBag} label="Conversions" value={funnel.conversions.toLocaleString()} sub={`${funnel.conversionRate.toFixed(1)}% rate`} />
          <Kpi icon={Users} label="Order revenue" value={`KES ${funnel.revenue.toLocaleString()}`} sub={`Quote pipeline: KES ${funnel.pipeline.toLocaleString()}`} />          <Kpi icon={MessageSquare} label="Chat messages" value={(byType.chat_message || 0).toLocaleString()} sub={`${byType.chat_open || 0} conversations`} />
        </div>

        {/* Charts */}
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <div className="rounded-3xl border border-savanna/10 bg-surface/50 p-5">
            <h2 className="font-display text-lg font-semibold text-savanna">Events by business</h2>
            <div className="mt-4 space-y-3">
              {(Object.keys(byBusiness) as DemoSlug[]).map((b) => {
                const max = Math.max(...Object.values(byBusiness), 1);
                const pct = Math.min(100, (byBusiness[b] / max) * 100);
                return (
                  <div key={b}>
                    <div className="flex justify-between text-xs">
                      <span className="text-savanna/70">{businessLabels[b]}</span>
                      <span className="font-mono text-savanna">{byBusiness[b]}</span>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-savanna/10">
                      <div className="h-full rounded-full bg-gold transition-all" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl border border-savanna/10 bg-surface/50 p-5">
            <h2 className="font-display text-lg font-semibold text-savanna">Events by type</h2>
            <div className="mt-4 space-y-2">
              {Object.entries(byType).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([type, count]) => {
                const max = Math.max(...Object.values(byType), 1);
                const pct = (count / max) * 100;
                return (
                  <div key={type}>
                    <div className="flex justify-between text-xs">
                      <span className="text-savanna/70">{typeLabels[type] ?? type}</span>
                      <span className="font-mono text-savanna">{count}</span>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-savanna/10">
                      <div className="h-full rounded-full bg-forest transition-all" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
              {Object.keys(byType).length === 0 && <p className="text-xs text-stone">No events tracked yet.</p>}
            </div>
          </div>

          <div className="rounded-3xl border border-savanna/10 bg-surface/50 p-5">
            <h2 className="font-display text-lg font-semibold text-savanna">Conversion funnel</h2>
            <div className="mt-4 space-y-2">
              {[
                { label: 'Page views', value: funnel.views },
                { label: 'Intent (clicks)', value: funnel.clicks },
                { label: 'Conversions', value: funnel.conversions }
              ].map((step) => {
                const max = Math.max(funnel.views, 1);
                const pct = (step.value / max) * 100;
                return (
                  <div key={step.label} className="rounded-xl border border-savanna/10 p-3">
                    <div className="flex justify-between text-xs">
                      <span className="font-medium">{step.label}</span>
                      <span className="font-mono">{step.value}</span>
                    </div>
                    <div className="mt-2 h-3 overflow-hidden rounded-full bg-savanna/10">
                      <div className="h-full rounded-full bg-savanna transition-all" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl border border-savanna/10 bg-surface/50 p-5">
            <h2 className="font-display text-lg font-semibold text-savanna">Popular items & services</h2>
            {topServices.length === 0 ? (
              <p className="mt-4 text-xs text-stone">No service mentions yet.</p>
            ) : (
              <ul className="mt-4 space-y-2">
                {topServices.map(([name, count], i) => (
                  <li key={name} className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold/20 font-mono text-[10px] text-savanna">{i + 1}</span>
                    <span className="flex-1 text-sm">{name}</span>
                    <span className="font-mono text-xs text-stone">{count}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Insights */}
        <div className="mt-4 rounded-3xl border border-gold/30 bg-gold/5 p-5">
          <div className="flex items-center gap-2">
            <Calendar size={16} className="text-gold" />
            <h2 className="font-display text-lg font-semibold text-savanna">Insights</h2>
          </div>
          <ul className="mt-3 space-y-2 text-sm text-savanna/80">
            {insights.map((line, i) => (
              <li key={i} className="flex gap-2"><span className="text-gold">▸</span>{line}</li>
            ))}
          </ul>
        </div>

        {/* Recent events */}
        <div className="mt-4 rounded-3xl border border-savanna/10 bg-surface/50 p-5">
          <h2 className="font-display text-lg font-semibold text-savanna">Recent events</h2>
          {filtered.length === 0 ? (
            <p className="mt-3 text-xs text-stone">
              No events yet. Open <a href="/demos/salon" className="text-gold underline">Lilland Salon</a>, <a href="/demos/restaurant" className="text-gold underline">Lilland Butchery & Restaurant</a>, or <a href="/demos/cleaning" className="text-gold underline">Lilland Cleaning Co.</a> and interact to generate data.
            </p>
          ) : (
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-savanna/10 text-left text-stone">
                    <th className="py-2">Time</th>
                    <th className="py-2">Business</th>
                    <th className="py-2">Event</th>
                    <th className="py-2">Details</th>
                  </tr>
                </thead>
                <tbody>
                  {[...filtered].reverse().slice(0, 20).map((e) => (
                    <tr key={e.id} className="border-b border-savanna/5">
                      <td className="py-2 font-mono text-savanna/70">{new Date(e.ts).toLocaleTimeString()}</td>
                      <td className="py-2">{businessLabels[e.demo]}</td>
                      <td className="py-2">{typeLabels[e.type] ?? e.type}</td>
                      <td className="py-2 text-savanna/60">{e.meta ? JSON.stringify(e.meta) : '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

function Kpi({ icon: Icon, label, value, sub }: { icon: typeof TrendingUp; label: string; value: string; sub: string }) {
  return (
    <div className="rounded-3xl border border-savanna/10 bg-surface/50 p-5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-wider text-stone">{label}</span>
        <Icon size={16} className="text-gold" />
      </div>
      <p className="mt-3 font-display text-3xl text-savanna">{value}</p>
      <p className="mt-1 text-xs text-stone">{sub}</p>
    </div>
  );
}
