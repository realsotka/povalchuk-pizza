import pptxgen from 'pptxgenjs';
import sharp from 'sharp';
import fs from 'fs';

const D = '/home/user/workspace/pv/proto/';
const C = { ink: '1E1E1E', bg: 'F3F8FD', deep: '1F6FB2', brand: '76BCF3', ice: 'C7E4F8', mut: '5F6B75', line: 'D9E3EC', white: 'FFFFFF' };
const HF = 'Montserrat', BF = 'Lato';

const logoWhite = 'image/png;base64,' + (await sharp(fs.readFileSync(D + 'logo-white.svg')).resize({ width: 800 }).png().toBuffer()).toString('base64');
const logoColor = 'image/png;base64,' + (await sharp(fs.readFileSync(D + 'logo-full.svg')).resize({ width: 800 }).png().toBuffer()).toString('base64');

const deck = new pptxgen();
deck.layout = 'LAYOUT_16x9';
deck.title = "Povalchuk — адмінка і кабінет кур'єра, прототип";
deck.theme = { headFontFace: HF, bodyFontFace: BF };

let pageNo = 0;
function base(sl, { dark = false } = {}) {
  pageNo++;
  sl.background = { color: dark ? C.ink : C.bg };
  if (pageNo > 1) sl.addText(String(pageNo), { x: 9.2, y: 5.25, w: 0.4, h: 0.25, fontFace: BF, fontSize: 9, color: dark ? 'AAB4BD' : C.mut, align: 'right', margin: 0 });
}
function title(sl, t, { dark = false, kicker } = {}) {
  if (kicker) sl.addText(kicker.toUpperCase(), { x: 0.45, y: 0.28, w: 8, h: 0.25, fontFace: HF, fontSize: 10, bold: true, color: C.deep, charSpacing: 2, margin: 0 });
  sl.addText(t, { x: 0.45, y: kicker ? 0.52 : 0.35, w: 9.1, h: 0.8, fontFace: HF, fontSize: 22, bold: true, color: dark ? C.white : C.ink, margin: 0, valign: 'top', fit: 'none' });
}
function demoNote(sl) {
  sl.addText('Цифри та імена на екрані демонстраційні', { x: 0.45, y: 5.25, w: 5, h: 0.25, fontFace: BF, fontSize: 9, color: C.mut, margin: 0 });
}
// скріншот + номерні мітки
function screen(sl, file, x, y, w, pw, ph, marks = []) {
  const h = w * ph / pw;
  sl.addShape(deck.shapes.RECTANGLE, { x: x - 0.02, y: y - 0.02, w: w + 0.04, h: h + 0.04, fill: { color: C.white }, line: { color: C.line, width: 0.75 }, shadow: { type: 'outer', color: '1F6FB2', blur: 10, offset: 3, angle: 90, opacity: 0.15 } });
  sl.addImage({ path: D + file, x, y, w, h, altText: file });
  marks.forEach(([px, py], i) => {
    const k = pw === 1440 ? 1440 / 1356 : 1; const mx = x + px * k / pw * w - 0.11, my = y + py * k / ph * h - 0.11;
    sl.addShape(deck.shapes.RECTANGLE, { x: mx, y: my, w: 0.22, h: 0.22, fill: { color: C.ink }, line: { color: C.white, width: 1.25 } });
    sl.addText(String(i + 1), { x: mx, y: my, w: 0.22, h: 0.22, fontFace: HF, fontSize: 10, bold: true, color: C.white, align: 'center', valign: 'middle', margin: 0 });
  });
  return h;
}
function callouts(sl, items, x, y, w, gap = 0.18) {
  let cy = y;
  const pitch = Math.min(Math.max(...items.map(([, b]) => 0.3 + Math.ceil(b.length / 28) * 0.235)) + gap, 3.45 / items.length);
  items.forEach(([head, body], i) => {
    sl.addShape(deck.shapes.RECTANGLE, { x, y: cy + 0.02, w: 0.26, h: 0.26, fill: { color: C.ink }, line: { color: C.ink, width: 0 } });
    sl.addText(String(i + 1), { x, y: cy + 0.02, w: 0.26, h: 0.26, fontFace: HF, fontSize: 11, bold: true, color: C.white, align: 'center', valign: 'middle', margin: 0 });
    const lines = Math.ceil(body.length / 28);
    const bh = 0.3 + lines * 0.235;
    sl.addText([
      { text: head, options: { fontFace: HF, fontSize: 13, bold: true, color: C.ink, breakLine: true } },
      { text: body, options: { fontFace: BF, fontSize: 13, color: '3A434B' } },
    ], { x: x + 0.38, y: cy, w: w - 0.38, h: bh, margin: 0, valign: 'top', paraSpaceAfter: 2 });
    cy += pitch;
  });
}

