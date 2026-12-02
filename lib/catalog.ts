// Single source of truth for prices. The SERVER recomputes every order from this
// file, so a customer can never change a price in the browser.
export type MenuItem = {
  id: string; name: string; price: number; desc: string;
  category: 'butchery' | 'grill' | 'sides';
};

export const restaurantMenu: MenuItem[] = [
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

export function priceOrder(items: { id: string; qty: number }[], mode: 'pickup' | 'delivery') {
  const byId = new Map(restaurantMenu.map((m) => [m.id, m]));
  const lines = items.map((i) => {
    const m = byId.get(i.id);
    if (!m) throw new Error('unknown_item');
    return { id: m.id, name: m.name, price: m.price, qty: i.qty };
  });
  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const deliveryFee = mode === 'delivery' && subtotal > 0 && subtotal < 2000 ? 150 : 0;
  return { lines, subtotal, deliveryFee, total: subtotal + deliveryFee };
}
