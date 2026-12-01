# Adds the reader layer to a built index.html: noscript text, llms.txt, sitemap date.
import json,sys,html,datetime,re,os
idx,lines_json,repo=sys.argv[1],sys.argv[2],sys.argv[3]
L=json.load(open(lines_json));today=datetime.date.today().isoformat()
# plain text
txt=['# Carley Simone · Social Impact Production Studio','','> The current text of carleysimone.com, regenerated on every update ('+today+'). Philadelphia.','']
for x in L:
    txt.append(('\n'+x+'\n') if x.startswith('## ') else x)
open(os.path.join(repo,'llms.txt'),'w').write('\n'.join(txt).strip()+'\n')
# noscript
h=['<noscript><div class="zns" style="max-width:720px;margin:0 auto;padding:24px 16px;font:16px/1.5 system-ui,sans-serif">','<h1>Carley Simone · Social Impact Production Studio</h1>']
for x in L:
    h.append('<h2>%s</h2>'%html.escape(x[3:]) if x.startswith('## ') else '<p>%s</p>'%html.escape(x))
h.append('</div></noscript>')
s=open(idx).read()
s=re.sub(r'<noscript><div class="zns".*?</noscript>','',s,flags=re.S)
i=s.index('<body');j=s.index('>',i)+1
s=s[:j]+'\n'+''.join(h)+'\n'+s[j:]
open(idx,'w').write(s)
# sitemap
sp=os.path.join(repo,'sitemap.xml')
if os.path.exists(sp):
    m=open(sp).read()
    m=re.sub(r'<lastmod>[^<]*</lastmod>','<lastmod>%s</lastmod>'%today,m) if '<lastmod>' in m else m.replace('</loc>','</loc><lastmod>%s</lastmod>'%today,1)
    open(sp,'w').write(m)
print('readers ok',len(L))
