import { useEffect, useState } from 'react';
import { getRouteApi } from '@tanstack/react-router';
import { Calculator, Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { GuideIcon } from '@/lib/guide-content';
import { calculateWagering, recommendGame, searchProviders, paymentComparison, selectedPayments } from '@/lib/guide-tools';

const titles = { gift: 'Bonus wagering calculator', payments: 'Compare payment methods', games: 'Find your game type', providers: 'Explore providers & games' };
const icons = { gift: Calculator, payments: SlidersHorizontal, games: Sparkles, providers: Search };
export function GuideTools({ kind }: { kind: GuideIcon }) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const Icon = icons[kind];
  return <section id="interactive-tool" aria-labelledby="tool-title" className="mx-auto max-w-7xl scroll-mt-28 px-4 pt-12 sm:px-6 lg:px-8">
    <div className="rounded-2xl border border-primary/30 bg-card p-5 sm:p-8">
      <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary"><Icon className="size-4"/>Interactive guide</p>
      <h2 id="tool-title" className="mb-6 font-display text-3xl font-semibold sm:text-4xl">{titles[kind]}</h2>
      {ready && <span data-testid="tool-ready" className="sr-only">Interactive guide ready</span>}
      {kind === 'gift' ? <BonusCalculator/> : kind === 'payments' ? <PaymentComparison/> : kind === 'games' ? <GameFinder/> : <ProviderSearch/>}
    </div>
  </section>;
}
function BonusCalculator() {
  const [amount, setAmount] = useState('50');
  const [multiplier, setMultiplier] = useState('25');
  const total = calculateWagering(amount, multiplier);
  return <div className="grid gap-6 lg:grid-cols-2">
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="grid content-start gap-2 text-sm">Bonus amount (AUD)<Input type="number" min="0" step="any" value={amount} onChange={e => setAmount(e.target.value)} aria-invalid={total === null} /></label>
      <label className="grid content-start gap-2 text-sm">Wagering multiplier (×)<Input type="number" min="0" step="any" value={multiplier} onChange={e => setMultiplier(e.target.value)} aria-invalid={total === null}/></label>
      <p className="text-xs leading-6 text-muted-foreground sm:col-span-2">Bonus-only estimate. If terms apply wagering to your deposit too, include it in the amount. Game contributions, time limits and maximum bets may also apply. This is not a winning prediction.</p>
    </div>
    <div className="rounded-xl border border-primary/20 bg-primary/10 p-6" role="status" aria-live="polite">
      <p className="text-sm text-muted-foreground">Total playthrough required</p>
      <p className="mt-2 break-words font-display text-4xl text-primary">{total === null ? 'Enter valid amounts' : new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', maximumFractionDigits: 2 }).format(total)}</p>
      <p className="mt-3 text-xs text-muted-foreground">{total === null ? 'Use zero or positive numbers in both fields.' : `${amount} × ${multiplier} = total wagering, not a deposit or guaranteed return.`}</p>
    </div>
  </div>;
}
function PaymentComparison() {
  const [names, setNames] = useState(['Visa', 'PayID']);
  const methods = selectedPayments(names);
  return <>
    <fieldset><legend className="mb-3 text-sm text-muted-foreground">Select the methods you want to compare</legend>
      <div className="flex flex-wrap gap-3">{paymentComparison.map(p => <label key={p.name} className="flex cursor-pointer items-center gap-2 rounded-full border border-border px-4 py-2 text-sm has-checked:border-primary has-checked:bg-primary/10 has-checked:text-primary"><input type="checkbox" checked={names.includes(p.name)} onChange={e => setNames(current => e.target.checked ? [...current, p.name] : current.filter(name => name !== p.name))}/>{p.name}</label>)}</div>
    </fieldset>
    {methods.length ? <div className="mt-6 overflow-x-auto rounded-xl border border-border" tabIndex={0} aria-label="Payment comparison table"><table className="w-full min-w-[600px] text-left text-sm"><caption className="sr-only">Selected payment methods comparison</caption><thead className="bg-secondary"><tr>{['Method', 'Deposit', 'Withdrawal', 'Main benefit'].map(h => <th key={h} scope="col" className="p-4 font-semibold">{h}</th>)}</tr></thead><tbody>{methods.map(p => <tr key={p.name} className="border-t border-border"><th scope="row" className="p-4 text-primary">{p.name}</th><td className="p-4">{p.deposit}</td><td className="p-4">{p.withdrawal}</td><td className="p-4">{p.benefit}<span className="mt-1 block text-xs text-muted-foreground">{p.note}</span></td></tr>)}</tbody></table></div> : <p role="status" className="mt-6 text-muted-foreground">Select at least one payment method to compare.</p>}
    <p className="mt-4 text-xs leading-6 text-muted-foreground">Summary of this guide, not live casino terms. Availability, fees and processing times vary. Confirm details with the casino and payment service before depositing.</p>
  </>;
}
function GameFinder() {
  const [style, setStyle] = useState('');
  const [experience, setExperience] = useState('');
  const [complexity, setComplexity] = useState('');
  const result = recommendGame(style, experience, complexity);
  return <div className="grid gap-6 lg:grid-cols-2"><div className="space-y-5">
    <fieldset><legend className="mb-3 text-sm">1. What interests you most?</legend><div className="flex flex-wrap gap-2">{[['cards','Card games'],['reels','Spinning reels'],['wheel','The roulette wheel']].map(([value,label]) => <Button key={value} variant={style === value ? 'default' : 'outline'} aria-pressed={style === value} onClick={() => setStyle(value ?? '')} className="rounded-full">{label}</Button>)}</div></fieldset>
    <fieldset><legend className="mb-3 text-sm">2. How would you like to explore?</legend><div className="flex flex-wrap gap-2">{[['demo','Learn in demo mode'],['live','Live dealer experience']].map(([value,label]) => <Button key={value} variant={experience === value ? 'default' : 'outline'} aria-pressed={experience === value} onClick={() => setExperience(value ?? '')} className="rounded-full">{label}</Button>)}</div></fieldset>
    <fieldset><legend className="mb-3 text-sm">3. How much complexity do you prefer?</legend><div className="flex flex-wrap gap-2">{[['simple','Simple rules'],['features','More decisions & features']].map(([value,label]) => <Button key={value} variant={complexity === value ? 'default' : 'outline'} aria-pressed={complexity === value} onClick={() => setComplexity(value ?? '')} className="rounded-full">{label}</Button>)}</div></fieldset>
    <Button variant="ghost" className="text-muted-foreground" onClick={() => {setStyle('');setExperience('');setComplexity('');}}>Reset answers</Button>
  </div><div className="rounded-xl border border-primary/20 bg-primary/10 p-6" role="status" aria-live="polite"><p className="text-xs uppercase tracking-widest text-primary">Your starting point</p><h3 className="mt-3 font-display text-3xl">{result?.title ?? 'Choose all three answers'}</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{result?.description ?? 'Get a game-type suggestion based on your interests, preferred experience and complexity.'}</p>{style === 'reels' && experience === 'live' && <p className="mt-3 text-sm text-muted-foreground">Pokies use reels rather than a live dealer. Try cards or roulette if a live table is your priority.</p>}<p className="mt-4 text-xs leading-6 text-muted-foreground">Preference-based suggestion, not betting advice. No game guarantees a win. 18+ · Set a budget and play responsibly.</p></div></div>;
}
const providerRoute = getRouteApi('/providers');
function ProviderSearch() {
  const { q } = providerRoute.useSearch();
  const navigate = providerRoute.useNavigate();
  const results = searchProviders(q ?? '');
  return <><label className="grid max-w-xl gap-2 text-sm">Search by provider or game<Input type="search" placeholder="Try NetEnt, Starburst or Book of Dead" value={q ?? ''} onChange={e => {void navigate({ search: { q: e.target.value || undefined }, replace: true, resetScroll: false });}} /></label>
    <div className="mt-4 flex items-center justify-between gap-4"><p role="status" className="text-sm text-muted-foreground">{results.length} providers found</p><Button variant="ghost" onClick={() => {void navigate({search: {}, resetScroll: false});}}>Clear search</Button></div>
    <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{results.map(p => <article key={p.name} className="rounded-xl border border-border bg-background/50 p-5"><h3 className="font-display text-2xl text-primary">{p.name}</h3><p className="mt-3 text-xs uppercase tracking-widest text-muted-foreground">Known games</p><ul className="mt-2 space-y-1 text-sm">{p.games.map(game => <li key={game}>{game}</li>)}</ul></article>)}</div>
    {!results.length && <p className="rounded-xl border border-border p-6 text-muted-foreground">No matches. Try another provider or game name.</p>}
    <p className="mt-4 text-xs text-muted-foreground">Featured titles from this guide. This is not a complete or live game catalogue.</p>
  </>;
}
