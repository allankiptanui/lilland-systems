'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

const options = ['new', 'confirmed', 'paid', 'completed', 'cancelled'];

export function StatusSelect({ id, value }: { id: string; value: string }) {
  const router = useRouter();
  const [v, setV] = useState(value);
  const [busy, setBusy] = useState(false);

  async function change(next: string) {
    const prev = v;
    setV(next); setBusy(true);
    const res = await fetch(`/api/admin/records/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: next })
    });
    setBusy(false);
    if (!res.ok) setV(prev); else router.refresh();
  }

  return (
    <select value={v} disabled={busy} onChange={(e) => change(e.target.value)} className="field !min-h-9 !py-1 !text-xs">
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}
