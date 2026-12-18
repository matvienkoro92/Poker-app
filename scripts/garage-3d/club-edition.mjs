// Hero models. X points forward. Each wheel remains a separate spinning group.
export function clubEdition(scene,id,stage,T){
 const car=new T.Group();scene.add(car)
 const bike=id===14,royal=id===7,max=stage===5
 car.userData.roadStage=stage
 const finish=(color,metalness=.5,roughness=.28,emissive=0)=>new T.MeshStandardMaterial({color,metalness,roughness,emissive})
 const body=finish(royal?0x540f1c:bike?0xf95306:0x00614b,.52,.21),black=finish(0x101419,.25,.35),tyre=finish(0x141619,.01,.77),leather=finish(0x321f1b,.05,.54),glass=finish(0x142331,.48,.12),alloy=finish(0xb9c2c8,.83,.2),gold=finish(0xf6ba59,.73,.23,0x231205),rim=max?gold:alloy,led=finish(0xf6fcff,.2,.18,stage>=4?0xb7eaff:0x526372),red=finish(0xba0e07,.25,.19,0x860302)
 function add(g,m,x=0,y=0,z=0,parent=car){const o=new T.Mesh(g,m);o.position.set(x,y,z);parent.add(o);return o}
 function block(m,x,y,z,l,h,w,p){return add(new T.BoxGeometry(l,h,w),m,x,y,z,p)}
 function rod(m,a,b,r){const v=new T.Vector3(...b).sub(new T.Vector3(...a)),o=add(new T.CylinderGeometry(r,r,v.length(),10),m,...a.map((n,i)=>(n+b[i])/2));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o}
 function line(m,r,...points){for(let i=1;i<points.length;i++)rod(m,points[i-1],points[i],r)}
 // Superelliptic cross sections with explicit end caps and a continuous normal seam.
 function hull(m,rows,power=.65,side=0){
  const n=24,g=new T.SphereGeometry(1,n,rows.length-1),p=g.attributes.position,idx=[]
  const pow=t=>Math.sign(t)*Math.pow(Math.abs(t),power)
  rows.forEach(([x,y,h,w,z=side],i)=>{
   for(let j=0;j<=n;j++){
    const a=2*Math.PI*j/n,k=i*(n+1)+j
    p.setXYZ(k,x,y+h*pow(Math.cos(a)),z+w*pow(Math.sin(a)))
    if(i&&j){const q=k-n-1;idx.push(q-1,q,k,q-1,k,k-1)}
   }
  })
  for(let j=1;j<n-1;j++){const k=(rows.length-1)*(n+1);idx.push(0,j+1,j,k,k+j,k+j+1)}
  g.setIndex(idx);g.computeVertexNormals()
  const normals=g.attributes.normal
  for(let j=0;j<rows.length;j++){let i=j*(n+1);const v=new T.Vector3().fromBufferAttribute(normals,i).add(new T.Vector3().fromBufferAttribute(normals,i+n)).normalize();normals.setXYZ(i,v.x,v.y,v.z);normals.setXYZ(i+n,v.x,v.y,v.z)}
  return add(g,m)
 }
 function wheel(x,z,r,w){
  const group=new T.Group();group.position.set(x,r,z);group.userData.groundWheel=true;car.add(group)
  const disc=(m,radius,width,offset)=>{const o=add(new T.CylinderGeometry(radius,radius,width,48),m,0,0,offset,group);o.rotation.x=Math.PI/2}
  const ring=(m,radius,tube,offset)=>add(new T.TorusGeometry(radius,tube,8,48),m,0,0,offset,group)
  disc(tyre,r*.99,w*.78,0)
  for(const s of [-1,1]){
   ring(tyre,r*.89,r*.11,w*.36*s)
   const f=w*.5*s
   disc(black,r*.775,w*.1,f*.84)
   if(!bike&&s*z<0)continue
   ring(rim,r*.74,r*.028,f)
   if(stage>=1)ring(rim,r*.825,r*.011,f*.96)
   disc(alloy,r*.49,.015,f*.94)
   disc(black,r*.4,.014,f*.96)
   const count=royal?18:bike?6:10
   for(let j=0;j<count;j++){
    const a=j*2*Math.PI/count
    const spoke=block(stage>=2?rim:alloy,Math.cos(a)*r*.43,Math.sin(a)*r*.43,f,r*.62,r*(royal?.06:.083),.024,group)
    spoke.rotation.z=a+.13
    if(bike||stage>=3)block(black,Math.cos(a)*r*.44,Math.sin(a)*r*.44,f+s*.014,r*.47,.012,.008,group).rotation.z=a+.13
   }
   disc(rim,r*.168,.045,f);disc(black,r*.102,.052,f)
   if(stage>=3)disc(gold,r*.054,.063,f)
  }
 }
 if(id===16){
  for(const s of [-1,1]){wheel(-1.97,s*1.13,.575,.66);wheel(1.91,s*1.16,.52,.49)}
  hull(tyre,[[-2.76,.25,.075,.59],[-1.42,.19,.055,1.02],[.84,.17,.052,1.08],[1.55,.18,.04,.36]],.31)
  hull(body,[[-2.75,.6,.16,.17],[-1.8,.66,.31,.36],[-.83,.72,.49,.51],[-.3,.65,.39,.5],[.36,.63,.36,.48],[1.14,.63,.25,.31],[2.46,.44,.16,.185],[3.02,.315,.093,.15],[3.1,.307,.065,.09]])
  hull(body,[[-2.44,.78,.1,.11],[-1.67,.97,.273,.21],[-.9,1.13,.455,.245],[-.67,1.18,.43,.207],[-.57,1.28,.197,.16]])
  hull(tyre,[[-.62,.99,.1,.32],[-.41,1.015,.145,.372],[.01,.992,.12,.343],[.29,.975,.06,.22]])
  hull(leather,[[-.53,1.09,.125,.23],[-.42,1.12,.148,.26],[-.34,1.08,.06,.21]])
  block(black,-.555,1.416,0,.045,.147,.287)
  line(gold,.027,[.32,1,0],[1.14,.887,0],[2.46,.607,0],[3.048,.41,0])
  for(const s of [-1,1]){
   hull(body,[[-1.59,.55,.09,.16,.53*s],[-1.18,.585,.207,.28,.59*s],[-.49,.62,.289,.356,.684*s],[.25,.618,.31,.343,.723*s],[.54,.665,.208,.28,.703*s]],.58)
   block(black,.548,.687,s*.714,.018,.24,.452)
   line(gold,.021,[-1.4,.51,s*.795],[-.5,.4,s*1.015],[.28,.401,s*1.055],[.54,.55,s*.94])
   for(const x of [-1.97,1.91])for(const y of [.36,.71])for(const d of [-1,1])rod(black,[x+.48*d,y,s*.22],[x,y-.052,s*.998],.039)
   line(gold,.043,[-.62,1.125,s*.378],[-.29,1.34,s*.4],[.174,1.326,s*.316],[.411,1.25,0])
   rod(black,[.35,.86,s*.38],[.254,1.04,s*.69],.026)
   block(body,.22,1.06,s*.733,.16,.084,.226)
   block(black,-2.678,1.171,s*1.018,.603,.52,.036).rotation.z=-.12
   block(gold,-2.674,1.411,s*1.018,.607,.031,.048).rotation.z=-.12
   rod(black,[-2.38,.575,s*.178],[-2.641,1.204,s*.178],.045)
   for(let i=0;i<5;i++)block(tyre,-2.588,.26,s*(.092+i*.127),.67,.184,.023).rotation.z=-.16
   block(body,2.77,.277,s*1.419,.737,.308,.038)
   for(let j=0;j<3;j++)block(j===2?gold:tyre,2.97-j*.244,.14+j*.083,s*.764,.251,.04,1.284).rotation.z=-.17
   // Raised 100 race numbers on both sidepods.
   for(let i=0;i<3;i++){
    const x=-.09+(i-1)*.168*s,z=s*1.079
    for(const d of i?[-1,1]:[1])block(gold,x+(i?d*.052:0),.633,z,.026,.188,.014).rotation.z=-.13
    if(i)for(const d of [-1,1])block(gold,x+d*.012,.633+d*.09,z,.125,.021,.014)
   }
  }
  rod(gold,[.411,1.25,0],[.44,.94,0],.035)
  for(let i=0;i<2;i++)block(i?body:black,-2.54-i*.238,1.2+i*.127,0,.315,.062,2.07).rotation.z=-.25
  for(const side of [-1,1]){
   const z=side*1.041
   for(const d of [-1,1]){
    const pip=add(new T.SphereGeometry(1,14,10),gold,-.59+d*.052,.643,z)
    pip.scale.set(.066,.065,.016)
    rod(gold,[-.59,.737,z],[-.59+d*.06,.652,z],.039)
   }
   block(gold,-.59,.578,z,.033,.116,.018)
   block(gold,-.59,.529,z,.112,.026,.018)
  }
  block(red,-2.77,.584,0,.039,.127,.148)
 }
 if(bike){
  wheel(-1.06,0,.443,.252);wheel(1.055,0,.429,.186)
  hull(body,[[-1.46,1.31,.017,.041],[-1.19,1.27,.064,.148],[-.87,1.148,.09,.2],[-.42,.97,.123,.213],[-.12,.86,.077,.212]],.56)
  hull(tyre,[[-1.25,1.336,.018,.12],[-.992,1.276,.056,.177],[-.723,1.119,.053,.18],[-.482,1.097,.064,.199],[-.263,1.136,.045,.211]])
  hull(body,[[-.383,1.101,.061,.14],[-.201,1.219,.161,.273],[.025,1.258,.194,.319],[.262,1.239,.181,.272],[.392,1.192,.093,.173]])
  hull(black,[[-.408,.729,.19,.182],[-.192,.749,.327,.265],[.399,.735,.323,.293],[.618,.825,.237,.19]])
  hull(body,[[-.61,.295,.021,.242],[-.29,.354,.085,.303],[.256,.43,.179,.31],[.606,.633,.041,.224]],.5)
  hull(body,[[.193,1.021,.067,.137],[.45,1.155,.124,.295],[.706,1.258,.158,.326],[1.031,1.178,.106,.227],[1.297,1.124,.016,.047]],.54)
  hull(glass,[[.291,1.621,.014,.187],[.504,1.539,.042,.217],[.745,1.409,.049,.223],[1.03,1.221,.019,.158]],.57)
  hull(body,[[.648,.736,.017,.086],[.818,.867,.033,.116],[1.064,.918,.024,.122],[1.279,.871,.021,.105],[1.484,.738,.011,.029]])
  block(red,-1.424,1.313,0,.037,.039,.19)
  for(const s of [-1,1]){
   const strut=stage>=1?gold:alloy
   line(strut,.044,[1.055,.43,s*.128],[.592,1.375,s*.128])
   rod(alloy,[1.055,.43,s*.135],[.897,.758,s*.135],.052)
   rod(body,[1.055,.46,s*.123],[.925,.883,s*.118],.029)
   rod(black,[-1.06,.443,s*.154],[-.26,.621,s*.186],.062)
   line(black,.037,[.627,1.359,s*.13],[.393,1.419,s*.317],[.218,1.387,s*.469])
   line(black,.02,[.714,1.386,s*.197],[.657,1.527,s*.435])
   hull(glass,[[.57,1.54,.028,.026],[.674,1.54,.048,.083],[.721,1.54,.023,.047]],.55,.445*s)
   line(tyre,.045,[.108,1.08,s*.273],[-.381,.592,s*.213],[-.69,1.063,s*.174],[.108,1.08,s*.273])
   rod(alloy,[-.513,.57,s*.242],[-.513,.57,s*.381],.026)
   for(let j=0;j<6;j++)block(alloy,.003,.701+.046*j,s*.269,.289,.016,.031).rotation.z=.28
   hull(body,[[-.131,.407,.029,.026],[.167,.653,.23,.067],[.392,.912,.321,.093],[.604,1.063,.177,.081],[.839,1.196,.047,.044]],.47,.257*s)
   for(let j=0;j<3;j++)line(black,.021,[.141+j*.078,.69+j*.056,s*.341],[.413+j*.066,1.052+j*.047,s*.347])
   line(led,.022,[.829,1.245,s*.314],[1.013,1.172,s*.228],[1.192,1.145,s*.119])
   if(stage>=2)block(black,.848,1.109,s*.345,.198,.029,.237).rotation.z=-.1
   if(stage>=3)line(rim,.014,[-.32,.314,s*.303],[.243,.328,s*.313],[.53,.561,s*.292])
   line(alloy,.053,[.129,.454,s*.208],[-.511,.349,s*.305],[-.831,.455,s*.333])
   rod(stage>=2?black:alloy,[-.666,.42,s*.334],[-1.215,.689,s*.334],.089)
   rod(rim,[-1.181,.672,s*.334],[-1.235,.699,s*.334],.095)
   rod(tyre,[-1.232,.697,s*.334],[-1.247,.705,s*.334],.067)
  }
 }
 if(royal){
  const cream=finish(0xd59b63,.03,.54,0x231508),seam=finish(0x754028,.04,.5),wood=finish(0x572917,.28,.22,0x100402),dial=finish(0x05101b,.17,.23,0x041021)
  const windowMat=finish(0x304353,.05,.33)
  Object.assign(windowMat,{transparent:true,opacity:.17,depthWrite:false,side:2})
  const lens=finish(0x628eab,.3,.1,0x10233a)
  const chrome=finish(0xb9c8d8,.68,.17)
  function hoop(m,x,y,z,r,t,axis='x'){
   const o=add(new T.TorusGeometry(r,t,8,36),m,x,y,z)
   if(axis==='x')o.rotation.y=Math.PI/2
   return o
  }
  function round(m,x,y,z,l,h,w){
   const o=add(new T.SphereGeometry(1,20,12),m,x,y,z);o.scale.set(l,h,w);return o
  }
  function pad(m,x,y,z,l,h,w,k=.32){
   const o=add(new T.SphereGeometry(1,24,16),m,x,y,z),p=o.geometry.attributes.position
   const warp=a=>Math.abs(a)<1e-6?0:Math.sign(a)*Math.pow(Math.abs(a),k)
   for(let j=0;j<p.count;j++)p.setXYZ(j,l*warp(p.getX(j)),h*warp(p.getY(j)),w*warp(p.getZ(j)))
   o.geometry.computeVertexNormals();return o
  }
  function pane(a,b,c,d){
   const g=new T.BoxGeometry();g.clearGroups()
   const p=g.attributes.position
   for(let i=0;i<4;i++)p.setXYZ(i,...[a,b,c,d][i])
   for(let i=4;i<p.count;i++)p.setXYZ(i,...a)
   g.setIndex([0,1,2,0,2,3]);g.computeVertexNormals();add(g,windowMat)
  }
  for(const s of [-1,1])for(const x of [-1.987,1.989])wheel(x,s*1.065,.522,.347)
  // Open passenger cell, separate boot, bonnet and shoulder panels.
  hull(body,[[-3.14,.723,.228,.84],[-3.066,.764,.328,1.004],[-2.8,.817,.367,1.096],[-2.37,.823,.392,1.13],[-1.95,.824,.398,1.129],[-1.74,.784,.379,1.079]],.35)
  hull(body,[[.912,.735,.403,1.075],[1.442,.793,.427,1.103],[1.932,.812,.419,1.145],[2.464,.788,.411,1.127],[2.858,.773,.378,1.081],[3.075,.744,.311,.982]],.325)
  hull(body,[[.824,1.13,.052,.819],[1.12,1.19,.087,.799],[1.49,1.208,.09,.726],[2.683,1.186,.079,.631],[3.081,1.139,.07,.577],[3.139,1.115,.042,.552]],.42)
  hull(body,[[-2.124,1.654,.045,.737],[-1.848,1.839,.053,.843],[-1.53,1.901,.052,.903],[-1.17,1.929,.055,.92],[-.37,1.934,.054,.913],[.126,1.906,.052,.881],[.379,1.85,.039,.839]],.52)
  block(black,-.436,.374,0,2.95,.133,2.095)
  pane([1.051,1.196,-.991],[1.051,1.196,.991],[.342,1.853,.84],[.342,1.853,-.84])
  pane([-2.503,1.197,-.925],[-2.503,1.197,.925],[-1.812,1.83,.819],[-1.812,1.83,-.819])
  // Saddle leather, twin bolsters, piping, rear console and head restraints.
  for(const s of [-1,1]){
   for(const x of [-1.55,-.26]){
    const z=.507*s
    pad(cream,x+.246,.642,z,.348,.123,.383)
    pad(cream,x,.991,z,.138,.416,.37).rotation.z=.146
    pad(seam,x+.116,1.055,z,.04,.268,.252).rotation.z=.146
    pad(cream,x+.133,1.056,z,.043,.258,.242).rotation.z=.146
    for(const d of [-1,1]){
     pad(cream,x+.146,1.023,z+d*.301,.112,.324,.071,.58).rotation.z=.139
     rod(chrome,[x-.051,1.3,z+d*.083],[x-.057,1.49,z+d*.083],.016)
     line(seam,.007,[x+.221,.844,z+d*.215],[x+.151,1.288,z+d*.215])
    }
    for(let j=-2;j<=2;j++){
     const a=z+.069*j
     line(seam,.0032,[x+.205,.863,a],[x+.18,1.055,a],[x+.15,1.257,a])
     line(seam,.003,[x+.26,.768,a],[x+.492,.764,a])
    }
    pad(cream,x-.065,1.552,z,.117,.146,.225,.48)
    rod(seam,[x-.113,1.697,z-.116],[x-.113,1.697,z+.116],.004)
    block(gold,x+.055,1.552,z,.009,.054,.054).rotation.x=.785
   }
   pad(leather,-.39,.816,s*.973,1.336,.316,.051)
   block(wood,-.354,1.055,s*.917,2.47,.098,.039)
   block(rim,-.354,1.106,s*.915,2.47,.008,.043)
   pad(cream,-.36,.865,s*.878,1.135,.038,.06)
  }
  pad(leather,-.402,.617,0,1.321,.226,.139)
  pad(wood,.23,.849,0,.446,.029,.128)
  pad(cream,-.398,.881,0,.26,.061,.14)
  rod(chrome,[.237,.862,0],[.204,.967,0],.017)
  pad(black,.202,.974,0,.049,.043,.038)
  add(new T.TorusGeometry(.047,.009,8,32),rim,.046,.886,0).rotation.x=Math.PI/2
  pad(black,.829,1.078,0,.184,.146,.981)
  pad(wood,.641,1.075,0,.029,.103,.921)
  for(const y of [.976,1.174])rod(rim,[.605,y,-.879],[.605,y,.879],.008)
  pad(dial,.594,1.067,0,.021,.082,.177)
  // Central clock with raised markers and polished controls.
  hoop(gold,.563,1.067,0,.068,.006)
  for(let i=0;i<12;i++){
   const a=i*Math.PI/6
   block(i%3?cream:led,.562,1.067+Math.cos(a)*.054,Math.sin(a)*.054,.004,i%3?.006:.012,.003).rotation.x=a
  }
  rod(led,[.554,1.067,0],[.554,1.102,.024],.0025)
  rod(gold,[.554,1.067,0],[.554,1.082,-.024],.0035)
  for(const s of [-1,1]){
   hoop(chrome,.564,1.065,s*.12,.024,.004)
   block(chrome,.564,1.064,s*.12,.006,.023,.003)
   line(cream,.0025,[.692,1.216,s*.09],[.692,1.216,s*.811])
   block(wood,.23,.877,s*.104,.407,.011,.022)
  }
  pad(black,.552,.922,0,.046,.043,.144)
  for(let i=-3;i<=3;i++)block(i===0?red:chrome,.501,.923,i*.034,.022,.021,.022)
  for(const z of [.43,.611]){
   rod(tyre,[.741,.602,z],[.825,.981,z],.019)
   pad(tyre,.724,.584,z,.026,.097,.063).rotation.z=-.33
   for(let i=-2;i<=2;i++)block(chrome,.694+i*.009,.584+i*.027,z,.01,.011,.094)
  }
  for(const s of [-1,1]){
   rod(seam,[.349,.882,s*.098],[.108,.882,s*.098],.003)
   for(let i=0;i<3;i++)block(chrome,.384-i*.044,.882,s*.067,.024,.007,.02)
  }
  for(const z of [-.701,-.468,-.26,.28,.744]){
   hoop(chrome,.593,1.073,z,.063,.01)
   for(let j=-1;j<=1;j++)block(black,.589,1.073+j*.024,z,.017,.013,.105)
  }
  pad(black,.658,1.217,.499,.129,.117,.246)
  for(const z of [.398,.593]){
   hoop(rim,.521,1.212,z,.078,.008)
   for(let j=0;j<11;j++){const a=j*Math.PI/7-.62;block(led,.521,1.212+.061*Math.sin(a),z+.061*Math.cos(a),.008,.009,.004).rotation.x=-a}
   rod(red,[.512,1.211,z],[.512,1.25,z+.027],.005)
  }
  rod(black,[.659,1.067,.501],[.348,1.137,.501],.053)
  hoop(leather,.348,1.145,.501,.211,.024)
  hoop(chrome,.348,1.145,.501,.184,.006)
  for(const a of [0,Math.PI,Math.PI*1.5])rod(chrome,[.348,1.145,.501],[.348,1.145+.201*Math.sin(a),.501+.201*Math.cos(a)],.019)
  pad(black,.334,1.146,.501,.043,.075,.088)
  hoop(gold,.32,1.145,.501,.208,.0022)
  for(const s of [-1,1]){
   pad(black,.332,1.15,.501+s*.134,.021,.029,.054)
   for(let j=-1;j<2;j++)block(chrome,.31,1.15+j*.012,.501+s*.133,.003,.004,.031)
  }
  block(gold,.286,1.146,.501,.009,.041,.041).rotation.x=.785
  for(const s of [-1,1]){
   hull(body,[[-2.059,.764,.394,.114],[-1.465,.762,.41,.109],[-.26,.758,.409,.101],[.921,.766,.411,.109],[1.679,.771,.405,.114]],.34,s*1.012)
   pane([-2.116,1.176,s*1.047],[-.514,1.176,s*1.047],[-.514,1.872,s*.898],[-1.639,1.819,s*.885])
   pane([-.485,1.176,s*1.047],[1.049,1.176,s*1.004],[.342,1.842,s*.851],[-.485,1.872,s*.898])
   line(body,.064,[-2.46,1.168,s*.904],[-1.849,1.812,s*.825],[-1.46,1.898,s*.868])
   hull(body,[[-2.439,1.191,.019,.053,s*.932],[-2.133,1.342,.183,.081,s*.928],[-1.845,1.616,.213,.073,s*.889],[-1.609,1.806,.048,.066,s*.866]],.76)
   line(body,.049,[1.025,1.17,s*1.004],[.339,1.845,s*.84])
   line(black,.049,[-.505,1.176,s*1.045],[-.505,1.878,s*.901])
   line(chrome,.017,[-2.122,1.179,s*1.052],[-1.635,1.829,s*.896],[-.509,1.883,s*.915],[.321,1.843,s*.874],[1.034,1.18,s*1.028],[-2.122,1.179,s*1.052])
   line(body,.043,[-1.848,1.823,s*.863],[-1.498,1.889,s*.892],[-.56,1.909,s*.899],[.329,1.862,s*.845])
   block(chrome,-3.139,.526,s*.666,.059,.071,.32)
   block(tyre,-3.174,.526,s*.666,.014,.047,.245)
   rod(rim,[-3.143,.938,0],[-3.143,.938,s*.766],.012)
   for(const x of [-1.987,1.989]){
    let last
    for(let i=0;i<=24;i++){
     const a=i/24*Math.PI,point=[x+.584*Math.cos(a),.515+.58*Math.sin(a),s*1.159]
     if(last)rod(body,last.map((a,i)=>a+(a-point[i])*.075),point.map((a,i)=>a+(a-last[i])*.075),.049)
     last=point
    }
   }
   line(rim,.011,[-3,.99,s*1.021],[-2.521,1.065,s*1.114],[-1.28,1.093,s*1.114],[.798,1.087,s*1.117],[2.56,1.08,s*1.103],[3.04,1.05,s*1.033])
   for(const x of [-.505,-1.28,.96])line(tyre,.006,[x,.427,s*1.099],[x,.657,s*1.122],[x,.989,s*1.121],[x,1.111,s*1.103],[x,1.164,s*1.071])
   line(chrome,.009,[-1.348,.485,s*1.114],[-.316,.477,s*1.113],[1.339,.492,s*1.114])
   for(const x of [-.725,-.312])pad(chrome,x,1.009,s*1.121,.103,.019,.031)
   rod(chrome,[.713,1.19,s*1.032],[.629,1.277,s*1.223],.032)
   hull(body,[[.48,1.311,.047,.067],[.581,1.328,.078,.115],[.709,1.324,.042,.095]],.63,s*1.239)
   pad(chrome,.476,1.311,s*1.239,.008,.046,.068)
   // Recessed twin projectors with separate bezels, optics, DRLs and covers.
   pad(body,3.019,.892,s*.819,.104,.183,.278)
   pad(black,3.118,.911,s*.812,.026,.137,.251)
   for(const z of [.701,.911]){
    const q=s*z
    hoop(alloy,3.154,.903,q,.081,.013)
    round(lens,3.158,.903,q,.041,.071,.071)
    hoop(led,3.183,.903,q,.058,.006)
    round(led,3.202,.905,q,.009,.025,.025)
    round(chrome,3.196,.937,q+.021,.008,.01,.012)
   }
   line(led,.012,[3.161,1.011,s*.603],[3.161,1.011,s*.995],[3.154,.976,s*1.029],[3.154,.86,s*1.029])
   pad(windowMat,3.159,.912,s*.812,.064,.13,.245)
   pad(tyre,3.078,.574,s*.799,.034,.1,.221)
   for(let j=-1;j<=1;j++)block(black,3.117,.574+j*.049,s*.791,.037,.019,.37)
   line(chrome,.016,[3.09,.446,s*.568],[3.09,.446,s*.992],[3.034,.497,s*1.047])
   pad(black,-3.085,.84,s*.823,.066,.186,.139)
   for(const z of [.77,.853])line(red,.024,[-3.154,.722,s*z],[-3.154,.966,s*z])
   line(red,.016,[-3.154,.976,s*.752],[-3.154,.976,s*.89],[-3.109,.952,s*.967])
   if(stage>=2)block(black,0,.336,s*1.058,2.707,.101,.194)
   if(stage>=3)block(rim,0,.365,s*1.157,2.689,.043,.029)
   if(stage>=4)block(led,0,.298,s*1.127,2.657,.016,.027)
   block(rim,3.153,.829,s*.529,.076,.823,.045)
   line(rim,.009,[3.123,1.171,s*.558],[2.676,1.218,s*.614],[1.483,1.242,s*.726],[1.14,1.252,s*.788])
  }
  block(tyre,3.139,.841,0,.084,.775,1.057)
  for(let i=-11;i<=11;i++)block(chrome,3.192,.829,i*.044,.021,.765,.011).rotation.y=-.16
  for(const y of [.435,1.216])block(rim,3.17,y,0,.094,.049,1.113)
  // Flush enamel badges with raised lettering on both plates.
  const letters=[
   [[0,0,0,1],[0,1,.66,1],[.66,1,.66,.55],[.66,.55,0,.55],[.24,.55,.72,0]],
   [[0,0,0,1],[0,1,.68,1],[.68,1,.68,0],[.68,0,0,0]],
   [[0,1,.34,.51],[.69,1,.34,.51],[.34,.51,.34,0]],
   [[0,0,.34,1],[.34,1,.7,0],[.14,.4,.57,.4]],
   [[0,1,0,0],[0,0,.67,0]]
  ]
  for(const s of [-1,1]){
   const x=s>0?3.251:-3.164,y=s>0?.548:.771
   for(const dy of [-.063,.063])rod(gold,[x,y+dy,-.247],[x,y+dy,.247],.004)
   const pos=(i,a,b)=>[x,y+(b-.5)*.069,s*(.184-i*.078-a*.071)]
   letters.forEach((letter,i)=>{for(const [a,b,c,d] of letter)rod(cream,pos(i,a,b),pos(i,c,d),.0042)})
  }
  block(black,-3.145,.771,0,.03,.165,.567)
  block(rim,-3.16,1.005,0,.019,.081,.081).rotation.x=.785
  block(black,3.227,.548,0,.041,.137,.504)
  block(rim,3.224,1.131,0,.022,.104,.101).rotation.x=.785
  for(const d of [-1,1])round(black,3.238,1.126,d*.014,.008,.018,.016)
  block(black,3.238,1.141,0,.012,.029,.029).rotation.x=.785
  block(black,3.238,1.104,0,.01,.021,.008)
  rod(rim,[3.034,1.217,0],[3.034,1.356,0],.021)
  for(const s of [-1,1])rod(rim,[3.034,1.295,0],[2.986,1.378,s*.078],.014)
 }
 if(royal)car.traverse(o=>{if(o.isMesh&&!o.material.transparent)o.castShadow=true})
 // Bake fixed details once per material. Do not combine independent wheel pivots.
 for(const parent of [car,...car.children.filter(o=>o.userData.groundWheel)]){
  const groups=new Map()
  for(const o of parent.children)if(o.isMesh){
   if(!groups.has(o.material))groups.set(o.material,[])
   groups.get(o.material).push(o)
  }
  for(const [m,meshes] of groups){
   if(meshes.length<2)continue
   const total=meshes.reduce((sum,o)=>sum+o.geometry.attributes.position.count,0)
   const result=new T.BoxGeometry(),indices=[]
   result.clearGroups()
   for(const name of ['position','normal','uv']){
    const attribute=result.attributes[name],size=attribute.itemSize
    result.setAttribute(name,new attribute.constructor(new Float32Array(total*size),size))
   }
   let offset=0
   for(const o of meshes){
    o.updateMatrix()
    const g=o.geometry.applyMatrix4(o.matrix)
    for(const name of ['position','normal','uv'])result.attributes[name].array.set(g.attributes[name].array,offset*g.attributes[name].itemSize)
    for(const index of g.index.array)indices.push(index+offset)
    offset+=g.attributes.position.count
    parent.remove(o);g.dispose()
   }
   result.setIndex(indices);result.computeBoundingSphere()
   add(result,m,0,0,0,parent).castShadow=royal&&!m.transparent
  }
 }
 return {car,update(){},measureClearance(){return 0}}
}
