// Builds the Dual Lens playbook PDFs (A5, 11 pages, EN and RU) into public/playbook/.
// Usage: node scripts/make-playbook.mjs   (needs Playwright with Chromium available)
// The text follows src/content/articles/*/dual-lens.md: update both together.
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'public/playbook');
const font = (p) => pathToFileURL(path.join(root, 'node_modules', p)).href;

const copy = {
  ru: {
    file: 'dual-lens-playbook-ru.pdf',
    name: 'Двойная оптика',
    author: 'Евгений Неверов',
    build: 'Строим', buy: 'Покупают',
    cover: { h: 'Двойная оптика', p: 'Плейбук: как оценить продуктовое решение из двух кресел за одну встречу' },
    why: {
      h: 'Хорошие идеи, оценённые из одного кресла',
      p: [
        'Большинство продуктовых лидеров выросли в одном кресле. Одни пришли из создания продукта: разработки, дизайна, продакшена. Другие пришли со стороны рынка: дистрибуции, паблишинга, партнёрств, продаж. Каждое кресло видит настоящие вещи, и у каждого есть слепое пятно.',
        'Шесть с половиной лет я был сооснователем и CPO игровой компании, потом отвечал за роадмап платформы в Xsolla. С одной стороны стола я строил продукты, с другой видел, что с ними происходит в магазине, канале или на платформе.',
      ],
      big: 'Самые дорогие ошибки, которые я видел, были хорошими идеями. Их оценили из одного кресла.',
    },
    lenses: {
      h: 'Две оптики, одно решение',
      p: [
        'Привычная триада «желанность, реализуемость, жизнеспособность» сворачивает весь внешний мир в один поздний вопрос. На практике это звучит как «с дистрибуцией разберёмся после релиза».',
        'Там, где бизнес зависит от канала, дистрибуция и правила платформы определяют результат не меньше, чем сам продукт. Поэтому здесь взгляд снаружи равноправен взгляду изнутри.',
      ],
      rule: 'Обе оптики говорят об одном решении на одной встрече, а не по очереди с разницей в полгода.',
    },
    builder: {
      h: 'Оптика строителя', sub: 'Взгляд изнутри продукта',
      d: [
        ['Желанность', 'Есть ли реальная боль, нужно ли это пользователю?'],
        ['Реализуемость', 'Потянет ли команда, технически и организационно?'],
        ['Крафт', 'Дотянем ли до качества, на котором держится бренд?'],
      ],
      trapT: 'Если говорит только это кресло',
      trap: '«Построим, и они придут». Команда полирует продукт, а каналы, цена и платформенные риски остаются непроверенными.',
    },
    buyer: {
      h: 'Оптика покупателя', sub: 'Взгляд со стороны канала',
      d: [
        ['Доносимость', 'Найдёт ли это пользователь? Можно ли обнаружить продукт в этом канале?'],
        ['Экономика', 'Сходится ли математика после комиссий, стоимости привлечения и доли платформы?'],
        ['Выживаемость', 'Насколько продукт уязвим к зависимости от платформы, смене её правил и её собственным конкурирующим ходам?'],
      ],
      trapT: 'Если говорит только это кресло',
      trap: '«Запрыгнем в тренд, канал всё решит». Команда входит в горячий канал с продуктом, который не может сделать достаточно хорошим.',
    },
    score: {
      h: 'Считайте по слабому звену',
      p: ['Поставьте каждому из шести измерений балл от 1 до 5. Балл оптики равен её минимуму, а не среднему.'],
      ex: 'Пример: отличный продукт, до которого не добраться',
      rows: [['Желанность', 5], ['Реализуемость', 5], ['Крафт', 5], ['Доносимость', 1], ['Экономика', 5], ['Выживаемость', 5]],
      avg: 'Среднее покупателя', min: 'Минимум покупателя', avgV: '3,7', minV: '1',
      avgT: '«В целом неплохо»', minT: 'Продукт застрял',
      p2: 'Среднее прячет то единственное измерение, которое утопит решение. Минимум делает его видимым.',
    },
    matrix: {
      h: 'Четыре вердикта',
      p: 'Отложите минимум строителя по вертикали, минимум покупателя по горизонтали.',
      y: 'Строитель', x: 'Покупатель', weak: 'слабая', strong: 'сильная',
      q: [
        ['Сирота', 'Отличный продукт, который не найдут и который не окупится. Чинить снаружи, а не строить дальше.'],
        ['Зелёный свет', 'Оба кресла согласны. Строить и держать оба фланга.'],
        ['Стоп', 'Сказать «нет», и сказать рано.'],
        ['Мираж', 'Канал в восторге, но продукт не вывезет. Поднять крафт или не входить.'],
      ],
      note: 'О пороге договоритесь до подсчёта. В примерах на следующей странице 4 и 5 считаются сильной оптикой, 2 слабой.',
    },
    cases: {
      h: 'Как это выглядит на практике',
      intro: 'Собирательные случаи из игр и платформ, детали убраны.',
      b: 'Строитель', c: 'Покупатель',
      items: [
        ['Сирота', 5, 2, 'Сильный продукт без входа. Его могли найти только по одному анонсу, экономика не покрывала поддержку, а привычку игроков к чужому магазину никто не оценил.', 'Чинить снаружи, а не строить дальше.'],
        ['Мираж', 2, 5, 'Клон в горячем жанре. Канал раздавал органику, но команда впервые делала такой геймплей и не заложила время на полировку. Игроки уходили на второй сессии.', 'Поднять крафт или не входить.'],
        ['Зелёный свет', 4, 4, 'Узкий инструмент под боль, за обходные пути которой уже платили. Канал: нишевое сообщество. Экономика сходилась при скромной конверсии.', 'Строить и держать оба фланга.'],
      ],
    },
    ritual: {
      h: 'Ритуал: смена кресла',
      steps: [
        ['Проговорите обе оптики вслух', 'Тот, кто ведёт решение, проходит их по очереди: сначала как строитель, потом как покупатель.'],
        ['Назначьте адвоката второго кресла', 'Его задача на этой встрече: спорить с позиции той оптики, которую комната игнорирует.'],
        ['Работаете один? Пересядьте', 'Буквально, на другой стул. Звучит глупо, но работает.'],
      ],
      big: 'Любое решение из одного кресла выглядит разумным, пока вы в нём сидите.',
    },
    sheet: {
      h: 'Рабочий лист', dec: 'Решение', who: 'Адвокат второго кресла', date: 'Дата',
      min: 'Минимум', verdict: 'Вердикт', next: 'Что делаем дальше, кто и к какому сроку',
      v: ['Зелёный свет', 'Сирота', 'Мираж', 'Стоп'],
    },
    start: {
      h: 'Начните с одного решения',
      steps: [
        'Возьмите живое решение, которое стоит перед вами прямо сейчас.',
        'Проведите смену кресла, вслух или на бумаге.',
        'Оцените шесть измерений, возьмите минимум каждой оптики и найдите квадрант.',
        'Действуйте по квадранту, особенно если это «Стоп».',
        'Повторяйте на каждом крупном решении, пока это не станет рефлексом команды.',
      ],
      big: 'Несказанное «нет» обходится дороже любого «да».',
      ctaT: 'Нужен взгляд со стороны?',
      cta: 'Я работаю как Fractional CPO и провожу продуктовые аудиты. Опишите компанию, задачу и срок.',
      url: 'yevgeniyneverov.com/ru/advisory', href: 'https://yevgeniyneverov.com/ru/advisory/?utm_source=playbook&utm_medium=pdf&utm_campaign=dual_lens',
    },
  },
  en: {
    file: 'dual-lens-playbook-en.pdf',
    name: 'Dual Lens',
    author: 'Yevgeniy Neverov',
    build: 'Build', buy: 'Buy',
    cover: { h: 'Dual Lens', p: 'A playbook for judging a product decision from two seats in one meeting' },
    why: {
      h: 'Good ideas, judged from one seat',
      p: [
        'Most product leaders grew up in one seat. Some come from building: engineering, design, production. Others come from the market side: distribution, publishing, partnerships, sales. Each seat sees real things, and each has a blind spot.',
        'I spent six and a half years as co-founder and CPO of a games company, then owned a platform roadmap at Xsolla. On one side of the table I built products. On the other I saw what happens to them in a store, a channel or a platform.',
      ],
      big: 'The most expensive mistakes I have seen were good ideas. They were judged from one seat.',
    },
    lenses: {
      h: 'Two lenses, one decision',
      p: [
        'The familiar triad of desirability, feasibility and viability folds the whole outside world into one late question. In practice it sounds like “we will figure out distribution after launch”.',
        'Where a business depends on a channel, distribution and platform rules decide the outcome as much as the product does. So here the outside view carries the same weight as the inside one.',
      ],
      rule: 'Both lenses speak about the same decision in the same meeting, not half a year apart.',
    },
    builder: {
      h: 'The builder lens', sub: 'Looking from inside the product',
      d: [
        ['Desirability', 'Is there a real pain, and does the user need this?'],
        ['Feasibility', 'Can this team build it, technically and organisationally?'],
        ['Craft', 'Can we reach the level of quality the brand depends on?'],
      ],
      trapT: 'When only this seat speaks',
      trap: '“Build it and they will come.” The team polishes a product while discovery, pricing and platform risk stay unexamined.',
    },
    buyer: {
      h: 'The buyer lens', sub: 'Looking from the channel inward',
      d: [
        ['Reachability', 'Will the user find it? Is there discovery in this channel?'],
        ['Economics', 'Does the maths work after commissions, acquisition cost and the platform’s take rate?'],
        ['Survivability', 'How exposed is it to platform dependency, policy changes and the platform’s own competing moves?'],
      ],
      trapT: 'When only this seat speaks',
      trap: '“Jump on the trend, the channel will decide.” The team enters a hot channel with a product it cannot make good enough.',
    },
    score: {
      h: 'Score by the weakest link',
      p: ['Give each of the six dimensions a score from 1 to 5. A lens is worth its minimum, not its average.'],
      ex: 'Example: an excellent product nobody can reach',
      rows: [['Desirability', 5], ['Feasibility', 5], ['Craft', 5], ['Reachability', 1], ['Economics', 5], ['Survivability', 5]],
      avg: 'Buyer average', min: 'Buyer minimum', avgV: '3.7', minV: '1',
      avgT: '“Pretty good overall”', minT: 'The product is stuck',
      p2: 'An average hides the one dimension that will sink the decision. The minimum makes it visible.',
    },
    matrix: {
      h: 'Four verdicts',
      p: 'Plot the builder minimum on the vertical axis and the buyer minimum on the horizontal one.',
      y: 'Builder', x: 'Buyer', weak: 'weak', strong: 'strong',
      q: [
        ['Orphan', 'A great product that nobody finds and that does not pay back. Fix the outside, do not keep building.'],
        ['Green light', 'Both seats agree. Build, and protect both flanks.'],
        ['Stop', 'Say no, and say it early.'],
        ['Mirage', 'The channel is excited, but the product will not hold. Raise the craft or do not enter.'],
      ],
      note: 'Agree on the threshold before you score. In the examples on the next page, 4 and 5 count as a strong lens and 2 as a weak one.',
    },
    cases: {
      h: 'What it looks like in practice',
      intro: 'Composite cases from games and platforms, details removed.',
      b: 'Builder', c: 'Buyer',
      items: [
        ['Orphan', 5, 2, 'A strong product with no way in. Discovery depended on a single announcement, the economics did not cover support, and nobody had weighed how attached players were to another store.', 'Fix the outside before building more.'],
        ['Mirage', 2, 5, 'A clone in a hot genre. The channel gave away organic reach, but the team had never built this kind of gameplay and had no time planned for polish. Players left on the second session.', 'Raise the craft or do not enter.'],
        ['Green light', 4, 4, 'A narrow tool for a pain people were already paying to work around. The channel was a niche community, and the economics worked at a modest conversion rate.', 'Build, and protect both flanks.'],
      ],
    },
    ritual: {
      h: 'The ritual: switch seats',
      steps: [
        ['Say both lenses out loud', 'The person leading the decision takes them in turn: first as the builder, then as the buyer.'],
        ['Appoint an advocate of the second seat', 'Their job in this meeting is to argue from the lens the room is ignoring.'],
        ['Working alone? Move', 'Literally, to another chair. It sounds silly; it works.'],
      ],
      big: 'Every one-seat decision looks reasonable while you are sitting in that seat.',
    },
    sheet: {
      h: 'Worksheet', dec: 'Decision', who: 'Advocate of the second seat', date: 'Date',
      min: 'Minimum', verdict: 'Verdict', next: 'What we do next, who and by when',
      v: ['Green light', 'Orphan', 'Mirage', 'Stop'],
    },
    start: {
      h: 'Start with one decision',
      steps: [
        'Take a live decision you face right now.',
        'Run the seat switch, out loud or on paper.',
        'Score the six dimensions, take the minimum of each lens and find the quadrant.',
        'Act on the quadrant, especially if it says Stop.',
        'Repeat on every major decision until it becomes a team reflex.',
      ],
      big: 'An unspoken “no” costs more than any “yes”.',
      ctaT: 'Want an outside view?',
      cta: 'I work as a fractional CPO and run product audits. Tell me the company, the problem and the timeline.',
      url: 'yevgeniyneverov.com/advisory', href: 'https://yevgeniyneverov.com/advisory/?utm_source=playbook&utm_medium=pdf&utm_campaign=dual_lens',
    },
  },
};

