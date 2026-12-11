"""Stage 06 smoke via Python Playwright and system Chromium; not Stage 08 E2E.
Run from project root: python tests/browser/stage06-smoke.py
No renderer is injected into production. Separate DOM test uses explicit test double.
"""
from pathlib import Path
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright
import os, json, shutil, mimetypes
from urllib.parse import urlsplit
ROOT=Path(__file__).resolve().parents[2]
OUT=ROOT/'docs/evidence/stage06'; OUT.mkdir(parents=True,exist_ok=True)
A='#states\nq0\nq1\n#initial\nq0\n#accepting\nq1\n#alphabet\n0\n1\n#transitions\nq0:0>q0\nq0:1>q1\nq1:0>q0\nq1:1>q1'
B='#states\ns\nf\n#initial\ns\n#accepting\nf\n#alphabet\na\nb\n#transitions\ns:a>s,f\nf:b>f'
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(ROOT)))
Thread(target=server.serve_forever,daemon=True).start(); url=f'http://127.0.0.1:{server.server_port}/'
# Local HTTP may be blocked by managed Chromium. Offline route mode fulfills only
# known project files, with no network access or production source modification.
OFFLINE=os.environ.get('FSM_OFFLINE_ROUTE')=='1'
if OFFLINE: url='http://fsm-stage06.test/'
def new_page(browser,**kwargs):
    page=browser.new_page(**kwargs)
    if OFFLINE:
        def route_file(route):
            request=urlsplit(route.request.url)
            file=(ROOT/(request.path.lstrip('/') or 'index.html')).resolve()
            if request.netloc!='fsm-stage06.test' or not file.is_relative_to(ROOT) or not file.is_file():
                route.abort(); return
            mime='text/javascript' if file.suffix=='.js' else mimetypes.guess_type(file.name)[0] or 'application/octet-stream'
            route.fulfill(status=200,content_type=mime,body=file.read_bytes())
        page.route('**/*',route_file)
    return page
results=[]
def check(id,condition):
    assert condition,id
    results.append(id); print(id,'PASS',flush=True)
