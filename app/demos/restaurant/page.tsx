'use client';
import { useEffect, useMemo, useState } from 'react';
import { ShoppingBag, X, Plus, Minus, MapPin, Clock, Phone, Flame, Beef, Check, Utensils } from 'lucide-react';
import { ChatWidget } from '@/components/chat-widget';
import { businessConfigs } from '@/lib/demo-config';
import { track, saveRecord } from '@/lib/events';

const cfg = businessConfigs.restaurant;

type MenuItem = { id: string; name: string; price: number; desc: string; category: 'butchery' | 'grill' | 'sides' };

const menu: MenuItem[] = [
  { id: 'beef', name: 'Beef (per kg)', price: 650, desc: 'Fresh, locally sourced, cut to order.', category: 'butchery' },
  { id: 'goat', name: 'Goat (per kg)', price: 700, desc: 'Tender goat meat, cut fresh daily.', category: 'butchery' },
  { id: 'chicken', name: 'Whole Chicken', price: 550, desc: 'Farm-fresh, cleaned and ready.', category: 'butchery' },
  { id: 'nyama', name: 'Nyama Choma (per kg)', price: 1200, desc: 'Slow-grilled goat or beef, kachumbari on the side.', category: 'grill' },
  { id: 'platter', name: 'Grilled Beef Platter', price: 950, desc: 'Served with ugali and greens.', category: 'grill' },
  { id: 'wings', name: 'Chicken Wings (6pc)', price: 650, desc: 'Marinated, grilled, served hot.', category: 'grill' },
  { id: 'ugali', name: 'Ugali', price: 100, desc: 'Freshly made.', category: 'sides' },
  { id: 'kachumbari', name: 'Kachumbari', price: 150, desc: 'Tomato, onion, coriander.', category: 'sides' },
  { id: 'soda', name: 'Soda (300ml)', price: 100, desc: 'Cold.', category: 'sides' }
];

const tabs = [
  { key: 'butchery', label: 'Fresh Butchery', icon: Beef, desc: 'Cut to order by the kilo.' },
  { key: 'grill', label: 'Grill & Roasts', icon: Flame, desc: 'Hot off the fire, served at the table.' },
  { key: 'sides', label: 'Sides & Drinks', icon: Utensils, desc: 'The supporting cast.' }
] as const;

type CartLine = { item: MenuItem; qty: number };