const face = (family, weight, file, range) =>
  `@font-face{font-family:'${family}';font-weight:${weight};src:url('${font(file)}') format('woff2');unicode-range:${range}}`;
const LATIN = 'U+0000-00FF,U+2000-206F,U+20AC,U+2122';
const CYR = 'U+0301,U+0400-045F,U+0490-0491,U+2116';
const fonts = [
  face('Unbounded', '200 900', '@fontsource-variable/unbounded/files/unbounded-latin-wght-normal.woff2', LATIN),
  face('Unbounded', '200 900', '@fontsource-variable/unbounded/files/unbounded-cyrillic-wght-normal.woff2', CYR),
  ...[400, 600].flatMap((w) => [
    face('Golos', w, `@fontsource/golos-text/files/golos-text-latin-${w}-normal.woff2`, LATIN),
    face('Golos', w, `@fontsource/golos-text/files/golos-text-cyrillic-${w}-normal.woff2`, CYR),
  ]),
].join('');

const css = `${fonts}
@page{size:148mm 210mm;margin:0}
*{box-sizing:border-box;margin:0}
:root{--paper:#f3f5f7;--ink:#0e1b2c;--slate:#556070;--rule:#d5dbe3;--build:#2d4bd8;--buy:#e9a23b}
body{font:400 11pt/1.5 Golos;color:var(--ink);-webkit-print-color-adjust:exact}
.page{width:148mm;height:210mm;padding:15mm 14mm 18mm;position:relative;overflow:hidden;background:var(--paper);break-after:page;display:flex;flex-direction:column;gap:5.5mm}
.page:last-child{break-after:auto}
h1,h2,h3,.big,.num{font-family:Unbounded;font-weight:500;letter-spacing:-.02em}
h1{font-size:29pt;line-height:1.1}
h2{font-size:19pt;line-height:1.18;text-wrap:balance}
h3{font-size:12pt;line-height:1.25}
.big{font-size:14.5pt;line-height:1.35;text-wrap:balance}
.muted{color:var(--slate)}
.push{margin-top:auto}
.foot{position:absolute;left:14mm;right:14mm;bottom:8mm;display:flex;justify-content:space-between;font-size:8pt;color:var(--slate)}
.onblue{background:var(--build);color:#fff}.onblue .foot,.onblue .muted{color:#dfe4fb}
.onamber{background:var(--buy)}.onamber .foot,.onamber .muted{color:#3d2c0c}
.onink{background:var(--ink);color:#fff}.onink .foot,.onink .muted{color:#b9c2cf}
.lens-build{mix-blend-mode:multiply}.lens-buy{mix-blend-mode:multiply}
svg text{font-family:Unbounded;font-weight:500}
.dims{display:grid;gap:6mm}.dims>div{border-top:1px solid currentColor;padding-top:3.5mm}
.dims h3{font-size:14pt;margin-bottom:1.5mm}
.bars{display:grid;grid-template-columns:auto 1fr auto;gap:2.6mm 4mm;align-items:center}
.track{display:grid;grid-template-columns:repeat(5,1fr);gap:1.2mm}
.track i{height:4mm;background:var(--rule)}.track i.b{background:var(--build)}.track i.a{background:var(--buy)}
.two{display:grid;grid-template-columns:1fr 1fr;gap:6mm}
.two .num{font-size:30pt;line-height:1.1}
.matrix{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:52mm 52mm;gap:1.5mm}
.matrix>div{padding:4mm;background:#fff;font-size:9.5pt;line-height:1.42}.matrix h3{margin-bottom:2mm}
.axis{display:flex;justify-content:space-between;font-size:9pt;color:var(--slate)}
.case{border-top:1px solid var(--rule);padding-top:3mm;font-size:10pt;line-height:1.45}
.case header{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:1.5mm}
.case .s{font-size:9pt;color:var(--slate)}.case b,.lbl{font-weight:600}
ol{list-style:none;padding:0;display:grid;gap:4.5mm;counter-reset:n}
ol li{counter-increment:n;display:grid;grid-template-columns:9mm 1fr}
ol li::before{content:counter(n);font:500 13pt/1.25 Unbounded;color:var(--build)}
.line{border-bottom:1px solid var(--slate);height:8mm}
.lbl{font-size:9pt}
.sheet td{padding:1.7mm 0;font-size:10pt;border-bottom:1px solid var(--rule)}.sheet table{width:100%;border-collapse:collapse}
.sheet td:last-child{text-align:right;white-space:nowrap}
.dot{display:inline-grid;place-items:center;width:6.4mm;height:6.4mm;border:1px solid var(--slate);border-radius:50%;margin-left:1.6mm;font-size:8.5pt}
.box{display:inline-block;width:12mm;height:7mm;border:1.5px solid var(--ink)}
.chk{display:flex;flex-wrap:wrap;gap:2mm 5mm;font-size:10pt}.chk span::before{content:'';display:inline-block;width:3.4mm;height:3.4mm;border:1px solid var(--ink);margin-right:1.6mm;vertical-align:-.4mm}
a{color:inherit}
`;