// 1. Обкладинка
{
  const sl = deck.addSlide(); base(sl, { dark: true });
  sl.addImage({ data: logoWhite, x: 0.55, y: 0.5, w: 1.2, h: 1.2 * 270 / 398 });
  sl.addText("Адмінка і кабінет кур'єра", { x: 0.55, y: 1.85, w: 4.1, h: 1.3, fontFace: HF, fontSize: 30, bold: true, color: C.white, margin: 0, valign: 'top' });
  sl.addText('Прототип системи замовлень піцерії Povalchuk: оператор, власник і кур\'єр', { x: 0.55, y: 3.2, w: 3.9, h: 0.75, fontFace: BF, fontSize: 15, color: 'C9D3DB', margin: 0, valign: 'top' });
  sl.addText('30 листопада 2026', { x: 0.55, y: 4.85, w: 3, h: 0.3, fontFace: BF, fontSize: 12, color: C.brand, margin: 0 });
  // композиція екранів
  sl.addImage({ path: D + 'owner-dash.png', x: 5.15, y: 0.75, w: 4.6, h: 4.6 * 900 / 1440, altText: 'Огляд власника' });
  sl.addShape(deck.shapes.RECTANGLE, { x: 4.85, y: 2.15, w: 1.5, h: 1.5 * 844 / 390, fill: { color: C.white }, line: { color: '3A434B', width: 0.75 } });
  sl.addImage({ path: D + 'courier-list.png', x: 4.87, y: 2.17, w: 1.46, h: 1.46 * 844 / 390, altText: "Кабінет кур'єра" });
}

// 2. Як рухається замовлення
{
  const sl = deck.addSlide(); base(sl);
  title(sl, 'Одне замовлення проходить через три кабінети', { kicker: 'Як це працює' });
  const steps = [
    ['Клієнт', 'Оформлює замовлення на сайті або дзвонить', 'Сайт'],
    ['Оператор', 'Підтверджує, передає на кухню, призначає кур\'єра', 'Адмінка оператора'],
    ['Кухня', 'Готує, оператор позначає «Готово»', 'Адмінка оператора'],
    ['Кур\'єр', 'Бере замовлення, везе, позначає «Доставлено»', 'Кабінет кур\'єра'],
    ['Власник', 'Бачить виручку, час доставки, кур\'єрів', 'Адмінка власника'],
  ];
  const w = 1.66, g = 0.2, y = 1.45;
  steps.forEach(([h, b, where], i) => {
    const x = 0.45 + i * (w + g);
    const dark = where !== 'Сайт' && where !== 'Адмінка оператора' ? (where === 'Адмінка власника' ? C.ink : C.deep) : (where === 'Сайт' ? C.white : C.deep);
    sl.addShape(deck.shapes.RECTANGLE, { x, y, w, h: 2.1, fill: { color: C.white }, line: { color: C.line, width: 0.75 } });
    sl.addText(String(i + 1).padStart(2, '0'), { x: x + 0.15, y: y + 0.14, w: 0.6, h: 0.3, fontFace: HF, fontSize: 12, bold: true, color: C.deep, margin: 0 });
    sl.addText(h, { x: x + 0.15, y: y + 0.45, w: w - 0.3, h: 0.35, fontFace: HF, fontSize: 15, bold: true, color: C.ink, margin: 0 });
    sl.addText(b, { x: x + 0.15, y: y + 0.85, w: w - 0.3, h: 1.1, fontFace: BF, fontSize: 13, color: '3A434B', margin: 0, valign: 'top' });
    if (i < steps.length - 1) sl.addText('→', { x: x + w - 0.02, y: y + 0.85, w: g + 0.04, h: 0.3, fontFace: BF, fontSize: 14, color: C.deep, align: 'center', margin: 0 });
    sl.addShape(deck.shapes.RECTANGLE, { x, y: y + 2.2, w, h: 0.38, fill: { color: where === 'Сайт' ? C.white : where === 'Адмінка власника' ? C.ink : where === "Кабінет кур'єра" ? C.brand : C.deep }, line: where === 'Сайт' ? { width: 1, color: C.ink } : { width: 0, color: C.white } });
    sl.addText(where, { x, y: y + 2.2, w, h: 0.38, fontFace: HF, fontSize: 9.5, bold: true, color: where === 'Адмінка власника' || where === 'Адмінка оператора' ? C.white : C.ink, align: 'center', valign: 'middle', margin: 0 });
  });
  sl.addText([
    { text: 'Статус оновлюється одразу для всіх: ', options: { bold: true, color: C.ink } },
    { text: 'клієнт на сторінці замовлення бачить «Прийнято», «Готується», «Кур\'єр у дорозі», «Доставлено» без дзвінків оператору.', options: { color: '3A434B' } },
  ], { x: 0.45, y: 4.4, w: 9.1, h: 0.6, fontFace: BF, fontSize: 14, margin: 0, valign: 'top' });
}

