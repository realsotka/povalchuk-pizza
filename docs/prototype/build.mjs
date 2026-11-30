// Генератор HTML-макетів екранів адмінки та кабінету кур'єра (прототип для презентації)
import fs from 'fs';
const dir = '/home/user/workspace/pv/proto';
const logoMark = fs.readFileSync(dir + '/logo-mark.svg', 'utf8');
const IC = JSON.parse(fs.readFileSync(dir + '/icons.json', 'utf8'));
const logoFull = fs.readFileSync(dir + '/logo-full.svg', 'utf8');

const css = `
@import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&family=Playfair+Display:wght@500;600&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
:root{--bg:#F3F8FD;--ink:#1E1E1E;--mut:#6B7680;--line:#E2EAF1;--brand:#76BCF3;--ice:#C7E4F8;--deep:#1F6FB2;
--new:#1F6FB2;--cook:#D9822B;--road:#3E9BE0;--done:#2E9D6A;--late:#D64545}
body{font-family:'Inter Tight',system-ui,sans-serif;color:var(--ink);background:var(--bg);font-size:14px;-webkit-font-smoothing:antialiased}
.app{display:flex;width:1440px;height:900px;overflow:hidden;position:relative}
.side{width:232px;background:#fff;border-right:1px solid var(--line);padding:22px 16px;display:flex;flex-direction:column;gap:4px;flex-shrink:0}
.side .lg{display:flex;align-items:center;gap:10px;padding:0 8px 22px}
.side .lg svg{width:46px;height:26px}
.side .lg b{font-size:16px;font-weight:700;letter-spacing:-.01em}
.side .lg small{display:block;font-size:11px;color:var(--mut);font-weight:500;text-transform:uppercase;letter-spacing:.08em}
.nav{display:flex;align-items:center;gap:11px;padding:10px 12px;font-weight:500;color:#3a434b;font-size:14px}
.nav svg{flex-shrink:0}
.nav.on{background:var(--ink);color:#fff}
.nav .bd{margin-left:auto;background:var(--brand);color:var(--ink);font-size:11px;font-weight:700;padding:2px 7px}
.nav.on .bd{background:var(--brand)}
.side .sp{flex:1}
.who{border-top:1px solid var(--line);padding:14px 8px 0;display:flex;gap:10px;align-items:center}
.av{width:34px;height:34px;background:var(--ice);display:grid;place-items:center;font-weight:700;color:var(--deep);flex-shrink:0}
.who b{display:block;font-size:13px}.who small{color:var(--mut);font-size:12px}
.main{flex:1;display:flex;flex-direction:column;min-width:0}
.top{height:68px;background:#fff;border-bottom:1px solid var(--line);display:flex;align-items:center;padding:0 28px;gap:16px}
.top h1{font-family:'Playfair Display',serif;font-weight:500;font-size:26px;letter-spacing:-.01em}
.top .dt{color:var(--mut);font-size:13px;margin-left:4px}
.top .r{margin-left:auto;display:flex;gap:10px;align-items:center}
.inp{border:1px solid var(--line);height:38px;padding:0 12px;display:flex;align-items:center;color:#98a2ab;width:260px;font-size:13px;background:#fbfdff}
.btn{height:38px;padding:0 16px;display:inline-flex;align-items:center;gap:8px;font-weight:600;font-size:13px;border:1px solid var(--ink);background:#fff;white-space:nowrap}
.btn.pr{background:var(--deep);border-color:var(--deep);color:#fff}
.btn.br{background:var(--brand);border-color:var(--brand);color:var(--ink)}
.btn.gh{border-color:var(--line)}
.btn.sm{height:30px;padding:0 11px;font-size:12px}
.tg{display:inline-flex;align-items:center;gap:8px;font-size:13px;color:#3a434b;font-weight:500}
.sw{width:34px;height:20px;background:var(--deep);position:relative;display:inline-block}
.sw:after{content:'';position:absolute;right:3px;top:3px;width:14px;height:14px;background:#fff}
.sw.off{background:#cfd8e0}.sw.off:after{right:auto;left:3px}
.body{padding:22px 28px;flex:1;overflow:hidden}
.strip{display:flex;gap:12px;margin-bottom:18px}
.kp{background:#fff;border:1px solid var(--line);padding:12px 16px;flex:1;display:flex;align-items:center;gap:12px}
.kp .n{font-size:24px;font-weight:600;letter-spacing:-.02em}
.kp .l{font-size:12px;color:var(--mut);line-height:1.3}
.dot{width:9px;height:9px;display:inline-block;flex-shrink:0}
.board{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;height:calc(100% - 82px)}
.col{background:#EAF2F9;padding:12px;display:flex;flex-direction:column;gap:10px;overflow:hidden}
.col h3{font-size:13px;font-weight:600;display:flex;align-items:center;gap:8px;text-transform:uppercase;letter-spacing:.06em;padding:2px 2px 4px}
.col h3 span.c{margin-left:auto;color:var(--mut);font-weight:600}
.card{background:#fff;padding:12px 13px;box-shadow:0 1px 0 rgba(30,30,30,.05),0 6px 16px -10px rgba(31,111,178,.25);display:flex;flex-direction:column;gap:7px;border:1px solid transparent}
.card.hot{border-color:var(--deep);box-shadow:0 0 0 3px rgba(31,111,178,.12)}
.card .h{display:flex;align-items:center;gap:8px}
.card .h b{font-size:15px}
.card .t{margin-left:auto;font-size:12px;font-weight:600;padding:2px 7px;background:#EEF3F8;color:#3a434b}
.card .t.lt{background:#FBE7E7;color:var(--late)}
.card .t.ok{background:#E4F3EC;color:var(--done)}
.card .a{font-size:13px;color:#3a434b}
.card .i{font-size:12px;color:var(--mut);line-height:1.4}
.card .f{display:flex;align-items:center;gap:8px;border-top:1px solid var(--line);padding-top:8px;margin-top:2px}
.card .f .s{font-weight:700;font-size:14px}
.card .f .p{font-size:12px;color:var(--mut)}
.card .f .btn{margin-left:auto}
.chip{font-size:11px;font-weight:600;padding:2px 7px;background:var(--ice);color:var(--deep);text-transform:uppercase;letter-spacing:.04em}
.chip.dk{background:var(--ink);color:#fff}
.cr{display:flex;align-items:center;gap:6px;font-size:12px;color:#3a434b}
.cr .av{width:20px;height:20px;font-size:10px}
.prog{height:4px;background:#EEF3F8;position:relative}.prog i{position:absolute;left:0;top:0;bottom:0;background:var(--cook)}
/* drawer */
.shade{position:absolute;inset:0;background:rgba(30,30,30,.32)}
.drawer{position:absolute;right:0;top:0;bottom:0;width:560px;background:#fff;display:flex;flex-direction:column;box-shadow:-20px 0 40px -20px rgba(0,0,0,.3)}
.dh{padding:22px 28px 18px;border-bottom:1px solid var(--line)}
.dh .row{display:flex;align-items:center;gap:10px}
.dh h2{font-family:'Playfair Display',serif;font-weight:500;font-size:30px}
.steps{display:flex;margin-top:16px}
.steps div{flex:1;font-size:12px;font-weight:600;color:var(--mut);padding-top:9px;border-top:3px solid var(--line)}
.steps div.on{border-color:var(--deep);color:var(--ink)}
.steps div.cur{border-color:var(--cook);color:var(--ink)}
.db{padding:18px 28px;display:flex;flex-direction:column;gap:16px;flex:1;overflow:hidden}
.sec h4{font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:var(--mut);margin-bottom:8px;font-weight:600}
.box{border:1px solid var(--line);padding:12px 14px}
.li{display:flex;justify-content:space-between;padding:6px 0;font-size:14px}
.li span:last-child{font-weight:600}
.li.tot{border-top:1px solid var(--line);margin-top:4px;padding-top:10px;font-size:16px}
.cour{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}
.cour div{border:1px solid var(--line);padding:9px 10px;font-size:13px}
.cour div b{display:block}
.cour div small{color:var(--mut);font-size:12px}
.cour div.sel{border-color:var(--deep);background:#EEF5FC}
.df{padding:16px 28px;border-top:1px solid var(--line);display:flex;gap:10px}
.df .btn{height:44px;font-size:14px}
/* tables */
.tbl{width:100%;border-collapse:collapse;font-size:13px}
.tbl th{text-align:left;font-size:11px;text-transform:uppercase;letter-spacing:.07em;color:var(--mut);font-weight:600;padding:10px 12px;border-bottom:1px solid var(--line)}
.tbl td{padding:15px 12px;border-bottom:1px solid var(--line)}
.tbl td.n,.tbl th.n{text-align:right;font-variant-numeric:tabular-nums}
.thumb{width:40px;height:40px;object-fit:cover;vertical-align:middle;margin-right:10px;background:#eef}
.panel{background:#fff;border:1px solid var(--line);padding:18px 20px}
.panel h3{font-size:15px;font-weight:600;display:flex;align-items:center;gap:10px;margin-bottom:12px}
.panel h3 .r{margin-left:auto;font-size:12px;color:var(--mut);font-weight:500}
.kpis{display:grid;grid-template-columns:repeat(5,1fr);gap:14px;margin-bottom:16px}
.kpi{background:#fff;border:1px solid var(--line);padding:16px 18px}
.kpi .l{font-size:12px;color:var(--mut);font-weight:500}
.kpi .n{font-size:30px;font-weight:600;letter-spacing:-.025em;margin:6px 0 4px}
.kpi .d{font-size:12px;font-weight:600;color:var(--done)}
.kpi .d.bad{color:var(--late)}
.kpi.dk{background:var(--ink);color:#fff;border-color:var(--ink)}.kpi.dk .l{color:#aab4bd}.kpi.dk .d{color:var(--brand)}
.seg{display:flex;border:1px solid var(--line);background:#fff}
.seg span{padding:8px 14px;font-size:13px;font-weight:500;color:#3a434b}
.seg span.on{background:var(--ink);color:#fff}
.g2{display:grid;grid-template-columns:2fr 1fr;gap:14px;margin-bottom:14px}
.body.fill{display:flex;flex-direction:column}.body.fill>.g3{flex:1}.g3{display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:14px}
.bar{display:flex;align-items:center;gap:10px;font-size:13px;margin:10px 0}
.bar .bl{width:140px;flex-shrink:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bar .bt{flex:1;height:10px;background:#EEF3F8;position:relative}
.bar .bt i{position:absolute;left:0;top:0;bottom:0;background:var(--brand)}
.bar .bv{width:62px;text-align:right;font-weight:600;font-variant-numeric:tabular-nums}
.leg{display:flex;gap:16px;font-size:12px;color:var(--mut)}
.leg span{display:inline-flex;align-items:center;gap:6px}
/* mobile */
.phone{width:390px;height:844px;background:var(--bg);overflow:hidden;position:relative;display:flex;flex-direction:column}
.mtop{background:#fff;padding:18px 18px 14px;border-bottom:1px solid var(--line)}
.mtop .row{display:flex;align-items:center;gap:10px}
.mtop svg{width:40px;height:22px}
.mtop h1{font-size:20px;font-weight:700;letter-spacing:-.01em}
.shift{margin-top:14px;background:var(--ink);color:#fff;padding:12px 14px;display:flex;align-items:center;gap:10px}
.shift b{font-size:14px}.shift small{color:#aab4bd;font-size:12px;display:block}
.mb{padding:14px 16px;display:flex;flex-direction:column;gap:12px;flex:1;overflow:hidden}
.mcard{background:#fff;padding:14px;box-shadow:0 6px 16px -10px rgba(31,111,178,.3);display:flex;flex-direction:column;gap:8px}
.mcard.hot{outline:2px solid var(--deep)}
.mcard .h{display:flex;align-items:center;gap:8px}.mcard .h b{font-size:16px}
.mcard .ad{font-size:15px;font-weight:600}
.mcard .mt{font-size:13px;color:var(--mut)}
.mbtn{height:50px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:15px;border:1px solid var(--ink);background:#fff;gap:8px}
.mbtn.pr{background:var(--deep);color:#fff;border-color:var(--deep)}
.mbtn.br{background:var(--brand);border-color:var(--brand)}
.mrow{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.tabs{display:flex;background:#fff;border-top:1px solid var(--line);height:64px}
.tabs div{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:11px;font-weight:600;color:var(--mut)}
.tabs div svg{width:22px;height:22px}
.tabs div.on{color:var(--deep)}
.map{height:300px;position:relative;background:#E7EFF6;overflow:hidden}
.pay{background:var(--ice);padding:12px 14px;display:flex;justify-content:space-between;align-items:center}
.pay b{font-size:20px}
`;


