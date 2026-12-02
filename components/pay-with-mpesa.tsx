'use client';
import { useEffect, useRef, useState } from 'react';
import { Check, Loader2, Smartphone, X } from 'lucide-react';

type Phase = 'idle' | 'sending' | 'waiting' | 'success' | 'failed' | 'cancelled' | 'timeout';

const ERRORS: Record<string, string> = {
  bad_phone: 'That phone number does not look right. Use 07XX XXX XXX.',
  mpesa_not_configured: 'M-Pesa is not set up on the server yet (missing env keys).',
  already_paid: 'This order is already paid.',
  stk_failed: 'Could not send the M-Pesa prompt. Please try again.'
};

export function PayWithMpesa({
  recordId, total, defaultPhone, onPaid, onSkip
}: {
  recordId: string; total: number; defaultPhone: string;
  onPaid: (receipt: string | null) => void; onSkip: () => void;
}) {
  const [phone, setPhone] = useState(defaultPhone);
  const [phase, setPhase] = useState<Phase>('idle');
  const [msg, setMsg] = useState('');
  const [receipt, setReceipt] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);

  async function pay() {
    setMsg(''); setPhase('sending');
    const res = await fetch('/api/payments/stk', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ recordId, phone })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.paymentId) {
      setPhase('failed'); setMsg(ERRORS[data.error] ?? 'Payment could not start.');
      return;
    }
    setPhase('waiting');
    const started = Date.now();
    timer.current = setInterval(async () => {
      const r = await fetch(`/api/payments/${data.paymentId}`, { cache: 'no-store' });
      const s = await r.json().catch(() => null);
      if (s?.status && s.status !== 'pending') {
        if (timer.current) clearInterval(timer.current);
        setReceipt(s.receipt ?? null);
        if (s.status === 'success') { setPhase('success'); onPaid(s.receipt ?? null); }
        else if (s.status === 'cancelled') { setPhase('cancelled'); setMsg('You cancelled the prompt.'); }
        else { setPhase('failed'); setMsg(s.message || 'Payment failed.'); }
      } else if (Date.now() - started > 100_000) {
        if (timer.current) clearInterval(timer.current);
        setPhase('timeout');
      }
    }, 3000);
  }

  if (phase === 'success') {
    return (
      <div className="p-6 text-center">
        <Check size={40} className="mx-auto text-forest" />
        <h3 className="mt-3 font-display text-2xl">Payment received.</h3>
        <p className="mt-2 text-sm text-ink/70">KES {total.toLocaleString()} paid{receipt ? ` · ${receipt}` : ''}</p>
      </div>
    );
  }

  const busy = phase === 'sending' || phase === 'waiting';
  return (
    <div className="p-4">
      <p className="font-display text-xl">Pay with M-Pesa</p>
      <p className="mt-1 text-sm text-ink/70">Total: <strong>KES {total.toLocaleString()}</strong></p>

      <label className="mt-4 block text-xs text-ink/60">M-Pesa phone number</label>
      <input value={phone} onChange={(e) => setPhone(e.target.value)} disabled={busy}
        inputMode="tel" placeholder="0712 345 678" className="mt-1 min-h-11 w-full rounded-xl border px-3 text-sm" />

      {phase === 'waiting' && (
        <p className="mt-3 flex items-center gap-2 text-sm"><Loader2 size={16} className="animate-spin" />
          Check your phone and enter your M-Pesa PIN…</p>
      )}
      {msg && <p role="alert" className="mt-3 text-sm text-brand">{msg}</p>}
      {phase === 'timeout' && <p className="mt-3 text-sm">No confirmation yet. If money left your account, it will show in Admin → Payments shortly.</p>}

      <button onClick={pay} disabled={busy || !phone}
        className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-ink text-sm font-medium text-paper hover:bg-brand disabled:opacity-40">
        <Smartphone size={16} /> {phase === 'sending' ? 'Sending…' : phase === 'idle' ? `Pay KES ${total.toLocaleString()}` : 'Try again'}
      </button>
      <button onClick={onSkip} disabled={busy} className="mt-2 inline-flex min-h-10 w-full items-center justify-center gap-1 text-xs text-ink/60 hover:text-ink">
        <X size={12} /> Pay later (cash on pickup/delivery)
      </button>
    </div>
  );
}
