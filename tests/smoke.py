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
        assert Path(target).exists(),(name,ref)
        if parsed.fragment:assert parsed.fragment in pages[target].ids,(name,ref)
    print(name,': local links and anchors OK')
for path in Path('.').glob('*.css'):
    for ref in re.findall(r'url\(["\']?(.*?)["\']?\)',path.read_text()):
        assert Path(ref).exists(),(path,ref)
print('CSS assets OK')
