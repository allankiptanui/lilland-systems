'use client';
import { useEffect, useMemo, useState } from 'react';
import { ShoppingBag, X, Plus, Minus, MapPin, Clock, Phone, Flame, Beef, Check, Utensils } from 'lucide-react';
import { ChatWidget } from '@/components/chat-widget';
import { PayWithMpesa } from '@/components/pay-with-mpesa';
import { businessConfigs } from '@/lib/demo-config';
import { restaurantMenu as menu, priceOrder, type MenuItem } from '@/lib/catalog';
import { track, saveRecord } from '@/lib/events';

const cfg = businessConfigs.restaurant;

const tabs = [
  { key: 'butchery', label: 'Fresh Butchery', icon: Beef },
  { key: 'grill', label: 'Grill & Roasts', icon: Flame },
  { key: 'sides', label: 'Sides & Drinks', icon: Utensils }
] as const;

type CartLine = { item: MenuItem; qty: number };
type Step = 'cart' | 'pay' | 'done';

export default function RestaurantPage() {
  const [tab, setTab] = useState<'butchery' | 'grill' | 'sides'>('butchery');
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [mode, setMode] = useState<'pickup' | 'delivery'>('pickup');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [step, setStep] = useState<Step>('cart');
  const [paid, setPaid] = useState(false);
  const [recordId, setRecordId] = useState('');
  const [serverTotal, setServerTotal] = useState(0);
  const [placing, setPlacing] = useState(false);
  const [err, setErr] = useState('');
  const [resDone, setResDone] = useState(false);

  useEffect(() => { track({ demo: 'restaurant', type: 'view', meta: { page: 'home' } }); }, []);

  const { subtotal, deliveryFee, total } = useMemo(() => {
    try { return priceOrder(cart.map((l) => ({ id: l.item.id, qty: l.qty })), mode); }
    catch { return { subtotal: 0, deliveryFee: 0, total: 0 }; }
  }, [cart, mode]);
  const cartCount = cart.reduce((s, l) => s + l.qty, 0);

  function add(item: MenuItem) {
    setCart((c) => {
      const ex = c.find((l) => l.item.id === item.id);
      if (ex) return c.map((l) => (l.item.id === item.id ? { ...l, qty: l.qty + 1 } : l));
      return [...c, { item, qty: 1 }];
    });
    track({ demo: 'restaurant', type: 'add_to_cart', meta: { item: item.name, price: item.price } });
  }
  function changeQty(id: string, delta: number) {
    setCart((c) => c.map((l) => (l.item.id === id ? { ...l, qty: Math.max(0, l.qty + delta) } : l)).filter((l) => l.qty > 0));
  }

  async function submitOrder(e: React.FormEvent) {
    e.preventDefault();
    if (!name || !phone || (mode === 'delivery' && !address)) return;
    setErr(''); setPlacing(true);
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: cart.map((l) => ({ id: l.item.id, qty: l.qty })), mode, name, phone, address })
    });
    const data = await res.json().catch(() => ({}));
    setPlacing(false);
    if (!res.ok) { setErr(res.status === 401 ? 'Please sign in again.' : 'Could not place the order. Try again.'); return; }
    setRecordId(data.recordId);
    setServerTotal(data.total);
    track({ demo: 'restaurant', type: 'order', meta: { total: data.total, items: cart.length, mode } });
    setStep('pay');
  }

  function submitReservation(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    saveRecord('restaurant:reservations', Object.fromEntries(f.entries()));
    track({ demo: 'restaurant', type: 'reservation' });
    setResDone(true);
  }
  function resetAll() {
    setCart([]); setStep('cart'); setPaid(false); setName(''); setPhone(''); setAddress(''); setMode('pickup'); setRecordId('');
  }

  const label = 'mb-1 block font-mono text-[10px] uppercase tracking-[0.22em] text-ink/60';

  return (
    <main className="bg-paper pb-24 text-ink">
      <section className="border-b border-brand/15 bg-ink text-paper">
        <div className="mx-auto grid max-w-content gap-8 px-5 py-12 sm:px-6 md:grid-cols-12 md:py-20">
          <div className="md:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-spark">Lilland Butchery &amp; Restaurant</p>
            <h1 className="mt-4 font-display text-display-lg sm:text-display-xl">
              Fresh cuts by the kilo. <em className="italic text-spark">Hot grills by the plate.</em>
            </h1>
            <p className="mt-4 max-w-lg text-base text-paper/70 sm:text-lg">
              Two businesses, one address. Order fresh meat for home, or reserve a table for nyama choma.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <button onClick={() => setCartOpen(true)} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-spark px-5 py-3 text-sm font-medium text-ink hover:bg-paper">
                <ShoppingBag size={16} /> Order now {cartCount > 0 && <span className="rounded-full bg-ink px-1.5 text-[10px] text-spark">{cartCount}</span>}
              </button>
              <a href="#reserve" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-paper/30 px-5 py-3 text-sm font-medium hover:border-spark hover:text-spark">
                Reserve a table
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-paper/70">
              <span className="inline-flex items-center gap-1.5"><MapPin size={14} /> {cfg.address}</span>
              <span className="inline-flex items-center gap-1.5"><Clock size={14} /> {cfg.hours}</span>
              <span className="inline-flex items-center gap-1.5"><Phone size={14} /> {cfg.phone}</span>
            </div>
          </div>
          <div className="md:col-span-5">
            <div className="grid grid-cols-2 gap-3">
              <div className="flex aspect-square flex-col justify-between rounded-2xl bg-brand p-4 text-white">
                <Beef size={22} className="opacity-70" />
                <div>
                  <p className="font-display text-lg">Butchery</p>
                  <p className="text-[10px] uppercase tracking-widest opacity-70">fresh daily</p>
                </div>
              </div>
              <div className="flex aspect-square flex-col justify-between rounded-2xl bg-spark p-4 text-ink">
                <Flame size={22} />
                <div>
                  <p className="font-display text-lg">Kitchen</p>
                  <p className="text-[10px] uppercase tracking-widest opacity-60">grilled to order</p>
                </div>
              </div>
              <div className="col-span-2 flex items-center justify-between rounded-2xl border border-paper/15 p-4">
                <p className="text-sm">Free delivery over KES 2,000</p>
                <span className="rounded-full bg-spark px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-ink">offer</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-content px-5 py-12 sm:px-6 md:py-16">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-3xl sm:text-4xl">The menu.</h2>
          <div className="inline-flex rounded-full border border-ink/15 p-1">
            {tabs.map((t) => {
              const Icon = t.icon;
              const active = tab === t.key;
              return (
                <button key={t.key} onClick={() => setTab(t.key)}
                  className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition ${active ? 'bg-ink text-paper' : 'text-ink/60 hover:text-ink'}`}>
                  <Icon size={14} /> {t.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {menu.filter((m) => m.category === tab).map((item) => (
            <div key={item.id} className="rounded-2xl border border-ink/15 bg-surface/60 p-5 transition hover:-translate-y-0.5 hover:border-brand/40">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-lg font-semibold">{item.name}</h3>
                <span className="whitespace-nowrap font-mono text-sm text-brand">KES {item.price.toLocaleString()}</span>
              </div>
              <p className="mt-1 text-sm text-ink/60">{item.desc}</p>
              <button onClick={() => add(item)} className="mt-4 inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-full bg-ink text-xs font-medium text-paper hover:bg-brand hover:text-white">
                <Plus size={14} /> Add to order
              </button>
            </div>
          ))}
        </div>
      </section>

      <section id="reserve" className="scroll-mt-20 border-t border-ink/10 bg-surface/40">
        <div className="mx-auto grid max-w-content gap-10 px-5 py-14 sm:px-6 md:grid-cols-12 md:py-20">
          <div className="md:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand">Reservations</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl">Reserve a table.</h2>
            <p className="mt-3 text-sm text-ink/70">Book a table for nyama choma, family dinners, or a quick grill at lunch.</p>
            <div className="mt-6 space-y-2 text-sm text-ink/70">
              <p className="inline-flex items-center gap-2"><Phone size={14} /> {cfg.phone}</p>
              <p className="inline-flex items-center gap-2"><MapPin size={14} /> {cfg.address}</p>
            </div>
          </div>
          <div className="md:col-span-7">
            <div className="rounded-3xl border border-ink/15 bg-surface/70 p-5 sm:p-7">
              {resDone ? (
                <div className="text-center">
                  <Check size={32} className="mx-auto text-brand" />
                  <h3 className="mt-3 font-display text-2xl">Reservation received.</h3>
                  <p className="mt-2 text-sm text-ink/70">We&apos;ll confirm by WhatsApp shortly.</p>
                  <button onClick={() => setResDone(false)} className="mt-6 rounded-full border border-ink/20 px-5 py-2.5 text-sm hover:bg-ink hover:text-paper">Another</button>
                </div>
              ) : (
                <form onSubmit={submitReservation} className="grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2"><label className={label}>Name</label><input name="name" required className="min-h-11 w-full rounded-xl border px-3 text-sm" /></div>
                  <div><label className={label}>Phone</label><input name="phone" required className="min-h-11 w-full rounded-xl border px-3 text-sm" /></div>
                  <div><label className={label}>Guests</label>
                    <select name="guests" required className="min-h-11 w-full rounded-xl border px-3 text-sm">{[1,2,3,4,5,6,8,10].map((n) => <option key={n}>{n}</option>)}</select></div>
                  <div><label className={label}>Date</label><input name="date" type="date" required className="min-h-11 w-full rounded-xl border px-3 text-sm" /></div>
                  <div><label className={label}>Time</label>
                    <select name="time" required className="min-h-11 w-full rounded-xl border px-3 text-sm">{['12:00','13:00','18:00','19:00','20:00','21:00'].map((t) => <option key={t}>{t}</option>)}</select></div>
                  <button type="submit" className="min-h-12 rounded-full bg-ink text-sm font-medium text-paper hover:bg-brand hover:text-white sm:col-span-2">Confirm reservation</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog">
          <div className="absolute inset-0 bg-black/40" onClick={() => step !== 'pay' && setCartOpen(false)} />
          <div className="relative flex h-full w-full max-w-md flex-col bg-paper text-ink shadow-2xl">
            <div className="flex items-center justify-between border-b border-ink/10 p-4">
              <p className="font-display text-xl">{step === 'cart' ? 'Your order' : 'Payment'}</p>
              <button onClick={() => setCartOpen(false)} aria-label="Close cart" className="rounded-full p-2 hover:bg-ink/5"><X size={18} /></button>
            </div>

            {step === 'done' && (
              <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
                <Check size={40} />
                <h3 className="mt-3 font-display text-2xl">Order received.</h3>
                <p className="mt-2 text-sm text-ink/70">{paid ? 'Paid by M-Pesa. ' : 'Pay on pickup/delivery. '}Total: KES {serverTotal.toLocaleString()}</p>
                <button onClick={() => { resetAll(); setCartOpen(false); }} className="mt-6 rounded-full bg-ink px-6 py-2.5 text-sm text-paper hover:bg-brand hover:text-white">Start new order</button>
              </div>
            )}

            {step === 'pay' && (
              <div className="flex-1 overflow-y-auto">
                <PayWithMpesa recordId={recordId} total={serverTotal} defaultPhone={phone}
                  onPaid={() => { setPaid(true); setTimeout(() => setStep('done'), 1500); }}
                  onSkip={() => setStep('done')} />
              </div>
            )}

            {step === 'cart' && (
              <form onSubmit={submitOrder} className="flex flex-1 flex-col overflow-hidden">
                <div className="flex-1 overflow-y-auto p-4">
                  {cart.length === 0 ? (
                    <p className="text-center text-sm text-stone">Your cart is empty. Add items from the menu.</p>
                  ) : (
                    <div className="space-y-3">
                      {cart.map((line) => (
                        <div key={line.item.id} className="flex items-center gap-3 rounded-2xl border border-ink/10 p-3">
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium">{line.item.name}</p>
                            <p className="text-xs text-ink/60">KES {line.item.price.toLocaleString()}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button type="button" aria-label="Less" onClick={() => changeQty(line.item.id, -1)} className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/15"><Minus size={12} /></button>
                            <span className="w-5 text-center text-sm">{line.qty}</span>
                            <button type="button" aria-label="More" onClick={() => changeQty(line.item.id, 1)} className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/15"><Plus size={12} /></button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="border-t border-ink/10 p-4" style={{ paddingBottom: 'calc(1rem + env(safe-area-inset-bottom))' }}>
                  <div className="mb-3 grid grid-cols-2 gap-2">
                    {(['pickup', 'delivery'] as const).map((m) => (
                      <button key={m} type="button" onClick={() => setMode(m)} className={`min-h-10 rounded-full border text-xs font-medium capitalize ${mode === m ? 'border-ink bg-ink text-paper' : 'border-ink/15'}`}>{m}</button>
                    ))}
                  </div>
                  <div className="space-y-3">
                    <input required placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} className="min-h-11 w-full rounded-xl border px-3 text-sm" />
                    <input required placeholder="Phone (M-Pesa number)" value={phone} onChange={(e) => setPhone(e.target.value)} className="min-h-11 w-full rounded-xl border px-3 text-sm" />
                    {mode === 'delivery' && (
                      <input required placeholder="Delivery address" value={address} onChange={(e) => setAddress(e.target.value)} className="min-h-11 w-full rounded-xl border px-3 text-sm" />
                    )}
                  </div>
                  <dl className="mt-4 space-y-1 text-sm">
                    <div className="flex justify-between"><dt className="text-ink/60">Subtotal</dt><dd>KES {subtotal.toLocaleString()}</dd></div>
                    {deliveryFee > 0 && <div className="flex justify-between"><dt className="text-ink/60">Delivery</dt><dd>KES {deliveryFee}</dd></div>}
                    <div className="flex justify-between border-t border-ink/10 pt-1 font-medium"><dt>Total</dt><dd>KES {total.toLocaleString()}</dd></div>
                  </dl>
                  {err && <p role="alert" className="mt-2 text-sm text-brand">{err}</p>}
                  <button type="submit" disabled={cart.length === 0 || placing} className="mt-3 min-h-12 w-full rounded-full bg-ink text-sm font-medium text-paper hover:bg-brand hover:text-white disabled:opacity-40">
                    {placing ? 'Placing order…' : 'Continue to payment'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {cartCount > 0 && !cartOpen && (
        <button onClick={() => setCartOpen(true)}
          className="fixed bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper shadow-xl"
          style={{ paddingBottom: 'calc(0.75rem + env(safe-area-inset-bottom))' }}>
          <ShoppingBag size={16} /> {cartCount} item{cartCount !== 1 ? 's' : ''} · KES {subtotal.toLocaleString()}
        </button>
      )}

      <ChatWidget />
    </main>
  );
}
