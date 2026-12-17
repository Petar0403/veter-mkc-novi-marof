"""Izrada samostalnog, izvanmrežnog ogleda; ne mijenja postojeći dist ili WordPress."""
from pathlib import Path
from html.parser import HTMLParser
import base64, mimetypes, re
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text(encoding='utf8')
css=(root/'assets/site.css').read_text(encoding='utf8')
class Check(HTMLParser):
    def __init__(self): super().__init__();self.ids=[];self.anchors=[];self.assets=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if 'id' in a:self.ids.append(a['id'])
        if a.get('href','').startswith('#'):self.anchors.append(a['href'][1:])
        for key in ('src','href','srcset'):
            if a.get(key,'').startswith('assets/'): self.assets.append(a[key])
p=Check();p.feed(html)
assert len(p.ids)==len(set(p.ids)) and all(a in p.ids for a in p.anchors)
assert all((root/a).is_file() for a in p.assets)
assert html.count('<h1 ')==1 and '<html lang="hr">' in html and 'noindex,nofollow,noarchive' in html
one=html.replace('<link rel="stylesheet" href="assets/site.css">','<style>'+css+'</style>')
scripts=[]
for name in ['rules.js','schedule.js','demo.js']:
    one=one.replace('<script src="assets/'+name+'" defer></script>','')
    scripts.append('<script>'+ (root/'assets'/name).read_text(encoding='utf8')+'</script>')
one=one.replace('</body>','\n'.join(scripts)+'\n</body>')
for name in ['mark.svg','centar.webp','centar-mobile.webp','ulaz.webp']:
    uri='data:'+mimetypes.guess_type(name)[0]+';base64,'+base64.b64encode((root/'assets'/name).read_bytes()).decode()
    one=one.replace('assets/'+name,uri)
assert not re.search(r'(?:src|href|srcset)="assets/',one)
assert not re.search(r'(?:src|href|srcset)="(?:http|https)://[^"]+\.(?:js|css|webp|jpg)"',one)
assert all(all(x not in script for script in scripts) for x in ['fetch(','XMLHttpRequest','localStorage','sessionStorage','document.cookie'])
out=root.parents[1]/'artifacts/MKCZM_Cinematic_0.5.6.html'
out.parent.mkdir(exist_ok=True)
out.write_text(one,encoding='utf8')
print(f'Struktura: {len(p.anchors)} unutarnjih poveznica; {len(set(p.assets))} resursa. Samostalni HTML: {out.stat().st_size} B.')
