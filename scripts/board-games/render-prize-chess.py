"""Legacy shape studies only. Run blender -b -t 6 -P scripts/board-games/render-prize-chess.py from repository root."""
import bpy as b, math as m, os, sys
from mathutils import Vector
b.ops.wm.read_factory_settings(use_empty=True)
sc=b.context.scene
sc.render.engine='CYCLES'
sc.cycles.samples=12
sc.cycles.use_denoising=False
sc.render.film_transparent=True
sc.render.resolution_x=1536
sc.render.resolution_y=512
sc.render.resolution_percentage=100
sc.render.image_settings.file_format='WEBP'
sc.render.image_settings.color_mode='RGBA'
sc.render.image_settings.quality=96
sc.world=b.data.worlds.new('Studio')
sc.world.color=(.42,.42,.45)
def aim(o,target):o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()
b.ops.object.camera_add(location=(0,-40,6))
cam=sc.camera=b.context.object
aim(cam,(0,0,0));cam.data.type='ORTHO';cam.data.ortho_scale=18
for pos,w,size in [((-6,-6,8),1350,5),((6,-4,4),620,4),((1,3,7),1900,5),((0,-7,-3),260,6)]:
 b.ops.object.light_add(type='AREA',location=pos);o=b.context.object;aim(o,(0,0,0));o.data.energy=w;o.data.shape='RECTANGLE';o.data.size=size;o.data.size_y=2
def mat(rgb,metal=.25,rough=.24):
 t=b.data.materials.new(rgb);t.use_nodes=True
 p=t.node_tree.nodes.get('Principled BSDF').inputs
 p['Base Color'].default_value=[(n/255)**2.2 for n in bytes.fromhex(rgb)]+[1]
 p['Metallic'].default_value=metal;p['Roughness'].default_value=rough
 return t
def obj(v,f,t,bevel=.014,smooth=False):
 mesh=b.data.meshes.new('Casting');mesh.from_pydata(v,[],f);mesh.update()
 o=b.data.objects.new('Piece',mesh);sc.collection.objects.link(o);o.location=(X,0,Z);mesh.materials.append(t)
 if smooth:
  for p in mesh.polygons:p.use_smooth=True
 if bevel:
  mod=o.modifiers.new('Polish','BEVEL');mod.width=bevel;mod.segments=2
  o.modifiers.new('Normals','WEIGHTED_NORMAL')
def turn(profile,t,n=48,x=0,y=0):
 v=[(x+r*m.cos(a*m.tau/n),y+r*m.sin(a*m.tau/n),z) for z,r in profile for a in range(n)]
 f=[(j+a,j+(a+1)%n,j+(a+1)%n+n,j+a+n) for j in range(0,len(v)-n,n) for a in range(n)]
 obj(v,f+[tuple(range(n-1,-1,-1)),tuple(range(len(v)-n,len(v)))],t,.012,n>=24)
def band(z,r,h,t,n=48):turn([(z,r),(z+h,r)],t,n)
def ball(x,y,z,r,t,h=1,n=24):
 turn([(z+r*h*m.sin(k*m.pi/16),r*m.cos(k*m.pi/16)) for k in range(-7,8)],t,n,x,y)
def cut(poly,t,d=.16,y=0):
 n=len(poly);v=[(a,b,c) for b in (y-d,y+d) for a,c in poly]
 area=sum(a*poly[(j+1)%n][1]-c*poly[(j+1)%n][0] for j,(a,c) in enumerate(poly))
 f=[tuple(range(n)),tuple(reversed(range(n,n*2)))]+[(j,j+n,(j+1)%n+n,(j+1)%n) for j in range(n)]
 obj(v,f if area>0 else [p[::-1] for p in f],t,.025)