// 3. Дошка оператора
{
  const sl = deck.addSlide(); base(sl);
  title(sl, 'Оператор бачить усі замовлення зміни на одній дошці', { kicker: 'Адмінка оператора' });
  screen(sl, 'op-board.png', 0.45, 1.5, 5.8, 1440, 900, [[400, 176], [960, 176], [680, 32]]);
  callouts(sl, [
    ['Нові зі звуком', 'Замовлення з сайту падає в «Нові» зі звуковим сигналом. Оператор дзвонить і тисне «Прийняти»'],
    ['Таймер на картці', 'Запізнення підсвічується червоним, щоб встигнути попередити клієнта'],
    ['Замовлення по телефону', 'Оператор вносить його сам, воно йде на ту саму дошку'],
  ], 6.6, 1.5, 3.0);
  demoNote(sl);
}

// 4. Картка замовлення
{
  const sl = deck.addSlide(); base(sl);
  title(sl, 'Картка замовлення збирає все для дзвінка, кухні і кур\'єра', { kicker: 'Адмінка оператора' });
  screen(sl, 'op-order.png', 0.45, 1.5, 5.8, 1440, 900, [[1300, 92], [1170, 172], [1200, 511], [1090, 740]]);
  callouts(sl, [
    ['Етапи замовлення', 'Видно етап і скільки триває замовлення'],
    ['Клієнт в один клік', 'Телефон, історія замовлень, кнопка дзвінка'],
    ['Вибір кур\'єра', 'Видно, хто вільний, а хто ще в дорозі'],
    ['Головна дія внизу', 'Одна кнопка переводить на наступний етап'],
  ], 6.6, 1.5, 3.0, 0.12);
  demoNote(sl);
}

// 5. Стоп-лист
{
  const sl = deck.addSlide(); base(sl);
  title(sl, 'Стоп-лист прибирає позицію з сайту одним перемикачем', { kicker: 'Адмінка оператора' });
  screen(sl, 'op-stop.png', 0.45, 1.5, 5.8, 1440, 900, [[950, 322], [1270, 112], [1270, 314]]);
  callouts(sl, [
    ['Перемикач «На сайті»', 'Позиція одразу стає «Тимчасово немає», її не можна додати в кошик'],
    ['Причина і хто вимкнув', 'Видно, чому позиції немає і коли її повернуть'],
    ['Зняття наступного дня', 'Зранку стоп знімається сам, якщо не вибрано ручне зняття'],
  ], 6.6, 1.5, 3.0);
  demoNote(sl);
}

