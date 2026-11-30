// ДЕМО-МЕНЮ. Замінити реальними позиціями, коли меню закладу буде готове.

export type Variant = { id: string; label: string; weight: string; price: number };
export type Product = {
  id: string;
  category: CategoryId;
  name: string;
  description: string;
  image: string;
  weight?: string;
  price?: number; // для позицій без варіантів
  variants?: Variant[]; // для піци: розміри
  badge?: "new" | "hot" | "hit";
};

export type CategoryId = "pizza" | "snacks" | "salads" | "desserts" | "drinks";

export const categories: { id: CategoryId; name: string; tagline: string }[] = [
  { id: "pizza", name: "Піца", tagline: "Тонке тісто, довга ферментація, справжня моцарела. Печемо при 400°C." },
  { id: "snacks", name: "Закуски", tagline: "Хрустке до піци або замість неї." },
  { id: "salads", name: "Салати", tagline: "Свіжі овочі та соуси власного приготування." },
  { id: "desserts", name: "Десерти", tagline: "Солодке завершення вечора." },
  { id: "drinks", name: "Напої", tagline: "Лимонади, соки та класика." },
];

const pizzaSizes = (base: number): Variant[] => [
  { id: "30", label: "30 см", weight: "520 г", price: base },
  { id: "40", label: "40 см", weight: "850 г", price: base + 110 },
];

export const products: Product[] = [
  {
    id: "margherita", category: "pizza", name: "Маргарита",
    description: "Томатний соус, моцарела, томати черрі, свіжий базилік",
    image: "pizza-margherita", variants: pizzaSizes(169),
  },
  {
    id: "pepperoni", category: "pizza", name: "Пепероні",
    description: "Томатний соус, моцарела, подвійна порція пепероні",
    image: "pizza-pepperoni", variants: pizzaSizes(189), badge: "hit",
  },
  {
    id: "salmon", category: "pizza", name: "Вершкова з лососем",
    description: "Вершковий соус, моцарела, слабосолений лосось, каперси, руккола",
    image: "pizza-salmon", variants: pizzaSizes(259), badge: "new",
  },
  {
    id: "seafood", category: "pizza", name: "Морська",
    description: "Томатний соус, моцарела, креветки, мідії, кальмари, петрушка",
    image: "pizza-seafood", variants: pizzaSizes(269), badge: "new",
  },
  {
    id: "four-cheese", category: "pizza", name: "Чотири сири",
    description: "Вершковий соус, моцарела, чедер, дор блю, пармезан",
    image: "pizza-4cheese", variants: pizzaSizes(209),
  },
  {
    id: "bbq", category: "pizza", name: "Барбекю",
    description: "Соус барбекю, моцарела, куряче філе, бекон, печериці, червона цибуля",
    image: "pizza-bbq", variants: pizzaSizes(219),
  },
  {
    id: "hawaii", category: "pizza", name: "Гавайська",
    description: "Томатний соус, моцарела, шинка, ананас, кукурудза",
    image: "pizza-hawaii", variants: pizzaSizes(199),
  },
  {
    id: "diablo", category: "pizza", name: "Діабло",
    description: "Томатний соус, моцарела, гостра салямі, халапеньйо, перець чилі",
    image: "pizza-diablo", variants: pizzaSizes(209), badge: "hot",
  },
  {
    id: "fries", category: "snacks", name: "Картопля фрі",
    description: "Хрустка картопля з морською сіллю та кетчупом",
    image: "snack-fries", weight: "150 г", price: 79,
  },
  {
    id: "nuggets", category: "snacks", name: "Нагетси",
    description: "Куряче філе в хрусткій паніровці, 9 шт., соус на вибір",
    image: "snack-nuggets", weight: "220 г", price: 129,
  },
  {
    id: "cheese-sticks", category: "snacks", name: "Сирні палички",
    description: "Моцарела в паніровці, 6 шт., ягідний соус",
    image: "snack-cheese", weight: "180 г", price: 139, badge: "new",
  },
  {
    id: "caesar", category: "salads", name: "Цезар з куркою",
    description: "Ромен, куряче філе гриль, пармезан, грінки, соус цезар",
    image: "salad-caesar", weight: "260 г", price: 169,
  },
  {
    id: "greek", category: "salads", name: "Грецький",
    description: "Томати, огірок, перець, оливки, червона цибуля, фета",
    image: "salad-greek", weight: "280 г", price: 149,
  },
  {
    id: "cheesecake", category: "desserts", name: "Чізкейк Нью-Йорк",
    description: "Класичний вершковий чізкейк з чорничним топінгом",
    image: "dessert-cheesecake", weight: "140 г", price: 119,
  },
  {
    id: "tiramisu", category: "desserts", name: "Тірамісу",
    description: "Маскарпоне, савоярді, еспресо, какао",
    image: "dessert-tiramisu", weight: "150 г", price: 129,
  },
  {
    id: "lemonade", category: "drinks", name: "Лимонад «Блакитна лагуна»",
    description: "Цитрус, м'ята, блакитний курасао (б/а)",
    image: "drink-lemonade", weight: "400 мл", price: 79, badge: "hit",
  },
  {
    id: "orange", category: "drinks", name: "Апельсиновий фреш",
    description: "Свіжовичавлений сік апельсина",
    image: "drink-orange", weight: "300 мл", price: 99,
  },
  {
    id: "cola", category: "drinks", name: "Кола",
    description: "Класична газована кола у склі",
    image: "drink-cola", weight: "0,5 л", price: 49,
  },
];

export const DELIVERY_FEE = 60;
export const FREE_DELIVERY_FROM = 500;

export function priceOf(p: Product, variantId?: string): number {
  if (p.variants) return (p.variants.find((v) => v.id === variantId) ?? p.variants[0]).price;
  return p.price ?? 0;
}

export function minPrice(p: Product): number {
  return p.variants ? Math.min(...p.variants.map((v) => v.price)) : p.price ?? 0;
}

export function deliveryFeeFor(subtotal: number, type: "delivery" | "pickup") {
  if (type === "pickup") return 0;
  return subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
}
