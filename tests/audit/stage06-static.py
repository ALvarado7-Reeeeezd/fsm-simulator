"""Static-only checks; does not establish browser layout or WCAG conformance."""
from pathlib import Path
from html.parser import HTMLParser
import re, json
root=Path(__file__).resolve().parents[2]
class Scan(HTMLParser):
    def __init__(self):super().__init__();self.tags=[]
    def handle_starttag(self,tag,attrs):self.tags.append((tag,dict(attrs)))
s=Scan();s.feed((root/'index.html').read_text());ids=[a['id'] for _,a in s.tags if 'id' in a];assert len(ids)==len(set(ids));print('Unique IDs',len(ids))
for tag,a in s.tags:
    for k in ['for','aria-labelledby','aria-describedby']:
        if k in a: assert all(i in ids for i in a[k].split()),a
    if tag=='button':assert a.get('type')=='button'
    if tag in ['script','link']:
        path=a.get('src') or a.get('href');assert (root/path).is_file()
print('HTML ID references, resource paths, native button types: PASS')
html=(root/'index.html').read_text();view=(root/'src/ui/view.js').read_text();bound=re.search(r'const ids = \[(.*?)\];',view,re.S).group(1);assert all(i in ids for i in re.findall(r"'([^']+)'",bound));print('All view binding IDs exist: PASS')
for name in ['start','reset','forward','backward','run-all','zoom-in','zoom-out','fit','retry']:
    assert any(tag=='button' and a.get('id')==name and 'disabled' in a for tag,a in s.tags)
print('Production initial control disabled semantics: PASS')
files=list((root/'src').rglob('*.js')); edges={p.resolve():[] for p in files}
for p in files:
    text=p.read_text();assert not re.search(r'\b(?:innerHTML|outerHTML|eval|insertAdjacentHTML)\s*[=(]|\bnew\s+Function\s*\(',text),p
    for rel in re.findall(r"from ['\"](\.[^'\"]+)['\"]",text):
        target=(p.parent/rel).resolve();assert target.is_file();edges[p.resolve()].append(target)
        if p.parent.name=='core':assert target.parent.name=='core'
    if p.parent.name=='core':assert not re.search(r'\b(document|window|HTMLElement|cytoscape)\b',text)
visited=set();active=set()
def dfs(p):
    assert p not in active,p
    if p in visited:return
    active.add(p)
    for q in edges.get(p,[]):dfs(q)
    active.remove(p);visited.add(p)
for p in edges:dfs(p)
print('Import paths / DAG / core isolation / prohibited sinks scan: PASS',len(files),'modules')
css=(root/'src/ui/styles.css').read_text();tokens=dict(re.findall(r'--([\w-]+):\s*(#[0-9A-Fa-f]{6})',css))
def lum(c):
    a=[int(c[i:i+2],16)/255 for i in (1,3,5)]; a=[x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in a];return sum(x*y for x,y in zip(a,[.2126,.7152,.0722]))
for a,b,minimum in [('color-text-primary','color-surface',4.5),('color-text-muted','color-surface',4.5),('color-text-secondary','color-surface',4.5),('color-surface','color-action-primary',4.5),('color-action-hover','color-status-running-bg',4.5),('color-status-accepted','color-status-accepted-bg',4.5),('color-error','color-error-bg',4.5),('color-warning','color-warning-bg',4.5),('color-disabled-text','color-disabled-bg',4.5),('color-border-control','color-surface',3),('color-focus','color-surface',3),('color-graph-active-outline','color-graph-active',3)]:
    x,y=sorted([lum(tokens[a]),lum(tokens[b])]);ratio=(y+.05)/(x+.05);assert ratio>=minimum;print(f'Token contrast {a}/{b}: {ratio:.2f}:1 >= {minimum}:1 PASS')
assert 'max-width:1023px' in css and 'max-width:599px' in css and 'prefers-reduced-motion:reduce' in css
print('Breakpoint declarations / reduced motion: present; geometry NOT VERIFIED')
