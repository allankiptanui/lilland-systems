// M-Pesa Daraja STK Push (M-Pesa Express). Server-side only.
const base = () =>
  process.env.MPESA_ENV === 'production' ? 'https://api.safaricom.co.ke' : 'https://sandbox.safaricom.co.ke';

let cached: { token: string; exp: number } | null = null;

// 0712345678 | 0112345678 | +254712345678 | 254712345678  ->  254712345678
export function normalizePhone(input: string): string | null {
  const m = input.replace(/[\s\-()]/g, '').match(/^(?:\+?254|0)?([17]\d{8})$/);
  return m ? `254${m[1]}` : null;
}

// YYYYMMDDHHmmss in East Africa Time
export function timestamp(d = new Date()): string {
  return new Date(d.getTime() + 3 * 3600 * 1000).toISOString().replace(/\D/g, '').slice(0, 14);
}

export function stkPassword(shortcode: string, passkey: string, ts: string): string {
  return Buffer.from(`${shortcode}${passkey}${ts}`).toString('base64');
}

function cfg() {
  const key = process.env.MPESA_CONSUMER_KEY;
  const secret = process.env.MPESA_CONSUMER_SECRET;
  const shortcode = process.env.MPESA_SHORTCODE;
  const passkey = process.env.MPESA_PASSKEY;
  const callback = process.env.MPESA_CALLBACK_URL;
  if (!key || !secret || !shortcode || !passkey || !callback) throw new Error('mpesa_not_configured');
  return { key, secret, shortcode, passkey, callback };
}

async function getToken(): Promise<string> {
  if (cached && cached.exp > Date.now()) return cached.token;
  const { key, secret } = cfg();
  const res = await fetch(`${base()}/oauth/v1/generate?grant_type=client_credentials`, {
    headers: { Authorization: `Basic ${Buffer.from(`${key}:${secret}`).toString('base64')}` },
    cache: 'no-store'
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.access_token) throw new Error('mpesa_auth_failed');
  cached = { token: data.access_token, exp: Date.now() + (Number(data.expires_in ?? 3600) - 60) * 1000 };
  return cached.token;
}

export async function stkPush(p: { phone: string; amount: number; reference: string; description: string }) {
  const { shortcode, passkey, callback } = cfg();
  const ts = timestamp();
  const body = {
    BusinessShortCode: shortcode,
    Password: stkPassword(shortcode, passkey, ts),
    Timestamp: ts,
    TransactionType: process.env.MPESA_TRANSACTION_TYPE ?? 'CustomerPayBillOnline',
    Amount: Math.round(p.amount),
    PartyA: p.phone,
    PartyB: process.env.MPESA_PARTY_B ?? shortcode,
    PhoneNumber: p.phone,
    CallBackURL: callback,
    AccountReference: p.reference.slice(0, 12),
    TransactionDesc: p.description.slice(0, 13)
  };
  const res = await fetch(`${base()}/mpesa/stkpush/v1/processrequest`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${await getToken()}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    cache: 'no-store'
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.ResponseCode !== '0') {
    throw new Error(String(data.errorMessage ?? data.ResponseDescription ?? 'stk_failed'));
  }
  return { merchantRequestId: String(data.MerchantRequestID), checkoutRequestId: String(data.CheckoutRequestID) };
}

// Fallback when the callback is late or lost. Returns null while still processing.
export async function stkQuery(checkoutRequestId: string): Promise<{ code: number; desc: string } | null> {
  try {
    const { shortcode, passkey } = cfg();
    const ts = timestamp();
    const res = await fetch(`${base()}/mpesa/stkpushquery/v1/query`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${await getToken()}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        BusinessShortCode: shortcode,
        Password: stkPassword(shortcode, passkey, ts),
        Timestamp: ts,
        CheckoutRequestID: checkoutRequestId
      }),
      cache: 'no-store'
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.ResultCode === undefined) return null;
    return { code: Number(data.ResultCode), desc: String(data.ResultDesc ?? '') };
  } catch {
    return null;
  }
}