// 6. Огляд власника
{
  const sl = deck.addSlide(); base(sl);
  title(sl, 'Власник бачить виручку, чек і пікові години за обраний період', { kicker: 'Адмінка власника' });
  screen(sl, 'owner-dash.png', 0.45, 1.5, 5.8, 1440, 900, [[800, 32], [443, 80], [600, 225], [1281, 579]]);
  callouts(sl, [
    ['Будь-який період', 'День, тиждень, місяць або свої дати, з вивантаженням в Excel'],
    ['Головні показники', 'Виручка, замовлення, середній чек, час доставки, нові клієнти'],
    ['Порівняння', 'Пунктир показує минулий період, видно ріст чи спад'],
    ['Підказки', 'Система помічає довгі доставки і скасування'],
  ], 6.6, 1.5, 3.0, 0.12);
  demoNote(sl);
}

// 7. Кур'єри
{
  const sl = deck.addSlide(); base(sl);
  title(sl, 'Звіт по кур\'єрах показує, де втрачається час доставки', { kicker: 'Адмінка власника' });
  screen(sl, 'owner-couriers.png', 0.45, 1.5, 5.8, 1440, 900, [[700, 222], [1180, 227], [790, 32]]);
  callouts(sl, [
    ['Результати кожного', 'Доставки, середній час, запізнення, оцінка і нарахування за місяць'],
    ['Час доставки', 'Від підтвердження оператором до позначки «Доставлено»'],
    ['Розрахунок з кур\'єрами', 'Суму за доставки можна вивантажити в Excel для виплат'],
  ], 6.6, 1.5, 3.0);
  demoNote(sl);
}

// 8. Кабінет кур'єра
{
  const sl = deck.addSlide(); base(sl);
  title(sl, 'Кур\'єр працює з телефона: бере замовлення, везе і закриває зміну', { kicker: 'Кабінет кур\'єра' });
  const ph = 2.75, pw = ph * 390 / 844;
  const cols = [
    ['courier-list.png', 'Замовлення', 'Нове приходить з кнопками «Беру» і «Відмовитись»'],
    ['courier-active.png', 'Доставка', 'Адреса, дзвінок, маршрут, сума і решта'],
    ['courier-shift.png', 'Зміна', 'Доставки, сума до виплати і готівка, яку треба здати'],
  ];
  const colW = 2.9, gap = 0.2;
  cols.forEach(([f, h, b], i) => {
    const cx = 0.45 + i * (colW + gap);
    screen(sl, f, cx, 1.5, pw, 390, 844);
    sl.addText([
      { text: h, options: { fontFace: HF, fontSize: 13, bold: true, color: C.ink, breakLine: true } },
      { text: b, options: { fontFace: BF, fontSize: 13, color: '3A434B' } },
    ], { x: cx + pw + 0.2, y: 1.5, w: colW - pw - 0.2, h: 2.2, margin: 0, valign: 'top', paraSpaceAfter: 4 });
  });
  sl.addText('Окремий застосунок не потрібен: кабінет відкривається в браузері телефона і додається на головний екран як іконка.', { x: 0.45, y: 4.7, w: 9.1, h: 0.45, fontFace: BF, fontSize: 13, color: '3A434B', margin: 0, valign: 'top' });
  demoNote(sl);
}

