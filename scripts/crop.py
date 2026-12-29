from PIL import Image
U='/mnt/user-data/uploads/'
def crop(f,w,box,out,ang=0):
    im=Image.open(U+f).convert('RGB');s=im.width/w
    c=im.crop([int(v*s) for v in box])
    if ang:
        m=int(c.width*.04)
        c=c.rotate(ang,Image.BICUBIC).crop((m,m,c.width-m,c.height-m))
    c.save('public/assets/'+out,quality=88)
for n,f in [('basic','Gói_Cơ_bản'),('standard','Gói_Trung_bình'),('premium','Gói_Cao_cấp')]:
    crop(f+'.png',1440,(210,398,630,818),f'photos/{n}-detail.jpg',-3 )
crop('Package.png',1250,(278,375,597,685),'photos/basic.jpg',-3)
crop('Package.png',1250,(276,815,578,1118),'photos/standard.jpg')
crop('Package.png',1250,(270,1242,592,1562),'photos/premium.jpg',4)
for n,w,f,b,a in [('contact',1440,'Contact',(140,355,560,774),-3),('friends',1440,'Gói_Cơ_bản',(92,1555,402,1865),-3),('bird',1440,'Gói_Cơ_bản',(1025,1635,1318,1925),12),
 ('about-cat',788,'Home',(86,484,266,663),-1.5),('rabbit',1005,'About_Us',(73,230,233,390),12),('corgi',1005,'About_Us',(751,162,861,272),-4),('hamster',1005,'About_Us',(745,425,952,625),12),
 ('fish',1005,'About_Us',(70,756,318,1002),-3),('cat-play',1005,'About_Us',(718,1122,938,1406),-3),('dog',1005,'About_Us',(70,1545,318,1792),-3)]:
    crop(f+'.png',w,b,f'photos/{n}.jpg',a)
crop('Contact.png',1440,(636,16,822,90),'logo/logo.png')
crop('Home.png',788,(0,362,788,418),'backgrounds/grass.jpg')
crop('Home.png',788,(0,59,788,418),'backgrounds/hero.jpg')
crop('Gói_Cơ_bản.png',1440,(0,1390,1440,1515),'backgrounds/torn.jpg')
crop('Gói_Cơ_bản.png',1440,(40,1515,450,1915),'photos/deco-friends.jpg')
crop('Gói_Cơ_bản.png',1440,(990,1565,1350,1955),'photos/deco-bird.jpg')
crop('Home.png',788,(60,1900,390,1995),'backgrounds/meadow.jpg')
