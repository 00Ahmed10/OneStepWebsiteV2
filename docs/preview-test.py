from playwright.sync_api import sync_playwright
from pathlib import Path
import mimetypes,base64,re
def serve(route):
 f=Path(__file__).resolve().parents[1]/'public'/route.request.url.split("https://onestep.test/",1)[-1]
 if f.is_file(): route.fulfill(path=str(f),content_type=mimetypes.guess_type(str(f))[0] or "application/octet-stream")
 else: route.fulfill(status=404,body="not found")
def inline(route):
 root=Path(__file__).resolve().parents[1]/'public'; h=(root/route).read_text(); css=(root/'assets/site.css').read_text(); js=(root/'assets/site.js').read_text(); h=h.replace('<link rel="stylesheet" href="/assets/site.css">','<style>'+css+'</style>').replace('<script src="/assets/site.js" defer></script>','<script>'+js+'</script>');
 for f in (root/'assets').glob('*.webp'):
  u='data:image/webp;base64,'+base64.b64encode(f.read_bytes()).decode(); h=h.replace('/assets/'+f.name,u).replace("'"+f.name+"'","'"+u+"'")
 return h
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']); errors=[]
 for lang,route in [('ar','index-preview.html'),('en','en-preview.html')]:
  for width,height in [(1440,900),(390,844),(320,800)]:
   page=b.new_page(viewport={'width':width,'height':height}); page.on('pageerror',lambda e:errors.append(str(e))); page.set_content(inline(route));page.wait_for_load_state('networkidle'); assert page.locator('.service').count()==8; assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(lang,width);assert page.locator('.logo').evaluate('(el)=>el.complete && el.naturalWidth>0');
   if width==1440 or width==390: page.screenshot(path=f'OneStep_V2_{lang}_{width}.png',full_page=True)
   if width<851:page.locator('.menu').click();assert page.locator('.links').is_visible();page.locator('.menu').click()
   page.locator('.service').nth(4).click();assert page.locator('select').evaluate('(e)=>e.selectedIndex')==5;page.locator('input[name=name]').fill('Test');page.locator('input[name=company]').fill('Example');page.locator('button[type=submit]').click();assert page.locator('.preview').is_visible();assert 'wa.me/966557792614?text=' in page.locator('#wa').get_attribute('href');page.locator('input[name=name]').fill('Changed');assert not page.locator('#wa').is_visible();page.close();print(lang,width,'PASS')
 assert not errors,errors
 b.close()
