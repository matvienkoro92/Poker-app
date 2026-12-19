(()=>{var hd=0,Ac=1,ud=2;var Cc=1,Xs=2,Vi=3,Ir=0,hi=1,Ht=2,Pr=0,za=1,Ga=2,Rc=3,Ic=4,dd=5,js=100,pd=101,fd=102,md=103,gd=104,vd=200,yd=201,_d=202,xd=203,Md=204,Td=205,bd=206,Sd=207,wd=208,Ed=209,Ad=210,Cd=211,Rd=212,Id=213,Pd=214,rl=0,sl=1,al=2,ka=3,ol=4,ll=5,cl=6,hl=7,Ld=0,Dd=1,Nd=2,dr=0,Ud=1,Bd=2,Od=3,vi=4,Fd=5,zd=6,Gd=7,pc="attached",kd="detached",Pc=300,qs=301,is=302,ul=303,dl=304,Va=306,bn=1e3,Mr=1001,Ps=1002,oi=1003,pl=1004;var rs=1005;var Fn=1006,Ys=1007;var ri=1008;var Hi=1009,Lc=1010,Dc=1011,Zs=1012,fl=1013,ss=1014,yi=1015,Lr=1016,ml=1017,gl=1018,Ks=1020,Nc=35902,Uc=35899,Vd=1021,Hd=1022,_i=1023,Ha=1026,Wa=1027,vl=1028,yl=1029,Wd=1030,Bc=1031;var Oc=1033,_l=33776,xl=33777,Ml=33778,Tl=33779,Fc=35840,zc=35841,Gc=35842,kc=35843,Vc=36196,Hc=37492,Wc=37496,Xc=37808,jc=37809,qc=37810,Yc=37811,Zc=37812,Kc=37813,Jc=37814,$c=37815,Qc=37816,eh=37817,th=37818,nh=37819,ih=37820,rh=37821,sh=36492,ah=36494,oh=36495,lh=36283,ch=36284,hh=36285,uh=36286;var Vr=2300,Hr=2301,Co=2302,fc=2400,mc=2401,gc=2402;var dh=0,Xa=1,Js=2;var $s=3201;var Xd=0,jd=1,as="",_t="srgb",zn="srgb-linear",va="linear",sn="srgb";var kr=7680;var qd=512,Yd=513,Zd=514,ph=515,Kd=516,Jd=517,$d=518,Qd=519,Ro=35044;var fh="300 es",rr=2e3,ya=2001;var sr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tu=1234567,Rs=Math.PI/180,Wr=180/Math.PI;function mi(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(kn[255&r]+kn[r>>8&255]+kn[r>>16&255]+kn[r>>24&255]+"-"+kn[255&e]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[63&t|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[255&n]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function kt(r,e,t){return Math.max(e,Math.min(t,r))}function vc(r,e){return(r%e+e)%e}function fa(r,e,t){return(1-t)*r+t*e}function Ci(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function rn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var mh={DEG2RAD:Rs,RAD2DEG:Wr,generateUUID:mi,clamp:kt,euclideanModulo:vc,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:fa,damp:function(r,e,t,n){return fa(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs(vc(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(Tu=r);let e=Tu+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*Rs},radToDeg:function(r){return r*Wr},isPowerOfTwo:function(r){return!(r&r-1)&&r!==0},ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:function(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))},setQuaternionFromProperEuler:function(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),p=s((n-e)/2),v=a((n-e)/2);switch(i){case"XYX":r.set(o*h,c*u,c*d,o*l);break;case"YZY":r.set(c*d,o*h,c*u,o*l);break;case"ZXZ":r.set(c*u,c*d,o*h,o*l);break;case"XZX":r.set(o*h,c*v,c*p,o*l);break;case"YXY":r.set(c*p,o*h,c*v,o*l);break;case"ZYZ":r.set(c*v,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:rn,denormalize:Ci},Ce=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=kt(this.x,e.x,t.x),this.y=kt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=kt(this.x,e,t),this.y=kt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],p=s[a+1],v=s[a+2],g=s[a+3];if(o===0)return e[t+0]=c,e[t+1]=l,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=v,void(e[t+3]=g);if(u!==g||c!==d||l!==p||h!==v){let f=1-o,m=c*d+l*p+h*v+u*g,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let M=Math.sqrt(_),w=Math.atan2(M,m*y);f=Math.sin(f*w)/M,o=Math.sin(o*w)/M}let x=o*y;if(c=c*f+d*x,l=l*f+p*x,h=h*f+v*x,u=u*f+g*x,f===1-o){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[a],d=s[a+1],p=s[a+2],v=s[a+3];return e[t]=o*v+h*u+c*p-l*d,e[t+1]=c*v+h*d+l*u-o*p,e[t+2]=l*v+h*p+o*d-c*u,e[t+3]=h*v-o*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(s/2),d=c(n/2),p=c(i/2),v=c(s/2);switch(a){case"XYZ":this._x=d*h*u+l*p*v,this._y=l*p*u-d*h*v,this._z=l*h*v+d*p*u,this._w=l*h*u-d*p*v;break;case"YXZ":this._x=d*h*u+l*p*v,this._y=l*p*u-d*h*v,this._z=l*h*v-d*p*u,this._w=l*h*u+d*p*v;break;case"ZXY":this._x=d*h*u-l*p*v,this._y=l*p*u+d*h*v,this._z=l*h*v+d*p*u,this._w=l*h*u-d*p*v;break;case"ZYX":this._x=d*h*u-l*p*v,this._y=l*p*u+d*h*v,this._z=l*h*v-d*p*u,this._w=l*h*u+d*p*v;break;case"YZX":this._x=d*h*u+l*p*v,this._y=l*p*u+d*h*v,this._z=l*h*v-d*p*u,this._w=l*h*u-d*p*v;break;case"XZY":this._x=d*h*u-l*p*v,this._y=l*p*u-d*h*v,this._z=l*h*v+d*p*u,this._w=l*h*u+d*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-l)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-s*c,this._y=i*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},E=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-s*u,this.z=i+c*u+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=kt(this.x,e.x,t.x),this.y=kt(this.y,e.y,t.y),this.z=kt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=kt(this.x,e,t),this.y=kt(this.y,e,t),this.z=kt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ul.copy(this).projectOnVector(e),this.sub(Ul)}reflect(e){return this.sub(Ul.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ul=new E,bu=new Dn,Dt=class r{constructor(e,t,n,i,s,a,o,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l)}set(e,t,n,i,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],v=n[8],g=i[0],f=i[3],m=i[6],y=i[1],_=i[4],x=i[7],M=i[2],w=i[5],P=i[8];return s[0]=a*g+o*y+c*M,s[3]=a*f+o*_+c*w,s[6]=a*m+o*x+c*P,s[1]=l*g+h*y+u*M,s[4]=l*f+h*_+u*w,s[7]=l*m+h*x+u*P,s[2]=d*g+p*y+v*M,s[5]=d*f+p*_+v*w,s[8]=d*m+p*x+v*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+i*s*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*s,p=l*s-a*c,v=t*u+n*d+i*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/v;return e[0]=u*g,e[1]=(i*l-h*n)*g,e[2]=(o*n-i*a)*g,e[3]=d*g,e[4]=(h*t-i*c)*g,e[5]=(i*s-o*t)*g,e[6]=p*g,e[7]=(n*c-l*t)*g,e[8]=(a*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Bl.makeScale(e,t)),this}rotate(e){return this.premultiply(Bl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Bl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bl=new Dt;function gh(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Ls(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function ep(){let r=Ls("canvas");return r.style.display="block",r}var Su={};function Ds(r){r in Su||(Su[r]=!0,console.warn(r))}function tp(r,e,t){return new Promise(function(n,i){setTimeout(function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}},t)})}var wu=new Dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eu=new Dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mf(){let r={enabled:!0,workingColorSpace:zn,spaces:{},convert:function(i,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===sn&&(i.r=ir(i.r),i.g=ir(i.g),i.b=ir(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===sn&&(i.r=Is(i.r),i.g=Is(i.g),i.b=Is(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?va:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Ds("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Ds("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[zn]:{primaries:e,whitePoint:n,transfer:va,toXYZ:wu,fromXYZ:Eu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:e,whitePoint:n,transfer:sn,toXYZ:wu,fromXYZ:Eu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),r}var jt=Mf();function ir(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function Is(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var gs,Io=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gs===void 0&&(gs=Ls("canvas")),gs.width=e.width,gs.height=e.height;let i=gs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ls("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*ir(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*ir(t[n]/255)):t[n]=ir(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tf=0,Ns=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Ol(i[a].image)):s.push(Ol(i[a]))}else s=Ol(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ol(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Io.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bf=0,Fl=new E,Ln=class r extends sr{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,c=1009,l=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=mi(),this.name="",this.source=new Ns(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fl).x}get height(){return this.source.getSize(Fl).y}get depth(){return this.source.getSize(Fl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bn:e.x=e.x-Math.floor(e.x);break;case Mr:e.x=e.x<0?0:1;break;case Ps:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case bn:e.y=e.y-Math.floor(e.y);break;case Mr:e.y=e.y<0?0:1;break;case Ps:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null,Ln.DEFAULT_MAPPING=Pc,Ln.DEFAULT_ANISOTROPY=1;var $t=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],v=c[9],g=c[2],f=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(v-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(v+f)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,x=(p+1)/2,M=(m+1)/2,w=(h+d)/4,P=(u+g)/4,D=(v+f)/4;return _>x&&_>M?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=w/n,s=P/n):x>M?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=w/i,s=D/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=P/s,i=D/s),this.set(n,i,s,t),this}let y=Math.sqrt((f-v)*(f-v)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(f-v)/y,this.y=(u-g)/y,this.z=(d-h)/y,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=kt(this.x,e.x,t.x),this.y=kt(this.y,e.y,t.y),this.z=kt(this.z,e.z,t.z),this.w=kt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=kt(this.x,e,t),this.y=kt(this.y,e,t),this.z=kt(this.z,e,t),this.w=kt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Po=class extends sr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new Ln(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ns(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gi=class extends Po{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_a=class extends Ln{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=oi,this.minFilter=oi,this.wrapR=Mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lo=class extends Ln{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=oi,this.minFilter=oi,this.wrapR=Mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var An=class{constructor(e=new E(1/0,1/0,1/0),t=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,wi):wi.fromBufferAttribute(s,a),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ja.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ja.copy(n.boundingBox)),Ja.applyMatrix4(e.matrixWorld),this.union(Ja)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sa),$a.subVectors(this.max,sa),vs.subVectors(e.a,sa),ys.subVectors(e.b,sa),_s.subVectors(e.c,sa),mr.subVectors(ys,vs),gr.subVectors(_s,ys),Or.subVectors(vs,_s);let t=[0,-mr.z,mr.y,0,-gr.z,gr.y,0,-Or.z,Or.y,mr.z,0,-mr.x,gr.z,0,-gr.x,Or.z,0,-Or.x,-mr.y,mr.x,0,-gr.y,gr.x,0,-Or.y,Or.x,0];return!!zl(t,vs,ys,_s,$a)&&(t=[1,0,0,0,1,0,0,0,1],!!zl(t,vs,ys,_s,$a)&&(Qa.crossVectors(mr,gr),t=[Qa.x,Qa.y,Qa.z],zl(t,vs,ys,_s,$a)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(wi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yi=[new E,new E,new E,new E,new E,new E,new E,new E],wi=new E,Ja=new An,vs=new E,ys=new E,_s=new E,mr=new E,gr=new E,Or=new E,sa=new E,$a=new E,Qa=new E,Fr=new E;function zl(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Fr.fromArray(r,s);let o=i.x*Math.abs(Fr.x)+i.y*Math.abs(Fr.y)+i.z*Math.abs(Fr.z),c=e.dot(Fr),l=t.dot(Fr),h=n.dot(Fr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Sf=new An,aa=new E,Gl=new E,Kn=class{constructor(e=new E,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Sf.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;aa.subVectors(e,this.center);let t=aa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(aa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(aa.copy(e.center).add(Gl)),this.expandByPoint(aa.copy(e.center).sub(Gl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zi=new E,kl=new E,eo=new E,vr=new E,Vl=new E,to=new E,Hl=new E,Xr=class{constructor(e=new E,t=new E(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){kl.copy(e).add(t).multiplyScalar(.5),eo.copy(t).sub(e).normalize(),vr.copy(this.origin).sub(kl);let s=.5*e.distanceTo(t),a=-this.direction.dot(eo),o=vr.dot(this.direction),c=-vr.dot(eo),l=vr.lengthSq(),h=Math.abs(1-a*a),u,d,p,v;if(h>0)if(u=a*c-o,d=a*o-c,v=s*h,u>=0)if(d>=-v)if(d<=v){let g=1/h;u*=g,d*=g,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-v?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l):d<=v?(u=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(kl).addScaledVector(eo,d),p}intersectSphere(e,t){Zi.subVectors(e.center,this.origin);let n=Zi.dot(this.direction),i=Zi.dot(Zi)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>i?null:((o>n||n!=n)&&(n=o),(c<i||i!=i)&&(i=c),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,n,i,s){Vl.subVectors(t,e),to.subVectors(n,e),Hl.crossVectors(Vl,to);let a,o=this.direction.dot(Hl);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}vr.subVectors(this.origin,e);let c=a*this.direction.dot(to.crossVectors(vr,to));if(c<0)return null;let l=a*this.direction.dot(Vl.cross(vr));if(l<0||c+l>o)return null;let h=-a*vr.dot(Hl);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ut=class r{constructor(e,t,n,i,s,a,o,c,l,h,u,d,p,v,g,f){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l,h,u,d,p,v,g,f)}set(e,t,n,i,s,a,o,c,l,h,u,d,p,v,g,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=v,m[11]=g,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/xs.setFromMatrixColumn(e,0).length(),s=1/xs.setFromMatrixColumn(e,1).length(),a=1/xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,v=o*h,g=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+v*l,t[5]=d-g*l,t[9]=-o*c,t[2]=g-d*l,t[6]=v+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,v=l*h,g=l*u;t[0]=d+g*o,t[4]=v*o-p,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-v,t[6]=g+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,v=l*h,g=l*u;t[0]=d-g*o,t[4]=-a*u,t[8]=v+p*o,t[1]=p+v*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,p=a*u,v=o*h,g=o*u;t[0]=c*h,t[4]=v*l-p,t[8]=d*l+g,t[1]=c*u,t[5]=g*l+d,t[9]=p*l-v,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,v=o*c,g=o*l;t[0]=c*h,t[4]=g-d*u,t[8]=v*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*u+v,t[10]=d-g*u}else if(e.order==="XZY"){let d=a*c,p=a*l,v=o*c,g=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+g,t[5]=a*h,t[9]=p*u-v,t[2]=v*u-p,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wf,e,Ef)}lookAt(e,t,n){let i=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),yr.crossVectors(n,si),yr.lengthSq()===0&&(Math.abs(n.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),yr.crossVectors(n,si)),yr.normalize(),no.crossVectors(si,yr),i[0]=yr.x,i[4]=no.x,i[8]=si.x,i[1]=yr.y,i[5]=no.y,i[9]=si.y,i[2]=yr.z,i[6]=no.z,i[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],v=n[2],g=n[6],f=n[10],m=n[14],y=n[3],_=n[7],x=n[11],M=n[15],w=i[0],P=i[4],D=i[8],U=i[12],O=i[1],C=i[5],L=i[9],q=i[13],X=i[2],$=i[6],oe=i[10],K=i[14],Z=i[3],re=i[7],Le=i[11],Ie=i[15];return s[0]=a*w+o*O+c*X+l*Z,s[4]=a*P+o*C+c*$+l*re,s[8]=a*D+o*L+c*oe+l*Le,s[12]=a*U+o*q+c*K+l*Ie,s[1]=h*w+u*O+d*X+p*Z,s[5]=h*P+u*C+d*$+p*re,s[9]=h*D+u*L+d*oe+p*Le,s[13]=h*U+u*q+d*K+p*Ie,s[2]=v*w+g*O+f*X+m*Z,s[6]=v*P+g*C+f*$+m*re,s[10]=v*D+g*L+f*oe+m*Le,s[14]=v*U+g*q+f*K+m*Ie,s[3]=y*w+_*O+x*X+M*Z,s[7]=y*P+_*C+x*$+M*re,s[11]=y*D+_*L+x*oe+M*Le,s[15]=y*U+_*q+x*K+M*Ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*c*u-i*l*u-s*o*d+n*l*d+i*o*p-n*c*p)+e[7]*(+t*c*p-t*l*d+s*a*d-i*a*p+i*l*h-s*c*h)+e[11]*(+t*l*u-t*o*p-s*a*u+n*a*p+s*o*h-n*l*h)+e[15]*(-i*o*h-t*c*u+t*o*d+i*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],v=e[12],g=e[13],f=e[14],m=e[15],y=u*f*l-g*d*l+g*c*p-o*f*p-u*c*m+o*d*m,_=v*d*l-h*f*l-v*c*p+a*f*p+h*c*m-a*d*m,x=h*g*l-v*u*l+v*o*p-a*g*p-h*o*m+a*u*m,M=v*u*c-h*g*c-v*o*d+a*g*d+h*o*f-a*u*f,w=t*y+n*_+i*x+s*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/w;return e[0]=y*P,e[1]=(g*d*s-u*f*s-g*i*p+n*f*p+u*i*m-n*d*m)*P,e[2]=(o*f*s-g*c*s+g*i*l-n*f*l-o*i*m+n*c*m)*P,e[3]=(u*c*s-o*d*s-u*i*l+n*d*l+o*i*p-n*c*p)*P,e[4]=_*P,e[5]=(h*f*s-v*d*s+v*i*p-t*f*p-h*i*m+t*d*m)*P,e[6]=(v*c*s-a*f*s-v*i*l+t*f*l+a*i*m-t*c*m)*P,e[7]=(a*d*s-h*c*s+h*i*l-t*d*l-a*i*p+t*c*p)*P,e[8]=x*P,e[9]=(v*u*s-h*g*s-v*n*p+t*g*p+h*n*m-t*u*m)*P,e[10]=(a*g*s-v*o*s+v*n*l-t*g*l-a*n*m+t*o*m)*P,e[11]=(h*o*s-a*u*s-h*n*l+t*u*l+a*n*p-t*o*p)*P,e[12]=M*P,e[13]=(h*g*i-v*u*i+v*n*d-t*g*d-h*n*f+t*u*f)*P,e[14]=(v*o*i-a*g*i-v*n*c+t*g*c+a*n*f-t*o*f)*P,e[15]=(a*u*i-h*o*i+h*n*c-t*u*c-a*n*d+t*o*d)*P,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,u=o+o,d=s*l,p=s*h,v=s*u,g=a*h,f=a*u,m=o*u,y=c*l,_=c*h,x=c*u,M=n.x,w=n.y,P=n.z;return i[0]=(1-(g+m))*M,i[1]=(p+x)*M,i[2]=(v-_)*M,i[3]=0,i[4]=(p-x)*w,i[5]=(1-(d+m))*w,i[6]=(f+y)*w,i[7]=0,i[8]=(v+_)*P,i[9]=(f-y)*P,i[10]=(1-(d+g))*P,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=xs.set(i[0],i[1],i[2]).length(),a=xs.set(i[4],i[5],i[6]).length(),o=xs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Ei.copy(this);let c=1/s,l=1/a,h=1/o;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=l,Ei.elements[5]*=l,Ei.elements[6]*=l,Ei.elements[8]*=h,Ei.elements[9]*=h,Ei.elements[10]*=h,t.setFromRotationMatrix(Ei),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(n-i),d=(t+e)/(t-e),p=(n+i)/(n-i),v,g;if(c)v=s/(a-s),g=a*s/(a-s);else if(o===rr)v=-(a+s)/(a-s),g=-2*a*s/(a-s);else{if(o!==ya)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);v=-a/(a-s),g=-a*s/(a-s)}return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),p=-(n+i)/(n-i),v,g;if(c)v=1/(a-s),g=a/(a-s);else if(o===rr)v=-2/(a-s),g=-(a+s)/(a-s);else{if(o!==ya)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);v=-1/(a-s),g=-s/(a-s)}return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=v,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xs=new E,Ei=new ut,wf=new E(0,0,0),Ef=new E(1,1,1),yr=new E,no=new E,si=new E,Au=new ut,Cu=new Dn,Ri=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Au.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Au,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cu.setFromEuler(this),this.setFromQuaternion(Cu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";var xa=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Af=0,Ru=new E,Ms=new Dn,Ki=new ut,io=new E,oa=new E,Cf=new E,Rf=new Dn,Iu=new E(1,0,0),Pu=new E(0,1,0),Lu=new E(0,0,1),Du={type:"added"},If={type:"removed"},Ts={type:"childadded",child:null},Wl={type:"childremoved",child:null},_n=class r extends sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new E,t=new Ri,n=new Dn,i=new E(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ut},normalMatrix:{value:new Dt}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.premultiply(Ms),this}rotateX(e){return this.rotateOnAxis(Iu,e)}rotateY(e){return this.rotateOnAxis(Pu,e)}rotateZ(e){return this.rotateOnAxis(Lu,e)}translateOnAxis(e,t){return Ru.copy(e).applyQuaternion(this.quaternion),this.position.add(Ru.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Iu,e)}translateY(e){return this.translateOnAxis(Pu,e)}translateZ(e){return this.translateOnAxis(Lu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?io.copy(e):io.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(oa,io,this.up):Ki.lookAt(io,oa,this.up),this.quaternion.setFromRotationMatrix(Ki),i&&(Ki.extractRotation(i.matrixWorld),Ms.setFromRotationMatrix(Ki),this.quaternion.premultiply(Ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Du),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(If),Wl.child=e,this.dispatchEvent(Wl),Wl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Du),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,e,Cf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,Rf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};_n.DEFAULT_UP=new E(0,1,0),_n.DEFAULT_MATRIX_AUTO_UPDATE=!0,_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ai=new E,Ji=new E,Xl=new E,$i=new E,bs=new E,Ss=new E,Nu=new E,jl=new E,ql=new E,Yl=new E,Zl=new $t,Kl=new $t,Jl=new $t,er=class r{constructor(e=new E,t=new E,n=new E){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ai.subVectors(e,t),i.cross(Ai);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Ai.subVectors(i,t),Ji.subVectors(n,t),Xl.subVectors(e,t);let a=Ai.dot(Ai),o=Ai.dot(Ji),c=Ai.dot(Xl),l=Ji.dot(Ji),h=Ji.dot(Xl),u=a*l-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,v=(a*h-o*c)*d;return s.set(1-p-v,v,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,$i)!==null&&$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,n,i,s,a,o,c){return this.getBarycoord(e,t,n,i,$i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,$i.x),c.addScaledVector(a,$i.y),c.addScaledVector(o,$i.z),c)}static getInterpolatedAttribute(e,t,n,i,s,a){return Zl.setScalar(0),Kl.setScalar(0),Jl.setScalar(0),Zl.fromBufferAttribute(e,t),Kl.fromBufferAttribute(e,n),Jl.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Zl,s.x),a.addScaledVector(Kl,s.y),a.addScaledVector(Jl,s.z),a}static isFrontFacing(e,t,n,i){return Ai.subVectors(n,t),Ji.subVectors(e,t),Ai.cross(Ji).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),.5*Ai.cross(Ji).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;bs.subVectors(i,n),Ss.subVectors(s,n),jl.subVectors(e,n);let c=bs.dot(jl),l=Ss.dot(jl);if(c<=0&&l<=0)return t.copy(n);ql.subVectors(e,i);let h=bs.dot(ql),u=Ss.dot(ql);if(h>=0&&u<=h)return t.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(bs,a);Yl.subVectors(e,s);let p=bs.dot(Yl),v=Ss.dot(Yl);if(v>=0&&p<=v)return t.copy(s);let g=p*l-c*v;if(g<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(n).addScaledVector(Ss,o);let f=h*v-p*u;if(f<=0&&u-h>=0&&p-v>=0)return Nu.subVectors(s,i),o=(u-h)/(u-h+(p-v)),t.copy(i).addScaledVector(Nu,o);let m=1/(f+g+d);return a=g*m,o=d*m,t.copy(n).addScaledVector(bs,a).addScaledVector(Ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_r={h:0,s:0,l:0},ro={h:0,s:0,l:0};function $l(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,jt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=jt.workingColorSpace){return this.r=e,this.g=t,this.b=n,jt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=jt.workingColorSpace){if(e=vc(e,1),t=kt(t,0,1),n=kt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=$l(a,s,e+1/3),this.g=$l(a,s,e),this.b=$l(a,s,e-1/3)}return jt.colorSpaceToWorking(this,i),this}setStyle(e,t=_t){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let n=np[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}copyLinearToSRGB(e){return this.r=Is(e.r),this.g=Is(e.g),this.b=Is(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return jt.workingToColorSpace(Vn.copy(this),e),65536*Math.round(kt(255*Vn.r,0,255))+256*Math.round(kt(255*Vn.g,0,255))+Math.round(kt(255*Vn.b,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=jt.workingColorSpace){jt.workingToColorSpace(Vn.copy(this),t);let n=Vn.r,i=Vn.g,s=Vn.b,a=Math.max(n,i,s),o=Math.min(n,i,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=jt.workingColorSpace){return jt.workingToColorSpace(Vn.copy(this),t),e.r=Vn.r,e.g=Vn.g,e.b=Vn.b,e}getStyle(e=_t){jt.workingToColorSpace(Vn.copy(this),e);let t=Vn.r,n=Vn.g,i=Vn.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(_r),this.setHSL(_r.h+e,_r.s+t,_r.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_r),e.getHSL(ro);let n=fa(_r.h,ro.h,t),i=fa(_r.s,ro.s,t),s=fa(_r.l,ro.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new Je;Je.NAMES=np;var Pf=0,Jn=class extends sr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=mi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kr,this.stencilZFail=kr,this.stencilZPass=kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==kr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==kr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==kr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},dn=class extends Jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},J0=Lf();function Lf(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[256|c]=32768,i[c]=24,i[256|c]=24):l<-14?(n[c]=1024>>-l-14,n[256|c]=1024>>-l-14|32768,i[c]=-l-1,i[256|c]=-l-1):l<=15?(n[c]=l+15<<10,n[256|c]=l+15<<10|32768,i[c]=13,i[256|c]=13):l<128?(n[c]=31744,n[256|c]=64512,i[c]=24,i[256|c]=24):(n[c]=31744,n[256|c]=64512,i[c]=13,i[256|c]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;!(8388608&l);)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}var Rn=new E,so=new Ce,Df=0,xn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Df++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ro,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix3(e),this.setXY(t,so.x,so.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix3(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array),i=rn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array),i=rn(i,this.array),s=rn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ro&&(e.usage=this.usage),e}};var jr=class extends xn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ma=class extends xn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ne=class extends xn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Nf=0,fi=new ut,Ql=new _n,ws=new E,ai=new An,la=new An,On=new E,ct=class r extends sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gh(e)?Ma:jr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Dt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,n){return fi.makeTranslation(e,t,n),this.applyMatrix4(fi),this}scale(e,t,n){return fi.makeScale(e,t,n),this.applyMatrix4(fi),this}lookAt(e){return Ql.lookAt(e),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ne(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];ai.setFromBufferAttribute(s),this.morphTargetsRelative?(On.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(On),On.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(On)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new E,1/0);if(e){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];la.setFromBufferAttribute(o),this.morphTargetsRelative?(On.addVectors(ai.min,la.min),ai.expandByPoint(On),On.addVectors(ai.max,la.max),ai.expandByPoint(On)):(ai.expandByPoint(la.min),ai.expandByPoint(la.max))}ai.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)On.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(On));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)On.fromBufferAttribute(o,l),c&&(ws.fromBufferAttribute(e,l),On.add(ws)),i=Math.max(i,n.distanceToSquared(On))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let D=0;D<n.count;D++)o[D]=new E,c[D]=new E;let l=new E,h=new E,u=new E,d=new Ce,p=new Ce,v=new Ce,g=new E,f=new E;function m(D,U,O){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,U),u.fromBufferAttribute(n,O),d.fromBufferAttribute(s,D),p.fromBufferAttribute(s,U),v.fromBufferAttribute(s,O),h.sub(l),u.sub(l),p.sub(d),v.sub(d);let C=1/(p.x*v.y-v.x*p.y);isFinite(C)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(C),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(C),o[D].add(g),o[U].add(g),o[O].add(g),c[D].add(f),c[U].add(f),c[O].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let D=0,U=y.length;D<U;++D){let O=y[D],C=O.start;for(let L=C,q=C+O.count;L<q;L+=3)m(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let _=new E,x=new E,M=new E,w=new E;function P(D){M.fromBufferAttribute(i,D),w.copy(M);let U=o[D];_.copy(U),_.sub(M.multiplyScalar(M.dot(U))).normalize(),x.crossVectors(w,U);let O=x.dot(c[D])<0?-1:1;a.setXYZW(D,_.x,_.y,_.z,O)}for(let D=0,U=y.length;D<U;++D){let O=y[D],C=O.start;for(let L=C,q=C+O.count;L<q;L+=3)P(e.getX(L+0)),P(e.getX(L+1)),P(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xn(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new E,s=new E,a=new E,o=new E,c=new E,l=new E,h=new E,u=new E;if(e)for(let d=0,p=e.count;d<p;d+=3){let v=e.getX(d+0),g=e.getX(d+1),f=e.getX(d+2);i.fromBufferAttribute(t,v),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,f),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,f),o.add(h),c.add(h),l.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)On.fromBufferAttribute(e,t),On.normalize(),e.setXYZ(t,On.x,On.y,On.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,v=0;for(let g=0,f=c.length;g<f;g++){p=o.isInterleavedBufferAttribute?c[g]*o.data.stride+o.offset:c[g]*h;for(let m=0;m<h;m++)d[v++]=l[p++]}return new xn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let c=e(i[o],n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,u=l.length;h<u;h++){let d=e(l[h],n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uu=new ut,zr=new Xr,ao=new Kn,Bu=new E,oo=new E,lo=new E,co=new E,ec=new E,ho=new E,Ou=new E,uo=new E,Qe=class extends _n{constructor(e=new ct,t=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){ho.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],u=s[c];h!==0&&(ec.fromBufferAttribute(u,e),a?ho.addScaledVector(ec,h):ho.addScaledVector(ec.sub(t),h))}t.add(ho)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),zr.copy(e.ray).recast(e.near),ao.containsPoint(zr.origin)===!1&&(zr.intersectSphere(ao,Bu)===null||zr.origin.distanceToSquared(Bu)>(e.far-e.near)**2))return;Uu.copy(s).invert(),zr.copy(e.ray).applyMatrix4(Uu),n.boundingBox!==null&&zr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,zr)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,g=d.length;v<g;v++){let f=d[v],m=a[f.materialIndex];for(let y=Math.max(f.start,p.start),_=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));y<_;y+=3)i=po(this,m,e,n,l,h,u,o.getX(y),o.getX(y+1),o.getX(y+2)),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let v=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);v<g;v+=3)i=po(this,a,e,n,l,h,u,o.getX(v),o.getX(v+1),o.getX(v+2)),i&&(i.faceIndex=Math.floor(v/3),t.push(i));else if(c!==void 0)if(Array.isArray(a))for(let v=0,g=d.length;v<g;v++){let f=d[v],m=a[f.materialIndex];for(let y=Math.max(f.start,p.start),_=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));y<_;y+=3)i=po(this,m,e,n,l,h,u,y,y+1,y+2),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let v=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);v<g;v+=3)i=po(this,a,e,n,l,h,u,v,v+1,v+2),i&&(i.faceIndex=Math.floor(v/3),t.push(i))}};function po(r,e,t,n,i,s,a,o,c,l){r.getVertexPosition(o,oo),r.getVertexPosition(c,lo),r.getVertexPosition(l,co);let h=(function(u,d,p,v,g,f,m,y){let _;if(_=d.side===1?v.intersectTriangle(m,f,g,!0,y):v.intersectTriangle(g,f,m,d.side===0,y),_===null)return null;uo.copy(y),uo.applyMatrix4(u.matrixWorld);let x=p.ray.origin.distanceTo(uo);return x<p.near||x>p.far?null:{distance:x,point:uo.clone(),object:u}})(r,e,t,n,oo,lo,co,Ou);if(h){let u=new E;er.getBarycoord(Ou,oo,lo,co,u),i&&(h.uv=er.getInterpolatedAttribute(i,o,c,l,u,new Ce)),s&&(h.uv1=er.getInterpolatedAttribute(s,o,c,l,u,new Ce)),a&&(h.normal=er.getInterpolatedAttribute(a,o,c,l,u,new E),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new E,materialIndex:0};er.getNormal(oo,lo,co,d.normal),h.face=d,h.barycoord=u}return h}var et=class r extends ct{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;function v(g,f,m,y,_,x,M,w,P,D,U){let O=x/P,C=M/D,L=x/2,q=M/2,X=w/2,$=P+1,oe=D+1,K=0,Z=0,re=new E;for(let Le=0;Le<oe;Le++){let Ie=Le*C-q;for(let _e=0;_e<$;_e++){let be=_e*O-L;re[g]=be*y,re[f]=Ie*_,re[m]=X,l.push(re.x,re.y,re.z),re[g]=0,re[f]=0,re[m]=w>0?1:-1,h.push(re.x,re.y,re.z),u.push(_e/P),u.push(1-Le/D),K+=1}}for(let Le=0;Le<D;Le++)for(let Ie=0;Ie<P;Ie++){let _e=d+Ie+$*Le,be=d+Ie+$*(Le+1),xe=d+(Ie+1)+$*(Le+1),me=d+(Ie+1)+$*Le;c.push(_e,be,me),c.push(be,xe,me),Z+=6}o.addGroup(p,Z,U),p+=Z,d+=K}v("z","y","x",-1,-1,n,t,e,a,s,0),v("z","y","x",1,-1,n,t,-e,a,s,1),v("x","z","y",1,1,e,n,t,i,a,2),v("x","z","y",1,-1,e,n,-t,i,a,3),v("x","y","z",1,-1,e,t,n,i,s,4),v("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function os(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function jn(r){let e={};for(let t=0;t<r.length;t++){let n=os(r[t]);for(let i in n)e[i]=n[i]}return e}function vh(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:jt.workingColorSpace}var ip={clone:os,merge:jn},ni=class extends Jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Us=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=rr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xr=new E,Fu=new Ce,zu=new Ce,on=class extends Us{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Wr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Rs*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Wr*Math.atan(Math.tan(.5*Rs*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xr.x,xr.y).multiplyScalar(-e/xr.z),xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xr.x,xr.y).multiplyScalar(-e/xr.z)}getViewSize(e,t){return this.getViewBounds(e,Fu,zu),t.subVectors(zu,Fu)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Rs*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Es=-90,Do=class extends _n{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new on(Es,1,e,t);i.layers=this.layers,this.add(i);let s=new on(Es,1,e,t);s.layers=this.layers,this.add(s);let a=new on(Es,1,e,t);a.layers=this.layers,this.add(a);let o=new on(Es,1,e,t);o.layers=this.layers,this.add(o);let c=new on(Es,1,e,t);c.layers=this.layers,this.add(c);let l=new on(Es,1,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===rr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else{if(e!==ya)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1)}for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Ta=class extends Ln{constructor(e=[],t=301,n,i,s,a,o,c,l,h){super(e,t,n,i,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},No=class extends gi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ta(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new et(5,5,5),s=new ni({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new Qe(i,s),o=t.minFilter;return t.minFilter===ri&&(t.minFilter=Fn),new Do(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},ke=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},Uf={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let g of e.hand.values()){let f=t.getJointPose(g,n),m=this._getHandJoint(l,g);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,v=.005;l.inputState.pinching&&d>p+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Uf)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ke;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Hn=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Os=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ro,this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Zn=new E,Fs=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.applyMatrix4(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.applyNormalMatrix(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.transformDirection(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ci(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=rn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ci(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ci(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ci(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ci(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array),i=rn(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array),i=rn(i,this.array),s=rn(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new xn(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var $0=new E,Q0=new E,eg=new E,tg=new Ce,ng=new Ce,ig=new ut,rg=new E,sg=new E,ag=new E,og=new Ce,lg=new Ce,cg=new Ce;var hg=new E,ug=new E;var Gu=new E,ku=new $t,Vu=new $t,Bf=new E,Hu=new ut,fo=new E,tc=new Kn,Wu=new ut,nc=new Xr,qr=class extends Qe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=pc,this.bindMatrix=new ut,this.bindMatrixInverse=new ut,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new An),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fo),this.boundingBox.expandByPoint(fo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Kn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fo),this.boundingSphere.expandByPoint(fo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tc.copy(this.boundingSphere),tc.applyMatrix4(i),e.ray.intersectsSphere(tc)!==!1&&(Wu.copy(i).invert(),nc.copy(e.ray).applyMatrix4(Wu),this.boundingBox!==null&&nc.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,nc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new $t,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===pc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===kd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;ku.fromBufferAttribute(i.attributes.skinIndex,e),Vu.fromBufferAttribute(i.attributes.skinWeight,e),Gu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=Vu.getComponent(s);if(a!==0){let o=ku.getComponent(s);Hu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Bf.copy(Gu).applyMatrix4(Hu),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Tr=class extends _n{constructor(){super(),this.isBone=!0,this.type="Bone"}},ar=class extends Ln{constructor(e=null,t=1,n=1,i,s,a,o,c,l=1003,h=1003,u,d){super(null,a,o,c,l,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xu=new ut,Of=new ut,Yr=class r{constructor(e=[],t=[]){this.uuid=mi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ut)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ut;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Of;Xu.multiplyMatrices(o,t[s]),Xu.toArray(n,16*s)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ar(t,e,e,_i,yi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Tr),this.bones.push(a),this.boneInverses.push(new ut().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},br=class extends xn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},As=new ut,ju=new ut,mo=[],qu=new An,Ff=new ut,ca=new Qe,ha=new Kn,Zr=class extends Qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new br(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ff)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new An),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,As),qu.copy(e.boundingBox).applyMatrix4(As),this.boundingBox.union(qu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,As),ha.copy(e.boundingSphere).applyMatrix4(As),this.boundingSphere.union(ha)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=i[s+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ca.geometry=this.geometry,ca.material=this.material,ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ha.copy(this.boundingSphere),ha.applyMatrix4(n),e.ray.intersectsSphere(ha)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,As),ju.multiplyMatrices(n,As),ca.matrixWorld=ju,ca.raycast(e,mo);for(let a=0,o=mo.length;a<o;a++){let c=mo[a];c.instanceId=s,c.object=this,t.push(c)}mo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new br(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ar(new Float32Array(i*this.count),i,this.count,vl,yi));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ic=new E,zf=new E,Gf=new Dt,Ui=class{constructor(e=new E(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ic.subVectors(n,t).cross(zf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ic),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Gf.getNormalMatrix(e),i=this.coplanarPoint(ic).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gr=new Kn,kf=new Ce(.5,.5),go=new E,Sr=class{constructor(e=new Ui,t=new Ui,n=new Ui,i=new Ui,s=new Ui,a=new Ui){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],p=s[7],v=s[8],g=s[9],f=s[10],m=s[11],y=s[12],_=s[13],x=s[14],M=s[15];if(i[0].setComponents(l-a,p-h,m-v,M-y).normalize(),i[1].setComponents(l+a,p+h,m+v,M+y).normalize(),i[2].setComponents(l+o,p+u,m+g,M+_).normalize(),i[3].setComponents(l-o,p-u,m-g,M-_).normalize(),n)i[4].setComponents(c,d,f,x).normalize(),i[5].setComponents(l-c,p-d,m-f,M-x).normalize();else if(i[4].setComponents(l-c,p-d,m-f,M-x).normalize(),t===rr)i[5].setComponents(l+c,p+d,m+f,M+x).normalize();else{if(t!==ya)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(c,d,f,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(e){Gr.center.set(0,0,0);let t=kf.distanceTo(e.center);return Gr.radius=.7071067811865476+t,Gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(go.x=i.normal.x>0?e.max.x:e.min.x,go.y=i.normal.y>0?e.max.y:e.min.y,go.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(go)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Di=new ut,Ni=new Sr,Uo=class r{constructor(){this.coordinateSystem=rr}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Di.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Ni.setFromProjectionMatrix(Di,i.coordinateSystem,i.reversedDepth),Ni.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Di.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Ni.setFromProjectionMatrix(Di,i.coordinateSystem,i.reversedDepth),Ni.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Di.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Ni.setFromProjectionMatrix(Di,i.coordinateSystem,i.reversedDepth),Ni.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Di.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Ni.setFromProjectionMatrix(Di,i.coordinateSystem,i.reversedDepth),Ni.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Di.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Ni.setFromProjectionMatrix(Di,i.coordinateSystem,i.reversedDepth),Ni.containsPoint(e))return!0}return!1}clone(){return new r}};var yc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},dg=new ut,pg=new Je(1,1,1),fg=new Sr,mg=new Uo,gg=new An,vg=new Kn,yg=new E,_g=new E,xg=new E,Mg=new yc,Tg=new Qe;var wr=class extends Jn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Bo=new E,Oo=new E,Yu=new ut,ua=new Xr,vo=new Kn,rc=new E,Zu=new E,Kr=class extends _n{constructor(e=new ct,t=new wr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Bo.fromBufferAttribute(t,i-1),Oo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Bo.distanceTo(Oo);e.setAttribute("lineDistance",new Ne(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(i),vo.radius+=s,e.ray.intersectsSphere(vo)===!1)return;Yu.copy(i).invert(),ua.copy(e.ray).applyMatrix4(Yu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=d,g=p-1;v<g;v+=l){let f=h.getX(v),m=h.getX(v+1),y=yo(this,e,ua,c,f,m,v);y&&t.push(y)}if(this.isLineLoop){let v=h.getX(p-1),g=h.getX(d),f=yo(this,e,ua,c,v,g,p-1);f&&t.push(f)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=d,g=p-1;v<g;v+=l){let f=yo(this,e,ua,c,v,v+1,v);f&&t.push(f)}if(this.isLineLoop){let v=yo(this,e,ua,c,p-1,d,p-1);v&&t.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function yo(r,e,t,n,i,s,a){let o=r.geometry.attributes.position;if(Bo.fromBufferAttribute(o,i),Oo.fromBufferAttribute(o,s),t.distanceSqToSegment(Bo,Oo,rc,Zu)>n)return;rc.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(rc);return c<e.near||c>e.far?void 0:{distance:c,point:Zu.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var Ku=new E,Ju=new E,Jr=class extends Kr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Ku.fromBufferAttribute(t,i),Ju.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ku.distanceTo(Ju);e.setAttribute("lineDistance",new Ne(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ba=class extends Kr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},zs=class extends Jn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$u=new ut,_c=new Xr,_o=new Kn,xo=new E,Sa=class extends _n{constructor(e=new ct,t=new zs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(i),_o.radius+=s,e.ray.intersectsSphere(_o)===!1)return;$u.copy(i).invert(),_c.copy(e.ray).applyMatrix4($u);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null)for(let u=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);u<d;u++){let p=l.getX(u);xo.fromBufferAttribute(h,p),Qu(xo,p,c,i,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++)xo.fromBufferAttribute(h,u),Qu(xo,u,c,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function Qu(r,e,t,n,i,s,a){let o=_c.distanceSqToPoint(r);if(o<t){let c=new E;_c.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var qt=class extends Ln{constructor(e,t,n,i,s,a,o,c,l){super(e,t,n,i,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},wa=class extends Ln{constructor(e,t,n=1014,i,s,a,o=1003,c=1003,l,h=1026,u=1){if(h!==Ha&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},i,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ns(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ea=class extends Ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Gs=class r extends ct{constructor(e=1,t=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let a=[],o=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,v=2*n+s,g=i+1,f=new E,m=new E;for(let y=0;y<=v;y++){let _=0,x=0,M=0,w=0;if(y<=n){let U=y/n,O=U*Math.PI/2;x=-h-e*Math.cos(O),M=e*Math.sin(O),w=-e*Math.cos(O),_=U*u}else if(y<=n+s){let U=(y-n)/s;x=U*t-h,M=e,w=0,_=u+U*d}else{let U=(y-n-s)/n,O=U*Math.PI/2;x=h+e*Math.sin(O),M=e*Math.cos(O),w=e*Math.sin(O),_=u+d+U*u}let P=Math.max(0,Math.min(1,_/p)),D=0;y===0?D=.5/i:y===v&&(D=-.5/i);for(let U=0;U<=i;U++){let O=U/i,C=O*Math.PI*2,L=Math.sin(C),q=Math.cos(C);m.x=-M*q,m.y=x,m.z=M*L,o.push(m.x,m.y,m.z),f.set(-M*q,w,M*L),f.normalize(),c.push(f.x,f.y,f.z),l.push(O+D,P)}if(y>0){let U=(y-1)*g;for(let O=0;O<i;O++){let C=U+O,L=U+O+1,q=y*g+O,X=y*g+O+1;a.push(C,L,q),a.push(L,X,q)}}}this.setIndex(a),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ii=class r extends ct{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],c=[],l=new E,h=new Ce;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*i;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ne(a,3)),this.setAttribute("normal",new Ne(o,3)),this.setAttribute("uv",new Ne(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},tt=class r extends ct{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,c=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],p=[],v=0,g=[],f=n/2,m=0;function y(_){let x=v,M=new Ce,w=new E,P=0,D=_===!0?e:t,U=_===!0?1:-1;for(let C=1;C<=i;C++)u.push(0,f*U,0),d.push(0,U,0),p.push(.5,.5),v++;let O=v;for(let C=0;C<=i;C++){let L=C/i*c+o,q=Math.cos(L),X=Math.sin(L);w.x=D*X,w.y=f*U,w.z=D*q,u.push(w.x,w.y,w.z),d.push(0,U,0),M.x=.5*q+.5,M.y=.5*X*U+.5,p.push(M.x,M.y),v++}for(let C=0;C<i;C++){let L=x+C,q=O+C;_===!0?h.push(q,q+1,L):h.push(q+1,q,L),P+=3}l.addGroup(m,P,_===!0?1:2),m+=P}(function(){let _=new E,x=new E,M=0,w=(t-e)/n;for(let P=0;P<=s;P++){let D=[],U=P/s,O=U*(t-e)+e;for(let C=0;C<=i;C++){let L=C/i,q=L*c+o,X=Math.sin(q),$=Math.cos(q);x.x=O*X,x.y=-U*n+f,x.z=O*$,u.push(x.x,x.y,x.z),_.set(X,w,$).normalize(),d.push(_.x,_.y,_.z),p.push(L,1-U),D.push(v++)}g.push(D)}for(let P=0;P<i;P++)for(let D=0;D<s;D++){let U=g[D][P],O=g[D+1][P],C=g[D+1][P+1],L=g[D][P+1];(e>0||D!==0)&&(h.push(U,O,L),M+=3),(t>0||D!==s-1)&&(h.push(O,C,L),M+=3)}l.addGroup(m,M,0),m+=M})(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(d,3)),this.setAttribute("uv",new Ne(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ks=class r extends tt{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Er=class r extends ct{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(p,v,g,f){let m=f+1,y=[];for(let _=0;_<=m;_++){y[_]=[];let x=p.clone().lerp(g,_/m),M=v.clone().lerp(g,_/m),w=m-_;for(let P=0;P<=w;P++)y[_][P]=P===0&&_===m?x:x.clone().lerp(M,P/w)}for(let _=0;_<m;_++)for(let x=0;x<2*(m-_)-1;x++){let M=Math.floor(x/2);x%2==0?(c(y[_][M+1]),c(y[_+1][M]),c(y[_][M])):(c(y[_][M+1]),c(y[_+1][M+1]),c(y[_+1][M]))}}function c(p){s.push(p.x,p.y,p.z)}function l(p,v){let g=3*p;v.x=e[g+0],v.y=e[g+1],v.z=e[g+2]}function h(p,v,g,f){f<0&&p.x===1&&(a[v]=p.x-1),g.x===0&&g.z===0&&(a[v]=f/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let v=new E,g=new E,f=new E;for(let m=0;m<t.length;m+=3)l(t[m+0],v),l(t[m+1],g),l(t[m+2],f),o(v,g,f,p)})(i),(function(p){let v=new E;for(let g=0;g<s.length;g+=3)v.x=s[g+0],v.y=s[g+1],v.z=s[g+2],v.normalize().multiplyScalar(p),s[g+0]=v.x,s[g+1]=v.y,s[g+2]=v.z})(n),(function(){let p=new E;for(let v=0;v<s.length;v+=3){p.x=s[v+0],p.y=s[v+1],p.z=s[v+2];let g=u(p)/2/Math.PI+.5,f=d(p)/Math.PI+.5;a.push(g,1-f)}(function(){let v=new E,g=new E,f=new E,m=new E,y=new Ce,_=new Ce,x=new Ce;for(let M=0,w=0;M<s.length;M+=9,w+=6){v.set(s[M+0],s[M+1],s[M+2]),g.set(s[M+3],s[M+4],s[M+5]),f.set(s[M+6],s[M+7],s[M+8]),y.set(a[w+0],a[w+1]),_.set(a[w+2],a[w+3]),x.set(a[w+4],a[w+5]),m.copy(v).add(g).add(f).divideScalar(3);let P=u(m);h(y,w+0,v,P),h(_,w+2,g,P),h(x,w+4,f,P)}})(),(function(){for(let v=0;v<a.length;v+=6){let g=a[v+0],f=a[v+2],m=a[v+4],y=Math.max(g,f,m),_=Math.min(g,f,m);y>.9&&_<.1&&(g<.2&&(a[v+0]+=1),f<.2&&(a[v+2]+=1),m<.2&&(a[v+4]+=1))}})()})(),this.setAttribute("position",new Ne(s,3)),this.setAttribute("normal",new Ne(s.slice(),3)),this.setAttribute("uv",new Ne(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},Fo=class r extends Er{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Mo=new E,To=new E,sc=new E,bo=new er,zo=class extends ct{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Rs*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let v=0;v<c;v+=3){a?(l[0]=a.getX(v),l[1]=a.getX(v+1),l[2]=a.getX(v+2)):(l[0]=v,l[1]=v+1,l[2]=v+2);let{a:g,b:f,c:m}=bo;if(g.fromBufferAttribute(o,l[0]),f.fromBufferAttribute(o,l[1]),m.fromBufferAttribute(o,l[2]),bo.getNormal(sc),u[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[1]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,u[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let y=0;y<3;y++){let _=(y+1)%3,x=u[y],M=u[_],w=bo[h[y]],P=bo[h[_]],D=`${x}_${M}`,U=`${M}_${x}`;U in d&&d[U]?(sc.dot(d[U].normal)<=s&&(p.push(w.x,w.y,w.z),p.push(P.x,P.y,P.z)),d[U]=null):D in d||(d[D]={index0:l[y],index1:l[_],normal:sc.clone()})}}for(let v in d)if(d[v]){let{index0:g,index1:f}=d[v];Mo.fromBufferAttribute(o,g),To.fromBufferAttribute(o,f),p.push(Mo.x,Mo.y,Mo.z),p.push(To.x,To.y,To.z)}this.setAttribute("position",new Ne(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,c=0,l=s-1;for(;c<=l;)if(i=Math.floor(c+(l-c)/2),o=n[i]-a,o<0)c=i+1;else{if(!(o>0)){l=i;break}l=i-1}if(i=l,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),c=t||(a.isVector2?new Ce:new E);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new E,i=[],s=[],a=[],o=new E,c=new ut;for(let p=0;p<=e;p++){let v=p/e;i[p]=this.getTangentAt(v,new E)}s[0]=new E,a[0]=new E;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(kt(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(o,v))}a[p].crossVectors(i[p],s[p])}if(t===!0){let p=Math.acos(kt(s[0].dot(s[e]),-1,1));p/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let v=1;v<=e;v++)s[v].applyMatrix4(c.makeRotationAxis(i[v],p*v)),a[v].crossVectors(i[v],s[v])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Vs=class extends li{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Ce){let n=t,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Go=class extends Vs{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function yh(){let r=0,e=0,t=0,n=0;function i(s,a,o,c){r=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){i(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,u){let d=(a-s)/l-(o-s)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,p*=h,i(a,o,d,p)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var So=new E,ac=new yh,oc=new yh,lc=new yh,At=class extends li{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new E){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,c,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:h===0&&l===s-1&&(l=s-2,h=1),this.closed||l>0?o=i[(l-1)%s]:(So.subVectors(i[0],i[1]).add(i[0]),o=So);let u=i[l%s],d=i[(l+1)%s];if(this.closed||l+2<s?c=i[(l+2)%s]:(So.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=So),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,v=Math.pow(o.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(c),p);g<1e-4&&(g=1),v<1e-4&&(v=g),f<1e-4&&(f=g),ac.initNonuniformCatmullRom(o.x,u.x,d.x,c.x,v,g,f),oc.initNonuniformCatmullRom(o.y,u.y,d.y,c.y,v,g,f),lc.initNonuniformCatmullRom(o.z,u.z,d.z,c.z,v,g,f)}else this.curveType==="catmullrom"&&(ac.initCatmullRom(o.x,u.x,d.x,c.x,this.tension),oc.initCatmullRom(o.y,u.y,d.y,c.y,this.tension),lc.initCatmullRom(o.z,u.z,d.z,c.z,this.tension));return n.set(ac.calc(h),oc.calc(h),lc.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new E().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ed(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function ma(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function ga(r,e,t,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var Aa=class extends li{constructor(e=new Ce,t=new Ce,n=new Ce,i=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ce){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ga(e,i.x,s.x,a.x,o.x),ga(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ko=class extends li{constructor(e=new E,t=new E,n=new E,i=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new E){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(ga(e,i.x,s.x,a.x,o.x),ga(e,i.y,s.y,a.y,o.y),ga(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ca=class extends li{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vo=class extends li{constructor(e=new E,t=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new E){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new E){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends li{constructor(e=new Ce,t=new Ce,n=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ce){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(ma(e,i.x,s.x,a.x),ma(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends li{constructor(e=new E,t=new E,n=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new E){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(ma(e,i.x,s.x,a.x),ma(e,i.y,s.y,a.y),ma(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends li{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(ed(o,c.x,l.x,h.x,u.x),ed(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ce().fromArray(i))}return this}},Ho=Object.freeze({__proto__:null,ArcCurve:Go,CatmullRomCurve3:At,CubicBezierCurve:Aa,CubicBezierCurve3:ko,EllipseCurve:Vs,LineCurve:Ca,LineCurve3:Vo,QuadraticBezierCurve:Ra,QuadraticBezierCurve3:Ia,SplineCurve:Pa}),Wo=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ho[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Ho[i.type]().fromJSON(i))}return this}},Wn=class extends Wo{constructor(e){super(),this.type="Path",this.currentPoint=new Ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ca(this.currentPoint.clone(),new Ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Ra(this.currentPoint.clone(),new Ce(e,t),new Ce(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new Aa(this.currentPoint.clone(),new Ce(e,t),new Ce(n,i),new Ce(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Pa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,s,a,o,c),this}absellipse(e,t,n,i,s,a,o,c){let l=new Vs(e,t,n,i,s,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Zt=class extends Wn{constructor(e){super(e),this.uuid=mi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Wn().fromJSON(i))}return this}};function Vf(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=td(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(n&&(s=(function(h,u,d,p){let v=[];for(let g=0,f=u.length;g<f;g++){let m=td(h,u[g]*p,g<f-1?u[g+1]*p:h.length,p,!1);m===m.next&&(m.steiner=!0),v.push(Kf(m))}v.sort(qf);for(let g=0;g<v.length;g++)d=Yf(v[g],d);return d})(r,e,s,t)),r.length>80*t){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<i;d+=t){let p=r[d],v=r[d+1];p<o&&(o=p),v<c&&(c=v),p>h&&(h=p),v>u&&(u=v)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return La(s,a,t,o,c,l,0),a}function td(r,e,t,n,i){let s;if(i===(function(a,o,c,l){let h=0;for(let u=o,d=c-l;u<c;u+=l)h+=(a[d]-a[u])*(a[u+1]+a[d+1]),d=u;return h})(r,e,t,n)>0)for(let a=e;a<t;a+=n)s=nd(a/n|0,r[a],r[a+1],s);else for(let a=t-n;a>=e;a-=n)s=nd(a/n|0,r[a],r[a+1],s);return s&&Hs(s,s.next)&&(Na(s),s=s.next),s}function $r(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!Hs(n,n.next)&&Mn(n.prev,n,n.next)!==0)n=n.next;else{if(Na(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function La(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(c,l,h,u){let d=c;do d.z===0&&(d.z=xc(d.x,d.y,l,h,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==c);d.prevZ.nextZ=null,d.prevZ=null,(function(p){let v,g=1;do{let f,m=p;p=null;let y=null;for(v=0;m;){v++;let _=m,x=0;for(let w=0;w<g&&(x++,_=_.nextZ,_);w++);let M=g;for(;x>0||M>0&&_;)x!==0&&(M===0||!_||m.z<=_.z)?(f=m,m=m.nextZ,x--):(f=_,_=_.nextZ,M--),y?y.nextZ=f:p=f,f.prevZ=y,y=f;m=_}y.nextZ=null,g*=2}while(v>1)})(d)})(r,n,i,s);let o=r;for(;r.prev!==r.next;){let c=r.prev,l=r.next;if(s?Wf(r,n,i,s):Hf(r))e.push(c.i,r.i,l.i),Na(r),r=l.next,o=l.next;else if((r=l)===o){a?a===1?La(r=Xf($r(r),e),e,t,n,i,s,2):a===2&&jf(r,e,t,n,i,s):La($r(r),e,t,n,i,s,1);break}}}function Hf(r){let e=r.prev,t=r,n=r.next;if(Mn(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(i,s,a),u=Math.min(o,c,l),d=Math.max(i,s,a),p=Math.max(o,c,l),v=n.next;for(;v!==e;){if(v.x>=h&&v.x<=d&&v.y>=u&&v.y<=p&&pa(i,o,s,c,a,l,v.x,v.y)&&Mn(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Wf(r,e,t,n){let i=r.prev,s=r,a=r.next;if(Mn(i,s,a)>=0)return!1;let o=i.x,c=s.x,l=a.x,h=i.y,u=s.y,d=a.y,p=Math.min(o,c,l),v=Math.min(h,u,d),g=Math.max(o,c,l),f=Math.max(h,u,d),m=xc(p,v,e,t,n),y=xc(g,f,e,t,n),_=r.prevZ,x=r.nextZ;for(;_&&_.z>=m&&x&&x.z<=y;){if(_.x>=p&&_.x<=g&&_.y>=v&&_.y<=f&&_!==i&&_!==a&&pa(o,h,c,u,l,d,_.x,_.y)&&Mn(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=p&&x.x<=g&&x.y>=v&&x.y<=f&&x!==i&&x!==a&&pa(o,h,c,u,l,d,x.x,x.y)&&Mn(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=m;){if(_.x>=p&&_.x<=g&&_.y>=v&&_.y<=f&&_!==i&&_!==a&&pa(o,h,c,u,l,d,_.x,_.y)&&Mn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=p&&x.x<=g&&x.y>=v&&x.y<=f&&x!==i&&x!==a&&pa(o,h,c,u,l,d,x.x,x.y)&&Mn(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Xf(r,e){let t=r;do{let n=t.prev,i=t.next.next;!Hs(n,i)&&sp(n,t,t.next,i)&&Da(n,i)&&Da(i,n)&&(e.push(n.i,t.i,i.i),Na(t),Na(t.next),t=r=i),t=t.next}while(t!==r);return $r(t)}function jf(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Jf(a,o)){let c=ap(a,o);return a=$r(a,a.next),c=$r(c,c.next),La(a,e,t,n,i,s,0),void La(c,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function qf(r,e){let t=r.x-e.x;return t===0&&(t=r.y-e.y,t===0)&&(t=(r.next.y-r.y)/(r.next.x-r.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function Yf(r,e){let t=(function(i,s){let a=s,o=i.x,c=i.y,l,h=-1/0;if(Hs(i,a))return a;do{if(Hs(i,a.next))return a.next;if(c<=a.y&&c>=a.next.y&&a.next.y!==a.y){let g=a.x+(c-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(g<=o&&g>h&&(h=g,l=a.x<a.next.x?a:a.next,g===o))return l}a=a.next}while(a!==s);if(!l)return null;let u=l,d=l.x,p=l.y,v=1/0;a=l;do{if(o>=a.x&&a.x>=d&&o!==a.x&&rp(c<p?o:h,c,d,p,c<p?h:o,c,a.x,a.y)){let g=Math.abs(c-a.y)/(o-a.x);Da(a,i)&&(g<v||g===v&&(a.x>l.x||a.x===l.x&&Zf(l,a)))&&(l=a,v=g)}a=a.next}while(a!==u);return l})(r,e);if(!t)return e;let n=ap(t,r);return $r(n,n.next),$r(t,t.next)}function Zf(r,e){return Mn(r.prev,r,e.prev)<0&&Mn(e.next,r,r.next)<0}function xc(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Kf(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function rp(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function pa(r,e,t,n,i,s,a,o){return!(r===a&&e===o)&&rp(r,e,t,n,i,s,a,o)}function Jf(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&sp(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(Da(r,e)&&Da(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(Mn(r.prev,r,e.prev)||Mn(r,e.prev,e))||Hs(r,e)&&Mn(r.prev,r,r.next)>0&&Mn(e.prev,e,e.next)>0)}function Mn(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Hs(r,e){return r.x===e.x&&r.y===e.y}function sp(r,e,t,n){let i=Eo(Mn(r,e,t)),s=Eo(Mn(r,e,n)),a=Eo(Mn(t,n,r)),o=Eo(Mn(t,n,e));return i!==s&&a!==o||!(i!==0||!wo(r,t,e))||!(s!==0||!wo(r,n,e))||!(a!==0||!wo(t,r,n))||!(o!==0||!wo(t,e,n))}function wo(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Eo(r){return r>0?1:r<0?-1:0}function Da(r,e){return Mn(r.prev,r,r.next)<0?Mn(r,e,r.next)>=0&&Mn(r,r.prev,e)>=0:Mn(r,e,r.prev)<0||Mn(r,r.next,e)<0}function ap(r,e){let t=Mc(r.i,r.x,r.y),n=Mc(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function nd(r,e,t,n){let i=Mc(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Na(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Mc(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var Tc=class{static triangulate(e,t,n=2){return Vf(e,t,n)}},Bi=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];id(e),rd(n,e);let a=e.length;t.forEach(id);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,rd(n,t[c]);let o=Tc.triangulate(n,i);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function id(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function rd(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Yt=class r extends ct{constructor(e=new Zt([new Ce(.5,.5),new Ce(-.5,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,c=e.length;o<c;o++)a(e[o]);function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:$f,_,x,M,w,P,D=!1;m&&(_=m.getSpacedPoints(h),D=!0,d=!1,x=m.computeFrenetFrames(h,!1),M=new E,w=new E,P=new E),d||(f=0,p=0,v=0,g=0);let U=o.extractPoints(l),O=U.shape,C=U.holes;if(!Bi.isClockWise(O)){O=O.reverse();for(let G=0,b=C.length;G<b;G++){let N=C[G];Bi.isClockWise(N)&&(C[G]=N.reverse())}}function L(G){let b=10000000000000001e-36,N=G[0];for(let k=1;k<=G.length;k++){let z=k%G.length,le=G[z],J=le.x-N.x,ne=le.y-N.y,Oe=J*J+ne*ne,We=Math.max(Math.abs(le.x),Math.abs(le.y),Math.abs(N.x),Math.abs(N.y));Oe<=b*We*We?(G.splice(z,1),k--):N=le}}L(O),C.forEach(L);let q=C.length,X=O;for(let G=0;G<q;G++){let b=C[G];O=O.concat(b)}function $(G,b,N){return b||console.error("THREE.ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector(b,N)}let oe=O.length;function K(G,b,N){let k,z,le,J=G.x-b.x,ne=G.y-b.y,Oe=N.x-G.x,We=N.y-G.y,De=J*J+ne*ne,nt=J*We-ne*Oe;if(Math.abs(nt)>Number.EPSILON){let dt=Math.sqrt(De),xt=Math.sqrt(Oe*Oe+We*We),Ot=b.x-ne/dt,Pt=b.y+J/dt,St=((N.x-We/xt-Ot)*We-(N.y+Oe/xt-Pt)*Oe)/(J*We-ne*Oe);k=Ot+J*St-G.x,z=Pt+ne*St-G.y;let Ye=k*k+z*z;if(Ye<=2)return new Ce(k,z);le=Math.sqrt(Ye/2)}else{let dt=!1;J>Number.EPSILON?Oe>Number.EPSILON&&(dt=!0):J<-Number.EPSILON?Oe<-Number.EPSILON&&(dt=!0):Math.sign(ne)===Math.sign(We)&&(dt=!0),dt?(k=-ne,z=J,le=Math.sqrt(De)):(k=J,z=ne,le=Math.sqrt(De/2))}return new Ce(k/le,z/le)}let Z=[];for(let G=0,b=X.length,N=b-1,k=G+1;G<b;G++,N++,k++)N===b&&(N=0),k===b&&(k=0),Z[G]=K(X[G],X[N],X[k]);let re=[],Le,Ie,_e=Z.concat();for(let G=0,b=q;G<b;G++){let N=C[G];Le=[];for(let k=0,z=N.length,le=z-1,J=k+1;k<z;k++,le++,J++)le===z&&(le=0),J===z&&(J=0),Le[k]=K(N[k],N[le],N[J]);re.push(Le),_e=_e.concat(Le)}if(f===0)Ie=Bi.triangulateShape(X,C);else{let G=[],b=[];for(let N=0;N<f;N++){let k=N/f,z=p*Math.cos(k*Math.PI/2),le=v*Math.sin(k*Math.PI/2)+g;for(let J=0,ne=X.length;J<ne;J++){let Oe=$(X[J],Z[J],le);Y(Oe.x,Oe.y,-z),k===0&&G.push(Oe)}for(let J=0,ne=q;J<ne;J++){let Oe=C[J];Le=re[J];let We=[];for(let De=0,nt=Oe.length;De<nt;De++){let dt=$(Oe[De],Le[De],le);Y(dt.x,dt.y,-z),k===0&&We.push(dt)}k===0&&b.push(We)}}Ie=Bi.triangulateShape(G,b)}let be=Ie.length,xe=v+g;for(let G=0;G<oe;G++){let b=d?$(O[G],_e[G],xe):O[G];D?(w.copy(x.normals[0]).multiplyScalar(b.x),M.copy(x.binormals[0]).multiplyScalar(b.y),P.copy(_[0]).add(w).add(M),Y(P.x,P.y,P.z)):Y(b.x,b.y,0)}for(let G=1;G<=h;G++)for(let b=0;b<oe;b++){let N=d?$(O[b],_e[b],xe):O[b];D?(w.copy(x.normals[G]).multiplyScalar(N.x),M.copy(x.binormals[G]).multiplyScalar(N.y),P.copy(_[G]).add(w).add(M),Y(P.x,P.y,P.z)):Y(N.x,N.y,u/h*G)}for(let G=f-1;G>=0;G--){let b=G/f,N=p*Math.cos(b*Math.PI/2),k=v*Math.sin(b*Math.PI/2)+g;for(let z=0,le=X.length;z<le;z++){let J=$(X[z],Z[z],k);Y(J.x,J.y,u+N)}for(let z=0,le=C.length;z<le;z++){let J=C[z];Le=re[z];for(let ne=0,Oe=J.length;ne<Oe;ne++){let We=$(J[ne],Le[ne],k);D?Y(We.x,We.y+_[h-1].y,_[h-1].x+N):Y(We.x,We.y,u+N)}}}function me(G,b){let N=G.length;for(;--N>=0;){let k=N,z=N-1;z<0&&(z=G.length-1);for(let le=0,J=h+2*f;le<J;le++){let ne=oe*le,Oe=oe*(le+1);R(b+k+ne,b+z+ne,b+z+Oe,b+k+Oe)}}}function Y(G,b,N){c.push(G),c.push(b),c.push(N)}function ue(G,b,N){S(G),S(b),S(N);let k=i.length/3,z=y.generateTopUV(n,i,k-3,k-2,k-1);H(z[0]),H(z[1]),H(z[2])}function R(G,b,N,k){S(G),S(b),S(k),S(b),S(N),S(k);let z=i.length/3,le=y.generateSideWallUV(n,i,z-6,z-3,z-2,z-1);H(le[0]),H(le[1]),H(le[3]),H(le[1]),H(le[2]),H(le[3])}function S(G){i.push(c[3*G+0]),i.push(c[3*G+1]),i.push(c[3*G+2])}function H(G){s.push(G.x),s.push(G.y)}(function(){let G=i.length/3;if(d){let b=0,N=oe*b;for(let k=0;k<be;k++){let z=Ie[k];ue(z[2]+N,z[1]+N,z[0]+N)}b=h+2*f,N=oe*b;for(let k=0;k<be;k++){let z=Ie[k];ue(z[0]+N,z[1]+N,z[2]+N)}}else{for(let b=0;b<be;b++){let N=Ie[b];ue(N[2],N[1],N[0])}for(let b=0;b<be;b++){let N=Ie[b];ue(N[0]+oe*h,N[1]+oe*h,N[2]+oe*h)}}n.addGroup(G,i.length/3-G,0)})(),(function(){let G=i.length/3,b=0;me(X,b),b+=X.length;for(let N=0,k=C.length;N<k;N++){let z=C[N];me(z,b),b+=z.length}n.addGroup(G,i.length/3-G,1)})()}this.setAttribute("position",new Ne(i,3)),this.setAttribute("uv",new Ne(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ho[i.type]().fromJSON(i)),new r(n,e.options)}},$f={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],c=e[3*n+1],l=e[3*i],h=e[3*i+1];return[new Ce(s,a),new Ce(o,c),new Ce(l,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],c=e[3*t+2],l=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*i],p=e[3*i+1],v=e[3*i+2],g=e[3*s],f=e[3*s+1],m=e[3*s+2];return Math.abs(o-h)<Math.abs(a-l)?[new Ce(a,1-c),new Ce(l,1-u),new Ce(d,1-v),new Ce(g,1-m)]:[new Ce(o,1-c),new Ce(h,1-u),new Ce(p,1-v),new Ce(f,1-m)]}},Xo=class r extends Er{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},or=class r extends ct{constructor(e=[new Ce(0,-.5),new Ce(.5,0),new Ce(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=kt(i,0,2*Math.PI);let s=[],a=[],o=[],c=[],l=[],h=1/t,u=new E,d=new Ce,p=new E,v=new E,g=new E,f=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:f=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,p.x=1*m,p.y=-f,p.z=0*m,g.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:f=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,p.x=1*m,p.y=-f,p.z=0*m,v.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),c.push(p.x,p.y,p.z),g.copy(v)}for(let y=0;y<=t;y++){let _=n+y*h*i,x=Math.sin(_),M=Math.cos(_);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*x,u.y=e[w].y,u.z=e[w].x*M,a.push(u.x,u.y,u.z),d.x=y/t,d.y=w/(e.length-1),o.push(d.x,d.y);let P=c[3*w+0]*x,D=c[3*w+1],U=c[3*w+0]*M;l.push(P,D,U)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){let x=_+y*e.length,M=x,w=x+e.length,P=x+e.length+1,D=x+1;s.push(M,w,D),s.push(P,D,w)}this.setIndex(s),this.setAttribute("position",new Ne(a,3)),this.setAttribute("uv",new Ne(o,2)),this.setAttribute("normal",new Ne(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Ar=class r extends Er{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Qt=class r extends ct{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=e/o,d=t/c,p=[],v=[],g=[],f=[];for(let m=0;m<h;m++){let y=m*d-a;for(let _=0;_<l;_++){let x=_*u-s;v.push(x,-y,0),g.push(0,0,1),f.push(_/o),f.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<o;y++){let _=y+l*m,x=y+l*(m+1),M=y+1+l*(m+1),w=y+1+l*m;p.push(_,x,w),p.push(x,M,w)}this.setIndex(p),this.setAttribute("position",new Ne(v,3)),this.setAttribute("normal",new Ne(g,3)),this.setAttribute("uv",new Ne(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},jo=class r extends ct{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/(i=Math.max(1,i)),p=new E,v=new Ce;for(let g=0;g<=i;g++){for(let f=0;f<=n;f++){let m=s+f/n*a;p.x=u*Math.cos(m),p.y=u*Math.sin(m),c.push(p.x,p.y,p.z),l.push(0,0,1),v.x=(p.x/t+1)/2,v.y=(p.y/t+1)/2,h.push(v.x,v.y)}u+=d}for(let g=0;g<i;g++){let f=g*(n+1);for(let m=0;m<n;m++){let y=m+f,_=y,x=y+n+1,M=y+n+2,w=y+1;o.push(_,x,w),o.push(x,M,w)}}this.setIndex(o),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},lr=class r extends ct{constructor(e=new Zt([new Ce(0,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;function l(h){let u=i.length/3,d=h.extractPoints(t),p=d.shape,v=d.holes;Bi.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,m=v.length;f<m;f++){let y=v[f];Bi.isClockWise(y)===!0&&(v[f]=y.reverse())}let g=Bi.triangulateShape(p,v);for(let f=0,m=v.length;f<m;f++){let y=v[f];p=p.concat(y)}for(let f=0,m=p.length;f<m;f++){let y=p[f];i.push(y.x,y.y,0),s.push(0,0,1),a.push(y.x,y.y)}for(let f=0,m=g.length;f<m;f++){let y=g[f],_=y[0]+u,x=y[1]+u,M=y[2]+u;n.push(_,x,M),c+=3}}this.setIndex(n),this.setAttribute("position",new Ne(i,3)),this.setAttribute("normal",new Ne(s,3)),this.setAttribute("uv",new Ne(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},Ut=class r extends ct{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new E,d=new E,p=[],v=[],g=[],f=[];for(let m=0;m<=n;m++){let y=[],_=m/n,x=0;m===0&&a===0?x=.5/t:m===n&&c===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let w=M/t;u.x=-e*Math.cos(i+w*s)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(i+w*s)*Math.sin(a+_*o),v.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),f.push(w+x,1-_),y.push(l++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let _=h[m][y+1],x=h[m][y],M=h[m+1][y],w=h[m+1][y+1];(m!==0||a>0)&&p.push(_,x,w),(m!==n-1||c<Math.PI)&&p.push(x,M,w)}this.setIndex(p),this.setAttribute("position",new Ne(v,3)),this.setAttribute("normal",new Ne(g,3)),this.setAttribute("uv",new Ne(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},qo=class r extends Er{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Bt=class r extends ct{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],c=[],l=[],h=new E,u=new E,d=new E;for(let p=0;p<=n;p++)for(let v=0;v<=i;v++){let g=v/i*s,f=p/n*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(g),u.y=(e+t*Math.cos(f))*Math.sin(g),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(v/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let v=1;v<=i;v++){let g=(i+1)*p+v-1,f=(i+1)*(p-1)+v-1,m=(i+1)*(p-1)+v,y=(i+1)*p+v;a.push(g,f,y),a.push(f,m,y)}this.setIndex(a),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Yo=class r extends ct{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],c=[],l=[],h=[],u=new E,d=new E,p=new E,v=new E,g=new E,f=new E,m=new E;for(let _=0;_<=n;++_){let x=_/n*s*Math.PI*2;y(x,s,a,e,p),y(x+.01,s,a,e,v),f.subVectors(v,p),m.addVectors(v,p),g.crossVectors(f,m),m.crossVectors(g,f),g.normalize(),m.normalize();for(let M=0;M<=i;++M){let w=M/i*Math.PI*2,P=-t*Math.cos(w),D=t*Math.sin(w);u.x=p.x+(P*m.x+D*g.x),u.y=p.y+(P*m.y+D*g.y),u.z=p.z+(P*m.z+D*g.z),c.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),l.push(d.x,d.y,d.z),h.push(_/n),h.push(M/i)}}for(let _=1;_<=n;_++)for(let x=1;x<=i;x++){let M=(i+1)*(_-1)+(x-1),w=(i+1)*_+(x-1),P=(i+1)*_+x,D=(i+1)*(_-1)+x;o.push(M,w,D),o.push(w,P,D)}function y(_,x,M,w,P){let D=Math.cos(_),U=Math.sin(_),O=M/x*_,C=Math.cos(O);P.x=w*(2+C)*.5*D,P.y=w*(2+C)*U*.5,P.z=w*Math.sin(O)*.5}this.setIndex(o),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},It=class r extends ct{constructor(e=new Ia(new E(-1,-1,0),new E(-1,1,0),new E(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new E,c=new E,l=new Ce,h=new E,u=[],d=[],p=[],v=[];function g(f){h=e.getPointAt(f/t,h);let m=a.normals[f],y=a.binormals[f];for(let _=0;_<=i;_++){let x=_/i*Math.PI*2,M=Math.sin(x),w=-Math.cos(x);c.x=w*m.x+M*y.x,c.y=w*m.y+M*y.y,c.z=w*m.z+M*y.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)g(f);g(s===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let m=0;m<=i;m++)l.x=f/t,l.y=m/i,p.push(l.x,l.y)})(),(function(){for(let f=1;f<=t;f++)for(let m=1;m<=i;m++){let y=(i+1)*(f-1)+(m-1),_=(i+1)*f+(m-1),x=(i+1)*f+m,M=(i+1)*(f-1)+m;v.push(y,_,M),v.push(_,x,M)}})()})(),this.setIndex(v),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(d,3)),this.setAttribute("uv",new Ne(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Ho[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Zo=class extends ct{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new E,s=new E;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],d=u.start;for(let p=d,v=d+u.count;p<v;p+=3)for(let g=0;g<3;g++){let f=o.getX(p+g),m=o.getX(p+(g+1)%3);i.fromBufferAttribute(a,f),s.fromBufferAttribute(a,m),sd(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,u=3*o+(l+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),sd(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ne(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function sd(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var bg=Object.freeze({__proto__:null,BoxGeometry:et,CapsuleGeometry:Gs,CircleGeometry:ii,ConeGeometry:ks,CylinderGeometry:tt,DodecahedronGeometry:Fo,EdgesGeometry:zo,ExtrudeGeometry:Yt,IcosahedronGeometry:Xo,LatheGeometry:or,OctahedronGeometry:Ar,PlaneGeometry:Qt,PolyhedronGeometry:Er,RingGeometry:jo,ShapeGeometry:lr,SphereGeometry:Ut,TetrahedronGeometry:qo,TorusGeometry:Bt,TorusKnotGeometry:Yo,TubeGeometry:It,WireframeGeometry:Zo}),Qr=class extends Jn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Je(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var Tt=class extends Jn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jt=class extends Tt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Cr=class extends Jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ko=class extends Jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ao(r,e){return r&&r.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r):r}function Qf(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function em(r){let e=r.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort(function(n,i){return r[n]-r[i]}),t}function ad(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let c=0;c!==e;++c)i[a++]=r[o+c]}return i}function op(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}var cr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jo=class extends cr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fc,endingEnd:fc}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case mc:s=e,o=2*t-n;break;case gc:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case mc:a=e,c=2*n-t;break;case gc:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=.5*(n-t),h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,v=(n-t)/(i-t),g=v*v,f=g*v,m=-d*f+2*d*g-d*v,y=(1+d)*f+(-1.5-2*d)*g+(-.5+d)*v+1,_=(-1-p)*f+(1.5+p)*g+.5*v,x=p*f-p*g;for(let M=0;M!==o;++M)s[M]=m*a[h+M]+y*a[l+M]+_*a[c+M]+x*a[u+M];return s}},$o=class extends cr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[l+d]*u+a[c+d]*h;return s}},Qo=class extends cr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ti=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ao(t,this.TimeBufferType),this.values=Ao(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ao(e.times,Array),values:Ao(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vr:t=this.InterpolantFactoryMethodDiscrete;break;case Hr:t=this.InterpolantFactoryMethodLinear;break;case Co:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return Hr;case this.InterpolantFactoryMethodSmooth:return Co}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&Qf(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Co,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o];if(l!==e[o+1]&&(o!==1||l!==e[0]))if(i)c=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let v=t[h+p];if(v!==t[u+p]||v!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};ti.prototype.ValueTypeName="",ti.prototype.TimeBufferType=Float32Array,ti.prototype.ValueBufferType=Float32Array,ti.prototype.DefaultInterpolation=Hr;var tr=class extends ti{constructor(e,t,n){super(e,t,n)}};tr.prototype.ValueTypeName="bool",tr.prototype.ValueBufferType=Array,tr.prototype.DefaultInterpolation=Vr,tr.prototype.InterpolantFactoryMethodLinear=void 0,tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends ti{constructor(e,t,n,i){super(e,t,n,i)}};Ua.prototype.ValueTypeName="color";var Fi=class extends ti{constructor(e,t,n,i){super(e,t,n,i)}};Fi.prototype.ValueTypeName="number";var el=class extends cr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)Dn.slerpFlat(s,0,a,l-o,a,l,c);return s}},zi=class extends ti{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new el(this.times,this.values,this.getValueSize(),e)}};zi.prototype.ValueTypeName="quaternion",zi.prototype.InterpolantFactoryMethodSmooth=void 0;var nr=class extends ti{constructor(e,t,n){super(e,t,n)}};nr.prototype.ValueTypeName="string",nr.prototype.ValueBufferType=Array,nr.prototype.DefaultInterpolation=Vr,nr.prototype.InterpolantFactoryMethodLinear=void 0,nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends ti{constructor(e,t,n,i){super(e,t,n,i)}};Gi.prototype.ValueTypeName="vector";var Ba=class{constructor(e="",t=-1,n=[],i=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=mi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(tm(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(ti.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);let h=em(c);c=ad(c,1,h),l=ad(l,1,h),i||c[0]!==0||(c.push(s),l.push(l[0])),a.push(new Fi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,u,d,p,v){if(d.length!==0){let g=[],f=[];op(d,g,f,p),g.length!==0&&v.push(new h(u,g,f))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let u=l[h].keys;if(u&&u.length!==0)if(u[0].morphTargets){let d={},p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let v=0;v<u[p].morphTargets.length;v++)d[u[p].morphTargets[v]]=-1;for(let v in d){let g=[],f=[];for(let m=0;m!==u[p].morphTargets.length;++m){let y=u[p];g.push(y.time),f.push(y.morphTarget===v?1:0)}i.push(new Fi(".morphTargetInfluence["+v+"]",g,f))}c=d.length*a}else{let d=".bones["+t[h].name+"]";n(Gi,d+".position",u,"pos",i),n(zi,d+".quaternion",u,"rot",i),n(Gi,d+".scale",u,"scl",i)}}return i.length===0?null:new this(s,c,i,o)}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let i=this.tracks[t];e=Math.max(e,i.times[i.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function tm(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=(function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Fi;case"vector":case"vector2":case"vector3":case"vector4":return Gi;case"color":return Ua;case"quaternion":return zi;case"bool":case"boolean":return tr;case"string":return nr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)})(r.type);if(r.times===void 0){let t=[],n=[];op(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var Oi={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},tl=class{constructor(e,t,n){let i=this,s,a=!1,o=0,c=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){c++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,c),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,c),o===c&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],v=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},lp=new tl,ki=class{constructor(e){this.manager=e!==void 0?e:lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ki.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qi={},bc=class extends Error{constructor(e,t){super(e),this.response=t}},Ws=class extends ki{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Oi.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Qi[e]!==void 0)return void Qi[e].push({onLoad:t,onProgress:n,onError:i});Qi[e]=[],Qi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Qi[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=d?parseInt(d):0,v=p!==0,g=0,f=new ReadableStream({start(m){(function y(){u.read().then(({done:_,value:x})=>{if(_)m.close();else{g+=x.byteLength;let M=new ProgressEvent("progress",{lengthComputable:v,loaded:g,total:p});for(let w=0,P=h.length;w<P;w++){let D=h[w];D.onProgress&&D.onProgress(M)}m.enqueue(x),y()}},_=>{m.error(_)})})()}});return new Response(f)}throw new bc(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Oi.add(`file:${e}`,l);let h=Qi[e];delete Qi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(l)}}).catch(l=>{let h=Qi[e];if(h===void 0)throw this.manager.itemError(e),l;delete Qi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Cs=new WeakMap,nl=class extends ki{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Oi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=Cs.get(a);u===void 0&&(u=[],Cs.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=Ls("img");function c(){h(),t&&t(this);let u=Cs.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}Cs.delete(this),s.manager.itemEnd(e)}function l(u){h(),i&&i(u),Oi.remove(`image:${e}`);let d=Cs.get(this)||[];for(let p=0;p<d.length;p++){let v=d[p];v.onError&&v.onError(u)}Cs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Oi.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}};var Rr=class extends ki{constructor(e){super(e)}load(e,t,n,i){let s=new Ln,a=new nl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},es=class extends _n{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ci=class extends es{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},cc=new ut,od=new E,ld=new E,Oa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=Hi,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;od.setFromMatrixPosition(e.matrixWorld),t.position.copy(od),ld.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ld),t.updateMatrixWorld(),cc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sc=class extends Oa{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=2*Wr*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;n===t.fov&&i===t.aspect&&s===t.far||(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ts=class extends es{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Sc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},cd=new ut,da=new E,hc=new E,wc=class extends Oa{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ce(4,2),this._viewportCount=6,this._viewports=[new $t(2,1,1,1),new $t(0,1,1,1),new $t(3,1,1,1),new $t(1,1,1,1),new $t(3,0,1,1),new $t(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),da.setFromMatrixPosition(e.matrixWorld),n.position.copy(da),hc.copy(n.position),hc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(hc),n.updateMatrixWorld(),i.makeTranslation(-da.x,-da.y,-da.z),cd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cd,n.coordinateSystem,n.reversedDepth)}},ns=class extends es{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new wc}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},hr=class extends Us{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ec=class extends Oa{constructor(){super(new hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xn=class extends es{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new Ec}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ur=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var uc=new WeakMap,Fa=class extends ki{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Oi.get(`image-bitmap:${e}`);if(a!==void 0)return s.manager.itemStart(e),a.then?void a.then(l=>{if(uc.has(a)!==!0)return t&&t(l),s.manager.itemEnd(e),l;i&&i(uc.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)}):(setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a);let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Oi.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){i&&i(l),uc.set(c,l),Oi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Oi.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Sg=new ut,wg=new ut,Eg=new ut;var il=class extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ag=new E,Cg=new Dn,Rg=new E,Ig=new E,Pg=new E;var Lg=new E,Dg=new Dn,Ng=new E,Ug=new E;var _h="\\[\\]\\.:\\/",nm=new RegExp("["+_h+"]","g"),dc="[^"+_h+"]",im="[^"+_h.replace("\\.","")+"]",rm=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",dc)+/(WCOD+)?/.source.replace("WCOD",im)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dc)+"$"),sm=["material","materials","bones","map"],un=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(nm,"")}static parseTrackName(e){let t=rm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);sm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(l!==void 0){if(e[l]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};un.Composite=class{constructor(r,e,t){let n=t||un.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},un.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},un.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},un.prototype.GetterByBindingType=[un.prototype._getValue_direct,un.prototype._getValue_array,un.prototype._getValue_arrayElement,un.prototype._getValue_toArray],un.prototype.SetterByBindingTypeAndVersioning=[[un.prototype._setValue_direct,un.prototype._setValue_direct_setNeedsUpdate,un.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[un.prototype._setValue_array,un.prototype._setValue_array_setNeedsUpdate,un.prototype._setValue_array_setMatrixWorldNeedsUpdate],[un.prototype._setValue_arrayElement,un.prototype._setValue_arrayElement_setNeedsUpdate,un.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[un.prototype._setValue_fromArray,un.prototype._setValue_fromArray_setNeedsUpdate,un.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bg=new Float32Array(1);var Og=new ut;var Fg=new Ce;var zg=new E,Gg=new E,kg=new E,Vg=new E,Hg=new E,Wg=new E,Xg=new E;var jg=new E;var qg=new E,Yg=new ut,Zg=new ut;var Kg=new E,Jg=new Je,$g=new Je;var Qg=new E,e1=new E,t1=new E;var n1=new E,i1=new Us;var r1=new An;var s1=new E;function xh(r,e,t,n){let i=(function(s){switch(s){case Hi:case Lc:return{byteLength:1,components:1};case Zs:case Dc:case Lr:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case ss:case fl:case yi:return{byteLength:4,components:1};case Nc:case Uc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(t){case 1021:return r*e;case vl:case yl:return r*e/i.components*i.byteLength;case 1030:case 1031:return r*e*2/i.components*i.byteLength;case 1022:return r*e*3/i.components*i.byteLength;case _i:case 1033:return r*e*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(r/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Lp(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function om(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(r.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let i=e.get(t);if(i===void 0)e.set(t,(function(s,a){let o=s.array,c=s.usage,l=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(a,h),r.bufferData(a,o,c),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=r.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:l}})(t,n));else if(i.version<t.version){if(i.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let c=a.array,l=a.updateRanges;if(r.bindBuffer(o,s),l.length===0)r.bufferSubData(o,0,c);else{l.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<l.length;u++){let d=l[h],p=l[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,l[h]=p)}l.length=h+1;for(let u=0,d=l.length;u<d;u++){let p=l[u];r.bufferSubData(o,p.start*c.BYTES_PER_ELEMENT,c,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(i.buffer,t,n),i.version=t.version}}}}var Vt={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Ze={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Dt}},envmap:{envMap:{value:null},envMapRotation:{value:new Dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Dt},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0},uvTransform:{value:new Dt}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}}},Wi={basic:{uniforms:jn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:jn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new Je(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:jn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:jn([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:jn([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new Je(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:jn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:jn([Ze.points,Ze.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:jn([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:jn([Ze.common,Ze.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:jn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:jn([Ze.sprite,Ze.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Dt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:jn([Ze.common,Ze.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:jn([Ze.lights,Ze.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Wi.physical={uniforms:jn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Dt},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Dt},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Dt},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Dt},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Dt},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Dt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var bl={r:0,b:0,g:0},ls=new Ri,lm=new ut;function cm(r,e,t,n,i,s,a){let o=new Je(0),c,l,h=s===!0?0:1,u=null,d=0,p=null;function v(f){let m=f.isScene===!0?f.background:null;return m&&m.isTexture&&(m=(f.backgroundBlurriness>0?t:e).get(m)),m}function g(f,m){f.getRGB(bl,vh(r)),n.buffers.color.setClear(bl.r,bl.g,bl.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(f,m=1){o.set(f),h=m,g(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,g(o,h)},render:function(f){let m=!1,y=v(f);y===null?g(o,h):y&&y.isColor&&(g(y,1),m=!0);let _=r.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||m)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(f,m){let y=v(m);y&&(y.isCubeTexture||y.mapping===Va)?(l===void 0&&(l=new Qe(new et(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:os(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,x,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),ls.copy(m.backgroundRotation),ls.x*=-1,ls.y*=-1,ls.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),l.material.uniforms.envMap.value=y,l.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(lm.makeRotationFromEuler(ls)),l.material.toneMapped=jt.getTransfer(y.colorSpace)!==sn,u===y&&d===y.version&&p===r.toneMapping||(l.material.needsUpdate=!0,u=y,d=y.version,p=r.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Qe(new Qt(2,2),new ni({name:"BackgroundMaterial",uniforms:os(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Ir,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=jt.getTransfer(y.colorSpace)!==sn,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),u===y&&d===y.version&&p===r.toneMapping||(c.material.needsUpdate=!0,u=y,d=y.version,p=r.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function hm(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=l(null),s=i,a=!1;function o(m){return r.bindVertexArray(m)}function c(m){return r.deleteVertexArray(m)}function l(m){let y=[],_=[],x=[];for(let M=0;M<t;M++)y[M]=0,_[M]=0,x[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:_,attributeDivisors:x,object:m,attributes:{},index:null}}function h(){let m=s.newAttributes;for(let y=0,_=m.length;y<_;y++)m[y]=0}function u(m){d(m,0)}function d(m,y){let _=s.newAttributes,x=s.enabledAttributes,M=s.attributeDivisors;_[m]=1,x[m]===0&&(r.enableVertexAttribArray(m),x[m]=1),M[m]!==y&&(r.vertexAttribDivisor(m,y),M[m]=y)}function p(){let m=s.newAttributes,y=s.enabledAttributes;for(let _=0,x=y.length;_<x;_++)y[_]!==m[_]&&(r.disableVertexAttribArray(_),y[_]=0)}function v(m,y,_,x,M,w,P){P===!0?r.vertexAttribIPointer(m,y,_,M,w):r.vertexAttribPointer(m,y,_,x,M,w)}function g(){f(),a=!0,s!==i&&(s=i,o(s.object))}function f(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(m,y,_,x,M){let w=!1,P=(function(D,U,O){let C=O.wireframe===!0,L=n[D.id];L===void 0&&(L={},n[D.id]=L);let q=L[U.id];q===void 0&&(q={},L[U.id]=q);let X=q[C];return X===void 0&&(X=l(r.createVertexArray()),q[C]=X),X})(x,_,y);s!==P&&(s=P,o(s.object)),w=(function(D,U,O,C){let L=s.attributes,q=U.attributes,X=0,$=O.getAttributes();for(let oe in $)if($[oe].location>=0){let K=L[oe],Z=q[oe];if(Z===void 0&&(oe==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),oe==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor)),K===void 0||K.attribute!==Z||Z&&K.data!==Z.data)return!0;X++}return s.attributesNum!==X||s.index!==C})(m,x,_,M),w&&(function(D,U,O,C){let L={},q=U.attributes,X=0,$=O.getAttributes();for(let oe in $)if($[oe].location>=0){let K=q[oe];K===void 0&&(oe==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),oe==="instanceColor"&&D.instanceColor&&(K=D.instanceColor));let Z={};Z.attribute=K,K&&K.data&&(Z.data=K.data),L[oe]=Z,X++}s.attributes=L,s.attributesNum=X,s.index=C})(m,x,_,M),M!==null&&e.update(M,r.ELEMENT_ARRAY_BUFFER),(w||a)&&(a=!1,(function(D,U,O,C){h();let L=C.attributes,q=O.getAttributes(),X=U.defaultAttributeValues;for(let $ in q){let oe=q[$];if(oe.location>=0){let K=L[$];if(K===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),K!==void 0){let Z=K.normalized,re=K.itemSize,Le=e.get(K);if(Le===void 0)continue;let Ie=Le.buffer,_e=Le.type,be=Le.bytesPerElement,xe=_e===r.INT||_e===r.UNSIGNED_INT||K.gpuType===fl;if(K.isInterleavedBufferAttribute){let me=K.data,Y=me.stride,ue=K.offset;if(me.isInstancedInterleavedBuffer){for(let R=0;R<oe.locationSize;R++)d(oe.location+R,me.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let R=0;R<oe.locationSize;R++)u(oe.location+R);r.bindBuffer(r.ARRAY_BUFFER,Ie);for(let R=0;R<oe.locationSize;R++)v(oe.location+R,re/oe.locationSize,_e,Z,Y*be,(ue+re/oe.locationSize*R)*be,xe)}else{if(K.isInstancedBufferAttribute){for(let me=0;me<oe.locationSize;me++)d(oe.location+me,K.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let me=0;me<oe.locationSize;me++)u(oe.location+me);r.bindBuffer(r.ARRAY_BUFFER,Ie);for(let me=0;me<oe.locationSize;me++)v(oe.location+me,re/oe.locationSize,_e,Z,re*be,re/oe.locationSize*me*be,xe)}}else if(X!==void 0){let Z=X[$];if(Z!==void 0)switch(Z.length){case 2:r.vertexAttrib2fv(oe.location,Z);break;case 3:r.vertexAttrib3fv(oe.location,Z);break;case 4:r.vertexAttrib4fv(oe.location,Z);break;default:r.vertexAttrib1fv(oe.location,Z)}}}}p()})(m,y,_,x),M!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(M).buffer))},reset:g,resetDefaultState:f,dispose:function(){g();for(let m in n){let y=n[m];for(let _ in y){let x=y[_];for(let M in x)c(x[M].object),delete x[M];delete y[_]}delete n[m]}},releaseStatesOfGeometry:function(m){if(n[m.id]===void 0)return;let y=n[m.id];for(let _ in y){let x=y[_];for(let M in x)c(x[M].object),delete x[M];delete y[_]}delete n[m.id]},releaseStatesOfProgram:function(m){for(let y in n){let _=n[y];if(_[m.id]===void 0)continue;let x=_[m.id];for(let M in x)c(x[M].object),delete x[M];delete _[m.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function um(r,e,t){let n;function i(s,a,o){o!==0&&(r.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){r.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=i,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let c=0;for(let l=0;l<o;l++)c+=a[l];t.update(c,n,1)},this.renderMultiDrawInstances=function(s,a,o,c){if(o===0)return;let l=e.get("WEBGL_multi_draw");if(l===null)for(let h=0;h<s.length;h++)i(s[h],a[h],c[h]);else{l.multiDrawArraysInstancedWEBGL(n,s,0,a,0,c,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*c[u];t.update(h,n,1)}}}function dm(r,e,t,n){let i;function s(d){if(d==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let c=t.logarithmicDepthBuffer===!0,l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:s,textureFormatReadable:function(d){return d===_i||n.convert(d)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===Lr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Hi&&n.convert(d)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==yi&&!p)},precision:a,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:h,maxVertexTextures:u,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function pm(r){let e=this,t=null,n=0,i=!1,s=!1,a=new Ui,o=new Dt,c={value:null,needsUpdate:!1};function l(h,u,d,p){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=c.value,p!==!0||g===null){let f=d+4*v,m=u.matrixWorldInverse;o.getNormalMatrix(m),(g===null||g.length<f)&&(g=new Float32Array(f));for(let y=0,_=d;y!==v;++y,_+=4)a.copy(h[y]).applyMatrix4(m,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=l(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,f=r.get(h);if(!i||p===null||p.length===0||s&&!g)s?l(null):(function(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let m=s?0:n,y=4*m,_=f.clippingState||null;c.value=_,_=l(p,u,y,d);for(let x=0;x!==y;++x)_[x]=t[x];f.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=m}}}function fm(r){let e=new WeakMap;function t(i,s){return s===ul?i.mapping=qs:s===dl&&(i.mapping=is),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===ul||s===dl){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new No(a.height);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var cp=[.125,.215,.35,.446,.526,.582],ja=20,Mh=new hr,hp=new Je,Th=null,bh=0,Sh=0,wh=!1,hs=(1+Math.sqrt(5))/2,Qs=1/hs,up=[new E(-hs,Qs,0),new E(hs,Qs,0),new E(-Qs,0,hs),new E(Qs,0,hs),new E(0,hs,-Qs),new E(0,hs,Qs),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)],mm=new E,Dr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){let{size:a=256,position:o=mm}=s;Th=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Th,bh,Sh),this._renderer.xr.enabled=wh,e.scissorTest=!1,Sl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qs||e.mapping===is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Th=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:Lr,format:_i,colorSpace:zn,depthBuffer:!1},i=dp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dp(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],c=[],l=[],h=a,u=a-4+1+cp.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);c.push(p);let v=1/p;d>a-4?v=cp[d-a+4-1]:d===0&&(v=0),l.push(v);let g=1/(p-2),f=-g,m=1+g,y=[f,f,m,f,m,m,f,f,m,m,f,m],_=6,x=6,M=3,w=2,P=1,D=new Float32Array(M*x*_),U=new Float32Array(w*x*_),O=new Float32Array(P*x*_);for(let L=0;L<_;L++){let q=L%3*2/3-1,X=L>2?0:-1,$=[q,X,0,q+2/3,X,0,q+2/3,X+1,0,q,X,0,q+2/3,X+1,0,q,X+1,0];D.set($,M*x*L),U.set(y,w*x*L);let oe=[L,L,L,L,L,L];O.set(oe,P*x*L)}let C=new ct;C.setAttribute("position",new xn(D,M)),C.setAttribute("uv",new xn(U,w)),C.setAttribute("faceIndex",new xn(O,P)),o.push(C),h>4&&h--}return{lodPlanes:o,sizeLods:c,sigmas:l}})(s)),this._blurMaterial=(function(a,o,c){let l=new Float32Array(ja),h=new E(0,1,0);return new ni({name:"SphericalGaussianBlur",defines:{n:ja,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/c,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:l},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Uh(),fragmentShader:`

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
		`,blending:Pr,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new Qe(this._lodPlanes[0],e);this._renderer.compile(t,Mh)}_sceneToCubeUV(e,t,n,i,s){let a=new on(90,1,t,n),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,u=l.toneMapping;l.getClearColor(hp),l.toneMapping=dr,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(i),l.clearDepth(),l.setRenderTarget(null));let d=new dn({name:"PMREM.Background",side:hi,depthWrite:!1,depthTest:!1}),p=new Qe(new et,d),v=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,v=!0):(d.color.copy(hp),v=!0);for(let f=0;f<6;f++){let m=f%3;m===0?(a.up.set(0,o[f],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+c[f],s.y,s.z)):m===1?(a.up.set(0,0,o[f]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+c[f],s.z)):(a.up.set(0,o[f],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+c[f]));let y=this._cubeSize;Sl(i,m*y,f>2?y:0,y,y),l.setRenderTarget(i),v&&l.render(p,a),l.render(e,a)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=u,l.autoClear=h,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===qs||e.mapping===is;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=fp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pp());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new Qe(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Sl(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,Mh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=up[(i-s-1)%up.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new Qe(this._lodPlanes[i],l),u=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,v=s/p,g=isFinite(s)?1+Math.floor(3*v):ja;g>ja&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let f=[],m=0;for(let x=0;x<ja;++x){let M=x/v,w=Math.exp(-M*M/2);f.push(w),x===0?m+=w:x<g&&(m+=2*w)}for(let x=0;x<f.length;x++)f[x]=f[x]/m;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=p,u.mipInt.value=y-n;let _=this._sizeLods[i];Sl(t,3*_*(i>y-4?i-y+4:0),4*(this._cubeSize-_),3*_,2*_),c.setRenderTarget(t),c.render(h,Mh)}};function dp(r,e,t){let n=new gi(r,e,t);return n.texture.mapping=Va,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sl(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function pp(){return new ni({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uh(),fragmentShader:`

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
		`,blending:Pr,depthTest:!1,depthWrite:!1})}function fp(){return new ni({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uh(),fragmentShader:`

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
	`}function gm(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===ul||s===dl,o=s===qs||s===is;if(a||o){let c=e.get(i),l=c!==void 0?c.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==l)return t===null&&(t=new Dr(r)),c=a?t.fromEquirectangular(i,c):t.fromCubemap(i,c),c.texture.pmremVersion=i.pmremVersion,e.set(i,c),c.texture;if(c!==void 0)return c.texture;{let h=i.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new Dr(r)),c=a?t.fromEquirectangular(i):t.fromCubemap(i),c.texture.pmremVersion=i.pmremVersion,e.set(i,c),i.addEventListener("dispose",n),c.texture):null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function vm(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ds("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function ym(r,e,t,n){let i={},s=new WeakMap;function a(c){let l=c.target;l.index!==null&&e.remove(l.index);for(let u in l.attributes)e.remove(l.attributes[u]);l.removeEventListener("dispose",a),delete i[l.id];let h=s.get(l);h&&(e.remove(h),s.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,t.memory.geometries--}function o(c){let l=[],h=c.index,u=c.attributes.position,d=0;if(h!==null){let g=h.array;d=h.version;for(let f=0,m=g.length;f<m;f+=3){let y=g[f+0],_=g[f+1],x=g[f+2];l.push(y,_,_,x,x,y)}}else{if(u===void 0)return;{let g=u.array;d=u.version;for(let f=0,m=g.length/3-1;f<m;f+=3){let y=f+0,_=f+1,x=f+2;l.push(y,_,_,x,x,y)}}}let p=new(gh(l)?Ma:jr)(l,1);p.version=d;let v=s.get(c);v&&e.remove(v),s.set(c,p)}return{get:function(c,l){return i[l.id]===!0||(l.addEventListener("dispose",a),i[l.id]=!0,t.memory.geometries++),l},update:function(c){let l=c.attributes;for(let h in l)e.update(l[h],r.ARRAY_BUFFER)},getWireframeAttribute:function(c){let l=s.get(c);if(l){let h=c.index;h!==null&&l.version<h.version&&o(c)}else o(c);return s.get(c)}}}function _m(r,e,t){let n,i,s;function a(o,c,l){l!==0&&(r.drawElementsInstanced(n,c,i,o*s,l),t.update(c,n,l))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,s=o.bytesPerElement},this.render=function(o,c){r.drawElements(n,c,i,o*s),t.update(c,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,c,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,i,o,0,l);let h=0;for(let u=0;u<l;u++)h+=c[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,c,l,h){if(l===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,c[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,c,0,i,o,0,h,0,l);let d=0;for(let p=0;p<l;p++)d+=c[p]*h[p];t.update(d,n,1)}}}function xm(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function Mm(r,e,t){let n=new WeakMap,i=new $t;return{update:function(s,a,o){let c=s.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=l!==void 0?l.length:0,u=n.get(a);if(u===void 0||u.count!==h){let D=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],m=a.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),v===!0&&(y=3);let _=a.attributes.position.count*y,x=1;_>e.maxTextureSize&&(x=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*x*4*h),w=new _a(M,_,x,h);w.type=yi,w.needsUpdate=!0;let P=4*y;for(let U=0;U<h;U++){let O=g[U],C=f[U],L=m[U],q=_*x*4*U;for(let X=0;X<O.count;X++){let $=X*P;d===!0&&(i.fromBufferAttribute(O,X),M[q+$+0]=i.x,M[q+$+1]=i.y,M[q+$+2]=i.z,M[q+$+3]=0),p===!0&&(i.fromBufferAttribute(C,X),M[q+$+4]=i.x,M[q+$+5]=i.y,M[q+$+6]=i.z,M[q+$+7]=0),v===!0&&(i.fromBufferAttribute(L,X),M[q+$+8]=i.x,M[q+$+9]=i.y,M[q+$+10]=i.z,M[q+$+11]=L.itemSize===4?i.w:1)}}u={count:h,texture:w,size:new Ce(_,x)},n.set(a,u),a.addEventListener("dispose",D)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",c)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function Tm(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,c=a.geometry,l=e.get(a,c);if(i.get(l)!==o&&(e.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return l},dispose:function(){i=new WeakMap}}}var Dp=new Ln,mp=new wa(1,1),Np=new _a,Up=new Lo,Bp=new Ta,gp=[],vp=[],yp=new Float32Array(16),_p=new Float32Array(9),xp=new Float32Array(4);function ta(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=gp[i];if(s===void 0&&(s=new Float32Array(i),gp[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Nn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Un(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function El(r,e){let t=vp[e];t===void 0&&(t=new Int32Array(e),vp[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function bm(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Sm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;r.uniform2fv(this.addr,e),Un(t,e)}}function wm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nn(t,e))return;r.uniform3fv(this.addr,e),Un(t,e)}}function Em(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;r.uniform4fv(this.addr,e),Un(t,e)}}function Am(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Un(t,e)}else{if(Nn(t,n))return;xp.set(n),r.uniformMatrix2fv(this.addr,!1,xp),Un(t,n)}}function Cm(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Un(t,e)}else{if(Nn(t,n))return;_p.set(n),r.uniformMatrix3fv(this.addr,!1,_p),Un(t,n)}}function Rm(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Un(t,e)}else{if(Nn(t,n))return;yp.set(n),r.uniformMatrix4fv(this.addr,!1,yp),Un(t,n)}}function Im(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Pm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;r.uniform2iv(this.addr,e),Un(t,e)}}function Lm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nn(t,e))return;r.uniform3iv(this.addr,e),Un(t,e)}}function Dm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;r.uniform4iv(this.addr,e),Un(t,e)}}function Nm(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Um(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;r.uniform2uiv(this.addr,e),Un(t,e)}}function Bm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nn(t,e))return;r.uniform3uiv(this.addr,e),Un(t,e)}}function Om(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;r.uniform4uiv(this.addr,e),Un(t,e)}}function Fm(r,e,t){let n=this.cache,i=t.allocateTextureUnit(),s;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(mp.compareFunction=ph,s=mp):s=Dp,t.setTexture2D(e||s,i)}function zm(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Up,i)}function Gm(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Bp,i)}function km(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Np,i)}function Vm(r,e){r.uniform1fv(this.addr,e)}function Hm(r,e){let t=ta(e,this.size,2);r.uniform2fv(this.addr,t)}function Wm(r,e){let t=ta(e,this.size,3);r.uniform3fv(this.addr,t)}function Xm(r,e){let t=ta(e,this.size,4);r.uniform4fv(this.addr,t)}function jm(r,e){let t=ta(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function qm(r,e){let t=ta(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Ym(r,e){let t=ta(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Zm(r,e){r.uniform1iv(this.addr,e)}function Km(r,e){r.uniform2iv(this.addr,e)}function Jm(r,e){r.uniform3iv(this.addr,e)}function $m(r,e){r.uniform4iv(this.addr,e)}function Qm(r,e){r.uniform1uiv(this.addr,e)}function e0(r,e){r.uniform2uiv(this.addr,e)}function t0(r,e){r.uniform3uiv(this.addr,e)}function n0(r,e){r.uniform4uiv(this.addr,e)}function i0(r,e,t){let n=this.cache,i=e.length,s=El(t,i);Nn(n,s)||(r.uniform1iv(this.addr,s),Un(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Dp,s[a])}function r0(r,e,t){let n=this.cache,i=e.length,s=El(t,i);Nn(n,s)||(r.uniform1iv(this.addr,s),Un(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Up,s[a])}function s0(r,e,t){let n=this.cache,i=e.length,s=El(t,i);Nn(n,s)||(r.uniform1iv(this.addr,s),Un(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Bp,s[a])}function a0(r,e,t){let n=this.cache,i=e.length,s=El(t,i);Nn(n,s)||(r.uniform1iv(this.addr,s),Un(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Np,s[a])}var Ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return bm;case 35664:return Sm;case 35665:return wm;case 35666:return Em;case 35674:return Am;case 35675:return Cm;case 35676:return Rm;case 5124:case 35670:return Im;case 35667:case 35671:return Pm;case 35668:case 35672:return Lm;case 35669:case 35673:return Dm;case 5125:return Nm;case 36294:return Um;case 36295:return Bm;case 36296:return Om;case 35678:case 36198:case 36298:case 36306:case 35682:return Fm;case 35679:case 36299:case 36307:return zm;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return km}})(t.type)}},Ch=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return Vm;case 35664:return Hm;case 35665:return Wm;case 35666:return Xm;case 35674:return jm;case 35675:return qm;case 35676:return Ym;case 5124:case 35670:return Zm;case 35667:case 35671:return Km;case 35668:case 35672:return Jm;case 35669:case 35673:return $m;case 5125:return Qm;case 36294:return e0;case 36295:return t0;case 36296:return n0;case 35678:case 36198:case 36298:case 36306:case 35682:return i0;case 35679:case 36299:case 36307:return r0;case 35680:case 36300:case 36308:case 36293:return s0;case 36289:case 36303:case 36311:case 36292:return a0}})(t.type)}},Rh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},Eh=/(\w+)(\])?(\[|\.)?/g;function Mp(r,e){r.seq.push(e),r.map[e.id]=e}function o0(r,e,t){let n=r.name,i=n.length;for(Eh.lastIndex=0;;){let s=Eh.exec(n),a=Eh.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o|=0),l===void 0||l==="["&&a+2===i){Mp(t,l===void 0?new Ah(o,r,e):new Ch(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new Rh(o),Mp(t,h)),t=h}}}var ea=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);o0(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Tp(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var l0=0,bp=new Dt;function Sp(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=(r.getShaderInfoLog(e)||"").trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,c){let l=o.split(`
`),h=[],u=Math.max(c-6,0),d=Math.min(c+6,l.length);for(let p=u;p<d;p++){let v=p+1;h.push(`${v===c?">":" "} ${v}: ${l[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function c0(r,e){let t=(function(n){jt._getMatrix(bp,jt.workingColorSpace,n);let i=`mat3( ${bp.elements.map(s=>s.toFixed(4))} )`;switch(jt.getTransfer(n)){case va:return[i,"LinearTransferOETF"];case sn:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function h0(r,e){let t;switch(e){case Ud:t="Linear";break;case Bd:t="Reinhard";break;case Od:t="Cineon";break;case vi:t="ACESFilmic";break;case zd:t="AgX";break;case Gd:t="Neutral";break;case Fd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wl=new E;function u0(){return jt.getLuminanceCoefficients(wl),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${wl.x.toFixed(4)}, ${wl.y.toFixed(4)}, ${wl.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qa(r){return r!==""}function wp(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ep(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var d0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ih(r){return r.replace(d0,f0)}var p0=new Map;function f0(r,e){let t=Vt[e];if(t===void 0){let n=p0.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return Ih(t)}var m0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ap(r){return r.replace(m0,g0)}function g0(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Cp(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function v0(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=(function(C){let L="SHADOWMAP_TYPE_BASIC";return C.shadowMapType===Cc?L="SHADOWMAP_TYPE_PCF":C.shadowMapType===Xs?L="SHADOWMAP_TYPE_PCF_SOFT":C.shadowMapType===Vi&&(L="SHADOWMAP_TYPE_VSM"),L})(t),l=(function(C){let L="ENVMAP_TYPE_CUBE";if(C.envMap)switch(C.envMapMode){case qs:case is:L="ENVMAP_TYPE_CUBE";break;case Va:L="ENVMAP_TYPE_CUBE_UV"}return L})(t),h=(function(C){let L="ENVMAP_MODE_REFLECTION";return C.envMap&&C.envMapMode===is&&(L="ENVMAP_MODE_REFRACTION"),L})(t),u=(function(C){let L="ENVMAP_BLENDING_NONE";if(C.envMap)switch(C.combine){case Ld:L="ENVMAP_BLENDING_MULTIPLY";break;case Dd:L="ENVMAP_BLENDING_MIX";break;case Nd:L="ENVMAP_BLENDING_ADD"}return L})(t),d=(function(C){let L=C.envMapCubeUVHeight;if(L===null)return null;let q=Math.log2(L)-2,X=1/L;return{texelWidth:1/(3*Math.max(Math.pow(2,q),112)),texelHeight:X,maxMip:q}})(t),p=(function(C){return[C.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",C.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qa).join(`
`)})(t),v=(function(C){let L=[];for(let q in C){let X=C[q];X!==!1&&L.push("#define "+q+" "+X)}return L.join(`
`)})(s),g=i.createProgram(),f,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(qa).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(qa).join(`
`),m.length>0&&(m+=`
`)):(f=[Cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qa).join(`
`),m=[Cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==dr?"#define TONE_MAPPING":"",t.toneMapping!==dr?Vt.tonemapping_pars_fragment:"",t.toneMapping!==dr?h0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,c0("linearToOutputTexel",t.outputColorSpace),u0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qa).join(`
`)),a=Ih(a),a=wp(a,t),a=Ep(a,t),o=Ih(o),o=wp(o,t),o=Ep(o,t),a=Ap(a),o=Ap(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",t.glslVersion===fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=y+f+a,x=y+m+o,M=Tp(i,i.VERTEX_SHADER,_),w=Tp(i,i.FRAGMENT_SHADER,x);function P(C){if(r.debug.checkShaderErrors){let L=i.getProgramInfoLog(g)||"",q=i.getShaderInfoLog(M)||"",X=i.getShaderInfoLog(w)||"",$=L.trim(),oe=q.trim(),K=X.trim(),Z=!0,re=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(Z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,M,w);else{let Le=Sp(i,M,"vertex"),Ie=Sp(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+$+`
`+Le+`
`+Ie)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):oe!==""&&K!==""||(re=!1);re&&(C.diagnostics={runnable:Z,programLog:$,vertexShader:{log:oe,prefix:f},fragmentShader:{log:K,prefix:m}})}i.deleteShader(M),i.deleteShader(w),D=new ea(i,g),U=(function(L,q){let X={},$=L.getProgramParameter(q,L.ACTIVE_ATTRIBUTES);for(let oe=0;oe<$;oe++){let K=L.getActiveAttrib(q,oe),Z=K.name,re=1;K.type===L.FLOAT_MAT2&&(re=2),K.type===L.FLOAT_MAT3&&(re=3),K.type===L.FLOAT_MAT4&&(re=4),X[Z]={type:K.type,location:L.getAttribLocation(q,Z),locationSize:re}}return X})(i,g)}let D,U;i.attachShader(g,M),i.attachShader(g,w),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g),this.getUniforms=function(){return D===void 0&&P(this),D},this.getAttributes=function(){return U===void 0&&P(this),U};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=i.getProgramParameter(g,37297)),O},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=l0++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=w,this}var y0=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Lh(e),t.set(e,n)),n}},Lh=class{constructor(e){this.id=y0++,this.code=e,this.usedTimes=0}};function _0(r,e,t,n,i,s,a){let o=new xa,c=new Ph,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(f){return l.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,m,y,_,x){let M=_.fog,w=x.geometry,P=f.isMeshStandardMaterial?_.environment:null,D=(f.isMeshStandardMaterial?t:e).get(f.envMap||P),U=D&&D.mapping===Va?D.image.height:null,O=v[f.type];f.precision!==null&&(p=i.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let C=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,L=C!==void 0?C.length:0,q,X,$,oe,K=0;if(w.morphAttributes.position!==void 0&&(K=1),w.morphAttributes.normal!==void 0&&(K=2),w.morphAttributes.color!==void 0&&(K=3),O){let Ae=Wi[O];q=Ae.vertexShader,X=Ae.fragmentShader}else q=f.vertexShader,X=f.fragmentShader,c.update(f),$=c.getVertexShaderID(f),oe=c.getFragmentShaderID(f);let Z=r.getRenderTarget(),re=r.state.buffers.depth.getReversed(),Le=x.isInstancedMesh===!0,Ie=x.isBatchedMesh===!0,_e=!!f.map,be=!!f.matcap,xe=!!D,me=!!f.aoMap,Y=!!f.lightMap,ue=!!f.bumpMap,R=!!f.normalMap,S=!!f.displacementMap,H=!!f.emissiveMap,G=!!f.metalnessMap,b=!!f.roughnessMap,N=f.anisotropy>0,k=f.clearcoat>0,z=f.dispersion>0,le=f.iridescence>0,J=f.sheen>0,ne=f.transmission>0,Oe=N&&!!f.anisotropyMap,We=k&&!!f.clearcoatMap,De=k&&!!f.clearcoatNormalMap,nt=k&&!!f.clearcoatRoughnessMap,dt=le&&!!f.iridescenceMap,xt=le&&!!f.iridescenceThicknessMap,Ot=J&&!!f.sheenColorMap,Pt=J&&!!f.sheenRoughnessMap,St=!!f.specularMap,Ye=!!f.specularColorMap,mt=!!f.specularIntensityMap,Ct=ne&&!!f.transmissionMap,V=ne&&!!f.thicknessMap,Q=!!f.gradientMap,fe=!!f.alphaMap,ae=f.alphaTest>0,ce=!!f.alphaHash,he=!!f.extensions,I=dr;f.toneMapped&&(Z!==null&&Z.isXRRenderTarget!==!0||(I=r.toneMapping));let ge={shaderID:O,shaderType:f.type,shaderName:f.name,vertexShader:q,fragmentShader:X,defines:f.defines,customVertexShaderID:$,customFragmentShaderID:oe,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:Ie,batchingColor:Ie&&x._colorsTexture!==null,instancing:Le,instancingColor:Le&&x.instanceColor!==null,instancingMorph:Le&&x.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?r.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:zn,alphaToCoverage:!!f.alphaToCoverage,map:_e,matcap:be,envMap:xe,envMapMode:xe&&D.mapping,envMapCubeUVHeight:U,aoMap:me,lightMap:Y,bumpMap:ue,normalMap:R,displacementMap:d&&S,emissiveMap:H,normalMapObjectSpace:R&&f.normalMapType===jd,normalMapTangentSpace:R&&f.normalMapType===Xd,metalnessMap:G,roughnessMap:b,anisotropy:N,anisotropyMap:Oe,clearcoat:k,clearcoatMap:We,clearcoatNormalMap:De,clearcoatRoughnessMap:nt,dispersion:z,iridescence:le,iridescenceMap:dt,iridescenceThicknessMap:xt,sheen:J,sheenColorMap:Ot,sheenRoughnessMap:Pt,specularMap:St,specularColorMap:Ye,specularIntensityMap:mt,transmission:ne,transmissionMap:Ct,thicknessMap:V,gradientMap:Q,opaque:f.transparent===!1&&f.blending===za&&f.alphaToCoverage===!1,alphaMap:fe,alphaTest:ae,alphaHash:ce,combine:f.combine,mapUv:_e&&g(f.map.channel),aoMapUv:me&&g(f.aoMap.channel),lightMapUv:Y&&g(f.lightMap.channel),bumpMapUv:ue&&g(f.bumpMap.channel),normalMapUv:R&&g(f.normalMap.channel),displacementMapUv:S&&g(f.displacementMap.channel),emissiveMapUv:H&&g(f.emissiveMap.channel),metalnessMapUv:G&&g(f.metalnessMap.channel),roughnessMapUv:b&&g(f.roughnessMap.channel),anisotropyMapUv:Oe&&g(f.anisotropyMap.channel),clearcoatMapUv:We&&g(f.clearcoatMap.channel),clearcoatNormalMapUv:De&&g(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&g(f.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&g(f.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&g(f.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&g(f.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&g(f.sheenRoughnessMap.channel),specularMapUv:St&&g(f.specularMap.channel),specularColorMapUv:Ye&&g(f.specularColorMap.channel),specularIntensityMapUv:mt&&g(f.specularIntensityMap.channel),transmissionMapUv:Ct&&g(f.transmissionMap.channel),thicknessMapUv:V&&g(f.thicknessMap.channel),alphaMapUv:fe&&g(f.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(R||N),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!w.attributes.uv&&(_e||fe),fog:!!M,useFog:f.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:f.flatShading===!0&&f.wireframe===!1,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:re,skinning:x.isSkinnedMesh===!0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:K,numDirLights:m.directional.length,numPointLights:m.point.length,numSpotLights:m.spot.length,numSpotLightMaps:m.spotLightMap.length,numRectAreaLights:m.rectArea.length,numHemiLights:m.hemi.length,numDirLightShadows:m.directionalShadowMap.length,numPointLightShadows:m.pointShadowMap.length,numSpotLightShadows:m.spotShadowMap.length,numSpotLightShadowsWithMaps:m.numSpotLightShadowsWithMaps,numLightProbes:m.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:r.shadowMap.enabled&&y.length>0,shadowMapType:r.shadowMap.type,toneMapping:I,decodeVideoTexture:_e&&f.map.isVideoTexture===!0&&jt.getTransfer(f.map.colorSpace)===sn,decodeVideoTextureEmissive:H&&f.emissiveMap.isVideoTexture===!0&&jt.getTransfer(f.emissiveMap.colorSpace)===sn,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Ht,flipSided:f.side===hi,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:he&&f.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&f.extensions.multiDraw===!0||Ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return ge.vertexUv1s=l.has(1),ge.vertexUv2s=l.has(2),ge.vertexUv3s=l.has(3),l.clear(),ge},getProgramCacheKey:function(f){let m=[];if(f.shaderID?m.push(f.shaderID):(m.push(f.customVertexShaderID),m.push(f.customFragmentShaderID)),f.defines!==void 0)for(let y in f.defines)m.push(y),m.push(f.defines[y]);return f.isRawShaderMaterial===!1&&((function(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)})(m,f),(function(y,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),y.push(o.mask)})(m,f),m.push(r.outputColorSpace)),m.push(f.customProgramCacheKey),m.join()},getUniforms:function(f){let m=v[f.type],y;if(m){let _=Wi[m];y=ip.clone(_.uniforms)}else y=f.uniforms;return y},acquireProgram:function(f,m){let y;for(let _=0,x=h.length;_<x;_++){let M=h[_];if(M.cacheKey===m){y=M,++y.usedTimes;break}}return y===void 0&&(y=new v0(r,m,f,s),h.push(y)),y},releaseProgram:function(f){if(--f.usedTimes===0){let m=h.indexOf(f);h[m]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){c.remove(f)},programs:h,dispose:function(){c.dispose()}}}function x0(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function M0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Rp(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Ip(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,c,l,h,u){let d=r[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:c,groupOrder:l,renderOrder:a.renderOrder,z:h,group:u},r[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=c,d.groupOrder=l,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,c,l,h,u){let d=s(a,o,c,l,h,u);c.transmission>0?n.push(d):c.transparent===!0?i.push(d):t.push(d)},unshift:function(a,o,c,l,h,u){let d=s(a,o,c,l,h,u);c.transmission>0?n.unshift(d):c.transparent===!0?i.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=r.length;a<o;a++){let c=r[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,o){t.length>1&&t.sort(a||M0),n.length>1&&n.sort(o||Rp),i.length>1&&i.sort(o||Rp)}}}function T0(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new Ip,r.set(e,[i])):t>=n.length?(i=new Ip,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function b0(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new E,color:new Je};break;case"SpotLight":t={position:new E,direction:new E,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new E,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new E,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new E,halfWidth:new E,halfHeight:new E}}return r[e.id]=t,t}}}var S0=0;function w0(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function E0(r){let e=new b0,t=(function(){let o={};return{get:function(c){if(o[c.id]!==void 0)return o[c.id];let l;switch(c.type){case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3}}return o[c.id]=l,l}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new E);let i=new E,s=new ut,a=new ut;return{setup:function(o){let c=0,l=0,h=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let u=0,d=0,p=0,v=0,g=0,f=0,m=0,y=0,_=0,x=0,M=0;o.sort(w0);for(let P=0,D=o.length;P<D;P++){let U=o[P],O=U.color,C=U.intensity,L=U.distance,q=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)c+=O.r*C,l+=O.g*C,h+=O.b*C;else if(U.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(U.sh.coefficients[X],C);M++}else if(U.isDirectionalLight){let X=e.get(U);if(X.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let $=U.shadow,oe=t.get(U);oe.shadowIntensity=$.intensity,oe.shadowBias=$.bias,oe.shadowNormalBias=$.normalBias,oe.shadowRadius=$.radius,oe.shadowMapSize=$.mapSize,n.directionalShadow[u]=oe,n.directionalShadowMap[u]=q,n.directionalShadowMatrix[u]=U.shadow.matrix,f++}n.directional[u]=X,u++}else if(U.isSpotLight){let X=e.get(U);X.position.setFromMatrixPosition(U.matrixWorld),X.color.copy(O).multiplyScalar(C),X.distance=L,X.coneCos=Math.cos(U.angle),X.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),X.decay=U.decay,n.spot[p]=X;let $=U.shadow;if(U.map&&(n.spotLightMap[_]=U.map,_++,$.updateMatrices(U),U.castShadow&&x++),n.spotLightMatrix[p]=$.matrix,U.castShadow){let oe=t.get(U);oe.shadowIntensity=$.intensity,oe.shadowBias=$.bias,oe.shadowNormalBias=$.normalBias,oe.shadowRadius=$.radius,oe.shadowMapSize=$.mapSize,n.spotShadow[p]=oe,n.spotShadowMap[p]=q,y++}p++}else if(U.isRectAreaLight){let X=e.get(U);X.color.copy(O).multiplyScalar(C),X.halfWidth.set(.5*U.width,0,0),X.halfHeight.set(0,.5*U.height,0),n.rectArea[v]=X,v++}else if(U.isPointLight){let X=e.get(U);if(X.color.copy(U.color).multiplyScalar(U.intensity),X.distance=U.distance,X.decay=U.decay,U.castShadow){let $=U.shadow,oe=t.get(U);oe.shadowIntensity=$.intensity,oe.shadowBias=$.bias,oe.shadowNormalBias=$.normalBias,oe.shadowRadius=$.radius,oe.shadowMapSize=$.mapSize,oe.shadowCameraNear=$.camera.near,oe.shadowCameraFar=$.camera.far,n.pointShadow[d]=oe,n.pointShadowMap[d]=q,n.pointShadowMatrix[d]=U.shadow.matrix,m++}n.point[d]=X,d++}else if(U.isHemisphereLight){let X=e.get(U);X.skyColor.copy(U.color).multiplyScalar(C),X.groundColor.copy(U.groundColor).multiplyScalar(C),n.hemi[g]=X,g++}}v>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ze.LTC_FLOAT_1,n.rectAreaLTC2=Ze.LTC_FLOAT_2):(n.rectAreaLTC1=Ze.LTC_HALF_1,n.rectAreaLTC2=Ze.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=l,n.ambient[2]=h;let w=n.hash;w.directionalLength===u&&w.pointLength===d&&w.spotLength===p&&w.rectAreaLength===v&&w.hemiLength===g&&w.numDirectionalShadows===f&&w.numPointShadows===m&&w.numSpotShadows===y&&w.numSpotMaps===_&&w.numLightProbes===M||(n.directional.length=u,n.spot.length=p,n.rectArea.length=v,n.point.length=d,n.hemi.length=g,n.directionalShadow.length=f,n.directionalShadowMap.length=f,n.pointShadow.length=m,n.pointShadowMap.length=m,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=f,n.pointShadowMatrix.length=m,n.spotLightMatrix.length=y+_-x,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=x,n.numLightProbes=M,w.directionalLength=u,w.pointLength=d,w.spotLength=p,w.rectAreaLength=v,w.hemiLength=g,w.numDirectionalShadows=f,w.numPointShadows=m,w.numSpotShadows=y,w.numSpotMaps=_,w.numLightProbes=M,n.version=S0++)},setupView:function(o,c){let l=0,h=0,u=0,d=0,p=0,v=c.matrixWorldInverse;for(let g=0,f=o.length;g<f;g++){let m=o[g];if(m.isDirectionalLight){let y=n.directional[l];y.direction.setFromMatrixPosition(m.matrixWorld),i.setFromMatrixPosition(m.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(v),l++}else if(m.isSpotLight){let y=n.spot[u];y.position.setFromMatrixPosition(m.matrixWorld),y.position.applyMatrix4(v),y.direction.setFromMatrixPosition(m.matrixWorld),i.setFromMatrixPosition(m.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(v),u++}else if(m.isRectAreaLight){let y=n.rectArea[d];y.position.setFromMatrixPosition(m.matrixWorld),y.position.applyMatrix4(v),a.identity(),s.copy(m.matrixWorld),s.premultiply(v),a.extractRotation(s),y.halfWidth.set(.5*m.width,0,0),y.halfHeight.set(0,.5*m.height,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),d++}else if(m.isPointLight){let y=n.point[h];y.position.setFromMatrixPosition(m.matrixWorld),y.position.applyMatrix4(v),h++}else if(m.isHemisphereLight){let y=n.hemi[p];y.direction.setFromMatrixPosition(m.matrixWorld),y.direction.transformDirection(v),p++}}},state:n}}function Pp(r){let e=new E0(r),t=[],n=[],i={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){i.camera=s,t.length=0,n.length=0},state:i,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function A0(r){let e=new WeakMap;return{get:function(t,n=0){let i=e.get(t),s;return i===void 0?(s=new Pp(r),e.set(t,[s])):n>=i.length?(s=new Pp(r),i.push(s)):s=i[n],s},dispose:function(){e=new WeakMap}}}function C0(r,e,t){let n=new Sr,i=new Ce,s=new Ce,a=new $t,o=new Cr({depthPacking:$s}),c=new Ko,l={},h=t.maxTextureSize,u={[Ir]:hi,[hi]:Ir,[Ht]:Ht},d=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let v=new ct;v.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Qe(v,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cc;let m=this.type;function y(w,P){let D=e.update(g);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new gi(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(P,null,D,d,g,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(P,null,D,p,g,null)}function _(w,P,D,U){let O=null,C=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)O=C;else if(O=D.isPointLight===!0?c:o,r.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let L=O.uuid,q=P.uuid,X=l[L];X===void 0&&(X={},l[L]=X);let $=X[q];$===void 0&&($=O.clone(),X[q]=$,P.addEventListener("dispose",M)),O=$}return O.visible=P.visible,O.wireframe=P.wireframe,O.side=U===Vi?P.shadowSide!==null?P.shadowSide:P.side:P.shadowSide!==null?P.shadowSide:u[P.side],O.alphaMap=P.alphaMap,O.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,O.map=P.map,O.clipShadows=P.clipShadows,O.clippingPlanes=P.clippingPlanes,O.clipIntersection=P.clipIntersection,O.displacementMap=P.displacementMap,O.displacementScale=P.displacementScale,O.displacementBias=P.displacementBias,O.wireframeLinewidth=P.wireframeLinewidth,O.linewidth=P.linewidth,D.isPointLight===!0&&O.isMeshDistanceMaterial===!0&&(r.properties.get(O).light=D),O}function x(w,P,D,U,O){if(w.visible===!1)return;if(w.layers.test(P.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&O===Vi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);let L=e.update(w),q=w.material;if(Array.isArray(q)){let X=L.groups;for(let $=0,oe=X.length;$<oe;$++){let K=X[$],Z=q[K.materialIndex];if(Z&&Z.visible){let re=_(w,Z,U,O);w.onBeforeShadow(r,w,P,D,L,re,K),r.renderBufferDirect(D,null,L,re,w,K),w.onAfterShadow(r,w,P,D,L,re,K)}}}else if(q.visible){let X=_(w,q,U,O);w.onBeforeShadow(r,w,P,D,L,X,null),r.renderBufferDirect(D,null,L,X,w,null),w.onAfterShadow(r,w,P,D,L,X,null)}}let C=w.children;for(let L=0,q=C.length;L<q;L++)x(C[L],P,D,U,O)}function M(w){w.target.removeEventListener("dispose",M);for(let P in l){let D=l[P],U=w.target.uuid;U in D&&(D[U].dispose(),delete D[U])}}this.render=function(w,P,D){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;let U=r.getRenderTarget(),O=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),L=r.state;L.setBlending(Pr),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let q=m!==Vi&&this.type===Vi,X=m===Vi&&this.type!==Vi;for(let $=0,oe=w.length;$<oe;$++){let K=w[$],Z=K.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;i.copy(Z.mapSize);let re=Z.getFrameExtents();if(i.multiply(re),s.copy(Z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/re.x),i.x=s.x*re.x,Z.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/re.y),i.y=s.y*re.y,Z.mapSize.y=s.y)),Z.map===null||q===!0||X===!0){let Ie=this.type!==Vi?{minFilter:oi,magFilter:oi}:{};Z.map!==null&&Z.map.dispose(),Z.map=new gi(i.x,i.y,Ie),Z.map.texture.name=K.name+".shadowMap",Z.camera.updateProjectionMatrix()}r.setRenderTarget(Z.map),r.clear();let Le=Z.getViewportCount();for(let Ie=0;Ie<Le;Ie++){let _e=Z.getViewport(Ie);a.set(s.x*_e.x,s.y*_e.y,s.x*_e.z,s.y*_e.w),L.viewport(a),Z.updateMatrices(K,Ie),n=Z.getFrustum(),x(P,D,Z.camera,K,this.type)}Z.isPointLightShadow!==!0&&this.type===Vi&&y(Z,D),Z.needsUpdate=!1}m=this.type,f.needsUpdate=!1,r.setRenderTarget(U,O,C)}}var R0={[rl]:sl,[al]:cl,[ol]:hl,[ka]:ll,[sl]:rl,[cl]:al,[hl]:ol,[ll]:ka};function I0(r,e){let t=new function(){let b=!1,N=new $t,k=null,z=new $t(0,0,0,0);return{setMask:function(le){k===le||b||(r.colorMask(le,le,le,le),k=le)},setLocked:function(le){b=le},setClear:function(le,J,ne,Oe,We){We===!0&&(le*=Oe,J*=Oe,ne*=Oe),N.set(le,J,ne,Oe),z.equals(N)===!1&&(r.clearColor(le,J,ne,Oe),z.copy(N))},reset:function(){b=!1,k=null,z.set(-1,0,0,0)}}},n=new function(){let b=!1,N=!1,k=null,z=null,le=null;return{setReversed:function(J){if(N!==J){let ne=e.get("EXT_clip_control");J?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),N=J;let Oe=le;le=null,this.setClear(Oe)}},getReversed:function(){return N},setTest:function(J){J?xe(r.DEPTH_TEST):me(r.DEPTH_TEST)},setMask:function(J){k===J||b||(r.depthMask(J),k=J)},setFunc:function(J){if(N&&(J=R0[J]),z!==J){switch(J){case rl:r.depthFunc(r.NEVER);break;case sl:r.depthFunc(r.ALWAYS);break;case al:r.depthFunc(r.LESS);break;case ka:r.depthFunc(r.LEQUAL);break;case ol:r.depthFunc(r.EQUAL);break;case ll:r.depthFunc(r.GEQUAL);break;case cl:r.depthFunc(r.GREATER);break;case hl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}z=J}},setLocked:function(J){b=J},setClear:function(J){le!==J&&(N&&(J=1-J),r.clearDepth(J),le=J)},reset:function(){b=!1,k=null,z=null,le=null,N=!1}}},i=new function(){let b=!1,N=null,k=null,z=null,le=null,J=null,ne=null,Oe=null,We=null;return{setTest:function(De){b||(De?xe(r.STENCIL_TEST):me(r.STENCIL_TEST))},setMask:function(De){N===De||b||(r.stencilMask(De),N=De)},setFunc:function(De,nt,dt){k===De&&z===nt&&le===dt||(r.stencilFunc(De,nt,dt),k=De,z=nt,le=dt)},setOp:function(De,nt,dt){J===De&&ne===nt&&Oe===dt||(r.stencilOp(De,nt,dt),J=De,ne=nt,Oe=dt)},setLocked:function(De){b=De},setClear:function(De){We!==De&&(r.clearStencil(De),We=De)},reset:function(){b=!1,N=null,k=null,z=null,le=null,J=null,ne=null,Oe=null,We=null}}},s=new WeakMap,a=new WeakMap,o={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,v=null,g=null,f=null,m=null,y=null,_=null,x=new Je(0,0,0),M=0,w=!1,P=null,D=null,U=null,O=null,C=null,L=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,X=0,$=r.getParameter(r.VERSION);$.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec($)[1]),q=X>=1):$.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),q=X>=2);let oe=null,K={},Z=r.getParameter(r.SCISSOR_BOX),re=r.getParameter(r.VIEWPORT),Le=new $t().fromArray(Z),Ie=new $t().fromArray(re);function _e(b,N,k,z){let le=new Uint8Array(4),J=r.createTexture();r.bindTexture(b,J),r.texParameteri(b,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(b,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ne=0;ne<k;ne++)b===r.TEXTURE_3D||b===r.TEXTURE_2D_ARRAY?r.texImage3D(N,0,r.RGBA,1,1,z,0,r.RGBA,r.UNSIGNED_BYTE,le):r.texImage2D(N+ne,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,le);return J}let be={};function xe(b){o[b]!==!0&&(r.enable(b),o[b]=!0)}function me(b){o[b]!==!1&&(r.disable(b),o[b]=!1)}be[r.TEXTURE_2D]=_e(r.TEXTURE_2D,r.TEXTURE_2D,1),be[r.TEXTURE_CUBE_MAP]=_e(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[r.TEXTURE_2D_ARRAY]=_e(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),be[r.TEXTURE_3D]=_e(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),i.setClear(0),xe(r.DEPTH_TEST),n.setFunc(ka),S(!1),H(Ac),xe(r.CULL_FACE),R(Pr);let Y={[js]:r.FUNC_ADD,[pd]:r.FUNC_SUBTRACT,[fd]:r.FUNC_REVERSE_SUBTRACT};Y[md]=r.MIN,Y[gd]=r.MAX;let ue={[vd]:r.ZERO,[yd]:r.ONE,[_d]:r.SRC_COLOR,[Md]:r.SRC_ALPHA,[Ad]:r.SRC_ALPHA_SATURATE,[wd]:r.DST_COLOR,[bd]:r.DST_ALPHA,[xd]:r.ONE_MINUS_SRC_COLOR,[Td]:r.ONE_MINUS_SRC_ALPHA,[Ed]:r.ONE_MINUS_DST_COLOR,[Sd]:r.ONE_MINUS_DST_ALPHA,[Cd]:r.CONSTANT_COLOR,[Rd]:r.ONE_MINUS_CONSTANT_COLOR,[Id]:r.CONSTANT_ALPHA,[Pd]:r.ONE_MINUS_CONSTANT_ALPHA};function R(b,N,k,z,le,J,ne,Oe,We,De){if(b!==Pr){if(d===!1&&(xe(r.BLEND),d=!0),b===dd)le=le||N,J=J||k,ne=ne||z,N===v&&le===m||(r.blendEquationSeparate(Y[N],Y[le]),v=N,m=le),k===g&&z===f&&J===y&&ne===_||(r.blendFuncSeparate(ue[k],ue[z],ue[J],ue[ne]),g=k,f=z,y=J,_=ne),Oe.equals(x)!==!1&&We===M||(r.blendColor(Oe.r,Oe.g,Oe.b,We),x.copy(Oe),M=We),p=b,w=!1;else if(b!==p||De!==w){if(v===js&&m===js||(r.blendEquation(r.FUNC_ADD),v=js,m=js),De)switch(b){case za:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ga:r.blendFunc(r.ONE,r.ONE);break;case Rc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ic:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}else switch(b){case za:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ga:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Rc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ic:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}g=null,f=null,y=null,_=null,x.set(0,0,0),M=0,p=b,w=De}}else d===!0&&(me(r.BLEND),d=!1)}function S(b){P!==b&&(b?r.frontFace(r.CW):r.frontFace(r.CCW),P=b)}function H(b){b!==hd?(xe(r.CULL_FACE),b!==D&&(b===Ac?r.cullFace(r.BACK):b===ud?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):me(r.CULL_FACE),D=b}function G(b,N,k){b?(xe(r.POLYGON_OFFSET_FILL),O===N&&C===k||(r.polygonOffset(N,k),O=N,C=k)):me(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:i},enable:xe,disable:me,bindFramebuffer:function(b,N){return c[b]!==N&&(r.bindFramebuffer(b,N),c[b]=N,b===r.DRAW_FRAMEBUFFER&&(c[r.FRAMEBUFFER]=N),b===r.FRAMEBUFFER&&(c[r.DRAW_FRAMEBUFFER]=N),!0)},drawBuffers:function(b,N){let k=h,z=!1;if(b){k=l.get(N),k===void 0&&(k=[],l.set(N,k));let le=b.textures;if(k.length!==le.length||k[0]!==r.COLOR_ATTACHMENT0){for(let J=0,ne=le.length;J<ne;J++)k[J]=r.COLOR_ATTACHMENT0+J;k.length=le.length,z=!0}}else k[0]!==r.BACK&&(k[0]=r.BACK,z=!0);z&&r.drawBuffers(k)},useProgram:function(b){return u!==b&&(r.useProgram(b),u=b,!0)},setBlending:R,setMaterial:function(b,N){b.side===Ht?me(r.CULL_FACE):xe(r.CULL_FACE);let k=b.side===hi;N&&(k=!k),S(k),b.blending===za&&b.transparent===!1?R(Pr):R(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),n.setFunc(b.depthFunc),n.setTest(b.depthTest),n.setMask(b.depthWrite),t.setMask(b.colorWrite);let z=b.stencilWrite;i.setTest(z),z&&(i.setMask(b.stencilWriteMask),i.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),i.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),G(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?xe(r.SAMPLE_ALPHA_TO_COVERAGE):me(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:S,setCullFace:H,setLineWidth:function(b){b!==U&&(q&&r.lineWidth(b),U=b)},setPolygonOffset:G,setScissorTest:function(b){b?xe(r.SCISSOR_TEST):me(r.SCISSOR_TEST)},activeTexture:function(b){b===void 0&&(b=r.TEXTURE0+L-1),oe!==b&&(r.activeTexture(b),oe=b)},bindTexture:function(b,N,k){k===void 0&&(k=oe===null?r.TEXTURE0+L-1:oe);let z=K[k];z===void 0&&(z={type:void 0,texture:void 0},K[k]=z),z.type===b&&z.texture===N||(oe!==k&&(r.activeTexture(k),oe=k),r.bindTexture(b,N||be[b]),z.type=b,z.texture=N)},unbindTexture:function(){let b=K[oe];b!==void 0&&b.type!==void 0&&(r.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexImage3D:function(){try{r.compressedTexImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage2D:function(){try{r.texImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage3D:function(){try{r.texImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},updateUBOMapping:function(b,N){let k=a.get(N);k===void 0&&(k=new WeakMap,a.set(N,k));let z=k.get(b);z===void 0&&(z=r.getUniformBlockIndex(N,b.name),k.set(b,z))},uniformBlockBinding:function(b,N){let k=a.get(N).get(b);s.get(N)!==k&&(r.uniformBlockBinding(N,k,b.__bindingPointIndex),s.set(N,k))},texStorage2D:function(){try{r.texStorage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texStorage3D:function(){try{r.texStorage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage2D:function(){try{r.texSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage3D:function(){try{r.texSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},scissor:function(b){Le.equals(b)===!1&&(r.scissor(b.x,b.y,b.z,b.w),Le.copy(b))},viewport:function(b){Ie.equals(b)===!1&&(r.viewport(b.x,b.y,b.z,b.w),Ie.copy(b))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},oe=null,K={},c={},l=new WeakMap,h=[],u=null,d=!1,p=null,v=null,g=null,f=null,m=null,y=null,_=null,x=new Je(0,0,0),M=0,w=!1,P=null,D=null,U=null,O=null,C=null,Le.set(0,0,r.canvas.width,r.canvas.height),Ie.set(0,0,r.canvas.width,r.canvas.height),t.reset(),n.reset(),i.reset()}}}function P0(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),l=new Ce,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(R,S){return p?new OffscreenCanvas(R,S):Ls("canvas")}function g(R,S,H){let G=1,b=ue(R);if((b.width>H||b.height>H)&&(G=H/Math.max(b.width,b.height)),G<1){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let N=Math.floor(G*b.width),k=Math.floor(G*b.height);u===void 0&&(u=v(N,k));let z=S?v(N,k):u;return z.width=N,z.height=k,z.getContext("2d").drawImage(R,0,0,N,k),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+N+"x"+k+")."),z}return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),R}return R}function f(R){return R.generateMipmaps}function m(R){r.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(R,S,H,G,b=!1){if(R!==null){if(r[R]!==void 0)return r[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let N=S;if(S===r.RED&&(H===r.FLOAT&&(N=r.R32F),H===r.HALF_FLOAT&&(N=r.R16F),H===r.UNSIGNED_BYTE&&(N=r.R8)),S===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&(N=r.R8UI),H===r.UNSIGNED_SHORT&&(N=r.R16UI),H===r.UNSIGNED_INT&&(N=r.R32UI),H===r.BYTE&&(N=r.R8I),H===r.SHORT&&(N=r.R16I),H===r.INT&&(N=r.R32I)),S===r.RG&&(H===r.FLOAT&&(N=r.RG32F),H===r.HALF_FLOAT&&(N=r.RG16F),H===r.UNSIGNED_BYTE&&(N=r.RG8)),S===r.RG_INTEGER&&(H===r.UNSIGNED_BYTE&&(N=r.RG8UI),H===r.UNSIGNED_SHORT&&(N=r.RG16UI),H===r.UNSIGNED_INT&&(N=r.RG32UI),H===r.BYTE&&(N=r.RG8I),H===r.SHORT&&(N=r.RG16I),H===r.INT&&(N=r.RG32I)),S===r.RGB_INTEGER&&(H===r.UNSIGNED_BYTE&&(N=r.RGB8UI),H===r.UNSIGNED_SHORT&&(N=r.RGB16UI),H===r.UNSIGNED_INT&&(N=r.RGB32UI),H===r.BYTE&&(N=r.RGB8I),H===r.SHORT&&(N=r.RGB16I),H===r.INT&&(N=r.RGB32I)),S===r.RGBA_INTEGER&&(H===r.UNSIGNED_BYTE&&(N=r.RGBA8UI),H===r.UNSIGNED_SHORT&&(N=r.RGBA16UI),H===r.UNSIGNED_INT&&(N=r.RGBA32UI),H===r.BYTE&&(N=r.RGBA8I),H===r.SHORT&&(N=r.RGBA16I),H===r.INT&&(N=r.RGBA32I)),S===r.RGB&&(H===r.UNSIGNED_INT_5_9_9_9_REV&&(N=r.RGB9_E5),H===r.UNSIGNED_INT_10F_11F_11F_REV&&(N=r.R11F_G11F_B10F)),S===r.RGBA){let k=b?va:jt.getTransfer(G);H===r.FLOAT&&(N=r.RGBA32F),H===r.HALF_FLOAT&&(N=r.RGBA16F),H===r.UNSIGNED_BYTE&&(N=k===sn?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT_4_4_4_4&&(N=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&(N=r.RGB5_A1)}return N!==r.R16F&&N!==r.R32F&&N!==r.RG16F&&N!==r.RG32F&&N!==r.RGBA16F&&N!==r.RGBA32F||e.get("EXT_color_buffer_float"),N}function x(R,S){let H;return R?S===null||S===ss||S===Ks?H=r.DEPTH24_STENCIL8:S===yi?H=r.DEPTH32F_STENCIL8:S===Zs&&(H=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ss||S===Ks?H=r.DEPTH_COMPONENT24:S===yi?H=r.DEPTH_COMPONENT32F:S===Zs&&(H=r.DEPTH_COMPONENT16),H}function M(R,S){return f(R)===!0||R.isFramebufferTexture&&R.minFilter!==oi&&R.minFilter!==Fn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function w(R){let S=R.target;S.removeEventListener("dispose",w),(function(H){let G=n.get(H);if(G.__webglInit===void 0)return;let b=H.source,N=d.get(b);if(N){let k=N[G.__cacheKey];k.usedTimes--,k.usedTimes===0&&D(H),Object.keys(N).length===0&&d.delete(b)}n.remove(H)})(S),S.isVideoTexture&&h.delete(S)}function P(R){let S=R.target;S.removeEventListener("dispose",P),(function(H){let G=n.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),n.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(G.__webglFramebuffer[N]))for(let k=0;k<G.__webglFramebuffer[N].length;k++)r.deleteFramebuffer(G.__webglFramebuffer[N][k]);else r.deleteFramebuffer(G.__webglFramebuffer[N]);G.__webglDepthbuffer&&r.deleteRenderbuffer(G.__webglDepthbuffer[N])}else{if(Array.isArray(G.__webglFramebuffer))for(let N=0;N<G.__webglFramebuffer.length;N++)r.deleteFramebuffer(G.__webglFramebuffer[N]);else r.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&r.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&r.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let N=0;N<G.__webglColorRenderbuffer.length;N++)G.__webglColorRenderbuffer[N]&&r.deleteRenderbuffer(G.__webglColorRenderbuffer[N]);G.__webglDepthRenderbuffer&&r.deleteRenderbuffer(G.__webglDepthRenderbuffer)}let b=H.textures;for(let N=0,k=b.length;N<k;N++){let z=n.get(b[N]);z.__webglTexture&&(r.deleteTexture(z.__webglTexture),a.memory.textures--),n.remove(b[N])}n.remove(H)})(S)}function D(R){let S=n.get(R);r.deleteTexture(S.__webglTexture);let H=R.source;delete d.get(H)[S.__cacheKey],a.memory.textures--}let U=0;function O(R,S){let H=n.get(R);if(R.isVideoTexture&&(function(G){let b=a.render.frame;h.get(G)!==b&&(h.set(G,b),G.update())})(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let G=R.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(G.complete!==!1)return void K(H,R,S);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+S)}let C={[bn]:r.REPEAT,[Mr]:r.CLAMP_TO_EDGE,[Ps]:r.MIRRORED_REPEAT},L={[oi]:r.NEAREST,[pl]:r.NEAREST_MIPMAP_NEAREST,[rs]:r.NEAREST_MIPMAP_LINEAR,[Fn]:r.LINEAR,[Ys]:r.LINEAR_MIPMAP_NEAREST,[ri]:r.LINEAR_MIPMAP_LINEAR},q={[qd]:r.NEVER,[Qd]:r.ALWAYS,[Yd]:r.LESS,[ph]:r.LEQUAL,[Zd]:r.EQUAL,[$d]:r.GEQUAL,[Kd]:r.GREATER,[Jd]:r.NOTEQUAL};function X(R,S){if(S.type!==yi||e.has("OES_texture_float_linear")!==!1||S.magFilter!==Fn&&S.magFilter!==Ys&&S.magFilter!==rs&&S.magFilter!==ri&&S.minFilter!==Fn&&S.minFilter!==Ys&&S.minFilter!==rs&&S.minFilter!==ri||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,C[S.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,C[S.wrapT]),R!==r.TEXTURE_3D&&R!==r.TEXTURE_2D_ARRAY||r.texParameteri(R,r.TEXTURE_WRAP_R,C[S.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,L[S.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,L[S.minFilter]),S.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,q[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===oi||S.minFilter!==rs&&S.minFilter!==ri||S.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");r.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function $(R,S){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",w));let G=S.source,b=d.get(G);b===void 0&&(b={},d.set(G,b));let N=(function(k){let z=[];return z.push(k.wrapS),z.push(k.wrapT),z.push(k.wrapR||0),z.push(k.magFilter),z.push(k.minFilter),z.push(k.anisotropy),z.push(k.internalFormat),z.push(k.format),z.push(k.type),z.push(k.generateMipmaps),z.push(k.premultiplyAlpha),z.push(k.flipY),z.push(k.unpackAlignment),z.push(k.colorSpace),z.join()})(S);if(N!==R.__cacheKey){b[N]===void 0&&(b[N]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,H=!0),b[N].usedTimes++;let k=b[R.__cacheKey];k!==void 0&&(b[R.__cacheKey].usedTimes--,k.usedTimes===0&&D(S)),R.__cacheKey=N,R.__webglTexture=b[N].texture}return H}function oe(R,S,H){return Math.floor(Math.floor(R/H)/S)}function K(R,S,H){let G=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(G=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(G=r.TEXTURE_3D);let b=$(R,S),N=S.source;t.bindTexture(G,R.__webglTexture,r.TEXTURE0+H);let k=n.get(N);if(N.version!==k.__version||b===!0){t.activeTexture(r.TEXTURE0+H);let z=jt.getPrimaries(jt.workingColorSpace),le=S.colorSpace===as?null:jt.getPrimaries(S.colorSpace),J=S.colorSpace===as||z===le?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ne=g(S.image,!1,i.maxTextureSize);ne=Y(S,ne);let Oe=s.convert(S.format,S.colorSpace),We=s.convert(S.type),De,nt=_(S.internalFormat,Oe,We,S.colorSpace,S.isVideoTexture);X(G,S);let dt=S.mipmaps,xt=S.isVideoTexture!==!0,Ot=k.__version===void 0||b===!0,Pt=N.dataReady,St=M(S,ne);if(S.isDepthTexture)nt=x(S.format===Wa,S.type),Ot&&(xt?t.texStorage2D(r.TEXTURE_2D,1,nt,ne.width,ne.height):t.texImage2D(r.TEXTURE_2D,0,nt,ne.width,ne.height,0,Oe,We,null));else if(S.isDataTexture)if(dt.length>0){xt&&Ot&&t.texStorage2D(r.TEXTURE_2D,St,nt,dt[0].width,dt[0].height);for(let Ye=0,mt=dt.length;Ye<mt;Ye++)De=dt[Ye],xt?Pt&&t.texSubImage2D(r.TEXTURE_2D,Ye,0,0,De.width,De.height,Oe,We,De.data):t.texImage2D(r.TEXTURE_2D,Ye,nt,De.width,De.height,0,Oe,We,De.data);S.generateMipmaps=!1}else xt?(Ot&&t.texStorage2D(r.TEXTURE_2D,St,nt,ne.width,ne.height),Pt&&(function(Ye,mt,Ct,V){let Q=Ye.updateRanges;if(Q.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,mt.width,mt.height,Ct,V,mt.data);else{Q.sort((I,ge)=>I.start-ge.start);let fe=0;for(let I=1;I<Q.length;I++){let ge=Q[fe],Ae=Q[I],j=ge.start+ge.count,te=oe(Ae.start,mt.width,4),Pe=oe(ge.start,mt.width,4);Ae.start<=j+1&&te===Pe&&oe(Ae.start+Ae.count-1,mt.width,4)===te?ge.count=Math.max(ge.count,Ae.start+Ae.count-ge.start):(++fe,Q[fe]=Ae)}Q.length=fe+1;let ae=r.getParameter(r.UNPACK_ROW_LENGTH),ce=r.getParameter(r.UNPACK_SKIP_PIXELS),he=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,mt.width);for(let I=0,ge=Q.length;I<ge;I++){let Ae=Q[I],j=Math.floor(Ae.start/4),te=Math.ceil(Ae.count/4),Pe=j%mt.width,Se=Math.floor(j/mt.width),Ue=te;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Pe),r.pixelStorei(r.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(r.TEXTURE_2D,0,Pe,Se,Ue,1,Ct,V,mt.data)}Ye.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,ae),r.pixelStorei(r.UNPACK_SKIP_PIXELS,ce),r.pixelStorei(r.UNPACK_SKIP_ROWS,he)}})(S,ne,Oe,We)):t.texImage2D(r.TEXTURE_2D,0,nt,ne.width,ne.height,0,Oe,We,ne.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){xt&&Ot&&t.texStorage3D(r.TEXTURE_2D_ARRAY,St,nt,dt[0].width,dt[0].height,ne.depth);for(let Ye=0,mt=dt.length;Ye<mt;Ye++)if(De=dt[Ye],S.format!==_i)if(Oe!==null)if(xt){if(Pt)if(S.layerUpdates.size>0){let Ct=xh(De.width,De.height,S.format,S.type);for(let V of S.layerUpdates){let Q=De.data.subarray(V*Ct/De.data.BYTES_PER_ELEMENT,(V+1)*Ct/De.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Ye,0,0,V,De.width,De.height,1,Oe,Q)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Ye,0,0,0,De.width,De.height,ne.depth,Oe,De.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Ye,nt,De.width,De.height,ne.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?Pt&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,Ye,0,0,0,De.width,De.height,ne.depth,Oe,We,De.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Ye,nt,De.width,De.height,ne.depth,0,Oe,We,De.data)}else{xt&&Ot&&t.texStorage2D(r.TEXTURE_2D,St,nt,dt[0].width,dt[0].height);for(let Ye=0,mt=dt.length;Ye<mt;Ye++)De=dt[Ye],S.format!==_i?Oe!==null?xt?Pt&&t.compressedTexSubImage2D(r.TEXTURE_2D,Ye,0,0,De.width,De.height,Oe,De.data):t.compressedTexImage2D(r.TEXTURE_2D,Ye,nt,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?Pt&&t.texSubImage2D(r.TEXTURE_2D,Ye,0,0,De.width,De.height,Oe,We,De.data):t.texImage2D(r.TEXTURE_2D,Ye,nt,De.width,De.height,0,Oe,We,De.data)}else if(S.isDataArrayTexture)if(xt){if(Ot&&t.texStorage3D(r.TEXTURE_2D_ARRAY,St,nt,ne.width,ne.height,ne.depth),Pt)if(S.layerUpdates.size>0){let Ye=xh(ne.width,ne.height,S.format,S.type);for(let mt of S.layerUpdates){let Ct=ne.data.subarray(mt*Ye/ne.data.BYTES_PER_ELEMENT,(mt+1)*Ye/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,mt,ne.width,ne.height,1,Oe,We,Ct)}S.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,Oe,We,ne.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,nt,ne.width,ne.height,ne.depth,0,Oe,We,ne.data);else if(S.isData3DTexture)xt?(Ot&&t.texStorage3D(r.TEXTURE_3D,St,nt,ne.width,ne.height,ne.depth),Pt&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,Oe,We,ne.data)):t.texImage3D(r.TEXTURE_3D,0,nt,ne.width,ne.height,ne.depth,0,Oe,We,ne.data);else if(S.isFramebufferTexture){if(Ot)if(xt)t.texStorage2D(r.TEXTURE_2D,St,nt,ne.width,ne.height);else{let Ye=ne.width,mt=ne.height;for(let Ct=0;Ct<St;Ct++)t.texImage2D(r.TEXTURE_2D,Ct,nt,Ye,mt,0,Oe,We,null),Ye>>=1,mt>>=1}}else if(dt.length>0){if(xt&&Ot){let Ye=ue(dt[0]);t.texStorage2D(r.TEXTURE_2D,St,nt,Ye.width,Ye.height)}for(let Ye=0,mt=dt.length;Ye<mt;Ye++)De=dt[Ye],xt?Pt&&t.texSubImage2D(r.TEXTURE_2D,Ye,0,0,Oe,We,De):t.texImage2D(r.TEXTURE_2D,Ye,nt,Oe,We,De);S.generateMipmaps=!1}else if(xt){if(Ot){let Ye=ue(ne);t.texStorage2D(r.TEXTURE_2D,St,nt,Ye.width,Ye.height)}Pt&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Oe,We,ne)}else t.texImage2D(r.TEXTURE_2D,0,nt,Oe,We,ne);f(S)&&m(G),k.__version=N.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Z(R,S,H,G,b,N){let k=s.convert(H.format,H.colorSpace),z=s.convert(H.type),le=_(H.internalFormat,k,z,H.colorSpace),J=n.get(S),ne=n.get(H);if(ne.__renderTarget=S,!J.__hasExternalTextures){let Oe=Math.max(1,S.width>>N),We=Math.max(1,S.height>>N);b===r.TEXTURE_3D||b===r.TEXTURE_2D_ARRAY?t.texImage3D(b,N,le,Oe,We,S.depth,0,k,z,null):t.texImage2D(b,N,le,Oe,We,0,k,z,null)}t.bindFramebuffer(r.FRAMEBUFFER,R),me(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,G,b,ne.__webglTexture,0,xe(S)):(b===r.TEXTURE_2D||b>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&b<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,G,b,ne.__webglTexture,N),t.bindFramebuffer(r.FRAMEBUFFER,null)}function re(R,S,H){if(r.bindRenderbuffer(r.RENDERBUFFER,R),S.depthBuffer){let G=S.depthTexture,b=G&&G.isDepthTexture?G.type:null,N=x(S.stencilBuffer,b),k=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,z=xe(S);me(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,z,N,S.width,S.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,z,N,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,N,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,k,r.RENDERBUFFER,R)}else{let G=S.textures;for(let b=0;b<G.length;b++){let N=G[b],k=s.convert(N.format,N.colorSpace),z=s.convert(N.type),le=_(N.internalFormat,k,z,N.colorSpace),J=xe(S);H&&me(S)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,J,le,S.width,S.height):me(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,J,le,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,le,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Le(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,R),!S.depthTexture||!S.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let H=n.get(S.depthTexture);H.__renderTarget=S,H.__webglTexture&&S.depthTexture.image.width===S.width&&S.depthTexture.image.height===S.height||(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),O(S.depthTexture,0);let G=H.__webglTexture,b=xe(S);if(S.depthTexture.format===Ha)me(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,G,0,b):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,G,0);else{if(S.depthTexture.format!==Wa)throw new Error("Unknown depthTexture format");me(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,G,0,b):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,G,0)}}function Ie(R){let S=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let G=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),G){let b=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,G.removeEventListener("dispose",b)};G.addEventListener("dispose",b),S.__depthDisposeCallback=b}S.__boundDepthTexture=G}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let G=R.texture.mipmaps;G&&G.length>0?Le(S.__webglFramebuffer[0],R):Le(S.__webglFramebuffer,R)}else if(H){S.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[G]),S.__webglDepthbuffer[G]===void 0)S.__webglDepthbuffer[G]=r.createRenderbuffer(),re(S.__webglDepthbuffer[G],R,!1);else{let b=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,N=S.__webglDepthbuffer[G];r.bindRenderbuffer(r.RENDERBUFFER,N),r.framebufferRenderbuffer(r.FRAMEBUFFER,b,r.RENDERBUFFER,N)}}else{let G=R.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),re(S.__webglDepthbuffer,R,!1);else{let b=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,N=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,N),r.framebufferRenderbuffer(r.FRAMEBUFFER,b,r.RENDERBUFFER,N)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}let _e=[],be=[];function xe(R){return Math.min(i.maxSamples,R.samples)}function me(R){let S=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Y(R,S){let H=R.colorSpace,G=R.format,b=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==zn&&H!==as&&(jt.getTransfer(H)===sn?G===_i&&b===Hi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}function ue(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=function(){let R=U;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),U+=1,R},this.resetTextureUnits=function(){U=0},this.setTexture2D=O,this.setTexture2DArray=function(R,S){let H=n.get(R);R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version?K(H,R,S):t.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+S)},this.setTexture3D=function(R,S){let H=n.get(R);R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version?K(H,R,S):t.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+S)},this.setTextureCube=function(R,S){let H=n.get(R);R.version>0&&H.__version!==R.version?(function(G,b,N){if(b.image.length!==6)return;let k=$(G,b),z=b.source;t.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+N);let le=n.get(z);if(z.version!==le.__version||k===!0){t.activeTexture(r.TEXTURE0+N);let J=jt.getPrimaries(jt.workingColorSpace),ne=b.colorSpace===as?null:jt.getPrimaries(b.colorSpace),Oe=b.colorSpace===as||J===ne?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let We=b.isCompressedTexture||b.image[0].isCompressedTexture,De=b.image[0]&&b.image[0].isDataTexture,nt=[];for(let Q=0;Q<6;Q++)nt[Q]=We||De?De?b.image[Q].image:b.image[Q]:g(b.image[Q],!0,i.maxCubemapSize),nt[Q]=Y(b,nt[Q]);let dt=nt[0],xt=s.convert(b.format,b.colorSpace),Ot=s.convert(b.type),Pt=_(b.internalFormat,xt,Ot,b.colorSpace),St=b.isVideoTexture!==!0,Ye=le.__version===void 0||k===!0,mt=z.dataReady,Ct,V=M(b,dt);if(X(r.TEXTURE_CUBE_MAP,b),We){St&&Ye&&t.texStorage2D(r.TEXTURE_CUBE_MAP,V,Pt,dt.width,dt.height);for(let Q=0;Q<6;Q++){Ct=nt[Q].mipmaps;for(let fe=0;fe<Ct.length;fe++){let ae=Ct[fe];b.format!==_i?xt!==null?St?mt&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,fe,0,0,ae.width,ae.height,xt,ae.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,fe,Pt,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?mt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,fe,0,0,ae.width,ae.height,xt,Ot,ae.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,fe,Pt,ae.width,ae.height,0,xt,Ot,ae.data)}}}else{if(Ct=b.mipmaps,St&&Ye){Ct.length>0&&V++;let Q=ue(nt[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,V,Pt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(De){St?mt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,nt[Q].width,nt[Q].height,xt,Ot,nt[Q].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Pt,nt[Q].width,nt[Q].height,0,xt,Ot,nt[Q].data);for(let fe=0;fe<Ct.length;fe++){let ae=Ct[fe].image[Q].image;St?mt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,fe+1,0,0,ae.width,ae.height,xt,Ot,ae.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,fe+1,Pt,ae.width,ae.height,0,xt,Ot,ae.data)}}else{St?mt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,xt,Ot,nt[Q]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Pt,xt,Ot,nt[Q]);for(let fe=0;fe<Ct.length;fe++){let ae=Ct[fe];St?mt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,fe+1,0,0,xt,Ot,ae.image[Q]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,fe+1,Pt,xt,Ot,ae.image[Q])}}}f(b)&&m(r.TEXTURE_CUBE_MAP),le.__version=z.version,b.onUpdate&&b.onUpdate(b)}G.__version=b.version})(H,R,S):t.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+S)},this.rebindTextures=function(R,S,H){let G=n.get(R);S!==void 0&&Z(G.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&Ie(R)},this.setupRenderTarget=function(R){let S=R.texture,H=n.get(R),G=n.get(S);R.addEventListener("dispose",P);let b=R.textures,N=R.isWebGLCubeRenderTarget===!0,k=b.length>1;if(k||(G.__webglTexture===void 0&&(G.__webglTexture=r.createTexture()),G.__version=S.version,a.memory.textures++),N){H.__webglFramebuffer=[];for(let z=0;z<6;z++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[z]=[];for(let le=0;le<S.mipmaps.length;le++)H.__webglFramebuffer[z][le]=r.createFramebuffer()}else H.__webglFramebuffer[z]=r.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let z=0;z<S.mipmaps.length;z++)H.__webglFramebuffer[z]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(k)for(let z=0,le=b.length;z<le;z++){let J=n.get(b[z]);J.__webglTexture===void 0&&(J.__webglTexture=r.createTexture(),a.memory.textures++)}if(R.samples>0&&me(R)===!1){H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let z=0;z<b.length;z++){let le=b[z];H.__webglColorRenderbuffer[z]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[z]);let J=s.convert(le.format,le.colorSpace),ne=s.convert(le.type),Oe=_(le.internalFormat,J,ne,le.colorSpace,R.isXRRenderTarget===!0),We=xe(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,We,Oe,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+z,r.RENDERBUFFER,H.__webglColorRenderbuffer[z])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),re(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(N){t.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture),X(r.TEXTURE_CUBE_MAP,S);for(let z=0;z<6;z++)if(S.mipmaps&&S.mipmaps.length>0)for(let le=0;le<S.mipmaps.length;le++)Z(H.__webglFramebuffer[z][le],R,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+z,le);else Z(H.__webglFramebuffer[z],R,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);f(S)&&m(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(k){for(let z=0,le=b.length;z<le;z++){let J=b[z],ne=n.get(J),Oe=r.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Oe=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Oe,ne.__webglTexture),X(Oe,J),Z(H.__webglFramebuffer,R,J,r.COLOR_ATTACHMENT0+z,Oe,0),f(J)&&m(Oe)}t.unbindTexture()}else{let z=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(z=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(z,G.__webglTexture),X(z,S),S.mipmaps&&S.mipmaps.length>0)for(let le=0;le<S.mipmaps.length;le++)Z(H.__webglFramebuffer[le],R,S,r.COLOR_ATTACHMENT0,z,le);else Z(H.__webglFramebuffer,R,S,r.COLOR_ATTACHMENT0,z,0);f(S)&&m(z),t.unbindTexture()}R.depthBuffer&&Ie(R)},this.updateRenderTargetMipmap=function(R){let S=R.textures;for(let H=0,G=S.length;H<G;H++){let b=S[H];if(f(b)){let N=y(R),k=n.get(b).__webglTexture;t.bindTexture(N,k),m(N),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(R){if(R.samples>0){if(me(R)===!1){let S=R.textures,H=R.width,G=R.height,b=r.COLOR_BUFFER_BIT,N=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,k=n.get(R),z=S.length>1;if(z)for(let J=0;J<S.length;J++)t.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,k.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,k.__webglMultisampledFramebuffer);let le=R.texture.mipmaps;le&&le.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,k.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,k.__webglFramebuffer);for(let J=0;J<S.length;J++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(b|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(b|=r.STENCIL_BUFFER_BIT)),z){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,k.__webglColorRenderbuffer[J]);let ne=n.get(S[J]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ne,0)}r.blitFramebuffer(0,0,H,G,0,0,H,G,b,r.NEAREST),c===!0&&(_e.length=0,be.length=0,_e.push(r.COLOR_ATTACHMENT0+J),R.depthBuffer&&R.resolveDepthBuffer===!1&&(_e.push(N),be.push(N),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,be)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),z)for(let J=0;J<S.length;J++){t.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.RENDERBUFFER,k.__webglColorRenderbuffer[J]);let ne=n.get(S[J]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,k.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.TEXTURE_2D,ne,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,k.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let S=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}},this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=me}function L0(r,e){return{convert:function(t,n=as){let i,s=jt.getTransfer(n);if(t===Hi)return r.UNSIGNED_BYTE;if(t===ml)return r.UNSIGNED_SHORT_4_4_4_4;if(t===gl)return r.UNSIGNED_SHORT_5_5_5_1;if(t===Nc)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===Uc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(t===Lc)return r.BYTE;if(t===Dc)return r.SHORT;if(t===Zs)return r.UNSIGNED_SHORT;if(t===fl)return r.INT;if(t===ss)return r.UNSIGNED_INT;if(t===yi)return r.FLOAT;if(t===Lr)return r.HALF_FLOAT;if(t===Vd)return r.ALPHA;if(t===Hd)return r.RGB;if(t===_i)return r.RGBA;if(t===Ha)return r.DEPTH_COMPONENT;if(t===Wa)return r.DEPTH_STENCIL;if(t===vl)return r.RED;if(t===yl)return r.RED_INTEGER;if(t===Wd)return r.RG;if(t===Bc)return r.RG_INTEGER;if(t===Oc)return r.RGBA_INTEGER;if(t===_l||t===xl||t===Ml||t===Tl)if(s===sn){if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(t===_l)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===xl)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Ml)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Tl)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=e.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(t===_l)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===xl)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Ml)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Tl)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Fc||t===zc||t===Gc||t===kc){if(i=e.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(t===Fc)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===zc)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Gc)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===kc)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Vc||t===Hc||t===Wc){if(i=e.get("WEBGL_compressed_texture_etc"),i===null)return null;if(t===Vc||t===Hc)return s===sn?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(t===Wc)return s===sn?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(t===Xc||t===jc||t===qc||t===Yc||t===Zc||t===Kc||t===Jc||t===$c||t===Qc||t===eh||t===th||t===nh||t===ih||t===rh){if(i=e.get("WEBGL_compressed_texture_astc"),i===null)return null;if(t===Xc)return s===sn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===jc)return s===sn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===qc)return s===sn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Yc)return s===sn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Zc)return s===sn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Kc)return s===sn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Jc)return s===sn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===$c)return s===sn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Qc)return s===sn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===eh)return s===sn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===th)return s===sn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===nh)return s===sn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===ih)return s===sn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===rh)return s===sn?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===sh||t===ah||t===oh){if(i=e.get("EXT_texture_compression_bptc"),i===null)return null;if(t===sh)return s===sn?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===ah)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===oh)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===lh||t===ch||t===hh||t===uh){if(i=e.get("EXT_texture_compression_rgtc"),i===null)return null;if(t===lh)return i.COMPRESSED_RED_RGTC1_EXT;if(t===ch)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===hh)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===uh)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Ks?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var Dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ea(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ni({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new Qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends sr{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,v=null,g=typeof XRWebGLBinding<"u",f=new Dh,m={},y=t.getContextAttributes(),_=null,x=null,M=[],w=[],P=new Ce,D=null,U=new on;U.viewport=new $t;let O=new on;O.viewport=new $t;let C=[U,O],L=new il,q=null,X=null;function $(be){let xe=w.indexOf(be.inputSource);if(xe===-1)return;let me=M[xe];me!==void 0&&(me.update(be.inputSource,be.frame,l||a),me.dispatchEvent({type:be.type,data:be.inputSource}))}function oe(){i.removeEventListener("select",$),i.removeEventListener("selectstart",$),i.removeEventListener("selectend",$),i.removeEventListener("squeeze",$),i.removeEventListener("squeezestart",$),i.removeEventListener("squeezeend",$),i.removeEventListener("end",oe),i.removeEventListener("inputsourceschange",K);for(let be=0;be<M.length;be++){let xe=w[be];xe!==null&&(w[be]=null,M[be].disconnect(xe))}q=null,X=null,f.reset();for(let be in m)delete m[be];e.setRenderTarget(_),p=null,d=null,u=null,i=null,x=null,_e.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}function K(be){for(let xe=0;xe<be.removed.length;xe++){let me=be.removed[xe],Y=w.indexOf(me);Y>=0&&(w[Y]=null,M[Y].disconnect(me))}for(let xe=0;xe<be.added.length;xe++){let me=be.added[xe],Y=w.indexOf(me);if(Y===-1){for(let R=0;R<M.length;R++){if(R>=w.length){w.push(me),Y=R;break}if(w[R]===null){w[R]=me,Y=R;break}}if(Y===-1)break}let ue=M[Y];ue&&ue.connect(me)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(be){let xe=M[be];return xe===void 0&&(xe=new Bs,M[be]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(be){let xe=M[be];return xe===void 0&&(xe=new Bs,M[be]=xe),xe.getGripSpace()},this.getHand=function(be){let xe=M[be];return xe===void 0&&(xe=new Bs,M[be]=xe),xe.getHandSpace()},this.setFramebufferScaleFactor=function(be){s=be,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(be){o=be,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(be){l=be},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function(be){if(i=be,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",$),i.addEventListener("selectstart",$),i.addEventListener("selectend",$),i.addEventListener("squeeze",$),i.addEventListener("squeezestart",$),i.addEventListener("squeezeend",$),i.addEventListener("end",oe),i.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(P),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,me=null,Y=null;y.depth&&(Y=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=y.stencil?Wa:Ha,me=y.stencil?Ks:ss);let ue={colorFormat:t.RGBA8,depthFormat:Y,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(ue),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new gi(d.textureWidth,d.textureHeight,{format:_i,type:Hi,depthTexture:new wa(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let xe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,t,xe),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new gi(p.framebufferWidth,p.framebufferHeight,{format:_i,type:Hi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),_e.setContext(i),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};let Z=new E,re=new E;function Le(be,xe){xe===null?be.matrixWorld.copy(be.matrix):be.matrixWorld.multiplyMatrices(xe.matrixWorld,be.matrix),be.matrixWorldInverse.copy(be.matrixWorld).invert()}this.updateCamera=function(be){if(i===null)return;let xe=be.near,me=be.far;f.texture!==null&&(f.depthNear>0&&(xe=f.depthNear),f.depthFar>0&&(me=f.depthFar)),L.near=O.near=U.near=xe,L.far=O.far=U.far=me,q===L.near&&X===L.far||(i.updateRenderState({depthNear:L.near,depthFar:L.far}),q=L.near,X=L.far),L.layers.mask=6|be.layers.mask,U.layers.mask=3&L.layers.mask,O.layers.mask=5&L.layers.mask;let Y=be.parent,ue=L.cameras;Le(L,Y);for(let R=0;R<ue.length;R++)Le(ue[R],Y);ue.length===2?(function(R,S,H){Z.setFromMatrixPosition(S.matrixWorld),re.setFromMatrixPosition(H.matrixWorld);let G=Z.distanceTo(re),b=S.projectionMatrix.elements,N=H.projectionMatrix.elements,k=b[14]/(b[10]-1),z=b[14]/(b[10]+1),le=(b[9]+1)/b[5],J=(b[9]-1)/b[5],ne=(b[8]-1)/b[0],Oe=(N[8]+1)/N[0],We=k*ne,De=k*Oe,nt=G/(-ne+Oe),dt=nt*-ne;if(S.matrixWorld.decompose(R.position,R.quaternion,R.scale),R.translateX(dt),R.translateZ(nt),R.matrixWorld.compose(R.position,R.quaternion,R.scale),R.matrixWorldInverse.copy(R.matrixWorld).invert(),b[10]===-1)R.projectionMatrix.copy(S.projectionMatrix),R.projectionMatrixInverse.copy(S.projectionMatrixInverse);else{let xt=k+nt,Ot=z+nt,Pt=We-dt,St=De+(G-dt),Ye=le*z/Ot*xt,mt=J*z/Ot*xt;R.projectionMatrix.makePerspective(Pt,St,Ye,mt,xt,Ot),R.projectionMatrixInverse.copy(R.projectionMatrix).invert()}})(L,U,O):L.projectionMatrix.copy(U.projectionMatrix),(function(R,S,H){H===null?R.matrix.copy(S.matrixWorld):(R.matrix.copy(H.matrixWorld),R.matrix.invert(),R.matrix.multiply(S.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(S.projectionMatrix),R.projectionMatrixInverse.copy(S.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=2*Wr*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)})(be,L,Y)},this.getCamera=function(){return L},this.getFoveation=function(){if(d!==null||p!==null)return c},this.setFoveation=function(be){c=be,d!==null&&(d.fixedFoveation=be),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=be)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(L)},this.getCameraTexture=function(be){return m[be]};let Ie=null,_e=new Lp;_e.setAnimationLoop(function(be,xe){if(h=xe.getViewerPose(l||a),v=xe,h!==null){let me=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let Y=!1;me.length!==L.cameras.length&&(L.cameras.length=0,Y=!0);for(let R=0;R<me.length;R++){let S=me[R],H=null;if(p!==null)H=p.getViewport(S);else{let b=u.getViewSubImage(d,S);H=b.viewport,R===0&&(e.setRenderTargetTextures(x,b.colorTexture,b.depthStencilTexture),e.setRenderTarget(x))}let G=C[R];G===void 0&&(G=new on,G.layers.enable(R),G.viewport=new $t,C[R]=G),G.matrix.fromArray(S.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(S.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(H.x,H.y,H.width,H.height),R===0&&(L.matrix.copy(G.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Y===!0&&L.cameras.push(G)}let ue=i.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let R=u.getDepthInformation(me[0]);R&&R.isValid&&R.texture&&f.init(R,i.renderState)}if(ue&&ue.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let R=0;R<me.length;R++){let S=me[R].camera;if(S){let H=m[S];H||(H=new Ea,m[S]=H);let G=u.getCameraImage(S);H.sourceTexture=G}}}}for(let me=0;me<M.length;me++){let Y=w[me],ue=M[me];Y!==null&&ue!==void 0&&ue.update(Y,xe,l||a)}Ie&&Ie(be,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),v=null}),this.setAnimationLoop=function(be){Ie=be},this.dispose=function(){}}},cs=new Ri,D0=new ut;function N0(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===hi&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===hi&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,c=a.envMapRotation;o&&(i.envMap.value=o,cs.copy(c),cs.x*=-1,cs.y*=-1,cs.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),i.envMapRotation.value.setFromMatrix4(D0.makeRotationFromEuler(cs)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap&&(i.lightMap.value=s.lightMap,i.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,i.lightMapTransform)),s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,vh(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,c){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(l,h){h.gradientMap&&(l.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(l,h){l.specular.value.copy(h.specular),l.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(l,h){l.metalness.value=h.metalness,h.metalnessMap&&(l.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,l.metalnessMapTransform)),l.roughness.value=h.roughness,h.roughnessMap&&(l.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,l.roughnessMapTransform)),h.envMap&&(l.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(l,h,u){l.ior.value=h.ior,h.sheen>0&&(l.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),l.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(l.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,l.sheenColorMapTransform)),h.sheenRoughnessMap&&(l.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,l.sheenRoughnessMapTransform))),h.clearcoat>0&&(l.clearcoat.value=h.clearcoat,l.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(l.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,l.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(l.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===hi&&l.clearcoatNormalScale.value.negate())),h.dispersion>0&&(l.dispersion.value=h.dispersion),h.iridescence>0&&(l.iridescence.value=h.iridescence,l.iridescenceIOR.value=h.iridescenceIOR,l.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],l.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(l.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,l.iridescenceMapTransform)),h.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),h.transmission>0&&(l.transmission.value=h.transmission,l.transmissionSamplerMap.value=u.texture,l.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(l.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,l.transmissionMapTransform)),l.thickness.value=h.thickness,h.thicknessMap&&(l.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=h.attenuationDistance,l.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(l.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(l.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=h.specularIntensity,l.specularColor.value.copy(h.specularColor),h.specularColorMap&&(l.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,l.specularColorMapTransform)),h.specularIntensityMap&&(l.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,l.specularIntensityMapTransform))})(i,s,c)):s.isMeshMatcapMaterial?(n(i,s),(function(l,h){h.matcap&&(l.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(l,h){let u=e.get(h).light;l.referencePosition.value.setFromMatrixPosition(u.matrixWorld),l.nearDistance.value=u.shadow.camera.near,l.farDistance.value=u.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(l,h){l.dashSize.value=h.dashSize,l.totalSize.value=h.dashSize+h.gapSize,l.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(l,h,u,d){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.size.value=h.size*u,l.scale.value=.5*d,h.map&&(l.map.value=h.map,t(h.map,l.uvTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(l,h){l.diffuse.value.copy(h.color),l.opacity.value=h.opacity,l.rotation.value=h.rotation,h.map&&(l.map.value=h.map,t(h.map,l.mapTransform)),h.alphaMap&&(l.alphaMap.value=h.alphaMap,t(h.alphaMap,l.alphaMapTransform)),h.alphaTest>0&&(l.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function U0(r,e,t,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(u,d,p,v){let g=u.value,f=d+"_"+p;if(v[f]===void 0)return v[f]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let m=v[f];if(typeof g=="number"||typeof g=="boolean"){if(m!==g)return v[f]=g,!0}else if(m.equals(g)===!1)return m.copy(g),!0}return!1}function l(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(i[d.id]),delete i[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=i[u.id];p===void 0&&((function(f){let m=f.uniforms,y=0,_=16;for(let M=0,w=m.length;M<w;M++){let P=Array.isArray(m[M])?m[M]:[m[M]];for(let D=0,U=P.length;D<U;D++){let O=P[D],C=Array.isArray(O.value)?O.value:[O.value];for(let L=0,q=C.length;L<q;L++){let X=l(C[L]),$=y%_,oe=$%X.boundary,K=$+oe;y+=oe,K!==0&&_-K<X.storage&&(y+=_-K),O.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=X.storage}}}let x=y%_;x>0&&(y+=_-x),f.__size=y,f.__cache={}})(u),p=(function(f){let m=(function(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=m;let y=r.createBuffer(),_=f.__size,x=f.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,_,x),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,m,y),y})(u),i[u.id]=p,u.addEventListener("dispose",h));let v=d.program;n.updateUBOMapping(u,v);let g=e.render.frame;s[u.id]!==g&&((function(f){let m=i[f.id],y=f.uniforms,_=f.__cache;r.bindBuffer(r.UNIFORM_BUFFER,m);for(let x=0,M=y.length;x<M;x++){let w=Array.isArray(y[x])?y[x]:[y[x]];for(let P=0,D=w.length;P<D;P++){let U=w[P];if(c(U,x,P,_)===!0){let O=U.__offset,C=Array.isArray(U.value)?U.value:[U.value],L=0;for(let q=0;q<C.length;q++){let X=C[q],$=l(X);typeof X=="number"||typeof X=="boolean"?(U.__data[0]=X,r.bufferSubData(r.UNIFORM_BUFFER,O+L,U.__data)):X.isMatrix3?(U.__data[0]=X.elements[0],U.__data[1]=X.elements[1],U.__data[2]=X.elements[2],U.__data[3]=0,U.__data[4]=X.elements[3],U.__data[5]=X.elements[4],U.__data[6]=X.elements[5],U.__data[7]=0,U.__data[8]=X.elements[6],U.__data[9]=X.elements[7],U.__data[10]=X.elements[8],U.__data[11]=0):(X.toArray(U.__data,L),L+=$.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,O,U.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=g)},dispose:function(){for(let u in i)r.deleteBuffer(i[u]);a=[],i={},s={}}}}var xi=class{constructor(e={}){let{canvas:t=ep(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=new Uint32Array(4),g=new Int32Array(4),f=null,m=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=dr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,M=!1;this._outputColorSpace=_t;let w=0,P=0,D=null,U=-1,O=null,C=new $t,L=new $t,q=null,X=new Je(0),$=0,oe=t.width,K=t.height,Z=1,re=null,Le=null,Ie=new $t(0,0,oe,K),_e=new $t(0,0,oe,K),be=!1,xe=new Sr,me=!1,Y=!1,ue=new ut,R=new E,S=new $t,H={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},G=!1;function b(){return D===null?Z:1}let N,k,z,le,J,ne,Oe,We,De,nt,dt,xt,Ot,Pt,St,Ye,mt,Ct,V,Q,fe,ae,ce,he,I=n;function ge(B,de){return t.getContext(B,de)}try{let B={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",Se,!1),I===null){let de="webgl2";if(I=ge(de,B),I===null)throw ge(de)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(B){throw console.error("THREE.WebGLRenderer: "+B.message),B}function Ae(){N=new vm(I),N.init(),ae=new L0(I,N),k=new dm(I,N,e,ae),z=new I0(I,N),k.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),le=new xm(I),J=new x0,ne=new P0(I,N,z,J,k,ae,le),Oe=new fm(x),We=new gm(x),De=new om(I),ce=new hm(I,De),nt=new ym(I,De,le,ce),dt=new Tm(I,nt,De,le),V=new Mm(I,k,ne),Ye=new pm(J),xt=new _0(x,Oe,We,N,k,ce,Ye),Ot=new N0(x,J),Pt=new T0,St=new A0(N),Ct=new cm(x,Oe,We,z,dt,p,c),mt=new C0(x,dt,k),he=new U0(I,le,k,z),Q=new um(I,N,le),fe=new _m(I,N,le),le.programs=xt.programs,x.capabilities=k,x.extensions=N,x.properties=J,x.renderLists=Pt,x.shadowMap=mt,x.state=z,x.info=le}Ae();let j=new Nh(x,I);function te(B){B.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let B=le.autoReset,de=mt.enabled,Me=mt.autoUpdate,Be=mt.needsUpdate,ve=mt.type;Ae(),le.autoReset=B,mt.enabled=de,mt.autoUpdate=Me,mt.needsUpdate=Be,mt.type=ve}function Se(B){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function Ue(B){let de=B.target;de.removeEventListener("dispose",Ue),(function(Me){(function(Be){let ve=J.get(Be).programs;ve!==void 0&&(ve.forEach(function(ze){xt.releaseProgram(ze)}),Be.isShaderMaterial&&xt.releaseShaderCache(Be))})(Me),J.remove(Me)})(de)}function Re(B,de,Me){B.transparent===!0&&B.side===Ht&&B.forceSinglePass===!1?(B.side=hi,B.needsUpdate=!0,Rt(B,de,Me),B.side=Ir,B.needsUpdate=!0,Rt(B,de,Me),B.side=Ht):Rt(B,de,Me)}this.xr=j,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let B=N.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=N.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(B){B!==void 0&&(Z=B,this.setSize(oe,K,!1))},this.getSize=function(B){return B.set(oe,K)},this.setSize=function(B,de,Me=!0){j.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(oe=B,K=de,t.width=Math.floor(B*Z),t.height=Math.floor(de*Z),Me===!0&&(t.style.width=B+"px",t.style.height=de+"px"),this.setViewport(0,0,B,de))},this.getDrawingBufferSize=function(B){return B.set(oe*Z,K*Z).floor()},this.setDrawingBufferSize=function(B,de,Me){oe=B,K=de,Z=Me,t.width=Math.floor(B*Me),t.height=Math.floor(de*Me),this.setViewport(0,0,B,de)},this.getCurrentViewport=function(B){return B.copy(C)},this.getViewport=function(B){return B.copy(Ie)},this.setViewport=function(B,de,Me,Be){B.isVector4?Ie.set(B.x,B.y,B.z,B.w):Ie.set(B,de,Me,Be),z.viewport(C.copy(Ie).multiplyScalar(Z).round())},this.getScissor=function(B){return B.copy(_e)},this.setScissor=function(B,de,Me,Be){B.isVector4?_e.set(B.x,B.y,B.z,B.w):_e.set(B,de,Me,Be),z.scissor(L.copy(_e).multiplyScalar(Z).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(B){z.setScissorTest(be=B)},this.setOpaqueSort=function(B){re=B},this.setTransparentSort=function(B){Le=B},this.getClearColor=function(B){return B.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(B=!0,de=!0,Me=!0){let Be=0;if(B){let ve=!1;if(D!==null){let ze=D.texture.format;ve=ze===Oc||ze===Bc||ze===yl}if(ve){let ze=D.texture.type,rt=ze===Hi||ze===ss||ze===Zs||ze===Ks||ze===ml||ze===gl,Fe=Ct.getClearColor(),Xe=Ct.getClearAlpha(),$e=Fe.r,wt=Fe.g,qe=Fe.b;rt?(v[0]=$e,v[1]=wt,v[2]=qe,v[3]=Xe,I.clearBufferuiv(I.COLOR,0,v)):(g[0]=$e,g[1]=wt,g[2]=qe,g[3]=Xe,I.clearBufferiv(I.COLOR,0,g))}else Be|=I.COLOR_BUFFER_BIT}de&&(Be|=I.DEPTH_BUFFER_BIT),Me&&(Be|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Be)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Ct.dispose(),Pt.dispose(),St.dispose(),J.dispose(),Oe.dispose(),We.dispose(),dt.dispose(),ce.dispose(),he.dispose(),xt.dispose(),j.dispose(),j.removeEventListener("sessionstart",Ve),j.removeEventListener("sessionend",je),it.stop()},this.renderBufferDirect=function(B,de,Me,Be,ve,ze){de===null&&(de=H);let rt=ve.isMesh&&ve.matrixWorld.determinant()<0,Fe=(function(Ft,fn,an,Lt,bt){fn.isScene!==!0&&(fn=H),ne.resetTextureUnits();let $n=fn.fog,pr=Lt.isMeshStandardMaterial?fn.environment:null,Cn=D===null?x.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:zn,ui=(Lt.isMeshStandardMaterial?We:Oe).get(Lt.envMap||pr),Yn=Lt.vertexColors===!0&&!!an.attributes.color&&an.attributes.color.itemSize===4,tn=!!an.attributes.tangent&&(!!Lt.normalMap||Lt.anisotropy>0),di=!!an.morphAttributes.position,ia=!!an.morphAttributes.normal,pi=!!an.morphAttributes.color,Za=dr;Lt.toneMapped&&(D!==null&&D.isXRRenderTarget!==!0||(Za=x.toneMapping));let ps=an.morphAttributes.position||an.morphAttributes.normal||an.morphAttributes.color,fr=ps!==void 0?ps.length:0,zt=J.get(Lt),Qn=m.state.lights;if(me===!0&&(Y===!0||Ft!==O)){let In=Ft===O&&Lt.id===U;Ye.setState(Lt,Ft,In)}let Bn=!1;Lt.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==Qn.state.version||zt.outputColorSpace!==Cn||bt.isBatchedMesh&&zt.batching===!1?Bn=!0:bt.isBatchedMesh||zt.batching!==!0?bt.isBatchedMesh&&zt.batchingColor===!0&&bt.colorTexture===null||bt.isBatchedMesh&&zt.batchingColor===!1&&bt.colorTexture!==null||bt.isInstancedMesh&&zt.instancing===!1?Bn=!0:bt.isInstancedMesh||zt.instancing!==!0?bt.isSkinnedMesh&&zt.skinning===!1?Bn=!0:bt.isSkinnedMesh||zt.skinning!==!0?bt.isInstancedMesh&&zt.instancingColor===!0&&bt.instanceColor===null||bt.isInstancedMesh&&zt.instancingColor===!1&&bt.instanceColor!==null||bt.isInstancedMesh&&zt.instancingMorph===!0&&bt.morphTexture===null||bt.isInstancedMesh&&zt.instancingMorph===!1&&bt.morphTexture!==null||zt.envMap!==ui||Lt.fog===!0&&zt.fog!==$n?Bn=!0:zt.numClippingPlanes===void 0||zt.numClippingPlanes===Ye.numPlanes&&zt.numIntersection===Ye.numIntersection?(zt.vertexAlphas!==Yn||zt.vertexTangents!==tn||zt.morphTargets!==di||zt.morphNormals!==ia||zt.morphColors!==pi||zt.toneMapping!==Za||zt.morphTargetsCount!==fr)&&(Bn=!0):Bn=!0:Bn=!0:Bn=!0:Bn=!0:(Bn=!0,zt.__version=Lt.version);let qi=zt.currentProgram;Bn===!0&&(qi=Rt(Lt,fn,bt));let Br=!1,fs=!1,ra=!1,cn=qi.getUniforms(),Li=zt.uniforms;if(z.useProgram(qi.program)&&(Br=!0,fs=!0,ra=!0),Lt.id!==U&&(U=Lt.id,fs=!0),Br||O!==Ft){z.buffers.depth.getReversed()&&Ft.reversedDepth!==!0&&(Ft._reversedDepth=!0,Ft.updateProjectionMatrix()),cn.setValue(I,"projectionMatrix",Ft.projectionMatrix),cn.setValue(I,"viewMatrix",Ft.matrixWorldInverse);let In=cn.map.cameraPosition;In!==void 0&&In.setValue(I,R.setFromMatrixPosition(Ft.matrixWorld)),k.logarithmicDepthBuffer&&cn.setValue(I,"logDepthBufFC",2/(Math.log(Ft.far+1)/Math.LN2)),(Lt.isMeshPhongMaterial||Lt.isMeshToonMaterial||Lt.isMeshLambertMaterial||Lt.isMeshBasicMaterial||Lt.isMeshStandardMaterial||Lt.isShaderMaterial)&&cn.setValue(I,"isOrthographic",Ft.isOrthographicCamera===!0),O!==Ft&&(O=Ft,fs=!0,ra=!0)}if(bt.isSkinnedMesh){cn.setOptional(I,bt,"bindMatrix"),cn.setOptional(I,bt,"bindMatrixInverse");let In=bt.skeleton;In&&(In.boneTexture===null&&In.computeBoneTexture(),cn.setValue(I,"boneTexture",In.boneTexture,ne))}bt.isBatchedMesh&&(cn.setOptional(I,bt,"batchingTexture"),cn.setValue(I,"batchingTexture",bt._matricesTexture,ne),cn.setOptional(I,bt,"batchingIdTexture"),cn.setValue(I,"batchingIdTexture",bt._indirectTexture,ne),cn.setOptional(I,bt,"batchingColorTexture"),bt._colorsTexture!==null&&cn.setValue(I,"batchingColorTexture",bt._colorsTexture,ne));let Gn=an.morphAttributes;Gn.position===void 0&&Gn.normal===void 0&&Gn.color===void 0||V.update(bt,an,qi),(fs||zt.receiveShadow!==bt.receiveShadow)&&(zt.receiveShadow=bt.receiveShadow,cn.setValue(I,"receiveShadow",bt.receiveShadow)),Lt.isMeshGouraudMaterial&&Lt.envMap!==null&&(Li.envMap.value=ui,Li.flipEnvMap.value=ui.isCubeTexture&&ui.isRenderTargetTexture===!1?-1:1),Lt.isMeshStandardMaterial&&Lt.envMap===null&&fn.environment!==null&&(Li.envMapIntensity.value=fn.environmentIntensity),fs&&(cn.setValue(I,"toneMappingExposure",x.toneMappingExposure),zt.needsLights&&(ei=ra,(yn=Li).ambientLightColor.needsUpdate=ei,yn.lightProbe.needsUpdate=ei,yn.directionalLights.needsUpdate=ei,yn.directionalLightShadows.needsUpdate=ei,yn.pointLights.needsUpdate=ei,yn.pointLightShadows.needsUpdate=ei,yn.spotLights.needsUpdate=ei,yn.spotLightShadows.needsUpdate=ei,yn.rectAreaLights.needsUpdate=ei,yn.hemisphereLights.needsUpdate=ei),$n&&Lt.fog===!0&&Ot.refreshFogUniforms(Li,$n),Ot.refreshMaterialUniforms(Li,Lt,Z,K,m.state.transmissionRenderTarget[Ft.id]),ea.upload(I,mn(zt),Li,ne));var yn,ei;if(Lt.isShaderMaterial&&Lt.uniformsNeedUpdate===!0&&(ea.upload(I,mn(zt),Li,ne),Lt.uniformsNeedUpdate=!1),Lt.isSpriteMaterial&&cn.setValue(I,"center",bt.center),cn.setValue(I,"modelViewMatrix",bt.modelViewMatrix),cn.setValue(I,"normalMatrix",bt.normalMatrix),cn.setValue(I,"modelMatrix",bt.matrixWorld),Lt.isShaderMaterial||Lt.isRawShaderMaterial){let In=Lt.uniformsGroups;for(let Ka=0,ms=In.length;Ka<ms;Ka++){let Nl=In[Ka];he.update(Nl,qi),he.bind(Nl,qi)}}return qi})(B,de,Me,Be,ve);z.setMaterial(Be,rt);let Xe=Me.index,$e=1;if(Be.wireframe===!0){if(Xe=nt.getWireframeAttribute(Me),Xe===void 0)return;$e=2}let wt=Me.drawRange,qe=Me.attributes.position,Ge=wt.start*$e,ot=(wt.start+wt.count)*$e;ze!==null&&(Ge=Math.max(Ge,ze.start*$e),ot=Math.min(ot,(ze.start+ze.count)*$e)),Xe!==null?(Ge=Math.max(Ge,0),ot=Math.min(ot,Xe.count)):qe!=null&&(Ge=Math.max(Ge,0),ot=Math.min(ot,qe.count));let pn=ot-Ge;if(pn<0||pn===1/0)return;let wn;ce.setup(ve,Be,Fe,Me,Xe);let en=Q;if(Xe!==null&&(wn=De.get(Xe),en=fe,en.setIndex(wn)),ve.isMesh)Be.wireframe===!0?(z.setLineWidth(Be.wireframeLinewidth*b()),en.setMode(I.LINES)):en.setMode(I.TRIANGLES);else if(ve.isLine){let Ft=Be.linewidth;Ft===void 0&&(Ft=1),z.setLineWidth(Ft*b()),ve.isLineSegments?en.setMode(I.LINES):ve.isLineLoop?en.setMode(I.LINE_LOOP):en.setMode(I.LINE_STRIP)}else ve.isPoints?en.setMode(I.POINTS):ve.isSprite&&en.setMode(I.TRIANGLES);if(ve.isBatchedMesh)if(ve._multiDrawInstances!==null)Ds("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),en.renderMultiDrawInstances(ve._multiDrawStarts,ve._multiDrawCounts,ve._multiDrawCount,ve._multiDrawInstances);else if(N.get("WEBGL_multi_draw"))en.renderMultiDraw(ve._multiDrawStarts,ve._multiDrawCounts,ve._multiDrawCount);else{let Ft=ve._multiDrawStarts,fn=ve._multiDrawCounts,an=ve._multiDrawCount,Lt=Xe?De.get(Xe).bytesPerElement:1,bt=J.get(Be).currentProgram.getUniforms();for(let $n=0;$n<an;$n++)bt.setValue(I,"_gl_DrawID",$n),en.render(Ft[$n]/Lt,fn[$n])}else if(ve.isInstancedMesh)en.renderInstances(Ge,pn,ve.count);else if(Me.isInstancedBufferGeometry){let Ft=Me._maxInstanceCount!==void 0?Me._maxInstanceCount:1/0,fn=Math.min(Me.instanceCount,Ft);en.renderInstances(Ge,pn,fn)}else en.render(Ge,pn)},this.compile=function(B,de,Me=null){Me===null&&(Me=B),m=St.get(Me),m.init(de),_.push(m),Me.traverseVisible(function(ve){ve.isLight&&ve.layers.test(de.layers)&&(m.pushLight(ve),ve.castShadow&&m.pushShadow(ve))}),B!==Me&&B.traverseVisible(function(ve){ve.isLight&&ve.layers.test(de.layers)&&(m.pushLight(ve),ve.castShadow&&m.pushShadow(ve))}),m.setupLights();let Be=new Set;return B.traverse(function(ve){if(!(ve.isMesh||ve.isPoints||ve.isLine||ve.isSprite))return;let ze=ve.material;if(ze)if(Array.isArray(ze))for(let rt=0;rt<ze.length;rt++){let Fe=ze[rt];Re(Fe,Me,ve),Be.add(Fe)}else Re(ze,Me,ve),Be.add(ze)}),m=_.pop(),Be},this.compileAsync=function(B,de,Me=null){let Be=this.compile(B,de,Me);return new Promise(ve=>{function ze(){Be.forEach(function(rt){J.get(rt).currentProgram.isReady()&&Be.delete(rt)}),Be.size!==0?setTimeout(ze,10):ve(B)}N.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let we=null;function Ve(){it.stop()}function je(){it.start()}let it=new Lp;function Ke(B,de,Me,Be){if(B.visible===!1)return;if(B.layers.test(de.layers)){if(B.isGroup)Me=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(de);else if(B.isLight)m.pushLight(B),B.castShadow&&m.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||xe.intersectsSprite(B)){Be&&S.setFromMatrixPosition(B.matrixWorld).applyMatrix4(ue);let ze=dt.update(B),rt=B.material;rt.visible&&f.push(B,ze,rt,Me,S.z,null)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||xe.intersectsObject(B))){let ze=dt.update(B),rt=B.material;if(Be&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),S.copy(B.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),S.copy(ze.boundingSphere.center)),S.applyMatrix4(B.matrixWorld).applyMatrix4(ue)),Array.isArray(rt)){let Fe=ze.groups;for(let Xe=0,$e=Fe.length;Xe<$e;Xe++){let wt=Fe[Xe],qe=rt[wt.materialIndex];qe&&qe.visible&&f.push(B,ze,qe,Me,S.z,wt)}}else rt.visible&&f.push(B,ze,rt,Me,S.z,null)}}let ve=B.children;for(let ze=0,rt=ve.length;ze<rt;ze++)Ke(ve[ze],de,Me,Be)}function yt(B,de,Me,Be){let ve=B.opaque,ze=B.transmissive,rt=B.transparent;m.setupLightsView(Me),me===!0&&Ye.setGlobalState(x.clippingPlanes,Me),Be&&z.viewport(C.copy(Be)),ve.length>0&&gt(ve,de,Me),ze.length>0&&gt(ze,de,Me),rt.length>0&&gt(rt,de,Me),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function vt(B,de,Me,Be){if((Me.isScene===!0?Me.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Be.id]===void 0&&(m.state.transmissionRenderTarget[Be.id]=new gi(1,1,{generateMipmaps:!0,type:N.has("EXT_color_buffer_half_float")||N.has("EXT_color_buffer_float")?Lr:Hi,minFilter:ri,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));let ve=m.state.transmissionRenderTarget[Be.id],ze=Be.viewport||C;ve.setSize(ze.z*x.transmissionResolutionScale,ze.w*x.transmissionResolutionScale);let rt=x.getRenderTarget(),Fe=x.getActiveCubeFace(),Xe=x.getActiveMipmapLevel();x.setRenderTarget(ve),x.getClearColor(X),$=x.getClearAlpha(),$<1&&x.setClearColor(16777215,.5),x.clear(),G&&Ct.render(Me);let $e=x.toneMapping;x.toneMapping=dr;let wt=Be.viewport;if(Be.viewport!==void 0&&(Be.viewport=void 0),m.setupLightsView(Be),me===!0&&Ye.setGlobalState(x.clippingPlanes,Be),gt(B,Me,Be),ne.updateMultisampleRenderTarget(ve),ne.updateRenderTargetMipmap(ve),N.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let Ge=0,ot=de.length;Ge<ot;Ge++){let pn=de[Ge],wn=pn.object,en=pn.geometry,Ft=pn.material,fn=pn.group;if(Ft.side===Ht&&wn.layers.test(Be.layers)){let an=Ft.side;Ft.side=hi,Ft.needsUpdate=!0,Nt(wn,Me,Be,en,Ft,fn),Ft.side=an,Ft.needsUpdate=!0,qe=!0}}qe===!0&&(ne.updateMultisampleRenderTarget(ve),ne.updateRenderTargetMipmap(ve))}x.setRenderTarget(rt,Fe,Xe),x.setClearColor(X,$),wt!==void 0&&(Be.viewport=wt),x.toneMapping=$e}function gt(B,de,Me){let Be=de.isScene===!0?de.overrideMaterial:null;for(let ve=0,ze=B.length;ve<ze;ve++){let rt=B[ve],Fe=rt.object,Xe=rt.geometry,$e=rt.group,wt=rt.material;wt.allowOverride===!0&&Be!==null&&(wt=Be),Fe.layers.test(Me.layers)&&Nt(Fe,de,Me,Xe,wt,$e)}}function Nt(B,de,Me,Be,ve,ze){B.onBeforeRender(x,de,Me,Be,ve,ze),B.modelViewMatrix.multiplyMatrices(Me.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),ve.onBeforeRender(x,de,Me,Be,B,ze),ve.transparent===!0&&ve.side===Ht&&ve.forceSinglePass===!1?(ve.side=hi,ve.needsUpdate=!0,x.renderBufferDirect(Me,de,Be,ve,B,ze),ve.side=Ir,ve.needsUpdate=!0,x.renderBufferDirect(Me,de,Be,ve,B,ze),ve.side=Ht):x.renderBufferDirect(Me,de,Be,ve,B,ze),B.onAfterRender(x,de,Me,Be,ve,ze)}function Rt(B,de,Me){de.isScene!==!0&&(de=H);let Be=J.get(B),ve=m.state.lights,ze=m.state.shadowsArray,rt=ve.state.version,Fe=xt.getParameters(B,ve.state,ze,de,Me),Xe=xt.getProgramCacheKey(Fe),$e=Be.programs;Be.environment=B.isMeshStandardMaterial?de.environment:null,Be.fog=de.fog,Be.envMap=(B.isMeshStandardMaterial?We:Oe).get(B.envMap||Be.environment),Be.envMapRotation=Be.environment!==null&&B.envMap===null?de.environmentRotation:B.envMapRotation,$e===void 0&&(B.addEventListener("dispose",Ue),$e=new Map,Be.programs=$e);let wt=$e.get(Xe);if(wt!==void 0){if(Be.currentProgram===wt&&Be.lightsStateVersion===rt)return gn(B,Fe),wt}else Fe.uniforms=xt.getUniforms(B),B.onBeforeCompile(Fe,x),wt=xt.acquireProgram(Fe,Xe),$e.set(Xe,wt),Be.uniforms=Fe.uniforms;let qe=Be.uniforms;return(B.isShaderMaterial||B.isRawShaderMaterial)&&B.clipping!==!0||(qe.clippingPlanes=Ye.uniform),gn(B,Fe),Be.needsLights=(function(Ge){return Ge.isMeshLambertMaterial||Ge.isMeshToonMaterial||Ge.isMeshPhongMaterial||Ge.isMeshStandardMaterial||Ge.isShadowMaterial||Ge.isShaderMaterial&&Ge.lights===!0})(B),Be.lightsStateVersion=rt,Be.needsLights&&(qe.ambientLightColor.value=ve.state.ambient,qe.lightProbe.value=ve.state.probe,qe.directionalLights.value=ve.state.directional,qe.directionalLightShadows.value=ve.state.directionalShadow,qe.spotLights.value=ve.state.spot,qe.spotLightShadows.value=ve.state.spotShadow,qe.rectAreaLights.value=ve.state.rectArea,qe.ltc_1.value=ve.state.rectAreaLTC1,qe.ltc_2.value=ve.state.rectAreaLTC2,qe.pointLights.value=ve.state.point,qe.pointLightShadows.value=ve.state.pointShadow,qe.hemisphereLights.value=ve.state.hemi,qe.directionalShadowMap.value=ve.state.directionalShadowMap,qe.directionalShadowMatrix.value=ve.state.directionalShadowMatrix,qe.spotShadowMap.value=ve.state.spotShadowMap,qe.spotLightMatrix.value=ve.state.spotLightMatrix,qe.spotLightMap.value=ve.state.spotLightMap,qe.pointShadowMap.value=ve.state.pointShadowMap,qe.pointShadowMatrix.value=ve.state.pointShadowMatrix),Be.currentProgram=wt,Be.uniformsList=null,wt}function mn(B){if(B.uniformsList===null){let de=B.currentProgram.getUniforms();B.uniformsList=ea.seqWithValue(de.seq,B.uniforms)}return B.uniformsList}function gn(B,de){let Me=J.get(B);Me.outputColorSpace=de.outputColorSpace,Me.batching=de.batching,Me.batchingColor=de.batchingColor,Me.instancing=de.instancing,Me.instancingColor=de.instancingColor,Me.instancingMorph=de.instancingMorph,Me.skinning=de.skinning,Me.morphTargets=de.morphTargets,Me.morphNormals=de.morphNormals,Me.morphColors=de.morphColors,Me.morphTargetsCount=de.morphTargetsCount,Me.numClippingPlanes=de.numClippingPlanes,Me.numIntersection=de.numClipIntersection,Me.vertexAlphas=de.vertexAlphas,Me.vertexTangents=de.vertexTangents,Me.toneMapping=de.toneMapping}it.setAnimationLoop(function(B){we&&we(B)}),typeof self<"u"&&it.setContext(self),this.setAnimationLoop=function(B){we=B,j.setAnimationLoop(B),B===null?it.stop():it.start()},j.addEventListener("sessionstart",Ve),j.addEventListener("sessionend",je),this.render=function(B,de){if(de!==void 0&&de.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(M===!0)return;if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),de.parent===null&&de.matrixWorldAutoUpdate===!0&&de.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(de),de=j.getCamera()),B.isScene===!0&&B.onBeforeRender(x,B,de,D),m=St.get(B,_.length),m.init(de),_.push(m),ue.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),xe.setFromProjectionMatrix(ue,rr,de.reversedDepth),Y=this.localClippingEnabled,me=Ye.init(this.clippingPlanes,Y),f=Pt.get(B,y.length),f.init(),y.push(f),j.enabled===!0&&j.isPresenting===!0){let ze=x.xr.getDepthSensingMesh();ze!==null&&Ke(ze,de,-1/0,x.sortObjects)}Ke(B,de,0,x.sortObjects),f.finish(),x.sortObjects===!0&&f.sort(re,Le),G=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,G&&Ct.addToRenderList(f,B),this.info.render.frame++,me===!0&&Ye.beginShadows();let Me=m.state.shadowsArray;mt.render(Me,B,de),me===!0&&Ye.endShadows(),this.info.autoReset===!0&&this.info.reset();let Be=f.opaque,ve=f.transmissive;if(m.setupLights(),de.isArrayCamera){let ze=de.cameras;if(ve.length>0)for(let rt=0,Fe=ze.length;rt<Fe;rt++)vt(Be,ve,B,ze[rt]);G&&Ct.render(B);for(let rt=0,Fe=ze.length;rt<Fe;rt++){let Xe=ze[rt];yt(f,B,Xe,Xe.viewport)}}else ve.length>0&&vt(Be,ve,B,de),G&&Ct.render(B),yt(f,B,de);D!==null&&P===0&&(ne.updateMultisampleRenderTarget(D),ne.updateRenderTargetMipmap(D)),B.isScene===!0&&B.onAfterRender(x,B,de),ce.resetDefaultState(),U=-1,O=null,_.pop(),_.length>0?(m=_[_.length-1],me===!0&&Ye.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,y.pop(),f=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(B,de,Me){let Be=J.get(B);Be.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,Be.__autoAllocateDepthBuffer===!1&&(Be.__useRenderToTexture=!1),J.get(B.texture).__webglTexture=de,J.get(B.depthTexture).__webglTexture=Be.__autoAllocateDepthBuffer?void 0:Me,Be.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,de){let Me=J.get(B);Me.__webglFramebuffer=de,Me.__useDefaultFramebuffer=de===void 0};let qn=I.createFramebuffer();this.setRenderTarget=function(B,de=0,Me=0){D=B,w=de,P=Me;let Be=!0,ve=null,ze=!1,rt=!1;if(B){let Fe=J.get(B);if(Fe.__useDefaultFramebuffer!==void 0)z.bindFramebuffer(I.FRAMEBUFFER,null),Be=!1;else if(Fe.__webglFramebuffer===void 0)ne.setupRenderTarget(B);else if(Fe.__hasExternalTextures)ne.rebindTextures(B,J.get(B.texture).__webglTexture,J.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let wt=B.depthTexture;if(Fe.__boundDepthTexture!==wt){if(wt!==null&&J.has(wt)&&(B.width!==wt.image.width||B.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(B)}}let Xe=B.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(rt=!0);let $e=J.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(ve=Array.isArray($e[de])?$e[de][Me]:$e[de],ze=!0):ve=B.samples>0&&ne.useMultisampledRTT(B)===!1?J.get(B).__webglMultisampledFramebuffer:Array.isArray($e)?$e[Me]:$e,C.copy(B.viewport),L.copy(B.scissor),q=B.scissorTest}else C.copy(Ie).multiplyScalar(Z).floor(),L.copy(_e).multiplyScalar(Z).floor(),q=be;if(Me!==0&&(ve=qn),z.bindFramebuffer(I.FRAMEBUFFER,ve)&&Be&&z.drawBuffers(B,ve),z.viewport(C),z.scissor(L),z.setScissorTest(q),ze){let Fe=J.get(B.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+de,Fe.__webglTexture,Me)}else if(rt){let Fe=de;for(let Xe=0;Xe<B.textures.length;Xe++){let $e=J.get(B.textures[Xe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Xe,$e.__webglTexture,Me,Fe)}}else if(B!==null&&Me!==0){let Fe=J.get(B.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Fe.__webglTexture,Me)}U=-1},this.readRenderTargetPixels=function(B,de,Me,Be,ve,ze,rt,Fe=0){if(!B||!B.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=J.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&rt!==void 0&&(Xe=Xe[rt]),Xe){z.bindFramebuffer(I.FRAMEBUFFER,Xe);try{let $e=B.textures[Fe],wt=$e.format,qe=$e.type;if(!k.textureFormatReadable(wt))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!k.textureTypeReadable(qe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");de>=0&&de<=B.width-Be&&Me>=0&&Me<=B.height-ve&&(B.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Fe),I.readPixels(de,Me,Be,ve,ae.convert(wt),ae.convert(qe),ze))}finally{let $e=D!==null?J.get(D).__webglFramebuffer:null;z.bindFramebuffer(I.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(B,de,Me,Be,ve,ze,rt,Fe=0){if(!B||!B.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=J.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&rt!==void 0&&(Xe=Xe[rt]),Xe){if(de>=0&&de<=B.width-Be&&Me>=0&&Me<=B.height-ve){z.bindFramebuffer(I.FRAMEBUFFER,Xe);let $e=B.textures[Fe],wt=$e.format,qe=$e.type;if(!k.textureFormatReadable(wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!k.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ge),I.bufferData(I.PIXEL_PACK_BUFFER,ze.byteLength,I.STREAM_READ),B.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Fe),I.readPixels(de,Me,Be,ve,ae.convert(wt),ae.convert(qe),0);let ot=D!==null?J.get(D).__webglFramebuffer:null;z.bindFramebuffer(I.FRAMEBUFFER,ot);let pn=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await tp(I,pn,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ge),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ze),I.deleteBuffer(Ge),I.deleteSync(pn),ze}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(B,de=null,Me=0){let Be=Math.pow(2,-Me),ve=Math.floor(B.image.width*Be),ze=Math.floor(B.image.height*Be),rt=de!==null?de.x:0,Fe=de!==null?de.y:0;ne.setTexture2D(B,0),I.copyTexSubImage2D(I.TEXTURE_2D,Me,0,0,rt,Fe,ve,ze),z.unbindTexture()};let ji=I.createFramebuffer(),vn=I.createFramebuffer();this.copyTextureToTexture=function(B,de,Me=null,Be=null,ve=0,ze=null){let rt,Fe,Xe,$e,wt,qe,Ge,ot,pn;ze===null&&(ve!==0?(Ds("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ze=ve,ve=0):ze=0);let wn=B.isCompressedTexture?B.mipmaps[ze]:B.image;if(Me!==null)rt=Me.max.x-Me.min.x,Fe=Me.max.y-Me.min.y,Xe=Me.isBox3?Me.max.z-Me.min.z:1,$e=Me.min.x,wt=Me.min.y,qe=Me.isBox3?Me.min.z:0;else{let Yn=Math.pow(2,-ve);rt=Math.floor(wn.width*Yn),Fe=Math.floor(wn.height*Yn),Xe=B.isDataArrayTexture?wn.depth:B.isData3DTexture?Math.floor(wn.depth*Yn):1,$e=0,wt=0,qe=0}Be!==null?(Ge=Be.x,ot=Be.y,pn=Be.z):(Ge=0,ot=0,pn=0);let en=ae.convert(de.format),Ft=ae.convert(de.type),fn;de.isData3DTexture?(ne.setTexture3D(de,0),fn=I.TEXTURE_3D):de.isDataArrayTexture||de.isCompressedArrayTexture?(ne.setTexture2DArray(de,0),fn=I.TEXTURE_2D_ARRAY):(ne.setTexture2D(de,0),fn=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,de.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,de.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,de.unpackAlignment);let an=I.getParameter(I.UNPACK_ROW_LENGTH),Lt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),bt=I.getParameter(I.UNPACK_SKIP_PIXELS),$n=I.getParameter(I.UNPACK_SKIP_ROWS),pr=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,wn.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,wn.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,$e),I.pixelStorei(I.UNPACK_SKIP_ROWS,wt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,qe);let Cn=B.isDataArrayTexture||B.isData3DTexture,ui=de.isDataArrayTexture||de.isData3DTexture;if(B.isDepthTexture){let Yn=J.get(B),tn=J.get(de),di=J.get(Yn.__renderTarget),ia=J.get(tn.__renderTarget);z.bindFramebuffer(I.READ_FRAMEBUFFER,di.__webglFramebuffer),z.bindFramebuffer(I.DRAW_FRAMEBUFFER,ia.__webglFramebuffer);for(let pi=0;pi<Xe;pi++)Cn&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,J.get(B).__webglTexture,ve,qe+pi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,J.get(de).__webglTexture,ze,pn+pi)),I.blitFramebuffer($e,wt,rt,Fe,Ge,ot,rt,Fe,I.DEPTH_BUFFER_BIT,I.NEAREST);z.bindFramebuffer(I.READ_FRAMEBUFFER,null),z.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(ve!==0||B.isRenderTargetTexture||J.has(B)){let Yn=J.get(B),tn=J.get(de);z.bindFramebuffer(I.READ_FRAMEBUFFER,ji),z.bindFramebuffer(I.DRAW_FRAMEBUFFER,vn);for(let di=0;di<Xe;di++)Cn?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Yn.__webglTexture,ve,qe+di):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Yn.__webglTexture,ve),ui?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,tn.__webglTexture,ze,pn+di):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,tn.__webglTexture,ze),ve!==0?I.blitFramebuffer($e,wt,rt,Fe,Ge,ot,rt,Fe,I.COLOR_BUFFER_BIT,I.NEAREST):ui?I.copyTexSubImage3D(fn,ze,Ge,ot,pn+di,$e,wt,rt,Fe):I.copyTexSubImage2D(fn,ze,Ge,ot,$e,wt,rt,Fe);z.bindFramebuffer(I.READ_FRAMEBUFFER,null),z.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ui?B.isDataTexture||B.isData3DTexture?I.texSubImage3D(fn,ze,Ge,ot,pn,rt,Fe,Xe,en,Ft,wn.data):de.isCompressedArrayTexture?I.compressedTexSubImage3D(fn,ze,Ge,ot,pn,rt,Fe,Xe,en,wn.data):I.texSubImage3D(fn,ze,Ge,ot,pn,rt,Fe,Xe,en,Ft,wn):B.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ze,Ge,ot,rt,Fe,en,Ft,wn.data):B.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ze,Ge,ot,wn.width,wn.height,en,wn.data):I.texSubImage2D(I.TEXTURE_2D,ze,Ge,ot,rt,Fe,en,Ft,wn);I.pixelStorei(I.UNPACK_ROW_LENGTH,an),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Lt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,bt),I.pixelStorei(I.UNPACK_SKIP_ROWS,$n),I.pixelStorei(I.UNPACK_SKIP_IMAGES,pr),ze===0&&de.generateMipmaps&&I.generateMipmap(fn),z.unbindTexture()},this.initRenderTarget=function(B){J.get(B).__webglFramebuffer===void 0&&ne.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?ne.setTextureCube(B,0):B.isData3DTexture?ne.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?ne.setTexture2DArray(B,0):ne.setTexture2D(B,0),z.unbindTexture()},this.resetState=function(){w=0,P=0,D=null,z.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(e),t.unpackColorSpace=jt._getUnpackColorSpace()}};var Op=[["Mystery","#8734b6","#20122f","#e6c6ff","?"],["\u0422\u0440\u0430\u043A\u0442\u043E\u0440\u0438\u0441\u0442","#197142","#092b20","#ffce45","\u2699"],["\u0411\u043E\u0435\u0432\u043E\u0439 \u041A\u0430\u0441\u0430\u0440\u044C","#175897","#152339","#b9e8ff","1000"],["Magic","#008986","#072f42","#fbe197","\u2726"],["\u041D\u043E\u043A\u0430\u0443\u0442","#bd2333","#311419","#f2ca78","KO"],["\u0424\u0430\u0441\u0442-\u0442\u0440\u0435\u043A","#ea6715","#20222b","#ffdd8a","21"],["\u0411\u043E\u0435\u0432\u043E\u0439 \u041F\u044F\u0442\u0430\u043A","#bc681d","#4b160e","#ffdd74","5000"],["Royal","#7f2341","#151823","#f4e9cb","\u265B"]].map(([r,e,t,n,i],s)=>({name:r,color:e,base:t,trim:n,mark:i,id:"aces-"+s,i:s}));function Fp(r,e){const isV=Number.isInteger(e.villaKit.vehicle)&&e.villaKit.vehicle>=0&&e.villaKit.vehicle<7&&e.villaKit.edition===e.villaKit.vehicle;
function seriesV(){
 const gold=t===6, trim=s([0xdec4ff,0xf5bd54,0xb5cfff,0xafffff,0xe5b68f,0xf8f8ff,0xffdb8a][t],.72,.21)
 const stitch=new dn({color:[0xcf86ff,0xffca52,0x6ab5ff,0x64ffef,0xff514a,0xff8c32,0xffdc79][t]})
 const leather=s([0x562074,0x995723,0x16467e,0x017779,0x951d32,0xd64408,0xffe6c6][t],.08,.46)
 const carbon=s(0x131720,.35,.32),piano=s(0x090d14,.47,.16)
 const belt=[1.04,1.42,1.21,1.06,1.6,1.09,1.04][t],seat=L?-.85:q?-.63:C?-.28:-.44
 Object.assign(h,{transparent:true,opacity:.27,depthWrite:false})
 i.userData.seriesV={seat,belt,roof:i.children.filter(mesh=>{
 if(!mesh.geometry)return false
 mesh.geometry.computeBoundingBox();mesh.updateMatrix()
 const box=mesh.geometry.boundingBox.clone().applyMatrix4(mesh.matrix)
 return box.max.y>belt+(L?1.32:.29)&&box.min.x<.6&&box.max.x>seat-.36&&box.max.z>-.95&&box.min.z<.95
})}
 a.color.set([0x6825a5,0x007049,0x15499d,0x008891,0xad1224,0xff5808,0xd69b33][t])
 const hoop=(mat,radius,gauge,X,Y,Z,parent=i)=>x(new Bt(radius,gauge,8,48),mat,X,Y,Z,1,1,1,parent)
 for(const side of [-1,1]){
  const z=side*(C?1.26:1.18),base=C?.62:X?.4:.29
  if(L){
   D(carbon,.067,[[.15,1.05,.8*side],[.12,2.77,.76*side],[-.12,3,.74*side],[-1.28,3,.74*side]])
   M(trim,.23,2.24,side*.73,.08,.51,.23)
   for(let j=0;j<5;j++)M(piano,.75+j*.24,1.3,side*.78,.105,.31,.06).rotation.z=-.33
   M(carbon,2.98,.65,.76*side,.36,.33,.23)
   D(trim,.064,[[3.12,.64,.78*side],[3.14,1.1,.69*side],[3.09,1.16,0]])
   M(stitch,-.09,3.124,.35*side,.16,.065,.63)
  }else if(q){
   for(let j=0;j<3;j++)M(j===1?a:carbon,2.91-j*.21,.245+j*.105,.875*side,.3,.052,1.14).rotation.z=-.14
   M(trim,-2.62,1.83,side*.64,.49,.055,1.31).rotation.z=.13
   D(stitch,.016,[[2.96,.28,1.46*side],[2.65,.43,1.46*side],[2.19,.6,1.46*side]])
   M(carbon,-.35,.32,side*.89,2.52,.066,.57)
  }else{
   const rear=C?.51:1.26
   P(carbon,[[-rear,.066,base,base+.24],[0,.105,base-.06,base+.049],[1.24,.088,base-.038,base+.16]],.46,12).position.z=z
   D(trim,.018,[[-rear,base+.23,z*1.04],[0,base+.038,z*1.08],[1.22,base+.148,z*1.055]])
   P(carbon,[[2.41,.2,base,base+.092],[2.93,.26,base-.039,base+.068],[3.23,.16,base-.066,base+.006]],.52,10).position.z=.91*side
   D(X?m:trim,.024,[[2.52,base+.083,1.12*side],[3.16,base+.02,1.09*side],[3.24,base-.02,0]])
   for(let j=0;j<3;j++)M(carbon,-2.91,base+.04,side*(.18+j*.205),.57,.21,.036).rotation.z=.18
   if(C){
    D(carbon,.085,[[-2.81,1.78,side*.9],[-1.24,2.37,side*.88],[-.96,2.31,side*.87],[-.96,1.68,side*.88]])
    M(carbon,3.23,1.09,side*.66,.14,.83,.11)
    M(trim,3.23,1.39,side*.35,.105,.084,.7)
    for(let j=0;j<3;j++)U(d,-.94,2.44,side*(.115+j*.23),.09,.088,.092)
   }else if(X){
    for(const axle of [-1.76,1.76]){
     const pod=new ke;pod.position.set(axle,.42,1.214*side);pod.rotation.x=-side*.52;i.add(pod)
     w(piano,0,0,0,.382,.18,pod)
     hoop(trim,.376,.042,0,0,.08*side,pod);hoop(m,.301,.02,0,0,.12*side,pod)
     for(let j=0;j<12;j++){const b=j*Math.PI/6;M(trim,.19*Math.sin(b),.19*Math.cos(b),.111*side,.055,.204,.039,pod).rotation.z=.4-b}
     w(m,0,0,.14*side,.083,.045,pod)
    }
   }else{
    for(let j=0;j<(oe?4:2);j++)M(oe?carbon:trim,2.79-j*.089,base+.172+j*.077,side*1.056,.38,.032,.205).rotation.z=-.32
    M(gold?trim:carbon,-2.8,1.49,side*1.187,.51,oe?.37:.2,.053).rotation.z=.21
    if(t===0)D(trim,.027,[[-2.73,1.36,side*.97],[-1.78,1.34,side*.91],[-1.09,1.58,side*.68]])
    if(gold)for(let j=0;j<3;j++)M(trim,-.97+j*.132,.757,side*1.213,.047,.263,.034).rotation.z=-.48
   }
  }
 }
 if(!L&&!q){
  M(carbon,seat+.21,belt+.042,0,1.35,.065,1.586)
  for(const side of [-1,1]){
   M(piano,seat+.23,belt+.085,.779*side,1.34,.138,.093)
   D(trim,.012,[[seat-.4,belt+.152,.778*side],[seat+.21,belt+.154,.778*side],[seat+.86,belt+.162,.778*side]])
   M(leather,seat+.15,belt+.127,.719*side,.59,.041,.086)
   M(trim,seat+.29,belt+.157,.719*side,.13,.021,.036)
  }
 }
 // Bucket seats with bolsters, piping, headrests and harnesses.
 for(const z of L||q?[0]:[-.405,.405]){
  const height=L?.94:C?.68:q?.38:.423,back=seat-.16
  U(carbon,seat,belt,z,.35,.109,.274)
  U(leather,seat+.036,belt+.081,z,.285,.092,.225)
  U(leather,back,belt+height*.43,z,.112,height*.61,.23).rotation.z=.18
  for(let j=-2;j<=2;j++){
   const k=j*.03
   D(gold?trim:carbon,.005,[[seat+.048,belt+.169,z+k],[seat+.14,belt+.165,z+k],[seat+.232,belt+.148,z+k]])
  }
  U(leather,back-.045,belt+height*.89,z,.109,height*.212,.164)
  for(const side of [-1,1]){
   U(carbon,back+.063,belt+height*.39,z+.198*side,.14,height*.49,.067).rotation.z=.22
   D(trim,.009,[[seat+.17,belt+.099,z+.196*side],[back+.174,belt+.159,z+.199*side],[back+.062,belt+height*.81,z+.192*side]])
   D(q?stitch:piano,.024,[[back,belt+height*.9,z+.101*side],[back+.117,belt+height*.58,z+.104*side],[seat+.07,belt+.124,z+.055*side]])
  }
 }
 const dash=seat+(L?.95:q?.73:.89),wheelZ=L||q?0:-.405
 M(carbon,dash,belt+.075,0,.245,.173,L?1.25:q?.64:1.56)
 M(trim,dash-.128,belt+.08,0,.017,.024,q?.61:L?1.18:1.42)
 M(piano,dash-.142,belt+.171,wheelZ,.055,.167,.41)
 for(let j=0;j<5;j++)M(j<4?stitch:p,dash-.173,belt+.16,wheelZ-.032+j*.016,.012,.024+j*.006,.011)
 const helm=new ke;helm.position.set(dash-.311,belt+.18,wheelZ);helm.rotation.y=Math.PI/2;i.add(helm)
 hoop(carbon,.138,.022,0,0,0,helm);hoop(trim,.122,.006,0,0,.008,helm)
 M(trim,0,0,0,.26,.039,.037,helm);M(carbon,0,-.068,0,.039,.13,.039,helm);w(stitch,0,0,-.018,.034,.023,helm)
 D(carbon,.052,[[dash-.31,belt+.18,wheelZ],[dash,belt+.1,wheelZ]])
 for(const side of [-1,1]){
  const dial=hoop(trim,.058,.009,dash-.179,belt+.18,wheelZ+side*.111)
  dial.rotation.y=Math.PI/2
  M(stitch,dash-.19,belt+.193,wheelZ+side*.111,.012,.057,.009).rotation.x=.64*side
 }
 if(!q&&!L){
  M(carbon,seat+.413,belt+.049,0,.84,.126,.218)
  for(let j=0;j<4;j++)M(j===3?stitch:trim,seat+.576+j*.048,belt+.118,0,.027,.02,.102)
  for(let j=0;j<9;j++)M(piano,dash-.134,belt+.122,.322+j*.043,.026,.046,.017)
  M(piano,dash-.188,belt+.161,0,.039,.209,.31)
  for(let j=0;j<3;j++)M(j?trim:stitch,dash-.21,belt+.21-j*.046,.032,.008,.013,.193)
  U(trim,seat+.43,belt+.15,0,.05,.083,.048)
 }
}
let t=e.villaKit.vehicle,n=Op[t],i=new ke;i.name="TA / "+n.name,r.add(i);let s=(Z,re=.48,Le=.29)=>new Tt({color:Z,metalness:re,roughness:Le}),a=s(e.villaKit.paint===t?(["#deac6a","#d2a84a","#edc678","#f1ce95","#d99054","#f4b538","#ffcc40"][t]||"#d8a34d"):t===6?"#b6802d":t===7?"#111b2b":["#48237a","#145340","#14395f","#006c76","#8d101e","#ef560e"][t]),o=s(n.trim,.74,.19),c=s(n.base),l=s("#16191e",.04,.8),h=s("#172839",.52,.13),u=s("#bbc8cf",.76,.24),d=new dn({color:"#fff6c0"}),p=new dn({color:"#ff392c"}),v=s("#0c1016",.27,.38),g=s("#565963",.5,.4),f=s("#ceb384",.78,.22),m=new dn({color:"#64ffe7"});Object.assign(a,{metalness:.61,roughness:.21}),h.color.set("#0d1b2b"),h.roughness=.105;let y=new et,_=new tt(1,1,1,32);function x(Z,re,Le,Ie,_e,be=1,xe=1,me=1,Y=i){let ue=new Qe(Z,re);return ue.scale.set(be,xe,me),ue.position.set(Le,Ie,_e),ue.castShadow=ue.receiveShadow=!0,Y.add(ue),ue}function M(...Z){return x(y,...Z)}function w(Z,re,Le,Ie,_e,be,xe){let me=x(_,Z,re,Le,Ie,_e,be,_e,xe);return me.rotation.x=Math.PI/2,me}function P(Z,re,Le=.46,Ie=42){let _e=[1,2,3].map(R=>new At(re.map(S=>new E(S[0],S[R],0)),!1,"catmullrom",.42)),be=[],xe=[],me=32,Y=R=>Math.sign(R)*Math.abs(R)**Le;for(let R=0;R<=Ie;R++){let[S,H,G]=_e.map(b=>b.getPoint(R/Ie));for(let b=0;b<me;b++){let N=2*Math.PI*b/me,k=Y(Math.sin(N)),z=Y(Math.cos(N)),le=R*me+b,J=R*me+(b+1)%me;be.push(S.x,(G.y+H.y+(G.y-H.y)*k)/2,S.y*z*(1-.05*k)),R&&xe.push(le-me,le,J,J,J-me,le-me)}}for(let R of[0,Ie*me]){let S=be.length/3;be.push(...be.slice(3*R,3*(R+me)));for(let H=1;H<me-1;H++)xe.push(S,S+(R?H+1:H),S+(R?H:H+1))}let ue=new ct;return ue.setAttribute("position",new Ne(be,3)),ue.setIndex(xe),ue.computeVertexNormals(),x(ue,Z,0,0,0)}function D(Z,re,Le,Ie=i){let _e=new At(Le.map(be=>new E(...be)));return x(new It(_e,Math.max(8,Le.length*3),re,6,!1),Z,0,0,0,1,1,1,Ie)}function U(Z,re,Le,Ie,_e,be,xe,me=i){return x(new Ut(1,20,12),Z,re,Le,Ie,_e,be,xe,me)}function O(Z,re,Le,Ie){let _e=new ke;_e.userData.groundWheel=!0,_e.position.set(Z,Le,re),i.add(_e);let be=Math.sign(re),xe=be*Ie/2,me=Le*(L||C?.61:q?.64:.76);w(l,0,0,0,Le*.98,Ie*.84,_e);let Y=(R,S,H,G)=>x(new Bt(S,H,8,40),R,0,0,G,1,1,1,_e);Y(l,Le*.87,Le*.128,xe*.69),w(l,0,0,xe*.92,Le*.883,.045,_e),w(u,0,0,xe*.99,me,.026,_e),w(v,0,0,xe*1.04,me*.94,.028,_e),w(g,0,0,xe*1.12,me*.72,.012,_e),Y(u,me*.96,.016,xe*1.16),Y(l,me*.57,.013,xe*1.16);if(isV){
 const face=xe*1.22,n=[5,8,6,12,10,7,15][t],metal=s([0xc6a6ff,0xe9b556,0xc0d8ef,0xcbffff,0xe29960,0xe0e5ea,0xffd376][t],.72,.19)
 Y(metal,me*.89,.012,face);Y(o,me*.75,.009,face*.943)
 for(let j=0;j<n;j++){
  const b=2*Math.PI*j/n
  for(const k of t===0||oe||q?[-1,1]:[1]){
   const off=(t===0||oe||q)?.086*k:0
   M(metal,Math.sin(b+off)*me*.567,Math.cos(b+off)*me*.567,face,me*(L?.18:t===6?.065:.092),me*.727,.032,_e).rotation.z=-b-2*off+(C?.24:t===6?.105:0)
  }
  if(C||L)w(u,Math.sin(b)*me*.838,Math.cos(b)*me*.838,face+be*.018,.017,.024,_e)
 }
 w(v,0,0,face,me*.268,.068,_e);w(metal,0,0,face+.043*be,me*.16,.033,_e)
 for(let j=0;j<5;j++)w(u,Math.sin(j*1.2566)*me*.206,Math.cos(j*1.2566)*me*.206,face+.036*be,.012,.02,_e)
 M(p,-me*.51,0,xe*1.118,me*.18,me*.48,.02,_e)
}else{let ue=$?18:L?8:oe?5:9;for(let R=0;R<ue;R++){let S=R*2*Math.PI/ue,H=M($||t===6||L?o:u,Math.sin(S)*me*.56,Math.cos(S)*me*.56,xe*1.22,me*(oe?.26:.105),me*.8,.042,_e);H.rotation.z=-S+.14}w(v,0,0,xe*1.29,me*.29,.06,_e),w(o,0,0,xe*1.43,me*.16,.02,_e) }if(L||C)for(let R=0;R<28;R++){let S=R*Math.PI/14;M(l,Le*.974*Math.sin(S),Le*.974*Math.cos(S),0,Le*.14,.095,Ie*1.03,_e).rotation.z=-S}}let C=t===4,L=t===1,q=t===5,X=t===3,$=t===7,oe=t===2,K=C?1.54:L?1.44:$||oe?1.22:.97;if(L){M(c,0,.74,0,5.2,.43,1.52),P(a,[[.3,.76,.82,2],[2.25,.78,.85,1.94],[2.65,.66,.92,1.74]]),M(l,2.67,1.36,0,.07,.74,1.13);for(let Z=-5;Z<=5;Z++)M(u,2.72,1.36,Z*.09,.03,.64,.029);for(let Z=-3;Z<=3;Z++)M(Z%2?a:o,2.85,.71,Z*.18,.55,.49,.16);M(l,-.8,1.25,0,.9,.16,.9),M(l,-1.2,1.65,0,.16,.86,.92),P(a,[[-1.53,.81,3.04,3.11],[-1,.94,3.04,3.185],[.15,.85,3.05,3.13]],.55,10),M(a,-1.26,3.04,0,.18,.22,1.66);for(let Z=-2;Z<=2;Z++)M(d,-1.14,3.04,Z*.285,.12,.17,.22);for(let Z of[-1,1]){O(-1.48,Z*1.16,1.08,.61),O(1.75,Z*1.02,.67,.43),P(a,[[-2.43,.34,1.95,2.02],[-1.48,.411,2.231,2.313],[-.53,.357,1.95,2.023]],.43,18).position.z=Z*1.16,D(o,.018,[[-2.36,2.037,Z*1.51],[-1.48,2.29,Z*1.563],[-.613,2.049,Z*1.51]]),M(c,-1.26,2.1,Z*.72,.14,1.9,.14),x(_,u,1.25,2.34,Z*.62,.08,1.19,.08),D(o,.03,[[.41,1.91,Z*.7],[1.73,1.89,Z*.72],[2.48,1.706,Z*.699]]),M(o,1.4,1.53,Z*.78,1.87,.09,.04),U(v,2.684,1.535,Z*.45,.127,.144,.146),U(d,2.762,1.535,Z*.45,.067,.095,.095),x(_,v,1.25,2.941,Z*.62,.064,.023,.064);for(let re=0;re<3;re++)M(u,-.06,.94-re*.19,Z*(.77+re*.13),.44,.05,.27)}}else if(q){let Z=q?.54:1.13;if(P(a,[[-3,Z*.84,.48,K],[-2.2,Z,.34,K+.13],[-.65,Z,.34,K],[1.3,Z,.34,K+.05],[2.24,Z,.35,K],[3,q?.23:Z*.85,.37,q?.6:K-.14]]),q){M(l,-.66,isV?.984:1.13,0,1.17,.23,.69),P(a,[[-2.23,.136,1.04,1.19],[-1.57,.246,1,1.769],[-1.226,.183,1,1.78]],.56,14),U(v,-1.21,1.59,0,.1,.132,.157),M(c,2.69,.32,0,.76,.15,3.01),M(c,-2.62,1.56,0,.68,.16,2.6);for(let re of[-1,1]){M(o,-2.64,1.5,re*1.27,.8,.41,.09),M(l,-2.64,1.17,re*.38,.12,.8,.1),P(a,[[-1.28,.12,.43,.57],[-.61,.302,.35,.76],[.54,.35,.32,.94],[.82,.262,.44,.91]],.55,14).position.z=.747*re;for(let Le of[-1.88,1.86])M(u,Le,.49,re*.82,.095,.09,1)}for(let re of[-1,1])D(v,.054,[[.021,1.07,0],[-.14,1.48,.324*re],[-.65,1.484,.49*re],[-1.158,1.406,.412*re]]),D(o,.024,[[2.84,.624,.09*re],[1.295,1.074,.146*re],[.43,1.04,.27*re]]),U(v,.817,.764,.72*re,.166,.212,.226),M(v,2.55,.486,re*1.435,.962,.405,.06)}for(let re of[-1,1]){if(!X)for(let Le of C?[-2.13,-.65,1.96]:[-1.88,1.86])O(Le,re*(q?1.27:1.12),C?.74:q?.52:.55,C?.52:.39);M(d,3.03,q?.49:K-.27,re*(q?.14:.72),.07,.1,q?.16:.46)}}else{let Z=t===0||t===6,re=$?1.27:C?1.6:oe?1.21:X?1.06:1.04,Le=C?2.02:1.91,Ie=C?-2.07:-1.9,_e=C?1.23:1.16,be=C?.674:Z?.505:.534,xe=$||C?re-.03:oe?1.02:X?.84:.74,me=C?re:$?1.16:Z?1.08:1.12,Y=C?.67:X?.4:.32;P(a,[[-3.04,_e*.78,Y+.19,me-.16],[-2.92,_e*.93,Y+.08,me],[-2.52,_e*.996,Y,me+.04],[Ie,_e*1.025,Y,re+.15],[-1.28,_e*.975,Y,re+.085],[-.35,_e*.962,Y,re],[.84,_e*.966,Y,re+.015],[Le,_e*1.015,Y,re+.12],[2.43,_e*.985,Y+.02,xe+.224],[2.93,_e*.88,Y+.06,xe],[3.04,_e*.76,Y+.13,xe-.072]],.49),P(v,[[-3.06,.94,Y-.023,Y+.18],[-2.78,1.08,Y-.04,Y+.105],[0,1.105,Y-.048,Y+.05],[2.74,1.07,Y-.052,Y+.12],[3.09,.85,Y-.05,Y+.11]],.37,18);let ue=C?2.45:$?1.994:oe?1.85:X?1.72:1.625,R=C?-.88:$?-2.19:Z?-2.47:-2.06,S=C?-.68:$?-1.35:-1.02,H=C?.41:$?.04:.09,G=C?1.13:$?1.05:1.49;if(P(h,[[R,.82,re-.15,re+.064],[S-.055,.83,re-.12,ue-.058],[S+.32,.864,re-.09,ue],[H,.858,re-.08,ue-.022],[G-.19,.944,re-.09,re+.144],[G,.923,re-.08,re+.02]],.63,32),P($?f:a,[[S-.19,.54,ue-.105,ue-.063],[S+.09,.736,ue-.046,ue+.052],[H-.24,.724,ue-.043,ue+.058],[H+.17,.607,ue-.092,ue-.021]],.69,16),Z||oe)for(let b of[-1,1])P(a,[[1.27,.13,re-.18,re+.04],[1.68,.22,re-.1,re+.132],[1.952,.231,re-.084,re+.141],[2.352,.204,xe-.07,xe+.265],[2.67,.135,xe-.057,xe+.092]],.75,16).position.z=b*.988;if(C){M(v,-1.88,re+.11,0,1.92,.1,1.87);for(let b=-4;b<=4;b++)M(c,-1.9,re+.17,b*.2,1.72,.035,.075)}for(let b of[-1,1]){let N=[[R,re+.05,.875*b],[S,ue-.069,.732*b],[S+.44,ue-.027,.714*b],[H,ue-.054,.715*b],[G,re+.037,.946*b]];D(a,.047,N),D($?f:v,.019,N.map(([le,J,ne])=>[le,J-.025,ne+b*.038])),D(v,.04,[[S+.42,re,.899*b],[S+.43,ue-.086,.78*b]]),D(u,.016,[[R,re+.043,.912*b],[-.23,re,.984*b],[G,re+.033,.969*b]]),D(v,.025,[[.75,re+.034,.94*b],[.74,re+.134,1.13*b]]),U(a,.747,re+.153,1.205*b,.155,.069,.154),U(h,.65,re+.15,1.21*b,.072,.054,.124);let k=_e*b;if(D(u,.018,[[-.99,re-.13,k],[-.8,re-.13,k]]),D($?f:c,.024,[[-1.38,Y+.117,k*1.025],[-.19,Y+.084,k],[1.22,Y+.136,k*1.02]]),(Z||X)&&(U(v,-.97,.715,b*1.131,.338,.193,.085).rotation.z=.47,D(a,.035,[[-1.27,.568,1.2*b],[-.91,.612,1.198*b],[-.42,.896,1.122*b]])),!X)for(let le of C?[Ie,-.61,Le]:[Ie,Le]){let J=b*(_e+.021);O(le,J,be,C?.445:.396);let ne=Array.from({length:15},(Oe,We)=>{let De=-.22+We*(Math.PI+.44)/14;return[le+Math.cos(De)*(be+.048),be+Math.sin(De)*(be+.048),J]});D(v,.065,ne),D(C?v:a,.052,ne.map(([Oe,We,De])=>[Oe,We+.034,De+.051*b]))}if(X){for(let le of[-1.76,1.76])U(v,le,.39,.795*b,.695,.23,.55),x(new Bt(.478,.039,8,36),m,le,.19,b*.808).rotation.x=Math.PI/2;D(m,.023,[[-2.715,.51,1.045*b],[0,.417,1.115*b],[2.61,.513,1.077*b]])}let z=[[3.026,xe-.179,.542*b],[3.016,xe-.153,.795*b],[2.87,xe-.11,.978*b],[2.652,xe+.022,1.016*b]];D(v,.079,z),D(X?m:d,.024,z.map(([le,J,ne])=>[le+.071,J+.047,ne+.05*b])),($||oe||C)&&D(d,.015,z.map(([le,J,ne])=>[le+.079,J-.012,ne+.058*b])),D(v,.076,[[-3.044,me-.236,.121*b],[-3.024,me-.215,.808*b],[-2.815,me-.177,1.081*b]]),D(p,.033,[[-3.118,me-.22,.12*b],[-3.09,me-.198,.826*b],[-2.83,me-.137,1.142*b]]),X||(U(u,-3.065,Y+.074,b*.67,.109,.089,.147),U(l,-3.106,Y+.074,b*.67,.084,.071,.122)),D($?f:c,.014,[[1.27,re+.074,.63*b],[1.941,re+.128,.693*b],[2.44,xe+.165,.61*b],[2.89,xe+.023,.46*b]])}if(C||$){let b=(xe-Y)*.9;M($?f:u,3.051,Y+b*.55,0,.097,b,1.075),M(v,3.108,Y+b*.55,0,.04,b-.074,.99);for(let N=-7;N<=7;N++)M($?f:u,3.141,Y+b*.55,N*.064,.032,b-.095,.023);$&&(U(f,2.943,xe+.048,0,.05,.106,.022),U(f,2.934,xe+.105,0,.112,.032,.03))}else{let b=xe-Y;U(v,3.04,Y+b*.42,0,.111,b*.295,.692),D(u,.015,[[3.074,Y+.086,-.72],[3.135,Y+.038,0],[3.074,Y+.086,.72]]),oe&&P(v,[[1.445,.282,re+.013,re+.084],[1.95,.408,re+.076,re+.243],[2.21,.372,re+.082,re+.241]],.43,10)}if(Z||oe){for(let b of[-1,1])M(v,-2.678,me+.145,b*.68,.096,.27,.046);P(t===0?a:v,[[-2.989,1.224,me+.29,me+.324],[-2.815,1.235,me+.25,me+.303],[-2.621,1.173,me+.239,me+.255]],.62,8)}}if(L||q)for(let Z of[-1,1])M(p,-3.02,L?.91:K-.18,Z*.66,.07,.11,.44);if(isV)seriesV();return L&&M(c,-2.74,.94,0,.58,.23,1.84),{car:i,update(){},measureClearance(){return 0}}}function Bh(r,e){if(e===dh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Js||e===Xa){let t=r.getIndex();if(t===null){let a=[],o=r.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===Js)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var Ur=class extends ki{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Hh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new iu(t)})}load(e,t,n,i){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=ur.extractUrlBase(e);a=ur.resolveURL(l,this.path)}else a=ur.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Ws(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,a={},o={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Hp){try{a[Wt.KHR_BINARY_GLTF]=new ru(e)}catch(u){i&&i(u);return}s=JSON.parse(a[Wt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new uu(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case Wt.KHR_MATERIALS_UNLIT:a[u]=new kh;break;case Wt.KHR_DRACO_MESH_COMPRESSION:a[u]=new su(s,this.dracoLoader);break;case Wt.KHR_TEXTURE_TRANSFORM:a[u]=new au;break;case Wt.KHR_MESH_QUANTIZATION:a[u]=new ou;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function B0(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var Wt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Gh=class{constructor(e){this.parser=e,this.name=Wt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,h=new Je(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],zn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Xn(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ns(h),l.distance=u;break;case"spot":l=new ts(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Xi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},kh=class{constructor(){this.name=Wt.KHR_MATERIALS_UNLIT}getMaterialType(){return dn}extendParams(e,t,n){let i=[];e.color=new Je(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],zn),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,_t))}return Promise.all(i)}},Vh=class{constructor(e){this.parser=e,this.name=Wt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Hh=class{constructor(e){this.parser=e,this.name=Wt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ce(o,o)}return Promise.all(s)}},Wh=class{constructor(e){this.parser=e,this.name=Wt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Xh=class{constructor(e){this.parser=e,this.name=Wt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},jh=class{constructor(e){this.parser=e,this.name=Wt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Je(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],zn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,_t)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},qh=class{constructor(e){this.parser=e,this.name=Wt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},Yh=class{constructor(e){this.parser=e,this.name=Wt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Je().setRGB(o[0],o[1],o[2],zn),Promise.all(s)}},Zh=class{constructor(e){this.parser=e,this.name=Wt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Kh=class{constructor(e){this.parser=e,this.name=Wt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Je().setRGB(o[0],o[1],o[2],zn),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,_t)),Promise.all(s)}},Jh=class{constructor(e){this.parser=e,this.name=Wt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},$h=class{constructor(e){this.parser=e,this.name=Wt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},Qh=class{constructor(e){this.parser=e,this.name=Wt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},eu=class{constructor(e){this.parser=e,this.name=Wt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},tu=class{constructor(e){this.parser=e,this.name=Wt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},nu=class{constructor(e){this.name=Wt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(p),h,u,d,i.mode,i.filter),p})})}else return null}},iu=class{constructor(e){this.name=Wt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Mi.TRIANGLES&&l.mode!==Mi.TRIANGLE_STRIP&&l.mode!==Mi.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,p=[];for(let v of u){let g=new ut,f=new E,m=new Dn,y=new E(1,1,1),_=new Zr(v.geometry,v.material,d);for(let x=0;x<d;x++)c.TRANSLATION&&f.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,x),c.SCALE&&y.fromBufferAttribute(c.SCALE,x),_.setMatrixAt(x,g.compose(f,m,y));for(let x in c)if(x==="_COLOR_0"){let M=c[x];_.instanceColor=new br(M.array,M.itemSize,M.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&v.geometry.setAttribute(x,c[x]);_n.prototype.copy.call(_,v),this.parser.assignFinalMaterial(_),p.push(_)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},Hp="glTF",Ya=12,zp={JSON:1313821514,BIN:5130562},ru=class{constructor(e){this.name=Wt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ya),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Hp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Ya,s=new DataView(e,Ya),a=0;for(;a<i;){let o=s.getUint32(a,!0);a+=4;let c=s.getUint32(a,!0);if(a+=4,c===zp.JSON){let l=new Uint8Array(e,Ya+a,o);this.content=n.decode(l)}else if(c===zp.BIN){let l=Ya+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},su=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Wt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=cu[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=cu[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],p=na[d.componentType];l[u]=p.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(p){for(let v in p.attributes){let g=p.attributes[v],f=c[v];f!==void 0&&(g.normalized=f)}u(p)},o,l,zn,d)})})}},au=class{constructor(){this.name=Wt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},ou=class{constructor(){this.name=Wt.KHR_MESH_QUANTIZATION}},Al=class extends cr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,u=(n-t)/h,d=u*u,p=d*u,v=e*l,g=v-l,f=-2*p+3*d,m=p-d,y=1-f,_=m-d+u;for(let x=0;x!==o;x++){let M=a[g+x+o],w=a[g+x+c]*h,P=a[v+x+o],D=a[v+x]*h;s[x]=y*M+_*w+f*P+m*D}return s}},O0=new Dn,lu=class extends Al{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return O0.fromArray(s).normalize().toArray(s),s}},Mi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},na={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Gp={9728:oi,9729:Fn,9984:pl,9985:Ys,9986:rs,9987:ri},kp={33071:Mr,33648:Ps,10497:bn},Oh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},cu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Nr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},F0={CUBICSPLINE:void 0,LINEAR:Hr,STEP:Vr},Fh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function z0(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Tt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ir})),r.DefaultMaterial}function us(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Xi(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function G0(r,e,t){let n=!1,i=!1,s=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function k0(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function V0(r){let e,t=r.extensions&&r.extensions[Wt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+zh(t.attributes):e=r.indices+":"+zh(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+zh(r.targets[n]);return e}function zh(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function hu(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function H0(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var W0=new ut,uu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new B0,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new Rr(this.options.manager):this.textureLoader=new Fa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ws(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return us(s,o,i),Xi(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())s(h,o.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Wt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(ur.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Oh[i.type],o=na[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new xn(l,a,c))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],c=Oh[i.type],l=na[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,v=i.normalized===!0,g,f;if(p&&p!==u){let m=Math.floor(d/p),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,_=t.cache.get(y);_||(g=new l(o,m*p,i.count*p/h),_=new Os(g,p/h),t.cache.add(y,_)),f=new Fs(_,c,d%p/h,v)}else o===null?g=new l(i.count*c):g=new l(o,d,i.count*c),f=new xn(g,c,v);if(i.sparse!==void 0){let m=Oh.SCALAR,y=na[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,M=new y(a[1],_,i.sparse.count*m),w=new l(a[2],x,i.sparse.count*c);o!==null&&(f=new xn(f.array.slice(),f.itemSize,f.normalized)),f.normalized=!1;for(let P=0,D=M.length;P<D;P++){let U=M[P];if(f.setX(U,w[P*c]),c>=2&&f.setY(U,w[P*c+1]),c>=3&&f.setZ(U,w[P*c+2]),c>=4&&f.setW(U,w[P*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}f.normalized=v}return f})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let i=this,s=this.json,a=s.textures[e],o=s.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(s.samplers||{})[a.sampler]||{};return h.magFilter=Gp[d.magFilter]||Fn,h.minFilter=Gp[d.minFilter]||ri,h.wrapS=kp[d.wrapS]||bn,h.wrapT=kp[d.wrapT]||bn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==oi&&h.minFilter!==Fn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,p){let v=d;t.isImageBitmapLoader===!0&&(v=function(g){let f=new Ln(g);f.needsUpdate=!0,d(f)}),t.load(ur.resolveURL(u,s.path),v,void 0,p)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),Xi(u,a),u.userData.mimeType=a.mimeType||H0(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[Wt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Wt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=s.associations.get(a);a=s.extensions[Wt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new zs,Jn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new wr,Jn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),s&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Tt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],a,o={},c=s.extensions||{},l=[];if(c[Wt.KHR_MATERIALS_UNLIT]){let u=i[Wt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new Je(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],zn),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,_t)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Ht);let h=s.alphaMode||Fh.OPAQUE;if(h===Fh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Fh.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==dn&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Ce(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==dn&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==dn){let u=s.emissiveFactor;o.emissive=new Je().setRGB(u[0],u[1],u[2],zn)}return s.emissiveTexture!==void 0&&a!==dn&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,_t)),Promise.all(l).then(function(){let u=new a(o);return s.name&&(u.name=s.name),Xi(u,s),t.associations.set(u,{materials:e}),s.extensions&&us(i,u,s),u})}createUniqueName(e){let t=un.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[Wt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Vp(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=V0(l),u=i[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[Wt.KHR_DRACO_MESH_COMPRESSION]?d=s(l):d=Vp(new ct,l,t),i[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?z0(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let p=0,v=h.length;p<v;p++){let g=h[p],f=a[p],m,y=l[p];if(f.mode===Mi.TRIANGLES||f.mode===Mi.TRIANGLE_STRIP||f.mode===Mi.TRIANGLE_FAN||f.mode===void 0)m=s.isSkinnedMesh===!0?new qr(g,y):new Qe(g,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),f.mode===Mi.TRIANGLE_STRIP?m.geometry=Bh(m.geometry,Xa):f.mode===Mi.TRIANGLE_FAN&&(m.geometry=Bh(m.geometry,Js));else if(f.mode===Mi.LINES)m=new Jr(g,y);else if(f.mode===Mi.LINE_STRIP)m=new Kr(g,y);else if(f.mode===Mi.LINE_LOOP)m=new ba(g,y);else if(f.mode===Mi.POINTS)m=new Sa(g,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+f.mode);Object.keys(m.geometry.morphAttributes).length>0&&k0(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),Xi(m,s),f.extensions&&us(i,m,f),t.assignFinalMaterial(m),u.push(m)}for(let p=0,v=u.length;p<v;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return s.extensions&&us(i,u[0],s),u[0];let d=new ke;s.extensions&&us(i,d,s),t.associations.set(d,{meshes:e});for(let p=0,v=u.length;p<v;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new on(mh.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new hr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Xi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new ut;s!==null&&d.fromArray(s.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Yr(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let p=i.channels[u],v=i.samplers[p.sampler],g=p.target,f=g.node,m=i.parameters!==void 0?i.parameters[v.input]:v.input,y=i.parameters!==void 0?i.parameters[v.output]:v.output;g.node!==void 0&&(a.push(this.getDependency("node",f)),o.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",y)),l.push(v),h.push(g))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],v=u[2],g=u[3],f=u[4],m=[];for(let _=0,x=d.length;_<x;_++){let M=d[_],w=p[_],P=v[_],D=g[_],U=f[_];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let O=n._createAnimationTracks(M,w,P,D,U);if(O)for(let C=0;C<O.length;C++)m.push(O[C])}let y=new Ba(s,void 0,m);return Xi(y,i),y})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,W0)});for(let p=0,v=u.length;p<v;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(s.isBone===!0?h=new Tr:l.length>1?h=new ke:l.length===1?h=l[0]:h=new _n,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(s.name&&(h.userData.name=s.name,h.name=a),Xi(h,s),s.extensions&&us(n,h,s),s.matrix!==void 0){let u=new ut;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new ke;n.name&&(s.name=i.createUniqueName(n.name)),Xi(s,n),n.extensions&&us(t,s,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)s.add(c[h]);let l=h=>{let u=new Map;for(let[d,p]of i.associations)(d instanceof Jn||d instanceof Ln)&&u.set(d,p);return h.traverse(d=>{let p=i.associations.get(d);p!=null&&u.set(d,p)}),u};return i.associations=l(s),s})}_createAnimationTracks(e,t,n,i,s){let a=[],o=e.name?e.name:e.uuid,c=[];Nr[s.path]===Nr.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(Nr[s.path]){case Nr.weights:l=Fi;break;case Nr.rotation:l=zi;break;case Nr.translation:case Nr.scale:l=Gi;break;default:n.itemSize===1?l=Fi:l=Gi;break}let h=i.interpolation!==void 0?F0[i.interpolation]:Hr,u=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let v=new l(c[d]+"."+Nr[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=hu(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof zi?lu:Al;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function X0(r,e,t){let n=e.attributes,i=new An;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new E(c[0],c[1],c[2]),new E(l[0],l[1],l[2])),o.normalized){let h=hu(na[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new E,c=new E;for(let l=0,h=s.length;l<h;l++){let u=s[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,v=d.max;if(p!==void 0&&v!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(v[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(v[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(v[2]))),d.normalized){let g=hu(na[d.componentType]);c.multiplyScalar(g)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;let a=new Kn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function Vp(r,e,t){let n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(c){r.setAttribute(o,c)})}for(let a in n){let o=cu[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return jt.workingColorSpace!==zn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${jt.workingColorSpace}" not supported.`),Xi(r,e),X0(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?G0(r,e.targets,t):r})}var Wp=document.currentScript?.src||location.href,j0={scooter:new URL("./assets/garage/models/scooter-v1.glb",Wp).href,hoverboard:new URL("./assets/garage/models/skyboard-v1.glb",Wp).href},Cl={},du={};function Xp(r){return Cl[r]?Promise.resolve():du[r]||(du[r]=new Ur().loadAsync(j0[r]).then(e=>{Cl[r]=e.scene}).catch(e=>{throw delete du[r],e}))}function jp(r,e){let t=e.transport;if(!Cl[t])throw Error("\u0422\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442 \u0435\u0449\u0451 \u0437\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u0442\u0441\u044F");let n=new ke;n.name=t==="scooter"?"Hyper scooter":"Skyboard",n.scale.setScalar(t==="scooter"?1.9:2.4);let i=Cl[t].clone(!0);n.add(i),r.add(n),i.traverse(o=>{o.isMesh&&(o.geometry=o.geometry.clone(),o.material=o.material.clone(),o.castShadow=!0,o.receiveShadow=!0)});let s=[];if(t==="hoverboard")for(let o of[-.36,.36])for(let c of[-.21,.21]){let l=new ke;l.position.set(o,.245,c),n.add(l);for(let[h,u,d,p]of[[.056,.22,"#ff7718",.65],[.036,.17,"#ffc74a",.85],[.02,.11,"#fff5cf",1]]){let v=new ks(h,u,12,1,!0);v.rotateZ(Math.PI),v.translate(0,-u/2,0);let g=new dn({color:d,transparent:!0,opacity:p,depthWrite:!1,side:Ht,blending:Ga}),f=new Qe(v,g);f.name="Skyboard exhaust flame",l.add(f)}s.push(l)}function a(o){if(t!=="scooter")return;let c={...window.PokerScooter.defaults,...o.scooter};i.traverse(l=>{let h=/^sc__([a-z]+)__([a-z]+)$/.exec(l.name);h&&(l.visible=h[2]==="always"||c[h[1]]===h[2]),l.isMesh&&l.material.name==="Scooter frame"&&l.material.color.set(c.frame==="gold"?"#d4a13c":"#475560")})}return a(e),{car:n,update:a,measureClearance:()=>null,animate:t==="hoverboard"?o=>{s.forEach((c,l)=>{c.scale.y=1+Math.sin(o*.021+l*1.7)*.12}),n.position.y=Math.sin(o*.0018)*.065,n.rotation.x=Math.sin(o*.0011)*.018,n.rotation.z=Math.sin(o*.0014)*.015}:void 0}}var q0=new URL("./assets/garage/models/bicycle-v1.glb",document.currentScript?.src||location.href).href,Il,Rl;function qp(){return Il?Promise.resolve():(Rl||(Rl=new Ur().loadAsync(q0).then(r=>{Il=r.scene}).catch(r=>{throw Rl=null,r})),Rl)}function Yp(r,e){if(!Il)throw Error("\u0412\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434 \u0435\u0449\u0451 \u0437\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u0442\u0441\u044F");let t=new ke;t.name="Club bicycle",t.scale.setScalar(1.75);let n=Il.clone(!0);t.add(n),r.add(t),n.traverse(s=>{s.isMesh&&(s.geometry=s.geometry.clone(),s.material=s.material.clone(),s.castShadow=!0,s.receiveShadow=!0)});function i(s){let a={...window.PokerBicycle.defaults,...s.bicycle};n.traverse(o=>{let c=/^bike__([a-z]+)__([a-z]+)$/.exec(o.name);c&&(o.visible=c[2]==="always"||a[c[1]]===c[2]),o.isMesh&&o.material.name==="Bicycle frame"&&o.material.color.set(a.frame==="ruby"?"#b91c32":"#126aa0"),o.isMesh&&o.material.name==="Headlight lens"&&(o.material.emissive.set("#e7f5ff"),o.material.emissiveIntensity=.6)})}return i(e),{car:t,update:i,measureClearance:()=>null}}function pu(r,e=!1){let t=r.isMeshPhysicalMaterial?r:new Jt;return t!==r&&(Tt.prototype.copy.call(t,r),t.defines.PHYSICAL=""),e?(t.metalness=.45,t.roughness=.29,t.clearcoat=.32,t.clearcoatRoughness=.2,t.envMapIntensity=.74,t):(t.metalness=.64,t.roughness=.19,t.clearcoat=1,t.clearcoatRoughness=.075,t.envMapIntensity=1.22,t)}var Y0=document.currentScript?.src||location.href,Zp={"bmw-e60":{mobileFile:"./assets/garage/models/bmw-m5-e60-v5-mobile.glb",file:"./assets/garage/models/bmw-m5-e60-v5.glb?v=20261108-admin-e60",paint:"E60_00",glass:"Tinted windows",wheels:"Anthracite alloy"},"mustang-gt500":{mobileFile:"./assets/garage/models/mustang-shelby-gt500-v1-mobile.glb",file:"./assets/garage/models/mustang-shelby-gt500-v1.glb",paint:"carpaint",glass:"tinted_glass",yaw:Math.PI/2,scale:4.812/4.85}};function Kp(r){let e=Zp[r];if(!e.pending){let t=typeof matchMedia=="function"&&matchMedia("(max-width: 768px), (pointer: coarse)").matches,n=new URL(t?e.mobileFile:e.file,Y0).href;e.pending=new Ur().loadAsync(n).then(i=>{e.template=i.scene}).catch(i=>{throw e.pending=null,i})}return e.pending}function Jp(r,e){let t=Zp[e.transport];if(!t.template)throw Error("\u041C\u0430\u0448\u0438\u043D\u0430 \u0435\u0449\u0451 \u0437\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u0442\u0441\u044F");let n=new ke;n.name=e.transport,n.rotation.y=t.yaw||0,n.scale.setScalar(1.22*(t.scale||1));let i=window.PokerGarage,s={paint:l=>l.paint==="classic"?null:i.item("paint",l.paint).color,wheels:l=>l.wheels==="classic"?null:i.wheelPaintColor(l),glass:l=>l.glassTint==="original"?null:i.glassTints[l.glassTint]?.color},a=t.template.clone(!0),o=[];a.traverse(l=>{if(!l.isMesh)return;l.geometry=l.geometry.clone(),l.material=l.material.name===t.paint?pu(l.material,!0):l.material.clone(),l.castShadow=!0,l.receiveShadow=!0;let h=Object.keys(s).find(u=>t[u]===l.material.name);h&&o.push({kind:h,material:l.material,original:l.material.color.clone()})}),n.add(a),r.add(n);function c(l){for(let{kind:h,material:u,original:d}of o){let p=s[h](l);p?u.color.set(p):u.color.copy(d)}}return c(e),{car:n,update:c,measureClearance:()=>null}}function $p({render:r,active:e=()=>!1,fps:t=30,document:n=document,requestFrame:i=requestAnimationFrame,cancelFrame:s=cancelAnimationFrame}){let a=0,o=!1,c=!1,l=-1/0;function h(){c||(o=!0,!n.hidden&&!a&&(a=i(u)))}function u(p){if(a=0,c||n.hidden)return;let v=e();(o||v)&&p-l>=1e3/t-.1&&(o=!1,l=p,r(p)),!a&&!c&&(o||e())&&(a=i(u))}function d(){n.hidden?(s(a),a=0):h()}return n.addEventListener("visibilitychange",d),{request:h,dispose(){c=!0,s(a),a=0,n.removeEventListener("visibilitychange",d)}}}function Qp(r){let e=new Set,t=new Set,n=new Set,i=s=>{Array.isArray(s)?s.forEach(i):s?.isMaterial&&t.add(s)};r.traverse(s=>{s.geometry&&e.add(s.geometry),i(s.material),i(s.customDepthMaterial),i(s.customDistanceMaterial)});for(let s of t){for(let a of Object.values(s))a?.isTexture&&n.add(a);s.dispose()}n.forEach(s=>s.dispose()),e.forEach(s=>s.dispose())}function ef(r,e,t=.18){return Math.max(0,r+t-e)}function Pl(r){let e=[[-2.6,.22],[-1.8,.42],[-1.3,.76],[-.65,.94],[-.1,.91],[.35,.68],[.8,.3],[1.25,.19],[1.65,.17]];if(r<=e[0][0])return e[0][1];for(let t=1;t<e.length;t++){let[n,i]=e[t],[s,a]=e[t-1];if(r<=n){let o=(r-s)/(n-s),c=o*o*(3-2*o);return a+(i-a)*c}}return e.at(-1)[1]}function tf(r,e=[]){let t=!1,n=new Map,i=new Set(e),s=new E;function a(o){for(let c=o;c&&c!==r;c=c.parent)if(i.has(c)||c.userData.groundWheel||/^(rear-wing-|formula-cockpit)/.test(c.name)||c.name.startsWith("front-wing-")&&o.name!=="tapered-nose")return!0;return!1}return{set(o){o=!!o;let c=o!==t;if(!c&&!o)return;t=o,r.updateWorldMatrix(!0,!0);let l=r.matrixWorld.clone().invert();r.traverse(h=>{if(!h.geometry||a(h))return;let u=h.geometry,d=u.getAttribute("position");if(!d||!c&&n.has(u))return;n.has(u)||n.set(u,new Float32Array(d.array));let p=n.get(u);if(d.array.set(p),o){let v=new ut().multiplyMatrices(l,h.matrixWorld),g=v.clone().invert();for(let f=0;f<d.count;f++)s.fromBufferAttribute(d,f).applyMatrix4(v),s.z*=Pl(s.x),s.y>1.08&&(s.y=1.08+(s.y-1.08)*.68),s.applyMatrix4(g),d.setXYZ(f,s.x,s.y,s.z)}d.needsUpdate=!0,u.computeVertexNormals(),u.computeBoundingBox(),u.computeBoundingSphere()})}}}function nf({paint:r,carbon:e,metal:t}){let n=new ke;n.name="formula-cockpit";function i(f,m,y,_){let x=new Qe(new It(new At(f.map(M=>new E(...M))),40,m,10,!1),y);return x.name=_,x.castShadow=x.receiveShadow=!0,n.add(x),x}i([[-1.03,1.47,-.64],[-.99,2.48,-.64],[-.38,2.55,-.65],[.53,2.49,-.46],[1,2.4,0],[.53,2.49,.46],[-.38,2.55,.65],[-.99,2.48,.64],[-1.03,1.47,.64]],.043,e,"halo-ring"),i([[1,2.4,0],[1.13,1.93,0],[1.22,1.44,0]],.038,t,"halo-pillar"),i([[-1.25,1.4,-.34],[-1.27,2.53,-.28],[-1.22,2.65,0],[-1.27,2.53,.28],[-1.25,1.4,.34]],.048,e,"roll-hoop");let s=new Tt({color:11646391,metalness:.89,roughness:.27}),a=new Tt({color:14264139,metalness:.82,roughness:.3}),o=new Ut(.052,12,8);function c(f){let m=new Qe(o,s);m.position.set(...f),n.add(m)}for(let f of[-1,1]){let m=(x,M,w)=>[x,M,f*w];for(let x of[.68,1.12]){let M=m(1.72,x,1.31);c(M);for(let w of[1.32,2.1]){let P=m(w,1.02,w<1.5?.61:.16);i([P,M],.033,e,"front-wishbone"),c(P)}}i([m(1.72,.68,1.27),m(1.48,1.18,.37)],.026,s,"pushrod"),i([m(1.7,.67,.91),m(1.7,1.32,.91)],.042,s,"damper");let y=Array.from({length:97},(x,M)=>{let w=M*Math.PI/6;return m(1.7+.079*Math.cos(w),.8+M*.0048,.91+.079*Math.sin(w))}),_=new Qe(new It(new At(y.map(x=>new E(...x))),144,.014,7,!1),a);_.name="coilover",n.add(_);for(let x of[.78,1.29]){let M=new Qe(new tt(.098,.098,.05,20),s);M.position.set(...m(1.7,x,.91)),n.add(M)}}let l=new ke;l.name="formula-engine-cover";let h=[],u=[],d=[[-2.43,.98,.18,.1],[-2.12,1.18,.32,.26],[-1.64,1.37,.42,.4],[-1.26,1.4,.41,.44],[-.99,1.26,.32,.25]],p=32;d.forEach(([f,m,y,_],x)=>{for(let M=0;M<=p;M++){let w=M/p*Math.PI*2;if(h.push(f,m+Math.sin(w)*_,Math.cos(w)*y),x<d.length-1&&M<p){let P=x*(p+1)+M,D=P+p+1;u.push(P,D,P+1,P+1,D,D+1)}}});for(let f of[0,d.length-1])for(let m=1;m<p-1;m++){let y=f*(p+1);f===0?u.push(y,y+m,y+m+1):u.push(y,y+m+1,y+m)}let v=new ct;v.setAttribute("position",new Ne(h,3)),v.setIndex(u),v.computeVertexNormals();let g=new Qe(v,r);g.castShadow=g.receiveShadow=!0,l.add(g);for(let f of[-1,1])for(let m=0;m<5;m++){let y=new Qe(new et(.025,.07,.19),e);y.position.set(-1.48-m*.13,1.57-m*.055,f*.31),y.rotation.z=-.2,l.add(y)}return n.add(l),{group:n,engine:l}}function fu(r,e){let t=r.getAttribute("position"),n=r.index.array,i=Array.from({length:t.count},()=>new Set);for(let o=0;o<n.length;o+=3){let c=n[o],l=n[o+1],h=n[o+2];i[c].add(l).add(h),i[l].add(c).add(h),i[h].add(c).add(l)}let s=t.array.slice(),a=s;for(let o of[.53,-.55,.53,-.55,.48]){let c=a.slice();for(let l=0;l<i.length;l++){let h=i[l],u=l*3;if(h.size<3)continue;let d=o*e(s[u],s[u+1]);if(!d)continue;let p=0,v=0,g=0;for(let f of h){let m=f*3;p+=a[m],v+=a[m+1],g+=a[m+2]}c[u]+=(p/h.size-a[u])*d,c[u+1]+=(v/h.size-a[u+1])*d,c[u+2]+=(g/h.size-a[u+2])*d}a=c}t.array.set(a),t.needsUpdate=!0,r.computeVertexNormals()}function rf(r,e,t){let n=e.hat,i=new ke,s=[],a=[],o=[];if(!n||n==="none"||e.helmet&&e.helmet!=="none")return{dispose(){}};i.name="headwear:"+n;let c=(m,y=.88,_=0)=>{let x=new Tt({color:m,roughness:y,metalness:_,side:Ht});return a.push(x),x},l=c(t.item("hat",n).color),h=c(new Je(t.item("hat",n).color).multiplyScalar(.66)),u=c("#a79672"),d=c("#242422"),p=(m,y)=>{s.push(m);let _=new Qe(m,y);return _.castShadow=_.receiveShadow=!0,i.add(_),_},v=(m,y,_,x=!1)=>p(new It(new At(m.map(M=>new E(...M)),x),64,y,8,x),_);function g(m,y,_,x,M){let w=[];for(let P=0;P<64;P++){let D=P/64*Math.PI*2;w.push([Math.cos(D)*y,m,.015+Math.sin(D)*_])}v(w,x,M,!0)}function f(m,y,_,x,M){let w=[],P=[],D=[];for(let L=0;L<=12;L++)for(let q=0;q<=96;q++){let X=q/96*Math.PI*2,$=L/12,oe=m+(y-m)*$;if(w.push(oe*Math.cos(X),_-x*$*$,.015+oe*.92*Math.sin(X)),P.push(q/96,L/12),L<12&&q<96){let K=L*97+q;D.push(K,K+1,K+96+1,K+1,K+96+2,K+96+1)}}let C=new ct;C.setAttribute("position",new Ne(w,3)),C.setAttribute("uv",new Ne(P,2)),C.setIndex(D),C.computeVertexNormals(),p(C,M),g(_-x,y,y*.92,.004,h)}if(/straw/i.test(n)){let m=new tt(.245,.282,.245,64,8);m.translate(0,1.955,.015),p(m,l),f(.27,.48,1.836,.03,l),g(1.854,.285,.269,.017,d);for(let y=1.86;y<2.075;y+=.012)g(y,.282-(y-1.83)*.14,.26-(y-1.83)*.12,.0014,u);for(let y=.3;y<.48;y+=.013)g(1.836-.03*((y-.27)/.21)**2,y,y*.92,.0012,u)}else if(/bucket|duck/i.test(n)){let m=new tt(.255,.293,.215,64,8);m.translate(0,1.952,.015),p(m,l),f(.29,.363,1.845,.053,l),g(1.85,.294,.276,.0025,h),g(2.054,.255,.245,.002,h);let y=document.createElement("canvas");y.width=y.height=256;let _=y.getContext("2d");_.fillStyle=t.item("hat",n).color,_.fillRect(0,0,256,256);for(let M=30;M<256;M+=70)for(let w=20;w<256;w+=80)_.fillStyle="#d9ad42",_.beginPath(),_.ellipse(w,M,12,8,0,0,Math.PI*2),_.fill(),_.beginPath(),_.arc(w+9,M-7,6,0,Math.PI*2),_.fill(),_.fillStyle="#e89c34",_.fillRect(w+13,M-8,6,3),_.fillStyle="#201a13",_.fillRect(w+10,M-9,2,2);let x=new qt(y);x.colorSpace=_t,x.wrapS=x.wrapT=bn,x.repeat.set(4,1),o.push(x),l.map=x}else{let m=new Ut(1,64,36,0,Math.PI*2,0,Math.PI*.51);m.scale(.305,.235,.288),m.translate(0,1.82,.015),p(m,l),g(1.818,.305,.288,.007,h);let y=[],_=[],x=[],M=32,w=16;for(let O=0;O<=w;O++)for(let C=0;C<=M;C++){let L=C/M*2-1,q=O/w,X=L*(.292-.018*q),$=.17+.4*Math.sqrt(Math.max(.08,1-L*L))*q,oe=1.814-.028*q-.027*L*L*q;if(y.push(X,oe,$),_.push(C/M,O/w),C<M&&O<w){let K=O*(M+1)+C;x.push(K,K+1,K+M+1,K+1,K+M+2,K+M+1)}}let P=new ct;P.setAttribute("position",new Ne(y,3)),P.setAttribute("uv",new Ne(_,2)),P.setIndex(x),P.computeVertexNormals(),p(P,l);let D=[];for(let O=0;O<=M;O++){let C=O/M*2-1;D.push([C*.274,1.786-.027*C*C,.17+.4*Math.sqrt(Math.max(.08,1-C*C))])}v(D,.004,h);for(let O=0;O<6;O++){let C=O/6*Math.PI*2,L=[];for(let q=0;q<=24;q++){let X=q/24*Math.PI/2;L.push([.307*Math.sin(X)*Math.cos(C),1.82+.237*Math.cos(X),.015+.29*Math.sin(X)*Math.sin(C)])}v(L,.0017,h)}let U=new Ut(.015,20,12);if(U.translate(0,2.058,.015),p(U,h),/propeller/i.test(n)){let O=c("#c7c4b9",.35,.8),C=new tt(.006,.006,.065,12);C.translate(0,2.09,.015),p(C,O);for(let L=0;L<3;L++){let q=new Ut(1,20,12);q.scale(.115,.007,.027),q.translate(.086,0,0),q.rotateY(L/3*Math.PI*2),q.translate(0,2.126,.015),p(q,c(["#ba3847","#3e83ae","#d4b74a"][L]))}}else{let O=document.createElement("canvas");O.width=256,O.height=128;let C=O.getContext("2d");C.clearRect(0,0,256,128),C.fillStyle="#d0b77a",C.font="bold 62px Arial",C.textAlign="center",C.fillText("P21",128,88);let L=new qt(O);L.colorSpace=_t,o.push(L);let q=new Tt({map:L,transparent:!0,alphaTest:.1,roughness:.9});a.push(q);let X=new Qt(.12,.06);X.translate(0,1.945,.265),p(X,q)}}return r.bones.head.add(i),i.position.copy(new E(...r.bones.head.userData.rest).negate()),{dispose(){i.removeFromParent(),s.forEach(m=>m.dispose()),a.forEach(m=>m.dispose()),o.forEach(m=>m.dispose())}}}var Ii=(r,e,t)=>{let n=Math.max(0,Math.min(1,(t-r)/(e-r)));return n*n*(3-2*n)};function sf(r){let e=[],t={};function n(f,m,y,_,x=0){let M=new Tr;M.name=f;let w=m?m.userData.rest:[0,0,0];return M.position.set(y-w[0],_-w[1],x-w[2]),M.userData.rest=[y,_,x],(m||r).add(M),e.push(M),t[f]=M,M}let i=n("pelvis",null,0,0),s=n("spine",i,0,.3),a=n("chest",s,0,.91),o=n("neck",a,0,1.18),c=n("head",o,0,1.4,.1);for(let[f,m]of[["left",-1],["right",1]]){let y=n(f+"Shoulder",a,m*.49,1.09),_=n(f+"Elbow",y,m*.66,.57),x=n(f+"Wrist",_,m*.78,.04,.035),M=n(f+"Hand",x,m*.79,-.15,.07);for(let D=0;D<4;D++)n(f+"Finger"+D,M,m*(.5-(.175+D*.019))*2.55,-.17-D*.007,.07);n(f+"Thumb",M,m*.63,-.13,.11);let w=n(f+"Hip",i,m*.23,-.2,-.01),P=n(f+"Knee",w,m*.34,-.77,-.01);n(f+"Ankle",P,m*.44,-1.3,.08)}r.updateMatrixWorld(!0);let l=new Yr(e);function h(f,m,y){let _=m<.5?"left":"right",x=i,M=i,w=0;if(f===1)x=s,M=a,w=1-Ii(.25,.44,y);else if(f===2||f===9)y<.25?(x=a,M=t[_+"Shoulder"],w=Ii(.175,.245,y)):y<.4?(x=t[_+"Shoulder"],M=t[_+"Elbow"],w=Ii(.29,.38,y)):(x=t[_+"Elbow"],M=t[_+"Wrist"],w=Ii(.43,.49,y));else if(f===3){let P=m<.5?m:1-m;y>.54?(x=t[_+"Hand"],M=t[_+(P>.239?"Thumb":"Finger"+Math.max(0,Math.min(3,Math.round((P-.175)/.019))))],w=Ii(.54,.566,y)):(x=t[_+"Wrist"],M=t[_+"Hand"],w=Ii(.49,.53,y))}else f===4?y<.57?(x=i,M=t[_+"Hip"],w=Ii(.5,.57,y)):y<.76?(x=t[_+"Hip"],M=t[_+"Knee"],w=Ii(.66,.74,y)):(x=t[_+"Knee"],M=t[_+"Ankle"],w=Ii(.79,.84,y)):f===5||f===8?x=M=t[_+"Ankle"]:f===6||f===10?x=M=c:f===7&&(x=a,M=o,w=1-Ii(.17,.225,y));return{indices:[e.indexOf(x),e.indexOf(M),0,0],weights:[1-w,w,0,0]}}function u(f,m,y=!1){let _=f.getAttribute("bodyUv"),x=f.getAttribute("surface"),M=[],w=[];for(let D=0;D<_.count;D++){let U=_.getX(D),O=_.getY(D);if(y&&O<.46){let C=Ii(.174,.251,Math.abs(U-.5)),L=h(1,U,O),q=h(2,U,O);M.push(...L.indices.slice(0,2),...q.indices.slice(0,2)),w.push(L.weights[0]*(1-C),L.weights[1]*(1-C),q.weights[0]*C,q.weights[1]*C)}else{let C=h(x.getX(D),U,O);M.push(...C.indices),w.push(...C.weights)}}f.setAttribute("skinIndex",new jr(M,4)),f.setAttribute("skinWeight",new Ne(w,4));let P=new qr(f,m);return r.add(P),P.bind(l,new ut),P.frustumCulled=!1,P}let d=0,p=!1;function v(f,m,y){d+=(Number(m)-d)*(1-Math.exp(-Math.min(.1,y)*9));let _=Math.sin(f*1.55)*d;a.scale.set(1+_*.003,1+_*.003,1+_*.007),c.rotation.set(Math.sin(f*.57)*.01*d,(p?.025:0)+Math.sin(f*.36)*.024*d,(p?-.016:0)+Math.sin(f*.41)*.008*d);for(let[x,M]of[["left",-1],["right",1]]){t[x+"Shoulder"].rotation.z=(p?M*.026:0)+(Math.sin(f*.79+M*.5)*.009+M*.005)*d,t[x+"Elbow"].rotation.x=(p?M<0?-.045:-.085:0)+(Math.sin(f*.67+M*.4)*.012-.025)*d,t[x+"Hand"].rotation.x=(p?.025:0)+Math.sin(f*.61+M)*.01*d;for(let w=0;w<4;w++)t[x+"Finger"+w].rotation.x=(p?-.14-w*.042:0)+(.035+Math.sin(f*.53+w*.25+M)*.012)*d}r.updateMatrixWorld(!0),l.update()}function g(f,m){r.updateMatrixWorld(!0),t[m].attach(f)}return{skeleton:l,bones:t,mesh:u,update:v,attach:g,weights:h,setRelaxedPose(f){p=!!f},dispose(){l.dispose()}}}var Ll=(r,e,t)=>Math.exp(-(((r-e)/t)**2));function af(r="bodyNormal"){let e={bodyNormal:[1,1,1,0],bodySlim:[.78,.78,.76,0],bodyAthletic:[1.13,1.18,1.18,0],bodyBeast:[1.31,1.4,1.5,0],bodyBelly:[1.08,1.13,1.08,.22]},[t,n,i,s]=e[r]||e.bodyNormal;return(a,o,c,l)=>{if(l===1){let h=Ll(o,.25,.12),u=Ll(o,.405,.085);a*=1+(t-1)*(.55+.45*h)+s*u,c*=n,c+=s*u*(c>0?1:.15)}if(l===2){let h=(i-1)*Ll(o,.29,.13),u=Math.sign(a)*(.49+(o-.2)*1.05);a=u+(a-u)*(1+h),c*=1+h}if(l===4){let h=Math.max(0,Math.min(1,(o-.49)/.135)),u=h*h*(3-2*h),d=Math.sign(a)*(.27+(o-.55)*.48)*u,p=(t-1)*.5*(1-u)+(i-1)*.4*Ll(o,.69,.16)*u;a=d+(a-d)*(1+p),c*=1+p}return[a,o,c]}}function of(r,e){let t=e.hair||"hairNatural",n=[];if(t==="hairNatural"||e.helmet&&e.helmet!=="none"||e.hat&&e.hat!=="none")return{dispose(){}};let i={hairSilver:"#a9a49c",hairBlond:"#e5ded4",hairSlick:"#19161a",hairProfessor:"#e3ded8",hairCandy:"#f16c9f",hairAfro:"#733c24",hairBlue:"#235a8f"},s=new Tt({color:i[t]||"#30241d",roughness:.96}),a=new Uint8Array(16384*4);for(let u=0;u<128;u++)for(let d=0;d<128;d++){let p=(u*128+d)*4,v=Math.sin(d*127.1+u*311.7)*43758.5453,g=128+Math.round(28*Math.sin(u*1.7)+28*(v-Math.floor(v)-.5));a[p]=a[p+1]=a[p+2]=g,a[p+3]=255}let o=new ar(a,128,128);o.wrapS=o.wrapT=bn,o.repeat.set(3,3),o.magFilter=Fn,o.minFilter=ri,o.generateMipmaps=!0,o.needsUpdate=!0,s.bumpMap=o,s.bumpScale=.002;let c=e.sculptHairTexture?.clone();c&&(c.center.set(.5,.5),c.rotation=Math.PI/2,c.repeat.set(2,2),c.needsUpdate=!0,s.bumpMap=c,s.bumpScale=.0024,i[t]||(s.map=c,s.color.set("#c7b9a4")));let l=new ke;l.name="hairstyle:"+t;function h(u,d,p,v,g,f,m=0){let y=new Ut(1,12,10);n.push(y);let _=new Qe(y,s);_.position.set(u,d,p),_.scale.set(v,g,f),_.rotation.z=m,l.add(_)}if(t==="hairBun"&&h(0,2.025,.045,.122,.103,.119),t==="hairCandy")for(let u of[-1,1])h(u*.208,1.93,.085,.124,.119,.122);if(t==="hairProfessor")for(let u of[-1,1])for(let d=0;d<16;d++){let p=d*Math.PI/15;h(u*(.23+.055*Math.sin(p)),1.717+.094*Math.cos(p),.1+.135*Math.sin(p*2),.118,.051,.07,u*(.6-p*.38))}else if(t==="hairDreads"){let u=new Ut(1,48,24,0,Math.PI*2,0,Math.PI*.62);u.scale(.275,.292,.278),u.translate(0,1.62,.1),n.push(u),l.add(new Qe(u,s));for(let d=0;d<5;d++)for(let p=0;p<11;p++){let v=(p+d%2*.5)/11*Math.PI*2,g=.3+d*.28,f=Math.cos(v)*Math.sin(g)*.278,m=.1+Math.sin(v)*Math.sin(g)*.285,y=1.62+Math.cos(g)*.299;if(Math.sin(v)>.25&&d===4)continue;let _=Math.sin(v)>.25?Math.min(.1+d*.035,Math.max(.035,y-1.7)):.1+d*.035,x=[new E(f,y,m),new E(f*1.1,y-.035,.1+(m-.1)*1.12),new E(f*1.16,y-_*.65,.1+(m-.1)*1.17),new E(f*1.12,y-_,.1+(m-.1)*1.18)],M=new It(new At(x),16,.02,8,!1),w=M.getAttribute("position");for(let P=0;P<=16;P++){let D=new E;for(let O=0;O<=8;O++)D.add(new E().fromBufferAttribute(w,P*9+O));D.multiplyScalar(1/9);let U=(1-.6*Math.pow(P/16,5))*(1+.045*Math.sin(P*2.4+p));for(let O=0;O<=8;O++){let C=P*9+O,L=new E().fromBufferAttribute(w,C).sub(D).multiplyScalar(U).add(D);w.setXYZ(C,L.x,L.y,L.z)}}M.computeVertexNormals(),n.push(M),l.add(new Qe(M,s))}}else if(t!=="hairBald"){let u=t==="hairBuzz",d=t==="hairAfro",p=t==="hairMohawk"||t==="hairBlue",v=t==="hairDreads",g=t==="hairRocker";for(let f=0;f<7;f++)for(let m=0;m<12;m++){let y=m/12*Math.PI*2,_=f/7*Math.PI*.57;if(p&&Math.abs(Math.cos(y))>.27)continue;let x=Math.cos(y)*Math.sin(_)*.23,M=.1+Math.sin(y)*Math.sin(_)*.24,w=t==="hairCurly"||d,P=u?.026:w?.067:.045,D=u?.018:d?.12:p?.16:w?.065:.075,U=1.62+Math.cos(_)*.29;t==="hairPompadour"&&(D+=Math.max(0,Math.sin(y))*.1,U+=Math.max(0,Math.sin(y))*.04),t==="hairSlick"&&(D*=.72,U+=.018),(t==="hairSidePart"||t==="hairSilver")&&(U+=x*.16),(v||g)&&(D=f>3?.18:.065,U-=f>3?.07:0),h(x,U,M,P,D,P,t==="hairSidePart"?-.5:t==="hairSilver"?-.35:0)}}return r.bones.head.add(l),l.position.copy(r.bones.head.userData.rest?new E(...r.bones.head.userData.rest).negate():new E),l.position.y+=e.sculptHairOffset||0,l.position.z+=e.sculptHairDepth||0,{dispose(){l.removeFromParent(),n.forEach(u=>u.dispose()),s.dispose(),o.dispose(),c?.dispose()}}}function lf(r,e,t){let n=[],i=[],s=new ke;if(!e.glasses||e.glasses==="none"||e.helmet&&e.helmet!=="none")return{dispose(){}};s.name="eyewear:"+e.glasses;let a=e.glasses,o=/round|rimless/.test(a),c=/sport/.test(a),l=/Gold|Silver|browline/.test(a),h=new Tt({color:t.item("glasses",a).color,metalness:l?.85:.08,roughness:l?.28:.38}),u=new Jt({color:c?"#406d80":"#182322",metalness:c?.65:.15,roughness:.12,clearcoat:1,clearcoatRoughness:.08,transparent:!0,opacity:.94,side:Ht});i.push(h,u);let d=(v,g)=>{n.push(v);let f=new Qe(v,g);return s.add(f),f},p=(v,g)=>d(new It(new At(v.map(f=>new E(...f))),32,g,8,!1),h);for(let v of[-1,1]){let g=v*.125,f=1.63,m=.391,y=c?.127:.112,_=o?.079:c?.06:.067,x=[],M=new Zt;for(let D=0;D<=64;D++){let U=D/64*Math.PI*2,O=Math.cos(U),C=Math.sin(U),L=y*(o?O:Math.sign(O)*Math.pow(Math.abs(O),.65)),q=_*(o?C:Math.sign(C)*Math.pow(Math.abs(C),.65));D===0?M.moveTo(L,q):M.lineTo(L,q),x.push(new E(g+L,f+q,m-Math.abs(L)*.16))}let w=new lr(M,32);w.translate(g,f,m-.005),d(w,u),d(new It(new At(x,!0),64,l?.0045:.0085,8,!0),h),p([[v*.233,f+.008,.376],[v*.256,f+.004,.3],[v*.273,f-.005,.17],[v*.282,f-.024,.085]],l?.0045:.008);let P=new Ut(.011,16,10);P.translate(v*.237,f+.009,.374),d(P,h)}return p([[-.025,1.644,.389],[0,1.655,.404],[.025,1.644,.389]],l?.004:.006),r.bones.head.add(s),s.position.copy(new E(...r.bones.head.userData.rest).negate()),s.position.z+=e.sculptEyewearDepth||0,{dispose(){s.removeFromParent(),n.forEach(v=>v.dispose()),i.forEach(v=>v.dispose())}}}function cf(r,e="#c5b899"){let t=new ke;t.name="wardrobe-wrist-watch",t.position.set(.744,.015,.026),t.rotation.z=-.12;let n=/gold|rose|bronze|DayDate|Skeleton/i.test(r),i=new Tt({color:n?e:"#b7c2c9",metalness:.88,roughness:.24}),s=new Tt({color:/roseDress|bronzePilot/.test(r)?"#51382c":"#171d22",roughness:.66,metalness:.1}),a=(x,M,w,P,D)=>{let U=new Qe(x,M);return U.position.set(w,P,D),t.add(U),U},o=a(new Bt(.072,.012,12,64),/Dress|Pilot|smart/i.test(r)?s:i,0,0,0);if(o.rotation.x=Math.PI/2,o.scale.x=.9,!/Dress|Pilot|smart/i.test(r))for(let x=0;x<18;x++){let M=x*Math.PI/9,w=a(new et(.026,.049,.016),i,Math.cos(M)*.065,0,Math.sin(M)*.072);w.rotation.y=-M}let c=/square|smart/i.test(r),l=a(c?new et(.147,.153,.022):new tt(.078,.073,.022,64),i,0,0,.078);if(c||(l.rotation.x=Math.PI/2),!c)a(new Bt(.069,.006,12,64),i,0,0,.095);else for(let[x,M,w,P]of[[-.071,0,.008,.15],[.071,0,.008,.15],[0,.071,.14,.008],[0,-.071,.14,.008]])a(new et(w,P,.009),i,x,M,.095);let h=document.createElement("canvas");h.width=h.height=512;let u=h.getContext("2d"),d=/green|Submariner|DayDate/i.test(r),p=/Daytona|square|rose/i.test(r),v=u.createRadialGradient(190,170,20,256,256,256);v.addColorStop(0,d?"#237050":p?"#fff7db":"#294559"),v.addColorStop(1,d?"#072b20":p?"#c7c4b4":"#06121c"),u.fillStyle=v,u.fillRect(0,0,512,512),u.translate(256,256);for(let x=0;x<60;x++)u.save(),u.rotate(x*Math.PI/30),u.strokeStyle=p?"#283333":"#f2dfb3",u.lineWidth=x%5?3:9,u.beginPath(),u.moveTo(0,-221),u.lineTo(0,x%5?-207:-184),u.stroke(),u.restore();let g=(x,M,w)=>{u.save(),u.rotate(x),u.strokeStyle=p?"#203337":"#f4e4bb",u.lineWidth=w,u.lineCap="round",u.beginPath(),u.moveTo(0,18),u.lineTo(0,-M),u.stroke(),u.restore()};if(g(-Math.PI/3,112,13),g(Math.PI/3,168,9),g(Math.PI*.1,183,3),u.fillStyle="#d7b66e",u.beginPath(),u.arc(0,0,14,0,Math.PI*2),u.fill(),u.font="bold 28px Arial",u.textAlign="center",u.fillStyle=p?"#334449":"#e3d6ac",u.fillText("\u2660",0,-80),/GMT/i.test(r)){for(let x=0;x<24;x++)u.beginPath(),u.strokeStyle=x<12?"#a52d40":"#274e9a",u.lineWidth=24,u.arc(0,0,240,x*Math.PI/12,(x+1)*Math.PI/12),u.stroke();g(-Math.PI*.55,172,6)}if(/Daytona/i.test(r))for(let[x,M]of[[-91,35],[91,35],[0,128]])u.fillStyle="#182027",u.beginPath(),u.arc(x,M,48,0,Math.PI*2),u.fill(),u.strokeStyle="#e3dfd3",u.lineWidth=3,u.beginPath(),u.moveTo(x,M),u.lineTo(x+17,M-28),u.stroke();if(/Skeleton/i.test(r))for(let[x,M,w]of[[-60,60,65],[80,45,43],[15,-115,40]]){u.strokeStyle="#d6b783",u.lineWidth=9,u.beginPath(),u.arc(x,M,w,0,Math.PI*2),u.stroke();for(let P=0;P<8;P++){let D=P*Math.PI/4;u.beginPath(),u.moveTo(x+Math.cos(D)*15,M+Math.sin(D)*15),u.lineTo(x+Math.cos(D)*w,M+Math.sin(D)*w),u.stroke()}}/smart/i.test(r)&&(u.fillStyle="#06131d",u.fillRect(-256,-256,512,512),u.fillStyle="#8ae9c7",u.font="bold 100px Arial",u.fillText("10:10",0,10),u.font="32px Arial",u.fillText("POKER21",0,88));let f=new qt(h);f.colorSpace=_t,f.anisotropy=4;let m=a(c?new Qt(.13,.13):new ii(.066,64),new Tt({map:f,roughness:.34,metalness:.1}),0,0,.098),y=a(c?new Qt(.13,.13):new ii(.066,64),new Jt({color:"#e7f4ff",transparent:!0,opacity:.11,roughness:.05,metalness:0,clearcoat:1,depthWrite:!1}),0,0,.101),_=a(new tt(.012,.012,.019,16),i,.085,0,.08);return _.rotation.z=Math.PI/2,{group:t,dispose(){let x=new Set;t.traverse(M=>{M.geometry?.dispose(),M.material&&x.add(M.material)});for(let M of x)M.dispose();f.dispose()}}}function mu(r="#d3b15b",e="rubyLion"){let t=new ke;t.name="wardrobe-finger-ring",t.position.set(.731,-.225,.07);let n=["silverSpade","clubSignet","diamondKing"].includes(e),i=new Tt({color:n?"#c6d3df":"#c5a14d",metalness:.9,roughness:.24}),s=new Jt({color:e==="rubyLion"?"#a51c39":e==="emeraldCrown"?"#167953":e==="diamondKing"?"#e8f7ff":r,metalness:.08,roughness:.1,clearcoat:1}),a=new Qe(new Bt(.026,.006,12,48),i);a.name="ring-band",a.rotation.x=Math.PI/2,t.add(a);let o=new Qe(e==="clubSignet"?new tt(.021,.019,.012,8):new et(.029,.029,.012),i);e==="clubSignet"&&(o.rotation.x=Math.PI/2),o.name="ring-bezel",o.position.z=.028,t.add(o);let c;if(e==="silverSpade"){let h=new Zt;h.moveTo(0,.019),h.bezierCurveTo(-.008,.007,-.022,-.002,-.012,-.009),h.quadraticCurveTo(-.004,-.014,0,-.006),h.quadraticCurveTo(.004,-.014,.012,-.009),h.bezierCurveTo(.022,-.002,.008,.007,0,.019),h.lineTo(.006,-.017),h.lineTo(-.006,-.017),h.closePath(),c=new Yt(h,{depth:.003,bevelEnabled:!1})}else e==="clubSignet"||e==="goldAces"?c=new et(.022,.025,.004):c=e==="emeraldCrown"?new et(.02,.024,.012):new Ar(e==="diamondKing"?.021:.017);let l=new Qe(c,e==="silverSpade"||e==="goldAces"?i:s);if(l.name="ring-face:"+e,l.scale.z=.5,l.position.z=.039,t.add(l),["clubSignet","goldAces"].includes(e)){let h=document.createElement("canvas");h.width=h.height=128;let u=h.getContext("2d");u.fillStyle=n?"#24343d":"#45341a",u.fillRect(0,0,128,128),u.fillStyle=n?"#e1eaf1":"#edce83",u.font="bold 48px Arial",u.textAlign="center",u.textBaseline="middle",u.fillText(e==="goldAces"?"AA":"P21",64,66,116),s.map=new qt(h),s.map.colorSpace=_t,l.material=s}return{group:t,dispose(){t.traverse(h=>h.geometry?.dispose()),s.map?.dispose(),i.dispose(),s.dispose()}}}var Dl=new Map;async function Z0(r){Dl.has(r)||Dl.set(r,fetch("./assets/player-hall/character-3d/sculpt/"+r+".bin").then(a=>{if(!a.ok)throw Error("Character anatomy: "+a.status);return a.arrayBuffer()}).catch(a=>{throw Dl.delete(r),a}));let e=await Dl.get(r),t=new DataView(e).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),i=4+t,s=new ct;return s.setAttribute("position",new xn(new Float32Array(e.slice(i,i+n.vertices*12)),3)),s.setAttribute("normal",new xn(new Float32Array(e.slice(i+n.vertices*12,i+n.vertices*24)),3)),s.setIndex(new xn(new Uint32Array(e.slice(i+n.vertices*24)),1)),s}var ln=(r,e,t)=>{let n=Math.max(0,Math.min(1,(t-r)/(e-r)));return n*n*(3-2*n)},Pi=r=>{let e=Math.sin(r*127.1+311.7)*43758.5453;return e-Math.floor(e)};async function hf(r,e,{streetFinish:t=!1,streetSilhouette:n=!1}={}){let i=new ke,s=sf(i),a=[],o=[],c=[],l=af(e.body),h=r.wardrobeSubcategory("pants",e.pants)==="shorts",u=e.suit?.endsWith("Tee"),d=e.suit?.endsWith("Tank"),p=e.helmet&&e.helmet!=="none",v=e.villaKit?.outfit,g=!p||e.visor==="open",f=Promise.all(["head","face-v2","hand-left","hand-right","shirt-"+(d?"tank":u?"tee":"jacket"),h?"shorts":"pants",...p?["helmet-shell"]:[]].map(Z0)),m=(V,Q=.8,fe=0,ae=!1)=>{let ce=ae?Jt:Tt,he=new ce({color:V,roughness:Q,metalness:fe});return o.push(he),he},y=m("#ffffff",.96),_=m("#ffffff",.73),x=m("#6b4735",.84),M=m("#73503c",.59),w=m("#453127",.51),P=m("#0b0908",.15),D=m("#efe6d2",.32),U=m("#6e5341",.42),O=m(r.item("suit",e.suit).color,.94,0,!0),C=m(new Je(r.item("suit",e.suit).color).multiplyScalar(.7),.92),L=m(r.item("pants",e.pants).color,.96),q=m(new Je(r.item("pants",e.pants).color).multiplyScalar(.68),.94),X=m(r.item("shoes",e.shoes).color,.49,0,!0),$=m(new Je(r.item("shoes",e.shoes).color).multiplyScalar(.78),.64),oe=m("#dedbd3",.84),K=m("#b1afa8",.93),Z=m("#c5a259",.3,.88);O.clearcoat=/leather|Biker/i.test(e.suit)?.25:0,O.roughness=/leather|Biker/i.test(e.suit)?.46:.94,O.sheen=/Knit|velvet/i.test(e.suit)?.65:.12,O.sheenRoughness=.85,X.clearcoat=.18,X.clearcoatRoughness=.48,X.color.r>X.color.g*1.8&&X.color.r>X.color.b*1.4&&(X.color.multiplyScalar(.62),$.color.multiplyScalar(.62));let re=["classic","ruby","midnight"].includes(e.pants);re&&(L.color.set("#171b20"),q.color.set("#101317"));let Le=m("#ffffff",.97);Le.vertexColors=!0,Le.side=Ht;function Ie(V){let Q=new Uint8Array(65536);for(let ae=0;ae<128;ae++)for(let ce=0;ce<128;ce++){let he=(ae*128+ce)*4,I=V==="cloth"?128+24*Math.cos(ce*Math.PI)+20*Math.sin(ae*Math.PI/2)+Pi(he)*15:128+(Pi(he)-.5)*48;Q[he]=Q[he+1]=Q[he+2]=I,Q[he+3]=255}let fe=new ar(Q,128,128);return fe.wrapS=fe.wrapT=bn,fe.repeat.set(V==="cloth"?4:8,V==="cloth"?4:8),fe.magFilter=Fn,fe.minFilter=ri,fe.generateMipmaps=!0,fe.anisotropy=4,fe.needsUpdate=!0,c.push(fe),fe}let[_e,[be,xe]]=await Promise.all([f,Promise.all(["fur","skin"].map(V=>new Rr().loadAsync("./assets/player-hall/character-3d/sculpt/"+V+"-albedo-v1.webp")))]);for(let V of[be,xe])V.colorSpace=_t,V.wrapS=V.wrapT=bn,V.anisotropy=4,c.push(V);be.repeat.set(2,3),xe.repeat.set(2,2),y.map=be,y.bumpMap=be,y.bumpScale=.0024,_.map=xe,y.onBeforeCompile=V=>{V.vertexShader=`attribute float surface;varying float furRegion;varying float furHeight;
`+V.vertexShader,V.vertexShader=V.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
furRegion=surface;furHeight=position.y;`),V.fragmentShader=`varying float furRegion;varying float furHeight;
`+V.fragmentShader,V.fragmentShader=V.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
   float beard=step(5.5,furRegion)*(1.-step(6.5,furRegion))*(1.-smoothstep(1.42,1.62,furHeight));float grey=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(grey*1.6),beard*.72);
  `)},y.customProgramCacheKey=()=>"sculpted-chimp-beard-v1";let me=Ie("cloth"),Y=Ie("skin");for(let V of[O,C,L,q])V.bumpMap=me,V.bumpScale=8e-4;for(let V of[_,M,w])V.bumpMap=Y,V.bumpScale=65e-5;function ue(V,Q,fe,ae,ce=!0){let he=V.getAttribute("position"),I=[],ge=[];for(let j=0;j<he.count;j++){let te=he.getX(j),Pe=he.getY(j),Se=he.getZ(j),Ue=typeof fe=="function"?fe(te,Pe,Se):fe;if(ce){let Re=l(te,.5-Pe/3.825,Se,Ue);if(ae==="shirt-body"){let we=l(te,.5-Pe/3.825,Se,1),Ve=l(te,.5-Pe/3.825,Se,2),je=ln(.45,.6,Math.abs(te));Re=we.map((it,Ke)=>it+(Ve[Ke]-it)*je)}te=Re[0],Pe=(.5-Re[1])*3.825,Se=Re[2],he.setXYZ(j,te,Pe,Se)}I.push(.5+te/2.55,.5-Pe/3.825),ge.push(Ue)}V.setAttribute("bodyUv",new Ne(I,2)),V.setAttribute("surface",new Ne(ge,1)),V.getAttribute("uv")||V.setAttribute("uv",new Ne(I,2)),(!V.getAttribute("normal")||ce&&e.body&&e.body!=="bodyNormal")&&V.computeVertexNormals(),a.push(V);let Ae=s.mesh(V,Q,n&&ae==="shirt-body");return Ae.name=ae||"",Ae.castShadow=Ae.receiveShadow=!0,Ae}function R(V,Q,fe,ae,ce){let he=new Ut(1,40,28);return he.scale(...fe),he.translate(...Q),ue(he,V,ae,ce)}function S(V,Q,fe,ae,ce,he=!1){return ue(new It(new At(V.map(I=>new E(...I)),he),Math.max(24,V.length*5),Q,8,he),fe,ae,ce)}function H(V,Q,fe,ae,ce,he,I,ge,Ae){let j=[];for(let te=0;te<64;te++){let Pe=te/64*Math.PI*2;j.push([V+ae*Math.cos(Pe),Q,fe+ce*Math.sin(Pe)])}return S(j,he,I,ge,Ae,!0)}function G(V,Q,fe,ae,ce,he,I,ge,Ae=.023){b([[V,Q+Ae,fe,ae+.003,ce+.003],[V,Q+.007,fe,ae+.001,ce+.001],[V,Q,fe,ae,ce]],he,I,ge,{rings:12,sides:64,capTop:!1,capBottom:!1});let j=[],te=[],Pe=64;for(let Ue=0;Ue<=Pe;Ue++){let Re=Ue/Pe*Math.PI*2;if(j.push(V+ae*Math.cos(Re),Q,fe+ce*Math.sin(Re),V+(ae-.011)*Math.cos(Re),Q+.001,fe+(ce-.011)*Math.sin(Re)),Ue<Pe){let we=Ue*2;te.push(we,we+2,we+1,we+2,we+3,we+1)}}let Se=new ct;Se.setAttribute("position",new Ne(j,3)),Se.setIndex(te),Se.computeVertexNormals(),ue(Se,he,I,ge+"-inside")}function b(V,Q,fe,ae,{sides:ce=64,rings:he=80,clothFolds:I=0,capTop:ge=!0,capBottom:Ae=!0,fork:j=!1}={}){let te=[],Pe=[],Se=[],Ue=V[0][1],Re=V.at(-1)[1];function we(it){let Ke=0;for(;Ke<V.length-2&&V[Ke+1][1]>it;)Ke++;let yt=V[Ke],vt=V[Ke+1],gt=Math.max(0,Math.min(1,(yt[1]-it)/(yt[1]-vt[1])));return yt.map((Nt,Rt)=>{if(Rt===1)return it;let mn=V[Math.max(0,Ke-1)][Rt],gn=V[Math.min(V.length-1,Ke+2)][Rt];return .5*(2*Nt+(-mn+vt[Rt])*gt+(2*mn-5*Nt+4*vt[Rt]-gn)*gt*gt+(-mn+3*Nt-3*vt[Rt]+gn)*gt*gt*gt)})}for(let it=0;it<=he;it++){let Ke=Ue+(Re-Ue)*it/he,[yt,,vt,gt,Nt]=we(Ke);for(let Rt=0;Rt<=ce;Rt++){let mn=Rt/ce*Math.PI*2+(j?Math.PI/2:0),gn=yt+gt*Math.cos(mn),qn=vt+Nt*Math.sin(mn),ji=Ke;if(j){let vn=Rt/ce,B=vn<=.5,de=B?vn*4*Math.PI:Math.PI+(vn-.5)*4*Math.PI,Me=yt+(B?-1:1)*gt/2+gt/2*Math.cos(de),Be=vt+Nt*Math.sin(de),ve=ln(.02,-.28,Ke);gn+=(Me-gn)*ve,qn+=(Be-qn)*ve}if(I){let vn=Math.sin(Math.PI*it/he)*(.25+.75*Math.exp(-Math.pow((Ke-.3)/.24,2))),B=Math.sin(Ke*26+mn*3)*Math.sin(mn*2+.4)*vn;qn+=I*B*Math.sin(mn),gn+=I*B*Math.cos(mn),ji+=I*.35*Math.sin(mn*5+Ke*10)*vn}if(te.push(gn,ji,qn),Pe.push(Rt/ce,it/he),it<he&&Rt<ce){let vn=it*(ce+1)+Rt;Se.push(vn,vn+1,vn+ce+1,vn+1,vn+ce+2,vn+ce+1)}}}for(let it of[0,he]){if(it===0&&!ge||it===he&&!Ae)continue;let Ke=it*(ce+1),yt=te.length/3,vt=new E;for(let gt=0;gt<ce;gt++)vt.add(new E(...te.slice((Ke+gt)*3,(Ke+gt)*3+3)));vt.multiplyScalar(1/ce),te.push(vt.x,vt.y,vt.z),Pe.push(.5,it/he);for(let gt=0;gt<ce;gt++)Se.push(yt,Ke+gt+(it===0?1:0),Ke+gt+(it===0?0:1))}let Ve=new ct;Ve.setAttribute("position",new Ne(te,3)),Ve.setAttribute("uv",new Ne(Pe,2)),Ve.setIndex(Se),Ve.computeVertexNormals();let je=Ve.getAttribute("normal");for(let it=0;it<=he;it++){let Ke=it*(ce+1),yt=Ke+ce,vt=new E().fromBufferAttribute(je,Ke).add(new E().fromBufferAttribute(je,yt)).normalize();je.setXYZ(Ke,vt.x,vt.y,vt.z),je.setXYZ(yt,vt.x,vt.y,vt.z)}return ue(Ve,Q,fe,ae)}if(g){let j=function(Re){let we=Re.clone();return o.push(we),we.onBeforeCompile=Ve=>{Ve.uniforms.chimpPortrait={value:Ae},Ve.vertexShader=`varying vec3 facialPoint;
`+Ve.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
facialPoint=position;`),Ve.fragmentShader=`uniform sampler2D chimpPortrait;varying vec3 facialPoint;
`+Ve.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
     vec3 p=facialPoint;
     float imageY=.3475+(1.64-p.y)*mix(1.72,1.10,smoothstep(1.64,1.78,p.y));
     float width=mix(1.01,1.20,smoothstep(1.45,1.62,p.y));
     vec2 uv=vec2(.505+p.x*width,1.-imageY);
     float mixAmount=smoothstep(-.03,.16,p.z)*smoothstep(.008,.09,uv.y)*smoothstep(.006,.07,1.-uv.y);
     vec3 pigment=texture2D(chimpPortrait,clamp(uv,0.,1.)).rgb;
     diffuseColor.rgb=mix(diffuseColor.rgb,pigment*1.13,mixAmount);
    `)},we.customProgramCacheKey=()=>"chimp-facial-projection-v2",we},V=[],Q=[],fe=_e[0].getAttribute("position"),ae=_e[1].getAttribute("position");for(let Re=0;Re<fe.count;Re++)V.push((Math.atan2(fe.getZ(Re)-.015,fe.getX(Re))+Math.PI)/(2*Math.PI),(fe.getY(Re)-1.17)/.84);for(let Re=0;Re<ae.count;Re++)Q.push((ae.getX(Re)+.26)/.52,(ae.getY(Re)-1.29)/.48);_e[0].setAttribute("uv",new Ne(V,2)),_e[1].setAttribute("uv",new Ne(Q,2));let ce=_e[1],he=[],I=Re=>Math.exp(-Re*Re);for(let Re=0;Re<ae.count;Re++){let we=ae.getX(Re),Ve=ae.getY(Re),je=ae.getZ(Re),it=Math.abs(we),Ke=ln(.24,.31,je),yt=1.43+.012*(we/.15)**2+.029*we,vt=I((we/.139)**2),gt=Ve-yt,Nt=vt*(.012*I((gt-.011)/.011)+.017*I((gt+.013)/.012)-.009*I(gt/.005)),Rt=I((it-.036)/.033)*I((Ve-1.563)/.029),mn=I((we/.069)**2)*I(((Ve-1.565)/.039)**2),gn=I((it-.112)/.067)*I((Ve-1.644)/.047),qn=I((it-.147)/.023)*I((Ve-yt)/.017);ae.setXYZ(Re,we+Math.sign(we)*.008*Rt*Ke,Ve,je+Ke*(Nt+.009*Rt-.008*qn));let ji=ln(.135,.225,it)*(.35+.65*ln(1.53,1.7,Ve)),vn=(1-.76*mn*Ke-.29*gn-.54*vt*I(gt/.006)*Ke)*(1-.32*ji);he.push(vn,vn*(1-.1*Rt),vn*(1-.15*Rt))}ce.setAttribute("color",new Ne(he,3)),ce.computeVertexNormals();let ge=_.clone();ge.vertexColors=!0,o.push(ge);let Ae=await new Rr().loadAsync("./assets/player-hall/character-3d/sculpt/chimp-facial-albedo-v2.webp");Ae.colorSpace=_t,Ae.anisotropy=4,c.push(Ae);let te=[],Pe=[],Se=_e[0].attributes.normal;for(let Re=0;Re<fe.count;Re+=3){let we=fe.getX(Re),Ve=fe.getY(Re),je=fe.getZ(Re);if(Math.abs(we)<.17||Ve<1.28||Ve>1.6||je<-.13||Se.getX(Re)*we<.04)continue;let it=.012+.019*Pi(Re),Ke=.0018+.0027*Pi(Re+1),yt=Math.sign(we),vt=we+yt*(.002+.006*Pi(Re+2)),gt=je-.01;te.push(we,Ve,je-Ke,we,Ve,je+Ke,vt,Ve-it,gt,we,Ve,je+Ke,we+yt*.0025,Ve+.002,je,vt,Ve-it,gt);let Nt=.68+.32*Pi(Re+3);for(let Rt of[1,.92,.74,.92,1,.74])Pe.push(.064*Nt*Rt,.041*Nt*Rt,.03*Nt*Rt)}let Ue=new ct;Ue.setAttribute("position",new Ne(te,3)),Ue.setAttribute("color",new Ne(Pe,3)),Ue.computeVertexNormals(),ue(Ue,Le,6,"cheek-whiskers",!1),ue(_e[0],j(y),6,"sculpt-cranium",!1),ue(_e[1],j(ge),6,"sculpt-facial-mask",!1)}else _e[0].dispose(),_e[1].dispose();for(let V=0;V<2;V++)ue(_e[V+2],_,3,V?"sculpt-right-hand":"sculpt-left-hand",!1);if(g){for(let V of[-1,1]){let Q=new Ut(1,64,40),fe=Q.attributes.position,ae=[],ce=new Je("#564235"),he=new Je("#946330"),I=new Je("#372b20"),ge=new Je("#100e0c");for(let j=0;j<fe.count;j++){let te=fe.getX(j),Pe=fe.getY(j),Se=fe.getZ(j),Ue=Math.hypot(te/.48,Pe/.78),Re=ce.clone();Se>0&&(Re.lerp(I,1-ln(.94,1.08,Ue)),Re.lerp(he,(1-ln(.79,.96,Ue))*(.82+.12*Math.sin(27*Math.atan2(Pe,te)))),Re.lerp(ge,1-ln(.39,.51,Ue))),ae.push(Re.r,Re.g,Re.b),fe.setXYZ(j,V*.112+te*.036,1.64+Pe*.023,.287+Se*.03)}Q.setAttribute("color",new Ne(ae,3));let Ae=m("#ffffff",.19,0,!0);Ae.vertexColors=!0,Ae.clearcoat=1,Ae.clearcoatRoughness=.1,ue(Q,Ae,6,"eye-socket",!1),R(D,[V*.112-.005,1.647,.315],[.0027,.002,.0015],6,"eye-catchlight");for(let j of[!0,!1]){let te=[];for(let Pe=0;Pe<=16;Pe++){let Se=Pe/16,Ue=Math.PI*Se;te.push([V*(.112-.037*Math.cos(Ue)),1.64+(j?.013:-.015)*Math.sin(Ue)+.002*(Se-.5),.29+.023*Math.sin(Ue)])}S(te,j?.005:.0035,x,6,"eyelid")}S([[V*.059,1.597,.31],[V*.103,1.593,.304],[V*.151,1.61,.276]],.0016,x,6,"orbital-fold"),R(P,[V*.045,1.552,.39],[.013,.008,.005],6,"nostril-cavity"),S([[V*.075,1.515,.34],[V*.116,1.49,.34],[V*.139,1.453,.323]],.0016,x,6,"muzzle-fold")}S([[-.076,1.375,.292],[0,1.362,.302],[.076,1.375,.292]],.0017,x,6,"chin-fold");for(let V of[-1,1]){let Q=[],fe=[],ae=[];for(let j=0;j<=16;j++)for(let te=0;te<=64;te++){let Pe=j/16,Se=te/64*Math.PI*2,Ue=V*(.295+.082*Pe*Math.cos(Se)),Re=1.674+.119*Pe*Math.sin(Se),we=.035+.04*Pe*Pe+.009*Math.cos(Se)*Pe;Q.push(Ue,Re,we);let Ve=new Je("#462e24").lerp(new Je("#87664d"),Pe*Pe);if(fe.push(Ve.r,Ve.g,Ve.b),j<16&&te<64){let je=j*65+te;ae.push(je,je+1,je+64+1,je+1,je+64+2,je+64+1)}}let I=new ct;I.setAttribute("position",new Ne(Q,3)),I.setAttribute("color",new Ne(fe,3)),I.setIndex(ae);let ge=m("#ffffff",.78);ge.vertexColors=!0,ge.side=Ht,ue(I,ge,10,"ear-bowl");let Ae=[];for(let j=0;j<64;j++){let te=j/64*Math.PI*2;Ae.push([V*(.295+.082*Math.cos(te)),1.674+.119*Math.sin(te),.075+.009*Math.cos(te)])}S(Ae,.007,m("#81634d",.87),10,"ear-helix",!0),S([[V*.311,1.607,.056],[V*.332,1.649,.057],[V*.323,1.697,.057],[V*.294,1.716,.052]],.007,x,10,"ear-antihelix"),R(m("#71503d",.87),[V*.307,1.562,.047],[.035,.032,.027],10,"ear-lobe")}}b([[0,1.43,0,.12,.13],[0,1.3,0,.15,.145],[0,1.15,0,.18,.155]],y,7,"fur-neck");for(let V of[-1,1]){let Q=d?[[V*.44,1.15,-.015,.11,.13],[V*.51,1.04,-.012,.16,.155]]:u?[[V*.57,.83,-.005,.134,.132]]:[[V*.744,.07,.026,.065,.061]];(d||u)&&Q.push([V*.57,.8,-.005,.134,.132],[V*.64,.59,.01,.116,.122],[V*.675,.43,.025,.139,.132],[V*.714,.22,.035,.116,.105]),Q.push([V*.744,.015,.026,.066,.061]),b(Q,y,2,"fur-arm-"+V);let fe=h?[[V*.285,-.655,-.02,.126,.125],[V*.315,-.74,-.02,.135,.13],[V*.34,-.91,-.008,.119,.112],[V*.37,-1.09,-.01,.127,.106],[V*.395,-1.34,-.015,.087,.081],[V*.41,-1.61,.01,.061,.064]]:[[V*.41,-1.52,.01,.061,.064],[V*.41,-1.61,.01,.061,.064]];b(fe,y,4,"fur-leg-"+V);for(let ae=0;ae<4;ae++){let ce=[-.06,-.02,.022,.06][ae],he=[.139,.178,.167,.127][ae],I=V*(.755+ce*1.12),ge=-.245-he*.84,Ae=new Ut(1,20,14);Ae.scale(.01,.018,.0035),Ae.translate(I,ge,.124),ue(Ae,U,3,"fingernail"),S([[I-.014,ge+.049,.107],[I,ge+.051,.111],[I+.014,ge+.049,.107]],.0013,x,3,"finger-crease")}S([[V*.71,-.032,.071],[V*.75,-.039,.077],[V*.794,-.032,.068]],.0016,x,3,"wrist-fold")}let N=[],k=_e[4].getAttribute("position");if(n){for(let V=0;V<k.count;V++){let Q=k.getX(V),fe=k.getY(V),ae=k.getZ(V),ce=ln(.25,.54,Math.abs(Q))*ln(.63,.97,fe),he=ln(.48,.72,Math.abs(Q))*(1-ln(.04,.42,fe)),I=ln(.5,.71,Math.abs(Q))*ln(.14,.38,fe)*(1-ln(.82,1.03,fe));k.setXYZ(V,Q*(1-.14*ce-.042*he-.045*I),fe-.105*ce,ae*(1-.11*ce-.09*I))}fu(_e[4],(V,Q)=>ln(.105,.25,Q)*(.46+.54*ln(.24,.58,Math.abs(V)))),fu(_e[5],(V,Q)=>ln(-1.56,-1.34,Q)*(1-ln(-.22,-.03,Q)))}for(let V=0;V<k.count;V++)N.push(Math.abs(k.getX(V))>.49?1:0);_e[4].setAttribute("seamRegion",new Ne(N,1));let z=O.clone(),le=new Cr({depthPacking:$s});o.push(z,le);let J=V=>{V.vertexShader=`attribute float seamRegion;varying vec2 garmentHemCoords;
`+V.vertexShader,V.vertexShader=V.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
garmentHemCoords=vec2(seamRegion,position.y);`),V.fragmentShader=`varying vec2 garmentHemCoords;
`+V.fragmentShader,V.fragmentShader=V.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if((garmentHemCoords.x<.5&&garmentHemCoords.y<.118)||(garmentHemCoords.x>=.5&&garmentHemCoords.y<`+(u?.798:.033).toFixed(3)+"))discard;")};z.onBeforeCompile=J,le.onBeforeCompile=J,z.customProgramCacheKey=()=>"sculpt-sewn-hem-"+(u?"tee":d?"tank":"jacket"),le.customProgramCacheKey=()=>"sculpt-sewn-depth-"+(u?"tee":d?"tank":"jacket");let ne=[];for(let V=0;V<k.count;V++){let Q=k.getX(V),fe=k.getY(V),ae=k.getZ(V),ce=.5+.5*Math.sin(27*fe+6*Q+2*Math.sin(17*Q+11*ae)),he=Math.exp(-((fe-.54)**2)/.034)*ln(.48,.68,Math.abs(Q)),I=.89+.055*ce+.13*he;ne.push(I,I,I*(1+.06*he))}_e[4].setAttribute("color",new Ne(ne,3)),z.vertexColors=!0;let Oe=ue(_e[4],z,(V,Q)=>Math.abs(V)>.52&&Q>.015?2:1,"shirt-body");Oe.customDepthMaterial=le;for(let V of[-1,1])d||G(V*(u?.57:.744),u?.773:.014,u?.01:.026,u?.165:.08,u?.161:.076,C,2,"sewn-sleeve-hem",u?.026:.019);let We=[];for(let V=0;V<64;V++){let Q=V/64*Math.PI*2;We.push([.183*Math.cos(Q),1.234-.034*Math.sin(Q)**2,.132*Math.sin(Q)])}S(We,.012,C,1,"ribbed-collar",!0),G(0,.097,.006,.415,.229,C,1,"sewn-shirt-hem",.021);function De(V,Q,fe=!0){let ae=fe?-1/0:1/0;for(let ce of i.children){if(!ce.name.startsWith("pants-")&&ce.name!=="shirt-body")continue;let he=ce.geometry.getAttribute("position"),I=ce.geometry.index.array;for(let ge=0;ge<I.length;ge+=3){let Ae=I[ge],j=I[ge+1],te=I[ge+2],Pe=he.getX(Ae),Se=he.getY(Ae),Ue=he.getX(j),Re=he.getY(j),we=he.getX(te),Ve=he.getY(te),je=(Re-Ve)*(Pe-we)+(we-Ue)*(Se-Ve);if(Math.abs(je)<1e-10)continue;let it=((Re-Ve)*(V-we)+(we-Ue)*(Q-Ve))/je,Ke=((Ve-Se)*(V-we)+(Pe-we)*(Q-Ve))/je,yt=1-it-Ke;if(it<-1e-4||Ke<-1e-4||yt<-1e-4)continue;let vt=he.getZ(Ae)*it+he.getZ(j)*Ke+he.getZ(te)*yt;(fe?vt>ae:vt<ae)&&(ae=vt)}}return Number.isFinite(ae)?ae:fe?.2:-.2}function nt(V,Q,fe,ae=!0,ce=.0016){return S(V.map(([he,I])=>[he,I,De(he,I,ae)+(ae?.0025:-.0065)]),ce,Q,4,fe)}if(ue(_e[5],L,4,"pants-body"),v!=null){let V=m("#19181b",.42,.16);b([[0,.122,.003,.383,.207],[0,.058,.003,.411,.212],[0,-.015,.002,.434,.221]],V,4,"champion-waistband",{rings:9,sides:48});let Q=new et(.152,.078,.023);Q.translate(0,.041,.225),ue(Q,Z,4,"champion-buckle");let fe=new et(.117,.047,.024);fe.translate(0,.041,.23),ue(fe,V,4,"champion-buckle-inset")}for(let V of[-1,1]){h?G(V*.245,-.676,-.02,.183,.174,L,4,"sewn-shorts-hem",.018):G(V*.41,-1.548,-.02,.102,.092,q,4,"sewn-pants-hem",.02),nt([[V*.32,-.035],[V*.36,-.13],[V*.392,-.23]],q,"front-pocket");let Q=[],fe=[],ae=[],ce=12,he=12;for(let Ae=0;Ae<=he;Ae++)for(let j=0;j<=ce;j++){let te=j/ce,Pe=Ae/he,Se=V*.24+(te-.5)*.15,Ue=-.055-Pe*(.155+.022*(1-Math.abs(te-.5)*2)),Re=De(Se,Ue,!1)-.002-.003*Math.sin(te*Math.PI)*Math.sin(Pe*Math.PI);if(Q.push(Se,Ue,Re),fe.push(te,Pe),j<ce&&Ae<he){let we=Ae*(ce+1)+j;ae.push(we,we+1,we+ce+1,we+1,we+ce+2,we+ce+1)}}let I=new ct;I.setAttribute("position",new Ne(Q,3)),I.setAttribute("uv",new Ne(fe,2)),I.setIndex(ae),ue(I,L,4,"rear-pocket-patch",!1);let ge=[[-.068,0],[.068,0],[.068,-.142],[0,-.163],[-.068,-.142],[-.068,0]].map(([Ae,j])=>[V*.24+Ae,-.061+j]);nt(ge,q,"rear-pocket-stitch",!1,.0012)}if(nt([[0,.08],[0,-.06],[.019,-.19]],q,"fly-stitch"),v==null&&!u&&!d&&!/Knit|Puffer|Hoodie/i.test(e.suit)){let V=/Bomber/i.test(e.suit),Q=V?C:m("#171b1d",.92),fe=m("#303432",.84),ae=[],ce=[],he=[],I=8,ge=36;for(let j=0;j<=ge;j++)for(let te=0;te<=I;te++){let Pe=.2+j/ge*.96,Se=(te/I-.5)*(V?.031:.15+.055*j/ge);if(ae.push(Se,Pe,De(Se,Pe,!0)+.006),ce.push(te/I,j/ge),te<I&&j<ge){let Ue=j*(I+1)+te;he.push(Ue,Ue+1,Ue+I+1,Ue+1,Ue+I+2,Ue+I+1)}}let Ae=new ct;Ae.setAttribute("position",new Ne(ae,3)),Ae.setAttribute("uv",new Ne(ce,2)),Ae.setIndex(he),ue(Ae,Q,1,"jacket-inner-shirt",!1);for(let j of[-1,1]){let te=[[j*.092,1.16],[j*.11,.95],[j*.105,.6],[j*.075,.2]].map(([Se,Ue])=>[Se,Ue,De(Se,Ue,!0)+.005]);S(te,.004,C,1,"jacket-front-edge");let Pe=[[j*.27,.59],[j*.35,.44]].map(([Se,Ue])=>[Se,Ue,De(Se,Ue,!0)+.003]);S(Pe,.003,C,1,"jacket-pocket-welt")}if(/Blazer|Dinner|Biker/i.test(e.suit)){for(let j of[-1,1]){let te=[[j*.1,1.19],[j*.2,1.02],[j*.105,.77],[j*.067,1.02]],Pe=te.flatMap(([Ue,Re])=>[Ue,Re,De(Ue,Re,!0)+.012]),Se=new ct;Se.setAttribute("position",new Ne(Pe,3)),Se.setIndex([0,1,2,0,2,3]),Se.computeVertexNormals(),ue(Se,O,1,"folded-lapel",!1),S(te.map(([Ue,Re])=>[Ue,Re,De(Ue,Re,!0)+.014]),.0014,C,1,"lapel-stitch")}for(let j of[.48,.31]){let te=new tt(.009,.009,.006,20);te.rotateX(Math.PI/2),te.translate(.1,j,De(.1,j,!0)+.008),ue(te,Z,1,"jacket-button",!1)}}else{if(["classic","ruby","midnight"].includes(e.suit))for(let j of[-1,1])S([[j*.53,1.04,.16],[j*.6,.8,.15],[j*.65,.56,.14],[j*.7,.28,.12]],.008,oe,2,"racing-sleeve-piping");for(let j=.22;j<1.15;j+=.026){let te=V?0:.08,Pe=new et(V?.015:.008,.008,.005);Pe.translate(te,j,De(te,j,!0)+.011),ue(Pe,Z,1,"zipper-tooth",!1)}if(V){for(let te of[-1,1]){let Pe=[[.16,1.16],[.25,1.1],[.35,1.01],[.42,.91]].map(([Se,Ue])=>[te*Se,Ue,De(te*Se,Ue,!0)+.004]);S(Pe,.0035,C,1,"raglan-seam")}let j=new Bt(.155,.023,12,64);j.rotateX(Math.PI/2),j.scale(1.16,1,.88),j.translate(0,1.218,.004),ue(j,C,1,"bomber-collar")}if(["classic","ruby","midnight"].includes(e.suit))for(let j=0;j<3;j++)for(let te=0;te<4;te++){let Pe=-.32+te*.033,Se=.92+j*.033,Ue=new Qt(.032,.032);Ue.translate(Pe,Se,De(Pe,Se,!0)+.004),ue(Ue,(j+te)%2?Q:oe,1,"club-checker-patch",!1)}}}if(/Hoodie/i.test(e.suit)){let V=new Ut(1,48,32,0,Math.PI*2,0,Math.PI*.68);V.scale(.24,.24,.16),V.rotateX(Math.PI/2),V.translate(0,1.08,-.2);let Q=O.clone();Q.side=Ht,o.push(Q),ue(V,Q,1,"folded-hood");for(let fe of[-1,1])S([[fe*.1,1.17,.16],[fe*.09,1.04,.23],[fe*.11,.88,.235]],.0035,oe,1,"hood-drawstring")}if(/Puffer/i.test(e.suit))for(let V=.26;V<1.17;V+=.14){let Q=[];for(let ae=0;ae<=24;ae++){let ce=-.37+ae*.74/24;Q.push([ce,V,De(ce,V,!0)+.004])}let fe=new It(new At(Q.map(ae=>new E(...ae))),32,.004,6,!1);ue(fe,C,1,"quilted-puffer-seam",!1)}if(e.necklace&&e.necklace!=="none"){let V=m(r.item("necklace",e.necklace).color,.26,.88),Q=new At([[-.16,1.24,.04],[-.16,1.14,.2],[-.13,.93,.26],[0,.82,.275],[.13,.93,.26],[.16,1.14,.2],[.16,1.24,.04],[0,1.25,-.145]].map(I=>new E(...I)),!0),fe=[],ae=[],ce=[];for(let I=0;I<56;I++){let ge=I/56,Ae=Q.getPointAt(ge),j=Q.getTangentAt(ge).normalize(),te=new E(Ae.x,0,Ae.z).normalize(),Pe=new E().crossVectors(te,j).normalize();te.crossVectors(j,Pe).normalize();let Se=new ut().makeBasis(j,Pe,te),Ue=new Dn().setFromRotationMatrix(Se);I%2&&Ue.multiply(new Dn().setFromAxisAngle(new E(1,0,0),Math.PI/2));let Re=/Beads|pearl/.test(e.necklace),we=Re?new Ut(.01,12,8):new Bt(.0105,.003,6,12);Re||we.scale(1.2,.8,1),we.applyQuaternion(Ue),we.translate(Ae.x,Ae.y,Ae.z);let Ve=we.getAttribute("position"),je=we.getAttribute("normal"),it=fe.length/3;fe.push(...Ve.array),ae.push(...je.array),ce.push(...Array.from(we.index.array,Ke=>Ke+it)),we.dispose()}let he=new ct;if(he.setAttribute("position",new Ne(fe,3)),he.setAttribute("normal",new Ne(ae,3)),he.setIndex(ce),ue(he,V,1,"interlocked-necklace-links"),!["silverChain","goldChain","blackBeads","pearl"].includes(e.necklace)){let I=e.necklace,ge=new Zt,Ae=I==="nicknameBling",j=Ae?.11:.045,te=Ae?.032:.055;I==="spadeDiamond"?(ge.moveTo(0,te),ge.bezierCurveTo(-.016,.028,-.069,0,-.041,-.026),ge.quadraticCurveTo(-.016,-.04,0,-.018),ge.quadraticCurveTo(.016,-.04,.041,-.026),ge.bezierCurveTo(.069,0,.016,.028,0,te),ge.lineTo(.016,-te),ge.lineTo(-.016,-te),ge.closePath()):I==="crownPendant"?(ge.moveTo(-j,-te),ge.lineTo(j,-te),ge.lineTo(j,te*.55),ge.lineTo(j*.48,0),ge.lineTo(0,te),ge.lineTo(-j*.48,0),ge.lineTo(-j,te*.55),ge.closePath()):(ge.moveTo(-j,-te),ge.lineTo(j,-te),ge.lineTo(j,te),ge.lineTo(-j,te),ge.closePath());let Pe=new Yt(ge,{depth:.008,bevelEnabled:!0,bevelSize:.003,bevelThickness:.002,bevelSegments:3});if(Pe.translate(0,.755,.279),ue(Pe,V,1,"necklace-pendant:"+I),["silverTag","acesPendant","poker21Pendant","nicknameBling"].includes(I)){let Se=document.createElement("canvas");Se.width=512,Se.height=192;let Ue=Se.getContext("2d");Ue.clearRect(0,0,512,192),Ue.fillStyle="#f7e7b5",Ue.font="bold 100px Arial",Ue.textAlign="center",Ue.textBaseline="middle",Ue.fillText(I==="nicknameBling"?e.patchText||"POKER21":I==="acesPendant"?"A\u2660 A\u2665":I==="silverTag"?"\u2660":"P21",256,100,480);let Re=new qt(Se);Re.colorSpace=_t,c.push(Re);let we=new Tt({map:Re,transparent:!0,alphaTest:.1,roughness:.32,metalness:.3});o.push(we);let Ve=new Qt(j*1.85,te*1.7);Ve.translate(0,.755,.291),ue(Ve,we,1,"pendant-engraving:"+I)}}}if(re&&!h){let I=function(ge,Ae,j){let te=j>0?-1/0:1/0;for(let Pe=0;Pe<he.length;Pe+=3){let Se=he[Pe],Ue=he[Pe+1],Re=he[Pe+2],we=ce.getY(Se),Ve=ce.getZ(Se),je=ce.getY(Ue),it=ce.getZ(Ue),Ke=ce.getY(Re),yt=ce.getZ(Re),vt=(it-yt)*(we-Ke)+(Ke-je)*(Ve-yt);if(Math.abs(vt)<1e-10)continue;let gt=((it-yt)*(ge-Ke)+(Ke-je)*(Ae-yt))/vt,Nt=((yt-Ve)*(ge-Ke)+(we-Ke)*(Ae-yt))/vt,Rt=1-gt-Nt;if(gt<-1e-4||Nt<-1e-4||Rt<-1e-4)continue;let mn=ce.getX(Se)*gt+ce.getX(Ue)*Nt+ce.getX(Re)*Rt;(j>0?mn>te:mn<te)&&(te=mn)}return Number.isFinite(te)?te:j*.42},V=m("#ffffff",.93);V.vertexColors=!0;let Q=new Je(r.item("pants",e.pants).color),fe=new Je("#e5e1d7"),ae=i.children.find(ge=>ge.name==="pants-body"),ce=ae.geometry.getAttribute("position"),he=ae.geometry.index.array;for(let ge of[-1,1]){let Ae=[],j=[],te=[];for(let Re=0;Re<=64;Re++)for(let we=0;we<=6;we++){let Ve=we/6*2-1,je=.05-Re/64*1.58,it=-.02+Ve*.041,Ke=I(je,it,ge)+ge*.0025,yt=Math.abs(Ve)<.5?Q:fe;if(Ae.push(Ke,je,it),j.push(yt.r,yt.g,yt.b),Re<64&&we<6){let vt=Re*7+we;te.push(vt,vt+1,vt+6+1,vt+1,vt+6+2,vt+6+1)}}let Ue=new ct;Ue.setAttribute("position",new Ne(Ae,3)),Ue.setAttribute("color",new Ne(j,3)),Ue.setIndex(te),Ue.computeVertexNormals(),V.side=Ht,ue(Ue,V,4,"club-pants-side-stripe",!1)}}if(/Cargo/i.test(e.pants))for(let V of[-1,1]){let Q=V*.3,fe=-.43,ae=De(Q,fe,!0)+.023,ce=new et(.15,.19,.035);ce.translate(Q,fe,ae),ue(ce,L,4,"cargo-thigh-pocket",!1);let he=new et(.17,.045,.015);he.translate(Q,fe+.08,ae+.024),ue(he,q,4,"cargo-pocket-flap",!1)}if(v==null&&e.patch&&e.patch!=="none"){let V=new qt(r.patchCanvas(e));V.colorSpace=_t,c.push(V);let Q=new Tt({map:V,roughness:.94,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-1});o.push(Q);let fe=[],ae=[],ce=[],he=12,I=6;for(let Ae=0;Ae<=I;Ae++)for(let j=0;j<=he;j++){let te=-.285+j/he*.235,Pe=.91-Ae/I*.088;if(fe.push(te,Pe,De(te,Pe,!0)+.004),ae.push(j/he,1-Ae/I),j<he&&Ae<I){let Se=Ae*(he+1)+j;ce.push(Se,Se+he+1,Se+1,Se+1,Se+he+1,Se+he+2)}}let ge=new ct;ge.setAttribute("position",new Ne(fe,3)),ge.setAttribute("uv",new Ne(ae,2)),ge.setIndex(ce),ge.computeVertexNormals(),ue(ge,Q,1,"sewn-word-patch",!1)}if(v!=null&&r.paintPrizeVest){let V=document.createElement("canvas");V.width=1024,V.height=1536;let Q=V.getContext("2d");Q.fillStyle=r.item("suit",e.suit).color,Q.fillRect(0,0,1024,1536),r.paintPrizeVest(Q,v),z.sheen=.42,z.sheenColor.set("#a39b9b"),z.sheenRoughness=.65,z.roughness=[.72,.8,.42,.56,.58,.47,.68,.58][v];let fe=m([12827112,13015107,9019322,12101236,14134880,15060112,13478753,12032089][v],.34,.53);for(let he of[-1,1])(v===7||v===6)&&S([[.211,1.173],[.174,1.02],[.115,.84],[.061,.675],[.003,.502]].map(([ge,Ae])=>[ge*he,Ae,De(ge*he,Ae)+.006]),.005,fe,1,"tuxedo-edge");if(v!==4&&v!==1)for(let he of[.43,.31,.19]){let I=new Ut(.021,14,9);I.scale(1,1,.48),I.translate(0,he,De(0,he)+.005),ue(I,fe,1,"champion-stud",!1)}let ae=new qt(V);ae.colorSpace=_t,ae.flipY=!1,c.push(ae),z.color.set(16777215),z.map=ae;let ce=Oe.geometry.getAttribute("bodyUv").clone();for(let he=0;he<ce.count;he++){let I=k.getX(he),ge=k.getY(he),Ae=k.getZ(he);ce.setXY(he,Math.abs(I)<.485&&Ae>0?.5+I*.385:I<0?.1:.9,(710-370*ge)/1536)}for(let he=0;he<ce.count;he++)k.getZ(he)<=0&&ce.setY(he,.07);Oe.geometry.setAttribute("uv",ce)}if(t&&!d&&v==null){let ae=document.createElement("canvas");ae.width=256,ae.height=192;let ce=ae.getContext("2d");ce.clearRect(0,0,ae.width,ae.height),ce.fillStyle="#f8db92",ce.strokeStyle="#f8db92",ce.lineWidth=6,ce.font="bold 104px Georgia",ce.textAlign="center",ce.fillText("\u2660",128,126);let he=new qt(ae);he.colorSpace=_t,c.push(he);let I=m("#ffffff",.91);I.map=he,I.alphaTest=.45,I.side=Ht;let ge=[],Ae=[],j=[],te=14,Pe=10;for(let Re=0;Re<=Pe;Re++)for(let we=0;we<=te;we++){let Ve=we/te,je=Re/Pe,it=(Ve*2-1)*.242,Ke=.975+(.64-.975)*je;if(ge.push(it,Ke,De(it,Ke,!1)-.039),Ae.push(1-Ve,1-je),we<te&&Re<Pe){let yt=Re*(te+1)+we;j.push(yt,yt+1,yt+te+1,yt+1,yt+te+2,yt+te+1)}}let Se=new ct;Se.setAttribute("position",new Ne(ge,3)),Se.setAttribute("uv",new Ne(Ae,2)),Se.setIndex(j),Se.computeVertexNormals();let Ue=ue(Se,I,1,"embroidered-city-back",!1);Ue.castShadow=Ue.receiveShadow=!1}for(let V of[-1,1]){let I=function(j,te,Pe){let Se=[],Ue=[],Re=[];for(let je=0;je<j.length;je++){let[it,Ke,yt,vt]=j[je];for(let gt=0;gt<=48;gt++){let Nt=gt/48*Math.PI*2;if(Se.push(ce+Ke*Math.cos(Nt),Pe==="leather-sneaker"?yt+(vt-yt)*Math.max(0,Math.sin(Nt)):(yt+vt)/2+(vt-yt)/2*Math.sin(Nt),it),Ue.push(gt/48,je/(j.length-1)),je<j.length-1&&gt<48){let Rt=je*49+gt;Re.push(Rt,Rt+1,Rt+48+1,Rt+1,Rt+48+2,Rt+48+1)}}}for(let je of[0,j.length-1]){let[it,,Ke,yt]=j[je],vt=je*49,gt=Se.length/3;Se.push(ce,(Ke+yt)/2,it),Ue.push(.5,je/(j.length-1));for(let Nt=0;Nt<48;Nt++)Re.push(gt,vt+(je===0?Nt+1:Nt),vt+(je===0?Nt:Nt+1))}let Ve=new ct;return Ve.setAttribute("position",new Ne(Se,3)),Ve.setAttribute("uv",new Ne(Ue,2)),Ve.setIndex(Re),Ve.computeVertexNormals(),ue(Ve,te,5,Pe,!1)},ge=function(j,te=0){let Pe=0;for(;Pe<he.length-2&&he[Pe+1][0]<j;)Pe++;let Se=he[Pe],Ue=he[Pe+1],Re=Math.max(0,Math.min(1,(j-Se[0])/(Ue[0]-Se[0]))),we=Se[1]+(Ue[1]-Se[1])*Re,Ve=Se[2]+(Ue[2]-Se[2])*Re,je=Se[3]+(Ue[3]-Se[3])*Re;return Ve+(je-Ve)*Math.sqrt(Math.max(0,1-(te/we)**2))},Q=/Chelsea|combat|desert|hiking|canvasHigh/i.test(e.shoes),fe=/Oxford|Loafer|Brogue/i.test(e.shoes),ae=/Chelsea|Loafer/i.test(e.shoes),ce=V*.41,he=[[-.115,.06,-1.8,-1.61],[-.09,.112,-1.815,-1.54],[-.035,.132,-1.815,-1.53],[.04,.138,-1.815,-1.56],[.115,.145,-1.815,-1.615],[.2,.152,-1.815,-1.665],[.28,.156,-1.815,-1.686],[.36,.149,-1.815,-1.699],[.415,.115,-1.81,-1.72],[.443,.058,-1.8,-1.755],[.448,.004,-1.785,-1.78]];if(n)for(let j of he){let te=ln(.25,.445,j[0])+1-ln(-.115,-.05,j[0]);j[1]*=1-.18*te}if(Q)for(let j of he)j[0]<.06&&(j[3]+=.19*(1-Math.max(0,j[0])/.12));fe&&(oe.color.set("#302923"),K.color.set("#1b1918")),I(he,X,"leather-sneaker"),I([[-.124,.065,-1.848,-1.805],[-.1,.124,-1.853,-1.798],[-.02,.145,-1.855,-1.798],[.16,.158,-1.855,-1.798],[.32,.164,-1.855,-1.798],[.4,.137,-1.85,-1.798],[.445,.078,-1.835,-1.805],[.459,.004,-1.822,-1.817]],oe,"rubber-midsole"),I([[-.122,.065,-1.865,-1.845],[-.09,.124,-1.87,-1.846],[.02,.145,-1.87,-1.846],[.2,.156,-1.87,-1.846],[.34,.158,-1.867,-1.846],[.42,.125,-1.856,-1.841],[.453,.055,-1.837,-1.824],[.458,.003,-1.826,-1.821]],K,"outsole");for(let j of[-1,1]){S([[ce+j*.098,-1.558,-.045],[ce+j*.135,-1.63,.08],[ce+j*.154,-1.735,.275],[ce+j*.125,-1.765,.392]],.003,$,5,"quarter-panel-seam"),S([[ce+j*.093,-1.579,-.04],[ce+j*.131,-1.65,.1],[ce+j*.148,-1.752,.275]],.0013,oe,5,"quarter-stitch");for(let te=0;te<(ae?0:6);te++){let Pe=.06+te*.042,Se=ge(Pe,.06)+.002,Ue=new Bt(.0055,.0018,6,12);Ue.rotateX(-.95),Ue.translate(ce+j*.06,Se,Pe),ue(Ue,$,5,"lace-eyelet",!1)}}for(let j=0;j<(ae?0:6);j++){let te=.062+j*.042;S([[ce-.06,ge(te,.06)+.004,te],[ce,ge(te+.009)+.005,te+.009],[ce+.06,ge(te,.06)+.004,te]],.0032,oe,5,"woven-lace"),S([[ce+.06,ge(te+.004,.06)+.005,te+.004],[ce,ge(te+.012)+.006,te+.012],[ce-.06,ge(te+.004,.06)+.005,te+.004]],.0032,oe,5,"woven-lace-cross")}ae&&S([[ce-.1,ge(.14,.1)+.006,.14],[ce,ge(.14)+.009,.14],[ce+.1,ge(.14,.1)+.006,.14]],.008,$,5,"slip-on-vamp-band"),S([[ce-.108,-1.777,.29],[ce-.12,-1.762,.36],[ce,-1.749,.421],[ce+.12,-1.762,.36],[ce+.108,-1.777,.29]],.0018,oe,5,"toe-stitch");let Ae=new et(.065,.1,.018);Ae.translate(ce,-1.6,-.107),ue(Ae,$,5,"heel-pull-tab",!1);for(let j=0;j<12;j++)for(let te of[-1,1])S([[ce+te*.15,-1.827,.02+j*.027],[ce+te*.15,-1.842,.02+j*.027]],.0013,K,5,"sole-groove")}function dt(V,Q,fe,ae,ce=.024){let he=V.geometry.getAttribute("position"),I=V.geometry.getAttribute("normal"),ge=[],Ae=[],j=[];for(let Se=0;Se<Q;Se++){let Ue=Math.floor(Pi(Se+fe*521)*he.count),Re=new E().fromBufferAttribute(he,Ue),we=new E().fromBufferAttribute(I,Ue);if(ae&&!ae(Re,we))continue;let Ve=new E(.08*Math.sin(Se*2.1),-1,.1*Math.cos(Se*1.3));Ve.addScaledVector(we,-Ve.dot(we)).normalize();let je=new E().crossVectors(we,Ve).normalize(),it=ce*(.65+Pi(Se*2.7)*.75),Ke=35e-5+Pi(Se*3.1)*4e-4,yt=ge.length/3,vt=Re.y<1.53&&fe===6?Pi(Se*2.2)>.5:!1,gt=new Je(vt?"#5d554b":"#362b23").multiplyScalar(.75+Pi(Se*8.7)*.35);for(let Nt=0;Nt<4;Nt++){let Rt=Nt/3,mn=Re.clone().addScaledVector(we,.001+it*.3*Math.sin(Rt*Math.PI/2)).addScaledVector(Ve,it*Rt);for(let gn of[-1,1]){let qn=mn.clone().addScaledVector(je,gn*Ke*(1-Rt*.92));ge.push(qn.x,qn.y,qn.z),Ae.push(gt.r,gt.g,gt.b)}if(Nt<3){let gn=yt+Nt*2;j.push(gn,gn+1,gn+2,gn+1,gn+3,gn+2)}}}if(!ge.length)return;let te=new ct;te.setAttribute("position",new Ne(ge,3)),te.setAttribute("color",new Ne(Ae,3)),te.setIndex(j),te.computeVertexNormals();let Pe=ue(te,Le,fe,"individual-fur-strands",!1);Pe.castShadow=!1}if(g){let V=i.children.find(Q=>Q.name==="sculpt-cranium");dt(V,3800,6,(Q,fe)=>!(Q.z>.12&&Q.y>1.33&&Q.y<1.78&&Math.abs(Q.x)<.235)&&(!e.hair||e.hair==="hairNatural"||Q.y<1.76),.027)}let xt=i.children.filter(V=>V.name.startsWith("fur-arm-")||V.name.startsWith("fur-leg-"));for(let V of xt){let Q=V.name.startsWith("fur-arm");dt(V,1800,Q?2:4,fe=>Q?fe.y<(d?1.1:u?.8:.015):h&&fe.y<-.68,.021)}if(v==null&&(u||d)){let V={...e,hair:"hairNatural",glasses:"none",watch:"none",ring:"none",necklace:"none",body:"bodyNormal",helmet:"none",hat:"none",patch:"none"};await r.loadWardrobe(V);let Q=new Image;Q.src="./assets/player-hall/standing-monkey-v1.webp",await Q.decode();let fe=r.renderCharacter(Q,V),ae=document.createElement("canvas");ae.width=1024,ae.height=1536;let ce=ae.getContext("2d",{willReadFrequently:!0});ce.drawImage(fe,0,1536-fe.height);let he=ce.getImageData(0,0,1024,1536);for(let we=0;we<1536;we++)for(let Ve=0;Ve<1024;Ve++){let je=(we*1024+Ve)*4,it=he.data[je]/255,Ke=he.data[je+1]/255,yt=he.data[je+2]/255,vt=(it+Ke+yt)/3,gt=Math.max(ln(.23,.5,vt),ln(.15,.3,it)*ln(.02,.12,it-Ke));he.data[je+3]*=Ve>340&&Ve<684&&we>315&&we<663?gt:0}ce.putImageData(he,0,0);let I=new qt(ae);I.colorSpace=_t,I.anisotropy=4,c.push(I);let ge=new Tt({map:I,transparent:!0,alphaTest:.03,depthWrite:!1,roughness:.96,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-1});o.push(ge);let Ae=i.children.find(we=>we.name==="shirt-body"),j=Ae.geometry.clone(),te=j.getAttribute("position"),Pe=j.getAttribute("normal"),Se=[],Ue=[];for(let we=0;we<te.count;we++)Se.push(.5+te.getX(we)/2.55,.5+te.getY(we)/3.825),te.setXYZ(we,te.getX(we)+Pe.getX(we)*.001,te.getY(we)+Pe.getY(we)*.001,te.getZ(we)+Pe.getZ(we)*.001);let Re=j.index.array;for(let we=0;we<Re.length;we+=3)Re.slice(we,we+3).every(Ve=>te.getZ(Ve)>.03)&&Ue.push(...Re.slice(we,we+3));j.setAttribute("uv",new Ne(Se,2)),j.setIndex(Ue),ue(j,ge,1,"screen-printed-shirt",!1)}if(p){for(let Ae of[...i.children])Ae.name.startsWith("ear-")&&Ae.removeFromParent();let V=m(r.item("helmet",e.helmet).color,.25,.45,!0);V.clearcoat=.7,V.clearcoatRoughness=.16;let Q=m("#152731",.1,.55,!0);Q.clearcoat=1,Q.transparent=!0,Q.opacity=.91,Q.side=Ht,ue(_e[6],V,6,"helmet-shell",!1),S([[-.28,1.43,.16],[-.2,1.39,.3],[0,1.36,.36],[.2,1.39,.3],[.28,1.43,.16]],.03,V,6,"helmet-chin-bar");let fe=[],ae=[],ce=[],he=48,I=20;for(let Ae=0;Ae<=I;Ae++)for(let j=0;j<=he;j++){let te=(j/he-.5)*1.9,Pe=(Ae/I-.5)*2.4,Se=new E(.35*Math.sin(te),1.665+.26*Math.sin(Pe),.2+.19*Math.cos(te)*Math.cos(Pe));if(e.visor==="open"&&Se.sub(new E(0,1.84,.13)).applyAxisAngle(new E(1,0,0),-1.1).add(new E(0,1.84,.13)),fe.push(Se.x,Se.y,Se.z),ae.push(j/he,Ae/I),j<he&&Ae<I){let Ue=Ae*(he+1)+j;ce.push(Ue,Ue+1,Ue+he+1,Ue+1,Ue+he+2,Ue+he+1)}}let ge=new ct;ge.setAttribute("position",new Ne(fe,3)),ge.setAttribute("uv",new Ne(ae,2)),ge.setIndex(ce),ge.computeVertexNormals(),ue(ge,Q,6,"hinged-helmet-visor",!1);for(let Ae of[-1,1]){let j=new tt(.027,.027,.012,32);j.rotateZ(Math.PI/2),j.translate(Ae*.327,1.73,.035),ue(j,Z,6,"visor-hinge",!1);for(let te=0;te<4;te++)R(w,[Ae*.322,1.48+te*.022,-.02],[.007,.006,.036],6,"helmet-vent")}S([[0,1.9,-.2],[0,2.007,-.05],[0,1.995,.15],[0,1.91,.245]],.015,Z,6,"helmet-racing-stripe")}if(n&&g)for(let V of i.children){let Q=V.geometry?.getAttribute("position"),fe=V.geometry?.getAttribute("surface");if(!Q||!fe)continue;let ae=V.name.startsWith("ear-"),ce=!1;for(let he=0;he<Q.count;he++){let I=fe.getX(he);if(I!==6&&I!==10)continue;let ge=Q.getX(he),Ae=Q.getY(he),j=Q.getZ(he);if(ae)ge=Math.sign(ge)*(.254+(Math.abs(ge)-.295)*.68),Ae=1.616+(Ae-1.674)*.75+(Math.abs(ge)-.254)*.24,j=.032+(j-.069)*.75;else{let te=1-ln(.012,.176,j),Pe=ln(1.61,1.91,Ae),Se=1-ln(1.34,1.58,Ae);ge*=1-te*(.105*Pe+.038*Se),Ae-=te*(.033*Pe+.018*Se),j*=1-.055*te*Pe}Q.setXYZ(he,ge,Ae,j),ce=!0}ce&&(Q.needsUpdate=!0,V.geometry.computeVertexNormals(),V.geometry.computeBoundingSphere())}let Ot=rf(s,e,r),Pt=of(s,{...e,sculptHairOffset:.025,sculptHairDepth:-.075,sculptHairTexture:be}),St=lf(s,{...e,helmet:g?"none":e.helmet,sculptEyewearDepth:-.025},r),Ye=e.watch&&e.watch!=="none"?cf(e.watch,r.item("watch",e.watch).color):null;Ye&&(i.add(Ye.group),s.attach(Ye.group,"rightWrist"));let mt=e.villaJewels;if(mt){let V={1:11825731,5:12504027,10:16760120,25:7657983,50:10570730,100:3621981,250:16531545,500:1633208};mt.arms.forEach((Q,fe)=>Q.forEach((ae,ce)=>{let he=fe?1:-1,I=.012+ce*.036+(fe&&Ye?.092:0),ge=new ke;ge.name="champion-"+ae,ge.position.set(he*(.747-.18*I),I,.031),ge.rotation.z=he*.16;let Ae=new Bt(.098+I*.064,.015,10,40);Ae.rotateX(Math.PI/2);let j=new Tt({color:V[ae],metalness:.61,roughness:.25}),te=new Tt({color:16768918,metalness:.55,roughness:.21}),Pe=new Ar(.012);a.push(Ae,Pe),o.push(j,te),ge.add(new Qe(Ae,j));for(let Se=-2;Se<=2;Se++){let Ue=new Qe(Pe,te);Ue.position.set(.103*Math.sin(Se*.36),0,(.101+I*.064)*Math.cos(Se*.36)),ge.add(Ue)}i.add(ge),s.attach(ge,fe?"rightWrist":"leftWrist")}))}let Ct=mt?.ring!=null?mu(["#ac38df","#159858","#2567df","#23dbf7","#eb253c","#ff8313","#ffcc23","#111c23"][mt.ring],"villa"+mt.ring):e.ring&&e.ring!=="none"?mu(r.item("ring",e.ring).color,e.ring):null;return Ct&&(mt?.ring!=null&&Ct.group.children[0].material.color.set(mt.gold?"#ffbf35":"#cbd7df"),i.add(Ct.group),s.attach(Ct.group,"rightHand")),n&&!p&&s.bones.head.scale.set(.78,.81,.8),s.setRelaxedPose(!0),{root:i,rig:s,geometries:a,materials:o,textures:c,dispose(){Ot.dispose(),Pt.dispose(),St.dispose(),Ye?.dispose(),Ct?.dispose(),a.forEach(V=>V.dispose()),o.forEach(V=>V.dispose()),c.forEach(V=>V.dispose()),s.dispose()}}}async function uf(r,e,t={}){let n=await hf(window.PokerGarage,e),{root:i,rig:s}=n,a=new Hn;a.add(i);{a.add(new ci("#fff0d4","#283849",2.1));let K=new Xn("#fff0dc",3.5);K.position.set(-2,4,5),a.add(K);let Z=new Xn("#9cc3ed",1.2);Z.position.set(3,1,-2),a.add(Z)}let o=new xi({alpha:!0,antialias:!0});o.setPixelRatio(Math.min(devicePixelRatio,2)),o.outputColorSpace=_t,o.toneMapping=vi,o.toneMappingExposure=1.05;let c=null;if(o.shadowMap){o.shadowMap.enabled=!0,o.shadowMap.type=Xs;let K=a.children.find(Ie=>Ie.isDirectionalLight);K.castShadow=!0,K.shadow.mapSize.set(1024,1024),K.shadow.normalBias=.012,K.shadow.bias=-15e-5,K.shadow.camera.left=-2,K.shadow.camera.right=2,K.shadow.camera.top=2.2,K.shadow.camera.bottom=-2.2;let Z=new Qe(new Qt(8,8),new Qr({opacity:.2}));Z.rotation.x=-Math.PI/2,Z.position.y=-1.875,Z.receiveShadow=!0,a.add(Z),n.geometries.push(Z.geometry),n.materials.push(Z.material);let re=new Hn;re.background=new Je("#333842");for(let[Ie,_e,be,xe,me,Y]of[[0,4,0,5,.1,3],[-3,2,2,.1,3,2],[3,1,-2,.1,2,3]]){let ue=new Qe(new et(xe,me,Y),new dn({color:"#ffffff"}));ue.position.set(Ie,_e,be),re.add(ue)}let Le=new Dr(o);c=Le.fromScene(re,.05),a.environment=c.texture,a.environmentIntensity=.55,Le.dispose(),re.traverse(Ie=>{Ie.geometry?.dispose(),Ie.material?.dispose()})}r.append(o.domElement),o.domElement.setAttribute("role","img"),o.domElement.setAttribute("aria-label","\u041E\u0431\u044A\u0451\u043C\u043D\u044B\u0439 \u041F\u043E\u043A\u0435\u0440\u043C\u0430\u043D\u043A\u0438: \u0432\u0440\u0430\u0449\u0430\u0439\u0442\u0435 \u043F\u0435\u0440\u0435\u0442\u0430\u0441\u043A\u0438\u0432\u0430\u043D\u0438\u0435\u043C");let l=new on(30,1,.1,30);l.position.set(0,0,9);let h=t.yaw||0,u=t.pitch||0,d=null,p,v=!1,g=!1,f=0,m=window.matchMedia?.("(prefers-reduced-motion: reduce)"),y="full",_=t.focusOrbit||null,x=2.05,M=0,w=0;function P(K){K=["watch","ring"].includes(K)?K:"full",K!==y&&(K!=="full"?(_=_||{yaw:h,pitch:u},t.focusOrbit=_,h=0,u=0):_&&(h=_.yaw,u=_.pitch,_=null,delete t.focusOrbit),t.yaw=h,t.pitch=u,y=K,r.dataset.focus=y)}function D(K){let Z=r.clientWidth/Math.max(1,r.clientHeight),re=y!=="full",Le=y==="ring",Ie=re?Math.max(Le?.25:.4,(Le?.18:.3)/Z):Math.max(2.4,1.17/Z),_e=re?.76*Math.cos(h)+.1*Math.sin(h):0,be=re?(Le?-.27:.04)*Math.cos(u)-(.1*Math.cos(h)-.76*Math.sin(h))*Math.sin(u):-.22,xe=1-Math.exp(-K*12);x+=(Ie-x)*xe,M+=(_e-M)*xe,w+=(be-w)*xe,l.aspect=Z;let me=x/Math.tan(l.fov*Math.PI/360);l.position.set(M,w+x*.16,me),l.lookAt(M,w,0),l.updateProjectionMatrix()}let U=()=>{!r.clientWidth||!r.clientHeight||(D(1),o.setSize(r.clientWidth,r.clientHeight,!1))},O=new ResizeObserver(U);O.observe(r),U();let C=K=>{g=!1,d={id:K.pointerId,x:K.clientX,y:K.clientY},r.setPointerCapture(K.pointerId),K.preventDefault()},L=K=>{!d||d.id!==K.pointerId||(h+=(K.clientX-d.x)*.012,u=Math.max(-.35,Math.min(.35,u+(K.clientY-d.y)*.006)),d.x=K.clientX,d.y=K.clientY)},q=()=>{d=null},X=K=>{["ArrowLeft","ArrowRight"].includes(K.key)&&(h+=K.key==="ArrowLeft"?-.15:.15,K.preventDefault())};r.addEventListener("pointerdown",C),r.addEventListener("pointermove",L),r.addEventListener("pointerup",q),r.addEventListener("pointercancel",q),r.addEventListener("keydown",X);function $(K=0){if(v)return;if(!r.isConnected){oe();return}g&&!d&&f&&(h+=Math.min(.05,(K-f)/1e3)*.35);let Z=!m?.matches&&!d&&y==="full"?1:0,re=f?Math.min(.05,(K-f)/1e3):.016;s.update(K/1e3,Z,re),D(re),f=K,i.rotation.set(u,h,0),t.yaw=h,t.pitch=u,r.dataset.yaw=String(h),o.render(a,l),t.snapshotOnly||(p=requestAnimationFrame($))}return $(),{state:t,setFocus:P,snapshot(){D(1),i.rotation.set(u,h,0),o.render(a,l);let K=document.createElement("canvas");return K.width=o.domElement.width,K.height=o.domElement.height,K.getContext("2d").drawImage(o.domElement,0,0),K},setYaw(K){h=K,t.snapshotOnly&&(D(1),$())},setAutoRotate(K){g=!!K},dispose:oe};function oe(){if(!v){v=!0,cancelAnimationFrame(p),O.disconnect();for(let[K,Z]of[["pointerdown",C],["pointermove",L],["pointerup",q],["pointercancel",q],["keydown",X]])r.removeEventListener(K,Z);n.dispose(),c?.dispose(),o.dispose(),o.forceContextLoss(),o.domElement.remove()}}}window.pokerCreateCharacter3D=function(r,e,t={}){let n=window.PokerGarage,i=new Hn,s=new ke;i.add(s);let a=new xi({alpha:!0,antialias:!0});a.setPixelRatio(Math.min(devicePixelRatio,2)),a.outputColorSpace=_t,a.toneMapping=vi,r.append(a.domElement),a.domElement.setAttribute("role","img"),a.domElement.setAttribute("aria-label","3D-\u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436: \u043F\u043E\u0442\u044F\u043D\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C");let o=new on(34,1,.1,40);i.add(new ci("#dcecff","#50402b",2));for(let[Y,ue,R,S]of[[3,6,5,4],[-3,3,-3,3]]){let H=new Xn("#fff0dd",S);H.position.set(Y,ue,R),i.add(H)}let c=document.createElement("canvas");c.width=c.height=128;let l=c.getContext("2d");l.fillStyle="#999999",l.fillRect(0,0,128,128);for(let Y=0;Y<128;Y+=2)l.fillStyle=Y%4?"#808080":"#b0b0b0",l.fillRect(0,Y,128,1);for(let Y=0;Y<128;Y+=3)l.fillStyle="#888888",l.fillRect(Y,0,1,128);let h=new qt(c);h.wrapS=h.wrapT=bn,h.repeat.set(8,8);let u=(Y,ue=0,R=.7)=>new Tt({color:Y,metalness:ue,roughness:R}),d=u("#32251d"),p=u("#96715a"),v=u("#11161b"),g=u("#e0dfd4"),f=u("#d9ac4c",.8,.25),m=u("#a22c3b"),y=u("#171b20"),_=u("#171b20"),x=u("#826222",.9,.18);for(let Y of[m,y,v])Y.bumpMap=h,Y.bumpScale=.012;function M(Y,ue,R,S,H,G,b,N=s){let k=new Qe(new Ut(1,40,28),Y);return k.position.set(ue,R,S),k.scale.set(H,G,b),N.add(k),k}function w(Y,ue,R,S,H=S){let G=new E(...ue),b=new E(...R),N=b.clone().sub(G),k=new Qe(S>.1?new Gs((S+H)/2,Math.max(.01,N.length()-(S+H)),10,32):new tt(H,S,N.length(),16),Y);return k.position.copy(G.add(b).multiplyScalar(.5)),k.quaternion.setFromUnitVectors(new E(0,1,0),N.normalize()),s.add(k),k}M(y,0,1.64,0,.47,.36,.26),M(m,0,2.32,0,.59,.65,.32),M(v,0,2.35,.29,.27,.49,.055);for(let Y of[-1,1]){w(y,[Y*.27,1.67,0],[Y*.29,.92,.015],.23,.25),M(y,Y*.29,.92,.015,.23,.24,.24),w(y,[Y*.29,.94,.015],[Y*.32,.28,0],.16,.22),w(g,[Y*.45,1.55,.03],[Y*.48,.36,.03],.025,.032),M(_,Y*.32,.18,.15,.22,.19,.39),M(g,Y*.32,.075,.15,.235,.065,.4),M(g,Y*.32,.27,.12,.135,.08,.2);for(let ue=0;ue<5;ue++)w(g,[Y*.32-.1,.29,.08+ue*.04],[Y*.32+.1,.29,.08+ue*.04],.009);M(m,Y*.55,2.63,0,.26,.27,.29),w(m,[Y*.57,2.63,0],[Y*.76,2.12,.02],.19,.23),M(m,Y*.76,2.12,.02,.19,.2,.2),w(m,[Y*.76,2.12,.02],[Y*.88,1.65,.08],.13,.18),w(g,[Y*.71,2.6,.15],[Y*.99,1.72,.15],.035),M(v,Y*.88,1.67,.08,.145,.09,.15),M(d,Y*.89,1.48,.1,.16,.22,.12);for(let ue=0;ue<4;ue++)M(p,Y*(.79+ue*.065),1.36,.15,.035,.13,.045);M(p,Y*.75,1.48,.2,.06,.12,.06)}M(d,0,3.04,0,.25,.27,.24),M(d,0,3.39,0,.36,.43,.31);for(let Y of[-1,1])M(p,Y*.36,3.4,.01,.12,.17,.09),M(d,Y*.36,3.4,.065,.065,.1,.035),M(p,Y*.15,3.43,.258,.15,.12,.075),M(v,Y*.14,3.44,.32,.045,.035,.02),M(g,Y*.13,3.45,.335,.009,.01,.006),M(d,Y*.15,3.53,.28,.18,.05,.07);M(p,0,3.23,.27,.26,.18,.13),M(p,0,3.34,.34,.14,.08,.08),M(v,0,3.17,.375,.17,.017,.018),M(p,0,3.13,.36,.17,.035,.025);let P=new ke;s.add(P),M(v,0,3.51,-.02,.41,.42,.35,P),M(f,0,3.64,.015,.07,.3,.36,P);for(let Y of[-1,1])M(v,Y*.32,3.29,.015,.1,.31,.24,P),M(f,Y*.39,3.43,.07,.025,.05,.05,P);let D=M(x,0,3.44,.27,.38,.19,.14,P);for(let Y of[-1,1])w(v,[Y*.28,2.88,.25],[Y*.1,2.58,.33],.035),w(v,[Y*.3,2.28,.3],[Y*.39,2.09,.26],.018);for(let Y=0;Y<6;Y++)M(f,0,2.03+Y*.14,.35,.015,.015,.01);let U=document.createElement("canvas");U.width=512,U.height=256;let O=U.getContext("2d"),C=new qt(U);C.colorSpace=_t;let L=new Qe(new Qt(.28,.12),new Tt({map:C,roughness:.9}));L.position.set(-.27,2.46,.317),s.add(L);let q=new ke;for(let Y=0;Y<3;Y++)for(let ue=0;ue<5;ue++){let R=new Qe(new Qt(.048,.048),(ue+Y)%2?v:g);R.position.set(-.36+ue*.048,2.62+Y*.048,.318),q.add(R)}s.add(q);function X(Y){m.color.set(n.item("suit",Y.suit).color),y.color.set(n.item("pants",Y.pants).color),_.color.set(n.item("shoes",Y.shoes).color),P.visible=Y.helmet!=="none",D.position.y=Y.visor==="open"?3.71:3.44,D.rotation.x=Y.visor==="open"?-.8:0,L.visible=Y.patch!=="none",O.fillStyle="#22282b",O.fillRect(0,0,512,256),O.strokeStyle="#c9af74",O.lineWidth=12,O.strokeRect(8,8,496,240),O.fillStyle="#eee0b5",O.font="bold 72px Arial",O.textAlign="center",O.fillText(Y.patch==="name"?Y.patchText||"\u0412\u0410\u0428\u041D\u0418\u041A":Y.patch==="sevenTwo"?"7\u2660 2\u2665":"A\u2660 A\u2665",256,150,460),C.needsUpdate=!0}X(e),t.yaw??=0,t.pitch??=.07;let $=null,oe,K=!1;function Z(){let Y=r.clientWidth,ue=r.clientHeight;!Y||!ue||(a.setSize(Y,ue,!1),o.aspect=Y/ue,o.updateProjectionMatrix())}let re=new ResizeObserver(Z);re.observe(r),Z();let Le=Y=>{$={id:Y.pointerId,x:Y.clientX,y:Y.clientY},r.setPointerCapture(Y.pointerId),Y.preventDefault()},Ie=Y=>{!$||$.id!==Y.pointerId||(t.yaw-=(Y.clientX-$.x)*.012,t.pitch=Math.max(-.3,Math.min(.5,t.pitch+(Y.clientY-$.y)*.006)),$.x=Y.clientX,$.y=Y.clientY)},_e=()=>{$=null},be=Y=>{(Y.key==="ArrowLeft"||Y.key==="ArrowRight")&&(t.yaw+=Y.key==="ArrowLeft"?.15:-.15,Y.preventDefault())};r.addEventListener("pointerdown",Le),r.addEventListener("pointermove",Ie),r.addEventListener("pointerup",_e),r.addEventListener("pointercancel",_e),r.addEventListener("keydown",be);function xe(){if(K)return;K=!0,cancelAnimationFrame(oe),re.disconnect();for(let[ue,R]of[["pointerdown",Le],["pointermove",Ie],["pointerup",_e],["pointercancel",_e],["keydown",be]])r.removeEventListener(ue,R);let Y=new Set;i.traverse(ue=>{ue.geometry?.dispose(),ue.material&&Y.add(ue.material)});for(let ue of Y)ue.dispose();C.dispose(),h.dispose(),a.dispose(),a.domElement.remove()}function me(){if(K)return;if(!r.isConnected||r.closest("dialog")&&!r.closest("dialog").open){xe();return}let Y=Math.max(7.3,2.6/o.aspect);o.position.set(Math.sin(t.yaw)*Math.cos(t.pitch)*Y,1.95+Math.sin(t.pitch)*Y,Math.cos(t.yaw)*Math.cos(t.pitch)*Y),o.lookAt(0,1.95,0),a.render(i,o),r.dataset.yaw=String(t.yaw),oe=requestAnimationFrame(me)}return me(),{update:X,dispose:xe,state:t}};function vu(r){let e=new ke;e.name="sport-brakes-"+r;let t=r==="stock",n=r==="ceramic",i=(U,O,C)=>new Jt({color:U,metalness:O,roughness:C,clearcoat:.3,clearcoatRoughness:.2}),s=i("#c1cad0",.88,.3),a=i("#202831",.65,.44),o=i(n?"#62676b":"#aab4bd",n?.3:.85,n?.7:.32),c=i(t?"#56616c":r==="red"?"#cf192c":r==="gold"?"#d6a43c":"#dfc550",.5,.29),l=(U,O,C=0,L=0,q=0)=>{let X=new Qe(U,O);return X.position.set(C,L,q),X.castShadow=X.receiveShadow=!0,e.add(X),X},h=(U,O,C,L=!0)=>{let q=new Wn;return q.absarc(O,C,U,0,Math.PI*2,L),q},u=t?.395:.437,d=new Zt;if(d.absarc(0,0,u,0,Math.PI*2,!1),d.holes.push(h(.181,0,0)),!t)for(let U=0;U<24;U++)for(let[O,C]of[[.28,0],[.36,.045]]){let L=U*Math.PI/12+C;d.holes.push(h(n?.009:.011,Math.cos(L)*O,Math.sin(L)*O))}for(let U of[0,.033])l(new Yt(d,{depth:.008,bevelEnabled:!1,curveSegments:t?64:12}),o,0,0,U);let p=new et(.22,.014,.025),v=new Zr(p,a,32),g=new ut;for(let U=0;U<32;U++){let O=U*Math.PI/16;g.compose(new E(Math.cos(O)*.31,Math.sin(O)*.31,.021),new Dn().setFromAxisAngle(new E(0,0,1),O+.18),new E(1,1,1)),v.setMatrixAt(U,g)}e.add(v);let f=l(new tt(.184,.16,.045,48),a,0,0,.018);f.rotation.x=Math.PI/2;let m=l(new tt(.095,.11,.055,32),s,0,0,.035);m.rotation.x=Math.PI/2;for(let U=0;U<10;U++){let O=U*Math.PI/5,C=l(new tt(.017,.017,.015,12),s,Math.cos(O)*.18,Math.sin(O)*.18,.05);C.rotation.x=Math.PI/2;let L=l(new tt(.009,.009,.018,6),a,Math.cos(O)*.18,Math.sin(O)*.18,.058);L.rotation.x=Math.PI/2}for(let U of[.235,.26,.31,.335,.39,.414])if(U<u){let O=l(new Bt(U,.0012,3,96),a,0,0,.042);O.castShadow=!1}if(!t)for(let U=0;U<8;U++){let O=U*Math.PI/4,C=[.25,.29,.34,.395].map((q,X)=>new E(Math.cos(O+X*.075)*q,Math.sin(O+X*.075)*q,.043)),L=l(new It(new At(C),12,.0024,3,!1),a);L.castShadow=!1}let y=new Zt;y.moveTo(-.08,-.2),y.quadraticCurveTo(-.13,-.15,-.115,-.06),y.lineTo(-.115,.1),y.quadraticCurveTo(-.12,.19,-.05,.215),y.lineTo(.055,.19),y.quadraticCurveTo(.11,.14,.105,.06),y.lineTo(.105,-.1),y.quadraticCurveTo(.1,-.19,.04,-.21),y.closePath();let _=l(new Yt(y,{depth:.065,bevelEnabled:!0,bevelSize:.013,bevelThickness:.012,bevelSegments:3,curveSegments:16}),c,.323,.005,.011);t&&_.scale.set(.8,.8,.8),l(new et(.09,.31,.032),a,.27,0,.005);for(let U of[-.125,0,.125]){let O=l(new tt(.055,.055,.028,24),c,.354,U,.07);O.rotation.x=Math.PI/2}for(let U of[-.155,.155]){let O=l(new tt(.014,.014,.025,6),s,.325,U,.094);O.rotation.x=Math.PI/2}let x=document.createElement("canvas");x.width=128,x.height=384;let M=x.getContext("2d");M.fillStyle="#f5f0df",M.translate(64,192),M.rotate(-Math.PI/2),M.textAlign="center",M.font="italic bold 60px Arial",M.fillText(t?"P21":"P21 SPORT",0,20);let w=new qt(x);w.colorSpace=_t;let P=l(new Qt(.075,.24),new dn({map:w,transparent:!0,depthWrite:!1}),.329,0,.1);P.castShadow=!1;let D=l(new tt(.012,.014,.047,6),s,.36,.217,.042);return D.rotation.z=.2,e}var gu;function df(r,e){if(!r.isConnected)return;if(!gu){let a=new xi({alpha:!0,antialias:!0,preserveDrawingBuffer:!0,powerPreference:"low-power"});a.setSize(512,512),a.setPixelRatio(1),a.outputColorSpace=_t,a.toneMapping=vi,a.toneMappingExposure=1.15;let o=new Hn;o.add(new ci("#eaf1ff","#342a22",2));for(let[l,h,u,d]of[[2,3,4,4],[-3,0,2,2]]){let p=new Xn("#ffffff",d);p.position.set(l,h,u),o.add(p)}let c=new on(30,1,.1,10);c.position.set(.65,.35,2.1),c.lookAt(.025,0,0),gu={renderer:a,scene:o,camera:c,models:{}}}let{renderer:t,scene:n,camera:i,models:s}=gu;s[e]||(s[e]=vu(e),n.add(s[e]));for(let[a,o]of Object.entries(s))o.visible=a===e;t.render(n,i),r.width=r.height=512,r.getContext("2d").drawImage(t.domElement,0,0)}function pf(r,e=null){let t=new ke;t.name="tyre-"+r;let n=new Tt({color:"#1a1b1e",roughness:.69,bumpMap:e,bumpScale:.008}),i=new Tt({color:"#050708",roughness:.96}),s=new Tt({color:r==="soft"?"#e63e3b":r==="medium"?"#ecc84e":r==="wet"?"#528edd":"#e8e8dc",roughness:.6}),a=(h,u)=>{let d=new Qe(h,u);return d.castShadow=d.receiveShadow=!0,t.add(d),d},o=a(new or([new Ce(.56,-.19),new Ce(.63,-.25),new Ce(.72,-.23),new Ce(.79,-.15),new Ce(.8,-.1),new Ce(.8,.1),new Ce(.79,.15),new Ce(.72,.23),new Ce(.63,.25),new Ce(.56,.19)],96),n);if(o.rotation.x=Math.PI/2,r!=="semi")for(let h of[-1,1]){let u=a(new Bt(.69,.009,8,80),s);u.position.z=h*.247;for(let d=0;d<16;d++){let p=d*Math.PI/8,v=a(new et(.018,.036,.006),s);v.position.set(Math.sin(p)*.71,Math.cos(p)*.71,h*.246),v.rotation.z=-p}}let c=r==="wet",l=r==="semi";if(c||l){let h=c?34:14;for(let u=0;u<h;u++)for(let d of[-1,1]){let p=u*2*Math.PI/h+(d<0?Math.PI/h*.45:0),v=Array.from({length:23},(f,m)=>{let y=m/22,_=d*((l?.035:.012)+y*(l?.175:.198)),x=.8-.045*(Math.abs(_)/.2)**3,M=p+(l?.25:.19)*(1-y)*(1-y);return new E(Math.sin(M)*x,Math.cos(M)*x,_)}),g=a(new It(new At(v),28,c?.008:.009,6,!1),i);g.name="tread-shoulder-groove"}if(c)for(let u of[-.14,-.045,.045,.14]){let d=a(new Bt(.798,.007,8,96),i);d.position.z=u,d.name="tread-water-channel"}}return t}function ff(r,e=1.1){let t={value:0};function n(i){i.uniforms.formulaBodyMode=t,i.vertexShader=`attribute float chassisX;varying float vChassisX;
`+i.vertexShader,i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vChassisX=chassisX;`),i.fragmentShader=`uniform float formulaBodyMode;varying float vChassisX;
`+i.fragmentShader,i.fragmentShader=i.fragmentShader.replace("void main() {",`void main() {
if(formulaBodyMode>.5&&vChassisX>`+e.toFixed(3)+")discard;")}for(let i of r){if(!i.geometry||!i.material)continue;i.updateMatrix();let s=i.geometry.getAttribute("position"),a=[],o=new E;for(let u=0;u<s.count;u++)o.fromBufferAttribute(s,u).applyMatrix4(i.matrix),a.push(o.x);i.geometry.setAttribute("chassisX",new Ne(a,1));let c=i.material,l=c.clone();for(let u of["color","emissive"])c[u]&&(l[u]=c[u]);l.onBeforeCompile=n,l.customProgramCacheKey=()=>"formula-body-transition-v1",i.material=l,i.onBeforeRender=()=>{for(let u of["map","bumpMap","normalMap","roughness","metalness","emissiveIntensity"])l[u]!==c[u]&&(l[u]=c[u],(u.endsWith("Map")||u==="map")&&(l.needsUpdate=!0))};let h=new Cr({depthPacking:$s});h.onBeforeCompile=n,h.customProgramCacheKey=()=>"formula-body-transition-depth-v1",i.customDepthMaterial=h}return{set(i){t.value=i?1:0}}}function mf(r,e){let{paint:t,carbon:n,metal:i,accent:s}=e,a=r!=="formula",o=r==="formulaElite",c=new ke;c.name="front-wing-"+r;let l=o?3.56:a?3.32:3.1,h=a?4:2,u=(M,w,P)=>{let D=new Qe(M,w);return D.name=P,D.castShadow=D.receiveShadow=!0,c.add(D),D};for(let M=0;M<h;M++){let w=[],P=[];for(let C=0;C<=72;C++){let L=C/72*2-1,q=L*l/2,X=(M?a?.36:.46:.76)*(1-.22*L*L),$=(M?2.86+M*.055:3.02)-.13*L*L,oe=.43+M*.095+.1*Math.pow(Math.abs(L),3);for(let K=0;K<=28;K++){let Z=K/28*Math.PI*2,re=Math.cos(Z);w.push($+re*X/2,oe+.035*(1-re*re)+Math.sin(Z)*(M?.024:.035),q)}if(C<72)for(let K=0;K<28;K++){let Z=C*29+K,re=Z+28+1;P.push(Z,Z+1,re,Z+1,re+1,re)}}let O=new ct;O.setAttribute("position",new Ne(w,3)),O.setIndex(P),O.computeVertexNormals(),u(O,M===0?n:t,"wing-element-"+M)}let d=[[1.06,1.04,1.22,.31],[1.3,1.04,.89,.28],[1.65,1.02,.43,.22],[2.02,1,.27,.17],[2.39,.97,a?.22:.19,.13],[2.7,.93,a?.18:.15,.1],[2.94,.9,a?.15:.12,.08],[3.06,.89,a?.12:.09,.055]],p=[0,1,2,3].map(M=>new At(d.map((w,P)=>new E(w[M],P,0)),!1,"catmullrom",.35)),v=[],g=[],f=96,m=48;for(let M=0;M<=f;M++){let w=M/f,[P,D,U,O]=p.map(C=>C.getPoint(w).x);for(let C=0;C<=m;C++){let L=C/m*Math.PI*2,q=Math.cos(L),X=Math.sin(L),$=a?.7:.82;v.push(P,D+Math.sign(X)*Math.pow(Math.abs(X),$)*O,Math.sign(q)*Math.pow(Math.abs(q),$)*U)}if(M<f)for(let C=0;C<m;C++){let L=M*(m+1)+C,q=L+1;g.push(L,L+m+1,q,q,L+m+1,q+m+1)}}let y=g.length;for(let M of[0,f]){let w=M*(m+1);for(let P=1;P<m-1;P++)M===0?g.push(w,w+P,w+P+1):g.push(w,w+P+1,w+P)}let _=new ct;_.setAttribute("position",new Ne(v,3)),_.setIndex(g),_.computeVertexNormals();let x=Math.floor(f*.89)*m*6;_.addGroup(0,x,0),_.addGroup(x,y-x,a?1:0),_.addGroup(y,g.length-y,0),u(_,[t,s],"tapered-nose");for(let M of[-1,1]){let w=u(new et(.15,.4,.035),n,"nose-pylon");w.position.set(2.94,.69,M*.1),w.rotation.z=-.15;let P=new Zt;P.moveTo(2.57,.38),P.lineTo(3.43,.38),P.quadraticCurveTo(3.53,.42,3.43,.61),P.lineTo(3.14,a?.69:.64),P.quadraticCurveTo(2.79,a?.71:.66,2.61,.57),P.closePath();let D=u(new Yt(P,{depth:.035,bevelEnabled:!0,bevelThickness:.012,bevelSize:.015,bevelSegments:3,curveSegments:18}),a?t:n,"endplate");D.position.z=M*l/2-.017,u(new et(.81,.025,.18),n,"endplate-foot").position.set(3.02,.39,M*(l/2+.055));let O=new At([[2.65,.57],[2.9,a?.68:.63],[3.13,a?.68:.63],[3.4,.61]].map(([C,L])=>new E(C,L,M*(l/2+.025))));if(u(new It(O,28,.009,6,!1),s,"endplate-trim"),a)for(let C=0;C<3;C++){let L=u(new et(.27,.075,.018),n,"flow-fin");L.position.set(2.86+C*.07,.54+C*.045,M*(1.1+C*.1)),L.rotation.z=.15}}for(let M of c.children){let w=M.geometry?.getAttribute("position");if(w){for(let P=0;P<w.count;P++)w.setX(P,w.getX(P)*.78);M.geometry.computeVertexNormals()}M.position.x=.2332+M.position.x*.78}return c}function ds(r,e){e.updateWorldMatrix(!0,!0);let t=e.matrixWorld.clone().invert(),n=new An;function i(s){if(s.visible){s.geometry&&(s.geometry.boundingBox||s.geometry.computeBoundingBox(),n.union(s.geometry.boundingBox.clone().applyMatrix4(new ut().multiplyMatrices(t,s.matrixWorld))));for(let a of s.children)i(a)}}for(let s of r)i(s);return n}function yu(r,{paint:e,carbon:t,metal:n}){let i=new ke;i.name="rear-wing-"+r;let s=new ke;s.name="rear-wing-airfoils",i.add(s);let a=r==="formulaPro",o=r.startsWith("formula"),c=r==="double"||a,l=r==="lip"?1.43:r==="sport"?1.78:a?2.3:2.08,h=a?2.48:o?2.36:r==="gt"||c?2.16:1.8,u=o?.54:r==="lip"?.24:.38;function d(m,y,_,x,M,w,P=i){let D=new Qe(m,y);return D.name=_,D.position.set(x,M,w),D.castShadow=D.receiveShadow=!0,P.add(D),D}function p(m,y,_,x,M){let w=new Zt;w.moveTo(-x*.5,0),w.bezierCurveTo(-x*.52,.055,-x*.12,.07,x*.5,.008),w.quadraticCurveTo(x*.05,-.025,-x*.5,0);let P=new Yt(w,{depth:_,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:3,curveSegments:16});P.translate(0,0,-_/2);let D=d(P,M,"rear-wing-blade",m,y,0,s);D.rotation.z=-.08}if(p(0,l,h,u,o||r==="sport"?t:n),c&&p(.025,l+.23,h*.96,u*.7,t),a&&p(-.05,l-.18,h,.3,e),r!=="lip")for(let m of[-1,1])d(new et(u+.1,c?.42:.24,.035),o?e:t,"rear-wing-endplate",0,l+(c?.11:.05),m*h/2,s);let v=[];for(let m of[-.72,.72]){d(new et(.24,.055,.18),t,"rear-frame-bracket",-2.29,1,m);for(let x of[-2.36,-2.22])d(new tt(.018,.018,.012,6),n,"rear-frame-bolt",x,1.034,m);let y=d(new et(1,.075,.085),t,"rearward-mount-arm",0,1.015,m),_=d(new et(.085,1,.075),t,"rear-wing-upright",0,0,m);v.push({lower:y,post:_,z:m})}let g=ds([s],i).max.x;function f(m){let y=Math.min(-2.85,m&&!m.isEmpty()?m.min.x-.24-g:-2.85);s.position.x=y;for(let{lower:_,post:x}of v)_.position.x=(-2.29+y)/2,_.scale.x=Math.abs(y+2.29),x.position.set(y,(l-.04+1.015)/2,x.position.z),x.scale.y=l-.04-1.015;i.userData.turbineClearance=.24,i.userData.wingRearX=y,i.updateMatrixWorld(!0)}return f(),i.userData.fitTurbines=f,i}function gf(r="classic"){let e=new ke;e.name="pedal-assembly-"+r;let t=r==="formula",n=r!=="classic",i=new Tt({color:t?"#b7a16c":"#a8b4bf",metalness:.82,roughness:.3}),s=new Tt({color:"#161d23",roughness:.83,metalness:.15}),a=new Tt({color:"#0c1116",roughness:.95});function o(c,l,h,u,d,p,v=e){let g=new Qe(c,l);return g.name=h,g.position.set(u,d,p),g.castShadow=g.receiveShadow=!0,v.add(g),g}o(new et(.66,.035,.77),t?s:i,"floor-mount",.94,1.035,0);for(let c of[.67,1.2])for(let l of[-.32,.32])o(new tt(.016,.016,.012,6),i,"mount-bolt",c,1.058,l);for(let[c,l,h]of[["brake",-.22,t?.25:.23],["accelerator",.22,.15]]){let u=o(new tt(.037,.037,h+.06,20),i,c+"-hinge",.72,1.09,l);u.rotation.x=Math.PI/2;let d=new E(.72,1.09,l),p=new E(1.1,1.31,l),v=p.clone().sub(d),g=d.clone().add(p).multiplyScalar(.5);o(new et(.055,v.length(),.035),i,c+"-lever",...g.toArray()).quaternion.setFromUnitVectors(new E(0,1,0),v.normalize());let m=c==="brake"?.24:.32,y=new Zt,_=h/2,x=m/2,M=.025;if(y.moveTo(-_+M,-x),y.lineTo(_-M,-x),y.quadraticCurveTo(_,-x,_,-x+M),y.lineTo(_,x-M),y.quadraticCurveTo(_,x,_-M,x),y.lineTo(-_+M,x),y.quadraticCurveTo(-_,x,-_,x-M),y.lineTo(-_,-x+M),y.quadraticCurveTo(-_,-x,-_+M,-x),n)for(let D of[-.065,0,.065])for(let U of c==="brake"?[-.055,.055]:[0]){let O=new Wn;O.absarc(U,D,.014,0,Math.PI*2,!0),y.holes.push(O)}let w=o(new Yt(y,{depth:.025,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:2,curveSegments:10}),n?i:a,c+"-face",1.115,1.32,l);w.rotation.y=-Math.PI/2,w.rotation.z=-.18;for(let D of n?[-.1,.1]:[-.09,-.045,0,.045,.09])o(new et(h*.76,.009,.007),n?a:i,c+"-grip",0,D,-.007,w);let P=Array.from({length:65},(D,U)=>{let O=U/64,C=O*Math.PI*12;return new E(.77+O*.23,1.095+O*.15+Math.sin(C)*.018,l+.045+Math.cos(C)*.018)});if(o(new It(new At(P),64,.004,6,!1),i,c+"-return-spring",0,0,0),t){let D=o(new tt(.025,.025,.25,16),s,c+"-hydraulic-cylinder",.95,1.14,l-.055);D.rotation.z=-1.05}}return e}function xu(r){let e=new ke;e.name="sport-seat-"+r;let t=(C,L=.8,q=0)=>new Jt({color:C,roughness:L,metalness:q,clearcoat:q?.4:.08}),n=r==="emerald",i=r==="ivory",s={red:["#a91e32","#151b22","#e26970"],carbon:["#303943","#151b22","#89959f"],emerald:["#146453","#124336","#c7b574"],ivory:["#d8c8a6","#847352","#f6e7bd"]}[r]||["#303943","#151b22","#89959f"],a=t(s[0],n?.55:.8),o=t(s[1],n?.52:.8),c=t("#10151c",.32,.35),l=t(s[2]),h=t("#acb5be",.28,.85),u=t("#cfb579",.95),d=t("#070b10"),p=document.createElement("canvas");p.width=p.height=64;let v=p.getContext("2d");v.fillStyle="#30343b",v.fillRect(0,0,64,64);for(let C=0;C<64;C+=8)for(let L=0;L<64;L+=8)v.fillStyle=(L+C)%16?"#121820":"#626973",v.fillRect(L,C,7,3),v.fillStyle="#252b33",v.fillRect(L,C+4,3,4);let g=new qt(p);g.wrapS=g.wrapT=bn,g.repeat.set(3,5),g.colorSpace=_t,c.map=g,c.bumpMap=g,c.bumpScale=.004;let f=(C,L,q=0,X=0,$=0,oe=e)=>{let K=new Qe(C,L);return K.position.set(q,X,$),K.castShadow=K.receiveShadow=!0,oe.add(K),K},m=(C,L,q,X,$,oe,K,Z,re=e)=>{let Le=new Zt,Ie=-C/2,_e=-L/2;return X=Math.min(X,C/2,L/2,q/2),Le.moveTo(Ie+X,_e),Le.lineTo(Ie+C-X,_e),Le.quadraticCurveTo(Ie+C,_e,Ie+C,_e+X),Le.lineTo(Ie+C,_e+L-X),Le.quadraticCurveTo(Ie+C,_e+L,Ie+C-X,_e+L),Le.lineTo(Ie+X,_e+L),Le.quadraticCurveTo(Ie,_e+L,Ie,_e+L-X),Le.lineTo(Ie,_e+X),Le.quadraticCurveTo(Ie,_e,Ie+X,_e),f(new Yt(Le,{depth:q-2*X,bevelEnabled:!0,bevelSize:X,bevelThickness:X,bevelSegments:4,curveSegments:12}),$,oe,K,Z-q/2+X,re)},y=(C,L,q,X=e)=>f(new It(new At(C.map($=>new E(...$))),32,L,6,!1),q,0,0,0,X),_=new ke;_.rotation.x=-.14,_.position.set(0,.2,0),e.add(_);let x=new Zt;x.moveTo(-.29,0),x.bezierCurveTo(-.38,.2,-.39,.42,-.43,.65),x.lineTo(-.47,.92),x.quadraticCurveTo(-.46,1.02,-.34,1.11),x.lineTo(-.28,1.21),x.lineTo(-.26,1.48),x.quadraticCurveTo(0,1.62,.26,1.48),x.lineTo(.28,1.21),x.lineTo(.34,1.11),x.quadraticCurveTo(.46,1.02,.47,.92),x.lineTo(.43,.65),x.bezierCurveTo(.39,.42,.38,.2,.29,0),x.closePath();for(let C of[-.135,.135]){let L=new Wn;L.moveTo(C-.075,1.24),L.lineTo(C+.075,1.24),L.lineTo(C+.075,1.34),L.lineTo(C-.075,1.34),L.closePath(),x.holes.push(L)}f(new Yt(x,{depth:.09,bevelEnabled:!0,bevelSize:.018,bevelThickness:.018,bevelSegments:4,curveSegments:18}),c,0,0,-.09,_),f(new Yt(x,{depth:.025,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:4,curveSegments:18}),a,0,.02,.012,_).scale.set(.96,.97,1),m(.41,.18,.095,.025,a,0,1.43,.035,_),m(.46,.5,.12,.035,o,0,.85,.065,_),m(.45,.31,.17,.04,o,0,.4,.1,_);for(let C of[-1,1]){let L=m(.17,.42,.19,.055,a,C*.34,.98,.1,_);L.rotation.z=C*.28,L.rotation.y=-C*.25;let q=m(.13,.55,.23,.045,a,C*.3,.49,.14,_);q.rotation.z=-C*.12,y([[C*.27,.18,.28],[C*.34,.52,.28],[C*.4,.93,.24],[C*.3,1.17,.2]],.005,l,_);let X=C*.135;for(let $ of[1.235,1.345])m(.16,.014,.022,.004,h,X,$,.015,_);for(let $ of[X-.08,X+.08])m(.014,.12,.022,.004,h,$,1.29,.015,_)}let w=m(n?.86:.77,.045,.84,.012,c,0,.435,.34);w.name="seat-base";let P=m(n?.61:.54,.12,i?.74:.67,.03,o,0,.535,.39);P.name="seat-cushion",m(.54,.15,.17,.045,a,0,.52,.77);for(let C of[.2,.33,.46,.59])y([[-.23,.625,C],[0,.635,C+.015],[.23,.625,C]],.003,l);if(n){for(let C of[-1,1])m(.14,.13,.64,.04,a,C*.45,.65,.32),m(.045,.23,.1,.01,h,C*.45,.48,.16);for(let C=.45;C<1.1;C+=.15)for(let L of[-.1,.1])y([[L-.1,C,.18],[L,C+.07,.18],[L+.1,C,.18]],.003,l,_)}i&&(m(.47,.1,.22,.035,a,0,.56,.86),y([[-.24,.62,.88],[0,.64,.9],[.24,.62,.88]],.004,l));for(let C of[-1,1]){let L=m(.16,.26,.74,.055,a,C*(n?.365:.325),.54,.39);L.rotation.z=-C*.12,y([[C*.26,.63,.03],[C*.26,.66,.35],[C*.26,.63,.73]],.005,l),m(.075,.075,.82,.015,h,C*.28,-.015,.34);for(let q of[.02,.65])m(.13,.09,.12,.015,c,C*.28,-.055,q),f(new tt(.022,.022,.015,12),h,C*.28,-.002,q)}for(let C=.3;C<1.08;C+=.11)y([[-.19,C,.16],[0,C-.015,.17],[.19,C,.16]],.0025,l,_);for(let C of[-1,1]){let L=[[C*.135,1.5,-.13],[C*.135,1.15,-.03],[C*.13,.78,.08],[C*.1,.66,.4]],q=[],X=[];L.forEach(([Z,re,Le],Ie)=>{q.push(Z-.033,re,Le,Z+.033,re,Le),Ie&&X.push(Ie*2-2,Ie*2-1,Ie*2,Ie*2-1,Ie*2+1,Ie*2)});let $=new ct;$.setAttribute("position",new Ne(q,3)),$.setIndex(X),$.computeVertexNormals();let oe=u.clone();oe.side=Ht,f($,oe);let K=m(.27,.055,.025,.008,u,C*.18,.64,.45);K.rotation.z=-C*.2}let D=f(new tt(.065,.065,.035,24),h,0,.66,.48);D.rotation.x=Math.PI/2;let U=f(new tt(.037,.037,.04,24),t("#b52332",.4),0,.66,.5);U.rotation.x=Math.PI/2,e.updateMatrixWorld(!0);let O=new An().setFromObject(w).min.y;for(let C of e.children)C.position.y-=O;return e.userData.floorContact=0,e}var _u;function vf(r,e){if(!r.isConnected||e==="none")return;if(!_u){let a=new xi({alpha:!0,antialias:!0,preserveDrawingBuffer:!0,powerPreference:"low-power"});a.setSize(512,512),a.setPixelRatio(1),a.outputColorSpace=_t,a.toneMapping=vi,a.toneMappingExposure=1.25;let o=new Hn;o.add(new ci("#eaf1ff","#3e3028",2));for(let[l,h,u,d]of[[3,4,5,4],[-3,2,1,2],[0,3,-3,3]]){let p=new Xn("#ffffff",d);p.position.set(l,h,u),o.add(p)}let c=new on(30,1,.1,20);c.position.set(1.8,1.55,3.6),c.lookAt(0,.78,.12),_u={renderer:a,scene:o,camera:c,models:{}}}let{renderer:t,scene:n,camera:i,models:s}=_u;s[e]||(s[e]=xu(e),n.add(s[e]));for(let[a,o]of Object.entries(s))o.visible=a===e;t.render(n,i),r.width=r.height=512,r.getContext("2d").drawImage(t.domElement,0,0)}window.pokerPrepareGarageVehicle=r=>window.PokerGarage.adminTransport(r?.transport)?Kp(r.transport):r?.transport==="bicycle"?qp():["scooter","hoverboard"].includes(r?.transport)?Xp(r.transport):Promise.resolve();window.pokerCreateReferenceCharacter3D=uf;window.pokerPaintBrakePreview=df;window.pokerPaintSeatPreview=vf;var yf=(r,e,t)=>Math.max(e,Math.min(t,r));// Additional prize vehicles use the garage's +X forward axis and spinning wheel groups.
function rewardBody(scene,id,T){
 const car=new T.Group();scene.add(car)
 const bike=id>=12&&id<=14,formula=id===16,limo=id===11
 const paint=mat([0xa61713,0x1745af,0x24252a,0xf5ebd2,0x96bf95,0x801122,0xff5609,0xeee2cb,0x07503a][id-8])
 function mat(color,metalness=.5,roughness=.26){return new T.MeshStandardMaterial({color,metalness,roughness})}
 const tyre=mat(0x151518,.02,.78),dark=mat(0x24242b),glass=mat(0x12212c,.22,.13),metal=mat(formula?0xe9b554:0xcad3dc,.82),seat=mat(id===15?0x822a1c:id===12?0x954926:0x211d20,.05,.6)
 const lamp=mat(0xf7eed4),red=mat(0xab1611);lamp.emissive.setHex(0x655638)
 function mesh(parent,g,m,x,y,z){const obj=new T.Mesh(g,m);obj.position.set(x,y,z);parent.add(obj);return obj}
 function box(m,x,y,z,a,b,c){return mesh(car,new T.BoxGeometry(a,b,c),m,x,y,z)}
 function oval(m,x,y,z,a,b,c){const o=mesh(car,new T.SphereGeometry(1,28,16),m,x,y,z);o.scale.set(a,b,c);return o}
 function rod(m,x,y,z,u,v,w,r){const d=new T.Vector3(u-x,v-y,w-z),o=mesh(car,new T.CylinderGeometry(r,r,d.length(),12),m,(u+x)/2,(y+v)/2,(z+w)/2);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o}
 const radius=bike?(id===12?.345:.455):formula?.55:.49,axle=bike?1.04:limo?2.45:1.93
 for(const x of [-axle,axle])for(const z of bike?[0]:[-1.07,1.07]){
  const wheel=new T.Group();car.add(wheel);wheel.position.set(x,radius,z);wheel.userData.groundWheel=true
  const w=bike?.23:formula?.68:.39
  function disk(m,r,h,off){const part=mesh(wheel,new T.CylinderGeometry(r,r,h,40),m,0,0,off);part.rotation.x=Math.PI/2}
  disk(tyre,radius,w,0);disk(dark,radius*.76,w+.012,0);disk(metal,radius*.21,w+.055,0)
  for(const sign of [-1,1]){
   mesh(wheel,new T.TorusGeometry(radius*.71,.022,6,40),metal,0,0,sign*(w/2+.01))
   for(let j=0;j<7;j++)mesh(wheel,new T.BoxGeometry(radius*1.41,.03,.025),metal,0,0,sign*(w/2+.012)).rotation.z=j*Math.PI/7
  }
 }
 if(bike){
  const m=id===12,s=id===14
 if(s){
  // Ring sections form an angular fairing, a tapered tail and a separate smoked screen.
  function shell(m,sections){
   const g=new T.SphereGeometry(1,12,sections.length-1),p=g.attributes.position
   for(let j=0;j<sections.length;j++){
    const [x,y,h,w]=sections[j]
    for(let i=0;i<=12;i++){const a=i*Math.PI/6;p.setXYZ(j*13+i,x,y+h*Math.cos(a),w*Math.sin(a))}
   }
   g.computeVertexNormals();m.side=2;return mesh(car,g,m,0,0,0)
  }
  shell(paint,[[-1.42,1.31,0,0],[-1.1,1.23,.085,.15],[-.65,1.05,.105,.23],[-.17,.92,.16,.27],[.22,.85,0,0]])
  shell(seat,[[-1.22,1.31,0,0],[-.93,1.28,.05,.16],[-.6,1.15,.068,.2],[-.24,1.12,.055,.22],[.04,1.14,0,0]])
  shell(paint,[[-.38,1.14,0,0],[-.03,1.22,.21,.33],[.27,1.22,.24,.34],[.5,1.13,.14,.25],[.64,1.14,0,0]])
  shell(paint,[[-.53,.39,0,0],[-.17,.48,.21,.34],[.22,.77,.49,.38],[.52,.94,.39,.33],[.84,1.23,.18,.32],[1.3,1.11,0,0]])
  shell(glass,[[.34,1.62,0,0],[.55,1.49,.082,.23],[.88,1.32,.08,.23],[1.19,1.16,0,0]])
  shell(paint,[[.62,.78,0,0],[.86,.94,.045,.18],[1.14,.962,.042,.17],[1.48,.81,0,0]])
  for(const k of [-1,1]){
   rod(metal,1.04,.45,k*.15,.54,1.4,k*.15,.041)
   rod(dark,-1.04,.45,k*.16,-.1,.64,k*.16,.071)
   rod(dark,.38,1.44,k*.18,.18,1.38,k*.45,.036)
   rod(metal,-1.23,.85,k*.23,-.27,.41,k*.34,.078)
   rod(dark,-1.18,.83,k*.23,-.59,.56,k*.31,.09)
   rod(lamp,1.22,1.15,k*.07,.87,1.29,k*.31,.027)
   for(let n=0;n<3;n++)rod(dark,-.12+n*.096,.65,k*.356,.14+n*.096,.99,k*.356,.022)
   rod(dark,-.55,1.02,k*.21,-.19,.55,k*.315,.04)
   oval(dark,-.22,.7,k*.235,.225,.22,.076)
  }
  oval(red,-1.32,1.29,0,.06,.035,.15)
 }else{
  oval(paint,-.72,.8,0,.62,.31,.32);oval(seat,-.52,1.14,0,.54,.11,.29)
  box(dark,-.1,.42,0,1.72,.12,.43)
  if(!m){oval(paint,.07,1.14,0,.53,.27,.32);oval(dark,0,.72,0,.46,.37,.31)}
  oval(paint,.73,1.23,0,m?.16:s?.41:.17,m?.59:.26,.31).rotation.z=.28
  oval(lamp,m?.86:s?1.09:.9,m?1.61:1.27,0,.11,.115,.16)
  if(s)oval(glass,.65,1.45,0,.3,.16,.25).rotation.z=-.43
  rod(metal,.55,1.49,-.47,.55,1.49,.47,.04)
  for(const k of [-1,1]){
   rod(metal,1.04,radius,k*.155,.54,1.52,k*.155,.045)
   rod(dark,-1.04,radius,k*.155,-.1,.55,k*.155,.057)
   rod(metal,.58,1.48,k*.31,.53,1.73,k*.48,.016)
   oval(dark,.53,1.74,k*.48,.1,.06,.045)
   if(!m){rod(metal,-1.25,.56,k*.34,.28,.46,k*.34,.075);for(let n=0;n<6;n++)box(metal,.02,.61+n*.057,k*.31,.42,.019,.04)}
   if(s)oval(paint,.36,.78,k*.3,.4,.45,.075).rotation.z=-.48
  }
  oval(red,-1.29,.89,0,.05,.07,.15)
 }
 }else if(formula){
  box(dark,0,.29,0,5.9,.13,1.88);oval(paint,.06,.63,0,3.05,.43,.54)
  oval(paint,-1.14,.91,0,1.42,.66,.36);oval(seat,.12,1.05,0,.58,.21,.38)
  for(const k of [-1,1]){
   oval(paint,-.33,.61,k*.61,1.32,.37,.46)
   box(metal,-.32,.65,k*1.06,1.9,.055,.03)
   box(paint,-2.62,1.1,k*1.04,.68,.55,.055)
   rod(dark,-2.64,.35,k*.4,-2.67,1.22,k*.4,.045)
   rod(metal,.82,.97,0,.36,1.35,k*.37,.04);rod(metal,.36,1.35,k*.37,-.43,1.18,k*.37,.04)
  }
  box(metal,2.77,.27,0,.65,.1,2.75);box(metal,-2.65,1.28,0,.61,.09,2.08)
 }else{
  const open=id===15,classic=id===8||open,len=limo?3.5:2.99
  oval(paint,0,.76,0,len,.57,1.24);box(paint,0,.62,0,len*1.74,.56,2.18)
  for(const k of [-1,1]){
   oval(paint,-axle,.91,k*.95,.94,.33,.31);oval(paint,axle,.91,k*.95,.98,.31,.31)
   oval(lamp,len-.34,.89,k*.81,.18,.107,classic?.19:.32)
   oval(red,-len+.3,.89,k*.76,.12,.095,.34)
   rod(metal,-axle+.53,.46,k*1.11,axle-.53,.46,k*1.11,.03)
   if(open){oval(seat,-.73,1.36,k*.46,.21,.39,.33);rod(metal,.64,1.1,k*.92,.29,1.66,k*.8,.026)}
  }
  if(open){oval(seat,-.38,1.24,0,.85,.14,.84);for(const k of [-1,1]){rod(metal,.35,1.19,k*.79,.42,1.32,k*1.17,.033);oval(metal,.42,1.32,k*1.17,.1,.064,.057);rod(metal,-2.36,.81,k*1.185,2.38,.81,k*1.185,.018);rod(metal,-.91,1.02,k*1.106,-.67,1.02,k*1.106,.037);oval(lamp,2.64,.95,k*.898,.147,.152,.172);rod(metal,2.87,.5,k*.91,3.01,.5,0,.045)}box(glass,.48,1.42,0,.045,.58,1.63).rotation.z=.54;rod(metal,.31,1.66,-.83,.31,1.66,.83,.03)}
  else{oval(glass,-.39,1.13,0,limo?2.45:1.62,limo?.84:.68,1.04);oval(paint,-.48,limo?1.89:1.72,0,limo?1.92:1,.12,.83)}
  oval(dark,len-.09,.67,0,.12,.18,.61)
  if(id===9||id===10){box(dark,-2.49,1.33,0,.38,.07,2.36);for(const k of [-1,1])box(metal,-2.46,1.14,k*.67,.13,.43,.04)}
 }
 return {car,update(){},measureClearance(){return 0}}
}
// Hero models. X points forward. Each wheel remains a separate spinning group.
function clubEdition(scene,id,stage,T){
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
function tunedModel(scene,look,options,original,T){
 const id=(!look.transport||look.transport==='kart')?look.villaKit?.vehicle:null
 if([16,14,7].includes(id))return clubEdition(scene,id,id===16?5:window.PokerGarage.roadSetup?.(look,look.roadLevel||0)?.stage||0,T)
 const model=id>=8&&id<=16?rewardBody(scene,id,T):original(scene,look,options)
 const stage=id===16?5:window.PokerGarage.roadSetup?.(look,look.roadLevel||0)?.stage||0
 if(!stage||!model.car)return model
 const gold=0xf5bd61,ice=0x9beaff,color=stage===5?gold:stage>=3?ice:0xced8e2
 const wheels=[],surfaces=[]
 model.car.traverse(o=>{if(o.userData.groundWheel)wheels.push(o);if(o.isMesh&&o.material)surfaces.push(o)})
 const cloned=new Map()
 function finish(m){
  if(!m?.isMeshStandardMaterial||m.transparent)return m
  if(cloned.has(m))return cloned.get(m)
  if(Object.keys(m.userData||{}).length)return m;const a=m.clone();cloned.set(m,a)
  a.roughness=Math.max(.12,m.roughness*(1-.09*stage))
  if(stage>=2&&a.metalness>.38)a.metalness=Math.min(.94,a.metalness+.13)
  if(stage>=3&&a.emissive.getHex())a.emissiveIntensity*=1.6
  if(!wheels.length&&a.color&&a.metalness>.25)a.color.lerp(new T.Color(color),stage===5?.5:.08*stage)
  if(!wheels.length&&stage>=4&&a.metalness>.25)a.emissive.setHex(color).multiplyScalar(.12)
  return a
 }
 for(const o of surfaces)o.material=Array.isArray(o.material)?o.material.map(finish):finish(o.material)
 for(const w of model.car.userData.seriesV?[]:wheels){
  const b=new T.Box3()
  for(const part of w.children)if(part.geometry){part.updateMatrix();part.geometry.computeBoundingBox();b.union(part.geometry.boundingBox.clone().applyMatrix4(part.matrix))}
  if(b.isEmpty())continue
  const r=(b.max.y-b.min.y)/2
  if(r<=0||r>2)continue
  for(const sign of (id>=12&&id<=14?[-1,1]:[Math.sign(w.position.z)||1])){
   const z=(sign>0?b.max.z:b.min.z)+sign*.005
   const metal=new T.MeshStandardMaterial({color,metalness:.67,roughness:.22,emissive:color,emissiveIntensity:stage>=4?.44:.09})
   const ring=new T.Mesh(new T.TorusGeometry(r*.71,r*.035,6,40),metal)
   ring.position.z=z;w.add(ring)
   if(stage>=2)for(let i=0;i<5;i++){
    const bar=new T.Mesh(new T.BoxGeometry(r*1.41,r*.053,r*.02),metal)
    bar.rotation.z=i*Math.PI/5;bar.position.z=z;w.add(bar)
   }
   if(stage>=3){const hub=new T.Mesh(new T.CylinderGeometry(r*.17,r*.17,r*.05,20),metal);hub.rotation.x=Math.PI/2;hub.position.z=z+sign*r*.025;w.add(hub)}
   if(stage>=4){const edge=new T.Mesh(new T.TorusGeometry(r*.84,r*.016,5,40),metal);edge.position.z=z;w.add(edge)}
  }
 }
 // Distinct trim packages follow the wheelbase, including long and six-wheel chassis.
 if(wheels.length>=4&&id!==1){
  const front=Math.max(...wheels.map(w=>w.position.x)),rear=Math.min(...wheels.map(w=>w.position.x))
  const track=Math.max(...wheels.map(w=>Math.abs(w.position.z)))
  const y=Math.min(...wheels.map(w=>w.position.y))
  const metallic=new T.MeshStandardMaterial({color,metalness:.68,roughness:.22,emissive:color,emissiveIntensity:stage===5?.18:.04})
  const carbon=new T.MeshStandardMaterial({color:0x15181e,roughness:.34,metalness:.28})
  const led=new T.MeshStandardMaterial({color,emissive:color,emissiveIntensity:1.75})
  const start=Math.max(...wheels.filter(w=>w.position.x<front-.1).map(w=>w.position.x))+y*1.14,end=front-y*1.14
  if(end>start&&Number.isFinite(start))for(const side of [-1,1]){
   const z=side*(track+.115)
   function part(mat,x,h,d,l,b,w){const o=new T.Mesh(new T.BoxGeometry(l,b,w),mat);o.position.set(x,h,d);model.car.add(o);return o}
   if(stage>=2)part(carbon,(start+end)/2,y*.64,z,end-start,.14,.245)
   if(stage>=3)part(metallic,(start+end)/2,y*.76,z+side*.121,end-start,.043,.028)
   if(stage>=4)part(led,(start+end)/2,y*.52,z+side*.087,end-start,.021,.036)
   if(stage===5)for(const x of [start,end])part(metallic,x,y*.79,z,.085,.29,.26).rotation.z=x===start?-.38:.38
  }
 }
 model.car.userData.roadStage=stage
 return model
}

function K0(scene,look,options={}){return tunedModel(scene,look,options,baseRoadModel,{TorusGeometry:Bt,MeshStandardMaterial:Tt,BoxGeometry:et,CylinderGeometry:tt,SphereGeometry:Ut,Group:ke,Mesh:Qe,Box3:An,Vector3:E,Color:Je})}
function baseRoadModel(r,e,t={}){if(e.villaKit?.vehicle!=null&&(!e.transport||e.transport==="kart"))return Fp(r,e);if(["scooter","hoverboard"].includes(e.transport))return jp(r,e);if(e.transport==="bicycle")return Yp(r,e);if(window.PokerGarage.adminTransport(e.transport))return Jp(r,e);let n=window.PokerGarage,i=new ke;r.add(i),i.scale.set(1.24,.86,.95);let s=(T,A,W)=>new Jt({color:T,metalness:A,roughness:W,clearcoat:A>.3?.65:.12,clearcoatRoughness:.12}),a=s(n.item("paint",e.paint).color,.64,.19),o=s(n.item("paint",e.paint).color,0,.93),c=s("#e5aa28",1,.135),l=s("#171a1e",.04,.76),h=s(n.wheelPaintColor(e),.86,.25),u=s("#0d1417",.35,.3),d=s("#060809",.12,.36),p=s(n.item("light",e.light).color,.45,.2),v=s("#123e47",.86,.22);pu(a),p.emissive.copy(p.color),p.emissiveIntensity=2;function g(T,A,W=0,se=0,F=0,ye=i){if(t.prepareGeometry){let pe=t.prepareGeometry(T);pe!==T&&(T.dispose(),T=pe)}let ee=new Qe(T,A);return ee.position.set(W,se,F),ee.castShadow=!0,ee.receiveShadow=!0,ye.add(ee),ee}let f=(T,A,W,se,F,ye,ee)=>g(new et(T,A,W),se,F,ye,ee);function m(T,A,W,se,F,ye,ee="y"){let pe=g(new tt(T,T,A,64),W,se,F,ye);return ee==="z"&&(pe.rotation.x=Math.PI/2),ee==="x"&&(pe.rotation.z=Math.PI/2),pe}function y(T,A,W,se,F,ye,ee="z"){let pe=g(new Bt(T,A,12,80),W,se,F,ye);return ee==="y"&&(pe.rotation.x=Math.PI/2),ee==="x"&&(pe.rotation.y=Math.PI/2),pe}function _(T,A,W,se=Zt){let F=new se,ye=-T/2,ee=-A/2;return W=Math.min(W,A/2-.001),F.moveTo(ye+W,ee),F.lineTo(ye+T-W,ee),F.quadraticCurveTo(ye+T,ee,ye+T,ee+W),F.lineTo(ye+T,ee+A-W),F.quadraticCurveTo(ye+T,ee+A,ye+T-W,ee+A),F.lineTo(ye+W,ee+A),F.quadraticCurveTo(ye,ee+A,ye,ee+A-W),F.lineTo(ye,ee+W),F.quadraticCurveTo(ye,ee,ye+W,ee),F}function x(T,A,W,se,F,ye,ee=null,pe=.025){let Te=_(T,A,se);if(ee){let Mt=_(ee[0],ee[1],ee[2],Wn),ht=new Wn(Mt.getPoints(40).map(ie=>new Ce(ie.x+(ee[3]||0),ie.y)));Te.holes.push(ht)}let pt=g(new Yt(Te,{depth:W,bevelEnabled:pe>0,bevelSize:pe,bevelThickness:pe,bevelSegments:4,curveSegments:40}),F,0,ye,0);return pt.rotation.x=-Math.PI/2,pt}let M=[],w=i.children.length,P=[3.02,1.51,.65,-.28],D=_(4.96,2.44,1.15).getSpacedPoints(128),U=[],O=[],C=[[.6,.94],[.64,.958],[.7,.974],[.79,.988],[.9,.997],[1.02,1],[1.12,.998],[1.19,.993],[1.22,.99]];for(let[T,A]of C)for(let W=0;W<128;W++){let se=D[W];U.push(se.x*A,T,-se.y*A)}for(let T=0;T<C.length-1;T++)for(let A=0;A<128;A++){let W=T*128+A,se=T*128+(A+1)%128;O.push(W,se,W+128,se,se+128,W+128)}let L=new ct;L.setAttribute("position",new Ne(U,3)),L.setIndex(O),L.computeVertexNormals(),a.side=Ht,g(L,a);let q=x(5.03,2.51,.065,1.19,c,.58,null,.035);x(5.1,2.58,.09,1.22,c,1.25,P,.035);let X=new At(_(4.94,2.42,1.15).getPoints(40).map(T=>new E(T.x,1.44,-T.y)),!0,"centripetal");g(new It(X,240,.125,16,!0),d);for(let T of[-1,1]){let A=Array.from({length:21},(W,se)=>{let F=.26+se*.25/20;return new E(1.32+1.15*Math.cos(F),1.44,T*(.06+1.15*Math.sin(F)))});g(new It(new At(A),32,.132,20,!1),c)}x(4.65,2.14,.035,1.03,c,1.39,P,.015),x(4.52,2.01,.025,.97,o,1.43,P,.01),M.push(...i.children.slice(w));let $=x(2.98,1.47,.025,.63,o,.94);$.position.x=-.28;let oe=new Jt({transparent:!0,alphaTest:.025,depthWrite:!1,metalness:.15,roughness:.48,clearcoat:.25,side:Ht,polygonOffset:!0,polygonOffsetFactor:-1}),K=new lr(_(2.9,1.4,.6)),Z=K.attributes.position,re=K.attributes.uv;for(let T=0;T<Z.count;T++)re.setXY(T,(Z.getX(T)+1.45)/2.9,(Z.getY(T)+.7)/1.4);let Le=g(K,oe,-.28,1.005,0);Le.rotation.x=-Math.PI/2,Le.castShadow=!1;let Ie=oe.clone(),_e=[];for(let T of[-1,1]){let A=g(new Qt(3.05,.3),Ie,0,1.04,T*1.329);T<0&&(A.rotation.y=Math.PI),A.castShadow=!1,_e.push(A)}function be(T){let A=T.vinyl||"none";Le.visible=A!=="none",_e.forEach(se=>se.visible=A!=="none");let W=A+":"+(T.vinylText||"");if(oe.userData.id!==W){oe.map?.dispose(),Ie.map?.dispose(),oe.map=new qt(n.vinylCanvas(A,!1,T.vinylText)),Ie.map=new qt(n.vinylCanvas(A,!0,T.vinylText));for(let se of[oe,Ie]){se.map.colorSpace=_t,se.map.anisotropy=16;let F=se.map;F.image.addEventListener("vinyl-ready",()=>{F.needsUpdate=!0},{once:!0}),se.needsUpdate=!0,se.userData.id=W}}}let xe=x(3.13,1.62,.018,.7,c,1.46,[3.02,1.51,.65,0],.006);xe.position.x=-.28;let me=x(3.08,1.57,.46,.68,a,.96,[3.02,1.51,.65,0],.005);me.position.x=-.28;for(let T of[-1,-.35,.35])for(let A of[-.75,.75])f(.011,.4,.009,u,T,1.2,A);function Y(T,A){let W=document.createElement("canvas");W.width=W.height=256;let se=W.getContext("2d");se.fillStyle=T,se.fillRect(0,0,256,256);let F=17;for(let ee=0;ee<18e3;ee++)F=F*1664525+1013904223>>>0,se.fillStyle="rgba(0,0,0,"+A+")",se.fillRect(F%256,(F>>>8)%256,1,1);let ye=new qt(W);return ye.colorSpace=_t,ye.wrapS=ye.wrapT=bn,ye}o.map=Y("#e8e8e8",.035),o.bumpMap=Y("#888888",.5),o.bumpScale=.0015,o.clearcoat=0,l.bumpMap=Y("#888888",.38),l.bumpMap.repeat.set(3,1),l.bumpScale=.008,d.bumpMap=Y("#888888",.3),d.bumpScale=.001;function ue(T,A,W,se,F,ye=!1,ee=i){let pe=new Zt;pe.moveTo(0,.5),pe.bezierCurveTo(-.12,.28,-.48,.12,-.3,-.1),pe.bezierCurveTo(-.2,-.23,-.05,-.17,0,-.06),pe.bezierCurveTo(.05,-.17,.2,-.23,.3,-.1),pe.bezierCurveTo(.48,.12,.12,.28,0,.5),pe.moveTo(-.12,-.3),pe.lineTo(0,-.06),pe.lineTo(.12,-.3),pe.closePath();let Te=g(new Yt(pe,{depth:.018,bevelEnabled:!0,bevelSize:.012,bevelThickness:.009,bevelSegments:3,curveSegments:24}),A,W,se,F,ee);return Te.scale.setScalar(T),ye&&(Te.rotation.y=Math.PI),Te}let R=[],S=[],H=[],G=null;for(let T of[-1.72,1.72])for(let A of[-1,1]){let W=A*1.36,se=A*1.57,F=new ke;F.position.set(T,.81,W),i.add(F),F.userData.groundWheel=!0;let ye=i.children.length,ee=g(new or([new Ce(.56,-.19),new Ce(.61,-.245),new Ce(.67,-.25),new Ce(.76,-.19),new Ce(.8,-.1),new Ce(.8,.1),new Ce(.76,.19),new Ce(.67,.25),new Ce(.61,.245),new Ce(.56,.19)],80),l,T,.81,W);ee.rotation.x=Math.PI/2;for(let ie=-2;ie<=2;ie++)y(.798-Math.abs(ie)*.012,.0035,u,T,.81,W+ie*.071);for(let ie=0;ie<28;ie++){let Ee=ie*Math.PI/14,He=Array.from({length:17},(at,lt)=>{let Gt=lt/16,Kt=-.205+Gt*.41,ft=.799-.044*Math.pow(Math.abs(Kt)/.205,3),st=Ee+.13*Math.sin(Gt*Math.PI);return new E(T+Math.sin(st)*ft,.81+Math.cos(st)*ft,W+Kt)});g(new It(new At(He),20,.0045,5,!1),u)}for(let ie of[-1,1])for(let Ee of[.625,.654,.681])y(Ee,.0035,u,T,.81,W+ie*.244);let pe=i.children.slice(ye);y(.548,.023,h,T,.81,se+A*.035),y(.505,.016,h,T,.81,se+A*.043),m(.14,.045,u,T,.81,se+A*.045,"z"),y(.14,.012,h,T,.81,se+A*.069);let Te=s("#39434a",.78,.28);Te.side=Ht;let pt=g(new tt(.544,.544,.44,64,1,!0),Te,T,.81,W);pt.rotation.x=Math.PI/2,y(.548,.025,h,T,.81,W-A*.245),y(.505,.013,h,T,.81,W-A*.253),m(.16,.1,Te,T,.81,W-A*.22,"z"),y(.16,.012,h,T,.81,W-A*.275),m(.075,.13,u,T,.81,W-A*.28,"z");for(let ie=0;ie<5;ie++){let Ee=ie*Math.PI*2/5;m(.018,.024,h,T+Math.sin(Ee)*.115,.81+Math.cos(Ee)*.115,W-A*.282,"z")}let Mt=ue(.2,h,T,.8,se+A*.075,A<0);S.push(Mt);for(let ie of n.wheelDesign()){let Ee=new At(ie.map(([He,at])=>new E(T+He,.81+at,se+A*(.04+.025*(1-Math.hypot(He,at)/.51)))));R.push(g(new It(Ee,20,.007,6,!1),h))}for(let ie=0;ie<20;ie++){let Ee=ie*Math.PI/10;m(.006,.009,h,T+Math.sin(Ee)*.526,.81+Math.cos(Ee)*.526,se+A*.06,"z")}i.updateMatrixWorld(!0);for(let ie of i.children.slice(ye))F.attach(ie);F.scale.set(.88/1.24,.88/.86,1/.95),F.position.y=.715/.86;let ht={standard:pe};for(let ie of["soft","medium","hard","semi","wet"]){let Ee=pf(ie,l.bumpMap);Ee.visible=!1,F.add(Ee),ht[ie]=[Ee]}H.push({wheelGroup:F,x:T,out:se,sign:A,tyres:ht})}let b=[];for(let T of[-1,1])b.push(f(1.35,.43,.04,c,.05,.94,T*1.3));let N=[];for(let T of[-1,1])N.push(m(.275,.27,u,2.16,.945,T*.97,"z"),y(.278,.035,c,2.16,.945,T*1.11));for(let T of[-1.72,1.72]){let A=m(.07,2.8,u,T,.7,0,"z");A.userData.groundWheel=!0}f(3.6,.08,.8,u,0,.57,0);let k=[];function z(T,A,W){let se=document.createElement("canvas");se.width=T,se.height=A,W(se.getContext("2d"),T,A);let F=new qt(se);return F.colorSpace=_t,F.anisotropy=8,k.push(F),F}let le=z(768,256,(T,A,W)=>{T.fillStyle="#101b18",T.fillRect(0,0,A,W),T.strokeStyle="#d9b35b",T.lineWidth=7,T.strokeRect(10,10,A-20,W-20),T.fillStyle="#ebc66c",T.textAlign="center",T.font="italic 116px Georgia",T.fillText("Two Aces",A/2,137),T.font="38px Georgia",T.fillText("\u2660 Poker21 \u2660",A/2,209)}),J=[];for(let T of[-1,1]){let A=new Jt({map:le,metalness:.55,roughness:.2,clearcoat:1});J.push(A);let W=g(new Qt(1.28,.4),A,.05,.94,T*1.326);A.userData.plane=W,T<0&&(W.rotation.y=Math.PI)}let ne=[];for(let T of[-1,1])for(let A=0;A<3;A++){let W=new ke;W.position.set((A-1)*.82+.05,1,T*1.39),W.userData.side=T,W.scale.setScalar(1.17),T<0&&(W.rotation.y=Math.PI),i.add(W);let se=g(new et(.1,.1,.025),c,0,0,0,W),F=new Tt({transparent:!0,alphaTest:.15,metalness:.05,roughness:.75,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),ye=g(new Qt(.65,.65,32,8),F,0,0,.047,W);ye.castShadow=!1,ye.receiveShadow=!1,ne.push({group:W,mat:F,back:se,n:A})}for(let T of[-1,1])for(let A of[-.54,.64])for(let W of[.78,1.1]){let se=m(.014,.018,c,A,W,T*1.35,"z")}let Oe=i.children.length;for(let T of[-1.7,-.35,1.48])for(let A of[-1.21,1.21]){let W=m(.128,.13,c,T,1.44,A,"x")}for(let T of[-1.7,-.35,1.48])for(let A of[-1,1])y(.125,.004,u,T+.08,1.44,A*1.21,"x"),y(.125,.004,u,T-.08,1.44,A*1.21,"x");for(let T of[-1.7,-.35,1.48])for(let A of[-.96,.96])m(.135,.08,c,T,1.49,A),m(.108,.082,u,T,1.498,A),y(.125,.015,c,T,1.54,A,"y"),y(.111,.006,c,T,1.535,A,"y");let We=[],De=[],nt=["#ab2338","#1b684b","#2455a5"].map(T=>s(T,.08,.55)),dt=s("#eee9d6",.04,.6),xt=i.children.length;for(let[T,A,W,se]of[[-1.47,.85,0,5],[-1.13,.88,2,4],[.38,.86,0,3],[1.43,-.75,2,4],[1.88,-.56,0,3]])for(let F=0;F<se;F++){m(.104,.033,nt[W],T,1.49+F*.037,A);for(let ye=0;ye<6;ye++){let ee=ye*Math.PI/3,pe=f(.024,.021,.012,dt.clone(),T+Math.cos(ee)*.103,1.49+F*.037,A+Math.sin(ee)*.103);pe.rotation.y=Math.PI/2-ee,pe.castShadow=!1,pe.receiveShadow=!1,pe.userData.edgeIndex=ye,We.push(pe)}if(F===se-1){let ye=new Tt({transparent:!0,alphaTest:.1,roughness:.65}),ee=g(new Qt(.208,.208),ye,T,1.511+F*.037,A);ee.rotation.x=-Math.PI/2,ee.castShadow=!1,ee.receiveShadow=!1,De.push({mat:ye,n:W})}}let Ot=i.children.slice(xt);M.push(...i.children.slice(Oe));let Pt=new ke;Pt.position.set(.47,1.78,0),Pt.scale.set(.82/1.24,.82/.86,.82/.95),i.add(Pt);let St=new ke;Pt.add(St);let Ye=new E((.47-.96)*1.24,(1.78-1.42)*.86,0).normalize(),mt=new E(0,0,1),Ct=new E().crossVectors(Ye,mt).normalize();St.quaternion.setFromRotationMatrix(new ut().makeBasis(mt,Ct,Ye));let V=d.clone();g(new Bt(.53,.06,16,80),V,0,0,0,St),g(new Bt(.473,.014,10,64),c,0,0,-.02,St);for(let T of[Math.PI]){let A=g(new et(.09,.39,.045),c,Math.sin(T)*.26,Math.cos(T)*.26,0,St);A.rotation.z=-T}for(let T of[-1,1]){let A=g(new et(.35,.075,.06),c,T*.265,0,0,St);g(new et(.32,.035,.064),u,T*.265,0,.006,St)}let Q=g(new tt(.195,.195,.075,64),c,0,0,.035,St);Q.rotation.x=Math.PI/2;let fe=g(new ii(.177,64),new Tt({color:"#040607",metalness:.08,roughness:.4}),0,0,.085,St);fe.receiveShadow=!1,ue(.38,c,0,-.025,.105,!1,St);let ae={classic:new ke,sport:new ke,formula:new ke};for(let T of St.children.slice())ae.classic.add(T);Object.values(ae).forEach(T=>St.add(T));function ce(T,A,W,se){let F=new At(A.map(([ye,ee])=>new E(ye,ee,0)),!0);g(new It(F,72,W,12,!0),se,0,0,0,T)}ce(ae.sport,[[-.31,-.4],[.31,-.4],[.5,-.18],[.52,.13],[.32,.44],[0,.52],[-.32,.44],[-.52,.13],[-.5,-.18]],.062,V);for(let T of[-1,1])g(new et(.35,.065,.045),h,T*.27,0,0,ae.sport),g(new et(.065,.3,.045),h,T*.12,-.22,0,ae.sport);g(new Bt(.5,.018,8,64,.22),p,0,0,.005,ae.sport),ce(ae.formula,[[-.48,-.26],[-.54,.17],[-.4,.27],[-.27,.14],[.27,.14],[.4,.27],[.54,.17],[.48,-.26],[.32,-.28],[.24,-.12],[-.24,-.12],[-.32,-.28]],.065,V),g(new et(.6,.23,.065),u,0,0,0,ae.formula);for(let T of[-1,1])g(new Ut(.035,12,8),p,T*.25,.055,.06,ae.formula),g(new et(.08,.29,.025),h,T*.37,0,-.07,ae.formula);for(let T of["sport","formula"]){let A=g(new tt(.15,.15,.07,48),h,0,0,.035,ae[T]);A.rotation.x=Math.PI/2,g(new ii(.13,48),u,0,0,.078,ae[T]),ue(.25,h,0,-.018,.09,!1,ae[T])}for(let[T,A]of Object.entries(n.steeringDesigns)){let W=new ke;St.add(W),ae[T]=W;let se=s(T==="woodHeritage"?A.color:"#14191d",T==="woodHeritage"?.35:.04,T==="woodHeritage"?.24:.82),F=s(T==="drift"?"#c5a14f":T==="rallySuede"?"#292e33":"#b8c2c9",.85,.25);if(T==="trackYoke"){ot([[-.43,.39,0],[-.51,.12,0],[-.47,-.26,0],[0,-.39,0],[.47,-.26,0],[.51,.12,0],[.43,.39,0]],.065,se,W);for(let pe of[-1,1])g(new Ut(1,24,16),se,pe*.46,.15,.01,W).scale.set(.085,.28,.09),g(new et(.25,.1,.055),F,pe*.23,-.07,.015,W);let ee=g(new et(.45,.28,.085),s("#20282e",.45,.35),0,-.02,.03,W);g(new et(.2,.085,.012),u,0,.035,.08,W);for(let pe of[-1,1])for(let Te of[-.08,.05])g(new Ut(.023,12,8),F,pe*.15,Te,.085,W);continue}A.shape==="round"?g(new Bt(.53,.065,16,80),se,0,0,0,W):A.shape==="flat"?ce(W,[[-.32,-.4],[.32,-.4],[.51,-.12],[.48,.23],[.27,.46],[0,.53],[-.27,.46],[-.48,.23],[-.51,-.12]],.065,se):ot([[-.48,.24,0],[-.52,-.22,0],[0,-.39,0],[.52,-.22,0],[.48,.24,0]],.065,se,W);for(let ee=0;ee<A.spokes;ee++){let pe=ee*Math.PI*2/A.spokes,Te=g(new et(.39,.065,.05),F,Math.cos(pe)*.25,Math.sin(pe)*.25,.015,W);Te.rotation.z=pe}let ye=g(new tt(.15,.15,.075,40),u,0,0,.05,W);ye.rotation.x=Math.PI/2,ue(.23,h,0,-.015,.095,!1,W),(T==="rallySuede"||T==="carbonD")&&g(new et(.045,.09,.025),s("#ed5555",.1,.6),0,.51,.06,W)}let he=s("#b9ab8a",.15,.8),I=s("#171c20",.02,.85);for(let[T,A]of Object.entries(ae)){if(T==="trackYoke")continue;let W=T==="classic"?.53:T==="sport"?.51:.47;for(let F of[-1,1]){if(T!=="formula"){let ye=g(new Bt(W,.072,12,30,.64),I,0,0,.003,A);ye.rotation.z=F<0?Math.PI-.32:-.32}for(let ye=0;ye<9;ye++){let ee=(F<0?Math.PI:0)-.28+ye*.07;g(new Ut(.007,6,4),he,Math.cos(ee)*(W-.045),Math.sin(ee)*(W-.045),.063,A)}}let se=g(new et(.065,.1,.035),T==="classic"?c:p,0,T==="formula"?.16:.51,.045,A);for(let F=0;F<6;F++){let ye=F*Math.PI/3,ee=g(new tt(.012,.012,.012,6),h,Math.cos(ye)*.13,Math.sin(ye)*.13,.099,A);ee.rotation.x=Math.PI/2}}let ge=new E(.96,1.32,0),Ae=new E(.47,1.78,0),j=Ae.clone().sub(ge),te=ge.clone().add(Ae).multiplyScalar(.5),Pe=f(.12,j.length(),.095,c,...te.toArray());Pe.quaternion.setFromUnitVectors(new E(0,1,0),j.normalize());let Se=Ge(.26,.08,.66,.035,u,.96,1.3,0);for(let T of[-1,1])Ge(.16,.16,.09,.02,u,.96,1.22,T*.26),m(.014,.012,c,.96,1.347,T*.24);Se.name="steering-chassis-mount",f(.075,Pe.geometry.parameters.height-.04,.1,u,...te.toArray()).quaternion.copy(Pe.quaternion);let Re=-1.84,we=1.99,Ve=.74,je=new ke;je.name="garage-turbine-primary",je.position.set(Re,we,0),i.add(je);let it=i.children.length;m(Ve,.51,c,Re,we,0,"z"),m(.67,.54,u,Re,we,0,"z");for(let T of[-1,1]){let A=T*.29;y(.72,.055,u,Re,we,A),y(.75,.022,c,Re,we,A+T*.03),y(.665,.012,p,Re,we,A+T*.025);for(let W=0;W<14;W++){let se=W*Math.PI/7,F=[],ye=[];for(let Te=0;Te<=16;Te++){let pt=Te/16,Mt=.22+pt*.44,ht=se+.55*pt;for(let ie of[-.15,.15])F.push(Re+Math.sin(ht+ie)*Mt,we+Math.cos(ht+ie)*Mt,A+T*(.018+Math.sin(pt*Math.PI)*.12))}for(let Te=0;Te<16;Te++){let pt=Te*2;ye.push(pt,pt+1,pt+2,pt+1,pt+3,pt+2)}let ee=new ct;ee.setAttribute("position",new Ne(F,3)),ee.setIndex(ye),ee.computeVertexNormals(),v.side=Ht,g(ee,v);let pe=new At(Array.from({length:17},(Te,pt)=>{let Mt=pt/16,ht=.22+Mt*.44,ie=se+.55*Mt-.15;return new E(Re+Math.sin(ie)*ht,we+Math.cos(ie)*ht,A+T*(.025+Math.sin(Mt*Math.PI)*.12))}));g(new It(pe,20,.009,6,!1),p)}m(.215,.07,c,Re,we,A+T*.085,"z"),m(.18,.085,u,Re,we,A+T*.11,"z")}for(let T=0;T<12;T++){let A=T*Math.PI/6,W=f(.045,.15,.2,u,Re+Math.cos(A)*.735,we+Math.sin(A)*.735,0);W.rotation.z=A}i.updateMatrixWorld(!0);for(let T of i.children.slice(it))je.attach(T);je.rotation.set(0,Math.PI/2,0),je.scale.set(.96/1.24,.96/.86,.96/.95);let Ke=je.clone(!0);Ke.name="garage-turbine-secondary",i.add(Ke);let yt=new ke;je.add(yt);let vt=s("#829aaa",.92,.24);for(let T of[-.24,-.08,.08,.24])g(new Bt(.765,.028,10,80),vt,0,0,T,yt);for(let T=0;T<8;T++){let A=T*Math.PI/4,W=g(new tt(.025,.025,.025,6),vt,Math.sin(A)*.73,Math.cos(A)*.73,.35,yt);W.rotation.x=Math.PI/2}let gt={classic:new ke,dual:new ke,titanium:new ke},Nt=s("#a9b7c4",.92,.23),Rt=s("#668bb5",.88,.25);Object.values(gt).forEach(T=>i.add(T));for(let[T,A]of Object.entries({classic:[0],dual:[-.67,.67],titanium:[-.83,-.57,.57,.83]}))for(let W of A){let se=T==="titanium"?Rt:Nt,F=g(new tt(.105,.105,.5,32),se,-2.42,.76,W,gt[T]);F.rotation.z=Math.PI/2;let ye=g(new tt(.079,.079,.012,32),u,-2.678,.76,W,gt[T]);ye.rotation.z=Math.PI/2;let ee=g(new Bt(.094,.012,8,32),se,-2.69,.76,W,gt[T]);ee.rotation.y=Math.PI/2}for(let[T,A]of Object.entries(gt)){let W=T==="classic"?[0]:[-.67,.67];for(let F of W){let ye=g(new tt(.18,.18,.52,40),Nt,-2.19,.76,F,A);ye.rotation.z=Math.PI/2;for(let ee of[-2.36,-2.04]){let pe=g(new Bt(.184,.016,8,40),u,ee,.76,F,A);pe.rotation.y=Math.PI/2,g(new et(.07,.19,.07),Nt,ee,.94,F,A)}}let se=T==="classic"?[0]:T==="dual"?[-.67,.67]:[-.83,-.57,.57,.83];for(let F of se){let ye=g(new tt(.077,.077,.11,32,1,!0),s("#151c23",.35,.65),-2.63,.76,F,A);ye.rotation.z=Math.PI/2;let ee=g(new Bt(.107,.018,10,40),T==="titanium"?Rt:Nt,-2.57,.76,F,A);if(ee.rotation.y=Math.PI/2,T==="titanium")for(let[pe,Te]of[[-2.65,"#6575ba"],[-2.61,"#9f746a"],[-2.58,"#c0a474"]]){let pt=g(new Bt(.106,.008,6,40),s(Te,.85,.3),pe,.76,F,A);pt.rotation.y=Math.PI/2}}}for(let T of[-1,1]){let A=new At([new E(-2.16,1.46,T*.65),new E(-1.94,1.66,T*.69),new E(-1.3,1.59,T*.64),new E(-.98,1.47,T*.7)]);g(new It(A,32,.022,8,!1),c),f(.34,.06,.14,c,-1.84,1.48,T*.4)}for(let T of[-1,1]){let A=new At([new E(-2.45,1.1,T*.7),new E(-2.43,1.36,T*.72),new E(-2.19,1.55,T*.7),new E(-1.9,1.55,T*.68)]);g(new It(A,40,.075,14,!1),u),g(new It(A,40,.019,10,!1),c);for(let W of[-2.2,-1.96]){let se=new At([new E(W,1.43,T*.48),new E(W,1.63,T*.6),new E(W+.24,1.57,T*.82)]);g(new It(se,24,.017,8,!1),c)}}let mn=i.children.length,gn=[],qn=[],ji=[];for(let T=0;T<=48;T++){let A=-.92+T*1.84/48;for(let W of[.64,1.23])qn.push(2.57-.28*(Math.sin(A)*1.25/1.1)**2,W,Math.sin(A)*1.25)}for(let T=0;T<48;T++){let A=T*2;ji.push(A,A+2,A+1,A+1,A+2,A+3)}let vn=new ct;vn.setAttribute("position",new Ne(qn,3)),vn.setIndex(ji),vn.computeVertexNormals();let B=s("#00453f",.72,.14);B.clearcoat=1,B.side=Ht,g(vn,B);for(let T of[.635,1.225]){let A=Array.from({length:65},(W,se)=>{let F=-1.04+se*2.08/64;return new E(2.57-.28*(F/1.1)**2,T,F)});g(new It(new At(A),80,.034,12,!1),c)}for(let T of[-1,1]){let A=T*1,W=2.57-.28*(A/1.1)**2,se=new At([new E(W-.04,.635,A),new E(W+.05,.78,A),new E(W+.065,1.12,A),new E(W-.04,1.25,A)]);g(new It(se,32,.065,12,!1),c);for(let F of[.91,1.065]){let ye=Array.from({length:16},(ee,pe)=>{let Te=T*(.51+pe*.41/15);return new E(2.57-.28*(Te/1.1)**2+.018,F,Te)});gn.push(g(new It(new At(ye),24,.017,8,!1),p))}}let de=i.children.length,Me=[];for(let T=0;T<2;T++){let A=new ke;A.name="hood-playing-card-"+T,A.position.set(1.66+T*.08,1.495+T*.014,T?.23:-.23),A.rotation.set(-Math.PI/2,0,T?-.18:.18),i.add(A);let W=_(.54,.76,.035),se=new Yt(W,{depth:.004,bevelEnabled:!1,curveSegments:10});se.translate(0,0,-.004);let F=g(se,new Tt({color:"#e1d8c4",roughness:.94,metalness:0}),0,0,0,A);F.castShadow=!1,F.receiveShadow=!1;let ye=new qt(n.cardCanvas(e.cards,T));ye.colorSpace=_t,ye.anisotropy=16;let ee=new dn({map:ye,transparent:!0,alphaTest:.1,toneMapped:!1,side:Ht,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});ee.userData.style=e.cards,Me.push(ee);let pe=g(new Qt(.54,.76),ee,0,0,.0015,A);pe.name="printed-card-face-"+T,pe.castShadow=!1,pe.receiveShadow=!1}let Be=i.children.slice(de);M.push(...i.children.slice(mn));let ve=new Tt({map:new qt(n.plateCanvas(e)),roughness:.6}),ze=[];for(let T of[-1,1]){let A=g(new Qt(.79,.463),ve,T*2.605,1.01,0);A.rotation.y=T*Math.PI/2,ze.push({plate:A,sign:T}),T>0&&M.push(A)}let rt=[],Fe={},Xe=s("#7d8c98",.82,.28),$e=s("#202a32",.45,.38),wt=s("#a7c6d5",.98,.055),qe=s("#182029",.35,.48);qe.bumpMap=Y("#888888",.2),qe.bumpScale=.001;function Ge(T,A,W,se,F,ye,ee,pe,Te){let pt=new Yt(_(T,A,se),{depth:W,bevelEnabled:!0,bevelSize:Math.min(.012,W*.2),bevelThickness:Math.min(.012,W*.2),bevelSegments:3,curveSegments:12});return pt.translate(0,0,-W/2),g(pt,F,ye,ee,pe,Te)}function ot(T,A,W,se){return g(new It(new At(T.map(F=>new E(...F))),40,A,12,!1),W,0,0,0,se)}function pn(T,A,W,se){let F=g(new tt(.014,.014,.014,6),Xe,T,A,W,se);F.rotation.x=Math.PI/2}function wn(T,A,W,se,F,ye){let ee=new Zt;ee.moveTo(-se*.5,0),ee.bezierCurveTo(-se*.52,.055,-se*.12,.07,se*.5,.008),ee.quadraticCurveTo(se*.05,-.025,-se*.5,0);let pe=new Yt(ee,{depth:W,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:3,curveSegments:16});pe.translate(0,0,-W/2);let Te=g(pe,F,T,A,0,ye);return Te.rotation.z=-.08,Te}for(let T of["mirrors","frontBumper","rearBumper","sideSkirts","spoiler"]){Fe[T]={};for(let A of T==="spoiler"?["lip","sport","gt","double"]:["club","sport","round","rally","aero"]){let W=new ke;i.add(W),Fe[T][A]=W;let se=["sport","aero"].includes(A)?qe:Xe;if(T==="spoiler"){i.remove(W);let F=yu(A,{paint:a,carbon:qe,metal:Xe});i.add(F),Fe.spoiler[A]=F;continue}if(T==="mirrors")for(let F of[-1,1]){let ye=new ke;W.add(ye),rt.push({group:ye,sign:F});let ee=A==="aero",pe=ee?1.68:A==="round"?1.96:1.86,Te=F*(ee?1.47:1.53),pt=.77;Ge(.18,.08,.15,.035,$e,.64,1.46,F*1.19,ye),ot([[.64,1.47,F*1.19],[.62,1.62,F*1.32],[pt,pe-.07,Te]],ee?.023:.029,se,ye);let Mt=g(new Ut(.046,16,12),$e,pt,pe-.065,Te,ye);if(A==="round"){g(new Ut(1,32,20),Xe,pt,pe,Te,ye).scale.set(.065,.15,.15);let ie=g(new ii(.13,48),wt,pt-.056,pe,Te,ye);ie.rotation.y=-Math.PI/2,ie.castShadow=!1;let Ee=g(new Bt(.136,.009,8,48),Xe,pt-.06,pe,Te,ye);Ee.rotation.y=Math.PI/2}else{let ht=ee?.52:A==="sport"?.43:.38,ie=ee?.11:A==="sport"?.26:.22,Ee=Ge(ht,ie,.095,A==="sport"?.018:ee?.045:.075,A==="club"?Xe:qe,pt,pe,Te,ye);Ee.rotation.y=Math.PI/2;let He=g(new lr(_(ht-.045,ie-.035,.05)),wt,pt-.061,pe,Te,ye);He.rotation.y=-Math.PI/2,He.castShadow=!1,He.receiveShadow=!1;let at=_(ht-.028,ie-.018,.055).getPoints(24).map(lt=>[pt-.058,pe+lt.y,Te+lt.x]);at.push(at[0]),ot(at,.006,Xe,ye)}}else if(T==="sideSkirts")for(let F of[-1,1]){let ye=Ge(A==="aero"?2.75:2.3,A==="aero"?.27:A==="sport"?.19:.12,A==="rally"?.48:A==="aero"?.32:A==="sport"?.23:.13,.05,A==="club"||A==="rally"?se:qe,0,.59,F*1.24,W);if(A==="rally")for(let ee of[-.84,-.42,0,.42,.84]){let pe=Ge(.13,.018,.25,.018,$e,ee,.67,F*1.24,W)}else ot([[-1.08,.54,F*1.3],[0,.53,F*1.32],[1.08,.54,F*1.3]],.009,p,W);for(let ee of[-.87,.87])Ge(.12,.14,.16,.025,$e,ee,.65,F*1.2,W),pn(ee,.61,F*1.33,W);if(A==="sport"){let ee=Ge(.46,.24,.035,.02,qe,-.96,.69,F*1.4,W);ee.rotation.z=-.25}if(A==="aero")for(let ee of[-.95,-.4,.25,.95]){let pe=Ge(.24,.12,.025,.025,qe,ee,.57,F*1.35,W);pe.rotation.z=ee>0?.2:-.2}}else{let F=T==="frontBumper"?1:-1,ye=[[F*2.26,.66,-.92],[F*2.58,.65,-.7],[F*2.67,.65,0],[F*2.58,.65,.7],[F*2.26,.66,.92]];A!=="aero"&&ot(ye,A==="sport"?.061:.047,se,W);for(let ee of[-.67,.67]){ot([[F*2.31,.74,ee],[F*2.5,.68,ee]],.032,$e,W);let pe=Ge(.16,.12,.13,.035,$e,F*2.51,.67,ee,W)}if(A==="aero"){let ee=Ge(.38,.045,1.94,.07,qe,F*2.48,.5,0,W);for(let pe of[-.7,-.27,.27,.7])Ge(.27,.12,.022,.025,$e,F*2.48,.55,pe,W);ot([[F*2.4,.52,-.91],[F*2.64,.52,0],[F*2.4,.52,.91]],.008,Xe,W)}if(A==="club"||A==="rally"){ot([[F*2.5,.67,-.59],[F*2.58,1.08,-.48],[F*2.61,1.14,.48],[F*2.5,.67,.59]],.04,Xe,W);let ee=Ge(.1,.28,A==="rally"?1.12:.79,.04,se,F*2.6,.64,0,W);for(let pe of[-.3,-.1,.1,.3]){let Te=g(new ii(.035,16),u,F*2.66,.64,pe,W);Te.rotation.y=F*Math.PI/2}}if(A==="rally")for(let ee of[-.72,.72])ot([[F*2.53,.65,ee-.14],[F*2.56,.94,ee-.14],[F*2.55,1.04,ee],[F*2.56,.94,ee+.14],[F*2.53,.65,ee+.14]],.036,Xe,W);if(A==="sport")for(let ee of[-.67,.67]){let pe=Ge(.2,.13,.14,.045,$e,F*2.56,.66,ee,W)}if(T==="rearBumper"&&A==="aero")for(let ee of[-.7,-.35,0,.35,.7]){let pe=Ge(.27,.15,.025,.025,qe,-2.46,.48,ee,W);pe.rotation.z=.12}}}}let en=s("#b9e4f5",.28,.17);en.emissive.set("#b9e4f5"),en.emissiveIntensity=1.8;let Ft=s("#ffdda0",.2,.2);Ft.emissive.set("#ffe0a8"),Ft.emissiveIntensity=1.25;for(let T of["frontBumper","rearBumper"])for(let[A,W,se]of[["streetLow",2.1,.12],["driftWide",2.3,.16],["trackGT",2.36,.22],["sport",2.24,.18]]){let F=new ke;Fe[T][A]&&i.remove(Fe[T][A]),i.add(F),Fe[T][A]=F;let ye=T==="frontBumper"?1:-1,ee=T==="rearBumper",pe=A==="trackGT"?.6:A==="driftWide"?.58:.49,Te=.82,pt=ee?[[0,A==="trackGT"?1.36:1.08]]:A==="driftWide"?[[0,1.2],[-.94,.32],[.94,.32]]:A==="trackGT"?[[0,1.08],[-.91,.35],[.91,.35]]:[[0,.98],[-.79,.31],[.79,.31]],Mt=A==="driftWide"?.35:A==="trackGT"?.33:.27,ht=_(W,pe,.1);for(let[ft,st]of pt){let Et=_(st,Mt,.045,Wn);ht.holes.push(new Wn(Et.getPoints(24).map(Xt=>new Ce(Xt.x+ft,Xt.y))))}let ie=new Yt(ht,{depth:se,bevelEnabled:!0,bevelSize:.025,bevelThickness:.018,bevelSegments:4,curveSegments:32}),Ee=ie.attributes.position;for(let ft=0;ft<Ee.count;ft++){let st=Ee.getX(ft),Et=Ee.getY(ft),Xt=Ee.getZ(ft);Ee.setXYZ(ft,ye*(2.64+Xt-.34*(st/(W/2))**2),Te+Et,st)}ie.computeVertexNormals(),g(ie,a,0,0,0,F);for(let[ft,st]of pt){let Et=_(st+.025,Mt+.025,.045).getPoints(48).map(En=>{let hn=En.x+ft;return[ye*(2.64+se+.022-.34*(hn/(W/2))**2),Te+En.y,hn]});Et.push(Et[0]),ot(Et,.014,c,F);let Xt=[];for(let En of[-1,1])for(let hn=-st;hn<st;hn+=.055){let Ti=[];for(let nn=0;nn<=20;nn++){let Pn=-Mt*.43+nn*Mt*.86/20,bi=hn+En*Pn;Math.abs(bi)<st/2-.035&&Ti.push([ye*(2.665-.34*((ft+bi)/(W/2))**2),Te+Pn,ft+bi])}for(let nn=1;nn<Ti.length;nn++)Xt.push(...Ti[nn-1],...Ti[nn])}let Tn=new ct;Tn.setAttribute("position",new Ne(Xt,3)),F.add(new Jr(Tn,new wr({color:"#7d8c98"})))}let He=Array.from({length:41},(ft,st)=>{let Et=-W/2+.04+st*(W-.08)/40;return[ye*(2.64+se+.018-.34*(Et/(W/2))**2),Te+pe/2-.02,Et]});ot(He,.018,c,F);for(let[ft,st]of pt){let Et=[],Xt=[];for(let En=0;En<=24;En++){let hn=ft-st/2-.01+En*(st+.02)/24,Ti=ye*(2.64-.34*(hn/(W/2))**2);for(let nn of[-Mt/2-.01,Mt/2+.01])Et.push(Ti,Te+nn,hn)}for(let En=0;En<24;En++){let hn=En*2;Xt.push(...ye>0?[hn,hn+1,hn+2,hn+1,hn+3,hn+2]:[hn,hn+2,hn+1,hn+1,hn+2,hn+3])}let Tn=new ct;Tn.setAttribute("position",new Ne(Et,3)),Tn.setIndex(Xt),Tn.computeVertexNormals(),g(Tn,u,0,0,0,F)}let at=Array.from({length:41},(ft,st)=>{let Et=-W/2+st*W/40;return[ye*(2.65+se+.045-.34*(Et/(W/2))**2),Te-pe/2-.025,Et]});ot(at,A==="trackGT"?.028:.019,qe,F);let lt=new ct,Gt=[],Kt=[];for(let[ft,st,Et]of at)Gt.push(ft,st,Et,ft-ye*.17,st+.005,Et);for(let ft=0;ft<40;ft++){let st=ft*2;Kt.push(st,st+1,st+2,st+1,st+3,st+2)}if(lt.setAttribute("position",new Ne(Gt,3)),lt.setIndex(Kt),lt.computeVertexNormals(),g(lt,qe,0,0,0,F),T==="rearBumper")for(let ft=0;ft<(A==="trackGT"?5:3);ft++){let st=(ft-(A==="trackGT"?2:1))*.3,Et=Ge(.46,.19,.025,.008,qe,-2.76,Te-pe/2-.035,st,F);Et.rotation.z=-.12}else if(A==="trackGT"){for(let ft of[-.36,.36]){let st=Ge(.38,.27,.035,.012,qe,2.94,Te-pe/2+.045,ft,F);st.rotation.z=-.32,Ge(.27,.027,.13,.008,qe,3.02,Te-pe/2-.075,ft,F)}for(let ft of[-.96,.96]){let st=Ge(.29,.16,.025,.008,qe,2.78,Te-pe/2+.01,ft,F);st.rotation.z=.08}}if(ee)for(let ft of[-1,1])for(let st=0;st<(A==="sport"?2:1);st++){let Et=ft*(.78+st*.15),Xt=g(new tt(.067,.067,.16,32,1,!0),Xe,-2.77,.77,Et,F);Xt.rotation.z=Math.PI/2;let Tn=g(new ii(.056,24),u,-2.86,.77,Et,F);Tn.rotation.y=-Math.PI/2}for(let ft of[-1,1]){let st=ft*(W/2-.055),Et=ye*(2.64+se-.3);ot([[Et,Te-pe/2+.065,st],[Et-ye*.1,Te,st+ft*.035],[Et-ye*.2,Te+pe/2-.065,st-ft*.015]],.043,a,F),ot([[Et+ye*.025,Te-pe/2+.04,st-ft*.025],[Et+ye*.035,Te,st-ft*.025],[Et+ye*.025,Te+pe/2-.04,st-ft*.025]],.012,c,F)}}for(let T of["formula","formulaPro","formulaElite"]){let A=mf(T,{paint:a,carbon:qe,metal:Xe,accent:c});i.add(A),Fe.frontBumper[T]=A}for(let T of["rearBumper","sideSkirts","spoiler"])for(let A of["formula","formulaPro"]){let W=new ke;W.name=T+"-"+A,i.add(W),Fe[T][A]=W;let se=A==="formulaPro";if(T==="rearBumper"){Ge(.48,.16,se?2.3:2.05,.03,qe,-2.47,.45,0,W);for(let F=-3;F<=3;F++){let ye=Ge(.64,.23,.025,.01,qe,-2.48,.44,F*.3,W);ye.rotation.z=-.15}for(let F of[-1,1])ot([[-2.2,.54,F*1],[-2.65,.62,F*1.1]],.025,a,W)}else if(T==="sideSkirts")for(let F of[-1,1]){let ye=Ge(2.35,se?.42:.33,.34,.08,a,-.15,.83,F*1.3,W);ye.rotation.z=-.045,Ge(2.65,.055,.48,.025,qe,-.06,.58,F*1.3,W),Ge(.07,.21,.24,.035,u,.96,.87,F*1.3,W);for(let ee=0;ee<(se?3:1);ee++)Ge(.35,.11,.025,.01,qe,.48-ee*.32,.65,F*1.53,W)}else{i.remove(W);let F=yu(A,{paint:a,carbon:qe,metal:Xe});i.add(F),Fe.spoiler[A]=F}}Fe.headlights={};for(let T of["round","projector","rally","matrix"]){let A=new ke;i.add(A),Fe.headlights[T]=A;for(let W of[-1,1]){let se=W*.74,F=2.57-.28*(se/1.1)**2+.07,ye=1.075;if(T==="matrix"){let ee=Ge(.4,.2,.075,.045,$e,F,ye,se,A);ee.rotation.y=Math.PI/2;let pe=Ge(.35,.15,.01,.035,u,F+.05,ye,se,A);pe.rotation.y=Math.PI/2;for(let Te=0;Te<4;Te++){let pt=Ge(.06,.1,.012,.017,en,F+.065,ye,se-.128+Te*.085,A);pt.rotation.y=Math.PI/2,pt.castShadow=!1}}else{let ee=T==="rally"?.16:T==="round"?.14:.135,pe=g(new tt(ee+.027,ee+.02,.095,48),$e,F,ye,se,A);pe.rotation.z=Math.PI/2;let Te=g(new Bt(ee+.008,.01,10,48),Xe,F+.054,ye,se,A);Te.rotation.y=Math.PI/2;let pt=g(new Ut(1,32,20),T==="round"||T==="rally"?Ft:en,F+.055,ye,se,A);if(pt.scale.set(.025,ee,ee),pt.castShadow=!1,T==="projector"){let Mt=g(new Bt(ee*.8,.008,8,48),en,F+.076,ye,se,A);Mt.rotation.y=Math.PI/2,g(new Ut(1,24,16),wt,F+.081,ye,se,A).scale.set(.022,ee*.53,ee*.53)}if(T==="rally")for(let Mt of[-.07,0,.07]){let ht=Math.sqrt(ee*ee-Mt*Mt);ot([[F+.09,ye-ht,se+Mt],[F+.1,ye,se+Mt],[F+.09,ye+ht,se+Mt]],.009,$e,A)}}}}for(let[T,A]of Object.entries(n.streetHeadlights)){let W=new ke;i.add(W),Fe.headlights[T]=W;let se=s(A.color,.12,.22);se.emissive.set(A.color),se.emissiveIntensity=A.smoke?.35:1.1;let F=s(A.smoke?"#1c3348":"#83b6d5",.45,.12);for(let ye of[-1,1]){let ee=ye*.72,pe=2.57-.28*(ee/1.1)**2+.07,Te=1.075;if(A.shape==="sportHousing"){let ht=new Zt;ht.moveTo(-.29,.12),ht.lineTo(.23,.09),ht.quadraticCurveTo(.32,.02,.26,-.13),ht.lineTo(-.25,-.14),ht.closePath();let ie=g(new Yt(ht,{depth:.09,bevelEnabled:!0,bevelSize:.018,bevelThickness:.018,bevelSegments:3,steps:1}),$e,pe+.02,Te,ee,W);ie.rotation.y=Math.PI/2;for(let Ee=0;Ee<2;Ee++){let He=ee+(Ee-.5)*.24;if(g(new Ut(1,24,16),F,pe+.13,Te,He,W).scale.set(.022,.067,.067),A.signature==="rings"){let lt=g(new Bt(.086,.01,10,48),se,pe+.155,Te,He,W);lt.rotation.y=Math.PI/2}if(A.signature==="doubleL"&&ot([[pe+.155,Te+.075,He-.085],[pe+.155,Te-.075,He-.085],[pe+.155,Te-.075,He+.075]],.012,se,W),A.signature==="pixels")for(let lt=0;lt<3;lt++)g(new et(.014,.026,.026),se,pe+.155,Te+.09,He-.055+lt*.055,W)}A.signature==="arc"&&ot([[pe+.155,Te-.09,ee-.25],[pe+.155,Te+.1,ee-.25],[pe+.155,Te+.12,ee],[pe+.155,Te+.07,ee+.25]],.012,se,W);continue}let pt=Ge(.47,.25,.1,.04,$e,pe,Te,ee,W);pt.rotation.y=Math.PI/2;for(let ht of[-.18,.18]){g(new et(.1,.07,.035),Xe,pe-.035,Te-.15,ee+ht,W);let ie=g(new tt(.012,.012,.018,12),c,pe+.02,Te-.13,ee+ht,W);ie.rotation.z=Math.PI/2}if(["doubleU","brow","triBeam"].includes(A.shape)){let ht=A.shape==="doubleU"?2:1;for(let ie=0;ie<ht;ie++){let Ee=ee+(ie-(ht-1)/2)*.21;if(g(new Ut(1,24,16),F,pe+.073,Te,Ee,W).scale.set(.019,.067,.067),A.shape==="doubleU")ot([[pe+.1,Te+.075,Ee-.08],[pe+.1,Te-.04,Ee-.08],[pe+.1,Te-.08,Ee-.045],[pe+.1,Te-.08,Ee+.045],[pe+.1,Te-.04,Ee+.08],[pe+.1,Te+.075,Ee+.08]],.01,se,W);else if(A.shape==="brow"){ot([[pe+.1,Te+.055,Ee-.19],[pe+.1,Te+.093,Ee-.14],[pe+.1,Te+.093,Ee+.19]],.011,se,W);let at=g(new Bt(.068,.006,8,32),se,pe+.095,Te-.015,Ee,W);at.rotation.y=Math.PI/2}else for(let at=0;at<3;at++){let lt=at*Math.PI*2/3-Math.PI/2;ot([[pe+.102,Te+Math.sin(lt)*.025,Ee+Math.cos(lt)*.025],[pe+.102,Te+Math.sin(lt)*.1,Ee+Math.cos(lt)*.1]],.011,se,W)}}continue}if(A.shape==="bar"){for(let[ht,ie,Ee]of[[.035,.41,.025],[-.045,.33,.012]]){let He=Ge(ie,Ee,.014,.006,se,pe+.064,Te+ht,ee,W);He.rotation.y=Math.PI/2,He.castShadow=!1}continue}if(A.shape==="square"){let ht=Ge(.37,.17,.024,.015,se,pe+.065,Te,ee,W);ht.rotation.y=Math.PI/2;for(let ie=0;ie<7;ie++)g(new et(.006,.16,.004),F,pe+.082,Te,ee-.15+ie*.05,W);continue}let Mt=A.count===3?.062:A.count===2?.087:.106;for(let ht=0;ht<A.count;ht++){let ie=ee+(ht-(A.count-1)/2)*(A.count===3?.14:.205),Ee=g(new tt(Mt+.014,Mt+.02,.09,A.shape==="hex"?6:40),u,pe+.035,Te,ie,W);Ee.rotation.z=Math.PI/2;let He=g(new Bt(Mt,.009,8,A.shape==="hex"?6:48),se,pe+.09,Te,ie,W);He.rotation.y=Math.PI/2,He.castShadow=!1;let at=g(new Ut(1,24,16),A.projector?F:se,pe+.077,Te,ie,W);if(at.scale.set(.018,Mt*.74,Mt*.74),at.castShadow=!1,A.projector&&g(new Ut(1,16,12),se,pe+.092,Te,ie,W).scale.set(.006,Mt*.31,Mt*.31),A.cross||A.guard)for(let lt of[-1,1])ot([[pe+.11,Te-Mt*.74,ie-lt*Mt*.74],[pe+.115,Te,ie],[pe+.11,Te+Mt*.74,ie+lt*Mt*.74]],.009,$e,W)}}}let fn={};for(let T of["club","sport","rally","chrome","aero"]){let A=[];fn[T]=A;for(let{wheelGroup:W,sign:se}of H){let F=new ke;W.add(F),A.push(F);let ye=T==="aero"?.94:T==="rally"?1.02:T==="chrome"?.85:.88,ee=T==="aero"||T==="rally"?.9:T==="sport"?.48:T==="chrome"?.38:.62,pe=T==="aero"?1.65:T==="rally"?1.4:T==="sport"?.66:T==="chrome"?1.03:1.2,Te=[],pt=[];for(let Ee=0;Ee<=48;Ee++){let He=-pe+Ee*pe*2/48;for(let at of[-ee/2,ee/2])Te.push(Math.sin(He)*ye,Math.cos(He)*ye,at)}for(let Ee=0;Ee<48;Ee++){let He=Ee*2;pt.push(He,He+1,He+2,He+1,He+3,He+2)}let Mt=new ct;Mt.setAttribute("position",new Ne(Te,3)),Mt.setIndex(pt),Mt.computeVertexNormals();let ie=(T==="chrome"?Xe:T==="club"?a:qe).clone();ie.side=Ht,g(Mt,ie,0,0,0,F);for(let Ee of[-1,1]){let He=Array.from({length:49},(at,lt)=>{let Gt=-pe+lt*pe*2/48;return[Math.sin(Gt)*ye,Math.cos(Gt)*ye,Ee*ee/2]});ot(He,.012,T==="aero"?c:T==="chrome"?Xe:$e,F)}for(let Ee of[-1,1])ot([[0,0,-se*.28],[Ee*.28,.42,-se*.31],[Ee*.49,.68,-se*.31]],.022,$e,F),pn(Ee*.49,.68,-se*.32,F);if(T==="rally"){Ge(.12,.52,ee,.025,$e,-.97,.12,0,F);for(let Ee of[-1,1])for(let He of[-ee/2,ee/2])pn(Ee*.64,.76,He,F)}if(T==="sport")for(let Ee of[-ee/2,ee/2])ot([[-.5,.73,Ee],[0,.9,Ee],[.5,.73,Ee]],.018,c,F);if(T==="aero"){for(let Ee of[-1,1]){let He=new Zt;He.moveTo(-.91,.1),He.quadraticCurveTo(-.97,.94,0,.98),He.quadraticCurveTo(.97,.94,.91,.1),He.lineTo(.7,.1),He.quadraticCurveTo(.66,.72,0,.75),He.quadraticCurveTo(-.66,.72,-.7,.1),He.closePath(),g(new Yt(He,{depth:.025,bevelEnabled:!1}),qe,0,0,Ee*ee/2,F)}for(let Ee=0;Ee<4;Ee++)Ge(.045,.025,ee*.65,.006,u,-.28+Ee*.18,.948,0,F)}F.userData.shell=ie}}Fe.windshield={};for(let[T,A,W,se]of[["deflector",.42,"#b6e3eb",.18],["sport",.82,"#a9d5e7",.23],["touring",1.08,"#c1e3ed",.17],["smoke",.96,"#455f7a",.4],["iridium",1.08,"#8b8dc3",.3],["highClear",1.15,"#c5e8ef",.18],["highSmoke",1.28,"#597187",.38],["grandTour",1.5,"#b8e0e9",.2],["highIridium",1.4,"#9d91ce",.3]]){let ye=function(at,lt){let Gt=["touring","grandTour"].includes(T),Kt=["sport","iridium"].includes(T),ft=(Gt?1.1:T==="deflector"?.78:Kt?.88:.94)*(1-(Kt?.28:Gt?.04:.13)*lt),st=1-at*at;return[1.32+(Gt?.34:.23)*st-A*(Kt?.48:.32)*lt,1.5+A*lt*(Kt?.72+.28*st:.84+.16*st),at*ft]},F=new ke;i.add(F),Fe.windshield[T]=F;let ee=[],pe=[],Te=40,pt=16;for(let at=0;at<=pt;at++)for(let lt=0;lt<=Te;lt++)ee.push(...ye(-1+lt*2/Te,at/pt));for(let at=0;at<pt;at++)for(let lt=0;lt<Te;lt++){let Gt=at*(Te+1)+lt;pe.push(Gt,Gt+1,Gt+Te+1,Gt+1,Gt+Te+2,Gt+Te+1)}let Mt=new ct;Mt.setAttribute("position",new Ne(ee,3)),Mt.setIndex(pe),Mt.computeVertexNormals();let ht=new Jt({color:W,metalness:.05,roughness:.075,transparent:!0,opacity:se,depthWrite:!1,side:Ht,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:.65});F.userData.glass=ht,F.userData.originalTint={color:W,opacity:se};let ie=g(Mt,ht,0,0,0,F);ie.castShadow=!1,ie.receiveShadow=!1,ie.renderOrder=3;let Ee=["smoke","highSmoke"].includes(T)?$e:Xe;ot(Array.from({length:41},(at,lt)=>{let Gt=ye(-1+lt/20,0);return Gt[1]-=.04,Gt}),.045,$e,F);for(let at of[0,1])ot(Array.from({length:41},(lt,Gt)=>ye(-1+Gt/20,at)),at===0?.017:.009,Ee,F);for(let at of[-1,1]){ot(Array.from({length:17},(Kt,ft)=>ye(at,ft/16)),.011,Ee,F);let lt=ye(at,0);Ge(.26,.12,.23,.025,$e,lt[0],lt[1]-.06,lt[2],F),ot([[.99,1.44,at*1.12],[1.18,1.44,at*1.02],lt],.032,Ee,F);let Gt=g(new tt(.013,.013,.018,6),Xe,lt[0]+.04,lt[1]+.014,lt[2],F)}let He=new dn({color:"#ddf4ff",transparent:!0,opacity:.2,depthWrite:!1});for(let at of[-.77,-.69]){let lt=Array.from({length:13},(Kt,ft)=>{let st=ye(at,.18+ft*.058);return st[0]+=.004,st}),Gt=ot(lt,.003,He,F);Gt.castShadow=!1,Gt.receiveShadow=!1,Gt.renderOrder=4}}for(let T of Object.values(Fe.windshield))T.userData.mountRearX=ds([T],T).min.x;let an=new ke;for(let T of i.children.slice())T.userData.groundWheel||an.add(T);i.add(an);let Lt=s("#b8c7d6",.72,.27),bt=new ke,$n=[];i.add(bt);for(let T of[-1.72,1.72])for(let A of[-1,1]){let W=new ke;W.position.set(T,.52,A*1.12),bt.add(W);let se=Array.from({length:193},(ht,ie)=>{let Ee=ie/192,He=Ee*Math.PI*14;return new E(Math.cos(He)*.071,.055+Ee*.36,Math.sin(He)*.071)}),F=g(new It(new At(se),192,.014,10,!1),Lt,0,0,0,W);g(new tt(.039,.039,.23,24),$e,0,.14,0,W);let ye=g(new tt(.018,.018,.28,20),Xe,0,.34,0,W),ee=new ke;ee.position.y=.47,W.add(ee);for(let[ht,ie]of[[W,.04],[ee,-.015]])g(new tt(.095,.095,.026,32),Xe,0,ie,0,ht),g(new tt(.068,.068,.018,24),$e,0,ie+.02,0,ht);g(new et(.14,.075,.18),$e,0,.025,A*.035,W),g(new et(.16,.075,.22),$e,0,0,-A*.075,ee);let pe=new E(T,.56,A*1.12),Te=new E(T,.81,A*1.43),pt=Te.clone().sub(pe);g(new tt(.026,.026,pt.length(),16),$e,...pe.clone().add(Te).multiplyScalar(.5).toArray(),bt).quaternion.setFromUnitVectors(new E(0,1,0),pt.normalize()),$n.push({coil:F,rod:ye,upper:ee})}Fe.brakes={};for(let T of["stock","red","gold","ceramic"]){let A=new ke;i.add(A),Fe.brakes[T]=A;for(let{wheelGroup:W,sign:se}of H){let F=vu(T);F.position.z=se*.165,se<0&&(F.rotation.y=Math.PI),W.add(F),A.userData.brakeAssemblies??=[],A.userData.brakeAssemblies.push(F)}}Fe.nitrous={};let pr=document.createElement("canvas");pr.width=512,pr.height=256;let Cn=pr.getContext("2d");Cn.fillStyle="#101923",Cn.fillRect(0,0,512,256),Cn.strokeStyle="#e8e1cc",Cn.lineWidth=8,Cn.strokeRect(10,10,492,236),Cn.fillStyle="#f5f2e8",Cn.textAlign="center",Cn.font="italic bold 106px Arial",Cn.fillText("N\u2082O",256,117),Cn.font="bold 24px Arial",Cn.fillText("NITROUS OXIDE",256,159),Cn.fillStyle="#d9b36b",Cn.font="bold 18px Arial",Cn.fillText("RACING SYSTEM \xB7 2.5 LB",256,195);for(let T=0;T<42;T++)Cn.fillRect(165+T*4,212,T%3+1,17);let ui=new qt(pr);ui.colorSpace=_t,ui.anisotropy=8;let Yn=document.createElement("canvas");Yn.width=Yn.height=128;let tn=Yn.getContext("2d");tn.fillStyle="#eee9dc",tn.fillRect(0,0,128,128),tn.translate(64,64),tn.strokeStyle="#17202a";for(let T=0;T<=20;T++){let A=-Math.PI*.8+T*Math.PI*1.6/20;tn.lineWidth=T%5?2:4,tn.beginPath(),tn.moveTo(Math.sin(A)*43,-Math.cos(A)*43),tn.lineTo(Math.sin(A)*(T%5?49:53),-Math.cos(A)*(T%5?49:53)),tn.stroke()}tn.fillStyle="#293541",tn.textAlign="center",tn.font="bold 14px Arial",tn.fillText("PSI",0,30),tn.strokeStyle="#c92737",tn.lineWidth=4,tn.beginPath(),tn.moveTo(-9,12),tn.lineTo(26,-31),tn.stroke(),tn.fillStyle="#25313a",tn.beginPath(),tn.arc(0,0,6,0,Math.PI*2),tn.fill();let di=new qt(Yn);di.colorSpace=_t;for(let T of["blue","twin","triple"]){let A=new ke;A.name="nitrous-"+T,i.add(A),Fe.nitrous[T]=A;let W=s(n.item("nitrous",T).color,.65,.27),se=T==="triple"?3:T==="twin"?2:1,F=1.49,ye=-1.3,ee=.37,pe=s("#b4924f",.8,.3),Te=s("#a5b2bd",.85,.24),pt=s("#1b2028",.08,.85),Mt=s("#ab2635",.35,.4);for(let ht of[-1.52,-1.13]){Ge(.095,.05,se*ee+.04,.015,u,ht,1.29,0,A);for(let ie of[-1,1]){let Ee=ie*(se*ee/2-.02);g(new tt(.024,.024,.023,6),Te,ht,1.327,Ee,A)}}for(let ht=0;ht<se;ht++){let ie=(ht-(se-1)/2)*ee,Ee=[[0,-.4],[.075,-.395],[.12,-.37],[.144,-.32],[.145,-.26],[.145,.2],[.14,.25],[.12,.29],[.085,.32],[.045,.34],[.041,.385],[0,.385]].map(([nn,Pn])=>new Ce(nn,Pn)),He=g(new or(Ee,40),W,ye,F,ie,A);He.rotation.z=-Math.PI/2;for(let nn of[-1.52,-1.13]){Ge(.11,.095,.27,.025,pt,nn,1.35,ie,A);let Pn=g(new Bt(.152,.013,8,40),Te,nn,F,ie,A);Pn.rotation.y=Math.PI/2,Ge(.08,.025,.055,.008,Te,nn,F+.155,ie,A),g(new tt(.013,.013,.018,6),u,nn,F+.179,ie,A)}let at=[],lt=[],Gt=[];for(let nn=0;nn<2;nn++)for(let Pn=0;Pn<=16;Pn++){let bi=-.91+Pn*1.82/16;if(at.push(ye+(nn?.12:-.12),F+Math.cos(bi)*.147,ie+Math.sin(bi)*.147),lt.push(nn,Pn/16),nn&&Pn){let Si=17+Pn;Gt.push(Si-18,Si-17,Si,Si-18,Si,Si-1)}}let Kt=new ct;Kt.setAttribute("position",new Ne(at,3)),Kt.setAttribute("uv",new Ne(lt,2)),Kt.setIndex(Gt),Kt.computeVertexNormals();let ft=new Jt({map:ui,roughness:.55,metalness:.05,side:Ht});g(Kt,ft,0,0,0,A);let st=g(new tt(.046,.046,.055,24),pe,-.89,F,ie,A);st.rotation.z=Math.PI/2,Ge(.075,.07,.065,.012,pe,-.845,F,ie,A),g(new tt(.016,.016,.065,16),Te,-.845,F+.045,ie,A);let Et=g(new Bt(.052,.012,8,24),Mt,-.845,F+.092,ie,A);Et.rotation.x=Math.PI/2;for(let nn of[0,Math.PI/3,Math.PI*2/3]){let Pn=Ge(.106,.014,.014,.004,Mt,-.845,F+.092,ie,A);Pn.rotation.y=nn}let Xt=new ke;Xt.position.set(-.84,F+.065,ie+.075),Xt.rotation.x=-Math.PI*.32,A.add(Xt);let Tn=g(new tt(.057,.057,.03,32),Te,0,0,0,Xt);Tn.rotation.x=Math.PI/2;let En=g(new ii(.047,32),new dn({map:di}),0,0,.017,Xt),hn=g(new tt(.024,.024,.055,6),pe,-.79,F,ie,A);hn.rotation.z=Math.PI/2,ot([[-.76,F,ie],[-.7,F-.02,ie],[-.71,1.3,ie],[-.91,1.24,ie]],.014,pt,A);let Ti=g(new tt(.021,.021,.055,12),Te,-.74,F,ie,A);Ti.rotation.z=Math.PI/2}Ge(.07,.07,se*ee,.015,pe,-.91,1.24,0,A),ot([[-.91,1.24,0],[-.66,1.16,.12],[-.2,1.1,.39],[.46,1.11,.49]],.016,pt,A)}Fe.pedals={};for(let T of["classic","aluminium","formula"]){let A=gf(T);i.add(A),Fe.pedals[T]=A}Fe.seat={};for(let T of["red","carbon","emerald","ivory"]){let A=xu(T);A.rotation.y=Math.PI/2,A.position.set(-.8,1,0),i.add(A),Fe.seat[T]=A}let ia=ff(M),pi=nf({paint:a,carbon:qe,metal:Xe});i.add(pi.group);function Za(T){for(let{plate:ie,sign:Ee}of ze){let He=T[Ee>0?"frontBumper":"rearBumper"],at={streetLow:.12,driftWide:.16,trackGT:.22,sport:.18}[He];ie.position.x=Ee*(at===void 0?["club","rally"].includes(He)?2.72:2.605:2.64+at+.055),ie.scale.setScalar(at===void 0?1:.72),ie.position.y=at===void 0?1.01:1.3}let A=["formula","formulaPro","formulaElite"].includes(T.frontBumper);ia.set(A),N.forEach(ie=>ie.visible=!A),pi.group.visible=A||T.turbine==="formula",pi.engine.visible=T.turbine==="formula",be(T);let W=n.glassTints[T.glassTint]||n.glassTints.original;for(let ie of Object.values(Fe.windshield)){let Ee=ie.userData.originalTint;ie.userData.glass.color.set(W.opacity===null?Ee.color:W.color),ie.userData.glass.opacity=W.opacity??Ee.opacity,ie.userData.glass.iridescence=T.glassTint==="violet"?1:0,ie.userData.glass.iridescenceIOR=1.35,ie.userData.glass.iridescenceThicknessRange=[180,420],ie.userData.glass.roughness=T.glassTint==="black"?.2:.075}let se=(n.wheelDiameters[T.wheelSize]||16)/16,F=(se-1)*(.715/.86),ye={standard:1,wide:1.25,ultra:1.45}[T.tyreWidth]||1;for(let{wheelGroup:ie,sign:Ee,tyres:He}of H){ie.scale.set(.88/1.24*se,.88/.86*se,ye/.95),ie.position.y=.715/.86*se,ie.position.z=Ee*(1.36+.25*(ye-1));for(let[at,lt]of Object.entries(He))for(let Gt of lt)Gt.visible=at===(T.tyres||"standard")}let ee=F+({standard:0,raised:.2,comfort:.12,high:.38,rally:.48,extreme:.6}[T.suspension]||0);for(let[ie,Ee]of Object.entries(Fe))if(ie!=="brakes")for(let He of Object.values(Ee))He.parent===i&&(He.userData.mountBaseY??=He.position.y,He.position.y=He.userData.mountBaseY+ee);gn.forEach(ie=>ie.visible=!T.headlights||T.headlights==="classic");for(let[ie,Ee]of Object.entries(fn))for(let He of Ee)He.visible=T.fenders===ie,ie==="club"&&He.userData.shell.color.set(n.item("paint",T.paint).color);Lt.color.set(n.item("suspension",T.suspension).color),an.position.y=ee,pi.group.position.y=ee-(["formula","aeroPrototype"].includes(T.chassis)?.18:0),bt.visible=ee>0,$n.forEach(({coil:ie,rod:Ee,upper:He})=>{ie.scale.y=1+ee/.415,Ee.scale.y=1+ee/.28,Ee.position.y=.34+ee/2,He.position.y=.47+ee});for(let[ie,Ee]of Object.entries(Fe))for(let[He,at]of Object.entries(Ee))at.visible=(ie==="pedals"?T.pedals||"classic":T[ie])===He;A&&Object.values(Fe.headlights).forEach(ie=>ie.visible=!1);for(let[ie,Ee]of Object.entries(Fe.brakes))for(let He of Ee.userData.brakeAssemblies||[])He.visible=(T.brakes||"stock")===ie;Object.entries(ae).forEach(([ie,Ee])=>Ee.visible=ie===(T.steering||"classic")),Object.entries(gt).forEach(([ie,Ee])=>Ee.visible=ie===(T.exhaust||"classic")),yt.visible=T.turbine==="boost",je.visible=T.turbine!=="formula";let pe=["twin","twinBig"].includes(T.turbine),Te=T.turbine==="twinBig",pt=Te?.9:pe?.52:T.turbine==="boost"?.96:.9;je.scale.set(pt/1.24,pt/.86,pt/.95),je.position.set(Re,we+(Te?.06:pe?-.2:-.04),pe?Te?-.7:-.44:0),Ke.visible=pe,Ke.scale.copy(je.scale),Ke.position.set(Re,we+(Te?.06:-.2),Te?.7:.44);let Mt=ds(T.turbine==="formula"?[pi.engine]:[je,Ke],an);for(let ie of Object.values(Fe.spoiler))ie.userData.fitTurbines(Mt);let ht=T.badges||[];if(b.forEach(ie=>ie.visible=!ht.length&&(!T.vinyl||T.vinyl==="none")),J.forEach(ie=>ie.userData.plane.visible=!ht.length&&(!T.vinyl||T.vinyl==="none")),ne.forEach(({group:ie,mat:Ee,back:He,n:at})=>{let lt=ht[at];ie.position.x=(at-(ht.length-1)/2)*.82+.05,ie.visible=!!lt;let Gt=lt+":"+(T.prizeTotal||0);if(!lt||Ee.userData.badge===Gt)return;let Kt=new Zt,ft=.65/512,st=(Et,Xt)=>[(Et-256)*ft,(256-Xt)*ft];if(lt==="millionaire"||lt==="day-hero")Kt.absarc(0,0,204*ft,0,Math.PI*2,!1);else if(lt==="rating-top10"){for(let Et=0;Et<6;Et++){let Xt=Et*Math.PI/3-Math.PI/2,Tn=st(256+Math.cos(Xt)*215,256+Math.sin(Xt)*215);Et?Kt.lineTo(...Tn):Kt.moveTo(...Tn)}Kt.closePath()}else Kt.moveTo(...st(80,88)),Kt.quadraticCurveTo(...st(256,0),...st(432,88)),Kt.lineTo(...st(420,296)),Kt.quadraticCurveTo(...st(390,400),...st(256,465)),Kt.quadraticCurveTo(...st(122,400),...st(92,296)),Kt.closePath();He.geometry.dispose(),He.geometry=new Yt(Kt,{depth:.035,bevelEnabled:!0,bevelSegments:3,steps:1,bevelSize:.014,bevelThickness:.012,curveSegments:24}),Ee.map?.dispose(),Ee.map=new qt(n.badgeCanvas(lt,T)),Ee.map.colorSpace=_t,Ee.map.anisotropy=16,Ee.emissive.set("#ffffff"),Ee.emissiveMap=Ee.map,Ee.emissiveIntensity=.35,Ee.userData.badge=Gt,Ee.needsUpdate=!0}),a.color.set(n.item("paint",T.paint).color),o.color.copy(a.color).multiplyScalar(.45),h.color.set(n.wheelPaintColor(T)),G!==T.wheels){for(let ie of R)ie.removeFromParent(),ie.geometry.dispose();R.length=0;for(let{wheelGroup:ie,sign:Ee}of H)for(let He of[1,-1])for(let at of n.wheelDesign(T.wheels)){let lt={bronzeSix:.029,deepFive:.048,muscleFive:.06,triBlade:.105,turbofan:.037,fiveSpoke:.049,legend:.034,splitY:.024,concaveTen:.026,rallyMulti:.02,crossMesh:.014,copper:.015,splitStar:.022,splitSix:.025,forged:.025}[T.wheels]||.02,Gt=[],Kt=[];at.forEach(([Xt,Tn],En)=>{let hn=at[Math.max(0,En-1)],Ti=at[Math.min(at.length-1,En+1)],nn=Ti[0]-hn[0],Pn=Ti[1]-hn[1],bi=Math.hypot(nn,Pn)||1,Si=lt*(.65+.35*En/(at.length-1));Gt.push([Xt-Pn/bi*Si,Tn+nn/bi*Si]),Kt.push([Xt+Pn/bi*Si,Tn-nn/bi*Si])});let ft=new Zt;[...Gt,...Kt.reverse()].forEach(([Xt,Tn],En)=>En?ft.lineTo(Xt,Tn):ft.moveTo(Xt,Tn)),ft.closePath();let st=new Yt(ft,{depth:.035,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:2,steps:1}),Et=st.attributes.position;for(let Xt=0;Xt<Et.count;Xt++){let Tn=Math.hypot(Et.getX(Xt),Et.getY(Xt)),En=(T.wheels==="deepFive"?.095:T.wheels==="concaveTen"?.075:.025)*(1-Math.min(1,Tn/.51));Et.setZ(Xt,Ee*He*((He===1?.255:.235)-En+Et.getZ(Xt)))}Et.needsUpdate=!0,st.computeVertexNormals(),R.push(g(st,h,0,0,0,ie))}G=T.wheels}c.color.set(n.item("trim",T.trim).color),c.roughness=["brushedSteel","gunmetal","satinNickel"].includes(T.trim)?.48:["cobalt","anodizedRed","champagne"].includes(T.trim)?.3:.135,c.metalness=.95,d.userData.style!==T.upholstery&&(d.map?.dispose(),d.map=new qt(n.upholsteryCanvas(T.upholstery)),d.map.colorSpace=_t,d.map.wrapS=d.map.wrapT=bn,d.map.repeat.set(12,2),d.color.set("#ffffff"),d.roughness=["alcantara","blueSuede","greenSuede"].includes(T.upholstery)?.95:T.upholstery==="carbonWeave"?.28:.38,d.userData.style=T.upholstery,d.needsUpdate=!0),n.chipPalette(T.chips).forEach((ie,Ee)=>{nt[Ee].color.set(ie),nt[Ee].roughness=T.chips==="ceramic"?.25:.55}),dt.color.set(n.chipEdgeColor(T.chips)),We.forEach(ie=>{ie.visible=!0,ie.material.color.set(T.chips==="tournament"?["#c6414f","#e1bc3e","#5b9c69","#4c73c5"][ie.userData.edgeIndex%4]:n.chipEdgeColor(T.chips))}),De.forEach(({mat:ie,n:Ee})=>{ie.userData.style!==T.chips&&(ie.map?.dispose(),ie.map=new qt(n.chipCanvas(T.chips,Ee)),ie.map.colorSpace=_t,ie.map.anisotropy=8,ie.userData.style=T.chips,ie.needsUpdate=!0)}),Me.forEach((ie,Ee)=>{ie.userData.style!==T.cards&&(ie.map?.dispose(),ie.map=new qt(n.cardCanvas(T.cards,Ee)),ie.map.colorSpace=_t,ie.map.anisotropy=16,ie.userData.style=T.cards,ie.needsUpdate=!0)}),R.forEach(ie=>ie.visible=!0),S.forEach(ie=>ie.visible=!0),p.color.set(n.item("light",T.light).color),p.emissive.copy(p.color),v.color.copy(p.color).multiplyScalar(.075),v.emissive.copy(p.color),v.emissiveIntensity=.045,ve.userData.number!==T.number+T.region&&(ve.map?.dispose(),ve.map=new qt(n.plateCanvas(T)),ve.userData.number=T.number+T.region,ve.needsUpdate=!0)}let ps=new Tt({color:p.color.clone(),emissive:p.color.clone(),emissiveIntensity:.65,roughness:.5}),fr=new ke;an.add(fr);for(let T of[-1,1]){Ge(2.62,.09,.12,.025,u,-.03,.47,T*.76,fr);let A=g(new et(2.48,.018,.075),ps,-.03,.417,T*.76,fr);for(let W of[-1.13,1.06])Ge(.12,.16,.18,.018,u,W,.53,T*.76,fr)}let zt=new ns(p.color,.45,2,2);zt.position.set(-1.9,2,.48),an.add(zt);let Qn=new ke;i.add(Qn);let Bn=s("#161d22",.34,.56),qi=s("#917252",.05,.86),Br=new Zt;[[-2.55,-.72],[-1.55,-1.03],[.25,-1.1],[.8,-.67],[1.42,-.24],[2.38,-.17],[2.38,.17],[1.42,.24],[.8,.67],[.25,1.1],[-1.55,1.03],[-2.55,.72]].forEach(([T,A],W)=>W?Br.lineTo(T,A):Br.moveTo(T,A)),Br.closePath();let ra=g(new Yt(Br,{depth:.055,bevelEnabled:!0,bevelThickness:.008,bevelSize:.012,bevelSegments:2}),Bn,0,.48,0,Qn);ra.rotation.x=Math.PI/2,Ge(3.85,.035,.24,.025,qi,-.08,.395,0,Qn);for(let T of[-1.65,-.8,.15,1.2])for(let A of[-.075,.075]){let W=g(new tt(.018,.018,.008,12),Xe,T,.373,A,Qn)}for(let T of[-1,1]){ot([[-1.85,.4,T*.68],[-.8,.38,T*.79],[.3,.4,T*.82],[.8,.44,T*.51]],.025,Bn,Qn),ot([[-1.85,.4,T*.33],[-.8,.37,T*.37],[.3,.4,T*.39],[.8,.44,T*.27]],.022,Bn,Qn);for(let A=0;A<3;A++){let W=Ge(.32,.11,.022,.008,Bn,.25+A*.19,.44,T*(.98-A*.1),Qn);W.rotation.y=T*-.24}}let cn=new Zt;cn.moveTo(-2.65,.78),cn.lineTo(-1.65,.44),cn.lineTo(-1.65,.36),cn.lineTo(-2.65,.53),cn.closePath();for(let T=-3;T<=3;T++)g(new Yt(cn,{depth:.022,bevelEnabled:!1}),Bn,0,0,T*.205,Qn);let Li=g(new et(1.04,.035,1.4),Bn,-2.15,.6,0,Qn);Li.rotation.z=-.32;let Gn=new ke;i.add(Gn);for(let T of[-1,1]){Ge(2.8,.4,.42,.12,a,-.16,.91,T*1.17,Gn),Ge(2.95,.075,.55,.035,qe,-.12,.65,T*1.17,Gn),ot([[-1.55,1.14,T*1.28],[-.2,1.17,T*1.35],[1.15,1.1,T*1.13]],.055,c,Gn),Ge(.1,.24,.27,.035,u,1.16,.94,T*1.18,Gn);for(let A=0;A<3;A++)Ge(.025,.19,.29,.008,c,.82-A*.16,1.1,T*1.39,Gn);ot([[1.87,.65,T*.84],[2.18,.78,T*.74],[2.25,.84,0]],.06,c,Gn),Ge(.09,.48,.08,.025,Xe,-1.95,1.08,T*.67,Gn)}Ge(.48,.08,1.98,.035,qe,-1.96,1.35,0,Gn),ot([[-2.17,1.4,-.97],[-2.17,1.4,.97]],.025,c,Gn);let yn=new ke;i.add(yn);let ei=s("#e9bd68",.72,.25);for(let T of[-1,1]){g(new Ut(1,32,20),qe,-.55,1.01,T*.88,yn).scale.set(1.15,.28,.34);let W=Ge(.12,.32,.45,.07,u,.42,1.04,T*.89,yn);for(let se=0;se<5;se++)Ge(.23,.025,.35,.01,$e,-.4-se*.16,1.27,T*.88,yn);ot([[-1.62,.72,T*.95],[-.8,.69,T*1.22],[.35,.72,T*1.12],[.65,.79,T*.89]],.025,ei,yn);for(let se=0;se<3;se++){let F=Ge(.55,.035,.35,.02,qe,1.58+se*.17,.55+se*.12,T*(.82+se*.12),yn);F.rotation.z=-.2}}let In=new Zt;In.moveTo(-1.9,1.2),In.lineTo(-1.6,1.92),In.lineTo(-.82,1.6),In.lineTo(-.6,1.23),In.closePath();let Ka=g(new Yt(In,{depth:.045,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2,steps:1}),qe,0,0,-.022,yn);ot([[-1.9,1.2,0],[-1.6,1.92,0],[-.82,1.6,0]],.018,ei,yn);let ms=s("#597480",.35,.13);ms.transparent=!0,ms.opacity=.42,ms.side=Ht,g(new Ut(1,48,24,0,Math.PI*2,0,Math.PI/2),ms,-.3,1.42,0,yn).scale.set(1.25,.52,.46);for(let T of[-1,1])ot([[-1.48,1.43,T*.12],[-1,1.68,T*.39],[-.25,1.94,T*.33],[.6,1.64,T*.28],[.93,1.43,T*.12]],.025,qe,yn);let _f=tf(i,[Qn,...Object.values(Fe.windshield),...Object.values(Fe.mirrors),...ne.map(T=>T.group),fr,...Object.values(Fe.pedals),yn,Pt,je,Ke,bt,...Object.values(Fe.seat)]),xf=Za;function Mu(T){xf(T),Gn.visible=T.chassis==="club",Gn.position.y=an.position.y,yn.visible=T.chassis==="aeroPrototype",yn.position.y=an.position.y;let A=["formula","aeroPrototype"].includes(T.chassis),W=A?1.13:1;_f.set(A);let se=ds([Pt],i);for(let F of Object.values(Fe.windshield))F.scale.z=A?.72:1,F.position.x=ef(se.max.x,F.userData.mountRearX),F.position.y=A?-.135:0;for(let{group:F,sign:ye}of rt)F.position.z=A?ye*1.19*(Pl(.64)-1):0,F.position.y=A?-.122:0;q.visible=!A,Qn.visible=A,Qn.position.y=an.position.y;for(let{group:F}of ne)F.position.z=F.userData.side*(A?1.365*Pl(F.position.x)+.045:T.chassis==="club"?1.44:1.39);fr.scale.z=A?.65:1,ps.color.copy(p.color),ps.emissive.copy(p.color);for(let F of[...Ot,...Be])F.visible=!A;for(let F of Object.values(Fe.pedals))F.position.x=A?-.65:0,F.position.y=an.position.y-.06;i.scale.x=1.24*W;for(let{wheelGroup:F}of H)F.scale.x/=W;zt.color.copy(p.color)}return Mu(e),{car:i,update:Mu,measureClearance(){let T=ds([Pt],i),A=Object.values(Fe.windshield).find(W=>W.visible);return A?ds([A],i).min.x-T.max.x:null}}}function royalCamera(camera,view){
 const shots={
  lights:[4.87,1.24,1.528,3.126,.905,.765,27],
  cabin:[-.086,1.492,-.112,.627,1.09,.212,68],
  seats:[.709,1.535,-.632,-.551,1.126,.428,56],
  rear:[-5.893,1.86,4.28,-.533,.916,0,34],
  front:[6.115,2.073,4.52,.554,.891,0,32]
 }
 const a=shots[view]
 if(!Array.isArray(a))return false
 camera.fov=a[6];camera.near=.025;camera.zoom=Math.min(1,camera.aspect/1.76)
 camera.position.set(a[0],a[1],a[2]);camera.lookAt(a[3],a[4],a[5]);camera.updateProjectionMatrix()
 return true
}
window.pokerCreateGarage3D=function(r,e,t={}){let n=t.parking&&window.PokerGarage.adminTransport(e.transport),i=window.PokerGarage.adminTransport(e.transport)&&matchMedia("(max-width: 768px), (pointer: coarse)").matches,s=t.snapshotOnly&&t.notification,a=s?512:i?1024:2048,o;try{o=new xi({alpha:!0,antialias:!0,powerPreference:"low-power"})}catch{return r.textContent="3D-\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u043D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435",null}o.setPixelRatio(t.snapshotOnly?1:Math.min(window.devicePixelRatio||1,2)),o.outputColorSpace=_t,o.toneMapping=vi,o.toneMappingExposure=t.parking&&!["bicycle","scooter","hoverboard"].includes(e.transport)?.88:1.05,o.shadowMap.enabled=!0,o.shadowMap.type=Xs,r.appendChild(o.domElement),o.domElement.setAttribute("aria-label",e.transport==="bicycle"?"\u041E\u0431\u044A\u0451\u043C\u043D\u044B\u0439 \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434: \u043F\u043E\u0442\u044F\u043D\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C":"\u041E\u0431\u044A\u0451\u043C\u043D\u0430\u044F \u043C\u0430\u0448\u0438\u043D\u0430: \u043F\u043E\u0442\u044F\u043D\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C"),o.domElement.setAttribute("role","img");let c=new Hn,l=new on(t.snapshotOnly?25:35,1,.1,60);l.zoom=t.previewScale||1,c.add(new ci("#c6d9ef","#44311e",1.25));for(let[S,H,G,b,N]of[["#fff0d0",4,1,6,5],["#9dcfff",2,-4,3,-3],["#ffffff",1.5,0,5,-4]]){let k=new Xn(S,H);k.position.set(G,b,N),n&&(G===-4&&k.position.set(-5,5,1),k.intensity*=G===1?.78:.36),k.castShadow=S==="#fff0d0",k.shadow.bias=-2e-4,k.shadow.normalBias=.025,k.shadow.mapSize.set(a,a),k.shadow.camera.left=-5,k.shadow.camera.right=5,k.shadow.camera.top=5,k.shadow.camera.bottom=-5,c.add(k)}let h=new Hn;h.background=new Je(t.roster||t.parking?"#171619":"#48505b");for(let[S,H,G,b,N,k]of[[0,5,0,7,.1,2],[4,2,0,.1,3,1.3],[-4,3,-2,.1,2,5],[0,2,-5,6,1,.1],[0,1.5,5,6,.35,.1]]){let z=new Qe(new et(b,N,k),new dn({color:"#ffffff"}));(t.roster||t.parking)&&(z.material.color.setRGB(6.5,6.1,5.6),n&&z.material.color.multiplyScalar(.52),H===5?z.scale.z=.45:z.scale.y=.48),z.position.set(S,H,G),h.add(z)}if(t.parking&&!["bicycle","scooter","hoverboard"].includes(e.transport))for(let[S,H,G,b,N,k,z,le,J]of[[-4,-1.25,2.7,5,.24,.14,4.2,3.8,3.2],[0,-2,4,10,1.15,.1,.48,.38,.31],[4,-1,-3,.12,.32,6,3,3.5,4],[-3,1.3,4,.32,4,.12,2.4,2.2,2],[0,4,2,9,.1,.26,3.4,3.6,4]]){let ne=new Qe(new et(b,N,k),new dn({color:new Je(z,le,J)}));ne.position.set(S,H,G),h.add(ne)}let u=new Dr(o),d=u.fromScene(h,.05,.1,100,{size:s?64:i?t.parking?128:64:256});c.environment=d.texture,c.environmentIntensity=1.5,h.traverse(S=>{S.geometry?.dispose(),S.material?.dispose()}),u.dispose();let p=new Qe(new Qt(30,30),new Qr({opacity:t.parking?.56:.34}));p.rotation.x=-Math.PI/2,p.receiveShadow=!0,c.add(p);let v=K0(c,e),g=new ni({transparent:!0,depthWrite:!1,side:Ht,toneMapped:!1,uniforms:{color:{value:new Je(window.PokerGarage.item("light",e.light).color)},strength:{value:1}},vertexShader:"varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;uniform vec3 color;uniform float strength;void main(){float d=p.x*p.x+p.y*p.y;float halo=exp(-d*3.5);float core=exp(-d*11.);float a=(halo*.42+core*.20)*strength;gl_FragColor=vec4(color,a);}"}),f=new Qe(new Qt(7.2,3.8),g);f.rotation.x=-Math.PI/2,f.position.y=.014,f.renderOrder=1,c.add(f);if(e.villaKit?.vehicle===7&&(!e.transport||e.transport==='kart'))g.fragmentShader='varying vec2 p;void main(){vec2 q=abs(p);vec2 tire=(q-vec2(.552,.56))*vec2(8.,6.);float contact=.75*exp(-dot(tire,tire));float base=.72*(1.-smoothstep(.24,1.,pow(q.x,4.)+pow(q.y*1.25,4.)));gl_FragColor=vec4(.008,.005,.004,min(.94,base+contact));}';let m=[];for(let S of[-1.15,1.15])for(let H of[-.68,.68]){let G=new ts(g.uniforms.color.value,3.5,3.4,Math.PI*.42,.9,1.5);G.position.set(S,.36,H),G.target.position.set(S,0,H),c.add(G,G.target),m.push(G)}["bicycle","scooter","hoverboard"].includes(e.transport)&&(f.visible=!1,m.forEach(S=>S.visible=!1));let y=r.closest(".player-hall__room");t.night??=y?.dataset.theme==="midnight";function _(S){t.night=!!S;for(let G of c.children)G.isHemisphereLight&&(G.intensity=S?.26:t.parking?.55:t.roster?.82:1.25),G.isDirectionalLight&&(G.userData.dayIntensity??=G.intensity,G.intensity=G.userData.dayIntensity*(S?.13:t.roster?.68:1));c.environmentIntensity=S?.24:t.parking?1.12:1.5;let H=(t.neon??window.pokerGarageNeonBrightness?.()??1.5)*(t.parking&&!S?.15:1);g.uniforms.strength.value=(S?2.1:.95)*H,m.forEach(G=>{G.intensity=3.5*H*(S?1.6:1)}),t.snapshotOnly||C?.request()}let x=S=>{y&&(t.neon=window.pokerGarageNeonBrightness?.()??1.5,_(y.dataset.theme==="midnight"))};window.addEventListener("poker-garage-lighting",x);let M=null;function w(){if(v.car.userData.seriesV&&t.seriesDetail==='rim'){
 const idx=e.villaKit.vehicle,axle=[1.91,1.75,1.91,1.76,2.02,1.86,1.91][idx],cy=[.505,.67,.534,.42,.674,.52,.505][idx]
 l.fov=39;l.near=.04;l.updateProjectionMatrix();l.position.set(axle+.74,cy+.32,1.42+cy*3.6);l.lookAt(axle,cy,1.34);return
}if(v.car.userData.seriesV){for(const panel of v.car.userData.seriesV.roof)panel.visible=!t.seriesDetail}if(v.car.userData.seriesV&&t.seriesDetail){const {seat,belt}=v.car.userData.seriesV;l.near=.025;l.fov=52;l.updateProjectionMatrix();l.position.set(seat-.26,belt+1.37,1.19);l.lookAt(seat+.28,belt+.196,0);return}if(v.car.userData.seriesV){l.fov=35;l.near=.1;l.updateProjectionMatrix()}if(t.royalView&&royalCamera(l,t.royalView))return;if(t.royalView===''){l.fov=35;l.near=.1;l.updateProjectionMatrix()}if(!M){M=new An,v.car.updateWorldMatrix(!0,!0);let z=le=>{if(le.visible){le.geometry&&(le.geometry.computeBoundingBox(),M.union(le.geometry.boundingBox.clone().applyMatrix4(le.matrixWorld)));for(let J of le.children)z(J)}};z(v.car)}let S=M.getCenter(new E),H=new E(Math.sin(t.yaw)*Math.cos(t.pitch),Math.sin(t.pitch),Math.cos(t.yaw)*Math.cos(t.pitch)),G=new E(Math.cos(t.yaw),0,-Math.sin(t.yaw)),b=new E().crossVectors(H,G),N=Math.tan(l.fov*Math.PI/360),k=0;for(let z of[M.min.x,M.max.x])for(let le of[M.min.y,M.max.y])for(let J of[M.min.z,M.max.z]){let ne=new E(z,le,J).sub(S);k=Math.max(k,Math.abs(ne.dot(G))/(N*l.aspect)+ne.dot(H),Math.abs(ne.dot(b))/N+ne.dot(H))}if(t.parking){let z={"bmw-e60":4.81,"mustang-gt500":4.85,bicycle:1.85,scooter:1.52,hoverboard:1.24},le=M.getSize(new E),J=Math.max(le.x,le.z)/(z[e.transport]||3.1);S.y=M.min.y+.7*J,l.position.copy(S).addScaledVector(H,10.5*J),l.lookAt(S);return}k=Math.max(k*1.1,["bicycle","scooter","hoverboard"].includes(e.transport)?t.snapshotOnly?6.8:5.2:t.snapshotOnly?P?15:13:P?10.4:9),l.position.copy(S).addScaledVector(H,k),l.lookAt(S)}let P=["formula","formulaPro","formulaElite"].includes(e.frontBumper),D=S=>{P=["formula","formulaPro","formulaElite"].includes(S.frontBumper),v.update(S),M=null,g.uniforms.color.value.set(window.PokerGarage.item("light",S.light).color),m.forEach(H=>{H.color.copy(g.uniforms.color.value),H.position.y=.36+({standard:0,raised:.2,comfort:.12,high:.38,rally:.48,extreme:.6}[S.suspension]||0)*.86}),t.snapshotOnly||C?.request()};t.yaw??=.9,t.pitch??=.25,t.manual??=!0;let U=!1,O=null,C=null,L=()=>{let S=r.clientWidth,H=r.clientHeight;S&&H?(o.setSize(S,H,!1),l.aspect=S/H,l.updateProjectionMatrix(),t.snapshotOnly||C?.request()):r.isConnected||xe()},q=new ResizeObserver(L);q.observe(r),L();let X=new gi(1,1,{type:Lr,depthBuffer:!0});X.samples=s?0:i?2:4;let $=new Hn,oe=new hr(-1,1,1,-1,0,1),K=new ni({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!0,uniforms:{source:{value:X.texture},stepSize:{value:new Ce}},vertexShader:"varying vec2 uvPass;void main(){uvPass=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform vec2 stepSize;varying vec2 uvPass;
 void main(){vec4 base=texture2D(source,uvPass);vec3 glow=vec3(0.);for(int i=0;i<12;i++){float a=float(i)*6.2831853/12.;vec2 off=vec2(cos(a),sin(a))*stepSize;glow+=max(texture2D(source,uvPass+off).rgb-vec3(1.1),vec3(0.));}glow/=12.;gl_FragColor=vec4(base.rgb+glow*.24,max(base.a,min(.65,max(glow.r,max(glow.g,glow.b))*.12)));
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),Z=new Qe(new Qt(2,2),K);$.add(Z);function re(){let S=o.getDrawingBufferSize(new Ce);(X.width!==S.x||X.height!==S.y)&&X.setSize(S.x,S.y),K.uniforms.stepSize.value.set(3/S.x,3/S.y),o.setRenderTarget(X),o.render(c,l),o.setRenderTarget(null),o.render($,oe)}let Le=S=>{S.button&&S.button!==0||(t.manual=!0,O={id:S.pointerId,x:S.clientX,y:S.clientY},r.setPointerCapture(S.pointerId),S.preventDefault())},Ie=S=>{!O||O.id!==S.pointerId||(t.yaw-=(S.clientX-O.x)*.011,t.pitch=yf(t.pitch+(S.clientY-O.y)*.009,-.24,1.35),O.x=S.clientX,O.y=S.clientY,C.request(),S.preventDefault())},_e=S=>{O&&O.id===S.pointerId&&(O=null,r.hasPointerCapture(S.pointerId)&&r.releasePointerCapture(S.pointerId))},be=S=>{let H={ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowUp:[0,.09],ArrowDown:[0,-.09]};H[S.key]&&(t.manual=!0,t.yaw+=H[S.key][0],t.pitch=yf(t.pitch+H[S.key][1],-.24,1.35),C.request(),S.preventDefault())};r.addEventListener("keydown",be),r.addEventListener("pointerdown",Le),r.addEventListener("pointermove",Ie),r.addEventListener("pointerup",_e),r.addEventListener("pointercancel",_e),r.addEventListener("lostpointercapture",_e);function xe(){U||(U=!0,window.removeEventListener("poker-garage-lighting",x),C?.dispose(),R.disconnect(),me?.removeEventListener("close",xe),q.disconnect(),r.removeEventListener("keydown",be),r.removeEventListener("pointerdown",Le),r.removeEventListener("pointermove",Ie),r.removeEventListener("pointerup",_e),r.removeEventListener("pointercancel",_e),r.removeEventListener("lostpointercapture",_e),Qp(c),d.dispose(),X.dispose(),K.dispose(),Z.geometry.dispose(),o.dispose(),o.forceContextLoss(),o.domElement.remove())}let me=r.closest("dialog");me?.addEventListener("close",xe);function Y(S){if(U)return;if(!r.isConnected||me&&!me.open){xe();return}l.zoom=(t.previewScale||1)*(t.zoom||1),l.updateProjectionMatrix();let H=r.getBoundingClientRect();H.bottom>0&&H.top<innerHeight&&H.right>0&&H.left<innerWidth&&(v.animate?.(S),w(),re(),r.dataset.yaw=t.yaw.toFixed(4),r.dataset.pitch=t.pitch.toFixed(4),r.dataset.manual=String(t.manual))}let ue=!0,R=new IntersectionObserver(S=>{ue=S.some(H=>H.isIntersecting),ue&&!t.snapshotOnly&&C?.request()});return R.observe(r),C=$p({render:Y,active:()=>!!v.animate&&!t.snapshotOnly&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&!U&&r.isConnected&&ue&&(!me||me.open)}),_(t.night),t.snapshotOnly||C.request(),{update:D,setNight:_,dispose:xe,state:t,invalidate:()=>C.request(),measureClearance:()=>v.measureClearance(),snapshot(){w(),re();let S=document.createElement("canvas");return S.width=o.domElement.width,S.height=o.domElement.height,S.getContext("2d").drawImage(o.domElement,0,0),S}}};})();
/*! Bundled license information:

three/build/three.core.min.js:
three/build/three.module.min.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
