import { providersPage } from "./guide-content";

export function calculateWagering(amount: string, multiplier: string): number | null {
  if (!amount.trim() || !multiplier.trim()) return null;
  const a = Number(amount);
  const m = Number(multiplier);
  const result = a * m;
  return Number.isFinite(a) && Number.isFinite(m) && a >= 0 && m >= 0 && Number.isFinite(result) ? result : null;
}

export function recommendGame(style: string, experience: string, complexity: string) {
  if (!['cards', 'reels', 'wheel'].includes(style) || !['demo', 'live'].includes(experience) || !['simple', 'features'].includes(complexity)) return null;
  const simple = complexity === 'simple';
  const title = style === 'cards' ? (simple ? 'Baccarat' : 'Blackjack')
    : style === 'wheel' ? (simple ? 'Classic roulette' : 'Feature roulette')
    : (simple ? 'Classic pokies' : 'Feature-rich pokies');
  const preference = style === 'cards'
    ? (simple ? 'Explore baccarat for fewer player decisions.' : 'Explore blackjack if you enjoy making decisions during each hand.')
    : style === 'wheel'
      ? (simple ? 'Explore a standard roulette table without extra bonus mechanics.' : 'Explore roulette variants with additional features. Read their specific rules and payouts first.')
      : (simple ? 'Explore classic reels with straightforward paylines.' : 'Explore modern pokies with bonus rounds and additional mechanics. Read the game rules first.');
  const mode = style === 'reels'
    ? 'Start with demo play to learn the game. Pokies do not use a live dealer.'
    : experience === 'live'
      ? 'Explore a live dealer table for a more social experience. Live games usually require real money.'
      : 'Try a demo version where available to learn the rules without using real money.';
  return { title, description: `${preference} ${mode}` };
}

export const knownGames: Record<string, string[]> = {
  Microgaming: ['Mega Moolah', 'Thunderstruck II', 'Immortal Romance', 'Jurassic Park'],
  'Evolution Gaming': ['Dream Catcher', 'Monopoly Live', 'Crazy Time', 'Lightning Roulette', 'Funky Time', 'First Person XXXtreme Lightning Roulette', 'Monopoly Roulette'],
  'Pragmatic Play': ['Sweet Bonanza', 'Gates of Olympus', 'The Dog House', 'Gems Bonanza', 'Big Bass Bonanza', 'Sugar Rush', 'Wolf Gold'],
  NetEnt: ['Starburst', 'Gonzo’s Quest', 'Dead or Alive 2', 'Twin Spin', 'Blood Suckers'],
  'Play’N Go': ['Book of Dead', 'Reactoonz', 'Rise of Olympus', 'Fire Joker', 'Legacy of Dead'],
  IGT: ['Cleopatra', 'Wheel of Fortune', 'MegaJackpots', 'Da Vinci Diamonds', 'Siberian Storm', 'Double Diamond'],
};
export const providerDirectory = (providersPage.sections.find(s => s.id === 'top-providers')?.items ?? []).map(item => ({
  name: item.title,
  games: knownGames[item.title] ?? [],
}));
function normalize(value: string) { return value.toLowerCase().replace(/[’'‘]/g, '').trim(); }
export function searchProviders(query: string) {
  const term = normalize(query);
  return providerDirectory.filter(p => normalize([p.name, ...p.games].join(' ')).includes(term));
}

export const paymentComparison = [
  { name: 'Visa', deposit: 'Instant', withdrawal: 'Up to 3 business days', benefit: 'Widely accepted', note: 'Check debit-card eligibility and casino terms.' },
  { name: 'Mastercard', deposit: 'Check casino terms', withdrawal: '1–3 business days', benefit: 'Familiar card payments', note: 'Bank fees or cash-advance treatment may apply.' },
  { name: 'PaysafeCard', deposit: 'Instant', withdrawal: 'Check casino terms', benefit: 'Prepaid budget control', note: 'No bank or card details needed for voucher deposits.' },
  { name: 'PayID', deposit: 'Quick transfers', withdrawal: 'Check casino terms', benefit: 'Australian bank transfers', note: 'Use a linked phone number or email.' },
  { name: 'MiFinity', deposit: 'Check casino terms', withdrawal: 'Check casino terms', benefit: 'Wallet privacy', note: 'Supports deposits, withdrawals and prepaid vouchers.' },
  { name: 'Bitcoin', deposit: 'Check casino terms', withdrawal: 'Check casino terms', benefit: 'Crypto transfers', note: 'Value can be volatile; network costs may apply.' },
  { name: 'Neosurf', deposit: 'Check casino terms', withdrawal: 'Check alternative payout methods', benefit: 'Prepaid voucher payments', note: 'Confirm voucher acceptance and withdrawal options before depositing.' },
  { name: 'eZeeWallet', deposit: 'Check casino terms', withdrawal: 'Check casino terms', benefit: 'E-wallet payments', note: 'Confirm supported currencies, fees and account requirements.' },
  { name: 'PayPal', deposit: 'Check casino terms', withdrawal: 'Check casino terms', benefit: 'Familiar e-wallet option', note: 'Not available at every casino; check regional eligibility and payout support.' },
  { name: 'Flexepin', deposit: 'Check casino terms', withdrawal: 'Check alternative payout methods', benefit: 'Prepaid budget control', note: 'Single-use cash vouchers; confirm merchant acceptance and payout options.' },
];
export function selectedPayments(names: string[]) {
  return paymentComparison.filter(p => names.includes(p.name));
}
