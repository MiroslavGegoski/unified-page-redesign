import { describe, expect, it } from 'vitest';
import { calculateWagering, recommendGame, searchProviders, selectedPayments } from '@/lib/guide-tools';
describe('Guide tools', () => {
  it('multiplies bonus by wagering requirement', () => {
    expect(calculateWagering('50', '25')).toBe(1250);
    expect(calculateWagering('100', '0')).toBe(0);
    expect(calculateWagering('12.5', '2')).toBe(25);
  });
  it('rejects empty, negative and non-finite inputs', () => {
    for (const input of ['', '-1', 'abc', 'Infinity']) expect(calculateWagering(input, '25')).toBeNull();
    expect(calculateWagering('50', '-1')).toBeNull();
  });
  it('compares exactly the selected methods', () => {
    expect(selectedPayments(['Visa', 'PayID']).map(p => p.name)).toEqual(['Visa', 'PayID']);
    expect(selectedPayments([])).toEqual([]);
  });
  it('includes the four additional payment methods in comparisons', () => {
    const names = ['Neosurf', 'eZeeWallet', 'PayPal', 'Flexepin'];
    expect(selectedPayments(names).map(p => p.name)).toEqual(names);
    for (const name of names) expect(selectedPayments([name]).map(p => p.name)).toEqual([name]);
  });
  it('recommends a game type from both answers', () => {
    expect(recommendGame('cards', 'demo')?.title).toBe('Blackjack');
    expect(recommendGame('wheel', 'live')?.title).toBe('Roulette');
    expect(recommendGame('reels', 'demo')?.title).toBe('Online pokies');
    expect(recommendGame('', 'demo')).toBeNull();
  });
  it('searches provider names and known games ignoring case and apostrophes', () => {
    expect(searchProviders('STARburst').map(p => p.name)).toEqual(['NetEnt']);
    expect(searchProviders("play'n go").map(p => p.name)).toEqual(['Play’N Go']);
    expect(searchProviders('missing game')).toEqual([]);
    expect(searchProviders('')).toHaveLength(6);
  });
  it.each([
    ['Microgaming', ['Thunderstruck II', 'Immortal Romance', 'Jurassic Park']],
    ['Evolution Gaming', ['Funky Time', 'First Person XXXtreme Lightning Roulette', 'Monopoly Roulette']],
    ['Pragmatic Play', ['Big Bass Bonanza', 'Sugar Rush', 'Wolf Gold']],
    ['NetEnt', ['Dead or Alive 2', 'Twin Spin', 'Blood Suckers']],
    ['Play’N Go', ['Rise of Olympus', 'Fire Joker', 'Legacy of Dead']],
    ['IGT', ['Da Vinci Diamonds', 'Siberian Storm', 'Double Diamond']],
  ])('finds additional titles for %s', (provider, games) => {
    for (const game of games) expect(searchProviders(game).map(p => p.name)).toEqual([provider]);
  });
});