function sidebar(items, who) {
  return `<aside class="side"><div class="lg">${logoMark}<div><b>Povalchuk</b><small>${who.area}</small></div></div>
  ${items.map(([t, on, bd, ic]) => `<div class="nav ${on ? 'on' : ''}">${IC[ic] || ''}${t}${bd ? `<span class="bd">${bd}</span>` : ''}</div>`).join('')}
  <div class="sp"></div>
  <div class="who"><div class="av">${who.ini}</div><div><b>${who.name}</b><small>${who.role}</small></div></div></aside>`;
}
const page = (body, w = 1440, h = 900) => `<!doctype html><html lang="uk"><head><meta charset="utf-8"><style>${css} body{width:${w}px;height:${h}px}</style></head><body>${body}</body></html>`;

// ---------- Оператор ----------
const opSide = sidebar([['Замовлення', 1, '3', 'orders'], ['Нове замовлення', 0, '', 'plus'], ['Стоп-лист', 0, '2', 'stop'], ['Кур\'єри', 0, '', 'bike'], ['Історія', 0, '', 'history']], { area: 'Оператор', ini: 'ОК', name: 'Олена Коваль', role: 'Зміна 10:00 – 22:00' });

const card = (o) => `<div class="card ${o.hot ? 'hot' : ''}">
 <div class="h"><b>№${o.id}</b>${o.chip ? `<span class="chip ${o.chipDk ? 'dk' : ''}">${o.chip}</span>` : ''}<span class="t ${o.tc || ''}">${o.t}</span></div>
 <div class="a">${o.a}</div><div class="i">${o.i}</div>
 ${o.prog != null ? `<div class="prog"><i style="width:${o.prog}%"></i></div>` : ''}
 ${o.cr ? `<div class="cr"><span class="av">${o.cr[0]}</span>${o.cr}</div>` : ''}
 <div class="f"><span class="s">${o.s} грн</span><span class="p">${o.p}</span>${o.btn ? `<span class="btn sm ${o.bc || ''}">${o.btn}</span>` : ''}</div></div>`;

