import { describe, it, expect } from 'vitest';
import { matchFaq } from './demo-config';

describe('matchFaq', () => {
  it('answers hours, not services', () => expect(matchFaq('salon', 'what time do you close')).toMatch(/9am/));
  it('prices a named service', () => expect(matchFaq('restaurant', 'price of nyama choma')).toMatch(/1,200/));
  it('rejects bad input without throwing', () => {
    expect(() => matchFaq('constructor', 'hi')).not.toThrow();
    expect(() => matchFaq('salon', 123)).not.toThrow();
  });
});