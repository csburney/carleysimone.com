# draft -> live index: live head, live-safe block, meta in head
import re,sys
d=open(sys.argv[1]).read();L=open(sys.argv[2]).read()
blk=re.search(r'<title>Carley Simone.*?twitter:card[^>]*>',L,re.S).group(0)
lcl=re.search(r'<style id="lcL">.*?(?=</body>)',L,re.S).group(0)
assert '<title>Doors Arc Preview</title>' in d
d=re.sub(r'<meta name="description"[^>]*>','',d,count=1)
s=d.replace('<title>Doors Arc Preview</title>',blk,1)
s=re.sub(r'<style id="lcL">.*?(?=</body>)','',s,flags=re.S)
s=s.replace('</body>',lcl+'</body>')
open(sys.argv[3],'w').write(s);print('built',len(s))
