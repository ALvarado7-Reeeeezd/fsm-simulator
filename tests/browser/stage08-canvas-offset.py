from playwright.sync_api import sync_playwright
from pathlib import Path
from zipfile import ZipFile
import sys
import shutil

if len(sys.argv) != 2:
    raise SystemExit("Usage: python tests/browser/stage08-canvas-offset.py <original-stage07-zip>")
original=ZipFile(sys.argv[1]).read('src/ui/styles.css').decode()
patched=(Path(__file__).resolve().parents[2] / 'src/ui/styles.css').read_text()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium') or shutil.which('chromium-browser') or None,headless=True,args=['--no-sandbox'])
 for width in (360,427,768,1280):
  for dpr in (1,2):
   page=b.new_page(viewport={'width':width,'height':900},device_scale_factor=dpr)
   for label,css in [('before',original),('after',patched)]:
    page.set_content('<style>'+css+'</style><div class="canvas"><div id="graph-mount"><div id="wrapper" style="position:relative;overflow:hidden"><canvas style="position:absolute"></canvas><canvas style="position:absolute"></canvas><canvas style="position:absolute"></canvas></div></div></div>')
    result=page.evaluate('''() => {const m=document.querySelector('#graph-mount'), w=document.querySelector('#wrapper'); w.style.width=m.clientWidth+'px'; w.style.height=m.clientHeight+'px';const layers=[...w.querySelectorAll('canvas')];layers.forEach(c=>{c.style.width=m.clientWidth+'px';c.style.height=m.clientHeight+'px';c.width=m.clientWidth*devicePixelRatio;c.height=m.clientHeight*devicePixelRatio});const r=m.getBoundingClientRect();return {align:getComputedStyle(w).textAlign,width:r.width,offsets:layers.map(c=>+(c.getBoundingClientRect().left-r.left).toFixed(2))};}''')
    if label=='before': assert all(abs(x-result['width']/2)<=1 for x in result['offsets']),result
    else: assert result['align']=='left' and all(abs(x)<=1 for x in result['offsets']),result
    print(width,dpr,label,result,flush=True)
   page.close()
 b.close()
