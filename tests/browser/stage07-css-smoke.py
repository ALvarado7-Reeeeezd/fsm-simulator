"""CSS-only Chromium smoke for the Stage 06/07 shell.

This deliberately removes the application module script. It verifies responsive
HTML/CSS geometry only; it does NOT load Cytoscape, controller code, or graph data.
Run with Python Playwright and a local Chromium executable.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
import shutil

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'docs/evidence/stage07'
OUT.mkdir(parents=True, exist_ok=True)
HTML = (ROOT / 'index.html').read_text(encoding='utf-8')
CSS = (ROOT / 'src/ui/styles.css').read_text(encoding='utf-8')
HTML = HTML.replace('<link rel="stylesheet" href="./src/ui/styles.css">', f'<style>{CSS}</style>')
HTML = HTML.replace('<script type="module" src="./src/main.js"></script>', '')

with sync_playwright() as playwright:
    executable = shutil.which('chromium') or shutil.which('chromium-browser')
    if not executable:
        raise SystemExit('Chromium executable not found')
    browser = playwright.chromium.launch(executable_path=executable, headless=True, args=['--no-sandbox'])
    checks = []
    for width in (360, 768, 1280):
        page = browser.new_page(viewport={'width': width, 'height': 900})
        page.set_content(HTML, wait_until='load')
        metrics = page.evaluate('''() => {
          const rect = el => { const r = el.getBoundingClientRect(); return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,width:r.width,height:r.height}; };
          const controls = [...document.querySelectorAll('.controls button')].map(rect);
          const overlap = controls.some((a,i) => controls.slice(i+1).some(b => !(a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top)));
          return {
            width: innerWidth,
            scrollWidth: document.documentElement.scrollWidth,
            columns: getComputedStyle(document.querySelector('.workspace')).gridTemplateColumns,
            canvas: rect(document.querySelector('.canvas')),
            controls,
            overlap
          };
        }''')
        assert metrics['scrollWidth'] <= width, f'horizontal overflow at {width}px: {metrics}'
        assert metrics['canvas']['width'] > 0 and metrics['canvas']['height'] >= 190, metrics
        assert all(button['height'] >= 44 for button in metrics['controls']), metrics
        assert not metrics['overlap'], metrics
        page.keyboard.press('Tab')
        focus = page.evaluate('''() => ({id:document.activeElement.id, outline:getComputedStyle(document.activeElement).outlineStyle})''')
        assert focus['outline'] != 'none', f'visible keyboard focus missing at {width}px: {focus}'
        if width in (360, 1280):
            page.screenshot(path=str(OUT / f'css-shell-{width}.png'), full_page=True)
        checks.append((width, metrics, focus))
        page.close()
    browser.close()

for width, metrics, focus in checks:
    print(f'CSS-SMOKE-{width}: PASS; scrollWidth={metrics["scrollWidth"]}; canvas={metrics["canvas"]}; focus={focus}')
print(f'{len(checks)} responsive viewport checks passed. CSS-only; no JS or Cytoscape loaded.')