const cols = [
  ['Нові', 'var(--new)', 3, [
    { id: 1052, hot: 1, chip: 'Сайт', t: '1 хв', a: 'вул. Київська, 34, кв. 12', i: 'Пепероні 40 см × 1, Цезар з куркою × 1, Кола × 2', s: 566, p: 'Готівка, решта з 1000', btn: 'Прийняти', bc: 'pr' },
    { id: 1051, hot: 1, chip: 'Сайт', t: '3 хв', a: 'просп. Миру, 7', i: 'Морська 30 см × 2, Лимонад × 1', s: 617, p: 'Картка кур\'єру', btn: 'Прийняти', bc: 'pr' },
    { id: 1050, chip: 'Телефон', chipDk: 1, t: '4 хв', a: 'Самовивіз о 19:30', i: 'Маргарита 30 см × 1, Картопля фрі × 1', s: 248, p: 'Готівка', btn: 'Прийняти', bc: 'pr' },
  ]],
  ['Готуються', 'var(--cook)', 4, [
    { id: 1049, t: '12 хв', a: 'вул. Велика Бердичівська, 18', i: 'Чотири сири 40 см × 1, Тірамісу × 2', s: 577, p: 'Картка', prog: 70, btn: 'Готово', bc: '' },
    { id: 1048, t: '9 хв', a: 'вул. Пушкінська, 3, кв. 41', i: 'Діабло 30 см × 1, Нагетси × 1', s: 398, p: 'Готівка', prog: 50, btn: 'Готово' },
    { id: 1047, t: '6 хв', a: 'вул. Чуднівська, 102', i: 'Барбекю 40 см × 2, Кола × 2', s: 756, p: 'Картка', prog: 35, btn: 'Готово' },
  ]],
  ['У дорозі', 'var(--road)', 3, [
    { id: 1044, t: '31 хв', tc: 'lt', a: 'вул. Хлібна, 15', i: 'Гавайська 40 см × 1, Грецький × 1', s: 458, p: 'Готівка', cr: 'Андрій Ш.', btn: 'Подзвонити' },
    { id: 1045, t: '14 хв', a: 'бульв. Новий, 9', i: 'Пепероні 30 см × 2', s: 378, p: 'Картка', cr: 'Максим Л.' },
    { id: 1046, t: '8 хв', a: 'вул. Перемоги, 52', i: 'Вершкова з лососем 30 см × 1', s: 319, p: 'Готівка', cr: 'Андрій Ш.' },
  ]],
  ['Доставлено', 'var(--done)', 38, [
    { id: 1043, t: '36 хв', tc: 'ok', a: 'вул. Київська, 77', i: 'Маргарита 40 см × 1', s: 279, p: 'Картка', cr: 'Максим Л.' },
    { id: 1042, t: '42 хв', tc: 'ok', a: 'вул. Шевченка, 21', i: 'Морська 40 см × 1, Кола × 1', s: 428, p: 'Готівка', cr: 'Ірина Б.' },
    { id: 1041, t: '29 хв', tc: 'ok', a: 'вул. Михайлівська, 6', i: 'Чізкейк × 2', s: 298, p: 'Картка', cr: 'Ірина Б.' },
  ]],
];

