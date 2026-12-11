from pathlib import Path
from html.parser import HTMLParser
import re,zipfile,base64,json
r=Path(__file__).resolve().parents[1]
class Check(HTMLParser):
    def __init__(self):super().__init__();self.ids=[];self.anchors=[];self.opens=[];self.assets=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if 'id' in a:self.ids.append(a['id'])
        if a.get('href','').startswith('#'):self.anchors.append(a['href'][1:])
        if 'data-open' in a:self.opens.append(a['data-open'])
        for key in ['src','href','data-fallback']:
            val=a.get(key,'')
            if val.startswith('assets/'):self.assets.append(val)
html=(r/'dist/index.html').read_text(encoding='utf8')
p=Check();p.feed(html)
assert len(p.ids)==len(set(p.ids)),'Ponavljanje ID-a'
assert all(x in p.ids for x in p.anchors),'Prazna odredišta poveznica'
assert all((r/'dist'/a).is_file() for a in p.assets),'Nedostajući lokalni resurs'
assert '<html lang="hr">' in html and 'noindex,nofollow,noarchive' in html
assert html.count('<h1')==1
js=(r/'src/assets/demo.js').read_text(encoding='utf8')
for name in p.opens:assert re.search(r'(?:[\x27"]'+name+r'[\x27"]|\b'+name+r')\s*:',js),'Nedostaje dijalog '+name
assert all(x not in js for x in ['fetch(','XMLHttpRequest','localStorage','sessionStorage','document.cookie'])
css=(r/'src/assets/site.css').read_text(encoding='utf8')
for w in [540,800,1100]:assert '@media(max-width:'+str(w)+'px)' in css
assert 'prefers-reduced-motion' in css and ':focus-visible' in css
with zipfile.ZipFile(r/'artifacts/veter-mkc-ogledna-tema-0.2.0.zip') as z:
    assert not z.testzip()
    assert all('..' not in n.split('/') and not n.startswith('/') for n in z.namelist())
    for name in ['style.css','functions.php','index.php','front-page.php','header.php','footer.php','template-parts/landing.php']:
        assert 'veter-mkc/'+name in z.namelist()
    assert "wp_head();" in z.read('veter-mkc/header.php').decode()
    assert "wp_footer();" in z.read('veter-mkc/footer.php').decode()
    landing=z.read('veter-mkc/template-parts/landing.php').decode()
    assert 'src="<?php echo esc_url' in landing
# Samostalna HTML datoteka sa stilovima, skriptama i slikama.
one=html.replace('<link rel="stylesheet" href="assets/site.css">','<style>'+css+'</style>')
for name in ['rules.js','demo.js']:
    one=one.replace('<script src="assets/'+name+'" defer></script>','<script>'+ (r/'src/assets'/name).read_text(encoding='utf8')+'</script>')
# Skripte izvršiti nakon DOM-a kako bi radilo bez vanjskih datoteka.
scripts=re.findall(r'<script>.*?</script>',one,flags=re.S)
for script in scripts:one=one.replace(script,'')
one=one.replace('</body>','\n'.join(scripts)+'\n</body>')
for name,mime in [('mark.svg','image/svg+xml'),('centar-nocu.jpg','image/jpeg'),('art-preview.jpg','image/jpeg')]:
    uri='data:'+mime+';base64,'+base64.b64encode((r/'src/assets'/name).read_bytes()).decode()
    one=one.replace('assets/'+name,uri)
assert not re.search(r'(?:src|href|data-fallback)="assets/',one)
(r/'artifacts/VETER_MKC_OGLEDNA_POCETNA_STRANICA.html').write_text(one,encoding='utf8')
assert 'src="http' not in one
assert 'Novi ritam.' in one and 'class="signature"' in one
assert 'assets/centar-nocu.jpg' in landing
assert 'get_theme_mod' in landing and not 'src="assets/' in landing
print(json.dumps({'struktura':'prolazi','sidra':len(p.anchors),'dijalozi':len(set(p.opens)),'lokalni_resursi':len(set(p.assets)),'zip':'prolazi','responsive_CSS':'pravila 540, 800 i 1100 px prisutna, bez vizualne provjere','privatnost':'bez mrežnog slanja obrazaca i trajne pohrane','samostalni_HTML':True},ensure_ascii=False))
