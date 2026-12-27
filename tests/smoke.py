"""Static project check: run with python3 tests/smoke.py from repository root."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse
import re
class Page(HTMLParser):
    def __init__(self):
        super().__init__(); self.ids=set(); self.refs=[]
    def handle_starttag(self,tag,attrs):
        attrs=dict(attrs)
        if 'id' in attrs:
            assert attrs['id'] not in self.ids, f"Duplicate id: {attrs['id']}"
            self.ids.add(attrs['id'])
        if tag in ('a','link','script','img'):
            ref=attrs.get('href') or attrs.get('src')
            if ref: self.refs.append(ref)
pages={}
for path in Path('.').glob('*.html'):
    page=Page();page.feed(path.read_text());pages[str(path)]=page
for name,page in pages.items():
    for ref in page.refs:
        parsed=urlparse(ref)
        if parsed.scheme or parsed.netloc:continue
        target=parsed.path or name
        if target in ('.','./'): target='index.html'
        assert Path(target).exists(),(name,ref)
        if parsed.fragment:assert parsed.fragment in pages[target].ids,(name,ref)
    print(name,': local links and anchors OK')
for path in Path('.').glob('*.css'):
    for ref in re.findall(r'url\(["\']?(.*?)["\']?\)',path.read_text()):
        assert Path(ref).exists(),(path,ref)
print('CSS assets OK')

# Verify SEO basics in the indexable pages and sitemap.
from xml.etree import ElementTree as ET
import json
from urllib.parse import urlparse
origin='https://gustavocode.es/'
expected={'index.html':origin,'diseno-web-empresas.html':origin+'diseno-web-empresas.html','crm-para-empresas.html':origin+'crm-para-empresas.html','contacto.html':origin+'contacto.html'}
ns={'sm':'http://www.sitemaps.org/schemas/sitemap/0.9'}
root=ET.parse('sitemap.xml').getroot()
assert {loc.text for loc in root.findall('sm:url/sm:loc',ns)}==set(expected.values())
assert ('Sitemap: '+origin+'sitemap.xml') in Path('robots.txt').read_text()
public_titles=set()
for filename,url in expected.items():
    content=Path(filename).read_text()
    assert f'<link rel="canonical" href="{url}">' in content, filename
    assert 'name="description"' in content and 'property="og:title"' in content
    assert not re.search(r'name="robots" content="[^"]*noindex',content),filename
    assert not re.search(r'\b(Manresa|Barcelona|Bages|Vall[eèé]s)\b', content, re.I), filename
    title=re.search(r'<title>(.*?)</title>',content,re.S).group(1)
    assert title not in public_titles;public_titles.add(title)
    assert len(re.findall(r'<h1(?:\s[^>]*)?>',content,re.I))==1,filename
    scripts=re.findall(r'<script type="application/ld\+json">([\s\S]*?)</script>',content)
    assert scripts,filename
    for script in scripts:assert json.loads(script)['@context']=='https://schema.org'
for filename in ('demo.html','crm-demo.html'):
    assert 'name="robots" content="noindex"' in Path(filename).read_text(),filename
print('SEO: titles, canonical URLs, sitemap, robots, JSON-LD and demo noindex OK')

for filename in pages:
    content=Path(filename).read_text()
    assert 'href="assets/gv-favicon.svg"' in content, filename
    assert 'href="assets/gv-favicon.png"' in content, filename
    if 'class="brand"' in content:
        assert 'src="assets/gv-mark.svg"' in content, filename
assert 'src="assets/logo-gustavo-varelas.webp"' in Path('index.html').read_text()
assert Path('assets/logo-gustavocode.webp').is_file()
print('Brand identity: header and footer mark, favicon and personal logo OK')

# 3D personal mark is accessible and has a static fallback.
home=Path('index.html').read_text(); css=Path('site.css').read_text()
assert 'class="gv-rotor"' in home and home.count('class="gv-layer')==15
assert 'id="gv-motion-pause"' in home and 'for="gv-motion-pause"' in home
assert '@keyframes gv-spin' in css and 'rotateY(360deg)' in css and 'transform-style:preserve-3d' in css
assert 'animation-play-state:paused' in css and '.gv-static-logo' in css and 'prefers-reduced-motion:reduce' in css
print('Personal logo rotation: extrusion layers, pause control and reduced motion fallback OK')