const boardHtml = `<div class="app">${opSide}<div class="main">
<div class="top"><h1>Замовлення</h1><span class="dt">Понеділок, 30 листопада</span>
<div class="r"><div class="inp">Пошук: номер, телефон, адреса</div><span class="tg"><span class="sw"></span>Звук нових</span><span class="btn pr">+ Замовлення по телефону</span></div></div>
<div class="body">
<div class="strip">
<div class="kp"><span class="dot" style="background:var(--new)"></span><span class="n">3</span><span class="l">нові, чекають<br>підтвердження</span></div>
<div class="kp"><span class="dot" style="background:var(--cook)"></span><span class="n">4</span><span class="l">на кухні</span></div>
<div class="kp"><span class="dot" style="background:var(--road)"></span><span class="n">3</span><span class="l">у дорозі, 1 запізнюється</span></div>
<div class="kp"><span class="dot" style="background:var(--done)"></span><span class="n">38</span><span class="l">доставлено<br>сьогодні</span></div>
<div class="kp" style="flex:1.3"><span class="n">16 920</span><span class="l">грн за зміну<br>середній чек 352 грн</span></div>
</div>
<div class="board">${cols.map(([n, c, k, list]) => `<div class="col"><h3><span class="dot" style="background:${c}"></span>${n}<span class="c">${k}</span></h3>${list.map(card).join('')}</div>`).join('')}</div>
</div></div>`;

fs.writeFileSync(dir + '/op-board.html', page(boardHtml + '</div>'));

const drawer = `<div class="shade"></div><div class="drawer">
<div class="dh"><div class="row"><h2>Замовлення №1048</h2><span class="chip">Сайт</span><span style="margin-left:auto;color:var(--mut);font-size:13px">створено 18:42 · 9 хв тому</span></div>
<div class="steps"><div class="on">Прийнято</div><div class="cur">Готується</div><div>У дорозі</div><div>Доставлено</div></div></div>
<div class="db">
<div class="sec"><h4>Клієнт</h4><div class="box" style="display:flex;align-items:center;gap:12px"><div><b style="font-size:15px">Тарас</b><div style="color:var(--mut);font-size:13px;margin-top:2px">+38 (097) 412-55-10 · 6-те замовлення</div></div><span class="btn sm" style="margin-left:auto">Подзвонити</span></div></div>
<div class="sec"><h4>Доставка</h4><div class="box"><b>вул. Пушкінська, 3, кв. 41</b><div style="color:var(--mut);font-size:13px;margin-top:4px">Під'їзд 2, домофон 41. Якнайшвидше</div></div></div>
<div class="sec"><h4>Склад</h4><div class="box">
<div class="li"><span>Діабло, 30 см × 1</span><span>209 грн</span></div>
<div class="li"><span>Нагетси × 1</span><span>129 грн</span></div>
<div class="li"><span>Доставка</span><span>60 грн</span></div>
<div class="li tot"><span>Разом · готівка, решта з 500</span><span>398 грн</span></div></div></div>
<div class="sec"><h4>Кур'єр</h4><div class="cour">
<div class="sel"><b>Андрій Ш.</b><small>повертається · 6 хв</small></div><div><b>Максим Л.</b><small>у дорозі · 2 замовл.</small></div><div><b>Ірина Б.</b><small>вільна</small></div></div></div>
</div>
<div class="df"><span class="btn br" style="flex:1;justify-content:center">Готово, передати кур'єру</span><span class="btn gh">Друк чека</span><span class="btn gh" style="color:var(--late)">Скасувати</span></div>
</div>`;
fs.writeFileSync(dir + '/op-order.html', page(boardHtml + drawer + '</div>'));

