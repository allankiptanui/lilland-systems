import { describe, it, expect } from 'vitest';
import { normalizePhone, timestamp, stkPassword } from './mpesa';
import { priceOrder } from './catalog';

describe('mpesa helpers', () => {
  it('normalises Kenyan phone formats', () => {
    for (const p of ['0712345678', '+254712345678', '254712345678', '0712 345 678', '712345678'])
      expect(normalizePhone(p)).toBe('254712345678');
    expect(normalizePhone('0112345678')).toBe('254112345678');
    expect(normalizePhone('12345')).toBeNull();
    expect(normalizePhone('0212345678')).toBeNull();
  });
  it('builds EAT timestamp and password', () => {
    expect(timestamp(new Date('2026-01-01T22:30:05Z'))).toBe('20260102013005');
    expect(stkPassword('174379', 'pk', '20260102013005')).toBe(Buffer.from('174379pk20260102013005').toString('base64'));
  });
});

describe('server-side pricing', () => {
  it('adds delivery fee under 2000 only', () => {
    expect(priceOrder([{ id: 'beef', qty: 1 }], 'delivery').total).toBe(800);
    expect(priceOrder([{ id: 'nyama', qty: 2 }], 'delivery').total).toBe(2400);
    expect(priceOrder([{ id: 'beef', qty: 1 }], 'pickup').total).toBe(650);
  });
  it('rejects unknown items', () => {
    expect(() => priceOrder([{ id: 'hack', qty: 1 }], 'pickup')).toThrow();
  });
});