export default function RestaurantPage() {
  const [tab, setTab] = useState<'butchery' | 'grill' | 'sides'>('butchery');
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [mode, setMode] = useState<'pickup' | 'delivery'>('pickup');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [done, setDone] = useState(false);
  const [resDone, setResDone] = useState(false);

  useEffect(() => { track({ demo: 'restaurant', type: 'view', meta: { page: 'home' } }); }, []);

  const subtotal = useMemo(() => cart.reduce((s, l) => s + l.item.price * l.qty, 0), [cart]);
  const deliveryFee = mode === 'delivery' && subtotal < 2000 && subtotal > 0 ? 150 : 0;
  const total = subtotal + deliveryFee;
  const cartCount = cart.reduce((s, l) => s + l.qty, 0);

  function add(item: MenuItem) {
    setCart((c) => {
      const existing = c.find((l) => l.item.id === item.id);
      if (existing) return c.map((l) => l.item.id === item.id ? { ...l, qty: l.qty + 1 } : l);
      return [...c, { item, qty: 1 }];
    });
    track({ demo: 'restaurant', type: 'add_to_cart', meta: { item: item.name, price: item.price } });
  }
  function changeQty(id: string, delta: number) {
    setCart((c) => c.map((l) => l.item.id === id ? { ...l, qty: Math.max(0, l.qty + delta) } : l).filter((l) => l.qty > 0));
  }
  function submitOrder(e: React.FormEvent) {
    e.preventDefault();
    if (!name || !phone || (mode === 'delivery' && !address)) return;
    saveRecord('restaurant:orders', { items: cart, mode, subtotal, deliveryFee, total, name, phone, address });
    track({ demo: 'restaurant', type: 'order', meta: { total, items: cart.length, mode } });
    setDone(true);
    setCartOpen(false);
  }
  function submitReservation(e: React.FormEvent) {
    e.preventDefault();
    track({ demo: 'restaurant', type: 'reservation' });
    setResDone(true);
  }
  function resetAll() {
    setCart([]); setDone(false); setName(''); setPhone(''); setAddress(''); setMode('pickup');
  }

  return (
    <main className="bg-bone pb-24">
      <section className="border-b border-[#7C2D12]/15 bg-[#2A1710] text-[#F4E6DC]">
        <div className="mx-auto grid max-w-content gap-8 px-5 py-12 sm:px-6 md:grid-cols-12 md:py-20">
          <div className="md:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#E8B34A]">Lilland Butchery & Restaurant</p>
            <h1 className="mt-4 font-display text-display-lg sm:text-display-xl">
              Fresh cuts by the kilo. <em className="italic text-[#E8B34A]">Hot grills by the plate.</em>
            </h1>
            <p className="mt-4 max-w-lg text-base text-[#F4E6DC]/70 sm:text-lg">
              Two businesses, one address. Order fresh meat for home, or reserve a table for nyama choma.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <button onClick={() => setCartOpen(true)} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#E8B34A] px-5 py-3 text-sm font-medium text-[#2A1710] hover:bg-[#F4E6DC]">
                <ShoppingBag size={16} /> Order now {cartCount > 0 && <span className="rounded-full bg-[#2A1710] px-1.5 text-[10px] text-[#E8B34A]">{cartCount}</span>}
              </button>
              <a href="#reserve" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#F4E6DC]/30 px-5 py-3 text-sm font-medium hover:border-[#E8B34A] hover:text-[#E8B34A]">
                Reserve a table
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#F4E6DC]/70">
              <span className="inline-flex items-center gap-1.5"><MapPin size={14} /> {cfg.address}</span>
              <span className="inline-flex items-center gap-1.5"><Clock size={14} /> {cfg.hours}</span>
              <span className="inline-flex items-center gap-1.5"><Phone size={14} /> {cfg.phone}</span>
            </div>
          </div>
          <div className="md:col-span-5">
            <div className="grid grid-cols-2 gap-3">
              <div className="flex aspect-square flex-col justify-between rounded-2xl bg-[#7C2D12] p-4">
                <Beef size={22} className="text-[#F4E6DC]/70" />
                <div>
                  <p className="font-display text-lg">Butchery</p>
                  <p className="text-[10px] uppercase tracking-widest text-[#F4E6DC]/60">fresh daily</p>
                </div>
              </div>
              <div className="flex aspect-square flex-col justify-between rounded-2xl bg-[#E8B34A] p-4 text-[#2A1710]">
                <Flame size={22} />
                <div>
                  <p className="font-display text-lg">Kitchen</p>
                  <p className="text-[10px] uppercase tracking-widest opacity-60">grilled to order</p>
                </div>
              </div>
              <div className="col-span-2 flex items-center justify-between rounded-2xl border border-[#F4E6DC]/15 p-4">
                <p className="text-sm">Free delivery over KES 2,000</p>
                <span className="rounded-full bg-[#E8B34A] px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[#2A1710]">offer</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-content px-5 py-12 sm:px-6 md:py-16">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-3xl text-[#2A1710] sm:text-4xl">The menu.</h2>
          <div className="inline-flex rounded-full border border-[#2A1710]/15 p-1">
            {tabs.map((t) => {
              const Icon = t.icon;
              const active = tab === t.key;
              return (
                <button
                  key={t.key}
                  onClick={() => setTab(t.key)}
                  className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition ${active ? 'bg-[#2A1710] text-[#F4E6DC]' : 'text-[#2A1710]/60 hover:text-[#2A1710]'}`}
                >
                  <Icon size={14} /> {t.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {menu.filter((m) => m.category === tab).map((item) => (
            <div key={item.id} className="rounded-2xl border border-[#2A1710]/15 bg-white/60 p-5 transition hover:-translate-y-0.5 hover:border-[#7C2D12]/40">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-lg font-semibold text-[#2A1710]">{item.name}</h3>
                <span className="whitespace-nowrap font-mono text-sm text-[#7C2D12]">KES {item.price.toLocaleString()}</span>
              </div>
              <p className="mt-1 text-sm text-[#2A1710]/60">{item.desc}</p>
              <button onClick={() => add(item)} className="mt-4 inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-full bg-[#2A1710] text-xs font-medium text-[#F4E6DC] hover:bg-[#7C2D12]">
                <Plus size={14} /> Add to order
              </button>
            </div>
          ))}
        </div>
      </section>

      <section id="reserve" className="scroll-mt-20 border-t border-[#2A1710]/10 bg-[#F4E6DC]/50">
        <div className="mx-auto grid max-w-content gap-10 px-5 py-14 sm:px-6 md:grid-cols-12 md:py-20">
          <div className="md:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7C2D12]">Reservations</p>
            <h2 className="mt-2 font-display text-3xl text-[#2A1710] sm:text-4xl">Reserve a table.</h2>
            <p className="mt-3 text-sm text-[#2A1710]/70">Book a table for nyama choma, family dinners, or a quick grill at lunch.</p>
            <div className="mt-6 space-y-2 text-sm text-[#2A1710]/70">
              <p className="inline-flex items-center gap-2"><Phone size={14} /> {cfg.phone}</p>
              <p className="inline-flex items-center gap-2"><MapPin size={14} /> {cfg.address}</p>
            </div>
          </div>
          <div className="md:col-span-7">
            <div className="rounded-3xl border border-[#2A1710]/15 bg-white/70 p-5 sm:p-7">
              {resDone ? (
                <div className="text-center">
                  <Check size={32} className="mx-auto text-[#7C2D12]" />
                  <h3 className="mt-3 font-display text-2xl">Reservation received.</h3>
                  <p className="mt-2 text-sm text-[#2A1710]/70">We&apos;ll confirm by WhatsApp shortly.</p>
                  <p className="mt-1 text-xs text-[#2A1710]/50">Demo — no real table booked.</p>
                  <button onClick={() => setResDone(false)} className="mt-6 rounded-full border border-[#2A1710]/20 px-5 py-2.5 text-sm hover:bg-[#2A1710] hover:text-[#F4E6DC]">Another</button>
                </div>
              ) : (
                <form onSubmit={submitReservation} className="grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.22em] text-[#2A1710]/60">Name</label>
                    <input required className="min-h-11 w-full rounded-xl border border-[#2A1710]/15 bg-white px-3 text-sm focus:border-[#7C2D12] focus:outline-none" />
                  </div>
                  <div>
                    <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.22em] text-[#2A1710]/60">Phone</label>
                    <input required className="min-h-11 w-full rounded-xl border border-[#2A1710]/15 bg-white px-3 text-sm focus:border-[#7C2D12] focus:outline-none" />
                  </div>
                  <div>
                    <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.22em] text-[#2A1710]/60">Guests</label>
                    <select required className="min-h-11 w-full rounded-xl border border-[#2A1710]/15 bg-white px-3 text-sm focus:border-[#7C2D12] focus:outline-none">
                      {[1,2,3,4,5,6,8,10].map(n => <option key={n}>{n}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.22em] text-[#2A1710]/60">Date</label>
                    <input type="date" required className="min-h-11 w-full rounded-xl border border-[#2A1710]/15 bg-white px-3 text-sm focus:border-[#7C2D12] focus:outline-none" />
                  </div>
                  <div>
                    <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.22em] text-[#2A1710]/60">Time</label>
                    <select required className="min-h-11 w-full rounded-xl border border-[#2A1710]/15 bg-white px-3 text-sm focus:border-[#7C2D12] focus:outline-none">
                      {['12:00','13:00','18:00','19:00','20:00','21:00'].map(t => <option key={t}>{t}</option>)}
                    </select>
                  </div>
                  <button type="submit" className="min-h-12 rounded-full bg-[#2A1710] text-sm font-medium text-[#F4E6DC] hover:bg-[#7C2D12] sm:col-span-2">Confirm reservation</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Cart drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog">
          <div className="absolute inset-0 bg-black/40" onClick={() => setCartOpen(false)} />
          <div className="relative flex h-full w-full max-w-md flex-col bg-bone shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#2A1710]/10 p-4">
              <p className="font-display text-xl text-[#2A1710]">Your order</p>
              <button onClick={() => setCartOpen(false)} aria-label="Close cart" className="rounded-full p-2 hover:bg-black/5"><X size={18} /></button>
            </div>
            {done ? (
              <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
                <Check size={40} className="text-[#2A1710]" />
                <h3 className="mt-3 font-display text-2xl">Order received.</h3>
                <p className="mt-2 text-sm text-[#2A1710]/70">We&apos;ll call to confirm. Total: KES {total.toLocaleString()}</p>
                <p className="mt-1 text-xs text-[#2A1710]/50">Demo order — no real order placed.</p>
                <button onClick={resetAll} className="mt-6 rounded-full bg-[#2A1710] px-6 py-2.5 text-sm text-[#F4E6DC] hover:bg-[#7C2D12]">Start new order</button>
              </div>
            ) : (
              <form onSubmit={submitOrder} className="flex flex-1 flex-col overflow-hidden">
                <div className="flex-1 overflow-y-auto p-4">
                  {cart.length === 0 ? (
                    <p className="text-center text-sm text-stone">Your cart is empty. Add items from the menu.</p>
                  ) : (
                    <div className="space-y-3">
                      {cart.map((line) => (
                        <div key={line.item.id} className="flex items-center gap-3 rounded-2xl border border-[#2A1710]/10 p-3">
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-[#2A1710]">{line.item.name}</p>
                            <p className="text-xs text-[#2A1710]/60">KES {line.item.price.toLocaleString()}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button type="button" onClick={() => changeQty(line.item.id, -1)} className="flex h-8 w-8 items-center justify-center rounded-full border border-[#2A1710]/15"><Minus size={12} /></button>
                            <span className="w-5 text-center text-sm">{line.qty}</span>
                            <button type="button" onClick={() => changeQty(line.item.id, 1)} className="flex h-8 w-8 items-center justify-center rounded-full border border-[#2A1710]/15"><Plus size={12} /></button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="border-t border-[#2A1710]/10 p-4" style={{ paddingBottom: 'calc(1rem + env(safe-area-inset-bottom))' }}>
                  <div className="mb-3 grid grid-cols-2 gap-2">
                    {(['pickup', 'delivery'] as const).map((m) => (
                      <button key={m} type="button" onClick={() => setMode(m)} className={`min-h-10 rounded-full border text-xs font-medium capitalize ${mode === m ? 'border-[#2A1710] bg-[#2A1710] text-[#F4E6DC]' : 'border-[#2A1710]/15'}`}>
                        {m}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-3">
                    <input required placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} className="min-h-11 w-full rounded-xl border border-[#2A1710]/15 bg-white px-3 text-sm focus:border-[#7C2D12] focus:outline-none" />
                    <input required placeholder="Phone (M-Pesa number)" value={phone} onChange={(e) => setPhone(e.target.value)} className="min-h-11 w-full rounded-xl border border-[#2A1710]/15 bg-white px-3 text-sm focus:border-[#7C2D12] focus:outline-none" />
                    {mode === 'delivery' && (
                      <input required placeholder="Delivery address" value={address} onChange={(e) => setAddress(e.target.value)} className="min-h-11 w-full rounded-xl border border-[#2A1710]/15 bg-white px-3 text-sm focus:border-[#7C2D12] focus:outline-none" />
                    )}
                  </div>

                  <dl className="mt-4 space-y-1 text-sm">
                    <div className="flex justify-between"><dt className="text-[#2A1710]/60">Subtotal</dt><dd>KES {subtotal.toLocaleString()}</dd></div>
                    {deliveryFee > 0 && <div className="flex justify-between"><dt className="text-[#2A1710]/60">Delivery</dt><dd>KES {deliveryFee}</dd></div>}
                    <div className="flex justify-between border-t border-[#2A1710]/10 pt-1 font-medium"><dt>Total</dt><dd>KES {total.toLocaleString()}</dd></div>
                  </dl>

                  <button type="submit" disabled={cart.length === 0} className="mt-3 min-h-12 w-full rounded-full bg-[#2A1710] text-sm font-medium text-[#F4E6DC] hover:bg-[#7C2D12] disabled:opacity-40">
                    Place demo order
                  </button>
                  <p className="mt-2 text-center text-[10px] text-stone">Demo — no real payment collected.</p>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {cartCount > 0 && !cartOpen && (
        <button
          onClick={() => setCartOpen(true)}
          className="fixed bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#2A1710] px-5 py-3 text-sm font-medium text-[#F4E6DC] shadow-xl"
          style={{ paddingBottom: 'calc(0.75rem + env(safe-area-inset-bottom))' }}
        >
          <ShoppingBag size={16} /> {cartCount} item{cartCount !== 1 ? 's' : ''} · KES {subtotal.toLocaleString()}
        </button>
      )}

      <ChatWidget />
    </main>
  );
}