// стоп-лист
const items = [
  ['pizza-margherita', 'Маргарита', 'Піца', 1, 23], ['pizza-pepperoni', 'Пепероні', 'Піца', 1, 31], ['pizza-salmon', 'Вершкова з лососем', 'Піца', 0, 0],
  ['pizza-seafood', 'Морська', 'Піца', 1, 12], ['pizza-4cheese', 'Чотири сири', 'Піца', 1, 9], ['snack-nuggets', 'Нагетси', 'Закуски', 0, 0],
  ['salad-caesar', 'Цезар з куркою', 'Салати', 1, 11], ['dessert-tiramisu', 'Тірамісу', 'Десерти', 1, 8], ['drink-orange', 'Апельсиновий фреш', 'Напої', 1, 6],
];
const img = (n) => `file://../../client/public/img/${n}.webp`;
const stopHtml = `<div class="app">${sidebar([['Замовлення', 0, '3', 'orders'], ['Нове замовлення', 0, '', 'plus'], ['Стоп-лист', 1, '2', 'stop'], ['Кур\'єри', 0, '', 'bike'], ['Історія', 0, '', 'history']], { area: 'Оператор', ini: 'ОК', name: 'Олена Коваль', role: 'Зміна 10:00 – 22:00' })}<div class="main">
<div class="top"><h1>Стоп-лист</h1><span class="dt">Вимкнені позиції одразу зникають з сайту</span><div class="r"><div class="inp">Пошук позиції</div></div></div>
<div class="body" style="display:grid;grid-template-columns:1fr 360px;gap:16px">
<div class="panel" style="padding:6px 8px">
<div style="display:flex;gap:8px;padding:12px 12px 6px"><div class="seg"><span class="on">Усі</span><span>Піца</span><span>Закуски</span><span>Салати</span><span>Десерти</span><span>Напої</span></div></div>
<table class="tbl"><tr><th>Позиція</th><th>Категорія</th><th class="n">Продано сьогодні</th><th>Статус</th><th>На сайті</th></tr>
${items.map(([im, n, c, on, s]) => `<tr><td><img class="thumb" src="${img(im)}"><b>${n}</b></td><td>${c}</td><td class="n">${s}</td><td>${on ? '<span class="chip" style="background:#E4F3EC;color:var(--done)">В наявності</span>' : '<span class="chip" style="background:#FBE7E7;color:var(--late)">Немає до 22:00</span>'}</td><td><span class="sw ${on ? '' : 'off'}"></span></td></tr>`).join('')}
</table></div>
<div style="display:flex;flex-direction:column;gap:14px">
<div class="panel"><h3>Зараз у стопі</h3>
<div class="box" style="margin-bottom:8px"><b>Вершкова з лососем</b><div style="color:var(--mut);font-size:13px;margin-top:3px">Закінчився лосось · вимкнула Олена о 17:10</div></div>
<div class="box"><b>Нагетси</b><div style="color:var(--mut);font-size:13px;margin-top:3px">Чекаємо поставку · до 22:00</div></div></div>
<div class="panel"><h3>Як це працює</h3><div style="font-size:13px;color:#3a434b;line-height:1.55">Позиція в стопі показується на сайті як «Тимчасово немає», її не можна додати в кошик. Наступного дня стоп знімається автоматично, якщо не вибрано «до ручного зняття».</div></div>
</div></div></div></div>`;
fs.writeFileSync(dir + '/op-stop.html', page(stopHtml));

// ---------- Власник ----------
const owSide = (on) => sidebar([['Огляд', on === 0, '', 'chart'], ['Продажі', on === 1, '', 'sales'], ['Меню і ціни', 0, '', 'menu'], ['Кур\'єри', on === 2, '', 'bike'], ['Клієнти', 0, '', 'users'], ['Працівники', 0, '', 'staff'], ['Налаштування', 0, '', 'gear']], { area: 'Власник', ini: 'ПВ', name: 'Повальчук', role: 'Власник' });

// графік виручки за 30 днів
const rev = [11.2, 12.8, 10.9, 13.5, 16.8, 19.4, 17.9, 11.6, 12.1, 11.4, 14.2, 17.6, 20.3, 18.4, 12.0, 12.9, 13.3, 14.8, 18.1, 21.2, 19.6, 12.7, 13.6, 12.2, 15.1, 18.9, 22.4, 20.1, 13.4, 14.1];
const prev = rev.map((v, i) => +(v * (0.86 + ((i * 7) % 10) / 100)).toFixed(1));
function revChart(w, h) {
  const max = 24, pl = 40, pb = 26, cw = w - pl - 10, ch = h - pb - 10, bw = cw / rev.length;
  let s = `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg" font-family="Inter Tight" font-size="11" fill="#6B7680">`;
  for (let g = 0; g <= 4; g++) { const y = 10 + ch - ch * g / 4; s += `<line x1="${pl}" x2="${w - 10}" y1="${y}" y2="${y}" stroke="#E2EAF1"/><text x="${pl - 8}" y="${y + 4}" text-anchor="end">${g * 6} тис</text>`; }
  rev.forEach((v, i) => { const bh = ch * v / max, x = pl + i * bw + 3; s += `<rect x="${x}" y="${10 + ch - bh}" width="${bw - 6}" height="${bh}" fill="${i === rev.length - 1 ? '#1F6FB2' : '#76BCF3'}"/>`; if (i % 5 === 0) s += `<text x="${x + (bw - 6) / 2}" y="${h - 6}" text-anchor="middle">${i + 1} лис</text>`; });
  s += `<polyline fill="none" stroke="#1E1E1E" stroke-width="1.6" stroke-dasharray="4 3" points="${prev.map((v, i) => `${pl + i * bw + bw / 2},${10 + ch - ch * v / max}`).join(' ')}"/>`;
  return s + '</svg>';
}
function donut(parts) {
  let a = -Math.PI / 2, s = `<svg width="170" height="170" viewBox="0 0 170 170">`;
  parts.forEach(([v, c]) => { const a2 = a + v / 100 * Math.PI * 2, r = 70, R = 48; const p = (an, rr) => `${85 + rr * Math.cos(an)},${85 + rr * Math.sin(an)}`; const lg = a2 - a > Math.PI ? 1 : 0; s += `<path d="M${p(a, r)} A${r},${r} 0 ${lg} 1 ${p(a2, r)} L${p(a2, R)} A${R},${R} 0 ${lg} 0 ${p(a, R)} Z" fill="${c}"/>`; a = a2; });
  return s + `<text x="85" y="82" text-anchor="middle" font-family="Inter Tight" font-size="22" font-weight="600" fill="#1E1E1E">1 486</text><text x="85" y="100" text-anchor="middle" font-family="Inter Tight" font-size="11" fill="#6B7680">замовлень</text></svg>`;
}
const hours = [2, 4, 9, 14, 11, 8, 7, 10, 16, 24, 27, 19, 9]; // 10..22
function hoursChart(w, h) {
  const max = 28, bw = (w - 10) / hours.length; let s = `<svg width="${w}" height="${h}" font-family="Inter Tight" font-size="11" fill="#6B7680">`;
  hours.forEach((v, i) => { const bh = (h - 24) * v / max; s += `<rect x="${i * bw + 3}" y="${h - 20 - bh}" width="${bw - 6}" height="${bh}" fill="${v >= 24 ? '#1F6FB2' : '#C7E4F8'}"/>`; if (i % 2 === 0) s += `<text x="${i * bw + bw / 2}" y="${h - 4}" text-anchor="middle">${10 + i}:00</text>`; });
  return s + '</svg>';
}
const top = [['Пепероні', 412, 100], ['Маргарита', 356, 86], ['Морська', 284, 69], ['Чотири сири', 241, 58], ['Барбекю', 198, 48], ['Кола', 517, 0]];

