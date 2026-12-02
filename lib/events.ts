export type DemoSlug = 'salon' | 'restaurant' | 'cleaning';

export type EventType =
  | 'view'
  | 'service_view'
  | 'add_to_cart'
  | 'order'
  | 'book_click'
  | 'booking'
  | 'quote_click'
  | 'quote'
  | 'reservation'
  | 'chat_open'
  | 'chat_message';

export type DemoEvent = {
  id: string;
  demo: DemoSlug;
  type: EventType;
  meta?: Record<string, string | number>;
  ts: number;
};

const KEY = 'lilland:events';

function read(): DemoEvent[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as DemoEvent[]) : [];
  } catch { return []; }
}

function write(list: DemoEvent[]) {
  if (typeof window === 'undefined') return;
  try { localStorage.setItem(KEY, JSON.stringify(list.slice(-3000))); } catch {}
}

export function track(input: Omit<DemoEvent, 'id' | 'ts'>) {
  const list = read();
  list.push({ ...input, id: Math.random().toString(36).slice(2, 10), ts: Date.now() });
  write(list);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('lilland:event'));
  }
}

export function getAllEvents(): DemoEvent[] { return read(); }

export function clearEvents() {
  if (typeof window === 'undefined') return;
  try { localStorage.removeItem(KEY); } catch {}
}

// Saves a booking / quote / reservation to the database (visible in /admin).
// Customer details are no longer kept in localStorage.
export function saveRecord(kind: string, record: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  fetch('/api/records', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ kind, data: record }),
    keepalive: true
  }).catch(() => {});
}