def box(x,z,w,h,t,y=0,d=.15):cut([(x-w,z-h),(x+w,z-h),(x+w,z+h),(x-w,z+h)],t,d,y)
def jewel(x,y,z,r):ball(x,y,z,r,gem,1.22,8)
for i in (map(int,sys.argv[sys.argv.index('--')+1:]) if '--' in sys.argv else range(7)):
 for o in list(sc.objects):
  if o.type=='MESH':b.data.objects.remove(o,do_unlink=True)
 trim=mat(['d4afff','ffbd42','a5d6ff','fed375','ffd28a','ff882c','ffc444'][i],.8,.19)
 gem=mat(['9028ed','15ae56','1872ff','00d9dd','e31630','ff5e06','ffb800'][i],.36,.18)
 ink=mat('100f19')
 for side in range(2):
  body=mat((['f7efff','ffefd2','e9f4ff','d4fffc','fff0dd','ebedf3','fff5cb'] if not side else ['33134e','083b22','102753','063543','53131b','191924','481c0a'])[i],.17 if not side else .36)
  Z=(1.5-3*side-1.19)*m.sqrt(1+.15**2)
  N=[8,48,6,32,48,12,48][i]
  for col,role in enumerate('kqbnrp'):
   X=(col-2.5)*3
   pawn=role=='p';R=.68 if pawn else .88
   turn([(0,R*.91),(.065,R),(.17,R),(.32,R*.8),(.38,R*.8)],body,N)
   band(.065,R+.01,.055,trim,N);band(.28,R*.87,.065,trim,N)
   H=1.02 if pawn else 1.15 if role=='n' else 1.34
   waist=[.35,.41,.47,.29,.43,.38,.32][i]
   turn([(.36,R*.77),(.47,R*.78),(.58,R*.6),(H-.28,waist), (H-.1,R*.55),(H,R*.75)],body,N)
   band(.44,R*.77,.062,gem,N);band(H-.03,R*.75,.088,trim,N)
   jewel(0,-waist,H-.25,.092)
   if role=='k':
    turn([(1.38,.46),(1.57,.62),(1.79,.57),(1.94,.37)],body,N);band(1.81,.55,.09,trim,N)
    box(0,2.2,.108,.37,trim);box(0,2.25,.33,.093,trim);jewel(0,-.17,2.25,.088)
   if role=='q':
    turn([(1.35,.42),(1.88,.64),(1.98,.65)],body,N)
    band(1.83,.65,.1,trim);ball(0,0,1.99,.39,gem)
    for k in range(8):
     a=k*m.pi/4;x=.61*m.cos(a);y=.61*m.sin(a)
     turn([(1.91,.145),(2.21,.04)],trim,8,x,y);ball(x,y,2.22,.076,trim)
    ball(0,0,2.41,.1,trim)
   if role=='b':
    turn([(1.37,.31),(1.6,.49),(1.84,.46),(2.25,.075)],body,N);ball(0,0,2.3,.105,trim)
    cut([(-.09,1.76),(.2,2.13),(.31,2.05),(.01,1.69)],ink,.04,-.46)
   if role=='r':
    turn([(1.19,.47),(1.55,.59),(1.65,.73),(1.89,.73)],body,12);band(1.65,.75,.098,trim,12)
    for k in range(8):
     a=k*m.pi/4;turn([(1.86,.163),(2.15,.163)],body,8,.596*m.cos(a),.596*m.sin(a))
    box(0,1.5,.075,.16,ink,-.59,.03)
   if role=='n':
    cut([(-.56,1.19),(-.21,1.55),(-.35,1.65),(-.79,1.45),(-.96,1.74),(-.5,2.08),(-.32,2.39),(-.09,2.24),(.22,2.2),(.55,1.96),(.73,1.19)],body,.29)
    cut([(-.1,2.24),(.25,2.31),(.6,2.1),(.85,1.25),(.57,1.26),(.37,1.94)],trim,.31)
    ball(-.38,-.31,1.96,.084,ink);ball(-.39,-.38,1.98,.027,trim)
    if i==3:
     for x in [.12,.42]:cut([(x,2.07),(x+.37,2.54),(x+.2,2)],gem,.08,-.32)
   if pawn:
    ball(0,0,1.45,.435,body)
    if i==0:
     turn([(1.13,.53),(1.58,.53),(2.08,.04)],body,12);ball(0,-.32,1.48,.29,ink)
     for x in [-.11,.11]:ball(x,-.595,1.5,.046,trim)
    if i==1:
     band(1.63,.65,.09,trim);turn([(1.7,.45),(1.95,.36)],gem,24)
    if i==2:
     box(0,1.48,.46,.39,body,0,.37);box(0,1.52,.4,.105,ink,-.38,.045);box(0,1.52,.27,.034,gem,-.43,.02)
    if i==3:turn([(1.62,.54),(1.69,.55),(2.12,.025)],gem,16);band(1.7,.46,.05,trim)
    if i==4:
     ball(.37,-.16,1.39,.182,body,1.25);band(1.09,.39,.11,gem)
     for x in [-.2,0,.2]:ball(x,-.17,1.72,.18,body)
    if i==5:
     ball(0,0,1.51,.49,body);band(1.42,.51,.23,ink);band(1.67,.47,.045,trim)
    if i==6:
     band(1.72,.63,.062,ink);band(1.8,.4,.32,body);band(1.8,.41,.086,trim)
 sc.render.filepath=os.path.abspath('villa-collections/chess-blockout-%s.webp'%i)
 b.ops.render.render(write_still=True)