const owDash = `<div class="app">${owSide(0)}<div class="main">
<div class="top"><h1>Огляд</h1><span class="dt">1 – 30 листопада 2026 · порівняння з жовтнем</span>
<div class="r"><div class="seg"><span>Сьогодні</span><span>Тиждень</span><span class="on">Місяць</span><span>Свій період</span></div><span class="btn gh">Експорт у Excel</span></div></div>
<div class="body fill" style="padding-top:18px">
<div class="kpis">
<div class="kpi dk"><div class="l">Виручка</div><div class="n">468 940 грн</div><div class="d">+11,8% до жовтня</div></div>
<div class="kpi"><div class="l">Замовлень</div><div class="n">1 486</div><div class="d">+9,2%</div></div>
<div class="kpi"><div class="l">Середній чек</div><div class="n">316 грн</div><div class="d">+2,4%</div></div>
<div class="kpi"><div class="l">Середній час доставки</div><div class="n">41 хв</div><div class="d bad">+3 хв</div></div>
<div class="kpi"><div class="l">Нові клієнти</div><div class="n">312</div><div class="d">повторні 46%</div></div>
</div>
<div class="g2">
<div class="panel"><h3>Виручка по днях<span class="r leg"><span><span class="dot" style="background:#76BCF3"></span>листопад</span><span><span style="width:16px;border-top:2px dashed #1E1E1E;display:inline-block"></span>жовтень</span></span></h3>${revChart(760, 290)}</div>
<div class="panel"><h3>Звідки замовлення</h3><div style="display:flex;align-items:center;gap:18px">${donut([[64, '#1F6FB2'], [28, '#76BCF3'], [8, '#1E1E1E']])}
<div style="display:flex;flex-direction:column;gap:12px;font-size:13px">
<div><span class="dot" style="background:#1F6FB2"></span> <b>Сайт</b><div style="color:var(--mut)">951 · 64%</div></div>
<div><span class="dot" style="background:#76BCF3"></span> <b>Телефон</b><div style="color:var(--mut)">416 · 28%</div></div>
<div><span class="dot" style="background:#1E1E1E"></span> <b>Самовивіз</b><div style="color:var(--mut)">119 · 8%</div></div></div></div></div>
</div>
<div class="g3">
<div class="panel"><h3>Топ позицій<span class="r">шт за місяць</span></h3>${top.slice(0, 5).map(([n, v, p]) => `<div class="bar"><span class="bl">${n}</span><span class="bt"><i style="width:${p}%"></i></span><span class="bv">${v}</span></div>`).join('')}</div>
<div class="panel"><h3>Пікові години<span class="r">середнє замовлень</span></h3>${hoursChart(320, 210)}</div>
<div class="panel"><h3>Варто звернути увагу</h3><div style="display:flex;flex-direction:column;gap:9px;font-size:13px;line-height:1.45">
<div class="box">У п'ятницю й суботу з 19:00 до 21:00 доставка в середньому 52 хв. Потрібен ще один кур'єр.</div>
<div class="box">Скасовано 23 замовлення (1,5%), найчастіша причина: клієнт не відповідає.</div></div></div>
</div></div></div></div>`;
fs.writeFileSync(dir + '/owner-dash.html', page(owDash));

