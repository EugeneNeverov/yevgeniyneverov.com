"""Render Open Graph images (public/og/en.png, public/og/ru.png) with headless Chrome.
Run from the repo root after `npm install`:  python3 scripts/make-og.py"""
import pathlib
from playwright.sync_api import sync_playwright

root = pathlib.Path(__file__).resolve().parent.parent
unb = (root / 'node_modules/@fontsource-variable/unbounded/files').resolve()
gol = (root / 'node_modules/@fontsource/golos-text/files').resolve()
copy = {
    'en': ('Yevgeniy Neverov', 'Product & Platform Leader', 'Head of Product / CPO, fractional CPO and product advisory', 'Build', 'Buy'),
    'ru': ('Евгений Неверов', 'Продуктовый лидер', 'Head of Product / CPO, fractional CPO и продуктовый консалтинг', 'Строим', 'Покупают'),
}
for lang, (name, role, line, b1, b2) in copy.items():
    html = f"""<html><head><style>
    @font-face{{font-family:U;src:url('file://{unb}/unbounded-cyrillic-wght-normal.woff2');unicode-range:U+0400-04FF}}
    @font-face{{font-family:U;src:url('file://{unb}/unbounded-latin-wght-normal.woff2')}}
    @font-face{{font-family:G;src:url('file://{gol}/golos-text-cyrillic-400-normal.woff2');unicode-range:U+0400-04FF}}
    @font-face{{font-family:G;src:url('file://{gol}/golos-text-latin-400-normal.woff2')}}
    body{{margin:0;width:1200px;height:630px;background:#f3f5f7;color:#0e1b2c;font-family:G;display:flex;align-items:center;overflow:hidden}}
    .t{{padding:0 0 0 80px;width:620px}} h1{{font-family:U;font-weight:500;font-size:56px;line-height:1.05;margin:0 0 24px;letter-spacing:-1.5px}}
    .r{{font-family:U;font-size:28px;margin-bottom:20px}} .l{{font-size:24px;color:#556070;line-height:1.4}}
    svg{{position:absolute;right:-150px;top:115px}} circle{{mix-blend-mode:multiply}} text{{font-family:U;font-size:22px}}
    </style></head><body><div class=t><h1>{name}</h1><div class=r>{role}</div><div class=l>{line}</div></div>
    <svg width=520 height=400 viewBox="0 0 520 400"><circle cx=190 cy=200 r=190 fill="#2d4bd8"/><circle cx=380 cy=200 r=190 fill="#e9a23b"/>
    <text x=95 y=208 fill="#fff" text-anchor=middle>{b1}</text></svg></body></html>"""
    tmp = root / f'.og-{lang}.html'
    tmp.write_text(html, encoding='utf-8')
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome')
        pg = b.new_page(viewport={'width': 1200, 'height': 630})
        pg.goto(tmp.as_uri()); pg.wait_for_timeout(400)
        pg.screenshot(path=str(root / f'public/og/{lang}.png'))
        b.close()
    tmp.unlink()
print('done')
