(()=>{var ld=0,Ac=1,cd=2;var Cc=1,Xs=2,Vi=3,Rr=0,li=1,zt=2,Ir=0,za=1,Ga=2,Rc=3,Ic=4,hd=5,js=100,ud=101,dd=102,pd=103,fd=104,md=200,gd=201,vd=202,yd=203,_d=204,xd=205,Md=206,Td=207,bd=208,Sd=209,wd=210,Ed=211,Ad=212,Cd=213,Rd=214,rl=0,sl=1,al=2,ka=3,ol=4,ll=5,cl=6,hl=7,Id=0,Pd=1,Ld=2,dr=0,Dd=1,Nd=2,Ud=3,mi=4,Bd=5,Od=6,Fd=7,pc="attached",zd="detached",Pc=300,qs=301,ns=302,ul=303,dl=304,Va=306,Mn=1e3,Mr=1001,Is=1002,si=1003,pl=1004;var is=1005;var Bn=1006,Ys=1007;var ni=1008;var Hi=1009,Lc=1010,Dc=1011,Zs=1012,fl=1013,rs=1014,gi=1015,Pr=1016,ml=1017,gl=1018,Ks=1020,Nc=35902,Uc=35899,Gd=1021,kd=1022,vi=1023,Ha=1026,Wa=1027,vl=1028,yl=1029,Vd=1030,Bc=1031;var Oc=1033,_l=33776,xl=33777,Ml=33778,Tl=33779,Fc=35840,zc=35841,Gc=35842,kc=35843,Vc=36196,Hc=37492,Wc=37496,Xc=37808,jc=37809,qc=37810,Yc=37811,Zc=37812,Kc=37813,Jc=37814,$c=37815,Qc=37816,eh=37817,th=37818,nh=37819,ih=37820,rh=37821,sh=36492,ah=36494,oh=36495,lh=36283,ch=36284,hh=36285,uh=36286;var kr=2300,Vr=2301,Co=2302,fc=2400,mc=2401,gc=2402;var dh=0,Xa=1,Js=2;var $s=3201;var Hd=0,Wd=1,ss="",yt="srgb",On="srgb-linear",va="linear",nn="srgb";var Gr=7680;var Xd=512,jd=513,qd=514,ph=515,Yd=516,Zd=517,Kd=518,Jd=519,Ro=35044;var fh="300 es",rr=2e3,ya=2001;var sr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xu=1234567,Cs=Math.PI/180,Hr=180/Math.PI;function pi(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(zn[255&r]+zn[r>>8&255]+zn[r>>16&255]+zn[r>>24&255]+"-"+zn[255&e]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[63&t|128]+zn[t>>8&255]+"-"+zn[t>>16&255]+zn[t>>24&255]+zn[255&n]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]).toLowerCase()}function Bt(r,e,t){return Math.max(e,Math.min(t,r))}function vc(r,e){return(r%e+e)%e}function fa(r,e,t){return(1-t)*r+t*e}function Ei(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function tn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var mh={DEG2RAD:Cs,RAD2DEG:Hr,generateUUID:pi,clamp:Bt,euclideanModulo:vc,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:fa,damp:function(r,e,t,n){return fa(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs(vc(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(xu=r);let e=xu+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*Cs},radToDeg:function(r){return r*Hr},isPowerOfTwo:function(r){return!(r&r-1)&&r!==0},ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:function(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))},setQuaternionFromProperEuler:function(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),p=s((n-e)/2),v=a((n-e)/2);switch(i){case"XYX":r.set(o*h,c*u,c*d,o*l);break;case"YZY":r.set(c*d,o*h,c*u,o*l);break;case"ZXZ":r.set(c*u,c*d,o*h,o*l);break;case"XZX":r.set(o*h,c*v,c*p,o*l);break;case"YXY":r.set(c*p,o*h,c*v,o*l);break;case"ZYZ":r.set(c*v,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:tn,denormalize:Ei},be=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Bt(this.x,e.x,t.x),this.y=Bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Bt(this.x,e,t),this.y=Bt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],p=s[a+1],v=s[a+2],g=s[a+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=v,void(e[t+3]=g);if(u!==g||c!==d||l!==p||h!==v){let f=1-o,m=c*d+l*p+h*v+u*g,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let M=Math.sqrt(_),b=Math.atan2(M,m*y);f=Math.sin(f*b)/M,o=Math.sin(o*b)/M}let x=o*y;if(c=c*f+d*x,l=l*f+p*x,h=h*f+v*x,u=u*f+g*x,f===1-o){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[a],d=s[a+1],p=s[a+2],v=s[a+3];return e[t]=o*v+h*u+c*p-l*d,e[t+1]=c*v+h*d+l*u-o*p,e[t+2]=l*v+h*p+o*d-c*u,e[t+3]=h*v-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(s/2),d=c(n/2),p=c(i/2),v=c(s/2);switch(a){case"XYZ":this._x=d*h*u+l*p*v,this._y=l*p*u-d*h*v,this._z=l*h*v+d*p*u,this._w=l*h*u-d*p*v;break;case"YXZ":this._x=d*h*u+l*p*v,this._y=l*p*u-d*h*v,this._z=l*h*v-d*p*u,this._w=l*h*u+d*p*v;break;case"ZXY":this._x=d*h*u-l*p*v,this._y=l*p*u+d*h*v,this._z=l*h*v+d*p*u,this._w=l*h*u-d*p*v;break;case"ZYX":this._x=d*h*u-l*p*v,this._y=l*p*u+d*h*v,this._z=l*h*v-d*p*u,this._w=l*h*u+d*p*v;break;case"YZX":this._x=d*h*u+l*p*v,this._y=l*p*u+d*h*v,this._z=l*h*v-d*p*u,this._w=l*h*u-d*p*v;break;case"XZY":this._x=d*h*u-l*p*v,this._y=l*p*u-d*h*v,this._z=l*h*v+d*p*u,this._w=l*h*u+d*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-l)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Bt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-s*c,this._y=i*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-s*u,this.z=i+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Bt(this.x,e.x,t.x),this.y=Bt(this.y,e.y,t.y),this.z=Bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Bt(this.x,e,t),this.y=Bt(this.y,e,t),this.z=Bt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ul.copy(this).projectOnVector(e),this.sub(Ul)}reflect(e){return this.sub(Ul.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ul=new w,Mu=new Pn,Pt=class r{constructor(e,t,n,i,s,a,o,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l)}set(e,t,n,i,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],v=n[8],g=i[0],f=i[3],m=i[6],y=i[1],_=i[4],x=i[7],M=i[2],b=i[5],I=i[8];return s[0]=a*g+o*y+c*M,s[3]=a*f+o*_+c*b,s[6]=a*m+o*x+c*I,s[1]=l*g+h*y+u*M,s[4]=l*f+h*_+u*b,s[7]=l*m+h*x+u*I,s[2]=d*g+p*y+v*M,s[5]=d*f+p*_+v*b,s[8]=d*m+p*x+v*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+i*s*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*s,p=l*s-a*c,v=t*u+n*d+i*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/v;return e[0]=u*g,e[1]=(i*l-h*n)*g,e[2]=(o*n-i*a)*g,e[3]=d*g,e[4]=(h*t-i*c)*g,e[5]=(i*s-o*t)*g,e[6]=p*g,e[7]=(n*c-l*t)*g,e[8]=(a*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Bl.makeScale(e,t)),this}rotate(e){return this.premultiply(Bl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Bl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bl=new Pt;function gh(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Ps(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function $d(){let r=Ps("canvas");return r.style.display="block",r}var Tu={};function Ls(r){r in Tu||(Tu[r]=!0,console.warn(r))}function Qd(r,e,t){return new Promise(function(n,i){setTimeout(function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}},t)})}var bu=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Su=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yf(){let r={enabled:!0,workingColorSpace:On,spaces:{},convert:function(i,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===nn&&(i.r=ir(i.r),i.g=ir(i.g),i.b=ir(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===nn&&(i.r=Rs(i.r),i.g=Rs(i.g),i.b=Rs(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?va:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Ls("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Ls("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[On]:{primaries:e,whitePoint:n,transfer:va,toXYZ:bu,fromXYZ:Su,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:e,whitePoint:n,transfer:nn,toXYZ:bu,fromXYZ:Su,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),r}var Wt=yf();function ir(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function Rs(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var ms,Io=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ms===void 0&&(ms=Ps("canvas")),ms.width=e.width,ms.height=e.height;let i=ms.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ms}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ps("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*ir(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*ir(t[n]/255)):t[n]=ir(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_f=0,Ds=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=pi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Ol(i[a].image)):s.push(Ol(i[a]))}else s=Ol(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ol(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Io.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xf=0,Fl=new w,In=class r extends sr{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,c=1009,l=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=pi(),this.name="",this.source=new Ds(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fl).x}get height(){return this.source.getSize(Fl).y}get depth(){return this.source.getSize(Fl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mn:e.x=e.x-Math.floor(e.x);break;case Mr:e.x=e.x<0?0:1;break;case Is:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Mn:e.y=e.y-Math.floor(e.y);break;case Mr:e.y=e.y<0?0:1;break;case Is:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null,In.DEFAULT_MAPPING=Pc,In.DEFAULT_ANISOTROPY=1;var Zt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],v=c[9],g=c[2],f=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(v-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(v+f)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,x=(p+1)/2,M=(m+1)/2,b=(h+d)/4,I=(u+g)/4,B=(v+f)/4;return _>x&&_>M?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=b/n,s=I/n):x>M?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=b/i,s=B/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=I/s,i=B/s),this.set(n,i,s,t),this}let y=Math.sqrt((f-v)*(f-v)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(f-v)/y,this.y=(u-g)/y,this.z=(d-h)/y,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Bt(this.x,e.x,t.x),this.y=Bt(this.y,e.y,t.y),this.z=Bt(this.z,e.z,t.z),this.w=Bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Bt(this.x,e,t),this.y=Bt(this.y,e,t),this.z=Bt(this.z,e,t),this.w=Bt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Po=class extends sr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new In(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ds(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends Po{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_a=class extends In{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=si,this.minFilter=si,this.wrapR=Mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lo=class extends In{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=si,this.minFilter=si,this.wrapR=Mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sn=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,bi):bi.fromBufferAttribute(s,a),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ja.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ja.copy(n.boundingBox)),Ja.applyMatrix4(e.matrixWorld),this.union(Ja)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sa),$a.subVectors(this.max,sa),gs.subVectors(e.a,sa),vs.subVectors(e.b,sa),ys.subVectors(e.c,sa),mr.subVectors(vs,gs),gr.subVectors(ys,vs),Br.subVectors(gs,ys);let t=[0,-mr.z,mr.y,0,-gr.z,gr.y,0,-Br.z,Br.y,mr.z,0,-mr.x,gr.z,0,-gr.x,Br.z,0,-Br.x,-mr.y,mr.x,0,-gr.y,gr.x,0,-Br.y,Br.x,0];return!!zl(t,gs,vs,ys,$a)&&(t=[1,0,0,0,1,0,0,0,1],!!zl(t,gs,vs,ys,$a)&&(Qa.crossVectors(mr,gr),t=[Qa.x,Qa.y,Qa.z],zl(t,gs,vs,ys,$a)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(bi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yi=[new w,new w,new w,new w,new w,new w,new w,new w],bi=new w,Ja=new Sn,gs=new w,vs=new w,ys=new w,mr=new w,gr=new w,Br=new w,sa=new w,$a=new w,Qa=new w,Or=new w;function zl(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Or.fromArray(r,s);let o=i.x*Math.abs(Or.x)+i.y*Math.abs(Or.y)+i.z*Math.abs(Or.z),c=e.dot(Or),l=t.dot(Or),h=n.dot(Or);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Mf=new Sn,aa=new w,Gl=new w,Yn=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Mf.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;aa.subVectors(e,this.center);let t=aa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(aa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(aa.copy(e.center).add(Gl)),this.expandByPoint(aa.copy(e.center).sub(Gl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zi=new w,kl=new w,eo=new w,vr=new w,Vl=new w,to=new w,Hl=new w,Wr=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){kl.copy(e).add(t).multiplyScalar(.5),eo.copy(t).sub(e).normalize(),vr.copy(this.origin).sub(kl);let s=.5*e.distanceTo(t),a=-this.direction.dot(eo),o=vr.dot(this.direction),c=-vr.dot(eo),l=vr.lengthSq(),h=Math.abs(1-a*a),u,d,p,v;if(h>0)if(u=a*c-o,d=a*o-c,v=s*h,u>=0)if(d>=-v)if(d<=v){let g=1/h;u*=g,d*=g,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-v?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l):d<=v?(u=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(kl).addScaledVector(eo,d),p}intersectSphere(e,t){Zi.subVectors(e.center,this.origin);let n=Zi.dot(this.direction),i=Zi.dot(Zi)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>i?null:((o>n||n!=n)&&(n=o),(c<i||i!=i)&&(i=c),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,n,i,s){Vl.subVectors(t,e),to.subVectors(n,e),Hl.crossVectors(Vl,to);let a,o=this.direction.dot(Hl);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}vr.subVectors(this.origin,e);let c=a*this.direction.dot(to.crossVectors(vr,to));if(c<0)return null;let l=a*this.direction.dot(Vl.cross(vr));if(l<0||c+l>o)return null;let h=-a*vr.dot(Hl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ut=class r{constructor(e,t,n,i,s,a,o,c,l,h,u,d,p,v,g,f){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l,h,u,d,p,v,g,f)}set(e,t,n,i,s,a,o,c,l,h,u,d,p,v,g,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=v,m[11]=g,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/_s.setFromMatrixColumn(e,0).length(),s=1/_s.setFromMatrixColumn(e,1).length(),a=1/_s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,v=o*h,g=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+v*l,t[5]=d-g*l,t[9]=-o*c,t[2]=g-d*l,t[6]=v+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,v=l*h,g=l*u;t[0]=d+g*o,t[4]=v*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-v,t[6]=g+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,v=l*h,g=l*u;t[0]=d-g*o,t[4]=-a*u,t[8]=v+p*o,t[1]=p+v*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,p=a*u,v=o*h,g=o*u;t[0]=c*h,t[4]=v*l-p,t[8]=d*l+g,t[1]=c*u,t[5]=g*l+d,t[9]=p*l-v,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,v=o*c,g=o*l;t[0]=c*h,t[4]=g-d*u,t[8]=v*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+v,t[10]=d-g*u}else if(e.order==="XZY"){let d=a*c,p=a*l,v=o*c,g=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+g,t[5]=a*h,t[9]=p*u-v,t[2]=v*u-p,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tf,e,bf)}lookAt(e,t,n){let i=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),yr.crossVectors(n,ii),yr.lengthSq()===0&&(Math.abs(n.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),yr.crossVectors(n,ii)),yr.normalize(),no.crossVectors(ii,yr),i[0]=yr.x,i[4]=no.x,i[8]=ii.x,i[1]=yr.y,i[5]=no.y,i[9]=ii.y,i[2]=yr.z,i[6]=no.z,i[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],v=n[2],g=n[6],f=n[10],m=n[14],y=n[3],_=n[7],x=n[11],M=n[15],b=i[0],I=i[4],B=i[8],N=i[12],F=i[1],R=i[5],P=i[9],q=i[13],W=i[2],ee=i[6],he=i[10],Z=i[14],de=i[3],Ne=i[7],Ge=i[11],we=i[15];return s[0]=a*b+o*F+c*W+l*de,s[4]=a*I+o*R+c*ee+l*Ne,s[8]=a*B+o*P+c*he+l*Ge,s[12]=a*N+o*q+c*Z+l*we,s[1]=h*b+u*F+d*W+p*de,s[5]=h*I+u*R+d*ee+p*Ne,s[9]=h*B+u*P+d*he+p*Ge,s[13]=h*N+u*q+d*Z+p*we,s[2]=v*b+g*F+f*W+m*de,s[6]=v*I+g*R+f*ee+m*Ne,s[10]=v*B+g*P+f*he+m*Ge,s[14]=v*N+g*q+f*Z+m*we,s[3]=y*b+_*F+x*W+M*de,s[7]=y*I+_*R+x*ee+M*Ne,s[11]=y*B+_*P+x*he+M*Ge,s[15]=y*N+_*q+x*Z+M*we,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*c*u-i*l*u-s*o*d+n*l*d+i*o*p-n*c*p)+e[7]*(+t*c*p-t*l*d+s*a*d-i*a*p+i*l*h-s*c*h)+e[11]*(+t*l*u-t*o*p-s*a*u+n*a*p+s*o*h-n*l*h)+e[15]*(-i*o*h-t*c*u+t*o*d+i*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],v=e[12],g=e[13],f=e[14],m=e[15],y=u*f*l-g*d*l+g*c*p-o*f*p-u*c*m+o*d*m,_=v*d*l-h*f*l-v*c*p+a*f*p+h*c*m-a*d*m,x=h*g*l-v*u*l+v*o*p-a*g*p-h*o*m+a*u*m,M=v*u*c-h*g*c-v*o*d+a*g*d+h*o*f-a*u*f,b=t*y+n*_+i*x+s*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/b;return e[0]=y*I,e[1]=(g*d*s-u*f*s-g*i*p+n*f*p+u*i*m-n*d*m)*I,e[2]=(o*f*s-g*c*s+g*i*l-n*f*l-o*i*m+n*c*m)*I,e[3]=(u*c*s-o*d*s-u*i*l+n*d*l+o*i*p-n*c*p)*I,e[4]=_*I,e[5]=(h*f*s-v*d*s+v*i*p-t*f*p-h*i*m+t*d*m)*I,e[6]=(v*c*s-a*f*s-v*i*l+t*f*l+a*i*m-t*c*m)*I,e[7]=(a*d*s-h*c*s+h*i*l-t*d*l-a*i*p+t*c*p)*I,e[8]=x*I,e[9]=(v*u*s-h*g*s-v*n*p+t*g*p+h*n*m-t*u*m)*I,e[10]=(a*g*s-v*o*s+v*n*l-t*g*l-a*n*m+t*o*m)*I,e[11]=(h*o*s-a*u*s-h*n*l+t*u*l+a*n*p-t*o*p)*I,e[12]=M*I,e[13]=(h*g*i-v*u*i+v*n*d-t*g*d-h*n*f+t*u*f)*I,e[14]=(v*o*i-a*g*i-v*n*c+t*g*c+a*n*f-t*o*f)*I,e[15]=(a*u*i-h*o*i+h*n*c-t*u*c-a*n*d+t*o*d)*I,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,u=o+o,d=s*l,p=s*h,v=s*u,g=a*h,f=a*u,m=o*u,y=c*l,_=c*h,x=c*u,M=n.x,b=n.y,I=n.z;return i[0]=(1-(g+m))*M,i[1]=(p+x)*M,i[2]=(v-_)*M,i[3]=0,i[4]=(p-x)*b,i[5]=(1-(d+m))*b,i[6]=(f+y)*b,i[7]=0,i[8]=(v+_)*I,i[9]=(f-y)*I,i[10]=(1-(d+g))*I,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=_s.set(i[0],i[1],i[2]).length(),a=_s.set(i[4],i[5],i[6]).length(),o=_s.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Si.copy(this);let c=1/s,l=1/a,h=1/o;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=l,Si.elements[5]*=l,Si.elements[6]*=l,Si.elements[8]*=h,Si.elements[9]*=h,Si.elements[10]*=h,t.setFromRotationMatrix(Si),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(n-i),d=(t+e)/(t-e),p=(n+i)/(n-i),v,g;if(c)v=s/(a-s),g=a*s/(a-s);else if(o===rr)v=-(a+s)/(a-s),g=-2*a*s/(a-s);else{if(o!==ya)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);v=-a/(a-s),g=-a*s/(a-s)}return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),p=-(n+i)/(n-i),v,g;if(c)v=1/(a-s),g=a/(a-s);else if(o===rr)v=-2/(a-s),g=-(a+s)/(a-s);else{if(o!==ya)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);v=-1/(a-s),g=-s/(a-s)}return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=v,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_s=new w,Si=new ut,Tf=new w(0,0,0),bf=new w(1,1,1),yr=new w,no=new w,ii=new w,wu=new ut,Eu=new Pn,Ai=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Bt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Bt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";var xa=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Sf=0,Au=new w,xs=new Pn,Ki=new ut,io=new w,oa=new w,wf=new w,Ef=new Pn,Cu=new w(1,0,0),Ru=new w(0,1,0),Iu=new w(0,0,1),Pu={type:"added"},Af={type:"removed"},Ms={type:"childadded",child:null},Wl={type:"childremoved",child:null},mn=class r extends sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new w,t=new Ai,n=new Pn,i=new w(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ut},normalMatrix:{value:new Pt}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(Cu,e)}rotateY(e){return this.rotateOnAxis(Ru,e)}rotateZ(e){return this.rotateOnAxis(Iu,e)}translateOnAxis(e,t){return Au.copy(e).applyQuaternion(this.quaternion),this.position.add(Au.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cu,e)}translateY(e){return this.translateOnAxis(Ru,e)}translateZ(e){return this.translateOnAxis(Iu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?io.copy(e):io.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(oa,io,this.up):Ki.lookAt(io,oa,this.up),this.quaternion.setFromRotationMatrix(Ki),i&&(Ki.extractRotation(i.matrixWorld),xs.setFromRotationMatrix(Ki),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pu),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Af),Wl.child=e,this.dispatchEvent(Wl),Wl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pu),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,e,wf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,Ef,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};mn.DEFAULT_UP=new w(0,1,0),mn.DEFAULT_MATRIX_AUTO_UPDATE=!0,mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wi=new w,Ji=new w,Xl=new w,$i=new w,Ts=new w,bs=new w,Lu=new w,jl=new w,ql=new w,Yl=new w,Zl=new Zt,Kl=new Zt,Jl=new Zt,er=class r{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),wi.subVectors(e,t),i.cross(wi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){wi.subVectors(i,t),Ji.subVectors(n,t),Xl.subVectors(e,t);let a=wi.dot(wi),o=wi.dot(Ji),c=wi.dot(Xl),l=Ji.dot(Ji),h=Ji.dot(Xl),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,v=(a*h-o*c)*d;return s.set(1-p-v,v,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,$i)!==null&&$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,n,i,s,a,o,c){return this.getBarycoord(e,t,n,i,$i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,$i.x),c.addScaledVector(a,$i.y),c.addScaledVector(o,$i.z),c)}static getInterpolatedAttribute(e,t,n,i,s,a){return Zl.setScalar(0),Kl.setScalar(0),Jl.setScalar(0),Zl.fromBufferAttribute(e,t),Kl.fromBufferAttribute(e,n),Jl.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Zl,s.x),a.addScaledVector(Kl,s.y),a.addScaledVector(Jl,s.z),a}static isFrontFacing(e,t,n,i){return wi.subVectors(n,t),Ji.subVectors(e,t),wi.cross(Ji).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),.5*wi.cross(Ji).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;Ts.subVectors(i,n),bs.subVectors(s,n),jl.subVectors(e,n);let c=Ts.dot(jl),l=bs.dot(jl);if(c<=0&&l<=0)return t.copy(n);ql.subVectors(e,i);let h=Ts.dot(ql),u=bs.dot(ql);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Ts,a);Yl.subVectors(e,s);let p=Ts.dot(Yl),v=bs.dot(Yl);if(v>=0&&p<=v)return t.copy(s);let g=p*l-c*v;if(g<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(n).addScaledVector(bs,o);let f=h*v-p*u;if(f<=0&&u-h>=0&&p-v>=0)return Lu.subVectors(s,i),o=(u-h)/(u-h+(p-v)),t.copy(i).addScaledVector(Lu,o);let m=1/(f+g+d);return a=g*m,o=d*m,t.copy(n).addScaledVector(Ts,a).addScaledVector(bs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_r={h:0,s:0,l:0},ro={h:0,s:0,l:0};function $l(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Wt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Wt.workingColorSpace){if(e=vc(e,1),t=Bt(t,0,1),n=Bt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=$l(a,s,e+1/3),this.g=$l(a,s,e),this.b=$l(a,s,e-1/3)}return Wt.colorSpaceToWorking(this,i),this}setStyle(e,t=yt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=ep[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}copyLinearToSRGB(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return Wt.workingToColorSpace(Gn.copy(this),e),65536*Math.round(Bt(255*Gn.r,0,255))+256*Math.round(Bt(255*Gn.g,0,255))+Math.round(Bt(255*Gn.b,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Wt.workingColorSpace){Wt.workingToColorSpace(Gn.copy(this),t);let n=Gn.r,i=Gn.g,s=Gn.b,a=Math.max(n,i,s),o=Math.min(n,i,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Wt.workingColorSpace){return Wt.workingToColorSpace(Gn.copy(this),t),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=yt){Wt.workingToColorSpace(Gn.copy(this),e);let t=Gn.r,n=Gn.g,i=Gn.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(_r),this.setHSL(_r.h+e,_r.s+t,_r.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_r),e.getHSL(ro);let n=fa(_r.h,ro.h,t),i=fa(_r.s,ro.s,t),s=fa(_r.l,ro.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new Je;Je.NAMES=ep;var Cf=0,Zn=class extends sr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gr,this.stencilZFail=Gr,this.stencilZPass=Gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},yn=class extends Zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Y0=Rf();function Rf(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[256|c]=32768,i[c]=24,i[256|c]=24):l<-14?(n[c]=1024>>-l-14,n[256|c]=1024>>-l-14|32768,i[c]=-l-1,i[256|c]=-l-1):l<=15?(n[c]=l+15<<10,n[256|c]=l+15<<10|32768,i[c]=13,i[256|c]=13):l<128?(n[c]=31744,n[256|c]=64512,i[c]=24,i[256|c]=24):(n[c]=31744,n[256|c]=64512,i[c]=13,i[256|c]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(8388608&l);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}var An=new w,so=new be,If=0,gn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:If++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ro,this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix3(e),this.setXY(t,so.x,so.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix3(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ei(t,this.array)),t}setX(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ei(t,this.array)),t}setY(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ei(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ei(t,this.array)),t}setW(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array),i=tn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array),i=tn(i,this.array),s=tn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ro&&(e.usage=this.usage),e}};var Xr=class extends gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ma=class extends gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ae=class extends gn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Pf=0,di=new ut,Ql=new mn,Ss=new w,ri=new Sn,la=new Sn,Un=new w,dt=class r extends sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gh(e)?Ma:Xr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Pt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,t,n){return di.makeTranslation(e,t,n),this.applyMatrix4(di),this}scale(e,t,n){return di.makeScale(e,t,n),this.applyMatrix4(di),this}lookAt(e){return Ql.lookAt(e),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ae(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];ri.setFromBufferAttribute(s),this.morphTargetsRelative?(Un.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(Un),Un.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(Un)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new w,1/0);if(e){let n=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];la.setFromBufferAttribute(o),this.morphTargetsRelative?(Un.addVectors(ri.min,la.min),ri.expandByPoint(Un),Un.addVectors(ri.max,la.max),ri.expandByPoint(Un)):(ri.expandByPoint(la.min),ri.expandByPoint(la.max))}ri.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Un.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Un));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Un.fromBufferAttribute(o,l),c&&(Ss.fromBufferAttribute(e,l),Un.add(Ss)),i=Math.max(i,n.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let B=0;B<n.count;B++)o[B]=new w,c[B]=new w;let l=new w,h=new w,u=new w,d=new be,p=new be,v=new be,g=new w,f=new w;function m(B,N,F){l.fromBufferAttribute(n,B),h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,F),d.fromBufferAttribute(s,B),p.fromBufferAttribute(s,N),v.fromBufferAttribute(s,F),h.sub(l),u.sub(l),p.sub(d),v.sub(d);let R=1/(p.x*v.y-v.x*p.y);isFinite(R)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(R),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(R),o[B].add(g),o[N].add(g),o[F].add(g),c[B].add(f),c[N].add(f),c[F].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let B=0,N=y.length;B<N;++B){let F=y[B],R=F.start;for(let P=R,q=R+F.count;P<q;P+=3)m(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let _=new w,x=new w,M=new w,b=new w;function I(B){M.fromBufferAttribute(i,B),b.copy(M);let N=o[B];_.copy(N),_.sub(M.multiplyScalar(M.dot(N))).normalize(),x.crossVectors(b,N);let F=x.dot(c[B])<0?-1:1;a.setXYZW(B,_.x,_.y,_.z,F)}for(let B=0,N=y.length;B<N;++B){let F=y[B],R=F.start;for(let P=R,q=R+F.count;P<q;P+=3)I(e.getX(P+0)),I(e.getX(P+1)),I(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new gn(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new w,s=new w,a=new w,o=new w,c=new w,l=new w,h=new w,u=new w;if(e)for(let d=0,p=e.count;d<p;d+=3){let v=e.getX(d+0),g=e.getX(d+1),f=e.getX(d+2);i.fromBufferAttribute(t,v),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,f),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,f),o.add(h),c.add(h),l.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Un.fromBufferAttribute(e,t),Un.normalize(),e.setXYZ(t,Un.x,Un.y,Un.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,v=0;for(let g=0,f=c.length;g<f;g++){p=o.isInterleavedBufferAttribute?c[g]*o.data.stride+o.offset:c[g]*h;for(let m=0;m<h;m++)d[v++]=l[p++]}return new gn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let c=e(i[o],n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let d=e(l[h],n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Du=new ut,Fr=new Wr,ao=new Yn,Nu=new w,oo=new w,lo=new w,co=new w,ec=new w,ho=new w,Uu=new w,uo=new w,rt=class extends mn{constructor(e=new dt,t=new yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){ho.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],u=s[c];h!==0&&(ec.fromBufferAttribute(u,e),a?ho.addScaledVector(ec,h):ho.addScaledVector(ec.sub(t),h))}t.add(ho)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),Fr.copy(e.ray).recast(e.near),ao.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere(ao,Nu)===null||Fr.origin.distanceToSquared(Nu)>(e.far-e.near)**2))return;Du.copy(s).invert(),Fr.copy(e.ray).applyMatrix4(Du),n.boundingBox!==null&&Fr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Fr)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,g=d.length;v<g;v++){let f=d[v],m=a[f.materialIndex];for(let y=Math.max(f.start,p.start),_=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));y<_;y+=3)i=po(this,m,e,n,l,h,u,o.getX(y),o.getX(y+1),o.getX(y+2)),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let v=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);v<g;v+=3)i=po(this,a,e,n,l,h,u,o.getX(v),o.getX(v+1),o.getX(v+2)),i&&(i.faceIndex=Math.floor(v/3),t.push(i));else if(c!==void 0)if(Array.isArray(a))for(let v=0,g=d.length;v<g;v++){let f=d[v],m=a[f.materialIndex];for(let y=Math.max(f.start,p.start),_=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));y<_;y+=3)i=po(this,m,e,n,l,h,u,y,y+1,y+2),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let v=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);v<g;v+=3)i=po(this,a,e,n,l,h,u,v,v+1,v+2),i&&(i.faceIndex=Math.floor(v/3),t.push(i))}};function po(r,e,t,n,i,s,a,o,c,l){r.getVertexPosition(o,oo),r.getVertexPosition(c,lo),r.getVertexPosition(l,co);let h=(function(u,d,p,v,g,f,m,y){let _;if(_=d.side===1?v.intersectTriangle(m,f,g,!0,y):v.intersectTriangle(g,f,m,d.side===0,y),_===null)return null;uo.copy(y),uo.applyMatrix4(u.matrixWorld);let x=p.ray.origin.distanceTo(uo);return x<p.near||x>p.far?null:{distance:x,point:uo.clone(),object:u}})(r,e,t,n,oo,lo,co,Uu);if(h){let u=new w;er.getBarycoord(Uu,oo,lo,co,u),i&&(h.uv=er.getInterpolatedAttribute(i,o,c,l,u,new be)),s&&(h.uv1=er.getInterpolatedAttribute(s,o,c,l,u,new be)),a&&(h.normal=er.getInterpolatedAttribute(a,o,c,l,u,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new w,materialIndex:0};er.getNormal(oo,lo,co,d.normal),h.face=d,h.barycoord=u}return h}var st=class r extends dt{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;function v(g,f,m,y,_,x,M,b,I,B,N){let F=x/I,R=M/B,P=x/2,q=M/2,W=b/2,ee=I+1,he=B+1,Z=0,de=0,Ne=new w;for(let Ge=0;Ge<he;Ge++){let we=Ge*R-q;for(let Ve=0;Ve<ee;Ve++){let Re=Ve*F-P;Ne[g]=Re*y,Ne[f]=we*_,Ne[m]=W,l.push(Ne.x,Ne.y,Ne.z),Ne[g]=0,Ne[f]=0,Ne[m]=b>0?1:-1,h.push(Ne.x,Ne.y,Ne.z),u.push(Ve/I),u.push(1-Ge/B),Z+=1}}for(let Ge=0;Ge<B;Ge++)for(let we=0;we<I;we++){let Ve=d+we+ee*Ge,Re=d+we+ee*(Ge+1),Fe=d+(we+1)+ee*(Ge+1),Pe=d+(we+1)+ee*Ge;c.push(Ve,Re,Pe),c.push(Re,Fe,Pe),de+=6}o.addGroup(p,de,N),p+=de,d+=Z}v("z","y","x",-1,-1,n,t,e,a,s,0),v("z","y","x",1,-1,n,t,-e,a,s,1),v("x","z","y",1,1,e,n,t,i,a,2),v("x","z","y",1,-1,e,n,-t,i,a,3),v("x","y","z",1,-1,e,t,n,i,s,4),v("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function as(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Wn(r){let e={};for(let t=0;t<r.length;t++){let n=as(r[t]);for(let i in n)e[i]=n[i]}return e}function vh(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Wt.workingColorSpace}var tp={clone:as,merge:Wn},ei=class extends Zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=as(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ns=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=rr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xr=new w,Bu=new be,Ou=new be,sn=class extends Ns{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Hr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Cs*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Hr*Math.atan(Math.tan(.5*Cs*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xr.x,xr.y).multiplyScalar(-e/xr.z),xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xr.x,xr.y).multiplyScalar(-e/xr.z)}getViewSize(e,t){return this.getViewBounds(e,Bu,Ou),t.subVectors(Ou,Bu)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Cs*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ws=-90,Do=class extends mn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new sn(ws,1,e,t);i.layers=this.layers,this.add(i);let s=new sn(ws,1,e,t);s.layers=this.layers,this.add(s);let a=new sn(ws,1,e,t);a.layers=this.layers,this.add(a);let o=new sn(ws,1,e,t);o.layers=this.layers,this.add(o);let c=new sn(ws,1,e,t);c.layers=this.layers,this.add(c);let l=new sn(ws,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===rr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==ya)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Ta=class extends In{constructor(e=[],t=301,n,i,s,a,o,c,l,h){super(e,t,n,i,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},No=class extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ta(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new st(5,5,5),s=new ei({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new rt(i,s),o=t.minFilter;return t.minFilter===ni&&(t.minFilter=Bn),new Do(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},He=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lf={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let g of e.hand.values()){let f=t.getJointPose(g,n),m=this._getHandJoint(l,g);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,v=.005;l.inputState.pinching&&d>p+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lf)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new He;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var kn=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Bs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ro,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},qn=new w,Os=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix4(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyNormalMatrix(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.transformDirection(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=tn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=tn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=tn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=tn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ei(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ei(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ei(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ei(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array),i=tn(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array),i=tn(i,this.array),s=tn(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new gn(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Z0=new w,K0=new w,J0=new w,$0=new be,Q0=new be,eg=new ut,tg=new w,ng=new w,ig=new w,rg=new be,sg=new be,ag=new be;var og=new w,lg=new w;var Fu=new w,zu=new Zt,Gu=new Zt,Df=new w,ku=new ut,fo=new w,tc=new Yn,Vu=new ut,nc=new Wr,jr=class extends rt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=pc,this.bindMatrix=new ut,this.bindMatrixInverse=new ut,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Sn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fo),this.boundingBox.expandByPoint(fo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Yn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fo),this.boundingSphere.expandByPoint(fo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tc.copy(this.boundingSphere),tc.applyMatrix4(i),e.ray.intersectsSphere(tc)!==!1&&(Vu.copy(i).invert(),nc.copy(e.ray).applyMatrix4(Vu),this.boundingBox!==null&&nc.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,nc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Zt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===pc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===zd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;zu.fromBufferAttribute(i.attributes.skinIndex,e),Gu.fromBufferAttribute(i.attributes.skinWeight,e),Fu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=Gu.getComponent(s);if(a!==0){let o=zu.getComponent(s);ku.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Df.copy(Fu).applyMatrix4(ku),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Tr=class extends mn{constructor(){super(),this.isBone=!0,this.type="Bone"}},ar=class extends In{constructor(e=null,t=1,n=1,i,s,a,o,c,l=1003,h=1003,u,d){super(null,a,o,c,l,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hu=new ut,Nf=new ut,qr=class r{constructor(e=[],t=[]){this.uuid=pi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ut)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ut;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Nf;Hu.multiplyMatrices(o,t[s]),Hu.toArray(n,16*s)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ar(t,e,e,vi,gi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Tr),this.bones.push(a),this.boneInverses.push(new ut().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},br=class extends gn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Es=new ut,Wu=new ut,mo=[],Xu=new Sn,Uf=new ut,ca=new rt,ha=new Yn,Yr=class extends rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new br(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Uf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Es),Xu.copy(e.boundingBox).applyMatrix4(Es),this.boundingBox.union(Xu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Es),ha.copy(e.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(ha)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=i[s+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ca.geometry=this.geometry,ca.material=this.material,ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ha.copy(this.boundingSphere),ha.applyMatrix4(n),e.ray.intersectsSphere(ha)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Es),Wu.multiplyMatrices(n,Es),ca.matrixWorld=Wu,ca.raycast(e,mo);for(let a=0,o=mo.length;a<o;a++){let c=mo[a];c.instanceId=s,c.object=this,t.push(c)}mo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new br(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ar(new Float32Array(i*this.count),i,this.count,vl,gi));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ic=new w,Bf=new w,Of=new Pt,Ui=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ic.subVectors(n,t).cross(Bf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ic),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Of.getNormalMatrix(e),i=this.coplanarPoint(ic).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},zr=new Yn,Ff=new be(.5,.5),go=new w,Sr=class{constructor(e=new Ui,t=new Ui,n=new Ui,i=new Ui,s=new Ui,a=new Ui){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],p=s[7],v=s[8],g=s[9],f=s[10],m=s[11],y=s[12],_=s[13],x=s[14],M=s[15];if(i[0].setComponents(l-a,p-h,m-v,M-y).normalize(),i[1].setComponents(l+a,p+h,m+v,M+y).normalize(),i[2].setComponents(l+o,p+u,m+g,M+_).normalize(),i[3].setComponents(l-o,p-u,m-g,M-_).normalize(),n)i[4].setComponents(c,d,f,x).normalize(),i[5].setComponents(l-c,p-d,m-f,M-x).normalize();else if(i[4].setComponents(l-c,p-d,m-f,M-x).normalize(),t===rr)i[5].setComponents(l+c,p+d,m+f,M+x).normalize();else{if(t!==ya)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(c,d,f,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zr)}intersectsSprite(e){zr.center.set(0,0,0);let t=Ff.distanceTo(e.center);return zr.radius=.7071067811865476+t,zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(zr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(go.x=i.normal.x>0?e.max.x:e.min.x,go.y=i.normal.y>0?e.max.y:e.min.y,go.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(go)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Di=new ut,Ni=new Sr,Uo=class r{constructor(){this.coordinateSystem=rr}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Di.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Ni.setFromProjectionMatrix(Di,i.coordinateSystem,i.reversedDepth),Ni.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Di.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Ni.setFromProjectionMatrix(Di,i.coordinateSystem,i.reversedDepth),Ni.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Di.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Ni.setFromProjectionMatrix(Di,i.coordinateSystem,i.reversedDepth),Ni.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Di.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Ni.setFromProjectionMatrix(Di,i.coordinateSystem,i.reversedDepth),Ni.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Di.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Ni.setFromProjectionMatrix(Di,i.coordinateSystem,i.reversedDepth),Ni.containsPoint(e))return!0}return!1}clone(){return new r}};var yc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},cg=new ut,hg=new Je(1,1,1),ug=new Sr,dg=new Uo,pg=new Sn,fg=new Yn,mg=new w,gg=new w,vg=new w,yg=new yc,_g=new rt;var wr=class extends Zn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Bo=new w,Oo=new w,ju=new ut,ua=new Wr,vo=new Yn,rc=new w,qu=new w,Zr=class extends mn{constructor(e=new dt,t=new wr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Bo.fromBufferAttribute(t,i-1),Oo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Bo.distanceTo(Oo);e.setAttribute("lineDistance",new Ae(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(i),vo.radius+=s,e.ray.intersectsSphere(vo)===!1)return;ju.copy(i).invert(),ua.copy(e.ray).applyMatrix4(ju);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=d,g=p-1;v<g;v+=l){let f=h.getX(v),m=h.getX(v+1),y=yo(this,e,ua,c,f,m,v);y&&t.push(y)}if(this.isLineLoop){let v=h.getX(p-1),g=h.getX(d),f=yo(this,e,ua,c,v,g,p-1);f&&t.push(f)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=d,g=p-1;v<g;v+=l){let f=yo(this,e,ua,c,v,v+1,v);f&&t.push(f)}if(this.isLineLoop){let v=yo(this,e,ua,c,p-1,d,p-1);v&&t.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function yo(r,e,t,n,i,s,a){let o=r.geometry.attributes.position;if(Bo.fromBufferAttribute(o,i),Oo.fromBufferAttribute(o,s),t.distanceSqToSegment(Bo,Oo,rc,qu)>n)return;rc.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(rc);return c<e.near||c>e.far?void 0:{distance:c,point:qu.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var Yu=new w,Zu=new w,Kr=class extends Zr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Yu.fromBufferAttribute(t,i),Zu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Yu.distanceTo(Zu);e.setAttribute("lineDistance",new Ae(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ba=class extends Zr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Fs=class extends Zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ku=new ut,_c=new Wr,_o=new Yn,xo=new w,Sa=class extends mn{constructor(e=new dt,t=new Fs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(i),_o.radius+=s,e.ray.intersectsSphere(_o)===!1)return;Ku.copy(i).invert(),_c.copy(e.ray).applyMatrix4(Ku);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null)for(let u=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);u<d;u++){let p=l.getX(u);xo.fromBufferAttribute(h,p),Ju(xo,p,c,i,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++)xo.fromBufferAttribute(h,u),Ju(xo,u,c,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function Ju(r,e,t,n,i,s,a){let o=_c.distanceSqToPoint(r);if(o<t){let c=new w;_c.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Xt=class extends In{constructor(e,t,n,i,s,a,o,c,l){super(e,t,n,i,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},wa=class extends In{constructor(e,t,n=1014,i,s,a,o=1003,c=1003,l,h=1026,u=1){if(h!==Ha&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},i,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ds(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ea=class extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},zs=class r extends dt{constructor(e=1,t=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let a=[],o=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,v=2*n+s,g=i+1,f=new w,m=new w;for(let y=0;y<=v;y++){let _=0,x=0,M=0,b=0;if(y<=n){let N=y/n,F=N*Math.PI/2;x=-h-e*Math.cos(F),M=e*Math.sin(F),b=-e*Math.cos(F),_=N*u}else if(y<=n+s){let N=(y-n)/s;x=N*t-h,M=e,b=0,_=u+N*d}else{let N=(y-n-s)/n,F=N*Math.PI/2;x=h+e*Math.sin(F),M=e*Math.cos(F),b=e*Math.sin(F),_=u+d+N*u}let I=Math.max(0,Math.min(1,_/p)),B=0;y===0?B=.5/i:y===v&&(B=-.5/i);for(let N=0;N<=i;N++){let F=N/i,R=F*Math.PI*2,P=Math.sin(R),q=Math.cos(R);m.x=-M*q,m.y=x,m.z=M*P,o.push(m.x,m.y,m.z),f.set(-M*q,b,M*P),f.normalize(),c.push(f.x,f.y,f.z),l.push(F+B,I)}if(y>0){let N=(y-1)*g;for(let F=0;F<i;F++){let R=N+F,P=N+F+1,q=y*g+F,W=y*g+F+1;a.push(R,P,q),a.push(P,W,q)}}}this.setIndex(a),this.setAttribute("position",new Ae(o,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ti=class r extends dt{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new w,h=new be;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*i;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ae(a,3)),this.setAttribute("normal",new Ae(o,3)),this.setAttribute("uv",new Ae(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},nt=class r extends dt{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],p=[],v=0,g=[],f=n/2,m=0;function y(_){let x=v,M=new be,b=new w,I=0,B=_===!0?e:t,N=_===!0?1:-1;for(let R=1;R<=i;R++)u.push(0,f*N,0),d.push(0,N,0),p.push(.5,.5),v++;let F=v;for(let R=0;R<=i;R++){let P=R/i*c+o,q=Math.cos(P),W=Math.sin(P);b.x=B*W,b.y=f*N,b.z=B*q,u.push(b.x,b.y,b.z),d.push(0,N,0),M.x=.5*q+.5,M.y=.5*W*N+.5,p.push(M.x,M.y),v++}for(let R=0;R<i;R++){let P=x+R,q=F+R;_===!0?h.push(q,q+1,P):h.push(q+1,q,P),I+=3}l.addGroup(m,I,_===!0?1:2),m+=I}(function(){let _=new w,x=new w,M=0,b=(t-e)/n;for(let I=0;I<=s;I++){let B=[],N=I/s,F=N*(t-e)+e;for(let R=0;R<=i;R++){let P=R/i,q=P*c+o,W=Math.sin(q),ee=Math.cos(q);x.x=F*W,x.y=-N*n+f,x.z=F*ee,u.push(x.x,x.y,x.z),_.set(W,b,ee).normalize(),d.push(_.x,_.y,_.z),p.push(P,1-N),B.push(v++)}g.push(B)}for(let I=0;I<i;I++)for(let B=0;B<s;B++){let N=g[B][I],F=g[B+1][I],R=g[B+1][I+1],P=g[B][I+1];(e>0||B!==0)&&(h.push(N,F,P),M+=3),(t>0||B!==s-1)&&(h.push(F,R,P),M+=3)}l.addGroup(m,M,0),m+=M})(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ae(u,3)),this.setAttribute("normal",new Ae(d,3)),this.setAttribute("uv",new Ae(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Gs=class r extends nt{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Er=class r extends dt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(p,v,g,f){let m=f+1,y=[];for(let _=0;_<=m;_++){y[_]=[];let x=p.clone().lerp(g,_/m),M=v.clone().lerp(g,_/m),b=m-_;for(let I=0;I<=b;I++)y[_][I]=I===0&&_===m?x:x.clone().lerp(M,I/b)}for(let _=0;_<m;_++)for(let x=0;x<2*(m-_)-1;x++){let M=Math.floor(x/2);x%2==0?(c(y[_][M+1]),c(y[_+1][M]),c(y[_][M])):(c(y[_][M+1]),c(y[_+1][M+1]),c(y[_+1][M]))}}function c(p){s.push(p.x,p.y,p.z)}function l(p,v){let g=3*p;v.x=e[g+0],v.y=e[g+1],v.z=e[g+2]}function h(p,v,g,f){f<0&&p.x===1&&(a[v]=p.x-1),g.x===0&&g.z===0&&(a[v]=f/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let v=new w,g=new w,f=new w;for(let m=0;m<t.length;m+=3)l(t[m+0],v),l(t[m+1],g),l(t[m+2],f),o(v,g,f,p)})(i),(function(p){let v=new w;for(let g=0;g<s.length;g+=3)v.x=s[g+0],v.y=s[g+1],v.z=s[g+2],v.normalize().multiplyScalar(p),s[g+0]=v.x,s[g+1]=v.y,s[g+2]=v.z})(n),(function(){let p=new w;for(let v=0;v<s.length;v+=3){p.x=s[v+0],p.y=s[v+1],p.z=s[v+2];let g=u(p)/2/Math.PI+.5,f=d(p)/Math.PI+.5;a.push(g,1-f)}(function(){let v=new w,g=new w,f=new w,m=new w,y=new be,_=new be,x=new be;for(let M=0,b=0;M<s.length;M+=9,b+=6){v.set(s[M+0],s[M+1],s[M+2]),g.set(s[M+3],s[M+4],s[M+5]),f.set(s[M+6],s[M+7],s[M+8]),y.set(a[b+0],a[b+1]),_.set(a[b+2],a[b+3]),x.set(a[b+4],a[b+5]),m.copy(v).add(g).add(f).divideScalar(3);let I=u(m);h(y,b+0,v,I),h(_,b+2,g,I),h(x,b+4,f,I)}})(),(function(){for(let v=0;v<a.length;v+=6){let g=a[v+0],f=a[v+2],m=a[v+4],y=Math.max(g,f,m),_=Math.min(g,f,m);y>.9&&_<.1&&(g<.2&&(a[v+0]+=1),f<.2&&(a[v+2]+=1),m<.2&&(a[v+4]+=1))}})()})(),this.setAttribute("position",new Ae(s,3)),this.setAttribute("normal",new Ae(s.slice(),3)),this.setAttribute("uv",new Ae(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},Fo=class r extends Er{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Mo=new w,To=new w,sc=new w,bo=new er,zo=class extends dt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Cs*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let v=0;v<c;v+=3){a?(l[0]=a.getX(v),l[1]=a.getX(v+1),l[2]=a.getX(v+2)):(l[0]=v,l[1]=v+1,l[2]=v+2);let{a:g,b:f,c:m}=bo;if(g.fromBufferAttribute(o,l[0]),f.fromBufferAttribute(o,l[1]),m.fromBufferAttribute(o,l[2]),bo.getNormal(sc),u[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[1]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,u[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let y=0;y<3;y++){let _=(y+1)%3,x=u[y],M=u[_],b=bo[h[y]],I=bo[h[_]],B=`${x}_${M}`,N=`${M}_${x}`;N in d&&d[N]?(sc.dot(d[N].normal)<=s&&(p.push(b.x,b.y,b.z),p.push(I.x,I.y,I.z)),d[N]=null):B in d||(d[B]={index0:l[y],index1:l[_],normal:sc.clone()})}}for(let v in d)if(d[v]){let{index0:g,index1:f}=d[v];Mo.fromBufferAttribute(o,g),To.fromBufferAttribute(o,f),p.push(Mo.x,Mo.y,Mo.z),p.push(To.x,To.y,To.z)}this.setAttribute("position",new Ae(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,c=0,l=s-1;for(;c<=l;)if(i=Math.floor(c+(l-c)/2),o=n[i]-a,o<0)c=i+1;else{if(!(o>0)){l=i;break}l=i-1}if(i=l,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),c=t||(a.isVector2?new be:new w);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new w,i=[],s=[],a=[],o=new w,c=new ut;for(let p=0;p<=e;p++){let v=p/e;i[p]=this.getTangentAt(v,new w)}s[0]=new w,a[0]=new w;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(Bt(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(o,v))}a[p].crossVectors(i[p],s[p])}if(t===!0){let p=Math.acos(Bt(s[0].dot(s[e]),-1,1));p/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let v=1;v<=e;v++)s[v].applyMatrix4(c.makeRotationAxis(i[v],p*v)),a[v].crossVectors(i[v],s[v])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ks=class extends ai{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new be){let n=t,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Go=class extends ks{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function yh(){let r=0,e=0,t=0,n=0;function i(s,a,o,c){r=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){i(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,u){let d=(a-s)/l-(o-s)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,p*=h,i(a,o,d,p)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var So=new w,ac=new yh,oc=new yh,lc=new yh,At=class extends ai{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new w){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,c,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:h===0&&l===s-1&&(l=s-2,h=1),this.closed||l>0?o=i[(l-1)%s]:(So.subVectors(i[0],i[1]).add(i[0]),o=So);let u=i[l%s],d=i[(l+1)%s];if(this.closed||l+2<s?c=i[(l+2)%s]:(So.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=So),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,v=Math.pow(o.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(c),p);g<1e-4&&(g=1),v<1e-4&&(v=g),f<1e-4&&(f=g),ac.initNonuniformCatmullRom(o.x,u.x,d.x,c.x,v,g,f),oc.initNonuniformCatmullRom(o.y,u.y,d.y,c.y,v,g,f),lc.initNonuniformCatmullRom(o.z,u.z,d.z,c.z,v,g,f)}else this.curveType==="catmullrom"&&(ac.initCatmullRom(o.x,u.x,d.x,c.x,this.tension),oc.initCatmullRom(o.y,u.y,d.y,c.y,this.tension),lc.initCatmullRom(o.z,u.z,d.z,c.z,this.tension));return n.set(ac.calc(h),oc.calc(h),lc.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new w().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $u(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function ma(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function ga(r,e,t,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var Aa=class extends ai{constructor(e=new be,t=new be,n=new be,i=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new be){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ga(e,i.x,s.x,a.x,o.x),ga(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ko=class extends ai{constructor(e=new w,t=new w,n=new w,i=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new w){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ga(e,i.x,s.x,a.x,o.x),ga(e,i.y,s.y,a.y,o.y),ga(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ca=class extends ai{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vo=class extends ai{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends ai{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(ma(e,i.x,s.x,a.x),ma(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends ai{constructor(e=new w,t=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new w){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(ma(e,i.x,s.x,a.x),ma(e,i.y,s.y,a.y),ma(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set($u(o,c.x,l.x,h.x,u.x),$u(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new be().fromArray(i))}return this}},Ho=Object.freeze({__proto__:null,ArcCurve:Go,CatmullRomCurve3:At,CubicBezierCurve:Aa,CubicBezierCurve3:ko,EllipseCurve:ks,LineCurve:Ca,LineCurve3:Vo,QuadraticBezierCurve:Ra,QuadraticBezierCurve3:Ia,SplineCurve:Pa}),Wo=class extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ho[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Ho[i.type]().fromJSON(i))}return this}},Vn=class extends Wo{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ca(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Ra(this.currentPoint.clone(),new be(e,t),new be(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new Aa(this.currentPoint.clone(),new be(e,t),new be(n,i),new be(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Pa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,s,a,o,c),this}absellipse(e,t,n,i,s,a,o,c){let l=new ks(e,t,n,i,s,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},qt=class extends Vn{constructor(e){super(e),this.uuid=pi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Vn().fromJSON(i))}return this}};function zf(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=Qu(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(n&&(s=(function(h,u,d,p){let v=[];for(let g=0,f=u.length;g<f;g++){let m=Qu(h,u[g]*p,g<f-1?u[g+1]*p:h.length,p,!1);m===m.next&&(m.steiner=!0),v.push(qf(m))}v.sort(Wf);for(let g=0;g<v.length;g++)d=Xf(v[g],d);return d})(r,e,s,t)),r.length>80*t){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<i;d+=t){let p=r[d],v=r[d+1];p<o&&(o=p),v<c&&(c=v),p>h&&(h=p),v>u&&(u=v)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return La(s,a,t,o,c,l,0),a}function Qu(r,e,t,n,i){let s;if(i===(function(a,o,c,l){let h=0;for(let u=o,d=c-l;u<c;u+=l)h+=(a[d]-a[u])*(a[u+1]+a[d+1]),d=u;return h})(r,e,t,n)>0)for(let a=e;a<t;a+=n)s=ed(a/n|0,r[a],r[a+1],s);else for(let a=t-n;a>=e;a-=n)s=ed(a/n|0,r[a],r[a+1],s);return s&&Vs(s,s.next)&&(Na(s),s=s.next),s}function Jr(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!Vs(n,n.next)&&vn(n.prev,n,n.next)!==0)n=n.next;else{if(Na(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function La(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(c,l,h,u){let d=c;do d.z===0&&(d.z=xc(d.x,d.y,l,h,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==c);d.prevZ.nextZ=null,d.prevZ=null,(function(p){let v,g=1;do{let f,m=p;p=null;let y=null;for(v=0;m;){v++;let _=m,x=0;for(let b=0;b<g&&(x++,_=_.nextZ,_);b++);let M=g;for(;x>0||M>0&&_;)x!==0&&(M===0||!_||m.z<=_.z)?(f=m,m=m.nextZ,x--):(f=_,_=_.nextZ,M--),y?y.nextZ=f:p=f,f.prevZ=y,y=f;m=_}y.nextZ=null,g*=2}while(v>1)})(d)})(r,n,i,s);let o=r;for(;r.prev!==r.next;){let c=r.prev,l=r.next;if(s?kf(r,n,i,s):Gf(r))e.push(c.i,r.i,l.i),Na(r),r=l.next,o=l.next;else if((r=l)===o){a?a===1?La(r=Vf(Jr(r),e),e,t,n,i,s,2):a===2&&Hf(r,e,t,n,i,s):La(Jr(r),e,t,n,i,s,1);break}}}function Gf(r){let e=r.prev,t=r,n=r.next;if(vn(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(i,s,a),u=Math.min(o,c,l),d=Math.max(i,s,a),p=Math.max(o,c,l),v=n.next;for(;v!==e;){if(v.x>=h&&v.x<=d&&v.y>=u&&v.y<=p&&pa(i,o,s,c,a,l,v.x,v.y)&&vn(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function kf(r,e,t,n){let i=r.prev,s=r,a=r.next;if(vn(i,s,a)>=0)return!1;let o=i.x,c=s.x,l=a.x,h=i.y,u=s.y,d=a.y,p=Math.min(o,c,l),v=Math.min(h,u,d),g=Math.max(o,c,l),f=Math.max(h,u,d),m=xc(p,v,e,t,n),y=xc(g,f,e,t,n),_=r.prevZ,x=r.nextZ;for(;_&&_.z>=m&&x&&x.z<=y;){if(_.x>=p&&_.x<=g&&_.y>=v&&_.y<=f&&_!==i&&_!==a&&pa(o,h,c,u,l,d,_.x,_.y)&&vn(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=p&&x.x<=g&&x.y>=v&&x.y<=f&&x!==i&&x!==a&&pa(o,h,c,u,l,d,x.x,x.y)&&vn(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=m;){if(_.x>=p&&_.x<=g&&_.y>=v&&_.y<=f&&_!==i&&_!==a&&pa(o,h,c,u,l,d,_.x,_.y)&&vn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=p&&x.x<=g&&x.y>=v&&x.y<=f&&x!==i&&x!==a&&pa(o,h,c,u,l,d,x.x,x.y)&&vn(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Vf(r,e){let t=r;do{let n=t.prev,i=t.next.next;!Vs(n,i)&&ip(n,t,t.next,i)&&Da(n,i)&&Da(i,n)&&(e.push(n.i,t.i,i.i),Na(t),Na(t.next),t=r=i),t=t.next}while(t!==r);return Jr(t)}function Hf(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Yf(a,o)){let c=rp(a,o);return a=Jr(a,a.next),c=Jr(c,c.next),La(a,e,t,n,i,s,0),void La(c,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function Wf(r,e){let t=r.x-e.x;return t===0&&(t=r.y-e.y,t===0)&&(t=(r.next.y-r.y)/(r.next.x-r.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function Xf(r,e){let t=(function(i,s){let a=s,o=i.x,c=i.y,l,h=-1/0;if(Vs(i,a))return a;do{if(Vs(i,a.next))return a.next;if(c<=a.y&&c>=a.next.y&&a.next.y!==a.y){let g=a.x+(c-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(g<=o&&g>h&&(h=g,l=a.x<a.next.x?a:a.next,g===o))return l}a=a.next}while(a!==s);if(!l)return null;let u=l,d=l.x,p=l.y,v=1/0;a=l;do{if(o>=a.x&&a.x>=d&&o!==a.x&&np(c<p?o:h,c,d,p,c<p?h:o,c,a.x,a.y)){let g=Math.abs(c-a.y)/(o-a.x);Da(a,i)&&(g<v||g===v&&(a.x>l.x||a.x===l.x&&jf(l,a)))&&(l=a,v=g)}a=a.next}while(a!==u);return l})(r,e);if(!t)return e;let n=rp(t,r);return Jr(n,n.next),Jr(t,t.next)}function jf(r,e){return vn(r.prev,r,e.prev)<0&&vn(e.next,r,r.next)<0}function xc(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function qf(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function np(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function pa(r,e,t,n,i,s,a,o){return!(r===a&&e===o)&&np(r,e,t,n,i,s,a,o)}function Yf(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&ip(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(Da(r,e)&&Da(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(vn(r.prev,r,e.prev)||vn(r,e.prev,e))||Vs(r,e)&&vn(r.prev,r,r.next)>0&&vn(e.prev,e,e.next)>0)}function vn(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Vs(r,e){return r.x===e.x&&r.y===e.y}function ip(r,e,t,n){let i=Eo(vn(r,e,t)),s=Eo(vn(r,e,n)),a=Eo(vn(t,n,r)),o=Eo(vn(t,n,e));return i!==s&&a!==o||!(i!==0||!wo(r,t,e))||!(s!==0||!wo(r,n,e))||!(a!==0||!wo(t,r,n))||!(o!==0||!wo(t,e,n))}function wo(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Eo(r){return r>0?1:r<0?-1:0}function Da(r,e){return vn(r.prev,r,r.next)<0?vn(r,e,r.next)>=0&&vn(r,r.prev,e)>=0:vn(r,e,r.prev)<0||vn(r,r.next,e)<0}function rp(r,e){let t=Mc(r.i,r.x,r.y),n=Mc(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function ed(r,e,t,n){let i=Mc(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Na(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Mc(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var Tc=class{static triangulate(e,t,n=2){return zf(e,t,n)}},Bi=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];td(e),nd(n,e);let a=e.length;t.forEach(td);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,nd(n,t[c]);let o=Tc.triangulate(n,i);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function td(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function nd(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var jt=class r extends dt{constructor(e=new qt([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,c=e.length;o<c;o++)a(e[o]);function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Zf,_,x,M,b,I,B=!1;m&&(_=m.getSpacedPoints(h),B=!0,d=!1,x=m.computeFrenetFrames(h,!1),M=new w,b=new w,I=new w),d||(f=0,p=0,v=0,g=0);let N=o.extractPoints(l),F=N.shape,R=N.holes;if(!Bi.isClockWise(F)){F=F.reverse();for(let V=0,S=R.length;V<S;V++){let L=R[V];Bi.isClockWise(L)&&(R[V]=L.reverse())}}function P(V){let S=10000000000000001e-36,L=V[0];for(let H=1;H<=V.length;H++){let k=H%V.length,fe=V[k],ie=fe.x-L.x,ae=fe.y-L.y,Ue=ie*ie+ae*ae,ke=Math.max(Math.abs(fe.x),Math.abs(fe.y),Math.abs(L.x),Math.abs(L.y));Ue<=S*ke*ke?(V.splice(k,1),H--):L=fe}}P(F),R.forEach(P);let q=R.length,W=F;for(let V=0;V<q;V++){let S=R[V];F=F.concat(S)}function ee(V,S,L){return S||console.error("THREE.ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(S,L)}let he=F.length;function Z(V,S,L){let H,k,fe,ie=V.x-S.x,ae=V.y-S.y,Ue=L.x-V.x,ke=L.y-V.y,Le=ie*ie+ae*ae,Qe=ie*ke-ae*Ue;if(Math.abs(Qe)>Number.EPSILON){let mt=Math.sqrt(Le),_t=Math.sqrt(Ue*Ue+ke*ke),Lt=S.x-ae/mt,Rt=S.y+ie/mt,Mt=((L.x-ke/_t-Lt)*ke-(L.y+Ue/_t-Rt)*Ue)/(ie*ke-ae*Ue);H=Lt+ie*Mt-V.x,k=Rt+ae*Mt-V.y;let Ze=H*H+k*k;if(Ze<=2)return new be(H,k);fe=Math.sqrt(Ze/2)}else{let mt=!1;ie>Number.EPSILON?Ue>Number.EPSILON&&(mt=!0):ie<-Number.EPSILON?Ue<-Number.EPSILON&&(mt=!0):Math.sign(ae)===Math.sign(ke)&&(mt=!0),mt?(H=-ae,k=ie,fe=Math.sqrt(Le)):(H=ie,k=ae,fe=Math.sqrt(Le/2))}return new be(H/fe,k/fe)}let de=[];for(let V=0,S=W.length,L=S-1,H=V+1;V<S;V++,L++,H++)L===S&&(L=0),H===S&&(H=0),de[V]=Z(W[V],W[L],W[H]);let Ne=[],Ge,we,Ve=de.concat();for(let V=0,S=q;V<S;V++){let L=R[V];Ge=[];for(let H=0,k=L.length,fe=k-1,ie=H+1;H<k;H++,fe++,ie++)fe===k&&(fe=0),ie===k&&(ie=0),Ge[H]=Z(L[H],L[fe],L[ie]);Ne.push(Ge),Ve=Ve.concat(Ge)}if(f===0)we=Bi.triangulateShape(W,R);else{let V=[],S=[];for(let L=0;L<f;L++){let H=L/f,k=p*Math.cos(H*Math.PI/2),fe=v*Math.sin(H*Math.PI/2)+g;for(let ie=0,ae=W.length;ie<ae;ie++){let Ue=ee(W[ie],de[ie],fe);Y(Ue.x,Ue.y,-k),H===0&&V.push(Ue)}for(let ie=0,ae=q;ie<ae;ie++){let Ue=R[ie];Ge=Ne[ie];let ke=[];for(let Le=0,Qe=Ue.length;Le<Qe;Le++){let mt=ee(Ue[Le],Ge[Le],fe);Y(mt.x,mt.y,-k),H===0&&ke.push(mt)}H===0&&S.push(ke)}}we=Bi.triangulateShape(V,S)}let Re=we.length,Fe=v+g;for(let V=0;V<he;V++){let S=d?ee(F[V],Ve[V],Fe):F[V];B?(b.copy(x.normals[0]).multiplyScalar(S.x),M.copy(x.binormals[0]).multiplyScalar(S.y),I.copy(_[0]).add(b).add(M),Y(I.x,I.y,I.z)):Y(S.x,S.y,0)}for(let V=1;V<=h;V++)for(let S=0;S<he;S++){let L=d?ee(F[S],Ve[S],Fe):F[S];B?(b.copy(x.normals[V]).multiplyScalar(L.x),M.copy(x.binormals[V]).multiplyScalar(L.y),I.copy(_[V]).add(b).add(M),Y(I.x,I.y,I.z)):Y(L.x,L.y,u/h*V)}for(let V=f-1;V>=0;V--){let S=V/f,L=p*Math.cos(S*Math.PI/2),H=v*Math.sin(S*Math.PI/2)+g;for(let k=0,fe=W.length;k<fe;k++){let ie=ee(W[k],de[k],H);Y(ie.x,ie.y,u+L)}for(let k=0,fe=R.length;k<fe;k++){let ie=R[k];Ge=Ne[k];for(let ae=0,Ue=ie.length;ae<Ue;ae++){let ke=ee(ie[ae],Ge[ae],H);B?Y(ke.x,ke.y+_[h-1].y,_[h-1].x+L):Y(ke.x,ke.y,u+L)}}}function Pe(V,S){let L=V.length;for(;--L>=0;){let H=L,k=L-1;k<0&&(k=V.length-1);for(let fe=0,ie=h+2*f;fe<ie;fe++){let ae=he*fe,Ue=he*(fe+1);E(S+H+ae,S+k+ae,S+k+Ue,S+H+Ue)}}}function Y(V,S,L){c.push(V),c.push(S),c.push(L)}function re(V,S,L){C(V),C(S),C(L);let H=i.length/3,k=y.generateTopUV(n,i,H-3,H-2,H-1);j(k[0]),j(k[1]),j(k[2])}function E(V,S,L,H){C(V),C(S),C(H),C(S),C(L),C(H);let k=i.length/3,fe=y.generateSideWallUV(n,i,k-6,k-3,k-2,k-1);j(fe[0]),j(fe[1]),j(fe[3]),j(fe[1]),j(fe[2]),j(fe[3])}function C(V){i.push(c[3*V+0]),i.push(c[3*V+1]),i.push(c[3*V+2])}function j(V){s.push(V.x),s.push(V.y)}(function(){let V=i.length/3;if(d){let S=0,L=he*S;for(let H=0;H<Re;H++){let k=we[H];re(k[2]+L,k[1]+L,k[0]+L)}S=h+2*f,L=he*S;for(let H=0;H<Re;H++){let k=we[H];re(k[0]+L,k[1]+L,k[2]+L)}}else{for(let S=0;S<Re;S++){let L=we[S];re(L[2],L[1],L[0])}for(let S=0;S<Re;S++){let L=we[S];re(L[0]+he*h,L[1]+he*h,L[2]+he*h)}}n.addGroup(V,i.length/3-V,0)})(),(function(){let V=i.length/3,S=0;Pe(W,S),S+=W.length;for(let L=0,H=R.length;L<H;L++){let k=R[L];Pe(k,S),S+=k.length}n.addGroup(V,i.length/3-V,1)})()}this.setAttribute("position",new Ae(i,3)),this.setAttribute("uv",new Ae(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ho[i.type]().fromJSON(i)),new r(n,e.options)}},Zf={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],c=e[3*n+1],l=e[3*i],h=e[3*i+1];return[new be(s,a),new be(o,c),new be(l,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*i],p=e[3*i+1],v=e[3*i+2],g=e[3*s],f=e[3*s+1],m=e[3*s+2];return Math.abs(o-h)<Math.abs(a-l)?[new be(a,1-c),new be(l,1-u),new be(d,1-v),new be(g,1-m)]:[new be(o,1-c),new be(h,1-u),new be(p,1-v),new be(f,1-m)]}},Xo=class r extends Er{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},or=class r extends dt{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Bt(i,0,2*Math.PI);let s=[],a=[],o=[],c=[],l=[],h=1/t,u=new w,d=new be,p=new w,v=new w,g=new w,f=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:f=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,p.x=1*m,p.y=-f,p.z=0*m,g.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:f=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,p.x=1*m,p.y=-f,p.z=0*m,v.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),c.push(p.x,p.y,p.z),g.copy(v)}for(let y=0;y<=t;y++){let _=n+y*h*i,x=Math.sin(_),M=Math.cos(_);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*x,u.y=e[b].y,u.z=e[b].x*M,a.push(u.x,u.y,u.z),d.x=y/t,d.y=b/(e.length-1),o.push(d.x,d.y);let I=c[3*b+0]*x,B=c[3*b+1],N=c[3*b+0]*M;l.push(I,B,N)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){let x=_+y*e.length,M=x,b=x+e.length,I=x+e.length+1,B=x+1;s.push(M,b,B),s.push(I,B,b)}this.setIndex(s),this.setAttribute("position",new Ae(a,3)),this.setAttribute("uv",new Ae(o,2)),this.setAttribute("normal",new Ae(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Hs=class r extends Er{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Kt=class r extends dt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,d=t/c,p=[],v=[],g=[],f=[];for(let m=0;m<h;m++){let y=m*d-a;for(let _=0;_<l;_++){let x=_*u-s;v.push(x,-y,0),g.push(0,0,1),f.push(_/o),f.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<o;y++){let _=y+l*m,x=y+l*(m+1),M=y+1+l*(m+1),b=y+1+l*m;p.push(_,x,b),p.push(x,M,b)}this.setIndex(p),this.setAttribute("position",new Ae(v,3)),this.setAttribute("normal",new Ae(g,3)),this.setAttribute("uv",new Ae(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},jo=class r extends dt{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/(i=Math.max(1,i)),p=new w,v=new be;for(let g=0;g<=i;g++){for(let f=0;f<=n;f++){let m=s+f/n*a;p.x=u*Math.cos(m),p.y=u*Math.sin(m),c.push(p.x,p.y,p.z),l.push(0,0,1),v.x=(p.x/t+1)/2,v.y=(p.y/t+1)/2,h.push(v.x,v.y)}u+=d}for(let g=0;g<i;g++){let f=g*(n+1);for(let m=0;m<n;m++){let y=m+f,_=y,x=y+n+1,M=y+n+2,b=y+1;o.push(_,x,b),o.push(x,M,b)}}this.setIndex(o),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(l,3)),this.setAttribute("uv",new Ae(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},lr=class r extends dt{constructor(e=new qt([new be(0,.5),new be(-.5,-.5),new be(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let u=i.length/3,d=h.extractPoints(t),p=d.shape,v=d.holes;Bi.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,m=v.length;f<m;f++){let y=v[f];Bi.isClockWise(y)===!0&&(v[f]=y.reverse())}let g=Bi.triangulateShape(p,v);for(let f=0,m=v.length;f<m;f++){let y=v[f];p=p.concat(y)}for(let f=0,m=p.length;f<m;f++){let y=p[f];i.push(y.x,y.y,0),s.push(0,0,1),a.push(y.x,y.y)}for(let f=0,m=g.length;f<m;f++){let y=g[f],_=y[0]+u,x=y[1]+u,M=y[2]+u;n.push(_,x,M),c+=3}}this.setIndex(n),this.setAttribute("position",new Ae(i,3)),this.setAttribute("normal",new Ae(s,3)),this.setAttribute("uv",new Ae(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},Gt=class r extends dt{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new w,d=new w,p=[],v=[],g=[],f=[];for(let m=0;m<=n;m++){let y=[],_=m/n,x=0;m===0&&a===0?x=.5/t:m===n&&c===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let b=M/t;u.x=-e*Math.cos(i+b*s)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(i+b*s)*Math.sin(a+_*o),v.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),f.push(b+x,1-_),y.push(l++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let _=h[m][y+1],x=h[m][y],M=h[m+1][y],b=h[m+1][y+1];(m!==0||a>0)&&p.push(_,x,b),(m!==n-1||c<Math.PI)&&p.push(x,M,b)}this.setIndex(p),this.setAttribute("position",new Ae(v,3)),this.setAttribute("normal",new Ae(g,3)),this.setAttribute("uv",new Ae(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},qo=class r extends Er{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},kt=class r extends dt{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],c=[],l=[],h=new w,u=new w,d=new w;for(let p=0;p<=n;p++)for(let v=0;v<=i;v++){let g=v/i*s,f=p/n*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(g),u.y=(e+t*Math.cos(f))*Math.sin(g),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(v/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let v=1;v<=i;v++){let g=(i+1)*p+v-1,f=(i+1)*(p-1)+v-1,m=(i+1)*(p-1)+v,y=(i+1)*p+v;a.push(g,f,y),a.push(f,m,y)}this.setIndex(a),this.setAttribute("position",new Ae(o,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Yo=class r extends dt{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],c=[],l=[],h=[],u=new w,d=new w,p=new w,v=new w,g=new w,f=new w,m=new w;for(let _=0;_<=n;++_){let x=_/n*s*Math.PI*2;y(x,s,a,e,p),y(x+.01,s,a,e,v),f.subVectors(v,p),m.addVectors(v,p),g.crossVectors(f,m),m.crossVectors(g,f),g.normalize(),m.normalize();for(let M=0;M<=i;++M){let b=M/i*Math.PI*2,I=-t*Math.cos(b),B=t*Math.sin(b);u.x=p.x+(I*m.x+B*g.x),u.y=p.y+(I*m.y+B*g.y),u.z=p.z+(I*m.z+B*g.z),c.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),l.push(d.x,d.y,d.z),h.push(_/n),h.push(M/i)}}for(let _=1;_<=n;_++)for(let x=1;x<=i;x++){let M=(i+1)*(_-1)+(x-1),b=(i+1)*_+(x-1),I=(i+1)*_+x,B=(i+1)*(_-1)+x;o.push(M,b,B),o.push(b,I,B)}function y(_,x,M,b,I){let B=Math.cos(_),N=Math.sin(_),F=M/x*_,R=Math.cos(F);I.x=b*(2+R)*.5*B,I.y=b*(2+R)*N*.5,I.z=b*Math.sin(F)*.5}this.setIndex(o),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(l,3)),this.setAttribute("uv",new Ae(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Ct=class r extends dt{constructor(e=new Ia(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new w,c=new w,l=new be,h=new w,u=[],d=[],p=[],v=[];function g(f){h=e.getPointAt(f/t,h);let m=a.normals[f],y=a.binormals[f];for(let _=0;_<=i;_++){let x=_/i*Math.PI*2,M=Math.sin(x),b=-Math.cos(x);c.x=b*m.x+M*y.x,c.y=b*m.y+M*y.y,c.z=b*m.z+M*y.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)g(f);g(s===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let m=0;m<=i;m++)l.x=f/t,l.y=m/i,p.push(l.x,l.y)})(),(function(){for(let f=1;f<=t;f++)for(let m=1;m<=i;m++){let y=(i+1)*(f-1)+(m-1),_=(i+1)*f+(m-1),x=(i+1)*f+m,M=(i+1)*(f-1)+m;v.push(y,_,M),v.push(_,x,M)}})()})(),this.setIndex(v),this.setAttribute("position",new Ae(u,3)),this.setAttribute("normal",new Ae(d,3)),this.setAttribute("uv",new Ae(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Ho[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Zo=class extends dt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new w,s=new w;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],d=u.start;for(let p=d,v=d+u.count;p<v;p+=3)for(let g=0;g<3;g++){let f=o.getX(p+g),m=o.getX(p+(g+1)%3);i.fromBufferAttribute(a,f),s.fromBufferAttribute(a,m),id(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,u=3*o+(l+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),id(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ae(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function id(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var xg=Object.freeze({__proto__:null,BoxGeometry:st,CapsuleGeometry:zs,CircleGeometry:ti,ConeGeometry:Gs,CylinderGeometry:nt,DodecahedronGeometry:Fo,EdgesGeometry:zo,ExtrudeGeometry:jt,IcosahedronGeometry:Xo,LatheGeometry:or,OctahedronGeometry:Hs,PlaneGeometry:Kt,PolyhedronGeometry:Er,RingGeometry:jo,ShapeGeometry:lr,SphereGeometry:Gt,TetrahedronGeometry:qo,TorusGeometry:kt,TorusKnotGeometry:Yo,TubeGeometry:Ct,WireframeGeometry:Zo}),$r=class extends Zn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Je(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var Et=class extends Zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jt=class extends Et{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Bt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ar=class extends Zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ko=class extends Zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ao(r,e){return r&&r.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r):r}function Kf(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Jf(r){let e=r.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort(function(n,i){return r[n]-r[i]}),t}function rd(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let c=0;c!==e;++c)i[a++]=r[o+c]}return i}function sp(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}var cr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jo=class extends cr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fc,endingEnd:fc}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case mc:s=e,o=2*t-n;break;case gc:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case mc:a=e,c=2*n-t;break;case gc:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=.5*(n-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,v=(n-t)/(i-t),g=v*v,f=g*v,m=-d*f+2*d*g-d*v,y=(1+d)*f+(-1.5-2*d)*g+(-.5+d)*v+1,_=(-1-p)*f+(1.5+p)*g+.5*v,x=p*f-p*g;for(let M=0;M!==o;++M)s[M]=m*a[h+M]+y*a[l+M]+_*a[c+M]+x*a[u+M];return s}},$o=class extends cr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[l+d]*u+a[c+d]*h;return s}},Qo=class extends cr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Qn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ao(t,this.TimeBufferType),this.values=Ao(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ao(e.times,Array),values:Ao(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case kr:t=this.InterpolantFactoryMethodDiscrete;break;case Vr:t=this.InterpolantFactoryMethodLinear;break;case Co:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return Vr;case this.InterpolantFactoryMethodSmooth:return Co}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&Kf(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Co,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(i)c=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let v=t[h+p];if(v!==t[u+p]||v!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Qn.prototype.ValueTypeName="",Qn.prototype.TimeBufferType=Float32Array,Qn.prototype.ValueBufferType=Float32Array,Qn.prototype.DefaultInterpolation=Vr;var tr=class extends Qn{constructor(e,t,n){super(e,t,n)}};tr.prototype.ValueTypeName="bool",tr.prototype.ValueBufferType=Array,tr.prototype.DefaultInterpolation=kr,tr.prototype.InterpolantFactoryMethodLinear=void 0,tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends Qn{constructor(e,t,n,i){super(e,t,n,i)}};Ua.prototype.ValueTypeName="color";var Fi=class extends Qn{constructor(e,t,n,i){super(e,t,n,i)}};Fi.prototype.ValueTypeName="number";var el=class extends cr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)Pn.slerpFlat(s,0,a,l-o,a,l,c);return s}},zi=class extends Qn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new el(this.times,this.values,this.getValueSize(),e)}};zi.prototype.ValueTypeName="quaternion",zi.prototype.InterpolantFactoryMethodSmooth=void 0;var nr=class extends Qn{constructor(e,t,n){super(e,t,n)}};nr.prototype.ValueTypeName="string",nr.prototype.ValueBufferType=Array,nr.prototype.DefaultInterpolation=kr,nr.prototype.InterpolantFactoryMethodLinear=void 0,nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Qn{constructor(e,t,n,i){super(e,t,n,i)}};Gi.prototype.ValueTypeName="vector";var Ba=class{constructor(e="",t=-1,n=[],i=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=pi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push($f(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(Qn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);let h=Jf(c);c=rd(c,1,h),l=rd(l,1,h),i||c[0]!==0||(c.push(s),l.push(l[0])),a.push(new Fi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,u,d,p,v){if(d.length!==0){let g=[],f=[];sp(d,g,f,p),g.length!==0&&v.push(new h(u,g,f))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let u=l[h].keys;if(u&&u.length!==0)if(u[0].morphTargets){let d={},p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let v=0;v<u[p].morphTargets.length;v++)d[u[p].morphTargets[v]]=-1;for(let v in d){let g=[],f=[];for(let m=0;m!==u[p].morphTargets.length;++m){let y=u[p];g.push(y.time),f.push(y.morphTarget===v?1:0)}i.push(new Fi(".morphTargetInfluence["+v+"]",g,f))}c=d.length*a}else{let d=".bones["+t[h].name+"]";n(Gi,d+".position",u,"pos",i),n(zi,d+".quaternion",u,"rot",i),n(Gi,d+".scale",u,"scl",i)}}return i.length===0?null:new this(s,c,i,o)}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let i=this.tracks[t];e=Math.max(e,i.times[i.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function $f(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=(function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Fi;case"vector":case"vector2":case"vector3":case"vector4":return Gi;case"color":return Ua;case"quaternion":return zi;case"bool":case"boolean":return tr;case"string":return nr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)})(r.type);if(r.times===void 0){let t=[],n=[];sp(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var Oi={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},tl=class{constructor(e,t,n){let i=this,s,a=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){c++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,c),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,c),o===c&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],v=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ap=new tl,ki=class{constructor(e){this.manager=e!==void 0?e:ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ki.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qi={},bc=class extends Error{constructor(e,t){super(e),this.response=t}},Ws=class extends ki{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Oi.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Qi[e]!==void 0)return void Qi[e].push({onLoad:t,onProgress:n,onError:i});Qi[e]=[],Qi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Qi[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=d?parseInt(d):0,v=p!==0,g=0,f=new ReadableStream({start(m){(function y(){u.read().then(({done:_,value:x})=>{if(_)m.close();else{g+=x.byteLength;let M=new ProgressEvent("progress",{lengthComputable:v,loaded:g,total:p});for(let b=0,I=h.length;b<I;b++){let B=h[b];B.onProgress&&B.onProgress(M)}m.enqueue(x),y()}},_=>{m.error(_)})})()}});return new Response(f)}throw new bc(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Oi.add(`file:${e}`,l);let h=Qi[e];delete Qi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=Qi[e];if(h===void 0)throw this.manager.itemError(e),l;delete Qi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var As=new WeakMap,nl=class extends ki{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Oi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=As.get(a);u===void 0&&(u=[],As.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=Ps("img");function c(){h(),t&&t(this);let u=As.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}As.delete(this),s.manager.itemEnd(e)}function l(u){h(),i&&i(u),Oi.remove(`image:${e}`);let d=As.get(this)||[];for(let p=0;p<d.length;p++){let v=d[p];v.onError&&v.onError(u)}As.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Oi.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var Cr=class extends ki{constructor(e){super(e)}load(e,t,n,i){let s=new In,a=new nl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},Qr=class extends mn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},oi=class extends Qr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},cc=new ut,sd=new w,ad=new w,Oa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=Hi,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;sd.setFromMatrixPosition(e.matrixWorld),t.position.copy(sd),ad.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ad),t.updateMatrixWorld(),cc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sc=class extends Oa{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=2*Hr*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;n===t.fov&&i===t.aspect&&s===t.far||(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},es=class extends Qr{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Sc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},od=new ut,da=new w,hc=new w,wc=class extends Oa{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new be(4,2),this._viewportCount=6,this._viewports=[new Zt(2,1,1,1),new Zt(0,1,1,1),new Zt(3,1,1,1),new Zt(1,1,1,1),new Zt(3,0,1,1),new Zt(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),da.setFromMatrixPosition(e.matrixWorld),n.position.copy(da),hc.copy(n.position),hc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(hc),n.updateMatrixWorld(),i.makeTranslation(-da.x,-da.y,-da.z),od.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(od,n.coordinateSystem,n.reversedDepth)}},ts=class extends Qr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new wc}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},hr=class extends Ns{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ec=class extends Oa{constructor(){super(new hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hn=class extends Qr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new Ec}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ur=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var uc=new WeakMap,Fa=class extends ki{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Oi.get(`image-bitmap:${e}`);if(a!==void 0)return s.manager.itemStart(e),a.then?void a.then(l=>{if(uc.has(a)!==!0)return t&&t(l),s.manager.itemEnd(e),l;i&&i(uc.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)}):(setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a);let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Oi.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){i&&i(l),uc.set(c,l),Oi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Oi.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Mg=new ut,Tg=new ut,bg=new ut;var il=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Sg=new w,wg=new Pn,Eg=new w,Ag=new w,Cg=new w;var Rg=new w,Ig=new Pn,Pg=new w,Lg=new w;var _h="\\[\\]\\.:\\/",Qf=new RegExp("["+_h+"]","g"),dc="[^"+_h+"]",em="[^"+_h.replace("\\.","")+"]",tm=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",dc)+/(WCOD+)?/.source.replace("WCOD",em)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dc)+"$"),nm=["material","materials","bones","map"],hn=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qf,"")}static parseTrackName(e){let t=tm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);nm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hn.Composite=class{constructor(r,e,t){let n=t||hn.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},hn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},hn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},hn.prototype.GetterByBindingType=[hn.prototype._getValue_direct,hn.prototype._getValue_array,hn.prototype._getValue_arrayElement,hn.prototype._getValue_toArray],hn.prototype.SetterByBindingTypeAndVersioning=[[hn.prototype._setValue_direct,hn.prototype._setValue_direct_setNeedsUpdate,hn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_array,hn.prototype._setValue_array_setNeedsUpdate,hn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_arrayElement,hn.prototype._setValue_arrayElement_setNeedsUpdate,hn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_fromArray,hn.prototype._setValue_fromArray_setNeedsUpdate,hn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dg=new Float32Array(1);var Ng=new ut;var Ug=new be;var Bg=new w,Og=new w,Fg=new w,zg=new w,Gg=new w,kg=new w,Vg=new w;var Hg=new w;var Wg=new w,Xg=new ut,jg=new ut;var qg=new w,Yg=new Je,Zg=new Je;var Kg=new w,Jg=new w,$g=new w;var Qg=new w,e1=new Ns;var t1=new Sn;var n1=new w;function xh(r,e,t,n){let i=(function(s){switch(s){case Hi:case Lc:return{byteLength:1,components:1};case Zs:case Dc:case Pr:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case rs:case fl:case gi:return{byteLength:4,components:1};case Nc:case Uc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(t){case 1021:return r*e;case vl:case yl:return r*e/i.components*i.byteLength;case 1030:case 1031:return r*e*2/i.components*i.byteLength;case 1022:return r*e*3/i.components*i.byteLength;case vi:case 1033:return r*e*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(r/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ip(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function rm(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(r.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let i=e.get(t);if(i===void 0)e.set(t,(function(s,a){let o=s.array,c=s.usage,l=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(a,h),r.bufferData(a,o,c),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=r.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:l}})(t,n));else if(i.version<t.version){if(i.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let c=a.array,l=a.updateRanges;if(r.bindBuffer(o,s),l.length===0)r.bufferSubData(o,0,c);else{l.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<l.length;u++){let d=l[h],p=l[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,l[h]=p)}l.length=h+1;for(let u=0,d=l.length;u<d;u++){let p=l[u];r.bufferSubData(o,p.start*c.BYTES_PER_ELEMENT,c,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(i.buffer,t,n),i.version=t.version}}}}var Ot={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Ke={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},Wi={basic:{uniforms:Wn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Wn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new Je(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Wn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Wn([Ke.common,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.roughnessmap,Ke.metalnessmap,Ke.fog,Ke.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Wn([Ke.common,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.gradientmap,Ke.fog,Ke.lights,{emissive:{value:new Je(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Wn([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Wn([Ke.points,Ke.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Wn([Ke.common,Ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Wn([Ke.common,Ke.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Wn([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Wn([Ke.sprite,Ke.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:Wn([Ke.common,Ke.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:Wn([Ke.lights,Ke.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};Wi.physical={uniforms:Wn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};var bl={r:0,b:0,g:0},os=new Ai,sm=new ut;function am(r,e,t,n,i,s,a){let o=new Je(0),c,l,h=s===!0?0:1,u=null,d=0,p=null;function v(f){let m=f.isScene===!0?f.background:null;return m&&m.isTexture&&(m=(f.backgroundBlurriness>0?t:e).get(m)),m}function g(f,m){f.getRGB(bl,vh(r)),n.buffers.color.setClear(bl.r,bl.g,bl.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(f,m=1){o.set(f),h=m,g(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,g(o,h)},render:function(f){let m=!1,y=v(f);y===null?g(o,h):y&&y.isColor&&(g(y,1),m=!0);let _=r.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||m)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(f,m){let y=v(m);y&&(y.isCubeTexture||y.mapping===Va)?(l===void 0&&(l=new rt(new st(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:as(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,x,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),os.copy(m.backgroundRotation),os.x*=-1,os.y*=-1,os.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),l.material.uniforms.envMap.value=y,l.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(sm.makeRotationFromEuler(os)),l.material.toneMapped=Wt.getTransfer(y.colorSpace)!==nn,u===y&&d===y.version&&p===r.toneMapping||(l.material.needsUpdate=!0,u=y,d=y.version,p=r.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new rt(new Kt(2,2),new ei({name:"BackgroundMaterial",uniforms:as(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Rr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=Wt.getTransfer(y.colorSpace)!==nn,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),u===y&&d===y.version&&p===r.toneMapping||(c.material.needsUpdate=!0,u=y,d=y.version,p=r.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function om(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=l(null),s=i,a=!1;function o(m){return r.bindVertexArray(m)}function c(m){return r.deleteVertexArray(m)}function l(m){let y=[],_=[],x=[];for(let M=0;M<t;M++)y[M]=0,_[M]=0,x[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:_,attributeDivisors:x,object:m,attributes:{},index:null}}function h(){let m=s.newAttributes;for(let y=0,_=m.length;y<_;y++)m[y]=0}function u(m){d(m,0)}function d(m,y){let _=s.newAttributes,x=s.enabledAttributes,M=s.attributeDivisors;_[m]=1,x[m]===0&&(r.enableVertexAttribArray(m),x[m]=1),M[m]!==y&&(r.vertexAttribDivisor(m,y),M[m]=y)}function p(){let m=s.newAttributes,y=s.enabledAttributes;for(let _=0,x=y.length;_<x;_++)y[_]!==m[_]&&(r.disableVertexAttribArray(_),y[_]=0)}function v(m,y,_,x,M,b,I){I===!0?r.vertexAttribIPointer(m,y,_,M,b):r.vertexAttribPointer(m,y,_,x,M,b)}function g(){f(),a=!0,s!==i&&(s=i,o(s.object))}function f(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(m,y,_,x,M){let b=!1,I=(function(B,N,F){let R=F.wireframe===!0,P=n[B.id];P===void 0&&(P={},n[B.id]=P);let q=P[N.id];q===void 0&&(q={},P[N.id]=q);let W=q[R];return W===void 0&&(W=l(r.createVertexArray()),q[R]=W),W})(x,_,y);s!==I&&(s=I,o(s.object)),b=(function(B,N,F,R){let P=s.attributes,q=N.attributes,W=0,ee=F.getAttributes();for(let he in ee)if(ee[he].location>=0){let Z=P[he],de=q[he];if(de===void 0&&(he==="instanceMatrix"&&B.instanceMatrix&&(de=B.instanceMatrix),he==="instanceColor"&&B.instanceColor&&(de=B.instanceColor)),Z===void 0||Z.attribute!==de||de&&Z.data!==de.data)return!0;W++}return s.attributesNum!==W||s.index!==R})(m,x,_,M),b&&(function(B,N,F,R){let P={},q=N.attributes,W=0,ee=F.getAttributes();for(let he in ee)if(ee[he].location>=0){let Z=q[he];Z===void 0&&(he==="instanceMatrix"&&B.instanceMatrix&&(Z=B.instanceMatrix),he==="instanceColor"&&B.instanceColor&&(Z=B.instanceColor));let de={};de.attribute=Z,Z&&Z.data&&(de.data=Z.data),P[he]=de,W++}s.attributes=P,s.attributesNum=W,s.index=R})(m,x,_,M),M!==null&&e.update(M,r.ELEMENT_ARRAY_BUFFER),(b||a)&&(a=!1,(function(B,N,F,R){h();let P=R.attributes,q=F.getAttributes(),W=N.defaultAttributeValues;for(let ee in q){let he=q[ee];if(he.location>=0){let Z=P[ee];if(Z===void 0&&(ee==="instanceMatrix"&&B.instanceMatrix&&(Z=B.instanceMatrix),ee==="instanceColor"&&B.instanceColor&&(Z=B.instanceColor)),Z!==void 0){let de=Z.normalized,Ne=Z.itemSize,Ge=e.get(Z);if(Ge===void 0)continue;let we=Ge.buffer,Ve=Ge.type,Re=Ge.bytesPerElement,Fe=Ve===r.INT||Ve===r.UNSIGNED_INT||Z.gpuType===fl;if(Z.isInterleavedBufferAttribute){let Pe=Z.data,Y=Pe.stride,re=Z.offset;if(Pe.isInstancedInterleavedBuffer){for(let E=0;E<he.locationSize;E++)d(he.location+E,Pe.meshPerAttribute);B.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Pe.meshPerAttribute*Pe.count)}else for(let E=0;E<he.locationSize;E++)u(he.location+E);r.bindBuffer(r.ARRAY_BUFFER,we);for(let E=0;E<he.locationSize;E++)v(he.location+E,Ne/he.locationSize,Ve,de,Y*Re,(re+Ne/he.locationSize*E)*Re,Fe)}else{if(Z.isInstancedBufferAttribute){for(let Pe=0;Pe<he.locationSize;Pe++)d(he.location+Pe,Z.meshPerAttribute);B.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Pe=0;Pe<he.locationSize;Pe++)u(he.location+Pe);r.bindBuffer(r.ARRAY_BUFFER,we);for(let Pe=0;Pe<he.locationSize;Pe++)v(he.location+Pe,Ne/he.locationSize,Ve,de,Ne*Re,Ne/he.locationSize*Pe*Re,Fe)}}else if(W!==void 0){let de=W[ee];if(de!==void 0)switch(de.length){case 2:r.vertexAttrib2fv(he.location,de);break;case 3:r.vertexAttrib3fv(he.location,de);break;case 4:r.vertexAttrib4fv(he.location,de);break;default:r.vertexAttrib1fv(he.location,de)}}}}p()})(m,y,_,x),M!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(M).buffer))},reset:g,resetDefaultState:f,dispose:function(){g();for(let m in n){let y=n[m];for(let _ in y){let x=y[_];for(let M in x)c(x[M].object),delete x[M];delete y[_]}delete n[m]}},releaseStatesOfGeometry:function(m){if(n[m.id]===void 0)return;let y=n[m.id];for(let _ in y){let x=y[_];for(let M in x)c(x[M].object),delete x[M];delete y[_]}delete n[m.id]},releaseStatesOfProgram:function(m){for(let y in n){let _=n[y];if(_[m.id]===void 0)continue;let x=_[m.id];for(let M in x)c(x[M].object),delete x[M];delete _[m.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function lm(r,e,t){let n;function i(s,a,o){o!==0&&(r.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){r.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=i,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let c=0;for(let l=0;l<o;l++)c+=a[l];t.update(c,n,1)},this.renderMultiDrawInstances=function(s,a,o,c){if(o===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<s.length;h++)i(s[h],a[h],c[h]);else{l.multiDrawArraysInstancedWEBGL(n,s,0,a,0,c,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*c[u];t.update(h,n,1)}}}function cm(r,e,t,n){let i;function s(d){if(d==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let c=t.logarithmicDepthBuffer===!0,l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:s,textureFormatReadable:function(d){return d===vi||n.convert(d)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===Pr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Hi&&n.convert(d)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==gi&&!p)},precision:a,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:h,maxVertexTextures:u,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function hm(r){let e=this,t=null,n=0,i=!1,s=!1,a=new Ui,o=new Pt,c={value:null,needsUpdate:!1};function l(h,u,d,p){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=c.value,p!==!0||g===null){let f=d+4*v,m=u.matrixWorldInverse;o.getNormalMatrix(m),(g===null||g.length<f)&&(g=new Float32Array(f));for(let y=0,_=d;y!==v;++y,_+=4)a.copy(h[y]).applyMatrix4(m,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=l(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,f=r.get(h);if(!i||p===null||p.length===0||s&&!g)s?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let m=s?0:n,y=4*m,_=f.clippingState||null;c.value=_,_=l(p,u,y,d);for(let x=0;x!==y;++x)_[x]=t[x];f.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=m}}}function um(r){let e=new WeakMap;function t(i,s){return s===ul?i.mapping=qs:s===dl&&(i.mapping=ns),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===ul||s===dl){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new No(a.height);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var op=[.125,.215,.35,.446,.526,.582],ja=20,Mh=new hr,lp=new Je,Th=null,bh=0,Sh=0,wh=!1,cs=(1+Math.sqrt(5))/2,Qs=1/cs,cp=[new w(-cs,Qs,0),new w(cs,Qs,0),new w(-Qs,0,cs),new w(Qs,0,cs),new w(0,cs,-Qs),new w(0,cs,Qs),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)],dm=new w,Lr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){let{size:a=256,position:o=dm}=s;Th=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=up(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Th,bh,Sh),this._renderer.xr.enabled=wh,e.scissorTest=!1,Sl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qs||e.mapping===ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Th=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Bn,minFilter:Bn,generateMipmaps:!1,type:Pr,format:vi,colorSpace:On,depthBuffer:!1},i=hp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hp(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],c=[],l=[],h=a,u=a-4+1+op.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);c.push(p);let v=1/p;d>a-4?v=op[d-a+4-1]:d===0&&(v=0),l.push(v);let g=1/(p-2),f=-g,m=1+g,y=[f,f,m,f,m,m,f,f,m,m,f,m],_=6,x=6,M=3,b=2,I=1,B=new Float32Array(M*x*_),N=new Float32Array(b*x*_),F=new Float32Array(I*x*_);for(let P=0;P<_;P++){let q=P%3*2/3-1,W=P>2?0:-1,ee=[q,W,0,q+2/3,W,0,q+2/3,W+1,0,q,W,0,q+2/3,W+1,0,q,W+1,0];B.set(ee,M*x*P),N.set(y,b*x*P);let he=[P,P,P,P,P,P];F.set(he,I*x*P)}let R=new dt;R.setAttribute("position",new gn(B,M)),R.setAttribute("uv",new gn(N,b)),R.setAttribute("faceIndex",new gn(F,I)),o.push(R),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(s)),this._blurMaterial=(function(a,o,c){let l=new Float32Array(ja),h=new w(0,1,0);return new ei({name:"SphericalGaussianBlur",defines:{n:ja,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Uh(),fragmentShader:`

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
		`,blending:Ir,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new rt(this._lodPlanes[0],e);this._renderer.compile(t,Mh)}_sceneToCubeUV(e,t,n,i,s){let a=new sn(90,1,t,n),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,u=l.toneMapping;l.getClearColor(lp),l.toneMapping=dr,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(i),l.clearDepth(),l.setRenderTarget(null));let d=new yn({name:"PMREM.Background",side:li,depthWrite:!1,depthTest:!1}),p=new rt(new st,d),v=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,v=!0):(d.color.copy(lp),v=!0);for(let f=0;f<6;f++){let m=f%3;m===0?(a.up.set(0,o[f],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+c[f],s.y,s.z)):m===1?(a.up.set(0,0,o[f]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+c[f],s.z)):(a.up.set(0,o[f],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+c[f]));let y=this._cubeSize;Sl(i,m*y,f>2?y:0,y,y),l.setRenderTarget(i),v&&l.render(p,a),l.render(e,a)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=u,l.autoClear=h,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===qs||e.mapping===ns;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=dp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=up());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new rt(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Sl(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,Mh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=cp[(i-s-1)%cp.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new rt(this._lodPlanes[i],l),u=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,v=s/p,g=isFinite(s)?1+Math.floor(3*v):ja;g>ja&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let f=[],m=0;for(let x=0;x<ja;++x){let M=x/v,b=Math.exp(-M*M/2);f.push(b),x===0?m+=b:x<g&&(m+=2*b)}for(let x=0;x<f.length;x++)f[x]=f[x]/m;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=p,u.mipInt.value=y-n;let _=this._sizeLods[i];Sl(t,3*_*(i>y-4?i-y+4:0),4*(this._cubeSize-_),3*_,2*_),c.setRenderTarget(t),c.render(h,Mh)}};function hp(r,e,t){let n=new fi(r,e,t);return n.texture.mapping=Va,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sl(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function up(){return new ei({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uh(),fragmentShader:`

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
		`,blending:Ir,depthTest:!1,depthWrite:!1})}function dp(){return new ei({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ir,depthTest:!1,depthWrite:!1})}function Uh(){return`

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
	`}function pm(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===ul||s===dl,o=s===qs||s===ns;if(a||o){let c=e.get(i),l=c!==void 0?c.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==l)return t===null&&(t=new Lr(r)),c=a?t.fromEquirectangular(i,c):t.fromCubemap(i,c),c.texture.pmremVersion=i.pmremVersion,e.set(i,c),c.texture;if(c!==void 0)return c.texture;{let h=i.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new Lr(r)),c=a?t.fromEquirectangular(i):t.fromCubemap(i),c.texture.pmremVersion=i.pmremVersion,e.set(i,c),i.addEventListener("dispose",n),c.texture):null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function fm(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ls("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function mm(r,e,t,n){let i={},s=new WeakMap;function a(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let u in l.attributes)e.remove(l.attributes[u]);l.removeEventListener("dispose",a),delete i[l.id];let h=s.get(l);h&&(e.remove(h),s.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,u=c.attributes.position,d=0;if(h!==null){let g=h.array;d=h.version;for(let f=0,m=g.length;f<m;f+=3){let y=g[f+0],_=g[f+1],x=g[f+2];l.push(y,_,_,x,x,y)}}else{if(u===void 0)return;{let g=u.array;d=u.version;for(let f=0,m=g.length/3-1;f<m;f+=3){let y=f+0,_=f+1,x=f+2;l.push(y,_,_,x,x,y)}}}let p=new(gh(l)?Ma:Xr)(l,1);p.version=d;let v=s.get(c);v&&e.remove(v),s.set(c,p)}return{get:function(c,l){return i[l.id]===!0||(l.addEventListener("dispose",a),i[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let h in l)e.update(l[h],r.ARRAY_BUFFER)},getWireframeAttribute:function(c){let l=s.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return s.get(c)}}}function gm(r,e,t){let n,i,s;function a(o,c,l){l!==0&&(r.drawElementsInstanced(n,c,i,o*s,l),t.update(c,n,l))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,s=o.bytesPerElement},this.render=function(o,c){r.drawElements(n,c,i,o*s),t.update(c,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,i,o,0,l);let h=0;for(let u=0;u<l;u++)h+=c[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,c,l,h){if(l===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,c[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,c,0,i,o,0,h,0,l);let d=0;for(let p=0;p<l;p++)d+=c[p]*h[p];t.update(d,n,1)}}}function vm(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function ym(r,e,t){let n=new WeakMap,i=new Zt;return{update:function(s,a,o){let c=s.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0,u=n.get(a);if(u===void 0||u.count!==h){let B=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",B)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],m=a.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),v===!0&&(y=3);let _=a.attributes.position.count*y,x=1;_>e.maxTextureSize&&(x=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*x*4*h),b=new _a(M,_,x,h);b.type=gi,b.needsUpdate=!0;let I=4*y;for(let N=0;N<h;N++){let F=g[N],R=f[N],P=m[N],q=_*x*4*N;for(let W=0;W<F.count;W++){let ee=W*I;d===!0&&(i.fromBufferAttribute(F,W),M[q+ee+0]=i.x,M[q+ee+1]=i.y,M[q+ee+2]=i.z,M[q+ee+3]=0),p===!0&&(i.fromBufferAttribute(R,W),M[q+ee+4]=i.x,M[q+ee+5]=i.y,M[q+ee+6]=i.z,M[q+ee+7]=0),v===!0&&(i.fromBufferAttribute(P,W),M[q+ee+8]=i.x,M[q+ee+9]=i.y,M[q+ee+10]=i.z,M[q+ee+11]=P.itemSize===4?i.w:1)}}u={count:h,texture:b,size:new be(_,x)},n.set(a,u),a.addEventListener("dispose",B)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",c)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function _m(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,c=a.geometry,l=e.get(a,c);if(i.get(l)!==o&&(e.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return l},dispose:function(){i=new WeakMap}}}var Pp=new In,pp=new wa(1,1),Lp=new _a,Dp=new Lo,Np=new Ta,fp=[],mp=[],gp=new Float32Array(16),vp=new Float32Array(9),yp=new Float32Array(4);function ta(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=fp[i];if(s===void 0&&(s=new Float32Array(i),fp[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Ln(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Dn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function El(r,e){let t=mp[e];t===void 0&&(t=new Int32Array(e),mp[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function xm(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Mm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;r.uniform2fv(this.addr,e),Dn(t,e)}}function Tm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ln(t,e))return;r.uniform3fv(this.addr,e),Dn(t,e)}}function bm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;r.uniform4fv(this.addr,e),Dn(t,e)}}function Sm(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ln(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Dn(t,e)}else{if(Ln(t,n))return;yp.set(n),r.uniformMatrix2fv(this.addr,!1,yp),Dn(t,n)}}function wm(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ln(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Dn(t,e)}else{if(Ln(t,n))return;vp.set(n),r.uniformMatrix3fv(this.addr,!1,vp),Dn(t,n)}}function Em(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ln(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Dn(t,e)}else{if(Ln(t,n))return;gp.set(n),r.uniformMatrix4fv(this.addr,!1,gp),Dn(t,n)}}function Am(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Cm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;r.uniform2iv(this.addr,e),Dn(t,e)}}function Rm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;r.uniform3iv(this.addr,e),Dn(t,e)}}function Im(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;r.uniform4iv(this.addr,e),Dn(t,e)}}function Pm(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Lm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;r.uniform2uiv(this.addr,e),Dn(t,e)}}function Dm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;r.uniform3uiv(this.addr,e),Dn(t,e)}}function Nm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;r.uniform4uiv(this.addr,e),Dn(t,e)}}function Um(r,e,t){let n=this.cache,i=t.allocateTextureUnit(),s;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(pp.compareFunction=ph,s=pp):s=Pp,t.setTexture2D(e||s,i)}function Bm(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Dp,i)}function Om(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Np,i)}function Fm(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Lp,i)}function zm(r,e){r.uniform1fv(this.addr,e)}function Gm(r,e){let t=ta(e,this.size,2);r.uniform2fv(this.addr,t)}function km(r,e){let t=ta(e,this.size,3);r.uniform3fv(this.addr,t)}function Vm(r,e){let t=ta(e,this.size,4);r.uniform4fv(this.addr,t)}function Hm(r,e){let t=ta(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Wm(r,e){let t=ta(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Xm(r,e){let t=ta(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function jm(r,e){r.uniform1iv(this.addr,e)}function qm(r,e){r.uniform2iv(this.addr,e)}function Ym(r,e){r.uniform3iv(this.addr,e)}function Zm(r,e){r.uniform4iv(this.addr,e)}function Km(r,e){r.uniform1uiv(this.addr,e)}function Jm(r,e){r.uniform2uiv(this.addr,e)}function $m(r,e){r.uniform3uiv(this.addr,e)}function Qm(r,e){r.uniform4uiv(this.addr,e)}function e0(r,e,t){let n=this.cache,i=e.length,s=El(t,i);Ln(n,s)||(r.uniform1iv(this.addr,s),Dn(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Pp,s[a])}function t0(r,e,t){let n=this.cache,i=e.length,s=El(t,i);Ln(n,s)||(r.uniform1iv(this.addr,s),Dn(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Dp,s[a])}function n0(r,e,t){let n=this.cache,i=e.length,s=El(t,i);Ln(n,s)||(r.uniform1iv(this.addr,s),Dn(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Np,s[a])}function i0(r,e,t){let n=this.cache,i=e.length,s=El(t,i);Ln(n,s)||(r.uniform1iv(this.addr,s),Dn(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Lp,s[a])}var Ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return xm;case 35664:return Mm;case 35665:return Tm;case 35666:return bm;case 35674:return Sm;case 35675:return wm;case 35676:return Em;case 5124:case 35670:return Am;case 35667:case 35671:return Cm;case 35668:case 35672:return Rm;case 35669:case 35673:return Im;case 5125:return Pm;case 36294:return Lm;case 36295:return Dm;case 36296:return Nm;case 35678:case 36198:case 36298:case 36306:case 35682:return Um;case 35679:case 36299:case 36307:return Bm;case 35680:case 36300:case 36308:case 36293:return Om;case 36289:case 36303:case 36311:case 36292:return Fm}})(t.type)}},Ch=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return zm;case 35664:return Gm;case 35665:return km;case 35666:return Vm;case 35674:return Hm;case 35675:return Wm;case 35676:return Xm;case 5124:case 35670:return jm;case 35667:case 35671:return qm;case 35668:case 35672:return Ym;case 35669:case 35673:return Zm;case 5125:return Km;case 36294:return Jm;case 36295:return $m;case 36296:return Qm;case 35678:case 36198:case 36298:case 36306:case 35682:return e0;case 35679:case 36299:case 36307:return t0;case 35680:case 36300:case 36308:case 36293:return n0;case 36289:case 36303:case 36311:case 36292:return i0}})(t.type)}},Rh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},Eh=/(\w+)(\])?(\[|\.)?/g;function _p(r,e){r.seq.push(e),r.map[e.id]=e}function r0(r,e,t){let n=r.name,i=n.length;for(Eh.lastIndex=0;;){let s=Eh.exec(n),a=Eh.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o|=0),l===void 0||l==="["&&a+2===i){_p(t,l===void 0?new Ah(o,r,e):new Ch(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new Rh(o),_p(t,h)),t=h}}}var ea=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);r0(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function xp(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var s0=0,Mp=new Pt;function Tp(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=(r.getShaderInfoLog(e)||"").trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,c){let l=o.split(`
`),h=[],u=Math.max(c-6,0),d=Math.min(c+6,l.length);for(let p=u;p<d;p++){let v=p+1;h.push(`${v===c?">":" "} ${v}: ${l[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function a0(r,e){let t=(function(n){Wt._getMatrix(Mp,Wt.workingColorSpace,n);let i=`mat3( ${Mp.elements.map(s=>s.toFixed(4))} )`;switch(Wt.getTransfer(n)){case va:return[i,"LinearTransferOETF"];case nn:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function o0(r,e){let t;switch(e){case Dd:t="Linear";break;case Nd:t="Reinhard";break;case Ud:t="Cineon";break;case mi:t="ACESFilmic";break;case Od:t="AgX";break;case Fd:t="Neutral";break;case Bd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wl=new w;function l0(){return Wt.getLuminanceCoefficients(wl),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${wl.x.toFixed(4)}, ${wl.y.toFixed(4)}, ${wl.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qa(r){return r!==""}function bp(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sp(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var c0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ih(r){return r.replace(c0,u0)}var h0=new Map;function u0(r,e){let t=Ot[e];if(t===void 0){let n=h0.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return Ih(t)}var d0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wp(r){return r.replace(d0,p0)}function p0(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Ep(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function f0(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=(function(R){let P="SHADOWMAP_TYPE_BASIC";return R.shadowMapType===Cc?P="SHADOWMAP_TYPE_PCF":R.shadowMapType===Xs?P="SHADOWMAP_TYPE_PCF_SOFT":R.shadowMapType===Vi&&(P="SHADOWMAP_TYPE_VSM"),P})(t),l=(function(R){let P="ENVMAP_TYPE_CUBE";if(R.envMap)switch(R.envMapMode){case qs:case ns:P="ENVMAP_TYPE_CUBE";break;case Va:P="ENVMAP_TYPE_CUBE_UV"}return P})(t),h=(function(R){let P="ENVMAP_MODE_REFLECTION";return R.envMap&&R.envMapMode===ns&&(P="ENVMAP_MODE_REFRACTION"),P})(t),u=(function(R){let P="ENVMAP_BLENDING_NONE";if(R.envMap)switch(R.combine){case Id:P="ENVMAP_BLENDING_MULTIPLY";break;case Pd:P="ENVMAP_BLENDING_MIX";break;case Ld:P="ENVMAP_BLENDING_ADD"}return P})(t),d=(function(R){let P=R.envMapCubeUVHeight;if(P===null)return null;let q=Math.log2(P)-2,W=1/P;return{texelWidth:1/(3*Math.max(Math.pow(2,q),112)),texelHeight:W,maxMip:q}})(t),p=(function(R){return[R.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",R.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qa).join(`
`)})(t),v=(function(R){let P=[];for(let q in R){let W=R[q];W!==!1&&P.push("#define "+q+" "+W)}return P.join(`
`)})(s),g=i.createProgram(),f,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(qa).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(qa).join(`
`),m.length>0&&(m+=`
`)):(f=[Ep(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qa).join(`
`),m=[Ep(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==dr?"#define TONE_MAPPING":"",t.toneMapping!==dr?Ot.tonemapping_pars_fragment:"",t.toneMapping!==dr?o0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,a0("linearToOutputTexel",t.outputColorSpace),l0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qa).join(`
`)),a=Ih(a),a=bp(a,t),a=Sp(a,t),o=Ih(o),o=bp(o,t),o=Sp(o,t),a=wp(a),o=wp(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",t.glslVersion===fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=y+f+a,x=y+m+o,M=xp(i,i.VERTEX_SHADER,_),b=xp(i,i.FRAGMENT_SHADER,x);function I(R){if(r.debug.checkShaderErrors){let P=i.getProgramInfoLog(g)||"",q=i.getShaderInfoLog(M)||"",W=i.getShaderInfoLog(b)||"",ee=P.trim(),he=q.trim(),Z=W.trim(),de=!0,Ne=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(de=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,M,b);else{let Ge=Tp(i,M,"vertex"),we=Tp(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+ee+`
`+Ge+`
`+we)}else ee!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ee):he!==""&&Z!==""||(Ne=!1);Ne&&(R.diagnostics={runnable:de,programLog:ee,vertexShader:{log:he,prefix:f},fragmentShader:{log:Z,prefix:m}})}i.deleteShader(M),i.deleteShader(b),B=new ea(i,g),N=(function(P,q){let W={},ee=P.getProgramParameter(q,P.ACTIVE_ATTRIBUTES);for(let he=0;he<ee;he++){let Z=P.getActiveAttrib(q,he),de=Z.name,Ne=1;Z.type===P.FLOAT_MAT2&&(Ne=2),Z.type===P.FLOAT_MAT3&&(Ne=3),Z.type===P.FLOAT_MAT4&&(Ne=4),W[de]={type:Z.type,location:P.getAttribLocation(q,de),locationSize:Ne}}return W})(i,g)}let B,N;i.attachShader(g,M),i.attachShader(g,b),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g),this.getUniforms=function(){return B===void 0&&I(this),B},this.getAttributes=function(){return N===void 0&&I(this),N};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=i.getProgramParameter(g,37297)),F},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=s0++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=b,this}var m0=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Lh(e),t.set(e,n)),n}},Lh=class{constructor(e){this.id=m0++,this.code=e,this.usedTimes=0}};function g0(r,e,t,n,i,s,a){let o=new xa,c=new Ph,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(f){return l.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,m,y,_,x){let M=_.fog,b=x.geometry,I=f.isMeshStandardMaterial?_.environment:null,B=(f.isMeshStandardMaterial?t:e).get(f.envMap||I),N=B&&B.mapping===Va?B.image.height:null,F=v[f.type];f.precision!==null&&(p=i.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let R=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,P=R!==void 0?R.length:0,q,W,ee,he,Z=0;if(b.morphAttributes.position!==void 0&&(Z=1),b.morphAttributes.normal!==void 0&&(Z=2),b.morphAttributes.color!==void 0&&(Z=3),F){let K=Wi[F];q=K.vertexShader,W=K.fragmentShader}else q=f.vertexShader,W=f.fragmentShader,c.update(f),ee=c.getVertexShaderID(f),he=c.getFragmentShaderID(f);let de=r.getRenderTarget(),Ne=r.state.buffers.depth.getReversed(),Ge=x.isInstancedMesh===!0,we=x.isBatchedMesh===!0,Ve=!!f.map,Re=!!f.matcap,Fe=!!B,Pe=!!f.aoMap,Y=!!f.lightMap,re=!!f.bumpMap,E=!!f.normalMap,C=!!f.displacementMap,j=!!f.emissiveMap,V=!!f.metalnessMap,S=!!f.roughnessMap,L=f.anisotropy>0,H=f.clearcoat>0,k=f.dispersion>0,fe=f.iridescence>0,ie=f.sheen>0,ae=f.transmission>0,Ue=L&&!!f.anisotropyMap,ke=H&&!!f.clearcoatMap,Le=H&&!!f.clearcoatNormalMap,Qe=H&&!!f.clearcoatRoughnessMap,mt=fe&&!!f.iridescenceMap,_t=fe&&!!f.iridescenceThicknessMap,Lt=ie&&!!f.sheenColorMap,Rt=ie&&!!f.sheenRoughnessMap,Mt=!!f.specularMap,Ze=!!f.specularColorMap,O=!!f.specularIntensityMap,oe=ae&&!!f.transmissionMap,_e=ae&&!!f.thicknessMap,se=!!f.gradientMap,ne=!!f.alphaMap,$=f.alphaTest>0,me=!!f.alphaHash,Te=!!f.extensions,D=dr;f.toneMapped&&(de!==null&&de.isXRRenderTarget!==!0||(D=r.toneMapping));let X={shaderID:F,shaderType:f.type,shaderName:f.name,vertexShader:q,fragmentShader:W,defines:f.defines,customVertexShaderID:ee,customFragmentShaderID:he,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:we,batchingColor:we&&x._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&x.instanceColor!==null,instancingMorph:Ge&&x.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:de===null?r.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:On,alphaToCoverage:!!f.alphaToCoverage,map:Ve,matcap:Re,envMap:Fe,envMapMode:Fe&&B.mapping,envMapCubeUVHeight:N,aoMap:Pe,lightMap:Y,bumpMap:re,normalMap:E,displacementMap:d&&C,emissiveMap:j,normalMapObjectSpace:E&&f.normalMapType===Wd,normalMapTangentSpace:E&&f.normalMapType===Hd,metalnessMap:V,roughnessMap:S,anisotropy:L,anisotropyMap:Ue,clearcoat:H,clearcoatMap:ke,clearcoatNormalMap:Le,clearcoatRoughnessMap:Qe,dispersion:k,iridescence:fe,iridescenceMap:mt,iridescenceThicknessMap:_t,sheen:ie,sheenColorMap:Lt,sheenRoughnessMap:Rt,specularMap:Mt,specularColorMap:Ze,specularIntensityMap:O,transmission:ae,transmissionMap:oe,thicknessMap:_e,gradientMap:se,opaque:f.transparent===!1&&f.blending===za&&f.alphaToCoverage===!1,alphaMap:ne,alphaTest:$,alphaHash:me,combine:f.combine,mapUv:Ve&&g(f.map.channel),aoMapUv:Pe&&g(f.aoMap.channel),lightMapUv:Y&&g(f.lightMap.channel),bumpMapUv:re&&g(f.bumpMap.channel),normalMapUv:E&&g(f.normalMap.channel),displacementMapUv:C&&g(f.displacementMap.channel),emissiveMapUv:j&&g(f.emissiveMap.channel),metalnessMapUv:V&&g(f.metalnessMap.channel),roughnessMapUv:S&&g(f.roughnessMap.channel),anisotropyMapUv:Ue&&g(f.anisotropyMap.channel),clearcoatMapUv:ke&&g(f.clearcoatMap.channel),clearcoatNormalMapUv:Le&&g(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Qe&&g(f.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&g(f.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&g(f.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&g(f.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&g(f.sheenRoughnessMap.channel),specularMapUv:Mt&&g(f.specularMap.channel),specularColorMapUv:Ze&&g(f.specularColorMap.channel),specularIntensityMapUv:O&&g(f.specularIntensityMap.channel),transmissionMapUv:oe&&g(f.transmissionMap.channel),thicknessMapUv:_e&&g(f.thicknessMap.channel),alphaMapUv:ne&&g(f.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(E||L),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!b.attributes.uv&&(Ve||ne),fog:!!M,useFog:f.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:f.flatShading===!0&&f.wireframe===!1,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ne,skinning:x.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:Z,numDirLights:m.directional.length,numPointLights:m.point.length,numSpotLights:m.spot.length,numSpotLightMaps:m.spotLightMap.length,numRectAreaLights:m.rectArea.length,numHemiLights:m.hemi.length,numDirLightShadows:m.directionalShadowMap.length,numPointLightShadows:m.pointShadowMap.length,numSpotLightShadows:m.spotShadowMap.length,numSpotLightShadowsWithMaps:m.numSpotLightShadowsWithMaps,numLightProbes:m.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:r.shadowMap.enabled&&y.length>0,shadowMapType:r.shadowMap.type,toneMapping:D,decodeVideoTexture:Ve&&f.map.isVideoTexture===!0&&Wt.getTransfer(f.map.colorSpace)===nn,decodeVideoTextureEmissive:j&&f.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(f.emissiveMap.colorSpace)===nn,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===zt,flipSided:f.side===li,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Te&&f.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&f.extensions.multiDraw===!0||we)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return X.vertexUv1s=l.has(1),X.vertexUv2s=l.has(2),X.vertexUv3s=l.has(3),l.clear(),X},getProgramCacheKey:function(f){let m=[];if(f.shaderID?m.push(f.shaderID):(m.push(f.customVertexShaderID),m.push(f.customFragmentShaderID)),f.defines!==void 0)for(let y in f.defines)m.push(y),m.push(f.defines[y]);return f.isRawShaderMaterial===!1&&((function(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)})(m,f),(function(y,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),y.push(o.mask)})(m,f),m.push(r.outputColorSpace)),m.push(f.customProgramCacheKey),m.join()},getUniforms:function(f){let m=v[f.type],y;if(m){let _=Wi[m];y=tp.clone(_.uniforms)}else y=f.uniforms;return y},acquireProgram:function(f,m){let y;for(let _=0,x=h.length;_<x;_++){let M=h[_];if(M.cacheKey===m){y=M,++y.usedTimes;break}}return y===void 0&&(y=new f0(r,m,f,s),h.push(y)),y},releaseProgram:function(f){if(--f.usedTimes===0){let m=h.indexOf(f);h[m]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){c.remove(f)},programs:h,dispose:function(){c.dispose()}}}function v0(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function y0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Ap(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Cp(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,c,l,h,u){let d=r[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:c,groupOrder:l,renderOrder:a.renderOrder,z:h,group:u},r[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=c,d.groupOrder=l,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,c,l,h,u){let d=s(a,o,c,l,h,u);c.transmission>0?n.push(d):c.transparent===!0?i.push(d):t.push(d)},unshift:function(a,o,c,l,h,u){let d=s(a,o,c,l,h,u);c.transmission>0?n.unshift(d):c.transparent===!0?i.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=r.length;a<o;a++){let c=r[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,o){t.length>1&&t.sort(a||y0),n.length>1&&n.sort(o||Ap),i.length>1&&i.sort(o||Ap)}}}function _0(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new Cp,r.set(e,[i])):t>=n.length?(i=new Cp,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function x0(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new w,color:new Je};break;case"SpotLight":t={position:new w,direction:new w,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new w,halfWidth:new w,halfHeight:new w}}return r[e.id]=t,t}}}var M0=0;function T0(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function b0(r){let e=new x0,t=(function(){let o={};return{get:function(c){if(o[c.id]!==void 0)return o[c.id];let l;switch(c.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3}}return o[c.id]=l,l}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new w);let i=new w,s=new ut,a=new ut;return{setup:function(o){let c=0,l=0,h=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let u=0,d=0,p=0,v=0,g=0,f=0,m=0,y=0,_=0,x=0,M=0;o.sort(T0);for(let I=0,B=o.length;I<B;I++){let N=o[I],F=N.color,R=N.intensity,P=N.distance,q=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)c+=F.r*R,l+=F.g*R,h+=F.b*R;else if(N.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(N.sh.coefficients[W],R);M++}else if(N.isDirectionalLight){let W=e.get(N);if(W.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ee=N.shadow,he=t.get(N);he.shadowIntensity=ee.intensity,he.shadowBias=ee.bias,he.shadowNormalBias=ee.normalBias,he.shadowRadius=ee.radius,he.shadowMapSize=ee.mapSize,n.directionalShadow[u]=he,n.directionalShadowMap[u]=q,n.directionalShadowMatrix[u]=N.shadow.matrix,f++}n.directional[u]=W,u++}else if(N.isSpotLight){let W=e.get(N);W.position.setFromMatrixPosition(N.matrixWorld),W.color.copy(F).multiplyScalar(R),W.distance=P,W.coneCos=Math.cos(N.angle),W.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),W.decay=N.decay,n.spot[p]=W;let ee=N.shadow;if(N.map&&(n.spotLightMap[_]=N.map,_++,ee.updateMatrices(N),N.castShadow&&x++),n.spotLightMatrix[p]=ee.matrix,N.castShadow){let he=t.get(N);he.shadowIntensity=ee.intensity,he.shadowBias=ee.bias,he.shadowNormalBias=ee.normalBias,he.shadowRadius=ee.radius,he.shadowMapSize=ee.mapSize,n.spotShadow[p]=he,n.spotShadowMap[p]=q,y++}p++}else if(N.isRectAreaLight){let W=e.get(N);W.color.copy(F).multiplyScalar(R),W.halfWidth.set(.5*N.width,0,0),W.halfHeight.set(0,.5*N.height,0),n.rectArea[v]=W,v++}else if(N.isPointLight){let W=e.get(N);if(W.color.copy(N.color).multiplyScalar(N.intensity),W.distance=N.distance,W.decay=N.decay,N.castShadow){let ee=N.shadow,he=t.get(N);he.shadowIntensity=ee.intensity,he.shadowBias=ee.bias,he.shadowNormalBias=ee.normalBias,he.shadowRadius=ee.radius,he.shadowMapSize=ee.mapSize,he.shadowCameraNear=ee.camera.near,he.shadowCameraFar=ee.camera.far,n.pointShadow[d]=he,n.pointShadowMap[d]=q,n.pointShadowMatrix[d]=N.shadow.matrix,m++}n.point[d]=W,d++}else if(N.isHemisphereLight){let W=e.get(N);W.skyColor.copy(N.color).multiplyScalar(R),W.groundColor.copy(N.groundColor).multiplyScalar(R),n.hemi[g]=W,g++}}v>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ke.LTC_FLOAT_1,n.rectAreaLTC2=Ke.LTC_FLOAT_2):(n.rectAreaLTC1=Ke.LTC_HALF_1,n.rectAreaLTC2=Ke.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=l,n.ambient[2]=h;let b=n.hash;b.directionalLength===u&&b.pointLength===d&&b.spotLength===p&&b.rectAreaLength===v&&b.hemiLength===g&&b.numDirectionalShadows===f&&b.numPointShadows===m&&b.numSpotShadows===y&&b.numSpotMaps===_&&b.numLightProbes===M||(n.directional.length=u,n.spot.length=p,n.rectArea.length=v,n.point.length=d,n.hemi.length=g,n.directionalShadow.length=f,n.directionalShadowMap.length=f,n.pointShadow.length=m,n.pointShadowMap.length=m,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=f,n.pointShadowMatrix.length=m,n.spotLightMatrix.length=y+_-x,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=x,n.numLightProbes=M,b.directionalLength=u,b.pointLength=d,b.spotLength=p,b.rectAreaLength=v,b.hemiLength=g,b.numDirectionalShadows=f,b.numPointShadows=m,b.numSpotShadows=y,b.numSpotMaps=_,b.numLightProbes=M,n.version=M0++)},setupView:function(o,c){let l=0,h=0,u=0,d=0,p=0,v=c.matrixWorldInverse;for(let g=0,f=o.length;g<f;g++){let m=o[g];if(m.isDirectionalLight){let y=n.directional[l];y.direction.setFromMatrixPosition(m.matrixWorld),i.setFromMatrixPosition(m.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(v),l++}else if(m.isSpotLight){let y=n.spot[u];y.position.setFromMatrixPosition(m.matrixWorld),y.position.applyMatrix4(v),y.direction.setFromMatrixPosition(m.matrixWorld),i.setFromMatrixPosition(m.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(v),u++}else if(m.isRectAreaLight){let y=n.rectArea[d];y.position.setFromMatrixPosition(m.matrixWorld),y.position.applyMatrix4(v),a.identity(),s.copy(m.matrixWorld),s.premultiply(v),a.extractRotation(s),y.halfWidth.set(.5*m.width,0,0),y.halfHeight.set(0,.5*m.height,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),d++}else if(m.isPointLight){let y=n.point[h];y.position.setFromMatrixPosition(m.matrixWorld),y.position.applyMatrix4(v),h++}else if(m.isHemisphereLight){let y=n.hemi[p];y.direction.setFromMatrixPosition(m.matrixWorld),y.direction.transformDirection(v),p++}}},state:n}}function Rp(r){let e=new b0(r),t=[],n=[],i={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){i.camera=s,t.length=0,n.length=0},state:i,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function S0(r){let e=new WeakMap;return{get:function(t,n=0){let i=e.get(t),s;return i===void 0?(s=new Rp(r),e.set(t,[s])):n>=i.length?(s=new Rp(r),i.push(s)):s=i[n],s},dispose:function(){e=new WeakMap}}}function w0(r,e,t){let n=new Sr,i=new be,s=new be,a=new Zt,o=new Ar({depthPacking:$s}),c=new Ko,l={},h=t.maxTextureSize,u={[Rr]:li,[li]:Rr,[zt]:zt},d=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let v=new dt;v.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new rt(v,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cc;let m=this.type;function y(b,I){let B=e.update(g);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new fi(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(I,null,B,d,g,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(I,null,B,p,g,null)}function _(b,I,B,N){let F=null,R=B.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)F=R;else if(F=B.isPointLight===!0?c:o,r.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let P=F.uuid,q=I.uuid,W=l[P];W===void 0&&(W={},l[P]=W);let ee=W[q];ee===void 0&&(ee=F.clone(),W[q]=ee,I.addEventListener("dispose",M)),F=ee}return F.visible=I.visible,F.wireframe=I.wireframe,F.side=N===Vi?I.shadowSide!==null?I.shadowSide:I.side:I.shadowSide!==null?I.shadowSide:u[I.side],F.alphaMap=I.alphaMap,F.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,F.map=I.map,F.clipShadows=I.clipShadows,F.clippingPlanes=I.clippingPlanes,F.clipIntersection=I.clipIntersection,F.displacementMap=I.displacementMap,F.displacementScale=I.displacementScale,F.displacementBias=I.displacementBias,F.wireframeLinewidth=I.wireframeLinewidth,F.linewidth=I.linewidth,B.isPointLight===!0&&F.isMeshDistanceMaterial===!0&&(r.properties.get(F).light=B),F}function x(b,I,B,N,F){if(b.visible===!1)return;if(b.layers.test(I.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&F===Vi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,b.matrixWorld);let P=e.update(b),q=b.material;if(Array.isArray(q)){let W=P.groups;for(let ee=0,he=W.length;ee<he;ee++){let Z=W[ee],de=q[Z.materialIndex];if(de&&de.visible){let Ne=_(b,de,N,F);b.onBeforeShadow(r,b,I,B,P,Ne,Z),r.renderBufferDirect(B,null,P,Ne,b,Z),b.onAfterShadow(r,b,I,B,P,Ne,Z)}}}else if(q.visible){let W=_(b,q,N,F);b.onBeforeShadow(r,b,I,B,P,W,null),r.renderBufferDirect(B,null,P,W,b,null),b.onAfterShadow(r,b,I,B,P,W,null)}}let R=b.children;for(let P=0,q=R.length;P<q;P++)x(R[P],I,B,N,F)}function M(b){b.target.removeEventListener("dispose",M);for(let I in l){let B=l[I],N=b.target.uuid;N in B&&(B[N].dispose(),delete B[N])}}this.render=function(b,I,B){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;let N=r.getRenderTarget(),F=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),P=r.state;P.setBlending(Ir),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let q=m!==Vi&&this.type===Vi,W=m===Vi&&this.type!==Vi;for(let ee=0,he=b.length;ee<he;ee++){let Z=b[ee],de=Z.shadow;if(de===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(de.autoUpdate===!1&&de.needsUpdate===!1)continue;i.copy(de.mapSize);let Ne=de.getFrameExtents();if(i.multiply(Ne),s.copy(de.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Ne.x),i.x=s.x*Ne.x,de.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Ne.y),i.y=s.y*Ne.y,de.mapSize.y=s.y)),de.map===null||q===!0||W===!0){let we=this.type!==Vi?{minFilter:si,magFilter:si}:{};de.map!==null&&de.map.dispose(),de.map=new fi(i.x,i.y,we),de.map.texture.name=Z.name+".shadowMap",de.camera.updateProjectionMatrix()}r.setRenderTarget(de.map),r.clear();let Ge=de.getViewportCount();for(let we=0;we<Ge;we++){let Ve=de.getViewport(we);a.set(s.x*Ve.x,s.y*Ve.y,s.x*Ve.z,s.y*Ve.w),P.viewport(a),de.updateMatrices(Z,we),n=de.getFrustum(),x(I,B,de.camera,Z,this.type)}de.isPointLightShadow!==!0&&this.type===Vi&&y(de,B),de.needsUpdate=!1}m=this.type,f.needsUpdate=!1,r.setRenderTarget(N,F,R)}}var E0={[rl]:sl,[al]:cl,[ol]:hl,[ka]:ll,[sl]:rl,[cl]:al,[hl]:ol,[ll]:ka};function A0(r,e){let t=new function(){let S=!1,L=new Zt,H=null,k=new Zt(0,0,0,0);return{setMask:function(fe){H===fe||S||(r.colorMask(fe,fe,fe,fe),H=fe)},setLocked:function(fe){S=fe},setClear:function(fe,ie,ae,Ue,ke){ke===!0&&(fe*=Ue,ie*=Ue,ae*=Ue),L.set(fe,ie,ae,Ue),k.equals(L)===!1&&(r.clearColor(fe,ie,ae,Ue),k.copy(L))},reset:function(){S=!1,H=null,k.set(-1,0,0,0)}}},n=new function(){let S=!1,L=!1,H=null,k=null,fe=null;return{setReversed:function(ie){if(L!==ie){let ae=e.get("EXT_clip_control");ie?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT),L=ie;let Ue=fe;fe=null,this.setClear(Ue)}},getReversed:function(){return L},setTest:function(ie){ie?Fe(r.DEPTH_TEST):Pe(r.DEPTH_TEST)},setMask:function(ie){H===ie||S||(r.depthMask(ie),H=ie)},setFunc:function(ie){if(L&&(ie=E0[ie]),k!==ie){switch(ie){case rl:r.depthFunc(r.NEVER);break;case sl:r.depthFunc(r.ALWAYS);break;case al:r.depthFunc(r.LESS);break;case ka:r.depthFunc(r.LEQUAL);break;case ol:r.depthFunc(r.EQUAL);break;case ll:r.depthFunc(r.GEQUAL);break;case cl:r.depthFunc(r.GREATER);break;case hl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}k=ie}},setLocked:function(ie){S=ie},setClear:function(ie){fe!==ie&&(L&&(ie=1-ie),r.clearDepth(ie),fe=ie)},reset:function(){S=!1,H=null,k=null,fe=null,L=!1}}},i=new function(){let S=!1,L=null,H=null,k=null,fe=null,ie=null,ae=null,Ue=null,ke=null;return{setTest:function(Le){S||(Le?Fe(r.STENCIL_TEST):Pe(r.STENCIL_TEST))},setMask:function(Le){L===Le||S||(r.stencilMask(Le),L=Le)},setFunc:function(Le,Qe,mt){H===Le&&k===Qe&&fe===mt||(r.stencilFunc(Le,Qe,mt),H=Le,k=Qe,fe=mt)},setOp:function(Le,Qe,mt){ie===Le&&ae===Qe&&Ue===mt||(r.stencilOp(Le,Qe,mt),ie=Le,ae=Qe,Ue=mt)},setLocked:function(Le){S=Le},setClear:function(Le){ke!==Le&&(r.clearStencil(Le),ke=Le)},reset:function(){S=!1,L=null,H=null,k=null,fe=null,ie=null,ae=null,Ue=null,ke=null}}},s=new WeakMap,a=new WeakMap,o={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,v=null,g=null,f=null,m=null,y=null,_=null,x=new Je(0,0,0),M=0,b=!1,I=null,B=null,N=null,F=null,R=null,P=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,W=0,ee=r.getParameter(r.VERSION);ee.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(ee)[1]),q=W>=1):ee.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),q=W>=2);let he=null,Z={},de=r.getParameter(r.SCISSOR_BOX),Ne=r.getParameter(r.VIEWPORT),Ge=new Zt().fromArray(de),we=new Zt().fromArray(Ne);function Ve(S,L,H,k){let fe=new Uint8Array(4),ie=r.createTexture();r.bindTexture(S,ie),r.texParameteri(S,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(S,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ae=0;ae<H;ae++)S===r.TEXTURE_3D||S===r.TEXTURE_2D_ARRAY?r.texImage3D(L,0,r.RGBA,1,1,k,0,r.RGBA,r.UNSIGNED_BYTE,fe):r.texImage2D(L+ae,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,fe);return ie}let Re={};function Fe(S){o[S]!==!0&&(r.enable(S),o[S]=!0)}function Pe(S){o[S]!==!1&&(r.disable(S),o[S]=!1)}Re[r.TEXTURE_2D]=Ve(r.TEXTURE_2D,r.TEXTURE_2D,1),Re[r.TEXTURE_CUBE_MAP]=Ve(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[r.TEXTURE_2D_ARRAY]=Ve(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Re[r.TEXTURE_3D]=Ve(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),i.setClear(0),Fe(r.DEPTH_TEST),n.setFunc(ka),C(!1),j(Ac),Fe(r.CULL_FACE),E(Ir);let Y={[js]:r.FUNC_ADD,[ud]:r.FUNC_SUBTRACT,[dd]:r.FUNC_REVERSE_SUBTRACT};Y[pd]=r.MIN,Y[fd]=r.MAX;let re={[md]:r.ZERO,[gd]:r.ONE,[vd]:r.SRC_COLOR,[_d]:r.SRC_ALPHA,[wd]:r.SRC_ALPHA_SATURATE,[bd]:r.DST_COLOR,[Md]:r.DST_ALPHA,[yd]:r.ONE_MINUS_SRC_COLOR,[xd]:r.ONE_MINUS_SRC_ALPHA,[Sd]:r.ONE_MINUS_DST_COLOR,[Td]:r.ONE_MINUS_DST_ALPHA,[Ed]:r.CONSTANT_COLOR,[Ad]:r.ONE_MINUS_CONSTANT_COLOR,[Cd]:r.CONSTANT_ALPHA,[Rd]:r.ONE_MINUS_CONSTANT_ALPHA};function E(S,L,H,k,fe,ie,ae,Ue,ke,Le){if(S!==Ir){if(d===!1&&(Fe(r.BLEND),d=!0),S===hd)fe=fe||L,ie=ie||H,ae=ae||k,L===v&&fe===m||(r.blendEquationSeparate(Y[L],Y[fe]),v=L,m=fe),H===g&&k===f&&ie===y&&ae===_||(r.blendFuncSeparate(re[H],re[k],re[ie],re[ae]),g=H,f=k,y=ie,_=ae),Ue.equals(x)!==!1&&ke===M||(r.blendColor(Ue.r,Ue.g,Ue.b,ke),x.copy(Ue),M=ke),p=S,b=!1;else if(S!==p||Le!==b){if(v===js&&m===js||(r.blendEquation(r.FUNC_ADD),v=js,m=js),Le)switch(S){case za:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ga:r.blendFunc(r.ONE,r.ONE);break;case Rc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ic:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}else switch(S){case za:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ga:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Rc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ic:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}g=null,f=null,y=null,_=null,x.set(0,0,0),M=0,p=S,b=Le}}else d===!0&&(Pe(r.BLEND),d=!1)}function C(S){I!==S&&(S?r.frontFace(r.CW):r.frontFace(r.CCW),I=S)}function j(S){S!==ld?(Fe(r.CULL_FACE),S!==B&&(S===Ac?r.cullFace(r.BACK):S===cd?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Pe(r.CULL_FACE),B=S}function V(S,L,H){S?(Fe(r.POLYGON_OFFSET_FILL),F===L&&R===H||(r.polygonOffset(L,H),F=L,R=H)):Pe(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:i},enable:Fe,disable:Pe,bindFramebuffer:function(S,L){return c[S]!==L&&(r.bindFramebuffer(S,L),c[S]=L,S===r.DRAW_FRAMEBUFFER&&(c[r.FRAMEBUFFER]=L),S===r.FRAMEBUFFER&&(c[r.DRAW_FRAMEBUFFER]=L),!0)},drawBuffers:function(S,L){let H=h,k=!1;if(S){H=l.get(L),H===void 0&&(H=[],l.set(L,H));let fe=S.textures;if(H.length!==fe.length||H[0]!==r.COLOR_ATTACHMENT0){for(let ie=0,ae=fe.length;ie<ae;ie++)H[ie]=r.COLOR_ATTACHMENT0+ie;H.length=fe.length,k=!0}}else H[0]!==r.BACK&&(H[0]=r.BACK,k=!0);k&&r.drawBuffers(H)},useProgram:function(S){return u!==S&&(r.useProgram(S),u=S,!0)},setBlending:E,setMaterial:function(S,L){S.side===zt?Pe(r.CULL_FACE):Fe(r.CULL_FACE);let H=S.side===li;L&&(H=!H),C(H),S.blending===za&&S.transparent===!1?E(Ir):E(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),n.setFunc(S.depthFunc),n.setTest(S.depthTest),n.setMask(S.depthWrite),t.setMask(S.colorWrite);let k=S.stencilWrite;i.setTest(k),k&&(i.setMask(S.stencilWriteMask),i.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),i.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),V(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?Fe(r.SAMPLE_ALPHA_TO_COVERAGE):Pe(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:C,setCullFace:j,setLineWidth:function(S){S!==N&&(q&&r.lineWidth(S),N=S)},setPolygonOffset:V,setScissorTest:function(S){S?Fe(r.SCISSOR_TEST):Pe(r.SCISSOR_TEST)},activeTexture:function(S){S===void 0&&(S=r.TEXTURE0+P-1),he!==S&&(r.activeTexture(S),he=S)},bindTexture:function(S,L,H){H===void 0&&(H=he===null?r.TEXTURE0+P-1:he);let k=Z[H];k===void 0&&(k={type:void 0,texture:void 0},Z[H]=k),k.type===S&&k.texture===L||(he!==H&&(r.activeTexture(H),he=H),r.bindTexture(S,L||Re[S]),k.type=S,k.texture=L)},unbindTexture:function(){let S=Z[he];S!==void 0&&S.type!==void 0&&(r.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexImage3D:function(){try{r.compressedTexImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage2D:function(){try{r.texImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage3D:function(){try{r.texImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},updateUBOMapping:function(S,L){let H=a.get(L);H===void 0&&(H=new WeakMap,a.set(L,H));let k=H.get(S);k===void 0&&(k=r.getUniformBlockIndex(L,S.name),H.set(S,k))},uniformBlockBinding:function(S,L){let H=a.get(L).get(S);s.get(L)!==H&&(r.uniformBlockBinding(L,H,S.__bindingPointIndex),s.set(L,H))},texStorage2D:function(){try{r.texStorage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texStorage3D:function(){try{r.texStorage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage2D:function(){try{r.texSubImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage3D:function(){try{r.texSubImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D(...arguments)}catch(S){console.error("THREE.WebGLState:",S)}},scissor:function(S){Ge.equals(S)===!1&&(r.scissor(S.x,S.y,S.z,S.w),Ge.copy(S))},viewport:function(S){we.equals(S)===!1&&(r.viewport(S.x,S.y,S.z,S.w),we.copy(S))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},he=null,Z={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,v=null,g=null,f=null,m=null,y=null,_=null,x=new Je(0,0,0),M=0,b=!1,I=null,B=null,N=null,F=null,R=null,Ge.set(0,0,r.canvas.width,r.canvas.height),we.set(0,0,r.canvas.width,r.canvas.height),t.reset(),n.reset(),i.reset()}}}function C0(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new be,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(E,C){return p?new OffscreenCanvas(E,C):Ps("canvas")}function g(E,C,j){let V=1,S=re(E);if((S.width>j||S.height>j)&&(V=j/Math.max(S.width,S.height)),V<1){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let L=Math.floor(V*S.width),H=Math.floor(V*S.height);u===void 0&&(u=v(L,H));let k=C?v(L,H):u;return k.width=L,k.height=H,k.getContext("2d").drawImage(E,0,0,L,H),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+L+"x"+H+")."),k}return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),E}return E}function f(E){return E.generateMipmaps}function m(E){r.generateMipmap(E)}function y(E){return E.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?r.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(E,C,j,V,S=!1){if(E!==null){if(r[E]!==void 0)return r[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let L=C;if(C===r.RED&&(j===r.FLOAT&&(L=r.R32F),j===r.HALF_FLOAT&&(L=r.R16F),j===r.UNSIGNED_BYTE&&(L=r.R8)),C===r.RED_INTEGER&&(j===r.UNSIGNED_BYTE&&(L=r.R8UI),j===r.UNSIGNED_SHORT&&(L=r.R16UI),j===r.UNSIGNED_INT&&(L=r.R32UI),j===r.BYTE&&(L=r.R8I),j===r.SHORT&&(L=r.R16I),j===r.INT&&(L=r.R32I)),C===r.RG&&(j===r.FLOAT&&(L=r.RG32F),j===r.HALF_FLOAT&&(L=r.RG16F),j===r.UNSIGNED_BYTE&&(L=r.RG8)),C===r.RG_INTEGER&&(j===r.UNSIGNED_BYTE&&(L=r.RG8UI),j===r.UNSIGNED_SHORT&&(L=r.RG16UI),j===r.UNSIGNED_INT&&(L=r.RG32UI),j===r.BYTE&&(L=r.RG8I),j===r.SHORT&&(L=r.RG16I),j===r.INT&&(L=r.RG32I)),C===r.RGB_INTEGER&&(j===r.UNSIGNED_BYTE&&(L=r.RGB8UI),j===r.UNSIGNED_SHORT&&(L=r.RGB16UI),j===r.UNSIGNED_INT&&(L=r.RGB32UI),j===r.BYTE&&(L=r.RGB8I),j===r.SHORT&&(L=r.RGB16I),j===r.INT&&(L=r.RGB32I)),C===r.RGBA_INTEGER&&(j===r.UNSIGNED_BYTE&&(L=r.RGBA8UI),j===r.UNSIGNED_SHORT&&(L=r.RGBA16UI),j===r.UNSIGNED_INT&&(L=r.RGBA32UI),j===r.BYTE&&(L=r.RGBA8I),j===r.SHORT&&(L=r.RGBA16I),j===r.INT&&(L=r.RGBA32I)),C===r.RGB&&(j===r.UNSIGNED_INT_5_9_9_9_REV&&(L=r.RGB9_E5),j===r.UNSIGNED_INT_10F_11F_11F_REV&&(L=r.R11F_G11F_B10F)),C===r.RGBA){let H=S?va:Wt.getTransfer(V);j===r.FLOAT&&(L=r.RGBA32F),j===r.HALF_FLOAT&&(L=r.RGBA16F),j===r.UNSIGNED_BYTE&&(L=H===nn?r.SRGB8_ALPHA8:r.RGBA8),j===r.UNSIGNED_SHORT_4_4_4_4&&(L=r.RGBA4),j===r.UNSIGNED_SHORT_5_5_5_1&&(L=r.RGB5_A1)}return L!==r.R16F&&L!==r.R32F&&L!==r.RG16F&&L!==r.RG32F&&L!==r.RGBA16F&&L!==r.RGBA32F||e.get("EXT_color_buffer_float"),L}function x(E,C){let j;return E?C===null||C===rs||C===Ks?j=r.DEPTH24_STENCIL8:C===gi?j=r.DEPTH32F_STENCIL8:C===Zs&&(j=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===rs||C===Ks?j=r.DEPTH_COMPONENT24:C===gi?j=r.DEPTH_COMPONENT32F:C===Zs&&(j=r.DEPTH_COMPONENT16),j}function M(E,C){return f(E)===!0||E.isFramebufferTexture&&E.minFilter!==si&&E.minFilter!==Bn?Math.log2(Math.max(C.width,C.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?C.mipmaps.length:1}function b(E){let C=E.target;C.removeEventListener("dispose",b),(function(j){let V=n.get(j);if(V.__webglInit===void 0)return;let S=j.source,L=d.get(S);if(L){let H=L[V.__cacheKey];H.usedTimes--,H.usedTimes===0&&B(j),Object.keys(L).length===0&&d.delete(S)}n.remove(j)})(C),C.isVideoTexture&&h.delete(C)}function I(E){let C=E.target;C.removeEventListener("dispose",I),(function(j){let V=n.get(j);if(j.depthTexture&&(j.depthTexture.dispose(),n.remove(j.depthTexture)),j.isWebGLCubeRenderTarget)for(let L=0;L<6;L++){if(Array.isArray(V.__webglFramebuffer[L]))for(let H=0;H<V.__webglFramebuffer[L].length;H++)r.deleteFramebuffer(V.__webglFramebuffer[L][H]);else r.deleteFramebuffer(V.__webglFramebuffer[L]);V.__webglDepthbuffer&&r.deleteRenderbuffer(V.__webglDepthbuffer[L])}else{if(Array.isArray(V.__webglFramebuffer))for(let L=0;L<V.__webglFramebuffer.length;L++)r.deleteFramebuffer(V.__webglFramebuffer[L]);else r.deleteFramebuffer(V.__webglFramebuffer);if(V.__webglDepthbuffer&&r.deleteRenderbuffer(V.__webglDepthbuffer),V.__webglMultisampledFramebuffer&&r.deleteFramebuffer(V.__webglMultisampledFramebuffer),V.__webglColorRenderbuffer)for(let L=0;L<V.__webglColorRenderbuffer.length;L++)V.__webglColorRenderbuffer[L]&&r.deleteRenderbuffer(V.__webglColorRenderbuffer[L]);V.__webglDepthRenderbuffer&&r.deleteRenderbuffer(V.__webglDepthRenderbuffer)}let S=j.textures;for(let L=0,H=S.length;L<H;L++){let k=n.get(S[L]);k.__webglTexture&&(r.deleteTexture(k.__webglTexture),a.memory.textures--),n.remove(S[L])}n.remove(j)})(C)}function B(E){let C=n.get(E);r.deleteTexture(C.__webglTexture);let j=E.source;delete d.get(j)[C.__cacheKey],a.memory.textures--}let N=0;function F(E,C){let j=n.get(E);if(E.isVideoTexture&&(function(V){let S=a.render.frame;h.get(V)!==S&&(h.set(V,S),V.update())})(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&j.__version!==E.version){let V=E.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(V.complete!==!1)return void Z(j,E,C);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else E.isExternalTexture&&(j.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,j.__webglTexture,r.TEXTURE0+C)}let R={[Mn]:r.REPEAT,[Mr]:r.CLAMP_TO_EDGE,[Is]:r.MIRRORED_REPEAT},P={[si]:r.NEAREST,[pl]:r.NEAREST_MIPMAP_NEAREST,[is]:r.NEAREST_MIPMAP_LINEAR,[Bn]:r.LINEAR,[Ys]:r.LINEAR_MIPMAP_NEAREST,[ni]:r.LINEAR_MIPMAP_LINEAR},q={[Xd]:r.NEVER,[Jd]:r.ALWAYS,[jd]:r.LESS,[ph]:r.LEQUAL,[qd]:r.EQUAL,[Kd]:r.GEQUAL,[Yd]:r.GREATER,[Zd]:r.NOTEQUAL};function W(E,C){if(C.type!==gi||e.has("OES_texture_float_linear")!==!1||C.magFilter!==Bn&&C.magFilter!==Ys&&C.magFilter!==is&&C.magFilter!==ni&&C.minFilter!==Bn&&C.minFilter!==Ys&&C.minFilter!==is&&C.minFilter!==ni||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(E,r.TEXTURE_WRAP_S,R[C.wrapS]),r.texParameteri(E,r.TEXTURE_WRAP_T,R[C.wrapT]),E!==r.TEXTURE_3D&&E!==r.TEXTURE_2D_ARRAY||r.texParameteri(E,r.TEXTURE_WRAP_R,R[C.wrapR]),r.texParameteri(E,r.TEXTURE_MAG_FILTER,P[C.magFilter]),r.texParameteri(E,r.TEXTURE_MIN_FILTER,P[C.minFilter]),C.compareFunction&&(r.texParameteri(E,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(E,r.TEXTURE_COMPARE_FUNC,q[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===si||C.minFilter!==is&&C.minFilter!==ni||C.type===gi&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");r.texParameterf(E,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function ee(E,C){let j=!1;E.__webglInit===void 0&&(E.__webglInit=!0,C.addEventListener("dispose",b));let V=C.source,S=d.get(V);S===void 0&&(S={},d.set(V,S));let L=(function(H){let k=[];return k.push(H.wrapS),k.push(H.wrapT),k.push(H.wrapR||0),k.push(H.magFilter),k.push(H.minFilter),k.push(H.anisotropy),k.push(H.internalFormat),k.push(H.format),k.push(H.type),k.push(H.generateMipmaps),k.push(H.premultiplyAlpha),k.push(H.flipY),k.push(H.unpackAlignment),k.push(H.colorSpace),k.join()})(C);if(L!==E.__cacheKey){S[L]===void 0&&(S[L]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,j=!0),S[L].usedTimes++;let H=S[E.__cacheKey];H!==void 0&&(S[E.__cacheKey].usedTimes--,H.usedTimes===0&&B(C)),E.__cacheKey=L,E.__webglTexture=S[L].texture}return j}function he(E,C,j){return Math.floor(Math.floor(E/j)/C)}function Z(E,C,j){let V=r.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(V=r.TEXTURE_2D_ARRAY),C.isData3DTexture&&(V=r.TEXTURE_3D);let S=ee(E,C),L=C.source;t.bindTexture(V,E.__webglTexture,r.TEXTURE0+j);let H=n.get(L);if(L.version!==H.__version||S===!0){t.activeTexture(r.TEXTURE0+j);let k=Wt.getPrimaries(Wt.workingColorSpace),fe=C.colorSpace===ss?null:Wt.getPrimaries(C.colorSpace),ie=C.colorSpace===ss||k===fe?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let ae=g(C.image,!1,i.maxTextureSize);ae=Y(C,ae);let Ue=s.convert(C.format,C.colorSpace),ke=s.convert(C.type),Le,Qe=_(C.internalFormat,Ue,ke,C.colorSpace,C.isVideoTexture);W(V,C);let mt=C.mipmaps,_t=C.isVideoTexture!==!0,Lt=H.__version===void 0||S===!0,Rt=L.dataReady,Mt=M(C,ae);if(C.isDepthTexture)Qe=x(C.format===Wa,C.type),Lt&&(_t?t.texStorage2D(r.TEXTURE_2D,1,Qe,ae.width,ae.height):t.texImage2D(r.TEXTURE_2D,0,Qe,ae.width,ae.height,0,Ue,ke,null));else if(C.isDataTexture)if(mt.length>0){_t&&Lt&&t.texStorage2D(r.TEXTURE_2D,Mt,Qe,mt[0].width,mt[0].height);for(let Ze=0,O=mt.length;Ze<O;Ze++)Le=mt[Ze],_t?Rt&&t.texSubImage2D(r.TEXTURE_2D,Ze,0,0,Le.width,Le.height,Ue,ke,Le.data):t.texImage2D(r.TEXTURE_2D,Ze,Qe,Le.width,Le.height,0,Ue,ke,Le.data);C.generateMipmaps=!1}else _t?(Lt&&t.texStorage2D(r.TEXTURE_2D,Mt,Qe,ae.width,ae.height),Rt&&(function(Ze,O,oe,_e){let se=Ze.updateRanges;if(se.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,O.width,O.height,oe,_e,O.data);else{se.sort((D,X)=>D.start-X.start);let ne=0;for(let D=1;D<se.length;D++){let X=se[ne],K=se[D],ye=X.start+X.count,Me=he(K.start,O.width,4),Se=he(X.start,O.width,4);K.start<=ye+1&&Me===Se&&he(K.start+K.count-1,O.width,4)===Me?X.count=Math.max(X.count,K.start+K.count-X.start):(++ne,se[ne]=K)}se.length=ne+1;let $=r.getParameter(r.UNPACK_ROW_LENGTH),me=r.getParameter(r.UNPACK_SKIP_PIXELS),Te=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,O.width);for(let D=0,X=se.length;D<X;D++){let K=se[D],ye=Math.floor(K.start/4),Me=Math.ceil(K.count/4),Se=ye%O.width,Ce=Math.floor(ye/O.width),Ee=Me;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Se),r.pixelStorei(r.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(r.TEXTURE_2D,0,Se,Ce,Ee,1,oe,_e,O.data)}Ze.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,$),r.pixelStorei(r.UNPACK_SKIP_PIXELS,me),r.pixelStorei(r.UNPACK_SKIP_ROWS,Te)}})(C,ae,Ue,ke)):t.texImage2D(r.TEXTURE_2D,0,Qe,ae.width,ae.height,0,Ue,ke,ae.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){_t&&Lt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Mt,Qe,mt[0].width,mt[0].height,ae.depth);for(let Ze=0,O=mt.length;Ze<O;Ze++)if(Le=mt[Ze],C.format!==vi)if(Ue!==null)if(_t){if(Rt)if(C.layerUpdates.size>0){let oe=xh(Le.width,Le.height,C.format,C.type);for(let _e of C.layerUpdates){let se=Le.data.subarray(_e*oe/Le.data.BYTES_PER_ELEMENT,(_e+1)*oe/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Ze,0,0,_e,Le.width,Le.height,1,Ue,se)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Ze,0,0,0,Le.width,Le.height,ae.depth,Ue,Le.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Ze,Qe,Le.width,Le.height,ae.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Rt&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,Ze,0,0,0,Le.width,Le.height,ae.depth,Ue,ke,Le.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Ze,Qe,Le.width,Le.height,ae.depth,0,Ue,ke,Le.data)}else{_t&&Lt&&t.texStorage2D(r.TEXTURE_2D,Mt,Qe,mt[0].width,mt[0].height);for(let Ze=0,O=mt.length;Ze<O;Ze++)Le=mt[Ze],C.format!==vi?Ue!==null?_t?Rt&&t.compressedTexSubImage2D(r.TEXTURE_2D,Ze,0,0,Le.width,Le.height,Ue,Le.data):t.compressedTexImage2D(r.TEXTURE_2D,Ze,Qe,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Rt&&t.texSubImage2D(r.TEXTURE_2D,Ze,0,0,Le.width,Le.height,Ue,ke,Le.data):t.texImage2D(r.TEXTURE_2D,Ze,Qe,Le.width,Le.height,0,Ue,ke,Le.data)}else if(C.isDataArrayTexture)if(_t){if(Lt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Mt,Qe,ae.width,ae.height,ae.depth),Rt)if(C.layerUpdates.size>0){let Ze=xh(ae.width,ae.height,C.format,C.type);for(let O of C.layerUpdates){let oe=ae.data.subarray(O*Ze/ae.data.BYTES_PER_ELEMENT,(O+1)*Ze/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,O,ae.width,ae.height,1,Ue,ke,oe)}C.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Ue,ke,ae.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Qe,ae.width,ae.height,ae.depth,0,Ue,ke,ae.data);else if(C.isData3DTexture)_t?(Lt&&t.texStorage3D(r.TEXTURE_3D,Mt,Qe,ae.width,ae.height,ae.depth),Rt&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Ue,ke,ae.data)):t.texImage3D(r.TEXTURE_3D,0,Qe,ae.width,ae.height,ae.depth,0,Ue,ke,ae.data);else if(C.isFramebufferTexture){if(Lt)if(_t)t.texStorage2D(r.TEXTURE_2D,Mt,Qe,ae.width,ae.height);else{let Ze=ae.width,O=ae.height;for(let oe=0;oe<Mt;oe++)t.texImage2D(r.TEXTURE_2D,oe,Qe,Ze,O,0,Ue,ke,null),Ze>>=1,O>>=1}}else if(mt.length>0){if(_t&&Lt){let Ze=re(mt[0]);t.texStorage2D(r.TEXTURE_2D,Mt,Qe,Ze.width,Ze.height)}for(let Ze=0,O=mt.length;Ze<O;Ze++)Le=mt[Ze],_t?Rt&&t.texSubImage2D(r.TEXTURE_2D,Ze,0,0,Ue,ke,Le):t.texImage2D(r.TEXTURE_2D,Ze,Qe,Ue,ke,Le);C.generateMipmaps=!1}else if(_t){if(Lt){let Ze=re(ae);t.texStorage2D(r.TEXTURE_2D,Mt,Qe,Ze.width,Ze.height)}Rt&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ue,ke,ae)}else t.texImage2D(r.TEXTURE_2D,0,Qe,Ue,ke,ae);f(C)&&m(V),H.__version=L.version,C.onUpdate&&C.onUpdate(C)}E.__version=C.version}function de(E,C,j,V,S,L){let H=s.convert(j.format,j.colorSpace),k=s.convert(j.type),fe=_(j.internalFormat,H,k,j.colorSpace),ie=n.get(C),ae=n.get(j);if(ae.__renderTarget=C,!ie.__hasExternalTextures){let Ue=Math.max(1,C.width>>L),ke=Math.max(1,C.height>>L);S===r.TEXTURE_3D||S===r.TEXTURE_2D_ARRAY?t.texImage3D(S,L,fe,Ue,ke,C.depth,0,H,k,null):t.texImage2D(S,L,fe,Ue,ke,0,H,k,null)}t.bindFramebuffer(r.FRAMEBUFFER,E),Pe(C)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,V,S,ae.__webglTexture,0,Fe(C)):(S===r.TEXTURE_2D||S>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&S<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,V,S,ae.__webglTexture,L),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ne(E,C,j){if(r.bindRenderbuffer(r.RENDERBUFFER,E),C.depthBuffer){let V=C.depthTexture,S=V&&V.isDepthTexture?V.type:null,L=x(C.stencilBuffer,S),H=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,k=Fe(C);Pe(C)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,k,L,C.width,C.height):j?r.renderbufferStorageMultisample(r.RENDERBUFFER,k,L,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,L,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,H,r.RENDERBUFFER,E)}else{let V=C.textures;for(let S=0;S<V.length;S++){let L=V[S],H=s.convert(L.format,L.colorSpace),k=s.convert(L.type),fe=_(L.internalFormat,H,k,L.colorSpace),ie=Fe(C);j&&Pe(C)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ie,fe,C.width,C.height):Pe(C)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ie,fe,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,fe,C.width,C.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ge(E,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,E),!C.depthTexture||!C.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(C.depthTexture);j.__renderTarget=C,j.__webglTexture&&C.depthTexture.image.width===C.width&&C.depthTexture.image.height===C.height||(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),F(C.depthTexture,0);let V=j.__webglTexture,S=Fe(C);if(C.depthTexture.format===Ha)Pe(C)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,V,0,S):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,V,0);else{if(C.depthTexture.format!==Wa)throw new Error("Unknown depthTexture format");Pe(C)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,V,0,S):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,V,0)}}function we(E){let C=n.get(E),j=E.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==E.depthTexture){let V=E.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),V){let S=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,V.removeEventListener("dispose",S)};V.addEventListener("dispose",S),C.__depthDisposeCallback=S}C.__boundDepthTexture=V}if(E.depthTexture&&!C.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let V=E.texture.mipmaps;V&&V.length>0?Ge(C.__webglFramebuffer[0],E):Ge(C.__webglFramebuffer,E)}else if(j){C.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer[V]),C.__webglDepthbuffer[V]===void 0)C.__webglDepthbuffer[V]=r.createRenderbuffer(),Ne(C.__webglDepthbuffer[V],E,!1);else{let S=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,L=C.__webglDepthbuffer[V];r.bindRenderbuffer(r.RENDERBUFFER,L),r.framebufferRenderbuffer(r.FRAMEBUFFER,S,r.RENDERBUFFER,L)}}else{let V=E.texture.mipmaps;if(V&&V.length>0?t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=r.createRenderbuffer(),Ne(C.__webglDepthbuffer,E,!1);else{let S=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,L=C.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,L),r.framebufferRenderbuffer(r.FRAMEBUFFER,S,r.RENDERBUFFER,L)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}let Ve=[],Re=[];function Fe(E){return Math.min(i.maxSamples,E.samples)}function Pe(E){let C=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Y(E,C){let j=E.colorSpace,V=E.format,S=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||j!==On&&j!==ss&&(Wt.getTransfer(j)===nn?V===vi&&S===Hi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),C}function re(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=function(){let E=N;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),N+=1,E},this.resetTextureUnits=function(){N=0},this.setTexture2D=F,this.setTexture2DArray=function(E,C){let j=n.get(E);E.isRenderTargetTexture===!1&&E.version>0&&j.__version!==E.version?Z(j,E,C):t.bindTexture(r.TEXTURE_2D_ARRAY,j.__webglTexture,r.TEXTURE0+C)},this.setTexture3D=function(E,C){let j=n.get(E);E.isRenderTargetTexture===!1&&E.version>0&&j.__version!==E.version?Z(j,E,C):t.bindTexture(r.TEXTURE_3D,j.__webglTexture,r.TEXTURE0+C)},this.setTextureCube=function(E,C){let j=n.get(E);E.version>0&&j.__version!==E.version?(function(V,S,L){if(S.image.length!==6)return;let H=ee(V,S),k=S.source;t.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+L);let fe=n.get(k);if(k.version!==fe.__version||H===!0){t.activeTexture(r.TEXTURE0+L);let ie=Wt.getPrimaries(Wt.workingColorSpace),ae=S.colorSpace===ss?null:Wt.getPrimaries(S.colorSpace),Ue=S.colorSpace===ss||ie===ae?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let ke=S.isCompressedTexture||S.image[0].isCompressedTexture,Le=S.image[0]&&S.image[0].isDataTexture,Qe=[];for(let se=0;se<6;se++)Qe[se]=ke||Le?Le?S.image[se].image:S.image[se]:g(S.image[se],!0,i.maxCubemapSize),Qe[se]=Y(S,Qe[se]);let mt=Qe[0],_t=s.convert(S.format,S.colorSpace),Lt=s.convert(S.type),Rt=_(S.internalFormat,_t,Lt,S.colorSpace),Mt=S.isVideoTexture!==!0,Ze=fe.__version===void 0||H===!0,O=k.dataReady,oe,_e=M(S,mt);if(W(r.TEXTURE_CUBE_MAP,S),ke){Mt&&Ze&&t.texStorage2D(r.TEXTURE_CUBE_MAP,_e,Rt,mt.width,mt.height);for(let se=0;se<6;se++){oe=Qe[se].mipmaps;for(let ne=0;ne<oe.length;ne++){let $=oe[ne];S.format!==vi?_t!==null?Mt?O&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,ne,0,0,$.width,$.height,_t,$.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,ne,Rt,$.width,$.height,0,$.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,ne,0,0,$.width,$.height,_t,Lt,$.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,ne,Rt,$.width,$.height,0,_t,Lt,$.data)}}}else{if(oe=S.mipmaps,Mt&&Ze){oe.length>0&&_e++;let se=re(Qe[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,_e,Rt,se.width,se.height)}for(let se=0;se<6;se++)if(Le){Mt?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Qe[se].width,Qe[se].height,_t,Lt,Qe[se].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Rt,Qe[se].width,Qe[se].height,0,_t,Lt,Qe[se].data);for(let ne=0;ne<oe.length;ne++){let $=oe[ne].image[se].image;Mt?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,ne+1,0,0,$.width,$.height,_t,Lt,$.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,ne+1,Rt,$.width,$.height,0,_t,Lt,$.data)}}else{Mt?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,_t,Lt,Qe[se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Rt,_t,Lt,Qe[se]);for(let ne=0;ne<oe.length;ne++){let $=oe[ne];Mt?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,ne+1,0,0,_t,Lt,$.image[se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,ne+1,Rt,_t,Lt,$.image[se])}}}f(S)&&m(r.TEXTURE_CUBE_MAP),fe.__version=k.version,S.onUpdate&&S.onUpdate(S)}V.__version=S.version})(j,E,C):t.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture,r.TEXTURE0+C)},this.rebindTextures=function(E,C,j){let V=n.get(E);C!==void 0&&de(V.__webglFramebuffer,E,E.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),j!==void 0&&we(E)},this.setupRenderTarget=function(E){let C=E.texture,j=n.get(E),V=n.get(C);E.addEventListener("dispose",I);let S=E.textures,L=E.isWebGLCubeRenderTarget===!0,H=S.length>1;if(H||(V.__webglTexture===void 0&&(V.__webglTexture=r.createTexture()),V.__version=C.version,a.memory.textures++),L){j.__webglFramebuffer=[];for(let k=0;k<6;k++)if(C.mipmaps&&C.mipmaps.length>0){j.__webglFramebuffer[k]=[];for(let fe=0;fe<C.mipmaps.length;fe++)j.__webglFramebuffer[k][fe]=r.createFramebuffer()}else j.__webglFramebuffer[k]=r.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){j.__webglFramebuffer=[];for(let k=0;k<C.mipmaps.length;k++)j.__webglFramebuffer[k]=r.createFramebuffer()}else j.__webglFramebuffer=r.createFramebuffer();if(H)for(let k=0,fe=S.length;k<fe;k++){let ie=n.get(S[k]);ie.__webglTexture===void 0&&(ie.__webglTexture=r.createTexture(),a.memory.textures++)}if(E.samples>0&&Pe(E)===!1){j.__webglMultisampledFramebuffer=r.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let k=0;k<S.length;k++){let fe=S[k];j.__webglColorRenderbuffer[k]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,j.__webglColorRenderbuffer[k]);let ie=s.convert(fe.format,fe.colorSpace),ae=s.convert(fe.type),Ue=_(fe.internalFormat,ie,ae,fe.colorSpace,E.isXRRenderTarget===!0),ke=Fe(E);r.renderbufferStorageMultisample(r.RENDERBUFFER,ke,Ue,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.RENDERBUFFER,j.__webglColorRenderbuffer[k])}r.bindRenderbuffer(r.RENDERBUFFER,null),E.depthBuffer&&(j.__webglDepthRenderbuffer=r.createRenderbuffer(),Ne(j.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(L){t.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture),W(r.TEXTURE_CUBE_MAP,C);for(let k=0;k<6;k++)if(C.mipmaps&&C.mipmaps.length>0)for(let fe=0;fe<C.mipmaps.length;fe++)de(j.__webglFramebuffer[k][fe],E,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+k,fe);else de(j.__webglFramebuffer[k],E,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);f(C)&&m(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(H){for(let k=0,fe=S.length;k<fe;k++){let ie=S[k],ae=n.get(ie),Ue=r.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Ue=E.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Ue,ae.__webglTexture),W(Ue,ie),de(j.__webglFramebuffer,E,ie,r.COLOR_ATTACHMENT0+k,Ue,0),f(ie)&&m(Ue)}t.unbindTexture()}else{let k=r.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(k=E.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(k,V.__webglTexture),W(k,C),C.mipmaps&&C.mipmaps.length>0)for(let fe=0;fe<C.mipmaps.length;fe++)de(j.__webglFramebuffer[fe],E,C,r.COLOR_ATTACHMENT0,k,fe);else de(j.__webglFramebuffer,E,C,r.COLOR_ATTACHMENT0,k,0);f(C)&&m(k),t.unbindTexture()}E.depthBuffer&&we(E)},this.updateRenderTargetMipmap=function(E){let C=E.textures;for(let j=0,V=C.length;j<V;j++){let S=C[j];if(f(S)){let L=y(E),H=n.get(S).__webglTexture;t.bindTexture(L,H),m(L),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(E){if(E.samples>0){if(Pe(E)===!1){let C=E.textures,j=E.width,V=E.height,S=r.COLOR_BUFFER_BIT,L=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,H=n.get(E),k=C.length>1;if(k)for(let ie=0;ie<C.length;ie++)t.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ie,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,H.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ie,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,H.__webglMultisampledFramebuffer);let fe=E.texture.mipmaps;fe&&fe.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,H.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,H.__webglFramebuffer);for(let ie=0;ie<C.length;ie++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(S|=r.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(S|=r.STENCIL_BUFFER_BIT)),k){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,H.__webglColorRenderbuffer[ie]);let ae=n.get(C[ie]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ae,0)}r.blitFramebuffer(0,0,j,V,0,0,j,V,S,r.NEAREST),c===!0&&(Ve.length=0,Re.length=0,Ve.push(r.COLOR_ATTACHMENT0+ie),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Ve.push(L),Re.push(L),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Re)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ve))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),k)for(let ie=0;ie<C.length;ie++){t.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ie,r.RENDERBUFFER,H.__webglColorRenderbuffer[ie]);let ae=n.get(C[ie]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,H.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ie,r.TEXTURE_2D,ae,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,H.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let C=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[C])}}},this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=de,this.useMultisampledRTT=Pe}function R0(r,e){return{convert:function(t,n=ss){let i,s=Wt.getTransfer(n);if(t===Hi)return r.UNSIGNED_BYTE;if(t===ml)return r.UNSIGNED_SHORT_4_4_4_4;if(t===gl)return r.UNSIGNED_SHORT_5_5_5_1;if(t===Nc)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===Uc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(t===Lc)return r.BYTE;if(t===Dc)return r.SHORT;if(t===Zs)return r.UNSIGNED_SHORT;if(t===fl)return r.INT;if(t===rs)return r.UNSIGNED_INT;if(t===gi)return r.FLOAT;if(t===Pr)return r.HALF_FLOAT;if(t===Gd)return r.ALPHA;if(t===kd)return r.RGB;if(t===vi)return r.RGBA;if(t===Ha)return r.DEPTH_COMPONENT;if(t===Wa)return r.DEPTH_STENCIL;if(t===vl)return r.RED;if(t===yl)return r.RED_INTEGER;if(t===Vd)return r.RG;if(t===Bc)return r.RG_INTEGER;if(t===Oc)return r.RGBA_INTEGER;if(t===_l||t===xl||t===Ml||t===Tl)if(s===nn){if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(t===_l)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===xl)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Ml)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Tl)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=e.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(t===_l)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===xl)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Ml)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Tl)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Fc||t===zc||t===Gc||t===kc){if(i=e.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(t===Fc)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===zc)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Gc)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===kc)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Vc||t===Hc||t===Wc){if(i=e.get("WEBGL_compressed_texture_etc"),i===null)return null;if(t===Vc||t===Hc)return s===nn?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(t===Wc)return s===nn?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(t===Xc||t===jc||t===qc||t===Yc||t===Zc||t===Kc||t===Jc||t===$c||t===Qc||t===eh||t===th||t===nh||t===ih||t===rh){if(i=e.get("WEBGL_compressed_texture_astc"),i===null)return null;if(t===Xc)return s===nn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===jc)return s===nn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===qc)return s===nn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Yc)return s===nn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Zc)return s===nn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Kc)return s===nn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Jc)return s===nn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===$c)return s===nn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Qc)return s===nn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===eh)return s===nn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===th)return s===nn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===nh)return s===nn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===ih)return s===nn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===rh)return s===nn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===sh||t===ah||t===oh){if(i=e.get("EXT_texture_compression_bptc"),i===null)return null;if(t===sh)return s===nn?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===ah)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===oh)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===lh||t===ch||t===hh||t===uh){if(i=e.get("EXT_texture_compression_rgtc"),i===null)return null;if(t===lh)return i.COMPRESSED_RED_RGTC1_EXT;if(t===ch)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===hh)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===uh)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Ks?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var Dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ea(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ei({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new Kt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends sr{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,v=null,g=typeof XRWebGLBinding<"u",f=new Dh,m={},y=t.getContextAttributes(),_=null,x=null,M=[],b=[],I=new be,B=null,N=new sn;N.viewport=new Zt;let F=new sn;F.viewport=new Zt;let R=[N,F],P=new il,q=null,W=null;function ee(Re){let Fe=b.indexOf(Re.inputSource);if(Fe===-1)return;let Pe=M[Fe];Pe!==void 0&&(Pe.update(Re.inputSource,Re.frame,l||a),Pe.dispatchEvent({type:Re.type,data:Re.inputSource}))}function he(){i.removeEventListener("select",ee),i.removeEventListener("selectstart",ee),i.removeEventListener("selectend",ee),i.removeEventListener("squeeze",ee),i.removeEventListener("squeezestart",ee),i.removeEventListener("squeezeend",ee),i.removeEventListener("end",he),i.removeEventListener("inputsourceschange",Z);for(let Re=0;Re<M.length;Re++){let Fe=b[Re];Fe!==null&&(b[Re]=null,M[Re].disconnect(Fe))}q=null,W=null,f.reset();for(let Re in m)delete m[Re];e.setRenderTarget(_),p=null,d=null,u=null,i=null,x=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(B),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}function Z(Re){for(let Fe=0;Fe<Re.removed.length;Fe++){let Pe=Re.removed[Fe],Y=b.indexOf(Pe);Y>=0&&(b[Y]=null,M[Y].disconnect(Pe))}for(let Fe=0;Fe<Re.added.length;Fe++){let Pe=Re.added[Fe],Y=b.indexOf(Pe);if(Y===-1){for(let E=0;E<M.length;E++){if(E>=b.length){b.push(Pe),Y=E;break}if(b[E]===null){b[E]=Pe,Y=E;break}}if(Y===-1)break}let re=M[Y];re&&re.connect(Pe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Re){let Fe=M[Re];return Fe===void 0&&(Fe=new Us,M[Re]=Fe),Fe.getTargetRaySpace()},this.getControllerGrip=function(Re){let Fe=M[Re];return Fe===void 0&&(Fe=new Us,M[Re]=Fe),Fe.getGripSpace()},this.getHand=function(Re){let Fe=M[Re];return Fe===void 0&&(Fe=new Us,M[Re]=Fe),Fe.getHandSpace()},this.setFramebufferScaleFactor=function(Re){s=Re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Re){o=Re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Re){l=Re},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function(Re){if(i=Re,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",ee),i.addEventListener("selectstart",ee),i.addEventListener("selectend",ee),i.addEventListener("squeeze",ee),i.addEventListener("squeezestart",ee),i.addEventListener("squeezeend",ee),i.addEventListener("end",he),i.addEventListener("inputsourceschange",Z),y.xrCompatible!==!0&&await t.makeXRCompatible(),B=e.getPixelRatio(),e.getSize(I),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Fe=null,Pe=null,Y=null;y.depth&&(Y=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Fe=y.stencil?Wa:Ha,Pe=y.stencil?Ks:rs);let re={colorFormat:t.RGBA8,depthFormat:Y,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(re),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new fi(d.textureWidth,d.textureHeight,{format:vi,type:Hi,depthTexture:new wa(d.textureWidth,d.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,Fe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Fe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,t,Fe),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new fi(p.framebufferWidth,p.framebufferHeight,{format:vi,type:Hi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Ve.setContext(i),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};let de=new w,Ne=new w;function Ge(Re,Fe){Fe===null?Re.matrixWorld.copy(Re.matrix):Re.matrixWorld.multiplyMatrices(Fe.matrixWorld,Re.matrix),Re.matrixWorldInverse.copy(Re.matrixWorld).invert()}this.updateCamera=function(Re){if(i===null)return;let Fe=Re.near,Pe=Re.far;f.texture!==null&&(f.depthNear>0&&(Fe=f.depthNear),f.depthFar>0&&(Pe=f.depthFar)),P.near=F.near=N.near=Fe,P.far=F.far=N.far=Pe,q===P.near&&W===P.far||(i.updateRenderState({depthNear:P.near,depthFar:P.far}),q=P.near,W=P.far),P.layers.mask=6|Re.layers.mask,N.layers.mask=3&P.layers.mask,F.layers.mask=5&P.layers.mask;let Y=Re.parent,re=P.cameras;Ge(P,Y);for(let E=0;E<re.length;E++)Ge(re[E],Y);re.length===2?(function(E,C,j){de.setFromMatrixPosition(C.matrixWorld),Ne.setFromMatrixPosition(j.matrixWorld);let V=de.distanceTo(Ne),S=C.projectionMatrix.elements,L=j.projectionMatrix.elements,H=S[14]/(S[10]-1),k=S[14]/(S[10]+1),fe=(S[9]+1)/S[5],ie=(S[9]-1)/S[5],ae=(S[8]-1)/S[0],Ue=(L[8]+1)/L[0],ke=H*ae,Le=H*Ue,Qe=V/(-ae+Ue),mt=Qe*-ae;if(C.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(mt),E.translateZ(Qe),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert(),S[10]===-1)E.projectionMatrix.copy(C.projectionMatrix),E.projectionMatrixInverse.copy(C.projectionMatrixInverse);else{let _t=H+Qe,Lt=k+Qe,Rt=ke-mt,Mt=Le+(V-mt),Ze=fe*k/Lt*_t,O=ie*k/Lt*_t;E.projectionMatrix.makePerspective(Rt,Mt,Ze,O,_t,Lt),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}})(P,N,F):P.projectionMatrix.copy(N.projectionMatrix),(function(E,C,j){j===null?E.matrix.copy(C.matrixWorld):(E.matrix.copy(j.matrixWorld),E.matrix.invert(),E.matrix.multiply(C.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(C.projectionMatrix),E.projectionMatrixInverse.copy(C.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=2*Hr*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)})(Re,P,Y)},this.getCamera=function(){return P},this.getFoveation=function(){if(d!==null||p!==null)return c},this.setFoveation=function(Re){c=Re,d!==null&&(d.fixedFoveation=Re),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Re)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(P)},this.getCameraTexture=function(Re){return m[Re]};let we=null,Ve=new Ip;Ve.setAnimationLoop(function(Re,Fe){if(h=Fe.getViewerPose(l||a),v=Fe,h!==null){let Pe=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let Y=!1;Pe.length!==P.cameras.length&&(P.cameras.length=0,Y=!0);for(let E=0;E<Pe.length;E++){let C=Pe[E],j=null;if(p!==null)j=p.getViewport(C);else{let S=u.getViewSubImage(d,C);j=S.viewport,E===0&&(e.setRenderTargetTextures(x,S.colorTexture,S.depthStencilTexture),e.setRenderTarget(x))}let V=R[E];V===void 0&&(V=new sn,V.layers.enable(E),V.viewport=new Zt,R[E]=V),V.matrix.fromArray(C.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(C.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(j.x,j.y,j.width,j.height),E===0&&(P.matrix.copy(V.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Y===!0&&P.cameras.push(V)}let re=i.enabledFeatures;if(re&&re.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let E=u.getDepthInformation(Pe[0]);E&&E.isValid&&E.texture&&f.init(E,i.renderState)}if(re&&re.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let E=0;E<Pe.length;E++){let C=Pe[E].camera;if(C){let j=m[C];j||(j=new Ea,m[C]=j);let V=u.getCameraImage(C);j.sourceTexture=V}}}}for(let Pe=0;Pe<M.length;Pe++){let Y=b[Pe],re=M[Pe];Y!==null&&re!==void 0&&re.update(Y,Fe,l||a)}we&&we(Re,Fe),Fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Fe}),v=null}),this.setAnimationLoop=function(Re){we=Re},this.dispose=function(){}}},ls=new Ai,I0=new ut;function P0(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===li&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===li&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,c=a.envMapRotation;o&&(i.envMap.value=o,ls.copy(c),ls.x*=-1,ls.y*=-1,ls.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),i.envMapRotation.value.setFromMatrix4(I0.makeRotationFromEuler(ls)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap&&(i.lightMap.value=s.lightMap,i.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,i.lightMapTransform)),s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,vh(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,c){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),h.envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(l,h,u){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===li&&l.clearcoatNormalScale.value.negate())),h.dispersion>0&&(l.dispersion.value=h.dispersion),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=u.texture,l.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(i,s,c)):s.isMeshMatcapMaterial?(n(i,s),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(l,h){let u=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(u.matrixWorld),l.nearDistance.value=u.shadow.camera.near,l.farDistance.value=u.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(l,h,u,d){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*u,l.scale.value=.5*d,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function L0(r,e,t,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(u,d,p,v){let g=u.value,f=d+"_"+p;if(v[f]===void 0)return v[f]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let m=v[f];if(typeof g=="number"||typeof g=="boolean"){if(m!==g)return v[f]=g,!0}else if(m.equals(g)===!1)return m.copy(g),!0}return!1}function l(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(i[d.id]),delete i[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=i[u.id];p===void 0&&((function(f){let m=f.uniforms,y=0,_=16;for(let M=0,b=m.length;M<b;M++){let I=Array.isArray(m[M])?m[M]:[m[M]];for(let B=0,N=I.length;B<N;B++){let F=I[B],R=Array.isArray(F.value)?F.value:[F.value];for(let P=0,q=R.length;P<q;P++){let W=l(R[P]),ee=y%_,he=ee%W.boundary,Z=ee+he;y+=he,Z!==0&&_-Z<W.storage&&(y+=_-Z),F.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=W.storage}}}let x=y%_;x>0&&(y+=_-x),f.__size=y,f.__cache={}})(u),p=(function(f){let m=(function(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=m;let y=r.createBuffer(),_=f.__size,x=f.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,_,x),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,m,y),y})(u),i[u.id]=p,u.addEventListener("dispose",h));let v=d.program;n.updateUBOMapping(u,v);let g=e.render.frame;s[u.id]!==g&&((function(f){let m=i[f.id],y=f.uniforms,_=f.__cache;r.bindBuffer(r.UNIFORM_BUFFER,m);for(let x=0,M=y.length;x<M;x++){let b=Array.isArray(y[x])?y[x]:[y[x]];for(let I=0,B=b.length;I<B;I++){let N=b[I];if(c(N,x,I,_)===!0){let F=N.__offset,R=Array.isArray(N.value)?N.value:[N.value],P=0;for(let q=0;q<R.length;q++){let W=R[q],ee=l(W);typeof W=="number"||typeof W=="boolean"?(N.__data[0]=W,r.bufferSubData(r.UNIFORM_BUFFER,F+P,N.__data)):W.isMatrix3?(N.__data[0]=W.elements[0],N.__data[1]=W.elements[1],N.__data[2]=W.elements[2],N.__data[3]=0,N.__data[4]=W.elements[3],N.__data[5]=W.elements[4],N.__data[6]=W.elements[5],N.__data[7]=0,N.__data[8]=W.elements[6],N.__data[9]=W.elements[7],N.__data[10]=W.elements[8],N.__data[11]=0):(W.toArray(N.__data,P),P+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,F,N.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=g)},dispose:function(){for(let u in i)r.deleteBuffer(i[u]);a=[],i={},s={}}}}var yi=class{constructor(e={}){let{canvas:t=$d(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=new Uint32Array(4),g=new Int32Array(4),f=null,m=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=dr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,M=!1;this._outputColorSpace=yt;let b=0,I=0,B=null,N=-1,F=null,R=new Zt,P=new Zt,q=null,W=new Je(0),ee=0,he=t.width,Z=t.height,de=1,Ne=null,Ge=null,we=new Zt(0,0,he,Z),Ve=new Zt(0,0,he,Z),Re=!1,Fe=new Sr,Pe=!1,Y=!1,re=new ut,E=new w,C=new Zt,j={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},V=!1;function S(){return B===null?de:1}let L,H,k,fe,ie,ae,Ue,ke,Le,Qe,mt,_t,Lt,Rt,Mt,Ze,O,oe,_e,se,ne,$,me,Te,D=n;function X(U,le){return t.getContext(U,le)}try{let U={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),D===null){let le="webgl2";if(D=X(le,U),D===null)throw X(le)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}function K(){L=new fm(D),L.init(),$=new R0(D,L),H=new cm(D,L,e,$),k=new A0(D,L),H.reversedDepthBuffer&&d&&k.buffers.depth.setReversed(!0),fe=new vm(D),ie=new v0,ae=new C0(D,L,k,ie,H,$,fe),Ue=new um(x),ke=new pm(x),Le=new rm(D),me=new om(D,Le),Qe=new mm(D,Le,fe,me),mt=new _m(D,Qe,Le,fe),_e=new ym(D,H,ae),Ze=new hm(ie),_t=new g0(x,Ue,ke,L,H,me,Ze),Lt=new P0(x,ie),Rt=new _0,Mt=new S0(L),oe=new am(x,Ue,ke,k,mt,p,c),O=new w0(x,mt,H),Te=new L0(D,fe,H,k),se=new lm(D,L,fe),ne=new gm(D,L,fe),fe.programs=_t.programs,x.capabilities=H,x.extensions=L,x.properties=ie,x.renderLists=Rt,x.shadowMap=O,x.state=k,x.info=fe}K();let ye=new Nh(x,D);function Me(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let U=fe.autoReset,le=O.enabled,ge=O.autoUpdate,Ie=O.needsUpdate,pe=O.type;K(),fe.autoReset=U,O.enabled=le,O.autoUpdate=ge,O.needsUpdate=Ie,O.type=pe}function Ce(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Ee(U){let le=U.target;le.removeEventListener("dispose",Ee),(function(ge){(function(Ie){let pe=ie.get(Ie).programs;pe!==void 0&&(pe.forEach(function(Be){_t.releaseProgram(Be)}),Ie.isShaderMaterial&&_t.releaseShaderCache(Ie))})(ge),ie.remove(ge)})(le)}function Oe(U,le,ge){U.transparent===!0&&U.side===zt&&U.forceSinglePass===!1?(U.side=li,U.needsUpdate=!0,un(U,le,ge),U.side=Rr,U.needsUpdate=!0,un(U,le,ge),U.side=zt):un(U,le,ge)}this.xr=ye,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let U=L.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=L.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(U){U!==void 0&&(de=U,this.setSize(he,Z,!1))},this.getSize=function(U){return U.set(he,Z)},this.setSize=function(U,le,ge=!0){ye.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(he=U,Z=le,t.width=Math.floor(U*de),t.height=Math.floor(le*de),ge===!0&&(t.style.width=U+"px",t.style.height=le+"px"),this.setViewport(0,0,U,le))},this.getDrawingBufferSize=function(U){return U.set(he*de,Z*de).floor()},this.setDrawingBufferSize=function(U,le,ge){he=U,Z=le,de=ge,t.width=Math.floor(U*ge),t.height=Math.floor(le*ge),this.setViewport(0,0,U,le)},this.getCurrentViewport=function(U){return U.copy(R)},this.getViewport=function(U){return U.copy(we)},this.setViewport=function(U,le,ge,Ie){U.isVector4?we.set(U.x,U.y,U.z,U.w):we.set(U,le,ge,Ie),k.viewport(R.copy(we).multiplyScalar(de).round())},this.getScissor=function(U){return U.copy(Ve)},this.setScissor=function(U,le,ge,Ie){U.isVector4?Ve.set(U.x,U.y,U.z,U.w):Ve.set(U,le,ge,Ie),k.scissor(P.copy(Ve).multiplyScalar(de).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(U){k.setScissorTest(Re=U)},this.setOpaqueSort=function(U){Ne=U},this.setTransparentSort=function(U){Ge=U},this.getClearColor=function(U){return U.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor(...arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha(...arguments)},this.clear=function(U=!0,le=!0,ge=!0){let Ie=0;if(U){let pe=!1;if(B!==null){let Be=B.texture.format;pe=Be===Oc||Be===Bc||Be===yl}if(pe){let Be=B.texture.type,et=Be===Hi||Be===rs||Be===Zs||Be===Ks||Be===ml||Be===gl,De=oe.getClearColor(),je=oe.getClearAlpha(),$e=De.r,St=De.g,Ye=De.b;et?(v[0]=$e,v[1]=St,v[2]=Ye,v[3]=je,D.clearBufferuiv(D.COLOR,0,v)):(g[0]=$e,g[1]=St,g[2]=Ye,g[3]=je,D.clearBufferiv(D.COLOR,0,g))}else Ie|=D.COLOR_BUFFER_BIT}le&&(Ie|=D.DEPTH_BUFFER_BIT),ge&&(Ie|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),oe.dispose(),Rt.dispose(),Mt.dispose(),ie.dispose(),Ue.dispose(),ke.dispose(),mt.dispose(),me.dispose(),Te.dispose(),_t.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",lt),ye.removeEventListener("sessionend",Xe),gt.stop()},this.renderBufferDirect=function(U,le,ge,Ie,pe,Be){le===null&&(le=j);let et=pe.isMesh&&pe.matrixWorld.determinant()<0,De=(function(Dt,pn,rn,It,bt){pn.isScene!==!0&&(pn=j),ae.resetTextureUnits();let Kn=pn.fog,pr=It.isMeshStandardMaterial?pn.environment:null,En=B===null?x.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:On,ci=(It.isMeshStandardMaterial?ke:Ue).get(It.envMap||pr),jn=It.vertexColors===!0&&!!rn.attributes.color&&rn.attributes.color.itemSize===4,Qt=!!rn.attributes.tangent&&(!!It.normalMap||It.anisotropy>0),hi=!!rn.morphAttributes.position,ia=!!rn.morphAttributes.normal,ui=!!rn.morphAttributes.color,Za=dr;It.toneMapped&&(B!==null&&B.isXRRenderTarget!==!0||(Za=x.toneMapping));let ds=rn.morphAttributes.position||rn.morphAttributes.normal||rn.morphAttributes.color,fr=ds!==void 0?ds.length:0,Nt=ie.get(It),Jn=m.state.lights;if(Pe===!0&&(Y===!0||Dt!==F)){let Cn=Dt===F&&It.id===N;Ze.setState(It,Dt,Cn)}let Nn=!1;It.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==Jn.state.version||Nt.outputColorSpace!==En||bt.isBatchedMesh&&Nt.batching===!1?Nn=!0:bt.isBatchedMesh||Nt.batching!==!0?bt.isBatchedMesh&&Nt.batchingColor===!0&&bt.colorTexture===null||bt.isBatchedMesh&&Nt.batchingColor===!1&&bt.colorTexture!==null||bt.isInstancedMesh&&Nt.instancing===!1?Nn=!0:bt.isInstancedMesh||Nt.instancing!==!0?bt.isSkinnedMesh&&Nt.skinning===!1?Nn=!0:bt.isSkinnedMesh||Nt.skinning!==!0?bt.isInstancedMesh&&Nt.instancingColor===!0&&bt.instanceColor===null||bt.isInstancedMesh&&Nt.instancingColor===!1&&bt.instanceColor!==null||bt.isInstancedMesh&&Nt.instancingMorph===!0&&bt.morphTexture===null||bt.isInstancedMesh&&Nt.instancingMorph===!1&&bt.morphTexture!==null||Nt.envMap!==ci||It.fog===!0&&Nt.fog!==Kn?Nn=!0:Nt.numClippingPlanes===void 0||Nt.numClippingPlanes===Ze.numPlanes&&Nt.numIntersection===Ze.numIntersection?(Nt.vertexAlphas!==jn||Nt.vertexTangents!==Qt||Nt.morphTargets!==hi||Nt.morphNormals!==ia||Nt.morphColors!==ui||Nt.toneMapping!==Za||Nt.morphTargetsCount!==fr)&&(Nn=!0):Nn=!0:Nn=!0:Nn=!0:Nn=!0:(Nn=!0,Nt.__version=It.version);let qi=Nt.currentProgram;Nn===!0&&(qi=un(It,pn,bt));let Ur=!1,ps=!1,ra=!1,ln=qi.getUniforms(),Li=Nt.uniforms;if(k.useProgram(qi.program)&&(Ur=!0,ps=!0,ra=!0),It.id!==N&&(N=It.id,ps=!0),Ur||F!==Dt){k.buffers.depth.getReversed()&&Dt.reversedDepth!==!0&&(Dt._reversedDepth=!0,Dt.updateProjectionMatrix()),ln.setValue(D,"projectionMatrix",Dt.projectionMatrix),ln.setValue(D,"viewMatrix",Dt.matrixWorldInverse);let Cn=ln.map.cameraPosition;Cn!==void 0&&Cn.setValue(D,E.setFromMatrixPosition(Dt.matrixWorld)),H.logarithmicDepthBuffer&&ln.setValue(D,"logDepthBufFC",2/(Math.log(Dt.far+1)/Math.LN2)),(It.isMeshPhongMaterial||It.isMeshToonMaterial||It.isMeshLambertMaterial||It.isMeshBasicMaterial||It.isMeshStandardMaterial||It.isShaderMaterial)&&ln.setValue(D,"isOrthographic",Dt.isOrthographicCamera===!0),F!==Dt&&(F=Dt,ps=!0,ra=!0)}if(bt.isSkinnedMesh){ln.setOptional(D,bt,"bindMatrix"),ln.setOptional(D,bt,"bindMatrixInverse");let Cn=bt.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),ln.setValue(D,"boneTexture",Cn.boneTexture,ae))}bt.isBatchedMesh&&(ln.setOptional(D,bt,"batchingTexture"),ln.setValue(D,"batchingTexture",bt._matricesTexture,ae),ln.setOptional(D,bt,"batchingIdTexture"),ln.setValue(D,"batchingIdTexture",bt._indirectTexture,ae),ln.setOptional(D,bt,"batchingColorTexture"),bt._colorsTexture!==null&&ln.setValue(D,"batchingColorTexture",bt._colorsTexture,ae));let Fn=rn.morphAttributes;Fn.position===void 0&&Fn.normal===void 0&&Fn.color===void 0||_e.update(bt,rn,qi),(ps||Nt.receiveShadow!==bt.receiveShadow)&&(Nt.receiveShadow=bt.receiveShadow,ln.setValue(D,"receiveShadow",bt.receiveShadow)),It.isMeshGouraudMaterial&&It.envMap!==null&&(Li.envMap.value=ci,Li.flipEnvMap.value=ci.isCubeTexture&&ci.isRenderTargetTexture===!1?-1:1),It.isMeshStandardMaterial&&It.envMap===null&&pn.environment!==null&&(Li.envMapIntensity.value=pn.environmentIntensity),ps&&(ln.setValue(D,"toneMappingExposure",x.toneMappingExposure),Nt.needsLights&&($n=ra,(fn=Li).ambientLightColor.needsUpdate=$n,fn.lightProbe.needsUpdate=$n,fn.directionalLights.needsUpdate=$n,fn.directionalLightShadows.needsUpdate=$n,fn.pointLights.needsUpdate=$n,fn.pointLightShadows.needsUpdate=$n,fn.spotLights.needsUpdate=$n,fn.spotLightShadows.needsUpdate=$n,fn.rectAreaLights.needsUpdate=$n,fn.hemisphereLights.needsUpdate=$n),Kn&&It.fog===!0&&Lt.refreshFogUniforms(Li,Kn),Lt.refreshMaterialUniforms(Li,It,de,Z,m.state.transmissionRenderTarget[Dt.id]),ea.upload(D,Xn(Nt),Li,ae));var fn,$n;if(It.isShaderMaterial&&It.uniformsNeedUpdate===!0&&(ea.upload(D,Xn(Nt),Li,ae),It.uniformsNeedUpdate=!1),It.isSpriteMaterial&&ln.setValue(D,"center",bt.center),ln.setValue(D,"modelViewMatrix",bt.modelViewMatrix),ln.setValue(D,"normalMatrix",bt.normalMatrix),ln.setValue(D,"modelMatrix",bt.matrixWorld),It.isShaderMaterial||It.isRawShaderMaterial){let Cn=It.uniformsGroups;for(let Ka=0,fs=Cn.length;Ka<fs;Ka++){let Nl=Cn[Ka];Te.update(Nl,qi),Te.bind(Nl,qi)}}return qi})(U,le,ge,Ie,pe);k.setMaterial(Ie,et);let je=ge.index,$e=1;if(Ie.wireframe===!0){if(je=Qe.getWireframeAttribute(ge),je===void 0)return;$e=2}let St=ge.drawRange,Ye=ge.attributes.position,ze=St.start*$e,at=(St.start+St.count)*$e;Be!==null&&(ze=Math.max(ze,Be.start*$e),at=Math.min(at,(Be.start+Be.count)*$e)),je!==null?(ze=Math.max(ze,0),at=Math.min(at,je.count)):Ye!=null&&(ze=Math.max(ze,0),at=Math.min(at,Ye.count));let dn=at-ze;if(dn<0||dn===1/0)return;let Tn;me.setup(pe,Ie,De,ge,je);let $t=se;if(je!==null&&(Tn=Le.get(je),$t=ne,$t.setIndex(Tn)),pe.isMesh)Ie.wireframe===!0?(k.setLineWidth(Ie.wireframeLinewidth*S()),$t.setMode(D.LINES)):$t.setMode(D.TRIANGLES);else if(pe.isLine){let Dt=Ie.linewidth;Dt===void 0&&(Dt=1),k.setLineWidth(Dt*S()),pe.isLineSegments?$t.setMode(D.LINES):pe.isLineLoop?$t.setMode(D.LINE_LOOP):$t.setMode(D.LINE_STRIP)}else pe.isPoints?$t.setMode(D.POINTS):pe.isSprite&&$t.setMode(D.TRIANGLES);if(pe.isBatchedMesh)if(pe._multiDrawInstances!==null)Ls("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),$t.renderMultiDrawInstances(pe._multiDrawStarts,pe._multiDrawCounts,pe._multiDrawCount,pe._multiDrawInstances);else if(L.get("WEBGL_multi_draw"))$t.renderMultiDraw(pe._multiDrawStarts,pe._multiDrawCounts,pe._multiDrawCount);else{let Dt=pe._multiDrawStarts,pn=pe._multiDrawCounts,rn=pe._multiDrawCount,It=je?Le.get(je).bytesPerElement:1,bt=ie.get(Ie).currentProgram.getUniforms();for(let Kn=0;Kn<rn;Kn++)bt.setValue(D,"_gl_DrawID",Kn),$t.render(Dt[Kn]/It,pn[Kn])}else if(pe.isInstancedMesh)$t.renderInstances(ze,dn,pe.count);else if(ge.isInstancedBufferGeometry){let Dt=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,pn=Math.min(ge.instanceCount,Dt);$t.renderInstances(ze,dn,pn)}else $t.render(ze,dn)},this.compile=function(U,le,ge=null){ge===null&&(ge=U),m=Mt.get(ge),m.init(le),_.push(m),ge.traverseVisible(function(pe){pe.isLight&&pe.layers.test(le.layers)&&(m.pushLight(pe),pe.castShadow&&m.pushShadow(pe))}),U!==ge&&U.traverseVisible(function(pe){pe.isLight&&pe.layers.test(le.layers)&&(m.pushLight(pe),pe.castShadow&&m.pushShadow(pe))}),m.setupLights();let Ie=new Set;return U.traverse(function(pe){if(!(pe.isMesh||pe.isPoints||pe.isLine||pe.isSprite))return;let Be=pe.material;if(Be)if(Array.isArray(Be))for(let et=0;et<Be.length;et++){let De=Be[et];Oe(De,ge,pe),Ie.add(De)}else Oe(Be,ge,pe),Ie.add(Be)}),m=_.pop(),Ie},this.compileAsync=function(U,le,ge=null){let Ie=this.compile(U,le,ge);return new Promise(pe=>{function Be(){Ie.forEach(function(et){ie.get(et).currentProgram.isReady()&&Ie.delete(et)}),Ie.size!==0?setTimeout(Be,10):pe(U)}L.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let qe=null;function lt(){gt.stop()}function Xe(){gt.start()}let gt=new Ip;function ct(U,le,ge,Ie){if(U.visible===!1)return;if(U.layers.test(le.layers)){if(U.isGroup)ge=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(le);else if(U.isLight)m.pushLight(U),U.castShadow&&m.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||Fe.intersectsSprite(U)){Ie&&C.setFromMatrixPosition(U.matrixWorld).applyMatrix4(re);let Be=mt.update(U),et=U.material;et.visible&&f.push(U,Be,et,ge,C.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||Fe.intersectsObject(U))){let Be=mt.update(U),et=U.material;if(Ie&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),C.copy(U.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),C.copy(Be.boundingSphere.center)),C.applyMatrix4(U.matrixWorld).applyMatrix4(re)),Array.isArray(et)){let De=Be.groups;for(let je=0,$e=De.length;je<$e;je++){let St=De[je],Ye=et[St.materialIndex];Ye&&Ye.visible&&f.push(U,Be,Ye,ge,C.z,St)}}else et.visible&&f.push(U,Be,et,ge,C.z,null)}}let pe=U.children;for(let Be=0,et=pe.length;Be<et;Be++)ct(pe[Be],le,ge,Ie)}function vt(U,le,ge,Ie){let pe=U.opaque,Be=U.transmissive,et=U.transparent;m.setupLightsView(ge),Pe===!0&&Ze.setGlobalState(x.clippingPlanes,ge),Ie&&k.viewport(R.copy(Ie)),pe.length>0&&Tt(pe,le,ge),Be.length>0&&Tt(Be,le,ge),et.length>0&&Tt(et,le,ge),k.buffers.depth.setTest(!0),k.buffers.depth.setMask(!0),k.buffers.color.setMask(!0),k.setPolygonOffset(!1)}function Ft(U,le,ge,Ie){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Ie.id]===void 0&&(m.state.transmissionRenderTarget[Ie.id]=new fi(1,1,{generateMipmaps:!0,type:L.has("EXT_color_buffer_half_float")||L.has("EXT_color_buffer_float")?Pr:Hi,minFilter:ni,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Wt.workingColorSpace}));let pe=m.state.transmissionRenderTarget[Ie.id],Be=Ie.viewport||R;pe.setSize(Be.z*x.transmissionResolutionScale,Be.w*x.transmissionResolutionScale);let et=x.getRenderTarget(),De=x.getActiveCubeFace(),je=x.getActiveMipmapLevel();x.setRenderTarget(pe),x.getClearColor(W),ee=x.getClearAlpha(),ee<1&&x.setClearColor(16777215,.5),x.clear(),V&&oe.render(ge);let $e=x.toneMapping;x.toneMapping=dr;let St=Ie.viewport;if(Ie.viewport!==void 0&&(Ie.viewport=void 0),m.setupLightsView(Ie),Pe===!0&&Ze.setGlobalState(x.clippingPlanes,Ie),Tt(U,ge,Ie),ae.updateMultisampleRenderTarget(pe),ae.updateRenderTargetMipmap(pe),L.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let ze=0,at=le.length;ze<at;ze++){let dn=le[ze],Tn=dn.object,$t=dn.geometry,Dt=dn.material,pn=dn.group;if(Dt.side===zt&&Tn.layers.test(Ie.layers)){let rn=Dt.side;Dt.side=li,Dt.needsUpdate=!0,on(Tn,ge,Ie,$t,Dt,pn),Dt.side=rn,Dt.needsUpdate=!0,Ye=!0}}Ye===!0&&(ae.updateMultisampleRenderTarget(pe),ae.updateRenderTargetMipmap(pe))}x.setRenderTarget(et,De,je),x.setClearColor(W,ee),St!==void 0&&(Ie.viewport=St),x.toneMapping=$e}function Tt(U,le,ge){let Ie=le.isScene===!0?le.overrideMaterial:null;for(let pe=0,Be=U.length;pe<Be;pe++){let et=U[pe],De=et.object,je=et.geometry,$e=et.group,St=et.material;St.allowOverride===!0&&Ie!==null&&(St=Ie),De.layers.test(ge.layers)&&on(De,le,ge,je,St,$e)}}function on(U,le,ge,Ie,pe,Be){U.onBeforeRender(x,le,ge,Ie,pe,Be),U.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),pe.onBeforeRender(x,le,ge,Ie,U,Be),pe.transparent===!0&&pe.side===zt&&pe.forceSinglePass===!1?(pe.side=li,pe.needsUpdate=!0,x.renderBufferDirect(ge,le,Ie,pe,U,Be),pe.side=Rr,pe.needsUpdate=!0,x.renderBufferDirect(ge,le,Ie,pe,U,Be),pe.side=zt):x.renderBufferDirect(ge,le,Ie,pe,U,Be),U.onAfterRender(x,le,ge,Ie,pe,Be)}function un(U,le,ge){le.isScene!==!0&&(le=j);let Ie=ie.get(U),pe=m.state.lights,Be=m.state.shadowsArray,et=pe.state.version,De=_t.getParameters(U,pe.state,Be,le,ge),je=_t.getProgramCacheKey(De),$e=Ie.programs;Ie.environment=U.isMeshStandardMaterial?le.environment:null,Ie.fog=le.fog,Ie.envMap=(U.isMeshStandardMaterial?ke:Ue).get(U.envMap||Ie.environment),Ie.envMapRotation=Ie.environment!==null&&U.envMap===null?le.environmentRotation:U.envMapRotation,$e===void 0&&(U.addEventListener("dispose",Ee),$e=new Map,Ie.programs=$e);let St=$e.get(je);if(St!==void 0){if(Ie.currentProgram===St&&Ie.lightsStateVersion===et)return Ii(U,De),St}else De.uniforms=_t.getUniforms(U),U.onBeforeCompile(De,x),St=_t.acquireProgram(De,je),$e.set(je,St),Ie.uniforms=De.uniforms;let Ye=Ie.uniforms;return(U.isShaderMaterial||U.isRawShaderMaterial)&&U.clipping!==!0||(Ye.clippingPlanes=Ze.uniform),Ii(U,De),Ie.needsLights=(function(ze){return ze.isMeshLambertMaterial||ze.isMeshToonMaterial||ze.isMeshPhongMaterial||ze.isMeshStandardMaterial||ze.isShadowMaterial||ze.isShaderMaterial&&ze.lights===!0})(U),Ie.lightsStateVersion=et,Ie.needsLights&&(Ye.ambientLightColor.value=pe.state.ambient,Ye.lightProbe.value=pe.state.probe,Ye.directionalLights.value=pe.state.directional,Ye.directionalLightShadows.value=pe.state.directionalShadow,Ye.spotLights.value=pe.state.spot,Ye.spotLightShadows.value=pe.state.spotShadow,Ye.rectAreaLights.value=pe.state.rectArea,Ye.ltc_1.value=pe.state.rectAreaLTC1,Ye.ltc_2.value=pe.state.rectAreaLTC2,Ye.pointLights.value=pe.state.point,Ye.pointLightShadows.value=pe.state.pointShadow,Ye.hemisphereLights.value=pe.state.hemi,Ye.directionalShadowMap.value=pe.state.directionalShadowMap,Ye.directionalShadowMatrix.value=pe.state.directionalShadowMatrix,Ye.spotShadowMap.value=pe.state.spotShadowMap,Ye.spotLightMatrix.value=pe.state.spotLightMatrix,Ye.spotLightMap.value=pe.state.spotLightMap,Ye.pointShadowMap.value=pe.state.pointShadowMap,Ye.pointShadowMatrix.value=pe.state.pointShadowMatrix),Ie.currentProgram=St,Ie.uniformsList=null,St}function Xn(U){if(U.uniformsList===null){let le=U.currentProgram.getUniforms();U.uniformsList=ea.seqWithValue(le.seq,U.uniforms)}return U.uniformsList}function Ii(U,le){let ge=ie.get(U);ge.outputColorSpace=le.outputColorSpace,ge.batching=le.batching,ge.batchingColor=le.batchingColor,ge.instancing=le.instancing,ge.instancingColor=le.instancingColor,ge.instancingMorph=le.instancingMorph,ge.skinning=le.skinning,ge.morphTargets=le.morphTargets,ge.morphNormals=le.morphNormals,ge.morphColors=le.morphColors,ge.morphTargetsCount=le.morphTargetsCount,ge.numClippingPlanes=le.numClippingPlanes,ge.numIntersection=le.numClipIntersection,ge.vertexAlphas=le.vertexAlphas,ge.vertexTangents=le.vertexTangents,ge.toneMapping=le.toneMapping}gt.setAnimationLoop(function(U){qe&&qe(U)}),typeof self<"u"&&gt.setContext(self),this.setAnimationLoop=function(U){qe=U,ye.setAnimationLoop(U),U===null?gt.stop():gt.start()},ye.addEventListener("sessionstart",lt),ye.addEventListener("sessionend",Xe),this.render=function(U,le){if(le!==void 0&&le.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(M===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),le.parent===null&&le.matrixWorldAutoUpdate===!0&&le.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(le),le=ye.getCamera()),U.isScene===!0&&U.onBeforeRender(x,U,le,B),m=Mt.get(U,_.length),m.init(le),_.push(m),re.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),Fe.setFromProjectionMatrix(re,rr,le.reversedDepth),Y=this.localClippingEnabled,Pe=Ze.init(this.clippingPlanes,Y),f=Rt.get(U,y.length),f.init(),y.push(f),ye.enabled===!0&&ye.isPresenting===!0){let Be=x.xr.getDepthSensingMesh();Be!==null&&ct(Be,le,-1/0,x.sortObjects)}ct(U,le,0,x.sortObjects),f.finish(),x.sortObjects===!0&&f.sort(Ne,Ge),V=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,V&&oe.addToRenderList(f,U),this.info.render.frame++,Pe===!0&&Ze.beginShadows();let ge=m.state.shadowsArray;O.render(ge,U,le),Pe===!0&&Ze.endShadows(),this.info.autoReset===!0&&this.info.reset();let Ie=f.opaque,pe=f.transmissive;if(m.setupLights(),le.isArrayCamera){let Be=le.cameras;if(pe.length>0)for(let et=0,De=Be.length;et<De;et++)Ft(Ie,pe,U,Be[et]);V&&oe.render(U);for(let et=0,De=Be.length;et<De;et++){let je=Be[et];vt(f,U,je,je.viewport)}}else pe.length>0&&Ft(Ie,pe,U,le),V&&oe.render(U),vt(f,U,le);B!==null&&I===0&&(ae.updateMultisampleRenderTarget(B),ae.updateRenderTargetMipmap(B)),U.isScene===!0&&U.onAfterRender(x,U,le),me.resetDefaultState(),N=-1,F=null,_.pop(),_.length>0?(m=_[_.length-1],Pe===!0&&Ze.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,y.pop(),f=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(U,le,ge){let Ie=ie.get(U);Ie.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,Ie.__autoAllocateDepthBuffer===!1&&(Ie.__useRenderToTexture=!1),ie.get(U.texture).__webglTexture=le,ie.get(U.depthTexture).__webglTexture=Ie.__autoAllocateDepthBuffer?void 0:ge,Ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,le){let ge=ie.get(U);ge.__webglFramebuffer=le,ge.__useDefaultFramebuffer=le===void 0};let _n=D.createFramebuffer();this.setRenderTarget=function(U,le=0,ge=0){B=U,b=le,I=ge;let Ie=!0,pe=null,Be=!1,et=!1;if(U){let De=ie.get(U);if(De.__useDefaultFramebuffer!==void 0)k.bindFramebuffer(D.FRAMEBUFFER,null),Ie=!1;else if(De.__webglFramebuffer===void 0)ae.setupRenderTarget(U);else if(De.__hasExternalTextures)ae.rebindTextures(U,ie.get(U.texture).__webglTexture,ie.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let St=U.depthTexture;if(De.__boundDepthTexture!==St){if(St!==null&&ie.has(St)&&(U.width!==St.image.width||U.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(U)}}let je=U.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(et=!0);let $e=ie.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(pe=Array.isArray($e[le])?$e[le][ge]:$e[le],Be=!0):pe=U.samples>0&&ae.useMultisampledRTT(U)===!1?ie.get(U).__webglMultisampledFramebuffer:Array.isArray($e)?$e[ge]:$e,R.copy(U.viewport),P.copy(U.scissor),q=U.scissorTest}else R.copy(we).multiplyScalar(de).floor(),P.copy(Ve).multiplyScalar(de).floor(),q=Re;if(ge!==0&&(pe=_n),k.bindFramebuffer(D.FRAMEBUFFER,pe)&&Ie&&k.drawBuffers(U,pe),k.viewport(R),k.scissor(P),k.setScissorTest(q),Be){let De=ie.get(U.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+le,De.__webglTexture,ge)}else if(et){let De=le;for(let je=0;je<U.textures.length;je++){let $e=ie.get(U.textures[je]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+je,$e.__webglTexture,ge,De)}}else if(U!==null&&ge!==0){let De=ie.get(U.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,De.__webglTexture,ge)}N=-1},this.readRenderTargetPixels=function(U,le,ge,Ie,pe,Be,et,De=0){if(!U||!U.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=ie.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&et!==void 0&&(je=je[et]),je){k.bindFramebuffer(D.FRAMEBUFFER,je);try{let $e=U.textures[De],St=$e.format,Ye=$e.type;if(!H.textureFormatReadable(St))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!H.textureTypeReadable(Ye))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");le>=0&&le<=U.width-Ie&&ge>=0&&ge<=U.height-pe&&(U.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+De),D.readPixels(le,ge,Ie,pe,$.convert(St),$.convert(Ye),Be))}finally{let $e=B!==null?ie.get(B).__webglFramebuffer:null;k.bindFramebuffer(D.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(U,le,ge,Ie,pe,Be,et,De=0){if(!U||!U.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=ie.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&et!==void 0&&(je=je[et]),je){if(le>=0&&le<=U.width-Ie&&ge>=0&&ge<=U.height-pe){k.bindFramebuffer(D.FRAMEBUFFER,je);let $e=U.textures[De],St=$e.format,Ye=$e.type;if(!H.textureFormatReadable(St))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!H.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ze),D.bufferData(D.PIXEL_PACK_BUFFER,Be.byteLength,D.STREAM_READ),U.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+De),D.readPixels(le,ge,Ie,pe,$.convert(St),$.convert(Ye),0);let at=B!==null?ie.get(B).__webglFramebuffer:null;k.bindFramebuffer(D.FRAMEBUFFER,at);let dn=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Qd(D,dn,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ze),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Be),D.deleteBuffer(ze),D.deleteSync(dn),Be}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(U,le=null,ge=0){let Ie=Math.pow(2,-ge),pe=Math.floor(U.image.width*Ie),Be=Math.floor(U.image.height*Ie),et=le!==null?le.x:0,De=le!==null?le.y:0;ae.setTexture2D(U,0),D.copyTexSubImage2D(D.TEXTURE_2D,ge,0,0,et,De,pe,Be),k.unbindTexture()};let Pi=D.createFramebuffer(),ji=D.createFramebuffer();this.copyTextureToTexture=function(U,le,ge=null,Ie=null,pe=0,Be=null){let et,De,je,$e,St,Ye,ze,at,dn;Be===null&&(pe!==0?(Ls("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Be=pe,pe=0):Be=0);let Tn=U.isCompressedTexture?U.mipmaps[Be]:U.image;if(ge!==null)et=ge.max.x-ge.min.x,De=ge.max.y-ge.min.y,je=ge.isBox3?ge.max.z-ge.min.z:1,$e=ge.min.x,St=ge.min.y,Ye=ge.isBox3?ge.min.z:0;else{let jn=Math.pow(2,-pe);et=Math.floor(Tn.width*jn),De=Math.floor(Tn.height*jn),je=U.isDataArrayTexture?Tn.depth:U.isData3DTexture?Math.floor(Tn.depth*jn):1,$e=0,St=0,Ye=0}Ie!==null?(ze=Ie.x,at=Ie.y,dn=Ie.z):(ze=0,at=0,dn=0);let $t=$.convert(le.format),Dt=$.convert(le.type),pn;le.isData3DTexture?(ae.setTexture3D(le,0),pn=D.TEXTURE_3D):le.isDataArrayTexture||le.isCompressedArrayTexture?(ae.setTexture2DArray(le,0),pn=D.TEXTURE_2D_ARRAY):(ae.setTexture2D(le,0),pn=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,le.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,le.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,le.unpackAlignment);let rn=D.getParameter(D.UNPACK_ROW_LENGTH),It=D.getParameter(D.UNPACK_IMAGE_HEIGHT),bt=D.getParameter(D.UNPACK_SKIP_PIXELS),Kn=D.getParameter(D.UNPACK_SKIP_ROWS),pr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Tn.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Tn.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,$e),D.pixelStorei(D.UNPACK_SKIP_ROWS,St),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ye);let En=U.isDataArrayTexture||U.isData3DTexture,ci=le.isDataArrayTexture||le.isData3DTexture;if(U.isDepthTexture){let jn=ie.get(U),Qt=ie.get(le),hi=ie.get(jn.__renderTarget),ia=ie.get(Qt.__renderTarget);k.bindFramebuffer(D.READ_FRAMEBUFFER,hi.__webglFramebuffer),k.bindFramebuffer(D.DRAW_FRAMEBUFFER,ia.__webglFramebuffer);for(let ui=0;ui<je;ui++)En&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ie.get(U).__webglTexture,pe,Ye+ui),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ie.get(le).__webglTexture,Be,dn+ui)),D.blitFramebuffer($e,St,et,De,ze,at,et,De,D.DEPTH_BUFFER_BIT,D.NEAREST);k.bindFramebuffer(D.READ_FRAMEBUFFER,null),k.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(pe!==0||U.isRenderTargetTexture||ie.has(U)){let jn=ie.get(U),Qt=ie.get(le);k.bindFramebuffer(D.READ_FRAMEBUFFER,Pi),k.bindFramebuffer(D.DRAW_FRAMEBUFFER,ji);for(let hi=0;hi<je;hi++)En?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,jn.__webglTexture,pe,Ye+hi):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,jn.__webglTexture,pe),ci?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Qt.__webglTexture,Be,dn+hi):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Qt.__webglTexture,Be),pe!==0?D.blitFramebuffer($e,St,et,De,ze,at,et,De,D.COLOR_BUFFER_BIT,D.NEAREST):ci?D.copyTexSubImage3D(pn,Be,ze,at,dn+hi,$e,St,et,De):D.copyTexSubImage2D(pn,Be,ze,at,$e,St,et,De);k.bindFramebuffer(D.READ_FRAMEBUFFER,null),k.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ci?U.isDataTexture||U.isData3DTexture?D.texSubImage3D(pn,Be,ze,at,dn,et,De,je,$t,Dt,Tn.data):le.isCompressedArrayTexture?D.compressedTexSubImage3D(pn,Be,ze,at,dn,et,De,je,$t,Tn.data):D.texSubImage3D(pn,Be,ze,at,dn,et,De,je,$t,Dt,Tn):U.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Be,ze,at,et,De,$t,Dt,Tn.data):U.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Be,ze,at,Tn.width,Tn.height,$t,Tn.data):D.texSubImage2D(D.TEXTURE_2D,Be,ze,at,et,De,$t,Dt,Tn);D.pixelStorei(D.UNPACK_ROW_LENGTH,rn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,It),D.pixelStorei(D.UNPACK_SKIP_PIXELS,bt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Kn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,pr),Be===0&&le.generateMipmaps&&D.generateMipmap(pn),k.unbindTexture()},this.initRenderTarget=function(U){ie.get(U).__webglFramebuffer===void 0&&ae.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?ae.setTextureCube(U,0):U.isData3DTexture?ae.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?ae.setTexture2DArray(U,0):ae.setTexture2D(U,0),k.unbindTexture()},this.resetState=function(){b=0,I=0,B=null,k.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Wt._getUnpackColorSpace()}};function Bh(r,e){if(e===dh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Js||e===Xa){let t=r.getIndex();if(t===null){let a=[],o=r.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===Js)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var Nr=class extends ki{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Hh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new iu(t)})}load(e,t,n,i){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=ur.extractUrlBase(e);a=ur.resolveURL(l,this.path)}else a=ur.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Ws(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,a={},o={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===zp){try{a[Vt.KHR_BINARY_GLTF]=new ru(e)}catch(u){i&&i(u);return}s=JSON.parse(a[Vt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new uu(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case Vt.KHR_MATERIALS_UNLIT:a[u]=new kh;break;case Vt.KHR_DRACO_MESH_COMPRESSION:a[u]=new su(s,this.dracoLoader);break;case Vt.KHR_TEXTURE_TRANSFORM:a[u]=new au;break;case Vt.KHR_MESH_QUANTIZATION:a[u]=new ou;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function D0(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var Vt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Gh=class{constructor(e){this.parser=e,this.name=Vt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,h=new Je(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],On);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Hn(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ts(h),l.distance=u;break;case"spot":l=new es(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Xi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},kh=class{constructor(){this.name=Vt.KHR_MATERIALS_UNLIT}getMaterialType(){return yn}extendParams(e,t,n){let i=[];e.color=new Je(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],On),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,yt))}return Promise.all(i)}},Vh=class{constructor(e){this.parser=e,this.name=Vt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Hh=class{constructor(e){this.parser=e,this.name=Vt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new be(o,o)}return Promise.all(s)}},Wh=class{constructor(e){this.parser=e,this.name=Vt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Xh=class{constructor(e){this.parser=e,this.name=Vt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},jh=class{constructor(e){this.parser=e,this.name=Vt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Je(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],On)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,yt)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},qh=class{constructor(e){this.parser=e,this.name=Vt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},Yh=class{constructor(e){this.parser=e,this.name=Vt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Je().setRGB(o[0],o[1],o[2],On),Promise.all(s)}},Zh=class{constructor(e){this.parser=e,this.name=Vt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Kh=class{constructor(e){this.parser=e,this.name=Vt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Je().setRGB(o[0],o[1],o[2],On),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,yt)),Promise.all(s)}},Jh=class{constructor(e){this.parser=e,this.name=Vt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},$h=class{constructor(e){this.parser=e,this.name=Vt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},Qh=class{constructor(e){this.parser=e,this.name=Vt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},eu=class{constructor(e){this.parser=e,this.name=Vt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},tu=class{constructor(e){this.parser=e,this.name=Vt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},nu=class{constructor(e){this.name=Vt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(p),h,u,d,i.mode,i.filter),p})})}else return null}},iu=class{constructor(e){this.name=Vt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==_i.TRIANGLES&&l.mode!==_i.TRIANGLE_STRIP&&l.mode!==_i.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,p=[];for(let v of u){let g=new ut,f=new w,m=new Pn,y=new w(1,1,1),_=new Yr(v.geometry,v.material,d);for(let x=0;x<d;x++)c.TRANSLATION&&f.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,x),c.SCALE&&y.fromBufferAttribute(c.SCALE,x),_.setMatrixAt(x,g.compose(f,m,y));for(let x in c)if(x==="_COLOR_0"){let M=c[x];_.instanceColor=new br(M.array,M.itemSize,M.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&v.geometry.setAttribute(x,c[x]);mn.prototype.copy.call(_,v),this.parser.assignFinalMaterial(_),p.push(_)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},zp="glTF",Ya=12,Up={JSON:1313821514,BIN:5130562},ru=class{constructor(e){this.name=Vt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ya),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==zp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ya,s=new DataView(e,Ya),a=0;for(;a<i;){let o=s.getUint32(a,!0);a+=4;let c=s.getUint32(a,!0);if(a+=4,c===Up.JSON){let l=new Uint8Array(e,Ya+a,o);this.content=n.decode(l)}else if(c===Up.BIN){let l=Ya+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},su=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Vt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=cu[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=cu[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],p=na[d.componentType];l[u]=p.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(p){for(let v in p.attributes){let g=p.attributes[v],f=c[v];f!==void 0&&(g.normalized=f)}u(p)},o,l,On,d)})})}},au=class{constructor(){this.name=Vt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},ou=class{constructor(){this.name=Vt.KHR_MESH_QUANTIZATION}},Al=class extends cr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,u=(n-t)/h,d=u*u,p=d*u,v=e*l,g=v-l,f=-2*p+3*d,m=p-d,y=1-f,_=m-d+u;for(let x=0;x!==o;x++){let M=a[g+x+o],b=a[g+x+c]*h,I=a[v+x+o],B=a[v+x]*h;s[x]=y*M+_*b+f*I+m*B}return s}},N0=new Pn,lu=class extends Al{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return N0.fromArray(s).normalize().toArray(s),s}},_i={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},na={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Bp={9728:si,9729:Bn,9984:pl,9985:Ys,9986:is,9987:ni},Op={33071:Mr,33648:Is,10497:Mn},Oh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},cu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Dr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},U0={CUBICSPLINE:void 0,LINEAR:Vr,STEP:kr},Fh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function B0(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Et({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Rr})),r.DefaultMaterial}function hs(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Xi(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function O0(r,e,t){let n=!1,i=!1,s=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function F0(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function z0(r){let e,t=r.extensions&&r.extensions[Vt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+zh(t.attributes):e=r.indices+":"+zh(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+zh(r.targets[n]);return e}function zh(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function hu(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function G0(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var k0=new ut,uu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new D0,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new Cr(this.options.manager):this.textureLoader=new Fa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ws(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return hs(s,o,i),Xi(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())s(h,o.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Vt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(ur.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Oh[i.type],o=na[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new gn(l,a,c))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],c=Oh[i.type],l=na[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,v=i.normalized===!0,g,f;if(p&&p!==u){let m=Math.floor(d/p),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,_=t.cache.get(y);_||(g=new l(o,m*p,i.count*p/h),_=new Bs(g,p/h),t.cache.add(y,_)),f=new Os(_,c,d%p/h,v)}else o===null?g=new l(i.count*c):g=new l(o,d,i.count*c),f=new gn(g,c,v);if(i.sparse!==void 0){let m=Oh.SCALAR,y=na[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,M=new y(a[1],_,i.sparse.count*m),b=new l(a[2],x,i.sparse.count*c);o!==null&&(f=new gn(f.array.slice(),f.itemSize,f.normalized)),f.normalized=!1;for(let I=0,B=M.length;I<B;I++){let N=M[I];if(f.setX(N,b[I*c]),c>=2&&f.setY(N,b[I*c+1]),c>=3&&f.setZ(N,b[I*c+2]),c>=4&&f.setW(N,b[I*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}f.normalized=v}return f})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let i=this,s=this.json,a=s.textures[e],o=s.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(s.samplers||{})[a.sampler]||{};return h.magFilter=Bp[d.magFilter]||Bn,h.minFilter=Bp[d.minFilter]||ni,h.wrapS=Op[d.wrapS]||Mn,h.wrapT=Op[d.wrapT]||Mn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==si&&h.minFilter!==Bn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,p){let v=d;t.isImageBitmapLoader===!0&&(v=function(g){let f=new In(g);f.needsUpdate=!0,d(f)}),t.load(ur.resolveURL(u,s.path),v,void 0,p)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),Xi(u,a),u.userData.mimeType=a.mimeType||G0(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[Vt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Vt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=s.associations.get(a);a=s.extensions[Vt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Fs,Zn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new wr,Zn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),s&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Et}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],a,o={},c=s.extensions||{},l=[];if(c[Vt.KHR_MATERIALS_UNLIT]){let u=i[Vt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new Je(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],On),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,yt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=zt);let h=s.alphaMode||Fh.OPAQUE;if(h===Fh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Fh.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==yn&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new be(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==yn&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==yn){let u=s.emissiveFactor;o.emissive=new Je().setRGB(u[0],u[1],u[2],On)}return s.emissiveTexture!==void 0&&a!==yn&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,yt)),Promise.all(l).then(function(){let u=new a(o);return s.name&&(u.name=s.name),Xi(u,s),t.associations.set(u,{materials:e}),s.extensions&&hs(i,u,s),u})}createUniqueName(e){let t=hn.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[Vt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Fp(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=z0(l),u=i[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[Vt.KHR_DRACO_MESH_COMPRESSION]?d=s(l):d=Fp(new dt,l,t),i[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?B0(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let p=0,v=h.length;p<v;p++){let g=h[p],f=a[p],m,y=l[p];if(f.mode===_i.TRIANGLES||f.mode===_i.TRIANGLE_STRIP||f.mode===_i.TRIANGLE_FAN||f.mode===void 0)m=s.isSkinnedMesh===!0?new jr(g,y):new rt(g,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),f.mode===_i.TRIANGLE_STRIP?m.geometry=Bh(m.geometry,Xa):f.mode===_i.TRIANGLE_FAN&&(m.geometry=Bh(m.geometry,Js));else if(f.mode===_i.LINES)m=new Kr(g,y);else if(f.mode===_i.LINE_STRIP)m=new Zr(g,y);else if(f.mode===_i.LINE_LOOP)m=new ba(g,y);else if(f.mode===_i.POINTS)m=new Sa(g,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+f.mode);Object.keys(m.geometry.morphAttributes).length>0&&F0(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),Xi(m,s),f.extensions&&hs(i,m,f),t.assignFinalMaterial(m),u.push(m)}for(let p=0,v=u.length;p<v;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return s.extensions&&hs(i,u[0],s),u[0];let d=new He;s.extensions&&hs(i,d,s),t.associations.set(d,{meshes:e});for(let p=0,v=u.length;p<v;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new sn(mh.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new hr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Xi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new ut;s!==null&&d.fromArray(s.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new qr(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let p=i.channels[u],v=i.samplers[p.sampler],g=p.target,f=g.node,m=i.parameters!==void 0?i.parameters[v.input]:v.input,y=i.parameters!==void 0?i.parameters[v.output]:v.output;g.node!==void 0&&(a.push(this.getDependency("node",f)),o.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",y)),l.push(v),h.push(g))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],v=u[2],g=u[3],f=u[4],m=[];for(let _=0,x=d.length;_<x;_++){let M=d[_],b=p[_],I=v[_],B=g[_],N=f[_];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let F=n._createAnimationTracks(M,b,I,B,N);if(F)for(let R=0;R<F.length;R++)m.push(F[R])}let y=new Ba(s,void 0,m);return Xi(y,i),y})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,k0)});for(let p=0,v=u.length;p<v;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(s.isBone===!0?h=new Tr:l.length>1?h=new He:l.length===1?h=l[0]:h=new mn,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(s.name&&(h.userData.name=s.name,h.name=a),Xi(h,s),s.extensions&&hs(n,h,s),s.matrix!==void 0){let u=new ut;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new He;n.name&&(s.name=i.createUniqueName(n.name)),Xi(s,n),n.extensions&&hs(t,s,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)s.add(c[h]);let l=h=>{let u=new Map;for(let[d,p]of i.associations)(d instanceof Zn||d instanceof In)&&u.set(d,p);return h.traverse(d=>{let p=i.associations.get(d);p!=null&&u.set(d,p)}),u};return i.associations=l(s),s})}_createAnimationTracks(e,t,n,i,s){let a=[],o=e.name?e.name:e.uuid,c=[];Dr[s.path]===Dr.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(Dr[s.path]){case Dr.weights:l=Fi;break;case Dr.rotation:l=zi;break;case Dr.translation:case Dr.scale:l=Gi;break;default:n.itemSize===1?l=Fi:l=Gi;break}let h=i.interpolation!==void 0?U0[i.interpolation]:Vr,u=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let v=new l(c[d]+"."+Dr[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=hu(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof zi?lu:Al;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function V0(r,e,t){let n=e.attributes,i=new Sn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new w(c[0],c[1],c[2]),new w(l[0],l[1],l[2])),o.normalized){let h=hu(na[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new w,c=new w;for(let l=0,h=s.length;l<h;l++){let u=s[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,v=d.max;if(p!==void 0&&v!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(v[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(v[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(v[2]))),d.normalized){let g=hu(na[d.componentType]);c.multiplyScalar(g)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;let a=new Yn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function Fp(r,e,t){let n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(c){r.setAttribute(o,c)})}for(let a in n){let o=cu[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return Wt.workingColorSpace!==On&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Wt.workingColorSpace}" not supported.`),Xi(r,e),V0(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?O0(r,e.targets,t):r})}var Gp=document.currentScript?.src||location.href,H0={scooter:new URL("./assets/garage/models/scooter-v1.glb",Gp).href,hoverboard:new URL("./assets/garage/models/skyboard-v1.glb",Gp).href},Cl={},du={};function kp(r){return Cl[r]?Promise.resolve():du[r]||(du[r]=new Nr().loadAsync(H0[r]).then(e=>{Cl[r]=e.scene}).catch(e=>{throw delete du[r],e}))}function Vp(r,e){let t=e.transport;if(!Cl[t])throw Error("\u0422\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442 \u0435\u0449\u0451 \u0437\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u0442\u0441\u044F");let n=new He;n.name=t==="scooter"?"Hyper scooter":"Skyboard",n.scale.setScalar(t==="scooter"?1.9:2.4);let i=Cl[t].clone(!0);n.add(i),r.add(n),i.traverse(o=>{o.isMesh&&(o.geometry=o.geometry.clone(),o.material=o.material.clone(),o.castShadow=!0,o.receiveShadow=!0)});let s=[];if(t==="hoverboard")for(let o of[-.36,.36])for(let c of[-.21,.21]){let l=new He;l.position.set(o,.245,c),n.add(l);for(let[h,u,d,p]of[[.056,.22,"#ff7718",.65],[.036,.17,"#ffc74a",.85],[.02,.11,"#fff5cf",1]]){let v=new Gs(h,u,12,1,!0);v.rotateZ(Math.PI),v.translate(0,-u/2,0);let g=new yn({color:d,transparent:!0,opacity:p,depthWrite:!1,side:zt,blending:Ga}),f=new rt(v,g);f.name="Skyboard exhaust flame",l.add(f)}s.push(l)}function a(o){if(t!=="scooter")return;let c={...window.PokerScooter.defaults,...o.scooter};i.traverse(l=>{let h=/^sc__([a-z]+)__([a-z]+)$/.exec(l.name);h&&(l.visible=h[2]==="always"||c[h[1]]===h[2]),l.isMesh&&l.material.name==="Scooter frame"&&l.material.color.set(c.frame==="gold"?"#d4a13c":"#475560")})}return a(e),{car:n,update:a,measureClearance:()=>null,animate:t==="hoverboard"?o=>{s.forEach((c,l)=>{c.scale.y=1+Math.sin(o*.021+l*1.7)*.12}),n.position.y=Math.sin(o*.0018)*.065,n.rotation.x=Math.sin(o*.0011)*.018,n.rotation.z=Math.sin(o*.0014)*.015}:void 0}}var W0=new URL("./assets/garage/models/bicycle-v1.glb",document.currentScript?.src||location.href).href,Il,Rl;function Hp(){return Il?Promise.resolve():(Rl||(Rl=new Nr().loadAsync(W0).then(r=>{Il=r.scene}).catch(r=>{throw Rl=null,r})),Rl)}function Wp(r,e){if(!Il)throw Error("\u0412\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434 \u0435\u0449\u0451 \u0437\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u0442\u0441\u044F");let t=new He;t.name="Club bicycle",t.scale.setScalar(1.75);let n=Il.clone(!0);t.add(n),r.add(t),n.traverse(s=>{s.isMesh&&(s.geometry=s.geometry.clone(),s.material=s.material.clone(),s.castShadow=!0,s.receiveShadow=!0)});function i(s){let a={...window.PokerBicycle.defaults,...s.bicycle};n.traverse(o=>{let c=/^bike__([a-z]+)__([a-z]+)$/.exec(o.name);c&&(o.visible=c[2]==="always"||a[c[1]]===c[2]),o.isMesh&&o.material.name==="Bicycle frame"&&o.material.color.set(a.frame==="ruby"?"#b91c32":"#126aa0"),o.isMesh&&o.material.name==="Headlight lens"&&(o.material.emissive.set("#e7f5ff"),o.material.emissiveIntensity=.6)})}return i(e),{car:t,update:i,measureClearance:()=>null}}var X0=document.currentScript?.src||location.href,Xp={"bmw-e60":{mobileFile:"./assets/garage/models/bmw-m5-e60-v5-mobile.glb",file:"./assets/garage/models/bmw-m5-e60-v5.glb?v=20261108-admin-e60",paint:"E60_00",glass:"Tinted windows",wheels:"Anthracite alloy"},"mustang-gt500":{mobileFile:"./assets/garage/models/mustang-shelby-gt500-v1-mobile.glb",file:"./assets/garage/models/mustang-shelby-gt500-v1.glb",paint:"carpaint",glass:"tinted_glass",yaw:Math.PI/2,scale:4.812/4.85}};function jp(r){let e=Xp[r];if(!e.pending){let t=typeof matchMedia=="function"&&matchMedia("(max-width: 768px), (pointer: coarse)").matches,n=new URL(t?e.mobileFile:e.file,X0).href;e.pending=new Nr().loadAsync(n).then(i=>{e.template=i.scene}).catch(i=>{throw e.pending=null,i})}return e.pending}function qp(r,e){let t=Xp[e.transport];if(!t.template)throw Error("\u041C\u0430\u0448\u0438\u043D\u0430 \u0435\u0449\u0451 \u0437\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u0442\u0441\u044F");let n=new He;n.name=e.transport,n.rotation.y=t.yaw||0,n.scale.setScalar(1.22*(t.scale||1));let i=window.PokerGarage,s={paint:l=>l.paint==="classic"?null:i.item("paint",l.paint).color,wheels:l=>l.wheels==="classic"?null:i.wheelPaintColor(l),glass:l=>l.glassTint==="original"?null:i.glassTints[l.glassTint]?.color},a=t.template.clone(!0),o=[];a.traverse(l=>{if(!l.isMesh)return;l.geometry=l.geometry.clone(),l.material=l.material.clone(),l.castShadow=!0,l.receiveShadow=!0;let h=Object.keys(s).find(u=>t[u]===l.material.name);h&&o.push({kind:h,material:l.material,original:l.material.color.clone()})}),n.add(a),r.add(n);function c(l){for(let{kind:h,material:u,original:d}of o){let p=s[h](l);p?u.color.set(p):u.color.copy(d)}}return c(e),{car:n,update:c,measureClearance:()=>null}}function Yp({render:r,active:e=()=>!1,fps:t=30,document:n=document,requestFrame:i=requestAnimationFrame,cancelFrame:s=cancelAnimationFrame}){let a=0,o=!1,c=!1,l=-1/0;function h(){c||(o=!0,!n.hidden&&!a&&(a=i(u)))}function u(p){if(a=0,c||n.hidden)return;let v=e();(o||v)&&p-l>=1e3/t-.1&&(o=!1,l=p,r(p)),!a&&!c&&(o||e())&&(a=i(u))}function d(){n.hidden?(s(a),a=0):h()}return n.addEventListener("visibilitychange",d),{request:h,dispose(){c=!0,s(a),a=0,n.removeEventListener("visibilitychange",d)}}}function Zp(r){let e=new Set,t=new Set,n=new Set,i=s=>{Array.isArray(s)?s.forEach(i):s?.isMaterial&&t.add(s)};r.traverse(s=>{s.geometry&&e.add(s.geometry),i(s.material),i(s.customDepthMaterial),i(s.customDistanceMaterial)});for(let s of t){for(let a of Object.values(s))a?.isTexture&&n.add(a);s.dispose()}n.forEach(s=>s.dispose()),e.forEach(s=>s.dispose())}function Kp(r,e,t=.18){return Math.max(0,r+t-e)}function Pl(r){let e=[[-2.6,.22],[-1.8,.42],[-1.3,.76],[-.65,.94],[-.1,.91],[.35,.68],[.8,.3],[1.25,.19],[1.65,.17]];if(r<=e[0][0])return e[0][1];for(let t=1;t<e.length;t++){let[n,i]=e[t],[s,a]=e[t-1];if(r<=n){let o=(r-s)/(n-s),c=o*o*(3-2*o);return a+(i-a)*c}}return e.at(-1)[1]}function Jp(r,e=[]){let t=!1,n=new Map,i=new Set(e),s=new w;function a(o){for(let c=o;c&&c!==r;c=c.parent)if(i.has(c)||c.userData.groundWheel||/^(rear-wing-|formula-cockpit)/.test(c.name)||c.name.startsWith("front-wing-")&&o.name!=="tapered-nose")return!0;return!1}return{set(o){o=!!o;let c=o!==t;if(!c&&!o)return;t=o,r.updateWorldMatrix(!0,!0);let l=r.matrixWorld.clone().invert();r.traverse(h=>{if(!h.geometry||a(h))return;let u=h.geometry,d=u.getAttribute("position");if(!d||!c&&n.has(u))return;n.has(u)||n.set(u,new Float32Array(d.array));let p=n.get(u);if(d.array.set(p),o){let v=new ut().multiplyMatrices(l,h.matrixWorld),g=v.clone().invert();for(let f=0;f<d.count;f++)s.fromBufferAttribute(d,f).applyMatrix4(v),s.z*=Pl(s.x),s.y>1.08&&(s.y=1.08+(s.y-1.08)*.68),s.applyMatrix4(g),d.setXYZ(f,s.x,s.y,s.z)}d.needsUpdate=!0,u.computeVertexNormals(),u.computeBoundingBox(),u.computeBoundingSphere()})}}}function $p({paint:r,carbon:e,metal:t}){let n=new He;n.name="formula-cockpit";function i(f,m,y,_){let x=new rt(new Ct(new At(f.map(M=>new w(...M))),40,m,10,!1),y);return x.name=_,x.castShadow=x.receiveShadow=!0,n.add(x),x}i([[-1.03,1.47,-.64],[-.99,2.48,-.64],[-.38,2.55,-.65],[.53,2.49,-.46],[1,2.4,0],[.53,2.49,.46],[-.38,2.55,.65],[-.99,2.48,.64],[-1.03,1.47,.64]],.043,e,"halo-ring"),i([[1,2.4,0],[1.13,1.93,0],[1.22,1.44,0]],.038,t,"halo-pillar"),i([[-1.25,1.4,-.34],[-1.27,2.53,-.28],[-1.22,2.65,0],[-1.27,2.53,.28],[-1.25,1.4,.34]],.048,e,"roll-hoop");let s=new Et({color:11646391,metalness:.89,roughness:.27}),a=new Et({color:14264139,metalness:.82,roughness:.3}),o=new Gt(.052,12,8);function c(f){let m=new rt(o,s);m.position.set(...f),n.add(m)}for(let f of[-1,1]){let m=(x,M,b)=>[x,M,f*b];for(let x of[.68,1.12]){let M=m(1.72,x,1.31);c(M);for(let b of[1.32,2.1]){let I=m(b,1.02,b<1.5?.61:.16);i([I,M],.033,e,"front-wishbone"),c(I)}}i([m(1.72,.68,1.27),m(1.48,1.18,.37)],.026,s,"pushrod"),i([m(1.7,.67,.91),m(1.7,1.32,.91)],.042,s,"damper");let y=Array.from({length:97},(x,M)=>{let b=M*Math.PI/6;return m(1.7+.079*Math.cos(b),.8+M*.0048,.91+.079*Math.sin(b))}),_=new rt(new Ct(new At(y.map(x=>new w(...x))),144,.014,7,!1),a);_.name="coilover",n.add(_);for(let x of[.78,1.29]){let M=new rt(new nt(.098,.098,.05,20),s);M.position.set(...m(1.7,x,.91)),n.add(M)}}let l=new He;l.name="formula-engine-cover";let h=[],u=[],d=[[-2.43,.98,.18,.1],[-2.12,1.18,.32,.26],[-1.64,1.37,.42,.4],[-1.26,1.4,.41,.44],[-.99,1.26,.32,.25]],p=32;d.forEach(([f,m,y,_],x)=>{for(let M=0;M<=p;M++){let b=M/p*Math.PI*2;if(h.push(f,m+Math.sin(b)*_,Math.cos(b)*y),x<d.length-1&&M<p){let I=x*(p+1)+M,B=I+p+1;u.push(I,B,I+1,I+1,B,B+1)}}});for(let f of[0,d.length-1])for(let m=1;m<p-1;m++){let y=f*(p+1);f===0?u.push(y,y+m,y+m+1):u.push(y,y+m+1,y+m)}let v=new dt;v.setAttribute("position",new Ae(h,3)),v.setIndex(u),v.computeVertexNormals();let g=new rt(v,r);g.castShadow=g.receiveShadow=!0,l.add(g);for(let f of[-1,1])for(let m=0;m<5;m++){let y=new rt(new st(.025,.07,.19),e);y.position.set(-1.48-m*.13,1.57-m*.055,f*.31),y.rotation.z=-.2,l.add(y)}return n.add(l),{group:n,engine:l}}function pu(r,e){let t=r.getAttribute("position"),n=r.index.array,i=Array.from({length:t.count},()=>new Set);for(let o=0;o<n.length;o+=3){let c=n[o],l=n[o+1],h=n[o+2];i[c].add(l).add(h),i[l].add(c).add(h),i[h].add(c).add(l)}let s=t.array.slice(),a=s;for(let o of[.53,-.55,.53,-.55,.48]){let c=a.slice();for(let l=0;l<i.length;l++){let h=i[l],u=l*3;if(h.size<3)continue;let d=o*e(s[u],s[u+1]);if(!d)continue;let p=0,v=0,g=0;for(let f of h){let m=f*3;p+=a[m],v+=a[m+1],g+=a[m+2]}c[u]+=(p/h.size-a[u])*d,c[u+1]+=(v/h.size-a[u+1])*d,c[u+2]+=(g/h.size-a[u+2])*d}a=c}t.array.set(a),t.needsUpdate=!0,r.computeVertexNormals()}function Qp(r,e,t){let n=e.hat,i=new He,s=[],a=[],o=[];if(!n||n==="none"||e.helmet&&e.helmet!=="none")return{dispose(){}};i.name="headwear:"+n;let c=(m,y=.88,_=0)=>{let x=new Et({color:m,roughness:y,metalness:_,side:zt});return a.push(x),x},l=c(t.item("hat",n).color),h=c(new Je(t.item("hat",n).color).multiplyScalar(.66)),u=c("#a79672"),d=c("#242422"),p=(m,y)=>{s.push(m);let _=new rt(m,y);return _.castShadow=_.receiveShadow=!0,i.add(_),_},v=(m,y,_,x=!1)=>p(new Ct(new At(m.map(M=>new w(...M)),x),64,y,8,x),_);function g(m,y,_,x,M){let b=[];for(let I=0;I<64;I++){let B=I/64*Math.PI*2;b.push([Math.cos(B)*y,m,.015+Math.sin(B)*_])}v(b,x,M,!0)}function f(m,y,_,x,M){let b=[],I=[],B=[];for(let P=0;P<=12;P++)for(let q=0;q<=96;q++){let W=q/96*Math.PI*2,ee=P/12,he=m+(y-m)*ee;if(b.push(he*Math.cos(W),_-x*ee*ee,.015+he*.92*Math.sin(W)),I.push(q/96,P/12),P<12&&q<96){let Z=P*97+q;B.push(Z,Z+1,Z+96+1,Z+1,Z+96+2,Z+96+1)}}let R=new dt;R.setAttribute("position",new Ae(b,3)),R.setAttribute("uv",new Ae(I,2)),R.setIndex(B),R.computeVertexNormals(),p(R,M),g(_-x,y,y*.92,.004,h)}if(/straw/i.test(n)){let m=new nt(.245,.282,.245,64,8);m.translate(0,1.955,.015),p(m,l),f(.27,.48,1.836,.03,l),g(1.854,.285,.269,.017,d);for(let y=1.86;y<2.075;y+=.012)g(y,.282-(y-1.83)*.14,.26-(y-1.83)*.12,.0014,u);for(let y=.3;y<.48;y+=.013)g(1.836-.03*((y-.27)/.21)**2,y,y*.92,.0012,u)}else if(/bucket|duck/i.test(n)){let m=new nt(.255,.293,.215,64,8);m.translate(0,1.952,.015),p(m,l),f(.29,.363,1.845,.053,l),g(1.85,.294,.276,.0025,h),g(2.054,.255,.245,.002,h);let y=document.createElement("canvas");y.width=y.height=256;let _=y.getContext("2d");_.fillStyle=t.item("hat",n).color,_.fillRect(0,0,256,256);for(let M=30;M<256;M+=70)for(let b=20;b<256;b+=80)_.fillStyle="#d9ad42",_.beginPath(),_.ellipse(b,M,12,8,0,0,Math.PI*2),_.fill(),_.beginPath(),_.arc(b+9,M-7,6,0,Math.PI*2),_.fill(),_.fillStyle="#e89c34",_.fillRect(b+13,M-8,6,3),_.fillStyle="#201a13",_.fillRect(b+10,M-9,2,2);let x=new Xt(y);x.colorSpace=yt,x.wrapS=x.wrapT=Mn,x.repeat.set(4,1),o.push(x),l.map=x}else{let m=new Gt(1,64,36,0,Math.PI*2,0,Math.PI*.51);m.scale(.305,.235,.288),m.translate(0,1.82,.015),p(m,l),g(1.818,.305,.288,.007,h);let y=[],_=[],x=[],M=32,b=16;for(let F=0;F<=b;F++)for(let R=0;R<=M;R++){let P=R/M*2-1,q=F/b,W=P*(.292-.018*q),ee=.17+.4*Math.sqrt(Math.max(.08,1-P*P))*q,he=1.814-.028*q-.027*P*P*q;if(y.push(W,he,ee),_.push(R/M,F/b),R<M&&F<b){let Z=F*(M+1)+R;x.push(Z,Z+1,Z+M+1,Z+1,Z+M+2,Z+M+1)}}let I=new dt;I.setAttribute("position",new Ae(y,3)),I.setAttribute("uv",new Ae(_,2)),I.setIndex(x),I.computeVertexNormals(),p(I,l);let B=[];for(let F=0;F<=M;F++){let R=F/M*2-1;B.push([R*.274,1.786-.027*R*R,.17+.4*Math.sqrt(Math.max(.08,1-R*R))])}v(B,.004,h);for(let F=0;F<6;F++){let R=F/6*Math.PI*2,P=[];for(let q=0;q<=24;q++){let W=q/24*Math.PI/2;P.push([.307*Math.sin(W)*Math.cos(R),1.82+.237*Math.cos(W),.015+.29*Math.sin(W)*Math.sin(R)])}v(P,.0017,h)}let N=new Gt(.015,20,12);if(N.translate(0,2.058,.015),p(N,h),/propeller/i.test(n)){let F=c("#c7c4b9",.35,.8),R=new nt(.006,.006,.065,12);R.translate(0,2.09,.015),p(R,F);for(let P=0;P<3;P++){let q=new Gt(1,20,12);q.scale(.115,.007,.027),q.translate(.086,0,0),q.rotateY(P/3*Math.PI*2),q.translate(0,2.126,.015),p(q,c(["#ba3847","#3e83ae","#d4b74a"][P]))}}else{let F=document.createElement("canvas");F.width=256,F.height=128;let R=F.getContext("2d");R.clearRect(0,0,256,128),R.fillStyle="#d0b77a",R.font="bold 62px Arial",R.textAlign="center",R.fillText("P21",128,88);let P=new Xt(F);P.colorSpace=yt,o.push(P);let q=new Et({map:P,transparent:!0,alphaTest:.1,roughness:.9});a.push(q);let W=new Kt(.12,.06);W.translate(0,1.945,.265),p(W,q)}}return r.bones.head.add(i),i.position.copy(new w(...r.bones.head.userData.rest).negate()),{dispose(){i.removeFromParent(),s.forEach(m=>m.dispose()),a.forEach(m=>m.dispose()),o.forEach(m=>m.dispose())}}}var Ci=(r,e,t)=>{let n=Math.max(0,Math.min(1,(t-r)/(e-r)));return n*n*(3-2*n)};function ef(r){let e=[],t={};function n(f,m,y,_,x=0){let M=new Tr;M.name=f;let b=m?m.userData.rest:[0,0,0];return M.position.set(y-b[0],_-b[1],x-b[2]),M.userData.rest=[y,_,x],(m||r).add(M),e.push(M),t[f]=M,M}let i=n("pelvis",null,0,0),s=n("spine",i,0,.3),a=n("chest",s,0,.91),o=n("neck",a,0,1.18),c=n("head",o,0,1.4,.1);for(let[f,m]of[["left",-1],["right",1]]){let y=n(f+"Shoulder",a,m*.49,1.09),_=n(f+"Elbow",y,m*.66,.57),x=n(f+"Wrist",_,m*.78,.04,.035),M=n(f+"Hand",x,m*.79,-.15,.07);for(let B=0;B<4;B++)n(f+"Finger"+B,M,m*(.5-(.175+B*.019))*2.55,-.17-B*.007,.07);n(f+"Thumb",M,m*.63,-.13,.11);let b=n(f+"Hip",i,m*.23,-.2,-.01),I=n(f+"Knee",b,m*.34,-.77,-.01);n(f+"Ankle",I,m*.44,-1.3,.08)}r.updateMatrixWorld(!0);let l=new qr(e);function h(f,m,y){let _=m<.5?"left":"right",x=i,M=i,b=0;if(f===1)x=s,M=a,b=1-Ci(.25,.44,y);else if(f===2||f===9)y<.25?(x=a,M=t[_+"Shoulder"],b=Ci(.175,.245,y)):y<.4?(x=t[_+"Shoulder"],M=t[_+"Elbow"],b=Ci(.29,.38,y)):(x=t[_+"Elbow"],M=t[_+"Wrist"],b=Ci(.43,.49,y));else if(f===3){let I=m<.5?m:1-m;y>.54?(x=t[_+"Hand"],M=t[_+(I>.239?"Thumb":"Finger"+Math.max(0,Math.min(3,Math.round((I-.175)/.019))))],b=Ci(.54,.566,y)):(x=t[_+"Wrist"],M=t[_+"Hand"],b=Ci(.49,.53,y))}else f===4?y<.57?(x=i,M=t[_+"Hip"],b=Ci(.5,.57,y)):y<.76?(x=t[_+"Hip"],M=t[_+"Knee"],b=Ci(.66,.74,y)):(x=t[_+"Knee"],M=t[_+"Ankle"],b=Ci(.79,.84,y)):f===5||f===8?x=M=t[_+"Ankle"]:f===6||f===10?x=M=c:f===7&&(x=a,M=o,b=1-Ci(.17,.225,y));return{indices:[e.indexOf(x),e.indexOf(M),0,0],weights:[1-b,b,0,0]}}function u(f,m,y=!1){let _=f.getAttribute("bodyUv"),x=f.getAttribute("surface"),M=[],b=[];for(let B=0;B<_.count;B++){let N=_.getX(B),F=_.getY(B);if(y&&F<.46){let R=Ci(.174,.251,Math.abs(N-.5)),P=h(1,N,F),q=h(2,N,F);M.push(...P.indices.slice(0,2),...q.indices.slice(0,2)),b.push(P.weights[0]*(1-R),P.weights[1]*(1-R),q.weights[0]*R,q.weights[1]*R)}else{let R=h(x.getX(B),N,F);M.push(...R.indices),b.push(...R.weights)}}f.setAttribute("skinIndex",new Xr(M,4)),f.setAttribute("skinWeight",new Ae(b,4));let I=new jr(f,m);return r.add(I),I.bind(l,new ut),I.frustumCulled=!1,I}let d=0,p=!1;function v(f,m,y){d+=(Number(m)-d)*(1-Math.exp(-Math.min(.1,y)*9));let _=Math.sin(f*1.55)*d;a.scale.set(1+_*.003,1+_*.003,1+_*.007),c.rotation.set(Math.sin(f*.57)*.01*d,(p?.025:0)+Math.sin(f*.36)*.024*d,(p?-.016:0)+Math.sin(f*.41)*.008*d);for(let[x,M]of[["left",-1],["right",1]]){t[x+"Shoulder"].rotation.z=(p?M*.026:0)+(Math.sin(f*.79+M*.5)*.009+M*.005)*d,t[x+"Elbow"].rotation.x=(p?M<0?-.045:-.085:0)+(Math.sin(f*.67+M*.4)*.012-.025)*d,t[x+"Hand"].rotation.x=(p?.025:0)+Math.sin(f*.61+M)*.01*d;for(let b=0;b<4;b++)t[x+"Finger"+b].rotation.x=(p?-.14-b*.042:0)+(.035+Math.sin(f*.53+b*.25+M)*.012)*d}r.updateMatrixWorld(!0),l.update()}function g(f,m){r.updateMatrixWorld(!0),t[m].attach(f)}return{skeleton:l,bones:t,mesh:u,update:v,attach:g,weights:h,setRelaxedPose(f){p=!!f},dispose(){l.dispose()}}}var Ll=(r,e,t)=>Math.exp(-(((r-e)/t)**2));function tf(r="bodyNormal"){let e={bodyNormal:[1,1,1,0],bodySlim:[.78,.78,.76,0],bodyAthletic:[1.13,1.18,1.18,0],bodyBeast:[1.31,1.4,1.5,0],bodyBelly:[1.08,1.13,1.08,.22]},[t,n,i,s]=e[r]||e.bodyNormal;return(a,o,c,l)=>{if(l===1){let h=Ll(o,.25,.12),u=Ll(o,.405,.085);a*=1+(t-1)*(.55+.45*h)+s*u,c*=n,c+=s*u*(c>0?1:.15)}if(l===2){let h=(i-1)*Ll(o,.29,.13),u=Math.sign(a)*(.49+(o-.2)*1.05);a=u+(a-u)*(1+h),c*=1+h}if(l===4){let h=o<.55?0:Math.sign(a)*(.27+(o-.55)*.48),u=o<.55?(t-1)*.5:(i-1)*.4*Ll(o,.69,.16);a=h+(a-h)*(1+u),c*=1+u}return[a,o,c]}}function nf(r,e){let t=e.hair||"hairNatural",n=[];if(t==="hairNatural"||e.helmet&&e.helmet!=="none"||e.hat&&e.hat!=="none")return{dispose(){}};let i={hairSilver:"#a9a49c",hairBlond:"#bda16a",hairAfro:"#733c24",hairBlue:"#235a8f"},s=new Et({color:i[t]||"#30241d",roughness:.96}),a=new Uint8Array(16384*4);for(let u=0;u<128;u++)for(let d=0;d<128;d++){let p=(u*128+d)*4,v=Math.sin(d*127.1+u*311.7)*43758.5453,g=128+Math.round(28*Math.sin(u*1.7)+28*(v-Math.floor(v)-.5));a[p]=a[p+1]=a[p+2]=g,a[p+3]=255}let o=new ar(a,128,128);o.wrapS=o.wrapT=Mn,o.repeat.set(3,3),o.magFilter=Bn,o.minFilter=ni,o.generateMipmaps=!0,o.needsUpdate=!0,s.bumpMap=o,s.bumpScale=.002;let c=e.sculptHairTexture?.clone();c&&(c.center.set(.5,.5),c.rotation=Math.PI/2,c.repeat.set(2,2),c.needsUpdate=!0,s.bumpMap=c,s.bumpScale=.0024,i[t]||(s.map=c,s.color.set("#c7b9a4")));let l=new He;l.name="hairstyle:"+t;function h(u,d,p,v,g,f,m=0){let y=new Gt(1,12,10);n.push(y);let _=new rt(y,s);_.position.set(u,d,p),_.scale.set(v,g,f),_.rotation.z=m,l.add(_)}if(t==="hairDreads"){let u=new Gt(1,48,24,0,Math.PI*2,0,Math.PI*.62);u.scale(.275,.292,.278),u.translate(0,1.62,.1),n.push(u),l.add(new rt(u,s));for(let d=0;d<5;d++)for(let p=0;p<11;p++){let v=(p+d%2*.5)/11*Math.PI*2,g=.3+d*.28,f=Math.cos(v)*Math.sin(g)*.278,m=.1+Math.sin(v)*Math.sin(g)*.285,y=1.62+Math.cos(g)*.299;if(Math.sin(v)>.25&&d===4)continue;let _=Math.sin(v)>.25?Math.min(.1+d*.035,Math.max(.035,y-1.7)):.1+d*.035,x=[new w(f,y,m),new w(f*1.1,y-.035,.1+(m-.1)*1.12),new w(f*1.16,y-_*.65,.1+(m-.1)*1.17),new w(f*1.12,y-_,.1+(m-.1)*1.18)],M=new Ct(new At(x),16,.02,8,!1),b=M.getAttribute("position");for(let I=0;I<=16;I++){let B=new w;for(let F=0;F<=8;F++)B.add(new w().fromBufferAttribute(b,I*9+F));B.multiplyScalar(1/9);let N=(1-.6*Math.pow(I/16,5))*(1+.045*Math.sin(I*2.4+p));for(let F=0;F<=8;F++){let R=I*9+F,P=new w().fromBufferAttribute(b,R).sub(B).multiplyScalar(N).add(B);b.setXYZ(R,P.x,P.y,P.z)}}M.computeVertexNormals(),n.push(M),l.add(new rt(M,s))}}else if(t!=="hairBald"){let u=t==="hairBuzz",d=t==="hairAfro",p=t==="hairMohawk"||t==="hairBlue",v=t==="hairDreads",g=t==="hairRocker";for(let f=0;f<7;f++)for(let m=0;m<12;m++){let y=m/12*Math.PI*2,_=f/7*Math.PI*.57;if(p&&Math.abs(Math.cos(y))>.27)continue;let x=Math.cos(y)*Math.sin(_)*.23,M=.1+Math.sin(y)*Math.sin(_)*.24,b=t==="hairCurly"||d,I=u?.026:b?.067:.045,B=u?.018:d?.12:p?.16:b?.065:.075,N=1.62+Math.cos(_)*.29;t==="hairPompadour"&&(B+=Math.max(0,Math.sin(y))*.1,N+=Math.max(0,Math.sin(y))*.04),(t==="hairSidePart"||t==="hairSilver")&&(N+=x*.16),(v||g)&&(B=f>3?.18:.065,N-=f>3?.07:0),h(x,N,M,I,B,I,t==="hairSidePart"?-.5:t==="hairSilver"?-.35:0)}}return r.bones.head.add(l),l.position.copy(r.bones.head.userData.rest?new w(...r.bones.head.userData.rest).negate():new w),l.position.y+=e.sculptHairOffset||0,l.position.z+=e.sculptHairDepth||0,{dispose(){l.removeFromParent(),n.forEach(u=>u.dispose()),s.dispose(),o.dispose(),c?.dispose()}}}function rf(r,e,t){let n=[],i=[],s=new He;if(!e.glasses||e.glasses==="none"||e.helmet&&e.helmet!=="none")return{dispose(){}};s.name="eyewear:"+e.glasses;let a=e.glasses,o=/round|rimless/.test(a),c=/sport/.test(a),l=/Gold|Silver|browline/.test(a),h=new Et({color:t.item("glasses",a).color,metalness:l?.85:.08,roughness:l?.28:.38}),u=new Jt({color:c?"#406d80":"#182322",metalness:c?.65:.15,roughness:.12,clearcoat:1,clearcoatRoughness:.08,transparent:!0,opacity:.94,side:zt});i.push(h,u);let d=(v,g)=>{n.push(v);let f=new rt(v,g);return s.add(f),f},p=(v,g)=>d(new Ct(new At(v.map(f=>new w(...f))),32,g,8,!1),h);for(let v of[-1,1]){let g=v*.125,f=1.63,m=.391,y=c?.127:.112,_=o?.079:c?.06:.067,x=[],M=new qt;for(let B=0;B<=64;B++){let N=B/64*Math.PI*2,F=Math.cos(N),R=Math.sin(N),P=y*(o?F:Math.sign(F)*Math.pow(Math.abs(F),.65)),q=_*(o?R:Math.sign(R)*Math.pow(Math.abs(R),.65));B===0?M.moveTo(P,q):M.lineTo(P,q),x.push(new w(g+P,f+q,m-Math.abs(P)*.16))}let b=new lr(M,32);b.translate(g,f,m-.005),d(b,u),d(new Ct(new At(x,!0),64,l?.0045:.0085,8,!0),h),p([[v*.233,f+.008,.376],[v*.256,f+.004,.3],[v*.273,f-.005,.17],[v*.282,f-.024,.085]],l?.0045:.008);let I=new Gt(.011,16,10);I.translate(v*.237,f+.009,.374),d(I,h)}return p([[-.025,1.644,.389],[0,1.655,.404],[.025,1.644,.389]],l?.004:.006),r.bones.head.add(s),s.position.copy(new w(...r.bones.head.userData.rest).negate()),s.position.z+=e.sculptEyewearDepth||0,{dispose(){s.removeFromParent(),n.forEach(v=>v.dispose()),i.forEach(v=>v.dispose())}}}function sf(r,e="#c5b899"){let t=new He;t.name="wardrobe-wrist-watch",t.position.set(.744,.015,.026),t.rotation.z=-.12;let n=/gold|rose|bronze|DayDate|Skeleton/i.test(r),i=new Et({color:n?e:"#b7c2c9",metalness:.88,roughness:.24}),s=new Et({color:/roseDress|bronzePilot/.test(r)?"#51382c":"#171d22",roughness:.66,metalness:.1}),a=(x,M,b,I,B)=>{let N=new rt(x,M);return N.position.set(b,I,B),t.add(N),N},o=a(new kt(.072,.012,12,64),/Dress|Pilot|smart/i.test(r)?s:i,0,0,0);if(o.rotation.x=Math.PI/2,o.scale.x=.9,!/Dress|Pilot|smart/i.test(r))for(let x=0;x<18;x++){let M=x*Math.PI/9,b=a(new st(.026,.049,.016),i,Math.cos(M)*.065,0,Math.sin(M)*.072);b.rotation.y=-M}let c=/square|smart/i.test(r),l=a(c?new st(.147,.153,.022):new nt(.078,.073,.022,64),i,0,0,.078);if(c||(l.rotation.x=Math.PI/2),!c)a(new kt(.069,.006,12,64),i,0,0,.095);else for(let[x,M,b,I]of[[-.071,0,.008,.15],[.071,0,.008,.15],[0,.071,.14,.008],[0,-.071,.14,.008]])a(new st(b,I,.009),i,x,M,.095);let h=document.createElement("canvas");h.width=h.height=512;let u=h.getContext("2d"),d=/green|Submariner|DayDate/i.test(r),p=/Daytona|square|rose/i.test(r),v=u.createRadialGradient(190,170,20,256,256,256);v.addColorStop(0,d?"#237050":p?"#fff7db":"#294559"),v.addColorStop(1,d?"#072b20":p?"#c7c4b4":"#06121c"),u.fillStyle=v,u.fillRect(0,0,512,512),u.translate(256,256);for(let x=0;x<60;x++)u.save(),u.rotate(x*Math.PI/30),u.strokeStyle=p?"#283333":"#f2dfb3",u.lineWidth=x%5?3:9,u.beginPath(),u.moveTo(0,-221),u.lineTo(0,x%5?-207:-184),u.stroke(),u.restore();let g=(x,M,b)=>{u.save(),u.rotate(x),u.strokeStyle=p?"#203337":"#f4e4bb",u.lineWidth=b,u.lineCap="round",u.beginPath(),u.moveTo(0,18),u.lineTo(0,-M),u.stroke(),u.restore()};if(g(-Math.PI/3,112,13),g(Math.PI/3,168,9),g(Math.PI*.1,183,3),u.fillStyle="#d7b66e",u.beginPath(),u.arc(0,0,14,0,Math.PI*2),u.fill(),u.font="bold 28px Arial",u.textAlign="center",u.fillStyle=p?"#334449":"#e3d6ac",u.fillText("\u2660",0,-80),/GMT/i.test(r)){for(let x=0;x<24;x++)u.beginPath(),u.strokeStyle=x<12?"#a52d40":"#274e9a",u.lineWidth=24,u.arc(0,0,240,x*Math.PI/12,(x+1)*Math.PI/12),u.stroke();g(-Math.PI*.55,172,6)}if(/Daytona/i.test(r))for(let[x,M]of[[-91,35],[91,35],[0,128]])u.fillStyle="#182027",u.beginPath(),u.arc(x,M,48,0,Math.PI*2),u.fill(),u.strokeStyle="#e3dfd3",u.lineWidth=3,u.beginPath(),u.moveTo(x,M),u.lineTo(x+17,M-28),u.stroke();if(/Skeleton/i.test(r))for(let[x,M,b]of[[-60,60,65],[80,45,43],[15,-115,40]]){u.strokeStyle="#d6b783",u.lineWidth=9,u.beginPath(),u.arc(x,M,b,0,Math.PI*2),u.stroke();for(let I=0;I<8;I++){let B=I*Math.PI/4;u.beginPath(),u.moveTo(x+Math.cos(B)*15,M+Math.sin(B)*15),u.lineTo(x+Math.cos(B)*b,M+Math.sin(B)*b),u.stroke()}}/smart/i.test(r)&&(u.fillStyle="#06131d",u.fillRect(-256,-256,512,512),u.fillStyle="#8ae9c7",u.font="bold 100px Arial",u.fillText("10:10",0,10),u.font="32px Arial",u.fillText("POKER21",0,88));let f=new Xt(h);f.colorSpace=yt,f.anisotropy=4;let m=a(c?new Kt(.13,.13):new ti(.066,64),new Et({map:f,roughness:.34,metalness:.1}),0,0,.098),y=a(c?new Kt(.13,.13):new ti(.066,64),new Jt({color:"#e7f4ff",transparent:!0,opacity:.11,roughness:.05,metalness:0,clearcoat:1,depthWrite:!1}),0,0,.101),_=a(new nt(.012,.012,.019,16),i,.085,0,.08);return _.rotation.z=Math.PI/2,{group:t,dispose(){let x=new Set;t.traverse(M=>{M.geometry?.dispose(),M.material&&x.add(M.material)});for(let M of x)M.dispose();f.dispose()}}}function af(r="#d3b15b",e="rubyLion"){let t=new He;t.name="wardrobe-finger-ring",t.position.set(.731,-.225,.07);let n=["silverSpade","clubSignet","diamondKing"].includes(e),i=new Et({color:n?"#c6d3df":"#c5a14d",metalness:.9,roughness:.24}),s=new Jt({color:e==="rubyLion"?"#a51c39":e==="emeraldCrown"?"#167953":e==="diamondKing"?"#e8f7ff":r,metalness:.08,roughness:.1,clearcoat:1}),a=new rt(new kt(.026,.006,12,48),i);a.name="ring-band",a.rotation.x=Math.PI/2,t.add(a);let o=new rt(e==="clubSignet"?new nt(.021,.019,.012,8):new st(.029,.029,.012),i);e==="clubSignet"&&(o.rotation.x=Math.PI/2),o.name="ring-bezel",o.position.z=.028,t.add(o);let c;if(e==="silverSpade"){let h=new qt;h.moveTo(0,.019),h.bezierCurveTo(-.008,.007,-.022,-.002,-.012,-.009),h.quadraticCurveTo(-.004,-.014,0,-.006),h.quadraticCurveTo(.004,-.014,.012,-.009),h.bezierCurveTo(.022,-.002,.008,.007,0,.019),h.lineTo(.006,-.017),h.lineTo(-.006,-.017),h.closePath(),c=new jt(h,{depth:.003,bevelEnabled:!1})}else e==="clubSignet"||e==="goldAces"?c=new st(.022,.025,.004):c=e==="emeraldCrown"?new st(.02,.024,.012):new Hs(e==="diamondKing"?.021:.017);let l=new rt(c,e==="silverSpade"||e==="goldAces"?i:s);if(l.name="ring-face:"+e,l.scale.z=.5,l.position.z=.039,t.add(l),["clubSignet","goldAces"].includes(e)){let h=document.createElement("canvas");h.width=h.height=128;let u=h.getContext("2d");u.fillStyle=n?"#24343d":"#45341a",u.fillRect(0,0,128,128),u.fillStyle=n?"#e1eaf1":"#edce83",u.font="bold 48px Arial",u.textAlign="center",u.textBaseline="middle",u.fillText(e==="goldAces"?"AA":"P21",64,66,116),s.map=new Xt(h),s.map.colorSpace=yt,l.material=s}return{group:t,dispose(){t.traverse(h=>h.geometry?.dispose()),s.map?.dispose(),i.dispose(),s.dispose()}}}var Dl=new Map;async function j0(r){Dl.has(r)||Dl.set(r,fetch("./assets/player-hall/character-3d/sculpt/"+r+".bin").then(a=>{if(!a.ok)throw Error("Character anatomy: "+a.status);return a.arrayBuffer()}).catch(a=>{throw Dl.delete(r),a}));let e=await Dl.get(r),t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),i=4+t,s=new dt;return s.setAttribute("position",new gn(new Float32Array(e.slice(i,i+n.vertices*12)),3)),s.setAttribute("normal",new gn(new Float32Array(e.slice(i+n.vertices*12,i+n.vertices*24)),3)),s.setIndex(new gn(new Uint32Array(e.slice(i+n.vertices*24)),1)),s}var an=(r,e,t)=>{let n=Math.max(0,Math.min(1,(t-r)/(e-r)));return n*n*(3-2*n)},Ri=r=>{let e=Math.sin(r*127.1+311.7)*43758.5453;return e-Math.floor(e)};async function of(r,e,{streetFinish:t=!1,streetSilhouette:n=!1}={}){let i=new He,s=ef(i),a=[],o=[],c=[],l=tf(e.body),h=r.wardrobeSubcategory("pants",e.pants)==="shorts",u=e.suit?.endsWith("Tee"),d=e.suit?.endsWith("Tank"),p=e.helmet&&e.helmet!=="none",v=!p||e.visor==="open",g=Promise.all(["head","face-v2","hand-left","hand-right","shirt-"+(d?"tank":u?"tee":"jacket"),h?"shorts":"pants",...p?["helmet-shell"]:[]].map(j0)),f=(O,oe=.8,_e=0,se=!1)=>{let ne=se?Jt:Et,$=new ne({color:O,roughness:oe,metalness:_e});return o.push($),$},m=f("#ffffff",.96),y=f("#ffffff",.73),_=f("#6b4735",.84),x=f("#73503c",.59),M=f("#453127",.51),b=f("#0b0908",.15),I=f("#efe6d2",.32),B=f("#6e5341",.42),N=f(r.item("suit",e.suit).color,.94,0,!0),F=f(new Je(r.item("suit",e.suit).color).multiplyScalar(.7),.92),R=f(r.item("pants",e.pants).color,.96),P=f(new Je(r.item("pants",e.pants).color).multiplyScalar(.68),.94),q=f(r.item("shoes",e.shoes).color,.49,0,!0),W=f(new Je(r.item("shoes",e.shoes).color).multiplyScalar(.78),.64),ee=f("#dedbd3",.84),he=f("#b1afa8",.93),Z=f("#c5a259",.3,.88);N.clearcoat=/leather|Biker/i.test(e.suit)?.25:0,N.roughness=/leather|Biker/i.test(e.suit)?.46:.94,N.sheen=/Knit|velvet/i.test(e.suit)?.65:.12,N.sheenRoughness=.85,q.clearcoat=.18,q.clearcoatRoughness=.48,q.color.r>q.color.g*1.8&&q.color.r>q.color.b*1.4&&(q.color.multiplyScalar(.62),W.color.multiplyScalar(.62));let de=["classic","ruby","midnight"].includes(e.pants);de&&(R.color.set("#171b20"),P.color.set("#101317"));let Ne=f("#ffffff",.97);Ne.vertexColors=!0,Ne.side=zt;function Ge(O){let oe=new Uint8Array(65536);for(let se=0;se<128;se++)for(let ne=0;ne<128;ne++){let $=(se*128+ne)*4,me=O==="cloth"?128+24*Math.cos(ne*Math.PI)+20*Math.sin(se*Math.PI/2)+Ri($)*15:128+(Ri($)-.5)*48;oe[$]=oe[$+1]=oe[$+2]=me,oe[$+3]=255}let _e=new ar(oe,128,128);return _e.wrapS=_e.wrapT=Mn,_e.repeat.set(O==="cloth"?4:8,O==="cloth"?4:8),_e.magFilter=Bn,_e.minFilter=ni,_e.generateMipmaps=!0,_e.anisotropy=4,_e.needsUpdate=!0,c.push(_e),_e}let[we,[Ve,Re]]=await Promise.all([g,Promise.all(["fur","skin"].map(O=>new Cr().loadAsync("./assets/player-hall/character-3d/sculpt/"+O+"-albedo-v1.webp")))]);for(let O of[Ve,Re])O.colorSpace=yt,O.wrapS=O.wrapT=Mn,O.anisotropy=4,c.push(O);Ve.repeat.set(2,3),Re.repeat.set(2,2),m.map=Ve,m.bumpMap=Ve,m.bumpScale=.0024,y.map=Re,m.onBeforeCompile=O=>{O.vertexShader=`attribute float surface;varying float furRegion;varying float furHeight;
`+O.vertexShader,O.vertexShader=O.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
furRegion=surface;furHeight=position.y;`),O.fragmentShader=`varying float furRegion;varying float furHeight;
`+O.fragmentShader,O.fragmentShader=O.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
   float beard=step(5.5,furRegion)*(1.-step(6.5,furRegion))*(1.-smoothstep(1.42,1.62,furHeight));float grey=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(grey*1.6),beard*.72);
  `)},m.customProgramCacheKey=()=>"sculpted-chimp-beard-v1";let Fe=Ge("cloth"),Pe=Ge("skin");for(let O of[N,F,R,P])O.bumpMap=Fe,O.bumpScale=8e-4;for(let O of[y,x,M])O.bumpMap=Pe,O.bumpScale=65e-5;function Y(O,oe,_e,se,ne=!0){let $=O.getAttribute("position"),me=[],Te=[];for(let X=0;X<$.count;X++){let K=$.getX(X),ye=$.getY(X),Me=$.getZ(X),Se=typeof _e=="function"?_e(K,ye,Me):_e;if(ne){let Ce=l(K,.5-ye/3.825,Me,Se);if(se==="shirt-body"){let Ee=l(K,.5-ye/3.825,Me,1),Oe=l(K,.5-ye/3.825,Me,2),qe=an(.45,.6,Math.abs(K));Ce=Ee.map((lt,Xe)=>lt+(Oe[Xe]-lt)*qe)}K=Ce[0],ye=(.5-Ce[1])*3.825,Me=Ce[2],$.setXYZ(X,K,ye,Me)}me.push(.5+K/2.55,.5-ye/3.825),Te.push(Se)}O.setAttribute("bodyUv",new Ae(me,2)),O.setAttribute("surface",new Ae(Te,1)),O.getAttribute("uv")||O.setAttribute("uv",new Ae(me,2)),(!O.getAttribute("normal")||ne&&e.body&&e.body!=="bodyNormal")&&O.computeVertexNormals(),a.push(O);let D=s.mesh(O,oe,n&&se==="shirt-body");return D.name=se||"",D.castShadow=D.receiveShadow=!0,D}function re(O,oe,_e,se,ne){let $=new Gt(1,40,28);return $.scale(..._e),$.translate(...oe),Y($,O,se,ne)}function E(O,oe,_e,se,ne,$=!1){return Y(new Ct(new At(O.map(me=>new w(...me)),$),Math.max(24,O.length*5),oe,8,$),_e,se,ne)}function C(O,oe,_e,se,ne,$,me,Te,D){let X=[];for(let K=0;K<64;K++){let ye=K/64*Math.PI*2;X.push([O+se*Math.cos(ye),oe,_e+ne*Math.sin(ye)])}return E(X,$,me,Te,D,!0)}function j(O,oe,_e,se,ne,$,me,Te,D=.023){V([[O,oe+D,_e,se+.003,ne+.003],[O,oe+.007,_e,se+.001,ne+.001],[O,oe,_e,se,ne]],$,me,Te,{rings:12,sides:64,capTop:!1,capBottom:!1});let X=[],K=[],ye=64;for(let Se=0;Se<=ye;Se++){let Ce=Se/ye*Math.PI*2;if(X.push(O+se*Math.cos(Ce),oe,_e+ne*Math.sin(Ce),O+(se-.011)*Math.cos(Ce),oe+.001,_e+(ne-.011)*Math.sin(Ce)),Se<ye){let Ee=Se*2;K.push(Ee,Ee+2,Ee+1,Ee+2,Ee+3,Ee+1)}}let Me=new dt;Me.setAttribute("position",new Ae(X,3)),Me.setIndex(K),Me.computeVertexNormals(),Y(Me,$,me,Te+"-inside")}function V(O,oe,_e,se,{sides:ne=64,rings:$=80,clothFolds:me=0,capTop:Te=!0,capBottom:D=!0,fork:X=!1}={}){let K=[],ye=[],Me=[],Se=O[0][1],Ce=O.at(-1)[1];function Ee(lt){let Xe=0;for(;Xe<O.length-2&&O[Xe+1][1]>lt;)Xe++;let gt=O[Xe],ct=O[Xe+1],vt=Math.max(0,Math.min(1,(gt[1]-lt)/(gt[1]-ct[1])));return gt.map((Ft,Tt)=>{if(Tt===1)return lt;let on=O[Math.max(0,Xe-1)][Tt],un=O[Math.min(O.length-1,Xe+2)][Tt];return .5*(2*Ft+(-on+ct[Tt])*vt+(2*on-5*Ft+4*ct[Tt]-un)*vt*vt+(-on+3*Ft-3*ct[Tt]+un)*vt*vt*vt)})}for(let lt=0;lt<=$;lt++){let Xe=Se+(Ce-Se)*lt/$,[gt,,ct,vt,Ft]=Ee(Xe);for(let Tt=0;Tt<=ne;Tt++){let on=Tt/ne*Math.PI*2+(X?Math.PI/2:0),un=gt+vt*Math.cos(on),Xn=ct+Ft*Math.sin(on),Ii=Xe;if(X){let _n=Tt/ne,Pi=_n<=.5,ji=Pi?_n*4*Math.PI:Math.PI+(_n-.5)*4*Math.PI,U=gt+(Pi?-1:1)*vt/2+vt/2*Math.cos(ji),le=ct+Ft*Math.sin(ji),ge=an(.02,-.28,Xe);un+=(U-un)*ge,Xn+=(le-Xn)*ge}if(me){let _n=Math.sin(Math.PI*lt/$)*(.25+.75*Math.exp(-Math.pow((Xe-.3)/.24,2))),Pi=Math.sin(Xe*26+on*3)*Math.sin(on*2+.4)*_n;Xn+=me*Pi*Math.sin(on),un+=me*Pi*Math.cos(on),Ii+=me*.35*Math.sin(on*5+Xe*10)*_n}if(K.push(un,Ii,Xn),ye.push(Tt/ne,lt/$),lt<$&&Tt<ne){let _n=lt*(ne+1)+Tt;Me.push(_n,_n+1,_n+ne+1,_n+1,_n+ne+2,_n+ne+1)}}}for(let lt of[0,$]){if(lt===0&&!Te||lt===$&&!D)continue;let Xe=lt*(ne+1),gt=K.length/3,ct=new w;for(let vt=0;vt<ne;vt++)ct.add(new w(...K.slice((Xe+vt)*3,(Xe+vt)*3+3)));ct.multiplyScalar(1/ne),K.push(ct.x,ct.y,ct.z),ye.push(.5,lt/$);for(let vt=0;vt<ne;vt++)Me.push(gt,Xe+vt+(lt===0?1:0),Xe+vt+(lt===0?0:1))}let Oe=new dt;Oe.setAttribute("position",new Ae(K,3)),Oe.setAttribute("uv",new Ae(ye,2)),Oe.setIndex(Me),Oe.computeVertexNormals();let qe=Oe.getAttribute("normal");for(let lt=0;lt<=$;lt++){let Xe=lt*(ne+1),gt=Xe+ne,ct=new w().fromBufferAttribute(qe,Xe).add(new w().fromBufferAttribute(qe,gt)).normalize();qe.setXYZ(Xe,ct.x,ct.y,ct.z),qe.setXYZ(gt,ct.x,ct.y,ct.z)}return Y(Oe,oe,_e,se)}if(v){let X=function(Ce){let Ee=Ce.clone();return o.push(Ee),Ee.onBeforeCompile=Oe=>{Oe.uniforms.chimpPortrait={value:D},Oe.vertexShader=`varying vec3 facialPoint;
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
    `)},Ee.customProgramCacheKey=()=>"chimp-facial-projection-v2",Ee},O=[],oe=[],_e=we[0].getAttribute("position"),se=we[1].getAttribute("position");for(let Ce=0;Ce<_e.count;Ce++)O.push((Math.atan2(_e.getZ(Ce)-.015,_e.getX(Ce))+Math.PI)/(2*Math.PI),(_e.getY(Ce)-1.17)/.84);for(let Ce=0;Ce<se.count;Ce++)oe.push((se.getX(Ce)+.26)/.52,(se.getY(Ce)-1.29)/.48);we[0].setAttribute("uv",new Ae(O,2)),we[1].setAttribute("uv",new Ae(oe,2));let ne=we[1],$=[],me=Ce=>Math.exp(-Ce*Ce);for(let Ce=0;Ce<se.count;Ce++){let Ee=se.getX(Ce),Oe=se.getY(Ce),qe=se.getZ(Ce),lt=Math.abs(Ee),Xe=an(.24,.31,qe),gt=1.43+.012*(Ee/.15)**2+.029*Ee,ct=me((Ee/.139)**2),vt=Oe-gt,Ft=ct*(.012*me((vt-.011)/.011)+.017*me((vt+.013)/.012)-.009*me(vt/.005)),Tt=me((lt-.036)/.033)*me((Oe-1.563)/.029),on=me((Ee/.069)**2)*me(((Oe-1.565)/.039)**2),un=me((lt-.112)/.067)*me((Oe-1.644)/.047),Xn=me((lt-.147)/.023)*me((Oe-gt)/.017);se.setXYZ(Ce,Ee+Math.sign(Ee)*.008*Tt*Xe,Oe,qe+Xe*(Ft+.009*Tt-.008*Xn));let Ii=an(.135,.225,lt)*(.35+.65*an(1.53,1.7,Oe)),_n=(1-.76*on*Xe-.29*un-.54*ct*me(vt/.006)*Xe)*(1-.32*Ii);$.push(_n,_n*(1-.1*Tt),_n*(1-.15*Tt))}ne.setAttribute("color",new Ae($,3)),ne.computeVertexNormals();let Te=y.clone();Te.vertexColors=!0,o.push(Te);let D=await new Cr().loadAsync("./assets/player-hall/character-3d/sculpt/chimp-facial-albedo-v2.webp");D.colorSpace=yt,D.anisotropy=4,c.push(D);let K=[],ye=[],Me=we[0].attributes.normal;for(let Ce=0;Ce<_e.count;Ce+=3){let Ee=_e.getX(Ce),Oe=_e.getY(Ce),qe=_e.getZ(Ce);if(Math.abs(Ee)<.17||Oe<1.28||Oe>1.6||qe<-.13||Me.getX(Ce)*Ee<.04)continue;let lt=.012+.019*Ri(Ce),Xe=.0018+.0027*Ri(Ce+1),gt=Math.sign(Ee),ct=Ee+gt*(.002+.006*Ri(Ce+2)),vt=qe-.01;K.push(Ee,Oe,qe-Xe,Ee,Oe,qe+Xe,ct,Oe-lt,vt,Ee,Oe,qe+Xe,Ee+gt*.0025,Oe+.002,qe,ct,Oe-lt,vt);let Ft=.68+.32*Ri(Ce+3);for(let Tt of[1,.92,.74,.92,1,.74])ye.push(.064*Ft*Tt,.041*Ft*Tt,.03*Ft*Tt)}let Se=new dt;Se.setAttribute("position",new Ae(K,3)),Se.setAttribute("color",new Ae(ye,3)),Se.computeVertexNormals(),Y(Se,Ne,6,"cheek-whiskers",!1),Y(we[0],X(m),6,"sculpt-cranium",!1),Y(we[1],X(Te),6,"sculpt-facial-mask",!1)}else we[0].dispose(),we[1].dispose();for(let O=0;O<2;O++)Y(we[O+2],y,3,O?"sculpt-right-hand":"sculpt-left-hand",!1);if(v){for(let O of[-1,1]){let oe=new Gt(1,64,40),_e=oe.attributes.position,se=[],ne=new Je("#564235"),$=new Je("#946330"),me=new Je("#372b20"),Te=new Je("#100e0c");for(let X=0;X<_e.count;X++){let K=_e.getX(X),ye=_e.getY(X),Me=_e.getZ(X),Se=Math.hypot(K/.48,ye/.78),Ce=ne.clone();Me>0&&(Ce.lerp(me,1-an(.94,1.08,Se)),Ce.lerp($,(1-an(.79,.96,Se))*(.82+.12*Math.sin(27*Math.atan2(ye,K)))),Ce.lerp(Te,1-an(.39,.51,Se))),se.push(Ce.r,Ce.g,Ce.b),_e.setXYZ(X,O*.112+K*.036,1.64+ye*.023,.287+Me*.03)}oe.setAttribute("color",new Ae(se,3));let D=f("#ffffff",.19,0,!0);D.vertexColors=!0,D.clearcoat=1,D.clearcoatRoughness=.1,Y(oe,D,6,"eye-socket",!1),re(I,[O*.112-.005,1.647,.315],[.0027,.002,.0015],6,"eye-catchlight");for(let X of[!0,!1]){let K=[];for(let ye=0;ye<=16;ye++){let Me=ye/16,Se=Math.PI*Me;K.push([O*(.112-.037*Math.cos(Se)),1.64+(X?.013:-.015)*Math.sin(Se)+.002*(Me-.5),.29+.023*Math.sin(Se)])}E(K,X?.005:.0035,_,6,"eyelid")}E([[O*.059,1.597,.31],[O*.103,1.593,.304],[O*.151,1.61,.276]],.0016,_,6,"orbital-fold"),re(b,[O*.045,1.552,.39],[.013,.008,.005],6,"nostril-cavity"),E([[O*.075,1.515,.34],[O*.116,1.49,.34],[O*.139,1.453,.323]],.0016,_,6,"muzzle-fold")}E([[-.076,1.375,.292],[0,1.362,.302],[.076,1.375,.292]],.0017,_,6,"chin-fold");for(let O of[-1,1]){let oe=[],_e=[],se=[];for(let X=0;X<=16;X++)for(let K=0;K<=64;K++){let ye=X/16,Me=K/64*Math.PI*2,Se=O*(.295+.082*ye*Math.cos(Me)),Ce=1.674+.119*ye*Math.sin(Me),Ee=.035+.04*ye*ye+.009*Math.cos(Me)*ye;oe.push(Se,Ce,Ee);let Oe=new Je("#462e24").lerp(new Je("#87664d"),ye*ye);if(_e.push(Oe.r,Oe.g,Oe.b),X<16&&K<64){let qe=X*65+K;se.push(qe,qe+1,qe+64+1,qe+1,qe+64+2,qe+64+1)}}let me=new dt;me.setAttribute("position",new Ae(oe,3)),me.setAttribute("color",new Ae(_e,3)),me.setIndex(se);let Te=f("#ffffff",.78);Te.vertexColors=!0,Te.side=zt,Y(me,Te,10,"ear-bowl");let D=[];for(let X=0;X<64;X++){let K=X/64*Math.PI*2;D.push([O*(.295+.082*Math.cos(K)),1.674+.119*Math.sin(K),.075+.009*Math.cos(K)])}E(D,.007,f("#81634d",.87),10,"ear-helix",!0),E([[O*.311,1.607,.056],[O*.332,1.649,.057],[O*.323,1.697,.057],[O*.294,1.716,.052]],.007,_,10,"ear-antihelix"),re(f("#71503d",.87),[O*.307,1.562,.047],[.035,.032,.027],10,"ear-lobe")}}V([[0,1.43,0,.12,.13],[0,1.3,0,.15,.145],[0,1.15,0,.18,.155]],m,7,"fur-neck");for(let O of[-1,1]){let oe=d?[[O*.44,1.15,-.015,.11,.13],[O*.51,1.04,-.012,.16,.155]]:u?[[O*.57,.83,-.005,.134,.132]]:[[O*.744,.07,.026,.065,.061]];(d||u)&&oe.push([O*.57,.8,-.005,.134,.132],[O*.64,.59,.01,.116,.122],[O*.675,.43,.025,.139,.132],[O*.714,.22,.035,.116,.105]),oe.push([O*.744,.015,.026,.066,.061]),V(oe,m,2,"fur-arm-"+O);let _e=h?[[O*.285,-.655,-.02,.126,.125],[O*.315,-.74,-.02,.135,.13],[O*.34,-.91,-.008,.119,.112],[O*.37,-1.09,-.01,.127,.106],[O*.395,-1.34,-.015,.087,.081],[O*.41,-1.61,.01,.061,.064]]:[[O*.41,-1.52,.01,.061,.064],[O*.41,-1.61,.01,.061,.064]];V(_e,m,4,"fur-leg-"+O);for(let se=0;se<4;se++){let ne=[-.06,-.02,.022,.06][se],$=[.139,.178,.167,.127][se],me=O*(.755+ne*1.12),Te=-.245-$*.84,D=new Gt(1,20,14);D.scale(.01,.018,.0035),D.translate(me,Te,.124),Y(D,B,3,"fingernail"),E([[me-.014,Te+.049,.107],[me,Te+.051,.111],[me+.014,Te+.049,.107]],.0013,_,3,"finger-crease")}E([[O*.71,-.032,.071],[O*.75,-.039,.077],[O*.794,-.032,.068]],.0016,_,3,"wrist-fold")}let S=[],L=we[4].getAttribute("position");if(n){for(let O=0;O<L.count;O++){let oe=L.getX(O),_e=L.getY(O),se=L.getZ(O),ne=an(.25,.54,Math.abs(oe))*an(.63,.97,_e),$=an(.48,.72,Math.abs(oe))*(1-an(.04,.42,_e)),me=an(.5,.71,Math.abs(oe))*an(.14,.38,_e)*(1-an(.82,1.03,_e));L.setXYZ(O,oe*(1-.14*ne-.042*$-.045*me),_e-.105*ne,se*(1-.11*ne-.09*me))}pu(we[4],(O,oe)=>an(.105,.25,oe)*(.46+.54*an(.24,.58,Math.abs(O)))),pu(we[5],(O,oe)=>an(-1.56,-1.34,oe)*(1-an(-.22,-.03,oe)))}for(let O=0;O<L.count;O++)S.push(Math.abs(L.getX(O))>.49?1:0);we[4].setAttribute("seamRegion",new Ae(S,1));let H=N.clone(),k=new Ar({depthPacking:$s});o.push(H,k);let fe=O=>{O.vertexShader=`attribute float seamRegion;varying vec2 garmentHemCoords;
`+O.vertexShader,O.vertexShader=O.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
garmentHemCoords=vec2(seamRegion,position.y);`),O.fragmentShader=`varying vec2 garmentHemCoords;
`+O.fragmentShader,O.fragmentShader=O.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if((garmentHemCoords.x<.5&&garmentHemCoords.y<.118)||(garmentHemCoords.x>=.5&&garmentHemCoords.y<`+(u?.798:.033).toFixed(3)+"))discard;")};H.onBeforeCompile=fe,k.onBeforeCompile=fe,H.customProgramCacheKey=()=>"sculpt-sewn-hem-"+(u?"tee":d?"tank":"jacket"),k.customProgramCacheKey=()=>"sculpt-sewn-depth-"+(u?"tee":d?"tank":"jacket");let ie=[];for(let O=0;O<L.count;O++){let oe=L.getX(O),_e=L.getY(O),se=L.getZ(O),ne=.5+.5*Math.sin(27*_e+6*oe+2*Math.sin(17*oe+11*se)),$=Math.exp(-((_e-.54)**2)/.034)*an(.48,.68,Math.abs(oe)),me=.89+.055*ne+.13*$;ie.push(me,me,me*(1+.06*$))}we[4].setAttribute("color",new Ae(ie,3)),H.vertexColors=!0;let ae=Y(we[4],H,(O,oe)=>Math.abs(O)>.52&&oe>.015?2:1,"shirt-body");ae.customDepthMaterial=k;for(let O of[-1,1])d||j(O*(u?.57:.744),u?.773:.014,u?.01:.026,u?.165:.08,u?.161:.076,F,2,"sewn-sleeve-hem",u?.026:.019);let Ue=[];for(let O=0;O<64;O++){let oe=O/64*Math.PI*2;Ue.push([.183*Math.cos(oe),1.234-.034*Math.sin(oe)**2,.132*Math.sin(oe)])}E(Ue,.012,F,1,"ribbed-collar",!0),j(0,.097,.006,.415,.229,F,1,"sewn-shirt-hem",.021);function ke(O,oe,_e=!0){let se=_e?-1/0:1/0;for(let ne of i.children){if(!ne.name.startsWith("pants-")&&ne.name!=="shirt-body")continue;let $=ne.geometry.getAttribute("position"),me=ne.geometry.index.array;for(let Te=0;Te<me.length;Te+=3){let D=me[Te],X=me[Te+1],K=me[Te+2],ye=$.getX(D),Me=$.getY(D),Se=$.getX(X),Ce=$.getY(X),Ee=$.getX(K),Oe=$.getY(K),qe=(Ce-Oe)*(ye-Ee)+(Ee-Se)*(Me-Oe);if(Math.abs(qe)<1e-10)continue;let lt=((Ce-Oe)*(O-Ee)+(Ee-Se)*(oe-Oe))/qe,Xe=((Oe-Me)*(O-Ee)+(ye-Ee)*(oe-Oe))/qe,gt=1-lt-Xe;if(lt<-1e-4||Xe<-1e-4||gt<-1e-4)continue;let ct=$.getZ(D)*lt+$.getZ(X)*Xe+$.getZ(K)*gt;(_e?ct>se:ct<se)&&(se=ct)}}return Number.isFinite(se)?se:_e?.2:-.2}function Le(O,oe,_e,se=!0,ne=.0016){return E(O.map(([$,me])=>[$,me,ke($,me,se)+(se?.0025:-.0065)]),ne,oe,4,_e)}Y(we[5],R,4,"pants-body");for(let O of[-1,1]){h?j(O*.245,-.676,-.02,.183,.174,R,4,"sewn-shorts-hem",.018):j(O*.41,-1.548,-.02,.102,.092,P,4,"sewn-pants-hem",.02),Le([[O*.32,-.035],[O*.36,-.13],[O*.392,-.23]],P,"front-pocket");let oe=[],_e=[],se=[],ne=12,$=12;for(let D=0;D<=$;D++)for(let X=0;X<=ne;X++){let K=X/ne,ye=D/$,Me=O*.24+(K-.5)*.15,Se=-.055-ye*(.155+.022*(1-Math.abs(K-.5)*2)),Ce=ke(Me,Se,!1)-.002-.003*Math.sin(K*Math.PI)*Math.sin(ye*Math.PI);if(oe.push(Me,Se,Ce),_e.push(K,ye),X<ne&&D<$){let Ee=D*(ne+1)+X;se.push(Ee,Ee+1,Ee+ne+1,Ee+1,Ee+ne+2,Ee+ne+1)}}let me=new dt;me.setAttribute("position",new Ae(oe,3)),me.setAttribute("uv",new Ae(_e,2)),me.setIndex(se),Y(me,R,4,"rear-pocket-patch",!1);let Te=[[-.068,0],[.068,0],[.068,-.142],[0,-.163],[-.068,-.142],[-.068,0]].map(([D,X])=>[O*.24+D,-.061+X]);Le(Te,P,"rear-pocket-stitch",!1,.0012)}if(Le([[0,.08],[0,-.06],[.019,-.19]],P,"fly-stitch"),!u&&!d&&!/Knit|Puffer|Hoodie/i.test(e.suit)){let O=/Bomber/i.test(e.suit),oe=O?F:f("#171b1d",.92),_e=f("#303432",.84),se=[],ne=[],$=[],me=8,Te=36;for(let X=0;X<=Te;X++)for(let K=0;K<=me;K++){let ye=.2+X/Te*.96,Me=(K/me-.5)*(O?.031:.15+.055*X/Te);if(se.push(Me,ye,ke(Me,ye,!0)+.006),ne.push(K/me,X/Te),K<me&&X<Te){let Se=X*(me+1)+K;$.push(Se,Se+1,Se+me+1,Se+1,Se+me+2,Se+me+1)}}let D=new dt;D.setAttribute("position",new Ae(se,3)),D.setAttribute("uv",new Ae(ne,2)),D.setIndex($),Y(D,oe,1,"jacket-inner-shirt",!1);for(let X of[-1,1]){let K=[[X*.092,1.16],[X*.11,.95],[X*.105,.6],[X*.075,.2]].map(([Me,Se])=>[Me,Se,ke(Me,Se,!0)+.005]);E(K,.004,F,1,"jacket-front-edge");let ye=[[X*.27,.59],[X*.35,.44]].map(([Me,Se])=>[Me,Se,ke(Me,Se,!0)+.003]);E(ye,.003,F,1,"jacket-pocket-welt")}if(/Blazer|Dinner|Biker/i.test(e.suit)){for(let X of[-1,1]){let K=[[X*.1,1.19],[X*.2,1.02],[X*.105,.77],[X*.067,1.02]],ye=K.flatMap(([Se,Ce])=>[Se,Ce,ke(Se,Ce,!0)+.012]),Me=new dt;Me.setAttribute("position",new Ae(ye,3)),Me.setIndex([0,1,2,0,2,3]),Me.computeVertexNormals(),Y(Me,N,1,"folded-lapel",!1),E(K.map(([Se,Ce])=>[Se,Ce,ke(Se,Ce,!0)+.014]),.0014,F,1,"lapel-stitch")}for(let X of[.48,.31]){let K=new nt(.009,.009,.006,20);K.rotateX(Math.PI/2),K.translate(.1,X,ke(.1,X,!0)+.008),Y(K,Z,1,"jacket-button",!1)}}else{if(["classic","ruby","midnight"].includes(e.suit))for(let X of[-1,1])E([[X*.53,1.04,.16],[X*.6,.8,.15],[X*.65,.56,.14],[X*.7,.28,.12]],.008,ee,2,"racing-sleeve-piping");for(let X=.22;X<1.15;X+=.026){let K=O?0:.08,ye=new st(O?.015:.008,.008,.005);ye.translate(K,X,ke(K,X,!0)+.011),Y(ye,Z,1,"zipper-tooth",!1)}if(O){for(let K of[-1,1]){let ye=[[.16,1.16],[.25,1.1],[.35,1.01],[.42,.91]].map(([Me,Se])=>[K*Me,Se,ke(K*Me,Se,!0)+.004]);E(ye,.0035,F,1,"raglan-seam")}let X=new kt(.155,.023,12,64);X.rotateX(Math.PI/2),X.scale(1.16,1,.88),X.translate(0,1.218,.004),Y(X,F,1,"bomber-collar")}if(["classic","ruby","midnight"].includes(e.suit))for(let X=0;X<3;X++)for(let K=0;K<4;K++){let ye=-.32+K*.033,Me=.92+X*.033,Se=new Kt(.032,.032);Se.translate(ye,Me,ke(ye,Me,!0)+.004),Y(Se,(X+K)%2?oe:ee,1,"club-checker-patch",!1)}}}if(/Hoodie/i.test(e.suit)){let O=new Gt(1,48,32,0,Math.PI*2,0,Math.PI*.68);O.scale(.24,.24,.16),O.rotateX(Math.PI/2),O.translate(0,1.08,-.2);let oe=N.clone();oe.side=zt,o.push(oe),Y(O,oe,1,"folded-hood");for(let _e of[-1,1])E([[_e*.1,1.17,.16],[_e*.09,1.04,.23],[_e*.11,.88,.235]],.0035,ee,1,"hood-drawstring")}if(/Puffer/i.test(e.suit))for(let O=.26;O<1.17;O+=.14){let oe=[];for(let se=0;se<=24;se++){let ne=-.37+se*.74/24;oe.push([ne,O,ke(ne,O,!0)+.004])}let _e=new Ct(new At(oe.map(se=>new w(...se))),32,.004,6,!1);Y(_e,F,1,"quilted-puffer-seam",!1)}if(e.necklace&&e.necklace!=="none"){let O=f(r.item("necklace",e.necklace).color,.26,.88),oe=new At([[-.16,1.24,.04],[-.16,1.14,.2],[-.13,.93,.26],[0,.82,.275],[.13,.93,.26],[.16,1.14,.2],[.16,1.24,.04],[0,1.25,-.145]].map(me=>new w(...me)),!0),_e=[],se=[],ne=[];for(let me=0;me<56;me++){let Te=me/56,D=oe.getPointAt(Te),X=oe.getTangentAt(Te).normalize(),K=new w(D.x,0,D.z).normalize(),ye=new w().crossVectors(K,X).normalize();K.crossVectors(X,ye).normalize();let Me=new ut().makeBasis(X,ye,K),Se=new Pn().setFromRotationMatrix(Me);me%2&&Se.multiply(new Pn().setFromAxisAngle(new w(1,0,0),Math.PI/2));let Ce=/Beads|pearl/.test(e.necklace),Ee=Ce?new Gt(.01,12,8):new kt(.0105,.003,6,12);Ce||Ee.scale(1.2,.8,1),Ee.applyQuaternion(Se),Ee.translate(D.x,D.y,D.z);let Oe=Ee.getAttribute("position"),qe=Ee.getAttribute("normal"),lt=_e.length/3;_e.push(...Oe.array),se.push(...qe.array),ne.push(...Array.from(Ee.index.array,Xe=>Xe+lt)),Ee.dispose()}let $=new dt;if($.setAttribute("position",new Ae(_e,3)),$.setAttribute("normal",new Ae(se,3)),$.setIndex(ne),Y($,O,1,"interlocked-necklace-links"),!["silverChain","goldChain","blackBeads","pearl"].includes(e.necklace)){let me=e.necklace,Te=new qt,D=me==="nicknameBling",X=D?.11:.045,K=D?.032:.055;me==="spadeDiamond"?(Te.moveTo(0,K),Te.bezierCurveTo(-.016,.028,-.069,0,-.041,-.026),Te.quadraticCurveTo(-.016,-.04,0,-.018),Te.quadraticCurveTo(.016,-.04,.041,-.026),Te.bezierCurveTo(.069,0,.016,.028,0,K),Te.lineTo(.016,-K),Te.lineTo(-.016,-K),Te.closePath()):me==="crownPendant"?(Te.moveTo(-X,-K),Te.lineTo(X,-K),Te.lineTo(X,K*.55),Te.lineTo(X*.48,0),Te.lineTo(0,K),Te.lineTo(-X*.48,0),Te.lineTo(-X,K*.55),Te.closePath()):(Te.moveTo(-X,-K),Te.lineTo(X,-K),Te.lineTo(X,K),Te.lineTo(-X,K),Te.closePath());let ye=new jt(Te,{depth:.008,bevelEnabled:!0,bevelSize:.003,bevelThickness:.002,bevelSegments:3});if(ye.translate(0,.755,.279),Y(ye,O,1,"necklace-pendant:"+me),["silverTag","acesPendant","poker21Pendant","nicknameBling"].includes(me)){let Me=document.createElement("canvas");Me.width=512,Me.height=192;let Se=Me.getContext("2d");Se.clearRect(0,0,512,192),Se.fillStyle="#f7e7b5",Se.font="bold 100px Arial",Se.textAlign="center",Se.textBaseline="middle",Se.fillText(me==="nicknameBling"?e.patchText||"POKER21":me==="acesPendant"?"A\u2660 A\u2665":me==="silverTag"?"\u2660":"P21",256,100,480);let Ce=new Xt(Me);Ce.colorSpace=yt,c.push(Ce);let Ee=new Et({map:Ce,transparent:!0,alphaTest:.1,roughness:.32,metalness:.3});o.push(Ee);let Oe=new Kt(X*1.85,K*1.7);Oe.translate(0,.755,.291),Y(Oe,Ee,1,"pendant-engraving:"+me)}}}if(de&&!h){let me=function(Te,D,X){let K=X>0?-1/0:1/0;for(let ye=0;ye<$.length;ye+=3){let Me=$[ye],Se=$[ye+1],Ce=$[ye+2],Ee=ne.getY(Me),Oe=ne.getZ(Me),qe=ne.getY(Se),lt=ne.getZ(Se),Xe=ne.getY(Ce),gt=ne.getZ(Ce),ct=(lt-gt)*(Ee-Xe)+(Xe-qe)*(Oe-gt);if(Math.abs(ct)<1e-10)continue;let vt=((lt-gt)*(Te-Xe)+(Xe-qe)*(D-gt))/ct,Ft=((gt-Oe)*(Te-Xe)+(Ee-Xe)*(D-gt))/ct,Tt=1-vt-Ft;if(vt<-1e-4||Ft<-1e-4||Tt<-1e-4)continue;let on=ne.getX(Me)*vt+ne.getX(Se)*Ft+ne.getX(Ce)*Tt;(X>0?on>K:on<K)&&(K=on)}return Number.isFinite(K)?K:X*.42},O=f("#ffffff",.93);O.vertexColors=!0;let oe=new Je(r.item("pants",e.pants).color),_e=new Je("#e5e1d7"),se=i.children.find(Te=>Te.name==="pants-body"),ne=se.geometry.getAttribute("position"),$=se.geometry.index.array;for(let Te of[-1,1]){let D=[],X=[],K=[];for(let Ce=0;Ce<=64;Ce++)for(let Ee=0;Ee<=6;Ee++){let Oe=Ee/6*2-1,qe=.05-Ce/64*1.58,lt=-.02+Oe*.041,Xe=me(qe,lt,Te)+Te*.0025,gt=Math.abs(Oe)<.5?oe:_e;if(D.push(Xe,qe,lt),X.push(gt.r,gt.g,gt.b),Ce<64&&Ee<6){let ct=Ce*7+Ee;K.push(ct,ct+1,ct+6+1,ct+1,ct+6+2,ct+6+1)}}let Se=new dt;Se.setAttribute("position",new Ae(D,3)),Se.setAttribute("color",new Ae(X,3)),Se.setIndex(K),Se.computeVertexNormals(),O.side=zt,Y(Se,O,4,"club-pants-side-stripe",!1)}}if(/Cargo/i.test(e.pants))for(let O of[-1,1]){let oe=O*.3,_e=-.43,se=ke(oe,_e,!0)+.023,ne=new st(.15,.19,.035);ne.translate(oe,_e,se),Y(ne,R,4,"cargo-thigh-pocket",!1);let $=new st(.17,.045,.015);$.translate(oe,_e+.08,se+.024),Y($,P,4,"cargo-pocket-flap",!1)}if(e.patch&&e.patch!=="none"){let O=new Xt(r.patchCanvas(e));O.colorSpace=yt,c.push(O);let oe=new Et({map:O,roughness:.94,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-1});o.push(oe);let _e=[],se=[],ne=[],$=12,me=6;for(let D=0;D<=me;D++)for(let X=0;X<=$;X++){let K=-.285+X/$*.235,ye=.91-D/me*.088;if(_e.push(K,ye,ke(K,ye,!0)+.004),se.push(X/$,1-D/me),X<$&&D<me){let Me=D*($+1)+X;ne.push(Me,Me+$+1,Me+1,Me+1,Me+$+1,Me+$+2)}}let Te=new dt;Te.setAttribute("position",new Ae(_e,3)),Te.setAttribute("uv",new Ae(se,2)),Te.setIndex(ne),Te.computeVertexNormals(),Y(Te,oe,1,"sewn-word-patch",!1)}if(t&&!d){let se=document.createElement("canvas");se.width=256,se.height=192;let ne=se.getContext("2d");ne.clearRect(0,0,se.width,se.height),ne.fillStyle="#f8db92",ne.strokeStyle="#f8db92",ne.lineWidth=6,ne.font="bold 104px Georgia",ne.textAlign="center",ne.fillText("\u2660",128,126);let $=new Xt(se);$.colorSpace=yt,c.push($);let me=f("#ffffff",.91);me.map=$,me.alphaTest=.45,me.side=zt;let Te=[],D=[],X=[],K=14,ye=10;for(let Ce=0;Ce<=ye;Ce++)for(let Ee=0;Ee<=K;Ee++){let Oe=Ee/K,qe=Ce/ye,lt=(Oe*2-1)*.242,Xe=.975+(.64-.975)*qe;if(Te.push(lt,Xe,ke(lt,Xe,!1)-.039),D.push(1-Oe,1-qe),Ee<K&&Ce<ye){let gt=Ce*(K+1)+Ee;X.push(gt,gt+1,gt+K+1,gt+1,gt+K+2,gt+K+1)}}let Me=new dt;Me.setAttribute("position",new Ae(Te,3)),Me.setAttribute("uv",new Ae(D,2)),Me.setIndex(X),Me.computeVertexNormals();let Se=Y(Me,me,1,"embroidered-city-back",!1);Se.castShadow=Se.receiveShadow=!1}for(let O of[-1,1]){let me=function(X,K,ye){let Me=[],Se=[],Ce=[];for(let qe=0;qe<X.length;qe++){let[lt,Xe,gt,ct]=X[qe];for(let vt=0;vt<=48;vt++){let Ft=vt/48*Math.PI*2;if(Me.push(ne+Xe*Math.cos(Ft),ye==="leather-sneaker"?gt+(ct-gt)*Math.max(0,Math.sin(Ft)):(gt+ct)/2+(ct-gt)/2*Math.sin(Ft),lt),Se.push(vt/48,qe/(X.length-1)),qe<X.length-1&&vt<48){let Tt=qe*49+vt;Ce.push(Tt,Tt+1,Tt+48+1,Tt+1,Tt+48+2,Tt+48+1)}}}for(let qe of[0,X.length-1]){let[lt,,Xe,gt]=X[qe],ct=qe*49,vt=Me.length/3;Me.push(ne,(Xe+gt)/2,lt),Se.push(.5,qe/(X.length-1));for(let Ft=0;Ft<48;Ft++)Ce.push(vt,ct+(qe===0?Ft+1:Ft),ct+(qe===0?Ft:Ft+1))}let Oe=new dt;return Oe.setAttribute("position",new Ae(Me,3)),Oe.setAttribute("uv",new Ae(Se,2)),Oe.setIndex(Ce),Oe.computeVertexNormals(),Y(Oe,K,5,ye,!1)},Te=function(X,K=0){let ye=0;for(;ye<$.length-2&&$[ye+1][0]<X;)ye++;let Me=$[ye],Se=$[ye+1],Ce=Math.max(0,Math.min(1,(X-Me[0])/(Se[0]-Me[0]))),Ee=Me[1]+(Se[1]-Me[1])*Ce,Oe=Me[2]+(Se[2]-Me[2])*Ce,qe=Me[3]+(Se[3]-Me[3])*Ce;return Oe+(qe-Oe)*Math.sqrt(Math.max(0,1-(K/Ee)**2))},oe=/Chelsea|combat|desert|hiking|canvasHigh/i.test(e.shoes),_e=/Oxford|Loafer|Brogue/i.test(e.shoes),se=/Chelsea|Loafer/i.test(e.shoes),ne=O*.41,$=[[-.115,.06,-1.8,-1.61],[-.09,.112,-1.815,-1.54],[-.035,.132,-1.815,-1.53],[.04,.138,-1.815,-1.56],[.115,.145,-1.815,-1.615],[.2,.152,-1.815,-1.665],[.28,.156,-1.815,-1.686],[.36,.149,-1.815,-1.699],[.415,.115,-1.81,-1.72],[.443,.058,-1.8,-1.755],[.448,.004,-1.785,-1.78]];if(n)for(let X of $){let K=an(.25,.445,X[0])+1-an(-.115,-.05,X[0]);X[1]*=1-.18*K}if(oe)for(let X of $)X[0]<.06&&(X[3]+=.19*(1-Math.max(0,X[0])/.12));_e&&(ee.color.set("#302923"),he.color.set("#1b1918")),me($,q,"leather-sneaker"),me([[-.124,.065,-1.848,-1.805],[-.1,.124,-1.853,-1.798],[-.02,.145,-1.855,-1.798],[.16,.158,-1.855,-1.798],[.32,.164,-1.855,-1.798],[.4,.137,-1.85,-1.798],[.445,.078,-1.835,-1.805],[.459,.004,-1.822,-1.817]],ee,"rubber-midsole"),me([[-.122,.065,-1.865,-1.845],[-.09,.124,-1.87,-1.846],[.02,.145,-1.87,-1.846],[.2,.156,-1.87,-1.846],[.34,.158,-1.867,-1.846],[.42,.125,-1.856,-1.841],[.453,.055,-1.837,-1.824],[.458,.003,-1.826,-1.821]],he,"outsole");for(let X of[-1,1]){E([[ne+X*.098,-1.558,-.045],[ne+X*.135,-1.63,.08],[ne+X*.154,-1.735,.275],[ne+X*.125,-1.765,.392]],.003,W,5,"quarter-panel-seam"),E([[ne+X*.093,-1.579,-.04],[ne+X*.131,-1.65,.1],[ne+X*.148,-1.752,.275]],.0013,ee,5,"quarter-stitch");for(let K=0;K<(se?0:6);K++){let ye=.06+K*.042,Me=Te(ye,.06)+.002,Se=new kt(.0055,.0018,6,12);Se.rotateX(-.95),Se.translate(ne+X*.06,Me,ye),Y(Se,W,5,"lace-eyelet",!1)}}for(let X=0;X<(se?0:6);X++){let K=.062+X*.042;E([[ne-.06,Te(K,.06)+.004,K],[ne,Te(K+.009)+.005,K+.009],[ne+.06,Te(K,.06)+.004,K]],.0032,ee,5,"woven-lace"),E([[ne+.06,Te(K+.004,.06)+.005,K+.004],[ne,Te(K+.012)+.006,K+.012],[ne-.06,Te(K+.004,.06)+.005,K+.004]],.0032,ee,5,"woven-lace-cross")}se&&E([[ne-.1,Te(.14,.1)+.006,.14],[ne,Te(.14)+.009,.14],[ne+.1,Te(.14,.1)+.006,.14]],.008,W,5,"slip-on-vamp-band"),E([[ne-.108,-1.777,.29],[ne-.12,-1.762,.36],[ne,-1.749,.421],[ne+.12,-1.762,.36],[ne+.108,-1.777,.29]],.0018,ee,5,"toe-stitch");let D=new st(.065,.1,.018);D.translate(ne,-1.6,-.107),Y(D,W,5,"heel-pull-tab",!1);for(let X=0;X<12;X++)for(let K of[-1,1])E([[ne+K*.15,-1.827,.02+X*.027],[ne+K*.15,-1.842,.02+X*.027]],.0013,he,5,"sole-groove")}function Qe(O,oe,_e,se,ne=.024){let $=O.geometry.getAttribute("position"),me=O.geometry.getAttribute("normal"),Te=[],D=[],X=[];for(let Me=0;Me<oe;Me++){let Se=Math.floor(Ri(Me+_e*521)*$.count),Ce=new w().fromBufferAttribute($,Se),Ee=new w().fromBufferAttribute(me,Se);if(se&&!se(Ce,Ee))continue;let Oe=new w(.08*Math.sin(Me*2.1),-1,.1*Math.cos(Me*1.3));Oe.addScaledVector(Ee,-Oe.dot(Ee)).normalize();let qe=new w().crossVectors(Ee,Oe).normalize(),lt=ne*(.65+Ri(Me*2.7)*.75),Xe=35e-5+Ri(Me*3.1)*4e-4,gt=Te.length/3,ct=Ce.y<1.53&&_e===6?Ri(Me*2.2)>.5:!1,vt=new Je(ct?"#5d554b":"#362b23").multiplyScalar(.75+Ri(Me*8.7)*.35);for(let Ft=0;Ft<4;Ft++){let Tt=Ft/3,on=Ce.clone().addScaledVector(Ee,.001+lt*.3*Math.sin(Tt*Math.PI/2)).addScaledVector(Oe,lt*Tt);for(let un of[-1,1]){let Xn=on.clone().addScaledVector(qe,un*Xe*(1-Tt*.92));Te.push(Xn.x,Xn.y,Xn.z),D.push(vt.r,vt.g,vt.b)}if(Ft<3){let un=gt+Ft*2;X.push(un,un+1,un+2,un+1,un+3,un+2)}}}if(!Te.length)return;let K=new dt;K.setAttribute("position",new Ae(Te,3)),K.setAttribute("color",new Ae(D,3)),K.setIndex(X),K.computeVertexNormals();let ye=Y(K,Ne,_e,"individual-fur-strands",!1);ye.castShadow=!1}if(v){let O=i.children.find(oe=>oe.name==="sculpt-cranium");Qe(O,3800,6,(oe,_e)=>!(oe.z>.12&&oe.y>1.33&&oe.y<1.78&&Math.abs(oe.x)<.235)&&(!e.hair||e.hair==="hairNatural"||oe.y<1.76),.027)}let mt=i.children.filter(O=>O.name.startsWith("fur-arm-")||O.name.startsWith("fur-leg-"));for(let O of mt){let oe=O.name.startsWith("fur-arm");Qe(O,1800,oe?2:4,_e=>oe?_e.y<(d?1.1:u?.8:.015):h&&_e.y<-.68,.021)}if(u||d){let O={...e,hair:"hairNatural",glasses:"none",watch:"none",ring:"none",necklace:"none",body:"bodyNormal",helmet:"none",hat:"none",patch:"none"};await r.loadWardrobe(O);let oe=new Image;oe.src="./assets/player-hall/standing-monkey-v1.webp",await oe.decode();let _e=r.renderCharacter(oe,O),se=document.createElement("canvas");se.width=1024,se.height=1536;let ne=se.getContext("2d",{willReadFrequently:!0});ne.drawImage(_e,0,1536-_e.height);let $=ne.getImageData(0,0,1024,1536);for(let Ee=0;Ee<1536;Ee++)for(let Oe=0;Oe<1024;Oe++){let qe=(Ee*1024+Oe)*4,lt=$.data[qe]/255,Xe=$.data[qe+1]/255,gt=$.data[qe+2]/255,ct=(lt+Xe+gt)/3,vt=Math.max(an(.23,.5,ct),an(.15,.3,lt)*an(.02,.12,lt-Xe));$.data[qe+3]*=Oe>340&&Oe<684&&Ee>315&&Ee<663?vt:0}ne.putImageData($,0,0);let me=new Xt(se);me.colorSpace=yt,me.anisotropy=4,c.push(me);let Te=new Et({map:me,transparent:!0,alphaTest:.03,depthWrite:!1,roughness:.96,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-1});o.push(Te);let D=i.children.find(Ee=>Ee.name==="shirt-body"),X=D.geometry.clone(),K=X.getAttribute("position"),ye=X.getAttribute("normal"),Me=[],Se=[];for(let Ee=0;Ee<K.count;Ee++)Me.push(.5+K.getX(Ee)/2.55,.5+K.getY(Ee)/3.825),K.setXYZ(Ee,K.getX(Ee)+ye.getX(Ee)*.001,K.getY(Ee)+ye.getY(Ee)*.001,K.getZ(Ee)+ye.getZ(Ee)*.001);let Ce=X.index.array;for(let Ee=0;Ee<Ce.length;Ee+=3)Ce.slice(Ee,Ee+3).every(Oe=>K.getZ(Oe)>.03)&&Se.push(...Ce.slice(Ee,Ee+3));X.setAttribute("uv",new Ae(Me,2)),X.setIndex(Se),Y(X,Te,1,"screen-printed-shirt",!1)}if(p){for(let D of[...i.children])D.name.startsWith("ear-")&&D.removeFromParent();let O=f(r.item("helmet",e.helmet).color,.25,.45,!0);O.clearcoat=.7,O.clearcoatRoughness=.16;let oe=f("#152731",.1,.55,!0);oe.clearcoat=1,oe.transparent=!0,oe.opacity=.91,oe.side=zt,Y(we[6],O,6,"helmet-shell",!1),E([[-.28,1.43,.16],[-.2,1.39,.3],[0,1.36,.36],[.2,1.39,.3],[.28,1.43,.16]],.03,O,6,"helmet-chin-bar");let _e=[],se=[],ne=[],$=48,me=20;for(let D=0;D<=me;D++)for(let X=0;X<=$;X++){let K=(X/$-.5)*1.9,ye=(D/me-.5)*2.4,Me=new w(.35*Math.sin(K),1.665+.26*Math.sin(ye),.2+.19*Math.cos(K)*Math.cos(ye));if(e.visor==="open"&&Me.sub(new w(0,1.84,.13)).applyAxisAngle(new w(1,0,0),-1.1).add(new w(0,1.84,.13)),_e.push(Me.x,Me.y,Me.z),se.push(X/$,D/me),X<$&&D<me){let Se=D*($+1)+X;ne.push(Se,Se+1,Se+$+1,Se+1,Se+$+2,Se+$+1)}}let Te=new dt;Te.setAttribute("position",new Ae(_e,3)),Te.setAttribute("uv",new Ae(se,2)),Te.setIndex(ne),Te.computeVertexNormals(),Y(Te,oe,6,"hinged-helmet-visor",!1);for(let D of[-1,1]){let X=new nt(.027,.027,.012,32);X.rotateZ(Math.PI/2),X.translate(D*.327,1.73,.035),Y(X,Z,6,"visor-hinge",!1);for(let K=0;K<4;K++)re(M,[D*.322,1.48+K*.022,-.02],[.007,.006,.036],6,"helmet-vent")}E([[0,1.9,-.2],[0,2.007,-.05],[0,1.995,.15],[0,1.91,.245]],.015,Z,6,"helmet-racing-stripe")}if(n&&v)for(let O of i.children){let oe=O.geometry?.getAttribute("position"),_e=O.geometry?.getAttribute("surface");if(!oe||!_e)continue;let se=O.name.startsWith("ear-"),ne=!1;for(let $=0;$<oe.count;$++){let me=_e.getX($);if(me!==6&&me!==10)continue;let Te=oe.getX($),D=oe.getY($),X=oe.getZ($);if(se)Te=Math.sign(Te)*(.254+(Math.abs(Te)-.295)*.68),D=1.616+(D-1.674)*.75+(Math.abs(Te)-.254)*.24,X=.032+(X-.069)*.75;else{let K=1-an(.012,.176,X),ye=an(1.61,1.91,D),Me=1-an(1.34,1.58,D);Te*=1-K*(.105*ye+.038*Me),D-=K*(.033*ye+.018*Me),X*=1-.055*K*ye}oe.setXYZ($,Te,D,X),ne=!0}ne&&(oe.needsUpdate=!0,O.geometry.computeVertexNormals(),O.geometry.computeBoundingSphere())}let _t=Qp(s,e,r),Lt=nf(s,{...e,sculptHairOffset:.025,sculptHairDepth:-.075,sculptHairTexture:Ve}),Rt=rf(s,{...e,helmet:v?"none":e.helmet,sculptEyewearDepth:-.025},r),Mt=e.watch&&e.watch!=="none"?sf(e.watch,r.item("watch",e.watch).color):null;Mt&&(i.add(Mt.group),s.attach(Mt.group,"rightWrist"));let Ze=e.ring&&e.ring!=="none"?af(r.item("ring",e.ring).color,e.ring):null;return Ze&&(i.add(Ze.group),s.attach(Ze.group,"rightHand")),n&&!p&&s.bones.head.scale.set(.78,.81,.8),s.setRelaxedPose(!0),{root:i,rig:s,geometries:a,materials:o,textures:c,dispose(){_t.dispose(),Lt.dispose(),Rt.dispose(),Mt?.dispose(),Ze?.dispose(),a.forEach(O=>O.dispose()),o.forEach(O=>O.dispose()),c.forEach(O=>O.dispose()),s.dispose()}}}async function lf(r,e,t={}){let n=await of(window.PokerGarage,e),{root:i,rig:s}=n,a=new kn;a.add(i);{a.add(new oi("#fff0d4","#283849",2.1));let Z=new Hn("#fff0dc",3.5);Z.position.set(-2,4,5),a.add(Z);let de=new Hn("#9cc3ed",1.2);de.position.set(3,1,-2),a.add(de)}let o=new yi({alpha:!0,antialias:!0});o.setPixelRatio(Math.min(devicePixelRatio,2)),o.outputColorSpace=yt,o.toneMapping=mi,o.toneMappingExposure=1.05;let c=null;if(o.shadowMap){o.shadowMap.enabled=!0,o.shadowMap.type=Xs;let Z=a.children.find(we=>we.isDirectionalLight);Z.castShadow=!0,Z.shadow.mapSize.set(1024,1024),Z.shadow.normalBias=.012,Z.shadow.bias=-15e-5,Z.shadow.camera.left=-2,Z.shadow.camera.right=2,Z.shadow.camera.top=2.2,Z.shadow.camera.bottom=-2.2;let de=new rt(new Kt(8,8),new $r({opacity:.2}));de.rotation.x=-Math.PI/2,de.position.y=-1.875,de.receiveShadow=!0,a.add(de),n.geometries.push(de.geometry),n.materials.push(de.material);let Ne=new kn;Ne.background=new Je("#333842");for(let[we,Ve,Re,Fe,Pe,Y]of[[0,4,0,5,.1,3],[-3,2,2,.1,3,2],[3,1,-2,.1,2,3]]){let re=new rt(new st(Fe,Pe,Y),new yn({color:"#ffffff"}));re.position.set(we,Ve,Re),Ne.add(re)}let Ge=new Lr(o);c=Ge.fromScene(Ne,.05),a.environment=c.texture,a.environmentIntensity=.55,Ge.dispose(),Ne.traverse(we=>{we.geometry?.dispose(),we.material?.dispose()})}r.append(o.domElement),o.domElement.setAttribute("role","img"),o.domElement.setAttribute("aria-label","\u041E\u0431\u044A\u0451\u043C\u043D\u044B\u0439 \u041F\u043E\u043A\u0435\u0440\u043C\u0430\u043D\u043A\u0438: \u0432\u0440\u0430\u0449\u0430\u0439\u0442\u0435 \u043F\u0435\u0440\u0435\u0442\u0430\u0441\u043A\u0438\u0432\u0430\u043D\u0438\u0435\u043C");let l=new sn(30,1,.1,30);l.position.set(0,0,9);let h=t.yaw||0,u=t.pitch||0,d=null,p,v=!1,g=!1,f=0,m=window.matchMedia?.("(prefers-reduced-motion: reduce)"),y="full",_=t.focusOrbit||null,x=2.05,M=0,b=0;function I(Z){Z=["watch","ring"].includes(Z)?Z:"full",Z!==y&&(Z!=="full"?(_=_||{yaw:h,pitch:u},t.focusOrbit=_,h=0,u=0):_&&(h=_.yaw,u=_.pitch,_=null,delete t.focusOrbit),t.yaw=h,t.pitch=u,y=Z,r.dataset.focus=y)}function B(Z){let de=r.clientWidth/Math.max(1,r.clientHeight),Ne=y!=="full",Ge=y==="ring",we=Ne?Math.max(Ge?.25:.4,(Ge?.18:.3)/de):Math.max(2.4,1.17/de),Ve=Ne?.76*Math.cos(h)+.1*Math.sin(h):0,Re=Ne?(Ge?-.27:.04)*Math.cos(u)-(.1*Math.cos(h)-.76*Math.sin(h))*Math.sin(u):-.22,Fe=1-Math.exp(-Z*12);x+=(we-x)*Fe,M+=(Ve-M)*Fe,b+=(Re-b)*Fe,l.aspect=de;let Pe=x/Math.tan(l.fov*Math.PI/360);l.position.set(M,b+x*.16,Pe),l.lookAt(M,b,0),l.updateProjectionMatrix()}let N=()=>{!r.clientWidth||!r.clientHeight||(B(1),o.setSize(r.clientWidth,r.clientHeight,!1))},F=new ResizeObserver(N);F.observe(r),N();let R=Z=>{g=!1,d={id:Z.pointerId,x:Z.clientX,y:Z.clientY},r.setPointerCapture(Z.pointerId),Z.preventDefault()},P=Z=>{!d||d.id!==Z.pointerId||(h+=(Z.clientX-d.x)*.012,u=Math.max(-.35,Math.min(.35,u+(Z.clientY-d.y)*.006)),d.x=Z.clientX,d.y=Z.clientY)},q=()=>{d=null},W=Z=>{["ArrowLeft","ArrowRight"].includes(Z.key)&&(h+=Z.key==="ArrowLeft"?-.15:.15,Z.preventDefault())};r.addEventListener("pointerdown",R),r.addEventListener("pointermove",P),r.addEventListener("pointerup",q),r.addEventListener("pointercancel",q),r.addEventListener("keydown",W);function ee(Z=0){if(v)return;if(!r.isConnected){he();return}g&&!d&&f&&(h+=Math.min(.05,(Z-f)/1e3)*.35);let de=!m?.matches&&!d&&y==="full"?1:0,Ne=f?Math.min(.05,(Z-f)/1e3):.016;s.update(Z/1e3,de,Ne),B(Ne),f=Z,i.rotation.set(u,h,0),t.yaw=h,t.pitch=u,r.dataset.yaw=String(h),o.render(a,l),t.snapshotOnly||(p=requestAnimationFrame(ee))}return ee(),{state:t,setFocus:I,snapshot(){B(1),i.rotation.set(u,h,0),o.render(a,l);let Z=document.createElement("canvas");return Z.width=o.domElement.width,Z.height=o.domElement.height,Z.getContext("2d").drawImage(o.domElement,0,0),Z},setYaw(Z){h=Z,t.snapshotOnly&&(B(1),ee())},setAutoRotate(Z){g=!!Z},dispose:he};function he(){if(!v){v=!0,cancelAnimationFrame(p),F.disconnect();for(let[Z,de]of[["pointerdown",R],["pointermove",P],["pointerup",q],["pointercancel",q],["keydown",W]])r.removeEventListener(Z,de);n.dispose(),c?.dispose(),o.dispose(),o.forceContextLoss(),o.domElement.remove()}}}window.pokerCreateCharacter3D=function(r,e,t={}){let n=window.PokerGarage,i=new kn,s=new He;i.add(s);let a=new yi({alpha:!0,antialias:!0});a.setPixelRatio(Math.min(devicePixelRatio,2)),a.outputColorSpace=yt,a.toneMapping=mi,r.append(a.domElement),a.domElement.setAttribute("role","img"),a.domElement.setAttribute("aria-label","3D-\u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436: \u043F\u043E\u0442\u044F\u043D\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C");let o=new sn(34,1,.1,40);i.add(new oi("#dcecff","#50402b",2));for(let[Y,re,E,C]of[[3,6,5,4],[-3,3,-3,3]]){let j=new Hn("#fff0dd",C);j.position.set(Y,re,E),i.add(j)}let c=document.createElement("canvas");c.width=c.height=128;let l=c.getContext("2d");l.fillStyle="#999999",l.fillRect(0,0,128,128);for(let Y=0;Y<128;Y+=2)l.fillStyle=Y%4?"#808080":"#b0b0b0",l.fillRect(0,Y,128,1);for(let Y=0;Y<128;Y+=3)l.fillStyle="#888888",l.fillRect(Y,0,1,128);let h=new Xt(c);h.wrapS=h.wrapT=Mn,h.repeat.set(8,8);let u=(Y,re=0,E=.7)=>new Et({color:Y,metalness:re,roughness:E}),d=u("#32251d"),p=u("#96715a"),v=u("#11161b"),g=u("#e0dfd4"),f=u("#d9ac4c",.8,.25),m=u("#a22c3b"),y=u("#171b20"),_=u("#171b20"),x=u("#826222",.9,.18);for(let Y of[m,y,v])Y.bumpMap=h,Y.bumpScale=.012;function M(Y,re,E,C,j,V,S,L=s){let H=new rt(new Gt(1,40,28),Y);return H.position.set(re,E,C),H.scale.set(j,V,S),L.add(H),H}function b(Y,re,E,C,j=C){let V=new w(...re),S=new w(...E),L=S.clone().sub(V),H=new rt(C>.1?new zs((C+j)/2,Math.max(.01,L.length()-(C+j)),10,32):new nt(j,C,L.length(),16),Y);return H.position.copy(V.add(S).multiplyScalar(.5)),H.quaternion.setFromUnitVectors(new w(0,1,0),L.normalize()),s.add(H),H}M(y,0,1.64,0,.47,.36,.26),M(m,0,2.32,0,.59,.65,.32),M(v,0,2.35,.29,.27,.49,.055);for(let Y of[-1,1]){b(y,[Y*.27,1.67,0],[Y*.29,.92,.015],.23,.25),M(y,Y*.29,.92,.015,.23,.24,.24),b(y,[Y*.29,.94,.015],[Y*.32,.28,0],.16,.22),b(g,[Y*.45,1.55,.03],[Y*.48,.36,.03],.025,.032),M(_,Y*.32,.18,.15,.22,.19,.39),M(g,Y*.32,.075,.15,.235,.065,.4),M(g,Y*.32,.27,.12,.135,.08,.2);for(let re=0;re<5;re++)b(g,[Y*.32-.1,.29,.08+re*.04],[Y*.32+.1,.29,.08+re*.04],.009);M(m,Y*.55,2.63,0,.26,.27,.29),b(m,[Y*.57,2.63,0],[Y*.76,2.12,.02],.19,.23),M(m,Y*.76,2.12,.02,.19,.2,.2),b(m,[Y*.76,2.12,.02],[Y*.88,1.65,.08],.13,.18),b(g,[Y*.71,2.6,.15],[Y*.99,1.72,.15],.035),M(v,Y*.88,1.67,.08,.145,.09,.15),M(d,Y*.89,1.48,.1,.16,.22,.12);for(let re=0;re<4;re++)M(p,Y*(.79+re*.065),1.36,.15,.035,.13,.045);M(p,Y*.75,1.48,.2,.06,.12,.06)}M(d,0,3.04,0,.25,.27,.24),M(d,0,3.39,0,.36,.43,.31);for(let Y of[-1,1])M(p,Y*.36,3.4,.01,.12,.17,.09),M(d,Y*.36,3.4,.065,.065,.1,.035),M(p,Y*.15,3.43,.258,.15,.12,.075),M(v,Y*.14,3.44,.32,.045,.035,.02),M(g,Y*.13,3.45,.335,.009,.01,.006),M(d,Y*.15,3.53,.28,.18,.05,.07);M(p,0,3.23,.27,.26,.18,.13),M(p,0,3.34,.34,.14,.08,.08),M(v,0,3.17,.375,.17,.017,.018),M(p,0,3.13,.36,.17,.035,.025);let I=new He;s.add(I),M(v,0,3.51,-.02,.41,.42,.35,I),M(f,0,3.64,.015,.07,.3,.36,I);for(let Y of[-1,1])M(v,Y*.32,3.29,.015,.1,.31,.24,I),M(f,Y*.39,3.43,.07,.025,.05,.05,I);let B=M(x,0,3.44,.27,.38,.19,.14,I);for(let Y of[-1,1])b(v,[Y*.28,2.88,.25],[Y*.1,2.58,.33],.035),b(v,[Y*.3,2.28,.3],[Y*.39,2.09,.26],.018);for(let Y=0;Y<6;Y++)M(f,0,2.03+Y*.14,.35,.015,.015,.01);let N=document.createElement("canvas");N.width=512,N.height=256;let F=N.getContext("2d"),R=new Xt(N);R.colorSpace=yt;let P=new rt(new Kt(.28,.12),new Et({map:R,roughness:.9}));P.position.set(-.27,2.46,.317),s.add(P);let q=new He;for(let Y=0;Y<3;Y++)for(let re=0;re<5;re++){let E=new rt(new Kt(.048,.048),(re+Y)%2?v:g);E.position.set(-.36+re*.048,2.62+Y*.048,.318),q.add(E)}s.add(q);function W(Y){m.color.set(n.item("suit",Y.suit).color),y.color.set(n.item("pants",Y.pants).color),_.color.set(n.item("shoes",Y.shoes).color),I.visible=Y.helmet!=="none",B.position.y=Y.visor==="open"?3.71:3.44,B.rotation.x=Y.visor==="open"?-.8:0,P.visible=Y.patch!=="none",F.fillStyle="#22282b",F.fillRect(0,0,512,256),F.strokeStyle="#c9af74",F.lineWidth=12,F.strokeRect(8,8,496,240),F.fillStyle="#eee0b5",F.font="bold 72px Arial",F.textAlign="center",F.fillText(Y.patch==="name"?Y.patchText||"\u0412\u0410\u0428\u041D\u0418\u041A":Y.patch==="sevenTwo"?"7\u2660 2\u2665":"A\u2660 A\u2665",256,150,460),R.needsUpdate=!0}W(e),t.yaw??=0,t.pitch??=.07;let ee=null,he,Z=!1;function de(){let Y=r.clientWidth,re=r.clientHeight;!Y||!re||(a.setSize(Y,re,!1),o.aspect=Y/re,o.updateProjectionMatrix())}let Ne=new ResizeObserver(de);Ne.observe(r),de();let Ge=Y=>{ee={id:Y.pointerId,x:Y.clientX,y:Y.clientY},r.setPointerCapture(Y.pointerId),Y.preventDefault()},we=Y=>{!ee||ee.id!==Y.pointerId||(t.yaw-=(Y.clientX-ee.x)*.012,t.pitch=Math.max(-.3,Math.min(.5,t.pitch+(Y.clientY-ee.y)*.006)),ee.x=Y.clientX,ee.y=Y.clientY)},Ve=()=>{ee=null},Re=Y=>{(Y.key==="ArrowLeft"||Y.key==="ArrowRight")&&(t.yaw+=Y.key==="ArrowLeft"?.15:-.15,Y.preventDefault())};r.addEventListener("pointerdown",Ge),r.addEventListener("pointermove",we),r.addEventListener("pointerup",Ve),r.addEventListener("pointercancel",Ve),r.addEventListener("keydown",Re);function Fe(){if(Z)return;Z=!0,cancelAnimationFrame(he),Ne.disconnect();for(let[re,E]of[["pointerdown",Ge],["pointermove",we],["pointerup",Ve],["pointercancel",Ve],["keydown",Re]])r.removeEventListener(re,E);let Y=new Set;i.traverse(re=>{re.geometry?.dispose(),re.material&&Y.add(re.material)});for(let re of Y)re.dispose();R.dispose(),h.dispose(),a.dispose(),a.domElement.remove()}function Pe(){if(Z)return;if(!r.isConnected||r.closest("dialog")&&!r.closest("dialog").open){Fe();return}let Y=Math.max(7.3,2.6/o.aspect);o.position.set(Math.sin(t.yaw)*Math.cos(t.pitch)*Y,1.95+Math.sin(t.pitch)*Y,Math.cos(t.yaw)*Math.cos(t.pitch)*Y),o.lookAt(0,1.95,0),a.render(i,o),r.dataset.yaw=String(t.yaw),he=requestAnimationFrame(Pe)}return Pe(),{update:W,dispose:Fe,state:t}};function mu(r){let e=new He;e.name="sport-brakes-"+r;let t=r==="stock",n=r==="ceramic",i=(N,F,R)=>new Jt({color:N,metalness:F,roughness:R,clearcoat:.3,clearcoatRoughness:.2}),s=i("#c1cad0",.88,.3),a=i("#202831",.65,.44),o=i(n?"#62676b":"#aab4bd",n?.3:.85,n?.7:.32),c=i(t?"#56616c":r==="red"?"#cf192c":r==="gold"?"#d6a43c":"#dfc550",.5,.29),l=(N,F,R=0,P=0,q=0)=>{let W=new rt(N,F);return W.position.set(R,P,q),W.castShadow=W.receiveShadow=!0,e.add(W),W},h=(N,F,R,P=!0)=>{let q=new Vn;return q.absarc(F,R,N,0,Math.PI*2,P),q},u=t?.395:.437,d=new qt;if(d.absarc(0,0,u,0,Math.PI*2,!1),d.holes.push(h(.181,0,0)),!t)for(let N=0;N<24;N++)for(let[F,R]of[[.28,0],[.36,.045]]){let P=N*Math.PI/12+R;d.holes.push(h(n?.009:.011,Math.cos(P)*F,Math.sin(P)*F))}for(let N of[0,.033])l(new jt(d,{depth:.008,bevelEnabled:!1,curveSegments:t?64:12}),o,0,0,N);let p=new st(.22,.014,.025),v=new Yr(p,a,32),g=new ut;for(let N=0;N<32;N++){let F=N*Math.PI/16;g.compose(new w(Math.cos(F)*.31,Math.sin(F)*.31,.021),new Pn().setFromAxisAngle(new w(0,0,1),F+.18),new w(1,1,1)),v.setMatrixAt(N,g)}e.add(v);let f=l(new nt(.184,.16,.045,48),a,0,0,.018);f.rotation.x=Math.PI/2;let m=l(new nt(.095,.11,.055,32),s,0,0,.035);m.rotation.x=Math.PI/2;for(let N=0;N<10;N++){let F=N*Math.PI/5,R=l(new nt(.017,.017,.015,12),s,Math.cos(F)*.18,Math.sin(F)*.18,.05);R.rotation.x=Math.PI/2;let P=l(new nt(.009,.009,.018,6),a,Math.cos(F)*.18,Math.sin(F)*.18,.058);P.rotation.x=Math.PI/2}for(let N of[.235,.26,.31,.335,.39,.414])if(N<u){let F=l(new kt(N,.0012,3,96),a,0,0,.042);F.castShadow=!1}if(!t)for(let N=0;N<8;N++){let F=N*Math.PI/4,R=[.25,.29,.34,.395].map((q,W)=>new w(Math.cos(F+W*.075)*q,Math.sin(F+W*.075)*q,.043)),P=l(new Ct(new At(R),12,.0024,3,!1),a);P.castShadow=!1}let y=new qt;y.moveTo(-.08,-.2),y.quadraticCurveTo(-.13,-.15,-.115,-.06),y.lineTo(-.115,.1),y.quadraticCurveTo(-.12,.19,-.05,.215),y.lineTo(.055,.19),y.quadraticCurveTo(.11,.14,.105,.06),y.lineTo(.105,-.1),y.quadraticCurveTo(.1,-.19,.04,-.21),y.closePath();let _=l(new jt(y,{depth:.065,bevelEnabled:!0,bevelSize:.013,bevelThickness:.012,bevelSegments:3,curveSegments:16}),c,.323,.005,.011);t&&_.scale.set(.8,.8,.8),l(new st(.09,.31,.032),a,.27,0,.005);for(let N of[-.125,0,.125]){let F=l(new nt(.055,.055,.028,24),c,.354,N,.07);F.rotation.x=Math.PI/2}for(let N of[-.155,.155]){let F=l(new nt(.014,.014,.025,6),s,.325,N,.094);F.rotation.x=Math.PI/2}let x=document.createElement("canvas");x.width=128,x.height=384;let M=x.getContext("2d");M.fillStyle="#f5f0df",M.translate(64,192),M.rotate(-Math.PI/2),M.textAlign="center",M.font="italic bold 60px Arial",M.fillText(t?"P21":"P21 SPORT",0,20);let b=new Xt(x);b.colorSpace=yt;let I=l(new Kt(.075,.24),new yn({map:b,transparent:!0,depthWrite:!1}),.329,0,.1);I.castShadow=!1;let B=l(new nt(.012,.014,.047,6),s,.36,.217,.042);return B.rotation.z=.2,e}var fu;function cf(r,e){if(!r.isConnected)return;if(!fu){let a=new yi({alpha:!0,antialias:!0,preserveDrawingBuffer:!0,powerPreference:"low-power"});a.setSize(512,512),a.setPixelRatio(1),a.outputColorSpace=yt,a.toneMapping=mi,a.toneMappingExposure=1.15;let o=new kn;o.add(new oi("#eaf1ff","#342a22",2));for(let[l,h,u,d]of[[2,3,4,4],[-3,0,2,2]]){let p=new Hn("#ffffff",d);p.position.set(l,h,u),o.add(p)}let c=new sn(30,1,.1,10);c.position.set(.65,.35,2.1),c.lookAt(.025,0,0),fu={renderer:a,scene:o,camera:c,models:{}}}let{renderer:t,scene:n,camera:i,models:s}=fu;s[e]||(s[e]=mu(e),n.add(s[e]));for(let[a,o]of Object.entries(s))o.visible=a===e;t.render(n,i),r.width=r.height=512,r.getContext("2d").drawImage(t.domElement,0,0)}function hf(r,e=null){let t=new He;t.name="tyre-"+r;let n=new Et({color:"#1a1b1e",roughness:.69,bumpMap:e,bumpScale:.008}),i=new Et({color:"#050708",roughness:.96}),s=new Et({color:r==="soft"?"#e63e3b":r==="medium"?"#ecc84e":r==="wet"?"#528edd":"#e8e8dc",roughness:.6}),a=(h,u)=>{let d=new rt(h,u);return d.castShadow=d.receiveShadow=!0,t.add(d),d},o=a(new or([new be(.56,-.19),new be(.63,-.25),new be(.72,-.23),new be(.79,-.15),new be(.8,-.1),new be(.8,.1),new be(.79,.15),new be(.72,.23),new be(.63,.25),new be(.56,.19)],96),n);if(o.rotation.x=Math.PI/2,r!=="semi")for(let h of[-1,1]){let u=a(new kt(.69,.009,8,80),s);u.position.z=h*.247;for(let d=0;d<16;d++){let p=d*Math.PI/8,v=a(new st(.018,.036,.006),s);v.position.set(Math.sin(p)*.71,Math.cos(p)*.71,h*.246),v.rotation.z=-p}}let c=r==="wet",l=r==="semi";if(c||l){let h=c?34:14;for(let u=0;u<h;u++)for(let d of[-1,1]){let p=u*2*Math.PI/h+(d<0?Math.PI/h*.45:0),v=Array.from({length:23},(f,m)=>{let y=m/22,_=d*((l?.035:.012)+y*(l?.175:.198)),x=.8-.045*(Math.abs(_)/.2)**3,M=p+(l?.25:.19)*(1-y)*(1-y);return new w(Math.sin(M)*x,Math.cos(M)*x,_)}),g=a(new Ct(new At(v),28,c?.008:.009,6,!1),i);g.name="tread-shoulder-groove"}if(c)for(let u of[-.14,-.045,.045,.14]){let d=a(new kt(.798,.007,8,96),i);d.position.z=u,d.name="tread-water-channel"}}return t}function uf(r,e=1.1){let t={value:0};function n(i){i.uniforms.formulaBodyMode=t,i.vertexShader=`attribute float chassisX;varying float vChassisX;
`+i.vertexShader,i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vChassisX=chassisX;`),i.fragmentShader=`uniform float formulaBodyMode;varying float vChassisX;
`+i.fragmentShader,i.fragmentShader=i.fragmentShader.replace("void main() {",`void main() {
if(formulaBodyMode>.5&&vChassisX>`+e.toFixed(3)+")discard;")}for(let i of r){if(!i.geometry||!i.material)continue;i.updateMatrix();let s=i.geometry.getAttribute("position"),a=[],o=new w;for(let u=0;u<s.count;u++)o.fromBufferAttribute(s,u).applyMatrix4(i.matrix),a.push(o.x);i.geometry.setAttribute("chassisX",new Ae(a,1));let c=i.material,l=c.clone();for(let u of["color","emissive"])c[u]&&(l[u]=c[u]);l.onBeforeCompile=n,l.customProgramCacheKey=()=>"formula-body-transition-v1",i.material=l,i.onBeforeRender=()=>{for(let u of["map","bumpMap","normalMap","roughness","metalness","emissiveIntensity"])l[u]!==c[u]&&(l[u]=c[u],(u.endsWith("Map")||u==="map")&&(l.needsUpdate=!0))};let h=new Ar({depthPacking:$s});h.onBeforeCompile=n,h.customProgramCacheKey=()=>"formula-body-transition-depth-v1",i.customDepthMaterial=h}return{set(i){t.value=i?1:0}}}function df(r,e){let{paint:t,carbon:n,metal:i,accent:s}=e,a=r!=="formula",o=r==="formulaElite",c=new He;c.name="front-wing-"+r;let l=o?3.56:a?3.32:3.1,h=a?4:2,u=(M,b,I)=>{let B=new rt(M,b);return B.name=I,B.castShadow=B.receiveShadow=!0,c.add(B),B};for(let M=0;M<h;M++){let b=[],I=[];for(let R=0;R<=72;R++){let P=R/72*2-1,q=P*l/2,W=(M?a?.36:.46:.76)*(1-.22*P*P),ee=(M?2.86+M*.055:3.02)-.13*P*P,he=.43+M*.095+.1*Math.pow(Math.abs(P),3);for(let Z=0;Z<=28;Z++){let de=Z/28*Math.PI*2,Ne=Math.cos(de);b.push(ee+Ne*W/2,he+.035*(1-Ne*Ne)+Math.sin(de)*(M?.024:.035),q)}if(R<72)for(let Z=0;Z<28;Z++){let de=R*29+Z,Ne=de+28+1;I.push(de,de+1,Ne,de+1,Ne+1,Ne)}}let F=new dt;F.setAttribute("position",new Ae(b,3)),F.setIndex(I),F.computeVertexNormals(),u(F,M===0?n:t,"wing-element-"+M)}let d=[[1.06,1.04,1.22,.31],[1.3,1.04,.89,.28],[1.65,1.02,.43,.22],[2.02,1,.27,.17],[2.39,.97,a?.22:.19,.13],[2.7,.93,a?.18:.15,.1],[2.94,.9,a?.15:.12,.08],[3.06,.89,a?.12:.09,.055]],p=[0,1,2,3].map(M=>new At(d.map((b,I)=>new w(b[M],I,0)),!1,"catmullrom",.35)),v=[],g=[],f=96,m=48;for(let M=0;M<=f;M++){let b=M/f,[I,B,N,F]=p.map(R=>R.getPoint(b).x);for(let R=0;R<=m;R++){let P=R/m*Math.PI*2,q=Math.cos(P),W=Math.sin(P),ee=a?.7:.82;v.push(I,B+Math.sign(W)*Math.pow(Math.abs(W),ee)*F,Math.sign(q)*Math.pow(Math.abs(q),ee)*N)}if(M<f)for(let R=0;R<m;R++){let P=M*(m+1)+R,q=P+1;g.push(P,P+m+1,q,q,P+m+1,q+m+1)}}let y=g.length;for(let M of[0,f]){let b=M*(m+1);for(let I=1;I<m-1;I++)M===0?g.push(b,b+I,b+I+1):g.push(b,b+I+1,b+I)}let _=new dt;_.setAttribute("position",new Ae(v,3)),_.setIndex(g),_.computeVertexNormals();let x=Math.floor(f*.89)*m*6;_.addGroup(0,x,0),_.addGroup(x,y-x,a?1:0),_.addGroup(y,g.length-y,0),u(_,[t,s],"tapered-nose");for(let M of[-1,1]){let b=u(new st(.15,.4,.035),n,"nose-pylon");b.position.set(2.94,.69,M*.1),b.rotation.z=-.15;let I=new qt;I.moveTo(2.57,.38),I.lineTo(3.43,.38),I.quadraticCurveTo(3.53,.42,3.43,.61),I.lineTo(3.14,a?.69:.64),I.quadraticCurveTo(2.79,a?.71:.66,2.61,.57),I.closePath();let B=u(new jt(I,{depth:.035,bevelEnabled:!0,bevelThickness:.012,bevelSize:.015,bevelSegments:3,curveSegments:18}),a?t:n,"endplate");B.position.z=M*l/2-.017,u(new st(.81,.025,.18),n,"endplate-foot").position.set(3.02,.39,M*(l/2+.055));let F=new At([[2.65,.57],[2.9,a?.68:.63],[3.13,a?.68:.63],[3.4,.61]].map(([R,P])=>new w(R,P,M*(l/2+.025))));if(u(new Ct(F,28,.009,6,!1),s,"endplate-trim"),a)for(let R=0;R<3;R++){let P=u(new st(.27,.075,.018),n,"flow-fin");P.position.set(2.86+R*.07,.54+R*.045,M*(1.1+R*.1)),P.rotation.z=.15}}for(let M of c.children){let b=M.geometry?.getAttribute("position");if(b){for(let I=0;I<b.count;I++)b.setX(I,b.getX(I)*.78);M.geometry.computeVertexNormals()}M.position.x=.2332+M.position.x*.78}return c}function us(r,e){e.updateWorldMatrix(!0,!0);let t=e.matrixWorld.clone().invert(),n=new Sn;function i(s){if(s.visible){s.geometry&&(s.geometry.boundingBox||s.geometry.computeBoundingBox(),n.union(s.geometry.boundingBox.clone().applyMatrix4(new ut().multiplyMatrices(t,s.matrixWorld))));for(let a of s.children)i(a)}}for(let s of r)i(s);return n}function gu(r,{paint:e,carbon:t,metal:n}){let i=new He;i.name="rear-wing-"+r;let s=new He;s.name="rear-wing-airfoils",i.add(s);let a=r==="formulaPro",o=r.startsWith("formula"),c=r==="double"||a,l=r==="lip"?1.43:r==="sport"?1.78:a?2.3:2.08,h=a?2.48:o?2.36:r==="gt"||c?2.16:1.8,u=o?.54:r==="lip"?.24:.38;function d(m,y,_,x,M,b,I=i){let B=new rt(m,y);return B.name=_,B.position.set(x,M,b),B.castShadow=B.receiveShadow=!0,I.add(B),B}function p(m,y,_,x,M){let b=new qt;b.moveTo(-x*.5,0),b.bezierCurveTo(-x*.52,.055,-x*.12,.07,x*.5,.008),b.quadraticCurveTo(x*.05,-.025,-x*.5,0);let I=new jt(b,{depth:_,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:3,curveSegments:16});I.translate(0,0,-_/2);let B=d(I,M,"rear-wing-blade",m,y,0,s);B.rotation.z=-.08}if(p(0,l,h,u,o||r==="sport"?t:n),c&&p(.025,l+.23,h*.96,u*.7,t),a&&p(-.05,l-.18,h,.3,e),r!=="lip")for(let m of[-1,1])d(new st(u+.1,c?.42:.24,.035),o?e:t,"rear-wing-endplate",0,l+(c?.11:.05),m*h/2,s);let v=[];for(let m of[-.72,.72]){d(new st(.24,.055,.18),t,"rear-frame-bracket",-2.29,1,m);for(let x of[-2.36,-2.22])d(new nt(.018,.018,.012,6),n,"rear-frame-bolt",x,1.034,m);let y=d(new st(1,.075,.085),t,"rearward-mount-arm",0,1.015,m),_=d(new st(.085,1,.075),t,"rear-wing-upright",0,0,m);v.push({lower:y,post:_,z:m})}let g=us([s],i).max.x;function f(m){let y=Math.min(-2.85,m&&!m.isEmpty()?m.min.x-.24-g:-2.85);s.position.x=y;for(let{lower:_,post:x}of v)_.position.x=(-2.29+y)/2,_.scale.x=Math.abs(y+2.29),x.position.set(y,(l-.04+1.015)/2,x.position.z),x.scale.y=l-.04-1.015;i.userData.turbineClearance=.24,i.userData.wingRearX=y,i.updateMatrixWorld(!0)}return f(),i.userData.fitTurbines=f,i}function pf(r="classic"){let e=new He;e.name="pedal-assembly-"+r;let t=r==="formula",n=r!=="classic",i=new Et({color:t?"#b7a16c":"#a8b4bf",metalness:.82,roughness:.3}),s=new Et({color:"#161d23",roughness:.83,metalness:.15}),a=new Et({color:"#0c1116",roughness:.95});function o(c,l,h,u,d,p,v=e){let g=new rt(c,l);return g.name=h,g.position.set(u,d,p),g.castShadow=g.receiveShadow=!0,v.add(g),g}o(new st(.66,.035,.77),t?s:i,"floor-mount",.94,1.035,0);for(let c of[.67,1.2])for(let l of[-.32,.32])o(new nt(.016,.016,.012,6),i,"mount-bolt",c,1.058,l);for(let[c,l,h]of[["brake",-.22,t?.25:.23],["accelerator",.22,.15]]){let u=o(new nt(.037,.037,h+.06,20),i,c+"-hinge",.72,1.09,l);u.rotation.x=Math.PI/2;let d=new w(.72,1.09,l),p=new w(1.1,1.31,l),v=p.clone().sub(d),g=d.clone().add(p).multiplyScalar(.5);o(new st(.055,v.length(),.035),i,c+"-lever",...g.toArray()).quaternion.setFromUnitVectors(new w(0,1,0),v.normalize());let m=c==="brake"?.24:.32,y=new qt,_=h/2,x=m/2,M=.025;if(y.moveTo(-_+M,-x),y.lineTo(_-M,-x),y.quadraticCurveTo(_,-x,_,-x+M),y.lineTo(_,x-M),y.quadraticCurveTo(_,x,_-M,x),y.lineTo(-_+M,x),y.quadraticCurveTo(-_,x,-_,x-M),y.lineTo(-_,-x+M),y.quadraticCurveTo(-_,-x,-_+M,-x),n)for(let B of[-.065,0,.065])for(let N of c==="brake"?[-.055,.055]:[0]){let F=new Vn;F.absarc(N,B,.014,0,Math.PI*2,!0),y.holes.push(F)}let b=o(new jt(y,{depth:.025,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:2,curveSegments:10}),n?i:a,c+"-face",1.115,1.32,l);b.rotation.y=-Math.PI/2,b.rotation.z=-.18;for(let B of n?[-.1,.1]:[-.09,-.045,0,.045,.09])o(new st(h*.76,.009,.007),n?a:i,c+"-grip",0,B,-.007,b);let I=Array.from({length:65},(B,N)=>{let F=N/64,R=F*Math.PI*12;return new w(.77+F*.23,1.095+F*.15+Math.sin(R)*.018,l+.045+Math.cos(R)*.018)});if(o(new Ct(new At(I),64,.004,6,!1),i,c+"-return-spring",0,0,0),t){let B=o(new nt(.025,.025,.25,16),s,c+"-hydraulic-cylinder",.95,1.14,l-.055);B.rotation.z=-1.05}}return e}function yu(r){let e=new He;e.name="sport-seat-"+r;let t=(R,P=.8,q=0)=>new Jt({color:R,roughness:P,metalness:q,clearcoat:q?.4:.08}),n=r==="emerald",i=r==="ivory",s={red:["#a91e32","#151b22","#e26970"],carbon:["#303943","#151b22","#89959f"],emerald:["#146453","#124336","#c7b574"],ivory:["#d8c8a6","#847352","#f6e7bd"]}[r]||["#303943","#151b22","#89959f"],a=t(s[0],n?.55:.8),o=t(s[1],n?.52:.8),c=t("#10151c",.32,.35),l=t(s[2]),h=t("#acb5be",.28,.85),u=t("#cfb579",.95),d=t("#070b10"),p=document.createElement("canvas");p.width=p.height=64;let v=p.getContext("2d");v.fillStyle="#30343b",v.fillRect(0,0,64,64);for(let R=0;R<64;R+=8)for(let P=0;P<64;P+=8)v.fillStyle=(P+R)%16?"#121820":"#626973",v.fillRect(P,R,7,3),v.fillStyle="#252b33",v.fillRect(P,R+4,3,4);let g=new Xt(p);g.wrapS=g.wrapT=Mn,g.repeat.set(3,5),g.colorSpace=yt,c.map=g,c.bumpMap=g,c.bumpScale=.004;let f=(R,P,q=0,W=0,ee=0,he=e)=>{let Z=new rt(R,P);return Z.position.set(q,W,ee),Z.castShadow=Z.receiveShadow=!0,he.add(Z),Z},m=(R,P,q,W,ee,he,Z,de,Ne=e)=>{let Ge=new qt,we=-R/2,Ve=-P/2;return W=Math.min(W,R/2,P/2,q/2),Ge.moveTo(we+W,Ve),Ge.lineTo(we+R-W,Ve),Ge.quadraticCurveTo(we+R,Ve,we+R,Ve+W),Ge.lineTo(we+R,Ve+P-W),Ge.quadraticCurveTo(we+R,Ve+P,we+R-W,Ve+P),Ge.lineTo(we+W,Ve+P),Ge.quadraticCurveTo(we,Ve+P,we,Ve+P-W),Ge.lineTo(we,Ve+W),Ge.quadraticCurveTo(we,Ve,we+W,Ve),f(new jt(Ge,{depth:q-2*W,bevelEnabled:!0,bevelSize:W,bevelThickness:W,bevelSegments:4,curveSegments:12}),ee,he,Z,de-q/2+W,Ne)},y=(R,P,q,W=e)=>f(new Ct(new At(R.map(ee=>new w(...ee))),32,P,6,!1),q,0,0,0,W),_=new He;_.rotation.x=-.14,_.position.set(0,.2,0),e.add(_);let x=new qt;x.moveTo(-.29,0),x.bezierCurveTo(-.38,.2,-.39,.42,-.43,.65),x.lineTo(-.47,.92),x.quadraticCurveTo(-.46,1.02,-.34,1.11),x.lineTo(-.28,1.21),x.lineTo(-.26,1.48),x.quadraticCurveTo(0,1.62,.26,1.48),x.lineTo(.28,1.21),x.lineTo(.34,1.11),x.quadraticCurveTo(.46,1.02,.47,.92),x.lineTo(.43,.65),x.bezierCurveTo(.39,.42,.38,.2,.29,0),x.closePath();for(let R of[-.135,.135]){let P=new Vn;P.moveTo(R-.075,1.24),P.lineTo(R+.075,1.24),P.lineTo(R+.075,1.34),P.lineTo(R-.075,1.34),P.closePath(),x.holes.push(P)}f(new jt(x,{depth:.09,bevelEnabled:!0,bevelSize:.018,bevelThickness:.018,bevelSegments:4,curveSegments:18}),c,0,0,-.09,_),f(new jt(x,{depth:.025,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:4,curveSegments:18}),a,0,.02,.012,_).scale.set(.96,.97,1),m(.41,.18,.095,.025,a,0,1.43,.035,_),m(.46,.5,.12,.035,o,0,.85,.065,_),m(.45,.31,.17,.04,o,0,.4,.1,_);for(let R of[-1,1]){let P=m(.17,.42,.19,.055,a,R*.34,.98,.1,_);P.rotation.z=R*.28,P.rotation.y=-R*.25;let q=m(.13,.55,.23,.045,a,R*.3,.49,.14,_);q.rotation.z=-R*.12,y([[R*.27,.18,.28],[R*.34,.52,.28],[R*.4,.93,.24],[R*.3,1.17,.2]],.005,l,_);let W=R*.135;for(let ee of[1.235,1.345])m(.16,.014,.022,.004,h,W,ee,.015,_);for(let ee of[W-.08,W+.08])m(.014,.12,.022,.004,h,ee,1.29,.015,_)}let b=m(n?.86:.77,.045,.84,.012,c,0,.435,.34);b.name="seat-base";let I=m(n?.61:.54,.12,i?.74:.67,.03,o,0,.535,.39);I.name="seat-cushion",m(.54,.15,.17,.045,a,0,.52,.77);for(let R of[.2,.33,.46,.59])y([[-.23,.625,R],[0,.635,R+.015],[.23,.625,R]],.003,l);if(n){for(let R of[-1,1])m(.14,.13,.64,.04,a,R*.45,.65,.32),m(.045,.23,.1,.01,h,R*.45,.48,.16);for(let R=.45;R<1.1;R+=.15)for(let P of[-.1,.1])y([[P-.1,R,.18],[P,R+.07,.18],[P+.1,R,.18]],.003,l,_)}i&&(m(.47,.1,.22,.035,a,0,.56,.86),y([[-.24,.62,.88],[0,.64,.9],[.24,.62,.88]],.004,l));for(let R of[-1,1]){let P=m(.16,.26,.74,.055,a,R*(n?.365:.325),.54,.39);P.rotation.z=-R*.12,y([[R*.26,.63,.03],[R*.26,.66,.35],[R*.26,.63,.73]],.005,l),m(.075,.075,.82,.015,h,R*.28,-.015,.34);for(let q of[.02,.65])m(.13,.09,.12,.015,c,R*.28,-.055,q),f(new nt(.022,.022,.015,12),h,R*.28,-.002,q)}for(let R=.3;R<1.08;R+=.11)y([[-.19,R,.16],[0,R-.015,.17],[.19,R,.16]],.0025,l,_);for(let R of[-1,1]){let P=[[R*.135,1.5,-.13],[R*.135,1.15,-.03],[R*.13,.78,.08],[R*.1,.66,.4]],q=[],W=[];P.forEach(([de,Ne,Ge],we)=>{q.push(de-.033,Ne,Ge,de+.033,Ne,Ge),we&&W.push(we*2-2,we*2-1,we*2,we*2-1,we*2+1,we*2)});let ee=new dt;ee.setAttribute("position",new Ae(q,3)),ee.setIndex(W),ee.computeVertexNormals();let he=u.clone();he.side=zt,f(ee,he);let Z=m(.27,.055,.025,.008,u,R*.18,.64,.45);Z.rotation.z=-R*.2}let B=f(new nt(.065,.065,.035,24),h,0,.66,.48);B.rotation.x=Math.PI/2;let N=f(new nt(.037,.037,.04,24),t("#b52332",.4),0,.66,.5);N.rotation.x=Math.PI/2,e.updateMatrixWorld(!0);let F=new Sn().setFromObject(b).min.y;for(let R of e.children)R.position.y-=F;return e.userData.floorContact=0,e}var vu;function ff(r,e){if(!r.isConnected||e==="none")return;if(!vu){let a=new yi({alpha:!0,antialias:!0,preserveDrawingBuffer:!0,powerPreference:"low-power"});a.setSize(512,512),a.setPixelRatio(1),a.outputColorSpace=yt,a.toneMapping=mi,a.toneMappingExposure=1.25;let o=new kn;o.add(new oi("#eaf1ff","#3e3028",2));for(let[l,h,u,d]of[[3,4,5,4],[-3,2,1,2],[0,3,-3,3]]){let p=new Hn("#ffffff",d);p.position.set(l,h,u),o.add(p)}let c=new sn(30,1,.1,20);c.position.set(1.8,1.55,3.6),c.lookAt(0,.78,.12),vu={renderer:a,scene:o,camera:c,models:{}}}let{renderer:t,scene:n,camera:i,models:s}=vu;s[e]||(s[e]=yu(e),n.add(s[e]));for(let[a,o]of Object.entries(s))o.visible=a===e;t.render(n,i),r.width=r.height=512,r.getContext("2d").drawImage(t.domElement,0,0)}window.pokerPrepareGarageVehicle=r=>window.PokerGarage.adminTransport(r?.transport)?jp(r.transport):r?.transport==="bicycle"?Hp():["scooter","hoverboard"].includes(r?.transport)?kp(r.transport):Promise.resolve();window.pokerCreateReferenceCharacter3D=lf;window.pokerPaintBrakePreview=cf;window.pokerPaintSeatPreview=ff;var mf=(r,e,t)=>Math.max(e,Math.min(t,r));function q0(r,e,t={}){if(["scooter","hoverboard"].includes(e.transport))return Vp(r,e);if(e.transport==="bicycle")return Wp(r,e);if(window.PokerGarage.adminTransport(e.transport))return qp(r,e);let n=window.PokerGarage,i=new He;r.add(i),i.scale.set(1.24,.86,.95);let s=(T,A,G)=>new Jt({color:T,metalness:A,roughness:G,clearcoat:A>.3?.65:.12,clearcoatRoughness:.12}),a=s(n.item("paint",e.paint).color,.64,.19),o=s(n.item("paint",e.paint).color,0,.93),c=s("#e5aa28",1,.135),l=s("#171a1e",.04,.76),h=s(n.wheelPaintColor(e),.86,.25),u=s("#0d1417",.35,.3),d=s("#060809",.12,.36),p=s(n.item("light",e.light).color,.45,.2),v=s("#123e47",.86,.22);a.clearcoat=1,a.clearcoatRoughness=.075,a.envMapIntensity=1.22,p.emissive.copy(p.color),p.emissiveIntensity=2;function g(T,A,G=0,te=0,z=0,ue=i){if(t.prepareGeometry){let ce=t.prepareGeometry(T);ce!==T&&(T.dispose(),T=ce)}let J=new rt(T,A);return J.position.set(G,te,z),J.castShadow=!0,J.receiveShadow=!0,ue.add(J),J}let f=(T,A,G,te,z,ue,J)=>g(new st(T,A,G),te,z,ue,J);function m(T,A,G,te,z,ue,J="y"){let ce=g(new nt(T,T,A,64),G,te,z,ue);return J==="z"&&(ce.rotation.x=Math.PI/2),J==="x"&&(ce.rotation.z=Math.PI/2),ce}function y(T,A,G,te,z,ue,J="z"){let ce=g(new kt(T,A,12,80),G,te,z,ue);return J==="y"&&(ce.rotation.x=Math.PI/2),J==="x"&&(ce.rotation.y=Math.PI/2),ce}function _(T,A,G,te=qt){let z=new te,ue=-T/2,J=-A/2;return G=Math.min(G,A/2-.001),z.moveTo(ue+G,J),z.lineTo(ue+T-G,J),z.quadraticCurveTo(ue+T,J,ue+T,J+G),z.lineTo(ue+T,J+A-G),z.quadraticCurveTo(ue+T,J+A,ue+T-G,J+A),z.lineTo(ue+G,J+A),z.quadraticCurveTo(ue,J+A,ue,J+A-G),z.lineTo(ue,J+G),z.quadraticCurveTo(ue,J,ue+G,J),z}function x(T,A,G,te,z,ue,J=null,ce=.025){let ve=_(T,A,te);if(J){let xt=_(J[0],J[1],J[2],Vn),ht=new Vn(xt.getPoints(40).map(Q=>new be(Q.x+(J[3]||0),Q.y)));ve.holes.push(ht)}let pt=g(new jt(ve,{depth:G,bevelEnabled:ce>0,bevelSize:ce,bevelThickness:ce,bevelSegments:4,curveSegments:40}),z,0,ue,0);return pt.rotation.x=-Math.PI/2,pt}let M=[],b=i.children.length,I=[3.02,1.51,.65,-.28],B=_(4.96,2.44,1.15).getSpacedPoints(128),N=[],F=[],R=[[.6,.94],[.64,.958],[.7,.974],[.79,.988],[.9,.997],[1.02,1],[1.12,.998],[1.19,.993],[1.22,.99]];for(let[T,A]of R)for(let G=0;G<128;G++){let te=B[G];N.push(te.x*A,T,-te.y*A)}for(let T=0;T<R.length-1;T++)for(let A=0;A<128;A++){let G=T*128+A,te=T*128+(A+1)%128;F.push(G,te,G+128,te,te+128,G+128)}let P=new dt;P.setAttribute("position",new Ae(N,3)),P.setIndex(F),P.computeVertexNormals(),a.side=zt,g(P,a);let q=x(5.03,2.51,.065,1.19,c,.58,null,.035);x(5.1,2.58,.09,1.22,c,1.25,I,.035);let W=new At(_(4.94,2.42,1.15).getPoints(40).map(T=>new w(T.x,1.44,-T.y)),!0,"centripetal");g(new Ct(W,240,.125,16,!0),d);for(let T of[-1,1]){let A=Array.from({length:21},(G,te)=>{let z=.26+te*.25/20;return new w(1.32+1.15*Math.cos(z),1.44,T*(.06+1.15*Math.sin(z)))});g(new Ct(new At(A),32,.132,20,!1),c)}x(4.65,2.14,.035,1.03,c,1.39,I,.015),x(4.52,2.01,.025,.97,o,1.43,I,.01),M.push(...i.children.slice(b));let ee=x(2.98,1.47,.025,.63,o,.94);ee.position.x=-.28;let he=new Jt({transparent:!0,alphaTest:.025,depthWrite:!1,metalness:.15,roughness:.48,clearcoat:.25,side:zt,polygonOffset:!0,polygonOffsetFactor:-1}),Z=new lr(_(2.9,1.4,.6)),de=Z.attributes.position,Ne=Z.attributes.uv;for(let T=0;T<de.count;T++)Ne.setXY(T,(de.getX(T)+1.45)/2.9,(de.getY(T)+.7)/1.4);let Ge=g(Z,he,-.28,1.005,0);Ge.rotation.x=-Math.PI/2,Ge.castShadow=!1;let we=he.clone(),Ve=[];for(let T of[-1,1]){let A=g(new Kt(3.05,.3),we,0,1.04,T*1.329);T<0&&(A.rotation.y=Math.PI),A.castShadow=!1,Ve.push(A)}function Re(T){let A=T.vinyl||"none";Ge.visible=A!=="none",Ve.forEach(te=>te.visible=A!=="none");let G=A+":"+(T.vinylText||"");if(he.userData.id!==G){he.map?.dispose(),we.map?.dispose(),he.map=new Xt(n.vinylCanvas(A,!1,T.vinylText)),we.map=new Xt(n.vinylCanvas(A,!0,T.vinylText));for(let te of[he,we]){te.map.colorSpace=yt,te.map.anisotropy=16;let z=te.map;z.image.addEventListener("vinyl-ready",()=>{z.needsUpdate=!0},{once:!0}),te.needsUpdate=!0,te.userData.id=G}}}let Fe=x(3.13,1.62,.018,.7,c,1.46,[3.02,1.51,.65,0],.006);Fe.position.x=-.28;let Pe=x(3.08,1.57,.46,.68,a,.96,[3.02,1.51,.65,0],.005);Pe.position.x=-.28;for(let T of[-1,-.35,.35])for(let A of[-.75,.75])f(.011,.4,.009,u,T,1.2,A);function Y(T,A){let G=document.createElement("canvas");G.width=G.height=256;let te=G.getContext("2d");te.fillStyle=T,te.fillRect(0,0,256,256);let z=17;for(let J=0;J<18e3;J++)z=z*1664525+1013904223>>>0,te.fillStyle="rgba(0,0,0,"+A+")",te.fillRect(z%256,(z>>>8)%256,1,1);let ue=new Xt(G);return ue.colorSpace=yt,ue.wrapS=ue.wrapT=Mn,ue}o.map=Y("#e8e8e8",.035),o.bumpMap=Y("#888888",.5),o.bumpScale=.0015,o.clearcoat=0,l.bumpMap=Y("#888888",.38),l.bumpMap.repeat.set(3,1),l.bumpScale=.008,d.bumpMap=Y("#888888",.3),d.bumpScale=.001;function re(T,A,G,te,z,ue=!1,J=i){let ce=new qt;ce.moveTo(0,.5),ce.bezierCurveTo(-.12,.28,-.48,.12,-.3,-.1),ce.bezierCurveTo(-.2,-.23,-.05,-.17,0,-.06),ce.bezierCurveTo(.05,-.17,.2,-.23,.3,-.1),ce.bezierCurveTo(.48,.12,.12,.28,0,.5),ce.moveTo(-.12,-.3),ce.lineTo(0,-.06),ce.lineTo(.12,-.3),ce.closePath();let ve=g(new jt(ce,{depth:.018,bevelEnabled:!0,bevelSize:.012,bevelThickness:.009,bevelSegments:3,curveSegments:24}),A,G,te,z,J);return ve.scale.setScalar(T),ue&&(ve.rotation.y=Math.PI),ve}let E=[],C=[],j=[],V=null;for(let T of[-1.72,1.72])for(let A of[-1,1]){let G=A*1.36,te=A*1.57,z=new He;z.position.set(T,.81,G),i.add(z),z.userData.groundWheel=!0;let ue=i.children.length,J=g(new or([new be(.56,-.19),new be(.61,-.245),new be(.67,-.25),new be(.76,-.19),new be(.8,-.1),new be(.8,.1),new be(.76,.19),new be(.67,.25),new be(.61,.245),new be(.56,.19)],80),l,T,.81,G);J.rotation.x=Math.PI/2;for(let Q=-2;Q<=2;Q++)y(.798-Math.abs(Q)*.012,.0035,u,T,.81,G+Q*.071);for(let Q=0;Q<28;Q++){let xe=Q*Math.PI/14,We=Array.from({length:17},(it,ot)=>{let Ut=ot/16,Yt=-.205+Ut*.41,ft=.799-.044*Math.pow(Math.abs(Yt)/.205,3),tt=xe+.13*Math.sin(Ut*Math.PI);return new w(T+Math.sin(tt)*ft,.81+Math.cos(tt)*ft,G+Yt)});g(new Ct(new At(We),20,.0045,5,!1),u)}for(let Q of[-1,1])for(let xe of[.625,.654,.681])y(xe,.0035,u,T,.81,G+Q*.244);let ce=i.children.slice(ue);y(.548,.023,h,T,.81,te+A*.035),y(.505,.016,h,T,.81,te+A*.043),m(.14,.045,u,T,.81,te+A*.045,"z"),y(.14,.012,h,T,.81,te+A*.069);let ve=s("#39434a",.78,.28);ve.side=zt;let pt=g(new nt(.544,.544,.44,64,1,!0),ve,T,.81,G);pt.rotation.x=Math.PI/2,y(.548,.025,h,T,.81,G-A*.245),y(.505,.013,h,T,.81,G-A*.253),m(.16,.1,ve,T,.81,G-A*.22,"z"),y(.16,.012,h,T,.81,G-A*.275),m(.075,.13,u,T,.81,G-A*.28,"z");for(let Q=0;Q<5;Q++){let xe=Q*Math.PI*2/5;m(.018,.024,h,T+Math.sin(xe)*.115,.81+Math.cos(xe)*.115,G-A*.282,"z")}let xt=re(.2,h,T,.8,te+A*.075,A<0);C.push(xt);for(let Q of n.wheelDesign()){let xe=new At(Q.map(([We,it])=>new w(T+We,.81+it,te+A*(.04+.025*(1-Math.hypot(We,it)/.51)))));E.push(g(new Ct(xe,20,.007,6,!1),h))}for(let Q=0;Q<20;Q++){let xe=Q*Math.PI/10;m(.006,.009,h,T+Math.sin(xe)*.526,.81+Math.cos(xe)*.526,te+A*.06,"z")}i.updateMatrixWorld(!0);for(let Q of i.children.slice(ue))z.attach(Q);z.scale.set(.88/1.24,.88/.86,1/.95),z.position.y=.715/.86;let ht={standard:ce};for(let Q of["soft","medium","hard","semi","wet"]){let xe=hf(Q,l.bumpMap);xe.visible=!1,z.add(xe),ht[Q]=[xe]}j.push({wheelGroup:z,x:T,out:te,sign:A,tyres:ht})}let S=[];for(let T of[-1,1])S.push(f(1.35,.43,.04,c,.05,.94,T*1.3));let L=[];for(let T of[-1,1])L.push(m(.275,.27,u,2.16,.945,T*.97,"z"),y(.278,.035,c,2.16,.945,T*1.11));for(let T of[-1.72,1.72]){let A=m(.07,2.8,u,T,.7,0,"z");A.userData.groundWheel=!0}f(3.6,.08,.8,u,0,.57,0);let H=[];function k(T,A,G){let te=document.createElement("canvas");te.width=T,te.height=A,G(te.getContext("2d"),T,A);let z=new Xt(te);return z.colorSpace=yt,z.anisotropy=8,H.push(z),z}let fe=k(768,256,(T,A,G)=>{T.fillStyle="#101b18",T.fillRect(0,0,A,G),T.strokeStyle="#d9b35b",T.lineWidth=7,T.strokeRect(10,10,A-20,G-20),T.fillStyle="#ebc66c",T.textAlign="center",T.font="italic 116px Georgia",T.fillText("Two Aces",A/2,137),T.font="38px Georgia",T.fillText("\u2660 Poker21 \u2660",A/2,209)}),ie=[];for(let T of[-1,1]){let A=new Jt({map:fe,metalness:.55,roughness:.2,clearcoat:1});ie.push(A);let G=g(new Kt(1.28,.4),A,.05,.94,T*1.326);A.userData.plane=G,T<0&&(G.rotation.y=Math.PI)}let ae=[];for(let T of[-1,1])for(let A=0;A<3;A++){let G=new He;G.position.set((A-1)*.82+.05,1,T*1.39),G.userData.side=T,G.scale.setScalar(1.17),T<0&&(G.rotation.y=Math.PI),i.add(G);let te=g(new st(.1,.1,.025),c,0,0,0,G),z=new Et({transparent:!0,alphaTest:.15,metalness:.05,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),ue=g(new Kt(.65,.65,32,8),z,0,0,.047,G);ue.castShadow=!1,ue.receiveShadow=!1,ae.push({group:G,mat:z,back:te,n:A})}for(let T of[-1,1])for(let A of[-.54,.64])for(let G of[.78,1.1]){let te=m(.014,.018,c,A,G,T*1.35,"z")}let Ue=i.children.length;for(let T of[-1.7,-.35,1.48])for(let A of[-1.21,1.21]){let G=m(.128,.13,c,T,1.44,A,"x")}for(let T of[-1.7,-.35,1.48])for(let A of[-1,1])y(.125,.004,u,T+.08,1.44,A*1.21,"x"),y(.125,.004,u,T-.08,1.44,A*1.21,"x");for(let T of[-1.7,-.35,1.48])for(let A of[-.96,.96])m(.135,.08,c,T,1.49,A),m(.108,.082,u,T,1.498,A),y(.125,.015,c,T,1.54,A,"y"),y(.111,.006,c,T,1.535,A,"y");let ke=[],Le=[],Qe=["#ab2338","#1b684b","#2455a5"].map(T=>s(T,.08,.55)),mt=s("#eee9d6",.04,.6),_t=i.children.length;for(let[T,A,G,te]of[[-1.47,.85,0,5],[-1.13,.88,2,4],[.38,.86,0,3],[1.43,-.75,2,4],[1.88,-.56,0,3]])for(let z=0;z<te;z++){m(.104,.033,Qe[G],T,1.49+z*.037,A);for(let ue=0;ue<6;ue++){let J=ue*Math.PI/3,ce=f(.024,.021,.012,mt.clone(),T+Math.cos(J)*.103,1.49+z*.037,A+Math.sin(J)*.103);ce.rotation.y=Math.PI/2-J,ce.castShadow=!1,ce.receiveShadow=!1,ce.userData.edgeIndex=ue,ke.push(ce)}if(z===te-1){let ue=new Et({transparent:!0,alphaTest:.1,roughness:.65}),J=g(new Kt(.208,.208),ue,T,1.511+z*.037,A);J.rotation.x=-Math.PI/2,J.castShadow=!1,J.receiveShadow=!1,Le.push({mat:ue,n:G})}}let Lt=i.children.slice(_t);M.push(...i.children.slice(Ue));let Rt=new He;Rt.position.set(.47,1.78,0),Rt.scale.set(.82/1.24,.82/.86,.82/.95),i.add(Rt);let Mt=new He;Rt.add(Mt);let Ze=new w((.47-.96)*1.24,(1.78-1.42)*.86,0).normalize(),O=new w(0,0,1),oe=new w().crossVectors(Ze,O).normalize();Mt.quaternion.setFromRotationMatrix(new ut().makeBasis(O,oe,Ze));let _e=d.clone();g(new kt(.53,.06,16,80),_e,0,0,0,Mt),g(new kt(.473,.014,10,64),c,0,0,-.02,Mt);for(let T of[Math.PI]){let A=g(new st(.09,.39,.045),c,Math.sin(T)*.26,Math.cos(T)*.26,0,Mt);A.rotation.z=-T}for(let T of[-1,1]){let A=g(new st(.35,.075,.06),c,T*.265,0,0,Mt);g(new st(.32,.035,.064),u,T*.265,0,.006,Mt)}let se=g(new nt(.195,.195,.075,64),c,0,0,.035,Mt);se.rotation.x=Math.PI/2;let ne=g(new ti(.177,64),new Et({color:"#040607",metalness:.08,roughness:.4}),0,0,.085,Mt);ne.receiveShadow=!1,re(.38,c,0,-.025,.105,!1,Mt);let $={classic:new He,sport:new He,formula:new He};for(let T of Mt.children.slice())$.classic.add(T);Object.values($).forEach(T=>Mt.add(T));function me(T,A,G,te){let z=new At(A.map(([ue,J])=>new w(ue,J,0)),!0);g(new Ct(z,72,G,12,!0),te,0,0,0,T)}me($.sport,[[-.31,-.4],[.31,-.4],[.5,-.18],[.52,.13],[.32,.44],[0,.52],[-.32,.44],[-.52,.13],[-.5,-.18]],.062,_e);for(let T of[-1,1])g(new st(.35,.065,.045),h,T*.27,0,0,$.sport),g(new st(.065,.3,.045),h,T*.12,-.22,0,$.sport);g(new kt(.5,.018,8,64,.22),p,0,0,.005,$.sport),me($.formula,[[-.48,-.26],[-.54,.17],[-.4,.27],[-.27,.14],[.27,.14],[.4,.27],[.54,.17],[.48,-.26],[.32,-.28],[.24,-.12],[-.24,-.12],[-.32,-.28]],.065,_e),g(new st(.6,.23,.065),u,0,0,0,$.formula);for(let T of[-1,1])g(new Gt(.035,12,8),p,T*.25,.055,.06,$.formula),g(new st(.08,.29,.025),h,T*.37,0,-.07,$.formula);for(let T of["sport","formula"]){let A=g(new nt(.15,.15,.07,48),h,0,0,.035,$[T]);A.rotation.x=Math.PI/2,g(new ti(.13,48),u,0,0,.078,$[T]),re(.25,h,0,-.018,.09,!1,$[T])}for(let[T,A]of Object.entries(n.steeringDesigns)){let G=new He;Mt.add(G),$[T]=G;let te=s(T==="woodHeritage"?A.color:"#14191d",T==="woodHeritage"?.35:.04,T==="woodHeritage"?.24:.82),z=s(T==="drift"?"#c5a14f":T==="rallySuede"?"#292e33":"#b8c2c9",.85,.25);if(T==="trackYoke"){at([[-.43,.39,0],[-.51,.12,0],[-.47,-.26,0],[0,-.39,0],[.47,-.26,0],[.51,.12,0],[.43,.39,0]],.065,te,G);for(let ce of[-1,1])g(new Gt(1,24,16),te,ce*.46,.15,.01,G).scale.set(.085,.28,.09),g(new st(.25,.1,.055),z,ce*.23,-.07,.015,G);let J=g(new st(.45,.28,.085),s("#20282e",.45,.35),0,-.02,.03,G);g(new st(.2,.085,.012),u,0,.035,.08,G);for(let ce of[-1,1])for(let ve of[-.08,.05])g(new Gt(.023,12,8),z,ce*.15,ve,.085,G);continue}A.shape==="round"?g(new kt(.53,.065,16,80),te,0,0,0,G):A.shape==="flat"?me(G,[[-.32,-.4],[.32,-.4],[.51,-.12],[.48,.23],[.27,.46],[0,.53],[-.27,.46],[-.48,.23],[-.51,-.12]],.065,te):at([[-.48,.24,0],[-.52,-.22,0],[0,-.39,0],[.52,-.22,0],[.48,.24,0]],.065,te,G);for(let J=0;J<A.spokes;J++){let ce=J*Math.PI*2/A.spokes,ve=g(new st(.39,.065,.05),z,Math.cos(ce)*.25,Math.sin(ce)*.25,.015,G);ve.rotation.z=ce}let ue=g(new nt(.15,.15,.075,40),u,0,0,.05,G);ue.rotation.x=Math.PI/2,re(.23,h,0,-.015,.095,!1,G),(T==="rallySuede"||T==="carbonD")&&g(new st(.045,.09,.025),s("#ed5555",.1,.6),0,.51,.06,G)}let Te=s("#b9ab8a",.15,.8),D=s("#171c20",.02,.85);for(let[T,A]of Object.entries($)){if(T==="trackYoke")continue;let G=T==="classic"?.53:T==="sport"?.51:.47;for(let z of[-1,1]){if(T!=="formula"){let ue=g(new kt(G,.072,12,30,.64),D,0,0,.003,A);ue.rotation.z=z<0?Math.PI-.32:-.32}for(let ue=0;ue<9;ue++){let J=(z<0?Math.PI:0)-.28+ue*.07;g(new Gt(.007,6,4),Te,Math.cos(J)*(G-.045),Math.sin(J)*(G-.045),.063,A)}}let te=g(new st(.065,.1,.035),T==="classic"?c:p,0,T==="formula"?.16:.51,.045,A);for(let z=0;z<6;z++){let ue=z*Math.PI/3,J=g(new nt(.012,.012,.012,6),h,Math.cos(ue)*.13,Math.sin(ue)*.13,.099,A);J.rotation.x=Math.PI/2}}let X=new w(.96,1.32,0),K=new w(.47,1.78,0),ye=K.clone().sub(X),Me=X.clone().add(K).multiplyScalar(.5),Se=f(.12,ye.length(),.095,c,...Me.toArray());Se.quaternion.setFromUnitVectors(new w(0,1,0),ye.normalize());let Ce=ze(.26,.08,.66,.035,u,.96,1.3,0);for(let T of[-1,1])ze(.16,.16,.09,.02,u,.96,1.22,T*.26),m(.014,.012,c,.96,1.347,T*.24);Ce.name="steering-chassis-mount",f(.075,Se.geometry.parameters.height-.04,.1,u,...Me.toArray()).quaternion.copy(Se.quaternion);let Oe=-1.84,qe=1.99,lt=.74,Xe=new He;Xe.name="garage-turbine-primary",Xe.position.set(Oe,qe,0),i.add(Xe);let gt=i.children.length;m(lt,.51,c,Oe,qe,0,"z"),m(.67,.54,u,Oe,qe,0,"z");for(let T of[-1,1]){let A=T*.29;y(.72,.055,u,Oe,qe,A),y(.75,.022,c,Oe,qe,A+T*.03),y(.665,.012,p,Oe,qe,A+T*.025);for(let G=0;G<14;G++){let te=G*Math.PI/7,z=[],ue=[];for(let ve=0;ve<=16;ve++){let pt=ve/16,xt=.22+pt*.44,ht=te+.55*pt;for(let Q of[-.15,.15])z.push(Oe+Math.sin(ht+Q)*xt,qe+Math.cos(ht+Q)*xt,A+T*(.018+Math.sin(pt*Math.PI)*.12))}for(let ve=0;ve<16;ve++){let pt=ve*2;ue.push(pt,pt+1,pt+2,pt+1,pt+3,pt+2)}let J=new dt;J.setAttribute("position",new Ae(z,3)),J.setIndex(ue),J.computeVertexNormals(),v.side=zt,g(J,v);let ce=new At(Array.from({length:17},(ve,pt)=>{let xt=pt/16,ht=.22+xt*.44,Q=te+.55*xt-.15;return new w(Oe+Math.sin(Q)*ht,qe+Math.cos(Q)*ht,A+T*(.025+Math.sin(xt*Math.PI)*.12))}));g(new Ct(ce,20,.009,6,!1),p)}m(.215,.07,c,Oe,qe,A+T*.085,"z"),m(.18,.085,u,Oe,qe,A+T*.11,"z")}for(let T=0;T<12;T++){let A=T*Math.PI/6,G=f(.045,.15,.2,u,Oe+Math.cos(A)*.735,qe+Math.sin(A)*.735,0);G.rotation.z=A}i.updateMatrixWorld(!0);for(let T of i.children.slice(gt))Xe.attach(T);Xe.rotation.set(0,Math.PI/2,0),Xe.scale.set(.96/1.24,.96/.86,.96/.95);let ct=Xe.clone(!0);ct.name="garage-turbine-secondary",i.add(ct);let vt=new He;Xe.add(vt);let Ft=s("#829aaa",.92,.24);for(let T of[-.24,-.08,.08,.24])g(new kt(.765,.028,10,80),Ft,0,0,T,vt);for(let T=0;T<8;T++){let A=T*Math.PI/4,G=g(new nt(.025,.025,.025,6),Ft,Math.sin(A)*.73,Math.cos(A)*.73,.35,vt);G.rotation.x=Math.PI/2}let Tt={classic:new He,dual:new He,titanium:new He},on=s("#a9b7c4",.92,.23),un=s("#668bb5",.88,.25);Object.values(Tt).forEach(T=>i.add(T));for(let[T,A]of Object.entries({classic:[0],dual:[-.67,.67],titanium:[-.83,-.57,.57,.83]}))for(let G of A){let te=T==="titanium"?un:on,z=g(new nt(.105,.105,.5,32),te,-2.42,.76,G,Tt[T]);z.rotation.z=Math.PI/2;let ue=g(new nt(.079,.079,.012,32),u,-2.678,.76,G,Tt[T]);ue.rotation.z=Math.PI/2;let J=g(new kt(.094,.012,8,32),te,-2.69,.76,G,Tt[T]);J.rotation.y=Math.PI/2}for(let[T,A]of Object.entries(Tt)){let G=T==="classic"?[0]:[-.67,.67];for(let z of G){let ue=g(new nt(.18,.18,.52,40),on,-2.19,.76,z,A);ue.rotation.z=Math.PI/2;for(let J of[-2.36,-2.04]){let ce=g(new kt(.184,.016,8,40),u,J,.76,z,A);ce.rotation.y=Math.PI/2,g(new st(.07,.19,.07),on,J,.94,z,A)}}let te=T==="classic"?[0]:T==="dual"?[-.67,.67]:[-.83,-.57,.57,.83];for(let z of te){let ue=g(new nt(.077,.077,.11,32,1,!0),s("#151c23",.35,.65),-2.63,.76,z,A);ue.rotation.z=Math.PI/2;let J=g(new kt(.107,.018,10,40),T==="titanium"?un:on,-2.57,.76,z,A);if(J.rotation.y=Math.PI/2,T==="titanium")for(let[ce,ve]of[[-2.65,"#6575ba"],[-2.61,"#9f746a"],[-2.58,"#c0a474"]]){let pt=g(new kt(.106,.008,6,40),s(ve,.85,.3),ce,.76,z,A);pt.rotation.y=Math.PI/2}}}for(let T of[-1,1]){let A=new At([new w(-2.16,1.46,T*.65),new w(-1.94,1.66,T*.69),new w(-1.3,1.59,T*.64),new w(-.98,1.47,T*.7)]);g(new Ct(A,32,.022,8,!1),c),f(.34,.06,.14,c,-1.84,1.48,T*.4)}for(let T of[-1,1]){let A=new At([new w(-2.45,1.1,T*.7),new w(-2.43,1.36,T*.72),new w(-2.19,1.55,T*.7),new w(-1.9,1.55,T*.68)]);g(new Ct(A,40,.075,14,!1),u),g(new Ct(A,40,.019,10,!1),c);for(let G of[-2.2,-1.96]){let te=new At([new w(G,1.43,T*.48),new w(G,1.63,T*.6),new w(G+.24,1.57,T*.82)]);g(new Ct(te,24,.017,8,!1),c)}}let Xn=i.children.length,Ii=[],_n=[],Pi=[];for(let T=0;T<=48;T++){let A=-.92+T*1.84/48;for(let G of[.64,1.23])_n.push(2.57-.28*(Math.sin(A)*1.25/1.1)**2,G,Math.sin(A)*1.25)}for(let T=0;T<48;T++){let A=T*2;Pi.push(A,A+2,A+1,A+1,A+2,A+3)}let ji=new dt;ji.setAttribute("position",new Ae(_n,3)),ji.setIndex(Pi),ji.computeVertexNormals();let U=s("#00453f",.72,.14);U.clearcoat=1,U.side=zt,g(ji,U);for(let T of[.635,1.225]){let A=Array.from({length:65},(G,te)=>{let z=-1.04+te*2.08/64;return new w(2.57-.28*(z/1.1)**2,T,z)});g(new Ct(new At(A),80,.034,12,!1),c)}for(let T of[-1,1]){let A=T*1,G=2.57-.28*(A/1.1)**2,te=new At([new w(G-.04,.635,A),new w(G+.05,.78,A),new w(G+.065,1.12,A),new w(G-.04,1.25,A)]);g(new Ct(te,32,.065,12,!1),c);for(let z of[.91,1.065]){let ue=Array.from({length:16},(J,ce)=>{let ve=T*(.51+ce*.41/15);return new w(2.57-.28*(ve/1.1)**2+.018,z,ve)});Ii.push(g(new Ct(new At(ue),24,.017,8,!1),p))}}let le=i.children.length,ge=[];for(let T=0;T<2;T++){let A=new He;A.name="hood-playing-card-"+T,A.position.set(1.66+T*.08,1.495+T*.014,T?.23:-.23),A.rotation.set(-Math.PI/2,0,T?-.18:.18),i.add(A);let G=_(.54,.76,.035),te=new jt(G,{depth:.004,bevelEnabled:!1,curveSegments:10});te.translate(0,0,-.004);let z=g(te,new Et({color:"#e1d8c4",roughness:.94,metalness:0}),0,0,0,A);z.castShadow=!1,z.receiveShadow=!1;let ue=new Xt(n.cardCanvas(e.cards,T));ue.colorSpace=yt,ue.anisotropy=16;let J=new yn({map:ue,transparent:!0,alphaTest:.1,toneMapped:!1,side:zt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});J.userData.style=e.cards,ge.push(J);let ce=g(new Kt(.54,.76),J,0,0,.0015,A);ce.name="printed-card-face-"+T,ce.castShadow=!1,ce.receiveShadow=!1}let Ie=i.children.slice(le);M.push(...i.children.slice(Xn));let pe=new Et({map:new Xt(n.plateCanvas(e)),roughness:.6}),Be=[];for(let T of[-1,1]){let A=g(new Kt(.79,.463),pe,T*2.605,1.01,0);A.rotation.y=T*Math.PI/2,Be.push({plate:A,sign:T}),T>0&&M.push(A)}let et=[],De={},je=s("#7d8c98",.82,.28),$e=s("#202a32",.45,.38),St=s("#a7c6d5",.98,.055),Ye=s("#182029",.35,.48);Ye.bumpMap=Y("#888888",.2),Ye.bumpScale=.001;function ze(T,A,G,te,z,ue,J,ce,ve){let pt=new jt(_(T,A,te),{depth:G,bevelEnabled:!0,bevelSize:Math.min(.012,G*.2),bevelThickness:Math.min(.012,G*.2),bevelSegments:3,curveSegments:12});return pt.translate(0,0,-G/2),g(pt,z,ue,J,ce,ve)}function at(T,A,G,te){return g(new Ct(new At(T.map(z=>new w(...z))),40,A,12,!1),G,0,0,0,te)}function dn(T,A,G,te){let z=g(new nt(.014,.014,.014,6),je,T,A,G,te);z.rotation.x=Math.PI/2}function Tn(T,A,G,te,z,ue){let J=new qt;J.moveTo(-te*.5,0),J.bezierCurveTo(-te*.52,.055,-te*.12,.07,te*.5,.008),J.quadraticCurveTo(te*.05,-.025,-te*.5,0);let ce=new jt(J,{depth:G,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:3,curveSegments:16});ce.translate(0,0,-G/2);let ve=g(ce,z,T,A,0,ue);return ve.rotation.z=-.08,ve}for(let T of["mirrors","frontBumper","rearBumper","sideSkirts","spoiler"]){De[T]={};for(let A of T==="spoiler"?["lip","sport","gt","double"]:["club","sport","round","rally","aero"]){let G=new He;i.add(G),De[T][A]=G;let te=["sport","aero"].includes(A)?Ye:je;if(T==="spoiler"){i.remove(G);let z=gu(A,{paint:a,carbon:Ye,metal:je});i.add(z),De.spoiler[A]=z;continue}if(T==="mirrors")for(let z of[-1,1]){let ue=new He;G.add(ue),et.push({group:ue,sign:z});let J=A==="aero",ce=J?1.68:A==="round"?1.96:1.86,ve=z*(J?1.47:1.53),pt=.77;ze(.18,.08,.15,.035,$e,.64,1.46,z*1.19,ue),at([[.64,1.47,z*1.19],[.62,1.62,z*1.32],[pt,ce-.07,ve]],J?.023:.029,te,ue);let xt=g(new Gt(.046,16,12),$e,pt,ce-.065,ve,ue);if(A==="round"){g(new Gt(1,32,20),je,pt,ce,ve,ue).scale.set(.065,.15,.15);let Q=g(new ti(.13,48),St,pt-.056,ce,ve,ue);Q.rotation.y=-Math.PI/2,Q.castShadow=!1;let xe=g(new kt(.136,.009,8,48),je,pt-.06,ce,ve,ue);xe.rotation.y=Math.PI/2}else{let ht=J?.52:A==="sport"?.43:.38,Q=J?.11:A==="sport"?.26:.22,xe=ze(ht,Q,.095,A==="sport"?.018:J?.045:.075,A==="club"?je:Ye,pt,ce,ve,ue);xe.rotation.y=Math.PI/2;let We=g(new lr(_(ht-.045,Q-.035,.05)),St,pt-.061,ce,ve,ue);We.rotation.y=-Math.PI/2,We.castShadow=!1,We.receiveShadow=!1;let it=_(ht-.028,Q-.018,.055).getPoints(24).map(ot=>[pt-.058,ce+ot.y,ve+ot.x]);it.push(it[0]),at(it,.006,je,ue)}}else if(T==="sideSkirts")for(let z of[-1,1]){let ue=ze(A==="aero"?2.75:2.3,A==="aero"?.27:A==="sport"?.19:.12,A==="rally"?.48:A==="aero"?.32:A==="sport"?.23:.13,.05,A==="club"||A==="rally"?te:Ye,0,.59,z*1.24,G);if(A==="rally")for(let J of[-.84,-.42,0,.42,.84]){let ce=ze(.13,.018,.25,.018,$e,J,.67,z*1.24,G)}else at([[-1.08,.54,z*1.3],[0,.53,z*1.32],[1.08,.54,z*1.3]],.009,p,G);for(let J of[-.87,.87])ze(.12,.14,.16,.025,$e,J,.65,z*1.2,G),dn(J,.61,z*1.33,G);if(A==="sport"){let J=ze(.46,.24,.035,.02,Ye,-.96,.69,z*1.4,G);J.rotation.z=-.25}if(A==="aero")for(let J of[-.95,-.4,.25,.95]){let ce=ze(.24,.12,.025,.025,Ye,J,.57,z*1.35,G);ce.rotation.z=J>0?.2:-.2}}else{let z=T==="frontBumper"?1:-1,ue=[[z*2.26,.66,-.92],[z*2.58,.65,-.7],[z*2.67,.65,0],[z*2.58,.65,.7],[z*2.26,.66,.92]];A!=="aero"&&at(ue,A==="sport"?.061:.047,te,G);for(let J of[-.67,.67]){at([[z*2.31,.74,J],[z*2.5,.68,J]],.032,$e,G);let ce=ze(.16,.12,.13,.035,$e,z*2.51,.67,J,G)}if(A==="aero"){let J=ze(.38,.045,1.94,.07,Ye,z*2.48,.5,0,G);for(let ce of[-.7,-.27,.27,.7])ze(.27,.12,.022,.025,$e,z*2.48,.55,ce,G);at([[z*2.4,.52,-.91],[z*2.64,.52,0],[z*2.4,.52,.91]],.008,je,G)}if(A==="club"||A==="rally"){at([[z*2.5,.67,-.59],[z*2.58,1.08,-.48],[z*2.61,1.14,.48],[z*2.5,.67,.59]],.04,je,G);let J=ze(.1,.28,A==="rally"?1.12:.79,.04,te,z*2.6,.64,0,G);for(let ce of[-.3,-.1,.1,.3]){let ve=g(new ti(.035,16),u,z*2.66,.64,ce,G);ve.rotation.y=z*Math.PI/2}}if(A==="rally")for(let J of[-.72,.72])at([[z*2.53,.65,J-.14],[z*2.56,.94,J-.14],[z*2.55,1.04,J],[z*2.56,.94,J+.14],[z*2.53,.65,J+.14]],.036,je,G);if(A==="sport")for(let J of[-.67,.67]){let ce=ze(.2,.13,.14,.045,$e,z*2.56,.66,J,G)}if(T==="rearBumper"&&A==="aero")for(let J of[-.7,-.35,0,.35,.7]){let ce=ze(.27,.15,.025,.025,Ye,-2.46,.48,J,G);ce.rotation.z=.12}}}}let $t=s("#b9e4f5",.28,.17);$t.emissive.set("#b9e4f5"),$t.emissiveIntensity=1.8;let Dt=s("#ffdda0",.2,.2);Dt.emissive.set("#ffe0a8"),Dt.emissiveIntensity=1.25;for(let T of["frontBumper","rearBumper"])for(let[A,G,te]of[["streetLow",2.1,.12],["driftWide",2.3,.16],["trackGT",2.36,.22],["sport",2.24,.18]]){let z=new He;De[T][A]&&i.remove(De[T][A]),i.add(z),De[T][A]=z;let ue=T==="frontBumper"?1:-1,J=T==="rearBumper",ce=A==="trackGT"?.6:A==="driftWide"?.58:.49,ve=.82,pt=J?[[0,A==="trackGT"?1.36:1.08]]:A==="driftWide"?[[0,1.2],[-.94,.32],[.94,.32]]:A==="trackGT"?[[0,1.08],[-.91,.35],[.91,.35]]:[[0,.98],[-.79,.31],[.79,.31]],xt=A==="driftWide"?.35:A==="trackGT"?.33:.27,ht=_(G,ce,.1);for(let[ft,tt]of pt){let wt=_(tt,xt,.045,Vn);ht.holes.push(new Vn(wt.getPoints(24).map(Ht=>new be(Ht.x+ft,Ht.y))))}let Q=new jt(ht,{depth:te,bevelEnabled:!0,bevelSize:.025,bevelThickness:.018,bevelSegments:4,curveSegments:32}),xe=Q.attributes.position;for(let ft=0;ft<xe.count;ft++){let tt=xe.getX(ft),wt=xe.getY(ft),Ht=xe.getZ(ft);xe.setXYZ(ft,ue*(2.64+Ht-.34*(tt/(G/2))**2),ve+wt,tt)}Q.computeVertexNormals(),g(Q,a,0,0,0,z);for(let[ft,tt]of pt){let wt=_(tt+.025,xt+.025,.045).getPoints(48).map(bn=>{let cn=bn.x+ft;return[ue*(2.64+te+.022-.34*(cn/(G/2))**2),ve+bn.y,cn]});wt.push(wt[0]),at(wt,.014,c,z);let Ht=[];for(let bn of[-1,1])for(let cn=-tt;cn<tt;cn+=.055){let xi=[];for(let en=0;en<=20;en++){let Rn=-xt*.43+en*xt*.86/20,Mi=cn+bn*Rn;Math.abs(Mi)<tt/2-.035&&xi.push([ue*(2.665-.34*((ft+Mi)/(G/2))**2),ve+Rn,ft+Mi])}for(let en=1;en<xi.length;en++)Ht.push(...xi[en-1],...xi[en])}let xn=new dt;xn.setAttribute("position",new Ae(Ht,3)),z.add(new Kr(xn,new wr({color:"#7d8c98"})))}let We=Array.from({length:41},(ft,tt)=>{let wt=-G/2+.04+tt*(G-.08)/40;return[ue*(2.64+te+.018-.34*(wt/(G/2))**2),ve+ce/2-.02,wt]});at(We,.018,c,z);for(let[ft,tt]of pt){let wt=[],Ht=[];for(let bn=0;bn<=24;bn++){let cn=ft-tt/2-.01+bn*(tt+.02)/24,xi=ue*(2.64-.34*(cn/(G/2))**2);for(let en of[-xt/2-.01,xt/2+.01])wt.push(xi,ve+en,cn)}for(let bn=0;bn<24;bn++){let cn=bn*2;Ht.push(...ue>0?[cn,cn+1,cn+2,cn+1,cn+3,cn+2]:[cn,cn+2,cn+1,cn+1,cn+2,cn+3])}let xn=new dt;xn.setAttribute("position",new Ae(wt,3)),xn.setIndex(Ht),xn.computeVertexNormals(),g(xn,u,0,0,0,z)}let it=Array.from({length:41},(ft,tt)=>{let wt=-G/2+tt*G/40;return[ue*(2.65+te+.045-.34*(wt/(G/2))**2),ve-ce/2-.025,wt]});at(it,A==="trackGT"?.028:.019,Ye,z);let ot=new dt,Ut=[],Yt=[];for(let[ft,tt,wt]of it)Ut.push(ft,tt,wt,ft-ue*.17,tt+.005,wt);for(let ft=0;ft<40;ft++){let tt=ft*2;Yt.push(tt,tt+1,tt+2,tt+1,tt+3,tt+2)}if(ot.setAttribute("position",new Ae(Ut,3)),ot.setIndex(Yt),ot.computeVertexNormals(),g(ot,Ye,0,0,0,z),T==="rearBumper")for(let ft=0;ft<(A==="trackGT"?5:3);ft++){let tt=(ft-(A==="trackGT"?2:1))*.3,wt=ze(.46,.19,.025,.008,Ye,-2.76,ve-ce/2-.035,tt,z);wt.rotation.z=-.12}else if(A==="trackGT"){for(let ft of[-.36,.36]){let tt=ze(.38,.27,.035,.012,Ye,2.94,ve-ce/2+.045,ft,z);tt.rotation.z=-.32,ze(.27,.027,.13,.008,Ye,3.02,ve-ce/2-.075,ft,z)}for(let ft of[-.96,.96]){let tt=ze(.29,.16,.025,.008,Ye,2.78,ve-ce/2+.01,ft,z);tt.rotation.z=.08}}if(J)for(let ft of[-1,1])for(let tt=0;tt<(A==="sport"?2:1);tt++){let wt=ft*(.78+tt*.15),Ht=g(new nt(.067,.067,.16,32,1,!0),je,-2.77,.77,wt,z);Ht.rotation.z=Math.PI/2;let xn=g(new ti(.056,24),u,-2.86,.77,wt,z);xn.rotation.y=-Math.PI/2}for(let ft of[-1,1]){let tt=ft*(G/2-.055),wt=ue*(2.64+te-.3);at([[wt,ve-ce/2+.065,tt],[wt-ue*.1,ve,tt+ft*.035],[wt-ue*.2,ve+ce/2-.065,tt-ft*.015]],.043,a,z),at([[wt+ue*.025,ve-ce/2+.04,tt-ft*.025],[wt+ue*.035,ve,tt-ft*.025],[wt+ue*.025,ve+ce/2-.04,tt-ft*.025]],.012,c,z)}}for(let T of["formula","formulaPro","formulaElite"]){let A=df(T,{paint:a,carbon:Ye,metal:je,accent:c});i.add(A),De.frontBumper[T]=A}for(let T of["rearBumper","sideSkirts","spoiler"])for(let A of["formula","formulaPro"]){let G=new He;G.name=T+"-"+A,i.add(G),De[T][A]=G;let te=A==="formulaPro";if(T==="rearBumper"){ze(.48,.16,te?2.3:2.05,.03,Ye,-2.47,.45,0,G);for(let z=-3;z<=3;z++){let ue=ze(.64,.23,.025,.01,Ye,-2.48,.44,z*.3,G);ue.rotation.z=-.15}for(let z of[-1,1])at([[-2.2,.54,z*1],[-2.65,.62,z*1.1]],.025,a,G)}else if(T==="sideSkirts")for(let z of[-1,1]){let ue=ze(2.35,te?.42:.33,.34,.08,a,-.15,.83,z*1.3,G);ue.rotation.z=-.045,ze(2.65,.055,.48,.025,Ye,-.06,.58,z*1.3,G),ze(.07,.21,.24,.035,u,.96,.87,z*1.3,G);for(let J=0;J<(te?3:1);J++)ze(.35,.11,.025,.01,Ye,.48-J*.32,.65,z*1.53,G)}else{i.remove(G);let z=gu(A,{paint:a,carbon:Ye,metal:je});i.add(z),De.spoiler[A]=z}}De.headlights={};for(let T of["round","projector","rally","matrix"]){let A=new He;i.add(A),De.headlights[T]=A;for(let G of[-1,1]){let te=G*.74,z=2.57-.28*(te/1.1)**2+.07,ue=1.075;if(T==="matrix"){let J=ze(.4,.2,.075,.045,$e,z,ue,te,A);J.rotation.y=Math.PI/2;let ce=ze(.35,.15,.01,.035,u,z+.05,ue,te,A);ce.rotation.y=Math.PI/2;for(let ve=0;ve<4;ve++){let pt=ze(.06,.1,.012,.017,$t,z+.065,ue,te-.128+ve*.085,A);pt.rotation.y=Math.PI/2,pt.castShadow=!1}}else{let J=T==="rally"?.16:T==="round"?.14:.135,ce=g(new nt(J+.027,J+.02,.095,48),$e,z,ue,te,A);ce.rotation.z=Math.PI/2;let ve=g(new kt(J+.008,.01,10,48),je,z+.054,ue,te,A);ve.rotation.y=Math.PI/2;let pt=g(new Gt(1,32,20),T==="round"||T==="rally"?Dt:$t,z+.055,ue,te,A);if(pt.scale.set(.025,J,J),pt.castShadow=!1,T==="projector"){let xt=g(new kt(J*.8,.008,8,48),$t,z+.076,ue,te,A);xt.rotation.y=Math.PI/2,g(new Gt(1,24,16),St,z+.081,ue,te,A).scale.set(.022,J*.53,J*.53)}if(T==="rally")for(let xt of[-.07,0,.07]){let ht=Math.sqrt(J*J-xt*xt);at([[z+.09,ue-ht,te+xt],[z+.1,ue,te+xt],[z+.09,ue+ht,te+xt]],.009,$e,A)}}}}for(let[T,A]of Object.entries(n.streetHeadlights)){let G=new He;i.add(G),De.headlights[T]=G;let te=s(A.color,.12,.22);te.emissive.set(A.color),te.emissiveIntensity=A.smoke?.35:1.1;let z=s(A.smoke?"#1c3348":"#83b6d5",.45,.12);for(let ue of[-1,1]){let J=ue*.72,ce=2.57-.28*(J/1.1)**2+.07,ve=1.075;if(A.shape==="sportHousing"){let ht=new qt;ht.moveTo(-.29,.12),ht.lineTo(.23,.09),ht.quadraticCurveTo(.32,.02,.26,-.13),ht.lineTo(-.25,-.14),ht.closePath();let Q=g(new jt(ht,{depth:.09,bevelEnabled:!0,bevelSize:.018,bevelThickness:.018,bevelSegments:3,steps:1}),$e,ce+.02,ve,J,G);Q.rotation.y=Math.PI/2;for(let xe=0;xe<2;xe++){let We=J+(xe-.5)*.24;if(g(new Gt(1,24,16),z,ce+.13,ve,We,G).scale.set(.022,.067,.067),A.signature==="rings"){let ot=g(new kt(.086,.01,10,48),te,ce+.155,ve,We,G);ot.rotation.y=Math.PI/2}if(A.signature==="doubleL"&&at([[ce+.155,ve+.075,We-.085],[ce+.155,ve-.075,We-.085],[ce+.155,ve-.075,We+.075]],.012,te,G),A.signature==="pixels")for(let ot=0;ot<3;ot++)g(new st(.014,.026,.026),te,ce+.155,ve+.09,We-.055+ot*.055,G)}A.signature==="arc"&&at([[ce+.155,ve-.09,J-.25],[ce+.155,ve+.1,J-.25],[ce+.155,ve+.12,J],[ce+.155,ve+.07,J+.25]],.012,te,G);continue}let pt=ze(.47,.25,.1,.04,$e,ce,ve,J,G);pt.rotation.y=Math.PI/2;for(let ht of[-.18,.18]){g(new st(.1,.07,.035),je,ce-.035,ve-.15,J+ht,G);let Q=g(new nt(.012,.012,.018,12),c,ce+.02,ve-.13,J+ht,G);Q.rotation.z=Math.PI/2}if(["doubleU","brow","triBeam"].includes(A.shape)){let ht=A.shape==="doubleU"?2:1;for(let Q=0;Q<ht;Q++){let xe=J+(Q-(ht-1)/2)*.21;if(g(new Gt(1,24,16),z,ce+.073,ve,xe,G).scale.set(.019,.067,.067),A.shape==="doubleU")at([[ce+.1,ve+.075,xe-.08],[ce+.1,ve-.04,xe-.08],[ce+.1,ve-.08,xe-.045],[ce+.1,ve-.08,xe+.045],[ce+.1,ve-.04,xe+.08],[ce+.1,ve+.075,xe+.08]],.01,te,G);else if(A.shape==="brow"){at([[ce+.1,ve+.055,xe-.19],[ce+.1,ve+.093,xe-.14],[ce+.1,ve+.093,xe+.19]],.011,te,G);let it=g(new kt(.068,.006,8,32),te,ce+.095,ve-.015,xe,G);it.rotation.y=Math.PI/2}else for(let it=0;it<3;it++){let ot=it*Math.PI*2/3-Math.PI/2;at([[ce+.102,ve+Math.sin(ot)*.025,xe+Math.cos(ot)*.025],[ce+.102,ve+Math.sin(ot)*.1,xe+Math.cos(ot)*.1]],.011,te,G)}}continue}if(A.shape==="bar"){for(let[ht,Q,xe]of[[.035,.41,.025],[-.045,.33,.012]]){let We=ze(Q,xe,.014,.006,te,ce+.064,ve+ht,J,G);We.rotation.y=Math.PI/2,We.castShadow=!1}continue}if(A.shape==="square"){let ht=ze(.37,.17,.024,.015,te,ce+.065,ve,J,G);ht.rotation.y=Math.PI/2;for(let Q=0;Q<7;Q++)g(new st(.006,.16,.004),z,ce+.082,ve,J-.15+Q*.05,G);continue}let xt=A.count===3?.062:A.count===2?.087:.106;for(let ht=0;ht<A.count;ht++){let Q=J+(ht-(A.count-1)/2)*(A.count===3?.14:.205),xe=g(new nt(xt+.014,xt+.02,.09,A.shape==="hex"?6:40),u,ce+.035,ve,Q,G);xe.rotation.z=Math.PI/2;let We=g(new kt(xt,.009,8,A.shape==="hex"?6:48),te,ce+.09,ve,Q,G);We.rotation.y=Math.PI/2,We.castShadow=!1;let it=g(new Gt(1,24,16),A.projector?z:te,ce+.077,ve,Q,G);if(it.scale.set(.018,xt*.74,xt*.74),it.castShadow=!1,A.projector&&g(new Gt(1,16,12),te,ce+.092,ve,Q,G).scale.set(.006,xt*.31,xt*.31),A.cross||A.guard)for(let ot of[-1,1])at([[ce+.11,ve-xt*.74,Q-ot*xt*.74],[ce+.115,ve,Q],[ce+.11,ve+xt*.74,Q+ot*xt*.74]],.009,$e,G)}}}let pn={};for(let T of["club","sport","rally","chrome","aero"]){let A=[];pn[T]=A;for(let{wheelGroup:G,sign:te}of j){let z=new He;G.add(z),A.push(z);let ue=T==="aero"?.94:T==="rally"?1.02:T==="chrome"?.85:.88,J=T==="aero"||T==="rally"?.9:T==="sport"?.48:T==="chrome"?.38:.62,ce=T==="aero"?1.65:T==="rally"?1.4:T==="sport"?.66:T==="chrome"?1.03:1.2,ve=[],pt=[];for(let xe=0;xe<=48;xe++){let We=-ce+xe*ce*2/48;for(let it of[-J/2,J/2])ve.push(Math.sin(We)*ue,Math.cos(We)*ue,it)}for(let xe=0;xe<48;xe++){let We=xe*2;pt.push(We,We+1,We+2,We+1,We+3,We+2)}let xt=new dt;xt.setAttribute("position",new Ae(ve,3)),xt.setIndex(pt),xt.computeVertexNormals();let Q=(T==="chrome"?je:T==="club"?a:Ye).clone();Q.side=zt,g(xt,Q,0,0,0,z);for(let xe of[-1,1]){let We=Array.from({length:49},(it,ot)=>{let Ut=-ce+ot*ce*2/48;return[Math.sin(Ut)*ue,Math.cos(Ut)*ue,xe*J/2]});at(We,.012,T==="aero"?c:T==="chrome"?je:$e,z)}for(let xe of[-1,1])at([[0,0,-te*.28],[xe*.28,.42,-te*.31],[xe*.49,.68,-te*.31]],.022,$e,z),dn(xe*.49,.68,-te*.32,z);if(T==="rally"){ze(.12,.52,J,.025,$e,-.97,.12,0,z);for(let xe of[-1,1])for(let We of[-J/2,J/2])dn(xe*.64,.76,We,z)}if(T==="sport")for(let xe of[-J/2,J/2])at([[-.5,.73,xe],[0,.9,xe],[.5,.73,xe]],.018,c,z);if(T==="aero"){for(let xe of[-1,1]){let We=new qt;We.moveTo(-.91,.1),We.quadraticCurveTo(-.97,.94,0,.98),We.quadraticCurveTo(.97,.94,.91,.1),We.lineTo(.7,.1),We.quadraticCurveTo(.66,.72,0,.75),We.quadraticCurveTo(-.66,.72,-.7,.1),We.closePath(),g(new jt(We,{depth:.025,bevelEnabled:!1}),Ye,0,0,xe*J/2,z)}for(let xe=0;xe<4;xe++)ze(.045,.025,J*.65,.006,u,-.28+xe*.18,.948,0,z)}z.userData.shell=Q}}De.windshield={};for(let[T,A,G,te]of[["deflector",.42,"#b6e3eb",.18],["sport",.82,"#a9d5e7",.23],["touring",1.08,"#c1e3ed",.17],["smoke",.96,"#455f7a",.4],["iridium",1.08,"#8b8dc3",.3],["highClear",1.15,"#c5e8ef",.18],["highSmoke",1.28,"#597187",.38],["grandTour",1.5,"#b8e0e9",.2],["highIridium",1.4,"#9d91ce",.3]]){let ue=function(it,ot){let Ut=["touring","grandTour"].includes(T),Yt=["sport","iridium"].includes(T),ft=(Ut?1.1:T==="deflector"?.78:Yt?.88:.94)*(1-(Yt?.28:Ut?.04:.13)*ot),tt=1-it*it;return[1.32+(Ut?.34:.23)*tt-A*(Yt?.48:.32)*ot,1.5+A*ot*(Yt?.72+.28*tt:.84+.16*tt),it*ft]},z=new He;i.add(z),De.windshield[T]=z;let J=[],ce=[],ve=40,pt=16;for(let it=0;it<=pt;it++)for(let ot=0;ot<=ve;ot++)J.push(...ue(-1+ot*2/ve,it/pt));for(let it=0;it<pt;it++)for(let ot=0;ot<ve;ot++){let Ut=it*(ve+1)+ot;ce.push(Ut,Ut+1,Ut+ve+1,Ut+1,Ut+ve+2,Ut+ve+1)}let xt=new dt;xt.setAttribute("position",new Ae(J,3)),xt.setIndex(ce),xt.computeVertexNormals();let ht=new Jt({color:G,metalness:.05,roughness:.075,transparent:!0,opacity:te,depthWrite:!1,side:zt,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:.65});z.userData.glass=ht,z.userData.originalTint={color:G,opacity:te};let Q=g(xt,ht,0,0,0,z);Q.castShadow=!1,Q.receiveShadow=!1,Q.renderOrder=3;let xe=["smoke","highSmoke"].includes(T)?$e:je;at(Array.from({length:41},(it,ot)=>{let Ut=ue(-1+ot/20,0);return Ut[1]-=.04,Ut}),.045,$e,z);for(let it of[0,1])at(Array.from({length:41},(ot,Ut)=>ue(-1+Ut/20,it)),it===0?.017:.009,xe,z);for(let it of[-1,1]){at(Array.from({length:17},(Yt,ft)=>ue(it,ft/16)),.011,xe,z);let ot=ue(it,0);ze(.26,.12,.23,.025,$e,ot[0],ot[1]-.06,ot[2],z),at([[.99,1.44,it*1.12],[1.18,1.44,it*1.02],ot],.032,xe,z);let Ut=g(new nt(.013,.013,.018,6),je,ot[0]+.04,ot[1]+.014,ot[2],z)}let We=new yn({color:"#ddf4ff",transparent:!0,opacity:.2,depthWrite:!1});for(let it of[-.77,-.69]){let ot=Array.from({length:13},(Yt,ft)=>{let tt=ue(it,.18+ft*.058);return tt[0]+=.004,tt}),Ut=at(ot,.003,We,z);Ut.castShadow=!1,Ut.receiveShadow=!1,Ut.renderOrder=4}}for(let T of Object.values(De.windshield))T.userData.mountRearX=us([T],T).min.x;let rn=new He;for(let T of i.children.slice())T.userData.groundWheel||rn.add(T);i.add(rn);let It=s("#b8c7d6",.72,.27),bt=new He,Kn=[];i.add(bt);for(let T of[-1.72,1.72])for(let A of[-1,1]){let G=new He;G.position.set(T,.52,A*1.12),bt.add(G);let te=Array.from({length:193},(ht,Q)=>{let xe=Q/192,We=xe*Math.PI*14;return new w(Math.cos(We)*.071,.055+xe*.36,Math.sin(We)*.071)}),z=g(new Ct(new At(te),192,.014,10,!1),It,0,0,0,G);g(new nt(.039,.039,.23,24),$e,0,.14,0,G);let ue=g(new nt(.018,.018,.28,20),je,0,.34,0,G),J=new He;J.position.y=.47,G.add(J);for(let[ht,Q]of[[G,.04],[J,-.015]])g(new nt(.095,.095,.026,32),je,0,Q,0,ht),g(new nt(.068,.068,.018,24),$e,0,Q+.02,0,ht);g(new st(.14,.075,.18),$e,0,.025,A*.035,G),g(new st(.16,.075,.22),$e,0,0,-A*.075,J);let ce=new w(T,.56,A*1.12),ve=new w(T,.81,A*1.43),pt=ve.clone().sub(ce);g(new nt(.026,.026,pt.length(),16),$e,...ce.clone().add(ve).multiplyScalar(.5).toArray(),bt).quaternion.setFromUnitVectors(new w(0,1,0),pt.normalize()),Kn.push({coil:z,rod:ue,upper:J})}De.brakes={};for(let T of["stock","red","gold","ceramic"]){let A=new He;i.add(A),De.brakes[T]=A;for(let{wheelGroup:G,sign:te}of j){let z=mu(T);z.position.z=te*.165,te<0&&(z.rotation.y=Math.PI),G.add(z),A.userData.brakeAssemblies??=[],A.userData.brakeAssemblies.push(z)}}De.nitrous={};let pr=document.createElement("canvas");pr.width=512,pr.height=256;let En=pr.getContext("2d");En.fillStyle="#101923",En.fillRect(0,0,512,256),En.strokeStyle="#e8e1cc",En.lineWidth=8,En.strokeRect(10,10,492,236),En.fillStyle="#f5f2e8",En.textAlign="center",En.font="italic bold 106px Arial",En.fillText("N\u2082O",256,117),En.font="bold 24px Arial",En.fillText("NITROUS OXIDE",256,159),En.fillStyle="#d9b36b",En.font="bold 18px Arial",En.fillText("RACING SYSTEM \xB7 2.5 LB",256,195);for(let T=0;T<42;T++)En.fillRect(165+T*4,212,T%3+1,17);let ci=new Xt(pr);ci.colorSpace=yt,ci.anisotropy=8;let jn=document.createElement("canvas");jn.width=jn.height=128;let Qt=jn.getContext("2d");Qt.fillStyle="#eee9dc",Qt.fillRect(0,0,128,128),Qt.translate(64,64),Qt.strokeStyle="#17202a";for(let T=0;T<=20;T++){let A=-Math.PI*.8+T*Math.PI*1.6/20;Qt.lineWidth=T%5?2:4,Qt.beginPath(),Qt.moveTo(Math.sin(A)*43,-Math.cos(A)*43),Qt.lineTo(Math.sin(A)*(T%5?49:53),-Math.cos(A)*(T%5?49:53)),Qt.stroke()}Qt.fillStyle="#293541",Qt.textAlign="center",Qt.font="bold 14px Arial",Qt.fillText("PSI",0,30),Qt.strokeStyle="#c92737",Qt.lineWidth=4,Qt.beginPath(),Qt.moveTo(-9,12),Qt.lineTo(26,-31),Qt.stroke(),Qt.fillStyle="#25313a",Qt.beginPath(),Qt.arc(0,0,6,0,Math.PI*2),Qt.fill();let hi=new Xt(jn);hi.colorSpace=yt;for(let T of["blue","twin","triple"]){let A=new He;A.name="nitrous-"+T,i.add(A),De.nitrous[T]=A;let G=s(n.item("nitrous",T).color,.65,.27),te=T==="triple"?3:T==="twin"?2:1,z=1.49,ue=-1.3,J=.37,ce=s("#b4924f",.8,.3),ve=s("#a5b2bd",.85,.24),pt=s("#1b2028",.08,.85),xt=s("#ab2635",.35,.4);for(let ht of[-1.52,-1.13]){ze(.095,.05,te*J+.04,.015,u,ht,1.29,0,A);for(let Q of[-1,1]){let xe=Q*(te*J/2-.02);g(new nt(.024,.024,.023,6),ve,ht,1.327,xe,A)}}for(let ht=0;ht<te;ht++){let Q=(ht-(te-1)/2)*J,xe=[[0,-.4],[.075,-.395],[.12,-.37],[.144,-.32],[.145,-.26],[.145,.2],[.14,.25],[.12,.29],[.085,.32],[.045,.34],[.041,.385],[0,.385]].map(([en,Rn])=>new be(en,Rn)),We=g(new or(xe,40),G,ue,z,Q,A);We.rotation.z=-Math.PI/2;for(let en of[-1.52,-1.13]){ze(.11,.095,.27,.025,pt,en,1.35,Q,A);let Rn=g(new kt(.152,.013,8,40),ve,en,z,Q,A);Rn.rotation.y=Math.PI/2,ze(.08,.025,.055,.008,ve,en,z+.155,Q,A),g(new nt(.013,.013,.018,6),u,en,z+.179,Q,A)}let it=[],ot=[],Ut=[];for(let en=0;en<2;en++)for(let Rn=0;Rn<=16;Rn++){let Mi=-.91+Rn*1.82/16;if(it.push(ue+(en?.12:-.12),z+Math.cos(Mi)*.147,Q+Math.sin(Mi)*.147),ot.push(en,Rn/16),en&&Rn){let Ti=17+Rn;Ut.push(Ti-18,Ti-17,Ti,Ti-18,Ti,Ti-1)}}let Yt=new dt;Yt.setAttribute("position",new Ae(it,3)),Yt.setAttribute("uv",new Ae(ot,2)),Yt.setIndex(Ut),Yt.computeVertexNormals();let ft=new Jt({map:ci,roughness:.55,metalness:.05,side:zt});g(Yt,ft,0,0,0,A);let tt=g(new nt(.046,.046,.055,24),ce,-.89,z,Q,A);tt.rotation.z=Math.PI/2,ze(.075,.07,.065,.012,ce,-.845,z,Q,A),g(new nt(.016,.016,.065,16),ve,-.845,z+.045,Q,A);let wt=g(new kt(.052,.012,8,24),xt,-.845,z+.092,Q,A);wt.rotation.x=Math.PI/2;for(let en of[0,Math.PI/3,Math.PI*2/3]){let Rn=ze(.106,.014,.014,.004,xt,-.845,z+.092,Q,A);Rn.rotation.y=en}let Ht=new He;Ht.position.set(-.84,z+.065,Q+.075),Ht.rotation.x=-Math.PI*.32,A.add(Ht);let xn=g(new nt(.057,.057,.03,32),ve,0,0,0,Ht);xn.rotation.x=Math.PI/2;let bn=g(new ti(.047,32),new yn({map:hi}),0,0,.017,Ht),cn=g(new nt(.024,.024,.055,6),ce,-.79,z,Q,A);cn.rotation.z=Math.PI/2,at([[-.76,z,Q],[-.7,z-.02,Q],[-.71,1.3,Q],[-.91,1.24,Q]],.014,pt,A);let xi=g(new nt(.021,.021,.055,12),ve,-.74,z,Q,A);xi.rotation.z=Math.PI/2}ze(.07,.07,te*J,.015,ce,-.91,1.24,0,A),at([[-.91,1.24,0],[-.66,1.16,.12],[-.2,1.1,.39],[.46,1.11,.49]],.016,pt,A)}De.pedals={};for(let T of["classic","aluminium","formula"]){let A=pf(T);i.add(A),De.pedals[T]=A}De.seat={};for(let T of["red","carbon","emerald","ivory"]){let A=yu(T);A.rotation.y=Math.PI/2,A.position.set(-.8,1,0),i.add(A),De.seat[T]=A}let ia=uf(M),ui=$p({paint:a,carbon:Ye,metal:je});i.add(ui.group);function Za(T){for(let{plate:Q,sign:xe}of Be){let We=T[xe>0?"frontBumper":"rearBumper"],it={streetLow:.12,driftWide:.16,trackGT:.22,sport:.18}[We];Q.position.x=xe*(it===void 0?["club","rally"].includes(We)?2.72:2.605:2.64+it+.055),Q.scale.setScalar(it===void 0?1:.72),Q.position.y=it===void 0?1.01:1.3}let A=["formula","formulaPro","formulaElite"].includes(T.frontBumper);ia.set(A),L.forEach(Q=>Q.visible=!A),ui.group.visible=A||T.turbine==="formula",ui.engine.visible=T.turbine==="formula",Re(T);let G=n.glassTints[T.glassTint]||n.glassTints.original;for(let Q of Object.values(De.windshield)){let xe=Q.userData.originalTint;Q.userData.glass.color.set(G.opacity===null?xe.color:G.color),Q.userData.glass.opacity=G.opacity??xe.opacity,Q.userData.glass.iridescence=T.glassTint==="violet"?1:0,Q.userData.glass.iridescenceIOR=1.35,Q.userData.glass.iridescenceThicknessRange=[180,420],Q.userData.glass.roughness=T.glassTint==="black"?.2:.075}let te=(n.wheelDiameters[T.wheelSize]||16)/16,z=(te-1)*(.715/.86),ue={standard:1,wide:1.25,ultra:1.45}[T.tyreWidth]||1;for(let{wheelGroup:Q,sign:xe,tyres:We}of j){Q.scale.set(.88/1.24*te,.88/.86*te,ue/.95),Q.position.y=.715/.86*te,Q.position.z=xe*(1.36+.25*(ue-1));for(let[it,ot]of Object.entries(We))for(let Ut of ot)Ut.visible=it===(T.tyres||"standard")}let J=z+({standard:0,raised:.2,comfort:.12,high:.38,rally:.48,extreme:.6}[T.suspension]||0);for(let[Q,xe]of Object.entries(De))if(Q!=="brakes")for(let We of Object.values(xe))We.parent===i&&(We.userData.mountBaseY??=We.position.y,We.position.y=We.userData.mountBaseY+J);Ii.forEach(Q=>Q.visible=!T.headlights||T.headlights==="classic");for(let[Q,xe]of Object.entries(pn))for(let We of xe)We.visible=T.fenders===Q,Q==="club"&&We.userData.shell.color.set(n.item("paint",T.paint).color);It.color.set(n.item("suspension",T.suspension).color),rn.position.y=J,ui.group.position.y=J-(["formula","aeroPrototype"].includes(T.chassis)?.18:0),bt.visible=J>0,Kn.forEach(({coil:Q,rod:xe,upper:We})=>{Q.scale.y=1+J/.415,xe.scale.y=1+J/.28,xe.position.y=.34+J/2,We.position.y=.47+J});for(let[Q,xe]of Object.entries(De))for(let[We,it]of Object.entries(xe))it.visible=(Q==="pedals"?T.pedals||"classic":T[Q])===We;A&&Object.values(De.headlights).forEach(Q=>Q.visible=!1);for(let[Q,xe]of Object.entries(De.brakes))for(let We of xe.userData.brakeAssemblies||[])We.visible=(T.brakes||"stock")===Q;Object.entries($).forEach(([Q,xe])=>xe.visible=Q===(T.steering||"classic")),Object.entries(Tt).forEach(([Q,xe])=>xe.visible=Q===(T.exhaust||"classic")),vt.visible=T.turbine==="boost",Xe.visible=T.turbine!=="formula";let ce=["twin","twinBig"].includes(T.turbine),ve=T.turbine==="twinBig",pt=ve?.9:ce?.52:T.turbine==="boost"?.96:.9;Xe.scale.set(pt/1.24,pt/.86,pt/.95),Xe.position.set(Oe,qe+(ve?.06:ce?-.2:-.04),ce?ve?-.7:-.44:0),ct.visible=ce,ct.scale.copy(Xe.scale),ct.position.set(Oe,qe+(ve?.06:-.2),ve?.7:.44);let xt=us(T.turbine==="formula"?[ui.engine]:[Xe,ct],rn);for(let Q of Object.values(De.spoiler))Q.userData.fitTurbines(xt);let ht=T.badges||[];if(S.forEach(Q=>Q.visible=!ht.length&&(!T.vinyl||T.vinyl==="none")),ie.forEach(Q=>Q.userData.plane.visible=!ht.length&&(!T.vinyl||T.vinyl==="none")),ae.forEach(({group:Q,mat:xe,back:We,n:it})=>{let ot=ht[it];Q.position.x=(it-(ht.length-1)/2)*.82+.05,Q.visible=!!ot;let Ut=ot+":"+(T.prizeTotal||0);if(!ot||xe.userData.badge===Ut)return;let Yt=new qt,ft=.65/512,tt=(wt,Ht)=>[(wt-256)*ft,(256-Ht)*ft];if(ot==="millionaire"||ot==="day-hero")Yt.absarc(0,0,204*ft,0,Math.PI*2,!1);else if(ot==="rating-top10"){for(let wt=0;wt<6;wt++){let Ht=wt*Math.PI/3-Math.PI/2,xn=tt(256+Math.cos(Ht)*215,256+Math.sin(Ht)*215);wt?Yt.lineTo(...xn):Yt.moveTo(...xn)}Yt.closePath()}else Yt.moveTo(...tt(80,88)),Yt.quadraticCurveTo(...tt(256,0),...tt(432,88)),Yt.lineTo(...tt(420,296)),Yt.quadraticCurveTo(...tt(390,400),...tt(256,465)),Yt.quadraticCurveTo(...tt(122,400),...tt(92,296)),Yt.closePath();We.geometry.dispose(),We.geometry=new jt(Yt,{depth:.035,bevelEnabled:!0,bevelSegments:3,steps:1,bevelSize:.014,bevelThickness:.012,curveSegments:24}),xe.map?.dispose(),xe.map=new Xt(n.badgeCanvas(ot,T)),xe.map.colorSpace=yt,xe.map.anisotropy=16,xe.emissive.set("#ffffff"),xe.emissiveMap=xe.map,xe.emissiveIntensity=.35,xe.userData.badge=Ut,xe.needsUpdate=!0}),a.color.set(n.item("paint",T.paint).color),o.color.copy(a.color).multiplyScalar(.45),h.color.set(n.wheelPaintColor(T)),V!==T.wheels){for(let Q of E)Q.removeFromParent(),Q.geometry.dispose();E.length=0;for(let{wheelGroup:Q,sign:xe}of j)for(let We of[1,-1])for(let it of n.wheelDesign(T.wheels)){let ot={bronzeSix:.029,deepFive:.048,muscleFive:.06,triBlade:.105,turbofan:.037,fiveSpoke:.049,legend:.034,splitY:.024,concaveTen:.026,rallyMulti:.02,crossMesh:.014,copper:.015,splitStar:.022,splitSix:.025,forged:.025}[T.wheels]||.02,Ut=[],Yt=[];it.forEach(([Ht,xn],bn)=>{let cn=it[Math.max(0,bn-1)],xi=it[Math.min(it.length-1,bn+1)],en=xi[0]-cn[0],Rn=xi[1]-cn[1],Mi=Math.hypot(en,Rn)||1,Ti=ot*(.65+.35*bn/(it.length-1));Ut.push([Ht-Rn/Mi*Ti,xn+en/Mi*Ti]),Yt.push([Ht+Rn/Mi*Ti,xn-en/Mi*Ti])});let ft=new qt;[...Ut,...Yt.reverse()].forEach(([Ht,xn],bn)=>bn?ft.lineTo(Ht,xn):ft.moveTo(Ht,xn)),ft.closePath();let tt=new jt(ft,{depth:.035,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2,steps:1}),wt=tt.attributes.position;for(let Ht=0;Ht<wt.count;Ht++){let xn=Math.hypot(wt.getX(Ht),wt.getY(Ht)),bn=(T.wheels==="deepFive"?.095:T.wheels==="concaveTen"?.075:.025)*(1-Math.min(1,xn/.51));wt.setZ(Ht,xe*We*((We===1?.255:.235)-bn+wt.getZ(Ht)))}wt.needsUpdate=!0,tt.computeVertexNormals(),E.push(g(tt,h,0,0,0,Q))}V=T.wheels}c.color.set(n.item("trim",T.trim).color),c.roughness=["brushedSteel","gunmetal","satinNickel"].includes(T.trim)?.48:["cobalt","anodizedRed","champagne"].includes(T.trim)?.3:.135,c.metalness=.95,d.userData.style!==T.upholstery&&(d.map?.dispose(),d.map=new Xt(n.upholsteryCanvas(T.upholstery)),d.map.colorSpace=yt,d.map.wrapS=d.map.wrapT=Mn,d.map.repeat.set(12,2),d.color.set("#ffffff"),d.roughness=["alcantara","blueSuede","greenSuede"].includes(T.upholstery)?.95:T.upholstery==="carbonWeave"?.28:.38,d.userData.style=T.upholstery,d.needsUpdate=!0),n.chipPalette(T.chips).forEach((Q,xe)=>{Qe[xe].color.set(Q),Qe[xe].roughness=T.chips==="ceramic"?.25:.55}),mt.color.set(n.chipEdgeColor(T.chips)),ke.forEach(Q=>{Q.visible=!0,Q.material.color.set(T.chips==="tournament"?["#c6414f","#e1bc3e","#5b9c69","#4c73c5"][Q.userData.edgeIndex%4]:n.chipEdgeColor(T.chips))}),Le.forEach(({mat:Q,n:xe})=>{Q.userData.style!==T.chips&&(Q.map?.dispose(),Q.map=new Xt(n.chipCanvas(T.chips,xe)),Q.map.colorSpace=yt,Q.map.anisotropy=8,Q.userData.style=T.chips,Q.needsUpdate=!0)}),ge.forEach((Q,xe)=>{Q.userData.style!==T.cards&&(Q.map?.dispose(),Q.map=new Xt(n.cardCanvas(T.cards,xe)),Q.map.colorSpace=yt,Q.map.anisotropy=16,Q.userData.style=T.cards,Q.needsUpdate=!0)}),E.forEach(Q=>Q.visible=!0),C.forEach(Q=>Q.visible=!0),p.color.set(n.item("light",T.light).color),p.emissive.copy(p.color),v.color.copy(p.color).multiplyScalar(.075),v.emissive.copy(p.color),v.emissiveIntensity=.045,pe.userData.number!==T.number+T.region&&(pe.map?.dispose(),pe.map=new Xt(n.plateCanvas(T)),pe.userData.number=T.number+T.region,pe.needsUpdate=!0)}let ds=new Et({color:p.color.clone(),emissive:p.color.clone(),emissiveIntensity:.65,roughness:.5}),fr=new He;rn.add(fr);for(let T of[-1,1]){ze(2.62,.09,.12,.025,u,-.03,.47,T*.76,fr);let A=g(new st(2.48,.018,.075),ds,-.03,.417,T*.76,fr);for(let G of[-1.13,1.06])ze(.12,.16,.18,.018,u,G,.53,T*.76,fr)}let Nt=new ts(p.color,.45,2,2);Nt.position.set(-1.9,2,.48),rn.add(Nt);let Jn=new He;i.add(Jn);let Nn=s("#161d22",.34,.56),qi=s("#917252",.05,.86),Ur=new qt;[[-2.55,-.72],[-1.55,-1.03],[.25,-1.1],[.8,-.67],[1.42,-.24],[2.38,-.17],[2.38,.17],[1.42,.24],[.8,.67],[.25,1.1],[-1.55,1.03],[-2.55,.72]].forEach(([T,A],G)=>G?Ur.lineTo(T,A):Ur.moveTo(T,A)),Ur.closePath();let ra=g(new jt(Ur,{depth:.055,bevelEnabled:!0,bevelThickness:.008,bevelSize:.012,bevelSegments:2}),Nn,0,.48,0,Jn);ra.rotation.x=Math.PI/2,ze(3.85,.035,.24,.025,qi,-.08,.395,0,Jn);for(let T of[-1.65,-.8,.15,1.2])for(let A of[-.075,.075]){let G=g(new nt(.018,.018,.008,12),je,T,.373,A,Jn)}for(let T of[-1,1]){at([[-1.85,.4,T*.68],[-.8,.38,T*.79],[.3,.4,T*.82],[.8,.44,T*.51]],.025,Nn,Jn),at([[-1.85,.4,T*.33],[-.8,.37,T*.37],[.3,.4,T*.39],[.8,.44,T*.27]],.022,Nn,Jn);for(let A=0;A<3;A++){let G=ze(.32,.11,.022,.008,Nn,.25+A*.19,.44,T*(.98-A*.1),Jn);G.rotation.y=T*-.24}}let ln=new qt;ln.moveTo(-2.65,.78),ln.lineTo(-1.65,.44),ln.lineTo(-1.65,.36),ln.lineTo(-2.65,.53),ln.closePath();for(let T=-3;T<=3;T++)g(new jt(ln,{depth:.022,bevelEnabled:!1}),Nn,0,0,T*.205,Jn);let Li=g(new st(1.04,.035,1.4),Nn,-2.15,.6,0,Jn);Li.rotation.z=-.32;let Fn=new He;i.add(Fn);for(let T of[-1,1]){ze(2.8,.4,.42,.12,a,-.16,.91,T*1.17,Fn),ze(2.95,.075,.55,.035,Ye,-.12,.65,T*1.17,Fn),at([[-1.55,1.14,T*1.28],[-.2,1.17,T*1.35],[1.15,1.1,T*1.13]],.055,c,Fn),ze(.1,.24,.27,.035,u,1.16,.94,T*1.18,Fn);for(let A=0;A<3;A++)ze(.025,.19,.29,.008,c,.82-A*.16,1.1,T*1.39,Fn);at([[1.87,.65,T*.84],[2.18,.78,T*.74],[2.25,.84,0]],.06,c,Fn),ze(.09,.48,.08,.025,je,-1.95,1.08,T*.67,Fn)}ze(.48,.08,1.98,.035,Ye,-1.96,1.35,0,Fn),at([[-2.17,1.4,-.97],[-2.17,1.4,.97]],.025,c,Fn);let fn=new He;i.add(fn);let $n=s("#e9bd68",.72,.25);for(let T of[-1,1]){g(new Gt(1,32,20),Ye,-.55,1.01,T*.88,fn).scale.set(1.15,.28,.34);let G=ze(.12,.32,.45,.07,u,.42,1.04,T*.89,fn);for(let te=0;te<5;te++)ze(.23,.025,.35,.01,$e,-.4-te*.16,1.27,T*.88,fn);at([[-1.62,.72,T*.95],[-.8,.69,T*1.22],[.35,.72,T*1.12],[.65,.79,T*.89]],.025,$n,fn);for(let te=0;te<3;te++){let z=ze(.55,.035,.35,.02,Ye,1.58+te*.17,.55+te*.12,T*(.82+te*.12),fn);z.rotation.z=-.2}}let Cn=new qt;Cn.moveTo(-1.9,1.2),Cn.lineTo(-1.6,1.92),Cn.lineTo(-.82,1.6),Cn.lineTo(-.6,1.23),Cn.closePath();let Ka=g(new jt(Cn,{depth:.045,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2,steps:1}),Ye,0,0,-.022,fn);at([[-1.9,1.2,0],[-1.6,1.92,0],[-.82,1.6,0]],.018,$n,fn);let fs=s("#597480",.35,.13);fs.transparent=!0,fs.opacity=.42,fs.side=zt,g(new Gt(1,48,24,0,Math.PI*2,0,Math.PI/2),fs,-.3,1.42,0,fn).scale.set(1.25,.52,.46);for(let T of[-1,1])at([[-1.48,1.43,T*.12],[-1,1.68,T*.39],[-.25,1.94,T*.33],[.6,1.64,T*.28],[.93,1.43,T*.12]],.025,Ye,fn);let gf=Jp(i,[Jn,...Object.values(De.windshield),...Object.values(De.mirrors),...ae.map(T=>T.group),fr,...Object.values(De.pedals),fn,Rt,Xe,ct,bt,...Object.values(De.seat)]),vf=Za;function _u(T){vf(T),Fn.visible=T.chassis==="club",Fn.position.y=rn.position.y,fn.visible=T.chassis==="aeroPrototype",fn.position.y=rn.position.y;let A=["formula","aeroPrototype"].includes(T.chassis),G=A?1.13:1;gf.set(A);let te=us([Rt],i);for(let z of Object.values(De.windshield))z.scale.z=A?.72:1,z.position.x=Kp(te.max.x,z.userData.mountRearX),z.position.y=A?-.135:0;for(let{group:z,sign:ue}of et)z.position.z=A?ue*1.19*(Pl(.64)-1):0,z.position.y=A?-.122:0;q.visible=!A,Jn.visible=A,Jn.position.y=rn.position.y;for(let{group:z}of ae)z.position.z=z.userData.side*(A?1.365*Pl(z.position.x)+.045:T.chassis==="club"?1.44:1.39);fr.scale.z=A?.65:1,ds.color.copy(p.color),ds.emissive.copy(p.color);for(let z of[...Lt,...Ie])z.visible=!A;for(let z of Object.values(De.pedals))z.position.x=A?-.65:0,z.position.y=rn.position.y-.06;i.scale.x=1.24*G;for(let{wheelGroup:z}of j)z.scale.x/=G;Nt.color.copy(p.color)}return _u(e),{car:i,update:_u,measureClearance(){let T=us([Rt],i),A=Object.values(De.windshield).find(G=>G.visible);return A?us([A],i).min.x-T.max.x:null}}}window.pokerCreateGarage3D=function(r,e,t={}){let n=window.PokerGarage.adminTransport(e.transport)&&matchMedia("(max-width: 768px), (pointer: coarse)").matches,i=n?1024:2048,s;try{s=new yi({alpha:!0,antialias:!0,powerPreference:"low-power"})}catch{return r.textContent="3D-\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u043D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435",null}s.setPixelRatio(t.snapshotOnly?1:Math.min(window.devicePixelRatio||1,2)),s.outputColorSpace=yt,s.toneMapping=mi,s.toneMappingExposure=t.parking&&!["bicycle","scooter","hoverboard"].includes(e.transport)?.88:1.05,s.shadowMap.enabled=!0,s.shadowMap.type=Xs,r.appendChild(s.domElement),s.domElement.setAttribute("aria-label",e.transport==="bicycle"?"\u041E\u0431\u044A\u0451\u043C\u043D\u044B\u0439 \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434: \u043F\u043E\u0442\u044F\u043D\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C":"\u041E\u0431\u044A\u0451\u043C\u043D\u0430\u044F \u043C\u0430\u0448\u0438\u043D\u0430: \u043F\u043E\u0442\u044F\u043D\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C"),s.domElement.setAttribute("role","img");let a=new kn,o=new sn(t.snapshotOnly?25:35,1,.1,60);o.zoom=t.previewScale||1,a.add(new oi("#c6d9ef","#44311e",1.25));for(let[re,E,C,j,V]of[["#fff0d0",4,1,6,5],["#9dcfff",2,-4,3,-3],["#ffffff",1.5,0,5,-4]]){let S=new Hn(re,E);S.position.set(C,j,V),S.castShadow=re==="#fff0d0",S.shadow.bias=-2e-4,S.shadow.normalBias=.025,S.shadow.mapSize.set(i,i),S.shadow.camera.left=-5,S.shadow.camera.right=5,S.shadow.camera.top=5,S.shadow.camera.bottom=-5,a.add(S)}let c=new kn;c.background=new Je(t.roster||t.parking?"#171619":"#48505b");for(let[re,E,C,j,V,S]of[[0,5,0,7,.1,2],[4,2,0,.1,3,1.3],[-4,3,-2,.1,2,5],[0,2,-5,6,1,.1],[0,1.5,5,6,.35,.1]]){let L=new rt(new st(j,V,S),new yn({color:"#ffffff"}));(t.roster||t.parking)&&(L.material.color.setRGB(6.5,6.1,5.6),E===5?L.scale.z=.45:L.scale.y=.48),L.position.set(re,E,C),c.add(L)}if(t.parking&&!["bicycle","scooter","hoverboard"].includes(e.transport))for(let[re,E,C,j,V,S,L,H,k]of[[-4,-1.25,2.7,5,.24,.14,4.2,3.8,3.2],[0,-2,4,10,1.15,.1,.48,.38,.31],[4,-1,-3,.12,.32,6,3,3.5,4],[-3,1.3,4,.32,4,.12,2.4,2.2,2],[0,4,2,9,.1,.26,3.4,3.6,4]]){let fe=new rt(new st(j,V,S),new yn({color:new Je(L,H,k)}));fe.position.set(re,E,C),c.add(fe)}let l=new Lr(s),h=l.fromScene(c,.05,.1,100,{size:n?64:256});a.environment=h.texture,a.environmentIntensity=1.5,c.traverse(re=>{re.geometry?.dispose(),re.material?.dispose()}),l.dispose();let u=new rt(new Kt(30,30),new $r({opacity:t.parking?.56:.34}));u.rotation.x=-Math.PI/2,u.receiveShadow=!0,a.add(u);let d=q0(a,e),p=new ei({transparent:!0,depthWrite:!1,side:zt,toneMapped:!1,uniforms:{color:{value:new Je(window.PokerGarage.item("light",e.light).color)},strength:{value:1}},vertexShader:"varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;uniform vec3 color;uniform float strength;void main(){float d=p.x*p.x+p.y*p.y;float halo=exp(-d*3.5);float core=exp(-d*11.);float a=(halo*.42+core*.20)*strength;gl_FragColor=vec4(color,a);}"}),v=new rt(new Kt(7.2,3.8),p);v.rotation.x=-Math.PI/2,v.position.y=.014,v.renderOrder=1,a.add(v);let g=[];for(let re of[-1.15,1.15])for(let E of[-.68,.68]){let C=new es(p.uniforms.color.value,3.5,3.4,Math.PI*.42,.9,1.5);C.position.set(re,.36,E),C.target.position.set(re,0,E),a.add(C,C.target),g.push(C)}["bicycle","scooter","hoverboard"].includes(e.transport)&&(v.visible=!1,g.forEach(re=>re.visible=!1));let f=r.closest(".player-hall__room");t.night??=f?.dataset.theme==="midnight";function m(re){t.night=!!re;for(let C of a.children)C.isHemisphereLight&&(C.intensity=re?.26:t.parking?.55:t.roster?.82:1.25),C.isDirectionalLight&&(C.userData.dayIntensity??=C.intensity,C.intensity=C.userData.dayIntensity*(re?.13:t.roster?.68:1));a.environmentIntensity=re?.24:t.parking?1.12:1.5;let E=(t.neon??window.pokerGarageNeonBrightness?.()??1.5)*(t.parking&&!re?.15:1);p.uniforms.strength.value=(re?2.1:.95)*E,g.forEach(C=>{C.intensity=3.5*E*(re?1.6:1)}),t.snapshotOnly||N?.request()}let y=re=>{f&&(t.neon=window.pokerGarageNeonBrightness?.()??1.5,m(f.dataset.theme==="midnight"))};window.addEventListener("poker-garage-lighting",y);let _=null;function x(){if(!_){_=new Sn,d.car.updateWorldMatrix(!0,!0);let L=H=>{if(H.visible){H.geometry&&(H.geometry.computeBoundingBox(),_.union(H.geometry.boundingBox.clone().applyMatrix4(H.matrixWorld)));for(let k of H.children)L(k)}};L(d.car)}let re=_.getCenter(new w),E=new w(Math.sin(t.yaw)*Math.cos(t.pitch),Math.sin(t.pitch),Math.cos(t.yaw)*Math.cos(t.pitch)),C=new w(Math.cos(t.yaw),0,-Math.sin(t.yaw)),j=new w().crossVectors(E,C),V=Math.tan(o.fov*Math.PI/360),S=0;for(let L of[_.min.x,_.max.x])for(let H of[_.min.y,_.max.y])for(let k of[_.min.z,_.max.z]){let fe=new w(L,H,k).sub(re);S=Math.max(S,Math.abs(fe.dot(C))/(V*o.aspect)+fe.dot(E),Math.abs(fe.dot(j))/V+fe.dot(E))}if(t.parking){let L={"bmw-e60":4.81,"mustang-gt500":4.85,bicycle:1.85,scooter:1.52,hoverboard:1.24},H=_.getSize(new w),k=Math.max(H.x,H.z)/(L[e.transport]||3.1);re.y=_.min.y+.7*k,o.position.copy(re).addScaledVector(E,10.5*k),o.lookAt(re);return}S=Math.max(S*1.1,["bicycle","scooter","hoverboard"].includes(e.transport)?t.snapshotOnly?6.8:5.2:t.snapshotOnly?M?15:13:M?10.4:9),o.position.copy(re).addScaledVector(E,S),o.lookAt(re)}let M=["formula","formulaPro","formulaElite"].includes(e.frontBumper),b=re=>{M=["formula","formulaPro","formulaElite"].includes(re.frontBumper),d.update(re),_=null,p.uniforms.color.value.set(window.PokerGarage.item("light",re.light).color),g.forEach(E=>{E.color.copy(p.uniforms.color.value),E.position.y=.36+({standard:0,raised:.2,comfort:.12,high:.38,rally:.48,extreme:.6}[re.suspension]||0)*.86}),t.snapshotOnly||N?.request()};t.yaw??=.9,t.pitch??=.25,t.manual??=!0;let I=!1,B=null,N=null,F=()=>{let re=r.clientWidth,E=r.clientHeight;re&&E?(s.setSize(re,E,!1),o.aspect=re/E,o.updateProjectionMatrix(),t.snapshotOnly||N?.request()):r.isConnected||Ve()},R=new ResizeObserver(F);R.observe(r),F();let P=new fi(1,1,{type:Pr,depthBuffer:!0});P.samples=n?2:4;let q=new kn,W=new hr(-1,1,1,-1,0,1),ee=new ei({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!0,uniforms:{source:{value:P.texture},stepSize:{value:new be}},vertexShader:"varying vec2 uvPass;void main(){uvPass=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform vec2 stepSize;varying vec2 uvPass;
 void main(){vec4 base=texture2D(source,uvPass);vec3 glow=vec3(0.);for(int i=0;i<12;i++){float a=float(i)*6.2831853/12.;vec2 off=vec2(cos(a),sin(a))*stepSize;glow+=max(texture2D(source,uvPass+off).rgb-vec3(1.1),vec3(0.));}glow/=12.;gl_FragColor=vec4(base.rgb+glow*.24,max(base.a,min(.65,max(glow.r,max(glow.g,glow.b))*.12)));
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),he=new rt(new Kt(2,2),ee);q.add(he);function Z(){let re=s.getDrawingBufferSize(new be);(P.width!==re.x||P.height!==re.y)&&P.setSize(re.x,re.y),ee.uniforms.stepSize.value.set(3/re.x,3/re.y),s.setRenderTarget(P),s.render(a,o),s.setRenderTarget(null),s.render(q,W)}let de=re=>{re.button&&re.button!==0||(t.manual=!0,B={id:re.pointerId,x:re.clientX,y:re.clientY},r.setPointerCapture(re.pointerId),re.preventDefault())},Ne=re=>{!B||B.id!==re.pointerId||(t.yaw-=(re.clientX-B.x)*.011,t.pitch=mf(t.pitch+(re.clientY-B.y)*.009,-.24,1.35),B.x=re.clientX,B.y=re.clientY,N.request(),re.preventDefault())},Ge=re=>{B&&B.id===re.pointerId&&(B=null,r.hasPointerCapture(re.pointerId)&&r.releasePointerCapture(re.pointerId))},we=re=>{let E={ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowUp:[0,.09],ArrowDown:[0,-.09]};E[re.key]&&(t.manual=!0,t.yaw+=E[re.key][0],t.pitch=mf(t.pitch+E[re.key][1],-.24,1.35),N.request(),re.preventDefault())};r.addEventListener("keydown",we),r.addEventListener("pointerdown",de),r.addEventListener("pointermove",Ne),r.addEventListener("pointerup",Ge),r.addEventListener("pointercancel",Ge),r.addEventListener("lostpointercapture",Ge);function Ve(){I||(I=!0,window.removeEventListener("poker-garage-lighting",y),N?.dispose(),Y.disconnect(),Re?.removeEventListener("close",Ve),R.disconnect(),r.removeEventListener("keydown",we),r.removeEventListener("pointerdown",de),r.removeEventListener("pointermove",Ne),r.removeEventListener("pointerup",Ge),r.removeEventListener("pointercancel",Ge),r.removeEventListener("lostpointercapture",Ge),Zp(a),h.dispose(),P.dispose(),ee.dispose(),he.geometry.dispose(),s.dispose(),s.forceContextLoss(),s.domElement.remove())}let Re=r.closest("dialog");Re?.addEventListener("close",Ve);function Fe(re){if(I)return;if(!r.isConnected||Re&&!Re.open){Ve();return}o.zoom=(t.previewScale||1)*(t.zoom||1),o.updateProjectionMatrix();let E=r.getBoundingClientRect();E.bottom>0&&E.top<innerHeight&&E.right>0&&E.left<innerWidth&&(d.animate?.(re),x(),Z(),r.dataset.yaw=t.yaw.toFixed(4),r.dataset.pitch=t.pitch.toFixed(4),r.dataset.manual=String(t.manual))}let Pe=!0,Y=new IntersectionObserver(re=>{Pe=re.some(E=>E.isIntersecting),Pe&&!t.snapshotOnly&&N?.request()});return Y.observe(r),N=Yp({render:Fe,active:()=>!!d.animate&&!t.snapshotOnly&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&!I&&r.isConnected&&Pe&&(!Re||Re.open)}),m(t.night),t.snapshotOnly||N.request(),{update:b,setNight:m,dispose:Ve,state:t,invalidate:()=>N.request(),measureClearance:()=>d.measureClearance(),snapshot(){x(),Z();let re=document.createElement("canvas");return re.width=s.domElement.width,re.height=s.domElement.height,re.getContext("2d").drawImage(s.domElement,0,0),re}}};})();
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