// Кур'єри і клієнти
const couriers = [['Андрій Шевчук', 412, 36, 9, '4,9', 32960], ['Максим Литвин', 388, 39, 14, '4,8', 31040], ['Ірина Бондар', 351, 34, 5, '5,0', 28080], ['Олег Ткач', 193, 47, 21, '4,6', 15440]];
const dist = [[ 'до 30 хв', 34], ['30–45 хв', 41], ['45–60 хв', 18], ['понад 60 хв', 7]];
const owCour = `<div class="app">${owSide(2)}<div class="main">
<div class="top"><h1>Кур'єри та доставка</h1><span class="dt">1 – 30 листопада 2026</span>
<div class="r"><div class="seg"><span>Тиждень</span><span class="on">Місяць</span><span>Свій період</span></div><span class="btn gh">Експорт у Excel</span></div></div>
<div class="body fill" style="padding-top:18px">
<div class="kpis" style="grid-template-columns:repeat(4,1fr)">
<div class="kpi"><div class="l">Доставок</div><div class="n">1 344</div><div class="d">+8,7%</div></div>
<div class="kpi"><div class="l">Вчасно, до 60 хв</div><div class="n">93%</div><div class="d">ціль 95%</div></div>
<div class="kpi"><div class="l">Нараховано кур'єрам</div><div class="n">107 520 грн</div><div class="d" style="color:var(--mut)">80 грн за доставку</div></div>
<div class="kpi"><div class="l">Середня оцінка клієнтів</div><div class="n">4,8</div><div class="d">з 5, 640 відгуків</div></div>
</div>
<div class="g2" style="grid-template-columns:1.75fr 1fr">
<div class="panel" style="padding:14px 8px 4px"><h3 style="padding:0 12px">Результати кур'єрів</h3>
<table class="tbl"><tr><th>Кур'єр</th><th class="n">Доставок</th><th class="n">Середній час</th><th class="n">Запізнень</th><th class="n">Оцінка</th><th class="n">Нараховано</th></tr>
${couriers.map(([n, d, t, l, r, s]) => `<tr><td><b>${n}</b></td><td class="n">${d}</td><td class="n">${t} хв</td><td class="n" style="${l > 15 ? 'color:var(--late);font-weight:600' : ''}">${l}</td><td class="n">${r}</td><td class="n"><b>${s.toLocaleString('uk-UA')} грн</b></td></tr>`).join('')}
</table></div>
<div class="panel"><h3>Час доставки<span class="r">частка замовлень</span></h3>
${dist.map(([n, v]) => `<div class="bar"><span class="bl" style="width:96px">${n}</span><span class="bt" style="height:16px"><i style="width:${v * 2.2}%;background:${n.includes('понад') ? '#D64545' : '#76BCF3'}"></i></span><span class="bv">${v}%</span></div>`).join('')}
<div style="font-size:13px;color:var(--mut);margin-top:12px;line-height:1.5">Час рахується від підтвердження оператором до позначки «Доставлено» в кабінеті кур'єра.</div></div>
</div>
<div class="g3" style="grid-template-columns:1fr 1fr 1fr">
<div class="panel"><h3>Райони доставки</h3>${[['Центр', 100, 452], ['Богунія', 71, 321], ['Корбутівка', 52, 236], ['Мальованка', 39, 177], ['Крошня', 22, 98], ['Смоківка', 13, 60]].map(([n, p, v]) => `<div class="bar"><span class="bl" style="width:96px">${n}</span><span class="bt"><i style="width:${p}%"></i></span><span class="bv">${v}</span></div>`).join('')}</div>
<div class="panel"><h3>Клієнти</h3><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
<div class="box"><div style="font-size:24px;font-weight:600">46%</div><div style="font-size:12px;color:var(--mut)">замовили повторно</div></div>
<div class="box"><div style="font-size:24px;font-weight:600">2,3</div><div style="font-size:12px;color:var(--mut)">замовлення на клієнта</div></div></div><div style="font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:var(--mut);font-weight:600;margin:16px 0 4px">Найактивніші</div>${[['Тарас К.', 14, '4 320'], ['Олена М.', 11, '3 410'], ['Ігор П.', 9, '2 980']].map(([n, k, v]) => `<div class="li" style="border-bottom:1px solid var(--line)"><span style="font-weight:500">${n} · ${k} замовлень</span><span>${v} грн</span></div>`).join('')}</div>
<div class="panel"><h3>Скасування</h3>${[['Клієнт не відповідає', 100, 11], ['Довге очікування', 64, 7], ['Помилка в адресі', 45, 5]].map(([n, p, v]) => `<div class="bar"><span class="bl">${n}</span><span class="bt"><i style="width:${p}%;background:#1E1E1E"></i></span><span class="bv" style="width:30px">${v}</span></div>`).join('')}<div class="box" style="margin-top:14px;font-size:13px;line-height:1.5"><b>23 з 1 486 замовлень, 1,5%</b><div style="color:var(--mut)">Оператор вибирає причину при скасуванні, тому статистика збирається сама.</div></div></div>
</div></div></div></div>`;
fs.writeFileSync(dir + '/owner-couriers.html', page(owCour));

// ---------- Кур'єр (мобільний) ----------
const tabs = (on) => `<div class="tabs">${[['Замовлення','orders'], ['Карта','map'], ['Зміна','clock'], ['Профіль','user']].map(([t, ic], i) => `<div class="${i === on ? 'on' : ''}">${IC[ic]}${t}</div>`).join('')}</div>`;
const mList = `<div class="phone"><div class="mtop"><div class="row">${logoMark}<h1>Мої замовлення</h1><span class="av" style="margin-left:auto">АШ</span></div>
<div class="shift"><span class="dot" style="background:#5BD69A;width:10px;height:10px"></span><div><b>На зміні · 4 год 12 хв</b><small>9 доставок · 720 грн</small></div><span class="btn sm" style="margin-left:auto;background:transparent;color:#fff;border-color:#55606a">Завершити</span></div></div>
<div class="mb">
<div style="font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.07em;color:var(--mut)">Нове для вас</div>
<div class="mcard hot"><div class="h"><b>№1048</b><span class="chip" style="background:#FDF0E2;color:var(--cook)">Готується · 4 хв</span></div>
<div class="ad">вул. Пушкінська, 3, кв. 41</div><div class="mt">1,8 км · Діабло 30 см, Нагетси · готівка 398 грн</div>
<div class="mrow"><span class="mbtn">Відмовитись</span><span class="mbtn pr">Беру</span></div></div>
<div style="font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.07em;color:var(--mut);margin-top:4px">У дорозі · 2</div>
<div class="mcard"><div class="h"><b>№1044</b><span class="chip" style="background:#FBE7E7;color:var(--late)">31 хв</span></div><div class="ad">вул. Хлібна, 15</div><div class="mt">Готівка 458 грн · решта з 500</div></div>
<div class="mcard"><div class="h"><b>№1046</b><span class="chip">8 хв</span></div><div class="ad">вул. Перемоги, 52</div><div class="mt">Оплачено карткою</div></div>
</div>${tabs(0)}</div>`;

