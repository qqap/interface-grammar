import sys, re, os
from html.parser import HTMLParser

class T(HTMLParser):
    def __init__(self):
        super().__init__(); self.out=[]; self.skip=0
    def handle_starttag(self,tag,attrs):
        if tag in ('script','style','nav','header','footer','svg'): self.skip+=1
        if tag in ('p','div','br','li','h1','h2','h3','h4','tr','section'): self.out.append('\n')
        if tag in ('h1','h2','h3','h4'): self.out.append('#'*int(tag[1])+' ')
        if tag=='li': self.out.append('- ')
    def handle_endtag(self,tag):
        if tag in ('script','style','nav','header','footer','svg') and self.skip: self.skip-=1
    def handle_data(self,d):
        if not self.skip: self.out.append(d)

def html_text(p):
    t=T(); t.feed(open(p, encoding='utf-8', errors='ignore').read()); s=''.join(t.out)
    s=re.sub(r'[ \t]+',' ',s); s=re.sub(r'\n\s*\n+','\n\n',s)
    return s.strip()

def pdf_text(p):
    from pdfminer.high_level import extract_text
    return extract_text(p)

for src in sys.argv[1:]:
    base=os.path.basename(src); stem=os.path.splitext(base)[0]
    try:
        txt = pdf_text(src) if src.endswith('.pdf') else html_text(src)
    except Exception as e:
        print('FAIL', base, e); continue
    dst=os.path.join('sources/text', stem+'.md')
    open(dst,'w').write(txt)
    print(dst, len(txt))
