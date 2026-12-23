# The PDF must look the same whatever the screen size.
from PIL import Image,ImageChops,ImageStat;import glob,subprocess
im={}
for k in 'ot':
  for t in ('big','mid','small'):
    subprocess.run(['pdftoppm','-r','40','-png','-f','1','-l','1',f'sz_{t}_{k}.pdf',f'sz_{t}_{k}'],check=True)
    im[t,k]=Image.open(glob.glob(f'sz_{t}_{k}-*.png')[0]).convert('RGB')
  for t in ('big','small'):
    d=ImageStat.Stat(ImageChops.difference(im[t,k],im['mid',k]).convert('L')).mean[0]
    print('PASS' if d<3 else 'FAIL',{'o':'overview','t':'table'}[k],t,'same as mid screen, difference',round(d,2))
w,h=im['big','o'].size;c=Image.new('RGB',(w*3+20,h*2+10),'red')
for r,k in enumerate('ot'):
  for n,t in enumerate(('big','mid','small')): c.paste(im[t,k],(n*(w+10),r*(h+10)))
c.save('sz_all.png')
