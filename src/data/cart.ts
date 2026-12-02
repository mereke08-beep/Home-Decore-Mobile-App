import { Product } from './products';

// Салық пен жеткізу бағасы (дизайндағыдай). Керек болса осы жерден өзгертіңіз.
export const TAX = 6;
export const DELIVERY = 0;

export type CartLine = { product: Product; qty: number };

// Себеттегі бірдей тауарларды біріктіріп, санын санайды
export function groupCart(items: Product[]): CartLine[] {
  const map = new Map<string, CartLine>();
  items.forEach((p) => {
    const line = map.get(p.id);
    if (line) line.qty += 1;
    else map.set(p.id, { product: p, qty: 1 });
  });
  return Array.from(map.values());
}

export function cartTotals(items: Product[]) {
  const subtotal = items.reduce((sum, p) => sum + p.price, 0);
  const tax = items.length ? TAX : 0;
  const delivery = items.length ? DELIVERY : 0;
  return { subtotal, tax, delivery, total: subtotal + tax + delivery };
}

export const money = (n: number) => `$${n.toFixed(2)}`;
