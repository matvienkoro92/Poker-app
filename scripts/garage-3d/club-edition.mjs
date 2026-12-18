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
  for(const s of [-1,1])for(const x of [-1.987,1.989])wheel(x,s*1.065,.522,.347)
  hull(body,[[-3.13,.731,.213,.837],[-3.01,.795,.345,1.046],[-2.561,.816,.391,1.124],[-1.853,.823,.423,1.133],[-1.246,.788,.434,1.109],[.73,.783,.446,1.1],[1.84,.821,.405,1.122],[2.872,.797,.369,1.098],[3.109,.766,.302,.978]],.305)
  hull(glass,[[-2.44,1.137,.047,.871],[-1.812,1.423,.355,.953],[-1.461,1.506,.402,.988],[-1.127,1.511,.417,.983],[.147,1.497,.412,.95],[.42,1.469,.378,.948],[1.098,1.156,.098,.996]],.327)
  hull(body,[[-1.939,1.703,.036,.773],[-1.624,1.861,.054,.886],[-1.234,1.919,.061,.92],[.118,1.897,.052,.884],[.435,1.833,.039,.831]],.54)
  hull(body,[[.831,1.159,.103,.794],[1.386,1.208,.103,.763],[2.833,1.202,.071,.644],[3.139,1.17,.071,.577]],.39)
  for(const s of [-1,1]){
   const z=s*1.115
   block(alloy,-3.139,.526,s*.666,.059,.071,.32)
   block(tyre,-3.174,.526,s*.666,.014,.047,.245)
   rod(rim,[-3.143,.938,0],[-3.143,.938,s*.766],.012)
   for(const x of [-1.987,1.989]){
    let last
    for(let i=0;i<=18;i++){
     const a=i/18*Math.PI,point=[x+.584*Math.cos(a),.515+.58*Math.sin(a),s*1.164]
     if(last)rod(body,last,point,.038)
     last=point
    }
   }
   line(rim,.015,[-3,.99,s*1.021],[-2.521,1.065,s*1.114],[-1.28,1.115,s*1.098],[.798,1.119,s*1.09],[2.56,1.092,s*1.103],[3.04,1.05,s*1.033])
   line(alloy,.025,[-2.111,1.228,s*.977],[-1.604,1.787,s*.92],[-1.238,1.842,s*.909],[.292,1.819,s*.887],[.961,1.236,s*.985],[-2.111,1.228,s*.977])
   line(body,.058,[-2.116,1.214,s*.973],[-1.619,1.806,s*.913],[-1.281,1.89,s*.901])
   line(body,.042,[.968,1.243,s*.984],[.348,1.825,s*.883])
   line(black,.05,[-.516,1.221,s*.99],[-.516,1.84,s*.94])
   for(const x of [-.54,-1.27,.9])rod(black,[x,.455,z],[x,1.162,z],.007)
   for(const x of [-.725,-.312])block(alloy,x,1.007,s*1.118,.21,.036,.05)
   rod(alloy,[.713,1.24,s*.979],[.629,1.321,s*1.237],.032)
   hull(body,[[.48,1.325,.047,.067],[.581,1.342,.078,.115],[.709,1.338,.042,.095]],.63,s*1.239)
   block(black,3.073,.933,s*.79,.105,.23,.456)
   for(let j=0;j<2;j++)block(led,3.132,.96-j*.084,s*.793,.016,.037,.367)
   block(black,3.083,.565,s*.793,.064,.164,.364)
   block(red,-3.123,.849,s*.795,.044,.268,.124)
   block(alloy,-3.127,.629,s*.724,.058,.031,.377)
   if(stage>=2)block(black,0,.336,s*1.058,2.707,.101,.194)
   if(stage>=3)block(rim,0,.365,s*1.157,2.689,.043,.029)
   if(stage>=4)block(led,0,.298,s*1.127,2.657,.016,.027)
   block(rim,3.153,.829,s*.529,.076,.823,.045)
   rod(rim,[3.123,1.191,s*.558],[1.14,1.288,s*.788],.012)
  }
  block(tyre,3.139,.841,0,.084,.775,1.057)
  for(let i=-11;i<=11;i++)block(alloy,3.192,.829,i*.044,.039,.765,.014).rotation.y=.38
  for(const y of [.435,1.216])block(rim,3.17,y,0,.094,.049,1.113)
  block(black,-3.145,.771,0,.03,.165,.567)
  block(rim,-3.16,1.005,0,.019,.081,.081).rotation.x=.785
  block(black,3.227,.548,0,.041,.137,.504)
  block(rim,3.224,1.131,0,.022,.104,.101).rotation.x=.785
  rod(rim,[3.034,1.217,0],[3.034,1.356,0],.021)
  for(const s of [-1,1])rod(rim,[3.034,1.295,0],[2.986,1.378,s*.078],.014)
 }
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
   add(result,m,0,0,0,parent)
  }
 }
 return {car,update(){},measureClearance(){return 0}}
}
