# The total row (last row of each view's last page) must have its light background, not solid blue.
import sys,re,glob
from PIL import Image
for d in sys.argv[1:]:
  n=bad=0
  for s in glob.glob(d+'/pp/ppt/slides/slide*.xml'):
    k=re.search(r'slide(\d+)\.xml',s)[1];x=open(s,encoding='utf8').read();m=re.search(r'Page (\d+) of (\d+)',x)
    if k in '12' or 'Overview' in x or (m and m[1]!=m[2]):continue
    for q in (2,3):
      im=Image.open(f'{d}/pp/ppt/media/image-{k}-{q}.png').convert('L');w,h=im.size;n+=1
      v=im.getpixel((w//8*1+3,h-10));bad+=v<150
  print('PASS' if n and not bad else 'FAIL',d,'total rows light',n-bad,'of',n)
