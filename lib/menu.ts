/** The five rings. Change names, words, prices and colors here and the whole site follows. */
export type FlavorId = 'straw' | 'cocoa' | 'pista' | 'lemon' | 'berry';
export type Flavor = { id: FlavorId; name: string; words: [string, string]; line: [string, string]; about: string; price: number; contains: string; light: string; deep: string; word: string; ink: string; soft: string };
export const MENU: Flavor[] = [
  { id: 'straw', name: 'Berry Riot', words: ['BERRY', 'RIOT'], line: ['Pink on', 'purpose.'], about: 'Real strawberry glaze over a slow-risen ring, finished with far too many sprinkles.', price: 425, contains: 'Wheat, milk, egg', light: '#FFB9CC', deep: '#FF7A9F', word: '#FFDCE6', ink: '#4A0620', soft: '#FFD3DF' },
  { id: 'cocoa', name: 'Midnight Cocoa', words: ['MIDNIGHT', 'COCOA'], line: ['Dark, then', 'darker.'], about: 'Bitter chocolate glaze, a zigzag of salted caramel and toasted hazelnut.', price: 450, contains: 'Wheat, milk, egg, hazelnut', light: '#A9581F', deep: '#54220A', word: '#C0702F', ink: '#FFE9CF', soft: '#E8B483' },
  { id: 'pista', name: 'Green Crush', words: ['GREEN', 'CRUSH'], line: ['Nuts', 'about it.'], about: 'Pistachio glaze made from whole roasted nuts, then rolled in more of them.', price: 475, contains: 'Wheat, milk, egg, pistachio', light: '#D3E8A6', deep: '#9CC75F', word: '#E9F6CC', ink: '#1F3A0C', soft: '#DDEFB9' },
  { id: 'lemon', name: 'Lemon Drop', words: ['LEMON', 'DROP'], line: ['Sharp. Sweet.', 'Gone.'], about: 'Fresh lemon glaze with a white icing zigzag. Our shortest queue killer.', price: 425, contains: 'Wheat, milk, egg', light: '#FFE372', deep: '#FFB01F', word: '#FFF1AE', ink: '#4B2A00', soft: '#FFEB9C' },
  { id: 'berry', name: 'Blue Hour', words: ['BLUE', 'HOUR'], line: ['Best after', 'dark.'], about: 'Blueberry glaze, vanilla icing and little candy pearls. The late-shift favorite.', price: 450, contains: 'Wheat, milk, egg', light: '#6246DB', deep: '#26157C', word: '#775DEB', ink: '#F1ECFF', soft: '#C9BCFF' },
];
export const BOX = 2200, MAX = 24;
export const flavor = (id: string) => MENU.find((f) => f.id === id);
export const usd = (cents: number) => '$' + (cents / 100).toFixed(2);

/** Every six rings cost one box price. The dearest go in the boxes, so the customer always gets the better deal. */
export function total(items: readonly string[]) {
  const p = items.map((i) => flavor(i)?.price ?? 0).sort((a, b) => b - a), boxes = Math.floor(p.length / 6);
  return boxes * BOX + p.slice(boxes * 6).reduce((s, x) => s + x, 0);
}
/** Checks a list that came from a browser. */
export const items = (v: unknown): FlavorId[] | null => (Array.isArray(v) && v.length > 0 && v.length <= MAX && v.every((x) => typeof x === 'string' && flavor(x)) ? (v as FlavorId[]) : null);
export const count = (list: readonly string[]) => MENU.map((f) => ({ f, n: list.filter((x) => x === f.id).length })).filter((x) => x.n);
export const WHEN = { soon: 'In 20 minutes', hour: 'In 1 hour', morning: 'Tomorrow morning', afternoon: 'Tomorrow afternoon' } as const;
export type When = keyof typeof WHEN;