const lenses = (t, label = true) => `<svg viewBox="0 0 460 290" width="100%"><g style="isolation:isolate">
<circle cx="160" cy="145" r="140" fill="#2d4bd8"/><circle class="lens-buy" cx="300" cy="145" r="140" fill="#e9a23b"/></g>
${label ? `<text x="88" y="151" text-anchor="middle" fill="#fff" font-size="17">${t.build}</text><text x="372" y="151" text-anchor="middle" fill="#0e1b2c" font-size="17">${t.buy}</text>` : ''}</svg>`;

const html = (lang, t) => {
  let n = 0;
  const page = (body, cls = '') => {
    n += 1;
    return `<section class="page ${cls}">${body}<div class="foot"><span>${t.name}</span><span>${n}</span></div></section>`;
  };
  const p = (a) => a.map((x) => `<p>${x}</p>`).join('');
  const dims = (d) => `<div class="dims">${d.map(([h, q]) => `<div><h3>${h}</h3><p>${q}</p></div>`).join('')}</div>`;
  const track = (v, c) => `<div class="track">${[1, 2, 3, 4, 5].map((i) => `<i class="${i <= v ? c : ''}"></i>`).join('')}</div>`;
  const dots = [1, 2, 3, 4, 5].map((i) => `<span class="dot">${i}</span>`).join('');
  const sheetTable = (l) => `<div class="sheet"><h3 style="margin-bottom:1mm">${l.h}</h3><table>${l.d.map(([h]) => `<tr><td>${h}</td><td>${dots}</td></tr>`).join('')}
    <tr><td style="border:0"><b class="lbl">${t.sheet.min}</b></td><td style="border:0"><span class="box"></span></td></tr></table></div>`;
  const qc = ['', 'background:#0e1b2c;color:#fff', '', ''];
  const body = [
    page(`<h1 style="margin-top:8mm">${t.cover.h}</h1><p style="font-size:13pt;line-height:1.45;max-width:98mm">${t.cover.p}</p><div style="margin:auto -6mm">${lenses(t)}</div><p class="lbl" style="font-size:11pt;margin-bottom:6mm">${t.author}</p>`),
    page(`<h2>${t.why.h}</h2>${p(t.why.p)}<p class="big push" style="margin-bottom:6mm">${t.why.big}</p>`),
    page(`<h2>${t.lenses.h}</h2>${p(t.lenses.p)}<div style="margin:auto 8mm">${lenses(t)}</div><p class="lbl" style="font-size:11pt;margin-bottom:4mm">${t.lenses.rule}</p>`),
    page(`<h2>${t.builder.h}</h2><p class="muted">${t.builder.sub}</p>${dims(t.builder.d)}<div class="push" style="margin-bottom:5mm"><h3 style="margin-bottom:2mm">${t.builder.trapT}</h3><p>${t.builder.trap}</p></div>`, 'onblue'),
    page(`<h2>${t.buyer.h}</h2><p class="muted">${t.buyer.sub}</p>${dims(t.buyer.d)}<div class="push" style="margin-bottom:5mm"><h3 style="margin-bottom:2mm">${t.buyer.trapT}</h3><p>${t.buyer.trap}</p></div>`, 'onamber'),
    page(`<h2>${t.score.h}</h2>${p(t.score.p)}<p class="lbl" style="font-size:10.5pt;margin-top:3mm">${t.score.ex}</p>
      <div class="bars">${t.score.rows.map(([h, v], i) => `<span>${h}</span>${track(v, i < 3 ? 'b' : 'a')}<b>${v}</b>`).join('')}</div>
      <div class="two" style="margin-top:4mm"><div class="muted"><p>${t.score.avg}</p><p class="num">${t.score.avgV}</p><p>${t.score.avgT}</p></div><div><p>${t.score.min}</p><p class="num">${t.score.minV}</p><p>${t.score.minT}</p></div></div>
      <p class="push" style="margin-bottom:5mm">${t.score.p2}</p>`),
    page(`<h2>${t.matrix.h}</h2><p>${t.matrix.p}</p><div><div class="axis" style="margin-bottom:1.5mm"><span>${t.matrix.y}: ${t.matrix.strong}</span></div>
      <div class="matrix">${t.matrix.q.map(([h, x], i) => `<div style="${qc[i]}"><h3>${h}</h3><p>${x}</p></div>`).join('')}</div>
      <div class="axis" style="margin-top:1.5mm"><span>${t.matrix.y}: ${t.matrix.weak}</span></div>
      <div class="axis" style="margin-top:1mm;border-top:1px solid var(--rule);padding-top:1.5mm"><span>${t.matrix.x}: ${t.matrix.weak}</span><span>${t.matrix.x}: ${t.matrix.strong}</span></div></div>
      <p class="muted push" style="font-size:9.5pt;margin-bottom:3mm">${t.matrix.note}</p>`),
    page(`<h2>${t.cases.h}</h2><p class="muted">${t.cases.intro}</p>${t.cases.items.map(([h, b, c, x, v]) => `<div class="case"><header><h3>${h}</h3><span class="s">${t.cases.b} ${b} · ${t.cases.c} ${c}</span></header><p>${x}</p><p style="margin-top:1.5mm"><b>${v}</b></p></div>`).join('')}`),
    page(`<h2>${t.ritual.h}</h2><ol style="margin-top:3mm">${t.ritual.steps.map(([h, x]) => `<li><div><h3 style="margin-bottom:1.5mm">${h}</h3><p>${x}</p></div></li>`).join('')}</ol><p class="big push" style="margin-bottom:6mm">${t.ritual.big}</p>`),
    page(`<h2>${t.sheet.h}</h2><div><p class="lbl">${t.sheet.dec}</p><div class="line"></div></div>
      <div style="display:grid;grid-template-columns:2fr 1fr;gap:6mm"><div><p class="lbl">${t.sheet.who}</p><div class="line"></div></div><div><p class="lbl">${t.sheet.date}</p><div class="line"></div></div></div>
      ${sheetTable(t.builder)}${sheetTable(t.buyer)}
      <div><p class="lbl" style="margin-bottom:1.5mm">${t.sheet.verdict}</p><div class="chk">${t.sheet.v.map((x) => `<span>${x}</span>`).join('')}</div></div>
      <div><p class="lbl">${t.sheet.next}</p><div class="line"></div></div>`, 'ws'),
    page(`<h2>${t.start.h}</h2><ol>${t.start.steps.map((x) => `<li><p>${x}</p></li>`).join('')}</ol><p class="big" style="margin-top:3mm">${t.start.big}</p>
      <div class="push" style="margin-bottom:6mm"><h3 style="margin-bottom:2mm">${t.start.ctaT}</h3><p>${t.start.cta}</p><p style="margin-top:2mm"><a class="lbl" style="font-size:11pt" href="${t.start.href}">${t.start.url}</a></p></div>`, 'onink'),
  ].join('');
  return `<!doctype html><html lang="${lang}"><meta charset="utf-8"><title>${t.name}. ${t.author}</title><style>${css}.ws{gap:3.6mm}.onink ol li::before{color:var(--buy)}</style><body>${body}</body></html>`;
};

mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
for (const [lang, t] of Object.entries(copy)) {
  const tmp = path.join(out, `.${lang}.html`);
  writeFileSync(tmp, html(lang, t));
  const page = await browser.newPage();
  await page.goto(pathToFileURL(tmp).href);
  await page.evaluate(() => document.fonts.ready);
  const over = await page.$$eval('.page', (els) => els.flatMap((e, i) => {
    const foot = e.querySelector('.foot').getBoundingClientRect().top;
    const low = Math.max(...[...e.children].filter((c) => !c.classList.contains('foot')).map((c) => c.getBoundingClientRect().bottom));
    return low > foot || e.scrollWidth > e.clientWidth ? [i + 1] : [];
  }));
  if (over.length) console.warn(`${lang}: content overflows on page(s) ${over.join(', ')}`);
  await page.pdf({ path: path.join(out, t.file), preferCSSPageSize: true, printBackground: true, tagged: true });
  rmSync(tmp);
  console.log(`public/playbook/${t.file}`);
}
await browser.close();