try:
    with sync_playwright() as pw:
        exe=os.environ.get('CHROMIUM_PATH') or shutil.which('chromium') or shutil.which('chromium-browser')
        browser=pw.chromium.launch(executable_path=exe,headless=True,args=['--no-sandbox']);print('Chromium',browser.version,flush=True)
        for width in [360,768,1280]:
            page=new_page(browser,viewport={'width':width,'height':900}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
            page.goto(url);page.wait_for_function("document.querySelector('#definition').getAttribute('aria-invalid')==='false'")
            check(f'BR-{width}-initial',page.locator('#create').is_enabled() and page.locator('#start').is_disabled() and page.locator('#definition').input_value()=='')
            if width==1280:page.screenshot(path=str(OUT/'browser-initial-1280.png'),full_page=True)
            page.locator('#definition').fill(A);page.locator('#word').fill('01');page.locator('#create').click()
            check(f'BR-{width}-valid', 'Definisi valid' in page.locator('#definition-feedback').inner_text() and page.locator('#position').inner_text()=='Posisi 0/2' and page.locator('#start').is_disabled() and 'Tahap 07' in page.locator('#graph-heading').inner_text())
            check(f'BR-{width}-geometry',page.evaluate("document.documentElement.scrollWidth<=innerWidth && [...document.querySelectorAll('.panel,.controls button,#definition,#word')].every(e=>{const r=e.getBoundingClientRect();return r.left>=0 && r.right<=innerWidth+1 && r.width>0})"))
            check(f'BR-{width}-controls',page.evaluate("[...document.querySelectorAll('.controls button')].every((e,i,a)=>{const r=e.getBoundingClientRect();return r.height>=44 && a.slice(i+1).every(b=>{const t=b.getBoundingClientRect();return r.right<=t.left||t.right<=r.left||r.bottom<=t.top||t.bottom<=r.top})})"))
            page.screenshot(path=str(OUT/f'browser-valid-{width}.png'),full_page=True)
            page.locator('#graph-equivalent summary').click();check(f'BR-{width}-equivalent','δ(q0, 1) = {q1}' in page.locator('#graph-text').inner_text())
            page.locator('#word').fill(' 01');check(f'BR-{width}-input-error',page.locator('#status').inner_text()=='INPUT ERROR' and 'Posisi 1' in page.locator('#input-errors').inner_text())
            page.locator('#word').fill('0'*2001);check(f'BR-{width}-input-limit','RESOURCE_LIMIT' in page.locator('#input-errors').inner_text())
            page.locator('#definition').fill(A.replace('q1:1>q1',''));page.locator('#create').click();check(f'BR-{width}-invalid','DFA_INCOMPLETE' in page.locator('#definition-errors').inner_text() and page.locator('#graph-equivalent').is_hidden())
            page.get_by_role('radio',name='NFA').check();page.locator('#definition').fill(B);page.locator('#word').fill('ab');page.locator('#create').click();check(f'BR-{width}-nfa','NFA' in page.locator('#definition-feedback').inner_text())
            page.locator('#definition').fill(B.replace('s:a>s,f','s:a><img src=x onerror=window.pwned=1>'));page.locator('#create').click();check(f'BR-{width}-xss',page.evaluate("window.pwned===undefined && !document.querySelector('img')") and page.locator('#definition-errors').is_visible())
            page.locator('#definition').fill('#states\n__proto__\n#initial\n__proto__\n#accepting\n__proto__\n#alphabet\n#transitions');page.locator('#word').fill('');page.locator('#create').click();check(f'BR-{width}-prototype', 'Definisi valid' in page.locator('#definition-feedback').inner_text() and page.locator('#position').inner_text()=='Posisi 0/0')
            check(f'BR-{width}-no-errors',not errors);page.close()
        page=new_page(browser,viewport={'width':1280,'height':900});page.goto(url);page.wait_for_function("document.querySelector('#definition').getAttribute('aria-invalid')==='false'")
        page.keyboard.press('Tab');check('BR-A11Y-tab',page.evaluate("document.activeElement.name==='machine-type'"));page.keyboard.press('ArrowRight');check('BR-A11Y-radio',page.get_by_role('radio',name='NFA').is_checked());page.keyboard.press('Tab');check('BR-A11Y-editor',page.evaluate("document.activeElement.id==='definition' && getComputedStyle(document.activeElement).outlineStyle!=='none'"));page.keyboard.press('Tab');check('BR-A11Y-guide',page.evaluate("document.activeElement.tagName==='SUMMARY'"));page.keyboard.press('Enter');check('BR-A11Y-disclosure',page.locator('.guide').evaluate('(e)=>e.open'));page.close()
        # Isolated test page: remove production bootstrap before loading; inject real controller and explicit test double.
        page=new_page(browser);page.route('**/',lambda route:route.fulfill(status=200,content_type='text/html',body=(ROOT/'index.html').read_text().replace('<script type="module" src="./src/main.js"></script>','')));page.goto(url)
        page.evaluate("""async()=>{const {createView}=await import('/src/ui/view.js');const {createController}=await import('/src/app/controller.js');const v=createView(document);const yes=()=>({ok:true});const TEST_DOUBLE={buildGraphData:()=>({}),renderGraph:yes,updateActiveStates:yes,clear:yes,fit:yes,zoom:yes,resize:yes,destroy:yes};const c=createController({graphPort:TEST_DOUBLE,onChange:v.render});v.bindEvents(c.dispatch,c.graphAction);v.render(c.getViewState());}""")
        page.get_by_role('radio',name='NFA').check();page.locator('#definition').fill(B);page.locator('#word').fill('abb');page.locator('#create').click();page.locator('#start').click();page.locator('#forward').click();check('BR-DOUBLE-branch',page.locator('#active').inner_text()=='State aktif: {s, f}' and page.locator('#status').inner_text()=='RUNNING');page.locator('#run-all').click();check('BR-DOUBLE-final',page.locator('#status').inner_text()=='ACCEPTED');page.locator('#backward').click();check('BR-DOUBLE-backward',page.locator('#position').inner_text()=='Posisi 2/3' and page.locator('#status').inner_text()=='RUNNING');page.locator('#reset').click();check('BR-DOUBLE-reset',page.locator('#word').input_value()=='abb' and page.locator('#status').inner_text()=='READY');page.close();browser.close()
finally:
    server.shutdown()
print(f'{len(results)} checks passed')