const mapSvg = `<svg width="390" height="100%" viewBox="0 0 390 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
<rect width="390" height="300" fill="#E7EFF6"/>
<g fill="#F7FAFD">${[[20, 20, 90, 60], [130, 15, 110, 70], [260, 25, 110, 55], [15, 110, 80, 80], [120, 105, 70, 90], [210, 100, 160, 60], [30, 215, 120, 70], [175, 210, 90, 75], [285, 180, 90, 100]].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join('')}</g>
<path d="M0 95 H390 M0 200 H390 M115 0 V300 M200 0 V300 M275 90 L390 175" stroke="#fff" stroke-width="10"/>
<rect x="300" y="30" width="60" height="40" fill="#D6EBD9"/>
<polyline points="60,250 115,250 115,200 200,200 200,95 300,95" fill="none" stroke="#1F6FB2" stroke-width="5" stroke-linejoin="miter"/>
<rect x="50" y="240" width="20" height="20" fill="#1E1E1E"/><text x="60" y="254" font-size="11" fill="#fff" text-anchor="middle" font-family="Inter Tight" font-weight="700">P</text>
<rect x="290" y="72" width="22" height="22" fill="#1F6FB2"/><rect x="297" y="94" width="8" height="8" fill="#1F6FB2"/>
<rect x="232" y="16" width="146" height="30" fill="#fff"/><text x="244" y="36" font-size="13" font-family="Inter Tight" font-weight="600" fill="#1E1E1E">1,8 км · 7 хв</text>
</svg>`;
const mActive = `<div class="phone"><div class="mtop" style="padding-bottom:12px"><div class="row">${IC.back}<h1>№1048</h1><span class="chip" style="margin-left:auto;background:#DDEEFB">У дорозі</span></div></div>
<div class="map" style="height:300px">${mapSvg}</div>
<div class="mb" style="gap:10px">
<div><div style="font-size:21px;font-weight:700;letter-spacing:-.01em">вул. Пушкінська, 3, кв. 41</div><div class="mt" style="font-size:13px;color:var(--mut);margin-top:3px">Під'їзд 2, домофон 41 · Тарас</div></div>
<div class="mrow"><span class="mbtn">Подзвонити</span><span class="mbtn">Маршрут</span></div>
<div class="pay"><div><div style="font-size:12px;color:#3a434b">Готівка · решта з 500</div><b>398 грн</b></div><div style="text-align:right;font-size:12px;color:#3a434b">Діабло 30 см × 1<br>Нагетси × 1</div></div>
<span class="mbtn pr" style="height:56px;font-size:16px">Доставлено</span>
<div style="display:flex;justify-content:space-between;font-size:13px;color:var(--mut);padding:4px 2px"><span>Проблема з адресою чи оплатою?</span><b style="color:var(--deep)">Написати оператору</b></div>
<div class="mcard" style="gap:6px;padding:12px 14px"><div style="font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:var(--mut);font-weight:600">Хронологія</div>
${[['18:42','Замовлення прийняте оператором'],['18:58','Піца готова, ви забрали замовлення'],['19:01','Клієнт бачить: «Кур\'єр у дорозі»']].map(([t,x])=>`<div style="display:flex;gap:12px;font-size:13px"><b style="width:40px">${t}</b><span style="color:#3a434b">${x}</span></div>`).join('')}</div>
</div></div>`;

const mShift = `<div class="phone"><div class="mtop"><div class="row">${logoMark}<h1>Моя зміна</h1></div>
<div class="seg" style="margin-top:14px"><span class="on" style="flex:1;text-align:center">Сьогодні</span><span style="flex:1;text-align:center">Тиждень</span><span style="flex:1;text-align:center">Місяць</span></div></div>
<div class="mb">
<div class="mcard" style="background:var(--ink);color:#fff"><div style="font-size:12px;color:#aab4bd">До виплати за сьогодні</div><div style="font-size:34px;font-weight:600;letter-spacing:-.02em">720 грн</div><div style="font-size:12px;color:var(--brand)">9 доставок × 80 грн</div></div>
<div class="mrow"><div class="mcard"><div class="mt">Готівка на руках</div><div style="font-size:20px;font-weight:700">1 846 грн</div><div class="mt">здати в закладі</div></div><div class="mcard"><div class="mt">Середній час</div><div style="font-size:20px;font-weight:700">34 хв</div><div class="mt">24 км за зміну</div></div></div>
<div style="font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.07em;color:var(--mut);margin-top:2px">Доставлені</div>
${[['1043', 'вул. Київська, 77', '18:21', '279'], ['1040', 'вул. Шевченка, 9', '17:56', '412'], ['1036', 'вул. Хлібна, 30', '17:12', '338'], ['1031', 'просп. Миру, 14', '16:40', '506']].map(([n, a, t, s]) => `<div class="mcard" style="flex-direction:row;align-items:center;padding:11px 14px"><div><b>№${n}</b> <span class="mt">· ${t}</span><div class="mt">${a}</div></div><b style="margin-left:auto">${s} грн</b></div>`).join('')}
</div>${tabs(2)}</div>`;

fs.writeFileSync(dir + '/courier-list.html', page(mList, 390, 844));
fs.writeFileSync(dir + '/courier-active.html', page(mActive, 390, 844));
fs.writeFileSync(dir + '/courier-shift.html', page(mShift, 390, 844));
console.log('ok');
