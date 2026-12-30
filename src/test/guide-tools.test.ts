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
  it.each([
    ['cards', 'simple', 'Baccarat'],
    ['cards', 'features', 'Blackjack'],
    ['wheel', 'simple', 'Classic roulette'],
    ['wheel', 'features', 'Feature roulette'],
    ['reels', 'simple', 'Classic pokies'],
    ['reels', 'features', 'Feature-rich pokies'],
  ])('uses the complexity preference for %s / %s', (style, complexity, title) => {
    for (const experience of ['demo', 'live']) expect(recommendGame(style, experience, complexity)?.title).toBe(title);
  });
  it('requires valid answers to all three questions', () => {
    expect(recommendGame('', 'demo', 'simple')).toBeNull();
    expect(recommendGame('cards', '', 'simple')).toBeNull();
    expect(recommendGame('cards', 'demo', '')).toBeNull();
    expect(recommendGame('cards', 'demo', 'invalid')).toBeNull();
  });
  it('respects demo and live preferences without suggesting live-dealer pokies', () => {
    expect(recommendGame('cards', 'demo', 'simple')?.description).toContain('demo version');
    expect(recommendGame('cards', 'live', 'features')?.description).toContain('live dealer table');
    expect(recommendGame('reels', 'live', 'features')?.description).toContain('Pokies do not use a live dealer');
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
