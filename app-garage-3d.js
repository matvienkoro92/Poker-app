(()=>{var hd=0,Ac=1,ud=2;var Cc=1,Xs=2,Vi=3,Ir=0,ci=1,Gt=2,Pr=0,za=1,Ga=2,Rc=3,Ic=4,dd=5,js=100,pd=101,fd=102,md=103,gd=104,vd=200,yd=201,_d=202,xd=203,Md=204,Td=205,bd=206,Sd=207,wd=208,Ed=209,Ad=210,Cd=211,Rd=212,Id=213,Pd=214,rl=0,sl=1,al=2,ka=3,ol=4,ll=5,cl=6,hl=7,Ld=0,Dd=1,Nd=2,dr=0,Ud=1,Bd=2,Od=3,vi=4,Fd=5,zd=6,Gd=7,pc="attached",kd="detached",Pc=300,qs=301,is=302,ul=303,dl=304,Va=306,Tn=1e3,Mr=1001,Ps=1002,ai=1003,pl=1004;var rs=1005;var On=1006,Ys=1007;var ii=1008;var Hi=1009,Lc=1010,Dc=1011,Zs=1012,fl=1013,ss=1014,yi=1015,Lr=1016,ml=1017,gl=1018,Ks=1020,Nc=35902,Uc=35899,Vd=1021,Hd=1022,_i=1023,Ha=1026,Wa=1027,vl=1028,yl=1029,Wd=1030,Bc=1031;var Oc=1033,_l=33776,xl=33777,Ml=33778,Tl=33779,Fc=35840,zc=35841,Gc=35842,kc=35843,Vc=36196,Hc=37492,Wc=37496,Xc=37808,jc=37809,qc=37810,Yc=37811,Zc=37812,Kc=37813,Jc=37814,$c=37815,Qc=37816,eh=37817,th=37818,nh=37819,ih=37820,rh=37821,sh=36492,ah=36494,oh=36495,lh=36283,ch=36284,hh=36285,uh=36286;var Vr=2300,Hr=2301,Co=2302,fc=2400,mc=2401,gc=2402;var dh=0,Xa=1,Js=2;var $s=3201;var Xd=0,jd=1,as="",yt="srgb",Fn="srgb-linear",va="linear",rn="srgb";var kr=7680;var qd=512,Yd=513,Zd=514,ph=515,Kd=516,Jd=517,$d=518,Qd=519,Ro=35044;var fh="300 es",rr=2e3,ya=2001;var sr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tu=1234567,Rs=Math.PI/180,Wr=180/Math.PI;function mi(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(kn[255&r]+kn[r>>8&255]+kn[r>>16&255]+kn[r>>24&255]+"-"+kn[255&e]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[63&t|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[255&n]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function Ft(r,e,t){return Math.max(e,Math.min(t,r))}function vc(r,e){return(r%e+e)%e}function fa(r,e,t){return(1-t)*r+t*e}function Ci(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function nn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var mh={DEG2RAD:Rs,RAD2DEG:Wr,generateUUID:mi,clamp:Ft,euclideanModulo:vc,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:fa,damp:function(r,e,t,n){return fa(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs(vc(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(Tu=r);let e=Tu+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*Rs},radToDeg:function(r){return r*Wr},isPowerOfTwo:function(r){return!(r&r-1)&&r!==0},ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:function(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))},setQuaternionFromProperEuler:function(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),p=s((n-e)/2),v=a((n-e)/2);switch(i){case"XYX":r.set(o*h,c*u,c*d,o*l);break;case"YZY":r.set(c*d,o*h,c*u,o*l);break;case"ZXZ":r.set(c*u,c*d,o*h,o*l);break;case"XZX":r.set(o*h,c*v,c*p,o*l);break;case"YXY":r.set(c*p,o*h,c*v,o*l);break;case"ZYZ":r.set(c*v,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:nn,denormalize:Ci},Me=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],p=s[a+1],v=s[a+2],g=s[a+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=v,void(e[t+3]=g);if(u!==g||c!==d||l!==p||h!==v){let f=1-o,m=c*d+l*p+h*v+u*g,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let M=Math.sqrt(_),b=Math.atan2(M,m*y);f=Math.sin(f*b)/M,o=Math.sin(o*b)/M}let x=o*y;if(c=c*f+d*x,l=l*f+p*x,h=h*f+v*x,u=u*f+g*x,f===1-o){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[a],d=s[a+1],p=s[a+2],v=s[a+3];return e[t]=o*v+h*u+c*p-l*d,e[t+1]=c*v+h*d+l*u-o*p,e[t+2]=l*v+h*p+o*d-c*u,e[t+3]=h*v-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(s/2),d=c(n/2),p=c(i/2),v=c(s/2);switch(a){case"XYZ":this._x=d*h*u+l*p*v,this._y=l*p*u-d*h*v,this._z=l*h*v+d*p*u,this._w=l*h*u-d*p*v;break;case"YXZ":this._x=d*h*u+l*p*v,this._y=l*p*u-d*h*v,this._z=l*h*v-d*p*u,this._w=l*h*u+d*p*v;break;case"ZXY":this._x=d*h*u-l*p*v,this._y=l*p*u+d*h*v,this._z=l*h*v+d*p*u,this._w=l*h*u-d*p*v;break;case"ZYX":this._x=d*h*u-l*p*v,this._y=l*p*u+d*h*v,this._z=l*h*v-d*p*u,this._w=l*h*u+d*p*v;break;case"YZX":this._x=d*h*u+l*p*v,this._y=l*p*u+d*h*v,this._z=l*h*v-d*p*u,this._w=l*h*u-d*p*v;break;case"XZY":this._x=d*h*u-l*p*v,this._y=l*p*u-d*h*v,this._z=l*h*v+d*p*u,this._w=l*h*u+d*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-l)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-s*c,this._y=i*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-s*u,this.z=i+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this.z=Ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this.z=Ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ul.copy(this).projectOnVector(e),this.sub(Ul)}reflect(e){return this.sub(Ul.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ul=new w,bu=new Ln,Dt=class r{constructor(e,t,n,i,s,a,o,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l)}set(e,t,n,i,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],v=n[8],g=i[0],f=i[3],m=i[6],y=i[1],_=i[4],x=i[7],M=i[2],b=i[5],P=i[8];return s[0]=a*g+o*y+c*M,s[3]=a*f+o*_+c*b,s[6]=a*m+o*x+c*P,s[1]=l*g+h*y+u*M,s[4]=l*f+h*_+u*b,s[7]=l*m+h*x+u*P,s[2]=d*g+p*y+v*M,s[5]=d*f+p*_+v*b,s[8]=d*m+p*x+v*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+i*s*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*s,p=l*s-a*c,v=t*u+n*d+i*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/v;return e[0]=u*g,e[1]=(i*l-h*n)*g,e[2]=(o*n-i*a)*g,e[3]=d*g,e[4]=(h*t-i*c)*g,e[5]=(i*s-o*t)*g,e[6]=p*g,e[7]=(n*c-l*t)*g,e[8]=(a*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Bl.makeScale(e,t)),this}rotate(e){return this.premultiply(Bl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Bl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bl=new Dt;function gh(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Ls(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function ep(){let r=Ls("canvas");return r.style.display="block",r}var Su={};function Ds(r){r in Su||(Su[r]=!0,console.warn(r))}function tp(r,e,t){return new Promise(function(n,i){setTimeout(function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}},t)})}var wu=new Dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eu=new Dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _f(){let r={enabled:!0,workingColorSpace:Fn,spaces:{},convert:function(i,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===rn&&(i.r=ir(i.r),i.g=ir(i.g),i.b=ir(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===rn&&(i.r=Is(i.r),i.g=Is(i.g),i.b=Is(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?va:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Ds("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Ds("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Fn]:{primaries:e,whitePoint:n,transfer:va,toXYZ:wu,fromXYZ:Eu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:e,whitePoint:n,transfer:rn,toXYZ:wu,fromXYZ:Eu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),r}var Xt=_f();function ir(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function Is(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var gs,Io=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gs===void 0&&(gs=Ls("canvas")),gs.width=e.width,gs.height=e.height;let i=gs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ls("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*ir(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*ir(t[n]/255)):t[n]=ir(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xf=0,Ns=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Ol(i[a].image)):s.push(Ol(i[a]))}else s=Ol(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ol(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Io.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mf=0,Fl=new w,Pn=class r extends sr{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,c=1009,l=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=mi(),this.name="",this.source=new Ns(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fl).x}get height(){return this.source.getSize(Fl).y}get depth(){return this.source.getSize(Fl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tn:e.x=e.x-Math.floor(e.x);break;case Mr:e.x=e.x<0?0:1;break;case Ps:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Tn:e.y=e.y-Math.floor(e.y);break;case Mr:e.y=e.y<0?0:1;break;case Ps:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null,Pn.DEFAULT_MAPPING=Pc,Pn.DEFAULT_ANISOTROPY=1;var Jt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],v=c[9],g=c[2],f=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(v-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(v+f)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,x=(p+1)/2,M=(m+1)/2,b=(h+d)/4,P=(u+g)/4,O=(v+f)/4;return _>x&&_>M?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=b/n,s=P/n):x>M?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=b/i,s=O/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=P/s,i=O/s),this.set(n,i,s,t),this}let y=Math.sqrt((f-v)*(f-v)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(f-v)/y,this.y=(u-g)/y,this.z=(d-h)/y,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this.z=Ft(this.z,e.z,t.z),this.w=Ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this.z=Ft(this.z,e,t),this.w=Ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Po=class extends sr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new Pn(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ns(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gi=class extends Po{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_a=class extends Pn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ai,this.minFilter=ai,this.wrapR=Mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lo=class extends Pn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ai,this.minFilter=ai,this.wrapR=Mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wn=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,wi):wi.fromBufferAttribute(s,a),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ja.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ja.copy(n.boundingBox)),Ja.applyMatrix4(e.matrixWorld),this.union(Ja)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sa),$a.subVectors(this.max,sa),vs.subVectors(e.a,sa),ys.subVectors(e.b,sa),_s.subVectors(e.c,sa),mr.subVectors(ys,vs),gr.subVectors(_s,ys),Or.subVectors(vs,_s);let t=[0,-mr.z,mr.y,0,-gr.z,gr.y,0,-Or.z,Or.y,mr.z,0,-mr.x,gr.z,0,-gr.x,Or.z,0,-Or.x,-mr.y,mr.x,0,-gr.y,gr.x,0,-Or.y,Or.x,0];return!!zl(t,vs,ys,_s,$a)&&(t=[1,0,0,0,1,0,0,0,1],!!zl(t,vs,ys,_s,$a)&&(Qa.crossVectors(mr,gr),t=[Qa.x,Qa.y,Qa.z],zl(t,vs,ys,_s,$a)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(wi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yi=[new w,new w,new w,new w,new w,new w,new w,new w],wi=new w,Ja=new wn,vs=new w,ys=new w,_s=new w,mr=new w,gr=new w,Or=new w,sa=new w,$a=new w,Qa=new w,Fr=new w;function zl(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Fr.fromArray(r,s);let o=i.x*Math.abs(Fr.x)+i.y*Math.abs(Fr.y)+i.z*Math.abs(Fr.z),c=e.dot(Fr),l=t.dot(Fr),h=n.dot(Fr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Tf=new wn,aa=new w,Gl=new w,Zn=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Tf.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;aa.subVectors(e,this.center);let t=aa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(aa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(aa.copy(e.center).add(Gl)),this.expandByPoint(aa.copy(e.center).sub(Gl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zi=new w,kl=new w,eo=new w,vr=new w,Vl=new w,to=new w,Hl=new w,Xr=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){kl.copy(e).add(t).multiplyScalar(.5),eo.copy(t).sub(e).normalize(),vr.copy(this.origin).sub(kl);let s=.5*e.distanceTo(t),a=-this.direction.dot(eo),o=vr.dot(this.direction),c=-vr.dot(eo),l=vr.lengthSq(),h=Math.abs(1-a*a),u,d,p,v;if(h>0)if(u=a*c-o,d=a*o-c,v=s*h,u>=0)if(d>=-v)if(d<=v){let g=1/h;u*=g,d*=g,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-v?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l):d<=v?(u=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(kl).addScaledVector(eo,d),p}intersectSphere(e,t){Zi.subVectors(e.center,this.origin);let n=Zi.dot(this.direction),i=Zi.dot(Zi)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>i?null:((o>n||n!=n)&&(n=o),(c<i||i!=i)&&(i=c),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,n,i,s){Vl.subVectors(t,e),to.subVectors(n,e),Hl.crossVectors(Vl,to);let a,o=this.direction.dot(Hl);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}vr.subVectors(this.origin,e);let c=a*this.direction.dot(to.crossVectors(vr,to));if(c<0)return null;let l=a*this.direction.dot(Vl.cross(vr));if(l<0||c+l>o)return null;let h=-a*vr.dot(Hl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ht=class r{constructor(e,t,n,i,s,a,o,c,l,h,u,d,p,v,g,f){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l,h,u,d,p,v,g,f)}set(e,t,n,i,s,a,o,c,l,h,u,d,p,v,g,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=v,m[11]=g,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/xs.setFromMatrixColumn(e,0).length(),s=1/xs.setFromMatrixColumn(e,1).length(),a=1/xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,v=o*h,g=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+v*l,t[5]=d-g*l,t[9]=-o*c,t[2]=g-d*l,t[6]=v+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,v=l*h,g=l*u;t[0]=d+g*o,t[4]=v*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-v,t[6]=g+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,v=l*h,g=l*u;t[0]=d-g*o,t[4]=-a*u,t[8]=v+p*o,t[1]=p+v*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,p=a*u,v=o*h,g=o*u;t[0]=c*h,t[4]=v*l-p,t[8]=d*l+g,t[1]=c*u,t[5]=g*l+d,t[9]=p*l-v,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,v=o*c,g=o*l;t[0]=c*h,t[4]=g-d*u,t[8]=v*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+v,t[10]=d-g*u}else if(e.order==="XZY"){let d=a*c,p=a*l,v=o*c,g=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+g,t[5]=a*h,t[9]=p*u-v,t[2]=v*u-p,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bf,e,Sf)}lookAt(e,t,n){let i=this.elements;return ri.subVectors(e,t),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),yr.crossVectors(n,ri),yr.lengthSq()===0&&(Math.abs(n.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),yr.crossVectors(n,ri)),yr.normalize(),no.crossVectors(ri,yr),i[0]=yr.x,i[4]=no.x,i[8]=ri.x,i[1]=yr.y,i[5]=no.y,i[9]=ri.y,i[2]=yr.z,i[6]=no.z,i[10]=ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],v=n[2],g=n[6],f=n[10],m=n[14],y=n[3],_=n[7],x=n[11],M=n[15],b=i[0],P=i[4],O=i[8],N=i[12],B=i[1],R=i[5],L=i[9],q=i[13],X=i[2],te=i[6],oe=i[10],J=i[14],ue=i[3],Ne=i[7],He=i[11],Se=i[15];return s[0]=a*b+o*B+c*X+l*ue,s[4]=a*P+o*R+c*te+l*Ne,s[8]=a*O+o*L+c*oe+l*He,s[12]=a*N+o*q+c*J+l*Se,s[1]=h*b+u*B+d*X+p*ue,s[5]=h*P+u*R+d*te+p*Ne,s[9]=h*O+u*L+d*oe+p*He,s[13]=h*N+u*q+d*J+p*Se,s[2]=v*b+g*B+f*X+m*ue,s[6]=v*P+g*R+f*te+m*Ne,s[10]=v*O+g*L+f*oe+m*He,s[14]=v*N+g*q+f*J+m*Se,s[3]=y*b+_*B+x*X+M*ue,s[7]=y*P+_*R+x*te+M*Ne,s[11]=y*O+_*L+x*oe+M*He,s[15]=y*N+_*q+x*J+M*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*c*u-i*l*u-s*o*d+n*l*d+i*o*p-n*c*p)+e[7]*(+t*c*p-t*l*d+s*a*d-i*a*p+i*l*h-s*c*h)+e[11]*(+t*l*u-t*o*p-s*a*u+n*a*p+s*o*h-n*l*h)+e[15]*(-i*o*h-t*c*u+t*o*d+i*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],v=e[12],g=e[13],f=e[14],m=e[15],y=u*f*l-g*d*l+g*c*p-o*f*p-u*c*m+o*d*m,_=v*d*l-h*f*l-v*c*p+a*f*p+h*c*m-a*d*m,x=h*g*l-v*u*l+v*o*p-a*g*p-h*o*m+a*u*m,M=v*u*c-h*g*c-v*o*d+a*g*d+h*o*f-a*u*f,b=t*y+n*_+i*x+s*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/b;return e[0]=y*P,e[1]=(g*d*s-u*f*s-g*i*p+n*f*p+u*i*m-n*d*m)*P,e[2]=(o*f*s-g*c*s+g*i*l-n*f*l-o*i*m+n*c*m)*P,e[3]=(u*c*s-o*d*s-u*i*l+n*d*l+o*i*p-n*c*p)*P,e[4]=_*P,e[5]=(h*f*s-v*d*s+v*i*p-t*f*p-h*i*m+t*d*m)*P,e[6]=(v*c*s-a*f*s-v*i*l+t*f*l+a*i*m-t*c*m)*P,e[7]=(a*d*s-h*c*s+h*i*l-t*d*l-a*i*p+t*c*p)*P,e[8]=x*P,e[9]=(v*u*s-h*g*s-v*n*p+t*g*p+h*n*m-t*u*m)*P,e[10]=(a*g*s-v*o*s+v*n*l-t*g*l-a*n*m+t*o*m)*P,e[11]=(h*o*s-a*u*s-h*n*l+t*u*l+a*n*p-t*o*p)*P,e[12]=M*P,e[13]=(h*g*i-v*u*i+v*n*d-t*g*d-h*n*f+t*u*f)*P,e[14]=(v*o*i-a*g*i-v*n*c+t*g*c+a*n*f-t*o*f)*P,e[15]=(a*u*i-h*o*i+h*n*c-t*u*c-a*n*d+t*o*d)*P,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,u=o+o,d=s*l,p=s*h,v=s*u,g=a*h,f=a*u,m=o*u,y=c*l,_=c*h,x=c*u,M=n.x,b=n.y,P=n.z;return i[0]=(1-(g+m))*M,i[1]=(p+x)*M,i[2]=(v-_)*M,i[3]=0,i[4]=(p-x)*b,i[5]=(1-(d+m))*b,i[6]=(f+y)*b,i[7]=0,i[8]=(v+_)*P,i[9]=(f-y)*P,i[10]=(1-(d+g))*P,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=xs.set(i[0],i[1],i[2]).length(),a=xs.set(i[4],i[5],i[6]).length(),o=xs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Ei.copy(this);let c=1/s,l=1/a,h=1/o;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=l,Ei.elements[5]*=l,Ei.elements[6]*=l,Ei.elements[8]*=h,Ei.elements[9]*=h,Ei.elements[10]*=h,t.setFromRotationMatrix(Ei),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(n-i),d=(t+e)/(t-e),p=(n+i)/(n-i),v,g;if(c)v=s/(a-s),g=a*s/(a-s);else if(o===rr)v=-(a+s)/(a-s),g=-2*a*s/(a-s);else{if(o!==ya)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);v=-a/(a-s),g=-a*s/(a-s)}return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),p=-(n+i)/(n-i),v,g;if(c)v=1/(a-s),g=a/(a-s);else if(o===rr)v=-2/(a-s),g=-(a+s)/(a-s);else{if(o!==ya)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);v=-1/(a-s),g=-s/(a-s)}return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=v,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xs=new w,Ei=new ht,bf=new w(0,0,0),Sf=new w(1,1,1),yr=new w,no=new w,ri=new w,Au=new ht,Cu=new Ln,Ri=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ft(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Au.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Au,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cu.setFromEuler(this),this.setFromQuaternion(Cu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";var xa=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},wf=0,Ru=new w,Ms=new Ln,Ki=new ht,io=new w,oa=new w,Ef=new w,Af=new Ln,Iu=new w(1,0,0),Pu=new w(0,1,0),Lu=new w(0,0,1),Du={type:"added"},Cf={type:"removed"},Ts={type:"childadded",child:null},Wl={type:"childremoved",child:null},mn=class r extends sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new w,t=new Ri,n=new Ln,i=new w(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ht},normalMatrix:{value:new Dt}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.premultiply(Ms),this}rotateX(e){return this.rotateOnAxis(Iu,e)}rotateY(e){return this.rotateOnAxis(Pu,e)}rotateZ(e){return this.rotateOnAxis(Lu,e)}translateOnAxis(e,t){return Ru.copy(e).applyQuaternion(this.quaternion),this.position.add(Ru.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Iu,e)}translateY(e){return this.translateOnAxis(Pu,e)}translateZ(e){return this.translateOnAxis(Lu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?io.copy(e):io.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(oa,io,this.up):Ki.lookAt(io,oa,this.up),this.quaternion.setFromRotationMatrix(Ki),i&&(Ki.extractRotation(i.matrixWorld),Ms.setFromRotationMatrix(Ki),this.quaternion.premultiply(Ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Du),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cf),Wl.child=e,this.dispatchEvent(Wl),Wl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Du),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,e,Ef),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,Af,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};mn.DEFAULT_UP=new w(0,1,0),mn.DEFAULT_MATRIX_AUTO_UPDATE=!0,mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ai=new w,Ji=new w,Xl=new w,$i=new w,bs=new w,Ss=new w,Nu=new w,jl=new w,ql=new w,Yl=new w,Zl=new Jt,Kl=new Jt,Jl=new Jt,er=class r{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ai.subVectors(e,t),i.cross(Ai);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Ai.subVectors(i,t),Ji.subVectors(n,t),Xl.subVectors(e,t);let a=Ai.dot(Ai),o=Ai.dot(Ji),c=Ai.dot(Xl),l=Ji.dot(Ji),h=Ji.dot(Xl),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,v=(a*h-o*c)*d;return s.set(1-p-v,v,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,$i)!==null&&$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,n,i,s,a,o,c){return this.getBarycoord(e,t,n,i,$i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,$i.x),c.addScaledVector(a,$i.y),c.addScaledVector(o,$i.z),c)}static getInterpolatedAttribute(e,t,n,i,s,a){return Zl.setScalar(0),Kl.setScalar(0),Jl.setScalar(0),Zl.fromBufferAttribute(e,t),Kl.fromBufferAttribute(e,n),Jl.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Zl,s.x),a.addScaledVector(Kl,s.y),a.addScaledVector(Jl,s.z),a}static isFrontFacing(e,t,n,i){return Ai.subVectors(n,t),Ji.subVectors(e,t),Ai.cross(Ji).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),.5*Ai.cross(Ji).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;bs.subVectors(i,n),Ss.subVectors(s,n),jl.subVectors(e,n);let c=bs.dot(jl),l=Ss.dot(jl);if(c<=0&&l<=0)return t.copy(n);ql.subVectors(e,i);let h=bs.dot(ql),u=Ss.dot(ql);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(bs,a);Yl.subVectors(e,s);let p=bs.dot(Yl),v=Ss.dot(Yl);if(v>=0&&p<=v)return t.copy(s);let g=p*l-c*v;if(g<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(n).addScaledVector(Ss,o);let f=h*v-p*u;if(f<=0&&u-h>=0&&p-v>=0)return Nu.subVectors(s,i),o=(u-h)/(u-h+(p-v)),t.copy(i).addScaledVector(Nu,o);let m=1/(f+g+d);return a=g*m,o=d*m,t.copy(n).addScaledVector(bs,a).addScaledVector(Ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_r={h:0,s:0,l:0},ro={h:0,s:0,l:0};function $l(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Xt.workingColorSpace){if(e=vc(e,1),t=Ft(t,0,1),n=Ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=$l(a,s,e+1/3),this.g=$l(a,s,e),this.b=$l(a,s,e-1/3)}return Xt.colorSpaceToWorking(this,i),this}setStyle(e,t=yt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=np[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}copyLinearToSRGB(e){return this.r=Is(e.r),this.g=Is(e.g),this.b=Is(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return Xt.workingToColorSpace(Vn.copy(this),e),65536*Math.round(Ft(255*Vn.r,0,255))+256*Math.round(Ft(255*Vn.g,0,255))+Math.round(Ft(255*Vn.b,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xt.workingColorSpace){Xt.workingToColorSpace(Vn.copy(this),t);let n=Vn.r,i=Vn.g,s=Vn.b,a=Math.max(n,i,s),o=Math.min(n,i,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Xt.workingColorSpace){return Xt.workingToColorSpace(Vn.copy(this),t),e.r=Vn.r,e.g=Vn.g,e.b=Vn.b,e}getStyle(e=yt){Xt.workingToColorSpace(Vn.copy(this),e);let t=Vn.r,n=Vn.g,i=Vn.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(_r),this.setHSL(_r.h+e,_r.s+t,_r.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_r),e.getHSL(ro);let n=fa(_r.h,ro.h,t),i=fa(_r.s,ro.s,t),s=fa(_r.l,ro.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new Ke;Ke.NAMES=np;var Rf=0,Kn=class extends sr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=mi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kr,this.stencilZFail=kr,this.stencilZPass=kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==kr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==kr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==kr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_n=class extends Kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Z0=If();function If(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[256|c]=32768,i[c]=24,i[256|c]=24):l<-14?(n[c]=1024>>-l-14,n[256|c]=1024>>-l-14|32768,i[c]=-l-1,i[256|c]=-l-1):l<=15?(n[c]=l+15<<10,n[256|c]=l+15<<10|32768,i[c]=13,i[256|c]=13):l<128?(n[c]=31744,n[256|c]=64512,i[c]=24,i[256|c]=24):(n[c]=31744,n[256|c]=64512,i[c]=13,i[256|c]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(8388608&l);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}var Cn=new w,so=new Me,Pf=0,gn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ro,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix3(e),this.setXY(t,so.x,so.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix3(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),n=nn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),n=nn(n,this.array),i=nn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),n=nn(n,this.array),i=nn(i,this.array),s=nn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ro&&(e.usage=this.usage),e}};var jr=class extends gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ma=class extends gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ee=class extends gn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Lf=0,fi=new ht,Ql=new mn,ws=new w,si=new wn,la=new wn,Bn=new w,ut=class r extends sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gh(e)?Ma:jr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Dt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,n){return fi.makeTranslation(e,t,n),this.applyMatrix4(fi),this}scale(e,t,n){return fi.makeScale(e,t,n),this.applyMatrix4(fi),this}lookAt(e){return Ql.lookAt(e),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ee(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];si.setFromBufferAttribute(s),this.morphTargetsRelative?(Bn.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(Bn),Bn.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(Bn)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new w,1/0);if(e){let n=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];la.setFromBufferAttribute(o),this.morphTargetsRelative?(Bn.addVectors(si.min,la.min),si.expandByPoint(Bn),Bn.addVectors(si.max,la.max),si.expandByPoint(Bn)):(si.expandByPoint(la.min),si.expandByPoint(la.max))}si.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Bn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Bn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Bn.fromBufferAttribute(o,l),c&&(ws.fromBufferAttribute(e,l),Bn.add(ws)),i=Math.max(i,n.distanceToSquared(Bn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let O=0;O<n.count;O++)o[O]=new w,c[O]=new w;let l=new w,h=new w,u=new w,d=new Me,p=new Me,v=new Me,g=new w,f=new w;function m(O,N,B){l.fromBufferAttribute(n,O),h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,B),d.fromBufferAttribute(s,O),p.fromBufferAttribute(s,N),v.fromBufferAttribute(s,B),h.sub(l),u.sub(l),p.sub(d),v.sub(d);let R=1/(p.x*v.y-v.x*p.y);isFinite(R)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(R),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(R),o[O].add(g),o[N].add(g),o[B].add(g),c[O].add(f),c[N].add(f),c[B].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let O=0,N=y.length;O<N;++O){let B=y[O],R=B.start;for(let L=R,q=R+B.count;L<q;L+=3)m(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let _=new w,x=new w,M=new w,b=new w;function P(O){M.fromBufferAttribute(i,O),b.copy(M);let N=o[O];_.copy(N),_.sub(M.multiplyScalar(M.dot(N))).normalize(),x.crossVectors(b,N);let B=x.dot(c[O])<0?-1:1;a.setXYZW(O,_.x,_.y,_.z,B)}for(let O=0,N=y.length;O<N;++O){let B=y[O],R=B.start;for(let L=R,q=R+B.count;L<q;L+=3)P(e.getX(L+0)),P(e.getX(L+1)),P(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new gn(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new w,s=new w,a=new w,o=new w,c=new w,l=new w,h=new w,u=new w;if(e)for(let d=0,p=e.count;d<p;d+=3){let v=e.getX(d+0),g=e.getX(d+1),f=e.getX(d+2);i.fromBufferAttribute(t,v),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,f),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,f),o.add(h),c.add(h),l.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bn.fromBufferAttribute(e,t),Bn.normalize(),e.setXYZ(t,Bn.x,Bn.y,Bn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,v=0;for(let g=0,f=c.length;g<f;g++){p=o.isInterleavedBufferAttribute?c[g]*o.data.stride+o.offset:c[g]*h;for(let m=0;m<h;m++)d[v++]=l[p++]}return new gn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let c=e(i[o],n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let d=e(l[h],n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uu=new ht,zr=new Xr,ao=new Zn,Bu=new w,oo=new w,lo=new w,co=new w,ec=new w,ho=new w,Ou=new w,uo=new w,Qe=class extends mn{constructor(e=new ut,t=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){ho.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],u=s[c];h!==0&&(ec.fromBufferAttribute(u,e),a?ho.addScaledVector(ec,h):ho.addScaledVector(ec.sub(t),h))}t.add(ho)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),zr.copy(e.ray).recast(e.near),ao.containsPoint(zr.origin)===!1&&(zr.intersectSphere(ao,Bu)===null||zr.origin.distanceToSquared(Bu)>(e.far-e.near)**2))return;Uu.copy(s).invert(),zr.copy(e.ray).applyMatrix4(Uu),n.boundingBox!==null&&zr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,zr)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,g=d.length;v<g;v++){let f=d[v],m=a[f.materialIndex];for(let y=Math.max(f.start,p.start),_=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));y<_;y+=3)i=po(this,m,e,n,l,h,u,o.getX(y),o.getX(y+1),o.getX(y+2)),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let v=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);v<g;v+=3)i=po(this,a,e,n,l,h,u,o.getX(v),o.getX(v+1),o.getX(v+2)),i&&(i.faceIndex=Math.floor(v/3),t.push(i));else if(c!==void 0)if(Array.isArray(a))for(let v=0,g=d.length;v<g;v++){let f=d[v],m=a[f.materialIndex];for(let y=Math.max(f.start,p.start),_=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));y<_;y+=3)i=po(this,m,e,n,l,h,u,y,y+1,y+2),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let v=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);v<g;v+=3)i=po(this,a,e,n,l,h,u,v,v+1,v+2),i&&(i.faceIndex=Math.floor(v/3),t.push(i))}};function po(r,e,t,n,i,s,a,o,c,l){r.getVertexPosition(o,oo),r.getVertexPosition(c,lo),r.getVertexPosition(l,co);let h=(function(u,d,p,v,g,f,m,y){let _;if(_=d.side===1?v.intersectTriangle(m,f,g,!0,y):v.intersectTriangle(g,f,m,d.side===0,y),_===null)return null;uo.copy(y),uo.applyMatrix4(u.matrixWorld);let x=p.ray.origin.distanceTo(uo);return x<p.near||x>p.far?null:{distance:x,point:uo.clone(),object:u}})(r,e,t,n,oo,lo,co,Ou);if(h){let u=new w;er.getBarycoord(Ou,oo,lo,co,u),i&&(h.uv=er.getInterpolatedAttribute(i,o,c,l,u,new Me)),s&&(h.uv1=er.getInterpolatedAttribute(s,o,c,l,u,new Me)),a&&(h.normal=er.getInterpolatedAttribute(a,o,c,l,u,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new w,materialIndex:0};er.getNormal(oo,lo,co,d.normal),h.face=d,h.barycoord=u}return h}var st=class r extends ut{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;function v(g,f,m,y,_,x,M,b,P,O,N){let B=x/P,R=M/O,L=x/2,q=M/2,X=b/2,te=P+1,oe=O+1,J=0,ue=0,Ne=new w;for(let He=0;He<oe;He++){let Se=He*R-q;for(let ke=0;ke<te;ke++){let Re=ke*B-L;Ne[g]=Re*y,Ne[f]=Se*_,Ne[m]=X,l.push(Ne.x,Ne.y,Ne.z),Ne[g]=0,Ne[f]=0,Ne[m]=b>0?1:-1,h.push(Ne.x,Ne.y,Ne.z),u.push(ke/P),u.push(1-He/O),J+=1}}for(let He=0;He<O;He++)for(let Se=0;Se<P;Se++){let ke=d+Se+te*He,Re=d+Se+te*(He+1),Le=d+(Se+1)+te*(He+1),Ie=d+(Se+1)+te*He;c.push(ke,Re,Ie),c.push(Re,Le,Ie),ue+=6}o.addGroup(p,ue,N),p+=ue,d+=J}v("z","y","x",-1,-1,n,t,e,a,s,0),v("z","y","x",1,-1,n,t,-e,a,s,1),v("x","z","y",1,1,e,n,t,i,a,2),v("x","z","y",1,-1,e,n,-t,i,a,3),v("x","y","z",1,-1,e,t,n,i,s,4),v("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function os(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function jn(r){let e={};for(let t=0;t<r.length;t++){let n=os(r[t]);for(let i in n)e[i]=n[i]}return e}function vh(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xt.workingColorSpace}var ip={clone:os,merge:jn},ti=class extends Kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Us=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=rr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xr=new w,Fu=new Me,zu=new Me,an=class extends Us{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Wr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Rs*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Wr*Math.atan(Math.tan(.5*Rs*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xr.x,xr.y).multiplyScalar(-e/xr.z),xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xr.x,xr.y).multiplyScalar(-e/xr.z)}getViewSize(e,t){return this.getViewBounds(e,Fu,zu),t.subVectors(zu,Fu)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Rs*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Es=-90,Do=class extends mn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new an(Es,1,e,t);i.layers=this.layers,this.add(i);let s=new an(Es,1,e,t);s.layers=this.layers,this.add(s);let a=new an(Es,1,e,t);a.layers=this.layers,this.add(a);let o=new an(Es,1,e,t);o.layers=this.layers,this.add(o);let c=new an(Es,1,e,t);c.layers=this.layers,this.add(c);let l=new an(Es,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===rr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==ya)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Ta=class extends Pn{constructor(e=[],t=301,n,i,s,a,o,c,l,h){super(e,t,n,i,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},No=class extends gi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ta(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new st(5,5,5),s=new ti({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new Qe(i,s),o=t.minFilter;return t.minFilter===ii&&(t.minFilter=On),new Do(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},Ve=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Df={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let g of e.hand.values()){let f=t.getJointPose(g,n),m=this._getHandJoint(l,g);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,v=.005;l.inputState.pinching&&d>p+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Df)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ve;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Hn=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Os=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ro,this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Yn=new w,Fs=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix4(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyNormalMatrix(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.transformDirection(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=nn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=nn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=nn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=nn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ci(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ci(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ci(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ci(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=nn(t,this.array),n=nn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=nn(t,this.array),n=nn(n,this.array),i=nn(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=nn(t,this.array),n=nn(n,this.array),i=nn(i,this.array),s=nn(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new gn(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var K0=new w,J0=new w,$0=new w,Q0=new Me,eg=new Me,tg=new ht,ng=new w,ig=new w,rg=new w,sg=new Me,ag=new Me,og=new Me;var lg=new w,cg=new w;var Gu=new w,ku=new Jt,Vu=new Jt,Nf=new w,Hu=new ht,fo=new w,tc=new Zn,Wu=new ht,nc=new Xr,qr=class extends Qe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=pc,this.bindMatrix=new ht,this.bindMatrixInverse=new ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fo),this.boundingBox.expandByPoint(fo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Zn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fo),this.boundingSphere.expandByPoint(fo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tc.copy(this.boundingSphere),tc.applyMatrix4(i),e.ray.intersectsSphere(tc)!==!1&&(Wu.copy(i).invert(),nc.copy(e.ray).applyMatrix4(Wu),this.boundingBox!==null&&nc.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,nc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Jt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===pc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===kd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;ku.fromBufferAttribute(i.attributes.skinIndex,e),Vu.fromBufferAttribute(i.attributes.skinWeight,e),Gu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=Vu.getComponent(s);if(a!==0){let o=ku.getComponent(s);Hu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Nf.copy(Gu).applyMatrix4(Hu),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Tr=class extends mn{constructor(){super(),this.isBone=!0,this.type="Bone"}},ar=class extends Pn{constructor(e=null,t=1,n=1,i,s,a,o,c,l=1003,h=1003,u,d){super(null,a,o,c,l,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xu=new ht,Uf=new ht,Yr=class r{constructor(e=[],t=[]){this.uuid=mi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ht)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ht;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Uf;Xu.multiplyMatrices(o,t[s]),Xu.toArray(n,16*s)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ar(t,e,e,_i,yi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Tr),this.bones.push(a),this.boneInverses.push(new ht().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},br=class extends gn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},As=new ht,ju=new ht,mo=[],qu=new wn,Bf=new ht,ca=new Qe,ha=new Zn,Zr=class extends Qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new br(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Bf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,As),qu.copy(e.boundingBox).applyMatrix4(As),this.boundingBox.union(qu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,As),ha.copy(e.boundingSphere).applyMatrix4(As),this.boundingSphere.union(ha)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=i[s+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ca.geometry=this.geometry,ca.material=this.material,ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ha.copy(this.boundingSphere),ha.applyMatrix4(n),e.ray.intersectsSphere(ha)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,As),ju.multiplyMatrices(n,As),ca.matrixWorld=ju,ca.raycast(e,mo);for(let a=0,o=mo.length;a<o;a++){let c=mo[a];c.instanceId=s,c.object=this,t.push(c)}mo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new br(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ar(new Float32Array(i*this.count),i,this.count,vl,yi));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ic=new w,Of=new w,Ff=new Dt,Ui=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ic.subVectors(n,t).cross(Of.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ic),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ff.getNormalMatrix(e),i=this.coplanarPoint(ic).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gr=new Zn,zf=new Me(.5,.5),go=new w,Sr=class{constructor(e=new Ui,t=new Ui,n=new Ui,i=new Ui,s=new Ui,a=new Ui){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],p=s[7],v=s[8],g=s[9],f=s[10],m=s[11],y=s[12],_=s[13],x=s[14],M=s[15];if(i[0].setComponents(l-a,p-h,m-v,M-y).normalize(),i[1].setComponents(l+a,p+h,m+v,M+y).normalize(),i[2].setComponents(l+o,p+u,m+g,M+_).normalize(),i[3].setComponents(l-o,p-u,m-g,M-_).normalize(),n)i[4].setComponents(c,d,f,x).normalize(),i[5].setComponents(l-c,p-d,m-f,M-x).normalize();else if(i[4].setComponents(l-c,p-d,m-f,M-x).normalize(),t===rr)i[5].setComponents(l+c,p+d,m+f,M+x).normalize();else{if(t!==ya)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(c,d,f,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(e){Gr.center.set(0,0,0);let t=zf.distanceTo(e.center);return Gr.radius=.7071067811865476+t,Gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(go.x=i.normal.x>0?e.max.x:e.min.x,go.y=i.normal.y>0?e.max.y:e.min.y,go.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(go)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Di=new ht,Ni=new Sr,Uo=class r{constructor(){this.coordinateSystem=rr}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Di.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Ni.setFromProjectionMatrix(Di,i.coordinateSystem,i.reversedDepth),Ni.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Di.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Ni.setFromProjectionMatrix(Di,i.coordinateSystem,i.reversedDepth),Ni.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Di.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Ni.setFromProjectionMatrix(Di,i.coordinateSystem,i.reversedDepth),Ni.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Di.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Ni.setFromProjectionMatrix(Di,i.coordinateSystem,i.reversedDepth),Ni.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Di.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Ni.setFromProjectionMatrix(Di,i.coordinateSystem,i.reversedDepth),Ni.containsPoint(e))return!0}return!1}clone(){return new r}};var yc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},hg=new ht,ug=new Ke(1,1,1),dg=new Sr,pg=new Uo,fg=new wn,mg=new Zn,gg=new w,vg=new w,yg=new w,_g=new yc,xg=new Qe;var wr=class extends Kn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Bo=new w,Oo=new w,Yu=new ht,ua=new Xr,vo=new Zn,rc=new w,Zu=new w,Kr=class extends mn{constructor(e=new ut,t=new wr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Bo.fromBufferAttribute(t,i-1),Oo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Bo.distanceTo(Oo);e.setAttribute("lineDistance",new Ee(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(i),vo.radius+=s,e.ray.intersectsSphere(vo)===!1)return;Yu.copy(i).invert(),ua.copy(e.ray).applyMatrix4(Yu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=d,g=p-1;v<g;v+=l){let f=h.getX(v),m=h.getX(v+1),y=yo(this,e,ua,c,f,m,v);y&&t.push(y)}if(this.isLineLoop){let v=h.getX(p-1),g=h.getX(d),f=yo(this,e,ua,c,v,g,p-1);f&&t.push(f)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=d,g=p-1;v<g;v+=l){let f=yo(this,e,ua,c,v,v+1,v);f&&t.push(f)}if(this.isLineLoop){let v=yo(this,e,ua,c,p-1,d,p-1);v&&t.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function yo(r,e,t,n,i,s,a){let o=r.geometry.attributes.position;if(Bo.fromBufferAttribute(o,i),Oo.fromBufferAttribute(o,s),t.distanceSqToSegment(Bo,Oo,rc,Zu)>n)return;rc.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(rc);return c<e.near||c>e.far?void 0:{distance:c,point:Zu.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var Ku=new w,Ju=new w,Jr=class extends Kr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Ku.fromBufferAttribute(t,i),Ju.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ku.distanceTo(Ju);e.setAttribute("lineDistance",new Ee(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ba=class extends Kr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},zs=class extends Kn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$u=new ht,_c=new Xr,_o=new Zn,xo=new w,Sa=class extends mn{constructor(e=new ut,t=new zs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(i),_o.radius+=s,e.ray.intersectsSphere(_o)===!1)return;$u.copy(i).invert(),_c.copy(e.ray).applyMatrix4($u);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null)for(let u=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);u<d;u++){let p=l.getX(u);xo.fromBufferAttribute(h,p),Qu(xo,p,c,i,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++)xo.fromBufferAttribute(h,u),Qu(xo,u,c,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function Qu(r,e,t,n,i,s,a){let o=_c.distanceSqToPoint(r);if(o<t){let c=new w;_c.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var jt=class extends Pn{constructor(e,t,n,i,s,a,o,c,l){super(e,t,n,i,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},wa=class extends Pn{constructor(e,t,n=1014,i,s,a,o=1003,c=1003,l,h=1026,u=1){if(h!==Ha&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},i,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ns(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ea=class extends Pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Gs=class r extends ut{constructor(e=1,t=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let a=[],o=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,v=2*n+s,g=i+1,f=new w,m=new w;for(let y=0;y<=v;y++){let _=0,x=0,M=0,b=0;if(y<=n){let N=y/n,B=N*Math.PI/2;x=-h-e*Math.cos(B),M=e*Math.sin(B),b=-e*Math.cos(B),_=N*u}else if(y<=n+s){let N=(y-n)/s;x=N*t-h,M=e,b=0,_=u+N*d}else{let N=(y-n-s)/n,B=N*Math.PI/2;x=h+e*Math.sin(B),M=e*Math.cos(B),b=e*Math.sin(B),_=u+d+N*u}let P=Math.max(0,Math.min(1,_/p)),O=0;y===0?O=.5/i:y===v&&(O=-.5/i);for(let N=0;N<=i;N++){let B=N/i,R=B*Math.PI*2,L=Math.sin(R),q=Math.cos(R);m.x=-M*q,m.y=x,m.z=M*L,o.push(m.x,m.y,m.z),f.set(-M*q,b,M*L),f.normalize(),c.push(f.x,f.y,f.z),l.push(B+O,P)}if(y>0){let N=(y-1)*g;for(let B=0;B<i;B++){let R=N+B,L=N+B+1,q=y*g+B,X=y*g+B+1;a.push(R,L,q),a.push(L,X,q)}}}this.setIndex(a),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ni=class r extends ut{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new w,h=new Me;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*i;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ee(a,3)),this.setAttribute("normal",new Ee(o,3)),this.setAttribute("uv",new Ee(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},it=class r extends ut{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],p=[],v=0,g=[],f=n/2,m=0;function y(_){let x=v,M=new Me,b=new w,P=0,O=_===!0?e:t,N=_===!0?1:-1;for(let R=1;R<=i;R++)u.push(0,f*N,0),d.push(0,N,0),p.push(.5,.5),v++;let B=v;for(let R=0;R<=i;R++){let L=R/i*c+o,q=Math.cos(L),X=Math.sin(L);b.x=O*X,b.y=f*N,b.z=O*q,u.push(b.x,b.y,b.z),d.push(0,N,0),M.x=.5*q+.5,M.y=.5*X*N+.5,p.push(M.x,M.y),v++}for(let R=0;R<i;R++){let L=x+R,q=B+R;_===!0?h.push(q,q+1,L):h.push(q+1,q,L),P+=3}l.addGroup(m,P,_===!0?1:2),m+=P}(function(){let _=new w,x=new w,M=0,b=(t-e)/n;for(let P=0;P<=s;P++){let O=[],N=P/s,B=N*(t-e)+e;for(let R=0;R<=i;R++){let L=R/i,q=L*c+o,X=Math.sin(q),te=Math.cos(q);x.x=B*X,x.y=-N*n+f,x.z=B*te,u.push(x.x,x.y,x.z),_.set(X,b,te).normalize(),d.push(_.x,_.y,_.z),p.push(L,1-N),O.push(v++)}g.push(O)}for(let P=0;P<i;P++)for(let O=0;O<s;O++){let N=g[O][P],B=g[O+1][P],R=g[O+1][P+1],L=g[O][P+1];(e>0||O!==0)&&(h.push(N,B,L),M+=3),(t>0||O!==s-1)&&(h.push(B,R,L),M+=3)}l.addGroup(m,M,0),m+=M})(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(d,3)),this.setAttribute("uv",new Ee(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ks=class r extends it{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Er=class r extends ut{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(p,v,g,f){let m=f+1,y=[];for(let _=0;_<=m;_++){y[_]=[];let x=p.clone().lerp(g,_/m),M=v.clone().lerp(g,_/m),b=m-_;for(let P=0;P<=b;P++)y[_][P]=P===0&&_===m?x:x.clone().lerp(M,P/b)}for(let _=0;_<m;_++)for(let x=0;x<2*(m-_)-1;x++){let M=Math.floor(x/2);x%2==0?(c(y[_][M+1]),c(y[_+1][M]),c(y[_][M])):(c(y[_][M+1]),c(y[_+1][M+1]),c(y[_+1][M]))}}function c(p){s.push(p.x,p.y,p.z)}function l(p,v){let g=3*p;v.x=e[g+0],v.y=e[g+1],v.z=e[g+2]}function h(p,v,g,f){f<0&&p.x===1&&(a[v]=p.x-1),g.x===0&&g.z===0&&(a[v]=f/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let v=new w,g=new w,f=new w;for(let m=0;m<t.length;m+=3)l(t[m+0],v),l(t[m+1],g),l(t[m+2],f),o(v,g,f,p)})(i),(function(p){let v=new w;for(let g=0;g<s.length;g+=3)v.x=s[g+0],v.y=s[g+1],v.z=s[g+2],v.normalize().multiplyScalar(p),s[g+0]=v.x,s[g+1]=v.y,s[g+2]=v.z})(n),(function(){let p=new w;for(let v=0;v<s.length;v+=3){p.x=s[v+0],p.y=s[v+1],p.z=s[v+2];let g=u(p)/2/Math.PI+.5,f=d(p)/Math.PI+.5;a.push(g,1-f)}(function(){let v=new w,g=new w,f=new w,m=new w,y=new Me,_=new Me,x=new Me;for(let M=0,b=0;M<s.length;M+=9,b+=6){v.set(s[M+0],s[M+1],s[M+2]),g.set(s[M+3],s[M+4],s[M+5]),f.set(s[M+6],s[M+7],s[M+8]),y.set(a[b+0],a[b+1]),_.set(a[b+2],a[b+3]),x.set(a[b+4],a[b+5]),m.copy(v).add(g).add(f).divideScalar(3);let P=u(m);h(y,b+0,v,P),h(_,b+2,g,P),h(x,b+4,f,P)}})(),(function(){for(let v=0;v<a.length;v+=6){let g=a[v+0],f=a[v+2],m=a[v+4],y=Math.max(g,f,m),_=Math.min(g,f,m);y>.9&&_<.1&&(g<.2&&(a[v+0]+=1),f<.2&&(a[v+2]+=1),m<.2&&(a[v+4]+=1))}})()})(),this.setAttribute("position",new Ee(s,3)),this.setAttribute("normal",new Ee(s.slice(),3)),this.setAttribute("uv",new Ee(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},Fo=class r extends Er{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Mo=new w,To=new w,sc=new w,bo=new er,zo=class extends ut{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Rs*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let v=0;v<c;v+=3){a?(l[0]=a.getX(v),l[1]=a.getX(v+1),l[2]=a.getX(v+2)):(l[0]=v,l[1]=v+1,l[2]=v+2);let{a:g,b:f,c:m}=bo;if(g.fromBufferAttribute(o,l[0]),f.fromBufferAttribute(o,l[1]),m.fromBufferAttribute(o,l[2]),bo.getNormal(sc),u[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[1]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,u[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let y=0;y<3;y++){let _=(y+1)%3,x=u[y],M=u[_],b=bo[h[y]],P=bo[h[_]],O=`${x}_${M}`,N=`${M}_${x}`;N in d&&d[N]?(sc.dot(d[N].normal)<=s&&(p.push(b.x,b.y,b.z),p.push(P.x,P.y,P.z)),d[N]=null):O in d||(d[O]={index0:l[y],index1:l[_],normal:sc.clone()})}}for(let v in d)if(d[v]){let{index0:g,index1:f}=d[v];Mo.fromBufferAttribute(o,g),To.fromBufferAttribute(o,f),p.push(Mo.x,Mo.y,Mo.z),p.push(To.x,To.y,To.z)}this.setAttribute("position",new Ee(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,c=0,l=s-1;for(;c<=l;)if(i=Math.floor(c+(l-c)/2),o=n[i]-a,o<0)c=i+1;else{if(!(o>0)){l=i;break}l=i-1}if(i=l,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),c=t||(a.isVector2?new Me:new w);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new w,i=[],s=[],a=[],o=new w,c=new ht;for(let p=0;p<=e;p++){let v=p/e;i[p]=this.getTangentAt(v,new w)}s[0]=new w,a[0]=new w;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(Ft(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(o,v))}a[p].crossVectors(i[p],s[p])}if(t===!0){let p=Math.acos(Ft(s[0].dot(s[e]),-1,1));p/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let v=1;v<=e;v++)s[v].applyMatrix4(c.makeRotationAxis(i[v],p*v)),a[v].crossVectors(i[v],s[v])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Vs=class extends oi{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Me){let n=t,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Go=class extends Vs{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function yh(){let r=0,e=0,t=0,n=0;function i(s,a,o,c){r=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){i(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,u){let d=(a-s)/l-(o-s)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,p*=h,i(a,o,d,p)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var So=new w,ac=new yh,oc=new yh,lc=new yh,Rt=class extends oi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new w){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,c,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:h===0&&l===s-1&&(l=s-2,h=1),this.closed||l>0?o=i[(l-1)%s]:(So.subVectors(i[0],i[1]).add(i[0]),o=So);let u=i[l%s],d=i[(l+1)%s];if(this.closed||l+2<s?c=i[(l+2)%s]:(So.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=So),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,v=Math.pow(o.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(c),p);g<1e-4&&(g=1),v<1e-4&&(v=g),f<1e-4&&(f=g),ac.initNonuniformCatmullRom(o.x,u.x,d.x,c.x,v,g,f),oc.initNonuniformCatmullRom(o.y,u.y,d.y,c.y,v,g,f),lc.initNonuniformCatmullRom(o.z,u.z,d.z,c.z,v,g,f)}else this.curveType==="catmullrom"&&(ac.initCatmullRom(o.x,u.x,d.x,c.x,this.tension),oc.initCatmullRom(o.y,u.y,d.y,c.y,this.tension),lc.initCatmullRom(o.z,u.z,d.z,c.z,this.tension));return n.set(ac.calc(h),oc.calc(h),lc.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new w().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ed(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function ma(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function ga(r,e,t,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var Aa=class extends oi{constructor(e=new Me,t=new Me,n=new Me,i=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Me){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ga(e,i.x,s.x,a.x,o.x),ga(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ko=class extends oi{constructor(e=new w,t=new w,n=new w,i=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new w){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ga(e,i.x,s.x,a.x,o.x),ga(e,i.y,s.y,a.y,o.y),ga(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ca=class extends oi{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vo=class extends oi{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends oi{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(ma(e,i.x,s.x,a.x),ma(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends oi{constructor(e=new w,t=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new w){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(ma(e,i.x,s.x,a.x),ma(e,i.y,s.y,a.y),ma(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(ed(o,c.x,l.x,h.x,u.x),ed(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Me().fromArray(i))}return this}},Ho=Object.freeze({__proto__:null,ArcCurve:Go,CatmullRomCurve3:Rt,CubicBezierCurve:Aa,CubicBezierCurve3:ko,EllipseCurve:Vs,LineCurve:Ca,LineCurve3:Vo,QuadraticBezierCurve:Ra,QuadraticBezierCurve3:Ia,SplineCurve:Pa}),Wo=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ho[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Ho[i.type]().fromJSON(i))}return this}},Wn=class extends Wo{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ca(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Ra(this.currentPoint.clone(),new Me(e,t),new Me(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new Aa(this.currentPoint.clone(),new Me(e,t),new Me(n,i),new Me(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Pa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,s,a,o,c),this}absellipse(e,t,n,i,s,a,o,c){let l=new Vs(e,t,n,i,s,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Yt=class extends Wn{constructor(e){super(e),this.uuid=mi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Wn().fromJSON(i))}return this}};function Gf(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=td(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(n&&(s=(function(h,u,d,p){let v=[];for(let g=0,f=u.length;g<f;g++){let m=td(h,u[g]*p,g<f-1?u[g+1]*p:h.length,p,!1);m===m.next&&(m.steiner=!0),v.push(Yf(m))}v.sort(Xf);for(let g=0;g<v.length;g++)d=jf(v[g],d);return d})(r,e,s,t)),r.length>80*t){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<i;d+=t){let p=r[d],v=r[d+1];p<o&&(o=p),v<c&&(c=v),p>h&&(h=p),v>u&&(u=v)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return La(s,a,t,o,c,l,0),a}function td(r,e,t,n,i){let s;if(i===(function(a,o,c,l){let h=0;for(let u=o,d=c-l;u<c;u+=l)h+=(a[d]-a[u])*(a[u+1]+a[d+1]),d=u;return h})(r,e,t,n)>0)for(let a=e;a<t;a+=n)s=nd(a/n|0,r[a],r[a+1],s);else for(let a=t-n;a>=e;a-=n)s=nd(a/n|0,r[a],r[a+1],s);return s&&Hs(s,s.next)&&(Na(s),s=s.next),s}function $r(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!Hs(n,n.next)&&yn(n.prev,n,n.next)!==0)n=n.next;else{if(Na(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function La(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(c,l,h,u){let d=c;do d.z===0&&(d.z=xc(d.x,d.y,l,h,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==c);d.prevZ.nextZ=null,d.prevZ=null,(function(p){let v,g=1;do{let f,m=p;p=null;let y=null;for(v=0;m;){v++;let _=m,x=0;for(let b=0;b<g&&(x++,_=_.nextZ,_);b++);let M=g;for(;x>0||M>0&&_;)x!==0&&(M===0||!_||m.z<=_.z)?(f=m,m=m.nextZ,x--):(f=_,_=_.nextZ,M--),y?y.nextZ=f:p=f,f.prevZ=y,y=f;m=_}y.nextZ=null,g*=2}while(v>1)})(d)})(r,n,i,s);let o=r;for(;r.prev!==r.next;){let c=r.prev,l=r.next;if(s?Vf(r,n,i,s):kf(r))e.push(c.i,r.i,l.i),Na(r),r=l.next,o=l.next;else if((r=l)===o){a?a===1?La(r=Hf($r(r),e),e,t,n,i,s,2):a===2&&Wf(r,e,t,n,i,s):La($r(r),e,t,n,i,s,1);break}}}function kf(r){let e=r.prev,t=r,n=r.next;if(yn(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(i,s,a),u=Math.min(o,c,l),d=Math.max(i,s,a),p=Math.max(o,c,l),v=n.next;for(;v!==e;){if(v.x>=h&&v.x<=d&&v.y>=u&&v.y<=p&&pa(i,o,s,c,a,l,v.x,v.y)&&yn(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Vf(r,e,t,n){let i=r.prev,s=r,a=r.next;if(yn(i,s,a)>=0)return!1;let o=i.x,c=s.x,l=a.x,h=i.y,u=s.y,d=a.y,p=Math.min(o,c,l),v=Math.min(h,u,d),g=Math.max(o,c,l),f=Math.max(h,u,d),m=xc(p,v,e,t,n),y=xc(g,f,e,t,n),_=r.prevZ,x=r.nextZ;for(;_&&_.z>=m&&x&&x.z<=y;){if(_.x>=p&&_.x<=g&&_.y>=v&&_.y<=f&&_!==i&&_!==a&&pa(o,h,c,u,l,d,_.x,_.y)&&yn(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=p&&x.x<=g&&x.y>=v&&x.y<=f&&x!==i&&x!==a&&pa(o,h,c,u,l,d,x.x,x.y)&&yn(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=m;){if(_.x>=p&&_.x<=g&&_.y>=v&&_.y<=f&&_!==i&&_!==a&&pa(o,h,c,u,l,d,_.x,_.y)&&yn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=p&&x.x<=g&&x.y>=v&&x.y<=f&&x!==i&&x!==a&&pa(o,h,c,u,l,d,x.x,x.y)&&yn(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Hf(r,e){let t=r;do{let n=t.prev,i=t.next.next;!Hs(n,i)&&sp(n,t,t.next,i)&&Da(n,i)&&Da(i,n)&&(e.push(n.i,t.i,i.i),Na(t),Na(t.next),t=r=i),t=t.next}while(t!==r);return $r(t)}function Wf(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Zf(a,o)){let c=ap(a,o);return a=$r(a,a.next),c=$r(c,c.next),La(a,e,t,n,i,s,0),void La(c,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function Xf(r,e){let t=r.x-e.x;return t===0&&(t=r.y-e.y,t===0)&&(t=(r.next.y-r.y)/(r.next.x-r.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function jf(r,e){let t=(function(i,s){let a=s,o=i.x,c=i.y,l,h=-1/0;if(Hs(i,a))return a;do{if(Hs(i,a.next))return a.next;if(c<=a.y&&c>=a.next.y&&a.next.y!==a.y){let g=a.x+(c-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(g<=o&&g>h&&(h=g,l=a.x<a.next.x?a:a.next,g===o))return l}a=a.next}while(a!==s);if(!l)return null;let u=l,d=l.x,p=l.y,v=1/0;a=l;do{if(o>=a.x&&a.x>=d&&o!==a.x&&rp(c<p?o:h,c,d,p,c<p?h:o,c,a.x,a.y)){let g=Math.abs(c-a.y)/(o-a.x);Da(a,i)&&(g<v||g===v&&(a.x>l.x||a.x===l.x&&qf(l,a)))&&(l=a,v=g)}a=a.next}while(a!==u);return l})(r,e);if(!t)return e;let n=ap(t,r);return $r(n,n.next),$r(t,t.next)}function qf(r,e){return yn(r.prev,r,e.prev)<0&&yn(e.next,r,r.next)<0}function xc(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Yf(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function rp(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function pa(r,e,t,n,i,s,a,o){return!(r===a&&e===o)&&rp(r,e,t,n,i,s,a,o)}function Zf(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&sp(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(Da(r,e)&&Da(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(yn(r.prev,r,e.prev)||yn(r,e.prev,e))||Hs(r,e)&&yn(r.prev,r,r.next)>0&&yn(e.prev,e,e.next)>0)}function yn(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Hs(r,e){return r.x===e.x&&r.y===e.y}function sp(r,e,t,n){let i=Eo(yn(r,e,t)),s=Eo(yn(r,e,n)),a=Eo(yn(t,n,r)),o=Eo(yn(t,n,e));return i!==s&&a!==o||!(i!==0||!wo(r,t,e))||!(s!==0||!wo(r,n,e))||!(a!==0||!wo(t,r,n))||!(o!==0||!wo(t,e,n))}function wo(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Eo(r){return r>0?1:r<0?-1:0}function Da(r,e){return yn(r.prev,r,r.next)<0?yn(r,e,r.next)>=0&&yn(r,r.prev,e)>=0:yn(r,e,r.prev)<0||yn(r,r.next,e)<0}function ap(r,e){let t=Mc(r.i,r.x,r.y),n=Mc(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function nd(r,e,t,n){let i=Mc(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Na(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Mc(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var Tc=class{static triangulate(e,t,n=2){return Gf(e,t,n)}},Bi=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];id(e),rd(n,e);let a=e.length;t.forEach(id);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,rd(n,t[c]);let o=Tc.triangulate(n,i);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function id(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function rd(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var qt=class r extends ut{constructor(e=new Yt([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,c=e.length;o<c;o++)a(e[o]);function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Kf,_,x,M,b,P,O=!1;m&&(_=m.getSpacedPoints(h),O=!0,d=!1,x=m.computeFrenetFrames(h,!1),M=new w,b=new w,P=new w),d||(f=0,p=0,v=0,g=0);let N=o.extractPoints(l),B=N.shape,R=N.holes;if(!Bi.isClockWise(B)){B=B.reverse();for(let k=0,E=R.length;k<E;k++){let D=R[k];Bi.isClockWise(D)&&(R[k]=D.reverse())}}function L(k){let E=10000000000000001e-36,D=k[0];for(let W=1;W<=k.length;W++){let V=W%k.length,ce=k[V],Q=ce.x-D.x,re=ce.y-D.y,Ue=Q*Q+re*re,Ge=Math.max(Math.abs(ce.x),Math.abs(ce.y),Math.abs(D.x),Math.abs(D.y));Ue<=E*Ge*Ge?(k.splice(V,1),W--):D=ce}}L(B),R.forEach(L);let q=R.length,X=B;for(let k=0;k<q;k++){let E=R[k];B=B.concat(E)}function te(k,E,D){return E||console.error("THREE.ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(E,D)}let oe=B.length;function J(k,E,D){let W,V,ce,Q=k.x-E.x,re=k.y-E.y,Ue=D.x-k.x,Ge=D.y-k.y,Pe=Q*Q+re*re,et=Q*Ge-re*Ue;if(Math.abs(et)>Number.EPSILON){let mt=Math.sqrt(Pe),_t=Math.sqrt(Ue*Ue+Ge*Ge),Nt=E.x-re/mt,Pt=E.y+Q/mt,Tt=((D.x-Ge/_t-Nt)*Ge-(D.y+Ue/_t-Pt)*Ue)/(Q*Ge-re*Ue);W=Nt+Q*Tt-k.x,V=Pt+re*Tt-k.y;let je=W*W+V*V;if(je<=2)return new Me(W,V);ce=Math.sqrt(je/2)}else{let mt=!1;Q>Number.EPSILON?Ue>Number.EPSILON&&(mt=!0):Q<-Number.EPSILON?Ue<-Number.EPSILON&&(mt=!0):Math.sign(re)===Math.sign(Ge)&&(mt=!0),mt?(W=-re,V=Q,ce=Math.sqrt(Pe)):(W=Q,V=re,ce=Math.sqrt(Pe/2))}return new Me(W/ce,V/ce)}let ue=[];for(let k=0,E=X.length,D=E-1,W=k+1;k<E;k++,D++,W++)D===E&&(D=0),W===E&&(W=0),ue[k]=J(X[k],X[D],X[W]);let Ne=[],He,Se,ke=ue.concat();for(let k=0,E=q;k<E;k++){let D=R[k];He=[];for(let W=0,V=D.length,ce=V-1,Q=W+1;W<V;W++,ce++,Q++)ce===V&&(ce=0),Q===V&&(Q=0),He[W]=J(D[W],D[ce],D[Q]);Ne.push(He),ke=ke.concat(He)}if(f===0)Se=Bi.triangulateShape(X,R);else{let k=[],E=[];for(let D=0;D<f;D++){let W=D/f,V=p*Math.cos(W*Math.PI/2),ce=v*Math.sin(W*Math.PI/2)+g;for(let Q=0,re=X.length;Q<re;Q++){let Ue=te(X[Q],ue[Q],ce);Y(Ue.x,Ue.y,-V),W===0&&k.push(Ue)}for(let Q=0,re=q;Q<re;Q++){let Ue=R[Q];He=Ne[Q];let Ge=[];for(let Pe=0,et=Ue.length;Pe<et;Pe++){let mt=te(Ue[Pe],He[Pe],ce);Y(mt.x,mt.y,-V),W===0&&Ge.push(mt)}W===0&&E.push(Ge)}}Se=Bi.triangulateShape(k,E)}let Re=Se.length,Le=v+g;for(let k=0;k<oe;k++){let E=d?te(B[k],ke[k],Le):B[k];O?(b.copy(x.normals[0]).multiplyScalar(E.x),M.copy(x.binormals[0]).multiplyScalar(E.y),P.copy(_[0]).add(b).add(M),Y(P.x,P.y,P.z)):Y(E.x,E.y,0)}for(let k=1;k<=h;k++)for(let E=0;E<oe;E++){let D=d?te(B[E],ke[E],Le):B[E];O?(b.copy(x.normals[k]).multiplyScalar(D.x),M.copy(x.binormals[k]).multiplyScalar(D.y),P.copy(_[k]).add(b).add(M),Y(P.x,P.y,P.z)):Y(D.x,D.y,u/h*k)}for(let k=f-1;k>=0;k--){let E=k/f,D=p*Math.cos(E*Math.PI/2),W=v*Math.sin(E*Math.PI/2)+g;for(let V=0,ce=X.length;V<ce;V++){let Q=te(X[V],ue[V],W);Y(Q.x,Q.y,u+D)}for(let V=0,ce=R.length;V<ce;V++){let Q=R[V];He=Ne[V];for(let re=0,Ue=Q.length;re<Ue;re++){let Ge=te(Q[re],He[re],W);O?Y(Ge.x,Ge.y+_[h-1].y,_[h-1].x+D):Y(Ge.x,Ge.y,u+D)}}}function Ie(k,E){let D=k.length;for(;--D>=0;){let W=D,V=D-1;V<0&&(V=k.length-1);for(let ce=0,Q=h+2*f;ce<Q;ce++){let re=oe*ce,Ue=oe*(ce+1);C(E+W+re,E+V+re,E+V+Ue,E+W+Ue)}}}function Y(k,E,D){c.push(k),c.push(E),c.push(D)}function ze(k,E,D){S(k),S(E),S(D);let W=i.length/3,V=y.generateTopUV(n,i,W-3,W-2,W-1);H(V[0]),H(V[1]),H(V[2])}function C(k,E,D,W){S(k),S(E),S(W),S(E),S(D),S(W);let V=i.length/3,ce=y.generateSideWallUV(n,i,V-6,V-3,V-2,V-1);H(ce[0]),H(ce[1]),H(ce[3]),H(ce[1]),H(ce[2]),H(ce[3])}function S(k){i.push(c[3*k+0]),i.push(c[3*k+1]),i.push(c[3*k+2])}function H(k){s.push(k.x),s.push(k.y)}(function(){let k=i.length/3;if(d){let E=0,D=oe*E;for(let W=0;W<Re;W++){let V=Se[W];ze(V[2]+D,V[1]+D,V[0]+D)}E=h+2*f,D=oe*E;for(let W=0;W<Re;W++){let V=Se[W];ze(V[0]+D,V[1]+D,V[2]+D)}}else{for(let E=0;E<Re;E++){let D=Se[E];ze(D[2],D[1],D[0])}for(let E=0;E<Re;E++){let D=Se[E];ze(D[0]+oe*h,D[1]+oe*h,D[2]+oe*h)}}n.addGroup(k,i.length/3-k,0)})(),(function(){let k=i.length/3,E=0;Ie(X,E),E+=X.length;for(let D=0,W=R.length;D<W;D++){let V=R[D];Ie(V,E),E+=V.length}n.addGroup(k,i.length/3-k,1)})()}this.setAttribute("position",new Ee(i,3)),this.setAttribute("uv",new Ee(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ho[i.type]().fromJSON(i)),new r(n,e.options)}},Kf={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],c=e[3*n+1],l=e[3*i],h=e[3*i+1];return[new Me(s,a),new Me(o,c),new Me(l,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*i],p=e[3*i+1],v=e[3*i+2],g=e[3*s],f=e[3*s+1],m=e[3*s+2];return Math.abs(o-h)<Math.abs(a-l)?[new Me(a,1-c),new Me(l,1-u),new Me(d,1-v),new Me(g,1-m)]:[new Me(o,1-c),new Me(h,1-u),new Me(p,1-v),new Me(f,1-m)]}},Xo=class r extends Er{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},or=class r extends ut{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ft(i,0,2*Math.PI);let s=[],a=[],o=[],c=[],l=[],h=1/t,u=new w,d=new Me,p=new w,v=new w,g=new w,f=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:f=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,p.x=1*m,p.y=-f,p.z=0*m,g.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:f=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,p.x=1*m,p.y=-f,p.z=0*m,v.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),c.push(p.x,p.y,p.z),g.copy(v)}for(let y=0;y<=t;y++){let _=n+y*h*i,x=Math.sin(_),M=Math.cos(_);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*x,u.y=e[b].y,u.z=e[b].x*M,a.push(u.x,u.y,u.z),d.x=y/t,d.y=b/(e.length-1),o.push(d.x,d.y);let P=c[3*b+0]*x,O=c[3*b+1],N=c[3*b+0]*M;l.push(P,O,N)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){let x=_+y*e.length,M=x,b=x+e.length,P=x+e.length+1,O=x+1;s.push(M,b,O),s.push(P,O,b)}this.setIndex(s),this.setAttribute("position",new Ee(a,3)),this.setAttribute("uv",new Ee(o,2)),this.setAttribute("normal",new Ee(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Ar=class r extends Er{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},$t=class r extends ut{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,d=t/c,p=[],v=[],g=[],f=[];for(let m=0;m<h;m++){let y=m*d-a;for(let _=0;_<l;_++){let x=_*u-s;v.push(x,-y,0),g.push(0,0,1),f.push(_/o),f.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<o;y++){let _=y+l*m,x=y+l*(m+1),M=y+1+l*(m+1),b=y+1+l*m;p.push(_,x,b),p.push(x,M,b)}this.setIndex(p),this.setAttribute("position",new Ee(v,3)),this.setAttribute("normal",new Ee(g,3)),this.setAttribute("uv",new Ee(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},jo=class r extends ut{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/(i=Math.max(1,i)),p=new w,v=new Me;for(let g=0;g<=i;g++){for(let f=0;f<=n;f++){let m=s+f/n*a;p.x=u*Math.cos(m),p.y=u*Math.sin(m),c.push(p.x,p.y,p.z),l.push(0,0,1),v.x=(p.x/t+1)/2,v.y=(p.y/t+1)/2,h.push(v.x,v.y)}u+=d}for(let g=0;g<i;g++){let f=g*(n+1);for(let m=0;m<n;m++){let y=m+f,_=y,x=y+n+1,M=y+n+2,b=y+1;o.push(_,x,b),o.push(x,M,b)}}this.setIndex(o),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(l,3)),this.setAttribute("uv",new Ee(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},lr=class r extends ut{constructor(e=new Yt([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let u=i.length/3,d=h.extractPoints(t),p=d.shape,v=d.holes;Bi.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,m=v.length;f<m;f++){let y=v[f];Bi.isClockWise(y)===!0&&(v[f]=y.reverse())}let g=Bi.triangulateShape(p,v);for(let f=0,m=v.length;f<m;f++){let y=v[f];p=p.concat(y)}for(let f=0,m=p.length;f<m;f++){let y=p[f];i.push(y.x,y.y,0),s.push(0,0,1),a.push(y.x,y.y)}for(let f=0,m=g.length;f<m;f++){let y=g[f],_=y[0]+u,x=y[1]+u,M=y[2]+u;n.push(_,x,M),c+=3}}this.setIndex(n),this.setAttribute("position",new Ee(i,3)),this.setAttribute("normal",new Ee(s,3)),this.setAttribute("uv",new Ee(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},kt=class r extends ut{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new w,d=new w,p=[],v=[],g=[],f=[];for(let m=0;m<=n;m++){let y=[],_=m/n,x=0;m===0&&a===0?x=.5/t:m===n&&c===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let b=M/t;u.x=-e*Math.cos(i+b*s)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(i+b*s)*Math.sin(a+_*o),v.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),f.push(b+x,1-_),y.push(l++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let _=h[m][y+1],x=h[m][y],M=h[m+1][y],b=h[m+1][y+1];(m!==0||a>0)&&p.push(_,x,b),(m!==n-1||c<Math.PI)&&p.push(x,M,b)}this.setIndex(p),this.setAttribute("position",new Ee(v,3)),this.setAttribute("normal",new Ee(g,3)),this.setAttribute("uv",new Ee(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},qo=class r extends Er{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Vt=class r extends ut{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],c=[],l=[],h=new w,u=new w,d=new w;for(let p=0;p<=n;p++)for(let v=0;v<=i;v++){let g=v/i*s,f=p/n*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(g),u.y=(e+t*Math.cos(f))*Math.sin(g),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(v/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let v=1;v<=i;v++){let g=(i+1)*p+v-1,f=(i+1)*(p-1)+v-1,m=(i+1)*(p-1)+v,y=(i+1)*p+v;a.push(g,f,y),a.push(f,m,y)}this.setIndex(a),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Yo=class r extends ut{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],c=[],l=[],h=[],u=new w,d=new w,p=new w,v=new w,g=new w,f=new w,m=new w;for(let _=0;_<=n;++_){let x=_/n*s*Math.PI*2;y(x,s,a,e,p),y(x+.01,s,a,e,v),f.subVectors(v,p),m.addVectors(v,p),g.crossVectors(f,m),m.crossVectors(g,f),g.normalize(),m.normalize();for(let M=0;M<=i;++M){let b=M/i*Math.PI*2,P=-t*Math.cos(b),O=t*Math.sin(b);u.x=p.x+(P*m.x+O*g.x),u.y=p.y+(P*m.y+O*g.y),u.z=p.z+(P*m.z+O*g.z),c.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),l.push(d.x,d.y,d.z),h.push(_/n),h.push(M/i)}}for(let _=1;_<=n;_++)for(let x=1;x<=i;x++){let M=(i+1)*(_-1)+(x-1),b=(i+1)*_+(x-1),P=(i+1)*_+x,O=(i+1)*(_-1)+x;o.push(M,b,O),o.push(b,P,O)}function y(_,x,M,b,P){let O=Math.cos(_),N=Math.sin(_),B=M/x*_,R=Math.cos(B);P.x=b*(2+R)*.5*O,P.y=b*(2+R)*N*.5,P.z=b*Math.sin(B)*.5}this.setIndex(o),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(l,3)),this.setAttribute("uv",new Ee(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},It=class r extends ut{constructor(e=new Ia(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new w,c=new w,l=new Me,h=new w,u=[],d=[],p=[],v=[];function g(f){h=e.getPointAt(f/t,h);let m=a.normals[f],y=a.binormals[f];for(let _=0;_<=i;_++){let x=_/i*Math.PI*2,M=Math.sin(x),b=-Math.cos(x);c.x=b*m.x+M*y.x,c.y=b*m.y+M*y.y,c.z=b*m.z+M*y.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)g(f);g(s===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let m=0;m<=i;m++)l.x=f/t,l.y=m/i,p.push(l.x,l.y)})(),(function(){for(let f=1;f<=t;f++)for(let m=1;m<=i;m++){let y=(i+1)*(f-1)+(m-1),_=(i+1)*f+(m-1),x=(i+1)*f+m,M=(i+1)*(f-1)+m;v.push(y,_,M),v.push(_,x,M)}})()})(),this.setIndex(v),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(d,3)),this.setAttribute("uv",new Ee(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Ho[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Zo=class extends ut{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new w,s=new w;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],d=u.start;for(let p=d,v=d+u.count;p<v;p+=3)for(let g=0;g<3;g++){let f=o.getX(p+g),m=o.getX(p+(g+1)%3);i.fromBufferAttribute(a,f),s.fromBufferAttribute(a,m),sd(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,u=3*o+(l+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),sd(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ee(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function sd(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var Mg=Object.freeze({__proto__:null,BoxGeometry:st,CapsuleGeometry:Gs,CircleGeometry:ni,ConeGeometry:ks,CylinderGeometry:it,DodecahedronGeometry:Fo,EdgesGeometry:zo,ExtrudeGeometry:qt,IcosahedronGeometry:Xo,LatheGeometry:or,OctahedronGeometry:Ar,PlaneGeometry:$t,PolyhedronGeometry:Er,RingGeometry:jo,ShapeGeometry:lr,SphereGeometry:kt,TetrahedronGeometry:qo,TorusGeometry:Vt,TorusKnotGeometry:Yo,TubeGeometry:It,WireframeGeometry:Zo}),Qr=class extends Kn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ke(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var St=class extends Kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Kt=class extends St{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Cr=class extends Kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ko=class extends Kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ao(r,e){return r&&r.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r):r}function Jf(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function $f(r){let e=r.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort(function(n,i){return r[n]-r[i]}),t}function ad(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let c=0;c!==e;++c)i[a++]=r[o+c]}return i}function op(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}var cr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jo=class extends cr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fc,endingEnd:fc}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case mc:s=e,o=2*t-n;break;case gc:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case mc:a=e,c=2*n-t;break;case gc:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=.5*(n-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,v=(n-t)/(i-t),g=v*v,f=g*v,m=-d*f+2*d*g-d*v,y=(1+d)*f+(-1.5-2*d)*g+(-.5+d)*v+1,_=(-1-p)*f+(1.5+p)*g+.5*v,x=p*f-p*g;for(let M=0;M!==o;++M)s[M]=m*a[h+M]+y*a[l+M]+_*a[c+M]+x*a[u+M];return s}},$o=class extends cr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[l+d]*u+a[c+d]*h;return s}},Qo=class extends cr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ei=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ao(t,this.TimeBufferType),this.values=Ao(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ao(e.times,Array),values:Ao(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vr:t=this.InterpolantFactoryMethodDiscrete;break;case Hr:t=this.InterpolantFactoryMethodLinear;break;case Co:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return Hr;case this.InterpolantFactoryMethodSmooth:return Co}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&Jf(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Co,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(i)c=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let v=t[h+p];if(v!==t[u+p]||v!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};ei.prototype.ValueTypeName="",ei.prototype.TimeBufferType=Float32Array,ei.prototype.ValueBufferType=Float32Array,ei.prototype.DefaultInterpolation=Hr;var tr=class extends ei{constructor(e,t,n){super(e,t,n)}};tr.prototype.ValueTypeName="bool",tr.prototype.ValueBufferType=Array,tr.prototype.DefaultInterpolation=Vr,tr.prototype.InterpolantFactoryMethodLinear=void 0,tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends ei{constructor(e,t,n,i){super(e,t,n,i)}};Ua.prototype.ValueTypeName="color";var Fi=class extends ei{constructor(e,t,n,i){super(e,t,n,i)}};Fi.prototype.ValueTypeName="number";var el=class extends cr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)Ln.slerpFlat(s,0,a,l-o,a,l,c);return s}},zi=class extends ei{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new el(this.times,this.values,this.getValueSize(),e)}};zi.prototype.ValueTypeName="quaternion",zi.prototype.InterpolantFactoryMethodSmooth=void 0;var nr=class extends ei{constructor(e,t,n){super(e,t,n)}};nr.prototype.ValueTypeName="string",nr.prototype.ValueBufferType=Array,nr.prototype.DefaultInterpolation=Vr,nr.prototype.InterpolantFactoryMethodLinear=void 0,nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends ei{constructor(e,t,n,i){super(e,t,n,i)}};Gi.prototype.ValueTypeName="vector";var Ba=class{constructor(e="",t=-1,n=[],i=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=mi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Qf(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(ei.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);let h=$f(c);c=ad(c,1,h),l=ad(l,1,h),i||c[0]!==0||(c.push(s),l.push(l[0])),a.push(new Fi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,u,d,p,v){if(d.length!==0){let g=[],f=[];op(d,g,f,p),g.length!==0&&v.push(new h(u,g,f))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let u=l[h].keys;if(u&&u.length!==0)if(u[0].morphTargets){let d={},p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let v=0;v<u[p].morphTargets.length;v++)d[u[p].morphTargets[v]]=-1;for(let v in d){let g=[],f=[];for(let m=0;m!==u[p].morphTargets.length;++m){let y=u[p];g.push(y.time),f.push(y.morphTarget===v?1:0)}i.push(new Fi(".morphTargetInfluence["+v+"]",g,f))}c=d.length*a}else{let d=".bones["+t[h].name+"]";n(Gi,d+".position",u,"pos",i),n(zi,d+".quaternion",u,"rot",i),n(Gi,d+".scale",u,"scl",i)}}return i.length===0?null:new this(s,c,i,o)}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let i=this.tracks[t];e=Math.max(e,i.times[i.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Qf(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=(function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Fi;case"vector":case"vector2":case"vector3":case"vector4":return Gi;case"color":return Ua;case"quaternion":return zi;case"bool":case"boolean":return tr;case"string":return nr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)})(r.type);if(r.times===void 0){let t=[],n=[];op(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var Oi={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},tl=class{constructor(e,t,n){let i=this,s,a=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){c++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,c),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,c),o===c&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],v=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},lp=new tl,ki=class{constructor(e){this.manager=e!==void 0?e:lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ki.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qi={},bc=class extends Error{constructor(e,t){super(e),this.response=t}},Ws=class extends ki{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Oi.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Qi[e]!==void 0)return void Qi[e].push({onLoad:t,onProgress:n,onError:i});Qi[e]=[],Qi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Qi[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=d?parseInt(d):0,v=p!==0,g=0,f=new ReadableStream({start(m){(function y(){u.read().then(({done:_,value:x})=>{if(_)m.close();else{g+=x.byteLength;let M=new ProgressEvent("progress",{lengthComputable:v,loaded:g,total:p});for(let b=0,P=h.length;b<P;b++){let O=h[b];O.onProgress&&O.onProgress(M)}m.enqueue(x),y()}},_=>{m.error(_)})})()}});return new Response(f)}throw new bc(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Oi.add(`file:${e}`,l);let h=Qi[e];delete Qi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=Qi[e];if(h===void 0)throw this.manager.itemError(e),l;delete Qi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Cs=new WeakMap,nl=class extends ki{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Oi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=Cs.get(a);u===void 0&&(u=[],Cs.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=Ls("img");function c(){h(),t&&t(this);let u=Cs.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}Cs.delete(this),s.manager.itemEnd(e)}function l(u){h(),i&&i(u),Oi.remove(`image:${e}`);let d=Cs.get(this)||[];for(let p=0;p<d.length;p++){let v=d[p];v.onError&&v.onError(u)}Cs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Oi.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var Rr=class extends ki{constructor(e){super(e)}load(e,t,n,i){let s=new Pn,a=new nl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},es=class extends mn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},li=class extends es{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},cc=new ht,od=new w,ld=new w,Oa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=Hi,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;od.setFromMatrixPosition(e.matrixWorld),t.position.copy(od),ld.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ld),t.updateMatrixWorld(),cc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sc=class extends Oa{constructor(){super(new an(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=2*Wr*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;n===t.fov&&i===t.aspect&&s===t.far||(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ts=class extends es{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Sc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},cd=new ht,da=new w,hc=new w,wc=class extends Oa{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new Jt(2,1,1,1),new Jt(0,1,1,1),new Jt(3,1,1,1),new Jt(1,1,1,1),new Jt(3,0,1,1),new Jt(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),da.setFromMatrixPosition(e.matrixWorld),n.position.copy(da),hc.copy(n.position),hc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(hc),n.updateMatrixWorld(),i.makeTranslation(-da.x,-da.y,-da.z),cd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cd,n.coordinateSystem,n.reversedDepth)}},ns=class extends es{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new wc}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},hr=class extends Us{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ec=class extends Oa{constructor(){super(new hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xn=class extends es{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new Ec}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ur=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var uc=new WeakMap,Fa=class extends ki{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Oi.get(`image-bitmap:${e}`);if(a!==void 0)return s.manager.itemStart(e),a.then?void a.then(l=>{if(uc.has(a)!==!0)return t&&t(l),s.manager.itemEnd(e),l;i&&i(uc.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)}):(setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a);let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Oi.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){i&&i(l),uc.set(c,l),Oi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Oi.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Tg=new ht,bg=new ht,Sg=new ht;var il=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var wg=new w,Eg=new Ln,Ag=new w,Cg=new w,Rg=new w;var Ig=new w,Pg=new Ln,Lg=new w,Dg=new w;var _h="\\[\\]\\.:\\/",em=new RegExp("["+_h+"]","g"),dc="[^"+_h+"]",tm="[^"+_h.replace("\\.","")+"]",nm=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",dc)+/(WCOD+)?/.source.replace("WCOD",tm)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dc)+"$"),im=["material","materials","bones","map"],un=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(em,"")}static parseTrackName(e){let t=nm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);im.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};un.Composite=class{constructor(r,e,t){let n=t||un.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},un.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},un.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},un.prototype.GetterByBindingType=[un.prototype._getValue_direct,un.prototype._getValue_array,un.prototype._getValue_arrayElement,un.prototype._getValue_toArray],un.prototype.SetterByBindingTypeAndVersioning=[[un.prototype._setValue_direct,un.prototype._setValue_direct_setNeedsUpdate,un.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[un.prototype._setValue_array,un.prototype._setValue_array_setNeedsUpdate,un.prototype._setValue_array_setMatrixWorldNeedsUpdate],[un.prototype._setValue_arrayElement,un.prototype._setValue_arrayElement_setNeedsUpdate,un.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[un.prototype._setValue_fromArray,un.prototype._setValue_fromArray_setNeedsUpdate,un.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ng=new Float32Array(1);var Ug=new ht;var Bg=new Me;var Og=new w,Fg=new w,zg=new w,Gg=new w,kg=new w,Vg=new w,Hg=new w;var Wg=new w;var Xg=new w,jg=new ht,qg=new ht;var Yg=new w,Zg=new Ke,Kg=new Ke;var Jg=new w,$g=new w,Qg=new w;var e1=new w,t1=new Us;var n1=new wn;var i1=new w;function xh(r,e,t,n){let i=(function(s){switch(s){case Hi:case Lc:return{byteLength:1,components:1};case Zs:case Dc:case Lr:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case ss:case fl:case yi:return{byteLength:4,components:1};case Nc:case Uc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(t){case 1021:return r*e;case vl:case yl:return r*e/i.components*i.byteLength;case 1030:case 1031:return r*e*2/i.components*i.byteLength;case 1022:return r*e*3/i.components*i.byteLength;case _i:case 1033:return r*e*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(r/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Lp(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function sm(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(r.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let i=e.get(t);if(i===void 0)e.set(t,(function(s,a){let o=s.array,c=s.usage,l=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(a,h),r.bufferData(a,o,c),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=r.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:l}})(t,n));else if(i.version<t.version){if(i.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let c=a.array,l=a.updateRanges;if(r.bindBuffer(o,s),l.length===0)r.bufferSubData(o,0,c);else{l.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<l.length;u++){let d=l[h],p=l[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,l[h]=p)}l.length=h+1;for(let u=0,d=l.length;u<d;u++){let p=l[u];r.bufferSubData(o,p.start*c.BYTES_PER_ELEMENT,c,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(i.buffer,t,n),i.version=t.version}}}}var zt={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Ze={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Dt}},envmap:{envMap:{value:null},envMapRotation:{value:new Dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Dt},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0},uvTransform:{value:new Dt}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}}},Wi={basic:{uniforms:jn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:jn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new Ke(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:jn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:jn([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:jn([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new Ke(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:jn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:jn([Ze.points,Ze.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:jn([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:jn([Ze.common,Ze.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:jn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:jn([Ze.sprite,Ze.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Dt}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:jn([Ze.common,Ze.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:jn([Ze.lights,Ze.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};Wi.physical={uniforms:jn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Dt},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Dt},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Dt},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Dt},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Dt},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Dt}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};var bl={r:0,b:0,g:0},ls=new Ri,am=new ht;function om(r,e,t,n,i,s,a){let o=new Ke(0),c,l,h=s===!0?0:1,u=null,d=0,p=null;function v(f){let m=f.isScene===!0?f.background:null;return m&&m.isTexture&&(m=(f.backgroundBlurriness>0?t:e).get(m)),m}function g(f,m){f.getRGB(bl,vh(r)),n.buffers.color.setClear(bl.r,bl.g,bl.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(f,m=1){o.set(f),h=m,g(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,g(o,h)},render:function(f){let m=!1,y=v(f);y===null?g(o,h):y&&y.isColor&&(g(y,1),m=!0);let _=r.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||m)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(f,m){let y=v(m);y&&(y.isCubeTexture||y.mapping===Va)?(l===void 0&&(l=new Qe(new st(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:os(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,x,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),ls.copy(m.backgroundRotation),ls.x*=-1,ls.y*=-1,ls.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),l.material.uniforms.envMap.value=y,l.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(am.makeRotationFromEuler(ls)),l.material.toneMapped=Xt.getTransfer(y.colorSpace)!==rn,u===y&&d===y.version&&p===r.toneMapping||(l.material.needsUpdate=!0,u=y,d=y.version,p=r.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Qe(new $t(2,2),new ti({name:"BackgroundMaterial",uniforms:os(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Ir,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=Xt.getTransfer(y.colorSpace)!==rn,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),u===y&&d===y.version&&p===r.toneMapping||(c.material.needsUpdate=!0,u=y,d=y.version,p=r.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function lm(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=l(null),s=i,a=!1;function o(m){return r.bindVertexArray(m)}function c(m){return r.deleteVertexArray(m)}function l(m){let y=[],_=[],x=[];for(let M=0;M<t;M++)y[M]=0,_[M]=0,x[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:_,attributeDivisors:x,object:m,attributes:{},index:null}}function h(){let m=s.newAttributes;for(let y=0,_=m.length;y<_;y++)m[y]=0}function u(m){d(m,0)}function d(m,y){let _=s.newAttributes,x=s.enabledAttributes,M=s.attributeDivisors;_[m]=1,x[m]===0&&(r.enableVertexAttribArray(m),x[m]=1),M[m]!==y&&(r.vertexAttribDivisor(m,y),M[m]=y)}function p(){let m=s.newAttributes,y=s.enabledAttributes;for(let _=0,x=y.length;_<x;_++)y[_]!==m[_]&&(r.disableVertexAttribArray(_),y[_]=0)}function v(m,y,_,x,M,b,P){P===!0?r.vertexAttribIPointer(m,y,_,M,b):r.vertexAttribPointer(m,y,_,x,M,b)}function g(){f(),a=!0,s!==i&&(s=i,o(s.object))}function f(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(m,y,_,x,M){let b=!1,P=(function(O,N,B){let R=B.wireframe===!0,L=n[O.id];L===void 0&&(L={},n[O.id]=L);let q=L[N.id];q===void 0&&(q={},L[N.id]=q);let X=q[R];return X===void 0&&(X=l(r.createVertexArray()),q[R]=X),X})(x,_,y);s!==P&&(s=P,o(s.object)),b=(function(O,N,B,R){let L=s.attributes,q=N.attributes,X=0,te=B.getAttributes();for(let oe in te)if(te[oe].location>=0){let J=L[oe],ue=q[oe];if(ue===void 0&&(oe==="instanceMatrix"&&O.instanceMatrix&&(ue=O.instanceMatrix),oe==="instanceColor"&&O.instanceColor&&(ue=O.instanceColor)),J===void 0||J.attribute!==ue||ue&&J.data!==ue.data)return!0;X++}return s.attributesNum!==X||s.index!==R})(m,x,_,M),b&&(function(O,N,B,R){let L={},q=N.attributes,X=0,te=B.getAttributes();for(let oe in te)if(te[oe].location>=0){let J=q[oe];J===void 0&&(oe==="instanceMatrix"&&O.instanceMatrix&&(J=O.instanceMatrix),oe==="instanceColor"&&O.instanceColor&&(J=O.instanceColor));let ue={};ue.attribute=J,J&&J.data&&(ue.data=J.data),L[oe]=ue,X++}s.attributes=L,s.attributesNum=X,s.index=R})(m,x,_,M),M!==null&&e.update(M,r.ELEMENT_ARRAY_BUFFER),(b||a)&&(a=!1,(function(O,N,B,R){h();let L=R.attributes,q=B.getAttributes(),X=N.defaultAttributeValues;for(let te in q){let oe=q[te];if(oe.location>=0){let J=L[te];if(J===void 0&&(te==="instanceMatrix"&&O.instanceMatrix&&(J=O.instanceMatrix),te==="instanceColor"&&O.instanceColor&&(J=O.instanceColor)),J!==void 0){let ue=J.normalized,Ne=J.itemSize,He=e.get(J);if(He===void 0)continue;let Se=He.buffer,ke=He.type,Re=He.bytesPerElement,Le=ke===r.INT||ke===r.UNSIGNED_INT||J.gpuType===fl;if(J.isInterleavedBufferAttribute){let Ie=J.data,Y=Ie.stride,ze=J.offset;if(Ie.isInstancedInterleavedBuffer){for(let C=0;C<oe.locationSize;C++)d(oe.location+C,Ie.meshPerAttribute);O.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Ie.meshPerAttribute*Ie.count)}else for(let C=0;C<oe.locationSize;C++)u(oe.location+C);r.bindBuffer(r.ARRAY_BUFFER,Se);for(let C=0;C<oe.locationSize;C++)v(oe.location+C,Ne/oe.locationSize,ke,ue,Y*Re,(ze+Ne/oe.locationSize*C)*Re,Le)}else{if(J.isInstancedBufferAttribute){for(let Ie=0;Ie<oe.locationSize;Ie++)d(oe.location+Ie,J.meshPerAttribute);O.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Ie=0;Ie<oe.locationSize;Ie++)u(oe.location+Ie);r.bindBuffer(r.ARRAY_BUFFER,Se);for(let Ie=0;Ie<oe.locationSize;Ie++)v(oe.location+Ie,Ne/oe.locationSize,ke,ue,Ne*Re,Ne/oe.locationSize*Ie*Re,Le)}}else if(X!==void 0){let ue=X[te];if(ue!==void 0)switch(ue.length){case 2:r.vertexAttrib2fv(oe.location,ue);break;case 3:r.vertexAttrib3fv(oe.location,ue);break;case 4:r.vertexAttrib4fv(oe.location,ue);break;default:r.vertexAttrib1fv(oe.location,ue)}}}}p()})(m,y,_,x),M!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(M).buffer))},reset:g,resetDefaultState:f,dispose:function(){g();for(let m in n){let y=n[m];for(let _ in y){let x=y[_];for(let M in x)c(x[M].object),delete x[M];delete y[_]}delete n[m]}},releaseStatesOfGeometry:function(m){if(n[m.id]===void 0)return;let y=n[m.id];for(let _ in y){let x=y[_];for(let M in x)c(x[M].object),delete x[M];delete y[_]}delete n[m.id]},releaseStatesOfProgram:function(m){for(let y in n){let _=n[y];if(_[m.id]===void 0)continue;let x=_[m.id];for(let M in x)c(x[M].object),delete x[M];delete _[m.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function cm(r,e,t){let n;function i(s,a,o){o!==0&&(r.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){r.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=i,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let c=0;for(let l=0;l<o;l++)c+=a[l];t.update(c,n,1)},this.renderMultiDrawInstances=function(s,a,o,c){if(o===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<s.length;h++)i(s[h],a[h],c[h]);else{l.multiDrawArraysInstancedWEBGL(n,s,0,a,0,c,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*c[u];t.update(h,n,1)}}}function hm(r,e,t,n){let i;function s(d){if(d==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let c=t.logarithmicDepthBuffer===!0,l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:s,textureFormatReadable:function(d){return d===_i||n.convert(d)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===Lr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Hi&&n.convert(d)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==yi&&!p)},precision:a,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:h,maxVertexTextures:u,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function um(r){let e=this,t=null,n=0,i=!1,s=!1,a=new Ui,o=new Dt,c={value:null,needsUpdate:!1};function l(h,u,d,p){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=c.value,p!==!0||g===null){let f=d+4*v,m=u.matrixWorldInverse;o.getNormalMatrix(m),(g===null||g.length<f)&&(g=new Float32Array(f));for(let y=0,_=d;y!==v;++y,_+=4)a.copy(h[y]).applyMatrix4(m,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=l(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,f=r.get(h);if(!i||p===null||p.length===0||s&&!g)s?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let m=s?0:n,y=4*m,_=f.clippingState||null;c.value=_,_=l(p,u,y,d);for(let x=0;x!==y;++x)_[x]=t[x];f.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=m}}}function dm(r){let e=new WeakMap;function t(i,s){return s===ul?i.mapping=qs:s===dl&&(i.mapping=is),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===ul||s===dl){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new No(a.height);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var cp=[.125,.215,.35,.446,.526,.582],ja=20,Mh=new hr,hp=new Ke,Th=null,bh=0,Sh=0,wh=!1,hs=(1+Math.sqrt(5))/2,Qs=1/hs,up=[new w(-hs,Qs,0),new w(hs,Qs,0),new w(-Qs,0,hs),new w(Qs,0,hs),new w(0,hs,-Qs),new w(0,hs,Qs),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)],pm=new w,Dr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){let{size:a=256,position:o=pm}=s;Th=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Th,bh,Sh),this._renderer.xr.enabled=wh,e.scissorTest=!1,Sl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qs||e.mapping===is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Th=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:On,minFilter:On,generateMipmaps:!1,type:Lr,format:_i,colorSpace:Fn,depthBuffer:!1},i=dp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dp(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],c=[],l=[],h=a,u=a-4+1+cp.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);c.push(p);let v=1/p;d>a-4?v=cp[d-a+4-1]:d===0&&(v=0),l.push(v);let g=1/(p-2),f=-g,m=1+g,y=[f,f,m,f,m,m,f,f,m,m,f,m],_=6,x=6,M=3,b=2,P=1,O=new Float32Array(M*x*_),N=new Float32Array(b*x*_),B=new Float32Array(P*x*_);for(let L=0;L<_;L++){let q=L%3*2/3-1,X=L>2?0:-1,te=[q,X,0,q+2/3,X,0,q+2/3,X+1,0,q,X,0,q+2/3,X+1,0,q,X+1,0];O.set(te,M*x*L),N.set(y,b*x*L);let oe=[L,L,L,L,L,L];B.set(oe,P*x*L)}let R=new ut;R.setAttribute("position",new gn(O,M)),R.setAttribute("uv",new gn(N,b)),R.setAttribute("faceIndex",new gn(B,P)),o.push(R),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(s)),this._blurMaterial=(function(a,o,c){let l=new Float32Array(ja),h=new w(0,1,0);return new ti({name:"SphericalGaussianBlur",defines:{n:ja,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Pr,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new Qe(this._lodPlanes[0],e);this._renderer.compile(t,Mh)}_sceneToCubeUV(e,t,n,i,s){let a=new an(90,1,t,n),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,u=l.toneMapping;l.getClearColor(hp),l.toneMapping=dr,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(i),l.clearDepth(),l.setRenderTarget(null));let d=new _n({name:"PMREM.Background",side:ci,depthWrite:!1,depthTest:!1}),p=new Qe(new st,d),v=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,v=!0):(d.color.copy(hp),v=!0);for(let f=0;f<6;f++){let m=f%3;m===0?(a.up.set(0,o[f],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+c[f],s.y,s.z)):m===1?(a.up.set(0,0,o[f]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+c[f],s.z)):(a.up.set(0,o[f],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+c[f]));let y=this._cubeSize;Sl(i,m*y,f>2?y:0,y,y),l.setRenderTarget(i),v&&l.render(p,a),l.render(e,a)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=u,l.autoClear=h,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===qs||e.mapping===is;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=fp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pp());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new Qe(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Sl(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,Mh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=up[(i-s-1)%up.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Qe(this._lodPlanes[i],l),u=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,v=s/p,g=isFinite(s)?1+Math.floor(3*v):ja;g>ja&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let f=[],m=0;for(let x=0;x<ja;++x){let M=x/v,b=Math.exp(-M*M/2);f.push(b),x===0?m+=b:x<g&&(m+=2*b)}for(let x=0;x<f.length;x++)f[x]=f[x]/m;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=p,u.mipInt.value=y-n;let _=this._sizeLods[i];Sl(t,3*_*(i>y-4?i-y+4:0),4*(this._cubeSize-_),3*_,2*_),c.setRenderTarget(t),c.render(h,Mh)}};function dp(r,e,t){let n=new gi(r,e,t);return n.texture.mapping=Va,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sl(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function pp(){return new ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Pr,depthTest:!1,depthWrite:!1})}function fp(){return new ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pr,depthTest:!1,depthWrite:!1})}function Uh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function fm(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===ul||s===dl,o=s===qs||s===is;if(a||o){let c=e.get(i),l=c!==void 0?c.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==l)return t===null&&(t=new Dr(r)),c=a?t.fromEquirectangular(i,c):t.fromCubemap(i,c),c.texture.pmremVersion=i.pmremVersion,e.set(i,c),c.texture;if(c!==void 0)return c.texture;{let h=i.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new Dr(r)),c=a?t.fromEquirectangular(i):t.fromCubemap(i),c.texture.pmremVersion=i.pmremVersion,e.set(i,c),i.addEventListener("dispose",n),c.texture):null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function mm(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ds("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function gm(r,e,t,n){let i={},s=new WeakMap;function a(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let u in l.attributes)e.remove(l.attributes[u]);l.removeEventListener("dispose",a),delete i[l.id];let h=s.get(l);h&&(e.remove(h),s.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,u=c.attributes.position,d=0;if(h!==null){let g=h.array;d=h.version;for(let f=0,m=g.length;f<m;f+=3){let y=g[f+0],_=g[f+1],x=g[f+2];l.push(y,_,_,x,x,y)}}else{if(u===void 0)return;{let g=u.array;d=u.version;for(let f=0,m=g.length/3-1;f<m;f+=3){let y=f+0,_=f+1,x=f+2;l.push(y,_,_,x,x,y)}}}let p=new(gh(l)?Ma:jr)(l,1);p.version=d;let v=s.get(c);v&&e.remove(v),s.set(c,p)}return{get:function(c,l){return i[l.id]===!0||(l.addEventListener("dispose",a),i[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let h in l)e.update(l[h],r.ARRAY_BUFFER)},getWireframeAttribute:function(c){let l=s.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return s.get(c)}}}function vm(r,e,t){let n,i,s;function a(o,c,l){l!==0&&(r.drawElementsInstanced(n,c,i,o*s,l),t.update(c,n,l))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,s=o.bytesPerElement},this.render=function(o,c){r.drawElements(n,c,i,o*s),t.update(c,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,i,o,0,l);let h=0;for(let u=0;u<l;u++)h+=c[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,c,l,h){if(l===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,c[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,c,0,i,o,0,h,0,l);let d=0;for(let p=0;p<l;p++)d+=c[p]*h[p];t.update(d,n,1)}}}function ym(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function _m(r,e,t){let n=new WeakMap,i=new Jt;return{update:function(s,a,o){let c=s.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0,u=n.get(a);if(u===void 0||u.count!==h){let O=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",O)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],m=a.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),v===!0&&(y=3);let _=a.attributes.position.count*y,x=1;_>e.maxTextureSize&&(x=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*x*4*h),b=new _a(M,_,x,h);b.type=yi,b.needsUpdate=!0;let P=4*y;for(let N=0;N<h;N++){let B=g[N],R=f[N],L=m[N],q=_*x*4*N;for(let X=0;X<B.count;X++){let te=X*P;d===!0&&(i.fromBufferAttribute(B,X),M[q+te+0]=i.x,M[q+te+1]=i.y,M[q+te+2]=i.z,M[q+te+3]=0),p===!0&&(i.fromBufferAttribute(R,X),M[q+te+4]=i.x,M[q+te+5]=i.y,M[q+te+6]=i.z,M[q+te+7]=0),v===!0&&(i.fromBufferAttribute(L,X),M[q+te+8]=i.x,M[q+te+9]=i.y,M[q+te+10]=i.z,M[q+te+11]=L.itemSize===4?i.w:1)}}u={count:h,texture:b,size:new Me(_,x)},n.set(a,u),a.addEventListener("dispose",O)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",c)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function xm(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,c=a.geometry,l=e.get(a,c);if(i.get(l)!==o&&(e.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return l},dispose:function(){i=new WeakMap}}}var Dp=new Pn,mp=new wa(1,1),Np=new _a,Up=new Lo,Bp=new Ta,gp=[],vp=[],yp=new Float32Array(16),_p=new Float32Array(9),xp=new Float32Array(4);function ta(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=gp[i];if(s===void 0&&(s=new Float32Array(i),gp[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Dn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Nn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function El(r,e){let t=vp[e];t===void 0&&(t=new Int32Array(e),vp[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Mm(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Tm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;r.uniform2fv(this.addr,e),Nn(t,e)}}function bm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dn(t,e))return;r.uniform3fv(this.addr,e),Nn(t,e)}}function Sm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;r.uniform4fv(this.addr,e),Nn(t,e)}}function wm(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Nn(t,e)}else{if(Dn(t,n))return;xp.set(n),r.uniformMatrix2fv(this.addr,!1,xp),Nn(t,n)}}function Em(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Nn(t,e)}else{if(Dn(t,n))return;_p.set(n),r.uniformMatrix3fv(this.addr,!1,_p),Nn(t,n)}}function Am(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Nn(t,e)}else{if(Dn(t,n))return;yp.set(n),r.uniformMatrix4fv(this.addr,!1,yp),Nn(t,n)}}function Cm(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Rm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;r.uniform2iv(this.addr,e),Nn(t,e)}}function Im(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dn(t,e))return;r.uniform3iv(this.addr,e),Nn(t,e)}}function Pm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;r.uniform4iv(this.addr,e),Nn(t,e)}}function Lm(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Dm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;r.uniform2uiv(this.addr,e),Nn(t,e)}}function Nm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dn(t,e))return;r.uniform3uiv(this.addr,e),Nn(t,e)}}function Um(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;r.uniform4uiv(this.addr,e),Nn(t,e)}}function Bm(r,e,t){let n=this.cache,i=t.allocateTextureUnit(),s;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(mp.compareFunction=ph,s=mp):s=Dp,t.setTexture2D(e||s,i)}function Om(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Up,i)}function Fm(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Bp,i)}function zm(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Np,i)}function Gm(r,e){r.uniform1fv(this.addr,e)}function km(r,e){let t=ta(e,this.size,2);r.uniform2fv(this.addr,t)}function Vm(r,e){let t=ta(e,this.size,3);r.uniform3fv(this.addr,t)}function Hm(r,e){let t=ta(e,this.size,4);r.uniform4fv(this.addr,t)}function Wm(r,e){let t=ta(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Xm(r,e){let t=ta(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function jm(r,e){let t=ta(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function qm(r,e){r.uniform1iv(this.addr,e)}function Ym(r,e){r.uniform2iv(this.addr,e)}function Zm(r,e){r.uniform3iv(this.addr,e)}function Km(r,e){r.uniform4iv(this.addr,e)}function Jm(r,e){r.uniform1uiv(this.addr,e)}function $m(r,e){r.uniform2uiv(this.addr,e)}function Qm(r,e){r.uniform3uiv(this.addr,e)}function e0(r,e){r.uniform4uiv(this.addr,e)}function t0(r,e,t){let n=this.cache,i=e.length,s=El(t,i);Dn(n,s)||(r.uniform1iv(this.addr,s),Nn(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Dp,s[a])}function n0(r,e,t){let n=this.cache,i=e.length,s=El(t,i);Dn(n,s)||(r.uniform1iv(this.addr,s),Nn(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Up,s[a])}function i0(r,e,t){let n=this.cache,i=e.length,s=El(t,i);Dn(n,s)||(r.uniform1iv(this.addr,s),Nn(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Bp,s[a])}function r0(r,e,t){let n=this.cache,i=e.length,s=El(t,i);Dn(n,s)||(r.uniform1iv(this.addr,s),Nn(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Np,s[a])}var Ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return Mm;case 35664:return Tm;case 35665:return bm;case 35666:return Sm;case 35674:return wm;case 35675:return Em;case 35676:return Am;case 5124:case 35670:return Cm;case 35667:case 35671:return Rm;case 35668:case 35672:return Im;case 35669:case 35673:return Pm;case 5125:return Lm;case 36294:return Dm;case 36295:return Nm;case 36296:return Um;case 35678:case 36198:case 36298:case 36306:case 35682:return Bm;case 35679:case 36299:case 36307:return Om;case 35680:case 36300:case 36308:case 36293:return Fm;case 36289:case 36303:case 36311:case 36292:return zm}})(t.type)}},Ch=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return Gm;case 35664:return km;case 35665:return Vm;case 35666:return Hm;case 35674:return Wm;case 35675:return Xm;case 35676:return jm;case 5124:case 35670:return qm;case 35667:case 35671:return Ym;case 35668:case 35672:return Zm;case 35669:case 35673:return Km;case 5125:return Jm;case 36294:return $m;case 36295:return Qm;case 36296:return e0;case 35678:case 36198:case 36298:case 36306:case 35682:return t0;case 35679:case 36299:case 36307:return n0;case 35680:case 36300:case 36308:case 36293:return i0;case 36289:case 36303:case 36311:case 36292:return r0}})(t.type)}},Rh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},Eh=/(\w+)(\])?(\[|\.)?/g;function Mp(r,e){r.seq.push(e),r.map[e.id]=e}function s0(r,e,t){let n=r.name,i=n.length;for(Eh.lastIndex=0;;){let s=Eh.exec(n),a=Eh.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o|=0),l===void 0||l==="["&&a+2===i){Mp(t,l===void 0?new Ah(o,r,e):new Ch(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new Rh(o),Mp(t,h)),t=h}}}var ea=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);s0(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Tp(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var a0=0,bp=new Dt;function Sp(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=(r.getShaderInfoLog(e)||"").trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,c){let l=o.split(`
`),h=[],u=Math.max(c-6,0),d=Math.min(c+6,l.length);for(let p=u;p<d;p++){let v=p+1;h.push(`${v===c?">":" "} ${v}: ${l[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function o0(r,e){let t=(function(n){Xt._getMatrix(bp,Xt.workingColorSpace,n);let i=`mat3( ${bp.elements.map(s=>s.toFixed(4))} )`;switch(Xt.getTransfer(n)){case va:return[i,"LinearTransferOETF"];case rn:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function l0(r,e){let t;switch(e){case Ud:t="Linear";break;case Bd:t="Reinhard";break;case Od:t="Cineon";break;case vi:t="ACESFilmic";break;case zd:t="AgX";break;case Gd:t="Neutral";break;case Fd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wl=new w;function c0(){return Xt.getLuminanceCoefficients(wl),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${wl.x.toFixed(4)}, ${wl.y.toFixed(4)}, ${wl.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qa(r){return r!==""}function wp(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ep(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var h0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ih(r){return r.replace(h0,d0)}var u0=new Map;function d0(r,e){let t=zt[e];if(t===void 0){let n=u0.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return Ih(t)}var p0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ap(r){return r.replace(p0,f0)}function f0(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Cp(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function m0(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=(function(R){let L="SHADOWMAP_TYPE_BASIC";return R.shadowMapType===Cc?L="SHADOWMAP_TYPE_PCF":R.shadowMapType===Xs?L="SHADOWMAP_TYPE_PCF_SOFT":R.shadowMapType===Vi&&(L="SHADOWMAP_TYPE_VSM"),L})(t),l=(function(R){let L="ENVMAP_TYPE_CUBE";if(R.envMap)switch(R.envMapMode){case qs:case is:L="ENVMAP_TYPE_CUBE";break;case Va:L="ENVMAP_TYPE_CUBE_UV"}return L})(t),h=(function(R){let L="ENVMAP_MODE_REFLECTION";return R.envMap&&R.envMapMode===is&&(L="ENVMAP_MODE_REFRACTION"),L})(t),u=(function(R){let L="ENVMAP_BLENDING_NONE";if(R.envMap)switch(R.combine){case Ld:L="ENVMAP_BLENDING_MULTIPLY";break;case Dd:L="ENVMAP_BLENDING_MIX";break;case Nd:L="ENVMAP_BLENDING_ADD"}return L})(t),d=(function(R){let L=R.envMapCubeUVHeight;if(L===null)return null;let q=Math.log2(L)-2,X=1/L;return{texelWidth:1/(3*Math.max(Math.pow(2,q),112)),texelHeight:X,maxMip:q}})(t),p=(function(R){return[R.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",R.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qa).join(`
`)})(t),v=(function(R){let L=[];for(let q in R){let X=R[q];X!==!1&&L.push("#define "+q+" "+X)}return L.join(`
`)})(s),g=i.createProgram(),f,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(qa).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(qa).join(`
`),m.length>0&&(m+=`
`)):(f=[Cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qa).join(`
`),m=[Cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==dr?"#define TONE_MAPPING":"",t.toneMapping!==dr?zt.tonemapping_pars_fragment:"",t.toneMapping!==dr?l0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,o0("linearToOutputTexel",t.outputColorSpace),c0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qa).join(`
`)),a=Ih(a),a=wp(a,t),a=Ep(a,t),o=Ih(o),o=wp(o,t),o=Ep(o,t),a=Ap(a),o=Ap(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",t.glslVersion===fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=y+f+a,x=y+m+o,M=Tp(i,i.VERTEX_SHADER,_),b=Tp(i,i.FRAGMENT_SHADER,x);function P(R){if(r.debug.checkShaderErrors){let L=i.getProgramInfoLog(g)||"",q=i.getShaderInfoLog(M)||"",X=i.getShaderInfoLog(b)||"",te=L.trim(),oe=q.trim(),J=X.trim(),ue=!0,Ne=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(ue=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,M,b);else{let He=Sp(i,M,"vertex"),Se=Sp(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+te+`
`+He+`
`+Se)}else te!==""?console.warn("THREE.WebGLProgram: Program Info Log:",te):oe!==""&&J!==""||(Ne=!1);Ne&&(R.diagnostics={runnable:ue,programLog:te,vertexShader:{log:oe,prefix:f},fragmentShader:{log:J,prefix:m}})}i.deleteShader(M),i.deleteShader(b),O=new ea(i,g),N=(function(L,q){let X={},te=L.getProgramParameter(q,L.ACTIVE_ATTRIBUTES);for(let oe=0;oe<te;oe++){let J=L.getActiveAttrib(q,oe),ue=J.name,Ne=1;J.type===L.FLOAT_MAT2&&(Ne=2),J.type===L.FLOAT_MAT3&&(Ne=3),J.type===L.FLOAT_MAT4&&(Ne=4),X[ue]={type:J.type,location:L.getAttribLocation(q,ue),locationSize:Ne}}return X})(i,g)}let O,N;i.attachShader(g,M),i.attachShader(g,b),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g),this.getUniforms=function(){return O===void 0&&P(this),O},this.getAttributes=function(){return N===void 0&&P(this),N};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=i.getProgramParameter(g,37297)),B},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=a0++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=b,this}var g0=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Lh(e),t.set(e,n)),n}},Lh=class{constructor(e){this.id=g0++,this.code=e,this.usedTimes=0}};function v0(r,e,t,n,i,s,a){let o=new xa,c=new Ph,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(f){return l.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,m,y,_,x){let M=_.fog,b=x.geometry,P=f.isMeshStandardMaterial?_.environment:null,O=(f.isMeshStandardMaterial?t:e).get(f.envMap||P),N=O&&O.mapping===Va?O.image.height:null,B=v[f.type];f.precision!==null&&(p=i.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let R=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,L=R!==void 0?R.length:0,q,X,te,oe,J=0;if(b.morphAttributes.position!==void 0&&(J=1),b.morphAttributes.normal!==void 0&&(J=2),b.morphAttributes.color!==void 0&&(J=3),B){let j=Wi[B];q=j.vertexShader,X=j.fragmentShader}else q=f.vertexShader,X=f.fragmentShader,c.update(f),te=c.getVertexShaderID(f),oe=c.getFragmentShaderID(f);let ue=r.getRenderTarget(),Ne=r.state.buffers.depth.getReversed(),He=x.isInstancedMesh===!0,Se=x.isBatchedMesh===!0,ke=!!f.map,Re=!!f.matcap,Le=!!O,Ie=!!f.aoMap,Y=!!f.lightMap,ze=!!f.bumpMap,C=!!f.normalMap,S=!!f.displacementMap,H=!!f.emissiveMap,k=!!f.metalnessMap,E=!!f.roughnessMap,D=f.anisotropy>0,W=f.clearcoat>0,V=f.dispersion>0,ce=f.iridescence>0,Q=f.sheen>0,re=f.transmission>0,Ue=D&&!!f.anisotropyMap,Ge=W&&!!f.clearcoatMap,Pe=W&&!!f.clearcoatNormalMap,et=W&&!!f.clearcoatRoughnessMap,mt=ce&&!!f.iridescenceMap,_t=ce&&!!f.iridescenceThicknessMap,Nt=Q&&!!f.sheenColorMap,Pt=Q&&!!f.sheenRoughnessMap,Tt=!!f.specularMap,je=!!f.specularColorMap,vt=!!f.specularIntensityMap,F=re&&!!f.transmissionMap,de=re&&!!f.thicknessMap,ie=!!f.gradientMap,fe=!!f.alphaMap,K=f.alphaTest>0,le=!!f.alphaHash,me=!!f.extensions,I=dr;f.toneMapped&&(ue!==null&&ue.isXRRenderTarget!==!0||(I=r.toneMapping));let Te={shaderID:B,shaderType:f.type,shaderName:f.name,vertexShader:q,fragmentShader:X,defines:f.defines,customVertexShaderID:te,customFragmentShaderID:oe,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:Se,batchingColor:Se&&x._colorsTexture!==null,instancing:He,instancingColor:He&&x.instanceColor!==null,instancingMorph:He&&x.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ue===null?r.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Fn,alphaToCoverage:!!f.alphaToCoverage,map:ke,matcap:Re,envMap:Le,envMapMode:Le&&O.mapping,envMapCubeUVHeight:N,aoMap:Ie,lightMap:Y,bumpMap:ze,normalMap:C,displacementMap:d&&S,emissiveMap:H,normalMapObjectSpace:C&&f.normalMapType===jd,normalMapTangentSpace:C&&f.normalMapType===Xd,metalnessMap:k,roughnessMap:E,anisotropy:D,anisotropyMap:Ue,clearcoat:W,clearcoatMap:Ge,clearcoatNormalMap:Pe,clearcoatRoughnessMap:et,dispersion:V,iridescence:ce,iridescenceMap:mt,iridescenceThicknessMap:_t,sheen:Q,sheenColorMap:Nt,sheenRoughnessMap:Pt,specularMap:Tt,specularColorMap:je,specularIntensityMap:vt,transmission:re,transmissionMap:F,thicknessMap:de,gradientMap:ie,opaque:f.transparent===!1&&f.blending===za&&f.alphaToCoverage===!1,alphaMap:fe,alphaTest:K,alphaHash:le,combine:f.combine,mapUv:ke&&g(f.map.channel),aoMapUv:Ie&&g(f.aoMap.channel),lightMapUv:Y&&g(f.lightMap.channel),bumpMapUv:ze&&g(f.bumpMap.channel),normalMapUv:C&&g(f.normalMap.channel),displacementMapUv:S&&g(f.displacementMap.channel),emissiveMapUv:H&&g(f.emissiveMap.channel),metalnessMapUv:k&&g(f.metalnessMap.channel),roughnessMapUv:E&&g(f.roughnessMap.channel),anisotropyMapUv:Ue&&g(f.anisotropyMap.channel),clearcoatMapUv:Ge&&g(f.clearcoatMap.channel),clearcoatNormalMapUv:Pe&&g(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&g(f.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&g(f.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&g(f.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&g(f.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&g(f.sheenRoughnessMap.channel),specularMapUv:Tt&&g(f.specularMap.channel),specularColorMapUv:je&&g(f.specularColorMap.channel),specularIntensityMapUv:vt&&g(f.specularIntensityMap.channel),transmissionMapUv:F&&g(f.transmissionMap.channel),thicknessMapUv:de&&g(f.thicknessMap.channel),alphaMapUv:fe&&g(f.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(C||D),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!b.attributes.uv&&(ke||fe),fog:!!M,useFog:f.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:f.flatShading===!0&&f.wireframe===!1,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ne,skinning:x.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:J,numDirLights:m.directional.length,numPointLights:m.point.length,numSpotLights:m.spot.length,numSpotLightMaps:m.spotLightMap.length,numRectAreaLights:m.rectArea.length,numHemiLights:m.hemi.length,numDirLightShadows:m.directionalShadowMap.length,numPointLightShadows:m.pointShadowMap.length,numSpotLightShadows:m.spotShadowMap.length,numSpotLightShadowsWithMaps:m.numSpotLightShadowsWithMaps,numLightProbes:m.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:r.shadowMap.enabled&&y.length>0,shadowMapType:r.shadowMap.type,toneMapping:I,decodeVideoTexture:ke&&f.map.isVideoTexture===!0&&Xt.getTransfer(f.map.colorSpace)===rn,decodeVideoTextureEmissive:H&&f.emissiveMap.isVideoTexture===!0&&Xt.getTransfer(f.emissiveMap.colorSpace)===rn,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Gt,flipSided:f.side===ci,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:me&&f.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&f.extensions.multiDraw===!0||Se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te},getProgramCacheKey:function(f){let m=[];if(f.shaderID?m.push(f.shaderID):(m.push(f.customVertexShaderID),m.push(f.customFragmentShaderID)),f.defines!==void 0)for(let y in f.defines)m.push(y),m.push(f.defines[y]);return f.isRawShaderMaterial===!1&&((function(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)})(m,f),(function(y,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),y.push(o.mask)})(m,f),m.push(r.outputColorSpace)),m.push(f.customProgramCacheKey),m.join()},getUniforms:function(f){let m=v[f.type],y;if(m){let _=Wi[m];y=ip.clone(_.uniforms)}else y=f.uniforms;return y},acquireProgram:function(f,m){let y;for(let _=0,x=h.length;_<x;_++){let M=h[_];if(M.cacheKey===m){y=M,++y.usedTimes;break}}return y===void 0&&(y=new m0(r,m,f,s),h.push(y)),y},releaseProgram:function(f){if(--f.usedTimes===0){let m=h.indexOf(f);h[m]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){c.remove(f)},programs:h,dispose:function(){c.dispose()}}}function y0(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function _0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Rp(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Ip(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,c,l,h,u){let d=r[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:c,groupOrder:l,renderOrder:a.renderOrder,z:h,group:u},r[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=c,d.groupOrder=l,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,c,l,h,u){let d=s(a,o,c,l,h,u);c.transmission>0?n.push(d):c.transparent===!0?i.push(d):t.push(d)},unshift:function(a,o,c,l,h,u){let d=s(a,o,c,l,h,u);c.transmission>0?n.unshift(d):c.transparent===!0?i.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=r.length;a<o;a++){let c=r[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,o){t.length>1&&t.sort(a||_0),n.length>1&&n.sort(o||Rp),i.length>1&&i.sort(o||Rp)}}}function x0(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new Ip,r.set(e,[i])):t>=n.length?(i=new Ip,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function M0(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new w,color:new Ke};break;case"SpotLight":t={position:new w,direction:new w,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new w,halfWidth:new w,halfHeight:new w}}return r[e.id]=t,t}}}var T0=0;function b0(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function S0(r){let e=new M0,t=(function(){let o={};return{get:function(c){if(o[c.id]!==void 0)return o[c.id];let l;switch(c.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3}}return o[c.id]=l,l}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new w);let i=new w,s=new ht,a=new ht;return{setup:function(o){let c=0,l=0,h=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let u=0,d=0,p=0,v=0,g=0,f=0,m=0,y=0,_=0,x=0,M=0;o.sort(b0);for(let P=0,O=o.length;P<O;P++){let N=o[P],B=N.color,R=N.intensity,L=N.distance,q=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)c+=B.r*R,l+=B.g*R,h+=B.b*R;else if(N.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(N.sh.coefficients[X],R);M++}else if(N.isDirectionalLight){let X=e.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let te=N.shadow,oe=t.get(N);oe.shadowIntensity=te.intensity,oe.shadowBias=te.bias,oe.shadowNormalBias=te.normalBias,oe.shadowRadius=te.radius,oe.shadowMapSize=te.mapSize,n.directionalShadow[u]=oe,n.directionalShadowMap[u]=q,n.directionalShadowMatrix[u]=N.shadow.matrix,f++}n.directional[u]=X,u++}else if(N.isSpotLight){let X=e.get(N);X.position.setFromMatrixPosition(N.matrixWorld),X.color.copy(B).multiplyScalar(R),X.distance=L,X.coneCos=Math.cos(N.angle),X.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),X.decay=N.decay,n.spot[p]=X;let te=N.shadow;if(N.map&&(n.spotLightMap[_]=N.map,_++,te.updateMatrices(N),N.castShadow&&x++),n.spotLightMatrix[p]=te.matrix,N.castShadow){let oe=t.get(N);oe.shadowIntensity=te.intensity,oe.shadowBias=te.bias,oe.shadowNormalBias=te.normalBias,oe.shadowRadius=te.radius,oe.shadowMapSize=te.mapSize,n.spotShadow[p]=oe,n.spotShadowMap[p]=q,y++}p++}else if(N.isRectAreaLight){let X=e.get(N);X.color.copy(B).multiplyScalar(R),X.halfWidth.set(.5*N.width,0,0),X.halfHeight.set(0,.5*N.height,0),n.rectArea[v]=X,v++}else if(N.isPointLight){let X=e.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),X.distance=N.distance,X.decay=N.decay,N.castShadow){let te=N.shadow,oe=t.get(N);oe.shadowIntensity=te.intensity,oe.shadowBias=te.bias,oe.shadowNormalBias=te.normalBias,oe.shadowRadius=te.radius,oe.shadowMapSize=te.mapSize,oe.shadowCameraNear=te.camera.near,oe.shadowCameraFar=te.camera.far,n.pointShadow[d]=oe,n.pointShadowMap[d]=q,n.pointShadowMatrix[d]=N.shadow.matrix,m++}n.point[d]=X,d++}else if(N.isHemisphereLight){let X=e.get(N);X.skyColor.copy(N.color).multiplyScalar(R),X.groundColor.copy(N.groundColor).multiplyScalar(R),n.hemi[g]=X,g++}}v>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ze.LTC_FLOAT_1,n.rectAreaLTC2=Ze.LTC_FLOAT_2):(n.rectAreaLTC1=Ze.LTC_HALF_1,n.rectAreaLTC2=Ze.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=l,n.ambient[2]=h;let b=n.hash;b.directionalLength===u&&b.pointLength===d&&b.spotLength===p&&b.rectAreaLength===v&&b.hemiLength===g&&b.numDirectionalShadows===f&&b.numPointShadows===m&&b.numSpotShadows===y&&b.numSpotMaps===_&&b.numLightProbes===M||(n.directional.length=u,n.spot.length=p,n.rectArea.length=v,n.point.length=d,n.hemi.length=g,n.directionalShadow.length=f,n.directionalShadowMap.length=f,n.pointShadow.length=m,n.pointShadowMap.length=m,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=f,n.pointShadowMatrix.length=m,n.spotLightMatrix.length=y+_-x,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=x,n.numLightProbes=M,b.directionalLength=u,b.pointLength=d,b.spotLength=p,b.rectAreaLength=v,b.hemiLength=g,b.numDirectionalShadows=f,b.numPointShadows=m,b.numSpotShadows=y,b.numSpotMaps=_,b.numLightProbes=M,n.version=T0++)},setupView:function(o,c){let l=0,h=0,u=0,d=0,p=0,v=c.matrixWorldInverse;for(let g=0,f=o.length;g<f;g++){let m=o[g];if(m.isDirectionalLight){let y=n.directional[l];y.direction.setFromMatrixPosition(m.matrixWorld),i.setFromMatrixPosition(m.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(v),l++}else if(m.isSpotLight){let y=n.spot[u];y.position.setFromMatrixPosition(m.matrixWorld),y.position.applyMatrix4(v),y.direction.setFromMatrixPosition(m.matrixWorld),i.setFromMatrixPosition(m.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(v),u++}else if(m.isRectAreaLight){let y=n.rectArea[d];y.position.setFromMatrixPosition(m.matrixWorld),y.position.applyMatrix4(v),a.identity(),s.copy(m.matrixWorld),s.premultiply(v),a.extractRotation(s),y.halfWidth.set(.5*m.width,0,0),y.halfHeight.set(0,.5*m.height,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),d++}else if(m.isPointLight){let y=n.point[h];y.position.setFromMatrixPosition(m.matrixWorld),y.position.applyMatrix4(v),h++}else if(m.isHemisphereLight){let y=n.hemi[p];y.direction.setFromMatrixPosition(m.matrixWorld),y.direction.transformDirection(v),p++}}},state:n}}function Pp(r){let e=new S0(r),t=[],n=[],i={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){i.camera=s,t.length=0,n.length=0},state:i,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function w0(r){let e=new WeakMap;return{get:function(t,n=0){let i=e.get(t),s;return i===void 0?(s=new Pp(r),e.set(t,[s])):n>=i.length?(s=new Pp(r),i.push(s)):s=i[n],s},dispose:function(){e=new WeakMap}}}function E0(r,e,t){let n=new Sr,i=new Me,s=new Me,a=new Jt,o=new Cr({depthPacking:$s}),c=new Ko,l={},h=t.maxTextureSize,u={[Ir]:ci,[ci]:Ir,[Gt]:Gt},d=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let v=new ut;v.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Qe(v,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cc;let m=this.type;function y(b,P){let O=e.update(g);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new gi(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(P,null,O,d,g,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(P,null,O,p,g,null)}function _(b,P,O,N){let B=null,R=O.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)B=R;else if(B=O.isPointLight===!0?c:o,r.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let L=B.uuid,q=P.uuid,X=l[L];X===void 0&&(X={},l[L]=X);let te=X[q];te===void 0&&(te=B.clone(),X[q]=te,P.addEventListener("dispose",M)),B=te}return B.visible=P.visible,B.wireframe=P.wireframe,B.side=N===Vi?P.shadowSide!==null?P.shadowSide:P.side:P.shadowSide!==null?P.shadowSide:u[P.side],B.alphaMap=P.alphaMap,B.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,B.map=P.map,B.clipShadows=P.clipShadows,B.clippingPlanes=P.clippingPlanes,B.clipIntersection=P.clipIntersection,B.displacementMap=P.displacementMap,B.displacementScale=P.displacementScale,B.displacementBias=P.displacementBias,B.wireframeLinewidth=P.wireframeLinewidth,B.linewidth=P.linewidth,O.isPointLight===!0&&B.isMeshDistanceMaterial===!0&&(r.properties.get(B).light=O),B}function x(b,P,O,N,B){if(b.visible===!1)return;if(b.layers.test(P.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&B===Vi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,b.matrixWorld);let L=e.update(b),q=b.material;if(Array.isArray(q)){let X=L.groups;for(let te=0,oe=X.length;te<oe;te++){let J=X[te],ue=q[J.materialIndex];if(ue&&ue.visible){let Ne=_(b,ue,N,B);b.onBeforeShadow(r,b,P,O,L,Ne,J),r.renderBufferDirect(O,null,L,Ne,b,J),b.onAfterShadow(r,b,P,O,L,Ne,J)}}}else if(q.visible){let X=_(b,q,N,B);b.onBeforeShadow(r,b,P,O,L,X,null),r.renderBufferDirect(O,null,L,X,b,null),b.onAfterShadow(r,b,P,O,L,X,null)}}let R=b.children;for(let L=0,q=R.length;L<q;L++)x(R[L],P,O,N,B)}function M(b){b.target.removeEventListener("dispose",M);for(let P in l){let O=l[P],N=b.target.uuid;N in O&&(O[N].dispose(),delete O[N])}}this.render=function(b,P,O){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;let N=r.getRenderTarget(),B=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),L=r.state;L.setBlending(Pr),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let q=m!==Vi&&this.type===Vi,X=m===Vi&&this.type!==Vi;for(let te=0,oe=b.length;te<oe;te++){let J=b[te],ue=J.shadow;if(ue===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(ue.autoUpdate===!1&&ue.needsUpdate===!1)continue;i.copy(ue.mapSize);let Ne=ue.getFrameExtents();if(i.multiply(Ne),s.copy(ue.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Ne.x),i.x=s.x*Ne.x,ue.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Ne.y),i.y=s.y*Ne.y,ue.mapSize.y=s.y)),ue.map===null||q===!0||X===!0){let Se=this.type!==Vi?{minFilter:ai,magFilter:ai}:{};ue.map!==null&&ue.map.dispose(),ue.map=new gi(i.x,i.y,Se),ue.map.texture.name=J.name+".shadowMap",ue.camera.updateProjectionMatrix()}r.setRenderTarget(ue.map),r.clear();let He=ue.getViewportCount();for(let Se=0;Se<He;Se++){let ke=ue.getViewport(Se);a.set(s.x*ke.x,s.y*ke.y,s.x*ke.z,s.y*ke.w),L.viewport(a),ue.updateMatrices(J,Se),n=ue.getFrustum(),x(P,O,ue.camera,J,this.type)}ue.isPointLightShadow!==!0&&this.type===Vi&&y(ue,O),ue.needsUpdate=!1}m=this.type,f.needsUpdate=!1,r.setRenderTarget(N,B,R)}}var A0={[rl]:sl,[al]:cl,[ol]:hl,[ka]:ll,[sl]:rl,[cl]:al,[hl]:ol,[ll]:ka};function C0(r,e){let t=new function(){let E=!1,D=new Jt,W=null,V=new Jt(0,0,0,0);return{setMask:function(ce){W===ce||E||(r.colorMask(ce,ce,ce,ce),W=ce)},setLocked:function(ce){E=ce},setClear:function(ce,Q,re,Ue,Ge){Ge===!0&&(ce*=Ue,Q*=Ue,re*=Ue),D.set(ce,Q,re,Ue),V.equals(D)===!1&&(r.clearColor(ce,Q,re,Ue),V.copy(D))},reset:function(){E=!1,W=null,V.set(-1,0,0,0)}}},n=new function(){let E=!1,D=!1,W=null,V=null,ce=null;return{setReversed:function(Q){if(D!==Q){let re=e.get("EXT_clip_control");Q?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT),D=Q;let Ue=ce;ce=null,this.setClear(Ue)}},getReversed:function(){return D},setTest:function(Q){Q?Le(r.DEPTH_TEST):Ie(r.DEPTH_TEST)},setMask:function(Q){W===Q||E||(r.depthMask(Q),W=Q)},setFunc:function(Q){if(D&&(Q=A0[Q]),V!==Q){switch(Q){case rl:r.depthFunc(r.NEVER);break;case sl:r.depthFunc(r.ALWAYS);break;case al:r.depthFunc(r.LESS);break;case ka:r.depthFunc(r.LEQUAL);break;case ol:r.depthFunc(r.EQUAL);break;case ll:r.depthFunc(r.GEQUAL);break;case cl:r.depthFunc(r.GREATER);break;case hl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}V=Q}},setLocked:function(Q){E=Q},setClear:function(Q){ce!==Q&&(D&&(Q=1-Q),r.clearDepth(Q),ce=Q)},reset:function(){E=!1,W=null,V=null,ce=null,D=!1}}},i=new function(){let E=!1,D=null,W=null,V=null,ce=null,Q=null,re=null,Ue=null,Ge=null;return{setTest:function(Pe){E||(Pe?Le(r.STENCIL_TEST):Ie(r.STENCIL_TEST))},setMask:function(Pe){D===Pe||E||(r.stencilMask(Pe),D=Pe)},setFunc:function(Pe,et,mt){W===Pe&&V===et&&ce===mt||(r.stencilFunc(Pe,et,mt),W=Pe,V=et,ce=mt)},setOp:function(Pe,et,mt){Q===Pe&&re===et&&Ue===mt||(r.stencilOp(Pe,et,mt),Q=Pe,re=et,Ue=mt)},setLocked:function(Pe){E=Pe},setClear:function(Pe){Ge!==Pe&&(r.clearStencil(Pe),Ge=Pe)},reset:function(){E=!1,D=null,W=null,V=null,ce=null,Q=null,re=null,Ue=null,Ge=null}}},s=new WeakMap,a=new WeakMap,o={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,v=null,g=null,f=null,m=null,y=null,_=null,x=new Ke(0,0,0),M=0,b=!1,P=null,O=null,N=null,B=null,R=null,L=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,X=0,te=r.getParameter(r.VERSION);te.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(te)[1]),q=X>=1):te.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),q=X>=2);let oe=null,J={},ue=r.getParameter(r.SCISSOR_BOX),Ne=r.getParameter(r.VIEWPORT),He=new Jt().fromArray(ue),Se=new Jt().fromArray(Ne);function ke(E,D,W,V){let ce=new Uint8Array(4),Q=r.createTexture();r.bindTexture(E,Q),r.texParameteri(E,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(E,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let re=0;re<W;re++)E===r.TEXTURE_3D||E===r.TEXTURE_2D_ARRAY?r.texImage3D(D,0,r.RGBA,1,1,V,0,r.RGBA,r.UNSIGNED_BYTE,ce):r.texImage2D(D+re,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ce);return Q}let Re={};function Le(E){o[E]!==!0&&(r.enable(E),o[E]=!0)}function Ie(E){o[E]!==!1&&(r.disable(E),o[E]=!1)}Re[r.TEXTURE_2D]=ke(r.TEXTURE_2D,r.TEXTURE_2D,1),Re[r.TEXTURE_CUBE_MAP]=ke(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[r.TEXTURE_2D_ARRAY]=ke(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Re[r.TEXTURE_3D]=ke(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),i.setClear(0),Le(r.DEPTH_TEST),n.setFunc(ka),S(!1),H(Ac),Le(r.CULL_FACE),C(Pr);let Y={[js]:r.FUNC_ADD,[pd]:r.FUNC_SUBTRACT,[fd]:r.FUNC_REVERSE_SUBTRACT};Y[md]=r.MIN,Y[gd]=r.MAX;let ze={[vd]:r.ZERO,[yd]:r.ONE,[_d]:r.SRC_COLOR,[Md]:r.SRC_ALPHA,[Ad]:r.SRC_ALPHA_SATURATE,[wd]:r.DST_COLOR,[bd]:r.DST_ALPHA,[xd]:r.ONE_MINUS_SRC_COLOR,[Td]:r.ONE_MINUS_SRC_ALPHA,[Ed]:r.ONE_MINUS_DST_COLOR,[Sd]:r.ONE_MINUS_DST_ALPHA,[Cd]:r.CONSTANT_COLOR,[Rd]:r.ONE_MINUS_CONSTANT_COLOR,[Id]:r.CONSTANT_ALPHA,[Pd]:r.ONE_MINUS_CONSTANT_ALPHA};function C(E,D,W,V,ce,Q,re,Ue,Ge,Pe){if(E!==Pr){if(d===!1&&(Le(r.BLEND),d=!0),E===dd)ce=ce||D,Q=Q||W,re=re||V,D===v&&ce===m||(r.blendEquationSeparate(Y[D],Y[ce]),v=D,m=ce),W===g&&V===f&&Q===y&&re===_||(r.blendFuncSeparate(ze[W],ze[V],ze[Q],ze[re]),g=W,f=V,y=Q,_=re),Ue.equals(x)!==!1&&Ge===M||(r.blendColor(Ue.r,Ue.g,Ue.b,Ge),x.copy(Ue),M=Ge),p=E,b=!1;else if(E!==p||Pe!==b){if(v===js&&m===js||(r.blendEquation(r.FUNC_ADD),v=js,m=js),Pe)switch(E){case za:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ga:r.blendFunc(r.ONE,r.ONE);break;case Rc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ic:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",E)}else switch(E){case za:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ga:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Rc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ic:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",E)}g=null,f=null,y=null,_=null,x.set(0,0,0),M=0,p=E,b=Pe}}else d===!0&&(Ie(r.BLEND),d=!1)}function S(E){P!==E&&(E?r.frontFace(r.CW):r.frontFace(r.CCW),P=E)}function H(E){E!==hd?(Le(r.CULL_FACE),E!==O&&(E===Ac?r.cullFace(r.BACK):E===ud?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ie(r.CULL_FACE),O=E}function k(E,D,W){E?(Le(r.POLYGON_OFFSET_FILL),B===D&&R===W||(r.polygonOffset(D,W),B=D,R=W)):Ie(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:i},enable:Le,disable:Ie,bindFramebuffer:function(E,D){return c[E]!==D&&(r.bindFramebuffer(E,D),c[E]=D,E===r.DRAW_FRAMEBUFFER&&(c[r.FRAMEBUFFER]=D),E===r.FRAMEBUFFER&&(c[r.DRAW_FRAMEBUFFER]=D),!0)},drawBuffers:function(E,D){let W=h,V=!1;if(E){W=l.get(D),W===void 0&&(W=[],l.set(D,W));let ce=E.textures;if(W.length!==ce.length||W[0]!==r.COLOR_ATTACHMENT0){for(let Q=0,re=ce.length;Q<re;Q++)W[Q]=r.COLOR_ATTACHMENT0+Q;W.length=ce.length,V=!0}}else W[0]!==r.BACK&&(W[0]=r.BACK,V=!0);V&&r.drawBuffers(W)},useProgram:function(E){return u!==E&&(r.useProgram(E),u=E,!0)},setBlending:C,setMaterial:function(E,D){E.side===Gt?Ie(r.CULL_FACE):Le(r.CULL_FACE);let W=E.side===ci;D&&(W=!W),S(W),E.blending===za&&E.transparent===!1?C(Pr):C(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),n.setFunc(E.depthFunc),n.setTest(E.depthTest),n.setMask(E.depthWrite),t.setMask(E.colorWrite);let V=E.stencilWrite;i.setTest(V),V&&(i.setMask(E.stencilWriteMask),i.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),i.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),k(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?Le(r.SAMPLE_ALPHA_TO_COVERAGE):Ie(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:S,setCullFace:H,setLineWidth:function(E){E!==N&&(q&&r.lineWidth(E),N=E)},setPolygonOffset:k,setScissorTest:function(E){E?Le(r.SCISSOR_TEST):Ie(r.SCISSOR_TEST)},activeTexture:function(E){E===void 0&&(E=r.TEXTURE0+L-1),oe!==E&&(r.activeTexture(E),oe=E)},bindTexture:function(E,D,W){W===void 0&&(W=oe===null?r.TEXTURE0+L-1:oe);let V=J[W];V===void 0&&(V={type:void 0,texture:void 0},J[W]=V),V.type===E&&V.texture===D||(oe!==W&&(r.activeTexture(W),oe=W),r.bindTexture(E,D||Re[E]),V.type=E,V.texture=D)},unbindTexture:function(){let E=J[oe];E!==void 0&&E.type!==void 0&&(r.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}},compressedTexImage3D:function(){try{r.compressedTexImage3D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texImage2D:function(){try{r.texImage2D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texImage3D:function(){try{r.texImage3D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}},updateUBOMapping:function(E,D){let W=a.get(D);W===void 0&&(W=new WeakMap,a.set(D,W));let V=W.get(E);V===void 0&&(V=r.getUniformBlockIndex(D,E.name),W.set(E,V))},uniformBlockBinding:function(E,D){let W=a.get(D).get(E);s.get(D)!==W&&(r.uniformBlockBinding(D,W,E.__bindingPointIndex),s.set(D,W))},texStorage2D:function(){try{r.texStorage2D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texStorage3D:function(){try{r.texStorage3D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texSubImage2D:function(){try{r.texSubImage2D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texSubImage3D:function(){try{r.texSubImage3D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}},scissor:function(E){He.equals(E)===!1&&(r.scissor(E.x,E.y,E.z,E.w),He.copy(E))},viewport:function(E){Se.equals(E)===!1&&(r.viewport(E.x,E.y,E.z,E.w),Se.copy(E))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},oe=null,J={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,v=null,g=null,f=null,m=null,y=null,_=null,x=new Ke(0,0,0),M=0,b=!1,P=null,O=null,N=null,B=null,R=null,He.set(0,0,r.canvas.width,r.canvas.height),Se.set(0,0,r.canvas.width,r.canvas.height),t.reset(),n.reset(),i.reset()}}}function R0(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new Me,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,S){return p?new OffscreenCanvas(C,S):Ls("canvas")}function g(C,S,H){let k=1,E=ze(C);if((E.width>H||E.height>H)&&(k=H/Math.max(E.width,E.height)),k<1){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let D=Math.floor(k*E.width),W=Math.floor(k*E.height);u===void 0&&(u=v(D,W));let V=S?v(D,W):u;return V.width=D,V.height=W,V.getContext("2d").drawImage(C,0,0,D,W),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+E.width+"x"+E.height+") to ("+D+"x"+W+")."),V}return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+E.width+"x"+E.height+")."),C}return C}function f(C){return C.generateMipmaps}function m(C){r.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(C,S,H,k,E=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let D=S;if(S===r.RED&&(H===r.FLOAT&&(D=r.R32F),H===r.HALF_FLOAT&&(D=r.R16F),H===r.UNSIGNED_BYTE&&(D=r.R8)),S===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&(D=r.R8UI),H===r.UNSIGNED_SHORT&&(D=r.R16UI),H===r.UNSIGNED_INT&&(D=r.R32UI),H===r.BYTE&&(D=r.R8I),H===r.SHORT&&(D=r.R16I),H===r.INT&&(D=r.R32I)),S===r.RG&&(H===r.FLOAT&&(D=r.RG32F),H===r.HALF_FLOAT&&(D=r.RG16F),H===r.UNSIGNED_BYTE&&(D=r.RG8)),S===r.RG_INTEGER&&(H===r.UNSIGNED_BYTE&&(D=r.RG8UI),H===r.UNSIGNED_SHORT&&(D=r.RG16UI),H===r.UNSIGNED_INT&&(D=r.RG32UI),H===r.BYTE&&(D=r.RG8I),H===r.SHORT&&(D=r.RG16I),H===r.INT&&(D=r.RG32I)),S===r.RGB_INTEGER&&(H===r.UNSIGNED_BYTE&&(D=r.RGB8UI),H===r.UNSIGNED_SHORT&&(D=r.RGB16UI),H===r.UNSIGNED_INT&&(D=r.RGB32UI),H===r.BYTE&&(D=r.RGB8I),H===r.SHORT&&(D=r.RGB16I),H===r.INT&&(D=r.RGB32I)),S===r.RGBA_INTEGER&&(H===r.UNSIGNED_BYTE&&(D=r.RGBA8UI),H===r.UNSIGNED_SHORT&&(D=r.RGBA16UI),H===r.UNSIGNED_INT&&(D=r.RGBA32UI),H===r.BYTE&&(D=r.RGBA8I),H===r.SHORT&&(D=r.RGBA16I),H===r.INT&&(D=r.RGBA32I)),S===r.RGB&&(H===r.UNSIGNED_INT_5_9_9_9_REV&&(D=r.RGB9_E5),H===r.UNSIGNED_INT_10F_11F_11F_REV&&(D=r.R11F_G11F_B10F)),S===r.RGBA){let W=E?va:Xt.getTransfer(k);H===r.FLOAT&&(D=r.RGBA32F),H===r.HALF_FLOAT&&(D=r.RGBA16F),H===r.UNSIGNED_BYTE&&(D=W===rn?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT_4_4_4_4&&(D=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&(D=r.RGB5_A1)}return D!==r.R16F&&D!==r.R32F&&D!==r.RG16F&&D!==r.RG32F&&D!==r.RGBA16F&&D!==r.RGBA32F||e.get("EXT_color_buffer_float"),D}function x(C,S){let H;return C?S===null||S===ss||S===Ks?H=r.DEPTH24_STENCIL8:S===yi?H=r.DEPTH32F_STENCIL8:S===Zs&&(H=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ss||S===Ks?H=r.DEPTH_COMPONENT24:S===yi?H=r.DEPTH_COMPONENT32F:S===Zs&&(H=r.DEPTH_COMPONENT16),H}function M(C,S){return f(C)===!0||C.isFramebufferTexture&&C.minFilter!==ai&&C.minFilter!==On?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function b(C){let S=C.target;S.removeEventListener("dispose",b),(function(H){let k=n.get(H);if(k.__webglInit===void 0)return;let E=H.source,D=d.get(E);if(D){let W=D[k.__cacheKey];W.usedTimes--,W.usedTimes===0&&O(H),Object.keys(D).length===0&&d.delete(E)}n.remove(H)})(S),S.isVideoTexture&&h.delete(S)}function P(C){let S=C.target;S.removeEventListener("dispose",P),(function(H){let k=n.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),n.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(k.__webglFramebuffer[D]))for(let W=0;W<k.__webglFramebuffer[D].length;W++)r.deleteFramebuffer(k.__webglFramebuffer[D][W]);else r.deleteFramebuffer(k.__webglFramebuffer[D]);k.__webglDepthbuffer&&r.deleteRenderbuffer(k.__webglDepthbuffer[D])}else{if(Array.isArray(k.__webglFramebuffer))for(let D=0;D<k.__webglFramebuffer.length;D++)r.deleteFramebuffer(k.__webglFramebuffer[D]);else r.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&r.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&r.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let D=0;D<k.__webglColorRenderbuffer.length;D++)k.__webglColorRenderbuffer[D]&&r.deleteRenderbuffer(k.__webglColorRenderbuffer[D]);k.__webglDepthRenderbuffer&&r.deleteRenderbuffer(k.__webglDepthRenderbuffer)}let E=H.textures;for(let D=0,W=E.length;D<W;D++){let V=n.get(E[D]);V.__webglTexture&&(r.deleteTexture(V.__webglTexture),a.memory.textures--),n.remove(E[D])}n.remove(H)})(S)}function O(C){let S=n.get(C);r.deleteTexture(S.__webglTexture);let H=C.source;delete d.get(H)[S.__cacheKey],a.memory.textures--}let N=0;function B(C,S){let H=n.get(C);if(C.isVideoTexture&&(function(k){let E=a.render.frame;h.get(k)!==E&&(h.set(k,E),k.update())})(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let k=C.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(k.complete!==!1)return void J(H,C,S);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+S)}let R={[Tn]:r.REPEAT,[Mr]:r.CLAMP_TO_EDGE,[Ps]:r.MIRRORED_REPEAT},L={[ai]:r.NEAREST,[pl]:r.NEAREST_MIPMAP_NEAREST,[rs]:r.NEAREST_MIPMAP_LINEAR,[On]:r.LINEAR,[Ys]:r.LINEAR_MIPMAP_NEAREST,[ii]:r.LINEAR_MIPMAP_LINEAR},q={[qd]:r.NEVER,[Qd]:r.ALWAYS,[Yd]:r.LESS,[ph]:r.LEQUAL,[Zd]:r.EQUAL,[$d]:r.GEQUAL,[Kd]:r.GREATER,[Jd]:r.NOTEQUAL};function X(C,S){if(S.type!==yi||e.has("OES_texture_float_linear")!==!1||S.magFilter!==On&&S.magFilter!==Ys&&S.magFilter!==rs&&S.magFilter!==ii&&S.minFilter!==On&&S.minFilter!==Ys&&S.minFilter!==rs&&S.minFilter!==ii||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,R[S.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,R[S.wrapT]),C!==r.TEXTURE_3D&&C!==r.TEXTURE_2D_ARRAY||r.texParameteri(C,r.TEXTURE_WRAP_R,R[S.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,L[S.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,L[S.minFilter]),S.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,q[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ai||S.minFilter!==rs&&S.minFilter!==ii||S.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");r.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function te(C,S){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",b));let k=S.source,E=d.get(k);E===void 0&&(E={},d.set(k,E));let D=(function(W){let V=[];return V.push(W.wrapS),V.push(W.wrapT),V.push(W.wrapR||0),V.push(W.magFilter),V.push(W.minFilter),V.push(W.anisotropy),V.push(W.internalFormat),V.push(W.format),V.push(W.type),V.push(W.generateMipmaps),V.push(W.premultiplyAlpha),V.push(W.flipY),V.push(W.unpackAlignment),V.push(W.colorSpace),V.join()})(S);if(D!==C.__cacheKey){E[D]===void 0&&(E[D]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,H=!0),E[D].usedTimes++;let W=E[C.__cacheKey];W!==void 0&&(E[C.__cacheKey].usedTimes--,W.usedTimes===0&&O(S)),C.__cacheKey=D,C.__webglTexture=E[D].texture}return H}function oe(C,S,H){return Math.floor(Math.floor(C/H)/S)}function J(C,S,H){let k=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(k=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(k=r.TEXTURE_3D);let E=te(C,S),D=S.source;t.bindTexture(k,C.__webglTexture,r.TEXTURE0+H);let W=n.get(D);if(D.version!==W.__version||E===!0){t.activeTexture(r.TEXTURE0+H);let V=Xt.getPrimaries(Xt.workingColorSpace),ce=S.colorSpace===as?null:Xt.getPrimaries(S.colorSpace),Q=S.colorSpace===as||V===ce?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let re=g(S.image,!1,i.maxTextureSize);re=Y(S,re);let Ue=s.convert(S.format,S.colorSpace),Ge=s.convert(S.type),Pe,et=_(S.internalFormat,Ue,Ge,S.colorSpace,S.isVideoTexture);X(k,S);let mt=S.mipmaps,_t=S.isVideoTexture!==!0,Nt=W.__version===void 0||E===!0,Pt=D.dataReady,Tt=M(S,re);if(S.isDepthTexture)et=x(S.format===Wa,S.type),Nt&&(_t?t.texStorage2D(r.TEXTURE_2D,1,et,re.width,re.height):t.texImage2D(r.TEXTURE_2D,0,et,re.width,re.height,0,Ue,Ge,null));else if(S.isDataTexture)if(mt.length>0){_t&&Nt&&t.texStorage2D(r.TEXTURE_2D,Tt,et,mt[0].width,mt[0].height);for(let je=0,vt=mt.length;je<vt;je++)Pe=mt[je],_t?Pt&&t.texSubImage2D(r.TEXTURE_2D,je,0,0,Pe.width,Pe.height,Ue,Ge,Pe.data):t.texImage2D(r.TEXTURE_2D,je,et,Pe.width,Pe.height,0,Ue,Ge,Pe.data);S.generateMipmaps=!1}else _t?(Nt&&t.texStorage2D(r.TEXTURE_2D,Tt,et,re.width,re.height),Pt&&(function(je,vt,F,de){let ie=je.updateRanges;if(ie.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,vt.width,vt.height,F,de,vt.data);else{ie.sort((I,Te)=>I.start-Te.start);let fe=0;for(let I=1;I<ie.length;I++){let Te=ie[fe],j=ie[I],Z=Te.start+Te.count,be=oe(j.start,vt.width,4),ye=oe(Te.start,vt.width,4);j.start<=Z+1&&be===ye&&oe(j.start+j.count-1,vt.width,4)===be?Te.count=Math.max(Te.count,j.start+j.count-Te.start):(++fe,ie[fe]=j)}ie.length=fe+1;let K=r.getParameter(r.UNPACK_ROW_LENGTH),le=r.getParameter(r.UNPACK_SKIP_PIXELS),me=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,vt.width);for(let I=0,Te=ie.length;I<Te;I++){let j=ie[I],Z=Math.floor(j.start/4),be=Math.ceil(j.count/4),ye=Z%vt.width,we=Math.floor(Z/vt.width),Ce=be;r.pixelStorei(r.UNPACK_SKIP_PIXELS,ye),r.pixelStorei(r.UNPACK_SKIP_ROWS,we),t.texSubImage2D(r.TEXTURE_2D,0,ye,we,Ce,1,F,de,vt.data)}je.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,K),r.pixelStorei(r.UNPACK_SKIP_PIXELS,le),r.pixelStorei(r.UNPACK_SKIP_ROWS,me)}})(S,re,Ue,Ge)):t.texImage2D(r.TEXTURE_2D,0,et,re.width,re.height,0,Ue,Ge,re.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){_t&&Nt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Tt,et,mt[0].width,mt[0].height,re.depth);for(let je=0,vt=mt.length;je<vt;je++)if(Pe=mt[je],S.format!==_i)if(Ue!==null)if(_t){if(Pt)if(S.layerUpdates.size>0){let F=xh(Pe.width,Pe.height,S.format,S.type);for(let de of S.layerUpdates){let ie=Pe.data.subarray(de*F/Pe.data.BYTES_PER_ELEMENT,(de+1)*F/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,je,0,0,de,Pe.width,Pe.height,1,Ue,ie)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,je,0,0,0,Pe.width,Pe.height,re.depth,Ue,Pe.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,je,et,Pe.width,Pe.height,re.depth,0,Pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Pt&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,je,0,0,0,Pe.width,Pe.height,re.depth,Ue,Ge,Pe.data):t.texImage3D(r.TEXTURE_2D_ARRAY,je,et,Pe.width,Pe.height,re.depth,0,Ue,Ge,Pe.data)}else{_t&&Nt&&t.texStorage2D(r.TEXTURE_2D,Tt,et,mt[0].width,mt[0].height);for(let je=0,vt=mt.length;je<vt;je++)Pe=mt[je],S.format!==_i?Ue!==null?_t?Pt&&t.compressedTexSubImage2D(r.TEXTURE_2D,je,0,0,Pe.width,Pe.height,Ue,Pe.data):t.compressedTexImage2D(r.TEXTURE_2D,je,et,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Pt&&t.texSubImage2D(r.TEXTURE_2D,je,0,0,Pe.width,Pe.height,Ue,Ge,Pe.data):t.texImage2D(r.TEXTURE_2D,je,et,Pe.width,Pe.height,0,Ue,Ge,Pe.data)}else if(S.isDataArrayTexture)if(_t){if(Nt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Tt,et,re.width,re.height,re.depth),Pt)if(S.layerUpdates.size>0){let je=xh(re.width,re.height,S.format,S.type);for(let vt of S.layerUpdates){let F=re.data.subarray(vt*je/re.data.BYTES_PER_ELEMENT,(vt+1)*je/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,vt,re.width,re.height,1,Ue,Ge,F)}S.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Ue,Ge,re.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,et,re.width,re.height,re.depth,0,Ue,Ge,re.data);else if(S.isData3DTexture)_t?(Nt&&t.texStorage3D(r.TEXTURE_3D,Tt,et,re.width,re.height,re.depth),Pt&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Ue,Ge,re.data)):t.texImage3D(r.TEXTURE_3D,0,et,re.width,re.height,re.depth,0,Ue,Ge,re.data);else if(S.isFramebufferTexture){if(Nt)if(_t)t.texStorage2D(r.TEXTURE_2D,Tt,et,re.width,re.height);else{let je=re.width,vt=re.height;for(let F=0;F<Tt;F++)t.texImage2D(r.TEXTURE_2D,F,et,je,vt,0,Ue,Ge,null),je>>=1,vt>>=1}}else if(mt.length>0){if(_t&&Nt){let je=ze(mt[0]);t.texStorage2D(r.TEXTURE_2D,Tt,et,je.width,je.height)}for(let je=0,vt=mt.length;je<vt;je++)Pe=mt[je],_t?Pt&&t.texSubImage2D(r.TEXTURE_2D,je,0,0,Ue,Ge,Pe):t.texImage2D(r.TEXTURE_2D,je,et,Ue,Ge,Pe);S.generateMipmaps=!1}else if(_t){if(Nt){let je=ze(re);t.texStorage2D(r.TEXTURE_2D,Tt,et,je.width,je.height)}Pt&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ue,Ge,re)}else t.texImage2D(r.TEXTURE_2D,0,et,Ue,Ge,re);f(S)&&m(k),W.__version=D.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ue(C,S,H,k,E,D){let W=s.convert(H.format,H.colorSpace),V=s.convert(H.type),ce=_(H.internalFormat,W,V,H.colorSpace),Q=n.get(S),re=n.get(H);if(re.__renderTarget=S,!Q.__hasExternalTextures){let Ue=Math.max(1,S.width>>D),Ge=Math.max(1,S.height>>D);E===r.TEXTURE_3D||E===r.TEXTURE_2D_ARRAY?t.texImage3D(E,D,ce,Ue,Ge,S.depth,0,W,V,null):t.texImage2D(E,D,ce,Ue,Ge,0,W,V,null)}t.bindFramebuffer(r.FRAMEBUFFER,C),Ie(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,k,E,re.__webglTexture,0,Le(S)):(E===r.TEXTURE_2D||E>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&E<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,k,E,re.__webglTexture,D),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ne(C,S,H){if(r.bindRenderbuffer(r.RENDERBUFFER,C),S.depthBuffer){let k=S.depthTexture,E=k&&k.isDepthTexture?k.type:null,D=x(S.stencilBuffer,E),W=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,V=Le(S);Ie(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,V,D,S.width,S.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,V,D,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,D,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,W,r.RENDERBUFFER,C)}else{let k=S.textures;for(let E=0;E<k.length;E++){let D=k[E],W=s.convert(D.format,D.colorSpace),V=s.convert(D.type),ce=_(D.internalFormat,W,V,D.colorSpace),Q=Le(S);H&&Ie(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Q,ce,S.width,S.height):Ie(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Q,ce,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,ce,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function He(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,C),!S.depthTexture||!S.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let H=n.get(S.depthTexture);H.__renderTarget=S,H.__webglTexture&&S.depthTexture.image.width===S.width&&S.depthTexture.image.height===S.height||(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),B(S.depthTexture,0);let k=H.__webglTexture,E=Le(S);if(S.depthTexture.format===Ha)Ie(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,k,0,E):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,k,0);else{if(S.depthTexture.format!==Wa)throw new Error("Unknown depthTexture format");Ie(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,k,0,E):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,k,0)}}function Se(C){let S=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let k=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),k){let E=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,k.removeEventListener("dispose",E)};k.addEventListener("dispose",E),S.__depthDisposeCallback=E}S.__boundDepthTexture=k}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let k=C.texture.mipmaps;k&&k.length>0?He(S.__webglFramebuffer[0],C):He(S.__webglFramebuffer,C)}else if(H){S.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[k]),S.__webglDepthbuffer[k]===void 0)S.__webglDepthbuffer[k]=r.createRenderbuffer(),Ne(S.__webglDepthbuffer[k],C,!1);else{let E=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,D=S.__webglDepthbuffer[k];r.bindRenderbuffer(r.RENDERBUFFER,D),r.framebufferRenderbuffer(r.FRAMEBUFFER,E,r.RENDERBUFFER,D)}}else{let k=C.texture.mipmaps;if(k&&k.length>0?t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),Ne(S.__webglDepthbuffer,C,!1);else{let E=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,D=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,D),r.framebufferRenderbuffer(r.FRAMEBUFFER,E,r.RENDERBUFFER,D)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}let ke=[],Re=[];function Le(C){return Math.min(i.maxSamples,C.samples)}function Ie(C){let S=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Y(C,S){let H=C.colorSpace,k=C.format,E=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Fn&&H!==as&&(Xt.getTransfer(H)===rn?k===_i&&E===Hi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}function ze(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=function(){let C=N;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),N+=1,C},this.resetTextureUnits=function(){N=0},this.setTexture2D=B,this.setTexture2DArray=function(C,S){let H=n.get(C);C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version?J(H,C,S):t.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+S)},this.setTexture3D=function(C,S){let H=n.get(C);C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version?J(H,C,S):t.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+S)},this.setTextureCube=function(C,S){let H=n.get(C);C.version>0&&H.__version!==C.version?(function(k,E,D){if(E.image.length!==6)return;let W=te(k,E),V=E.source;t.bindTexture(r.TEXTURE_CUBE_MAP,k.__webglTexture,r.TEXTURE0+D);let ce=n.get(V);if(V.version!==ce.__version||W===!0){t.activeTexture(r.TEXTURE0+D);let Q=Xt.getPrimaries(Xt.workingColorSpace),re=E.colorSpace===as?null:Xt.getPrimaries(E.colorSpace),Ue=E.colorSpace===as||Q===re?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let Ge=E.isCompressedTexture||E.image[0].isCompressedTexture,Pe=E.image[0]&&E.image[0].isDataTexture,et=[];for(let ie=0;ie<6;ie++)et[ie]=Ge||Pe?Pe?E.image[ie].image:E.image[ie]:g(E.image[ie],!0,i.maxCubemapSize),et[ie]=Y(E,et[ie]);let mt=et[0],_t=s.convert(E.format,E.colorSpace),Nt=s.convert(E.type),Pt=_(E.internalFormat,_t,Nt,E.colorSpace),Tt=E.isVideoTexture!==!0,je=ce.__version===void 0||W===!0,vt=V.dataReady,F,de=M(E,mt);if(X(r.TEXTURE_CUBE_MAP,E),Ge){Tt&&je&&t.texStorage2D(r.TEXTURE_CUBE_MAP,de,Pt,mt.width,mt.height);for(let ie=0;ie<6;ie++){F=et[ie].mipmaps;for(let fe=0;fe<F.length;fe++){let K=F[fe];E.format!==_i?_t!==null?Tt?vt&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,fe,0,0,K.width,K.height,_t,K.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,fe,Pt,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?vt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,fe,0,0,K.width,K.height,_t,Nt,K.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,fe,Pt,K.width,K.height,0,_t,Nt,K.data)}}}else{if(F=E.mipmaps,Tt&&je){F.length>0&&de++;let ie=ze(et[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,de,Pt,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(Pe){Tt?vt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,et[ie].width,et[ie].height,_t,Nt,et[ie].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Pt,et[ie].width,et[ie].height,0,_t,Nt,et[ie].data);for(let fe=0;fe<F.length;fe++){let K=F[fe].image[ie].image;Tt?vt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,fe+1,0,0,K.width,K.height,_t,Nt,K.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,fe+1,Pt,K.width,K.height,0,_t,Nt,K.data)}}else{Tt?vt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,_t,Nt,et[ie]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Pt,_t,Nt,et[ie]);for(let fe=0;fe<F.length;fe++){let K=F[fe];Tt?vt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,fe+1,0,0,_t,Nt,K.image[ie]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,fe+1,Pt,_t,Nt,K.image[ie])}}}f(E)&&m(r.TEXTURE_CUBE_MAP),ce.__version=V.version,E.onUpdate&&E.onUpdate(E)}k.__version=E.version})(H,C,S):t.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+S)},this.rebindTextures=function(C,S,H){let k=n.get(C);S!==void 0&&ue(k.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&Se(C)},this.setupRenderTarget=function(C){let S=C.texture,H=n.get(C),k=n.get(S);C.addEventListener("dispose",P);let E=C.textures,D=C.isWebGLCubeRenderTarget===!0,W=E.length>1;if(W||(k.__webglTexture===void 0&&(k.__webglTexture=r.createTexture()),k.__version=S.version,a.memory.textures++),D){H.__webglFramebuffer=[];for(let V=0;V<6;V++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[V]=[];for(let ce=0;ce<S.mipmaps.length;ce++)H.__webglFramebuffer[V][ce]=r.createFramebuffer()}else H.__webglFramebuffer[V]=r.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let V=0;V<S.mipmaps.length;V++)H.__webglFramebuffer[V]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(W)for(let V=0,ce=E.length;V<ce;V++){let Q=n.get(E[V]);Q.__webglTexture===void 0&&(Q.__webglTexture=r.createTexture(),a.memory.textures++)}if(C.samples>0&&Ie(C)===!1){H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let V=0;V<E.length;V++){let ce=E[V];H.__webglColorRenderbuffer[V]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[V]);let Q=s.convert(ce.format,ce.colorSpace),re=s.convert(ce.type),Ue=_(ce.internalFormat,Q,re,ce.colorSpace,C.isXRRenderTarget===!0),Ge=Le(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ge,Ue,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+V,r.RENDERBUFFER,H.__webglColorRenderbuffer[V])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),Ne(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(D){t.bindTexture(r.TEXTURE_CUBE_MAP,k.__webglTexture),X(r.TEXTURE_CUBE_MAP,S);for(let V=0;V<6;V++)if(S.mipmaps&&S.mipmaps.length>0)for(let ce=0;ce<S.mipmaps.length;ce++)ue(H.__webglFramebuffer[V][ce],C,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+V,ce);else ue(H.__webglFramebuffer[V],C,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);f(S)&&m(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(W){for(let V=0,ce=E.length;V<ce;V++){let Q=E[V],re=n.get(Q),Ue=r.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ue=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Ue,re.__webglTexture),X(Ue,Q),ue(H.__webglFramebuffer,C,Q,r.COLOR_ATTACHMENT0+V,Ue,0),f(Q)&&m(Ue)}t.unbindTexture()}else{let V=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(V=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(V,k.__webglTexture),X(V,S),S.mipmaps&&S.mipmaps.length>0)for(let ce=0;ce<S.mipmaps.length;ce++)ue(H.__webglFramebuffer[ce],C,S,r.COLOR_ATTACHMENT0,V,ce);else ue(H.__webglFramebuffer,C,S,r.COLOR_ATTACHMENT0,V,0);f(S)&&m(V),t.unbindTexture()}C.depthBuffer&&Se(C)},this.updateRenderTargetMipmap=function(C){let S=C.textures;for(let H=0,k=S.length;H<k;H++){let E=S[H];if(f(E)){let D=y(C),W=n.get(E).__webglTexture;t.bindTexture(D,W),m(D),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(C){if(C.samples>0){if(Ie(C)===!1){let S=C.textures,H=C.width,k=C.height,E=r.COLOR_BUFFER_BIT,D=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,W=n.get(C),V=S.length>1;if(V)for(let Q=0;Q<S.length;Q++)t.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Q,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,W.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Q,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,W.__webglMultisampledFramebuffer);let ce=C.texture.mipmaps;ce&&ce.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,W.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,W.__webglFramebuffer);for(let Q=0;Q<S.length;Q++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(E|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(E|=r.STENCIL_BUFFER_BIT)),V){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);let re=n.get(S[Q]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,re,0)}r.blitFramebuffer(0,0,H,k,0,0,H,k,E,r.NEAREST),c===!0&&(ke.length=0,Re.length=0,ke.push(r.COLOR_ATTACHMENT0+Q),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ke.push(D),Re.push(D),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Re)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ke))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),V)for(let Q=0;Q<S.length;Q++){t.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Q,r.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);let re=n.get(S[Q]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,W.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Q,r.TEXTURE_2D,re,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,W.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let S=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}},this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=Ie}function I0(r,e){return{convert:function(t,n=as){let i,s=Xt.getTransfer(n);if(t===Hi)return r.UNSIGNED_BYTE;if(t===ml)return r.UNSIGNED_SHORT_4_4_4_4;if(t===gl)return r.UNSIGNED_SHORT_5_5_5_1;if(t===Nc)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===Uc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(t===Lc)return r.BYTE;if(t===Dc)return r.SHORT;if(t===Zs)return r.UNSIGNED_SHORT;if(t===fl)return r.INT;if(t===ss)return r.UNSIGNED_INT;if(t===yi)return r.FLOAT;if(t===Lr)return r.HALF_FLOAT;if(t===Vd)return r.ALPHA;if(t===Hd)return r.RGB;if(t===_i)return r.RGBA;if(t===Ha)return r.DEPTH_COMPONENT;if(t===Wa)return r.DEPTH_STENCIL;if(t===vl)return r.RED;if(t===yl)return r.RED_INTEGER;if(t===Wd)return r.RG;if(t===Bc)return r.RG_INTEGER;if(t===Oc)return r.RGBA_INTEGER;if(t===_l||t===xl||t===Ml||t===Tl)if(s===rn){if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(t===_l)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===xl)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Ml)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Tl)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=e.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(t===_l)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===xl)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Ml)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Tl)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Fc||t===zc||t===Gc||t===kc){if(i=e.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(t===Fc)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===zc)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Gc)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===kc)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Vc||t===Hc||t===Wc){if(i=e.get("WEBGL_compressed_texture_etc"),i===null)return null;if(t===Vc||t===Hc)return s===rn?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(t===Wc)return s===rn?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(t===Xc||t===jc||t===qc||t===Yc||t===Zc||t===Kc||t===Jc||t===$c||t===Qc||t===eh||t===th||t===nh||t===ih||t===rh){if(i=e.get("WEBGL_compressed_texture_astc"),i===null)return null;if(t===Xc)return s===rn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===jc)return s===rn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===qc)return s===rn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Yc)return s===rn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Zc)return s===rn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Kc)return s===rn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Jc)return s===rn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===$c)return s===rn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Qc)return s===rn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===eh)return s===rn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===th)return s===rn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===nh)return s===rn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===ih)return s===rn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===rh)return s===rn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===sh||t===ah||t===oh){if(i=e.get("EXT_texture_compression_bptc"),i===null)return null;if(t===sh)return s===rn?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===ah)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===oh)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===lh||t===ch||t===hh||t===uh){if(i=e.get("EXT_texture_compression_rgtc"),i===null)return null;if(t===lh)return i.COMPRESSED_RED_RGTC1_EXT;if(t===ch)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===hh)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===uh)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Ks?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var Dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ea(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ti({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new $t(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends sr{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,v=null,g=typeof XRWebGLBinding<"u",f=new Dh,m={},y=t.getContextAttributes(),_=null,x=null,M=[],b=[],P=new Me,O=null,N=new an;N.viewport=new Jt;let B=new an;B.viewport=new Jt;let R=[N,B],L=new il,q=null,X=null;function te(Re){let Le=b.indexOf(Re.inputSource);if(Le===-1)return;let Ie=M[Le];Ie!==void 0&&(Ie.update(Re.inputSource,Re.frame,l||a),Ie.dispatchEvent({type:Re.type,data:Re.inputSource}))}function oe(){i.removeEventListener("select",te),i.removeEventListener("selectstart",te),i.removeEventListener("selectend",te),i.removeEventListener("squeeze",te),i.removeEventListener("squeezestart",te),i.removeEventListener("squeezeend",te),i.removeEventListener("end",oe),i.removeEventListener("inputsourceschange",J);for(let Re=0;Re<M.length;Re++){let Le=b[Re];Le!==null&&(b[Re]=null,M[Re].disconnect(Le))}q=null,X=null,f.reset();for(let Re in m)delete m[Re];e.setRenderTarget(_),p=null,d=null,u=null,i=null,x=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}function J(Re){for(let Le=0;Le<Re.removed.length;Le++){let Ie=Re.removed[Le],Y=b.indexOf(Ie);Y>=0&&(b[Y]=null,M[Y].disconnect(Ie))}for(let Le=0;Le<Re.added.length;Le++){let Ie=Re.added[Le],Y=b.indexOf(Ie);if(Y===-1){for(let C=0;C<M.length;C++){if(C>=b.length){b.push(Ie),Y=C;break}if(b[C]===null){b[C]=Ie,Y=C;break}}if(Y===-1)break}let ze=M[Y];ze&&ze.connect(Ie)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Re){let Le=M[Re];return Le===void 0&&(Le=new Bs,M[Re]=Le),Le.getTargetRaySpace()},this.getControllerGrip=function(Re){let Le=M[Re];return Le===void 0&&(Le=new Bs,M[Re]=Le),Le.getGripSpace()},this.getHand=function(Re){let Le=M[Re];return Le===void 0&&(Le=new Bs,M[Re]=Le),Le.getHandSpace()},this.setFramebufferScaleFactor=function(Re){s=Re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Re){o=Re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Re){l=Re},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function(Re){if(i=Re,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",te),i.addEventListener("selectstart",te),i.addEventListener("selectend",te),i.addEventListener("squeeze",te),i.addEventListener("squeezestart",te),i.addEventListener("squeezeend",te),i.addEventListener("end",oe),i.addEventListener("inputsourceschange",J),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(P),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,Ie=null,Y=null;y.depth&&(Y=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=y.stencil?Wa:Ha,Ie=y.stencil?Ks:ss);let ze={colorFormat:t.RGBA8,depthFormat:Y,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(ze),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new gi(d.textureWidth,d.textureHeight,{format:_i,type:Hi,depthTexture:new wa(d.textureWidth,d.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Le={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,t,Le),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new gi(p.framebufferWidth,p.framebufferHeight,{format:_i,type:Hi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),ke.setContext(i),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};let ue=new w,Ne=new w;function He(Re,Le){Le===null?Re.matrixWorld.copy(Re.matrix):Re.matrixWorld.multiplyMatrices(Le.matrixWorld,Re.matrix),Re.matrixWorldInverse.copy(Re.matrixWorld).invert()}this.updateCamera=function(Re){if(i===null)return;let Le=Re.near,Ie=Re.far;f.texture!==null&&(f.depthNear>0&&(Le=f.depthNear),f.depthFar>0&&(Ie=f.depthFar)),L.near=B.near=N.near=Le,L.far=B.far=N.far=Ie,q===L.near&&X===L.far||(i.updateRenderState({depthNear:L.near,depthFar:L.far}),q=L.near,X=L.far),L.layers.mask=6|Re.layers.mask,N.layers.mask=3&L.layers.mask,B.layers.mask=5&L.layers.mask;let Y=Re.parent,ze=L.cameras;He(L,Y);for(let C=0;C<ze.length;C++)He(ze[C],Y);ze.length===2?(function(C,S,H){ue.setFromMatrixPosition(S.matrixWorld),Ne.setFromMatrixPosition(H.matrixWorld);let k=ue.distanceTo(Ne),E=S.projectionMatrix.elements,D=H.projectionMatrix.elements,W=E[14]/(E[10]-1),V=E[14]/(E[10]+1),ce=(E[9]+1)/E[5],Q=(E[9]-1)/E[5],re=(E[8]-1)/E[0],Ue=(D[8]+1)/D[0],Ge=W*re,Pe=W*Ue,et=k/(-re+Ue),mt=et*-re;if(S.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(mt),C.translateZ(et),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert(),E[10]===-1)C.projectionMatrix.copy(S.projectionMatrix),C.projectionMatrixInverse.copy(S.projectionMatrixInverse);else{let _t=W+et,Nt=V+et,Pt=Ge-mt,Tt=Pe+(k-mt),je=ce*V/Nt*_t,vt=Q*V/Nt*_t;C.projectionMatrix.makePerspective(Pt,Tt,je,vt,_t,Nt),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}})(L,N,B):L.projectionMatrix.copy(N.projectionMatrix),(function(C,S,H){H===null?C.matrix.copy(S.matrixWorld):(C.matrix.copy(H.matrixWorld),C.matrix.invert(),C.matrix.multiply(S.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(S.projectionMatrix),C.projectionMatrixInverse.copy(S.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=2*Wr*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)})(Re,L,Y)},this.getCamera=function(){return L},this.getFoveation=function(){if(d!==null||p!==null)return c},this.setFoveation=function(Re){c=Re,d!==null&&(d.fixedFoveation=Re),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Re)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(L)},this.getCameraTexture=function(Re){return m[Re]};let Se=null,ke=new Lp;ke.setAnimationLoop(function(Re,Le){if(h=Le.getViewerPose(l||a),v=Le,h!==null){let Ie=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let Y=!1;Ie.length!==L.cameras.length&&(L.cameras.length=0,Y=!0);for(let C=0;C<Ie.length;C++){let S=Ie[C],H=null;if(p!==null)H=p.getViewport(S);else{let E=u.getViewSubImage(d,S);H=E.viewport,C===0&&(e.setRenderTargetTextures(x,E.colorTexture,E.depthStencilTexture),e.setRenderTarget(x))}let k=R[C];k===void 0&&(k=new an,k.layers.enable(C),k.viewport=new Jt,R[C]=k),k.matrix.fromArray(S.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.projectionMatrix.fromArray(S.projectionMatrix),k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),k.viewport.set(H.x,H.y,H.width,H.height),C===0&&(L.matrix.copy(k.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Y===!0&&L.cameras.push(k)}let ze=i.enabledFeatures;if(ze&&ze.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let C=u.getDepthInformation(Ie[0]);C&&C.isValid&&C.texture&&f.init(C,i.renderState)}if(ze&&ze.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let C=0;C<Ie.length;C++){let S=Ie[C].camera;if(S){let H=m[S];H||(H=new Ea,m[S]=H);let k=u.getCameraImage(S);H.sourceTexture=k}}}}for(let Ie=0;Ie<M.length;Ie++){let Y=b[Ie],ze=M[Ie];Y!==null&&ze!==void 0&&ze.update(Y,Le,l||a)}Se&&Se(Re,Le),Le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Le}),v=null}),this.setAnimationLoop=function(Re){Se=Re},this.dispose=function(){}}},cs=new Ri,P0=new ht;function L0(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===ci&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===ci&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,c=a.envMapRotation;o&&(i.envMap.value=o,cs.copy(c),cs.x*=-1,cs.y*=-1,cs.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),i.envMapRotation.value.setFromMatrix4(P0.makeRotationFromEuler(cs)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap&&(i.lightMap.value=s.lightMap,i.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,i.lightMapTransform)),s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,vh(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,c){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),h.envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(l,h,u){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===ci&&l.clearcoatNormalScale.value.negate())),h.dispersion>0&&(l.dispersion.value=h.dispersion),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=u.texture,l.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(i,s,c)):s.isMeshMatcapMaterial?(n(i,s),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(l,h){let u=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(u.matrixWorld),l.nearDistance.value=u.shadow.camera.near,l.farDistance.value=u.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(l,h,u,d){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*u,l.scale.value=.5*d,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function D0(r,e,t,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(u,d,p,v){let g=u.value,f=d+"_"+p;if(v[f]===void 0)return v[f]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let m=v[f];if(typeof g=="number"||typeof g=="boolean"){if(m!==g)return v[f]=g,!0}else if(m.equals(g)===!1)return m.copy(g),!0}return!1}function l(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(i[d.id]),delete i[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=i[u.id];p===void 0&&((function(f){let m=f.uniforms,y=0,_=16;for(let M=0,b=m.length;M<b;M++){let P=Array.isArray(m[M])?m[M]:[m[M]];for(let O=0,N=P.length;O<N;O++){let B=P[O],R=Array.isArray(B.value)?B.value:[B.value];for(let L=0,q=R.length;L<q;L++){let X=l(R[L]),te=y%_,oe=te%X.boundary,J=te+oe;y+=oe,J!==0&&_-J<X.storage&&(y+=_-J),B.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=X.storage}}}let x=y%_;x>0&&(y+=_-x),f.__size=y,f.__cache={}})(u),p=(function(f){let m=(function(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=m;let y=r.createBuffer(),_=f.__size,x=f.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,_,x),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,m,y),y})(u),i[u.id]=p,u.addEventListener("dispose",h));let v=d.program;n.updateUBOMapping(u,v);let g=e.render.frame;s[u.id]!==g&&((function(f){let m=i[f.id],y=f.uniforms,_=f.__cache;r.bindBuffer(r.UNIFORM_BUFFER,m);for(let x=0,M=y.length;x<M;x++){let b=Array.isArray(y[x])?y[x]:[y[x]];for(let P=0,O=b.length;P<O;P++){let N=b[P];if(c(N,x,P,_)===!0){let B=N.__offset,R=Array.isArray(N.value)?N.value:[N.value],L=0;for(let q=0;q<R.length;q++){let X=R[q],te=l(X);typeof X=="number"||typeof X=="boolean"?(N.__data[0]=X,r.bufferSubData(r.UNIFORM_BUFFER,B+L,N.__data)):X.isMatrix3?(N.__data[0]=X.elements[0],N.__data[1]=X.elements[1],N.__data[2]=X.elements[2],N.__data[3]=0,N.__data[4]=X.elements[3],N.__data[5]=X.elements[4],N.__data[6]=X.elements[5],N.__data[7]=0,N.__data[8]=X.elements[6],N.__data[9]=X.elements[7],N.__data[10]=X.elements[8],N.__data[11]=0):(X.toArray(N.__data,L),L+=te.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,B,N.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=g)},dispose:function(){for(let u in i)r.deleteBuffer(i[u]);a=[],i={},s={}}}}var xi=class{constructor(e={}){let{canvas:t=ep(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=new Uint32Array(4),g=new Int32Array(4),f=null,m=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=dr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,M=!1;this._outputColorSpace=yt;let b=0,P=0,O=null,N=-1,B=null,R=new Jt,L=new Jt,q=null,X=new Ke(0),te=0,oe=t.width,J=t.height,ue=1,Ne=null,He=null,Se=new Jt(0,0,oe,J),ke=new Jt(0,0,oe,J),Re=!1,Le=new Sr,Ie=!1,Y=!1,ze=new ht,C=new w,S=new Jt,H={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},k=!1;function E(){return O===null?ue:1}let D,W,V,ce,Q,re,Ue,Ge,Pe,et,mt,_t,Nt,Pt,Tt,je,vt,F,de,ie,fe,K,le,me,I=n;function Te(U,se){return t.getContext(U,se)}try{let U={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",we,!1),I===null){let se="webgl2";if(I=Te(se,U),I===null)throw Te(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}function j(){D=new mm(I),D.init(),K=new I0(I,D),W=new hm(I,D,e,K),V=new C0(I,D),W.reversedDepthBuffer&&d&&V.buffers.depth.setReversed(!0),ce=new ym(I),Q=new y0,re=new R0(I,D,V,Q,W,K,ce),Ue=new dm(x),Ge=new fm(x),Pe=new sm(I),le=new lm(I,Pe),et=new gm(I,Pe,ce,le),mt=new xm(I,et,Pe,ce),de=new _m(I,W,re),je=new um(Q),_t=new v0(x,Ue,Ge,D,W,le,je),Nt=new L0(x,Q),Pt=new x0,Tt=new w0(D),F=new om(x,Ue,Ge,V,mt,p,c),vt=new E0(x,mt,W),me=new D0(I,ce,W,V),ie=new cm(I,D,ce),fe=new vm(I,D,ce),ce.programs=_t.programs,x.capabilities=W,x.extensions=D,x.properties=Q,x.renderLists=Pt,x.shadowMap=vt,x.state=V,x.info=ce}j();let Z=new Nh(x,I);function be(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let U=ce.autoReset,se=vt.enabled,ge=vt.autoUpdate,Ae=vt.needsUpdate,pe=vt.type;j(),ce.autoReset=U,vt.enabled=se,vt.autoUpdate=ge,vt.needsUpdate=Ae,vt.type=pe}function we(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Ce(U){let se=U.target;se.removeEventListener("dispose",Ce),(function(ge){(function(Ae){let pe=Q.get(Ae).programs;pe!==void 0&&(pe.forEach(function(Be){_t.releaseProgram(Be)}),Ae.isShaderMaterial&&_t.releaseShaderCache(Ae))})(ge),Q.remove(ge)})(se)}function _e(U,se,ge){U.transparent===!0&&U.side===Gt&&U.forceSinglePass===!1?(U.side=ci,U.needsUpdate=!0,ln(U,se,ge),U.side=Ir,U.needsUpdate=!0,ln(U,se,ge),U.side=Gt):ln(U,se,ge)}this.xr=Z,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let U=D.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=D.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(U){U!==void 0&&(ue=U,this.setSize(oe,J,!1))},this.getSize=function(U){return U.set(oe,J)},this.setSize=function(U,se,ge=!0){Z.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(oe=U,J=se,t.width=Math.floor(U*ue),t.height=Math.floor(se*ue),ge===!0&&(t.style.width=U+"px",t.style.height=se+"px"),this.setViewport(0,0,U,se))},this.getDrawingBufferSize=function(U){return U.set(oe*ue,J*ue).floor()},this.setDrawingBufferSize=function(U,se,ge){oe=U,J=se,ue=ge,t.width=Math.floor(U*ge),t.height=Math.floor(se*ge),this.setViewport(0,0,U,se)},this.getCurrentViewport=function(U){return U.copy(R)},this.getViewport=function(U){return U.copy(Se)},this.setViewport=function(U,se,ge,Ae){U.isVector4?Se.set(U.x,U.y,U.z,U.w):Se.set(U,se,ge,Ae),V.viewport(R.copy(Se).multiplyScalar(ue).round())},this.getScissor=function(U){return U.copy(ke)},this.setScissor=function(U,se,ge,Ae){U.isVector4?ke.set(U.x,U.y,U.z,U.w):ke.set(U,se,ge,Ae),V.scissor(L.copy(ke).multiplyScalar(ue).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(U){V.setScissorTest(Re=U)},this.setOpaqueSort=function(U){Ne=U},this.setTransparentSort=function(U){He=U},this.getClearColor=function(U){return U.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(U=!0,se=!0,ge=!0){let Ae=0;if(U){let pe=!1;if(O!==null){let Be=O.texture.format;pe=Be===Oc||Be===Bc||Be===yl}if(pe){let Be=O.texture.type,tt=Be===Hi||Be===ss||Be===Zs||Be===Ks||Be===ml||Be===gl,De=F.getClearColor(),Xe=F.getClearAlpha(),Je=De.r,wt=De.g,Ye=De.b;tt?(v[0]=Je,v[1]=wt,v[2]=Ye,v[3]=Xe,I.clearBufferuiv(I.COLOR,0,v)):(g[0]=Je,g[1]=wt,g[2]=Ye,g[3]=Xe,I.clearBufferiv(I.COLOR,0,g))}else Ae|=I.COLOR_BUFFER_BIT}se&&(Ae|=I.DEPTH_BUFFER_BIT),ge&&(Ae|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",we,!1),F.dispose(),Pt.dispose(),Tt.dispose(),Q.dispose(),Ue.dispose(),Ge.dispose(),mt.dispose(),le.dispose(),me.dispose(),_t.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",lt),Z.removeEventListener("sessionend",qe),$e.stop()},this.renderBufferDirect=function(U,se,ge,Ae,pe,Be){se===null&&(se=H);let tt=pe.isMesh&&pe.matrixWorld.determinant()<0,De=(function(Ut,pn,sn,Lt,bt){pn.isScene!==!0&&(pn=H),re.resetTextureUnits();let Jn=pn.fog,pr=Lt.isMeshStandardMaterial?pn.environment:null,An=O===null?x.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Fn,ui=(Lt.isMeshStandardMaterial?Ge:Ue).get(Lt.envMap||pr),qn=Lt.vertexColors===!0&&!!sn.attributes.color&&sn.attributes.color.itemSize===4,en=!!sn.attributes.tangent&&(!!Lt.normalMap||Lt.anisotropy>0),di=!!sn.morphAttributes.position,ia=!!sn.morphAttributes.normal,pi=!!sn.morphAttributes.color,Za=dr;Lt.toneMapped&&(O!==null&&O.isXRRenderTarget!==!0||(Za=x.toneMapping));let ps=sn.morphAttributes.position||sn.morphAttributes.normal||sn.morphAttributes.color,fr=ps!==void 0?ps.length:0,Bt=Q.get(Lt),$n=m.state.lights;if(Ie===!0&&(Y===!0||Ut!==B)){let Rn=Ut===B&&Lt.id===N;je.setState(Lt,Ut,Rn)}let Un=!1;Lt.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==$n.state.version||Bt.outputColorSpace!==An||bt.isBatchedMesh&&Bt.batching===!1?Un=!0:bt.isBatchedMesh||Bt.batching!==!0?bt.isBatchedMesh&&Bt.batchingColor===!0&&bt.colorTexture===null||bt.isBatchedMesh&&Bt.batchingColor===!1&&bt.colorTexture!==null||bt.isInstancedMesh&&Bt.instancing===!1?Un=!0:bt.isInstancedMesh||Bt.instancing!==!0?bt.isSkinnedMesh&&Bt.skinning===!1?Un=!0:bt.isSkinnedMesh||Bt.skinning!==!0?bt.isInstancedMesh&&Bt.instancingColor===!0&&bt.instanceColor===null||bt.isInstancedMesh&&Bt.instancingColor===!1&&bt.instanceColor!==null||bt.isInstancedMesh&&Bt.instancingMorph===!0&&bt.morphTexture===null||bt.isInstancedMesh&&Bt.instancingMorph===!1&&bt.morphTexture!==null||Bt.envMap!==ui||Lt.fog===!0&&Bt.fog!==Jn?Un=!0:Bt.numClippingPlanes===void 0||Bt.numClippingPlanes===je.numPlanes&&Bt.numIntersection===je.numIntersection?(Bt.vertexAlphas!==qn||Bt.vertexTangents!==en||Bt.morphTargets!==di||Bt.morphNormals!==ia||Bt.morphColors!==pi||Bt.toneMapping!==Za||Bt.morphTargetsCount!==fr)&&(Un=!0):Un=!0:Un=!0:Un=!0:Un=!0:(Un=!0,Bt.__version=Lt.version);let qi=Bt.currentProgram;Un===!0&&(qi=ln(Lt,pn,bt));let Br=!1,fs=!1,ra=!1,cn=qi.getUniforms(),Li=Bt.uniforms;if(V.useProgram(qi.program)&&(Br=!0,fs=!0,ra=!0),Lt.id!==N&&(N=Lt.id,fs=!0),Br||B!==Ut){V.buffers.depth.getReversed()&&Ut.reversedDepth!==!0&&(Ut._reversedDepth=!0,Ut.updateProjectionMatrix()),cn.setValue(I,"projectionMatrix",Ut.projectionMatrix),cn.setValue(I,"viewMatrix",Ut.matrixWorldInverse);let Rn=cn.map.cameraPosition;Rn!==void 0&&Rn.setValue(I,C.setFromMatrixPosition(Ut.matrixWorld)),W.logarithmicDepthBuffer&&cn.setValue(I,"logDepthBufFC",2/(Math.log(Ut.far+1)/Math.LN2)),(Lt.isMeshPhongMaterial||Lt.isMeshToonMaterial||Lt.isMeshLambertMaterial||Lt.isMeshBasicMaterial||Lt.isMeshStandardMaterial||Lt.isShaderMaterial)&&cn.setValue(I,"isOrthographic",Ut.isOrthographicCamera===!0),B!==Ut&&(B=Ut,fs=!0,ra=!0)}if(bt.isSkinnedMesh){cn.setOptional(I,bt,"bindMatrix"),cn.setOptional(I,bt,"bindMatrixInverse");let Rn=bt.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),cn.setValue(I,"boneTexture",Rn.boneTexture,re))}bt.isBatchedMesh&&(cn.setOptional(I,bt,"batchingTexture"),cn.setValue(I,"batchingTexture",bt._matricesTexture,re),cn.setOptional(I,bt,"batchingIdTexture"),cn.setValue(I,"batchingIdTexture",bt._indirectTexture,re),cn.setOptional(I,bt,"batchingColorTexture"),bt._colorsTexture!==null&&cn.setValue(I,"batchingColorTexture",bt._colorsTexture,re));let Gn=sn.morphAttributes;Gn.position===void 0&&Gn.normal===void 0&&Gn.color===void 0||de.update(bt,sn,qi),(fs||Bt.receiveShadow!==bt.receiveShadow)&&(Bt.receiveShadow=bt.receiveShadow,cn.setValue(I,"receiveShadow",bt.receiveShadow)),Lt.isMeshGouraudMaterial&&Lt.envMap!==null&&(Li.envMap.value=ui,Li.flipEnvMap.value=ui.isCubeTexture&&ui.isRenderTargetTexture===!1?-1:1),Lt.isMeshStandardMaterial&&Lt.envMap===null&&pn.environment!==null&&(Li.envMapIntensity.value=pn.environmentIntensity),fs&&(cn.setValue(I,"toneMappingExposure",x.toneMappingExposure),Bt.needsLights&&(Qn=ra,(fn=Li).ambientLightColor.needsUpdate=Qn,fn.lightProbe.needsUpdate=Qn,fn.directionalLights.needsUpdate=Qn,fn.directionalLightShadows.needsUpdate=Qn,fn.pointLights.needsUpdate=Qn,fn.pointLightShadows.needsUpdate=Qn,fn.spotLights.needsUpdate=Qn,fn.spotLightShadows.needsUpdate=Qn,fn.rectAreaLights.needsUpdate=Qn,fn.hemisphereLights.needsUpdate=Qn),Jn&&Lt.fog===!0&&Nt.refreshFogUniforms(Li,Jn),Nt.refreshMaterialUniforms(Li,Lt,ue,J,m.state.transmissionRenderTarget[Ut.id]),ea.upload(I,vn(Bt),Li,re));var fn,Qn;if(Lt.isShaderMaterial&&Lt.uniformsNeedUpdate===!0&&(ea.upload(I,vn(Bt),Li,re),Lt.uniformsNeedUpdate=!1),Lt.isSpriteMaterial&&cn.setValue(I,"center",bt.center),cn.setValue(I,"modelViewMatrix",bt.modelViewMatrix),cn.setValue(I,"normalMatrix",bt.normalMatrix),cn.setValue(I,"modelMatrix",bt.matrixWorld),Lt.isShaderMaterial||Lt.isRawShaderMaterial){let Rn=Lt.uniformsGroups;for(let Ka=0,ms=Rn.length;Ka<ms;Ka++){let Nl=Rn[Ka];me.update(Nl,qi),me.bind(Nl,qi)}}return qi})(U,se,ge,Ae,pe);V.setMaterial(Ae,tt);let Xe=ge.index,Je=1;if(Ae.wireframe===!0){if(Xe=et.getWireframeAttribute(ge),Xe===void 0)return;Je=2}let wt=ge.drawRange,Ye=ge.attributes.position,Fe=wt.start*Je,at=(wt.start+wt.count)*Je;Be!==null&&(Fe=Math.max(Fe,Be.start*Je),at=Math.min(at,(Be.start+Be.count)*Je)),Xe!==null?(Fe=Math.max(Fe,0),at=Math.min(at,Xe.count)):Ye!=null&&(Fe=Math.max(Fe,0),at=Math.min(at,Ye.count));let dn=at-Fe;if(dn<0||dn===1/0)return;let bn;le.setup(pe,Ae,De,ge,Xe);let Qt=ie;if(Xe!==null&&(bn=Pe.get(Xe),Qt=fe,Qt.setIndex(bn)),pe.isMesh)Ae.wireframe===!0?(V.setLineWidth(Ae.wireframeLinewidth*E()),Qt.setMode(I.LINES)):Qt.setMode(I.TRIANGLES);else if(pe.isLine){let Ut=Ae.linewidth;Ut===void 0&&(Ut=1),V.setLineWidth(Ut*E()),pe.isLineSegments?Qt.setMode(I.LINES):pe.isLineLoop?Qt.setMode(I.LINE_LOOP):Qt.setMode(I.LINE_STRIP)}else pe.isPoints?Qt.setMode(I.POINTS):pe.isSprite&&Qt.setMode(I.TRIANGLES);if(pe.isBatchedMesh)if(pe._multiDrawInstances!==null)Ds("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Qt.renderMultiDrawInstances(pe._multiDrawStarts,pe._multiDrawCounts,pe._multiDrawCount,pe._multiDrawInstances);else if(D.get("WEBGL_multi_draw"))Qt.renderMultiDraw(pe._multiDrawStarts,pe._multiDrawCounts,pe._multiDrawCount);else{let Ut=pe._multiDrawStarts,pn=pe._multiDrawCounts,sn=pe._multiDrawCount,Lt=Xe?Pe.get(Xe).bytesPerElement:1,bt=Q.get(Ae).currentProgram.getUniforms();for(let Jn=0;Jn<sn;Jn++)bt.setValue(I,"_gl_DrawID",Jn),Qt.render(Ut[Jn]/Lt,pn[Jn])}else if(pe.isInstancedMesh)Qt.renderInstances(Fe,dn,pe.count);else if(ge.isInstancedBufferGeometry){let Ut=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,pn=Math.min(ge.instanceCount,Ut);Qt.renderInstances(Fe,dn,pn)}else Qt.render(Fe,dn)},this.compile=function(U,se,ge=null){ge===null&&(ge=U),m=Tt.get(ge),m.init(se),_.push(m),ge.traverseVisible(function(pe){pe.isLight&&pe.layers.test(se.layers)&&(m.pushLight(pe),pe.castShadow&&m.pushShadow(pe))}),U!==ge&&U.traverseVisible(function(pe){pe.isLight&&pe.layers.test(se.layers)&&(m.pushLight(pe),pe.castShadow&&m.pushShadow(pe))}),m.setupLights();let Ae=new Set;return U.traverse(function(pe){if(!(pe.isMesh||pe.isPoints||pe.isLine||pe.isSprite))return;let Be=pe.material;if(Be)if(Array.isArray(Be))for(let tt=0;tt<Be.length;tt++){let De=Be[tt];_e(De,ge,pe),Ae.add(De)}else _e(Be,ge,pe),Ae.add(Be)}),m=_.pop(),Ae},this.compileAsync=function(U,se,ge=null){let Ae=this.compile(U,se,ge);return new Promise(pe=>{function Be(){Ae.forEach(function(tt){Q.get(tt).currentProgram.isReady()&&Ae.delete(tt)}),Ae.size!==0?setTimeout(Be,10):pe(U)}D.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let Oe=null;function lt(){$e.stop()}function qe(){$e.start()}let $e=new Lp;function dt(U,se,ge,Ae){if(U.visible===!1)return;if(U.layers.test(se.layers)){if(U.isGroup)ge=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(se);else if(U.isLight)m.pushLight(U),U.castShadow&&m.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||Le.intersectsSprite(U)){Ae&&S.setFromMatrixPosition(U.matrixWorld).applyMatrix4(ze);let Be=mt.update(U),tt=U.material;tt.visible&&f.push(U,Be,tt,ge,S.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||Le.intersectsObject(U))){let Be=mt.update(U),tt=U.material;if(Ae&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),S.copy(U.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),S.copy(Be.boundingSphere.center)),S.applyMatrix4(U.matrixWorld).applyMatrix4(ze)),Array.isArray(tt)){let De=Be.groups;for(let Xe=0,Je=De.length;Xe<Je;Xe++){let wt=De[Xe],Ye=tt[wt.materialIndex];Ye&&Ye.visible&&f.push(U,Be,Ye,ge,S.z,wt)}}else tt.visible&&f.push(U,Be,tt,ge,S.z,null)}}let pe=U.children;for(let Be=0,tt=pe.length;Be<tt;Be++)dt(pe[Be],se,ge,Ae)}function gt(U,se,ge,Ae){let pe=U.opaque,Be=U.transmissive,tt=U.transparent;m.setupLightsView(ge),Ie===!0&&je.setGlobalState(x.clippingPlanes,ge),Ae&&V.viewport(R.copy(Ae)),pe.length>0&&At(pe,se,ge),Be.length>0&&At(Be,se,ge),tt.length>0&&At(tt,se,ge),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function Mt(U,se,ge,Ae){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Ae.id]===void 0&&(m.state.transmissionRenderTarget[Ae.id]=new gi(1,1,{generateMipmaps:!0,type:D.has("EXT_color_buffer_half_float")||D.has("EXT_color_buffer_float")?Lr:Hi,minFilter:ii,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xt.workingColorSpace}));let pe=m.state.transmissionRenderTarget[Ae.id],Be=Ae.viewport||R;pe.setSize(Be.z*x.transmissionResolutionScale,Be.w*x.transmissionResolutionScale);let tt=x.getRenderTarget(),De=x.getActiveCubeFace(),Xe=x.getActiveMipmapLevel();x.setRenderTarget(pe),x.getClearColor(X),te=x.getClearAlpha(),te<1&&x.setClearColor(16777215,.5),x.clear(),k&&F.render(ge);let Je=x.toneMapping;x.toneMapping=dr;let wt=Ae.viewport;if(Ae.viewport!==void 0&&(Ae.viewport=void 0),m.setupLightsView(Ae),Ie===!0&&je.setGlobalState(x.clippingPlanes,Ae),At(U,ge,Ae),re.updateMultisampleRenderTarget(pe),re.updateRenderTargetMipmap(pe),D.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let Fe=0,at=se.length;Fe<at;Fe++){let dn=se[Fe],bn=dn.object,Qt=dn.geometry,Ut=dn.material,pn=dn.group;if(Ut.side===Gt&&bn.layers.test(Ae.layers)){let sn=Ut.side;Ut.side=ci,Ut.needsUpdate=!0,Ct(bn,ge,Ae,Qt,Ut,pn),Ut.side=sn,Ut.needsUpdate=!0,Ye=!0}}Ye===!0&&(re.updateMultisampleRenderTarget(pe),re.updateRenderTargetMipmap(pe))}x.setRenderTarget(tt,De,Xe),x.setClearColor(X,te),wt!==void 0&&(Ae.viewport=wt),x.toneMapping=Je}function At(U,se,ge){let Ae=se.isScene===!0?se.overrideMaterial:null;for(let pe=0,Be=U.length;pe<Be;pe++){let tt=U[pe],De=tt.object,Xe=tt.geometry,Je=tt.group,wt=tt.material;wt.allowOverride===!0&&Ae!==null&&(wt=Ae),De.layers.test(ge.layers)&&Ct(De,se,ge,Xe,wt,Je)}}function Ct(U,se,ge,Ae,pe,Be){U.onBeforeRender(x,se,ge,Ae,pe,Be),U.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),pe.onBeforeRender(x,se,ge,Ae,U,Be),pe.transparent===!0&&pe.side===Gt&&pe.forceSinglePass===!1?(pe.side=ci,pe.needsUpdate=!0,x.renderBufferDirect(ge,se,Ae,pe,U,Be),pe.side=Ir,pe.needsUpdate=!0,x.renderBufferDirect(ge,se,Ae,pe,U,Be),pe.side=Gt):x.renderBufferDirect(ge,se,Ae,pe,U,Be),U.onAfterRender(x,se,ge,Ae,pe,Be)}function ln(U,se,ge){se.isScene!==!0&&(se=H);let Ae=Q.get(U),pe=m.state.lights,Be=m.state.shadowsArray,tt=pe.state.version,De=_t.getParameters(U,pe.state,Be,se,ge),Xe=_t.getProgramCacheKey(De),Je=Ae.programs;Ae.environment=U.isMeshStandardMaterial?se.environment:null,Ae.fog=se.fog,Ae.envMap=(U.isMeshStandardMaterial?Ge:Ue).get(U.envMap||Ae.environment),Ae.envMapRotation=Ae.environment!==null&&U.envMap===null?se.environmentRotation:U.envMapRotation,Je===void 0&&(U.addEventListener("dispose",Ce),Je=new Map,Ae.programs=Je);let wt=Je.get(Xe);if(wt!==void 0){if(Ae.currentProgram===wt&&Ae.lightsStateVersion===tt)return zn(U,De),wt}else De.uniforms=_t.getUniforms(U),U.onBeforeCompile(De,x),wt=_t.acquireProgram(De,Xe),Je.set(Xe,wt),Ae.uniforms=De.uniforms;let Ye=Ae.uniforms;return(U.isShaderMaterial||U.isRawShaderMaterial)&&U.clipping!==!0||(Ye.clippingPlanes=je.uniform),zn(U,De),Ae.needsLights=(function(Fe){return Fe.isMeshLambertMaterial||Fe.isMeshToonMaterial||Fe.isMeshPhongMaterial||Fe.isMeshStandardMaterial||Fe.isShadowMaterial||Fe.isShaderMaterial&&Fe.lights===!0})(U),Ae.lightsStateVersion=tt,Ae.needsLights&&(Ye.ambientLightColor.value=pe.state.ambient,Ye.lightProbe.value=pe.state.probe,Ye.directionalLights.value=pe.state.directional,Ye.directionalLightShadows.value=pe.state.directionalShadow,Ye.spotLights.value=pe.state.spot,Ye.spotLightShadows.value=pe.state.spotShadow,Ye.rectAreaLights.value=pe.state.rectArea,Ye.ltc_1.value=pe.state.rectAreaLTC1,Ye.ltc_2.value=pe.state.rectAreaLTC2,Ye.pointLights.value=pe.state.point,Ye.pointLightShadows.value=pe.state.pointShadow,Ye.hemisphereLights.value=pe.state.hemi,Ye.directionalShadowMap.value=pe.state.directionalShadowMap,Ye.directionalShadowMatrix.value=pe.state.directionalShadowMatrix,Ye.spotShadowMap.value=pe.state.spotShadowMap,Ye.spotLightMatrix.value=pe.state.spotLightMatrix,Ye.spotLightMap.value=pe.state.spotLightMap,Ye.pointShadowMap.value=pe.state.pointShadowMap,Ye.pointShadowMatrix.value=pe.state.pointShadowMatrix),Ae.currentProgram=wt,Ae.uniformsList=null,wt}function vn(U){if(U.uniformsList===null){let se=U.currentProgram.getUniforms();U.uniformsList=ea.seqWithValue(se.seq,U.uniforms)}return U.uniformsList}function zn(U,se){let ge=Q.get(U);ge.outputColorSpace=se.outputColorSpace,ge.batching=se.batching,ge.batchingColor=se.batchingColor,ge.instancing=se.instancing,ge.instancingColor=se.instancingColor,ge.instancingMorph=se.instancingMorph,ge.skinning=se.skinning,ge.morphTargets=se.morphTargets,ge.morphNormals=se.morphNormals,ge.morphColors=se.morphColors,ge.morphTargetsCount=se.morphTargetsCount,ge.numClippingPlanes=se.numClippingPlanes,ge.numIntersection=se.numClipIntersection,ge.vertexAlphas=se.vertexAlphas,ge.vertexTangents=se.vertexTangents,ge.toneMapping=se.toneMapping}$e.setAnimationLoop(function(U){Oe&&Oe(U)}),typeof self<"u"&&$e.setContext(self),this.setAnimationLoop=function(U){Oe=U,Z.setAnimationLoop(U),U===null?$e.stop():$e.start()},Z.addEventListener("sessionstart",lt),Z.addEventListener("sessionend",qe),this.render=function(U,se){if(se!==void 0&&se.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(M===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(se),se=Z.getCamera()),U.isScene===!0&&U.onBeforeRender(x,U,se,O),m=Tt.get(U,_.length),m.init(se),_.push(m),ze.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),Le.setFromProjectionMatrix(ze,rr,se.reversedDepth),Y=this.localClippingEnabled,Ie=je.init(this.clippingPlanes,Y),f=Pt.get(U,y.length),f.init(),y.push(f),Z.enabled===!0&&Z.isPresenting===!0){let Be=x.xr.getDepthSensingMesh();Be!==null&&dt(Be,se,-1/0,x.sortObjects)}dt(U,se,0,x.sortObjects),f.finish(),x.sortObjects===!0&&f.sort(Ne,He),k=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,k&&F.addToRenderList(f,U),this.info.render.frame++,Ie===!0&&je.beginShadows();let ge=m.state.shadowsArray;vt.render(ge,U,se),Ie===!0&&je.endShadows(),this.info.autoReset===!0&&this.info.reset();let Ae=f.opaque,pe=f.transmissive;if(m.setupLights(),se.isArrayCamera){let Be=se.cameras;if(pe.length>0)for(let tt=0,De=Be.length;tt<De;tt++)Mt(Ae,pe,U,Be[tt]);k&&F.render(U);for(let tt=0,De=Be.length;tt<De;tt++){let Xe=Be[tt];gt(f,U,Xe,Xe.viewport)}}else pe.length>0&&Mt(Ae,pe,U,se),k&&F.render(U),gt(f,U,se);O!==null&&P===0&&(re.updateMultisampleRenderTarget(O),re.updateRenderTargetMipmap(O)),U.isScene===!0&&U.onAfterRender(x,U,se),le.resetDefaultState(),N=-1,B=null,_.pop(),_.length>0?(m=_[_.length-1],Ie===!0&&je.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,y.pop(),f=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(U,se,ge){let Ae=Q.get(U);Ae.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,Ae.__autoAllocateDepthBuffer===!1&&(Ae.__useRenderToTexture=!1),Q.get(U.texture).__webglTexture=se,Q.get(U.depthTexture).__webglTexture=Ae.__autoAllocateDepthBuffer?void 0:ge,Ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,se){let ge=Q.get(U);ge.__webglFramebuffer=se,ge.__useDefaultFramebuffer=se===void 0};let ji=I.createFramebuffer();this.setRenderTarget=function(U,se=0,ge=0){O=U,b=se,P=ge;let Ae=!0,pe=null,Be=!1,tt=!1;if(U){let De=Q.get(U);if(De.__useDefaultFramebuffer!==void 0)V.bindFramebuffer(I.FRAMEBUFFER,null),Ae=!1;else if(De.__webglFramebuffer===void 0)re.setupRenderTarget(U);else if(De.__hasExternalTextures)re.rebindTextures(U,Q.get(U.texture).__webglTexture,Q.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let wt=U.depthTexture;if(De.__boundDepthTexture!==wt){if(wt!==null&&Q.has(wt)&&(U.width!==wt.image.width||U.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(U)}}let Xe=U.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(tt=!0);let Je=Q.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(pe=Array.isArray(Je[se])?Je[se][ge]:Je[se],Be=!0):pe=U.samples>0&&re.useMultisampledRTT(U)===!1?Q.get(U).__webglMultisampledFramebuffer:Array.isArray(Je)?Je[ge]:Je,R.copy(U.viewport),L.copy(U.scissor),q=U.scissorTest}else R.copy(Se).multiplyScalar(ue).floor(),L.copy(ke).multiplyScalar(ue).floor(),q=Re;if(ge!==0&&(pe=ji),V.bindFramebuffer(I.FRAMEBUFFER,pe)&&Ae&&V.drawBuffers(U,pe),V.viewport(R),V.scissor(L),V.setScissorTest(q),Be){let De=Q.get(U.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+se,De.__webglTexture,ge)}else if(tt){let De=se;for(let Xe=0;Xe<U.textures.length;Xe++){let Je=Q.get(U.textures[Xe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Xe,Je.__webglTexture,ge,De)}}else if(U!==null&&ge!==0){let De=Q.get(U.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,De.__webglTexture,ge)}N=-1},this.readRenderTargetPixels=function(U,se,ge,Ae,pe,Be,tt,De=0){if(!U||!U.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=Q.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&tt!==void 0&&(Xe=Xe[tt]),Xe){V.bindFramebuffer(I.FRAMEBUFFER,Xe);try{let Je=U.textures[De],wt=Je.format,Ye=Je.type;if(!W.textureFormatReadable(wt))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!W.textureTypeReadable(Ye))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");se>=0&&se<=U.width-Ae&&ge>=0&&ge<=U.height-pe&&(U.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+De),I.readPixels(se,ge,Ae,pe,K.convert(wt),K.convert(Ye),Be))}finally{let Je=O!==null?Q.get(O).__webglFramebuffer:null;V.bindFramebuffer(I.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(U,se,ge,Ae,pe,Be,tt,De=0){if(!U||!U.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=Q.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&tt!==void 0&&(Xe=Xe[tt]),Xe){if(se>=0&&se<=U.width-Ae&&ge>=0&&ge<=U.height-pe){V.bindFramebuffer(I.FRAMEBUFFER,Xe);let Je=U.textures[De],wt=Je.format,Ye=Je.type;if(!W.textureFormatReadable(wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!W.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Fe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Fe),I.bufferData(I.PIXEL_PACK_BUFFER,Be.byteLength,I.STREAM_READ),U.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+De),I.readPixels(se,ge,Ae,pe,K.convert(wt),K.convert(Ye),0);let at=O!==null?Q.get(O).__webglFramebuffer:null;V.bindFramebuffer(I.FRAMEBUFFER,at);let dn=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await tp(I,dn,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Fe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Be),I.deleteBuffer(Fe),I.deleteSync(dn),Be}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(U,se=null,ge=0){let Ae=Math.pow(2,-ge),pe=Math.floor(U.image.width*Ae),Be=Math.floor(U.image.height*Ae),tt=se!==null?se.x:0,De=se!==null?se.y:0;re.setTexture2D(U,0),I.copyTexSubImage2D(I.TEXTURE_2D,ge,0,0,tt,De,pe,Be),V.unbindTexture()};let xn=I.createFramebuffer(),hi=I.createFramebuffer();this.copyTextureToTexture=function(U,se,ge=null,Ae=null,pe=0,Be=null){let tt,De,Xe,Je,wt,Ye,Fe,at,dn;Be===null&&(pe!==0?(Ds("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Be=pe,pe=0):Be=0);let bn=U.isCompressedTexture?U.mipmaps[Be]:U.image;if(ge!==null)tt=ge.max.x-ge.min.x,De=ge.max.y-ge.min.y,Xe=ge.isBox3?ge.max.z-ge.min.z:1,Je=ge.min.x,wt=ge.min.y,Ye=ge.isBox3?ge.min.z:0;else{let qn=Math.pow(2,-pe);tt=Math.floor(bn.width*qn),De=Math.floor(bn.height*qn),Xe=U.isDataArrayTexture?bn.depth:U.isData3DTexture?Math.floor(bn.depth*qn):1,Je=0,wt=0,Ye=0}Ae!==null?(Fe=Ae.x,at=Ae.y,dn=Ae.z):(Fe=0,at=0,dn=0);let Qt=K.convert(se.format),Ut=K.convert(se.type),pn;se.isData3DTexture?(re.setTexture3D(se,0),pn=I.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(re.setTexture2DArray(se,0),pn=I.TEXTURE_2D_ARRAY):(re.setTexture2D(se,0),pn=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,se.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,se.unpackAlignment);let sn=I.getParameter(I.UNPACK_ROW_LENGTH),Lt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),bt=I.getParameter(I.UNPACK_SKIP_PIXELS),Jn=I.getParameter(I.UNPACK_SKIP_ROWS),pr=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,bn.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,bn.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Je),I.pixelStorei(I.UNPACK_SKIP_ROWS,wt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ye);let An=U.isDataArrayTexture||U.isData3DTexture,ui=se.isDataArrayTexture||se.isData3DTexture;if(U.isDepthTexture){let qn=Q.get(U),en=Q.get(se),di=Q.get(qn.__renderTarget),ia=Q.get(en.__renderTarget);V.bindFramebuffer(I.READ_FRAMEBUFFER,di.__webglFramebuffer),V.bindFramebuffer(I.DRAW_FRAMEBUFFER,ia.__webglFramebuffer);for(let pi=0;pi<Xe;pi++)An&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Q.get(U).__webglTexture,pe,Ye+pi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Q.get(se).__webglTexture,Be,dn+pi)),I.blitFramebuffer(Je,wt,tt,De,Fe,at,tt,De,I.DEPTH_BUFFER_BIT,I.NEAREST);V.bindFramebuffer(I.READ_FRAMEBUFFER,null),V.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(pe!==0||U.isRenderTargetTexture||Q.has(U)){let qn=Q.get(U),en=Q.get(se);V.bindFramebuffer(I.READ_FRAMEBUFFER,xn),V.bindFramebuffer(I.DRAW_FRAMEBUFFER,hi);for(let di=0;di<Xe;di++)An?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,qn.__webglTexture,pe,Ye+di):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,qn.__webglTexture,pe),ui?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,en.__webglTexture,Be,dn+di):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,en.__webglTexture,Be),pe!==0?I.blitFramebuffer(Je,wt,tt,De,Fe,at,tt,De,I.COLOR_BUFFER_BIT,I.NEAREST):ui?I.copyTexSubImage3D(pn,Be,Fe,at,dn+di,Je,wt,tt,De):I.copyTexSubImage2D(pn,Be,Fe,at,Je,wt,tt,De);V.bindFramebuffer(I.READ_FRAMEBUFFER,null),V.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ui?U.isDataTexture||U.isData3DTexture?I.texSubImage3D(pn,Be,Fe,at,dn,tt,De,Xe,Qt,Ut,bn.data):se.isCompressedArrayTexture?I.compressedTexSubImage3D(pn,Be,Fe,at,dn,tt,De,Xe,Qt,bn.data):I.texSubImage3D(pn,Be,Fe,at,dn,tt,De,Xe,Qt,Ut,bn):U.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Be,Fe,at,tt,De,Qt,Ut,bn.data):U.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Be,Fe,at,bn.width,bn.height,Qt,bn.data):I.texSubImage2D(I.TEXTURE_2D,Be,Fe,at,tt,De,Qt,Ut,bn);I.pixelStorei(I.UNPACK_ROW_LENGTH,sn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Lt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,bt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Jn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,pr),Be===0&&se.generateMipmaps&&I.generateMipmap(pn),V.unbindTexture()},this.initRenderTarget=function(U){Q.get(U).__webglFramebuffer===void 0&&re.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?re.setTextureCube(U,0):U.isData3DTexture?re.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?re.setTexture2DArray(U,0):re.setTexture2D(U,0),V.unbindTexture()},this.resetState=function(){b=0,P=0,O=null,V.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xt._getUnpackColorSpace()}};function Bh(r,e){if(e===dh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Js||e===Xa){let t=r.getIndex();if(t===null){let a=[],o=r.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===Js)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var Ur=class extends ki{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Hh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new iu(t)})}load(e,t,n,i){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=ur.extractUrlBase(e);a=ur.resolveURL(l,this.path)}else a=ur.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Ws(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,a={},o={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===kp){try{a[Ht.KHR_BINARY_GLTF]=new ru(e)}catch(u){i&&i(u);return}s=JSON.parse(a[Ht.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new uu(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case Ht.KHR_MATERIALS_UNLIT:a[u]=new kh;break;case Ht.KHR_DRACO_MESH_COMPRESSION:a[u]=new su(s,this.dracoLoader);break;case Ht.KHR_TEXTURE_TRANSFORM:a[u]=new au;break;case Ht.KHR_MESH_QUANTIZATION:a[u]=new ou;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function N0(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var Ht={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Gh=class{constructor(e){this.parser=e,this.name=Ht.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,h=new Ke(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Fn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Xn(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ns(h),l.distance=u;break;case"spot":l=new ts(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Xi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},kh=class{constructor(){this.name=Ht.KHR_MATERIALS_UNLIT}getMaterialType(){return _n}extendParams(e,t,n){let i=[];e.color=new Ke(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Fn),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,yt))}return Promise.all(i)}},Vh=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Hh=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(o,o)}return Promise.all(s)}},Wh=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Xh=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},jh=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Ke(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Fn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,yt)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},qh=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},Yh=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ke().setRGB(o[0],o[1],o[2],Fn),Promise.all(s)}},Zh=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Kh=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ke().setRGB(o[0],o[1],o[2],Fn),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,yt)),Promise.all(s)}},Jh=class{constructor(e){this.parser=e,this.name=Ht.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},$h=class{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},Qh=class{constructor(e){this.parser=e,this.name=Ht.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},eu=class{constructor(e){this.parser=e,this.name=Ht.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},tu=class{constructor(e){this.parser=e,this.name=Ht.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},nu=class{constructor(e){this.name=Ht.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(p),h,u,d,i.mode,i.filter),p})})}else return null}},iu=class{constructor(e){this.name=Ht.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Mi.TRIANGLES&&l.mode!==Mi.TRIANGLE_STRIP&&l.mode!==Mi.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,p=[];for(let v of u){let g=new ht,f=new w,m=new Ln,y=new w(1,1,1),_=new Zr(v.geometry,v.material,d);for(let x=0;x<d;x++)c.TRANSLATION&&f.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,x),c.SCALE&&y.fromBufferAttribute(c.SCALE,x),_.setMatrixAt(x,g.compose(f,m,y));for(let x in c)if(x==="_COLOR_0"){let M=c[x];_.instanceColor=new br(M.array,M.itemSize,M.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&v.geometry.setAttribute(x,c[x]);mn.prototype.copy.call(_,v),this.parser.assignFinalMaterial(_),p.push(_)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},kp="glTF",Ya=12,Op={JSON:1313821514,BIN:5130562},ru=class{constructor(e){this.name=Ht.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ya),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==kp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ya,s=new DataView(e,Ya),a=0;for(;a<i;){let o=s.getUint32(a,!0);a+=4;let c=s.getUint32(a,!0);if(a+=4,c===Op.JSON){let l=new Uint8Array(e,Ya+a,o);this.content=n.decode(l)}else if(c===Op.BIN){let l=Ya+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},su=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ht.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=cu[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=cu[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],p=na[d.componentType];l[u]=p.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(p){for(let v in p.attributes){let g=p.attributes[v],f=c[v];f!==void 0&&(g.normalized=f)}u(p)},o,l,Fn,d)})})}},au=class{constructor(){this.name=Ht.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},ou=class{constructor(){this.name=Ht.KHR_MESH_QUANTIZATION}},Al=class extends cr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,u=(n-t)/h,d=u*u,p=d*u,v=e*l,g=v-l,f=-2*p+3*d,m=p-d,y=1-f,_=m-d+u;for(let x=0;x!==o;x++){let M=a[g+x+o],b=a[g+x+c]*h,P=a[v+x+o],O=a[v+x]*h;s[x]=y*M+_*b+f*P+m*O}return s}},U0=new Ln,lu=class extends Al{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return U0.fromArray(s).normalize().toArray(s),s}},Mi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},na={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Fp={9728:ai,9729:On,9984:pl,9985:Ys,9986:rs,9987:ii},zp={33071:Mr,33648:Ps,10497:Tn},Oh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},cu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Nr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},B0={CUBICSPLINE:void 0,LINEAR:Hr,STEP:Vr},Fh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function O0(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new St({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ir})),r.DefaultMaterial}function us(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Xi(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function F0(r,e,t){let n=!1,i=!1,s=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function z0(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function G0(r){let e,t=r.extensions&&r.extensions[Ht.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+zh(t.attributes):e=r.indices+":"+zh(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+zh(r.targets[n]);return e}function zh(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function hu(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function k0(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var V0=new ht,uu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new N0,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new Rr(this.options.manager):this.textureLoader=new Fa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ws(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return us(s,o,i),Xi(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())s(h,o.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ht.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(ur.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Oh[i.type],o=na[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new gn(l,a,c))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],c=Oh[i.type],l=na[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,v=i.normalized===!0,g,f;if(p&&p!==u){let m=Math.floor(d/p),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,_=t.cache.get(y);_||(g=new l(o,m*p,i.count*p/h),_=new Os(g,p/h),t.cache.add(y,_)),f=new Fs(_,c,d%p/h,v)}else o===null?g=new l(i.count*c):g=new l(o,d,i.count*c),f=new gn(g,c,v);if(i.sparse!==void 0){let m=Oh.SCALAR,y=na[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,M=new y(a[1],_,i.sparse.count*m),b=new l(a[2],x,i.sparse.count*c);o!==null&&(f=new gn(f.array.slice(),f.itemSize,f.normalized)),f.normalized=!1;for(let P=0,O=M.length;P<O;P++){let N=M[P];if(f.setX(N,b[P*c]),c>=2&&f.setY(N,b[P*c+1]),c>=3&&f.setZ(N,b[P*c+2]),c>=4&&f.setW(N,b[P*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}f.normalized=v}return f})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let i=this,s=this.json,a=s.textures[e],o=s.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(s.samplers||{})[a.sampler]||{};return h.magFilter=Fp[d.magFilter]||On,h.minFilter=Fp[d.minFilter]||ii,h.wrapS=zp[d.wrapS]||Tn,h.wrapT=zp[d.wrapT]||Tn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==ai&&h.minFilter!==On,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,p){let v=d;t.isImageBitmapLoader===!0&&(v=function(g){let f=new Pn(g);f.needsUpdate=!0,d(f)}),t.load(ur.resolveURL(u,s.path),v,void 0,p)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),Xi(u,a),u.userData.mimeType=a.mimeType||k0(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[Ht.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Ht.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=s.associations.get(a);a=s.extensions[Ht.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new zs,Kn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new wr,Kn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),s&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return St}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],a,o={},c=s.extensions||{},l=[];if(c[Ht.KHR_MATERIALS_UNLIT]){let u=i[Ht.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new Ke(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Fn),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,yt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Gt);let h=s.alphaMode||Fh.OPAQUE;if(h===Fh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Fh.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==_n&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Me(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==_n&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==_n){let u=s.emissiveFactor;o.emissive=new Ke().setRGB(u[0],u[1],u[2],Fn)}return s.emissiveTexture!==void 0&&a!==_n&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,yt)),Promise.all(l).then(function(){let u=new a(o);return s.name&&(u.name=s.name),Xi(u,s),t.associations.set(u,{materials:e}),s.extensions&&us(i,u,s),u})}createUniqueName(e){let t=un.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[Ht.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Gp(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=G0(l),u=i[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[Ht.KHR_DRACO_MESH_COMPRESSION]?d=s(l):d=Gp(new ut,l,t),i[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?O0(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let p=0,v=h.length;p<v;p++){let g=h[p],f=a[p],m,y=l[p];if(f.mode===Mi.TRIANGLES||f.mode===Mi.TRIANGLE_STRIP||f.mode===Mi.TRIANGLE_FAN||f.mode===void 0)m=s.isSkinnedMesh===!0?new qr(g,y):new Qe(g,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),f.mode===Mi.TRIANGLE_STRIP?m.geometry=Bh(m.geometry,Xa):f.mode===Mi.TRIANGLE_FAN&&(m.geometry=Bh(m.geometry,Js));else if(f.mode===Mi.LINES)m=new Jr(g,y);else if(f.mode===Mi.LINE_STRIP)m=new Kr(g,y);else if(f.mode===Mi.LINE_LOOP)m=new ba(g,y);else if(f.mode===Mi.POINTS)m=new Sa(g,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+f.mode);Object.keys(m.geometry.morphAttributes).length>0&&z0(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),Xi(m,s),f.extensions&&us(i,m,f),t.assignFinalMaterial(m),u.push(m)}for(let p=0,v=u.length;p<v;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return s.extensions&&us(i,u[0],s),u[0];let d=new Ve;s.extensions&&us(i,d,s),t.associations.set(d,{meshes:e});for(let p=0,v=u.length;p<v;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new an(mh.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new hr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Xi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new ht;s!==null&&d.fromArray(s.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Yr(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let p=i.channels[u],v=i.samplers[p.sampler],g=p.target,f=g.node,m=i.parameters!==void 0?i.parameters[v.input]:v.input,y=i.parameters!==void 0?i.parameters[v.output]:v.output;g.node!==void 0&&(a.push(this.getDependency("node",f)),o.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",y)),l.push(v),h.push(g))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],v=u[2],g=u[3],f=u[4],m=[];for(let _=0,x=d.length;_<x;_++){let M=d[_],b=p[_],P=v[_],O=g[_],N=f[_];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let B=n._createAnimationTracks(M,b,P,O,N);if(B)for(let R=0;R<B.length;R++)m.push(B[R])}let y=new Ba(s,void 0,m);return Xi(y,i),y})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,V0)});for(let p=0,v=u.length;p<v;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(s.isBone===!0?h=new Tr:l.length>1?h=new Ve:l.length===1?h=l[0]:h=new mn,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(s.name&&(h.userData.name=s.name,h.name=a),Xi(h,s),s.extensions&&us(n,h,s),s.matrix!==void 0){let u=new ht;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Ve;n.name&&(s.name=i.createUniqueName(n.name)),Xi(s,n),n.extensions&&us(t,s,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)s.add(c[h]);let l=h=>{let u=new Map;for(let[d,p]of i.associations)(d instanceof Kn||d instanceof Pn)&&u.set(d,p);return h.traverse(d=>{let p=i.associations.get(d);p!=null&&u.set(d,p)}),u};return i.associations=l(s),s})}_createAnimationTracks(e,t,n,i,s){let a=[],o=e.name?e.name:e.uuid,c=[];Nr[s.path]===Nr.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(Nr[s.path]){case Nr.weights:l=Fi;break;case Nr.rotation:l=zi;break;case Nr.translation:case Nr.scale:l=Gi;break;default:n.itemSize===1?l=Fi:l=Gi;break}let h=i.interpolation!==void 0?B0[i.interpolation]:Hr,u=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let v=new l(c[d]+"."+Nr[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=hu(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof zi?lu:Al;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function H0(r,e,t){let n=e.attributes,i=new wn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new w(c[0],c[1],c[2]),new w(l[0],l[1],l[2])),o.normalized){let h=hu(na[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new w,c=new w;for(let l=0,h=s.length;l<h;l++){let u=s[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,v=d.max;if(p!==void 0&&v!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(v[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(v[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(v[2]))),d.normalized){let g=hu(na[d.componentType]);c.multiplyScalar(g)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;let a=new Zn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function Gp(r,e,t){let n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(c){r.setAttribute(o,c)})}for(let a in n){let o=cu[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return Xt.workingColorSpace!==Fn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Xt.workingColorSpace}" not supported.`),Xi(r,e),H0(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?F0(r,e.targets,t):r})}var Vp=document.currentScript?.src||location.href,W0={scooter:new URL("./assets/garage/models/scooter-v1.glb",Vp).href,hoverboard:new URL("./assets/garage/models/skyboard-v1.glb",Vp).href},Cl={},du={};function Hp(r){return Cl[r]?Promise.resolve():du[r]||(du[r]=new Ur().loadAsync(W0[r]).then(e=>{Cl[r]=e.scene}).catch(e=>{throw delete du[r],e}))}function Wp(r,e){let t=e.transport;if(!Cl[t])throw Error("\u0422\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442 \u0435\u0449\u0451 \u0437\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u0442\u0441\u044F");let n=new Ve;n.name=t==="scooter"?"Hyper scooter":"Skyboard",n.scale.setScalar(t==="scooter"?1.9:2.4);let i=Cl[t].clone(!0);n.add(i),r.add(n),i.traverse(o=>{o.isMesh&&(o.geometry=o.geometry.clone(),o.material=o.material.clone(),o.castShadow=!0,o.receiveShadow=!0)});let s=[];if(t==="hoverboard")for(let o of[-.36,.36])for(let c of[-.21,.21]){let l=new Ve;l.position.set(o,.245,c),n.add(l);for(let[h,u,d,p]of[[.056,.22,"#ff7718",.65],[.036,.17,"#ffc74a",.85],[.02,.11,"#fff5cf",1]]){let v=new ks(h,u,12,1,!0);v.rotateZ(Math.PI),v.translate(0,-u/2,0);let g=new _n({color:d,transparent:!0,opacity:p,depthWrite:!1,side:Gt,blending:Ga}),f=new Qe(v,g);f.name="Skyboard exhaust flame",l.add(f)}s.push(l)}function a(o){if(t!=="scooter")return;let c={...window.PokerScooter.defaults,...o.scooter};i.traverse(l=>{let h=/^sc__([a-z]+)__([a-z]+)$/.exec(l.name);h&&(l.visible=h[2]==="always"||c[h[1]]===h[2]),l.isMesh&&l.material.name==="Scooter frame"&&l.material.color.set(c.frame==="gold"?"#d4a13c":"#475560")})}return a(e),{car:n,update:a,measureClearance:()=>null,animate:t==="hoverboard"?o=>{s.forEach((c,l)=>{c.scale.y=1+Math.sin(o*.021+l*1.7)*.12}),n.position.y=Math.sin(o*.0018)*.065,n.rotation.x=Math.sin(o*.0011)*.018,n.rotation.z=Math.sin(o*.0014)*.015}:void 0}}var X0=new URL("./assets/garage/models/bicycle-v1.glb",document.currentScript?.src||location.href).href,Il,Rl;function Xp(){return Il?Promise.resolve():(Rl||(Rl=new Ur().loadAsync(X0).then(r=>{Il=r.scene}).catch(r=>{throw Rl=null,r})),Rl)}function jp(r,e){if(!Il)throw Error("\u0412\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434 \u0435\u0449\u0451 \u0437\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u0442\u0441\u044F");let t=new Ve;t.name="Club bicycle",t.scale.setScalar(1.75);let n=Il.clone(!0);t.add(n),r.add(t),n.traverse(s=>{s.isMesh&&(s.geometry=s.geometry.clone(),s.material=s.material.clone(),s.castShadow=!0,s.receiveShadow=!0)});function i(s){let a={...window.PokerBicycle.defaults,...s.bicycle};n.traverse(o=>{let c=/^bike__([a-z]+)__([a-z]+)$/.exec(o.name);c&&(o.visible=c[2]==="always"||a[c[1]]===c[2]),o.isMesh&&o.material.name==="Bicycle frame"&&o.material.color.set(a.frame==="ruby"?"#b91c32":"#126aa0"),o.isMesh&&o.material.name==="Headlight lens"&&(o.material.emissive.set("#e7f5ff"),o.material.emissiveIntensity=.6)})}return i(e),{car:t,update:i,measureClearance:()=>null}}function pu(r,e=!1){let t=r.isMeshPhysicalMaterial?r:new Kt;return t!==r&&(St.prototype.copy.call(t,r),t.defines.PHYSICAL=""),e?(t.metalness=.45,t.roughness=.29,t.clearcoat=.32,t.clearcoatRoughness=.2,t.envMapIntensity=.74,t):(t.metalness=.64,t.roughness=.19,t.clearcoat=1,t.clearcoatRoughness=.075,t.envMapIntensity=1.22,t)}var j0=document.currentScript?.src||location.href,qp={"bmw-e60":{mobileFile:"./assets/garage/models/bmw-m5-e60-v5-mobile.glb",file:"./assets/garage/models/bmw-m5-e60-v5.glb?v=20261108-admin-e60",paint:"E60_00",glass:"Tinted windows",wheels:"Anthracite alloy"},"mustang-gt500":{mobileFile:"./assets/garage/models/mustang-shelby-gt500-v1-mobile.glb",file:"./assets/garage/models/mustang-shelby-gt500-v1.glb",paint:"carpaint",glass:"tinted_glass",yaw:Math.PI/2,scale:4.812/4.85}};function Yp(r){let e=qp[r];if(!e.pending){let t=typeof matchMedia=="function"&&matchMedia("(max-width: 768px), (pointer: coarse)").matches,n=new URL(t?e.mobileFile:e.file,j0).href;e.pending=new Ur().loadAsync(n).then(i=>{e.template=i.scene}).catch(i=>{throw e.pending=null,i})}return e.pending}function Zp(r,e){let t=qp[e.transport];if(!t.template)throw Error("\u041C\u0430\u0448\u0438\u043D\u0430 \u0435\u0449\u0451 \u0437\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u0442\u0441\u044F");let n=new Ve;n.name=e.transport,n.rotation.y=t.yaw||0,n.scale.setScalar(1.22*(t.scale||1));let i=window.PokerGarage,s={paint:l=>l.paint==="classic"?null:i.item("paint",l.paint).color,wheels:l=>l.wheels==="classic"?null:i.wheelPaintColor(l),glass:l=>l.glassTint==="original"?null:i.glassTints[l.glassTint]?.color},a=t.template.clone(!0),o=[];a.traverse(l=>{if(!l.isMesh)return;l.geometry=l.geometry.clone(),l.material=l.material.name===t.paint?pu(l.material,!0):l.material.clone(),l.castShadow=!0,l.receiveShadow=!0;let h=Object.keys(s).find(u=>t[u]===l.material.name);h&&o.push({kind:h,material:l.material,original:l.material.color.clone()})}),n.add(a),r.add(n);function c(l){for(let{kind:h,material:u,original:d}of o){let p=s[h](l);p?u.color.set(p):u.color.copy(d)}}return c(e),{car:n,update:c,measureClearance:()=>null}}function Kp({render:r,active:e=()=>!1,fps:t=30,document:n=document,requestFrame:i=requestAnimationFrame,cancelFrame:s=cancelAnimationFrame}){let a=0,o=!1,c=!1,l=-1/0;function h(){c||(o=!0,!n.hidden&&!a&&(a=i(u)))}function u(p){if(a=0,c||n.hidden)return;let v=e();(o||v)&&p-l>=1e3/t-.1&&(o=!1,l=p,r(p)),!a&&!c&&(o||e())&&(a=i(u))}function d(){n.hidden?(s(a),a=0):h()}return n.addEventListener("visibilitychange",d),{request:h,dispose(){c=!0,s(a),a=0,n.removeEventListener("visibilitychange",d)}}}function Jp(r){let e=new Set,t=new Set,n=new Set,i=s=>{Array.isArray(s)?s.forEach(i):s?.isMaterial&&t.add(s)};r.traverse(s=>{s.geometry&&e.add(s.geometry),i(s.material),i(s.customDepthMaterial),i(s.customDistanceMaterial)});for(let s of t){for(let a of Object.values(s))a?.isTexture&&n.add(a);s.dispose()}n.forEach(s=>s.dispose()),e.forEach(s=>s.dispose())}function $p(r,e,t=.18){return Math.max(0,r+t-e)}function Pl(r){let e=[[-2.6,.22],[-1.8,.42],[-1.3,.76],[-.65,.94],[-.1,.91],[.35,.68],[.8,.3],[1.25,.19],[1.65,.17]];if(r<=e[0][0])return e[0][1];for(let t=1;t<e.length;t++){let[n,i]=e[t],[s,a]=e[t-1];if(r<=n){let o=(r-s)/(n-s),c=o*o*(3-2*o);return a+(i-a)*c}}return e.at(-1)[1]}function Qp(r,e=[]){let t=!1,n=new Map,i=new Set(e),s=new w;function a(o){for(let c=o;c&&c!==r;c=c.parent)if(i.has(c)||c.userData.groundWheel||/^(rear-wing-|formula-cockpit)/.test(c.name)||c.name.startsWith("front-wing-")&&o.name!=="tapered-nose")return!0;return!1}return{set(o){o=!!o;let c=o!==t;if(!c&&!o)return;t=o,r.updateWorldMatrix(!0,!0);let l=r.matrixWorld.clone().invert();r.traverse(h=>{if(!h.geometry||a(h))return;let u=h.geometry,d=u.getAttribute("position");if(!d||!c&&n.has(u))return;n.has(u)||n.set(u,new Float32Array(d.array));let p=n.get(u);if(d.array.set(p),o){let v=new ht().multiplyMatrices(l,h.matrixWorld),g=v.clone().invert();for(let f=0;f<d.count;f++)s.fromBufferAttribute(d,f).applyMatrix4(v),s.z*=Pl(s.x),s.y>1.08&&(s.y=1.08+(s.y-1.08)*.68),s.applyMatrix4(g),d.setXYZ(f,s.x,s.y,s.z)}d.needsUpdate=!0,u.computeVertexNormals(),u.computeBoundingBox(),u.computeBoundingSphere()})}}}function ef({paint:r,carbon:e,metal:t}){let n=new Ve;n.name="formula-cockpit";function i(f,m,y,_){let x=new Qe(new It(new Rt(f.map(M=>new w(...M))),40,m,10,!1),y);return x.name=_,x.castShadow=x.receiveShadow=!0,n.add(x),x}i([[-1.03,1.47,-.64],[-.99,2.48,-.64],[-.38,2.55,-.65],[.53,2.49,-.46],[1,2.4,0],[.53,2.49,.46],[-.38,2.55,.65],[-.99,2.48,.64],[-1.03,1.47,.64]],.043,e,"halo-ring"),i([[1,2.4,0],[1.13,1.93,0],[1.22,1.44,0]],.038,t,"halo-pillar"),i([[-1.25,1.4,-.34],[-1.27,2.53,-.28],[-1.22,2.65,0],[-1.27,2.53,.28],[-1.25,1.4,.34]],.048,e,"roll-hoop");let s=new St({color:11646391,metalness:.89,roughness:.27}),a=new St({color:14264139,metalness:.82,roughness:.3}),o=new kt(.052,12,8);function c(f){let m=new Qe(o,s);m.position.set(...f),n.add(m)}for(let f of[-1,1]){let m=(x,M,b)=>[x,M,f*b];for(let x of[.68,1.12]){let M=m(1.72,x,1.31);c(M);for(let b of[1.32,2.1]){let P=m(b,1.02,b<1.5?.61:.16);i([P,M],.033,e,"front-wishbone"),c(P)}}i([m(1.72,.68,1.27),m(1.48,1.18,.37)],.026,s,"pushrod"),i([m(1.7,.67,.91),m(1.7,1.32,.91)],.042,s,"damper");let y=Array.from({length:97},(x,M)=>{let b=M*Math.PI/6;return m(1.7+.079*Math.cos(b),.8+M*.0048,.91+.079*Math.sin(b))}),_=new Qe(new It(new Rt(y.map(x=>new w(...x))),144,.014,7,!1),a);_.name="coilover",n.add(_);for(let x of[.78,1.29]){let M=new Qe(new it(.098,.098,.05,20),s);M.position.set(...m(1.7,x,.91)),n.add(M)}}let l=new Ve;l.name="formula-engine-cover";let h=[],u=[],d=[[-2.43,.98,.18,.1],[-2.12,1.18,.32,.26],[-1.64,1.37,.42,.4],[-1.26,1.4,.41,.44],[-.99,1.26,.32,.25]],p=32;d.forEach(([f,m,y,_],x)=>{for(let M=0;M<=p;M++){let b=M/p*Math.PI*2;if(h.push(f,m+Math.sin(b)*_,Math.cos(b)*y),x<d.length-1&&M<p){let P=x*(p+1)+M,O=P+p+1;u.push(P,O,P+1,P+1,O,O+1)}}});for(let f of[0,d.length-1])for(let m=1;m<p-1;m++){let y=f*(p+1);f===0?u.push(y,y+m,y+m+1):u.push(y,y+m+1,y+m)}let v=new ut;v.setAttribute("position",new Ee(h,3)),v.setIndex(u),v.computeVertexNormals();let g=new Qe(v,r);g.castShadow=g.receiveShadow=!0,l.add(g);for(let f of[-1,1])for(let m=0;m<5;m++){let y=new Qe(new st(.025,.07,.19),e);y.position.set(-1.48-m*.13,1.57-m*.055,f*.31),y.rotation.z=-.2,l.add(y)}return n.add(l),{group:n,engine:l}}function fu(r,e){let t=r.getAttribute("position"),n=r.index.array,i=Array.from({length:t.count},()=>new Set);for(let o=0;o<n.length;o+=3){let c=n[o],l=n[o+1],h=n[o+2];i[c].add(l).add(h),i[l].add(c).add(h),i[h].add(c).add(l)}let s=t.array.slice(),a=s;for(let o of[.53,-.55,.53,-.55,.48]){let c=a.slice();for(let l=0;l<i.length;l++){let h=i[l],u=l*3;if(h.size<3)continue;let d=o*e(s[u],s[u+1]);if(!d)continue;let p=0,v=0,g=0;for(let f of h){let m=f*3;p+=a[m],v+=a[m+1],g+=a[m+2]}c[u]+=(p/h.size-a[u])*d,c[u+1]+=(v/h.size-a[u+1])*d,c[u+2]+=(g/h.size-a[u+2])*d}a=c}t.array.set(a),t.needsUpdate=!0,r.computeVertexNormals()}function tf(r,e,t){let n=e.hat,i=new Ve,s=[],a=[],o=[];if(!n||n==="none"||e.helmet&&e.helmet!=="none")return{dispose(){}};i.name="headwear:"+n;let c=(m,y=.88,_=0)=>{let x=new St({color:m,roughness:y,metalness:_,side:Gt});return a.push(x),x},l=c(t.item("hat",n).color),h=c(new Ke(t.item("hat",n).color).multiplyScalar(.66)),u=c("#a79672"),d=c("#242422"),p=(m,y)=>{s.push(m);let _=new Qe(m,y);return _.castShadow=_.receiveShadow=!0,i.add(_),_},v=(m,y,_,x=!1)=>p(new It(new Rt(m.map(M=>new w(...M)),x),64,y,8,x),_);function g(m,y,_,x,M){let b=[];for(let P=0;P<64;P++){let O=P/64*Math.PI*2;b.push([Math.cos(O)*y,m,.015+Math.sin(O)*_])}v(b,x,M,!0)}function f(m,y,_,x,M){let b=[],P=[],O=[];for(let L=0;L<=12;L++)for(let q=0;q<=96;q++){let X=q/96*Math.PI*2,te=L/12,oe=m+(y-m)*te;if(b.push(oe*Math.cos(X),_-x*te*te,.015+oe*.92*Math.sin(X)),P.push(q/96,L/12),L<12&&q<96){let J=L*97+q;O.push(J,J+1,J+96+1,J+1,J+96+2,J+96+1)}}let R=new ut;R.setAttribute("position",new Ee(b,3)),R.setAttribute("uv",new Ee(P,2)),R.setIndex(O),R.computeVertexNormals(),p(R,M),g(_-x,y,y*.92,.004,h)}if(/straw/i.test(n)){let m=new it(.245,.282,.245,64,8);m.translate(0,1.955,.015),p(m,l),f(.27,.48,1.836,.03,l),g(1.854,.285,.269,.017,d);for(let y=1.86;y<2.075;y+=.012)g(y,.282-(y-1.83)*.14,.26-(y-1.83)*.12,.0014,u);for(let y=.3;y<.48;y+=.013)g(1.836-.03*((y-.27)/.21)**2,y,y*.92,.0012,u)}else if(/bucket|duck/i.test(n)){let m=new it(.255,.293,.215,64,8);m.translate(0,1.952,.015),p(m,l),f(.29,.363,1.845,.053,l),g(1.85,.294,.276,.0025,h),g(2.054,.255,.245,.002,h);let y=document.createElement("canvas");y.width=y.height=256;let _=y.getContext("2d");_.fillStyle=t.item("hat",n).color,_.fillRect(0,0,256,256);for(let M=30;M<256;M+=70)for(let b=20;b<256;b+=80)_.fillStyle="#d9ad42",_.beginPath(),_.ellipse(b,M,12,8,0,0,Math.PI*2),_.fill(),_.beginPath(),_.arc(b+9,M-7,6,0,Math.PI*2),_.fill(),_.fillStyle="#e89c34",_.fillRect(b+13,M-8,6,3),_.fillStyle="#201a13",_.fillRect(b+10,M-9,2,2);let x=new jt(y);x.colorSpace=yt,x.wrapS=x.wrapT=Tn,x.repeat.set(4,1),o.push(x),l.map=x}else{let m=new kt(1,64,36,0,Math.PI*2,0,Math.PI*.51);m.scale(.305,.235,.288),m.translate(0,1.82,.015),p(m,l),g(1.818,.305,.288,.007,h);let y=[],_=[],x=[],M=32,b=16;for(let B=0;B<=b;B++)for(let R=0;R<=M;R++){let L=R/M*2-1,q=B/b,X=L*(.292-.018*q),te=.17+.4*Math.sqrt(Math.max(.08,1-L*L))*q,oe=1.814-.028*q-.027*L*L*q;if(y.push(X,oe,te),_.push(R/M,B/b),R<M&&B<b){let J=B*(M+1)+R;x.push(J,J+1,J+M+1,J+1,J+M+2,J+M+1)}}let P=new ut;P.setAttribute("position",new Ee(y,3)),P.setAttribute("uv",new Ee(_,2)),P.setIndex(x),P.computeVertexNormals(),p(P,l);let O=[];for(let B=0;B<=M;B++){let R=B/M*2-1;O.push([R*.274,1.786-.027*R*R,.17+.4*Math.sqrt(Math.max(.08,1-R*R))])}v(O,.004,h);for(let B=0;B<6;B++){let R=B/6*Math.PI*2,L=[];for(let q=0;q<=24;q++){let X=q/24*Math.PI/2;L.push([.307*Math.sin(X)*Math.cos(R),1.82+.237*Math.cos(X),.015+.29*Math.sin(X)*Math.sin(R)])}v(L,.0017,h)}let N=new kt(.015,20,12);if(N.translate(0,2.058,.015),p(N,h),/propeller/i.test(n)){let B=c("#c7c4b9",.35,.8),R=new it(.006,.006,.065,12);R.translate(0,2.09,.015),p(R,B);for(let L=0;L<3;L++){let q=new kt(1,20,12);q.scale(.115,.007,.027),q.translate(.086,0,0),q.rotateY(L/3*Math.PI*2),q.translate(0,2.126,.015),p(q,c(["#ba3847","#3e83ae","#d4b74a"][L]))}}else{let B=document.createElement("canvas");B.width=256,B.height=128;let R=B.getContext("2d");R.clearRect(0,0,256,128),R.fillStyle="#d0b77a",R.font="bold 62px Arial",R.textAlign="center",R.fillText("P21",128,88);let L=new jt(B);L.colorSpace=yt,o.push(L);let q=new St({map:L,transparent:!0,alphaTest:.1,roughness:.9});a.push(q);let X=new $t(.12,.06);X.translate(0,1.945,.265),p(X,q)}}return r.bones.head.add(i),i.position.copy(new w(...r.bones.head.userData.rest).negate()),{dispose(){i.removeFromParent(),s.forEach(m=>m.dispose()),a.forEach(m=>m.dispose()),o.forEach(m=>m.dispose())}}}var Ii=(r,e,t)=>{let n=Math.max(0,Math.min(1,(t-r)/(e-r)));return n*n*(3-2*n)};function nf(r){let e=[],t={};function n(f,m,y,_,x=0){let M=new Tr;M.name=f;let b=m?m.userData.rest:[0,0,0];return M.position.set(y-b[0],_-b[1],x-b[2]),M.userData.rest=[y,_,x],(m||r).add(M),e.push(M),t[f]=M,M}let i=n("pelvis",null,0,0),s=n("spine",i,0,.3),a=n("chest",s,0,.91),o=n("neck",a,0,1.18),c=n("head",o,0,1.4,.1);for(let[f,m]of[["left",-1],["right",1]]){let y=n(f+"Shoulder",a,m*.49,1.09),_=n(f+"Elbow",y,m*.66,.57),x=n(f+"Wrist",_,m*.78,.04,.035),M=n(f+"Hand",x,m*.79,-.15,.07);for(let O=0;O<4;O++)n(f+"Finger"+O,M,m*(.5-(.175+O*.019))*2.55,-.17-O*.007,.07);n(f+"Thumb",M,m*.63,-.13,.11);let b=n(f+"Hip",i,m*.23,-.2,-.01),P=n(f+"Knee",b,m*.34,-.77,-.01);n(f+"Ankle",P,m*.44,-1.3,.08)}r.updateMatrixWorld(!0);let l=new Yr(e);function h(f,m,y){let _=m<.5?"left":"right",x=i,M=i,b=0;if(f===1)x=s,M=a,b=1-Ii(.25,.44,y);else if(f===2||f===9)y<.25?(x=a,M=t[_+"Shoulder"],b=Ii(.175,.245,y)):y<.4?(x=t[_+"Shoulder"],M=t[_+"Elbow"],b=Ii(.29,.38,y)):(x=t[_+"Elbow"],M=t[_+"Wrist"],b=Ii(.43,.49,y));else if(f===3){let P=m<.5?m:1-m;y>.54?(x=t[_+"Hand"],M=t[_+(P>.239?"Thumb":"Finger"+Math.max(0,Math.min(3,Math.round((P-.175)/.019))))],b=Ii(.54,.566,y)):(x=t[_+"Wrist"],M=t[_+"Hand"],b=Ii(.49,.53,y))}else f===4?y<.57?(x=i,M=t[_+"Hip"],b=Ii(.5,.57,y)):y<.76?(x=t[_+"Hip"],M=t[_+"Knee"],b=Ii(.66,.74,y)):(x=t[_+"Knee"],M=t[_+"Ankle"],b=Ii(.79,.84,y)):f===5||f===8?x=M=t[_+"Ankle"]:f===6||f===10?x=M=c:f===7&&(x=a,M=o,b=1-Ii(.17,.225,y));return{indices:[e.indexOf(x),e.indexOf(M),0,0],weights:[1-b,b,0,0]}}function u(f,m,y=!1){let _=f.getAttribute("bodyUv"),x=f.getAttribute("surface"),M=[],b=[];for(let O=0;O<_.count;O++){let N=_.getX(O),B=_.getY(O);if(y&&B<.46){let R=Ii(.174,.251,Math.abs(N-.5)),L=h(1,N,B),q=h(2,N,B);M.push(...L.indices.slice(0,2),...q.indices.slice(0,2)),b.push(L.weights[0]*(1-R),L.weights[1]*(1-R),q.weights[0]*R,q.weights[1]*R)}else{let R=h(x.getX(O),N,B);M.push(...R.indices),b.push(...R.weights)}}f.setAttribute("skinIndex",new jr(M,4)),f.setAttribute("skinWeight",new Ee(b,4));let P=new qr(f,m);return r.add(P),P.bind(l,new ht),P.frustumCulled=!1,P}let d=0,p=!1;function v(f,m,y){d+=(Number(m)-d)*(1-Math.exp(-Math.min(.1,y)*9));let _=Math.sin(f*1.55)*d;a.scale.set(1+_*.003,1+_*.003,1+_*.007),c.rotation.set(Math.sin(f*.57)*.01*d,(p?.025:0)+Math.sin(f*.36)*.024*d,(p?-.016:0)+Math.sin(f*.41)*.008*d);for(let[x,M]of[["left",-1],["right",1]]){t[x+"Shoulder"].rotation.z=(p?M*.026:0)+(Math.sin(f*.79+M*.5)*.009+M*.005)*d,t[x+"Elbow"].rotation.x=(p?M<0?-.045:-.085:0)+(Math.sin(f*.67+M*.4)*.012-.025)*d,t[x+"Hand"].rotation.x=(p?.025:0)+Math.sin(f*.61+M)*.01*d;for(let b=0;b<4;b++)t[x+"Finger"+b].rotation.x=(p?-.14-b*.042:0)+(.035+Math.sin(f*.53+b*.25+M)*.012)*d}r.updateMatrixWorld(!0),l.update()}function g(f,m){r.updateMatrixWorld(!0),t[m].attach(f)}return{skeleton:l,bones:t,mesh:u,update:v,attach:g,weights:h,setRelaxedPose(f){p=!!f},dispose(){l.dispose()}}}var Ll=(r,e,t)=>Math.exp(-(((r-e)/t)**2));function rf(r="bodyNormal"){let e={bodyNormal:[1,1,1,0],bodySlim:[.78,.78,.76,0],bodyAthletic:[1.13,1.18,1.18,0],bodyBeast:[1.31,1.4,1.5,0],bodyBelly:[1.08,1.13,1.08,.22]},[t,n,i,s]=e[r]||e.bodyNormal;return(a,o,c,l)=>{if(l===1){let h=Ll(o,.25,.12),u=Ll(o,.405,.085);a*=1+(t-1)*(.55+.45*h)+s*u,c*=n,c+=s*u*(c>0?1:.15)}if(l===2){let h=(i-1)*Ll(o,.29,.13),u=Math.sign(a)*(.49+(o-.2)*1.05);a=u+(a-u)*(1+h),c*=1+h}if(l===4){let h=o<.55?0:Math.sign(a)*(.27+(o-.55)*.48),u=o<.55?(t-1)*.5:(i-1)*.4*Ll(o,.69,.16);a=h+(a-h)*(1+u),c*=1+u}return[a,o,c]}}function sf(r,e){let t=e.hair||"hairNatural",n=[];if(t==="hairNatural"||e.helmet&&e.helmet!=="none"||e.hat&&e.hat!=="none")return{dispose(){}};let i={hairSilver:"#a9a49c",hairBlond:"#e5ded4",hairSlick:"#19161a",hairProfessor:"#e3ded8",hairCandy:"#f16c9f",hairAfro:"#733c24",hairBlue:"#235a8f"},s=new St({color:i[t]||"#30241d",roughness:.96}),a=new Uint8Array(16384*4);for(let u=0;u<128;u++)for(let d=0;d<128;d++){let p=(u*128+d)*4,v=Math.sin(d*127.1+u*311.7)*43758.5453,g=128+Math.round(28*Math.sin(u*1.7)+28*(v-Math.floor(v)-.5));a[p]=a[p+1]=a[p+2]=g,a[p+3]=255}let o=new ar(a,128,128);o.wrapS=o.wrapT=Tn,o.repeat.set(3,3),o.magFilter=On,o.minFilter=ii,o.generateMipmaps=!0,o.needsUpdate=!0,s.bumpMap=o,s.bumpScale=.002;let c=e.sculptHairTexture?.clone();c&&(c.center.set(.5,.5),c.rotation=Math.PI/2,c.repeat.set(2,2),c.needsUpdate=!0,s.bumpMap=c,s.bumpScale=.0024,i[t]||(s.map=c,s.color.set("#c7b9a4")));let l=new Ve;l.name="hairstyle:"+t;function h(u,d,p,v,g,f,m=0){let y=new kt(1,12,10);n.push(y);let _=new Qe(y,s);_.position.set(u,d,p),_.scale.set(v,g,f),_.rotation.z=m,l.add(_)}if(t==="hairBun"&&h(0,2.025,.045,.122,.103,.119),t==="hairCandy")for(let u of[-1,1])h(u*.208,1.93,.085,.124,.119,.122);if(t==="hairProfessor")for(let u of[-1,1])for(let d=0;d<16;d++){let p=d*Math.PI/15;h(u*(.23+.055*Math.sin(p)),1.717+.094*Math.cos(p),.1+.135*Math.sin(p*2),.118,.051,.07,u*(.6-p*.38))}else if(t==="hairDreads"){let u=new kt(1,48,24,0,Math.PI*2,0,Math.PI*.62);u.scale(.275,.292,.278),u.translate(0,1.62,.1),n.push(u),l.add(new Qe(u,s));for(let d=0;d<5;d++)for(let p=0;p<11;p++){let v=(p+d%2*.5)/11*Math.PI*2,g=.3+d*.28,f=Math.cos(v)*Math.sin(g)*.278,m=.1+Math.sin(v)*Math.sin(g)*.285,y=1.62+Math.cos(g)*.299;if(Math.sin(v)>.25&&d===4)continue;let _=Math.sin(v)>.25?Math.min(.1+d*.035,Math.max(.035,y-1.7)):.1+d*.035,x=[new w(f,y,m),new w(f*1.1,y-.035,.1+(m-.1)*1.12),new w(f*1.16,y-_*.65,.1+(m-.1)*1.17),new w(f*1.12,y-_,.1+(m-.1)*1.18)],M=new It(new Rt(x),16,.02,8,!1),b=M.getAttribute("position");for(let P=0;P<=16;P++){let O=new w;for(let B=0;B<=8;B++)O.add(new w().fromBufferAttribute(b,P*9+B));O.multiplyScalar(1/9);let N=(1-.6*Math.pow(P/16,5))*(1+.045*Math.sin(P*2.4+p));for(let B=0;B<=8;B++){let R=P*9+B,L=new w().fromBufferAttribute(b,R).sub(O).multiplyScalar(N).add(O);b.setXYZ(R,L.x,L.y,L.z)}}M.computeVertexNormals(),n.push(M),l.add(new Qe(M,s))}}else if(t!=="hairBald"){let u=t==="hairBuzz",d=t==="hairAfro",p=t==="hairMohawk"||t==="hairBlue",v=t==="hairDreads",g=t==="hairRocker";for(let f=0;f<7;f++)for(let m=0;m<12;m++){let y=m/12*Math.PI*2,_=f/7*Math.PI*.57;if(p&&Math.abs(Math.cos(y))>.27)continue;let x=Math.cos(y)*Math.sin(_)*.23,M=.1+Math.sin(y)*Math.sin(_)*.24,b=t==="hairCurly"||d,P=u?.026:b?.067:.045,O=u?.018:d?.12:p?.16:b?.065:.075,N=1.62+Math.cos(_)*.29;t==="hairPompadour"&&(O+=Math.max(0,Math.sin(y))*.1,N+=Math.max(0,Math.sin(y))*.04),t==="hairSlick"&&(O*=.72,N+=.018),(t==="hairSidePart"||t==="hairSilver")&&(N+=x*.16),(v||g)&&(O=f>3?.18:.065,N-=f>3?.07:0),h(x,N,M,P,O,P,t==="hairSidePart"?-.5:t==="hairSilver"?-.35:0)}}return r.bones.head.add(l),l.position.copy(r.bones.head.userData.rest?new w(...r.bones.head.userData.rest).negate():new w),l.position.y+=e.sculptHairOffset||0,l.position.z+=e.sculptHairDepth||0,{dispose(){l.removeFromParent(),n.forEach(u=>u.dispose()),s.dispose(),o.dispose(),c?.dispose()}}}function af(r,e,t){let n=[],i=[],s=new Ve;if(!e.glasses||e.glasses==="none"||e.helmet&&e.helmet!=="none")return{dispose(){}};s.name="eyewear:"+e.glasses;let a=e.glasses,o=/round|rimless/.test(a),c=/sport/.test(a),l=/Gold|Silver|browline/.test(a),h=new St({color:t.item("glasses",a).color,metalness:l?.85:.08,roughness:l?.28:.38}),u=new Kt({color:c?"#406d80":"#182322",metalness:c?.65:.15,roughness:.12,clearcoat:1,clearcoatRoughness:.08,transparent:!0,opacity:.94,side:Gt});i.push(h,u);let d=(v,g)=>{n.push(v);let f=new Qe(v,g);return s.add(f),f},p=(v,g)=>d(new It(new Rt(v.map(f=>new w(...f))),32,g,8,!1),h);for(let v of[-1,1]){let g=v*.125,f=1.63,m=.391,y=c?.127:.112,_=o?.079:c?.06:.067,x=[],M=new Yt;for(let O=0;O<=64;O++){let N=O/64*Math.PI*2,B=Math.cos(N),R=Math.sin(N),L=y*(o?B:Math.sign(B)*Math.pow(Math.abs(B),.65)),q=_*(o?R:Math.sign(R)*Math.pow(Math.abs(R),.65));O===0?M.moveTo(L,q):M.lineTo(L,q),x.push(new w(g+L,f+q,m-Math.abs(L)*.16))}let b=new lr(M,32);b.translate(g,f,m-.005),d(b,u),d(new It(new Rt(x,!0),64,l?.0045:.0085,8,!0),h),p([[v*.233,f+.008,.376],[v*.256,f+.004,.3],[v*.273,f-.005,.17],[v*.282,f-.024,.085]],l?.0045:.008);let P=new kt(.011,16,10);P.translate(v*.237,f+.009,.374),d(P,h)}return p([[-.025,1.644,.389],[0,1.655,.404],[.025,1.644,.389]],l?.004:.006),r.bones.head.add(s),s.position.copy(new w(...r.bones.head.userData.rest).negate()),s.position.z+=e.sculptEyewearDepth||0,{dispose(){s.removeFromParent(),n.forEach(v=>v.dispose()),i.forEach(v=>v.dispose())}}}function of(r,e="#c5b899"){let t=new Ve;t.name="wardrobe-wrist-watch",t.position.set(.744,.015,.026),t.rotation.z=-.12;let n=/gold|rose|bronze|DayDate|Skeleton/i.test(r),i=new St({color:n?e:"#b7c2c9",metalness:.88,roughness:.24}),s=new St({color:/roseDress|bronzePilot/.test(r)?"#51382c":"#171d22",roughness:.66,metalness:.1}),a=(x,M,b,P,O)=>{let N=new Qe(x,M);return N.position.set(b,P,O),t.add(N),N},o=a(new Vt(.072,.012,12,64),/Dress|Pilot|smart/i.test(r)?s:i,0,0,0);if(o.rotation.x=Math.PI/2,o.scale.x=.9,!/Dress|Pilot|smart/i.test(r))for(let x=0;x<18;x++){let M=x*Math.PI/9,b=a(new st(.026,.049,.016),i,Math.cos(M)*.065,0,Math.sin(M)*.072);b.rotation.y=-M}let c=/square|smart/i.test(r),l=a(c?new st(.147,.153,.022):new it(.078,.073,.022,64),i,0,0,.078);if(c||(l.rotation.x=Math.PI/2),!c)a(new Vt(.069,.006,12,64),i,0,0,.095);else for(let[x,M,b,P]of[[-.071,0,.008,.15],[.071,0,.008,.15],[0,.071,.14,.008],[0,-.071,.14,.008]])a(new st(b,P,.009),i,x,M,.095);let h=document.createElement("canvas");h.width=h.height=512;let u=h.getContext("2d"),d=/green|Submariner|DayDate/i.test(r),p=/Daytona|square|rose/i.test(r),v=u.createRadialGradient(190,170,20,256,256,256);v.addColorStop(0,d?"#237050":p?"#fff7db":"#294559"),v.addColorStop(1,d?"#072b20":p?"#c7c4b4":"#06121c"),u.fillStyle=v,u.fillRect(0,0,512,512),u.translate(256,256);for(let x=0;x<60;x++)u.save(),u.rotate(x*Math.PI/30),u.strokeStyle=p?"#283333":"#f2dfb3",u.lineWidth=x%5?3:9,u.beginPath(),u.moveTo(0,-221),u.lineTo(0,x%5?-207:-184),u.stroke(),u.restore();let g=(x,M,b)=>{u.save(),u.rotate(x),u.strokeStyle=p?"#203337":"#f4e4bb",u.lineWidth=b,u.lineCap="round",u.beginPath(),u.moveTo(0,18),u.lineTo(0,-M),u.stroke(),u.restore()};if(g(-Math.PI/3,112,13),g(Math.PI/3,168,9),g(Math.PI*.1,183,3),u.fillStyle="#d7b66e",u.beginPath(),u.arc(0,0,14,0,Math.PI*2),u.fill(),u.font="bold 28px Arial",u.textAlign="center",u.fillStyle=p?"#334449":"#e3d6ac",u.fillText("\u2660",0,-80),/GMT/i.test(r)){for(let x=0;x<24;x++)u.beginPath(),u.strokeStyle=x<12?"#a52d40":"#274e9a",u.lineWidth=24,u.arc(0,0,240,x*Math.PI/12,(x+1)*Math.PI/12),u.stroke();g(-Math.PI*.55,172,6)}if(/Daytona/i.test(r))for(let[x,M]of[[-91,35],[91,35],[0,128]])u.fillStyle="#182027",u.beginPath(),u.arc(x,M,48,0,Math.PI*2),u.fill(),u.strokeStyle="#e3dfd3",u.lineWidth=3,u.beginPath(),u.moveTo(x,M),u.lineTo(x+17,M-28),u.stroke();if(/Skeleton/i.test(r))for(let[x,M,b]of[[-60,60,65],[80,45,43],[15,-115,40]]){u.strokeStyle="#d6b783",u.lineWidth=9,u.beginPath(),u.arc(x,M,b,0,Math.PI*2),u.stroke();for(let P=0;P<8;P++){let O=P*Math.PI/4;u.beginPath(),u.moveTo(x+Math.cos(O)*15,M+Math.sin(O)*15),u.lineTo(x+Math.cos(O)*b,M+Math.sin(O)*b),u.stroke()}}/smart/i.test(r)&&(u.fillStyle="#06131d",u.fillRect(-256,-256,512,512),u.fillStyle="#8ae9c7",u.font="bold 100px Arial",u.fillText("10:10",0,10),u.font="32px Arial",u.fillText("POKER21",0,88));let f=new jt(h);f.colorSpace=yt,f.anisotropy=4;let m=a(c?new $t(.13,.13):new ni(.066,64),new St({map:f,roughness:.34,metalness:.1}),0,0,.098),y=a(c?new $t(.13,.13):new ni(.066,64),new Kt({color:"#e7f4ff",transparent:!0,opacity:.11,roughness:.05,metalness:0,clearcoat:1,depthWrite:!1}),0,0,.101),_=a(new it(.012,.012,.019,16),i,.085,0,.08);return _.rotation.z=Math.PI/2,{group:t,dispose(){let x=new Set;t.traverse(M=>{M.geometry?.dispose(),M.material&&x.add(M.material)});for(let M of x)M.dispose();f.dispose()}}}function mu(r="#d3b15b",e="rubyLion"){let t=new Ve;t.name="wardrobe-finger-ring",t.position.set(.731,-.225,.07);let n=["silverSpade","clubSignet","diamondKing"].includes(e),i=new St({color:n?"#c6d3df":"#c5a14d",metalness:.9,roughness:.24}),s=new Kt({color:e==="rubyLion"?"#a51c39":e==="emeraldCrown"?"#167953":e==="diamondKing"?"#e8f7ff":r,metalness:.08,roughness:.1,clearcoat:1}),a=new Qe(new Vt(.026,.006,12,48),i);a.name="ring-band",a.rotation.x=Math.PI/2,t.add(a);let o=new Qe(e==="clubSignet"?new it(.021,.019,.012,8):new st(.029,.029,.012),i);e==="clubSignet"&&(o.rotation.x=Math.PI/2),o.name="ring-bezel",o.position.z=.028,t.add(o);let c;if(e==="silverSpade"){let h=new Yt;h.moveTo(0,.019),h.bezierCurveTo(-.008,.007,-.022,-.002,-.012,-.009),h.quadraticCurveTo(-.004,-.014,0,-.006),h.quadraticCurveTo(.004,-.014,.012,-.009),h.bezierCurveTo(.022,-.002,.008,.007,0,.019),h.lineTo(.006,-.017),h.lineTo(-.006,-.017),h.closePath(),c=new qt(h,{depth:.003,bevelEnabled:!1})}else e==="clubSignet"||e==="goldAces"?c=new st(.022,.025,.004):c=e==="emeraldCrown"?new st(.02,.024,.012):new Ar(e==="diamondKing"?.021:.017);let l=new Qe(c,e==="silverSpade"||e==="goldAces"?i:s);if(l.name="ring-face:"+e,l.scale.z=.5,l.position.z=.039,t.add(l),["clubSignet","goldAces"].includes(e)){let h=document.createElement("canvas");h.width=h.height=128;let u=h.getContext("2d");u.fillStyle=n?"#24343d":"#45341a",u.fillRect(0,0,128,128),u.fillStyle=n?"#e1eaf1":"#edce83",u.font="bold 48px Arial",u.textAlign="center",u.textBaseline="middle",u.fillText(e==="goldAces"?"AA":"P21",64,66,116),s.map=new jt(h),s.map.colorSpace=yt,l.material=s}return{group:t,dispose(){t.traverse(h=>h.geometry?.dispose()),s.map?.dispose(),i.dispose(),s.dispose()}}}var Dl=new Map;async function q0(r){Dl.has(r)||Dl.set(r,fetch("./assets/player-hall/character-3d/sculpt/"+r+".bin").then(a=>{if(!a.ok)throw Error("Character anatomy: "+a.status);return a.arrayBuffer()}).catch(a=>{throw Dl.delete(r),a}));let e=await Dl.get(r),t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),i=4+t,s=new ut;return s.setAttribute("position",new gn(new Float32Array(e.slice(i,i+n.vertices*12)),3)),s.setAttribute("normal",new gn(new Float32Array(e.slice(i+n.vertices*12,i+n.vertices*24)),3)),s.setIndex(new gn(new Uint32Array(e.slice(i+n.vertices*24)),1)),s}var on=(r,e,t)=>{let n=Math.max(0,Math.min(1,(t-r)/(e-r)));return n*n*(3-2*n)},Pi=r=>{let e=Math.sin(r*127.1+311.7)*43758.5453;return e-Math.floor(e)};async function lf(r,e,{streetFinish:t=!1,streetSilhouette:n=!1}={}){let i=new Ve,s=nf(i),a=[],o=[],c=[],l=rf(e.body),h=r.wardrobeSubcategory("pants",e.pants)==="shorts",u=e.suit?.endsWith("Tee"),d=e.suit?.endsWith("Tank"),p=e.helmet&&e.helmet!=="none",v=!p||e.visor==="open",g=Promise.all(["head","face-v2","hand-left","hand-right","shirt-"+(d?"tank":u?"tee":"jacket"),h?"shorts":"pants",...p?["helmet-shell"]:[]].map(q0)),f=(F,de=.8,ie=0,fe=!1)=>{let K=fe?Kt:St,le=new K({color:F,roughness:de,metalness:ie});return o.push(le),le},m=f("#ffffff",.96),y=f("#ffffff",.73),_=f("#6b4735",.84),x=f("#73503c",.59),M=f("#453127",.51),b=f("#0b0908",.15),P=f("#efe6d2",.32),O=f("#6e5341",.42),N=f(r.item("suit",e.suit).color,.94,0,!0),B=f(new Ke(r.item("suit",e.suit).color).multiplyScalar(.7),.92),R=f(r.item("pants",e.pants).color,.96),L=f(new Ke(r.item("pants",e.pants).color).multiplyScalar(.68),.94),q=f(r.item("shoes",e.shoes).color,.49,0,!0),X=f(new Ke(r.item("shoes",e.shoes).color).multiplyScalar(.78),.64),te=f("#dedbd3",.84),oe=f("#b1afa8",.93),J=f("#c5a259",.3,.88);N.clearcoat=/leather|Biker/i.test(e.suit)?.25:0,N.roughness=/leather|Biker/i.test(e.suit)?.46:.94,N.sheen=/Knit|velvet/i.test(e.suit)?.65:.12,N.sheenRoughness=.85,q.clearcoat=.18,q.clearcoatRoughness=.48,q.color.r>q.color.g*1.8&&q.color.r>q.color.b*1.4&&(q.color.multiplyScalar(.62),X.color.multiplyScalar(.62));let ue=["classic","ruby","midnight"].includes(e.pants);ue&&(R.color.set("#171b20"),L.color.set("#101317"));let Ne=f("#ffffff",.97);Ne.vertexColors=!0,Ne.side=Gt;function He(F){let de=new Uint8Array(65536);for(let fe=0;fe<128;fe++)for(let K=0;K<128;K++){let le=(fe*128+K)*4,me=F==="cloth"?128+24*Math.cos(K*Math.PI)+20*Math.sin(fe*Math.PI/2)+Pi(le)*15:128+(Pi(le)-.5)*48;de[le]=de[le+1]=de[le+2]=me,de[le+3]=255}let ie=new ar(de,128,128);return ie.wrapS=ie.wrapT=Tn,ie.repeat.set(F==="cloth"?4:8,F==="cloth"?4:8),ie.magFilter=On,ie.minFilter=ii,ie.generateMipmaps=!0,ie.anisotropy=4,ie.needsUpdate=!0,c.push(ie),ie}let[Se,[ke,Re]]=await Promise.all([g,Promise.all(["fur","skin"].map(F=>new Rr().loadAsync("./assets/player-hall/character-3d/sculpt/"+F+"-albedo-v1.webp")))]);for(let F of[ke,Re])F.colorSpace=yt,F.wrapS=F.wrapT=Tn,F.anisotropy=4,c.push(F);ke.repeat.set(2,3),Re.repeat.set(2,2),m.map=ke,m.bumpMap=ke,m.bumpScale=.0024,y.map=Re,m.onBeforeCompile=F=>{F.vertexShader=`attribute float surface;varying float furRegion;varying float furHeight;
`+F.vertexShader,F.vertexShader=F.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
furRegion=surface;furHeight=position.y;`),F.fragmentShader=`varying float furRegion;varying float furHeight;
`+F.fragmentShader,F.fragmentShader=F.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
   float beard=step(5.5,furRegion)*(1.-step(6.5,furRegion))*(1.-smoothstep(1.42,1.62,furHeight));float grey=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(grey*1.6),beard*.72);
  `)},m.customProgramCacheKey=()=>"sculpted-chimp-beard-v1";let Le=He("cloth"),Ie=He("skin");for(let F of[N,B,R,L])F.bumpMap=Le,F.bumpScale=8e-4;for(let F of[y,x,M])F.bumpMap=Ie,F.bumpScale=65e-5;function Y(F,de,ie,fe,K=!0){let le=F.getAttribute("position"),me=[],I=[];for(let j=0;j<le.count;j++){let Z=le.getX(j),be=le.getY(j),ye=le.getZ(j),we=typeof ie=="function"?ie(Z,be,ye):ie;if(K){let Ce=l(Z,.5-be/3.825,ye,we);if(fe==="shirt-body"){let _e=l(Z,.5-be/3.825,ye,1),Oe=l(Z,.5-be/3.825,ye,2),lt=on(.45,.6,Math.abs(Z));Ce=_e.map((qe,$e)=>qe+(Oe[$e]-qe)*lt)}Z=Ce[0],be=(.5-Ce[1])*3.825,ye=Ce[2],le.setXYZ(j,Z,be,ye)}me.push(.5+Z/2.55,.5-be/3.825),I.push(we)}F.setAttribute("bodyUv",new Ee(me,2)),F.setAttribute("surface",new Ee(I,1)),F.getAttribute("uv")||F.setAttribute("uv",new Ee(me,2)),(!F.getAttribute("normal")||K&&e.body&&e.body!=="bodyNormal")&&F.computeVertexNormals(),a.push(F);let Te=s.mesh(F,de,n&&fe==="shirt-body");return Te.name=fe||"",Te.castShadow=Te.receiveShadow=!0,Te}function ze(F,de,ie,fe,K){let le=new kt(1,40,28);return le.scale(...ie),le.translate(...de),Y(le,F,fe,K)}function C(F,de,ie,fe,K,le=!1){return Y(new It(new Rt(F.map(me=>new w(...me)),le),Math.max(24,F.length*5),de,8,le),ie,fe,K)}function S(F,de,ie,fe,K,le,me,I,Te){let j=[];for(let Z=0;Z<64;Z++){let be=Z/64*Math.PI*2;j.push([F+fe*Math.cos(be),de,ie+K*Math.sin(be)])}return C(j,le,me,I,Te,!0)}function H(F,de,ie,fe,K,le,me,I,Te=.023){k([[F,de+Te,ie,fe+.003,K+.003],[F,de+.007,ie,fe+.001,K+.001],[F,de,ie,fe,K]],le,me,I,{rings:12,sides:64,capTop:!1,capBottom:!1});let j=[],Z=[],be=64;for(let we=0;we<=be;we++){let Ce=we/be*Math.PI*2;if(j.push(F+fe*Math.cos(Ce),de,ie+K*Math.sin(Ce),F+(fe-.011)*Math.cos(Ce),de+.001,ie+(K-.011)*Math.sin(Ce)),we<be){let _e=we*2;Z.push(_e,_e+2,_e+1,_e+2,_e+3,_e+1)}}let ye=new ut;ye.setAttribute("position",new Ee(j,3)),ye.setIndex(Z),ye.computeVertexNormals(),Y(ye,le,me,I+"-inside")}function k(F,de,ie,fe,{sides:K=64,rings:le=80,clothFolds:me=0,capTop:I=!0,capBottom:Te=!0,fork:j=!1}={}){let Z=[],be=[],ye=[],we=F[0][1],Ce=F.at(-1)[1];function _e(qe){let $e=0;for(;$e<F.length-2&&F[$e+1][1]>qe;)$e++;let dt=F[$e],gt=F[$e+1],Mt=Math.max(0,Math.min(1,(dt[1]-qe)/(dt[1]-gt[1])));return dt.map((At,Ct)=>{if(Ct===1)return qe;let ln=F[Math.max(0,$e-1)][Ct],vn=F[Math.min(F.length-1,$e+2)][Ct];return .5*(2*At+(-ln+gt[Ct])*Mt+(2*ln-5*At+4*gt[Ct]-vn)*Mt*Mt+(-ln+3*At-3*gt[Ct]+vn)*Mt*Mt*Mt)})}for(let qe=0;qe<=le;qe++){let $e=we+(Ce-we)*qe/le,[dt,,gt,Mt,At]=_e($e);for(let Ct=0;Ct<=K;Ct++){let ln=Ct/K*Math.PI*2+(j?Math.PI/2:0),vn=dt+Mt*Math.cos(ln),zn=gt+At*Math.sin(ln),ji=$e;if(j){let xn=Ct/K,hi=xn<=.5,U=hi?xn*4*Math.PI:Math.PI+(xn-.5)*4*Math.PI,se=dt+(hi?-1:1)*Mt/2+Mt/2*Math.cos(U),ge=gt+At*Math.sin(U),Ae=on(.02,-.28,$e);vn+=(se-vn)*Ae,zn+=(ge-zn)*Ae}if(me){let xn=Math.sin(Math.PI*qe/le)*(.25+.75*Math.exp(-Math.pow(($e-.3)/.24,2))),hi=Math.sin($e*26+ln*3)*Math.sin(ln*2+.4)*xn;zn+=me*hi*Math.sin(ln),vn+=me*hi*Math.cos(ln),ji+=me*.35*Math.sin(ln*5+$e*10)*xn}if(Z.push(vn,ji,zn),be.push(Ct/K,qe/le),qe<le&&Ct<K){let xn=qe*(K+1)+Ct;ye.push(xn,xn+1,xn+K+1,xn+1,xn+K+2,xn+K+1)}}}for(let qe of[0,le]){if(qe===0&&!I||qe===le&&!Te)continue;let $e=qe*(K+1),dt=Z.length/3,gt=new w;for(let Mt=0;Mt<K;Mt++)gt.add(new w(...Z.slice(($e+Mt)*3,($e+Mt)*3+3)));gt.multiplyScalar(1/K),Z.push(gt.x,gt.y,gt.z),be.push(.5,qe/le);for(let Mt=0;Mt<K;Mt++)ye.push(dt,$e+Mt+(qe===0?1:0),$e+Mt+(qe===0?0:1))}let Oe=new ut;Oe.setAttribute("position",new Ee(Z,3)),Oe.setAttribute("uv",new Ee(be,2)),Oe.setIndex(ye),Oe.computeVertexNormals();let lt=Oe.getAttribute("normal");for(let qe=0;qe<=le;qe++){let $e=qe*(K+1),dt=$e+K,gt=new w().fromBufferAttribute(lt,$e).add(new w().fromBufferAttribute(lt,dt)).normalize();lt.setXYZ($e,gt.x,gt.y,gt.z),lt.setXYZ(dt,gt.x,gt.y,gt.z)}return Y(Oe,de,ie,fe)}if(v){let j=function(Ce){let _e=Ce.clone();return o.push(_e),_e.onBeforeCompile=Oe=>{Oe.uniforms.chimpPortrait={value:Te},Oe.vertexShader=`varying vec3 facialPoint;
`+Oe.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
facialPoint=position;`),Oe.fragmentShader=`uniform sampler2D chimpPortrait;varying vec3 facialPoint;
`+Oe.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
     vec3 p=facialPoint;
     float imageY=.3475+(1.64-p.y)*mix(1.72,1.10,smoothstep(1.64,1.78,p.y));
     float width=mix(1.01,1.20,smoothstep(1.45,1.62,p.y));
     vec2 uv=vec2(.505+p.x*width,1.-imageY);
     float mixAmount=smoothstep(-.03,.16,p.z)*smoothstep(.008,.09,uv.y)*smoothstep(.006,.07,1.-uv.y);
     vec3 pigment=texture2D(chimpPortrait,clamp(uv,0.,1.)).rgb;
     diffuseColor.rgb=mix(diffuseColor.rgb,pigment*1.13,mixAmount);
    `)},_e.customProgramCacheKey=()=>"chimp-facial-projection-v2",_e},F=[],de=[],ie=Se[0].getAttribute("position"),fe=Se[1].getAttribute("position");for(let Ce=0;Ce<ie.count;Ce++)F.push((Math.atan2(ie.getZ(Ce)-.015,ie.getX(Ce))+Math.PI)/(2*Math.PI),(ie.getY(Ce)-1.17)/.84);for(let Ce=0;Ce<fe.count;Ce++)de.push((fe.getX(Ce)+.26)/.52,(fe.getY(Ce)-1.29)/.48);Se[0].setAttribute("uv",new Ee(F,2)),Se[1].setAttribute("uv",new Ee(de,2));let K=Se[1],le=[],me=Ce=>Math.exp(-Ce*Ce);for(let Ce=0;Ce<fe.count;Ce++){let _e=fe.getX(Ce),Oe=fe.getY(Ce),lt=fe.getZ(Ce),qe=Math.abs(_e),$e=on(.24,.31,lt),dt=1.43+.012*(_e/.15)**2+.029*_e,gt=me((_e/.139)**2),Mt=Oe-dt,At=gt*(.012*me((Mt-.011)/.011)+.017*me((Mt+.013)/.012)-.009*me(Mt/.005)),Ct=me((qe-.036)/.033)*me((Oe-1.563)/.029),ln=me((_e/.069)**2)*me(((Oe-1.565)/.039)**2),vn=me((qe-.112)/.067)*me((Oe-1.644)/.047),zn=me((qe-.147)/.023)*me((Oe-dt)/.017);fe.setXYZ(Ce,_e+Math.sign(_e)*.008*Ct*$e,Oe,lt+$e*(At+.009*Ct-.008*zn));let ji=on(.135,.225,qe)*(.35+.65*on(1.53,1.7,Oe)),xn=(1-.76*ln*$e-.29*vn-.54*gt*me(Mt/.006)*$e)*(1-.32*ji);le.push(xn,xn*(1-.1*Ct),xn*(1-.15*Ct))}K.setAttribute("color",new Ee(le,3)),K.computeVertexNormals();let I=y.clone();I.vertexColors=!0,o.push(I);let Te=await new Rr().loadAsync("./assets/player-hall/character-3d/sculpt/chimp-facial-albedo-v2.webp");Te.colorSpace=yt,Te.anisotropy=4,c.push(Te);let Z=[],be=[],ye=Se[0].attributes.normal;for(let Ce=0;Ce<ie.count;Ce+=3){let _e=ie.getX(Ce),Oe=ie.getY(Ce),lt=ie.getZ(Ce);if(Math.abs(_e)<.17||Oe<1.28||Oe>1.6||lt<-.13||ye.getX(Ce)*_e<.04)continue;let qe=.012+.019*Pi(Ce),$e=.0018+.0027*Pi(Ce+1),dt=Math.sign(_e),gt=_e+dt*(.002+.006*Pi(Ce+2)),Mt=lt-.01;Z.push(_e,Oe,lt-$e,_e,Oe,lt+$e,gt,Oe-qe,Mt,_e,Oe,lt+$e,_e+dt*.0025,Oe+.002,lt,gt,Oe-qe,Mt);let At=.68+.32*Pi(Ce+3);for(let Ct of[1,.92,.74,.92,1,.74])be.push(.064*At*Ct,.041*At*Ct,.03*At*Ct)}let we=new ut;we.setAttribute("position",new Ee(Z,3)),we.setAttribute("color",new Ee(be,3)),we.computeVertexNormals(),Y(we,Ne,6,"cheek-whiskers",!1),Y(Se[0],j(m),6,"sculpt-cranium",!1),Y(Se[1],j(I),6,"sculpt-facial-mask",!1)}else Se[0].dispose(),Se[1].dispose();for(let F=0;F<2;F++)Y(Se[F+2],y,3,F?"sculpt-right-hand":"sculpt-left-hand",!1);if(v){for(let F of[-1,1]){let de=new kt(1,64,40),ie=de.attributes.position,fe=[],K=new Ke("#564235"),le=new Ke("#946330"),me=new Ke("#372b20"),I=new Ke("#100e0c");for(let j=0;j<ie.count;j++){let Z=ie.getX(j),be=ie.getY(j),ye=ie.getZ(j),we=Math.hypot(Z/.48,be/.78),Ce=K.clone();ye>0&&(Ce.lerp(me,1-on(.94,1.08,we)),Ce.lerp(le,(1-on(.79,.96,we))*(.82+.12*Math.sin(27*Math.atan2(be,Z)))),Ce.lerp(I,1-on(.39,.51,we))),fe.push(Ce.r,Ce.g,Ce.b),ie.setXYZ(j,F*.112+Z*.036,1.64+be*.023,.287+ye*.03)}de.setAttribute("color",new Ee(fe,3));let Te=f("#ffffff",.19,0,!0);Te.vertexColors=!0,Te.clearcoat=1,Te.clearcoatRoughness=.1,Y(de,Te,6,"eye-socket",!1),ze(P,[F*.112-.005,1.647,.315],[.0027,.002,.0015],6,"eye-catchlight");for(let j of[!0,!1]){let Z=[];for(let be=0;be<=16;be++){let ye=be/16,we=Math.PI*ye;Z.push([F*(.112-.037*Math.cos(we)),1.64+(j?.013:-.015)*Math.sin(we)+.002*(ye-.5),.29+.023*Math.sin(we)])}C(Z,j?.005:.0035,_,6,"eyelid")}C([[F*.059,1.597,.31],[F*.103,1.593,.304],[F*.151,1.61,.276]],.0016,_,6,"orbital-fold"),ze(b,[F*.045,1.552,.39],[.013,.008,.005],6,"nostril-cavity"),C([[F*.075,1.515,.34],[F*.116,1.49,.34],[F*.139,1.453,.323]],.0016,_,6,"muzzle-fold")}C([[-.076,1.375,.292],[0,1.362,.302],[.076,1.375,.292]],.0017,_,6,"chin-fold");for(let F of[-1,1]){let de=[],ie=[],fe=[];for(let j=0;j<=16;j++)for(let Z=0;Z<=64;Z++){let be=j/16,ye=Z/64*Math.PI*2,we=F*(.295+.082*be*Math.cos(ye)),Ce=1.674+.119*be*Math.sin(ye),_e=.035+.04*be*be+.009*Math.cos(ye)*be;de.push(we,Ce,_e);let Oe=new Ke("#462e24").lerp(new Ke("#87664d"),be*be);if(ie.push(Oe.r,Oe.g,Oe.b),j<16&&Z<64){let lt=j*65+Z;fe.push(lt,lt+1,lt+64+1,lt+1,lt+64+2,lt+64+1)}}let me=new ut;me.setAttribute("position",new Ee(de,3)),me.setAttribute("color",new Ee(ie,3)),me.setIndex(fe);let I=f("#ffffff",.78);I.vertexColors=!0,I.side=Gt,Y(me,I,10,"ear-bowl");let Te=[];for(let j=0;j<64;j++){let Z=j/64*Math.PI*2;Te.push([F*(.295+.082*Math.cos(Z)),1.674+.119*Math.sin(Z),.075+.009*Math.cos(Z)])}C(Te,.007,f("#81634d",.87),10,"ear-helix",!0),C([[F*.311,1.607,.056],[F*.332,1.649,.057],[F*.323,1.697,.057],[F*.294,1.716,.052]],.007,_,10,"ear-antihelix"),ze(f("#71503d",.87),[F*.307,1.562,.047],[.035,.032,.027],10,"ear-lobe")}}k([[0,1.43,0,.12,.13],[0,1.3,0,.15,.145],[0,1.15,0,.18,.155]],m,7,"fur-neck");for(let F of[-1,1]){let de=d?[[F*.44,1.15,-.015,.11,.13],[F*.51,1.04,-.012,.16,.155]]:u?[[F*.57,.83,-.005,.134,.132]]:[[F*.744,.07,.026,.065,.061]];(d||u)&&de.push([F*.57,.8,-.005,.134,.132],[F*.64,.59,.01,.116,.122],[F*.675,.43,.025,.139,.132],[F*.714,.22,.035,.116,.105]),de.push([F*.744,.015,.026,.066,.061]),k(de,m,2,"fur-arm-"+F);let ie=h?[[F*.285,-.655,-.02,.126,.125],[F*.315,-.74,-.02,.135,.13],[F*.34,-.91,-.008,.119,.112],[F*.37,-1.09,-.01,.127,.106],[F*.395,-1.34,-.015,.087,.081],[F*.41,-1.61,.01,.061,.064]]:[[F*.41,-1.52,.01,.061,.064],[F*.41,-1.61,.01,.061,.064]];k(ie,m,4,"fur-leg-"+F);for(let fe=0;fe<4;fe++){let K=[-.06,-.02,.022,.06][fe],le=[.139,.178,.167,.127][fe],me=F*(.755+K*1.12),I=-.245-le*.84,Te=new kt(1,20,14);Te.scale(.01,.018,.0035),Te.translate(me,I,.124),Y(Te,O,3,"fingernail"),C([[me-.014,I+.049,.107],[me,I+.051,.111],[me+.014,I+.049,.107]],.0013,_,3,"finger-crease")}C([[F*.71,-.032,.071],[F*.75,-.039,.077],[F*.794,-.032,.068]],.0016,_,3,"wrist-fold")}let E=[],D=Se[4].getAttribute("position");if(n){for(let F=0;F<D.count;F++){let de=D.getX(F),ie=D.getY(F),fe=D.getZ(F),K=on(.25,.54,Math.abs(de))*on(.63,.97,ie),le=on(.48,.72,Math.abs(de))*(1-on(.04,.42,ie)),me=on(.5,.71,Math.abs(de))*on(.14,.38,ie)*(1-on(.82,1.03,ie));D.setXYZ(F,de*(1-.14*K-.042*le-.045*me),ie-.105*K,fe*(1-.11*K-.09*me))}fu(Se[4],(F,de)=>on(.105,.25,de)*(.46+.54*on(.24,.58,Math.abs(F)))),fu(Se[5],(F,de)=>on(-1.56,-1.34,de)*(1-on(-.22,-.03,de)))}for(let F=0;F<D.count;F++)E.push(Math.abs(D.getX(F))>.49?1:0);Se[4].setAttribute("seamRegion",new Ee(E,1));let W=N.clone(),V=new Cr({depthPacking:$s});o.push(W,V);let ce=F=>{F.vertexShader=`attribute float seamRegion;varying vec2 garmentHemCoords;
`+F.vertexShader,F.vertexShader=F.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
garmentHemCoords=vec2(seamRegion,position.y);`),F.fragmentShader=`varying vec2 garmentHemCoords;
`+F.fragmentShader,F.fragmentShader=F.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if((garmentHemCoords.x<.5&&garmentHemCoords.y<.118)||(garmentHemCoords.x>=.5&&garmentHemCoords.y<`+(u?.798:.033).toFixed(3)+"))discard;")};W.onBeforeCompile=ce,V.onBeforeCompile=ce,W.customProgramCacheKey=()=>"sculpt-sewn-hem-"+(u?"tee":d?"tank":"jacket"),V.customProgramCacheKey=()=>"sculpt-sewn-depth-"+(u?"tee":d?"tank":"jacket");let Q=[];for(let F=0;F<D.count;F++){let de=D.getX(F),ie=D.getY(F),fe=D.getZ(F),K=.5+.5*Math.sin(27*ie+6*de+2*Math.sin(17*de+11*fe)),le=Math.exp(-((ie-.54)**2)/.034)*on(.48,.68,Math.abs(de)),me=.89+.055*K+.13*le;Q.push(me,me,me*(1+.06*le))}Se[4].setAttribute("color",new Ee(Q,3)),W.vertexColors=!0;let re=Y(Se[4],W,(F,de)=>Math.abs(F)>.52&&de>.015?2:1,"shirt-body");re.customDepthMaterial=V;for(let F of[-1,1])d||H(F*(u?.57:.744),u?.773:.014,u?.01:.026,u?.165:.08,u?.161:.076,B,2,"sewn-sleeve-hem",u?.026:.019);let Ue=[];for(let F=0;F<64;F++){let de=F/64*Math.PI*2;Ue.push([.183*Math.cos(de),1.234-.034*Math.sin(de)**2,.132*Math.sin(de)])}C(Ue,.012,B,1,"ribbed-collar",!0),H(0,.097,.006,.415,.229,B,1,"sewn-shirt-hem",.021);function Ge(F,de,ie=!0){let fe=ie?-1/0:1/0;for(let K of i.children){if(!K.name.startsWith("pants-")&&K.name!=="shirt-body")continue;let le=K.geometry.getAttribute("position"),me=K.geometry.index.array;for(let I=0;I<me.length;I+=3){let Te=me[I],j=me[I+1],Z=me[I+2],be=le.getX(Te),ye=le.getY(Te),we=le.getX(j),Ce=le.getY(j),_e=le.getX(Z),Oe=le.getY(Z),lt=(Ce-Oe)*(be-_e)+(_e-we)*(ye-Oe);if(Math.abs(lt)<1e-10)continue;let qe=((Ce-Oe)*(F-_e)+(_e-we)*(de-Oe))/lt,$e=((Oe-ye)*(F-_e)+(be-_e)*(de-Oe))/lt,dt=1-qe-$e;if(qe<-1e-4||$e<-1e-4||dt<-1e-4)continue;let gt=le.getZ(Te)*qe+le.getZ(j)*$e+le.getZ(Z)*dt;(ie?gt>fe:gt<fe)&&(fe=gt)}}return Number.isFinite(fe)?fe:ie?.2:-.2}function Pe(F,de,ie,fe=!0,K=.0016){return C(F.map(([le,me])=>[le,me,Ge(le,me,fe)+(fe?.0025:-.0065)]),K,de,4,ie)}Y(Se[5],R,4,"pants-body");for(let F of[-1,1]){h?H(F*.245,-.676,-.02,.183,.174,R,4,"sewn-shorts-hem",.018):H(F*.41,-1.548,-.02,.102,.092,L,4,"sewn-pants-hem",.02),Pe([[F*.32,-.035],[F*.36,-.13],[F*.392,-.23]],L,"front-pocket");let de=[],ie=[],fe=[],K=12,le=12;for(let Te=0;Te<=le;Te++)for(let j=0;j<=K;j++){let Z=j/K,be=Te/le,ye=F*.24+(Z-.5)*.15,we=-.055-be*(.155+.022*(1-Math.abs(Z-.5)*2)),Ce=Ge(ye,we,!1)-.002-.003*Math.sin(Z*Math.PI)*Math.sin(be*Math.PI);if(de.push(ye,we,Ce),ie.push(Z,be),j<K&&Te<le){let _e=Te*(K+1)+j;fe.push(_e,_e+1,_e+K+1,_e+1,_e+K+2,_e+K+1)}}let me=new ut;me.setAttribute("position",new Ee(de,3)),me.setAttribute("uv",new Ee(ie,2)),me.setIndex(fe),Y(me,R,4,"rear-pocket-patch",!1);let I=[[-.068,0],[.068,0],[.068,-.142],[0,-.163],[-.068,-.142],[-.068,0]].map(([Te,j])=>[F*.24+Te,-.061+j]);Pe(I,L,"rear-pocket-stitch",!1,.0012)}if(Pe([[0,.08],[0,-.06],[.019,-.19]],L,"fly-stitch"),!u&&!d&&!/Knit|Puffer|Hoodie/i.test(e.suit)){let F=/Bomber/i.test(e.suit),de=F?B:f("#171b1d",.92),ie=f("#303432",.84),fe=[],K=[],le=[],me=8,I=36;for(let j=0;j<=I;j++)for(let Z=0;Z<=me;Z++){let be=.2+j/I*.96,ye=(Z/me-.5)*(F?.031:.15+.055*j/I);if(fe.push(ye,be,Ge(ye,be,!0)+.006),K.push(Z/me,j/I),Z<me&&j<I){let we=j*(me+1)+Z;le.push(we,we+1,we+me+1,we+1,we+me+2,we+me+1)}}let Te=new ut;Te.setAttribute("position",new Ee(fe,3)),Te.setAttribute("uv",new Ee(K,2)),Te.setIndex(le),Y(Te,de,1,"jacket-inner-shirt",!1);for(let j of[-1,1]){let Z=[[j*.092,1.16],[j*.11,.95],[j*.105,.6],[j*.075,.2]].map(([ye,we])=>[ye,we,Ge(ye,we,!0)+.005]);C(Z,.004,B,1,"jacket-front-edge");let be=[[j*.27,.59],[j*.35,.44]].map(([ye,we])=>[ye,we,Ge(ye,we,!0)+.003]);C(be,.003,B,1,"jacket-pocket-welt")}if(/Blazer|Dinner|Biker/i.test(e.suit)){for(let j of[-1,1]){let Z=[[j*.1,1.19],[j*.2,1.02],[j*.105,.77],[j*.067,1.02]],be=Z.flatMap(([we,Ce])=>[we,Ce,Ge(we,Ce,!0)+.012]),ye=new ut;ye.setAttribute("position",new Ee(be,3)),ye.setIndex([0,1,2,0,2,3]),ye.computeVertexNormals(),Y(ye,N,1,"folded-lapel",!1),C(Z.map(([we,Ce])=>[we,Ce,Ge(we,Ce,!0)+.014]),.0014,B,1,"lapel-stitch")}for(let j of[.48,.31]){let Z=new it(.009,.009,.006,20);Z.rotateX(Math.PI/2),Z.translate(.1,j,Ge(.1,j,!0)+.008),Y(Z,J,1,"jacket-button",!1)}}else{if(["classic","ruby","midnight"].includes(e.suit))for(let j of[-1,1])C([[j*.53,1.04,.16],[j*.6,.8,.15],[j*.65,.56,.14],[j*.7,.28,.12]],.008,te,2,"racing-sleeve-piping");for(let j=.22;j<1.15;j+=.026){let Z=F?0:.08,be=new st(F?.015:.008,.008,.005);be.translate(Z,j,Ge(Z,j,!0)+.011),Y(be,J,1,"zipper-tooth",!1)}if(F){for(let Z of[-1,1]){let be=[[.16,1.16],[.25,1.1],[.35,1.01],[.42,.91]].map(([ye,we])=>[Z*ye,we,Ge(Z*ye,we,!0)+.004]);C(be,.0035,B,1,"raglan-seam")}let j=new Vt(.155,.023,12,64);j.rotateX(Math.PI/2),j.scale(1.16,1,.88),j.translate(0,1.218,.004),Y(j,B,1,"bomber-collar")}if(["classic","ruby","midnight"].includes(e.suit))for(let j=0;j<3;j++)for(let Z=0;Z<4;Z++){let be=-.32+Z*.033,ye=.92+j*.033,we=new $t(.032,.032);we.translate(be,ye,Ge(be,ye,!0)+.004),Y(we,(j+Z)%2?de:te,1,"club-checker-patch",!1)}}}if(/Hoodie/i.test(e.suit)){let F=new kt(1,48,32,0,Math.PI*2,0,Math.PI*.68);F.scale(.24,.24,.16),F.rotateX(Math.PI/2),F.translate(0,1.08,-.2);let de=N.clone();de.side=Gt,o.push(de),Y(F,de,1,"folded-hood");for(let ie of[-1,1])C([[ie*.1,1.17,.16],[ie*.09,1.04,.23],[ie*.11,.88,.235]],.0035,te,1,"hood-drawstring")}if(/Puffer/i.test(e.suit))for(let F=.26;F<1.17;F+=.14){let de=[];for(let fe=0;fe<=24;fe++){let K=-.37+fe*.74/24;de.push([K,F,Ge(K,F,!0)+.004])}let ie=new It(new Rt(de.map(fe=>new w(...fe))),32,.004,6,!1);Y(ie,B,1,"quilted-puffer-seam",!1)}if(e.necklace&&e.necklace!=="none"){let F=f(r.item("necklace",e.necklace).color,.26,.88),de=new Rt([[-.16,1.24,.04],[-.16,1.14,.2],[-.13,.93,.26],[0,.82,.275],[.13,.93,.26],[.16,1.14,.2],[.16,1.24,.04],[0,1.25,-.145]].map(me=>new w(...me)),!0),ie=[],fe=[],K=[];for(let me=0;me<56;me++){let I=me/56,Te=de.getPointAt(I),j=de.getTangentAt(I).normalize(),Z=new w(Te.x,0,Te.z).normalize(),be=new w().crossVectors(Z,j).normalize();Z.crossVectors(j,be).normalize();let ye=new ht().makeBasis(j,be,Z),we=new Ln().setFromRotationMatrix(ye);me%2&&we.multiply(new Ln().setFromAxisAngle(new w(1,0,0),Math.PI/2));let Ce=/Beads|pearl/.test(e.necklace),_e=Ce?new kt(.01,12,8):new Vt(.0105,.003,6,12);Ce||_e.scale(1.2,.8,1),_e.applyQuaternion(we),_e.translate(Te.x,Te.y,Te.z);let Oe=_e.getAttribute("position"),lt=_e.getAttribute("normal"),qe=ie.length/3;ie.push(...Oe.array),fe.push(...lt.array),K.push(...Array.from(_e.index.array,$e=>$e+qe)),_e.dispose()}let le=new ut;if(le.setAttribute("position",new Ee(ie,3)),le.setAttribute("normal",new Ee(fe,3)),le.setIndex(K),Y(le,F,1,"interlocked-necklace-links"),!["silverChain","goldChain","blackBeads","pearl"].includes(e.necklace)){let me=e.necklace,I=new Yt,Te=me==="nicknameBling",j=Te?.11:.045,Z=Te?.032:.055;me==="spadeDiamond"?(I.moveTo(0,Z),I.bezierCurveTo(-.016,.028,-.069,0,-.041,-.026),I.quadraticCurveTo(-.016,-.04,0,-.018),I.quadraticCurveTo(.016,-.04,.041,-.026),I.bezierCurveTo(.069,0,.016,.028,0,Z),I.lineTo(.016,-Z),I.lineTo(-.016,-Z),I.closePath()):me==="crownPendant"?(I.moveTo(-j,-Z),I.lineTo(j,-Z),I.lineTo(j,Z*.55),I.lineTo(j*.48,0),I.lineTo(0,Z),I.lineTo(-j*.48,0),I.lineTo(-j,Z*.55),I.closePath()):(I.moveTo(-j,-Z),I.lineTo(j,-Z),I.lineTo(j,Z),I.lineTo(-j,Z),I.closePath());let be=new qt(I,{depth:.008,bevelEnabled:!0,bevelSize:.003,bevelThickness:.002,bevelSegments:3});if(be.translate(0,.755,.279),Y(be,F,1,"necklace-pendant:"+me),["silverTag","acesPendant","poker21Pendant","nicknameBling"].includes(me)){let ye=document.createElement("canvas");ye.width=512,ye.height=192;let we=ye.getContext("2d");we.clearRect(0,0,512,192),we.fillStyle="#f7e7b5",we.font="bold 100px Arial",we.textAlign="center",we.textBaseline="middle",we.fillText(me==="nicknameBling"?e.patchText||"POKER21":me==="acesPendant"?"A\u2660 A\u2665":me==="silverTag"?"\u2660":"P21",256,100,480);let Ce=new jt(ye);Ce.colorSpace=yt,c.push(Ce);let _e=new St({map:Ce,transparent:!0,alphaTest:.1,roughness:.32,metalness:.3});o.push(_e);let Oe=new $t(j*1.85,Z*1.7);Oe.translate(0,.755,.291),Y(Oe,_e,1,"pendant-engraving:"+me)}}}if(ue&&!h){let me=function(I,Te,j){let Z=j>0?-1/0:1/0;for(let be=0;be<le.length;be+=3){let ye=le[be],we=le[be+1],Ce=le[be+2],_e=K.getY(ye),Oe=K.getZ(ye),lt=K.getY(we),qe=K.getZ(we),$e=K.getY(Ce),dt=K.getZ(Ce),gt=(qe-dt)*(_e-$e)+($e-lt)*(Oe-dt);if(Math.abs(gt)<1e-10)continue;let Mt=((qe-dt)*(I-$e)+($e-lt)*(Te-dt))/gt,At=((dt-Oe)*(I-$e)+(_e-$e)*(Te-dt))/gt,Ct=1-Mt-At;if(Mt<-1e-4||At<-1e-4||Ct<-1e-4)continue;let ln=K.getX(ye)*Mt+K.getX(we)*At+K.getX(Ce)*Ct;(j>0?ln>Z:ln<Z)&&(Z=ln)}return Number.isFinite(Z)?Z:j*.42},F=f("#ffffff",.93);F.vertexColors=!0;let de=new Ke(r.item("pants",e.pants).color),ie=new Ke("#e5e1d7"),fe=i.children.find(I=>I.name==="pants-body"),K=fe.geometry.getAttribute("position"),le=fe.geometry.index.array;for(let I of[-1,1]){let Te=[],j=[],Z=[];for(let Ce=0;Ce<=64;Ce++)for(let _e=0;_e<=6;_e++){let Oe=_e/6*2-1,lt=.05-Ce/64*1.58,qe=-.02+Oe*.041,$e=me(lt,qe,I)+I*.0025,dt=Math.abs(Oe)<.5?de:ie;if(Te.push($e,lt,qe),j.push(dt.r,dt.g,dt.b),Ce<64&&_e<6){let gt=Ce*7+_e;Z.push(gt,gt+1,gt+6+1,gt+1,gt+6+2,gt+6+1)}}let we=new ut;we.setAttribute("position",new Ee(Te,3)),we.setAttribute("color",new Ee(j,3)),we.setIndex(Z),we.computeVertexNormals(),F.side=Gt,Y(we,F,4,"club-pants-side-stripe",!1)}}if(/Cargo/i.test(e.pants))for(let F of[-1,1]){let de=F*.3,ie=-.43,fe=Ge(de,ie,!0)+.023,K=new st(.15,.19,.035);K.translate(de,ie,fe),Y(K,R,4,"cargo-thigh-pocket",!1);let le=new st(.17,.045,.015);le.translate(de,ie+.08,fe+.024),Y(le,L,4,"cargo-pocket-flap",!1)}if(e.patch&&e.patch!=="none"){let F=new jt(r.patchCanvas(e));F.colorSpace=yt,c.push(F);let de=new St({map:F,roughness:.94,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-1});o.push(de);let ie=[],fe=[],K=[],le=12,me=6;for(let Te=0;Te<=me;Te++)for(let j=0;j<=le;j++){let Z=-.285+j/le*.235,be=.91-Te/me*.088;if(ie.push(Z,be,Ge(Z,be,!0)+.004),fe.push(j/le,1-Te/me),j<le&&Te<me){let ye=Te*(le+1)+j;K.push(ye,ye+le+1,ye+1,ye+1,ye+le+1,ye+le+2)}}let I=new ut;I.setAttribute("position",new Ee(ie,3)),I.setAttribute("uv",new Ee(fe,2)),I.setIndex(K),I.computeVertexNormals(),Y(I,de,1,"sewn-word-patch",!1)}if(t&&!d){let fe=document.createElement("canvas");fe.width=256,fe.height=192;let K=fe.getContext("2d");K.clearRect(0,0,fe.width,fe.height),K.fillStyle="#f8db92",K.strokeStyle="#f8db92",K.lineWidth=6,K.font="bold 104px Georgia",K.textAlign="center",K.fillText("\u2660",128,126);let le=new jt(fe);le.colorSpace=yt,c.push(le);let me=f("#ffffff",.91);me.map=le,me.alphaTest=.45,me.side=Gt;let I=[],Te=[],j=[],Z=14,be=10;for(let Ce=0;Ce<=be;Ce++)for(let _e=0;_e<=Z;_e++){let Oe=_e/Z,lt=Ce/be,qe=(Oe*2-1)*.242,$e=.975+(.64-.975)*lt;if(I.push(qe,$e,Ge(qe,$e,!1)-.039),Te.push(1-Oe,1-lt),_e<Z&&Ce<be){let dt=Ce*(Z+1)+_e;j.push(dt,dt+1,dt+Z+1,dt+1,dt+Z+2,dt+Z+1)}}let ye=new ut;ye.setAttribute("position",new Ee(I,3)),ye.setAttribute("uv",new Ee(Te,2)),ye.setIndex(j),ye.computeVertexNormals();let we=Y(ye,me,1,"embroidered-city-back",!1);we.castShadow=we.receiveShadow=!1}for(let F of[-1,1]){let me=function(j,Z,be){let ye=[],we=[],Ce=[];for(let lt=0;lt<j.length;lt++){let[qe,$e,dt,gt]=j[lt];for(let Mt=0;Mt<=48;Mt++){let At=Mt/48*Math.PI*2;if(ye.push(K+$e*Math.cos(At),be==="leather-sneaker"?dt+(gt-dt)*Math.max(0,Math.sin(At)):(dt+gt)/2+(gt-dt)/2*Math.sin(At),qe),we.push(Mt/48,lt/(j.length-1)),lt<j.length-1&&Mt<48){let Ct=lt*49+Mt;Ce.push(Ct,Ct+1,Ct+48+1,Ct+1,Ct+48+2,Ct+48+1)}}}for(let lt of[0,j.length-1]){let[qe,,$e,dt]=j[lt],gt=lt*49,Mt=ye.length/3;ye.push(K,($e+dt)/2,qe),we.push(.5,lt/(j.length-1));for(let At=0;At<48;At++)Ce.push(Mt,gt+(lt===0?At+1:At),gt+(lt===0?At:At+1))}let Oe=new ut;return Oe.setAttribute("position",new Ee(ye,3)),Oe.setAttribute("uv",new Ee(we,2)),Oe.setIndex(Ce),Oe.computeVertexNormals(),Y(Oe,Z,5,be,!1)},I=function(j,Z=0){let be=0;for(;be<le.length-2&&le[be+1][0]<j;)be++;let ye=le[be],we=le[be+1],Ce=Math.max(0,Math.min(1,(j-ye[0])/(we[0]-ye[0]))),_e=ye[1]+(we[1]-ye[1])*Ce,Oe=ye[2]+(we[2]-ye[2])*Ce,lt=ye[3]+(we[3]-ye[3])*Ce;return Oe+(lt-Oe)*Math.sqrt(Math.max(0,1-(Z/_e)**2))},de=/Chelsea|combat|desert|hiking|canvasHigh/i.test(e.shoes),ie=/Oxford|Loafer|Brogue/i.test(e.shoes),fe=/Chelsea|Loafer/i.test(e.shoes),K=F*.41,le=[[-.115,.06,-1.8,-1.61],[-.09,.112,-1.815,-1.54],[-.035,.132,-1.815,-1.53],[.04,.138,-1.815,-1.56],[.115,.145,-1.815,-1.615],[.2,.152,-1.815,-1.665],[.28,.156,-1.815,-1.686],[.36,.149,-1.815,-1.699],[.415,.115,-1.81,-1.72],[.443,.058,-1.8,-1.755],[.448,.004,-1.785,-1.78]];if(n)for(let j of le){let Z=on(.25,.445,j[0])+1-on(-.115,-.05,j[0]);j[1]*=1-.18*Z}if(de)for(let j of le)j[0]<.06&&(j[3]+=.19*(1-Math.max(0,j[0])/.12));ie&&(te.color.set("#302923"),oe.color.set("#1b1918")),me(le,q,"leather-sneaker"),me([[-.124,.065,-1.848,-1.805],[-.1,.124,-1.853,-1.798],[-.02,.145,-1.855,-1.798],[.16,.158,-1.855,-1.798],[.32,.164,-1.855,-1.798],[.4,.137,-1.85,-1.798],[.445,.078,-1.835,-1.805],[.459,.004,-1.822,-1.817]],te,"rubber-midsole"),me([[-.122,.065,-1.865,-1.845],[-.09,.124,-1.87,-1.846],[.02,.145,-1.87,-1.846],[.2,.156,-1.87,-1.846],[.34,.158,-1.867,-1.846],[.42,.125,-1.856,-1.841],[.453,.055,-1.837,-1.824],[.458,.003,-1.826,-1.821]],oe,"outsole");for(let j of[-1,1]){C([[K+j*.098,-1.558,-.045],[K+j*.135,-1.63,.08],[K+j*.154,-1.735,.275],[K+j*.125,-1.765,.392]],.003,X,5,"quarter-panel-seam"),C([[K+j*.093,-1.579,-.04],[K+j*.131,-1.65,.1],[K+j*.148,-1.752,.275]],.0013,te,5,"quarter-stitch");for(let Z=0;Z<(fe?0:6);Z++){let be=.06+Z*.042,ye=I(be,.06)+.002,we=new Vt(.0055,.0018,6,12);we.rotateX(-.95),we.translate(K+j*.06,ye,be),Y(we,X,5,"lace-eyelet",!1)}}for(let j=0;j<(fe?0:6);j++){let Z=.062+j*.042;C([[K-.06,I(Z,.06)+.004,Z],[K,I(Z+.009)+.005,Z+.009],[K+.06,I(Z,.06)+.004,Z]],.0032,te,5,"woven-lace"),C([[K+.06,I(Z+.004,.06)+.005,Z+.004],[K,I(Z+.012)+.006,Z+.012],[K-.06,I(Z+.004,.06)+.005,Z+.004]],.0032,te,5,"woven-lace-cross")}fe&&C([[K-.1,I(.14,.1)+.006,.14],[K,I(.14)+.009,.14],[K+.1,I(.14,.1)+.006,.14]],.008,X,5,"slip-on-vamp-band"),C([[K-.108,-1.777,.29],[K-.12,-1.762,.36],[K,-1.749,.421],[K+.12,-1.762,.36],[K+.108,-1.777,.29]],.0018,te,5,"toe-stitch");let Te=new st(.065,.1,.018);Te.translate(K,-1.6,-.107),Y(Te,X,5,"heel-pull-tab",!1);for(let j=0;j<12;j++)for(let Z of[-1,1])C([[K+Z*.15,-1.827,.02+j*.027],[K+Z*.15,-1.842,.02+j*.027]],.0013,oe,5,"sole-groove")}function et(F,de,ie,fe,K=.024){let le=F.geometry.getAttribute("position"),me=F.geometry.getAttribute("normal"),I=[],Te=[],j=[];for(let ye=0;ye<de;ye++){let we=Math.floor(Pi(ye+ie*521)*le.count),Ce=new w().fromBufferAttribute(le,we),_e=new w().fromBufferAttribute(me,we);if(fe&&!fe(Ce,_e))continue;let Oe=new w(.08*Math.sin(ye*2.1),-1,.1*Math.cos(ye*1.3));Oe.addScaledVector(_e,-Oe.dot(_e)).normalize();let lt=new w().crossVectors(_e,Oe).normalize(),qe=K*(.65+Pi(ye*2.7)*.75),$e=35e-5+Pi(ye*3.1)*4e-4,dt=I.length/3,gt=Ce.y<1.53&&ie===6?Pi(ye*2.2)>.5:!1,Mt=new Ke(gt?"#5d554b":"#362b23").multiplyScalar(.75+Pi(ye*8.7)*.35);for(let At=0;At<4;At++){let Ct=At/3,ln=Ce.clone().addScaledVector(_e,.001+qe*.3*Math.sin(Ct*Math.PI/2)).addScaledVector(Oe,qe*Ct);for(let vn of[-1,1]){let zn=ln.clone().addScaledVector(lt,vn*$e*(1-Ct*.92));I.push(zn.x,zn.y,zn.z),Te.push(Mt.r,Mt.g,Mt.b)}if(At<3){let vn=dt+At*2;j.push(vn,vn+1,vn+2,vn+1,vn+3,vn+2)}}}if(!I.length)return;let Z=new ut;Z.setAttribute("position",new Ee(I,3)),Z.setAttribute("color",new Ee(Te,3)),Z.setIndex(j),Z.computeVertexNormals();let be=Y(Z,Ne,ie,"individual-fur-strands",!1);be.castShadow=!1}if(v){let F=i.children.find(de=>de.name==="sculpt-cranium");et(F,3800,6,(de,ie)=>!(de.z>.12&&de.y>1.33&&de.y<1.78&&Math.abs(de.x)<.235)&&(!e.hair||e.hair==="hairNatural"||de.y<1.76),.027)}let mt=i.children.filter(F=>F.name.startsWith("fur-arm-")||F.name.startsWith("fur-leg-"));for(let F of mt){let de=F.name.startsWith("fur-arm");et(F,1800,de?2:4,ie=>de?ie.y<(d?1.1:u?.8:.015):h&&ie.y<-.68,.021)}if(u||d){let F={...e,hair:"hairNatural",glasses:"none",watch:"none",ring:"none",necklace:"none",body:"bodyNormal",helmet:"none",hat:"none",patch:"none"};await r.loadWardrobe(F);let de=new Image;de.src="./assets/player-hall/standing-monkey-v1.webp",await de.decode();let ie=r.renderCharacter(de,F),fe=document.createElement("canvas");fe.width=1024,fe.height=1536;let K=fe.getContext("2d",{willReadFrequently:!0});K.drawImage(ie,0,1536-ie.height);let le=K.getImageData(0,0,1024,1536);for(let _e=0;_e<1536;_e++)for(let Oe=0;Oe<1024;Oe++){let lt=(_e*1024+Oe)*4,qe=le.data[lt]/255,$e=le.data[lt+1]/255,dt=le.data[lt+2]/255,gt=(qe+$e+dt)/3,Mt=Math.max(on(.23,.5,gt),on(.15,.3,qe)*on(.02,.12,qe-$e));le.data[lt+3]*=Oe>340&&Oe<684&&_e>315&&_e<663?Mt:0}K.putImageData(le,0,0);let me=new jt(fe);me.colorSpace=yt,me.anisotropy=4,c.push(me);let I=new St({map:me,transparent:!0,alphaTest:.03,depthWrite:!1,roughness:.96,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-1});o.push(I);let Te=i.children.find(_e=>_e.name==="shirt-body"),j=Te.geometry.clone(),Z=j.getAttribute("position"),be=j.getAttribute("normal"),ye=[],we=[];for(let _e=0;_e<Z.count;_e++)ye.push(.5+Z.getX(_e)/2.55,.5+Z.getY(_e)/3.825),Z.setXYZ(_e,Z.getX(_e)+be.getX(_e)*.001,Z.getY(_e)+be.getY(_e)*.001,Z.getZ(_e)+be.getZ(_e)*.001);let Ce=j.index.array;for(let _e=0;_e<Ce.length;_e+=3)Ce.slice(_e,_e+3).every(Oe=>Z.getZ(Oe)>.03)&&we.push(...Ce.slice(_e,_e+3));j.setAttribute("uv",new Ee(ye,2)),j.setIndex(we),Y(j,I,1,"screen-printed-shirt",!1)}if(p){for(let Te of[...i.children])Te.name.startsWith("ear-")&&Te.removeFromParent();let F=f(r.item("helmet",e.helmet).color,.25,.45,!0);F.clearcoat=.7,F.clearcoatRoughness=.16;let de=f("#152731",.1,.55,!0);de.clearcoat=1,de.transparent=!0,de.opacity=.91,de.side=Gt,Y(Se[6],F,6,"helmet-shell",!1),C([[-.28,1.43,.16],[-.2,1.39,.3],[0,1.36,.36],[.2,1.39,.3],[.28,1.43,.16]],.03,F,6,"helmet-chin-bar");let ie=[],fe=[],K=[],le=48,me=20;for(let Te=0;Te<=me;Te++)for(let j=0;j<=le;j++){let Z=(j/le-.5)*1.9,be=(Te/me-.5)*2.4,ye=new w(.35*Math.sin(Z),1.665+.26*Math.sin(be),.2+.19*Math.cos(Z)*Math.cos(be));if(e.visor==="open"&&ye.sub(new w(0,1.84,.13)).applyAxisAngle(new w(1,0,0),-1.1).add(new w(0,1.84,.13)),ie.push(ye.x,ye.y,ye.z),fe.push(j/le,Te/me),j<le&&Te<me){let we=Te*(le+1)+j;K.push(we,we+1,we+le+1,we+1,we+le+2,we+le+1)}}let I=new ut;I.setAttribute("position",new Ee(ie,3)),I.setAttribute("uv",new Ee(fe,2)),I.setIndex(K),I.computeVertexNormals(),Y(I,de,6,"hinged-helmet-visor",!1);for(let Te of[-1,1]){let j=new it(.027,.027,.012,32);j.rotateZ(Math.PI/2),j.translate(Te*.327,1.73,.035),Y(j,J,6,"visor-hinge",!1);for(let Z=0;Z<4;Z++)ze(M,[Te*.322,1.48+Z*.022,-.02],[.007,.006,.036],6,"helmet-vent")}C([[0,1.9,-.2],[0,2.007,-.05],[0,1.995,.15],[0,1.91,.245]],.015,J,6,"helmet-racing-stripe")}if(n&&v)for(let F of i.children){let de=F.geometry?.getAttribute("position"),ie=F.geometry?.getAttribute("surface");if(!de||!ie)continue;let fe=F.name.startsWith("ear-"),K=!1;for(let le=0;le<de.count;le++){let me=ie.getX(le);if(me!==6&&me!==10)continue;let I=de.getX(le),Te=de.getY(le),j=de.getZ(le);if(fe)I=Math.sign(I)*(.254+(Math.abs(I)-.295)*.68),Te=1.616+(Te-1.674)*.75+(Math.abs(I)-.254)*.24,j=.032+(j-.069)*.75;else{let Z=1-on(.012,.176,j),be=on(1.61,1.91,Te),ye=1-on(1.34,1.58,Te);I*=1-Z*(.105*be+.038*ye),Te-=Z*(.033*be+.018*ye),j*=1-.055*Z*be}de.setXYZ(le,I,Te,j),K=!0}K&&(de.needsUpdate=!0,F.geometry.computeVertexNormals(),F.geometry.computeBoundingSphere())}let _t=tf(s,e,r),Nt=sf(s,{...e,sculptHairOffset:.025,sculptHairDepth:-.075,sculptHairTexture:ke}),Pt=af(s,{...e,helmet:v?"none":e.helmet,sculptEyewearDepth:-.025},r),Tt=e.watch&&e.watch!=="none"?of(e.watch,r.item("watch",e.watch).color):null;Tt&&(i.add(Tt.group),s.attach(Tt.group,"rightWrist"));let je=e.villaJewels;if(je){let F={1:11825731,5:12504027,10:16760120,25:7657983,50:10570730,100:3621981,250:16531545,500:1633208};je.arms.forEach((de,ie)=>de.forEach((fe,K)=>{let le=ie?1:-1,me=.012+K*.036+(ie&&Tt?.092:0),I=new Ve;I.name="champion-"+fe,I.position.set(le*(.747-.18*me),me,.031),I.rotation.z=le*.16;let Te=new Vt(.098+me*.064,.015,10,40);Te.rotateX(Math.PI/2);let j=new St({color:F[fe],metalness:.61,roughness:.25}),Z=new St({color:16768918,metalness:.55,roughness:.21}),be=new Ar(.012);a.push(Te,be),o.push(j,Z),I.add(new Qe(Te,j));for(let ye=-2;ye<=2;ye++){let we=new Qe(be,Z);we.position.set(.103*Math.sin(ye*.36),0,(.101+me*.064)*Math.cos(ye*.36)),I.add(we)}i.add(I),s.attach(I,ie?"rightWrist":"leftWrist")}))}let vt=je?.ring!=null?mu(["#ac38df","#159858","#2567df","#23dbf7","#eb253c","#ff8313","#ffcc23","#111c23"][je.ring],"villa"+je.ring):e.ring&&e.ring!=="none"?mu(r.item("ring",e.ring).color,e.ring):null;return vt&&(je?.ring!=null&&vt.group.children[0].material.color.set(je.gold?"#ffbf35":"#cbd7df"),i.add(vt.group),s.attach(vt.group,"rightHand")),n&&!p&&s.bones.head.scale.set(.78,.81,.8),s.setRelaxedPose(!0),{root:i,rig:s,geometries:a,materials:o,textures:c,dispose(){_t.dispose(),Nt.dispose(),Pt.dispose(),Tt?.dispose(),vt?.dispose(),a.forEach(F=>F.dispose()),o.forEach(F=>F.dispose()),c.forEach(F=>F.dispose()),s.dispose()}}}async function cf(r,e,t={}){let n=await lf(window.PokerGarage,e),{root:i,rig:s}=n,a=new Hn;a.add(i);{a.add(new li("#fff0d4","#283849",2.1));let J=new Xn("#fff0dc",3.5);J.position.set(-2,4,5),a.add(J);let ue=new Xn("#9cc3ed",1.2);ue.position.set(3,1,-2),a.add(ue)}let o=new xi({alpha:!0,antialias:!0});o.setPixelRatio(Math.min(devicePixelRatio,2)),o.outputColorSpace=yt,o.toneMapping=vi,o.toneMappingExposure=1.05;let c=null;if(o.shadowMap){o.shadowMap.enabled=!0,o.shadowMap.type=Xs;let J=a.children.find(Se=>Se.isDirectionalLight);J.castShadow=!0,J.shadow.mapSize.set(1024,1024),J.shadow.normalBias=.012,J.shadow.bias=-15e-5,J.shadow.camera.left=-2,J.shadow.camera.right=2,J.shadow.camera.top=2.2,J.shadow.camera.bottom=-2.2;let ue=new Qe(new $t(8,8),new Qr({opacity:.2}));ue.rotation.x=-Math.PI/2,ue.position.y=-1.875,ue.receiveShadow=!0,a.add(ue),n.geometries.push(ue.geometry),n.materials.push(ue.material);let Ne=new Hn;Ne.background=new Ke("#333842");for(let[Se,ke,Re,Le,Ie,Y]of[[0,4,0,5,.1,3],[-3,2,2,.1,3,2],[3,1,-2,.1,2,3]]){let ze=new Qe(new st(Le,Ie,Y),new _n({color:"#ffffff"}));ze.position.set(Se,ke,Re),Ne.add(ze)}let He=new Dr(o);c=He.fromScene(Ne,.05),a.environment=c.texture,a.environmentIntensity=.55,He.dispose(),Ne.traverse(Se=>{Se.geometry?.dispose(),Se.material?.dispose()})}r.append(o.domElement),o.domElement.setAttribute("role","img"),o.domElement.setAttribute("aria-label","\u041E\u0431\u044A\u0451\u043C\u043D\u044B\u0439 \u041F\u043E\u043A\u0435\u0440\u043C\u0430\u043D\u043A\u0438: \u0432\u0440\u0430\u0449\u0430\u0439\u0442\u0435 \u043F\u0435\u0440\u0435\u0442\u0430\u0441\u043A\u0438\u0432\u0430\u043D\u0438\u0435\u043C");let l=new an(30,1,.1,30);l.position.set(0,0,9);let h=t.yaw||0,u=t.pitch||0,d=null,p,v=!1,g=!1,f=0,m=window.matchMedia?.("(prefers-reduced-motion: reduce)"),y="full",_=t.focusOrbit||null,x=2.05,M=0,b=0;function P(J){J=["watch","ring"].includes(J)?J:"full",J!==y&&(J!=="full"?(_=_||{yaw:h,pitch:u},t.focusOrbit=_,h=0,u=0):_&&(h=_.yaw,u=_.pitch,_=null,delete t.focusOrbit),t.yaw=h,t.pitch=u,y=J,r.dataset.focus=y)}function O(J){let ue=r.clientWidth/Math.max(1,r.clientHeight),Ne=y!=="full",He=y==="ring",Se=Ne?Math.max(He?.25:.4,(He?.18:.3)/ue):Math.max(2.4,1.17/ue),ke=Ne?.76*Math.cos(h)+.1*Math.sin(h):0,Re=Ne?(He?-.27:.04)*Math.cos(u)-(.1*Math.cos(h)-.76*Math.sin(h))*Math.sin(u):-.22,Le=1-Math.exp(-J*12);x+=(Se-x)*Le,M+=(ke-M)*Le,b+=(Re-b)*Le,l.aspect=ue;let Ie=x/Math.tan(l.fov*Math.PI/360);l.position.set(M,b+x*.16,Ie),l.lookAt(M,b,0),l.updateProjectionMatrix()}let N=()=>{!r.clientWidth||!r.clientHeight||(O(1),o.setSize(r.clientWidth,r.clientHeight,!1))},B=new ResizeObserver(N);B.observe(r),N();let R=J=>{g=!1,d={id:J.pointerId,x:J.clientX,y:J.clientY},r.setPointerCapture(J.pointerId),J.preventDefault()},L=J=>{!d||d.id!==J.pointerId||(h+=(J.clientX-d.x)*.012,u=Math.max(-.35,Math.min(.35,u+(J.clientY-d.y)*.006)),d.x=J.clientX,d.y=J.clientY)},q=()=>{d=null},X=J=>{["ArrowLeft","ArrowRight"].includes(J.key)&&(h+=J.key==="ArrowLeft"?-.15:.15,J.preventDefault())};r.addEventListener("pointerdown",R),r.addEventListener("pointermove",L),r.addEventListener("pointerup",q),r.addEventListener("pointercancel",q),r.addEventListener("keydown",X);function te(J=0){if(v)return;if(!r.isConnected){oe();return}g&&!d&&f&&(h+=Math.min(.05,(J-f)/1e3)*.35);let ue=!m?.matches&&!d&&y==="full"?1:0,Ne=f?Math.min(.05,(J-f)/1e3):.016;s.update(J/1e3,ue,Ne),O(Ne),f=J,i.rotation.set(u,h,0),t.yaw=h,t.pitch=u,r.dataset.yaw=String(h),o.render(a,l),t.snapshotOnly||(p=requestAnimationFrame(te))}return te(),{state:t,setFocus:P,snapshot(){O(1),i.rotation.set(u,h,0),o.render(a,l);let J=document.createElement("canvas");return J.width=o.domElement.width,J.height=o.domElement.height,J.getContext("2d").drawImage(o.domElement,0,0),J},setYaw(J){h=J,t.snapshotOnly&&(O(1),te())},setAutoRotate(J){g=!!J},dispose:oe};function oe(){if(!v){v=!0,cancelAnimationFrame(p),B.disconnect();for(let[J,ue]of[["pointerdown",R],["pointermove",L],["pointerup",q],["pointercancel",q],["keydown",X]])r.removeEventListener(J,ue);n.dispose(),c?.dispose(),o.dispose(),o.forceContextLoss(),o.domElement.remove()}}}window.pokerCreateCharacter3D=function(r,e,t={}){let n=window.PokerGarage,i=new Hn,s=new Ve;i.add(s);let a=new xi({alpha:!0,antialias:!0});a.setPixelRatio(Math.min(devicePixelRatio,2)),a.outputColorSpace=yt,a.toneMapping=vi,r.append(a.domElement),a.domElement.setAttribute("role","img"),a.domElement.setAttribute("aria-label","3D-\u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436: \u043F\u043E\u0442\u044F\u043D\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C");let o=new an(34,1,.1,40);i.add(new li("#dcecff","#50402b",2));for(let[Y,ze,C,S]of[[3,6,5,4],[-3,3,-3,3]]){let H=new Xn("#fff0dd",S);H.position.set(Y,ze,C),i.add(H)}let c=document.createElement("canvas");c.width=c.height=128;let l=c.getContext("2d");l.fillStyle="#999999",l.fillRect(0,0,128,128);for(let Y=0;Y<128;Y+=2)l.fillStyle=Y%4?"#808080":"#b0b0b0",l.fillRect(0,Y,128,1);for(let Y=0;Y<128;Y+=3)l.fillStyle="#888888",l.fillRect(Y,0,1,128);let h=new jt(c);h.wrapS=h.wrapT=Tn,h.repeat.set(8,8);let u=(Y,ze=0,C=.7)=>new St({color:Y,metalness:ze,roughness:C}),d=u("#32251d"),p=u("#96715a"),v=u("#11161b"),g=u("#e0dfd4"),f=u("#d9ac4c",.8,.25),m=u("#a22c3b"),y=u("#171b20"),_=u("#171b20"),x=u("#826222",.9,.18);for(let Y of[m,y,v])Y.bumpMap=h,Y.bumpScale=.012;function M(Y,ze,C,S,H,k,E,D=s){let W=new Qe(new kt(1,40,28),Y);return W.position.set(ze,C,S),W.scale.set(H,k,E),D.add(W),W}function b(Y,ze,C,S,H=S){let k=new w(...ze),E=new w(...C),D=E.clone().sub(k),W=new Qe(S>.1?new Gs((S+H)/2,Math.max(.01,D.length()-(S+H)),10,32):new it(H,S,D.length(),16),Y);return W.position.copy(k.add(E).multiplyScalar(.5)),W.quaternion.setFromUnitVectors(new w(0,1,0),D.normalize()),s.add(W),W}M(y,0,1.64,0,.47,.36,.26),M(m,0,2.32,0,.59,.65,.32),M(v,0,2.35,.29,.27,.49,.055);for(let Y of[-1,1]){b(y,[Y*.27,1.67,0],[Y*.29,.92,.015],.23,.25),M(y,Y*.29,.92,.015,.23,.24,.24),b(y,[Y*.29,.94,.015],[Y*.32,.28,0],.16,.22),b(g,[Y*.45,1.55,.03],[Y*.48,.36,.03],.025,.032),M(_,Y*.32,.18,.15,.22,.19,.39),M(g,Y*.32,.075,.15,.235,.065,.4),M(g,Y*.32,.27,.12,.135,.08,.2);for(let ze=0;ze<5;ze++)b(g,[Y*.32-.1,.29,.08+ze*.04],[Y*.32+.1,.29,.08+ze*.04],.009);M(m,Y*.55,2.63,0,.26,.27,.29),b(m,[Y*.57,2.63,0],[Y*.76,2.12,.02],.19,.23),M(m,Y*.76,2.12,.02,.19,.2,.2),b(m,[Y*.76,2.12,.02],[Y*.88,1.65,.08],.13,.18),b(g,[Y*.71,2.6,.15],[Y*.99,1.72,.15],.035),M(v,Y*.88,1.67,.08,.145,.09,.15),M(d,Y*.89,1.48,.1,.16,.22,.12);for(let ze=0;ze<4;ze++)M(p,Y*(.79+ze*.065),1.36,.15,.035,.13,.045);M(p,Y*.75,1.48,.2,.06,.12,.06)}M(d,0,3.04,0,.25,.27,.24),M(d,0,3.39,0,.36,.43,.31);for(let Y of[-1,1])M(p,Y*.36,3.4,.01,.12,.17,.09),M(d,Y*.36,3.4,.065,.065,.1,.035),M(p,Y*.15,3.43,.258,.15,.12,.075),M(v,Y*.14,3.44,.32,.045,.035,.02),M(g,Y*.13,3.45,.335,.009,.01,.006),M(d,Y*.15,3.53,.28,.18,.05,.07);M(p,0,3.23,.27,.26,.18,.13),M(p,0,3.34,.34,.14,.08,.08),M(v,0,3.17,.375,.17,.017,.018),M(p,0,3.13,.36,.17,.035,.025);let P=new Ve;s.add(P),M(v,0,3.51,-.02,.41,.42,.35,P),M(f,0,3.64,.015,.07,.3,.36,P);for(let Y of[-1,1])M(v,Y*.32,3.29,.015,.1,.31,.24,P),M(f,Y*.39,3.43,.07,.025,.05,.05,P);let O=M(x,0,3.44,.27,.38,.19,.14,P);for(let Y of[-1,1])b(v,[Y*.28,2.88,.25],[Y*.1,2.58,.33],.035),b(v,[Y*.3,2.28,.3],[Y*.39,2.09,.26],.018);for(let Y=0;Y<6;Y++)M(f,0,2.03+Y*.14,.35,.015,.015,.01);let N=document.createElement("canvas");N.width=512,N.height=256;let B=N.getContext("2d"),R=new jt(N);R.colorSpace=yt;let L=new Qe(new $t(.28,.12),new St({map:R,roughness:.9}));L.position.set(-.27,2.46,.317),s.add(L);let q=new Ve;for(let Y=0;Y<3;Y++)for(let ze=0;ze<5;ze++){let C=new Qe(new $t(.048,.048),(ze+Y)%2?v:g);C.position.set(-.36+ze*.048,2.62+Y*.048,.318),q.add(C)}s.add(q);function X(Y){m.color.set(n.item("suit",Y.suit).color),y.color.set(n.item("pants",Y.pants).color),_.color.set(n.item("shoes",Y.shoes).color),P.visible=Y.helmet!=="none",O.position.y=Y.visor==="open"?3.71:3.44,O.rotation.x=Y.visor==="open"?-.8:0,L.visible=Y.patch!=="none",B.fillStyle="#22282b",B.fillRect(0,0,512,256),B.strokeStyle="#c9af74",B.lineWidth=12,B.strokeRect(8,8,496,240),B.fillStyle="#eee0b5",B.font="bold 72px Arial",B.textAlign="center",B.fillText(Y.patch==="name"?Y.patchText||"\u0412\u0410\u0428\u041D\u0418\u041A":Y.patch==="sevenTwo"?"7\u2660 2\u2665":"A\u2660 A\u2665",256,150,460),R.needsUpdate=!0}X(e),t.yaw??=0,t.pitch??=.07;let te=null,oe,J=!1;function ue(){let Y=r.clientWidth,ze=r.clientHeight;!Y||!ze||(a.setSize(Y,ze,!1),o.aspect=Y/ze,o.updateProjectionMatrix())}let Ne=new ResizeObserver(ue);Ne.observe(r),ue();let He=Y=>{te={id:Y.pointerId,x:Y.clientX,y:Y.clientY},r.setPointerCapture(Y.pointerId),Y.preventDefault()},Se=Y=>{!te||te.id!==Y.pointerId||(t.yaw-=(Y.clientX-te.x)*.012,t.pitch=Math.max(-.3,Math.min(.5,t.pitch+(Y.clientY-te.y)*.006)),te.x=Y.clientX,te.y=Y.clientY)},ke=()=>{te=null},Re=Y=>{(Y.key==="ArrowLeft"||Y.key==="ArrowRight")&&(t.yaw+=Y.key==="ArrowLeft"?.15:-.15,Y.preventDefault())};r.addEventListener("pointerdown",He),r.addEventListener("pointermove",Se),r.addEventListener("pointerup",ke),r.addEventListener("pointercancel",ke),r.addEventListener("keydown",Re);function Le(){if(J)return;J=!0,cancelAnimationFrame(oe),Ne.disconnect();for(let[ze,C]of[["pointerdown",He],["pointermove",Se],["pointerup",ke],["pointercancel",ke],["keydown",Re]])r.removeEventListener(ze,C);let Y=new Set;i.traverse(ze=>{ze.geometry?.dispose(),ze.material&&Y.add(ze.material)});for(let ze of Y)ze.dispose();R.dispose(),h.dispose(),a.dispose(),a.domElement.remove()}function Ie(){if(J)return;if(!r.isConnected||r.closest("dialog")&&!r.closest("dialog").open){Le();return}let Y=Math.max(7.3,2.6/o.aspect);o.position.set(Math.sin(t.yaw)*Math.cos(t.pitch)*Y,1.95+Math.sin(t.pitch)*Y,Math.cos(t.yaw)*Math.cos(t.pitch)*Y),o.lookAt(0,1.95,0),a.render(i,o),r.dataset.yaw=String(t.yaw),oe=requestAnimationFrame(Ie)}return Ie(),{update:X,dispose:Le,state:t}};function vu(r){let e=new Ve;e.name="sport-brakes-"+r;let t=r==="stock",n=r==="ceramic",i=(N,B,R)=>new Kt({color:N,metalness:B,roughness:R,clearcoat:.3,clearcoatRoughness:.2}),s=i("#c1cad0",.88,.3),a=i("#202831",.65,.44),o=i(n?"#62676b":"#aab4bd",n?.3:.85,n?.7:.32),c=i(t?"#56616c":r==="red"?"#cf192c":r==="gold"?"#d6a43c":"#dfc550",.5,.29),l=(N,B,R=0,L=0,q=0)=>{let X=new Qe(N,B);return X.position.set(R,L,q),X.castShadow=X.receiveShadow=!0,e.add(X),X},h=(N,B,R,L=!0)=>{let q=new Wn;return q.absarc(B,R,N,0,Math.PI*2,L),q},u=t?.395:.437,d=new Yt;if(d.absarc(0,0,u,0,Math.PI*2,!1),d.holes.push(h(.181,0,0)),!t)for(let N=0;N<24;N++)for(let[B,R]of[[.28,0],[.36,.045]]){let L=N*Math.PI/12+R;d.holes.push(h(n?.009:.011,Math.cos(L)*B,Math.sin(L)*B))}for(let N of[0,.033])l(new qt(d,{depth:.008,bevelEnabled:!1,curveSegments:t?64:12}),o,0,0,N);let p=new st(.22,.014,.025),v=new Zr(p,a,32),g=new ht;for(let N=0;N<32;N++){let B=N*Math.PI/16;g.compose(new w(Math.cos(B)*.31,Math.sin(B)*.31,.021),new Ln().setFromAxisAngle(new w(0,0,1),B+.18),new w(1,1,1)),v.setMatrixAt(N,g)}e.add(v);let f=l(new it(.184,.16,.045,48),a,0,0,.018);f.rotation.x=Math.PI/2;let m=l(new it(.095,.11,.055,32),s,0,0,.035);m.rotation.x=Math.PI/2;for(let N=0;N<10;N++){let B=N*Math.PI/5,R=l(new it(.017,.017,.015,12),s,Math.cos(B)*.18,Math.sin(B)*.18,.05);R.rotation.x=Math.PI/2;let L=l(new it(.009,.009,.018,6),a,Math.cos(B)*.18,Math.sin(B)*.18,.058);L.rotation.x=Math.PI/2}for(let N of[.235,.26,.31,.335,.39,.414])if(N<u){let B=l(new Vt(N,.0012,3,96),a,0,0,.042);B.castShadow=!1}if(!t)for(let N=0;N<8;N++){let B=N*Math.PI/4,R=[.25,.29,.34,.395].map((q,X)=>new w(Math.cos(B+X*.075)*q,Math.sin(B+X*.075)*q,.043)),L=l(new It(new Rt(R),12,.0024,3,!1),a);L.castShadow=!1}let y=new Yt;y.moveTo(-.08,-.2),y.quadraticCurveTo(-.13,-.15,-.115,-.06),y.lineTo(-.115,.1),y.quadraticCurveTo(-.12,.19,-.05,.215),y.lineTo(.055,.19),y.quadraticCurveTo(.11,.14,.105,.06),y.lineTo(.105,-.1),y.quadraticCurveTo(.1,-.19,.04,-.21),y.closePath();let _=l(new qt(y,{depth:.065,bevelEnabled:!0,bevelSize:.013,bevelThickness:.012,bevelSegments:3,curveSegments:16}),c,.323,.005,.011);t&&_.scale.set(.8,.8,.8),l(new st(.09,.31,.032),a,.27,0,.005);for(let N of[-.125,0,.125]){let B=l(new it(.055,.055,.028,24),c,.354,N,.07);B.rotation.x=Math.PI/2}for(let N of[-.155,.155]){let B=l(new it(.014,.014,.025,6),s,.325,N,.094);B.rotation.x=Math.PI/2}let x=document.createElement("canvas");x.width=128,x.height=384;let M=x.getContext("2d");M.fillStyle="#f5f0df",M.translate(64,192),M.rotate(-Math.PI/2),M.textAlign="center",M.font="italic bold 60px Arial",M.fillText(t?"P21":"P21 SPORT",0,20);let b=new jt(x);b.colorSpace=yt;let P=l(new $t(.075,.24),new _n({map:b,transparent:!0,depthWrite:!1}),.329,0,.1);P.castShadow=!1;let O=l(new it(.012,.014,.047,6),s,.36,.217,.042);return O.rotation.z=.2,e}var gu;function hf(r,e){if(!r.isConnected)return;if(!gu){let a=new xi({alpha:!0,antialias:!0,preserveDrawingBuffer:!0,powerPreference:"low-power"});a.setSize(512,512),a.setPixelRatio(1),a.outputColorSpace=yt,a.toneMapping=vi,a.toneMappingExposure=1.15;let o=new Hn;o.add(new li("#eaf1ff","#342a22",2));for(let[l,h,u,d]of[[2,3,4,4],[-3,0,2,2]]){let p=new Xn("#ffffff",d);p.position.set(l,h,u),o.add(p)}let c=new an(30,1,.1,10);c.position.set(.65,.35,2.1),c.lookAt(.025,0,0),gu={renderer:a,scene:o,camera:c,models:{}}}let{renderer:t,scene:n,camera:i,models:s}=gu;s[e]||(s[e]=vu(e),n.add(s[e]));for(let[a,o]of Object.entries(s))o.visible=a===e;t.render(n,i),r.width=r.height=512,r.getContext("2d").drawImage(t.domElement,0,0)}function uf(r,e=null){let t=new Ve;t.name="tyre-"+r;let n=new St({color:"#1a1b1e",roughness:.69,bumpMap:e,bumpScale:.008}),i=new St({color:"#050708",roughness:.96}),s=new St({color:r==="soft"?"#e63e3b":r==="medium"?"#ecc84e":r==="wet"?"#528edd":"#e8e8dc",roughness:.6}),a=(h,u)=>{let d=new Qe(h,u);return d.castShadow=d.receiveShadow=!0,t.add(d),d},o=a(new or([new Me(.56,-.19),new Me(.63,-.25),new Me(.72,-.23),new Me(.79,-.15),new Me(.8,-.1),new Me(.8,.1),new Me(.79,.15),new Me(.72,.23),new Me(.63,.25),new Me(.56,.19)],96),n);if(o.rotation.x=Math.PI/2,r!=="semi")for(let h of[-1,1]){let u=a(new Vt(.69,.009,8,80),s);u.position.z=h*.247;for(let d=0;d<16;d++){let p=d*Math.PI/8,v=a(new st(.018,.036,.006),s);v.position.set(Math.sin(p)*.71,Math.cos(p)*.71,h*.246),v.rotation.z=-p}}let c=r==="wet",l=r==="semi";if(c||l){let h=c?34:14;for(let u=0;u<h;u++)for(let d of[-1,1]){let p=u*2*Math.PI/h+(d<0?Math.PI/h*.45:0),v=Array.from({length:23},(f,m)=>{let y=m/22,_=d*((l?.035:.012)+y*(l?.175:.198)),x=.8-.045*(Math.abs(_)/.2)**3,M=p+(l?.25:.19)*(1-y)*(1-y);return new w(Math.sin(M)*x,Math.cos(M)*x,_)}),g=a(new It(new Rt(v),28,c?.008:.009,6,!1),i);g.name="tread-shoulder-groove"}if(c)for(let u of[-.14,-.045,.045,.14]){let d=a(new Vt(.798,.007,8,96),i);d.position.z=u,d.name="tread-water-channel"}}return t}function df(r,e=1.1){let t={value:0};function n(i){i.uniforms.formulaBodyMode=t,i.vertexShader=`attribute float chassisX;varying float vChassisX;
`+i.vertexShader,i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vChassisX=chassisX;`),i.fragmentShader=`uniform float formulaBodyMode;varying float vChassisX;
`+i.fragmentShader,i.fragmentShader=i.fragmentShader.replace("void main() {",`void main() {
if(formulaBodyMode>.5&&vChassisX>`+e.toFixed(3)+")discard;")}for(let i of r){if(!i.geometry||!i.material)continue;i.updateMatrix();let s=i.geometry.getAttribute("position"),a=[],o=new w;for(let u=0;u<s.count;u++)o.fromBufferAttribute(s,u).applyMatrix4(i.matrix),a.push(o.x);i.geometry.setAttribute("chassisX",new Ee(a,1));let c=i.material,l=c.clone();for(let u of["color","emissive"])c[u]&&(l[u]=c[u]);l.onBeforeCompile=n,l.customProgramCacheKey=()=>"formula-body-transition-v1",i.material=l,i.onBeforeRender=()=>{for(let u of["map","bumpMap","normalMap","roughness","metalness","emissiveIntensity"])l[u]!==c[u]&&(l[u]=c[u],(u.endsWith("Map")||u==="map")&&(l.needsUpdate=!0))};let h=new Cr({depthPacking:$s});h.onBeforeCompile=n,h.customProgramCacheKey=()=>"formula-body-transition-depth-v1",i.customDepthMaterial=h}return{set(i){t.value=i?1:0}}}function pf(r,e){let{paint:t,carbon:n,metal:i,accent:s}=e,a=r!=="formula",o=r==="formulaElite",c=new Ve;c.name="front-wing-"+r;let l=o?3.56:a?3.32:3.1,h=a?4:2,u=(M,b,P)=>{let O=new Qe(M,b);return O.name=P,O.castShadow=O.receiveShadow=!0,c.add(O),O};for(let M=0;M<h;M++){let b=[],P=[];for(let R=0;R<=72;R++){let L=R/72*2-1,q=L*l/2,X=(M?a?.36:.46:.76)*(1-.22*L*L),te=(M?2.86+M*.055:3.02)-.13*L*L,oe=.43+M*.095+.1*Math.pow(Math.abs(L),3);for(let J=0;J<=28;J++){let ue=J/28*Math.PI*2,Ne=Math.cos(ue);b.push(te+Ne*X/2,oe+.035*(1-Ne*Ne)+Math.sin(ue)*(M?.024:.035),q)}if(R<72)for(let J=0;J<28;J++){let ue=R*29+J,Ne=ue+28+1;P.push(ue,ue+1,Ne,ue+1,Ne+1,Ne)}}let B=new ut;B.setAttribute("position",new Ee(b,3)),B.setIndex(P),B.computeVertexNormals(),u(B,M===0?n:t,"wing-element-"+M)}let d=[[1.06,1.04,1.22,.31],[1.3,1.04,.89,.28],[1.65,1.02,.43,.22],[2.02,1,.27,.17],[2.39,.97,a?.22:.19,.13],[2.7,.93,a?.18:.15,.1],[2.94,.9,a?.15:.12,.08],[3.06,.89,a?.12:.09,.055]],p=[0,1,2,3].map(M=>new Rt(d.map((b,P)=>new w(b[M],P,0)),!1,"catmullrom",.35)),v=[],g=[],f=96,m=48;for(let M=0;M<=f;M++){let b=M/f,[P,O,N,B]=p.map(R=>R.getPoint(b).x);for(let R=0;R<=m;R++){let L=R/m*Math.PI*2,q=Math.cos(L),X=Math.sin(L),te=a?.7:.82;v.push(P,O+Math.sign(X)*Math.pow(Math.abs(X),te)*B,Math.sign(q)*Math.pow(Math.abs(q),te)*N)}if(M<f)for(let R=0;R<m;R++){let L=M*(m+1)+R,q=L+1;g.push(L,L+m+1,q,q,L+m+1,q+m+1)}}let y=g.length;for(let M of[0,f]){let b=M*(m+1);for(let P=1;P<m-1;P++)M===0?g.push(b,b+P,b+P+1):g.push(b,b+P+1,b+P)}let _=new ut;_.setAttribute("position",new Ee(v,3)),_.setIndex(g),_.computeVertexNormals();let x=Math.floor(f*.89)*m*6;_.addGroup(0,x,0),_.addGroup(x,y-x,a?1:0),_.addGroup(y,g.length-y,0),u(_,[t,s],"tapered-nose");for(let M of[-1,1]){let b=u(new st(.15,.4,.035),n,"nose-pylon");b.position.set(2.94,.69,M*.1),b.rotation.z=-.15;let P=new Yt;P.moveTo(2.57,.38),P.lineTo(3.43,.38),P.quadraticCurveTo(3.53,.42,3.43,.61),P.lineTo(3.14,a?.69:.64),P.quadraticCurveTo(2.79,a?.71:.66,2.61,.57),P.closePath();let O=u(new qt(P,{depth:.035,bevelEnabled:!0,bevelThickness:.012,bevelSize:.015,bevelSegments:3,curveSegments:18}),a?t:n,"endplate");O.position.z=M*l/2-.017,u(new st(.81,.025,.18),n,"endplate-foot").position.set(3.02,.39,M*(l/2+.055));let B=new Rt([[2.65,.57],[2.9,a?.68:.63],[3.13,a?.68:.63],[3.4,.61]].map(([R,L])=>new w(R,L,M*(l/2+.025))));if(u(new It(B,28,.009,6,!1),s,"endplate-trim"),a)for(let R=0;R<3;R++){let L=u(new st(.27,.075,.018),n,"flow-fin");L.position.set(2.86+R*.07,.54+R*.045,M*(1.1+R*.1)),L.rotation.z=.15}}for(let M of c.children){let b=M.geometry?.getAttribute("position");if(b){for(let P=0;P<b.count;P++)b.setX(P,b.getX(P)*.78);M.geometry.computeVertexNormals()}M.position.x=.2332+M.position.x*.78}return c}function ds(r,e){e.updateWorldMatrix(!0,!0);let t=e.matrixWorld.clone().invert(),n=new wn;function i(s){if(s.visible){s.geometry&&(s.geometry.boundingBox||s.geometry.computeBoundingBox(),n.union(s.geometry.boundingBox.clone().applyMatrix4(new ht().multiplyMatrices(t,s.matrixWorld))));for(let a of s.children)i(a)}}for(let s of r)i(s);return n}function yu(r,{paint:e,carbon:t,metal:n}){let i=new Ve;i.name="rear-wing-"+r;let s=new Ve;s.name="rear-wing-airfoils",i.add(s);let a=r==="formulaPro",o=r.startsWith("formula"),c=r==="double"||a,l=r==="lip"?1.43:r==="sport"?1.78:a?2.3:2.08,h=a?2.48:o?2.36:r==="gt"||c?2.16:1.8,u=o?.54:r==="lip"?.24:.38;function d(m,y,_,x,M,b,P=i){let O=new Qe(m,y);return O.name=_,O.position.set(x,M,b),O.castShadow=O.receiveShadow=!0,P.add(O),O}function p(m,y,_,x,M){let b=new Yt;b.moveTo(-x*.5,0),b.bezierCurveTo(-x*.52,.055,-x*.12,.07,x*.5,.008),b.quadraticCurveTo(x*.05,-.025,-x*.5,0);let P=new qt(b,{depth:_,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:3,curveSegments:16});P.translate(0,0,-_/2);let O=d(P,M,"rear-wing-blade",m,y,0,s);O.rotation.z=-.08}if(p(0,l,h,u,o||r==="sport"?t:n),c&&p(.025,l+.23,h*.96,u*.7,t),a&&p(-.05,l-.18,h,.3,e),r!=="lip")for(let m of[-1,1])d(new st(u+.1,c?.42:.24,.035),o?e:t,"rear-wing-endplate",0,l+(c?.11:.05),m*h/2,s);let v=[];for(let m of[-.72,.72]){d(new st(.24,.055,.18),t,"rear-frame-bracket",-2.29,1,m);for(let x of[-2.36,-2.22])d(new it(.018,.018,.012,6),n,"rear-frame-bolt",x,1.034,m);let y=d(new st(1,.075,.085),t,"rearward-mount-arm",0,1.015,m),_=d(new st(.085,1,.075),t,"rear-wing-upright",0,0,m);v.push({lower:y,post:_,z:m})}let g=ds([s],i).max.x;function f(m){let y=Math.min(-2.85,m&&!m.isEmpty()?m.min.x-.24-g:-2.85);s.position.x=y;for(let{lower:_,post:x}of v)_.position.x=(-2.29+y)/2,_.scale.x=Math.abs(y+2.29),x.position.set(y,(l-.04+1.015)/2,x.position.z),x.scale.y=l-.04-1.015;i.userData.turbineClearance=.24,i.userData.wingRearX=y,i.updateMatrixWorld(!0)}return f(),i.userData.fitTurbines=f,i}function ff(r="classic"){let e=new Ve;e.name="pedal-assembly-"+r;let t=r==="formula",n=r!=="classic",i=new St({color:t?"#b7a16c":"#a8b4bf",metalness:.82,roughness:.3}),s=new St({color:"#161d23",roughness:.83,metalness:.15}),a=new St({color:"#0c1116",roughness:.95});function o(c,l,h,u,d,p,v=e){let g=new Qe(c,l);return g.name=h,g.position.set(u,d,p),g.castShadow=g.receiveShadow=!0,v.add(g),g}o(new st(.66,.035,.77),t?s:i,"floor-mount",.94,1.035,0);for(let c of[.67,1.2])for(let l of[-.32,.32])o(new it(.016,.016,.012,6),i,"mount-bolt",c,1.058,l);for(let[c,l,h]of[["brake",-.22,t?.25:.23],["accelerator",.22,.15]]){let u=o(new it(.037,.037,h+.06,20),i,c+"-hinge",.72,1.09,l);u.rotation.x=Math.PI/2;let d=new w(.72,1.09,l),p=new w(1.1,1.31,l),v=p.clone().sub(d),g=d.clone().add(p).multiplyScalar(.5);o(new st(.055,v.length(),.035),i,c+"-lever",...g.toArray()).quaternion.setFromUnitVectors(new w(0,1,0),v.normalize());let m=c==="brake"?.24:.32,y=new Yt,_=h/2,x=m/2,M=.025;if(y.moveTo(-_+M,-x),y.lineTo(_-M,-x),y.quadraticCurveTo(_,-x,_,-x+M),y.lineTo(_,x-M),y.quadraticCurveTo(_,x,_-M,x),y.lineTo(-_+M,x),y.quadraticCurveTo(-_,x,-_,x-M),y.lineTo(-_,-x+M),y.quadraticCurveTo(-_,-x,-_+M,-x),n)for(let O of[-.065,0,.065])for(let N of c==="brake"?[-.055,.055]:[0]){let B=new Wn;B.absarc(N,O,.014,0,Math.PI*2,!0),y.holes.push(B)}let b=o(new qt(y,{depth:.025,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:2,curveSegments:10}),n?i:a,c+"-face",1.115,1.32,l);b.rotation.y=-Math.PI/2,b.rotation.z=-.18;for(let O of n?[-.1,.1]:[-.09,-.045,0,.045,.09])o(new st(h*.76,.009,.007),n?a:i,c+"-grip",0,O,-.007,b);let P=Array.from({length:65},(O,N)=>{let B=N/64,R=B*Math.PI*12;return new w(.77+B*.23,1.095+B*.15+Math.sin(R)*.018,l+.045+Math.cos(R)*.018)});if(o(new It(new Rt(P),64,.004,6,!1),i,c+"-return-spring",0,0,0),t){let O=o(new it(.025,.025,.25,16),s,c+"-hydraulic-cylinder",.95,1.14,l-.055);O.rotation.z=-1.05}}return e}function xu(r){let e=new Ve;e.name="sport-seat-"+r;let t=(R,L=.8,q=0)=>new Kt({color:R,roughness:L,metalness:q,clearcoat:q?.4:.08}),n=r==="emerald",i=r==="ivory",s={red:["#a91e32","#151b22","#e26970"],carbon:["#303943","#151b22","#89959f"],emerald:["#146453","#124336","#c7b574"],ivory:["#d8c8a6","#847352","#f6e7bd"]}[r]||["#303943","#151b22","#89959f"],a=t(s[0],n?.55:.8),o=t(s[1],n?.52:.8),c=t("#10151c",.32,.35),l=t(s[2]),h=t("#acb5be",.28,.85),u=t("#cfb579",.95),d=t("#070b10"),p=document.createElement("canvas");p.width=p.height=64;let v=p.getContext("2d");v.fillStyle="#30343b",v.fillRect(0,0,64,64);for(let R=0;R<64;R+=8)for(let L=0;L<64;L+=8)v.fillStyle=(L+R)%16?"#121820":"#626973",v.fillRect(L,R,7,3),v.fillStyle="#252b33",v.fillRect(L,R+4,3,4);let g=new jt(p);g.wrapS=g.wrapT=Tn,g.repeat.set(3,5),g.colorSpace=yt,c.map=g,c.bumpMap=g,c.bumpScale=.004;let f=(R,L,q=0,X=0,te=0,oe=e)=>{let J=new Qe(R,L);return J.position.set(q,X,te),J.castShadow=J.receiveShadow=!0,oe.add(J),J},m=(R,L,q,X,te,oe,J,ue,Ne=e)=>{let He=new Yt,Se=-R/2,ke=-L/2;return X=Math.min(X,R/2,L/2,q/2),He.moveTo(Se+X,ke),He.lineTo(Se+R-X,ke),He.quadraticCurveTo(Se+R,ke,Se+R,ke+X),He.lineTo(Se+R,ke+L-X),He.quadraticCurveTo(Se+R,ke+L,Se+R-X,ke+L),He.lineTo(Se+X,ke+L),He.quadraticCurveTo(Se,ke+L,Se,ke+L-X),He.lineTo(Se,ke+X),He.quadraticCurveTo(Se,ke,Se+X,ke),f(new qt(He,{depth:q-2*X,bevelEnabled:!0,bevelSize:X,bevelThickness:X,bevelSegments:4,curveSegments:12}),te,oe,J,ue-q/2+X,Ne)},y=(R,L,q,X=e)=>f(new It(new Rt(R.map(te=>new w(...te))),32,L,6,!1),q,0,0,0,X),_=new Ve;_.rotation.x=-.14,_.position.set(0,.2,0),e.add(_);let x=new Yt;x.moveTo(-.29,0),x.bezierCurveTo(-.38,.2,-.39,.42,-.43,.65),x.lineTo(-.47,.92),x.quadraticCurveTo(-.46,1.02,-.34,1.11),x.lineTo(-.28,1.21),x.lineTo(-.26,1.48),x.quadraticCurveTo(0,1.62,.26,1.48),x.lineTo(.28,1.21),x.lineTo(.34,1.11),x.quadraticCurveTo(.46,1.02,.47,.92),x.lineTo(.43,.65),x.bezierCurveTo(.39,.42,.38,.2,.29,0),x.closePath();for(let R of[-.135,.135]){let L=new Wn;L.moveTo(R-.075,1.24),L.lineTo(R+.075,1.24),L.lineTo(R+.075,1.34),L.lineTo(R-.075,1.34),L.closePath(),x.holes.push(L)}f(new qt(x,{depth:.09,bevelEnabled:!0,bevelSize:.018,bevelThickness:.018,bevelSegments:4,curveSegments:18}),c,0,0,-.09,_),f(new qt(x,{depth:.025,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:4,curveSegments:18}),a,0,.02,.012,_).scale.set(.96,.97,1),m(.41,.18,.095,.025,a,0,1.43,.035,_),m(.46,.5,.12,.035,o,0,.85,.065,_),m(.45,.31,.17,.04,o,0,.4,.1,_);for(let R of[-1,1]){let L=m(.17,.42,.19,.055,a,R*.34,.98,.1,_);L.rotation.z=R*.28,L.rotation.y=-R*.25;let q=m(.13,.55,.23,.045,a,R*.3,.49,.14,_);q.rotation.z=-R*.12,y([[R*.27,.18,.28],[R*.34,.52,.28],[R*.4,.93,.24],[R*.3,1.17,.2]],.005,l,_);let X=R*.135;for(let te of[1.235,1.345])m(.16,.014,.022,.004,h,X,te,.015,_);for(let te of[X-.08,X+.08])m(.014,.12,.022,.004,h,te,1.29,.015,_)}let b=m(n?.86:.77,.045,.84,.012,c,0,.435,.34);b.name="seat-base";let P=m(n?.61:.54,.12,i?.74:.67,.03,o,0,.535,.39);P.name="seat-cushion",m(.54,.15,.17,.045,a,0,.52,.77);for(let R of[.2,.33,.46,.59])y([[-.23,.625,R],[0,.635,R+.015],[.23,.625,R]],.003,l);if(n){for(let R of[-1,1])m(.14,.13,.64,.04,a,R*.45,.65,.32),m(.045,.23,.1,.01,h,R*.45,.48,.16);for(let R=.45;R<1.1;R+=.15)for(let L of[-.1,.1])y([[L-.1,R,.18],[L,R+.07,.18],[L+.1,R,.18]],.003,l,_)}i&&(m(.47,.1,.22,.035,a,0,.56,.86),y([[-.24,.62,.88],[0,.64,.9],[.24,.62,.88]],.004,l));for(let R of[-1,1]){let L=m(.16,.26,.74,.055,a,R*(n?.365:.325),.54,.39);L.rotation.z=-R*.12,y([[R*.26,.63,.03],[R*.26,.66,.35],[R*.26,.63,.73]],.005,l),m(.075,.075,.82,.015,h,R*.28,-.015,.34);for(let q of[.02,.65])m(.13,.09,.12,.015,c,R*.28,-.055,q),f(new it(.022,.022,.015,12),h,R*.28,-.002,q)}for(let R=.3;R<1.08;R+=.11)y([[-.19,R,.16],[0,R-.015,.17],[.19,R,.16]],.0025,l,_);for(let R of[-1,1]){let L=[[R*.135,1.5,-.13],[R*.135,1.15,-.03],[R*.13,.78,.08],[R*.1,.66,.4]],q=[],X=[];L.forEach(([ue,Ne,He],Se)=>{q.push(ue-.033,Ne,He,ue+.033,Ne,He),Se&&X.push(Se*2-2,Se*2-1,Se*2,Se*2-1,Se*2+1,Se*2)});let te=new ut;te.setAttribute("position",new Ee(q,3)),te.setIndex(X),te.computeVertexNormals();let oe=u.clone();oe.side=Gt,f(te,oe);let J=m(.27,.055,.025,.008,u,R*.18,.64,.45);J.rotation.z=-R*.2}let O=f(new it(.065,.065,.035,24),h,0,.66,.48);O.rotation.x=Math.PI/2;let N=f(new it(.037,.037,.04,24),t("#b52332",.4),0,.66,.5);N.rotation.x=Math.PI/2,e.updateMatrixWorld(!0);let B=new wn().setFromObject(b).min.y;for(let R of e.children)R.position.y-=B;return e.userData.floorContact=0,e}var _u;function mf(r,e){if(!r.isConnected||e==="none")return;if(!_u){let a=new xi({alpha:!0,antialias:!0,preserveDrawingBuffer:!0,powerPreference:"low-power"});a.setSize(512,512),a.setPixelRatio(1),a.outputColorSpace=yt,a.toneMapping=vi,a.toneMappingExposure=1.25;let o=new Hn;o.add(new li("#eaf1ff","#3e3028",2));for(let[l,h,u,d]of[[3,4,5,4],[-3,2,1,2],[0,3,-3,3]]){let p=new Xn("#ffffff",d);p.position.set(l,h,u),o.add(p)}let c=new an(30,1,.1,20);c.position.set(1.8,1.55,3.6),c.lookAt(0,.78,.12),_u={renderer:a,scene:o,camera:c,models:{}}}let{renderer:t,scene:n,camera:i,models:s}=_u;s[e]||(s[e]=xu(e),n.add(s[e]));for(let[a,o]of Object.entries(s))o.visible=a===e;t.render(n,i),r.width=r.height=512,r.getContext("2d").drawImage(t.domElement,0,0)}window.pokerPrepareGarageVehicle=r=>window.PokerGarage.adminTransport(r?.transport)?Yp(r.transport):r?.transport==="bicycle"?Xp():["scooter","hoverboard"].includes(r?.transport)?Hp(r.transport):Promise.resolve();window.pokerCreateReferenceCharacter3D=cf;window.pokerPaintBrakePreview=hf;window.pokerPaintSeatPreview=mf;var gf=(r,e,t)=>Math.max(e,Math.min(t,r));function Y0(r,e,t={}){if(["scooter","hoverboard"].includes(e.transport))return Wp(r,e);if(e.transport==="bicycle")return jp(r,e);if(window.PokerGarage.adminTransport(e.transport))return Zp(r,e);let n=window.PokerGarage,i=new Ve;r.add(i),i.scale.set(1.24,.86,.95);let s=(T,A,G)=>new Kt({color:T,metalness:A,roughness:G,clearcoat:A>.3?.65:.12,clearcoatRoughness:.12}),a=s(n.item("paint",e.paint).color,.64,.19),o=s(n.item("paint",e.paint).color,0,.93),c=s("#e5aa28",1,.135),l=s("#171a1e",.04,.76),h=s(n.wheelPaintColor(e),.86,.25),u=s("#0d1417",.35,.3),d=s("#060809",.12,.36),p=s(n.item("light",e.light).color,.45,.2),v=s("#123e47",.86,.22);pu(a),p.emissive.copy(p.color),p.emissiveIntensity=2;function g(T,A,G=0,ne=0,z=0,he=i){if(t.prepareGeometry){let ae=t.prepareGeometry(T);ae!==T&&(T.dispose(),T=ae)}let $=new Qe(T,A);return $.position.set(G,ne,z),$.castShadow=!0,$.receiveShadow=!0,he.add($),$}let f=(T,A,G,ne,z,he,$)=>g(new st(T,A,G),ne,z,he,$);function m(T,A,G,ne,z,he,$="y"){let ae=g(new it(T,T,A,64),G,ne,z,he);return $==="z"&&(ae.rotation.x=Math.PI/2),$==="x"&&(ae.rotation.z=Math.PI/2),ae}function y(T,A,G,ne,z,he,$="z"){let ae=g(new Vt(T,A,12,80),G,ne,z,he);return $==="y"&&(ae.rotation.x=Math.PI/2),$==="x"&&(ae.rotation.y=Math.PI/2),ae}function _(T,A,G,ne=Yt){let z=new ne,he=-T/2,$=-A/2;return G=Math.min(G,A/2-.001),z.moveTo(he+G,$),z.lineTo(he+T-G,$),z.quadraticCurveTo(he+T,$,he+T,$+G),z.lineTo(he+T,$+A-G),z.quadraticCurveTo(he+T,$+A,he+T-G,$+A),z.lineTo(he+G,$+A),z.quadraticCurveTo(he,$+A,he,$+A-G),z.lineTo(he,$+G),z.quadraticCurveTo(he,$,he+G,$),z}function x(T,A,G,ne,z,he,$=null,ae=.025){let ve=_(T,A,ne);if($){let xt=_($[0],$[1],$[2],Wn),ct=new Wn(xt.getPoints(40).map(ee=>new Me(ee.x+($[3]||0),ee.y)));ve.holes.push(ct)}let pt=g(new qt(ve,{depth:G,bevelEnabled:ae>0,bevelSize:ae,bevelThickness:ae,bevelSegments:4,curveSegments:40}),z,0,he,0);return pt.rotation.x=-Math.PI/2,pt}let M=[],b=i.children.length,P=[3.02,1.51,.65,-.28],O=_(4.96,2.44,1.15).getSpacedPoints(128),N=[],B=[],R=[[.6,.94],[.64,.958],[.7,.974],[.79,.988],[.9,.997],[1.02,1],[1.12,.998],[1.19,.993],[1.22,.99]];for(let[T,A]of R)for(let G=0;G<128;G++){let ne=O[G];N.push(ne.x*A,T,-ne.y*A)}for(let T=0;T<R.length-1;T++)for(let A=0;A<128;A++){let G=T*128+A,ne=T*128+(A+1)%128;B.push(G,ne,G+128,ne,ne+128,G+128)}let L=new ut;L.setAttribute("position",new Ee(N,3)),L.setIndex(B),L.computeVertexNormals(),a.side=Gt,g(L,a);let q=x(5.03,2.51,.065,1.19,c,.58,null,.035);x(5.1,2.58,.09,1.22,c,1.25,P,.035);let X=new Rt(_(4.94,2.42,1.15).getPoints(40).map(T=>new w(T.x,1.44,-T.y)),!0,"centripetal");g(new It(X,240,.125,16,!0),d);for(let T of[-1,1]){let A=Array.from({length:21},(G,ne)=>{let z=.26+ne*.25/20;return new w(1.32+1.15*Math.cos(z),1.44,T*(.06+1.15*Math.sin(z)))});g(new It(new Rt(A),32,.132,20,!1),c)}x(4.65,2.14,.035,1.03,c,1.39,P,.015),x(4.52,2.01,.025,.97,o,1.43,P,.01),M.push(...i.children.slice(b));let te=x(2.98,1.47,.025,.63,o,.94);te.position.x=-.28;let oe=new Kt({transparent:!0,alphaTest:.025,depthWrite:!1,metalness:.15,roughness:.48,clearcoat:.25,side:Gt,polygonOffset:!0,polygonOffsetFactor:-1}),J=new lr(_(2.9,1.4,.6)),ue=J.attributes.position,Ne=J.attributes.uv;for(let T=0;T<ue.count;T++)Ne.setXY(T,(ue.getX(T)+1.45)/2.9,(ue.getY(T)+.7)/1.4);let He=g(J,oe,-.28,1.005,0);He.rotation.x=-Math.PI/2,He.castShadow=!1;let Se=oe.clone(),ke=[];for(let T of[-1,1]){let A=g(new $t(3.05,.3),Se,0,1.04,T*1.329);T<0&&(A.rotation.y=Math.PI),A.castShadow=!1,ke.push(A)}function Re(T){let A=T.vinyl||"none";He.visible=A!=="none",ke.forEach(ne=>ne.visible=A!=="none");let G=A+":"+(T.vinylText||"");if(oe.userData.id!==G){oe.map?.dispose(),Se.map?.dispose(),oe.map=new jt(n.vinylCanvas(A,!1,T.vinylText)),Se.map=new jt(n.vinylCanvas(A,!0,T.vinylText));for(let ne of[oe,Se]){ne.map.colorSpace=yt,ne.map.anisotropy=16;let z=ne.map;z.image.addEventListener("vinyl-ready",()=>{z.needsUpdate=!0},{once:!0}),ne.needsUpdate=!0,ne.userData.id=G}}}let Le=x(3.13,1.62,.018,.7,c,1.46,[3.02,1.51,.65,0],.006);Le.position.x=-.28;let Ie=x(3.08,1.57,.46,.68,a,.96,[3.02,1.51,.65,0],.005);Ie.position.x=-.28;for(let T of[-1,-.35,.35])for(let A of[-.75,.75])f(.011,.4,.009,u,T,1.2,A);function Y(T,A){let G=document.createElement("canvas");G.width=G.height=256;let ne=G.getContext("2d");ne.fillStyle=T,ne.fillRect(0,0,256,256);let z=17;for(let $=0;$<18e3;$++)z=z*1664525+1013904223>>>0,ne.fillStyle="rgba(0,0,0,"+A+")",ne.fillRect(z%256,(z>>>8)%256,1,1);let he=new jt(G);return he.colorSpace=yt,he.wrapS=he.wrapT=Tn,he}o.map=Y("#e8e8e8",.035),o.bumpMap=Y("#888888",.5),o.bumpScale=.0015,o.clearcoat=0,l.bumpMap=Y("#888888",.38),l.bumpMap.repeat.set(3,1),l.bumpScale=.008,d.bumpMap=Y("#888888",.3),d.bumpScale=.001;function ze(T,A,G,ne,z,he=!1,$=i){let ae=new Yt;ae.moveTo(0,.5),ae.bezierCurveTo(-.12,.28,-.48,.12,-.3,-.1),ae.bezierCurveTo(-.2,-.23,-.05,-.17,0,-.06),ae.bezierCurveTo(.05,-.17,.2,-.23,.3,-.1),ae.bezierCurveTo(.48,.12,.12,.28,0,.5),ae.moveTo(-.12,-.3),ae.lineTo(0,-.06),ae.lineTo(.12,-.3),ae.closePath();let ve=g(new qt(ae,{depth:.018,bevelEnabled:!0,bevelSize:.012,bevelThickness:.009,bevelSegments:3,curveSegments:24}),A,G,ne,z,$);return ve.scale.setScalar(T),he&&(ve.rotation.y=Math.PI),ve}let C=[],S=[],H=[],k=null;for(let T of[-1.72,1.72])for(let A of[-1,1]){let G=A*1.36,ne=A*1.57,z=new Ve;z.position.set(T,.81,G),i.add(z),z.userData.groundWheel=!0;let he=i.children.length,$=g(new or([new Me(.56,-.19),new Me(.61,-.245),new Me(.67,-.25),new Me(.76,-.19),new Me(.8,-.1),new Me(.8,.1),new Me(.76,.19),new Me(.67,.25),new Me(.61,.245),new Me(.56,.19)],80),l,T,.81,G);$.rotation.x=Math.PI/2;for(let ee=-2;ee<=2;ee++)y(.798-Math.abs(ee)*.012,.0035,u,T,.81,G+ee*.071);for(let ee=0;ee<28;ee++){let xe=ee*Math.PI/14,We=Array.from({length:17},(rt,ot)=>{let Ot=ot/16,Zt=-.205+Ot*.41,ft=.799-.044*Math.pow(Math.abs(Zt)/.205,3),nt=xe+.13*Math.sin(Ot*Math.PI);return new w(T+Math.sin(nt)*ft,.81+Math.cos(nt)*ft,G+Zt)});g(new It(new Rt(We),20,.0045,5,!1),u)}for(let ee of[-1,1])for(let xe of[.625,.654,.681])y(xe,.0035,u,T,.81,G+ee*.244);let ae=i.children.slice(he);y(.548,.023,h,T,.81,ne+A*.035),y(.505,.016,h,T,.81,ne+A*.043),m(.14,.045,u,T,.81,ne+A*.045,"z"),y(.14,.012,h,T,.81,ne+A*.069);let ve=s("#39434a",.78,.28);ve.side=Gt;let pt=g(new it(.544,.544,.44,64,1,!0),ve,T,.81,G);pt.rotation.x=Math.PI/2,y(.548,.025,h,T,.81,G-A*.245),y(.505,.013,h,T,.81,G-A*.253),m(.16,.1,ve,T,.81,G-A*.22,"z"),y(.16,.012,h,T,.81,G-A*.275),m(.075,.13,u,T,.81,G-A*.28,"z");for(let ee=0;ee<5;ee++){let xe=ee*Math.PI*2/5;m(.018,.024,h,T+Math.sin(xe)*.115,.81+Math.cos(xe)*.115,G-A*.282,"z")}let xt=ze(.2,h,T,.8,ne+A*.075,A<0);S.push(xt);for(let ee of n.wheelDesign()){let xe=new Rt(ee.map(([We,rt])=>new w(T+We,.81+rt,ne+A*(.04+.025*(1-Math.hypot(We,rt)/.51)))));C.push(g(new It(xe,20,.007,6,!1),h))}for(let ee=0;ee<20;ee++){let xe=ee*Math.PI/10;m(.006,.009,h,T+Math.sin(xe)*.526,.81+Math.cos(xe)*.526,ne+A*.06,"z")}i.updateMatrixWorld(!0);for(let ee of i.children.slice(he))z.attach(ee);z.scale.set(.88/1.24,.88/.86,1/.95),z.position.y=.715/.86;let ct={standard:ae};for(let ee of["soft","medium","hard","semi","wet"]){let xe=uf(ee,l.bumpMap);xe.visible=!1,z.add(xe),ct[ee]=[xe]}H.push({wheelGroup:z,x:T,out:ne,sign:A,tyres:ct})}let E=[];for(let T of[-1,1])E.push(f(1.35,.43,.04,c,.05,.94,T*1.3));let D=[];for(let T of[-1,1])D.push(m(.275,.27,u,2.16,.945,T*.97,"z"),y(.278,.035,c,2.16,.945,T*1.11));for(let T of[-1.72,1.72]){let A=m(.07,2.8,u,T,.7,0,"z");A.userData.groundWheel=!0}f(3.6,.08,.8,u,0,.57,0);let W=[];function V(T,A,G){let ne=document.createElement("canvas");ne.width=T,ne.height=A,G(ne.getContext("2d"),T,A);let z=new jt(ne);return z.colorSpace=yt,z.anisotropy=8,W.push(z),z}let ce=V(768,256,(T,A,G)=>{T.fillStyle="#101b18",T.fillRect(0,0,A,G),T.strokeStyle="#d9b35b",T.lineWidth=7,T.strokeRect(10,10,A-20,G-20),T.fillStyle="#ebc66c",T.textAlign="center",T.font="italic 116px Georgia",T.fillText("Two Aces",A/2,137),T.font="38px Georgia",T.fillText("\u2660 Poker21 \u2660",A/2,209)}),Q=[];for(let T of[-1,1]){let A=new Kt({map:ce,metalness:.55,roughness:.2,clearcoat:1});Q.push(A);let G=g(new $t(1.28,.4),A,.05,.94,T*1.326);A.userData.plane=G,T<0&&(G.rotation.y=Math.PI)}let re=[];for(let T of[-1,1])for(let A=0;A<3;A++){let G=new Ve;G.position.set((A-1)*.82+.05,1,T*1.39),G.userData.side=T,G.scale.setScalar(1.17),T<0&&(G.rotation.y=Math.PI),i.add(G);let ne=g(new st(.1,.1,.025),c,0,0,0,G),z=new St({transparent:!0,alphaTest:.15,metalness:.05,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),he=g(new $t(.65,.65,32,8),z,0,0,.047,G);he.castShadow=!1,he.receiveShadow=!1,re.push({group:G,mat:z,back:ne,n:A})}for(let T of[-1,1])for(let A of[-.54,.64])for(let G of[.78,1.1]){let ne=m(.014,.018,c,A,G,T*1.35,"z")}let Ue=i.children.length;for(let T of[-1.7,-.35,1.48])for(let A of[-1.21,1.21]){let G=m(.128,.13,c,T,1.44,A,"x")}for(let T of[-1.7,-.35,1.48])for(let A of[-1,1])y(.125,.004,u,T+.08,1.44,A*1.21,"x"),y(.125,.004,u,T-.08,1.44,A*1.21,"x");for(let T of[-1.7,-.35,1.48])for(let A of[-.96,.96])m(.135,.08,c,T,1.49,A),m(.108,.082,u,T,1.498,A),y(.125,.015,c,T,1.54,A,"y"),y(.111,.006,c,T,1.535,A,"y");let Ge=[],Pe=[],et=["#ab2338","#1b684b","#2455a5"].map(T=>s(T,.08,.55)),mt=s("#eee9d6",.04,.6),_t=i.children.length;for(let[T,A,G,ne]of[[-1.47,.85,0,5],[-1.13,.88,2,4],[.38,.86,0,3],[1.43,-.75,2,4],[1.88,-.56,0,3]])for(let z=0;z<ne;z++){m(.104,.033,et[G],T,1.49+z*.037,A);for(let he=0;he<6;he++){let $=he*Math.PI/3,ae=f(.024,.021,.012,mt.clone(),T+Math.cos($)*.103,1.49+z*.037,A+Math.sin($)*.103);ae.rotation.y=Math.PI/2-$,ae.castShadow=!1,ae.receiveShadow=!1,ae.userData.edgeIndex=he,Ge.push(ae)}if(z===ne-1){let he=new St({transparent:!0,alphaTest:.1,roughness:.65}),$=g(new $t(.208,.208),he,T,1.511+z*.037,A);$.rotation.x=-Math.PI/2,$.castShadow=!1,$.receiveShadow=!1,Pe.push({mat:he,n:G})}}let Nt=i.children.slice(_t);M.push(...i.children.slice(Ue));let Pt=new Ve;Pt.position.set(.47,1.78,0),Pt.scale.set(.82/1.24,.82/.86,.82/.95),i.add(Pt);let Tt=new Ve;Pt.add(Tt);let je=new w((.47-.96)*1.24,(1.78-1.42)*.86,0).normalize(),vt=new w(0,0,1),F=new w().crossVectors(je,vt).normalize();Tt.quaternion.setFromRotationMatrix(new ht().makeBasis(vt,F,je));let de=d.clone();g(new Vt(.53,.06,16,80),de,0,0,0,Tt),g(new Vt(.473,.014,10,64),c,0,0,-.02,Tt);for(let T of[Math.PI]){let A=g(new st(.09,.39,.045),c,Math.sin(T)*.26,Math.cos(T)*.26,0,Tt);A.rotation.z=-T}for(let T of[-1,1]){let A=g(new st(.35,.075,.06),c,T*.265,0,0,Tt);g(new st(.32,.035,.064),u,T*.265,0,.006,Tt)}let ie=g(new it(.195,.195,.075,64),c,0,0,.035,Tt);ie.rotation.x=Math.PI/2;let fe=g(new ni(.177,64),new St({color:"#040607",metalness:.08,roughness:.4}),0,0,.085,Tt);fe.receiveShadow=!1,ze(.38,c,0,-.025,.105,!1,Tt);let K={classic:new Ve,sport:new Ve,formula:new Ve};for(let T of Tt.children.slice())K.classic.add(T);Object.values(K).forEach(T=>Tt.add(T));function le(T,A,G,ne){let z=new Rt(A.map(([he,$])=>new w(he,$,0)),!0);g(new It(z,72,G,12,!0),ne,0,0,0,T)}le(K.sport,[[-.31,-.4],[.31,-.4],[.5,-.18],[.52,.13],[.32,.44],[0,.52],[-.32,.44],[-.52,.13],[-.5,-.18]],.062,de);for(let T of[-1,1])g(new st(.35,.065,.045),h,T*.27,0,0,K.sport),g(new st(.065,.3,.045),h,T*.12,-.22,0,K.sport);g(new Vt(.5,.018,8,64,.22),p,0,0,.005,K.sport),le(K.formula,[[-.48,-.26],[-.54,.17],[-.4,.27],[-.27,.14],[.27,.14],[.4,.27],[.54,.17],[.48,-.26],[.32,-.28],[.24,-.12],[-.24,-.12],[-.32,-.28]],.065,de),g(new st(.6,.23,.065),u,0,0,0,K.formula);for(let T of[-1,1])g(new kt(.035,12,8),p,T*.25,.055,.06,K.formula),g(new st(.08,.29,.025),h,T*.37,0,-.07,K.formula);for(let T of["sport","formula"]){let A=g(new it(.15,.15,.07,48),h,0,0,.035,K[T]);A.rotation.x=Math.PI/2,g(new ni(.13,48),u,0,0,.078,K[T]),ze(.25,h,0,-.018,.09,!1,K[T])}for(let[T,A]of Object.entries(n.steeringDesigns)){let G=new Ve;Tt.add(G),K[T]=G;let ne=s(T==="woodHeritage"?A.color:"#14191d",T==="woodHeritage"?.35:.04,T==="woodHeritage"?.24:.82),z=s(T==="drift"?"#c5a14f":T==="rallySuede"?"#292e33":"#b8c2c9",.85,.25);if(T==="trackYoke"){at([[-.43,.39,0],[-.51,.12,0],[-.47,-.26,0],[0,-.39,0],[.47,-.26,0],[.51,.12,0],[.43,.39,0]],.065,ne,G);for(let ae of[-1,1])g(new kt(1,24,16),ne,ae*.46,.15,.01,G).scale.set(.085,.28,.09),g(new st(.25,.1,.055),z,ae*.23,-.07,.015,G);let $=g(new st(.45,.28,.085),s("#20282e",.45,.35),0,-.02,.03,G);g(new st(.2,.085,.012),u,0,.035,.08,G);for(let ae of[-1,1])for(let ve of[-.08,.05])g(new kt(.023,12,8),z,ae*.15,ve,.085,G);continue}A.shape==="round"?g(new Vt(.53,.065,16,80),ne,0,0,0,G):A.shape==="flat"?le(G,[[-.32,-.4],[.32,-.4],[.51,-.12],[.48,.23],[.27,.46],[0,.53],[-.27,.46],[-.48,.23],[-.51,-.12]],.065,ne):at([[-.48,.24,0],[-.52,-.22,0],[0,-.39,0],[.52,-.22,0],[.48,.24,0]],.065,ne,G);for(let $=0;$<A.spokes;$++){let ae=$*Math.PI*2/A.spokes,ve=g(new st(.39,.065,.05),z,Math.cos(ae)*.25,Math.sin(ae)*.25,.015,G);ve.rotation.z=ae}let he=g(new it(.15,.15,.075,40),u,0,0,.05,G);he.rotation.x=Math.PI/2,ze(.23,h,0,-.015,.095,!1,G),(T==="rallySuede"||T==="carbonD")&&g(new st(.045,.09,.025),s("#ed5555",.1,.6),0,.51,.06,G)}let me=s("#b9ab8a",.15,.8),I=s("#171c20",.02,.85);for(let[T,A]of Object.entries(K)){if(T==="trackYoke")continue;let G=T==="classic"?.53:T==="sport"?.51:.47;for(let z of[-1,1]){if(T!=="formula"){let he=g(new Vt(G,.072,12,30,.64),I,0,0,.003,A);he.rotation.z=z<0?Math.PI-.32:-.32}for(let he=0;he<9;he++){let $=(z<0?Math.PI:0)-.28+he*.07;g(new kt(.007,6,4),me,Math.cos($)*(G-.045),Math.sin($)*(G-.045),.063,A)}}let ne=g(new st(.065,.1,.035),T==="classic"?c:p,0,T==="formula"?.16:.51,.045,A);for(let z=0;z<6;z++){let he=z*Math.PI/3,$=g(new it(.012,.012,.012,6),h,Math.cos(he)*.13,Math.sin(he)*.13,.099,A);$.rotation.x=Math.PI/2}}let Te=new w(.96,1.32,0),j=new w(.47,1.78,0),Z=j.clone().sub(Te),be=Te.clone().add(j).multiplyScalar(.5),ye=f(.12,Z.length(),.095,c,...be.toArray());ye.quaternion.setFromUnitVectors(new w(0,1,0),Z.normalize());let we=Fe(.26,.08,.66,.035,u,.96,1.3,0);for(let T of[-1,1])Fe(.16,.16,.09,.02,u,.96,1.22,T*.26),m(.014,.012,c,.96,1.347,T*.24);we.name="steering-chassis-mount",f(.075,ye.geometry.parameters.height-.04,.1,u,...be.toArray()).quaternion.copy(ye.quaternion);let _e=-1.84,Oe=1.99,lt=.74,qe=new Ve;qe.name="garage-turbine-primary",qe.position.set(_e,Oe,0),i.add(qe);let $e=i.children.length;m(lt,.51,c,_e,Oe,0,"z"),m(.67,.54,u,_e,Oe,0,"z");for(let T of[-1,1]){let A=T*.29;y(.72,.055,u,_e,Oe,A),y(.75,.022,c,_e,Oe,A+T*.03),y(.665,.012,p,_e,Oe,A+T*.025);for(let G=0;G<14;G++){let ne=G*Math.PI/7,z=[],he=[];for(let ve=0;ve<=16;ve++){let pt=ve/16,xt=.22+pt*.44,ct=ne+.55*pt;for(let ee of[-.15,.15])z.push(_e+Math.sin(ct+ee)*xt,Oe+Math.cos(ct+ee)*xt,A+T*(.018+Math.sin(pt*Math.PI)*.12))}for(let ve=0;ve<16;ve++){let pt=ve*2;he.push(pt,pt+1,pt+2,pt+1,pt+3,pt+2)}let $=new ut;$.setAttribute("position",new Ee(z,3)),$.setIndex(he),$.computeVertexNormals(),v.side=Gt,g($,v);let ae=new Rt(Array.from({length:17},(ve,pt)=>{let xt=pt/16,ct=.22+xt*.44,ee=ne+.55*xt-.15;return new w(_e+Math.sin(ee)*ct,Oe+Math.cos(ee)*ct,A+T*(.025+Math.sin(xt*Math.PI)*.12))}));g(new It(ae,20,.009,6,!1),p)}m(.215,.07,c,_e,Oe,A+T*.085,"z"),m(.18,.085,u,_e,Oe,A+T*.11,"z")}for(let T=0;T<12;T++){let A=T*Math.PI/6,G=f(.045,.15,.2,u,_e+Math.cos(A)*.735,Oe+Math.sin(A)*.735,0);G.rotation.z=A}i.updateMatrixWorld(!0);for(let T of i.children.slice($e))qe.attach(T);qe.rotation.set(0,Math.PI/2,0),qe.scale.set(.96/1.24,.96/.86,.96/.95);let dt=qe.clone(!0);dt.name="garage-turbine-secondary",i.add(dt);let gt=new Ve;qe.add(gt);let Mt=s("#829aaa",.92,.24);for(let T of[-.24,-.08,.08,.24])g(new Vt(.765,.028,10,80),Mt,0,0,T,gt);for(let T=0;T<8;T++){let A=T*Math.PI/4,G=g(new it(.025,.025,.025,6),Mt,Math.sin(A)*.73,Math.cos(A)*.73,.35,gt);G.rotation.x=Math.PI/2}let At={classic:new Ve,dual:new Ve,titanium:new Ve},Ct=s("#a9b7c4",.92,.23),ln=s("#668bb5",.88,.25);Object.values(At).forEach(T=>i.add(T));for(let[T,A]of Object.entries({classic:[0],dual:[-.67,.67],titanium:[-.83,-.57,.57,.83]}))for(let G of A){let ne=T==="titanium"?ln:Ct,z=g(new it(.105,.105,.5,32),ne,-2.42,.76,G,At[T]);z.rotation.z=Math.PI/2;let he=g(new it(.079,.079,.012,32),u,-2.678,.76,G,At[T]);he.rotation.z=Math.PI/2;let $=g(new Vt(.094,.012,8,32),ne,-2.69,.76,G,At[T]);$.rotation.y=Math.PI/2}for(let[T,A]of Object.entries(At)){let G=T==="classic"?[0]:[-.67,.67];for(let z of G){let he=g(new it(.18,.18,.52,40),Ct,-2.19,.76,z,A);he.rotation.z=Math.PI/2;for(let $ of[-2.36,-2.04]){let ae=g(new Vt(.184,.016,8,40),u,$,.76,z,A);ae.rotation.y=Math.PI/2,g(new st(.07,.19,.07),Ct,$,.94,z,A)}}let ne=T==="classic"?[0]:T==="dual"?[-.67,.67]:[-.83,-.57,.57,.83];for(let z of ne){let he=g(new it(.077,.077,.11,32,1,!0),s("#151c23",.35,.65),-2.63,.76,z,A);he.rotation.z=Math.PI/2;let $=g(new Vt(.107,.018,10,40),T==="titanium"?ln:Ct,-2.57,.76,z,A);if($.rotation.y=Math.PI/2,T==="titanium")for(let[ae,ve]of[[-2.65,"#6575ba"],[-2.61,"#9f746a"],[-2.58,"#c0a474"]]){let pt=g(new Vt(.106,.008,6,40),s(ve,.85,.3),ae,.76,z,A);pt.rotation.y=Math.PI/2}}}for(let T of[-1,1]){let A=new Rt([new w(-2.16,1.46,T*.65),new w(-1.94,1.66,T*.69),new w(-1.3,1.59,T*.64),new w(-.98,1.47,T*.7)]);g(new It(A,32,.022,8,!1),c),f(.34,.06,.14,c,-1.84,1.48,T*.4)}for(let T of[-1,1]){let A=new Rt([new w(-2.45,1.1,T*.7),new w(-2.43,1.36,T*.72),new w(-2.19,1.55,T*.7),new w(-1.9,1.55,T*.68)]);g(new It(A,40,.075,14,!1),u),g(new It(A,40,.019,10,!1),c);for(let G of[-2.2,-1.96]){let ne=new Rt([new w(G,1.43,T*.48),new w(G,1.63,T*.6),new w(G+.24,1.57,T*.82)]);g(new It(ne,24,.017,8,!1),c)}}let vn=i.children.length,zn=[],ji=[],xn=[];for(let T=0;T<=48;T++){let A=-.92+T*1.84/48;for(let G of[.64,1.23])ji.push(2.57-.28*(Math.sin(A)*1.25/1.1)**2,G,Math.sin(A)*1.25)}for(let T=0;T<48;T++){let A=T*2;xn.push(A,A+2,A+1,A+1,A+2,A+3)}let hi=new ut;hi.setAttribute("position",new Ee(ji,3)),hi.setIndex(xn),hi.computeVertexNormals();let U=s("#00453f",.72,.14);U.clearcoat=1,U.side=Gt,g(hi,U);for(let T of[.635,1.225]){let A=Array.from({length:65},(G,ne)=>{let z=-1.04+ne*2.08/64;return new w(2.57-.28*(z/1.1)**2,T,z)});g(new It(new Rt(A),80,.034,12,!1),c)}for(let T of[-1,1]){let A=T*1,G=2.57-.28*(A/1.1)**2,ne=new Rt([new w(G-.04,.635,A),new w(G+.05,.78,A),new w(G+.065,1.12,A),new w(G-.04,1.25,A)]);g(new It(ne,32,.065,12,!1),c);for(let z of[.91,1.065]){let he=Array.from({length:16},($,ae)=>{let ve=T*(.51+ae*.41/15);return new w(2.57-.28*(ve/1.1)**2+.018,z,ve)});zn.push(g(new It(new Rt(he),24,.017,8,!1),p))}}let se=i.children.length,ge=[];for(let T=0;T<2;T++){let A=new Ve;A.name="hood-playing-card-"+T,A.position.set(1.66+T*.08,1.495+T*.014,T?.23:-.23),A.rotation.set(-Math.PI/2,0,T?-.18:.18),i.add(A);let G=_(.54,.76,.035),ne=new qt(G,{depth:.004,bevelEnabled:!1,curveSegments:10});ne.translate(0,0,-.004);let z=g(ne,new St({color:"#e1d8c4",roughness:.94,metalness:0}),0,0,0,A);z.castShadow=!1,z.receiveShadow=!1;let he=new jt(n.cardCanvas(e.cards,T));he.colorSpace=yt,he.anisotropy=16;let $=new _n({map:he,transparent:!0,alphaTest:.1,toneMapped:!1,side:Gt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});$.userData.style=e.cards,ge.push($);let ae=g(new $t(.54,.76),$,0,0,.0015,A);ae.name="printed-card-face-"+T,ae.castShadow=!1,ae.receiveShadow=!1}let Ae=i.children.slice(se);M.push(...i.children.slice(vn));let pe=new St({map:new jt(n.plateCanvas(e)),roughness:.6}),Be=[];for(let T of[-1,1]){let A=g(new $t(.79,.463),pe,T*2.605,1.01,0);A.rotation.y=T*Math.PI/2,Be.push({plate:A,sign:T}),T>0&&M.push(A)}let tt=[],De={},Xe=s("#7d8c98",.82,.28),Je=s("#202a32",.45,.38),wt=s("#a7c6d5",.98,.055),Ye=s("#182029",.35,.48);Ye.bumpMap=Y("#888888",.2),Ye.bumpScale=.001;function Fe(T,A,G,ne,z,he,$,ae,ve){let pt=new qt(_(T,A,ne),{depth:G,bevelEnabled:!0,bevelSize:Math.min(.012,G*.2),bevelThickness:Math.min(.012,G*.2),bevelSegments:3,curveSegments:12});return pt.translate(0,0,-G/2),g(pt,z,he,$,ae,ve)}function at(T,A,G,ne){return g(new It(new Rt(T.map(z=>new w(...z))),40,A,12,!1),G,0,0,0,ne)}function dn(T,A,G,ne){let z=g(new it(.014,.014,.014,6),Xe,T,A,G,ne);z.rotation.x=Math.PI/2}function bn(T,A,G,ne,z,he){let $=new Yt;$.moveTo(-ne*.5,0),$.bezierCurveTo(-ne*.52,.055,-ne*.12,.07,ne*.5,.008),$.quadraticCurveTo(ne*.05,-.025,-ne*.5,0);let ae=new qt($,{depth:G,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:3,curveSegments:16});ae.translate(0,0,-G/2);let ve=g(ae,z,T,A,0,he);return ve.rotation.z=-.08,ve}for(let T of["mirrors","frontBumper","rearBumper","sideSkirts","spoiler"]){De[T]={};for(let A of T==="spoiler"?["lip","sport","gt","double"]:["club","sport","round","rally","aero"]){let G=new Ve;i.add(G),De[T][A]=G;let ne=["sport","aero"].includes(A)?Ye:Xe;if(T==="spoiler"){i.remove(G);let z=yu(A,{paint:a,carbon:Ye,metal:Xe});i.add(z),De.spoiler[A]=z;continue}if(T==="mirrors")for(let z of[-1,1]){let he=new Ve;G.add(he),tt.push({group:he,sign:z});let $=A==="aero",ae=$?1.68:A==="round"?1.96:1.86,ve=z*($?1.47:1.53),pt=.77;Fe(.18,.08,.15,.035,Je,.64,1.46,z*1.19,he),at([[.64,1.47,z*1.19],[.62,1.62,z*1.32],[pt,ae-.07,ve]],$?.023:.029,ne,he);let xt=g(new kt(.046,16,12),Je,pt,ae-.065,ve,he);if(A==="round"){g(new kt(1,32,20),Xe,pt,ae,ve,he).scale.set(.065,.15,.15);let ee=g(new ni(.13,48),wt,pt-.056,ae,ve,he);ee.rotation.y=-Math.PI/2,ee.castShadow=!1;let xe=g(new Vt(.136,.009,8,48),Xe,pt-.06,ae,ve,he);xe.rotation.y=Math.PI/2}else{let ct=$?.52:A==="sport"?.43:.38,ee=$?.11:A==="sport"?.26:.22,xe=Fe(ct,ee,.095,A==="sport"?.018:$?.045:.075,A==="club"?Xe:Ye,pt,ae,ve,he);xe.rotation.y=Math.PI/2;let We=g(new lr(_(ct-.045,ee-.035,.05)),wt,pt-.061,ae,ve,he);We.rotation.y=-Math.PI/2,We.castShadow=!1,We.receiveShadow=!1;let rt=_(ct-.028,ee-.018,.055).getPoints(24).map(ot=>[pt-.058,ae+ot.y,ve+ot.x]);rt.push(rt[0]),at(rt,.006,Xe,he)}}else if(T==="sideSkirts")for(let z of[-1,1]){let he=Fe(A==="aero"?2.75:2.3,A==="aero"?.27:A==="sport"?.19:.12,A==="rally"?.48:A==="aero"?.32:A==="sport"?.23:.13,.05,A==="club"||A==="rally"?ne:Ye,0,.59,z*1.24,G);if(A==="rally")for(let $ of[-.84,-.42,0,.42,.84]){let ae=Fe(.13,.018,.25,.018,Je,$,.67,z*1.24,G)}else at([[-1.08,.54,z*1.3],[0,.53,z*1.32],[1.08,.54,z*1.3]],.009,p,G);for(let $ of[-.87,.87])Fe(.12,.14,.16,.025,Je,$,.65,z*1.2,G),dn($,.61,z*1.33,G);if(A==="sport"){let $=Fe(.46,.24,.035,.02,Ye,-.96,.69,z*1.4,G);$.rotation.z=-.25}if(A==="aero")for(let $ of[-.95,-.4,.25,.95]){let ae=Fe(.24,.12,.025,.025,Ye,$,.57,z*1.35,G);ae.rotation.z=$>0?.2:-.2}}else{let z=T==="frontBumper"?1:-1,he=[[z*2.26,.66,-.92],[z*2.58,.65,-.7],[z*2.67,.65,0],[z*2.58,.65,.7],[z*2.26,.66,.92]];A!=="aero"&&at(he,A==="sport"?.061:.047,ne,G);for(let $ of[-.67,.67]){at([[z*2.31,.74,$],[z*2.5,.68,$]],.032,Je,G);let ae=Fe(.16,.12,.13,.035,Je,z*2.51,.67,$,G)}if(A==="aero"){let $=Fe(.38,.045,1.94,.07,Ye,z*2.48,.5,0,G);for(let ae of[-.7,-.27,.27,.7])Fe(.27,.12,.022,.025,Je,z*2.48,.55,ae,G);at([[z*2.4,.52,-.91],[z*2.64,.52,0],[z*2.4,.52,.91]],.008,Xe,G)}if(A==="club"||A==="rally"){at([[z*2.5,.67,-.59],[z*2.58,1.08,-.48],[z*2.61,1.14,.48],[z*2.5,.67,.59]],.04,Xe,G);let $=Fe(.1,.28,A==="rally"?1.12:.79,.04,ne,z*2.6,.64,0,G);for(let ae of[-.3,-.1,.1,.3]){let ve=g(new ni(.035,16),u,z*2.66,.64,ae,G);ve.rotation.y=z*Math.PI/2}}if(A==="rally")for(let $ of[-.72,.72])at([[z*2.53,.65,$-.14],[z*2.56,.94,$-.14],[z*2.55,1.04,$],[z*2.56,.94,$+.14],[z*2.53,.65,$+.14]],.036,Xe,G);if(A==="sport")for(let $ of[-.67,.67]){let ae=Fe(.2,.13,.14,.045,Je,z*2.56,.66,$,G)}if(T==="rearBumper"&&A==="aero")for(let $ of[-.7,-.35,0,.35,.7]){let ae=Fe(.27,.15,.025,.025,Ye,-2.46,.48,$,G);ae.rotation.z=.12}}}}let Qt=s("#b9e4f5",.28,.17);Qt.emissive.set("#b9e4f5"),Qt.emissiveIntensity=1.8;let Ut=s("#ffdda0",.2,.2);Ut.emissive.set("#ffe0a8"),Ut.emissiveIntensity=1.25;for(let T of["frontBumper","rearBumper"])for(let[A,G,ne]of[["streetLow",2.1,.12],["driftWide",2.3,.16],["trackGT",2.36,.22],["sport",2.24,.18]]){let z=new Ve;De[T][A]&&i.remove(De[T][A]),i.add(z),De[T][A]=z;let he=T==="frontBumper"?1:-1,$=T==="rearBumper",ae=A==="trackGT"?.6:A==="driftWide"?.58:.49,ve=.82,pt=$?[[0,A==="trackGT"?1.36:1.08]]:A==="driftWide"?[[0,1.2],[-.94,.32],[.94,.32]]:A==="trackGT"?[[0,1.08],[-.91,.35],[.91,.35]]:[[0,.98],[-.79,.31],[.79,.31]],xt=A==="driftWide"?.35:A==="trackGT"?.33:.27,ct=_(G,ae,.1);for(let[ft,nt]of pt){let Et=_(nt,xt,.045,Wn);ct.holes.push(new Wn(Et.getPoints(24).map(Wt=>new Me(Wt.x+ft,Wt.y))))}let ee=new qt(ct,{depth:ne,bevelEnabled:!0,bevelSize:.025,bevelThickness:.018,bevelSegments:4,curveSegments:32}),xe=ee.attributes.position;for(let ft=0;ft<xe.count;ft++){let nt=xe.getX(ft),Et=xe.getY(ft),Wt=xe.getZ(ft);xe.setXYZ(ft,he*(2.64+Wt-.34*(nt/(G/2))**2),ve+Et,nt)}ee.computeVertexNormals(),g(ee,a,0,0,0,z);for(let[ft,nt]of pt){let Et=_(nt+.025,xt+.025,.045).getPoints(48).map(Sn=>{let hn=Sn.x+ft;return[he*(2.64+ne+.022-.34*(hn/(G/2))**2),ve+Sn.y,hn]});Et.push(Et[0]),at(Et,.014,c,z);let Wt=[];for(let Sn of[-1,1])for(let hn=-nt;hn<nt;hn+=.055){let Ti=[];for(let tn=0;tn<=20;tn++){let In=-xt*.43+tn*xt*.86/20,bi=hn+Sn*In;Math.abs(bi)<nt/2-.035&&Ti.push([he*(2.665-.34*((ft+bi)/(G/2))**2),ve+In,ft+bi])}for(let tn=1;tn<Ti.length;tn++)Wt.push(...Ti[tn-1],...Ti[tn])}let Mn=new ut;Mn.setAttribute("position",new Ee(Wt,3)),z.add(new Jr(Mn,new wr({color:"#7d8c98"})))}let We=Array.from({length:41},(ft,nt)=>{let Et=-G/2+.04+nt*(G-.08)/40;return[he*(2.64+ne+.018-.34*(Et/(G/2))**2),ve+ae/2-.02,Et]});at(We,.018,c,z);for(let[ft,nt]of pt){let Et=[],Wt=[];for(let Sn=0;Sn<=24;Sn++){let hn=ft-nt/2-.01+Sn*(nt+.02)/24,Ti=he*(2.64-.34*(hn/(G/2))**2);for(let tn of[-xt/2-.01,xt/2+.01])Et.push(Ti,ve+tn,hn)}for(let Sn=0;Sn<24;Sn++){let hn=Sn*2;Wt.push(...he>0?[hn,hn+1,hn+2,hn+1,hn+3,hn+2]:[hn,hn+2,hn+1,hn+1,hn+2,hn+3])}let Mn=new ut;Mn.setAttribute("position",new Ee(Et,3)),Mn.setIndex(Wt),Mn.computeVertexNormals(),g(Mn,u,0,0,0,z)}let rt=Array.from({length:41},(ft,nt)=>{let Et=-G/2+nt*G/40;return[he*(2.65+ne+.045-.34*(Et/(G/2))**2),ve-ae/2-.025,Et]});at(rt,A==="trackGT"?.028:.019,Ye,z);let ot=new ut,Ot=[],Zt=[];for(let[ft,nt,Et]of rt)Ot.push(ft,nt,Et,ft-he*.17,nt+.005,Et);for(let ft=0;ft<40;ft++){let nt=ft*2;Zt.push(nt,nt+1,nt+2,nt+1,nt+3,nt+2)}if(ot.setAttribute("position",new Ee(Ot,3)),ot.setIndex(Zt),ot.computeVertexNormals(),g(ot,Ye,0,0,0,z),T==="rearBumper")for(let ft=0;ft<(A==="trackGT"?5:3);ft++){let nt=(ft-(A==="trackGT"?2:1))*.3,Et=Fe(.46,.19,.025,.008,Ye,-2.76,ve-ae/2-.035,nt,z);Et.rotation.z=-.12}else if(A==="trackGT"){for(let ft of[-.36,.36]){let nt=Fe(.38,.27,.035,.012,Ye,2.94,ve-ae/2+.045,ft,z);nt.rotation.z=-.32,Fe(.27,.027,.13,.008,Ye,3.02,ve-ae/2-.075,ft,z)}for(let ft of[-.96,.96]){let nt=Fe(.29,.16,.025,.008,Ye,2.78,ve-ae/2+.01,ft,z);nt.rotation.z=.08}}if($)for(let ft of[-1,1])for(let nt=0;nt<(A==="sport"?2:1);nt++){let Et=ft*(.78+nt*.15),Wt=g(new it(.067,.067,.16,32,1,!0),Xe,-2.77,.77,Et,z);Wt.rotation.z=Math.PI/2;let Mn=g(new ni(.056,24),u,-2.86,.77,Et,z);Mn.rotation.y=-Math.PI/2}for(let ft of[-1,1]){let nt=ft*(G/2-.055),Et=he*(2.64+ne-.3);at([[Et,ve-ae/2+.065,nt],[Et-he*.1,ve,nt+ft*.035],[Et-he*.2,ve+ae/2-.065,nt-ft*.015]],.043,a,z),at([[Et+he*.025,ve-ae/2+.04,nt-ft*.025],[Et+he*.035,ve,nt-ft*.025],[Et+he*.025,ve+ae/2-.04,nt-ft*.025]],.012,c,z)}}for(let T of["formula","formulaPro","formulaElite"]){let A=pf(T,{paint:a,carbon:Ye,metal:Xe,accent:c});i.add(A),De.frontBumper[T]=A}for(let T of["rearBumper","sideSkirts","spoiler"])for(let A of["formula","formulaPro"]){let G=new Ve;G.name=T+"-"+A,i.add(G),De[T][A]=G;let ne=A==="formulaPro";if(T==="rearBumper"){Fe(.48,.16,ne?2.3:2.05,.03,Ye,-2.47,.45,0,G);for(let z=-3;z<=3;z++){let he=Fe(.64,.23,.025,.01,Ye,-2.48,.44,z*.3,G);he.rotation.z=-.15}for(let z of[-1,1])at([[-2.2,.54,z*1],[-2.65,.62,z*1.1]],.025,a,G)}else if(T==="sideSkirts")for(let z of[-1,1]){let he=Fe(2.35,ne?.42:.33,.34,.08,a,-.15,.83,z*1.3,G);he.rotation.z=-.045,Fe(2.65,.055,.48,.025,Ye,-.06,.58,z*1.3,G),Fe(.07,.21,.24,.035,u,.96,.87,z*1.3,G);for(let $=0;$<(ne?3:1);$++)Fe(.35,.11,.025,.01,Ye,.48-$*.32,.65,z*1.53,G)}else{i.remove(G);let z=yu(A,{paint:a,carbon:Ye,metal:Xe});i.add(z),De.spoiler[A]=z}}De.headlights={};for(let T of["round","projector","rally","matrix"]){let A=new Ve;i.add(A),De.headlights[T]=A;for(let G of[-1,1]){let ne=G*.74,z=2.57-.28*(ne/1.1)**2+.07,he=1.075;if(T==="matrix"){let $=Fe(.4,.2,.075,.045,Je,z,he,ne,A);$.rotation.y=Math.PI/2;let ae=Fe(.35,.15,.01,.035,u,z+.05,he,ne,A);ae.rotation.y=Math.PI/2;for(let ve=0;ve<4;ve++){let pt=Fe(.06,.1,.012,.017,Qt,z+.065,he,ne-.128+ve*.085,A);pt.rotation.y=Math.PI/2,pt.castShadow=!1}}else{let $=T==="rally"?.16:T==="round"?.14:.135,ae=g(new it($+.027,$+.02,.095,48),Je,z,he,ne,A);ae.rotation.z=Math.PI/2;let ve=g(new Vt($+.008,.01,10,48),Xe,z+.054,he,ne,A);ve.rotation.y=Math.PI/2;let pt=g(new kt(1,32,20),T==="round"||T==="rally"?Ut:Qt,z+.055,he,ne,A);if(pt.scale.set(.025,$,$),pt.castShadow=!1,T==="projector"){let xt=g(new Vt($*.8,.008,8,48),Qt,z+.076,he,ne,A);xt.rotation.y=Math.PI/2,g(new kt(1,24,16),wt,z+.081,he,ne,A).scale.set(.022,$*.53,$*.53)}if(T==="rally")for(let xt of[-.07,0,.07]){let ct=Math.sqrt($*$-xt*xt);at([[z+.09,he-ct,ne+xt],[z+.1,he,ne+xt],[z+.09,he+ct,ne+xt]],.009,Je,A)}}}}for(let[T,A]of Object.entries(n.streetHeadlights)){let G=new Ve;i.add(G),De.headlights[T]=G;let ne=s(A.color,.12,.22);ne.emissive.set(A.color),ne.emissiveIntensity=A.smoke?.35:1.1;let z=s(A.smoke?"#1c3348":"#83b6d5",.45,.12);for(let he of[-1,1]){let $=he*.72,ae=2.57-.28*($/1.1)**2+.07,ve=1.075;if(A.shape==="sportHousing"){let ct=new Yt;ct.moveTo(-.29,.12),ct.lineTo(.23,.09),ct.quadraticCurveTo(.32,.02,.26,-.13),ct.lineTo(-.25,-.14),ct.closePath();let ee=g(new qt(ct,{depth:.09,bevelEnabled:!0,bevelSize:.018,bevelThickness:.018,bevelSegments:3,steps:1}),Je,ae+.02,ve,$,G);ee.rotation.y=Math.PI/2;for(let xe=0;xe<2;xe++){let We=$+(xe-.5)*.24;if(g(new kt(1,24,16),z,ae+.13,ve,We,G).scale.set(.022,.067,.067),A.signature==="rings"){let ot=g(new Vt(.086,.01,10,48),ne,ae+.155,ve,We,G);ot.rotation.y=Math.PI/2}if(A.signature==="doubleL"&&at([[ae+.155,ve+.075,We-.085],[ae+.155,ve-.075,We-.085],[ae+.155,ve-.075,We+.075]],.012,ne,G),A.signature==="pixels")for(let ot=0;ot<3;ot++)g(new st(.014,.026,.026),ne,ae+.155,ve+.09,We-.055+ot*.055,G)}A.signature==="arc"&&at([[ae+.155,ve-.09,$-.25],[ae+.155,ve+.1,$-.25],[ae+.155,ve+.12,$],[ae+.155,ve+.07,$+.25]],.012,ne,G);continue}let pt=Fe(.47,.25,.1,.04,Je,ae,ve,$,G);pt.rotation.y=Math.PI/2;for(let ct of[-.18,.18]){g(new st(.1,.07,.035),Xe,ae-.035,ve-.15,$+ct,G);let ee=g(new it(.012,.012,.018,12),c,ae+.02,ve-.13,$+ct,G);ee.rotation.z=Math.PI/2}if(["doubleU","brow","triBeam"].includes(A.shape)){let ct=A.shape==="doubleU"?2:1;for(let ee=0;ee<ct;ee++){let xe=$+(ee-(ct-1)/2)*.21;if(g(new kt(1,24,16),z,ae+.073,ve,xe,G).scale.set(.019,.067,.067),A.shape==="doubleU")at([[ae+.1,ve+.075,xe-.08],[ae+.1,ve-.04,xe-.08],[ae+.1,ve-.08,xe-.045],[ae+.1,ve-.08,xe+.045],[ae+.1,ve-.04,xe+.08],[ae+.1,ve+.075,xe+.08]],.01,ne,G);else if(A.shape==="brow"){at([[ae+.1,ve+.055,xe-.19],[ae+.1,ve+.093,xe-.14],[ae+.1,ve+.093,xe+.19]],.011,ne,G);let rt=g(new Vt(.068,.006,8,32),ne,ae+.095,ve-.015,xe,G);rt.rotation.y=Math.PI/2}else for(let rt=0;rt<3;rt++){let ot=rt*Math.PI*2/3-Math.PI/2;at([[ae+.102,ve+Math.sin(ot)*.025,xe+Math.cos(ot)*.025],[ae+.102,ve+Math.sin(ot)*.1,xe+Math.cos(ot)*.1]],.011,ne,G)}}continue}if(A.shape==="bar"){for(let[ct,ee,xe]of[[.035,.41,.025],[-.045,.33,.012]]){let We=Fe(ee,xe,.014,.006,ne,ae+.064,ve+ct,$,G);We.rotation.y=Math.PI/2,We.castShadow=!1}continue}if(A.shape==="square"){let ct=Fe(.37,.17,.024,.015,ne,ae+.065,ve,$,G);ct.rotation.y=Math.PI/2;for(let ee=0;ee<7;ee++)g(new st(.006,.16,.004),z,ae+.082,ve,$-.15+ee*.05,G);continue}let xt=A.count===3?.062:A.count===2?.087:.106;for(let ct=0;ct<A.count;ct++){let ee=$+(ct-(A.count-1)/2)*(A.count===3?.14:.205),xe=g(new it(xt+.014,xt+.02,.09,A.shape==="hex"?6:40),u,ae+.035,ve,ee,G);xe.rotation.z=Math.PI/2;let We=g(new Vt(xt,.009,8,A.shape==="hex"?6:48),ne,ae+.09,ve,ee,G);We.rotation.y=Math.PI/2,We.castShadow=!1;let rt=g(new kt(1,24,16),A.projector?z:ne,ae+.077,ve,ee,G);if(rt.scale.set(.018,xt*.74,xt*.74),rt.castShadow=!1,A.projector&&g(new kt(1,16,12),ne,ae+.092,ve,ee,G).scale.set(.006,xt*.31,xt*.31),A.cross||A.guard)for(let ot of[-1,1])at([[ae+.11,ve-xt*.74,ee-ot*xt*.74],[ae+.115,ve,ee],[ae+.11,ve+xt*.74,ee+ot*xt*.74]],.009,Je,G)}}}let pn={};for(let T of["club","sport","rally","chrome","aero"]){let A=[];pn[T]=A;for(let{wheelGroup:G,sign:ne}of H){let z=new Ve;G.add(z),A.push(z);let he=T==="aero"?.94:T==="rally"?1.02:T==="chrome"?.85:.88,$=T==="aero"||T==="rally"?.9:T==="sport"?.48:T==="chrome"?.38:.62,ae=T==="aero"?1.65:T==="rally"?1.4:T==="sport"?.66:T==="chrome"?1.03:1.2,ve=[],pt=[];for(let xe=0;xe<=48;xe++){let We=-ae+xe*ae*2/48;for(let rt of[-$/2,$/2])ve.push(Math.sin(We)*he,Math.cos(We)*he,rt)}for(let xe=0;xe<48;xe++){let We=xe*2;pt.push(We,We+1,We+2,We+1,We+3,We+2)}let xt=new ut;xt.setAttribute("position",new Ee(ve,3)),xt.setIndex(pt),xt.computeVertexNormals();let ee=(T==="chrome"?Xe:T==="club"?a:Ye).clone();ee.side=Gt,g(xt,ee,0,0,0,z);for(let xe of[-1,1]){let We=Array.from({length:49},(rt,ot)=>{let Ot=-ae+ot*ae*2/48;return[Math.sin(Ot)*he,Math.cos(Ot)*he,xe*$/2]});at(We,.012,T==="aero"?c:T==="chrome"?Xe:Je,z)}for(let xe of[-1,1])at([[0,0,-ne*.28],[xe*.28,.42,-ne*.31],[xe*.49,.68,-ne*.31]],.022,Je,z),dn(xe*.49,.68,-ne*.32,z);if(T==="rally"){Fe(.12,.52,$,.025,Je,-.97,.12,0,z);for(let xe of[-1,1])for(let We of[-$/2,$/2])dn(xe*.64,.76,We,z)}if(T==="sport")for(let xe of[-$/2,$/2])at([[-.5,.73,xe],[0,.9,xe],[.5,.73,xe]],.018,c,z);if(T==="aero"){for(let xe of[-1,1]){let We=new Yt;We.moveTo(-.91,.1),We.quadraticCurveTo(-.97,.94,0,.98),We.quadraticCurveTo(.97,.94,.91,.1),We.lineTo(.7,.1),We.quadraticCurveTo(.66,.72,0,.75),We.quadraticCurveTo(-.66,.72,-.7,.1),We.closePath(),g(new qt(We,{depth:.025,bevelEnabled:!1}),Ye,0,0,xe*$/2,z)}for(let xe=0;xe<4;xe++)Fe(.045,.025,$*.65,.006,u,-.28+xe*.18,.948,0,z)}z.userData.shell=ee}}De.windshield={};for(let[T,A,G,ne]of[["deflector",.42,"#b6e3eb",.18],["sport",.82,"#a9d5e7",.23],["touring",1.08,"#c1e3ed",.17],["smoke",.96,"#455f7a",.4],["iridium",1.08,"#8b8dc3",.3],["highClear",1.15,"#c5e8ef",.18],["highSmoke",1.28,"#597187",.38],["grandTour",1.5,"#b8e0e9",.2],["highIridium",1.4,"#9d91ce",.3]]){let he=function(rt,ot){let Ot=["touring","grandTour"].includes(T),Zt=["sport","iridium"].includes(T),ft=(Ot?1.1:T==="deflector"?.78:Zt?.88:.94)*(1-(Zt?.28:Ot?.04:.13)*ot),nt=1-rt*rt;return[1.32+(Ot?.34:.23)*nt-A*(Zt?.48:.32)*ot,1.5+A*ot*(Zt?.72+.28*nt:.84+.16*nt),rt*ft]},z=new Ve;i.add(z),De.windshield[T]=z;let $=[],ae=[],ve=40,pt=16;for(let rt=0;rt<=pt;rt++)for(let ot=0;ot<=ve;ot++)$.push(...he(-1+ot*2/ve,rt/pt));for(let rt=0;rt<pt;rt++)for(let ot=0;ot<ve;ot++){let Ot=rt*(ve+1)+ot;ae.push(Ot,Ot+1,Ot+ve+1,Ot+1,Ot+ve+2,Ot+ve+1)}let xt=new ut;xt.setAttribute("position",new Ee($,3)),xt.setIndex(ae),xt.computeVertexNormals();let ct=new Kt({color:G,metalness:.05,roughness:.075,transparent:!0,opacity:ne,depthWrite:!1,side:Gt,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:.65});z.userData.glass=ct,z.userData.originalTint={color:G,opacity:ne};let ee=g(xt,ct,0,0,0,z);ee.castShadow=!1,ee.receiveShadow=!1,ee.renderOrder=3;let xe=["smoke","highSmoke"].includes(T)?Je:Xe;at(Array.from({length:41},(rt,ot)=>{let Ot=he(-1+ot/20,0);return Ot[1]-=.04,Ot}),.045,Je,z);for(let rt of[0,1])at(Array.from({length:41},(ot,Ot)=>he(-1+Ot/20,rt)),rt===0?.017:.009,xe,z);for(let rt of[-1,1]){at(Array.from({length:17},(Zt,ft)=>he(rt,ft/16)),.011,xe,z);let ot=he(rt,0);Fe(.26,.12,.23,.025,Je,ot[0],ot[1]-.06,ot[2],z),at([[.99,1.44,rt*1.12],[1.18,1.44,rt*1.02],ot],.032,xe,z);let Ot=g(new it(.013,.013,.018,6),Xe,ot[0]+.04,ot[1]+.014,ot[2],z)}let We=new _n({color:"#ddf4ff",transparent:!0,opacity:.2,depthWrite:!1});for(let rt of[-.77,-.69]){let ot=Array.from({length:13},(Zt,ft)=>{let nt=he(rt,.18+ft*.058);return nt[0]+=.004,nt}),Ot=at(ot,.003,We,z);Ot.castShadow=!1,Ot.receiveShadow=!1,Ot.renderOrder=4}}for(let T of Object.values(De.windshield))T.userData.mountRearX=ds([T],T).min.x;let sn=new Ve;for(let T of i.children.slice())T.userData.groundWheel||sn.add(T);i.add(sn);let Lt=s("#b8c7d6",.72,.27),bt=new Ve,Jn=[];i.add(bt);for(let T of[-1.72,1.72])for(let A of[-1,1]){let G=new Ve;G.position.set(T,.52,A*1.12),bt.add(G);let ne=Array.from({length:193},(ct,ee)=>{let xe=ee/192,We=xe*Math.PI*14;return new w(Math.cos(We)*.071,.055+xe*.36,Math.sin(We)*.071)}),z=g(new It(new Rt(ne),192,.014,10,!1),Lt,0,0,0,G);g(new it(.039,.039,.23,24),Je,0,.14,0,G);let he=g(new it(.018,.018,.28,20),Xe,0,.34,0,G),$=new Ve;$.position.y=.47,G.add($);for(let[ct,ee]of[[G,.04],[$,-.015]])g(new it(.095,.095,.026,32),Xe,0,ee,0,ct),g(new it(.068,.068,.018,24),Je,0,ee+.02,0,ct);g(new st(.14,.075,.18),Je,0,.025,A*.035,G),g(new st(.16,.075,.22),Je,0,0,-A*.075,$);let ae=new w(T,.56,A*1.12),ve=new w(T,.81,A*1.43),pt=ve.clone().sub(ae);g(new it(.026,.026,pt.length(),16),Je,...ae.clone().add(ve).multiplyScalar(.5).toArray(),bt).quaternion.setFromUnitVectors(new w(0,1,0),pt.normalize()),Jn.push({coil:z,rod:he,upper:$})}De.brakes={};for(let T of["stock","red","gold","ceramic"]){let A=new Ve;i.add(A),De.brakes[T]=A;for(let{wheelGroup:G,sign:ne}of H){let z=vu(T);z.position.z=ne*.165,ne<0&&(z.rotation.y=Math.PI),G.add(z),A.userData.brakeAssemblies??=[],A.userData.brakeAssemblies.push(z)}}De.nitrous={};let pr=document.createElement("canvas");pr.width=512,pr.height=256;let An=pr.getContext("2d");An.fillStyle="#101923",An.fillRect(0,0,512,256),An.strokeStyle="#e8e1cc",An.lineWidth=8,An.strokeRect(10,10,492,236),An.fillStyle="#f5f2e8",An.textAlign="center",An.font="italic bold 106px Arial",An.fillText("N\u2082O",256,117),An.font="bold 24px Arial",An.fillText("NITROUS OXIDE",256,159),An.fillStyle="#d9b36b",An.font="bold 18px Arial",An.fillText("RACING SYSTEM \xB7 2.5 LB",256,195);for(let T=0;T<42;T++)An.fillRect(165+T*4,212,T%3+1,17);let ui=new jt(pr);ui.colorSpace=yt,ui.anisotropy=8;let qn=document.createElement("canvas");qn.width=qn.height=128;let en=qn.getContext("2d");en.fillStyle="#eee9dc",en.fillRect(0,0,128,128),en.translate(64,64),en.strokeStyle="#17202a";for(let T=0;T<=20;T++){let A=-Math.PI*.8+T*Math.PI*1.6/20;en.lineWidth=T%5?2:4,en.beginPath(),en.moveTo(Math.sin(A)*43,-Math.cos(A)*43),en.lineTo(Math.sin(A)*(T%5?49:53),-Math.cos(A)*(T%5?49:53)),en.stroke()}en.fillStyle="#293541",en.textAlign="center",en.font="bold 14px Arial",en.fillText("PSI",0,30),en.strokeStyle="#c92737",en.lineWidth=4,en.beginPath(),en.moveTo(-9,12),en.lineTo(26,-31),en.stroke(),en.fillStyle="#25313a",en.beginPath(),en.arc(0,0,6,0,Math.PI*2),en.fill();let di=new jt(qn);di.colorSpace=yt;for(let T of["blue","twin","triple"]){let A=new Ve;A.name="nitrous-"+T,i.add(A),De.nitrous[T]=A;let G=s(n.item("nitrous",T).color,.65,.27),ne=T==="triple"?3:T==="twin"?2:1,z=1.49,he=-1.3,$=.37,ae=s("#b4924f",.8,.3),ve=s("#a5b2bd",.85,.24),pt=s("#1b2028",.08,.85),xt=s("#ab2635",.35,.4);for(let ct of[-1.52,-1.13]){Fe(.095,.05,ne*$+.04,.015,u,ct,1.29,0,A);for(let ee of[-1,1]){let xe=ee*(ne*$/2-.02);g(new it(.024,.024,.023,6),ve,ct,1.327,xe,A)}}for(let ct=0;ct<ne;ct++){let ee=(ct-(ne-1)/2)*$,xe=[[0,-.4],[.075,-.395],[.12,-.37],[.144,-.32],[.145,-.26],[.145,.2],[.14,.25],[.12,.29],[.085,.32],[.045,.34],[.041,.385],[0,.385]].map(([tn,In])=>new Me(tn,In)),We=g(new or(xe,40),G,he,z,ee,A);We.rotation.z=-Math.PI/2;for(let tn of[-1.52,-1.13]){Fe(.11,.095,.27,.025,pt,tn,1.35,ee,A);let In=g(new Vt(.152,.013,8,40),ve,tn,z,ee,A);In.rotation.y=Math.PI/2,Fe(.08,.025,.055,.008,ve,tn,z+.155,ee,A),g(new it(.013,.013,.018,6),u,tn,z+.179,ee,A)}let rt=[],ot=[],Ot=[];for(let tn=0;tn<2;tn++)for(let In=0;In<=16;In++){let bi=-.91+In*1.82/16;if(rt.push(he+(tn?.12:-.12),z+Math.cos(bi)*.147,ee+Math.sin(bi)*.147),ot.push(tn,In/16),tn&&In){let Si=17+In;Ot.push(Si-18,Si-17,Si,Si-18,Si,Si-1)}}let Zt=new ut;Zt.setAttribute("position",new Ee(rt,3)),Zt.setAttribute("uv",new Ee(ot,2)),Zt.setIndex(Ot),Zt.computeVertexNormals();let ft=new Kt({map:ui,roughness:.55,metalness:.05,side:Gt});g(Zt,ft,0,0,0,A);let nt=g(new it(.046,.046,.055,24),ae,-.89,z,ee,A);nt.rotation.z=Math.PI/2,Fe(.075,.07,.065,.012,ae,-.845,z,ee,A),g(new it(.016,.016,.065,16),ve,-.845,z+.045,ee,A);let Et=g(new Vt(.052,.012,8,24),xt,-.845,z+.092,ee,A);Et.rotation.x=Math.PI/2;for(let tn of[0,Math.PI/3,Math.PI*2/3]){let In=Fe(.106,.014,.014,.004,xt,-.845,z+.092,ee,A);In.rotation.y=tn}let Wt=new Ve;Wt.position.set(-.84,z+.065,ee+.075),Wt.rotation.x=-Math.PI*.32,A.add(Wt);let Mn=g(new it(.057,.057,.03,32),ve,0,0,0,Wt);Mn.rotation.x=Math.PI/2;let Sn=g(new ni(.047,32),new _n({map:di}),0,0,.017,Wt),hn=g(new it(.024,.024,.055,6),ae,-.79,z,ee,A);hn.rotation.z=Math.PI/2,at([[-.76,z,ee],[-.7,z-.02,ee],[-.71,1.3,ee],[-.91,1.24,ee]],.014,pt,A);let Ti=g(new it(.021,.021,.055,12),ve,-.74,z,ee,A);Ti.rotation.z=Math.PI/2}Fe(.07,.07,ne*$,.015,ae,-.91,1.24,0,A),at([[-.91,1.24,0],[-.66,1.16,.12],[-.2,1.1,.39],[.46,1.11,.49]],.016,pt,A)}De.pedals={};for(let T of["classic","aluminium","formula"]){let A=ff(T);i.add(A),De.pedals[T]=A}De.seat={};for(let T of["red","carbon","emerald","ivory"]){let A=xu(T);A.rotation.y=Math.PI/2,A.position.set(-.8,1,0),i.add(A),De.seat[T]=A}let ia=df(M),pi=ef({paint:a,carbon:Ye,metal:Xe});i.add(pi.group);function Za(T){for(let{plate:ee,sign:xe}of Be){let We=T[xe>0?"frontBumper":"rearBumper"],rt={streetLow:.12,driftWide:.16,trackGT:.22,sport:.18}[We];ee.position.x=xe*(rt===void 0?["club","rally"].includes(We)?2.72:2.605:2.64+rt+.055),ee.scale.setScalar(rt===void 0?1:.72),ee.position.y=rt===void 0?1.01:1.3}let A=["formula","formulaPro","formulaElite"].includes(T.frontBumper);ia.set(A),D.forEach(ee=>ee.visible=!A),pi.group.visible=A||T.turbine==="formula",pi.engine.visible=T.turbine==="formula",Re(T);let G=n.glassTints[T.glassTint]||n.glassTints.original;for(let ee of Object.values(De.windshield)){let xe=ee.userData.originalTint;ee.userData.glass.color.set(G.opacity===null?xe.color:G.color),ee.userData.glass.opacity=G.opacity??xe.opacity,ee.userData.glass.iridescence=T.glassTint==="violet"?1:0,ee.userData.glass.iridescenceIOR=1.35,ee.userData.glass.iridescenceThicknessRange=[180,420],ee.userData.glass.roughness=T.glassTint==="black"?.2:.075}let ne=(n.wheelDiameters[T.wheelSize]||16)/16,z=(ne-1)*(.715/.86),he={standard:1,wide:1.25,ultra:1.45}[T.tyreWidth]||1;for(let{wheelGroup:ee,sign:xe,tyres:We}of H){ee.scale.set(.88/1.24*ne,.88/.86*ne,he/.95),ee.position.y=.715/.86*ne,ee.position.z=xe*(1.36+.25*(he-1));for(let[rt,ot]of Object.entries(We))for(let Ot of ot)Ot.visible=rt===(T.tyres||"standard")}let $=z+({standard:0,raised:.2,comfort:.12,high:.38,rally:.48,extreme:.6}[T.suspension]||0);for(let[ee,xe]of Object.entries(De))if(ee!=="brakes")for(let We of Object.values(xe))We.parent===i&&(We.userData.mountBaseY??=We.position.y,We.position.y=We.userData.mountBaseY+$);zn.forEach(ee=>ee.visible=!T.headlights||T.headlights==="classic");for(let[ee,xe]of Object.entries(pn))for(let We of xe)We.visible=T.fenders===ee,ee==="club"&&We.userData.shell.color.set(n.item("paint",T.paint).color);Lt.color.set(n.item("suspension",T.suspension).color),sn.position.y=$,pi.group.position.y=$-(["formula","aeroPrototype"].includes(T.chassis)?.18:0),bt.visible=$>0,Jn.forEach(({coil:ee,rod:xe,upper:We})=>{ee.scale.y=1+$/.415,xe.scale.y=1+$/.28,xe.position.y=.34+$/2,We.position.y=.47+$});for(let[ee,xe]of Object.entries(De))for(let[We,rt]of Object.entries(xe))rt.visible=(ee==="pedals"?T.pedals||"classic":T[ee])===We;A&&Object.values(De.headlights).forEach(ee=>ee.visible=!1);for(let[ee,xe]of Object.entries(De.brakes))for(let We of xe.userData.brakeAssemblies||[])We.visible=(T.brakes||"stock")===ee;Object.entries(K).forEach(([ee,xe])=>xe.visible=ee===(T.steering||"classic")),Object.entries(At).forEach(([ee,xe])=>xe.visible=ee===(T.exhaust||"classic")),gt.visible=T.turbine==="boost",qe.visible=T.turbine!=="formula";let ae=["twin","twinBig"].includes(T.turbine),ve=T.turbine==="twinBig",pt=ve?.9:ae?.52:T.turbine==="boost"?.96:.9;qe.scale.set(pt/1.24,pt/.86,pt/.95),qe.position.set(_e,Oe+(ve?.06:ae?-.2:-.04),ae?ve?-.7:-.44:0),dt.visible=ae,dt.scale.copy(qe.scale),dt.position.set(_e,Oe+(ve?.06:-.2),ve?.7:.44);let xt=ds(T.turbine==="formula"?[pi.engine]:[qe,dt],sn);for(let ee of Object.values(De.spoiler))ee.userData.fitTurbines(xt);let ct=T.badges||[];if(E.forEach(ee=>ee.visible=!ct.length&&(!T.vinyl||T.vinyl==="none")),Q.forEach(ee=>ee.userData.plane.visible=!ct.length&&(!T.vinyl||T.vinyl==="none")),re.forEach(({group:ee,mat:xe,back:We,n:rt})=>{let ot=ct[rt];ee.position.x=(rt-(ct.length-1)/2)*.82+.05,ee.visible=!!ot;let Ot=ot+":"+(T.prizeTotal||0);if(!ot||xe.userData.badge===Ot)return;let Zt=new Yt,ft=.65/512,nt=(Et,Wt)=>[(Et-256)*ft,(256-Wt)*ft];if(ot==="millionaire"||ot==="day-hero")Zt.absarc(0,0,204*ft,0,Math.PI*2,!1);else if(ot==="rating-top10"){for(let Et=0;Et<6;Et++){let Wt=Et*Math.PI/3-Math.PI/2,Mn=nt(256+Math.cos(Wt)*215,256+Math.sin(Wt)*215);Et?Zt.lineTo(...Mn):Zt.moveTo(...Mn)}Zt.closePath()}else Zt.moveTo(...nt(80,88)),Zt.quadraticCurveTo(...nt(256,0),...nt(432,88)),Zt.lineTo(...nt(420,296)),Zt.quadraticCurveTo(...nt(390,400),...nt(256,465)),Zt.quadraticCurveTo(...nt(122,400),...nt(92,296)),Zt.closePath();We.geometry.dispose(),We.geometry=new qt(Zt,{depth:.035,bevelEnabled:!0,bevelSegments:3,steps:1,bevelSize:.014,bevelThickness:.012,curveSegments:24}),xe.map?.dispose(),xe.map=new jt(n.badgeCanvas(ot,T)),xe.map.colorSpace=yt,xe.map.anisotropy=16,xe.emissive.set("#ffffff"),xe.emissiveMap=xe.map,xe.emissiveIntensity=.35,xe.userData.badge=Ot,xe.needsUpdate=!0}),a.color.set(n.item("paint",T.paint).color),o.color.copy(a.color).multiplyScalar(.45),h.color.set(n.wheelPaintColor(T)),k!==T.wheels){for(let ee of C)ee.removeFromParent(),ee.geometry.dispose();C.length=0;for(let{wheelGroup:ee,sign:xe}of H)for(let We of[1,-1])for(let rt of n.wheelDesign(T.wheels)){let ot={bronzeSix:.029,deepFive:.048,muscleFive:.06,triBlade:.105,turbofan:.037,fiveSpoke:.049,legend:.034,splitY:.024,concaveTen:.026,rallyMulti:.02,crossMesh:.014,copper:.015,splitStar:.022,splitSix:.025,forged:.025}[T.wheels]||.02,Ot=[],Zt=[];rt.forEach(([Wt,Mn],Sn)=>{let hn=rt[Math.max(0,Sn-1)],Ti=rt[Math.min(rt.length-1,Sn+1)],tn=Ti[0]-hn[0],In=Ti[1]-hn[1],bi=Math.hypot(tn,In)||1,Si=ot*(.65+.35*Sn/(rt.length-1));Ot.push([Wt-In/bi*Si,Mn+tn/bi*Si]),Zt.push([Wt+In/bi*Si,Mn-tn/bi*Si])});let ft=new Yt;[...Ot,...Zt.reverse()].forEach(([Wt,Mn],Sn)=>Sn?ft.lineTo(Wt,Mn):ft.moveTo(Wt,Mn)),ft.closePath();let nt=new qt(ft,{depth:.035,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2,steps:1}),Et=nt.attributes.position;for(let Wt=0;Wt<Et.count;Wt++){let Mn=Math.hypot(Et.getX(Wt),Et.getY(Wt)),Sn=(T.wheels==="deepFive"?.095:T.wheels==="concaveTen"?.075:.025)*(1-Math.min(1,Mn/.51));Et.setZ(Wt,xe*We*((We===1?.255:.235)-Sn+Et.getZ(Wt)))}Et.needsUpdate=!0,nt.computeVertexNormals(),C.push(g(nt,h,0,0,0,ee))}k=T.wheels}c.color.set(n.item("trim",T.trim).color),c.roughness=["brushedSteel","gunmetal","satinNickel"].includes(T.trim)?.48:["cobalt","anodizedRed","champagne"].includes(T.trim)?.3:.135,c.metalness=.95,d.userData.style!==T.upholstery&&(d.map?.dispose(),d.map=new jt(n.upholsteryCanvas(T.upholstery)),d.map.colorSpace=yt,d.map.wrapS=d.map.wrapT=Tn,d.map.repeat.set(12,2),d.color.set("#ffffff"),d.roughness=["alcantara","blueSuede","greenSuede"].includes(T.upholstery)?.95:T.upholstery==="carbonWeave"?.28:.38,d.userData.style=T.upholstery,d.needsUpdate=!0),n.chipPalette(T.chips).forEach((ee,xe)=>{et[xe].color.set(ee),et[xe].roughness=T.chips==="ceramic"?.25:.55}),mt.color.set(n.chipEdgeColor(T.chips)),Ge.forEach(ee=>{ee.visible=!0,ee.material.color.set(T.chips==="tournament"?["#c6414f","#e1bc3e","#5b9c69","#4c73c5"][ee.userData.edgeIndex%4]:n.chipEdgeColor(T.chips))}),Pe.forEach(({mat:ee,n:xe})=>{ee.userData.style!==T.chips&&(ee.map?.dispose(),ee.map=new jt(n.chipCanvas(T.chips,xe)),ee.map.colorSpace=yt,ee.map.anisotropy=8,ee.userData.style=T.chips,ee.needsUpdate=!0)}),ge.forEach((ee,xe)=>{ee.userData.style!==T.cards&&(ee.map?.dispose(),ee.map=new jt(n.cardCanvas(T.cards,xe)),ee.map.colorSpace=yt,ee.map.anisotropy=16,ee.userData.style=T.cards,ee.needsUpdate=!0)}),C.forEach(ee=>ee.visible=!0),S.forEach(ee=>ee.visible=!0),p.color.set(n.item("light",T.light).color),p.emissive.copy(p.color),v.color.copy(p.color).multiplyScalar(.075),v.emissive.copy(p.color),v.emissiveIntensity=.045,pe.userData.number!==T.number+T.region&&(pe.map?.dispose(),pe.map=new jt(n.plateCanvas(T)),pe.userData.number=T.number+T.region,pe.needsUpdate=!0)}let ps=new St({color:p.color.clone(),emissive:p.color.clone(),emissiveIntensity:.65,roughness:.5}),fr=new Ve;sn.add(fr);for(let T of[-1,1]){Fe(2.62,.09,.12,.025,u,-.03,.47,T*.76,fr);let A=g(new st(2.48,.018,.075),ps,-.03,.417,T*.76,fr);for(let G of[-1.13,1.06])Fe(.12,.16,.18,.018,u,G,.53,T*.76,fr)}let Bt=new ns(p.color,.45,2,2);Bt.position.set(-1.9,2,.48),sn.add(Bt);let $n=new Ve;i.add($n);let Un=s("#161d22",.34,.56),qi=s("#917252",.05,.86),Br=new Yt;[[-2.55,-.72],[-1.55,-1.03],[.25,-1.1],[.8,-.67],[1.42,-.24],[2.38,-.17],[2.38,.17],[1.42,.24],[.8,.67],[.25,1.1],[-1.55,1.03],[-2.55,.72]].forEach(([T,A],G)=>G?Br.lineTo(T,A):Br.moveTo(T,A)),Br.closePath();let ra=g(new qt(Br,{depth:.055,bevelEnabled:!0,bevelThickness:.008,bevelSize:.012,bevelSegments:2}),Un,0,.48,0,$n);ra.rotation.x=Math.PI/2,Fe(3.85,.035,.24,.025,qi,-.08,.395,0,$n);for(let T of[-1.65,-.8,.15,1.2])for(let A of[-.075,.075]){let G=g(new it(.018,.018,.008,12),Xe,T,.373,A,$n)}for(let T of[-1,1]){at([[-1.85,.4,T*.68],[-.8,.38,T*.79],[.3,.4,T*.82],[.8,.44,T*.51]],.025,Un,$n),at([[-1.85,.4,T*.33],[-.8,.37,T*.37],[.3,.4,T*.39],[.8,.44,T*.27]],.022,Un,$n);for(let A=0;A<3;A++){let G=Fe(.32,.11,.022,.008,Un,.25+A*.19,.44,T*(.98-A*.1),$n);G.rotation.y=T*-.24}}let cn=new Yt;cn.moveTo(-2.65,.78),cn.lineTo(-1.65,.44),cn.lineTo(-1.65,.36),cn.lineTo(-2.65,.53),cn.closePath();for(let T=-3;T<=3;T++)g(new qt(cn,{depth:.022,bevelEnabled:!1}),Un,0,0,T*.205,$n);let Li=g(new st(1.04,.035,1.4),Un,-2.15,.6,0,$n);Li.rotation.z=-.32;let Gn=new Ve;i.add(Gn);for(let T of[-1,1]){Fe(2.8,.4,.42,.12,a,-.16,.91,T*1.17,Gn),Fe(2.95,.075,.55,.035,Ye,-.12,.65,T*1.17,Gn),at([[-1.55,1.14,T*1.28],[-.2,1.17,T*1.35],[1.15,1.1,T*1.13]],.055,c,Gn),Fe(.1,.24,.27,.035,u,1.16,.94,T*1.18,Gn);for(let A=0;A<3;A++)Fe(.025,.19,.29,.008,c,.82-A*.16,1.1,T*1.39,Gn);at([[1.87,.65,T*.84],[2.18,.78,T*.74],[2.25,.84,0]],.06,c,Gn),Fe(.09,.48,.08,.025,Xe,-1.95,1.08,T*.67,Gn)}Fe(.48,.08,1.98,.035,Ye,-1.96,1.35,0,Gn),at([[-2.17,1.4,-.97],[-2.17,1.4,.97]],.025,c,Gn);let fn=new Ve;i.add(fn);let Qn=s("#e9bd68",.72,.25);for(let T of[-1,1]){g(new kt(1,32,20),Ye,-.55,1.01,T*.88,fn).scale.set(1.15,.28,.34);let G=Fe(.12,.32,.45,.07,u,.42,1.04,T*.89,fn);for(let ne=0;ne<5;ne++)Fe(.23,.025,.35,.01,Je,-.4-ne*.16,1.27,T*.88,fn);at([[-1.62,.72,T*.95],[-.8,.69,T*1.22],[.35,.72,T*1.12],[.65,.79,T*.89]],.025,Qn,fn);for(let ne=0;ne<3;ne++){let z=Fe(.55,.035,.35,.02,Ye,1.58+ne*.17,.55+ne*.12,T*(.82+ne*.12),fn);z.rotation.z=-.2}}let Rn=new Yt;Rn.moveTo(-1.9,1.2),Rn.lineTo(-1.6,1.92),Rn.lineTo(-.82,1.6),Rn.lineTo(-.6,1.23),Rn.closePath();let Ka=g(new qt(Rn,{depth:.045,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2,steps:1}),Ye,0,0,-.022,fn);at([[-1.9,1.2,0],[-1.6,1.92,0],[-.82,1.6,0]],.018,Qn,fn);let ms=s("#597480",.35,.13);ms.transparent=!0,ms.opacity=.42,ms.side=Gt,g(new kt(1,48,24,0,Math.PI*2,0,Math.PI/2),ms,-.3,1.42,0,fn).scale.set(1.25,.52,.46);for(let T of[-1,1])at([[-1.48,1.43,T*.12],[-1,1.68,T*.39],[-.25,1.94,T*.33],[.6,1.64,T*.28],[.93,1.43,T*.12]],.025,Ye,fn);let vf=Qp(i,[$n,...Object.values(De.windshield),...Object.values(De.mirrors),...re.map(T=>T.group),fr,...Object.values(De.pedals),fn,Pt,qe,dt,bt,...Object.values(De.seat)]),yf=Za;function Mu(T){yf(T),Gn.visible=T.chassis==="club",Gn.position.y=sn.position.y,fn.visible=T.chassis==="aeroPrototype",fn.position.y=sn.position.y;let A=["formula","aeroPrototype"].includes(T.chassis),G=A?1.13:1;vf.set(A);let ne=ds([Pt],i);for(let z of Object.values(De.windshield))z.scale.z=A?.72:1,z.position.x=$p(ne.max.x,z.userData.mountRearX),z.position.y=A?-.135:0;for(let{group:z,sign:he}of tt)z.position.z=A?he*1.19*(Pl(.64)-1):0,z.position.y=A?-.122:0;q.visible=!A,$n.visible=A,$n.position.y=sn.position.y;for(let{group:z}of re)z.position.z=z.userData.side*(A?1.365*Pl(z.position.x)+.045:T.chassis==="club"?1.44:1.39);fr.scale.z=A?.65:1,ps.color.copy(p.color),ps.emissive.copy(p.color);for(let z of[...Nt,...Ae])z.visible=!A;for(let z of Object.values(De.pedals))z.position.x=A?-.65:0,z.position.y=sn.position.y-.06;i.scale.x=1.24*G;for(let{wheelGroup:z}of H)z.scale.x/=G;Bt.color.copy(p.color)}return Mu(e),{car:i,update:Mu,measureClearance(){let T=ds([Pt],i),A=Object.values(De.windshield).find(G=>G.visible);return A?ds([A],i).min.x-T.max.x:null}}}window.pokerCreateGarage3D=function(r,e,t={}){let n=t.parking&&window.PokerGarage.adminTransport(e.transport),i=window.PokerGarage.adminTransport(e.transport)&&matchMedia("(max-width: 768px), (pointer: coarse)").matches,s=t.snapshotOnly&&t.notification,a=s?512:i?1024:2048,o;try{o=new xi({alpha:!0,antialias:!0,powerPreference:"low-power"})}catch{return r.textContent="3D-\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u043D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435",null}o.setPixelRatio(t.snapshotOnly?1:Math.min(window.devicePixelRatio||1,2)),o.outputColorSpace=yt,o.toneMapping=vi,o.toneMappingExposure=t.parking&&!["bicycle","scooter","hoverboard"].includes(e.transport)?.88:1.05,o.shadowMap.enabled=!0,o.shadowMap.type=Xs,r.appendChild(o.domElement),o.domElement.setAttribute("aria-label",e.transport==="bicycle"?"\u041E\u0431\u044A\u0451\u043C\u043D\u044B\u0439 \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434: \u043F\u043E\u0442\u044F\u043D\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C":"\u041E\u0431\u044A\u0451\u043C\u043D\u0430\u044F \u043C\u0430\u0448\u0438\u043D\u0430: \u043F\u043E\u0442\u044F\u043D\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C"),o.domElement.setAttribute("role","img");let c=new Hn,l=new an(t.snapshotOnly?25:35,1,.1,60);l.zoom=t.previewScale||1,c.add(new li("#c6d9ef","#44311e",1.25));for(let[S,H,k,E,D]of[["#fff0d0",4,1,6,5],["#9dcfff",2,-4,3,-3],["#ffffff",1.5,0,5,-4]]){let W=new Xn(S,H);W.position.set(k,E,D),n&&(k===-4&&W.position.set(-5,5,1),W.intensity*=k===1?.78:.36),W.castShadow=S==="#fff0d0",W.shadow.bias=-2e-4,W.shadow.normalBias=.025,W.shadow.mapSize.set(a,a),W.shadow.camera.left=-5,W.shadow.camera.right=5,W.shadow.camera.top=5,W.shadow.camera.bottom=-5,c.add(W)}let h=new Hn;h.background=new Ke(t.roster||t.parking?"#171619":"#48505b");for(let[S,H,k,E,D,W]of[[0,5,0,7,.1,2],[4,2,0,.1,3,1.3],[-4,3,-2,.1,2,5],[0,2,-5,6,1,.1],[0,1.5,5,6,.35,.1]]){let V=new Qe(new st(E,D,W),new _n({color:"#ffffff"}));(t.roster||t.parking)&&(V.material.color.setRGB(6.5,6.1,5.6),n&&V.material.color.multiplyScalar(.52),H===5?V.scale.z=.45:V.scale.y=.48),V.position.set(S,H,k),h.add(V)}if(t.parking&&!["bicycle","scooter","hoverboard"].includes(e.transport))for(let[S,H,k,E,D,W,V,ce,Q]of[[-4,-1.25,2.7,5,.24,.14,4.2,3.8,3.2],[0,-2,4,10,1.15,.1,.48,.38,.31],[4,-1,-3,.12,.32,6,3,3.5,4],[-3,1.3,4,.32,4,.12,2.4,2.2,2],[0,4,2,9,.1,.26,3.4,3.6,4]]){let re=new Qe(new st(E,D,W),new _n({color:new Ke(V,ce,Q)}));re.position.set(S,H,k),h.add(re)}let u=new Dr(o),d=u.fromScene(h,.05,.1,100,{size:s?64:i?t.parking?128:64:256});c.environment=d.texture,c.environmentIntensity=1.5,h.traverse(S=>{S.geometry?.dispose(),S.material?.dispose()}),u.dispose();let p=new Qe(new $t(30,30),new Qr({opacity:t.parking?.56:.34}));p.rotation.x=-Math.PI/2,p.receiveShadow=!0,c.add(p);let v=Y0(c,e),g=new ti({transparent:!0,depthWrite:!1,side:Gt,toneMapped:!1,uniforms:{color:{value:new Ke(window.PokerGarage.item("light",e.light).color)},strength:{value:1}},vertexShader:"varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;uniform vec3 color;uniform float strength;void main(){float d=p.x*p.x+p.y*p.y;float halo=exp(-d*3.5);float core=exp(-d*11.);float a=(halo*.42+core*.20)*strength;gl_FragColor=vec4(color,a);}"}),f=new Qe(new $t(7.2,3.8),g);f.rotation.x=-Math.PI/2,f.position.y=.014,f.renderOrder=1,c.add(f);let m=[];for(let S of[-1.15,1.15])for(let H of[-.68,.68]){let k=new ts(g.uniforms.color.value,3.5,3.4,Math.PI*.42,.9,1.5);k.position.set(S,.36,H),k.target.position.set(S,0,H),c.add(k,k.target),m.push(k)}["bicycle","scooter","hoverboard"].includes(e.transport)&&(f.visible=!1,m.forEach(S=>S.visible=!1));let y=r.closest(".player-hall__room");t.night??=y?.dataset.theme==="midnight";function _(S){t.night=!!S;for(let k of c.children)k.isHemisphereLight&&(k.intensity=S?.26:t.parking?.55:t.roster?.82:1.25),k.isDirectionalLight&&(k.userData.dayIntensity??=k.intensity,k.intensity=k.userData.dayIntensity*(S?.13:t.roster?.68:1));c.environmentIntensity=S?.24:t.parking?1.12:1.5;let H=(t.neon??window.pokerGarageNeonBrightness?.()??1.5)*(t.parking&&!S?.15:1);g.uniforms.strength.value=(S?2.1:.95)*H,m.forEach(k=>{k.intensity=3.5*H*(S?1.6:1)}),t.snapshotOnly||R?.request()}let x=S=>{y&&(t.neon=window.pokerGarageNeonBrightness?.()??1.5,_(y.dataset.theme==="midnight"))};window.addEventListener("poker-garage-lighting",x);let M=null;function b(){if(!M){M=new wn,v.car.updateWorldMatrix(!0,!0);let V=ce=>{if(ce.visible){ce.geometry&&(ce.geometry.computeBoundingBox(),M.union(ce.geometry.boundingBox.clone().applyMatrix4(ce.matrixWorld)));for(let Q of ce.children)V(Q)}};V(v.car)}let S=M.getCenter(new w),H=new w(Math.sin(t.yaw)*Math.cos(t.pitch),Math.sin(t.pitch),Math.cos(t.yaw)*Math.cos(t.pitch)),k=new w(Math.cos(t.yaw),0,-Math.sin(t.yaw)),E=new w().crossVectors(H,k),D=Math.tan(l.fov*Math.PI/360),W=0;for(let V of[M.min.x,M.max.x])for(let ce of[M.min.y,M.max.y])for(let Q of[M.min.z,M.max.z]){let re=new w(V,ce,Q).sub(S);W=Math.max(W,Math.abs(re.dot(k))/(D*l.aspect)+re.dot(H),Math.abs(re.dot(E))/D+re.dot(H))}if(t.parking){let V={"bmw-e60":4.81,"mustang-gt500":4.85,bicycle:1.85,scooter:1.52,hoverboard:1.24},ce=M.getSize(new w),Q=Math.max(ce.x,ce.z)/(V[e.transport]||3.1);S.y=M.min.y+.7*Q,l.position.copy(S).addScaledVector(H,10.5*Q),l.lookAt(S);return}W=Math.max(W*1.1,["bicycle","scooter","hoverboard"].includes(e.transport)?t.snapshotOnly?6.8:5.2:t.snapshotOnly?P?15:13:P?10.4:9),l.position.copy(S).addScaledVector(H,W),l.lookAt(S)}let P=["formula","formulaPro","formulaElite"].includes(e.frontBumper),O=S=>{P=["formula","formulaPro","formulaElite"].includes(S.frontBumper),v.update(S),M=null,g.uniforms.color.value.set(window.PokerGarage.item("light",S.light).color),m.forEach(H=>{H.color.copy(g.uniforms.color.value),H.position.y=.36+({standard:0,raised:.2,comfort:.12,high:.38,rally:.48,extreme:.6}[S.suspension]||0)*.86}),t.snapshotOnly||R?.request()};t.yaw??=.9,t.pitch??=.25,t.manual??=!0;let N=!1,B=null,R=null,L=()=>{let S=r.clientWidth,H=r.clientHeight;S&&H?(o.setSize(S,H,!1),l.aspect=S/H,l.updateProjectionMatrix(),t.snapshotOnly||R?.request()):r.isConnected||Le()},q=new ResizeObserver(L);q.observe(r),L();let X=new gi(1,1,{type:Lr,depthBuffer:!0});X.samples=s?0:i?2:4;let te=new Hn,oe=new hr(-1,1,1,-1,0,1),J=new ti({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!0,uniforms:{source:{value:X.texture},stepSize:{value:new Me}},vertexShader:"varying vec2 uvPass;void main(){uvPass=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform vec2 stepSize;varying vec2 uvPass;
 void main(){vec4 base=texture2D(source,uvPass);vec3 glow=vec3(0.);for(int i=0;i<12;i++){float a=float(i)*6.2831853/12.;vec2 off=vec2(cos(a),sin(a))*stepSize;glow+=max(texture2D(source,uvPass+off).rgb-vec3(1.1),vec3(0.));}glow/=12.;gl_FragColor=vec4(base.rgb+glow*.24,max(base.a,min(.65,max(glow.r,max(glow.g,glow.b))*.12)));
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),ue=new Qe(new $t(2,2),J);te.add(ue);function Ne(){let S=o.getDrawingBufferSize(new Me);(X.width!==S.x||X.height!==S.y)&&X.setSize(S.x,S.y),J.uniforms.stepSize.value.set(3/S.x,3/S.y),o.setRenderTarget(X),o.render(c,l),o.setRenderTarget(null),o.render(te,oe)}let He=S=>{S.button&&S.button!==0||(t.manual=!0,B={id:S.pointerId,x:S.clientX,y:S.clientY},r.setPointerCapture(S.pointerId),S.preventDefault())},Se=S=>{!B||B.id!==S.pointerId||(t.yaw-=(S.clientX-B.x)*.011,t.pitch=gf(t.pitch+(S.clientY-B.y)*.009,-.24,1.35),B.x=S.clientX,B.y=S.clientY,R.request(),S.preventDefault())},ke=S=>{B&&B.id===S.pointerId&&(B=null,r.hasPointerCapture(S.pointerId)&&r.releasePointerCapture(S.pointerId))},Re=S=>{let H={ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowUp:[0,.09],ArrowDown:[0,-.09]};H[S.key]&&(t.manual=!0,t.yaw+=H[S.key][0],t.pitch=gf(t.pitch+H[S.key][1],-.24,1.35),R.request(),S.preventDefault())};r.addEventListener("keydown",Re),r.addEventListener("pointerdown",He),r.addEventListener("pointermove",Se),r.addEventListener("pointerup",ke),r.addEventListener("pointercancel",ke),r.addEventListener("lostpointercapture",ke);function Le(){N||(N=!0,window.removeEventListener("poker-garage-lighting",x),R?.dispose(),C.disconnect(),Ie?.removeEventListener("close",Le),q.disconnect(),r.removeEventListener("keydown",Re),r.removeEventListener("pointerdown",He),r.removeEventListener("pointermove",Se),r.removeEventListener("pointerup",ke),r.removeEventListener("pointercancel",ke),r.removeEventListener("lostpointercapture",ke),Jp(c),d.dispose(),X.dispose(),J.dispose(),ue.geometry.dispose(),o.dispose(),o.forceContextLoss(),o.domElement.remove())}let Ie=r.closest("dialog");Ie?.addEventListener("close",Le);function Y(S){if(N)return;if(!r.isConnected||Ie&&!Ie.open){Le();return}l.zoom=(t.previewScale||1)*(t.zoom||1),l.updateProjectionMatrix();let H=r.getBoundingClientRect();H.bottom>0&&H.top<innerHeight&&H.right>0&&H.left<innerWidth&&(v.animate?.(S),b(),Ne(),r.dataset.yaw=t.yaw.toFixed(4),r.dataset.pitch=t.pitch.toFixed(4),r.dataset.manual=String(t.manual))}let ze=!0,C=new IntersectionObserver(S=>{ze=S.some(H=>H.isIntersecting),ze&&!t.snapshotOnly&&R?.request()});return C.observe(r),R=Kp({render:Y,active:()=>!!v.animate&&!t.snapshotOnly&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&!N&&r.isConnected&&ze&&(!Ie||Ie.open)}),_(t.night),t.snapshotOnly||R.request(),{update:O,setNight:_,dispose:Le,state:t,invalidate:()=>R.request(),measureClearance:()=>v.measureClearance(),snapshot(){b(),Ne();let S=document.createElement("canvas");return S.width=o.domElement.width,S.height=o.domElement.height,S.getContext("2d").drawImage(o.domElement,0,0),S}}};})();
/*! Bundled license information:

three/build/three.core.min.js:
three/build/three.module.min.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