// 9. Статуси та доступи
{
  const sl = deck.addSlide(); base(sl);
  title(sl, 'Кожна дія змінює статус, і кожен бачить лише свій кабінет', { kicker: 'Статуси і доступи' });
  const hdr = (t) => ({ text: t, options: { bold: true, color: C.white, fill: { color: C.ink }, fontFace: HF, fontSize: 11 } });
  const rows = [
    [hdr('Дія'), hdr('Хто робить'), hdr('Клієнт бачить на сайті')],
    ['Нове замовлення з сайту', 'Клієнт', 'Замовлення прийнято, чекайте дзвінка'],
    ['«Прийняти»', 'Оператор', 'Прийнято'],
    ['«На кухню»', 'Оператор', 'Готується'],
    ['«Беру» і виїзд', 'Кур\'єр', 'Кур\'єр у дорозі'],
    ['«Доставлено»', 'Кур\'єр', 'Доставлено'],
  ];
  sl.addTable(rows, { x: 0.45, y: 1.5, w: 5.4, colW: [2.0, 1.2, 2.2], rowH: 0.42, fontFace: BF, fontSize: 12, color: C.ink, border: { type: 'solid', color: C.line, pt: 0.75 }, fill: { color: C.white }, valign: 'middle', margin: 0.08 });
  const roles = [
    ['Оператор', 'Замовлення, стоп-лист, призначення кур\'єрів. Не бачить виручку за місяць'],
    ['Кур\'єр', 'Лише свої замовлення і свою зміну'],
    ['Власник', 'Усе, плюс статистика, меню і ціни, працівники'],
  ];
  roles.forEach(([h, b], i) => {
    const y = 1.5 + i * 0.95;
    sl.addShape(deck.shapes.RECTANGLE, { x: 6.15, y, w: 3.4, h: 0.82, fill: { color: i === 2 ? C.ink : C.white }, line: { color: i === 2 ? C.ink : C.line, width: 0.75 } });
    sl.addText([
      { text: h, options: { fontFace: HF, bold: true, fontSize: 12, color: i === 2 ? C.white : C.ink, breakLine: true } },
      { text: b, options: { fontFace: BF, fontSize: 12, color: i === 2 ? 'C9D3DB' : '3A434B' } },
    ], { x: 6.3, y: y + 0.08, w: 3.1, h: 0.68, margin: 0, valign: 'top' });
  });
  sl.addText('Вхід за телефоном і паролем, кожна роль бачить тільки свої розділи.', { x: 6.15, y: 4.4, w: 3.4, h: 0.5, fontFace: BF, fontSize: 12, color: C.mut, margin: 0, valign: 'top' });
}

// 10. Наступні кроки
{
  const sl = deck.addSlide(); base(sl, { dark: true });
  title(sl, 'Для запуску потрібні сервер з базою, вхід за ролями і сповіщення', { dark: true });
  const steps = [
    ['Сервер і база замовлень', 'Власний VPS або Supabase, щоб усі кабінети бачили ті самі замовлення'],
    ['Вхід за ролями', 'Акаунти для операторів, кур\'єрів і власника'],
    ['Сповіщення', 'Звук в адмінці і дубль нових замовлень у Telegram'],
    ['Справжнє меню', 'Позиції, ціни та фото замість демо-даних'],
  ];
  steps.forEach(([h, b], i) => {
    const y = 1.4 + i * 0.82;
    sl.addText(String(i + 1).padStart(2, '0'), { x: 0.45, y, w: 0.6, h: 0.4, fontFace: HF, fontSize: 18, bold: true, color: C.brand, margin: 0 });
    sl.addText([
      { text: h, options: { fontFace: HF, bold: true, fontSize: 14, color: C.white, breakLine: true } },
      { text: b, options: { fontFace: BF, fontSize: 13, color: 'C9D3DB' } },
    ], { x: 1.1, y, w: 4.4, h: 0.72, margin: 0, valign: 'top' });
  });
  sl.addShape(deck.shapes.RECTANGLE, { x: 5.9, y: 1.4, w: 3.65, h: 3.3, fill: { color: '2A2D30' }, line: { color: '3A434B', width: 0.75 } });
  sl.addText([
    { text: 'Що потрібно вирішити', options: { fontFace: HF, bold: true, fontSize: 14, color: C.brand, breakLine: true } },
    { text: 'Скільки операторів і кур\'єрів на зміні', options: { bullet: true, breakLine: true } },
    { text: 'Як рахується оплата кур\'єрам: за доставку, за годину чи змішано', options: { bullet: true, breakLine: true } },
    { text: 'Чи потрібна онлайн-оплата на сайті', options: { bullet: true, breakLine: true } },
    { text: 'Чи друкувати чеки для кухні', options: { bullet: true } },
  ], { x: 6.1, y: 1.55, w: 3.3, h: 3.0, fontFace: BF, fontSize: 13, color: C.white, margin: 0, valign: 'top', paraSpaceAfter: 6 });
}

await deck.writeFile({ fileName: D + 'Povalchuk-admin-prototype.pptx' });
console.log('saved');
