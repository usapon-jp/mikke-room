/* 箱庭のお部屋の表示。three.js (MIT License, Copyright 2010-2026 three.js authors) を同梱。元のコードは docs/hakoniwa-20261223/trial/src/engine.js */
var wm=0,hf=1,Tm=2;var Ja=1,Am=2,No=3,ns=0,Kn=1,mn=2,Ds=0,Do=1,ff=2,df=3,pf=4,Uo=5;var Cr=100,Em=101,Rm=102,Cm=103,Im=104,Vc=200,Oi=201,Pm=202,Lm=203,mf=204,gf=205,Nm=206,Dm=207,Um=208,Fm=209,Om=210,Bm=211,km=212,zm=213,Gm=214,fc=0,dc=1,pc=2,uo=3,mc=4,gc=5,xc=6,vc=7,xf=0,Vm=1,Hm=2,is=0,vf=1,_f=2,yf=3,Sf=4,Mf=5,bf=6,wf=7,Yh="attached",Wm="detached",Tf=300,Us=301,ir=302,$a=303,ja=304,Ji=1e3,vi=1001,ho=1002,$t=1003,Fo=1004;var Qa=1005;var Zt=1006,Hc=1007;var Cn=1008;var ni=1009,Af=1010,Ef=1011,Oo=1012,Wc=1013,Bi=1014,Zn=1015,ui=1016,Xc=1017,qc=1018,Ir=1020,Rf=35902,Cf=35899,If=1021,Pf=1022,bi=1023,$i=1026,ss=1027,Yc=1028,Kc=1029,sr=1030,Zc=1031;var Jc=1033,el=33776,tl=33777,nl=33778,il=33779,$c=35840,jc=35841,Qc=35842,eu=35843,tu=36196,nu=37492,iu=37496,su=37488,ru=37489,sl=37490,ou=37491,au=37808,lu=37809,cu=37810,uu=37811,hu=37812,fu=37813,du=37814,pu=37815,mu=37816,gu=37817,xu=37818,vu=37819,_u=37820,yu=37821,Su=36492,Mu=36494,bu=36495,wu=36283,Tu=36284,rl=36285,Au=36286;var br=2300,wr=2301,uc=2302,Kh=2303,Zh=2400,Jh=2401,$h=2402,Xm=2500;var Lf=0,ol=1,Bo=2,qm=3200;var Eu=0,Ym=1,Nn="",sn="srgb",Xn="srgb-linear",ya="linear",Kt="srgb";var hc=7680;var Km=519,Zm=512,Jm=513,$m=514,Nf=515,jm=516,Qm=517,Df=518,Uf=519,Ff=35044;var Of="300 es",_i=2e3,fo=2001;function Nx(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var Dx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Dx.Float16Array=Float16Array);function Ux(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function po(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function eg(){let s=po("canvas");return s.style.display="block",s}var Ep={},mo=null;function Sa(...s){let e="THREE."+s.shift();mo?mo("log",e,...s):console.log(e,...s)}function tg(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function je(...s){s=tg(s);let e="THREE."+s.shift();if(mo)mo("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function ot(...s){s=tg(s);let e="THREE."+s.shift();if(mo)mo("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function yi(...s){let e=s.join(" ");e in Ep||(Ep[e]=!0,je(...s))}function ng(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ig={[fc]:fc,[pc]:xc,[mc]:mc,[uo]:gc,[dc]:dc,[xc]:pc,[vc]:vc,[gc]:uo},ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rp=1234567,ga=Math.PI/180,Tr=180/Math.PI;function ki(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zn[s&255]+zn[s>>8&255]+zn[s>>16&255]+zn[s>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[t&63|128]+zn[t>>8&255]+"-"+zn[t>>16&255]+zn[t>>24&255]+zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]).toLowerCase()}function wt(s,e,t){return Math.max(e,Math.min(t,s))}function Bf(s,e){return(s%e+e)%e}function Fx(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Ox(s,e,t){return s!==e?(t-s)/(e-s):0}function xa(s,e,t){return(1-t)*s+t*e}function Bx(s,e,t,n){return xa(s,e,1-Math.exp(-t*n))}function kx(s,e=1){return e-Math.abs(Bf(s,e*2)-e)}function zx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Gx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Vx(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Hx(s,e){return s+Math.random()*(e-s)}function Wx(s){return s*(.5-Math.random())}function Xx(s){s!==void 0&&(Rp=s);let e=Rp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qx(s){return s*ga}function Yx(s){return s*Tr}function Kx(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Zx(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function al(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Jx(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*h,l*f,a*c);break;case"YZY":s.set(l*f,a*u,l*h,a*c);break;case"ZXZ":s.set(l*h,l*f,a*u,a*c);break;case"XZX":s.set(a*u,l*m,l*p,a*c);break;case"YXY":s.set(l*p,a*u,l*m,a*c);break;case"ZYZ":s.set(l*m,l*p,a*u,a*c);break;default:je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ru(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kf(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Ru(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function zf(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Ru(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Cu={DEG2RAD:ga,RAD2DEG:Tr,generateUUID:ki,clamp:wt,euclideanModulo:Bf,mapLinear:Fx,inverseLerp:Ox,lerp:xa,damp:Bx,pingpong:kx,smoothstep:zx,smootherstep:Gx,randInt:Vx,randFloat:Hx,randFloatSpread:Wx,seededRandom:Xx,degToRad:qx,radToDeg:Yx,isPowerOfTwo:Kx,ceilPowerOfTwo:Zx,floorPowerOfTwo:al,setQuaternionFromProperEuler:Jx,normalize:zf,denormalize:kf},Ee=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=r[o+0],p=r[o+1],m=r[o+2],y=r[o+3];if(h!==y||l!==f||c!==p||u!==m){let g=l*f+c*p+u*m+h*y;g<0&&(f=-f,p=-p,m=-m,y=-y,g=-g);let v=1-a;if(g<.9995){let E=Math.acos(g),C=Math.sin(E);v=Math.sin(v*E)/C,a=Math.sin(a*E)/C,l=l*v+f*a,c=c*v+p*a,u=u*v+m*a,h=h*v+y*a}else{l=l*v+f*a,c=c*v+p*a,u=u*v+m*a,h=h*v+y*a;let E=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=E,c*=E,u*=E,h*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],f=r[o+1],p=r[o+2],m=r[o+3];return e[t]=a*m+u*h+l*p-c*f,e[t+1]=l*m+u*f+c*h-a*p,e[t+2]=c*m+u*p+a*f-l*h,e[t+3]=u*m-a*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),f=l(n/2),p=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*p*m,this._y=c*p*h-f*u*m,this._z=c*u*m+f*p*h,this._w=c*u*h-f*p*m;break;case"YXZ":this._x=f*u*h+c*p*m,this._y=c*p*h-f*u*m,this._z=c*u*m-f*p*h,this._w=c*u*h+f*p*m;break;case"ZXY":this._x=f*u*h-c*p*m,this._y=c*p*h+f*u*m,this._z=c*u*m+f*p*h,this._w=c*u*h-f*p*m;break;case"ZYX":this._x=f*u*h-c*p*m,this._y=c*p*h+f*u*m,this._z=c*u*m-f*p*h,this._w=c*u*h+f*p*m;break;case"YZX":this._x=f*u*h+c*p*m,this._y=c*p*h+f*u*m,this._z=c*u*m-f*p*h,this._w=c*u*h-f*p*m;break;case"XZY":this._x=f*u*h-c*p*m,this._y=c*p*h-f*u*m,this._z=c*u*m+f*p*h,this._w=c*u*h+f*p*m;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vh.copy(this).projectOnVector(e),this.sub(vh)}reflect(e){return this.sub(vh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vh=new D,Cp=new yn,gt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],p=n[5],m=n[8],y=i[0],g=i[3],v=i[6],E=i[1],C=i[4],w=i[7],P=i[2],A=i[5],x=i[8];return r[0]=o*y+a*E+l*P,r[3]=o*g+a*C+l*A,r[6]=o*v+a*w+l*x,r[1]=c*y+u*E+h*P,r[4]=c*g+u*C+h*A,r[7]=c*v+u*w+h*x,r[2]=f*y+p*E+m*P,r[5]=f*g+p*C+m*A,r[8]=f*v+p*w+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,p=c*r-o*l,m=t*h+n*f+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=h*y,e[1]=(i*c-u*n)*y,e[2]=(a*n-i*o)*y,e[3]=f*y,e[4]=(u*t-i*l)*y,e[5]=(i*r-a*t)*y,e[6]=p*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_h.makeScale(e,t)),this}rotate(e){return yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_h.makeRotation(-e)),this}translate(e,t){return yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_h.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_h=new gt,Ip=new gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pp=new gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $x(){let s={enabled:!0,workingColorSpace:Xn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Kt&&(i.r=Ts(i.r),i.g=Ts(i.g),i.b=Ts(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Kt&&(i.r=co(i.r),i.g=co(i.g),i.b=co(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Nn?ya:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Xn]:{primaries:e,whitePoint:n,transfer:ya,toXYZ:Ip,fromXYZ:Pp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:e,whitePoint:n,transfer:Kt,toXYZ:Ip,fromXYZ:Pp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),s}var Pt=$x();function Ts(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function co(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Zr,_c=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Zr===void 0&&(Zr=po("canvas")),Zr.width=e.width,Zr.height=e.height;let i=Zr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Zr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=po("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ts(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ts(t[n]/255)*255):t[n]=Ts(t[n]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jx=0,go=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jx++}),this.uuid=ki(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(yh(i[o].image)):r.push(yh(i[o]))}else r=yh(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function yh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?_c.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var Qx=0,Sh=new D,rn=class s extends ji{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=vi,i=vi,r=Zt,o=Cn,a=bi,l=ni,c=s.DEFAULT_ANISOTROPY,u=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qx++}),this.uuid=ki(),this.name="",this.source=new go(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sh).x}get height(){return this.source.getSize(Sh).y}get depth(){return this.source.getSize(Sh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ji:e.x=e.x-Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ji:e.y=e.y-Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Tf;rn.DEFAULT_ANISOTROPY=1;var ht=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=wt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],m=l[9],y=l[2],g=l[6],v=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,w=(p+1)/2,P=(v+1)/2,A=(u+f)/4,x=(h+y)/4,T=(m+g)/4;return C>w&&C>P?C<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(C),i=A/n,r=x/n):w>P?w<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(w),n=A/i,r=T/i):P<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(P),n=x/r,i=T/r),this.set(n,i,r,t),this}let E=Math.sqrt((g-m)*(g-m)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(h-y)/E,this.z=(f-u)/E,this.w=Math.acos((c+p+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this.w=wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this.w=wt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yc=class extends ji{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new rn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new go(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends yc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ma=class extends rn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=$t,this.minFilter=$t,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sc=class extends rn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=$t,this.minFilter=$t,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Qe=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,o,a,l,c,u,h,f,p,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,h,f,p,m,y,g)}set(e,t,n,i,r,o,a,l,c,u,h,f,p,m,y,g){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=i,v[1]=r,v[5]=o,v[9]=a,v[13]=l,v[2]=c,v[6]=u,v[10]=h,v[14]=f,v[3]=p,v[7]=m,v[11]=y,v[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Jr.setFromMatrixColumn(e,0).length(),r=1/Jr.setFromMatrixColumn(e,1).length(),o=1/Jr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,p=o*h,m=a*u,y=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+m*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=m+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,p=l*h,m=c*u,y=c*h;t[0]=f+y*a,t[4]=m*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-m,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,p=l*h,m=c*u,y=c*h;t[0]=f-y*a,t[4]=-o*h,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*u,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,p=o*h,m=a*u,y=a*h;t[0]=l*u,t[4]=m*c-p,t[8]=f*c+y,t[1]=l*h,t[5]=y*c+f,t[9]=p*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,m=a*l,y=a*c;t[0]=l*u,t[4]=y-f*h,t[8]=m*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*h+m,t[10]=f-y*h}else if(e.order==="XZY"){let f=o*l,p=o*c,m=a*l,y=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+y,t[5]=o*u,t[9]=p*h-m,t[2]=m*h-p,t[6]=a*u,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ev,e,tv)}lookAt(e,t,n){let i=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Ys.crossVectors(n,oi),Ys.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Ys.crossVectors(n,oi)),Ys.normalize(),Ll.crossVectors(oi,Ys),i[0]=Ys.x,i[4]=Ll.x,i[8]=oi.x,i[1]=Ys.y,i[5]=Ll.y,i[9]=oi.y,i[2]=Ys.z,i[6]=Ll.z,i[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],p=n[13],m=n[2],y=n[6],g=n[10],v=n[14],E=n[3],C=n[7],w=n[11],P=n[15],A=i[0],x=i[4],T=i[8],q=i[12],U=i[1],z=i[5],ee=i[9],W=i[13],K=i[2],X=i[6],N=i[10],F=i[14],V=i[3],k=i[7],se=i[11],oe=i[15];return r[0]=o*A+a*U+l*K+c*V,r[4]=o*x+a*z+l*X+c*k,r[8]=o*T+a*ee+l*N+c*se,r[12]=o*q+a*W+l*F+c*oe,r[1]=u*A+h*U+f*K+p*V,r[5]=u*x+h*z+f*X+p*k,r[9]=u*T+h*ee+f*N+p*se,r[13]=u*q+h*W+f*F+p*oe,r[2]=m*A+y*U+g*K+v*V,r[6]=m*x+y*z+g*X+v*k,r[10]=m*T+y*ee+g*N+v*se,r[14]=m*q+y*W+g*F+v*oe,r[3]=E*A+C*U+w*K+P*V,r[7]=E*x+C*z+w*X+P*k,r[11]=E*T+C*ee+w*N+P*se,r[15]=E*q+C*W+w*F+P*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],m=e[3],y=e[7],g=e[11],v=e[15],E=l*p-c*f,C=a*p-c*h,w=a*f-l*h,P=o*p-c*u,A=o*f-l*u,x=o*h-a*u;return t*(y*E-g*C+v*w)-n*(m*E-g*P+v*A)+i*(m*C-y*P+v*x)-r*(m*w-y*A+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+i*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],m=e[12],y=e[13],g=e[14],v=e[15],E=t*a-n*o,C=t*l-i*o,w=t*c-r*o,P=n*l-i*a,A=n*c-r*a,x=i*c-r*l,T=u*y-h*m,q=u*g-f*m,U=u*v-p*m,z=h*g-f*y,ee=h*v-p*y,W=f*v-p*g,K=E*W-C*ee+w*z+P*U-A*q+x*T;if(K===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/K;return e[0]=(a*W-l*ee+c*z)*X,e[1]=(i*ee-n*W-r*z)*X,e[2]=(y*x-g*A+v*P)*X,e[3]=(f*A-h*x-p*P)*X,e[4]=(l*U-o*W-c*q)*X,e[5]=(t*W-i*U+r*q)*X,e[6]=(g*w-m*x-v*C)*X,e[7]=(u*x-f*w+p*C)*X,e[8]=(o*ee-a*U+c*T)*X,e[9]=(n*U-t*ee-r*T)*X,e[10]=(m*A-y*w+v*E)*X,e[11]=(h*w-u*A-p*E)*X,e[12]=(a*q-o*z-l*T)*X,e[13]=(t*z-n*q+i*T)*X,e[14]=(y*C-m*P-g*E)*X,e[15]=(u*P-h*C+f*E)*X,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,p=r*u,m=r*h,y=o*u,g=o*h,v=a*h,E=l*c,C=l*u,w=l*h,P=n.x,A=n.y,x=n.z;return i[0]=(1-(y+v))*P,i[1]=(p+w)*P,i[2]=(m-C)*P,i[3]=0,i[4]=(p-w)*A,i[5]=(1-(f+v))*A,i[6]=(g+E)*A,i[7]=0,i[8]=(m+C)*x,i[9]=(g-E)*x,i[10]=(1-(f+y))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Jr.set(i[0],i[1],i[2]).length(),a=Jr.set(i[4],i[5],i[6]).length(),l=Jr.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Pi.copy(this);let c=1/o,u=1/a,h=1/l;return Pi.elements[0]*=c,Pi.elements[1]*=c,Pi.elements[2]*=c,Pi.elements[4]*=u,Pi.elements[5]*=u,Pi.elements[6]*=u,Pi.elements[8]*=h,Pi.elements[9]*=h,Pi.elements[10]*=h,t.setFromRotationMatrix(Pi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=_i,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),p=(n+i)/(n-i),m,y;if(l)m=r/(o-r),y=o*r/(o-r);else if(a===_i)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===fo)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=_i,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),p=-(n+i)/(n-i),m,y;if(l)m=1/(o-r),y=o/(o-r);else if(a===_i)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===fo)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Jr=new D,Pi=new Qe,ev=new D(0,0,0),tv=new D(1,1,1),Ys=new D,Ll=new D,oi=new D,Lp=new Qe,Np=new yn,As=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(wt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-wt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Lp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Np.setFromEuler(this),this.setFromQuaternion(Np,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};As.DEFAULT_ORDER="XYZ";var xo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},nv=0,Dp=new D,$r=new yn,_s=new Qe,Nl=new D,ra=new D,iv=new D,sv=new yn,Up=new D(1,0,0),Fp=new D(0,1,0),Op=new D(0,0,1),Bp={type:"added"},rv={type:"removed"},jr={type:"childadded",child:null},Mh={type:"childremoved",child:null},bh=!0,wh=!0,bn=class s extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nv++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new D,t=new As,n=new yn,i=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Qe},normalMatrix:{value:new gt}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=bh,this.matrixWorldAutoUpdate=wh,this.matrixWorldNeedsUpdate=!1,this.layers=new xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $r.setFromAxisAngle(e,t),this.quaternion.multiply($r),this}rotateOnWorldAxis(e,t){return $r.setFromAxisAngle(e,t),this.quaternion.premultiply($r),this}rotateX(e){return this.rotateOnAxis(Up,e)}rotateY(e){return this.rotateOnAxis(Fp,e)}rotateZ(e){return this.rotateOnAxis(Op,e)}translateOnAxis(e,t){return Dp.copy(e).applyQuaternion(this.quaternion),this.position.add(Dp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Up,e)}translateY(e){return this.translateOnAxis(Fp,e)}translateZ(e){return this.translateOnAxis(Op,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_s.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Nl.copy(e):Nl.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_s.lookAt(ra,Nl,this.up):_s.lookAt(Nl,ra,this.up),this.quaternion.setFromRotationMatrix(_s),i&&(_s.extractRotation(i.matrixWorld),$r.setFromRotationMatrix(_s),this.quaternion.premultiply($r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bp),jr.child=e,this.dispatchEvent(jr),jr.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rv),Mh.child=e,this.dispatchEvent(Mh),Mh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_s.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_s.multiply(e.parent.matrixWorld)),e.applyMatrix4(_s),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bp),jr.child=e,this.dispatchEvent(jr),jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,e,iv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,sv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wh=e}};bn.DEFAULT_UP=new D(0,1,0);var Pn=class extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ov={type:"move"},vo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),v=this._getHandJoint(c,y);g!==null&&(v.matrix.fromArray(g.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=g.radius),v.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,m=.005;c.inputState.pinching&&f>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ov)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},sg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},xr={h:0,s:0,l:0};function Th(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Pt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Pt.workingColorSpace){if(e=Bf(e,1),t=wt(t,0,1),n=wt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Th(o,r,e+1/3),this.g=Th(o,r,e),this.b=Th(o,r,e-1/3)}return Pt.colorSpaceToWorking(this,i),this}setStyle(e,t=sn){function n(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){let n=sg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ts(e.r),this.g=Ts(e.g),this.b=Ts(e.b),this}copyLinearToSRGB(e){return this.r=co(e.r),this.g=co(e.g),this.b=co(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return Pt.workingToColorSpace(Gn.copy(this),e),Math.round(wt(Gn.r*255,0,255))*65536+Math.round(wt(Gn.g*255,0,255))*256+Math.round(wt(Gn.b*255,0,255))}getHexString(e=sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.workingToColorSpace(Gn.copy(this),t);let n=Gn.r,i=Gn.g,r=Gn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Pt.workingColorSpace){return Pt.workingToColorSpace(Gn.copy(this),t),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=sn){Pt.workingToColorSpace(Gn.copy(this),e);let t=Gn.r,n=Gn.g,i=Gn.b;return e!==sn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(xr),Li.s===0&&(Li.h=xr.h),xr.s===0&&(xr.h=Li.h);let n=xa(Li.h,xr.h,t),i=xa(Li.s,xr.s,t),r=xa(Li.l,xr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new Ce;Ce.NAMES=sg;var Fi=class extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new As,this.environmentIntensity=1,this.environmentRotation=new As,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ni=new D,ys=new D,Ah=new D,Ss=new D,Qr=new D,eo=new D,kp=new D,Eh=new D,Rh=new D,Ch=new D,Ih=new ht,Ph=new ht,Lh=new ht,ba=class s{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ni.subVectors(e,t),i.cross(Ni);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Ni.subVectors(i,t),ys.subVectors(n,t),Ah.subVectors(e,t);let o=Ni.dot(Ni),a=Ni.dot(ys),l=Ni.dot(Ah),c=ys.dot(ys),u=ys.dot(Ah),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(c*l-a*u)*f,m=(o*u-a*l)*f;return r.set(1-p-m,m,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ss)===null?!1:Ss.x>=0&&Ss.y>=0&&Ss.x+Ss.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ss.x),l.addScaledVector(o,Ss.y),l.addScaledVector(a,Ss.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Ih.setScalar(0),Ph.setScalar(0),Lh.setScalar(0),Ih.fromBufferAttribute(e,t),Ph.fromBufferAttribute(e,n),Lh.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Ih,r.x),o.addScaledVector(Ph,r.y),o.addScaledVector(Lh,r.z),o}static isFrontFacing(e,t,n,i){return Ni.subVectors(n,t),ys.subVectors(e,t),Ni.cross(ys).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),ys.subVectors(this.a,this.b),Ni.cross(ys).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Qr.subVectors(i,n),eo.subVectors(r,n),Eh.subVectors(e,n);let l=Qr.dot(Eh),c=eo.dot(Eh);if(l<=0&&c<=0)return t.copy(n);Rh.subVectors(e,i);let u=Qr.dot(Rh),h=eo.dot(Rh);if(u>=0&&h<=u)return t.copy(i);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Qr,o);Ch.subVectors(e,r);let p=Qr.dot(Ch),m=eo.dot(Ch);if(m>=0&&p<=m)return t.copy(r);let y=p*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(eo,a);let g=u*m-p*h;if(g<=0&&h-u>=0&&p-m>=0)return kp.subVectors(r,i),a=(h-u)/(h-u+(p-m)),t.copy(i).addScaledVector(kp,a);let v=1/(g+y+f);return o=y*v,a=f*v,t.copy(n).addScaledVector(Qr,o).addScaledVector(eo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},li=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Di):Di.fromBufferAttribute(r,o),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Dl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Dl.copy(n.boundingBox)),Dl.applyMatrix4(e.matrixWorld),this.union(Dl)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(oa),Ul.subVectors(this.max,oa),to.subVectors(e.a,oa),no.subVectors(e.b,oa),io.subVectors(e.c,oa),!Nh(av,to,no,io,Ul)))return!1;Ks.subVectors(no,to),Zs.subVectors(io,no),vr.subVectors(to,io);let t=[0,-Ks.z,Ks.y,0,-Zs.z,Zs.y,0,-vr.z,vr.y,Ks.z,0,-Ks.x,Zs.z,0,-Zs.x,vr.z,0,-vr.x,-Ks.y,Ks.x,0,-Zs.y,Zs.x,0,-vr.y,vr.x,0];return Nh(t,to,no,io,Ul)?(Fl.crossVectors(Ks,Zs),t=[Fl.x,Fl.y,Fl.z],Nh(t,to,no,io,Ul)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ms),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ms=[new D,new D,new D,new D,new D,new D,new D,new D],Di=new D,Dl=new li,to=new D,no=new D,io=new D,Ks=new D,Zs=new D,vr=new D,oa=new D,Ul=new D,Fl=new D,_r=new D,av=[1,0,0,0,1,0,0,0,1];function Nh(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){_r.fromArray(s,r);let a=i.x*Math.abs(_r.x)+i.y*Math.abs(_r.y)+i.z*Math.abs(_r.z),l=e.dot(_r),c=t.dot(_r),u=n.dot(_r);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var En=new D,Ol=new Ee,lv=0,Mn=class extends ji{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ff,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=e!==void 0?Ru(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ol.fromBufferAttribute(this,t),Ol.applyMatrix3(e),this.setXY(t,Ol.x,Ol.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix3(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):kf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):zf(e,this.array)}};var _o=class extends Mn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var yo=class extends Mn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _n=class extends Mn{constructor(e,t,n){super(new Float32Array(e),t,n)}},cv=new li,aa=new D,Dh=new D,jn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):cv.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;aa.subVectors(e,this.center);let t=aa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(aa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(aa.copy(e.center).add(Dh)),this.expandByPoint(aa.copy(e.center).sub(Dh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},uv=0,xi=new Qe,Uh=new bn,so=new D,ai=new li,la=new li,Yi=new D,Bl=new D,kl=new D,Ln=class s extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uv++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nx(e)?yo:_o)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new gt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,t,n){return xi.makeTranslation(e,t,n),this.applyMatrix4(xi),this}scale(e,t,n){return xi.makeScale(e,t,n),this.applyMatrix4(xi),this}lookAt(e){return Uh.lookAt(e),Uh.updateMatrix(),this.applyMatrix4(Uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(so).negate(),this.translate(so.x,so.y,so.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _n(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Bl.addVectors(this.boundingBox.min,ai.min),kl.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Bl),this.boundingBox.expandByPoint(kl)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];la.setFromBufferAttribute(a),this.morphTargetsRelative?(Bl.addVectors(ai.min,la.min),kl.addVectors(ai.max,la.max),ai.expandByPoint(Bl),ai.expandByPoint(kl)):(ai.expandByPoint(la.min),ai.expandByPoint(la.max))}ai.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Yi.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Yi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Yi.fromBufferAttribute(a,c),l&&(so.fromBufferAttribute(e,c),Yi.add(so)),i=Math.max(i,n.distanceToSquared(Yi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let q=0;q<n.count;q++)a[q]=new D,l[q]=new D;let u=new D,h=new D,f=new D,p=new Ee,m=new Ee,y=new Ee,g=new D,v=new D;function E(q,U,z){c[q]=c[U]=c[z]=1,u.fromBufferAttribute(n,q),h.fromBufferAttribute(n,U),f.fromBufferAttribute(n,z),p.fromBufferAttribute(r,q),m.fromBufferAttribute(r,U),y.fromBufferAttribute(r,z),h.sub(u),f.sub(u),m.sub(p),y.sub(p);let ee=1/(m.x*y.y-y.x*m.y);isFinite(ee)&&(g.copy(h).multiplyScalar(y.y).addScaledVector(f,-m.y).multiplyScalar(ee),v.copy(f).multiplyScalar(m.x).addScaledVector(h,-y.x).multiplyScalar(ee),a[q].add(g),a[U].add(g),a[z].add(g),l[q].add(v),l[U].add(v),l[z].add(v))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let q=0,U=C.length;q<U;++q){let z=C[q],ee=z.start,W=z.count;for(let K=ee,X=Math.min(e.count,ee+W);K<X;K+=3)E(e.getX(K+0),e.getX(K+1),e.getX(K+2))}let w=new D,P=new D,A=new D,x=new D;function T(q){A.fromBufferAttribute(i,q),x.copy(A);let U=a[q];w.copy(U),w.sub(A.multiplyScalar(A.dot(U))).normalize(),w.lengthSq()===0&&(Math.abs(x.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(x,w).normalize()),P.crossVectors(x,U);let ee=P.dot(l[q])<0?-1:1;o.setXYZW(q,w.x,w.y,w.z,ee)}for(let q=0,U=n.count;q<U;++q)c[q]&&T(q);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Mn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new D,r=new D,o=new D,a=new D,l=new D,c=new D,u=new D,h=new D;if(e)for(let f=0,p=e.count;f<p;f+=3){let m=e.getX(f+0),y=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yi.fromBufferAttribute(e,t),Yi.normalize(),e.setXYZ(t,Yi.x,Yi.y,Yi.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),p=0,m=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*u;for(let v=0;v<u;v++)f[m++]=c[p++]}return new Mn(f,u,h)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=e(f,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},So=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ff,this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=zp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=zp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function zp(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ki()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Wn=new D,Mo=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Ru(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix4(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyNormalMatrix(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.transformDirection(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Sa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Sa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):kf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):zf(e,this.data.array)}},Fh=new D,hv=new D,fv=new gt,Ui=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Fh.subVectors(n,t).cross(hv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Fh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fv.getNormalMatrix(e),i=this.coplanarPoint(Fh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},dv=0,Qn=class extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dv++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=Do,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mf,this.blendDst=gf,this.blendEquation=Cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Km,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hc,this.stencilZFail=hc,this.stencilZPass=hc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ui().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ee().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var bs=new D,Oh=new D,zl=new D,Gl=new D,js=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bs.copy(this.origin).addScaledVector(this.direction,t),bs.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Oh.copy(e).add(t).multiplyScalar(.5),zl.copy(t).sub(e).normalize(),Gl.copy(this.origin).sub(Oh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(zl),a=Gl.dot(this.direction),l=-Gl.dot(zl),c=Gl.lengthSq(),u=Math.abs(1-o*o),h,f,p,m;if(u>0)if(h=o*l-a,f=o*a-l,m=r*u,h>=0)if(f>=-m)if(f<=m){let y=1/u;h*=y,f*=y,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Oh).addScaledVector(zl,f),p}intersectSphere(e,t){if(e.radius<0)return null;bs.subVectors(e.center,this.origin);let n=bs.dot(this.direction),i=bs.dot(bs)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,bs)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,p=e.z-o.z,m=t.x-o.x,y=t.y-o.y,g=t.z-o.z,v=n.x-o.x,E=n.y-o.y,C=n.z-o.z,w=Math.abs(l),P=Math.abs(c),A=Math.abs(u),x,T,q,U,z,ee,W,K,X,N,F,V;if(w>=P&&w>=A?(q=l,ee=h,X=m,V=v,l>=0?(x=c,T=u,U=f,z=p,W=y,K=g,N=E,F=C):(x=u,T=c,U=p,z=f,W=g,K=y,N=C,F=E)):P>=A?(q=c,ee=f,X=y,V=E,c>=0?(x=u,T=l,U=p,z=h,W=g,K=m,N=C,F=v):(x=l,T=u,U=h,z=p,W=m,K=g,N=v,F=C)):(q=u,ee=p,X=g,V=C,u>=0?(x=l,T=c,U=h,z=f,W=m,K=y,N=v,F=E):(x=c,T=l,U=f,z=h,W=y,K=m,N=E,F=v)),q===0)return null;let k=x/q,se=T/q,oe=1/q,he=U-k*ee,ge=z-se*ee,Y=W-k*X,ae=K-se*X,ye=N-k*V,Ae=F-se*V,_e=ye*ae-Ae*Y,ze=he*Ae-ge*ye,Et=Y*ge-ae*he;if(i){if(_e<0||ze<0||Et<0)return null}else if((_e<0||ze<0||Et<0)&&(_e>0||ze>0||Et>0))return null;let De=_e+ze+Et;if(De===0)return null;let We=oe*(_e*ee+ze*X+Et*V);return(De>0?We<0:We>0)?null:this.at(We/De,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qi=class extends Qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new As,this.combine=xf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gp=new Qe,yr=new js,Vl=new jn,Vp=new D,Hl=new D,Wl=new D,Xl=new D,Hp=new D,Wp=new D,Xp=new D,ql=new Ee,Yl=new Ee,Kl=new Ee,Bh=new ht,Zl=new ht,qp=new D,Jl=new D,St=class extends bn{constructor(e=new Ln,t=new Qi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],o=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Zl.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(Bh.fromBufferAttribute(o[c],t),a?Zl.addScaledVector(Bh,h):Zl.addScaledVector(Bh.sub(n),h))}n.add(Zl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vl.copy(n.boundingSphere),Vl.applyMatrix4(r),yr.copy(e.ray).recast(e.near),!(Vl.containsPoint(yr.origin)===!1&&(yr.intersectSphere(Vl,Vp)===null||yr.origin.distanceToSquared(Vp)>(e.far-e.near)**2))&&(Gp.copy(r).invert(),yr.copy(e.ray).applyMatrix4(Gp),!(n.boundingBox!==null&&yr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,yr)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let g=f[m],v=o[g.materialIndex],E=Math.max(g.start,p.start),C=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let w=E,P=C;w<P;w+=3){let A=a.getX(w),x=a.getX(w+1),T=a.getX(w+2);i=$l(this,v,e,n,c,u,h,A,x,T),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let g=m,v=y;g<v;g+=3){let E=a.getX(g),C=a.getX(g+1),w=a.getX(g+2);i=$l(this,o,e,n,c,u,h,E,C,w),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let g=f[m],v=o[g.materialIndex],E=Math.max(g.start,p.start),C=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let w=E,P=C;w<P;w+=3){let A=w,x=w+1,T=w+2;i=$l(this,v,e,n,c,u,h,A,x,T),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=m,v=y;g<v;g+=3){let E=g,C=g+1,w=g+2;i=$l(this,o,e,n,c,u,h,E,C,w),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function pv(s,e,t,n,i,r,o,a){let l;if(e.side===Kn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===ns,a),l===null)return null;Jl.copy(a),Jl.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Jl);return c<t.near||c>t.far?null:{distance:c,point:Jl.clone(),object:s}}function $l(s,e,t,n,i,r,o,a,l,c){s.getVertexAttribute("position",a,Hl),s.getVertexAttribute("position",l,Wl),s.getVertexAttribute("position",c,Xl);let u=pv(s,e,t,n,Hl,Wl,Xl,qp);if(u){let h=new D;ba.getBarycoord(qp,Hl,Wl,Xl,h),i&&(s.getVertexAttribute("uv",a,ql),s.getVertexAttribute("uv",l,Yl),s.getVertexAttribute("uv",c,Kl),u.uv=new Ee().addScaledVector(ql,h.x).addScaledVector(Yl,h.y).addScaledVector(Kl,h.z)),r&&(s.getVertexAttribute("uv1",a,ql),s.getVertexAttribute("uv1",l,Yl),s.getVertexAttribute("uv1",c,Kl),u.uv1=new Ee().addScaledVector(ql,h.x).addScaledVector(Yl,h.y).addScaledVector(Kl,h.z)),o&&(s.getVertexAttribute("normal",a,Hp),s.getVertexAttribute("normal",l,Wp),s.getVertexAttribute("normal",c,Xp),u.normal=new D().addScaledVector(Hp,h.x).addScaledVector(Wp,h.y).addScaledVector(Xp,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new D,materialIndex:0};ba.getNormal(Hl,Wl,Xl,f.normal),u.face=f,u.barycoord=h}return u}var ca=new ht,Yp=new ht,Kp=new ht,Zp=new ht,ua=new ht,jl=new D,kh=new jn,Jp=new Qe,zh=new js,wa=class extends St{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yh,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new li),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jl),this.boundingBox.expandByPoint(jl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jl),this.boundingSphere.expandByPoint(jl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kh.copy(this.boundingSphere),kh.applyMatrix4(i),e.ray.intersectsSphere(kh)!==!1&&(Jp.copy(i).invert(),zh.copy(e.ray).applyMatrix4(Jp),!(this.boundingBox!==null&&zh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,zh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(ua.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ua),n.x=ua.x,n.y=ua.y,n.z=ua.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Yh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wm?this.bindMatrixInverse.copy(this.bindMatrix).invert():je("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Yp.fromBufferAttribute(i.attributes.skinIndex,e),Kp.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(ca.copy(t),t.set(0,0,0,0)):(ca.set(t.x,t.y,t.z,1),t.set(0,0,0)),ca.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Kp.getComponent(r);if(o!==0){let a=Yp.getComponent(r);Zp.copy(ca).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(Zp,o)}}return t.isVector4&&(t.w=ca.w),t.applyMatrix4(this.bindMatrixInverse)}},bo=class extends bn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qs=class extends rn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=$t,u=$t,h,f){super(null,o,a,l,c,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$p=new Qe,mv=new Qe,Ta=class s{constructor(e=[],t=[]){this.uuid=ki(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){je("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:mv;$p.multiplyMatrices(a,t[r]),$p.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Qs(t,e,e,bi,Zn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(je("Skeleton: No bone found with UUID:",r),o=new bo),this.bones.push(o),this.boneInverses.push(new Qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Es=class extends Mn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ro=new Qe,jp=new Qe,Ql=[],Qp=new li,gv=new Qe,ha=new St,fa=new jn,Aa=class extends St{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Es(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,gv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ro),Qp.copy(e.boundingBox).applyMatrix4(ro),this.boundingBox.union(Qp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ro),fa.copy(e.boundingSphere).applyMatrix4(ro),this.boundingSphere.union(fa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ha.geometry=this.geometry,ha.material=this.material,ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fa.copy(this.boundingSphere),fa.applyMatrix4(n),e.ray.intersectsSphere(fa)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ro),jp.multiplyMatrices(n,ro),ha.matrixWorld=jp,ha.raycast(e,Ql);for(let o=0,a=Ql.length;o<a;o++){let l=Ql[o];l.instanceId=r,l.object=this,t.push(l)}Ql.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Es(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qs(new Float32Array(i*this.count),i,this.count,Yc,Zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Sr=new jn,xv=new Ee(.5,.5),ec=new D,er=class{constructor(e=new Ui,t=new Ui,n=new Ui,i=new Ui,r=new Ui,o=new Ui){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_i,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],p=r[7],m=r[8],y=r[9],g=r[10],v=r[11],E=r[12],C=r[13],w=r[14],P=r[15];if(i[0].setComponents(c-o,p-u,v-m,P-E).normalize(),i[1].setComponents(c+o,p+u,v+m,P+E).normalize(),i[2].setComponents(c+a,p+h,v+y,P+C).normalize(),i[3].setComponents(c-a,p-h,v-y,P-C).normalize(),n)i[4].setComponents(l,f,g,w).normalize(),i[5].setComponents(c-l,p-f,v-g,P-w).normalize();else if(i[4].setComponents(c-l,p-f,v-g,P-w).normalize(),t===_i)i[5].setComponents(c+l,p+f,v+g,P+w).normalize();else if(t===fo)i[5].setComponents(l,f,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Sr)}intersectsSprite(e){Sr.center.set(0,0,0);let t=xv.distanceTo(e.center);return Sr.radius=.7071067811865476+t,Sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Sr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ec.x=i.normal.x>0?e.max.x:e.min.x,ec.y=i.normal.y>0?e.max.y:e.min.y,ec.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ec)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},em=new Qe,Mc=class s{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];em.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new er),n[i].setFromProjectionMatrix(em,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new er),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var wo=class extends Qn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},bc=new D,wc=new D,tm=new Qe,da=new js,tc=new jn,Gh=new D,nm=new D,Ar=class extends bn{constructor(e=new Ln,t=new wo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)bc.fromBufferAttribute(t,i-1),wc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=bc.distanceTo(wc);e.setAttribute("lineDistance",new _n(n,1))}else je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tc.copy(n.boundingSphere),tc.applyMatrix4(i),tc.radius+=r,e.ray.intersectsSphere(tc)===!1)return;tm.copy(i).invert(),da.copy(e.ray).applyMatrix4(tm);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let y=p,g=m-1;y<g;y+=c){let v=u.getX(y),E=u.getX(y+1),C=nc(this,e,da,l,v,E,y);C&&t.push(C)}if(this.isLineLoop){let y=u.getX(m-1),g=u.getX(p),v=nc(this,e,da,l,y,g,m-1);v&&t.push(v)}}else{let p=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let y=p,g=m-1;y<g;y+=c){let v=nc(this,e,da,l,y,y+1,y);v&&t.push(v)}if(this.isLineLoop){let y=nc(this,e,da,l,m-1,p,m-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function nc(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(bc.fromBufferAttribute(a,i),wc.fromBufferAttribute(a,r),t.distanceSqToSegment(bc,wc,Gh,nm)>n)return;Gh.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Gh);if(!(c<e.near||c>e.far))return{distance:c,point:nm.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var im=new D,sm=new D,Ea=class extends Ar{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)im.fromBufferAttribute(t,i),sm.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+im.distanceTo(sm);e.setAttribute("lineDistance",new _n(n,1))}else je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ra=class extends Ar{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},To=class extends Qn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rm=new Qe,jh=new js,ic=new jn,sc=new D,tr=class extends bn{constructor(e=new Ln,t=new To){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ic.copy(n.boundingSphere),ic.applyMatrix4(i),ic.radius+=r,e.ray.intersectsSphere(ic)===!1)return;rm.copy(i).invert(),jh.copy(e.ray).applyMatrix4(rm);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let m=f,y=p;m<y;m++){let g=c.getX(m);sc.fromBufferAttribute(h,g),om(sc,g,l,i,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let m=f,y=p;m<y;m++)sc.fromBufferAttribute(h,m),om(sc,m,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function om(s,e,t,n,i,r,o){let a=jh.distanceSqToPoint(s);if(a<t){let l=new D;jh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ca=class extends rn{constructor(e=[],t=Us,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Rs=class extends rn{constructor(e,t,n=Bi,i,r,o,a=$t,l=$t,c,u=$i,h=1){if(u!==$i&&u!==ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new go(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ia=class extends Rs{constructor(e,t=Bi,n=Us,i,r,o=$t,a=$t,l,c=$i){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,i,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Pa=class extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Si=class s extends Ln{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,p=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new _n(c,3)),this.setAttribute("normal",new _n(u,3)),this.setAttribute("uv",new _n(h,2));function m(y,g,v,E,C,w,P,A,x,T,q){let U=w/x,z=P/T,ee=w/2,W=P/2,K=A/2,X=x+1,N=T+1,F=0,V=0,k=new D;for(let se=0;se<N;se++){let oe=se*z-W;for(let he=0;he<X;he++){let ge=he*U-ee;k[y]=ge*E,k[g]=oe*C,k[v]=K,c.push(k.x,k.y,k.z),k[y]=0,k[g]=0,k[v]=A>0?1:-1,u.push(k.x,k.y,k.z),h.push(he/x),h.push(1-se/T),F+=1}}for(let se=0;se<T;se++)for(let oe=0;oe<x;oe++){let he=f+oe+X*se,ge=f+oe+X*(se+1),Y=f+(oe+1)+X*(se+1),ae=f+(oe+1)+X*se;l.push(he,ge,ae),l.push(ge,Y,ae),V+=6}a.addGroup(p,V,q),p+=V,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],f=n[i+1]-u,p=(o-u)/f;return(i+p)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new Ee:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,i=[],r=[],o=[],a=new D,l=new Qe;for(let p=0;p<=e;p++){let m=p/e;i[p]=this.getTangentAt(m,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(wt(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(wt(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],p*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ao=class extends ci{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ee){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*h+this.aX,c=f*h+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Tc=class extends Ao{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Gf(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,p*=u,i(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var am=new D,lm=new D,Vh=new Gf,Hh=new Gf,Wh=new Gf,Ac=class extends ci{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new D){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(lm.subVectors(i[0],i[1]).add(i[0]),c=lm);let h=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(am.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=am),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),p),y=Math.pow(h.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(u),p);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),Vh.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,y,g),Hh.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,y,g),Wh.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,y,g)}else this.curveType==="catmullrom"&&(Vh.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Hh.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Wh.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Vh.calc(l),Hh.calc(l),Wh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new D().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function cm(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function vv(s,e){let t=1-s;return t*t*e}function _v(s,e){return 2*(1-s)*s*e}function yv(s,e){return s*s*e}function va(s,e,t,n){return vv(s,e)+_v(s,t)+yv(s,n)}function Sv(s,e){let t=1-s;return t*t*t*e}function Mv(s,e){let t=1-s;return 3*t*t*s*e}function bv(s,e){return 3*(1-s)*s*s*e}function wv(s,e){return s*s*s*e}function _a(s,e,t,n,i){return Sv(s,e)+Mv(s,t)+bv(s,n)+wv(s,i)}var La=class extends ci{constructor(e=new Ee,t=new Ee,n=new Ee,i=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ee){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_a(e,i.x,r.x,o.x,a.x),_a(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ec=class extends ci{constructor(e=new D,t=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new D){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_a(e,i.x,r.x,o.x,a.x),_a(e,i.y,r.y,o.y,a.y),_a(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Na=class extends ci{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rc=class extends ci{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends ci{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(va(e,i.x,r.x,o.x),va(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cc=class extends ci{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(va(e,i.x,r.x,o.x),va(e,i.y,r.y,o.y),va(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(cm(a,l.x,c.x,u.x,h.x),cm(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ee().fromArray(i))}return this}},Qh=Object.freeze({__proto__:null,ArcCurve:Tc,CatmullRomCurve3:Ac,CubicBezierCurve:La,CubicBezierCurve3:Ec,EllipseCurve:Ao,LineCurve:Na,LineCurve3:Rc,QuadraticBezierCurve:Da,QuadraticBezierCurve3:Cc,SplineCurve:Ua}),Ic=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Qh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Fa=class extends Ic{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Na(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Da(this.currentPoint.clone(),new Ee(e,t),new Ee(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new La(this.currentPoint.clone(),new Ee(e,t),new Ee(n,i),new Ee(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ua(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new Ao(e,t,n,i,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Eo=class extends Fa{constructor(e){super(e),this.uuid=ki(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Fa().fromJSON(i))}return this}};function Tv(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=rg(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Iv(s,e,r,t)),s.length>80*t){a=s[0],l=s[1];let u=a,h=l;for(let f=t;f<i;f+=t){let p=s[f],m=s[f+1];p<a&&(a=p),m<l&&(l=m),p>u&&(u=p),m>h&&(h=m)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Oa(r,o,t,a,l,c,0),o}function rg(s,e,t,n,i){let r;if(i===Gv(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=um(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=um(o/n|0,s[o],s[o+1],r);return r&&Ro(r,r.next)&&(ka(r),r=r.next),r}function Er(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Ro(t,t.next)||pn(t.prev,t,t.next)===0)){if(ka(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Oa(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Uv(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Ev(s,n,i,r):Av(s)){e.push(l.i,s.i,c.i),ka(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Rv(Er(s),e),Oa(s,e,t,n,i,r,2)):o===2&&Cv(s,e,t,n,i,r):Oa(Er(s),e,t,n,i,r,1);break}}}function Av(s){let e=s.prev,t=s,n=s.next;if(pn(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(i,r,o),h=Math.min(a,l,c),f=Math.max(i,r,o),p=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=p&&pa(i,a,r,l,o,c,m.x,m.y)&&pn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ev(s,e,t,n){let i=s.prev,r=s,o=s.next;if(pn(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,u=i.y,h=r.y,f=o.y,p=Math.min(a,l,c),m=Math.min(u,h,f),y=Math.max(a,l,c),g=Math.max(u,h,f),v=ef(p,m,e,t,n),E=ef(y,g,e,t,n),C=s.prevZ,w=s.nextZ;for(;C&&C.z>=v&&w&&w.z<=E;){if(C.x>=p&&C.x<=y&&C.y>=m&&C.y<=g&&C!==i&&C!==o&&pa(a,u,l,h,c,f,C.x,C.y)&&pn(C.prev,C,C.next)>=0||(C=C.prevZ,w.x>=p&&w.x<=y&&w.y>=m&&w.y<=g&&w!==i&&w!==o&&pa(a,u,l,h,c,f,w.x,w.y)&&pn(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;C&&C.z>=v;){if(C.x>=p&&C.x<=y&&C.y>=m&&C.y<=g&&C!==i&&C!==o&&pa(a,u,l,h,c,f,C.x,C.y)&&pn(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;w&&w.z<=E;){if(w.x>=p&&w.x<=y&&w.y>=m&&w.y<=g&&w!==i&&w!==o&&pa(a,u,l,h,c,f,w.x,w.y)&&pn(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Rv(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Ro(n,i)&&ag(n,t,t.next,i)&&Ba(n,i)&&Ba(i,n)&&(e.push(n.i,t.i,i.i),ka(t),ka(t.next),t=s=i),t=t.next}while(t!==s);return Er(t)}function Cv(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Bv(o,a)){let l=lg(o,a);o=Er(o,o.next),l=Er(l,l.next),Oa(o,e,t,n,i,r,0),Oa(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Iv(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=rg(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Ov(c))}i.sort(Pv);for(let r=0;r<i.length;r++)t=Lv(i[r],t);return t}function Pv(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Lv(s,e){let t=Nv(s,e);if(!t)return e;let n=lg(t,s);return Er(n,n.next),Er(t,t.next)}function Nv(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(Ro(s,t))return t;do{if(Ro(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&og(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let h=Math.abs(i-t.y)/(n-t.x);Ba(t,s)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Dv(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function Dv(s,e){return pn(s.prev,s,e.prev)<0&&pn(e.next,s,s.next)<0}function Uv(s,e,t,n){let i=s;do i.z===0&&(i.z=ef(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Fv(i)}function Fv(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function ef(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Ov(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function og(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function pa(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&og(s,e,t,n,i,r,o,a)}function Bv(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!kv(s,e)&&(Ba(s,e)&&Ba(e,s)&&zv(s,e)&&(pn(s.prev,s,e.prev)||pn(s,e.prev,e))||Ro(s,e)&&pn(s.prev,s,s.next)>0&&pn(e.prev,e,e.next)>0)}function pn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ro(s,e){return s.x===e.x&&s.y===e.y}function ag(s,e,t,n){let i=oc(pn(s,e,t)),r=oc(pn(s,e,n)),o=oc(pn(t,n,s)),a=oc(pn(t,n,e));return!!(i!==r&&o!==a||i===0&&rc(s,t,e)||r===0&&rc(s,n,e)||o===0&&rc(t,s,n)||a===0&&rc(t,e,n))}function rc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function oc(s){return s>0?1:s<0?-1:0}function kv(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&ag(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ba(s,e){return pn(s.prev,s,s.next)<0?pn(s,e,s.next)>=0&&pn(s,s.prev,e)>=0:pn(s,e,s.prev)<0||pn(s,s.next,e)<0}function zv(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function lg(s,e){let t=tf(s.i,s.x,s.y),n=tf(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function um(s,e,t,n){let i=tf(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ka(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function tf(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gv(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var nf=class{static triangulate(e,t,n=2){return Tv(e,t,n)}},Mr=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];hm(e),fm(n,e);let o=e.length;t.forEach(hm);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,fm(n,t[l]);let a=nf.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function hm(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function fm(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var za=class s extends Ln{constructor(e=new Eo([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new _n(i,3)),this.setAttribute("uv",new _n(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:Vv,C,w=!1,P,A,x,T;if(v){C=v.getSpacedPoints(u),w=!0,f=!1;let Q=v.isCatmullRomCurve3?v.closed:!1;P=v.computeFrenetFrames(u,Q),A=new D,x=new D,T=new D}f||(g=0,p=0,m=0,y=0);let q=a.extractPoints(c),U=q.shape,z=q.holes;!Mr.isClockWise(U)&&(U=U.reverse());for(let Q=0,re=z.length;Q<re;Q++){let ve=z[Q];Mr.isClockWise(ve)&&(z[Q]=ve.reverse())}function W(Q){let ve=10000000000000001e-36,me=Q[0];for(let xe=1;xe<=Q.length;xe++){let Ke=xe%Q.length,He=Q[Ke],at=He.x-me.x,lt=He.y-me.y,kt=at*at+lt*lt,H=Math.max(Math.abs(He.x),Math.abs(He.y),Math.abs(me.x),Math.abs(me.y)),xn=ve*H*H;if(kt<=xn){Q.splice(Ke,1),xe--;continue}me=He}}W(U),z.forEach(W);let K=z.length,X=U;for(let Q=0;Q<K;Q++){let re=z[Q];U=U.concat(re)}function N(Q,re,ve){return re||ot("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(re,ve)}let F=U.length;function V(Q,re,ve){let me,xe,Ke,He=Q.x-re.x,at=Q.y-re.y,lt=ve.x-Q.x,kt=ve.y-Q.y,H=He*He+at*at,xn=He*kt-at*lt;if(Math.abs(xn)>Number.EPSILON){let Mt=Math.sqrt(H),Ut=Math.sqrt(lt*lt+kt*kt),Re=re.x-at/Mt,Nt=re.y+He/Mt,it=ve.x-kt/Ut,ct=ve.y+lt/Ut,L=((it-Re)*kt-(ct-Nt)*lt)/(He*kt-at*lt);me=Re+He*L-Q.x,xe=Nt+at*L-Q.y;let M=me*me+xe*xe;if(M<=2)return new Ee(me,xe);Ke=Math.sqrt(M/2)}else{let Mt=!1;He>Number.EPSILON?lt>Number.EPSILON&&(Mt=!0):He<-Number.EPSILON?lt<-Number.EPSILON&&(Mt=!0):Math.sign(at)===Math.sign(kt)&&(Mt=!0),Mt?(me=-at,xe=He,Ke=Math.sqrt(H)):(me=He,xe=at,Ke=Math.sqrt(H/2))}return new Ee(me/Ke,xe/Ke)}let k=[];for(let Q=0,re=X.length,ve=re-1,me=Q+1;Q<re;Q++,ve++,me++)ve===re&&(ve=0),me===re&&(me=0),k[Q]=V(X[Q],X[ve],X[me]);let se=[],oe,he=k.concat();for(let Q=0,re=K;Q<re;Q++){let ve=z[Q];oe=[];for(let me=0,xe=ve.length,Ke=xe-1,He=me+1;me<xe;me++,Ke++,He++)Ke===xe&&(Ke=0),He===xe&&(He=0),oe[me]=V(ve[me],ve[Ke],ve[He]);se.push(oe),he=he.concat(oe)}let ge;if(g===0)ge=Mr.triangulateShape(X,z);else{let Q=[],re=[];for(let ve=0;ve<g;ve++){let me=ve/g,xe=p*Math.cos(me*Math.PI/2),Ke=m*Math.sin(me*Math.PI/2)+y;for(let He=0,at=X.length;He<at;He++){let lt=N(X[He],k[He],Ke);ze(lt.x,lt.y,-xe),me===0&&Q.push(lt)}for(let He=0,at=K;He<at;He++){let lt=z[He];oe=se[He];let kt=[];for(let H=0,xn=lt.length;H<xn;H++){let Mt=N(lt[H],oe[H],Ke);ze(Mt.x,Mt.y,-xe),me===0&&kt.push(Mt)}me===0&&re.push(kt)}}ge=Mr.triangulateShape(Q,re)}let Y=ge.length,ae=m+y;for(let Q=0;Q<F;Q++){let re=f?N(U[Q],he[Q],ae):U[Q];w?(x.copy(P.normals[0]).multiplyScalar(re.x),A.copy(P.binormals[0]).multiplyScalar(re.y),T.copy(C[0]).add(x).add(A),ze(T.x,T.y,T.z)):ze(re.x,re.y,0)}for(let Q=1;Q<=u;Q++)for(let re=0;re<F;re++){let ve=f?N(U[re],he[re],ae):U[re];w?(x.copy(P.normals[Q]).multiplyScalar(ve.x),A.copy(P.binormals[Q]).multiplyScalar(ve.y),T.copy(C[Q]).add(x).add(A),ze(T.x,T.y,T.z)):ze(ve.x,ve.y,h/u*Q)}for(let Q=g-1;Q>=0;Q--){let re=Q/g,ve=p*Math.cos(re*Math.PI/2),me=m*Math.sin(re*Math.PI/2)+y;for(let xe=0,Ke=X.length;xe<Ke;xe++){let He=N(X[xe],k[xe],me);ze(He.x,He.y,h+ve)}for(let xe=0,Ke=z.length;xe<Ke;xe++){let He=z[xe];oe=se[xe];for(let at=0,lt=He.length;at<lt;at++){let kt=N(He[at],oe[at],me);w?ze(kt.x,kt.y+C[u-1].y,C[u-1].x+ve):ze(kt.x,kt.y,h+ve)}}}ye(),Ae();function ye(){let Q=i.length/3;if(f){let re=0,ve=F*re;for(let me=0;me<Y;me++){let xe=ge[me];Et(xe[2]+ve,xe[1]+ve,xe[0]+ve)}re=u+g*2,ve=F*re;for(let me=0;me<Y;me++){let xe=ge[me];Et(xe[0]+ve,xe[1]+ve,xe[2]+ve)}}else{for(let re=0;re<Y;re++){let ve=ge[re];Et(ve[2],ve[1],ve[0])}for(let re=0;re<Y;re++){let ve=ge[re];Et(ve[0]+F*u,ve[1]+F*u,ve[2]+F*u)}}n.addGroup(Q,i.length/3-Q,0)}function Ae(){let Q=i.length/3,re=0;_e(X,re),re+=X.length;for(let ve=0,me=z.length;ve<me;ve++){let xe=z[ve];_e(xe,re),re+=xe.length}n.addGroup(Q,i.length/3-Q,1)}function _e(Q,re){let ve=Q.length;for(;--ve>=0;){let me=ve,xe=ve-1;xe<0&&(xe=Q.length-1);for(let Ke=0,He=u+g*2;Ke<He;Ke++){let at=F*Ke,lt=F*(Ke+1),kt=re+me+at,H=re+xe+at,xn=re+xe+lt,Mt=re+me+lt;De(kt,H,xn,Mt)}}}function ze(Q,re,ve){l.push(Q),l.push(re),l.push(ve)}function Et(Q,re,ve){We(Q),We(re),We(ve);let me=i.length/3,xe=E.generateTopUV(n,i,me-3,me-2,me-1);_t(xe[0]),_t(xe[1]),_t(xe[2])}function De(Q,re,ve,me){We(Q),We(re),We(me),We(re),We(ve),We(me);let xe=i.length/3,Ke=E.generateSideWallUV(n,i,xe-6,xe-3,xe-2,xe-1);_t(Ke[0]),_t(Ke[1]),_t(Ke[3]),_t(Ke[1]),_t(Ke[2]),_t(Ke[3])}function We(Q){i.push(l[Q*3+0]),i.push(l[Q*3+1]),i.push(l[Q*3+2])}function _t(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Hv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Qh[i.type]().fromJSON(i)),new s(n,e.options)}},Vv={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new Ee(r,o),new Ee(a,l),new Ee(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[i*3],p=e[i*3+1],m=e[i*3+2],y=e[r*3],g=e[r*3+1],v=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Ee(o,1-l),new Ee(c,1-h),new Ee(f,1-m),new Ee(y,1-v)]:[new Ee(a,1-l),new Ee(u,1-h),new Ee(p,1-m),new Ee(g,1-v)]}};function Hv(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var qn=class s extends Ln{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,f=t/l,p=[],m=[],y=[],g=[];for(let v=0;v<u;v++){let E=v*f-o;for(let C=0;C<c;C++){let w=C*h-r;m.push(w,-E,0),y.push(0,0,1),g.push(C/a),g.push(1-v/l)}}for(let v=0;v<l;v++)for(let E=0;E<a;E++){let C=E+c*v,w=E+c*(v+1),P=E+1+c*(v+1),A=E+1+c*v;p.push(C,w,A),p.push(w,P,A)}this.setIndex(p),this.setAttribute("position",new _n(m,3)),this.setAttribute("normal",new _n(y,3)),this.setAttribute("uv",new _n(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};function Pr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(dm(i))i.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(dm(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Vn(s){let e={};for(let t=0;t<s.length;t++){let n=Pr(s[t]);for(let i in n)e[i]=n[i]}return e}function dm(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Wv(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Vf(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}var cg={clone:Pr,merge:Vn},Xv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ei=class extends Qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xv,this.fragmentShader=qv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pr(e.uniforms),this.uniformsGroups=Wv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ce().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ee().fromArray(i.value);break;case"v3":this.uniforms[n].value=new D().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ht().fromArray(i.value);break;case"m3":this.uniforms[n].value=new gt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Qe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Pc=class extends ei{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Rr=class extends Qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eu,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new As,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yn=class extends Rr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return wt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return yi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){yi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Lc=class extends Qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nc=class extends Qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $s(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function ma(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Yv(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function pm(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Kv(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var es=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Dc=class extends es{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zh,endingEnd:Zh}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jh:r=e,a=2*t-n;break;case $h:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jh:o=e,l=2*n-t;break;case $h:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(n-t)/(i-t),y=m*m,g=y*m,v=-f*g+2*f*y-f*m,E=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*m+1,C=(-1-p)*g+(1.5+p)*y+.5*m,w=p*g-p*y;for(let P=0;P!==a;++P)r[P]=v*o[u+P]+E*o[c+P]+C*o[l+P]+w*o[h+P];return r}},Uc=class extends es{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Fc=class extends es{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Oc=class extends es{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(n-t)/(i-t),y=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*y+o[l+g]*m;return r}let f=a*2,p=e-1;for(let m=0;m!==a;++m){let y=o[c+m],g=o[l+m],v=p*f+m*2,E=h[v],C=h[v+1],w=e*f+m*2,P=u[w],A=u[w+1],x=Jv(n,t,E,P,i);r[m]=ug(x,y,C,A,g)}return r}};function ug(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function Zv(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function Jv(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=ug(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let l=Zv(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ti=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$s(t,this.TimeBufferType),this.values=$s(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$s(e.times,Array),values:$s(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),ma(e.settings)&&(n.settings={inTangents:$s(e.settings.inTangents,Array),outTangents:$s(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Oc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case br:t=this.InterpolantFactoryMethodDiscrete;break;case wr:t=this.InterpolantFactoryMethodLinear;break;case uc:t=this.InterpolantFactoryMethodSmooth;break;case Kh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return wr;case this.InterpolantFactoryMethodSmooth:return uc;case this.InterpolantFactoryMethodBezier:return Kh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;ma(this.settings)&&(mm(this.settings.inTangents,e),mm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;ma(this.settings)&&(gm(this.settings.inTangents,e),gm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ot("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ot("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ot("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ot("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Ux(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){ot("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===uc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,f=h-n,p=h+n;for(let m=0;m!==n;++m){let y=t[h+m];if(y!==t[f+m]||y!==t[p+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,ma(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function mm(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function gm(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=wr;var Cs=class extends ti{constructor(e,t,n){super(e,t,n)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=br;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends ti{constructor(e,t,n,i){super(e,t,n,i)}};Ga.prototype.ValueTypeName="color";var Is=class extends ti{constructor(e,t,n,i){super(e,t,n,i)}};Is.prototype.ValueTypeName="number";var Bc=class extends es{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)yn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ps=class extends ti{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Bc(this.times,this.values,this.getValueSize(),e)}};Ps.prototype.ValueTypeName="quaternion";Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends ti{constructor(e,t,n){super(e,t,n)}};Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=br;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var nr=class extends ti{constructor(e,t,n,i){super(e,t,n,i)}};nr.prototype.ValueTypeName="vector";var Va=class{constructor(e="",t=-1,n=[],i=Xm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ki(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(jv(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(ti.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=Yv(l);l=pm(l,1,u),c=pm(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Is(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function $v(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Is;case"vector":case"vector2":case"vector3":case"vector4":return nr;case"color":return Ga;case"quaternion":return Ps;case"bool":case"boolean":return Cs;case"string":return Ls}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function jv(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=$v(s.type);if(s.times===void 0){let n=[],i=[];Kv(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),ma(s.settings)&&(t.settings={inTangents:$s(s.settings.inTangents,Float32Array),outTangents:$s(s.settings.outTangents,Float32Array)}),t}var Zi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(xm(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!xm(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function xm(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var kc=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],m=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hg=new kc,ts=class{constructor(e){this.manager=e!==void 0?e:hg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ts.DEFAULT_MATERIAL_NAME="__DEFAULT";var ws={},sf=class extends Error{constructor(e,t){super(e),this.response=t}},Co=class extends ts{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Zi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ws[e]!==void 0){ws[e].push({onLoad:t,onProgress:n,onError:i});return}ws[e]=[],ws[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&je("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=ws[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,m=p!==0,y=0,g=new ReadableStream({start(v){E();function E(){h.read().then(({done:C,value:w})=>{if(C)v.close();else{y+=w.byteLength;let P=new ProgressEvent("progress",{lengthComputable:m,loaded:y,total:p});for(let A=0,x=u.length;A<x;A++){let T=u[A];T.onProgress&&T.onProgress(P)}v.enqueue(w),E()}},C=>{v.error(C)})}}});return new Response(g)}else throw new sf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(m=>p.decode(m))}}}).then(c=>{Zi.add(`file:${e}`,c);let u=ws[e];delete ws[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=ws[e];if(u===void 0)throw this.manager.itemError(e),c;delete ws[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var oo=new WeakMap,zc=class extends ts{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Zi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=oo.get(o);h===void 0&&(h=[],oo.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=po("img");function l(){u(),t&&t(this);let h=oo.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onLoad&&p.onLoad(this)}oo.delete(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),Zi.remove(`image:${e}`);let f=oo.get(this)||[];for(let p=0;p<f.length;p++){let m=f[p];m.onError&&m.onError(h)}oo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Zi.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Ha=class extends ts{constructor(e){super(e)}load(e,t,n,i){let r=new rn,o=new zc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Io=class extends bn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Xh=new Qe,vm=new D,_m=new D,Po=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new er,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;vm.setFromMatrixPosition(e.matrixWorld),t.position.copy(vm),_m.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_m),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Xh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Xh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===fo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Xh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ac=new D,lc=new yn,Ki=new D,Wa=class extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ac,lc,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ac,lc,Ki.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ac,lc,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ac,lc,Ki.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Js=new D,ym=new Ee,Sm=new Ee,In=class extends Wa{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Js.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Js.x,Js.y).multiplyScalar(-e/Js.z),Js.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Js.x,Js.y).multiplyScalar(-e/Js.z)}getViewSize(e,t){return this.getViewBounds(e,ym,Sm),t.subVectors(Sm,ym)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ga*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},rf=class extends Po{constructor(){super(new In(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Tr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Xa=class extends Io{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new rf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},of=class extends Po{constructor(){super(new In(90,1,.5,500)),this.isPointLightShadow=!0}},qa=class extends Io{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new of}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Mi=class extends Wa{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},af=class extends Po{constructor(){super(new Mi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ya=class extends Io{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new af}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ns=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var qh=new WeakMap,Ka=class extends ts{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&je("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&je("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Zi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{qh.has(o)===!0?(i&&i(qh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Zi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),qh.set(l,c),Zi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Zi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ao=-90,lo=1,Lo=class extends bn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new In(ao,lo,e,t);i.layers=this.layers,this.add(i);let r=new In(ao,lo,e,t);r.layers=this.layers,this.add(r);let o=new In(ao,lo,e,t);o.layers=this.layers,this.add(o);let a=new In(ao,lo,e,t);a.layers=this.layers,this.add(a);let l=new In(ao,lo,e,t);l.layers=this.layers,this.add(l);let c=new In(ao,lo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===_i)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Gc=class extends In{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Hf="\\[\\]\\.:\\/",Qv=new RegExp("["+Hf+"]","g"),Wf="[^"+Hf+"]",e_="[^"+Hf.replace("\\.","")+"]",t_=/((?:WC+[\/:])*)/.source.replace("WC",Wf),n_=/(WCOD+)?/.source.replace("WCOD",e_),i_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wf),s_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wf),r_=new RegExp("^"+t_+n_+i_+s_+"$"),o_=["material","materials","bones","map"],cc=["__proto__","constructor","prototype"],lf=class{constructor(e,t,n){let i=n||tn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},tn=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qv,"")}static parseTrackName(e){let t=r_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);o_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(cc.includes(n)||cc.includes(t.objectIndex)||cc.includes(i)||cc.includes(r)){ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;ot("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=lf;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K1=new Float32Array(1);var Mm=new Qe,Za=class{constructor(e,t,n=0,i=1/0){this.ray=new js(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new xo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ot("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Mm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mm),this}intersectObject(e,t=!0,n=[]){return cf(e,this,n,t),n.sort(bm),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)cf(e[i],this,n,t);return n.sort(bm),n}};function bm(s,e){return s.distance-e.distance}function cf(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)cf(r[o],e,t,!0)}}var uf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function Xf(s,e,t,n){let i=a_(n);switch(t){case If:return s*e;case Yc:return s*e/i.components*i.byteLength;case Kc:return s*e/i.components*i.byteLength;case sr:return s*e*2/i.components*i.byteLength;case Zc:return s*e*2/i.components*i.byteLength;case Pf:return s*e*3/i.components*i.byteLength;case bi:return s*e*4/i.components*i.byteLength;case Jc:return s*e*4/i.components*i.byteLength;case el:case tl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case nl:case il:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case jc:case eu:return Math.max(s,16)*Math.max(e,8)/4;case $c:case Qc:return Math.max(s,8)*Math.max(e,8)/2;case tu:case nu:case su:case ru:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case iu:case sl:case ou:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case au:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case lu:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case cu:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case uu:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case hu:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case fu:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case du:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case pu:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case mu:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case gu:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case xu:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case vu:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case _u:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case yu:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Su:case Mu:case bu:return Math.ceil(s/4)*Math.ceil(e/4)*16;case wu:case Tu:return Math.ceil(s/4)*Math.ceil(e/4)*8;case rl:case Au:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function a_(s){switch(s){case ni:case Af:return{byteLength:1,components:1};case Oo:case Ef:case ui:return{byteLength:2,components:1};case Xc:case qc:return{byteLength:2,components:4};case Bi:case Wc:case Zn:return{byteLength:4,components:1};case Rf:case Cf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ng(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function c_(s){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,f=u.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,u,h),l.onUploadCallback();let m;if(u instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=s.HALF_FLOAT;else if(u instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=s.SHORT;else if(u instanceof Uint32Array)m=s.UNSIGNED_INT;else if(u instanceof Int32Array)m=s.INT;else if(u instanceof Int8Array)m=s.BYTE;else if(u instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let h=c.array,f=c.updateRanges;if(s.bindBuffer(u,l),f.length===0)s.bufferSubData(u,0,h);else{f.sort(i);let p=0;for(let m=1;m<f.length;m++){let y=f[p],g=f[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++p,f[p]=g)}f.length=p+1;for(let m=0,y=f.length;m<y;m++){let g=f[m];s.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var u_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h_=`#ifdef USE_ALPHAHASH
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
#endif`,f_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,x_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,v_=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,__=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,b_=`#ifdef USE_IRIDESCENCE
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
#endif`,w_=`#ifdef USE_BUMPMAP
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
#endif`,T_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,A_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,I_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,P_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,L_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,N_=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,D_=`vec3 transformedNormal = objectNormal;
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
#endif`,U_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k_="gl_FragColor = linearToOutputTexel( gl_FragColor );",z_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,V_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,H_=`#ifdef USE_ENVMAP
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
#endif`,W_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,q_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ey=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,ty=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ny=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,oy=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,ay=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,ly=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,uy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hy=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,fy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,py=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,my=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_y=`#if defined( USE_POINTS_UV )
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
#endif`,yy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,My=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,by=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ty=`#ifdef USE_MORPHTARGETS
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
#endif`,Ay=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ey=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ry=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Cy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Py=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ly=`#ifdef USE_NORMALMAP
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
#endif`,Ny=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Uy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Oy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,By=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,ky=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,qy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Yy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Ky=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Zy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jy=`#ifdef USE_SKINNING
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
#endif`,$y=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jy=`#ifdef USE_SKINNING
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
#endif`,Qy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,iS=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sS=`#ifdef USE_TRANSMISSION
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
#endif`,rS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,oS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,aS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,lS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uS=`uniform sampler2D t2D;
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
}`,hS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fS=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mS=`#include <common>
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
}`,gS=`#if DEPTH_PACKING == 3200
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
}`,xS=`#define DISTANCE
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
}`,vS=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,_S=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,SS=`uniform float scale;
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
}`,MS=`uniform vec3 diffuse;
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
}`,bS=`#include <common>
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
}`,wS=`uniform vec3 diffuse;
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
}`,TS=`#define LAMBERT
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
}`,AS=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,ES=`#define MATCAP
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
}`,RS=`#define MATCAP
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
}`,CS=`#define NORMAL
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
}`,IS=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,PS=`#define PHONG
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
}`,LS=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,NS=`#define STANDARD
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
}`,DS=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,US=`#define TOON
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
}`,FS=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,OS=`uniform float size;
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
}`,BS=`uniform vec3 diffuse;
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
}`,kS=`#include <common>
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
}`,zS=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,GS=`uniform float rotation;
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
}`,VS=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:u_,alphahash_pars_fragment:h_,alphamap_fragment:f_,alphamap_pars_fragment:d_,alphatest_fragment:p_,alphatest_pars_fragment:m_,aomap_fragment:g_,aomap_pars_fragment:x_,batching_pars_vertex:v_,batching_vertex:__,begin_vertex:y_,beginnormal_vertex:S_,bsdfs:M_,iridescence_fragment:b_,bumpmap_pars_fragment:w_,clipping_planes_fragment:T_,clipping_planes_pars_fragment:A_,clipping_planes_pars_vertex:E_,clipping_planes_vertex:R_,color_fragment:C_,color_pars_fragment:I_,color_pars_vertex:P_,color_vertex:L_,common:N_,defaultnormal_vertex:D_,displacementmap_pars_vertex:U_,displacementmap_vertex:F_,emissivemap_fragment:O_,emissivemap_pars_fragment:B_,colorspace_fragment:k_,colorspace_pars_fragment:z_,envmap_fragment:G_,envmap_common_pars_fragment:V_,envmap_pars_fragment:H_,envmap_pars_vertex:W_,envmap_physical_pars_fragment:ty,envmap_vertex:X_,fog_vertex:q_,fog_pars_vertex:Y_,fog_fragment:K_,fog_pars_fragment:Z_,gradientmap_pars_fragment:J_,lightmap_pars_fragment:$_,lights_lambert_fragment:j_,lights_lambert_pars_fragment:Q_,lights_pars_begin:ey,lights_toon_fragment:ny,lights_toon_pars_fragment:iy,lights_phong_fragment:sy,lights_phong_pars_fragment:ry,lights_physical_fragment:oy,lights_physical_pars_fragment:ay,lights_fragment_begin:ly,lights_fragment_maps:cy,lights_fragment_end:uy,lightprobes_pars_fragment:hy,logdepthbuf_fragment:fy,logdepthbuf_pars_fragment:dy,logdepthbuf_pars_vertex:py,logdepthbuf_vertex:my,map_fragment:gy,map_pars_fragment:xy,map_particle_fragment:vy,map_particle_pars_fragment:_y,metalnessmap_fragment:yy,metalnessmap_pars_fragment:Sy,morphinstance_vertex:My,morphcolor_vertex:by,morphnormal_vertex:wy,morphtarget_pars_vertex:Ty,morphtarget_vertex:Ay,normal_fragment_begin:Ey,normal_fragment_maps:Ry,normal_pars_fragment:Cy,normal_pars_vertex:Iy,normal_vertex:Py,normalmap_pars_fragment:Ly,clearcoat_normal_fragment_begin:Ny,clearcoat_normal_fragment_maps:Dy,clearcoat_pars_fragment:Uy,iridescence_pars_fragment:Fy,opaque_fragment:Oy,packing:By,premultiplied_alpha_fragment:ky,project_vertex:zy,dithering_fragment:Gy,dithering_pars_fragment:Vy,roughnessmap_fragment:Hy,roughnessmap_pars_fragment:Wy,shadowmap_pars_fragment:Xy,shadowmap_pars_vertex:qy,shadowmap_vertex:Yy,shadowmask_pars_fragment:Ky,skinbase_vertex:Zy,skinning_pars_vertex:Jy,skinning_vertex:$y,skinnormal_vertex:jy,specularmap_fragment:Qy,specularmap_pars_fragment:eS,tonemapping_fragment:tS,tonemapping_pars_fragment:nS,transmission_fragment:iS,transmission_pars_fragment:sS,uv_pars_fragment:rS,uv_pars_vertex:oS,uv_vertex:aS,worldpos_vertex:lS,background_vert:cS,background_frag:uS,backgroundCube_vert:hS,backgroundCube_frag:fS,cube_vert:dS,cube_frag:pS,depth_vert:mS,depth_frag:gS,distance_vert:xS,distance_frag:vS,equirect_vert:_S,equirect_frag:yS,linedashed_vert:SS,linedashed_frag:MS,meshbasic_vert:bS,meshbasic_frag:wS,meshlambert_vert:TS,meshlambert_frag:AS,meshmatcap_vert:ES,meshmatcap_frag:RS,meshnormal_vert:CS,meshnormal_frag:IS,meshphong_vert:PS,meshphong_frag:LS,meshphysical_vert:NS,meshphysical_frag:DS,meshtoon_vert:US,meshtoon_frag:FS,points_vert:OS,points_frag:BS,shadow_vert:kS,shadow_frag:zS,sprite_vert:GS,sprite_frag:VS},ul=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ca(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Si(5,5,5),r=new ei({name:"CubemapFromEquirect",uniforms:Pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kn,blending:Ds});r.uniforms.tEquirect.value=t;let o=new St(i,r),a=t.minFilter;return t.minFilter===Cn&&(t.minFilter=Zt),new Lo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Lu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Lo(1,10,null),this._boxMesh=new St(new Si(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Us||e.mapping===ir?(this._cubemapMaterial===null&&(this._cubemapMaterial=dg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Nu(s,e,t){return new ul(s,{minFilter:Cn,generateMipmaps:e,type:ui,colorSpace:Xn,depthBuffer:t})}function zo(s,e,t){return new ei({name:s,uniforms:e,vertexShader:Tt.cube_vert,fragmentShader:t,side:Kn,blending:Ds,depthTest:!1,depthWrite:!1})}function fg(s){return zo(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function dg(s){return zo(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var HS=256,pg=256,WS=512,Kf=class{constructor(e){this._cubeMapGenerator=new Lu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(al(6/r),16),HS),a=Math.min(2*o,pg),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Nu(o,!1,!1),n.texture.minFilter=Zt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=XS());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Us||e.mapping===ir?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(al(i),pg),WS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Nu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function XS(){return zo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ve={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},os={basic:{uniforms:Vn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:Vn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:Vn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:Vn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:Vn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:Vn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:Vn([Ve.points,Ve.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:Vn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:Vn([Ve.common,Ve.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:Vn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:Vn([Ve.sprite,Ve.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distance:{uniforms:Vn([Ve.common,Ve.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distance_vert,fragmentShader:Tt.distance_frag},shadow:{uniforms:Vn([Ve.lights,Ve.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};os.physical={uniforms:Vn([os.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var Iu={r:0,b:0,g:0},qS=new Qe,Dg=new gt;Dg.set(-1,0,0,0,1,0,0,0,1);function YS(s,e,t,n,i,r){let o=new Ce(0),a=i===!0?0:1,l,c,u=null,h=0,f=null,p=new WeakMap,m=null;function y(P){let A=P.isScene===!0?P.background:null;if(A&&A.isTexture){let x=A.mapping;(x===Us||x===ir||x===$a||x===ja)&&P.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=g(P):A=e.get(A)}return A}function g(P){let A=P.background,x=p.get(P);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(P,x));let T=P.backgroundBlurriness;if(x.texture!==A||x.version!==A.pmremVersion||x.blurriness!==T){let q=A.image;if(!(q&&(A.isCubeTexture===!0?q.length===6&&q.includes(void 0)===!1:q.height>0)))return null;m===null&&(m=new Kf(s)),x.renderTarget=m.fromTexture(A,T,x.renderTarget),x.texture!==A&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),A.addEventListener("dispose",x.onTextureDispose),x.texture=A),x.version=A.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function v(P){let A=!1,x=y(P);x===null?C(o,a):x&&x.isColor&&(C(x,1),A=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function E(P,A){let x=y(A);x&&x.isCubeTexture?(c===void 0&&(c=new St(new Si(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:Pr(os.backgroundCube.uniforms),vertexShader:os.backgroundCube.vertexShader,fragmentShader:os.backgroundCube.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,q,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qS.makeRotationFromEuler(A.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Dg),c.material.toneMapped=Pt.getTransfer(x.colorSpace)!==Kt,(u!==x||h!==x.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,f=s.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new St(new qn(2,2),new ei({name:"BackgroundMaterial",uniforms:Pr(os.background.uniforms),vertexShader:os.background.vertexShader,fragmentShader:os.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Pt.getTransfer(x.colorSpace)!==Kt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,f=s.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function C(P,A){P.getRGB(Iu,Vf(s)),t.buffers.color.setClear(Iu.r,Iu.g,Iu.b,A,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(P,A=1){o.set(P),a=A,C(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(P){a=P,C(o,a)},render:v,addToRenderList:E,dispose:w}}function KS(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(z,ee,W,K,X){let N=!1,F=h(z,K,W,ee);r!==F&&(r=F,c(r.object)),N=p(z,K,W,X),N&&m(z,K,W,X),X!==null&&e.update(X,s.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,w(z,ee,W,K),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return s.createVertexArray()}function c(z){return s.bindVertexArray(z)}function u(z){return s.deleteVertexArray(z)}function h(z,ee,W,K){let X=K.wireframe===!0,N=n[ee.id];N===void 0&&(N={},n[ee.id]=N);let F=z.isInstancedMesh===!0?z.id:0,V=N[F];V===void 0&&(V={},N[F]=V);let k=V[W.id];k===void 0&&(k={},V[W.id]=k);let se=k[X];return se===void 0&&(se=f(l()),k[X]=se),se}function f(z){let ee=[],W=[],K=[];for(let X=0;X<t;X++)ee[X]=0,W[X]=0,K[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ee,enabledAttributes:W,attributeDivisors:K,object:z,attributes:{},index:null}}function p(z,ee,W,K){let X=r.attributes,N=ee.attributes,F=0,V=W.getAttributes();for(let k in V)if(V[k].location>=0){let oe=X[k],he=N[k];if(he===void 0&&(k==="instanceMatrix"&&z.instanceMatrix&&(he=z.instanceMatrix),k==="instanceColor"&&z.instanceColor&&(he=z.instanceColor)),oe===void 0||oe.attribute!==he||he&&oe.data!==he.data)return!0;F++}return r.attributesNum!==F||r.index!==K}function m(z,ee,W,K){let X={},N=ee.attributes,F=0,V=W.getAttributes();for(let k in V)if(V[k].location>=0){let oe=N[k];oe===void 0&&(k==="instanceMatrix"&&z.instanceMatrix&&(oe=z.instanceMatrix),k==="instanceColor"&&z.instanceColor&&(oe=z.instanceColor));let he={};he.attribute=oe,oe&&oe.data&&(he.data=oe.data),X[k]=he,F++}r.attributes=X,r.attributesNum=F,r.index=K}function y(){let z=r.newAttributes;for(let ee=0,W=z.length;ee<W;ee++)z[ee]=0}function g(z){v(z,0)}function v(z,ee){let W=r.newAttributes,K=r.enabledAttributes,X=r.attributeDivisors;W[z]=1,K[z]===0&&(s.enableVertexAttribArray(z),K[z]=1),X[z]!==ee&&(s.vertexAttribDivisor(z,ee),X[z]=ee)}function E(){let z=r.newAttributes,ee=r.enabledAttributes;for(let W=0,K=ee.length;W<K;W++)ee[W]!==z[W]&&(s.disableVertexAttribArray(W),ee[W]=0)}function C(z,ee,W,K,X,N,F){F===!0?s.vertexAttribIPointer(z,ee,W,X,N):s.vertexAttribPointer(z,ee,W,K,X,N)}function w(z,ee,W,K){y();let X=K.attributes,N=W.getAttributes(),F=ee.defaultAttributeValues;for(let V in N){let k=N[V];if(k.location>=0){let se=X[V];if(se===void 0&&(V==="instanceMatrix"&&z.instanceMatrix&&(se=z.instanceMatrix),V==="instanceColor"&&z.instanceColor&&(se=z.instanceColor)),se!==void 0){let oe=se.normalized,he=se.itemSize,ge=e.get(se);if(ge===void 0)continue;let Y=ge.buffer,ae=ge.type,ye=ge.bytesPerElement,Ae=ae===s.INT||ae===s.UNSIGNED_INT||se.gpuType===Wc;if(se.isInterleavedBufferAttribute){let _e=se.data,ze=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,Et=se.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let De=0;De<k.locationSize;De++)v(k.location+De,_e.meshPerAttribute);z.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let De=0;De<k.locationSize;De++)g(k.location+De);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let De=0;De<k.locationSize;De++)C(k.location+De,he/k.locationSize,ae,oe,ze*ye,(Et+he/k.locationSize*De)*ye,Ae)}else{if(se.isInstancedBufferAttribute){for(let _e=0;_e<k.locationSize;_e++)v(k.location+_e,se.meshPerAttribute);z.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let _e=0;_e<k.locationSize;_e++)g(k.location+_e);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let _e=0;_e<k.locationSize;_e++)C(k.location+_e,he/k.locationSize,ae,oe,he*ye,he/k.locationSize*_e*ye,Ae)}}else if(F!==void 0){let oe=F[V];if(oe!==void 0)switch(oe.length){case 2:s.vertexAttrib2fv(k.location,oe);break;case 3:s.vertexAttrib3fv(k.location,oe);break;case 4:s.vertexAttrib4fv(k.location,oe);break;default:s.vertexAttrib1fv(k.location,oe)}}}}E()}function P(){q();for(let z in n){let ee=n[z];for(let W in ee){let K=ee[W];for(let X in K){let N=K[X];for(let F in N)u(N[F].object),delete N[F];delete K[X]}}delete n[z]}}function A(z){if(n[z.id]===void 0)return;let ee=n[z.id];for(let W in ee){let K=ee[W];for(let X in K){let N=K[X];for(let F in N)u(N[F].object),delete N[F];delete K[X]}}delete n[z.id]}function x(z){for(let ee in n){let W=n[ee];for(let K in W){let X=W[K];if(X[z.id]===void 0)continue;let N=X[z.id];for(let F in N)u(N[F].object),delete N[F];delete X[z.id]}}}function T(z){for(let ee in n){let W=n[ee],K=z.isInstancedMesh===!0?z.id:0,X=W[K];if(X!==void 0){for(let N in X){let F=X[N];for(let V in F)u(F[V].object),delete F[V];delete X[N]}delete W[K],Object.keys(W).length===0&&delete n[ee]}}}function q(){U(),o=!0,r!==i&&(r=i,c(r.object))}function U(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:q,resetDefaultState:U,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:E}}function ZS(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];t.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function JS(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==bi&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let T=x===ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ni&&x!==Zn&&!T&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(je("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),C=s.getParameter(s.MAX_VARYING_VECTORS),w=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=s.getParameter(s.MAX_SAMPLES),A=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:E,maxVaryings:C,maxFragmentUniforms:w,maxSamples:P,samples:A}}function $S(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Ui,a=new gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||i;return i=f,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let m=h.clippingPlanes,y=h.clipIntersection,g=h.clipShadows,v=s.get(h);if(!i||m===null||m.length===0||r&&!g)r?u(null):c();else{let E=r?0:n,C=E*4,w=v.clippingState||null;l.value=w,w=u(m,f,C,p);for(let P=0;P!==C;++P)w[P]=t[P];v.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,p,m){let y=h!==null?h.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let v=p+y*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<v)&&(g=new Float32Array(v));for(let C=0,w=p;C!==y;++C,w+=4)o.copy(h[C]).applyMatrix4(E,a),o.normal.toArray(g,w),g[w+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var mg=256,jS=3,QS=20,Ug=256,Fg=16,eM=3,tM=new D,nM=new Ce,Du=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Lu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=tM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(nM));let g=new Lo(n,i,u);return g.position.copy(a),g.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=m,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(mg,al(e))}_fromTexture(e,t){e.mapping===Us||e.mapping===ir?this._setSize(e.image.length===0?mg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Nu(e,!1,!1),n=Math.log2(e)-jS;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Nu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=iM(),this._integrationMaterial=sM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Fg);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-eM)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Ug*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=rM());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function iM(){return zo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ug}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function sM(){return zo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function rM(){return zo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${QS}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function oM(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===$a||p===ja)if(e.has(f)){let m=e.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let y=new ul(m.height);return y.fromEquirectangularTexture(s,f),e.set(f,y),f.addEventListener("dispose",c),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,m=p===$a||p===ja,y=p===Us||p===ir;if(m||y){let g=t.get(f),v=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==v)return n===null&&(n=new Du(s)),g=m?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let E=f.image;return m&&E&&E.height>0||y&&E&&l(E)?(n===null&&(n=new Du(s)),g=m?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function a(f,p){return p===$a?f.mapping=Us:p===ja&&(f.mapping=ir),f}function l(f){let p=0,m=6;for(let y=0;y<m;y++)f[y]!==void 0&&p++;return p===m}function c(f){let p=f.target;p.removeEventListener("dispose",c);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function aM(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&yi("WebGLRenderer: "+n+" extension not supported."),i}}}function lM(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(m=>delete i[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete i[m.id],o.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return i[y.id]!==void 0||(y.addEventListener("dispose",a),i[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(m){let y=m.attributes;for(let g in y)e.update(y[g],s.ARRAY_BUFFER)}function h(m){let y=m.index,g=m.attributes.position,v=0;if(g===void 0)return;let E=y!==null?y.count:g.count-1,C=g.count>=65535?yo:_o,w=new C(Math.ceil(E/3)*6,1),P=w.array;if(y!==null){let x=y.array;v=y.version;for(let T=0,q=0;T<E;T+=3){let U=x[T+0],z=x[T+1],ee=x[T+2];P[q++]=U,P[q++]=z,P[q++]=z,P[q++]=ee,P[q++]=ee,P[q++]=U}}else{v=g.version;for(let x=0,T=0;x<E;x+=3){let q=x+0,U=x+1,z=x+2;P[T++]=q,P[T++]=U,P[T++]=U,P[T++]=z,P[T++]=z,P[T++]=q}}w.version=v;let A=r.get(m);A&&e.remove(A),r.set(m,w)}function f(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&h(m)}else h(m);return r.get(m)}function p(){for(let m in i){let y=i[m].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function cM(s,e,t){let n;function i(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){s.drawElements(n,f,r,h*o),t.update(f,n,1)}function c(h,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,h*o,p),t.update(f,n,p))}function u(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,p);let y=0;for(let g=0;g<p;g++)y+=f[g];t.update(y,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function uM(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:ot("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function hM(s,e,t){let n=new WeakMap,i=new ht;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let q=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",q)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],C=0;p===!0&&(C=1),m===!0&&(C=2),y===!0&&(C=3);let w=a.attributes.position.count*C,P=1;w>e.maxTextureSize&&(P=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let A=new Float32Array(w*P*4*h),x=new Ma(A,w,P,h);x.type=Zn,x.needsUpdate=!0;let T=C*4;for(let U=0;U<h;U++){let z=g[U],ee=v[U],W=E[U],K=w*P*4*U;for(let X=0;X<z.count;X++){let N=X*T;p===!0&&(i.fromBufferAttribute(z,X),A[K+N+0]=i.x,A[K+N+1]=i.y,A[K+N+2]=i.z,A[K+N+3]=0),m===!0&&(i.fromBufferAttribute(ee,X),A[K+N+4]=i.x,A[K+N+5]=i.y,A[K+N+6]=i.z,A[K+N+7]=0),y===!0&&(i.fromBufferAttribute(W,X),A[K+N+8]=i.x,A[K+N+9]=i.y,A[K+N+10]=i.z,A[K+N+11]=W.itemSize===4?i.w:1)}}f={count:h,texture:x,size:new Ee(w,P)},n.set(a,f),a.addEventListener("dispose",q)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function fM(s,e,t,n,i){let r=new WeakMap;function o(c){let u=i.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var dM={[vf]:"LINEAR_TONE_MAPPING",[_f]:"REINHARD_TONE_MAPPING",[yf]:"CINEON_TONE_MAPPING",[Sf]:"ACES_FILMIC_TONE_MAPPING",[bf]:"AGX_TONE_MAPPING",[wf]:"NEUTRAL_TONE_MAPPING",[Mf]:"CUSTOM_TONE_MAPPING"};function pM(s,e,t,n,i,r){let o=new Rn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Ln;u.setAttribute("position",new _n([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new _n([0,2,0,0,2,0],2));let h=new Pc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new St(u,h),p=new Mi(-1,1,1,-1,0,1),m=null,y=null,g=!1,v,E=null,C=[],w=!1,P=performance.now();this.setSize=function(A,x){o.setSize(A,x),a!==null&&a.setSize(A,x),l!==null&&l.setSize(A,x);for(let T=0;T<C.length;T++){let q=C[T];q.setSize&&q.setSize(A,x)}},this.setEffects=function(A){C=A,w=C.length>0&&C[0].isRenderPass===!0;let x=o.width,T=o.height;C.length>0&&a===null&&(a=new Rn(x,T,{type:ui,depthBuffer:!1,stencilBuffer:!1}),l=new Rn(x,T,{type:ui,depthBuffer:!1,stencilBuffer:!1}));let q=i===!0&&C.some(U=>U.needsDepthTexture===!0);q!==(o.depthTexture!==null)&&(q===!0&&c===null&&(c=new Rs(x,T),r===!0&&(c.format=ss,c.type=Ir)),o.dispose(),o.depthTexture=q?c:null,o.resolveDepthBuffer=q,o.storeMultisampledDepthBuffer=q);for(let U=0;U<C.length;U++){let z=C[U];z.setSize&&z.setSize(x,T),q&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(A,x){if(g||A.toneMapping===is&&C.length===0)return!1;if(E=x,x!==null){let T=x.width,q=x.height;(o.width!==T||o.height!==q)&&this.setSize(T,q)}return w===!1&&A.setRenderTarget(o),v=A.toneMapping,A.toneMapping=is,!0},this.hasRenderPass=function(){return w},this.end=function(A){A.toneMapping=v,g=!0;let x=performance.now(),T=(x-P)/1e3;P=x;let q=o,U=a;for(let z=0;z<C.length;z++){let ee=C[z];ee.enabled!==!1&&(ee.render(A,U,q,T),ee.needsSwap!==!1&&(q=U,U=U===a?l:a))}if(m!==A.outputColorSpace||y!==A.toneMapping){m=A.outputColorSpace,y=A.toneMapping,h.defines={},Pt.getTransfer(m)===Kt&&(h.defines.SRGB_TRANSFER="");let z=dM[y];z&&(h.defines[z]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=q.texture,A.setRenderTarget(E),A.render(f,p),E=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Og=new rn,Bg=new Rs(1,1),kg=new Ia(1),zg=new Ma,Gg=new Sc,Vg=new Ca,gg=[],xg=[],vg=new Float32Array(16),_g=new Float32Array(9),yg=new Float32Array(4);function Go(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=gg[i];if(r===void 0&&(r=new Float32Array(i),gg[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Dn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Un(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Fu(s,e){let t=xg[e];t===void 0&&(t=new Int32Array(e),xg[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function mM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function gM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;s.uniform2fv(this.addr,e),Un(t,e)}}function xM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dn(t,e))return;s.uniform3fv(this.addr,e),Un(t,e)}}function vM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;s.uniform4fv(this.addr,e),Un(t,e)}}function _M(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Un(t,e)}else{if(Dn(t,n))return;yg.set(n),s.uniformMatrix2fv(this.addr,!1,yg),Un(t,n)}}function yM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Un(t,e)}else{if(Dn(t,n))return;_g.set(n),s.uniformMatrix3fv(this.addr,!1,_g),Un(t,n)}}function SM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Un(t,e)}else{if(Dn(t,n))return;vg.set(n),s.uniformMatrix4fv(this.addr,!1,vg),Un(t,n)}}function MM(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function bM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;s.uniform2iv(this.addr,e),Un(t,e)}}function wM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dn(t,e))return;s.uniform3iv(this.addr,e),Un(t,e)}}function TM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;s.uniform4iv(this.addr,e),Un(t,e)}}function AM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function EM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;s.uniform2uiv(this.addr,e),Un(t,e)}}function RM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dn(t,e))return;s.uniform3uiv(this.addr,e),Un(t,e)}}function CM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;s.uniform4uiv(this.addr,e),Un(t,e)}}function Ou(s){return s.version===0&&(s.compareFunction=Uf,s.needsUpdate=!0),s}function IM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Ou(Bg):r=Og,t.setTexture2D(e||r,i)}function PM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Gg,i)}function LM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Ou(kg):r=Vg,t.setTextureCube(e||r,i)}function NM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||zg,i)}function DM(s){switch(s){case 5126:return mM;case 35664:return gM;case 35665:return xM;case 35666:return vM;case 35674:return _M;case 35675:return yM;case 35676:return SM;case 5124:case 35670:return MM;case 35667:case 35671:return bM;case 35668:case 35672:return wM;case 35669:case 35673:return TM;case 5125:return AM;case 36294:return EM;case 36295:return RM;case 36296:return CM;case 35678:case 36198:case 36298:case 36306:case 35682:return IM;case 35679:case 36299:case 36307:return PM;case 35680:case 36300:case 36308:case 36293:return LM;case 36289:case 36303:case 36311:case 36292:return NM}}function UM(s,e){s.uniform1fv(this.addr,e)}function FM(s,e){let t=Go(e,this.size,2);s.uniform2fv(this.addr,t)}function OM(s,e){let t=Go(e,this.size,3);s.uniform3fv(this.addr,t)}function BM(s,e){let t=Go(e,this.size,4);s.uniform4fv(this.addr,t)}function kM(s,e){let t=Go(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function zM(s,e){let t=Go(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function GM(s,e){let t=Go(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function VM(s,e){s.uniform1iv(this.addr,e)}function HM(s,e){s.uniform2iv(this.addr,e)}function WM(s,e){s.uniform3iv(this.addr,e)}function XM(s,e){s.uniform4iv(this.addr,e)}function qM(s,e){s.uniform1uiv(this.addr,e)}function YM(s,e){s.uniform2uiv(this.addr,e)}function KM(s,e){s.uniform3uiv(this.addr,e)}function ZM(s,e){s.uniform4uiv(this.addr,e)}function JM(s,e,t){let n=this.cache,i=e.length,r=Fu(t,i);Dn(n,r)||(s.uniform1iv(this.addr,r),Un(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Ou(Bg):o=Og;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function $M(s,e,t){let n=this.cache,i=e.length,r=Fu(t,i);Dn(n,r)||(s.uniform1iv(this.addr,r),Un(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Gg,r[o])}function jM(s,e,t){let n=this.cache,i=e.length,r=Fu(t,i);Dn(n,r)||(s.uniform1iv(this.addr,r),Un(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Ou(kg):o=Vg;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function QM(s,e,t){let n=this.cache,i=e.length,r=Fu(t,i);Dn(n,r)||(s.uniform1iv(this.addr,r),Un(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||zg,r[o])}function eb(s){switch(s){case 5126:return UM;case 35664:return FM;case 35665:return OM;case 35666:return BM;case 35674:return kM;case 35675:return zM;case 35676:return GM;case 5124:case 35670:return VM;case 35667:case 35671:return HM;case 35668:case 35672:return WM;case 35669:case 35673:return XM;case 5125:return qM;case 36294:return YM;case 36295:return KM;case 36296:return ZM;case 35678:case 36198:case 36298:case 36306:case 35682:return JM;case 35679:case 36299:case 36307:return $M;case 35680:case 36300:case 36308:case 36293:return jM;case 36289:case 36303:case 36311:case 36292:return QM}}var Zf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=DM(t.type)}},Jf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=eb(t.type)}},$f=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},qf=/(\w+)(\])?(\[|\.)?/g;function Sg(s,e){s.seq.push(e),s.map[e.id]=e}function tb(s,e,t){let n=s.name,i=n.length;for(qf.lastIndex=0;;){let r=qf.exec(n),o=qf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Sg(t,c===void 0?new Zf(a,s,e):new Jf(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new $f(a),Sg(t,h)),t=h}}}var ko=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);tb(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Mg(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var nb=37297,ib=0;function sb(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var bg=new gt;function rb(s){Pt._getMatrix(bg,Pt.workingColorSpace,s);let e=`mat3( ${bg.elements.map(t=>t.toFixed(4))} )`;switch(Pt.getTransfer(s)){case ya:return[e,"LinearTransferOETF"];case Kt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function wg(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+sb(s.getShaderSource(e),a)}else return r}function ob(s,e){let t=rb(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ab={[vf]:"Linear",[_f]:"Reinhard",[yf]:"Cineon",[Sf]:"ACESFilmic",[bf]:"AgX",[wf]:"Neutral",[Mf]:"Custom"};function lb(s,e){let t=ab[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Pu=new D;function cb(){Pt.getLuminanceCoefficients(Pu);let s=Pu.x.toFixed(4),e=Pu.y.toFixed(4),t=Pu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ub(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cl).join(`
`)}function hb(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function fb(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function cl(s){return s!==""}function Tg(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ag(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var db=/^[ \t]*#include +<([\w\d./]+)>/gm;function jf(s){return s.replace(db,pb)}function pb(s,e){let t=Tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jf(t)}var mb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eg(s){return s.replace(mb,gb)}function gb(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Rg(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var xb={[Ja]:"SHADOWMAP_TYPE_PCF",[No]:"SHADOWMAP_TYPE_VSM"};function vb(s){return xb[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _b={[ir]:"ENVMAP_MODE_REFRACTION"};function yb(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":_b[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Sb={[xf]:"ENVMAP_BLENDING_MULTIPLY",[Vm]:"ENVMAP_BLENDING_MIX",[Hm]:"ENVMAP_BLENDING_ADD"};function Mb(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Sb[s.combine]||"ENVMAP_BLENDING_NONE"}function bb(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=vb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=yb(t),h=Mb(t),f=ub(t),p=hb(r),m=i.createProgram(),y,g,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(cl).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(cl).join(`
`),g.length>0&&(g+=`
`)):(y=[Rg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cl).join(`
`),g=[Rg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==is?"#define TONE_MAPPING":"",t.toneMapping!==is?Tt.tonemapping_pars_fragment:"",t.toneMapping!==is?lb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,ob("linearToOutputTexel",t.outputColorSpace),cb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(cl).join(`
`)),o=jf(o),o=Tg(o,t),o=Ag(o,t),a=jf(a),a=Tg(a,t),a=Ag(a,t),o=Eg(o),a=Eg(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===Of?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Of?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let E=v+y+o,C=v+g+a,w=Mg(i,i.VERTEX_SHADER,E),P=Mg(i,i.FRAGMENT_SHADER,C);i.attachShader(m,w),i.attachShader(m,P),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function A(U){if(s.debug.checkShaderErrors){let z=i.getProgramInfoLog(m)||"",ee=i.getShaderInfoLog(w)||"",W=i.getShaderInfoLog(P)||"",K=z.trim(),X=ee.trim(),N=W.trim(),F=!0,V=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,w,P);else{let k=wg(i,w,"vertex"),se=wg(i,P,"fragment");ot("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+K+`
`+k+`
`+se)}else K!==""?je("WebGLProgram: Program Info Log:",K):(X===""||N==="")&&(V=!1);V&&(U.diagnostics={runnable:F,programLog:K,vertexShader:{log:X,prefix:y},fragmentShader:{log:N,prefix:g}})}i.deleteShader(w),i.deleteShader(P),x=new ko(i,m),T=fb(i,m)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let q=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return q===!1&&(q=i.getProgramParameter(m,nb)),q},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ib++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=P,this}var wb=0,Qf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ed(e),t.set(e,n)),n}},ed=class{constructor(e){this.id=wb++,this.code=e,this.usedTimes=0}};function Tb(s){return s===sr||s===sl||s===rl}function Ab(s,e,t,n,i,r){let o=new xo,a=new Qf,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,T,q,U,z,ee){let W=U.fog,K=z.geometry,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?U.environment:null,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,F=e.get(x.envMap||X,N),V=f[x.type],k=n.precision;x.precision!==null&&(k=n.getMaxPrecision(x.precision),k!==x.precision&&je("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));let se=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,oe=se!==void 0?se.length:0,he=0;K.morphAttributes.position!==void 0&&(he=1),K.morphAttributes.normal!==void 0&&(he=2),K.morphAttributes.color!==void 0&&(he=3);let ge,Y,ae,ye;if(V){let Be=os[V];ge=Be.vertexShader,Y=Be.fragmentShader}else{ge=x.vertexShader,Y=x.fragmentShader;let Be=a.getVertexShaderStage(x),xt=a.getFragmentShaderStage(x);a.update(x,Be,xt),ae=Be.id,ye=xt.id}let Ae=s.getRenderTarget(),_e=s.state.buffers.depth.getReversed(),ze=z.isInstancedMesh===!0,Et=z.isBatchedMesh===!0,De=!!x.map,We=!!x.matcap,_t=!!F,Q=_t&&F.isPMREMTexture===!0,re=!!x.aoMap,ve=!!x.lightMap,me=!!x.bumpMap&&x.wireframe===!1,xe=!!x.normalMap,Ke=!!x.displacementMap,He=!!x.emissiveMap,at=!!x.metalnessMap,lt=!!x.roughnessMap,kt=x.anisotropy>0,H=x.clearcoat>0,xn=x.diffuseRoughness>0,Mt=x.dispersion>0,Ut=x.retroreflectivity>0,Re=x.iridescence>0,Nt=x.sheen>0,it=x.transmission>0,ct=kt&&!!x.anisotropyMap,L=H&&!!x.clearcoatMap,M=H&&!!x.clearcoatNormalMap,Z=H&&!!x.clearcoatRoughnessMap,Se=xn&&!!x.diffuseRoughnessMap,pe=Re&&!!x.iridescenceMap,we=Re&&!!x.iridescenceThicknessMap,Pe=Nt&&!!x.sheenColorMap,ue=Nt&&!!x.sheenRoughnessMap,ce=!!x.specularMap,Le=!!x.specularColorMap,Xe=!!x.specularIntensityMap,O=it&&!!x.transmissionMap,le=it&&!!x.thicknessMap,Me=!!x.gradientMap,Te=!!x.alphaMap,Fe=x.alphaTest>0,ke=!!x.alphaHash,nt=!!x.extensions,de=is;x.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(de=s.toneMapping);let ut=Q?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ye={shaderID:V,shaderType:x.type,shaderName:x.name,vertexShader:ge,fragmentShader:Y,defines:x.defines,customVertexShaderID:ae,customFragmentShaderID:ye,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:Et,batchingColor:Et&&z._colorsTexture!==null,instancing:ze,instancingColor:ze&&z.instanceColor!==null,instancingMorph:ze&&z.morphTexture!==null,outputColorSpace:Ae===null?s.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:Pt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:De,matcap:We,envMap:_t,envMapMode:_t&&F.mapping,envMapPMREM:Q,envMapMaxLod:Q?ut.length-1:null,envMapSize:Q?ut[0].width:null,aoMap:re,lightMap:ve,bumpMap:me,normalMap:xe,displacementMap:Ke,emissiveMap:He,normalMapObjectSpace:xe&&x.normalMapType===Ym,normalMapTangentSpace:xe&&x.normalMapType===Eu,packedNormalMap:xe&&x.normalMapType===Eu&&Tb(x.normalMap.format),metalnessMap:at,roughnessMap:lt,anisotropy:kt,anisotropyMap:ct,clearcoat:H,clearcoatMap:L,clearcoatNormalMap:M,clearcoatRoughnessMap:Z,diffuseRoughness:xn,diffuseRoughnessMap:Se,dispersion:Mt,retroreflection:Ut,iridescence:Re,iridescenceMap:pe,iridescenceThicknessMap:we,sheen:Nt,sheenColorMap:Pe,sheenRoughnessMap:ue,specularMap:ce,specularColorMap:Le,specularIntensityMap:Xe,transmission:it,transmissionMap:O,thicknessMap:le,gradientMap:Me,opaque:x.transparent===!1&&x.blending===Do&&x.alphaToCoverage===!1,alphaMap:Te,alphaTest:Fe,alphaHash:ke,combine:x.combine,mapUv:De&&p(x.map.channel),aoMapUv:re&&p(x.aoMap.channel),lightMapUv:ve&&p(x.lightMap.channel),bumpMapUv:me&&p(x.bumpMap.channel),normalMapUv:xe&&p(x.normalMap.channel),displacementMapUv:Ke&&p(x.displacementMap.channel),emissiveMapUv:He&&p(x.emissiveMap.channel),metalnessMapUv:at&&p(x.metalnessMap.channel),roughnessMapUv:lt&&p(x.roughnessMap.channel),anisotropyMapUv:ct&&p(x.anisotropyMap.channel),clearcoatMapUv:L&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:ue&&p(x.sheenRoughnessMap.channel),specularMapUv:ce&&p(x.specularMap.channel),specularColorMapUv:Le&&p(x.specularColorMap.channel),specularIntensityMapUv:Xe&&p(x.specularIntensityMap.channel),transmissionMapUv:O&&p(x.transmissionMap.channel),thicknessMapUv:le&&p(x.thicknessMap.channel),alphaMapUv:Te&&p(x.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(xe||kt),vertexNormals:!!K.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!K.attributes.uv&&(De||Te),fog:!!W,useFog:x.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||K.attributes.normal===void 0&&xe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:_e,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:K.attributes.position!==void 0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:he,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:ee.filter(Be=>Be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&q.length>0,shadowMapType:s.shadowMap.type,toneMapping:de,decodeVideoTexture:De&&x.map.isVideoTexture===!0&&Pt.getTransfer(x.map.colorSpace)===Kt,decodeVideoTextureEmissive:He&&x.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(x.emissiveMap.colorSpace)===Kt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===mn,flipSided:x.side===Kn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:nt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&x.extensions.multiDraw===!0||Et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function y(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let q in x.defines)T.push(q),T.push(x.defines[q]);return x.isRawShaderMaterial===!1&&(g(T,x),v(T,x)),T.push(x.customProgramCacheKey),T.join()}function g(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function v(x,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function E(x){let T=f[x.type],q;if(T){let U=os[T];q=cg.clone(U.uniforms)}else q=x.uniforms;return q}function C(x,T){let q=u.get(T);return q!==void 0?++q.usedTimes:(q=new bb(s,T,x,i),c.push(q),u.set(T,q)),q}function w(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function P(x){a.remove(x)}function A(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:E,acquireProgram:C,releaseProgram:w,releaseShaderCache:P,programs:c,dispose:A}}function Eb(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Rb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Cg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Ig(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,m,y,g,v){let E=s[e];return E===void 0?(E={id:f.id,object:f,geometry:p,material:m,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:g,group:v},s[e]=E):(E.id=f.id,E.object=f,E.geometry=p,E.material=m,E.materialVariant=o(f),E.groupOrder=y,E.renderOrder=f.renderOrder,E.z=g,E.group=v),e++,E}function l(f,p,m,y,g,v,E){E.reversedDepth===!0&&(g=-g);let C=a(f,p,m,y,g,v);m.transmission>0?n.push(C):m.transparent===!0?i.push(C):t.push(C)}function c(f,p,m,y,g,v){let E=a(f,p,m,y,g,v);m.transmission>0?n.unshift(E):m.transparent===!0?i.unshift(E):t.unshift(E)}function u(f,p){t.length>1&&t.sort(f||Rb),n.length>1&&n.sort(p||Cg),i.length>1&&i.sort(p||Cg)}function h(){for(let f=e,p=s.length;f<p;f++){let m=s[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:h,sort:u}}function Cb(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Ig,s.set(n,[o])):i>=r.length?(o=new Ig,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Ib(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Ce};break;case"SpotLight":t={position:new D,direction:new D,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new D,halfWidth:new D,halfHeight:new D};break}return s[e.id]=t,t}}}function Pb(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Lb=0;function Nb(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Db(s){let e=new Ib,t=Pb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new D,r=new Qe,o=new Qe;function a(c){let u=0,h=0,f=0,p=0,m=0,y=0,g=0,v=0,E=0,C=0,w=0,P=0,A=0,x=0,T=0,q=0;c.sort(Nb);for(let z=0,ee=c.length;z<ee;z++){let W=c[z],K=W.color,X=W.intensity,N=W.distance,F=null;if(W.shadow&&W.shadow.map&&(W.shadow.map.texture.format===sr?F=W.shadow.map.texture:F=W.shadow.map.depthTexture||W.shadow.map.texture),W.isAmbientLight)u+=K.r*X,h+=K.g*X,f+=K.b*X;else if(W.isSunLight){let V=e.get(W);if(V.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let k=W.shadow,se=t.get(W);se.shadowIntensity=k.intensity,se.shadowBias=k.bias,se.shadowNormalBias=k.normalBias,se.shadowRadius=k.radius,se.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[m]=se,n.sunShadowMap[m]=F;let oe=k.getViewportCount();for(let he=0;he<oe;he++)n.sunShadowMatrix[y+he]=k.getMatrix(he),n.sunShadowCascade[y+he]=k._cascadeData[he];y+=oe,m++}n.sun[p]=V,p++}else if(W.isDirectionalLight){let V=e.get(W);if(V.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let k=W.shadow,se=t.get(W);se.shadowIntensity=k.intensity,se.shadowBias=k.bias,se.shadowNormalBias=k.normalBias,se.shadowRadius=k.radius,se.shadowMapSize=k.mapSize,n.directionalShadow[g]=se,n.directionalShadowMap[g]=F,n.directionalShadowMatrix[g]=W.shadow.matrix,P++}n.directional[g]=V,g++}else if(W.isSpotLight){let V=e.get(W);V.position.setFromMatrixPosition(W.matrixWorld),V.color.copy(K).multiplyScalar(X),V.distance=N,V.coneCos=Math.cos(W.angle),V.penumbraCos=Math.cos(W.angle*(1-W.penumbra)),V.decay=W.decay,n.spot[E]=V;let k=W.shadow;if(W.map&&(n.spotLightMap[T]=W.map,T++,k.updateMatrices(W),W.castShadow&&q++),n.spotLightMatrix[E]=k.matrix,W.castShadow){let se=t.get(W);se.shadowIntensity=k.intensity,se.shadowBias=k.bias,se.shadowNormalBias=k.normalBias,se.shadowRadius=k.radius,se.shadowMapSize=k.mapSize,n.spotShadow[E]=se,n.spotShadowMap[E]=F,x++}E++}else if(W.isRectAreaLight){let V=e.get(W);V.color.copy(K).multiplyScalar(X),V.halfWidth.set(W.width*.5,0,0),V.halfHeight.set(0,W.height*.5,0),n.rectArea[C]=V,C++}else if(W.isPointLight){let V=e.get(W);if(V.color.copy(W.color).multiplyScalar(W.intensity),V.distance=W.distance,V.decay=W.decay,W.castShadow){let k=W.shadow,se=t.get(W);se.shadowIntensity=k.intensity,se.shadowBias=k.bias,se.shadowNormalBias=k.normalBias,se.shadowRadius=k.radius,se.shadowMapSize=k.mapSize,se.shadowCameraNear=k.camera.near,se.shadowCameraFar=k.camera.far,n.pointShadow[v]=se,n.pointShadowMap[v]=F,n.pointShadowMatrix[v]=W.shadow.matrix,A++}n.point[v]=V,v++}else if(W.isHemisphereLight){let V=e.get(W);V.skyColor.copy(W.color).multiplyScalar(X),V.groundColor.copy(W.groundColor).multiplyScalar(X),n.hemi[w]=V,w++}}C>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let U=n.hash;(U.sunLength!==p||U.directionalLength!==g||U.pointLength!==v||U.spotLength!==E||U.rectAreaLength!==C||U.hemiLength!==w||U.numSunShadows!==m||U.numDirectionalShadows!==P||U.numPointShadows!==A||U.numSpotShadows!==x||U.numSpotMaps!==T)&&(n.sun.length=p,n.directional.length=g,n.spot.length=E,n.rectArea.length=C,n.point.length=v,n.hemi.length=w,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+T-q,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=q,U.sunLength=p,U.directionalLength=g,U.pointLength=v,U.spotLength=E,U.rectAreaLength=C,U.hemiLength=w,U.numSunShadows=m,U.numDirectionalShadows=P,U.numPointShadows=A,U.numSpotShadows=x,U.numSpotMaps=T,n.version=Lb++)}function l(c,u){let h=0,f=0,p=0,m=0,y=0,g=0,v=u.matrixWorldInverse;for(let E=0,C=c.length;E<C;E++){let w=c[E];if(w.isSunLight){let P=n.sun[h];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(v),h++}else if(w.isDirectionalLight){let P=n.directional[f];P.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(i),P.direction.transformDirection(v),f++}else if(w.isSpotLight){let P=n.spot[m];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(v),P.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(i),P.direction.transformDirection(v),m++}else if(w.isRectAreaLight){let P=n.rectArea[y];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(v),o.identity(),r.copy(w.matrixWorld),r.premultiply(v),o.extractRotation(r),P.halfWidth.set(w.width*.5,0,0),P.halfHeight.set(0,w.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),y++}else if(w.isPointLight){let P=n.point[p];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(v),p++}else if(w.isHemisphereLight){let P=n.hemi[g];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(v),g++}}}return{setup:a,setupView:l,state:n}}function Pg(s){let e=new Db(s),t=[],n=[],i=[];function r(h){u.camera=h,t.length=0,n.length=0,i.length=0}function o(h){h.isLightProbeGrid?i.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),i.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Ub(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Pg(s),e.set(i,[a])):r>=o.length?(a=new Pg(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Fb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ob=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Bb=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],kb=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Lg=new Qe,ll=new D,Yf=new D;function zb(s,e,t){let n=new er,i=new Ee,r=new Ee,o=new ht,a=new Lc,l=new Nc,c={},u=t.maxTextureSize,h={[ns]:Kn,[Kn]:ns,[mn]:mn},f=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:Fb,fragmentShader:Ob}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ln;m.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new St(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ja;let v=this.type;this.render=function(A,x,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===Am&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ja);let q=s.getRenderTarget(),U=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),ee=s.state;ee.setBlending(Ds),ee.buffers.depth.getReversed()===!0?ee.buffers.color.setClear(0,0,0,0):ee.buffers.color.setClear(1,1,1,1),ee.buffers.depth.setTest(!0),ee.setScissorTest(!1);let W=v!==this.type;W&&x.traverse(function(K){K.material&&(Array.isArray(K.material)?K.material.forEach(X=>X.needsUpdate=!0):K.material.needsUpdate=!0)});for(let K=0,X=A.length;K<X;K++){let N=A[K],F=N.shadow;if(F===void 0){je("WebGLShadowMap:",N,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);let V=F.getFrameExtents();i.multiply(V),r.copy(F.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/V.x),i.x=r.x*V.x,F.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/V.y),i.y=r.y*V.y,F.mapSize.y=r.y));let k=s.state.buffers.depth.getReversed();if(F.camera._reversedDepth=k,F.map===null||W===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===No){if(N.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Rn(i.x,i.y,{format:sr,type:ui,minFilter:Zt,magFilter:Zt,generateMipmaps:!1}),F.map.texture.name=N.name+".shadowMap",F.map.depthTexture=new Rs(i.x,i.y,Zn),F.map.depthTexture.name=N.name+".shadowMapDepth",F.map.depthTexture.format=$i,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=$t,F.map.depthTexture.magFilter=$t}else N.isPointLight?(F.map=new ul(i.x),F.map.depthTexture=new Ia(i.x,Bi)):(F.map=new Rn(i.x,i.y),F.map.depthTexture=new Rs(i.x,i.y,Bi)),F.map.depthTexture.name=N.name+".shadowMap",F.map.depthTexture.format=$i,this.type===Ja?(F.map.depthTexture.compareFunction=k?Df:Nf,F.map.depthTexture.minFilter=Zt,F.map.depthTexture.magFilter=Zt):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=$t,F.map.depthTexture.magFilter=$t);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==i.x||F.map.height!==i.y)&&F.map.setSize(i.x,i.y);let se=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();N.isPointLight!==!0&&F.updateMatrices(N,T);let oe=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:T.layers;for(let he=0;he<se;he++){let ge=F.getCamera(he);if(N.isPointLight){let Y=F.camera,ae=F.matrix,ye=N.distance||Y.far;ye!==Y.far&&(Y.far=ye,Y.updateProjectionMatrix()),ll.setFromMatrixPosition(N.matrixWorld),Y.position.copy(ll),Yf.copy(Y.position),Yf.add(Bb[he]),Y.up.copy(kb[he]),Y.lookAt(Yf),Y.updateMatrixWorld(),ae.makeTranslation(-ll.x,-ll.y,-ll.z),Lg.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Lg,Y.coordinateSystem,Y.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)s.setRenderTarget(F.map,he),s.clear();else{he===0&&(s.setRenderTarget(F.map),s.clear());let Y=F.getViewport(he);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),ee.viewport(o)}n=F.getFrustum(he),w(x,T,ge,N,oe,this.type)}F.isPointLightShadow!==!0&&this.type===No&&E(F,T),F.needsUpdate=!1}v=this.type,g.needsUpdate=!1,s.setRenderTarget(q,U,z)};function E(A,x){let T=e.update(y);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new Rn(i.x,i.y,{format:sr,type:ui}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(x,null,T,f,y,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(x,null,T,p,y,null)}function C(A,x,T,q){let U=null,z=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(z!==void 0)U=z;else if(U=T.isPointLight===!0?l:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let ee=U.uuid,W=x.uuid,K=c[ee];K===void 0&&(K={},c[ee]=K);let X=K[W];X===void 0&&(X=U.clone(),K[W]=X,x.addEventListener("dispose",P)),U=X}if(U.visible=x.visible,U.wireframe=x.wireframe,q===No?U.side=x.shadowSide!==null?x.shadowSide:x.side:U.side=x.shadowSide!==null?x.shadowSide:h[x.side],U.alphaMap=x.alphaMap,U.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,U.map=x.map,U.clipShadows=x.clipShadows,U.clippingPlanes=x.clippingPlanes,U.clipIntersection=x.clipIntersection,U.displacementMap=x.displacementMap,U.displacementScale=x.displacementScale,U.displacementBias=x.displacementBias,U.wireframeLinewidth=x.wireframeLinewidth,U.linewidth=x.linewidth,T.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let ee=s.properties.get(U);ee.light=T}return U}function w(A,x,T,q,U,z){if(A.visible===!1)return;if(A.layers.test(U)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&z===No)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let K=e.update(A),X=A.material;if(Array.isArray(X)){let N=K.groups;for(let F=0,V=N.length;F<V;F++){let k=N[F],se=X[k.materialIndex];if(se&&se.visible){let oe=C(A,se,q,z);A.onBeforeShadow(s,A,x,T,K,oe,k),s.renderBufferDirect(T,null,K,oe,A,k),A.onAfterShadow(s,A,x,T,K,oe,k)}}}else if(X.visible){let N=C(A,X,q,z);A.onBeforeShadow(s,A,x,T,K,N,null),s.renderBufferDirect(T,null,K,N,A,null),A.onAfterShadow(s,A,x,T,K,N,null)}}let W=A.children;for(let K=0,X=W.length;K<X;K++)w(W[K],x,T,q,U,z)}function P(A){A.target.removeEventListener("dispose",P);for(let T in c){let q=c[T],U=A.target.uuid;U in q&&(q[U].dispose(),delete q[U])}}}function Gb(s,e){function t(){let O=!1,le=new ht,Me=null,Te=new ht(0,0,0,0);return{setMask:function(Fe){Me!==Fe&&!O&&(s.colorMask(Fe,Fe,Fe,Fe),Me=Fe)},setLocked:function(Fe){O=Fe},setClear:function(Fe,ke,nt,de,ut){ut===!0&&(Fe*=de,ke*=de,nt*=de),le.set(Fe,ke,nt,de),Te.equals(le)===!1&&(s.clearColor(Fe,ke,nt,de),Te.copy(le))},reset:function(){O=!1,Me=null,Te.set(-1,0,0,0)}}}function n(){let O=!1,le=!1,Me=null,Te=null,Fe=null;return{setReversed:function(ke){if(le!==ke){let nt=e.get("EXT_clip_control");ke?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT),le=ke;let de=Fe;Fe=null,this.setClear(de)}},getReversed:function(){return le},setTest:function(ke){ke?_e(s.DEPTH_TEST):ze(s.DEPTH_TEST)},setMask:function(ke){Me!==ke&&!O&&(s.depthMask(ke),Me=ke)},setFunc:function(ke){if(le&&(ke=ig[ke]),Te!==ke){switch(ke){case fc:s.depthFunc(s.NEVER);break;case dc:s.depthFunc(s.ALWAYS);break;case pc:s.depthFunc(s.LESS);break;case uo:s.depthFunc(s.LEQUAL);break;case mc:s.depthFunc(s.EQUAL);break;case gc:s.depthFunc(s.GEQUAL);break;case xc:s.depthFunc(s.GREATER);break;case vc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Te=ke}},setLocked:function(ke){O=ke},setClear:function(ke){Fe!==ke&&(Fe=ke,le&&(ke=1-ke),s.clearDepth(ke))},reset:function(){O=!1,Me=null,Te=null,Fe=null,le=!1}}}function i(){let O=!1,le=null,Me=null,Te=null,Fe=null,ke=null,nt=null,de=null,ut=null;return{setTest:function(Ye){O||(Ye?_e(s.STENCIL_TEST):ze(s.STENCIL_TEST))},setMask:function(Ye){le!==Ye&&!O&&(s.stencilMask(Ye),le=Ye)},setFunc:function(Ye,Be,xt){(Me!==Ye||Te!==Be||Fe!==xt)&&(s.stencilFunc(Ye,Be,xt),Me=Ye,Te=Be,Fe=xt)},setOp:function(Ye,Be,xt){(ke!==Ye||nt!==Be||de!==xt)&&(s.stencilOp(Ye,Be,xt),ke=Ye,nt=Be,de=xt)},setLocked:function(Ye){O=Ye},setClear:function(Ye){ut!==Ye&&(s.clearStencil(Ye),ut=Ye)},reset:function(){O=!1,le=null,Me=null,Te=null,Fe=null,ke=null,nt=null,de=null,ut=null}}}let r=new t,o=new n,a=new i,l={},c=new WeakMap,u={},h={},f={},p=new WeakMap,m=[],y=null,g=!1,v=null,E=null,C=null,w=null,P=null,A=null,x=null,T=new Ce(0,0,0),q=0,U=!1,z=null,ee=null,W=null,K=null,X=null,N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,V=0,k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=V>=1):k.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=V>=2);let se=null,oe={},he=s.getParameter(s.SCISSOR_BOX),ge=s.getParameter(s.VIEWPORT),Y=new ht().fromArray(he),ae=new ht().fromArray(ge);function ye(O,le,Me,Te){let Fe=new Uint8Array(4),ke=s.createTexture();s.bindTexture(O,ke),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let nt=0;nt<Me;nt++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(le,0,s.RGBA,1,1,Te,0,s.RGBA,s.UNSIGNED_BYTE,Fe):s.texImage2D(le+nt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Fe);return ke}let Ae={};Ae[s.TEXTURE_2D]=ye(s.TEXTURE_2D,s.TEXTURE_2D,1),Ae[s.TEXTURE_CUBE_MAP]=ye(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[s.TEXTURE_2D_ARRAY]=ye(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ae[s.TEXTURE_3D]=ye(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_e(s.DEPTH_TEST),o.setFunc(uo),xe(!1),Ke(hf),_e(s.CULL_FACE),ve(Ds);function _e(O){u[O]!==!0&&(s.enable(O),u[O]=!0)}function ze(O){u[O]!==!1&&(s.disable(O),u[O]=!1)}function Et(O,le){return O===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===le&&f[s.READ_FRAMEBUFFER]===le?!1:(s.bindFramebuffer(s.FRAMEBUFFER,le),f[s.DRAW_FRAMEBUFFER]=le,f[s.READ_FRAMEBUFFER]=le,!0):f[O]===le?!1:(s.bindFramebuffer(O,le),f[O]=le,!0)}function De(O){return O===s.FRAMEBUFFER&&(O=s.DRAW_FRAMEBUFFER),f[O]||null}function We(O,le){let Me=m,Te=!1;if(O){Me=p.get(le),Me===void 0&&(Me=[],p.set(le,Me));let Fe=O.textures;if(Me.length!==Fe.length||Me[0]!==s.COLOR_ATTACHMENT0){for(let ke=0,nt=Fe.length;ke<nt;ke++)Me[ke]=s.COLOR_ATTACHMENT0+ke;Me.length=Fe.length,Te=!0}}else Me[0]!==s.BACK&&(Me[0]=s.BACK,Te=!0);Te&&s.drawBuffers(Me)}function _t(O){return y!==O?(s.useProgram(O),y=O,!0):!1}let Q={[Cr]:s.FUNC_ADD,[Em]:s.FUNC_SUBTRACT,[Rm]:s.FUNC_REVERSE_SUBTRACT};Q[Cm]=s.MIN,Q[Im]=s.MAX;let re={[Vc]:s.ZERO,[Oi]:s.ONE,[Pm]:s.SRC_COLOR,[mf]:s.SRC_ALPHA,[Om]:s.SRC_ALPHA_SATURATE,[Um]:s.DST_COLOR,[Nm]:s.DST_ALPHA,[Lm]:s.ONE_MINUS_SRC_COLOR,[gf]:s.ONE_MINUS_SRC_ALPHA,[Fm]:s.ONE_MINUS_DST_COLOR,[Dm]:s.ONE_MINUS_DST_ALPHA,[Bm]:s.CONSTANT_COLOR,[km]:s.ONE_MINUS_CONSTANT_COLOR,[zm]:s.CONSTANT_ALPHA,[Gm]:s.ONE_MINUS_CONSTANT_ALPHA};function ve(O,le,Me,Te,Fe,ke,nt,de,ut,Ye){if(O===Ds){g===!0&&(ze(s.BLEND),g=!1);return}if(g===!1&&(_e(s.BLEND),g=!0),O!==Uo){if(O!==v||Ye!==U){if((E!==Cr||P!==Cr)&&(s.blendEquation(s.FUNC_ADD),E=Cr,P=Cr),Ye)switch(O){case Do:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ff:s.blendFunc(s.ONE,s.ONE);break;case df:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case pf:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ot("WebGLState: Invalid blending: ",O);break}else switch(O){case Do:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ff:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case df:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pf:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",O);break}C=null,w=null,A=null,x=null,T.set(0,0,0),q=0,v=O,U=Ye}return}Fe=Fe||le,ke=ke||Me,nt=nt||Te,(le!==E||Fe!==P)&&(s.blendEquationSeparate(Q[le],Q[Fe]),E=le,P=Fe),(Me!==C||Te!==w||ke!==A||nt!==x)&&(s.blendFuncSeparate(re[Me],re[Te],re[ke],re[nt]),C=Me,w=Te,A=ke,x=nt),(de.equals(T)===!1||ut!==q)&&(s.blendColor(de.r,de.g,de.b,ut),T.copy(de),q=ut),v=O,U=!1}function me(O,le){O.side===mn?ze(s.CULL_FACE):_e(s.CULL_FACE);let Me=O.side===Kn;le&&(Me=!Me),xe(Me),O.blending===Do&&O.transparent===!1?ve(Ds):ve(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Te=O.stencilWrite;a.setTest(Te),Te&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),at(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?_e(s.SAMPLE_ALPHA_TO_COVERAGE):ze(s.SAMPLE_ALPHA_TO_COVERAGE)}function xe(O){z!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),z=O)}function Ke(O){O!==wm?(_e(s.CULL_FACE),O!==ee&&(O===hf?s.cullFace(s.BACK):O===Tm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ze(s.CULL_FACE),ee=O}function He(O){O!==W&&(F&&s.lineWidth(O),W=O)}function at(O,le,Me){O?(_e(s.POLYGON_OFFSET_FILL),(K!==le||X!==Me)&&(K=le,X=Me,o.getReversed()&&(le=-le,Me=-Me),s.polygonOffset(le,Me))):ze(s.POLYGON_OFFSET_FILL)}function lt(O){O?_e(s.SCISSOR_TEST):ze(s.SCISSOR_TEST)}function kt(O){O===void 0&&(O=s.TEXTURE0+N-1),se!==O&&(s.activeTexture(O),se=O)}function H(O,le,Me){Me===void 0&&(se===null?Me=s.TEXTURE0+N-1:Me=se);let Te=oe[Me];Te===void 0&&(Te={type:void 0,texture:void 0},oe[Me]=Te),(Te.type!==O||Te.texture!==le)&&(se!==Me&&(s.activeTexture(Me),se=Me),s.bindTexture(O,le||Ae[O]),Te.type=O,Te.texture=le)}function xn(){let O=oe[se];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Mt(){try{s.compressedTexImage2D(...arguments)}catch(O){ot("WebGLState:",O)}}function Ut(){try{s.compressedTexImage3D(...arguments)}catch(O){ot("WebGLState:",O)}}function Re(){try{s.texSubImage2D(...arguments)}catch(O){ot("WebGLState:",O)}}function Nt(){try{s.texSubImage3D(...arguments)}catch(O){ot("WebGLState:",O)}}function it(){try{s.compressedTexSubImage2D(...arguments)}catch(O){ot("WebGLState:",O)}}function ct(){try{s.compressedTexSubImage3D(...arguments)}catch(O){ot("WebGLState:",O)}}function L(){try{s.texStorage2D(...arguments)}catch(O){ot("WebGLState:",O)}}function M(){try{s.texStorage3D(...arguments)}catch(O){ot("WebGLState:",O)}}function Z(){try{s.texImage2D(...arguments)}catch(O){ot("WebGLState:",O)}}function Se(){try{s.texImage3D(...arguments)}catch(O){ot("WebGLState:",O)}}function pe(O){return h[O]!==void 0?h[O]:s.getParameter(O)}function we(O,le){h[O]!==le&&(s.pixelStorei(O,le),h[O]=le)}function Pe(O){Y.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),Y.copy(O))}function ue(O){ae.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),ae.copy(O))}function ce(O,le){let Me=c.get(le);Me===void 0&&(Me=new WeakMap,c.set(le,Me));let Te=Me.get(O);Te===void 0&&(Te=s.getUniformBlockIndex(le,O.name),s.uniformBlockBinding(le,Te,Te),Me.set(O,Te))}function Le(O,le,Me){let Fe=c.get(le).get(O);l[Fe]!==Me&&(s.bindBufferBase(s.UNIFORM_BUFFER,Fe,Me),l[Fe]=Me)}function Xe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},h={},se=null,oe={},f={},l={},p=new WeakMap,m=[],y=null,g=!1,v=null,E=null,C=null,w=null,P=null,A=null,x=null,T=new Ce(0,0,0),q=0,U=!1,z=null,ee=null,W=null,K=null,X=null,Y.set(0,0,s.canvas.width,s.canvas.height),ae.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_e,disable:ze,bindFramebuffer:Et,getBoundFramebuffer:De,drawBuffers:We,useProgram:_t,setBlending:ve,setMaterial:me,setFlipSided:xe,setCullFace:Ke,setLineWidth:He,setPolygonOffset:at,setScissorTest:lt,activeTexture:kt,bindTexture:H,unbindTexture:xn,compressedTexImage2D:Mt,compressedTexImage3D:Ut,texImage2D:Z,texImage3D:Se,pixelStorei:we,getParameter:pe,updateUBOMapping:ce,uniformBlockBinding:Le,texStorage2D:L,texStorage3D:M,texSubImage2D:Re,texSubImage3D:Nt,compressedTexSubImage2D:it,compressedTexSubImage3D:ct,scissor:Pe,viewport:ue,reset:Xe}}function Vb(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,u=new WeakMap,h=new Set,f,p=new WeakMap,m=new Set,y=new FinalizationRegistry(L=>m.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(L,M){return g?new OffscreenCanvas(L,M):po("canvas")}function E(L,M,Z){let Se=1,pe=ct(L);if((pe.width>Z||pe.height>Z)&&(Se=Z/Math.max(pe.width,pe.height)),Se<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let we=Math.floor(Se*pe.width),Pe=Math.floor(Se*pe.height);f===void 0&&(f=v(we,Pe));let ue=M?v(we,Pe):f;return ue.width=we,ue.height=Pe,ue.getContext("2d").drawImage(L,0,0,we,Pe),je("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+we+"x"+Pe+")."),ue}else return"data"in L&&je("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),L;return L}function C(L){return L.type===Zn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function w(L){s.generateMipmap(L)}function P(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function A(L,M,Z,Se,pe,we=!1){if(L!==null){if(s[L]!==void 0)return s[L];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Pe;Se&&(Pe=e.get("EXT_texture_norm16"),Pe||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=M;if(M===s.RED&&(Z===s.FLOAT&&(ue=s.R32F),Z===s.HALF_FLOAT&&(ue=s.R16F),Z===s.UNSIGNED_BYTE&&(ue=s.R8),Z===s.UNSIGNED_SHORT&&Pe&&(ue=Pe.R16_EXT),Z===s.SHORT&&Pe&&(ue=Pe.R16_SNORM_EXT)),M===s.RED_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ue=s.R8UI),Z===s.UNSIGNED_SHORT&&(ue=s.R16UI),Z===s.UNSIGNED_INT&&(ue=s.R32UI),Z===s.BYTE&&(ue=s.R8I),Z===s.SHORT&&(ue=s.R16I),Z===s.INT&&(ue=s.R32I)),M===s.RG&&(Z===s.FLOAT&&(ue=s.RG32F),Z===s.HALF_FLOAT&&(ue=s.RG16F),Z===s.UNSIGNED_BYTE&&(ue=s.RG8),Z===s.UNSIGNED_SHORT&&Pe&&(ue=Pe.RG16_EXT),Z===s.SHORT&&Pe&&(ue=Pe.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ue=s.RG8UI),Z===s.UNSIGNED_SHORT&&(ue=s.RG16UI),Z===s.UNSIGNED_INT&&(ue=s.RG32UI),Z===s.BYTE&&(ue=s.RG8I),Z===s.SHORT&&(ue=s.RG16I),Z===s.INT&&(ue=s.RG32I)),M===s.RGB_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ue=s.RGB8UI),Z===s.UNSIGNED_SHORT&&(ue=s.RGB16UI),Z===s.UNSIGNED_INT&&(ue=s.RGB32UI),Z===s.BYTE&&(ue=s.RGB8I),Z===s.SHORT&&(ue=s.RGB16I),Z===s.INT&&(ue=s.RGB32I)),M===s.RGBA_INTEGER&&(Z===s.UNSIGNED_BYTE&&(ue=s.RGBA8UI),Z===s.UNSIGNED_SHORT&&(ue=s.RGBA16UI),Z===s.UNSIGNED_INT&&(ue=s.RGBA32UI),Z===s.BYTE&&(ue=s.RGBA8I),Z===s.SHORT&&(ue=s.RGBA16I),Z===s.INT&&(ue=s.RGBA32I)),M===s.RGB&&(Z===s.UNSIGNED_SHORT&&Pe&&(ue=Pe.RGB16_EXT),Z===s.SHORT&&Pe&&(ue=Pe.RGB16_SNORM_EXT),Z===s.UNSIGNED_INT_5_9_9_9_REV&&(ue=s.RGB9_E5),Z===s.UNSIGNED_INT_10F_11F_11F_REV&&(ue=s.R11F_G11F_B10F)),M===s.RGBA){let ce=we?ya:Pt.getTransfer(pe);Z===s.FLOAT&&(ue=s.RGBA32F),Z===s.HALF_FLOAT&&(ue=s.RGBA16F),Z===s.UNSIGNED_BYTE&&(ue=ce===Kt?s.SRGB8_ALPHA8:s.RGBA8),Z===s.UNSIGNED_SHORT&&Pe&&(ue=Pe.RGBA16_EXT),Z===s.SHORT&&Pe&&(ue=Pe.RGBA16_SNORM_EXT),Z===s.UNSIGNED_SHORT_4_4_4_4&&(ue=s.RGBA4),Z===s.UNSIGNED_SHORT_5_5_5_1&&(ue=s.RGB5_A1)}return(ue===s.R16F||ue===s.R32F||ue===s.RG16F||ue===s.RG32F||ue===s.RGBA16F||ue===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function x(L,M){let Z;return L?M===null||M===Bi||M===Ir?Z=s.DEPTH24_STENCIL8:M===Zn?Z=s.DEPTH32F_STENCIL8:M===Oo&&(Z=s.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Bi||M===Ir?Z=s.DEPTH_COMPONENT24:M===Zn?Z=s.DEPTH_COMPONENT32F:M===Oo&&(Z=s.DEPTH_COMPONENT16),Z}function T(L,M){return C(L)===!0||L.isFramebufferTexture&&L.minFilter!==$t&&L.minFilter!==Zt?Math.log2(Math.max(M.width,M.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?M.mipmaps.length:1}function q(L){let M=new WeakRef(L);n.get(L).__ref=M,m.add(M),y.register(L,M,M)}function U(L){let M=n.get(L).__ref;M!==void 0&&(m.delete(M),y.unregister(M))}function z(L){W(L.target)}function ee(L){K(L.target)}function W(L){L.removeEventListener("dispose",z),U(L),N(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&h.delete(L)}function K(L){L.removeEventListener("dispose",ee),U(L),V(L)}function X(){for(let L of m){let M=L.deref();M!==void 0&&(M.isRenderTarget===!0?K(M):W(M))}m.clear(),h.clear()}function N(L){let M=n.get(L);if(M.__webglInit===void 0)return;let Z=L.source,Se=p.get(Z);if(Se){let pe=Se[M.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&F(L),Object.keys(Se).length===0&&p.delete(Z)}n.remove(L)}function F(L){let M=n.get(L);s.deleteTexture(M.__webglTexture);let Z=L.source,Se=p.get(Z);delete Se[M.__cacheKey],o.memory.textures--}function V(L){let M=n.get(L);M.__depthDisposeCallback&&M.__depthDisposeCallback();let Z=L.depthTexture;if(Z&&Z.renderTarget===L&&W(Z),L.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(M.__webglFramebuffer[pe]))for(let we=0;we<M.__webglFramebuffer[pe].length;we++)s.deleteFramebuffer(M.__webglFramebuffer[pe][we]);else s.deleteFramebuffer(M.__webglFramebuffer[pe]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[pe])}else{if(Array.isArray(M.__webglFramebuffer))for(let pe=0;pe<M.__webglFramebuffer.length;pe++)s.deleteFramebuffer(M.__webglFramebuffer[pe]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let pe=0;pe<M.__webglColorRenderbuffer.length;pe++)M.__webglColorRenderbuffer[pe]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[pe]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Se=L.textures;for(let pe=0,we=Se.length;pe<we;pe++){let Pe=n.get(Se[pe]);Pe.__webglTexture&&(s.deleteTexture(Pe.__webglTexture),o.memory.textures--),n.remove(Se[pe])}n.remove(L)}let k=0;function se(){k=0}function oe(){return k}function he(L){k=L}function ge(){let L=k;return L>=i.maxTextures&&je("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),k+=1,L}function Y(L){let M=[];return M.push(L.wrapS),M.push(L.wrapT),M.push(L.wrapR||0),M.push(L.magFilter),M.push(L.minFilter),M.push(L.anisotropy),M.push(L.internalFormat),M.push(L.format),M.push(L.type),M.push(L.generateMipmaps),M.push(L.mipmapsAutoUpdate),M.push(L.premultiplyAlpha),M.push(L.flipY),M.push(L.unpackAlignment),M.push(L.colorSpace),M.join()}function ae(L,M){let Z=n.get(L);if(L.isVideoTexture&&Nt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Z.__version!==L.version){let Se=L.image;if(Se===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(Z,L,M);return}}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,Z.__webglTexture,s.TEXTURE0+M)}function ye(L,M){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){ve(Z,L,M);return}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,Z.__webglTexture,s.TEXTURE0+M)}function Ae(L,M){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){ve(Z,L,M);return}t.bindTexture(s.TEXTURE_3D,Z.__webglTexture,s.TEXTURE0+M)}function _e(L,M){let Z=n.get(L);if(L.version>0&&Z.__version!==L.version){me(Z,L,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture,s.TEXTURE0+M)}let ze={[Ji]:s.REPEAT,[vi]:s.CLAMP_TO_EDGE,[ho]:s.MIRRORED_REPEAT},Et={[$t]:s.NEAREST,[Fo]:s.NEAREST_MIPMAP_NEAREST,[Qa]:s.NEAREST_MIPMAP_LINEAR,[Zt]:s.LINEAR,[Hc]:s.LINEAR_MIPMAP_NEAREST,[Cn]:s.LINEAR_MIPMAP_LINEAR},De={[Zm]:s.NEVER,[Uf]:s.ALWAYS,[Jm]:s.LESS,[Nf]:s.LEQUAL,[$m]:s.EQUAL,[Df]:s.GEQUAL,[jm]:s.GREATER,[Qm]:s.NOTEQUAL};function We(L,M){let Z=M.magFilter,Se=M.minFilter;if(M.type===Zn&&M.format!==$i&&M.format!==ss&&e.has("OES_texture_float_linear")===!1&&((Z!==$t||Se!==$t&&Se!==Fo)&&yi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=$t,Se=Se!==$t&&Se!==Zt&&M.mipmaps.length>0?Fo:$t),s.texParameteri(L,s.TEXTURE_WRAP_S,ze[M.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,ze[M.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,ze[M.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,Et[Z]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,Et[Se]),M.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,De[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===$t||M.minFilter!==Qa&&M.minFilter!==Cn||M.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let pe=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,pe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function _t(L,M){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,M.addEventListener("dispose",z),q(M));let Se=M.source,pe=p.get(Se);pe===void 0&&(pe={},p.set(Se,pe));let we=Y(M);if(we!==L.__cacheKey){pe[we]===void 0&&(pe[we]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),pe[we].usedTimes++;let Pe=pe[L.__cacheKey];Pe!==void 0&&(pe[L.__cacheKey].usedTimes--,Pe.usedTimes===0&&F(M)),L.__cacheKey=we,L.__webglTexture=pe[we].texture}return Z}function Q(L,M,Z){return Math.floor(Math.floor(L/Z)/M)}function re(L,M,Z,Se){let we=L.updateRanges;if(we.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,Z,Se,M.data);else{we.sort((Xe,O)=>Xe.start-O.start);let Pe=0;for(let Xe=1;Xe<we.length;Xe++){let O=we[Pe],le=we[Xe],Me=O.start+O.count,Te=Q(le.start,M.width,4),Fe=Q(O.start,M.width,4);le.start<=Me+1&&Te===Fe&&Q(le.start+le.count-1,M.width,4)===Te?O.count=Math.max(O.count,le.start+le.count-O.start):(++Pe,we[Pe]=le)}we.length=Pe+1;let ue=t.getParameter(s.UNPACK_ROW_LENGTH),ce=t.getParameter(s.UNPACK_SKIP_PIXELS),Le=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let Xe=0,O=we.length;Xe<O;Xe++){let le=we[Xe],Me=Math.floor(le.start/4),Te=Math.ceil(le.count/4),Fe=Me%M.width,ke=Math.floor(Me/M.width),nt=Te,de=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Fe),t.pixelStorei(s.UNPACK_SKIP_ROWS,ke),t.texSubImage2D(s.TEXTURE_2D,0,Fe,ke,nt,de,Z,Se,M.data)}L.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ue),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(s.UNPACK_SKIP_ROWS,Le)}}function ve(L,M,Z){let Se=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Se=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Se=s.TEXTURE_3D);let pe=_t(L,M),we=M.source;t.bindTexture(Se,L.__webglTexture,s.TEXTURE0+Z);let Pe=n.get(we);if(we.version!==Pe.__version||pe===!0){if(t.activeTexture(s.TEXTURE0+Z),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let de=Pt.getPrimaries(Pt.workingColorSpace),ut=M.colorSpace===Nn?null:Pt.getPrimaries(M.colorSpace),Ye=M.colorSpace===Nn||de===ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let ce=E(M.image,!1,i.maxTextureSize);ce=it(M,ce);let Le=r.convert(M.format,M.colorSpace),Xe=r.convert(M.type),O=A(M.internalFormat,Le,Xe,M.normalized,M.colorSpace,M.isVideoTexture);We(Se,M);let le,Me=M.mipmaps,Te=M.isVideoTexture!==!0,Fe=Pe.__version===void 0||pe===!0,ke=we.dataReady,nt=T(M,ce);if(M.isDepthTexture)O=x(M.format===ss,M.type),Fe&&(Te?t.texStorage2D(s.TEXTURE_2D,1,O,ce.width,ce.height):t.texImage2D(s.TEXTURE_2D,0,O,ce.width,ce.height,0,Le,Xe,null));else if(M.isDataTexture)if(Me.length>0){Te&&Fe&&t.texStorage2D(s.TEXTURE_2D,nt,O,Me[0].width,Me[0].height);for(let de=0,ut=Me.length;de<ut;de++)le=Me[de],Te?ke&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,le.width,le.height,Le,Xe,le.data):t.texImage2D(s.TEXTURE_2D,de,O,le.width,le.height,0,Le,Xe,le.data);M.generateMipmaps=!1}else Te?(Fe&&t.texStorage2D(s.TEXTURE_2D,nt,O,ce.width,ce.height),ke&&re(M,ce,Le,Xe)):t.texImage2D(s.TEXTURE_2D,0,O,ce.width,ce.height,0,Le,Xe,ce.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Te&&Fe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,nt,O,Me[0].width,Me[0].height,ce.depth);for(let de=0,ut=Me.length;de<ut;de++)if(le=Me[de],M.format!==bi)if(Le!==null)if(Te){if(ke)if(M.layerUpdates.size>0){let Ye=Xf(le.width,le.height,M.format,M.type);for(let Be of M.layerUpdates){let xt=le.data.subarray(Be*Ye/le.data.BYTES_PER_ELEMENT,(Be+1)*Ye/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,Be,le.width,le.height,1,Le,xt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,le.width,le.height,ce.depth,Le,le.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,de,O,le.width,le.height,ce.depth,0,le.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?ke&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,le.width,le.height,ce.depth,Le,Xe,le.data):t.texImage3D(s.TEXTURE_2D_ARRAY,de,O,le.width,le.height,ce.depth,0,Le,Xe,le.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Te&&Fe&&t.texStorage2D(s.TEXTURE_2D,nt,O,Me[0].width,Me[0].height);for(let de=0,ut=Me.length;de<ut;de++)le=Me[de],M.format!==bi?Le!==null?Te?ke&&t.compressedTexSubImage2D(s.TEXTURE_2D,de,0,0,le.width,le.height,Le,le.data):t.compressedTexImage2D(s.TEXTURE_2D,de,O,le.width,le.height,0,le.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?ke&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,le.width,le.height,Le,Xe,le.data):t.texImage2D(s.TEXTURE_2D,de,O,le.width,le.height,0,Le,Xe,le.data)}else if(M.isDataArrayTexture)if(Te){if(Fe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,nt,O,ce.width,ce.height,ce.depth),ke)if(M.layerUpdates.size>0){let de=Xf(ce.width,ce.height,M.format,M.type);for(let ut of M.layerUpdates){let Ye=ce.data.subarray(ut*de/ce.data.BYTES_PER_ELEMENT,(ut+1)*de/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ut,ce.width,ce.height,1,Le,Xe,Ye)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Le,Xe,ce.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,O,ce.width,ce.height,ce.depth,0,Le,Xe,ce.data);else if(M.isData3DTexture)Te?(Fe&&t.texStorage3D(s.TEXTURE_3D,nt,O,ce.width,ce.height,ce.depth),ke&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Le,Xe,ce.data)):t.texImage3D(s.TEXTURE_3D,0,O,ce.width,ce.height,ce.depth,0,Le,Xe,ce.data);else if(M.isFramebufferTexture){if(Fe)if(Te)t.texStorage2D(s.TEXTURE_2D,nt,O,ce.width,ce.height);else{let de=ce.width,ut=ce.height;for(let Ye=0;Ye<nt;Ye++)t.texImage2D(s.TEXTURE_2D,Ye,O,de,ut,0,Le,Xe,null),de>>=1,ut>>=1}}else if(M.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let de=s.canvas;if(de.getAttribute("content")!=="drawable"&&de.setAttribute("content","drawable"),ce.hasAttribute("drawable")||ce.setAttribute("drawable",""),ce.parentNode!==de){de.appendChild(ce),h.add(M),de.onpaint=xt=>{let nn=xt.changedElements;for(let Jn of h)nn.includes(Jn.image)&&(Jn.needsUpdate=!0)},de.requestPaint();return}let ut;try{ut=de.getElementImageDefaultSize(ce)}catch(xt){if(xt.name!=="InvalidStateError")throw xt;de.requestPaint();return}let Ye=Math.ceil(ut.width),Be=Math.ceil(ut.height);if(Ye===0||Be===0)return;(Fe||L.__width!==Ye||L.__height!==Be)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ye,Be,0,s.RGBA,s.UNSIGNED_BYTE,null),L.__width=Ye,L.__height=Be),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ce,{width:Ye,height:Be}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Me.length>0){if(Te&&Fe){let de=ct(Me[0]);t.texStorage2D(s.TEXTURE_2D,nt,O,de.width,de.height)}for(let de=0,ut=Me.length;de<ut;de++)le=Me[de],Te?ke&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,Le,Xe,le):t.texImage2D(s.TEXTURE_2D,de,O,Le,Xe,le);M.generateMipmaps=!1}else if(Te){if(Fe){let de=ct(ce);t.texStorage2D(s.TEXTURE_2D,nt,O,de.width,de.height)}ke&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Le,Xe,ce)}else t.texImage2D(s.TEXTURE_2D,0,O,Le,Xe,ce);C(M)&&M.mipmapsAutoUpdate===!0&&w(Se),Pe.__version=we.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function me(L,M,Z){if(M.image.length!==6)return;let Se=_t(L,M),pe=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+Z);let we=n.get(pe);if(pe.version!==we.__version||Se===!0){t.activeTexture(s.TEXTURE0+Z);let Pe=Pt.getPrimaries(Pt.workingColorSpace),ue=M.colorSpace===Nn?null:Pt.getPrimaries(M.colorSpace),ce=M.colorSpace===Nn||Pe===ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let Le=M.isCompressedTexture||M.image[0].isCompressedTexture,Xe=M.image[0]&&M.image[0].isDataTexture,O=[];for(let Be=0;Be<6;Be++)!Le&&!Xe?O[Be]=E(M.image[Be],!0,i.maxCubemapSize):O[Be]=Xe?M.image[Be].image:M.image[Be],O[Be]=it(M,O[Be]);let le=O[0],Me=r.convert(M.format,M.colorSpace),Te=r.convert(M.type),Fe=A(M.internalFormat,Me,Te,M.normalized,M.colorSpace),ke=M.isVideoTexture!==!0,nt=we.__version===void 0||Se===!0,de=pe.dataReady,ut=T(M,le);We(s.TEXTURE_CUBE_MAP,M);let Ye;if(M.isDepthTexture){if(Fe=x(M.format===ss,M.type),nt)if(ke)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Fe,le.width,le.height);else for(let Be=0;Be<6;Be++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Fe,le.width,le.height,0,Me,Te,null)}else if(Le){ke&&nt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ut,Fe,le.width,le.height);for(let Be=0;Be<6;Be++){Ye=O[Be].mipmaps;for(let xt=0;xt<Ye.length;xt++){let nn=Ye[xt];M.format!==bi?Me!==null?ke?de&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,xt,0,0,nn.width,nn.height,Me,nn.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,xt,Fe,nn.width,nn.height,0,nn.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,xt,0,0,nn.width,nn.height,Me,Te,nn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,xt,Fe,nn.width,nn.height,0,Me,Te,nn.data)}}}else{if(Ye=M.mipmaps,ke&&nt){Ye.length>0&&ut++;let Be=ct(O[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ut,Fe,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(Xe){ke?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,O[Be].width,O[Be].height,Me,Te,O[Be].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Fe,O[Be].width,O[Be].height,0,Me,Te,O[Be].data);for(let xt=0;xt<Ye.length;xt++){let Jn=Ye[xt].image[Be].image;ke?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,xt+1,0,0,Jn.width,Jn.height,Me,Te,Jn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,xt+1,Fe,Jn.width,Jn.height,0,Me,Te,Jn.data)}}else{ke?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,Me,Te,O[Be]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Fe,Me,Te,O[Be]);for(let xt=0;xt<Ye.length;xt++){let nn=Ye[xt];ke?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,xt+1,0,0,Me,Te,nn.image[Be]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,xt+1,Fe,Me,Te,nn.image[Be])}}}C(M)&&M.mipmapsAutoUpdate===!0&&w(s.TEXTURE_CUBE_MAP),we.__version=pe.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function xe(L,M,Z,Se,pe,we){let Pe=r.convert(Z.format,Z.colorSpace),ue=r.convert(Z.type),ce=A(Z.internalFormat,Pe,ue,Z.normalized,Z.colorSpace),Le=n.get(M),Xe=n.get(Z);if(Xe.__renderTarget=M,!Le.__hasExternalTextures){let O=Math.max(1,M.width>>we),le=Math.max(1,M.height>>we);pe===s.TEXTURE_3D||pe===s.TEXTURE_2D_ARRAY?t.texImage3D(pe,we,ce,O,le,M.depth,0,Pe,ue,null):t.texImage2D(pe,we,ce,O,le,0,Pe,ue,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),Re(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Se,pe,Xe.__webglTexture,0,Ut(M)):(pe===s.TEXTURE_2D||pe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Se,pe,Xe.__webglTexture,we),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ke(L,M,Z){if(s.bindRenderbuffer(s.RENDERBUFFER,L),M.depthBuffer){let Se=M.depthTexture,pe=Se&&Se.isDepthTexture?Se.type:null,we=x(M.stencilBuffer,pe),Pe=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Re(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ut(M),we,M.width,M.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ut(M),we,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,we,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Pe,s.RENDERBUFFER,L)}else{let Se=M.textures;for(let pe=0;pe<Se.length;pe++){let we=Se[pe],Pe=r.convert(we.format,we.colorSpace),ue=r.convert(we.type),ce=A(we.internalFormat,Pe,ue,we.normalized,we.colorSpace);Re(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ut(M),ce,M.width,M.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ut(M),ce,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,ce,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function He(L,M,Z){let Se=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pe=n.get(M.depthTexture);pe.__renderTarget=M;let we=Se?M.depthTexture.image[0]:M.depthTexture.image;(!pe.__webglTexture||we.width!==M.width||we.height!==M.height)&&(we.width=M.width,we.height=M.height,M.depthTexture.needsUpdate=!0),Se?_e(M.depthTexture,0):ae(M.depthTexture,0);let Pe=pe.__webglTexture,ue=Ut(M),ce=Se?s.TEXTURE_CUBE_MAP_POSITIVE_X+Z:s.TEXTURE_2D,Le=M.depthTexture.format===ss?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===$i)Re(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Le,ce,Pe,0,ue):s.framebufferTexture2D(s.FRAMEBUFFER,Le,ce,Pe,0);else if(M.depthTexture.format===ss)Re(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Le,ce,Pe,0,ue):s.framebufferTexture2D(s.FRAMEBUFFER,Le,ce,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function at(L){let M=n.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==L.depthTexture){let Se=L.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Se){let pe=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Se.removeEventListener("dispose",pe)};Se.addEventListener("dispose",pe),M.__depthDisposeCallback=pe}M.__boundDepthTexture=Se}if(L.depthTexture&&!M.__autoAllocateDepthBuffer)if(Z)for(let Se=0;Se<6;Se++)He(M.__webglFramebuffer[Se],L,Se);else L.texture.mipmaps.length>0?He(M.__webglFramebuffer[0],L,0):He(M.__webglFramebuffer,L,0);else if(Z){M.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[Se]),M.__webglDepthbuffer[Se]===void 0)M.__webglDepthbuffer[Se]=s.createRenderbuffer(),Ke(M.__webglDepthbuffer[Se],L,!1);else{let pe=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=M.__webglDepthbuffer[Se];s.bindRenderbuffer(s.RENDERBUFFER,we),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,we)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),Ke(M.__webglDepthbuffer,L,!1);else{let pe=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,we),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,we)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function lt(L,M,Z){let Se=n.get(L);M!==void 0&&xe(Se.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Z!==void 0&&at(L)}function kt(L){let M=L.texture,Z=n.get(L),Se=n.get(M);L.addEventListener("dispose",ee),q(L);let pe=L.textures,we=L.isWebGLCubeRenderTarget===!0,Pe=pe.length>1;if(Pe||(Se.__webglTexture===void 0&&(Se.__webglTexture=s.createTexture()),Se.__version=M.version,o.memory.textures++),we){Z.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(M.mipmaps.length>0){Z.__webglFramebuffer[ue]=[];for(let ce=0;ce<M.mipmaps.length;ce++)Z.__webglFramebuffer[ue][ce]=s.createFramebuffer()}else Z.__webglFramebuffer[ue]=s.createFramebuffer()}else{if(M.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ue=0;ue<M.mipmaps.length;ue++)Z.__webglFramebuffer[ue]=s.createFramebuffer()}else Z.__webglFramebuffer=s.createFramebuffer();if(Pe)for(let ue=0,ce=pe.length;ue<ce;ue++){let Le=n.get(pe[ue]);Le.__webglTexture===void 0&&(Le.__webglTexture=s.createTexture(),o.memory.textures++)}if(L.samples>0&&Re(L)===!1){Z.__webglMultisampledFramebuffer=s.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ue=0;ue<pe.length;ue++){let ce=pe[ue];Z.__webglColorRenderbuffer[ue]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Z.__webglColorRenderbuffer[ue]);let Le=r.convert(ce.format,ce.colorSpace),Xe=r.convert(ce.type),O=A(ce.internalFormat,Le,Xe,ce.normalized,ce.colorSpace,L.isXRRenderTarget===!0),le=Ut(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,le,O,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,Z.__webglColorRenderbuffer[ue])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=s.createRenderbuffer(),Ke(Z.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(we){t.bindTexture(s.TEXTURE_CUBE_MAP,Se.__webglTexture),We(s.TEXTURE_CUBE_MAP,M);for(let ue=0;ue<6;ue++)if(M.mipmaps.length>0)for(let ce=0;ce<M.mipmaps.length;ce++)xe(Z.__webglFramebuffer[ue][ce],L,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ce);else xe(Z.__webglFramebuffer[ue],L,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);C(M)?w(s.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let ue=0,ce=pe.length;ue<ce;ue++){let Le=pe[ue],Xe=n.get(Le),O=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(O=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(O,Xe.__webglTexture),We(O,Le),xe(Z.__webglFramebuffer,L,Le,s.COLOR_ATTACHMENT0+ue,O,0),C(Le)&&w(O)}t.unbindTexture()}else{let ue=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ue=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ue,Se.__webglTexture),We(ue,M),M.mipmaps.length>0)for(let ce=0;ce<M.mipmaps.length;ce++)xe(Z.__webglFramebuffer[ce],L,M,s.COLOR_ATTACHMENT0,ue,ce);else xe(Z.__webglFramebuffer,L,M,s.COLOR_ATTACHMENT0,ue,0);C(M)?w(ue):M.mipmaps.length>0&&s.texParameteri(ue,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&at(L)}function H(L){let M=L.textures;for(let Z=0,Se=M.length;Z<Se;Z++){let pe=M[Z];if(C(pe)&&pe.mipmapsAutoUpdate===!0){let we=P(L),Pe=n.get(pe).__webglTexture;t.bindTexture(we,Pe),w(we),t.unbindTexture()}}}let xn=[];function Mt(L){if(L.samples>0){if(Re(L)===!1){let M=L.textures,Z=L.width,Se=L.height,pe=s.COLOR_BUFFER_BIT,we=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=n.get(L),ue=M.length>1;if(ue)for(let Le=0;Le<M.length;Le++)t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Le=0;Le<M.length;Le++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(pe|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(pe|=s.STENCIL_BUFFER_BIT)),ue){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Pe.__webglColorRenderbuffer[Le]);let Xe=n.get(M[Le]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Xe,0)}s.blitFramebuffer(0,0,Z,Se,0,0,Z,Se,pe,s.NEAREST),l===!0&&(xn.length=0,xn.push(s.COLOR_ATTACHMENT0+Le),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&xn.push(we),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,xn))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ue)for(let Le=0;Le<M.length;Le++){t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.RENDERBUFFER,Pe.__webglColorRenderbuffer[Le]);let Xe=n.get(M[Le]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.TEXTURE_2D,Xe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let M=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function Ut(L){return Math.min(i.maxSamples,L.samples)}function Re(L){let M=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Nt(L){let M=o.render.frame;u.get(L)!==M&&(u.set(L,M),L.update())}function it(L,M){let Z=L.colorSpace,Se=L.format,pe=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==Xn&&Z!==Nn&&(Pt.getTransfer(Z)===Kt?(Se!==bi||pe!==ni)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",Z)),M}function ct(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=ge,this.resetTextureUnits=se,this.getTextureUnits=oe,this.setTextureUnits=he,this.setTexture2D=ae,this.setTexture2DArray=ye,this.setTexture3D=Ae,this.setTextureCube=_e,this.rebindTextures=lt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=Re,this.dispose=X}function Hb(s,e){function t(n,i=Nn){let r,o=Pt.getTransfer(i);if(n===ni)return s.UNSIGNED_BYTE;if(n===Xc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===qc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Rf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Cf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Af)return s.BYTE;if(n===Ef)return s.SHORT;if(n===Oo)return s.UNSIGNED_SHORT;if(n===Wc)return s.INT;if(n===Bi)return s.UNSIGNED_INT;if(n===Zn)return s.FLOAT;if(n===ui)return s.HALF_FLOAT;if(n===If)return s.ALPHA;if(n===Pf)return s.RGB;if(n===bi)return s.RGBA;if(n===$i)return s.DEPTH_COMPONENT;if(n===ss)return s.DEPTH_STENCIL;if(n===Yc)return s.RED;if(n===Kc)return s.RED_INTEGER;if(n===sr)return s.RG;if(n===Zc)return s.RG_INTEGER;if(n===Jc)return s.RGBA_INTEGER;if(n===el||n===tl||n===nl||n===il)if(o===Kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===el)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===el)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===tl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===nl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===il)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$c||n===jc||n===Qc||n===eu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===eu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tu||n===nu||n===iu||n===su||n===ru||n===sl||n===ou)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tu||n===nu)return o===Kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===iu)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===su)return r.COMPRESSED_R11_EAC;if(n===ru)return r.COMPRESSED_SIGNED_R11_EAC;if(n===sl)return r.COMPRESSED_RG11_EAC;if(n===ou)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===au||n===lu||n===cu||n===uu||n===hu||n===fu||n===du||n===pu||n===mu||n===gu||n===xu||n===vu||n===_u||n===yu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===au)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lu)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cu)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uu)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hu)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fu)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===du)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pu)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mu)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gu)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xu)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vu)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_u)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yu)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Su||n===Mu||n===bu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Su)return o===Kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wu||n===Tu||n===rl||n===Au)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===wu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Au)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ir?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Wb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xb=`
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

}`,td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Pa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ei({vertexShader:Wb,fragmentShader:Xb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nd=class extends ji{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,m=null,y=typeof XRWebGLBinding<"u",g=new td,v={},E=t.getContextAttributes(),C=null,w=null,P=[],A=[],x=new Ee,T=null,q=null,U=new In;U.viewport=new ht;let z=new In;z.viewport=new ht;let ee=[U,z],W=new Gc,K=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ae=P[Y];return ae===void 0&&(ae=new vo,P[Y]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(Y){let ae=P[Y];return ae===void 0&&(ae=new vo,P[Y]=ae),ae.getGripSpace()},this.getHand=function(Y){let ae=P[Y];return ae===void 0&&(ae=new vo,P[Y]=ae),ae.getHandSpace()};function N(Y){let ae=A.indexOf(Y.inputSource);if(ae===-1)return;let ye=P[ae];ye!==void 0&&(ye.update(Y.inputSource,Y.frame,c||o),ye.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",V);for(let Y=0;Y<P.length;Y++){let ae=A[Y];ae!==null&&(A[Y]=null,P[Y].disconnect(ae))}K=null,X=null,g.reset();for(let Y in v)delete v[Y];if(e.setRenderTarget(C),p=null,f=null,h=null,i=null,w=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(x.width,x.height,!1),q!==null){let Y=q.camera;Y.fov=q.fov,Y.zoom=q.zoom,Y.updateProjectionMatrix(),q=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(C=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",F),i.addEventListener("inputsourceschange",V),E.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Ae=null,_e=null;E.depth&&(_e=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=E.stencil?ss:$i,Ae=E.stencil?Ir:Bi);let ze={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(ze),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new Rn(f.textureWidth,f.textureHeight,{format:bi,type:ni,depthTexture:new Rs(f.textureWidth,f.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ye={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,ye),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Rn(p.framebufferWidth,p.framebufferHeight,{format:bi,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ge.setContext(i),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(Y){for(let ae=0;ae<Y.removed.length;ae++){let ye=Y.removed[ae],Ae=A.indexOf(ye);Ae>=0&&(A[Ae]=null,P[Ae].disconnect(ye))}for(let ae=0;ae<Y.added.length;ae++){let ye=Y.added[ae],Ae=A.indexOf(ye);if(Ae===-1){for(let ze=0;ze<P.length;ze++)if(ze>=A.length){A.push(ye),Ae=ze;break}else if(A[ze]===null){A[ze]=ye,Ae=ze;break}if(Ae===-1)break}let _e=P[Ae];_e&&_e.connect(ye)}}function k(Y,ae){ae===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ae.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let ae=Y.near,ye=Y.far;g.texture!==null&&(g.depthNear>0&&(ae=g.depthNear),g.depthFar>0&&(ye=g.depthFar)),W.near=z.near=U.near=ae,W.far=z.far=U.far=ye,(K!==W.near||X!==W.far)&&(i.updateRenderState({depthNear:W.near,depthFar:W.far}),K=W.near,X=W.far),W.layers.mask=Y.layers.mask|6,U.layers.mask=W.layers.mask&-5,z.layers.mask=W.layers.mask&-3;let Ae=Y.parent,_e=W.cameras;k(W,Ae);for(let ze=0;ze<_e.length;ze++)k(_e[ze],Ae);W.projectionMatrix.copy(U.projectionMatrix),W.projectionMatrixInverse.copy(U.projectionMatrixInverse),q===null&&Y.isPerspectiveCamera&&(q={camera:Y,fov:Y.fov,zoom:Y.zoom}),se(Y,W,Ae)};function se(Y,ae,ye){ye===null?Y.matrix.copy(ae.matrixWorld):(Y.matrix.copy(ye.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ae.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ae.projectionMatrix),Y.projectionMatrixInverse.copy(ae.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Tr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(W)},this.getCameraTexture=function(Y){return v[Y]};let oe=null;function he(Y,ae){if(u=ae.getViewerPose(c||o),m=ae,u!==null){let ye=u.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let Ae=!1;ye.length!==W.cameras.length&&(W.cameras.length=0,Ae=!0);for(let De=0;De<ye.length;De++){let We=ye[De],_t=null;if(p!==null)_t=p.getViewport(We);else{let re=h.getViewSubImage(f,We);_t=re.viewport,De===0&&(e.setRenderTargetTextures(w,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(w))}let Q=ee[De];Q===void 0&&(Q=new In,Q.layers.enable(De),Q.viewport=new ht,ee[De]=Q),Q.matrix.fromArray(We.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(We.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(_t.x,_t.y,_t.width,_t.height),De===0&&(W.matrix.copy(Q.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Ae===!0&&W.cameras.push(Q)}let _e=i.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let De=h.getDepthInformation(ye[0]);De&&De.isValid&&De.texture&&g.init(De,i.renderState)}if(_e&&_e.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let De=0;De<ye.length;De++){let We=ye[De].camera;if(We){let _t=v[We];_t||(_t=new Pa,v[We]=_t);let Q=h.getCameraImage(We);_t.sourceTexture=Q}}}}for(let ye=0;ye<P.length;ye++){let Ae=A[ye],_e=P[ye];Ae!==null&&_e!==void 0&&_e.update(Ae,ae,c||o)}oe&&oe(Y,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),m=null}let ge=new Ng;ge.setAnimationLoop(he),this.setAnimationLoop=function(Y){oe=Y},this.dispose=function(){}}},qb=new Qe,Hg=new gt;Hg.set(-1,0,0,0,1,0,0,0,1);function Yb(s,e){function t(g,v){g.matrixAutoUpdate===!0&&g.updateMatrix(),v.value.copy(g.matrix)}function n(g,v){v.color.getRGB(g.fogColor.value,Vf(s)),v.isFog?(g.fogNear.value=v.near,g.fogFar.value=v.far):v.isFogExp2&&(g.fogDensity.value=v.density)}function i(g,v,E,C,w){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(g,v):v.isMeshLambertMaterial?(r(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(g,v),h(g,v)):v.isMeshPhongMaterial?(r(g,v),u(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(g,v),f(g,v),v.isMeshPhysicalMaterial&&p(g,v,w)):v.isMeshMatcapMaterial?(r(g,v),m(g,v)):v.isMeshDepthMaterial?r(g,v):v.isMeshDistanceMaterial?(r(g,v),y(g,v)):v.isMeshNormalMaterial?r(g,v):v.isLineBasicMaterial?(o(g,v),v.isLineDashedMaterial&&a(g,v)):v.isPointsMaterial?l(g,v,E,C):v.isSpriteMaterial?c(g,v):v.isShadowMaterial?(g.color.value.copy(v.color),g.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(g,v){g.opacity.value=v.opacity,v.color&&g.diffuse.value.copy(v.color),v.emissive&&g.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(g.map.value=v.map,t(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,t(v.alphaMap,g.alphaMapTransform)),v.bumpMap&&(g.bumpMap.value=v.bumpMap,t(v.bumpMap,g.bumpMapTransform),g.bumpScale.value=v.bumpScale,v.side===Kn&&(g.bumpScale.value*=-1)),v.normalMap&&(g.normalMap.value=v.normalMap,t(v.normalMap,g.normalMapTransform),g.normalScale.value.copy(v.normalScale),v.side===Kn&&g.normalScale.value.negate()),v.displacementMap&&(g.displacementMap.value=v.displacementMap,t(v.displacementMap,g.displacementMapTransform),g.displacementScale.value=v.displacementScale,g.displacementBias.value=v.displacementBias),v.emissiveMap&&(g.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,g.emissiveMapTransform)),v.specularMap&&(g.specularMap.value=v.specularMap,t(v.specularMap,g.specularMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest);let E=e.get(v),C=E.envMap,w=E.envMapRotation;C&&(g.envMap.value=C,g.envMapRotation.value.setFromMatrix4(qb.makeRotationFromEuler(w)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Hg),g.reflectivity.value=v.reflectivity,g.ior.value=v.ior,g.refractionRatio.value=v.refractionRatio),v.lightMap&&(g.lightMap.value=v.lightMap,g.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,g.lightMapTransform)),v.aoMap&&(g.aoMap.value=v.aoMap,g.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,g.aoMapTransform))}function o(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,v.map&&(g.map.value=v.map,t(v.map,g.mapTransform))}function a(g,v){g.dashSize.value=v.dashSize,g.totalSize.value=v.dashSize+v.gapSize,g.scale.value=v.scale}function l(g,v,E,C){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.size.value=v.size*E,g.scale.value=C*.5,v.map&&(g.map.value=v.map,t(v.map,g.uvTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,t(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function c(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.rotation.value=v.rotation,v.map&&(g.map.value=v.map,t(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,t(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function u(g,v){g.specular.value.copy(v.specular),g.shininess.value=Math.max(v.shininess,1e-4)}function h(g,v){v.gradientMap&&(g.gradientMap.value=v.gradientMap)}function f(g,v){g.metalness.value=v.metalness,v.metalnessMap&&(g.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,g.metalnessMapTransform)),g.roughness.value=v.roughness,v.roughnessMap&&(g.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,g.roughnessMapTransform)),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)}function p(g,v,E){g.ior.value=v.ior,v.diffuseRoughness>0&&(g.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),v.sheen>0&&(g.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),g.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(g.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,g.sheenColorMapTransform)),v.sheenRoughnessMap&&(g.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,g.sheenRoughnessMapTransform))),v.clearcoat>0&&(g.clearcoat.value=v.clearcoat,g.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(g.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,g.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(g.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Kn&&g.clearcoatNormalScale.value.negate())),v.dispersion>0&&(g.dispersion.value=v.dispersion),v.retroreflectivity>0&&(g.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(g.iridescence.value=v.iridescence,g.iridescenceIOR.value=v.iridescenceIOR,g.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(g.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,g.iridescenceMapTransform)),v.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),v.transmission>0&&(g.transmission.value=v.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),v.transmissionMap&&(g.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,g.transmissionMapTransform)),g.thickness.value=v.thickness,v.thicknessMap&&(g.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=v.attenuationDistance,g.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(g.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(g.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=v.specularIntensity,g.specularColor.value.copy(v.specularColor),v.specularColorMap&&(g.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,g.specularColorMapTransform)),v.specularIntensityMap&&(g.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,v){v.matcap&&(g.matcap.value=v.matcap)}function y(g,v){let E=e.get(v).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Kb(s,e,t,n){let i={},r={};function o(E,C){let w=C.program;n.uniformBlockBinding(E,w,i[E.id])}function a(E,C){let w=i[E.id];w===void 0&&(m(E),w=l(E),i[E.id]=w,E.addEventListener("dispose",g));let P=C.program;n.updateUBOMapping(E,P);let A=e.render.frame;r[E.id]!==A&&(c(E),r[E.id]=A)}function l(E){let C=s.createBuffer(),w=E.__size,P=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,C),s.bufferData(s.UNIFORM_BUFFER,w,P),s.bindBuffer(s.UNIFORM_BUFFER,null),C}function c(E){let C=i[E.id],w=E.uniforms,P=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,C);for(let A=0,x=w.length;A<x;A++){let T=w[A];if(Array.isArray(T))for(let q=0,U=T.length;q<U;q++)u(T[q],A,q,P);else u(T,A,0,P)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(E,C,w,P){if(f(E,C,w,P)===!0){let A=E.__offset,x=E.value;if(Array.isArray(x)){let T=0;for(let q=0;q<x.length;q++){let U=x[q],z=y(U,!0);h(U,E.__data,T),T+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,E.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,A,E.__data)}}function h(E,C,w){typeof E=="number"||typeof E=="boolean"?C[w]=E:E.isMatrix3?(C[w]=E.elements[0],C[w+1]=E.elements[1],C[w+2]=E.elements[2],C[w+3]=0,C[w+4]=E.elements[3],C[w+5]=E.elements[4],C[w+6]=E.elements[5],C[w+7]=0,C[w+8]=E.elements[6],C[w+9]=E.elements[7],C[w+10]=E.elements[8],C[w+11]=0):ArrayBuffer.isView(E)?C.set(E.subarray(0,C.length-w),w):E.toArray(C,w)}function f(E,C,w,P){let A=E.value,x=C+"_"+w;if(Array.isArray(A)){P[x]===void 0&&(P[x]=[]);let T=P[x],q=!1;for(let U=0;U<A.length;U++)p(A[U],T,U)===!0&&(q=!0);return q}return p(A,P,x)}function p(E,C,w){if(C[w]===void 0)return typeof E=="number"||typeof E=="boolean"?C[w]=E:ArrayBuffer.isView(E)?C[w]=E.slice():C[w]=E.clone(),!0;{let P=C[w];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return C[w]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(P.equals(E)===!1)return P.copy(E),!0}}return!1}function m(E){let C=E.uniforms,w=0,P=16;for(let x=0,T=C.length;x<T;x++){let q=Array.isArray(C[x])?C[x]:[C[x]];for(let U=0,z=q.length;U<z;U++){let ee=q[U],W=Array.isArray(ee.value)?ee.value:[ee.value],K=Array.isArray(C[x])||Array.isArray(ee.value),X=w;for(let F=0,V=W.length;F<V;F++){let k=W[F],se=y(k,K),oe=w%P,he=oe%se.boundary,ge=oe+he;w+=he,ge!==0&&P-ge<se.storage&&(w+=P-ge),F===0&&(X=w),w+=se.storage}let N=ee.type==="int"?Int32Array:ee.type==="uint"?Uint32Array:Float32Array;ee.__data=new N((w-X)/Float32Array.BYTES_PER_ELEMENT),ee.__offset=X}}let A=w%P;return A>0&&(w+=P-A),E.__size=w,E.__cache={},this}function y(E,C){let w={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(w.boundary=4,w.storage=4):E.isVector2?(w.boundary=8,w.storage=8):E.isVector3||E.isColor?(w.boundary=16,w.storage=12):E.isVector4?(w.boundary=16,w.storage=16):E.isMatrix3?(w.boundary=16,w.storage=48):E.isMatrix4?(w.boundary=16,w.storage=64):E.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(w.boundary=16,w.storage=E.byteLength):je("WebGLRenderer: Unsupported uniform value type.",E),C===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(E){let C=E.target;C.removeEventListener("dispose",g),s.deleteBuffer(i[C.id]),delete i[C.id],delete r[C.id]}function v(){for(let E in i)s.deleteBuffer(i[E]);i={},r={}}return{bind:o,update:a,dispose:v}}var Zb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rs=null;function Jb(){return rs===null&&(rs=new Qs(Zb,16,16,sr,ui),rs.name="DFG_LUT",rs.minFilter=Zt,rs.magFilter=Zt,rs.wrapS=vi,rs.wrapT=vi,rs.generateMipmaps=!1,rs.needsUpdate=!0),rs}var Uu=class{constructor(e={}){let{canvas:t=eg(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=ni}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let y=p,g=new Set([Jc,Zc,Kc]),v=new Set([ni,Bi,Oo,Ir,Xc,qc]),E=new Uint32Array(4),C=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,A=null,x=[],T=[],q=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=is,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,z=!1,ee=null,W=null,K=null,X=null;this._outputColorSpace=sn;let N=0,F=0,V=null,k=-1,se=null,oe=new ht,he=new ht,ge=null,Y=new Ce(0),ae=0,ye=t.width,Ae=t.height,_e=1,ze=null,Et=null,De=new ht(0,0,ye,Ae),We=new ht(0,0,ye,Ae),_t=!1,Q=new er,re=new Mc,ve=!1,me=!1,xe=new Qe,Ke=new D,He=new ht,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function kt(){return V===null?_e:1}let H=n;function xn(b,G){return t.getContext(b,G)}let Mt,Ut,Re,Nt,it,ct,L,M,Z,Se,pe,we,Pe,ue,ce,Le,Xe,O,le,Me,Te,Fe,ke;try{let b={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ut,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Be,!1),H===null){let G="webgl2";if(H=xn(G,b),H===null)throw xn(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(b){throw t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),ot("WebGLRenderer: "+b.message),b}function nt(){Mt=new aM(H),Mt.init(),Te=new Hb(H,Mt),Ut=new JS(H,Mt,e,Te),Re=new Gb(H,Mt),Ut.reversedDepthBuffer&&f&&Re.buffers.depth.setReversed(!0),W=H.createFramebuffer(),K=H.createFramebuffer(),X=H.createFramebuffer(),Nt=new uM(H),it=new Eb,ct=new Vb(H,Mt,Re,it,Ut,Te,Nt),L=new oM(U),M=new c_(H),Fe=new KS(H,M),Z=new lM(H,M,Nt,Fe),Se=new fM(H,Z,M,Fe,Nt),O=new hM(H,Ut,ct),ce=new $S(it),pe=new Ab(U,L,Mt,Ut,Fe,ce),we=new Yb(U,it),Pe=new Cb,ue=new Ub(Mt),Xe=new YS(U,L,Re,Se,m,l),Le=new zb(U,Se,Ut),ke=new Kb(H,Nt,Ut,Re),le=new ZS(H,Mt,Nt),Me=new cM(H,Mt,Nt),Nt.programs=pe.programs,U.capabilities=Ut,U.extensions=Mt,U.properties=it,U.renderLists=Pe,U.shadowMap=Le,U.state=Re,U.info=Nt}y!==ni&&(q=new pM(y,t.width,t.height,a,i,r));let de=new nd(U,H);this.xr=de,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let b=Mt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Mt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(b){b===void 0||b===_e||(_e=b,this.setSize(ye,Ae,!1))},this.getSize=function(b){return b.set(ye,Ae)},this.setSize=function(b,G,ne=!0){if(de.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=b,Ae=G,t.width=Math.floor(b*_e),t.height=Math.floor(G*_e),ne===!0&&(t.style.width=b+"px",t.style.height=G+"px"),q!==null&&q.setSize(t.width,t.height),this.setViewport(0,0,b,G)},this.getDrawingBufferSize=function(b){return b.set(ye*_e,Ae*_e).floor()},this.setDrawingBufferSize=function(b,G,ne){ye=b,Ae=G,_e=ne,t.width=Math.floor(b*ne),t.height=Math.floor(G*ne),q!==null&&q.setSize(t.width,t.height),this.setViewport(0,0,b,G)},this.setEffects=function(b){if(y===ni){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let G=0;G<b.length;G++)if(b[G].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}q.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(oe)},this.getViewport=function(b){return b.copy(De)},this.setViewport=function(b,G,ne,$){b.isVector4?De.set(b.x,b.y,b.z,b.w):De.set(b,G,ne,$),Re.viewport(oe.copy(De).multiplyScalar(kt()).round())},this.getScissor=function(b){return b.copy(We)},this.setScissor=function(b,G,ne,$){b.isVector4?We.set(b.x,b.y,b.z,b.w):We.set(b,G,ne,$),Re.scissor(he.copy(We).multiplyScalar(kt()).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(b){Re.setScissorTest(_t=b)},this.setOpaqueSort=function(b){ze=b},this.setTransparentSort=function(b){Et=b},this.getClearColor=function(b){return b.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(b=!0,G=!0,ne=!0){let $=0;if(b){let j=!1;if(V!==null){let Ue=V.texture.format;j=g.has(Ue)}if(j){let Ue=V.texture.type,qe=v.has(Ue),Ne=Xe.getClearColor(),Oe=Xe.getClearAlpha(),R=Ne.r,ie=Ne.g,Rt=Ne.b;qe?(E[0]=R,E[1]=ie,E[2]=Rt,E[3]=Oe,H.clearBufferuiv(H.COLOR,0,E)):(C[0]=R,C[1]=ie,C[2]=Rt,C[3]=Oe,H.clearBufferiv(H.COLOR,0,C))}else $|=H.COLOR_BUFFER_BIT}G&&($|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&($|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&H.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),ee=b},this.dispose=function(){t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),q!==null&&q.dispose(),Xe.dispose(),Pe.dispose(),ue.dispose(),ct.dispose(),it.dispose(),L.dispose(),Se.dispose(),Z.dispose(),Fe.dispose(),ke.dispose(),pe.dispose(),de.dispose(),de.removeEventListener("sessionstart",$e),de.removeEventListener("sessionend",ur),ii.stop()};function ut(b){b.preventDefault(),Sa("WebGLRenderer: Context Lost."),z=!0}function Ye(){Sa("WebGLRenderer: Context Restored."),z=!1;let b=Nt.autoReset,G=Le.enabled,ne=Le.autoUpdate,$=Le.needsUpdate,j=Le.type;nt(),Nt.autoReset=b,Le.enabled=G,Le.autoUpdate=ne,Le.needsUpdate=$,Le.type=j}function Be(b){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function xt(b){let G=b.target;G.removeEventListener("dispose",xt),nn(G)}function nn(b){Jn(b),it.remove(b)}function Jn(b){let G=it.get(b).programs;G!==void 0&&(G.forEach(function(ne){pe.releaseProgram(ne)}),(b.isShaderMaterial||b.isNodeMaterial)&&pe.releaseShaderCache(b))}this.renderBufferDirect=function(b,G,ne,$,j,Ue){G===null&&(G=at);let qe=j.isMesh&&j.matrixWorld.determinantAffine()<0,Ne=hs(b,G,ne,$,j);Re.setMaterial($,qe);let Oe=ne.index,R=1;if($.wireframe===!0){if(Oe=Z.getWireframeAttribute(ne),Oe===void 0)return;R=2}let ie=ne.drawRange,Rt=ne.attributes.position,Ze=ie.start*R,bt=(ie.start+ie.count)*R;Ue!==null&&(Ze=Math.max(Ze,Ue.start*R),bt=Math.min(bt,(Ue.start+Ue.count)*R)),Oe!==null?(Ze=Math.max(Ze,0),bt=Math.min(bt,Oe.count)):Rt!=null&&(Ze=Math.max(Ze,0),bt=Math.min(bt,Rt.count));let an=bt-Ze;if(an<0||an===1/0)return;Fe.setup(j,$,Ne,ne,Oe);let Wt,zt=le;if(Oe!==null&&(Wt=M.get(Oe),zt=Me,zt.setIndex(Wt)),j.isMesh)$.wireframe===!0?(Re.setLineWidth($.wireframeLinewidth*kt()),zt.setMode(H.LINES)):zt.setMode(H.TRIANGLES);else if(j.isLine){let ln=$.linewidth;ln===void 0&&(ln=1),Re.setLineWidth(ln*kt()),j.isLineSegments?zt.setMode(H.LINES):j.isLineLoop?zt.setMode(H.LINE_LOOP):zt.setMode(H.LINE_STRIP)}else j.isPoints?zt.setMode(H.POINTS):j.isSprite&&zt.setMode(H.TRIANGLES);if(j.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))zt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let ln=j._multiDrawStarts,Ge=j._multiDrawCounts,dn=j._multiDrawCount,pt=Oe?M.get(Oe).bytesPerElement:1,si=it.get($).currentProgram.getUniforms();for(let cn=0;cn<dn;cn++)si.setValue(H,"_gl_DrawID",cn),zt.render(ln[cn]/pt,Ge[cn])}else if(j.isInstancedMesh)zt.renderInstances(Ze,an,j.count);else if(ne.isInstancedBufferGeometry){let ln=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ge=Math.min(ne.instanceCount,ln);zt.renderInstances(Ze,an,Ge)}else zt.render(Ze,an)};function yl(b,G,ne,$){ee!==null&&b.isNodeMaterial&&ee.setObject($,b),ve===!0&&ce.setState(b,ne,!1),b.transparent===!0&&b.side===mn&&b.forceSinglePass===!1?(b.side=Kn,b.needsUpdate=!0,us(b,G,$),b.side=ns,b.needsUpdate=!0,us(b,G,$),b.side=mn):us(b,G,$)}this.compile=function(b,G,ne=null){ne===null&&(ne=b),ee!==null&&ee.renderStart(b,G,ne),A=ue.get(ne),A.init(G),T.push(A),ne.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(A.pushLight(j),j.castShadow&&A.pushShadow(j))}),b!==ne&&b.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(A.pushLight(j),j.castShadow&&A.pushShadow(j))}),A.setupLights(),ee!==null&&ee.updateLights(A.state.lightsArray),me=this.localClippingEnabled,ve=ce.init(this.clippingPlanes,me),ve===!0&&ce.setGlobalState(this.clippingPlanes,G),ee!==null&&Le.render(A.state.shadowsArray,ne,G);let $=new Set;return b.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Ue=j.material;if(Ue)if(Array.isArray(Ue))for(let qe=0;qe<Ue.length;qe++){let Ne=Ue[qe];yl(Ne,ne,G,j),$.add(Ne)}else yl(Ue,ne,G,j),$.add(Ue)}),A=T.pop(),ee!==null&&ee.renderEnd(),$},this.compileAsync=function(b,G,ne=null){let $=this.compile(b,G,ne);return new Promise(j=>{function Ue(){if($.forEach(function(qe){let Oe=it.get(qe).currentProgram;(Oe===void 0||Oe.isReady())&&$.delete(qe)}),$.size===0){j(b);return}setTimeout(Ue,10)}Mt.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Or=null;function Yu(b){Or&&Or(b)}function $e(){ii.stop()}function ur(){ii.start()}let ii=new Ng;ii.setAnimationLoop(Yu),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(b){Or=b,de.setAnimationLoop(b),b===null?ii.stop():ii.start()},de.addEventListener("sessionstart",$e),de.addEventListener("sessionend",ur),this.render=function(b,G){if(G!==void 0&&G.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;ee!==null&&ee.renderStart(b,G);let ne=de.enabled===!0&&de.isPresenting===!0,$=q!==null&&(V===null||ne)&&q.begin(U,V);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(q===null||q.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(G),G=de.getCamera()),b.isScene===!0&&b.onBeforeRender(U,b,G,V),A=ue.get(b,T.length),A.init(G),A.state.textureUnits=ct.getTextureUnits(),T.push(A),xe.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?re.setFromArrayCamera(G):Q.setFromProjectionMatrix(xe,_i,G.reversedDepth),me=this.localClippingEnabled,ve=ce.init(this.clippingPlanes,me),P=Pe.get(b,x.length),P.init(),x.push(P),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let qe=U.xr.getDepthSensingMesh();qe!==null&&cs(qe,G,-1/0,U.sortObjects)}cs(b,G,0,U.sortObjects),P.finish(),ee!==null&&ee.updateLights(A.state.lightsArray),U.sortObjects===!0&&P.sort(ze,Et),lt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,lt&&Xe.addToRenderList(P,b),this.info.autoReset===!0&&this.info.reset(),ve===!0&&ce.beginShadows();let j=A.state.shadowsArray;if(Le.render(j,b,G),ve===!0&&ce.endShadows(),($&&q.hasRenderPass())===!1){let qe=P.opaque,Ne=P.transmissive;if(A.setupLights(),G.isArrayCamera){let Oe=G.cameras;if(Ne.length>0)for(let R=0,ie=Oe.length;R<ie;R++){let Rt=Oe[R];Ai(qe,Ne,b,Rt)}lt&&Xe.render(b);for(let R=0,ie=Oe.length;R<ie;R++){let Rt=Oe[R];Sn(P,b,Rt,Rt.viewport)}}else Ne.length>0&&Ai(qe,Ne,b,G),lt&&Xe.render(b),Sn(P,b,G)}V!==null&&F===0&&(ct.updateMultisampleRenderTarget(V),ct.updateRenderTargetMipmap(V)),$&&q.end(U),b.isScene===!0&&b.onAfterRender(U,b,G),Fe.resetDefaultState(),k=-1,se=null,T.pop(),T.length>0?(A=T[T.length-1],ct.setTextureUnits(A.state.textureUnits),ve===!0&&ce.setGlobalState(U.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?P=x[x.length-1]:P=null,ee!==null&&ee.renderEnd()};function cs(b,G,ne,$){if(b.visible===!1)return;if(b.layers.test(G.layers)){if(b.isGroup)ne=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(G);else if(b.isLight)A.pushLight(b),b.castShadow&&A.pushShadow(b);else if(b.isSprite){let qe=G.isArrayCamera?re:Q;if(!b.frustumCulled||b.intersectsFrustum(qe)){$&&He.setFromMatrixPosition(b.matrixWorld).applyMatrix4(xe);let Ne=Se.update(b),Oe=b.material;Oe.visible&&P.push(b,Ne,Oe,ne,He.z,null,G)}}else if(b.isMesh||b.isLine||b.isPoints){let qe=G.isArrayCamera?re:Q;if(!b.frustumCulled||b.intersectsFrustum(qe)){let Ne=Se.update(b),Oe=b.material;if($&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),He.copy(b.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),He.copy(Ne.boundingSphere.center)),He.applyMatrix4(b.matrixWorld).applyMatrix4(xe)),Array.isArray(Oe)){let R=Ne.groups;for(let ie=0,Rt=R.length;ie<Rt;ie++){let Ze=R[ie],bt=Oe[Ze.materialIndex];bt&&bt.visible&&P.push(b,Ne,bt,ne,He.z,Ze,G)}}else Oe.visible&&P.push(b,Ne,Oe,ne,He.z,null,G)}}}let Ue=b.children;for(let qe=0,Ne=Ue.length;qe<Ne;qe++)cs(Ue[qe],G,ne,$)}function Sn(b,G,ne,$){let{opaque:j,transmissive:Ue,transparent:qe}=b;A.setupLightsView(ne),ve===!0&&ce.setGlobalState(U.clippingPlanes,ne),$&&Re.viewport(oe.copy($)),j.length>0&&zi(j,G,ne),Ue.length>0&&zi(Ue,G,ne),qe.length>0&&zi(qe,G,ne),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function Ai(b,G,ne,$){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[$.id]===void 0){let Ze=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[$.id]=new Rn(1,1,{generateMipmaps:!0,type:Ze?ui:ni,minFilter:Cn,samples:Math.max(4,Ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pt.workingColorSpace})}let Ue=A.state.transmissionRenderTarget[$.id],qe=$.viewport||oe;Ue.setSize(qe.z*U.transmissionResolutionScale,qe.w*U.transmissionResolutionScale);let Ne=U.getRenderTarget(),Oe=U.getActiveCubeFace(),R=U.getActiveMipmapLevel();U.setRenderTarget(Ue),U.getClearColor(Y),ae=U.getClearAlpha(),ae<1&&U.setClearColor(16777215,.5),U.clear(),lt&&Xe.render(ne);let ie=U.toneMapping;U.toneMapping=is;let Rt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),A.setupLightsView($),ve===!0&&ce.setGlobalState(U.clippingPlanes,$),zi(b,ne,$),ct.updateMultisampleRenderTarget(Ue),ct.updateRenderTargetMipmap(Ue),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let bt=0,an=G.length;bt<an;bt++){let Wt=G[bt],{object:zt,geometry:ln,material:Ge,group:dn}=Wt;if(Ge.side===mn&&zt.layers.test($.layers)){let pt=Ge.side;Ge.side=Kn,Ge.needsUpdate=!0,hr(zt,ne,$,ln,Ge,dn),Ge.side=pt,Ge.needsUpdate=!0,Ze=!0}}Ze===!0&&(ct.updateMultisampleRenderTarget(Ue),ct.updateRenderTargetMipmap(Ue))}U.setRenderTarget(Ne,Oe,R),U.setClearColor(Y,ae),Rt!==void 0&&($.viewport=Rt),U.toneMapping=ie}function zi(b,G,ne){let $=G.isScene===!0?G.overrideMaterial:null;for(let j=0,Ue=b.length;j<Ue;j++){let qe=b[j],{object:Ne,geometry:Oe,group:R}=qe,ie=qe.material;ie.allowOverride===!0&&$!==null&&(ie=$),Ne.layers.test(ne.layers)&&hr(Ne,G,ne,Oe,ie,R)}}function hr(b,G,ne,$,j,Ue){ee!==null&&j.isNodeMaterial&&ee.setObject(b,j),b.onBeforeRender(U,G,ne,$,j,Ue),b.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),j.onBeforeRender(U,G,ne,$,b,Ue),j.transparent===!0&&j.side===mn&&j.forceSinglePass===!1?(j.side=Kn,j.needsUpdate=!0,U.renderBufferDirect(ne,G,$,j,b,Ue),j.side=ns,j.needsUpdate=!0,U.renderBufferDirect(ne,G,$,j,b,Ue),j.side=mn):U.renderBufferDirect(ne,G,$,j,b,Ue),b.onAfterRender(U,G,ne,$,j,Ue)}function Xo(b){let G=0;for(let ne of b)ne.texture!==null&&G++;return G}function us(b,G,ne){G.isScene!==!0&&(G=at);let $=it.get(b),j=A.state.lights,Ue=A.state.shadowsArray,qe=j.state.version,Ne=pe.getParameters(b,j.state,Ue,G,ne,A.state.lightProbeGridArray),Oe=pe.getProgramCacheKey(Ne),R=$.programs;$.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?G.environment:null,$.fog=G.fog;let ie=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;$.envMap=L.get(b.envMap||$.environment,ie),$.envMapRotation=$.environment!==null&&b.envMap===null?G.environmentRotation:b.envMapRotation,R===void 0&&(b.addEventListener("dispose",xt),R=new Map,$.programs=R,$.programVariants=new Map);let Rt=R.get(Oe);if(Rt!==void 0){if($.currentProgram===Rt&&$.lightsStateVersion===qe)return dt(b,Ne),Rt}else Ne.uniforms=pe.getUniforms(b),ee!==null&&b.isNodeMaterial&&ee.build(b,ne,Ne),b.onBeforeCompile(Ne,U),Rt=pe.acquireProgram(Ne,Oe),R.set(Oe,Rt),$.uniforms=Ne.uniforms;let Ze=$.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ze.clippingPlanes=ce.uniform),dt(b,Ne),$.needsLights=Gi(b),$.lightsStateVersion=qe,$.needsLights&&(Ze.ambientLightColor.value=j.state.ambient,Ze.sunLights.value=j.state.sun,Ze.sunLightShadows.value=j.state.sunShadow,Ze.directionalLights.value=j.state.directional,Ze.directionalLightShadows.value=j.state.directionalShadow,Ze.spotLights.value=j.state.spot,Ze.spotLightShadows.value=j.state.spotShadow,Ze.rectAreaLights.value=j.state.rectArea,Ze.ltc_1.value=j.state.rectAreaLTC1,Ze.ltc_2.value=j.state.rectAreaLTC2,Ze.pointLights.value=j.state.point,Ze.pointLightShadows.value=j.state.pointShadow,Ze.hemisphereLights.value=j.state.hemi,Ze.sunShadowMatrix.value=j.state.sunShadowMatrix,Ze.sunShadowCascade.value=j.state.sunShadowCascade,Ze.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ze.spotLightMatrix.value=j.state.spotLightMatrix,Ze.spotLightMap.value=j.state.spotLightMap,Ze.pointShadowMatrix.value=j.state.pointShadowMatrix),$.numLightProbeGrids=Xo(A.state.lightProbeGridArray),$.currentProgram=Rt,$.uniformsList=null,Rt}function fr(b,G,ne,$,j){let Ue=it.get(b),qe=Ue.currentProgram.id+","+$+","+j,Ne=Ue.programVariants.get(qe);return Ne===void 0?(Ne=us(b,G,ne),Ue.programVariants.set(qe,Ne)):(Ue.currentProgram=Ne,Ue.uniformsList=null,Ue.outputColorSpace=$,Ue.toneMapping=j),Ne}function qo(b){if(b.uniformsList===null){let G=b.currentProgram.getUniforms();b.uniformsList=ko.seqWithValue(G.seq,b.uniforms)}return b.uniformsList}function dt(b,G){let ne=it.get(b);ne.outputColorSpace=G.outputColorSpace,ne.batching=G.batching,ne.batchingColor=G.batchingColor,ne.instancing=G.instancing,ne.instancingColor=G.instancingColor,ne.instancingMorph=G.instancingMorph,ne.skinning=G.skinning,ne.morphTargets=G.morphTargets,ne.morphNormals=G.morphNormals,ne.morphColors=G.morphColors,ne.morphTargetsCount=G.morphTargetsCount,ne.numClippingPlanes=G.numClippingPlanes,ne.numIntersection=G.numClipIntersection,ne.vertexAlphas=G.vertexAlphas,ne.vertexTangents=G.vertexTangents,ne.toneMapping=G.toneMapping}function hs(b,G,ne,$,j){G.isScene!==!0&&(G=at),ct.resetTextureUnits();let Ue=G.fog,qe=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?G.environment:null,Ne=V===null?U.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Pt.workingColorSpace,Oe=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,R=L.get($.envMap||qe,Oe),ie=$.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Rt=!!ne.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ze=!!ne.morphAttributes.position,bt=!!ne.morphAttributes.normal,an=!!ne.morphAttributes.color,Wt=is;$.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Wt=U.toneMapping);let zt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,ln=zt!==void 0?zt.length:0,Ge=it.get($),dn=A.state.lights;if(ve===!0&&(me===!0||b!==se)){let Vt=b===se&&$.id===k;ce.setState($,b,Vt)}let pt=!1,si=!1;$.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==dn.state.version||j.isBatchedMesh&&Ge.batching===!1||!j.isBatchedMesh&&Ge.batching===!0||j.isBatchedMesh&&Ge.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Ge.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Ge.instancing===!1||!j.isInstancedMesh&&Ge.instancing===!0||j.isSkinnedMesh&&Ge.skinning===!1||!j.isSkinnedMesh&&Ge.skinning===!0||j.isInstancedMesh&&Ge.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ge.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ge.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ge.instancingMorph===!1&&j.morphTexture!==null||Ge.envMap!==R||$.fog===!0&&Ge.fog!==Ue||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==ce.numPlanes||Ge.numIntersection!==ce.numIntersection)||Ge.vertexAlphas!==ie||Ge.vertexTangents!==Rt||Ge.morphTargets!==Ze||Ge.morphNormals!==bt||Ge.morphColors!==an||Ge.morphTargetsCount!==ln||Ge.numLightProbeGrids!==Xo(A.state.lightProbeGridArray)?pt=!0:(Ge.outputColorSpace!==Ne||Ge.toneMapping!==Wt)&&(si=!0):(pt=!0,Ge.__version=$.version);let cn=Ge.currentProgram;(pt===!0||si===!0)&&(cn=si===!0?fr($,G,j,Ne,Wt):us($,G,j),ee&&$.isNodeMaterial&&ee.onUpdateProgram($,cn,Ge));let di=!1,pi=!1,Ei=!1,Ot=cn.getUniforms(),be=Ge.uniforms;if(Re.useProgram(cn.program)&&(di=!0,pi=!0,Ei=!0),$.id!==k&&(k=$.id,pi=!0),di||se!==b){Re.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ot.setValue(H,"projectionMatrix",b.projectionMatrix),Ot.setValue(H,"viewMatrix",b.matrixWorldInverse);let un=Ot.map.cameraPosition;un!==void 0&&un.setValue(H,Ke.setFromMatrixPosition(b.matrixWorld)),Ut.logarithmicDepthBuffer&&Ot.setValue(H,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ot.setValue(H,"isOrthographic",b.isOrthographicCamera===!0),se!==b&&(se=b,pi=!0,Ei=!0)}if(Ge.needsLights&&(dn.state.sunShadowMap.length>0&&Ot.setValue(H,"sunShadowMap",dn.state.sunShadowMap,ct),dn.state.directionalShadowMap.length>0&&Ot.setValue(H,"directionalShadowMap",dn.state.directionalShadowMap,ct),dn.state.spotShadowMap.length>0&&Ot.setValue(H,"spotShadowMap",dn.state.spotShadowMap,ct),dn.state.pointShadowMap.length>0&&Ot.setValue(H,"pointShadowMap",dn.state.pointShadowMap,ct)),j.isSkinnedMesh){Ot.setOptional(H,j,"bindMatrix"),Ot.setOptional(H,j,"bindMatrixInverse");let Vt=j.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),Ot.setValue(H,"boneTexture",Vt.boneTexture,ct))}j.isBatchedMesh&&(Ot.setOptional(H,j,"batchingTexture"),Ot.setValue(H,"batchingTexture",j._matricesTexture,ct),Ot.setOptional(H,j,"batchingIdTexture"),Ot.setValue(H,"batchingIdTexture",j._indirectTexture,ct),Ot.setOptional(H,j,"batchingColorTexture"),j._colorsTexture!==null&&Ot.setValue(H,"batchingColorTexture",j._colorsTexture,ct));let Bn=ne.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&O.update(j,ne,cn),(pi||Ge.receiveShadow!==j.receiveShadow)&&(Ge.receiveShadow=j.receiveShadow,Ot.setValue(H,"receiveShadow",j.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&G.environment!==null&&(be.envMapIntensity.value=G.environmentIntensity),be.dfgLUT!==void 0&&(be.dfgLUT.value=Jb()),pi){if(Ot.setValue(H,"toneMappingExposure",U.toneMappingExposure),Ge.needsLights&&Ku(be,Ei),Ue&&$.fog===!0&&we.refreshFogUniforms(be,Ue),we.refreshMaterialUniforms(be,$,_e,Ae,A.state.transmissionRenderTarget[b.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let Vt=w,un=0;for(let ri of A.state.lightProbeGridArray)ri.texture!==null&&(Vt.textures[un]=ri.texture,Vt.min[un]=ri.boundingBox.min,Vt.max[un]=ri.boundingBox.max,Vt.resolution[un]=ri.resolution,Vt.intensity[un]=ri.intensity,un++);for(let ri in Vt)Vt[ri].length=un;be.probesSH.value=Vt.textures,be.probesMin.value=Vt.min,be.probesMax.value=Vt.max,be.probesResolution.value=Vt.resolution,be.probesIntensity.value=Vt.intensity}ko.upload(H,qo(Ge),be,ct)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ko.upload(H,qo(Ge),be,ct),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ot.setValue(H,"center",j.center),Ot.setValue(H,"modelViewMatrix",j.modelViewMatrix),Ot.setValue(H,"normalMatrix",j.normalMatrix),Ot.setValue(H,"modelMatrix",j.matrixWorld),$.uniformsGroups!==void 0){let Vt=$.uniformsGroups;for(let un=0,ri=Vt.length;un<ri;un++){let Yo=Vt[un];ke.update(Yo,cn),ke.bind(Yo,cn)}}return cn}function Ku(b,G){b.ambientLightColor.needsUpdate=G,b.sunLights.needsUpdate=G,b.sunLightShadows.needsUpdate=G,b.directionalLights.needsUpdate=G,b.directionalLightShadows.needsUpdate=G,b.pointLights.needsUpdate=G,b.pointLightShadows.needsUpdate=G,b.spotLights.needsUpdate=G,b.spotLightShadows.needsUpdate=G,b.rectAreaLights.needsUpdate=G,b.hemisphereLights.needsUpdate=G}function Gi(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(b,G,ne){let $=it.get(b);$.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),it.get(b.texture).__webglTexture=G,it.get(b.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:ne,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,G){let ne=it.get(b);ne.__webglFramebuffer=G,ne.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(b,G=0,ne=0){V=b,N=G,F=ne;let $=null,j=!1,Ue=!1;if(b){let Ne=it.get(b);if(Ne.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(H.FRAMEBUFFER,Ne.__webglFramebuffer),oe.copy(b.viewport),he.copy(b.scissor),ge=b.scissorTest,Re.viewport(oe),Re.scissor(he),Re.setScissorTest(ge),k=-1;return}else if(Ne.__webglFramebuffer===void 0)ct.setupRenderTarget(b);else if(Ne.__hasExternalTextures)ct.rebindTextures(b,it.get(b.texture).__webglTexture,it.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let ie=b.depthTexture;if(Ne.__boundDepthTexture!==ie){if(ie!==null&&it.has(ie)&&(b.width!==ie.image.width||b.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ct.setupDepthRenderbuffer(b)}}let Oe=b.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ue=!0);let R=it.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(R[G])?$=R[G][ne]:$=R[G],j=!0):b.samples>0&&ct.useMultisampledRTT(b)===!1?$=it.get(b).__webglMultisampledFramebuffer:Array.isArray(R)?$=R[ne]:$=R,oe.copy(b.viewport),he.copy(b.scissor),ge=b.scissorTest}else oe.copy(De).multiplyScalar(_e).round(),he.copy(We).multiplyScalar(_e).round(),ge=_t;if(ne!==0&&($=W),Re.bindFramebuffer(H.FRAMEBUFFER,$)&&Re.drawBuffers(b,$),Re.viewport(oe),Re.scissor(he),Re.setScissorTest(ge),j){let Ne=it.get(b.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ne.__webglTexture,ne)}else if(Ue){let Ne=G;for(let Oe=0;Oe<b.textures.length;Oe++){let R=it.get(b.textures[Oe]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Oe,R.__webglTexture,ne,Ne)}}else if(b!==null&&ne!==0){let Ne=it.get(b.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ne.__webglTexture,ne)}k=-1};function Sl(b){let G=it.get(b);return(G.__readFormat!==b.format||G.__readType!==b.type)&&(G.__readFormat=b.format,G.__readType=b.type,G.__formatReadable=Ut.textureFormatReadable(b.format),G.__typeReadable=Ut.textureTypeReadable(b.type)),G}this.readRenderTargetPixels=function(b,G,ne,$,j,Ue,qe,Ne=0){if(!(b&&b.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=it.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&qe!==void 0&&(Oe=Oe[qe]),Array.isArray(Oe)&&(Oe=Oe[0]),Oe){let R=Re.getBoundFramebuffer(H.READ_FRAMEBUFFER);Re.bindFramebuffer(H.READ_FRAMEBUFFER,Oe);try{let ie=b.textures[Ne],Rt=ie.format,Ze=ie.type;b.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ne);let bt=Sl(ie);if(bt.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=b.width-$&&ne>=0&&ne<=b.height-j&&H.readPixels(G,ne,$,j,Te.convert(Rt),Te.convert(Ze),Ue)}finally{Re.bindFramebuffer(H.READ_FRAMEBUFFER,R)}}},this.readRenderTargetPixelsAsync=async function(b,G,ne,$,j,Ue,qe,Ne=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=it.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&qe!==void 0&&(Oe=Oe[qe]),Array.isArray(Oe)&&(Oe=Oe[0]),Oe)if(G>=0&&G<=b.width-$&&ne>=0&&ne<=b.height-j){let R=Re.getBoundFramebuffer(H.READ_FRAMEBUFFER);Re.bindFramebuffer(H.READ_FRAMEBUFFER,Oe);let ie=b.textures[Ne],Rt=ie.format,Ze=ie.type;b.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ne);let bt=Sl(ie);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let an=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,an),H.bufferData(H.PIXEL_PACK_BUFFER,Ue.byteLength,H.STREAM_READ),H.readPixels(G,ne,$,j,Te.convert(Rt),Te.convert(Ze),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),Re.bindFramebuffer(H.READ_FRAMEBUFFER,R);let Wt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await ng(H,Wt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,an),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ue),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(an),H.deleteSync(Wt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,G=null,ne=0){let $=Math.pow(2,-ne),j=Math.floor(b.image.width*$),Ue=Math.floor(b.image.height*$),qe=G!==null?G.x:0,Ne=G!==null?G.y:0;ct.setTexture2D(b,0),Re.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,ne,0,0,qe,Ne,j,Ue),Re.unbindTexture()},this.copyTextureToTexture=function(b,G,ne=null,$=null,j=0,Ue=0){let qe,Ne,Oe,R,ie,Rt,Ze,bt,an,Wt=b.isCompressedTexture?b.mipmaps[Ue]:b.image;if(ne!==null)qe=ne.max.x-ne.min.x,Ne=ne.max.y-ne.min.y,Oe=ne.isBox3?ne.max.z-ne.min.z:1,R=ne.min.x,ie=ne.min.y,Rt=ne.isBox3?ne.min.z:0;else{let Ot=Math.pow(2,-j);qe=Math.floor(b.width*Ot),Ne=Math.floor(b.height*Ot),b.isDataArrayTexture?Oe=Wt.depth:b.isData3DTexture?Oe=Math.floor(Wt.depth*Ot):Oe=1,R=0,ie=0,Rt=0}$!==null?(Ze=$.x,bt=$.y,an=$.z):(Ze=0,bt=0,an=0);let zt=Te.convert(G.format),ln=Te.convert(G.type),Ge;G.isData3DTexture?(ct.setTexture3D(G,0),Ge=H.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ct.setTexture2DArray(G,0),Ge=H.TEXTURE_2D_ARRAY):(ct.setTexture2D(G,0),Ge=H.TEXTURE_2D),Re.activeTexture(H.TEXTURE0),Re.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,G.flipY),Re.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Re.pixelStorei(H.UNPACK_ALIGNMENT,G.unpackAlignment);let dn=Re.getParameter(H.UNPACK_ROW_LENGTH),pt=Re.getParameter(H.UNPACK_IMAGE_HEIGHT),si=Re.getParameter(H.UNPACK_SKIP_PIXELS),cn=Re.getParameter(H.UNPACK_SKIP_ROWS),di=Re.getParameter(H.UNPACK_SKIP_IMAGES);Re.pixelStorei(H.UNPACK_ROW_LENGTH,Wt.width),Re.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Wt.height),Re.pixelStorei(H.UNPACK_SKIP_PIXELS,R),Re.pixelStorei(H.UNPACK_SKIP_ROWS,ie),Re.pixelStorei(H.UNPACK_SKIP_IMAGES,Rt);let pi=b.isDataArrayTexture||b.isData3DTexture,Ei=G.isDataArrayTexture||G.isData3DTexture;if(b.isDepthTexture){let Ot=it.get(b),be=it.get(G),Bn=it.get(Ot.__renderTarget),Vt=it.get(be.__renderTarget);Re.bindFramebuffer(H.READ_FRAMEBUFFER,Bn.__webglFramebuffer),Re.bindFramebuffer(H.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let un=0;un<Oe;un++)pi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,it.get(b).__webglTexture,j,Rt+un),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,it.get(G).__webglTexture,Ue,an+un)),H.blitFramebuffer(R,ie,R+qe,ie+Ne,Ze,bt,Ze+qe,bt+Ne,H.DEPTH_BUFFER_BIT,H.NEAREST);Re.bindFramebuffer(H.READ_FRAMEBUFFER,null),Re.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(j!==0||b.isRenderTargetTexture||it.has(b)){let Ot=it.get(b),be=it.get(G);Re.bindFramebuffer(H.READ_FRAMEBUFFER,K),Re.bindFramebuffer(H.DRAW_FRAMEBUFFER,X);for(let Bn=0;Bn<Oe;Bn++)pi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ot.__webglTexture,j,Rt+Bn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ot.__webglTexture,j),Ei?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,be.__webglTexture,Ue,an+Bn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,be.__webglTexture,Ue),j!==0?H.blitFramebuffer(R,ie,R+qe,ie+Ne,Ze,bt,Ze+qe,bt+Ne,H.COLOR_BUFFER_BIT,H.NEAREST):Ei?H.copyTexSubImage3D(Ge,Ue,Ze,bt,an+Bn,R,ie,qe,Ne):H.copyTexSubImage2D(Ge,Ue,Ze,bt,R,ie,qe,Ne);Re.bindFramebuffer(H.READ_FRAMEBUFFER,null),Re.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ei?b.isDataTexture||b.isData3DTexture?H.texSubImage3D(Ge,Ue,Ze,bt,an,qe,Ne,Oe,zt,ln,Wt.data):G.isCompressedArrayTexture?H.compressedTexSubImage3D(Ge,Ue,Ze,bt,an,Wt.width,Wt.height,Oe,zt,Wt.data):H.texSubImage3D(Ge,Ue,Ze,bt,an,qe,Ne,Oe,zt,ln,Wt):b.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ue,Ze,bt,qe,Ne,zt,ln,Wt.data):b.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ue,Ze,bt,Wt.width,Wt.height,zt,Wt.data):H.texSubImage2D(H.TEXTURE_2D,Ue,Ze,bt,qe,Ne,zt,ln,Wt);Re.pixelStorei(H.UNPACK_ROW_LENGTH,dn),Re.pixelStorei(H.UNPACK_IMAGE_HEIGHT,pt),Re.pixelStorei(H.UNPACK_SKIP_PIXELS,si),Re.pixelStorei(H.UNPACK_SKIP_ROWS,cn),Re.pixelStorei(H.UNPACK_SKIP_IMAGES,di),Ue===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&H.generateMipmap(Ge),Re.unbindTexture()},this.initRenderTarget=function(b){it.get(b).__webglFramebuffer===void 0&&ct.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ct.setTextureCube(b,0):b.isData3DTexture?ct.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ct.setTexture2DArray(b,0):ct.setTexture2D(b,0),Re.unbindTexture()},this.resetState=function(){N=0,F=0,V=null,Re.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}};var $b=new Float64Array(1),HA=new Int32Array($b.buffer);function id(s,e){if(e===Lf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Bo||e===ol){let t=s.getIndex();if(t===null){let r=[],o=s.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Bo)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Wg(s){let e=new Map,t=new Map,n=s.clone();return Xg(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Xg(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Xg(s.children[n],e.children[n],t)}var or=class extends ts{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ud(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new Bu(t,Lt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Bu(t,Lt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new wd(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ns.extractUrlBase(e);o=Ns.resolveURL(c,this.path)}else o=Ns.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Co(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Jg){try{o[Lt.KHR_BINARY_GLTF]=new Td(e)}catch(h){i&&i(h);return}r=JSON.parse(o[Lt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Ld(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case Lt.KHR_MATERIALS_UNLIT:o[h]=new ld;break;case Lt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Ad(r,this.dracoLoader);break;case Lt.KHR_TEXTURE_TRANSFORM:o[h]=new Ed;break;case Lt.KHR_MESH_QUANTIZATION:o[h]=new Rd;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function jb(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function gn(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ad=class{constructor(e){this.parser=e,this.name=Lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ce(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Xn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ya(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new qa(u),c.distance=h;break;case"spot":c=new Xa(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),as(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},ld=class{constructor(){this.name=Lt.KHR_MATERIALS_UNLIT}getMaterialType(){return Qi}extendParams(e,t,n){let i=[];e.color=new Ce(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Xn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,sn))}return Promise.all(i)}},cd=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=gn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},ud=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return gn(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){let n=gn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ee(r,r)}return Promise.all(i)}},hd=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return gn(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){let n=gn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},fd=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return gn(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){let n=gn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},dd=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return gn(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){let n=gn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},pd=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_SHEEN}getMaterialType(e){return gn(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){let n=gn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Xn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,sn)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},md=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return gn(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){let n=gn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},gd=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_VOLUME}getMaterialType(e){return gn(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){let n=gn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(r[0],r[1],r[2],Xn),Promise.all(i)}},xd=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_IOR}getMaterialType(e){return gn(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){let n=gn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},vd=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return gn(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){let n=gn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(r[0],r[1],r[2],Xn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,sn)),Promise.all(i)}},_d=class{constructor(e){this.parser=e,this.name=Lt.EXT_MATERIALS_BUMP}getMaterialType(e){return gn(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){let n=gn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},yd=class{constructor(e){this.parser=e,this.name=Lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return gn(this.parser,e,this.name)!==null?Yn:null}extendMaterialParams(e,t){let n=gn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Sd=class{constructor(e){this.parser=e,this.name=Lt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Md=class{constructor(e){this.parser=e,this.name=Lt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},bd=class{constructor(e){this.parser=e,this.name=Lt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Bu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(p),u,h,f,i.mode,i.filter),p})})}else return null}},wd=class{constructor(e){this.name=Lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==wi.TRIANGLES&&c.mode!==wi.TRIANGLE_STRIP&&c.mode!==wi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,p=[];for(let m of h){let y=new Qe,g=new D,v=new yn,E=new D(1,1,1),C=new Aa(m.geometry,m.material,f);for(let P=0;P<f;P++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,P),l.ROTATION&&v.fromBufferAttribute(l.ROTATION,P),l.SCALE&&E.fromBufferAttribute(l.SCALE,P),C.setMatrixAt(P,y.compose(g,v,E));let w=null;for(let P in l)if(P==="_COLOR_0"){let A=l[P];C.instanceColor=new Es(A.array,A.itemSize,A.normalized)}else if(P!=="TRANSLATION"&&P!=="ROTATION"&&P!=="SCALE"){if(w===null){let x=C.geometry;w=new Ln,w.name=x.name;for(let T in x.attributes)w.setAttribute(T,x.attributes[T]);for(let T in x.morphAttributes)w.morphAttributes[T]=x.morphAttributes[T];x.index!==null&&w.setIndex(x.index),w.morphTargetsRelative=x.morphTargetsRelative;for(let T of x.groups)w.addGroup(T.start,T.count,T.materialIndex);x.boundingBox!==null&&(w.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(w.boundingSphere=x.boundingSphere.clone()),w.drawRange.start=x.drawRange.start,w.drawRange.count=x.drawRange.count,w.userData=Object.assign({},x.userData),C.geometry=w}let A=l[P];w.setAttribute(P,new Es(A.array,A.itemSize,A.normalized))}bn.prototype.copy.call(C,m),this.parser.assignFinalMaterial(C),p.push(C)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},Jg="glTF",hl=12,qg={JSON:1313821514,BIN:5130562},Td=class{constructor(e){this.name=Lt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,hl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Jg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-hl,r=new DataView(e,hl),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===qg.JSON){let c=new Uint8Array(e,hl+o,a);this.content=n.decode(c)}else if(l===qg.BIN){let c=hl+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ad=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Id[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Id[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],p=Vo[f.componentType];c[h]=p.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(p){for(let m in p.attributes){let y=p.attributes[m],g=l[m];g!==void 0&&(y.normalized=g)}h(p)},a,c,Xn,f)})})}},Ed=class{constructor(){this.name=Lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Rd=class{constructor(){this.name=Lt.KHR_MESH_QUANTIZATION}},ku=class extends es{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,h=(n-t)/u,f=h*h,p=f*h,m=e*c,y=m-c,g=-2*p+3*f,v=p-f,E=1-g,C=v-f+h;for(let w=0;w!==a;w++){let P=o[y+w+a],A=o[y+w+l]*u,x=o[m+w+a],T=o[m+w]*u;r[w]=E*P+C*A+g*x+v*T}return r}},Qb=new yn,Cd=class extends ku{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Qb.fromArray(r).normalize().toArray(r),r}},wi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Vo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Yg={9728:$t,9729:Zt,9984:Fo,9985:Hc,9986:Qa,9987:Cn},Kg={33071:vi,33648:ho,10497:Ji},sd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Id={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},rr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},e1={CUBICSPLINE:void 0,LINEAR:wr,STEP:br},rd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function t1(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Rr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ns})),s.DefaultMaterial}function Lr(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function as(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function n1(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function i1(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function s1(s){let e,t=s.extensions&&s.extensions[Lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+od(t.attributes):e=s.indices+":"+od(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+od(s.targets[n]);return e}function od(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Pd(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function r1(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var o1=new Qe,Ld=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new jb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?(this.textureLoader=new Ha(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ka(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Co(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Lr(r,a,i),as(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Lt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Ns.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=sd[i.type],a=Vo[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Mn(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=sd[i.type],c=Vo[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,y,g;if(p&&p!==h){let v=Math.floor(f/p),E="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+v+":"+i.count,C=t.cache.get(E);C||(y=new c(a,v*p,i.count*p/u),C=new So(y,p/u),t.cache.add(E,C)),g=new Mo(C,l,f%p/u,m)}else a===null?y=new c(i.count*l):y=new c(a,f,i.count*l),g=new Mn(y,l,m);if(i.sparse!==void 0){let v=sd.SCALAR,E=Vo[i.sparse.indices.componentType],C=i.sparse.indices.byteOffset||0,w=i.sparse.values.byteOffset||0,P=new E(o[1],C,i.sparse.count*v),A=new c(o[2],w,i.sparse.count*l);a!==null&&(g=new Mn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let x=0,T=P.length;x<T;x++){let q=P[x];if(g.setX(q,A[x*l]),l>=2&&g.setY(q,A[x*l+1]),l>=3&&g.setZ(q,A[x*l+2]),l>=4&&g.setW(q,A[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=Yg[f.magFilter]||Zt,u.minFilter=Yg[f.minFilter]||Cn,u.wrapS=Kg[f.wrapS]||Ji,u.wrapT=Kg[f.wrapT]||Ji,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==$t&&u.minFilter!==Zt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(p,m){t.parse(f,p,m)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let p=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(p),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(f){return new Promise(function(p,m){let y=p;t.isImageBitmapLoader===!0&&(y=function(g){let v=new rn(g);v.needsUpdate=!0,p(v)}),t.load(Ns.resolveURL(f,r.path),y,void 0,m)})})}let h=u.then(function(f){return c===!0&&a.revokeObjectURL(l),as(f,o),f.userData.mimeType=o.mimeType||r1(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Lt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Lt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Lt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new To,Qn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new wo,Qn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Rr}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Lt.KHR_MATERIALS_UNLIT]){let h=i[Lt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Ce(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Xn),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,sn)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=mn);let u=r.alphaMode||rd.OPAQUE;if(u===rd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===rd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Qi&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ee(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Qi&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Qi){let h=r.emissiveFactor;a.emissive=new Ce().setRGB(h[0],h[1],h[2],Xn)}return r.emissiveTexture!==void 0&&o!==Qi&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,sn)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),as(h,r),t.associations.set(h,{materials:e}),r.extensions&&Lr(i,h,r),h})}createUniqueName(e){let t=tn.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Zg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=s1(c),h=i[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[Lt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Zg(new Ln,c,t),c.mode===wi.TRIANGLE_STRIP?f=f.then(p=>id(p,ol)):c.mode===wi.TRIANGLE_FAN&&(f=f.then(p=>id(p,Bo))),i[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?t1(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let p=0,m=u.length;p<m;p++){let y=u[p],g=o[p],v,E=c[p];if(g.mode===wi.TRIANGLES||g.mode===wi.TRIANGLE_STRIP||g.mode===wi.TRIANGLE_FAN||g.mode===void 0){let C=r.isSkinnedMesh===!0,w=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");C&&w===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),v=C&&w?new wa(y,E):new St(y,E),v.isSkinnedMesh===!0&&v.normalizeSkinWeights()}else if(g.mode===wi.LINES)v=new Ea(y,E);else if(g.mode===wi.LINE_STRIP)v=new Ar(y,E);else if(g.mode===wi.LINE_LOOP)v=new Ra(y,E);else if(g.mode===wi.POINTS)v=new tr(y,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(v.geometry.morphAttributes).length>0&&i1(v,r),v.name=t.createUniqueName(r.name||"mesh_"+e),as(v,r),g.extensions&&Lr(i,v,g),t.assignFinalMaterial(v),h.push(v)}for(let p=0,m=h.length;p<m;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&Lr(i,h[0],r),h[0];let f=new Pn;r.extensions&&Lr(i,f,r),t.associations.set(f,{meshes:e});for(let p=0,m=h.length;p<m;p++)f.add(h[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new In(Cu.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Mi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),as(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new Qe;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ta(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let p=i.channels[h],m=i.samplers[p.sampler],y=p.target,g=y.node,v=i.parameters!==void 0?i.parameters[m.input]:m.input,E=i.parameters!==void 0?i.parameters[m.output]:m.output;y.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",v)),l.push(this.getDependency("accessor",E)),c.push(m),u.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],p=h[1],m=h[2],y=h[3],g=h[4],v=[];for(let C=0,w=f.length;C<w;C++){let P=f[C],A=p[C],x=m[C],T=y[C],q=g[C];if(P===void 0)continue;P.updateMatrix&&P.updateMatrix();let U=n._createAnimationTracks(P,A,x,T,q);if(U)for(let z=0;z<U.length;z++)v.push(U[z])}let E=new Va(r,void 0,v);return as(E,i),E})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,o1)});for(let p=0,m=h.length;p<m;p++)u.add(h[p]);if(u.userData.pivot!==void 0&&h.length>0){let p=u.userData.pivot,m=h[0];u.pivot=new D().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new bo:c.length>1?u=new Pn:c.length===1?u=c[0]:u=new bn,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),as(u,r),r.extensions&&Lr(n,u,r),r.matrix!==void 0){let h=new Qe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Pn;n.name&&(r.name=i.createUniqueName(n.name)),as(r,n),n.extensions&&Lr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let f=l[u];f.parent!==null?r.add(Wg(f)):r.add(f)}let c=u=>{let h=new Map;for(let[f,p]of i.associations)(f instanceof Qn||f instanceof rn)&&h.set(f,p);return u.traverse(f=>{let p=i.associations.get(f);p!=null&&h.set(f,p)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}rr[r.path]===rr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(rr[r.path]){case rr.weights:u=Is;break;case rr.rotation:u=Ps;break;case rr.translation:case rr.scale:u=nr;break;default:n.itemSize===1?u=Is:u=nr;break}let h=i.interpolation!==void 0?e1[i.interpolation]:wr,f=this._getArrayFromAccessor(n);for(let p=0,m=l.length;p<m;p++){let y=new u(l[p]+"."+rr[r.path],t.array,f,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),o.push(y)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Pd(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Ps?Cd:ku;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function a1(s,e,t){let n=e.attributes,i=new li;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),a.normalized){let u=Pd(Vo[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,l=new D;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],p=f.min,m=f.max;if(p!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(m[2]))),f.normalized){let y=Pd(Vo[f.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new jn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Zg(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=Id[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Pt.workingColorSpace!==Xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Pt.workingColorSpace}" not supported.`),as(s,e),a1(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?n1(s,e.targets,t):s})}var zu={white:["\u3057\u308D","#f3efe8","#d6cfc6"],cream:["\u30AF\u30EA\u30FC\u30E0","#f2e3c6","#fff8ea"],pink:["\u30D4\u30F3\u30AF","#f3cdd2","#fff3f1"],blue:["\u307F\u305A\u3044\u308D","#c6dbe6","#f4fafc"],green:["\u307F\u3069\u308A","#cfdcc8","#f3f8ea"],lavender:["\u3075\u3058","#dccfe8","#f8f3fd"],sand:["\u3059\u306A","#d8bf92","#b8945f"],brown:["\u3061\u3083","#c39b7c","#e6cdb4"],navy:["\u3088\u305E\u3089","#5a6a96","#f4e2a2"],milk:["\u30DF\u30EB\u30AF","#f8ead9","#ffffff"]};var $g=[["\u3061\u3073\u3056\u304B\u306A",32,86,306,295],["\u3074\u304B\u3074\u304B\u30B3\u30A4",319,56,604,303],["\u3077\u304B\u3077\u304B\u30AF\u30E9\u30B2",643,54,901,317],["\u3075\u308B\u3044\u306A\u304C\u3050\u3064",947,54,1196,309],["\u304D\u3044\u308D\u3044\u30D2\u30C8\u30C7",21,342,285,602],["\u3042\u304B\u3044\u30AB\u30CB\u3055\u3093",315,363,599,597],["\u306B\u3058\u3044\u308D\u30D5\u30A3\u30C3\u30B7\u30E5",619,343,916,602],["\u3082\u3082\u3044\u308D\u30D1\u30FC\u30EB",941,344,1231,611],["\u307E\u3093\u307E\u308B\u30D5\u30B0",16,635,297,887],["\u30A6\u30A4\u30F3\u30AF\u305F\u3053",321,638,597,891],["\u307F\u3069\u308A\u306E\u3053\u304C\u3081",620,660,913,882],["\u304A\u3072\u308B\u306D\u30E9\u30C3\u30B3",938,635,1237,891],["\u304A\u3046\u3055\u307E\u30BF\u30C4\u30CE\u30B3",43,907,265,1224],["\u307B\u3057\u305E\u3089\u304F\u3058\u3089",290,922,594,1203],["\u3055\u304F\u3089\u30A6\u30FC\u30D1\u30FC",604,949,903,1210],["\u3064\u304D\u3042\u304B\u308A\u30D9\u30BF",924,918,1236,1217]];var jg={heya:{bed:[[-1.099,-1.547,0],[1.099,1.534,1.915]],moon:[[-.18,-.179,0],[.18,.179,.12]],cloud:[[-1.119,-.66,0],[1.12,.72,.099]],w_bed:[[-1.433,-.37,1.22],[1.433,0,3.935]],w_empty:[[-.77,-.27,1.5],[.77,0,3.5]],w_study:[[-1.27,-.27,1.45],[1.27,0,3.95]],w_bath:[[-.68,-.407,1.643],[.92,0,3.58]],s_bed:[[-.95,-.495,-.679],[.95,0,.58]],tub:[[-1.223,-.755,.002],[1.223,.755,1.015]],shower:[[-.333,-1.089,0],[.333,.173,4.006]],towels:[[-.92,-.44,-1.4],[.92,0,1.035]],dado:[[-2.56,-2.994,.28],[2.994,2.56,1.65]],desk:[[-1.25,-.529,0],[1.25,.46,1.12]],chair:[[-.401,-.4,-.002],[.401,.518,1.438]],books:[[-.95,-.26,0],[.95,.24,1.56]],lamp:[[-.392,-.204,0],[.195,.204,.96]],tart:[[-.345,-.343,0],[.345,.343,.419]],mug:[[-.138,-.144,0],[.24,.137,.25]],magnet:[[-.301,-.079,-.255],[.332,.005,.257]],vase:[[-.209,-.179,0],[.27,.238,.785]],bread:[[-.407,-.407,-.021],[.407,.407,.544]],wreath:[[-1.09,-.162,-.589],[1.09,-.023,.41]],boots:[[-.26,-.245,0],[.26,.195,.45]],fmat:[[-.798,-.844,0],[.86,.844,.107]],tulip:[[-.2,-.164,0],[.235,.164,1.048]],keydish:[[-.226,-.226,0],[.226,.226,.068]],starcush:[[-.418,-.112,.014],[.418,.21,.81]],teddy:[[-.334,-.368,-.004],[.334,.233,.86]],ehon:[[-.32,-.23,0],[.32,.23,.103]],alarm:[[-.197,-.112,-.008],[.197,.085,.549]],night:[[-.42,-.422,0],[.42,.34,.88]],duck:[[-.192,-.29,.009],[.192,.22,.43]],soap:[[-.205,-.205,0],[.205,.205,.169]],bottle:[[-.216,-.114,0],[.225,.139,.448]],bstool:[[-.36,-.36,-.003],[.36,.36,.627]],tbasket:[[-.347,-.347,-.021],[.347,.347,.397]],openbook:[[-.36,-.294,0],[.36,.25,.085]],pencil:[[-.133,-.122,0],[.141,.114,.524]],globe:[[-.22,-.258,0],[.218,.215,.618]],clock:[[-.35,-.126,-.35],[.35,0,.35]],potted:[[-.475,-.495,0],[.511,.452,1.334]],frame:[[-.28,-.068,-.35],[.28,0,.35]],rrug:[[-1.09,-1.09,0],[1.09,1.09,.08]],basket:[[-.451,-.428,-.021],[.451,.428,.465]],stool:[[-.355,-.353,-.003],[.355,.353,.67]],flight:[[-.28,-.279,0],[.28,.279,2.245]]},kitchen:{k_memo:[[1.12,1.511,.82],[1.45,1.525,2.169]],k_bread:[[-2.42,-1.42,.96],[-1.98,-.82,1.19]],k_fruit:[[1.05,-1.35,.92],[1.85,-.55,1.254]],k_stool1:[[.14,-1.789,-.004],[.72,-1.211,.645]],k_stool2:[[1.06,-2.619,-.004],[1.64,-2.041,.645]],k_mat:[[-1.539,-.65,0],[-.701,.95,.03]],k_frame:[[1.95,2.494,1.85],[2.55,2.56,2.45]]},genkan:{g_mat:[[-.22,1.14,0],[1.62,2.14,.045]],g_vase:[[-2.403,.841,1.3],[-2.031,1.238,2.291]],g_dish:[[-2.31,.161,1.3],[-1.99,.479,1.35]],g_photo:[[-2.301,-.68,1.299],[-2.192,-.22,1.715]],g_mirror:[[-2.56,-.32,2.16],[-2.484,.92,3.4]],g_hooks:[[-2.27,2.165,1.67],[-.72,2.56,2.965]],g_umb:[[2.16,1.761,0],[2.68,2.279,1.373]],g_boots:[[-1.521,-.098,.02],[-.98,.26,.38]],g_rug:[[-.25,-2.7,.2],[1.65,-1.66,.252]],g_slip:[[-1.557,-1.89,.192],[-1.143,-1.535,.287]]}};var Ht=2.56,Nr=2.94,Ti=(s,e,t)=>Math.max(e,Math.min(t,s)),Fs=s=>Number.isFinite(s)?s:0,Os=s=>-(s??0)*Math.PI/4,h1=(s,e="heya")=>{let[t,n]=jg[e][s];return{x:[t[0],n[0]],z:[-n[1],-t[1]],y:[t[2],n[2]]}},ft={};function Qt(s,e,t={},n="heya"){let i=h1(s,n),r=e==="wall"||e==="magnet",o=n!=="heya",a=o?r&&t.face==="left"?[-Ht,(i.y[0]+i.y[1])/2,(i.z[0]+i.z[1])/2]:r?[(i.x[0]+i.x[1])/2,(i.y[0]+i.y[1])/2,t.plane??-Ht]:[(i.x[0]+i.x[1])/2,i.y[0],(i.z[0]+i.z[1])/2]:[0,0,0],l=t.face==="left";ft[s]={kind:e,file:n,pivot:a,face:"right",hx:(i.x[1]-i.x[0])/2,hz:(i.z[1]-i.z[0])/2,h:i.y[1]-(r?a[1]:i.y[0]),cx:o?0:(i.x[0]+i.x[1])/2,cz:o?0:(i.z[0]+i.z[1])/2,w:l?(i.z[1]-i.z[0])/2:(i.x[1]-i.x[0])/2,hy:[a[1]-i.y[0],i.y[1]-a[1]],round:!1,turns:!r,...t}}var Vu=(...s)=>s;Qt("bed","floor",{top:{y:.8,x:[-.74,.74],z:[-.55,1.3]},solid:.72});Qt("moon","small",{round:!0,lamp:[0,.4,0,1]});Qt("cloud","floor",{low:!0});Qt("tub","floor",{round:!0,top:{y:1,r:.62,sx:1.45},solid:1});Qt("shower","floor",{solid:0,hx:.33,hz:.14,cz:-.03,free:!0});Qt("desk","floor",{top:{y:1.12,x:[-1.2,1.2],z:[-.42,.44]},solid:1.12,hollow:.55});Qt("chair","floor",{solid:.72,hollow:.6});Qt("books","floor",{top:{y:1.56,x:[-.9,.9],z:[-.2,.2]}});Qt("lamp","small",{hx:.18,hz:.18,cx:0,round:!0,lamp:[-.21,.74,0,1],solid:.1});for(let s of Vu("w_bed","w_empty","w_study","w_bath"))Qt(s,"wall",{window:!0,fixY:0});Qt("s_bed","wall",{shade:.3,top:{y:0,x:[-.86,.86],z:[.1,.36],wall:!0}});Qt("towels","wall");Qt("dado","fixed");for(let s of Vu("tart","mug","vase","bread","tulip","keydish","duck","soap","globe","pencil","potted"))Qt(s,"small",{round:!0});ft.mug.hx=.14;ft.vase.hx=ft.vase.hz=.15;ft.tulip.hx=ft.tulip.hz=.15;ft.potted.hx=ft.potted.hz=.3;for(let s of Vu("starcush","teddy","ehon","alarm","bottle","openbook","boots"))Qt(s,"small");ft.starcush.hx=.3;for(let s of Vu("starcush","teddy","boots"))Object.assign(ft[s],{round:!0,solid:ft[s].h*.62});Qt("magnet","magnet");Qt("wreath","wall",{arch:!0});Qt("clock","wall");Qt("frame","wall");Qt("fmat","floor",{low:!0,round:!0});Qt("rrug","floor",{low:!0,round:!0});Qt("night","floor",{top:{y:.88,x:[-.38,.38],z:[-.32,.36]}});Qt("bstool","floor",{round:!0,hollow:.5,top:{y:.63,r:.3}});Qt("stool","floor",{round:!0,hollow:.5,top:{y:.67,r:.29}});Qt("tbasket","floor",{round:!0});Qt("basket","floor",{round:!0});Qt("flight","floor",{round:!0,solid:.1,lamp:[0,1.95,0,1.5]});var On=(s,e,t,n)=>Qt(s,e,n,t);On("k_mat","floor","kitchen",{low:!0});On("k_fruit","small","kitchen",{round:!0});On("k_stool1","floor","kitchen",{round:!0,hollow:.5,top:{y:.64,r:.27}});On("k_stool2","floor","kitchen",{round:!0,hollow:.5,top:{y:.64,r:.27}});On("k_bread","small","kitchen",{solid:.18,hollow:.7});On("k_frame","wall","kitchen",{});On("k_memo","magnet","kitchen",{plane:-1.525});On("g_rug","floor","genkan",{low:!0});On("g_mat","floor","genkan",{low:!0});On("g_boots","small","genkan",{});On("g_slip","floor","genkan",{low:!0});On("g_vase","small","genkan",{round:!0});On("g_dish","small","genkan",{round:!0});On("g_photo","small","genkan",{});On("g_mirror","wall","genkan",{face:"left"});On("g_hooks","wall","genkan",{});On("g_umb","floor","genkan",{round:!0});function Qg(s,e,t){ft[s]??={kind:"small",file:"plush",pivot:[0,0,0],face:"right",hx:e,hz:e*.5,h:t,cx:0,cz:0,w:e,hy:[0,t],round:!0,plush:!0,floorOnly:e>.5,turns:!0,solid:0}}var Jt=ft,Xt=(s,e,t,n,i=0)=>({on:s,x:e,z:n,y:t,r:i}),dl={kitchen:{koron:[-.85,1.72,.74],with:["k_mat","k_fruit","k_bread","k_stool1","k_stool2","k_frame","k_memo"],tops:{counterL:{y:.96,x:[-2.5,-1.78],z:[-2.5,1.74],holes:[[-2.5,-1.7,-.62,.62]]},counterR:{y:.96,x:[-1.78,-.78],z:[-2.5,-1.78]},table:{y:.92,c:[1.45,.95],r:.86},shelf1:{y:2.5,x:[-2.5,-2.12],z:[-1.7,1.5],full:!0},shelf2:{y:3.18,x:[-2.5,-2.12],z:[-1.7,1.5],full:!0}},block:[[-Ht,-1.66,-Ht,1.84],[-1.7,.62,-Ht,-1.62],[.58,1.72,-Ht,-1.44],{c:[1.45,.95],r:.8}],door:[[-1.05,.75,2.35,3]],walls:{left:[[-1.9,1.8,0,3.75]],right:[[-Ht,1.75,0,2.62],[-1.9,.6,0,3.3],[2,2.5,2.95,3.4]]},solid:[[-Ht,-1.7,-Ht,1.76,.96],[-1.7,.6,-Ht,-1.7,.96],[.66,1.62,-Ht,-1.56,2.4],[1.05,1.85,.55,1.35,.1,1]],fridge:{x:[.72,1.56],y:[.35,2.25],z:-1.525},place:{tart:Xt("counterL",-2.12,0,-1.25),mug:Xt("table",.52,0,.22),vase:Xt("counterL",-2.1,0,-2.05),bread:Xt("counterR",-1.15,0,-2.1),magnet:{on:"fridge",u:1.14,y:2.05},k_fruit:null}},genkan:{koron:[.35,.1,.86],with:["g_rug","g_mat","g_boots","g_slip","g_vase","g_dish","g_photo","g_mirror","g_hooks","g_umb"],step:{z:1.35,y:.2},tops:{chest:{y:1.3,x:[-2.48,-1.88],z:[-1.5,.9]}},block:[[-Ht,-1.78,-1.62,1.02],[-Ht,3,1.18,1.44]],door:[[-.3,1.72,-Ht,-.55]],solid:[[-Ht,-1.84,-1.55,.95,1.3],[-Ht,3,1.35,3,.2]],arch:{u:.7,y:2.99},walls:{left:[[-1.6,1,0,1.5]],right:[[-.36,1.76,0,3.35],[2,2.5,2.95,3.4]]},place:{boots:Xt("floor",2.42,0,-1.15),fmat:Xt("floor",2.06,0,2.15),tulip:Xt("chest",-2.18,0,-.55),keydish:Xt("chest",-2.18,0,.05),wreath:{on:"right",u:.7,y:2.99}}},empty:{koron:[-.6,1,.82],with:["w_empty"],place:{w_empty:{on:"left",u:.35,y:0}}},bed:{koron:[-1.12,1.92,.74],with:["bed","moon","cloud","w_bed","s_bed"],place:{bed:Xt("floor",.3,0,-.98),moon:Xt("s_bed",.62,0,.22),cloud:Xt("floor",1.62,0,1.72,1),w_bed:{on:"left",u:.55,y:0},s_bed:{on:"right",u:-1.05,y:3.05},night:Xt("floor",1.98,0,-2.1),teddy:Xt("floor",2.4,0,-1.1,7),starcush:Xt("bed",.35,0,.1),ehon:Xt("bed",-.35,0,.75,1),alarm:Xt("night",.05,0,.02)}},bath:{koron:[-1.12,1.92,.74],with:["tub","shower","towels","w_bath"],extra:["dado"],place:{tub:Xt("floor",.42,0,-1.4),shower:Xt("floor",-.35,0,-2.36),towels:{on:"left",u:.15,y:2.45},w_bath:{on:"right",u:1.65,y:0},duck:Xt("tub",.3,0,.12),bottle:Xt("bstool",0,0,0),bstool:Xt("floor",2.2,0,.45),soap:Xt("floor",1.5,0,.55),tbasket:Xt("floor",2.45,0,-2.05)}},study:{koron:[.35,1.75,.74],with:["desk","chair","books","lamp","w_study"],place:{desk:Xt("floor",-2.02,0,-.05,6),chair:Xt("floor",-1.1,0,.25,6),books:Xt("floor",.8,0,-2.26),lamp:Xt("desk",-.92,0,-.08,6),w_study:{on:"left",u:.05,y:0},openbook:Xt("desk",.05,0,.06),pencil:Xt("desk",.55,0,-.2),globe:Xt("books",.45,0,0),clock:{on:"right",u:.8,y:3.4},potted:Xt("floor",2.38,0,-1.75)}}},f1={flight:[2.35,-1.95],basket:[2.35,.55],stool:[1.75,-.55],rrug:[1.05,1.55],potted:[2.3,-1.2],night:[2.1,-2.1],teddy:[2.4,1.5],starcush:[.6,2.4],bstool:[1.9,1.9],tbasket:[2.4,2.3],boots:[-.2,2.5],fmat:[1,1.6]},d1={frame:{on:"right",u:2.3,y:3.1},clock:{on:"right",u:-1.6,y:3.9},wreath:{on:"right",u:0,y:4.1}},Ho=(s,e,t)=>{let n=Math.cos(e),i=Math.sin(e);return{x:s[0]+t.cx*n+t.cz*i,z:s[1]-t.cx*i+t.cz*n,hx:t.hx,hz:t.hz,c:n,n:i,round:t.round}},fl=s=>Array.isArray(s)?{x:(s[0]+s[1])/2,z:(s[2]+s[3])/2,hx:(s[1]-s[0])/2,hz:(s[3]-s[2])/2,c:1,n:0,round:!1}:{x:s.c[0],z:s.c[1],hx:s.r,hz:s.r,c:1,n:0,round:!0},p1=(s,e,t)=>{let n=e-s.x,i=t-s.z;return[n*s.c-i*s.n,n*s.n+i*s.c]};function Bs(s,e,t=.03){if(s.round&&!e.round)return Bs(e,s,t);if(e.round){let[n,i]=p1(s,e.x,e.z),r=(e.hx+e.hz)/2;return s.round?Math.hypot(n,i)<(s.hx+s.hz)/2+r-t:Math.hypot(n-Ti(n,-s.hx,s.hx),i-Ti(i,-s.hz,s.hz))<r-t}for(let[n,i]of[[s,e],[e,s]])for(let r of[0,1]){let o=r?[n.n,n.c]:[n.c,-n.n],a=l=>Math.abs(l.c*o[0]-l.n*o[1])*l.hx+Math.abs(l.n*o[0]+l.c*o[1])*l.hz;if(Math.abs((s.x-e.x)*o[0]+(s.z-e.z)*o[1])>a(s)+a(e)-t)return!1}return!0}var Nd=(s,e)=>{let t=Math.abs(Math.cos(e)),n=Math.abs(Math.sin(e));return s.round?[Math.max(s.hx,s.hz),Math.max(s.hx,s.hz)]:[s.hx*t+s.hz*n,s.hx*n+s.hz*t]},Gu=class{constructor(e){this.type=e,this.R=dl[e],this.present=new Set,this.saved={}}set(e,t){this.present=new Set(e.filter(n=>ft[n])),this.saved={};for(let[n,i]of Object.entries(t??{})){let r=this.check(n,i);r&&(this.saved[n]=r)}this.seat()}seat(){let e=this.kept??{};this.kept={},this.guess={},this.deep=!0;for(let t of this.present){let n=ft[t];if(this.saved[t]||n.kind==="fixed"||n.file!=="heya"&&n.file!=="plush"||this.R.with.includes(t))continue;let i=this.fallback(t);i&&i.on!=="floor"&&i.u===void 0&&!this.top(i.on)&&(i=null);let r=e[t],o=r&&(r.on==="floor"||r.u!==void 0||this.top(r.on))&&this.clear(t,r)?r:this.nearest(t,i??{on:"floor",x:.9,z:1.7,r:0});o&&(this.saved[t]=this.kept[t]={...o})}this.deep=!1}has(e){return this.present.has(e)}top(e){let t=this.R.tops?.[e];return t||(this.has(e)?ft[e]?.top:null)}check(e,t){let n=ft[e];return!n||n.kind==="fixed"||!t?null:n.kind==="magnet"?t.on==="fridge"&&this.R.fridge?this.wallFit(e,{on:"fridge",u:Fs(t.u),y:Fs(t.y)}):["left","right"].includes(t.on)&&!this.R.fridge?this.wallFit(e,{on:t.on,u:Fs(t.u),y:Fs(t.y)}):null:n.kind==="wall"?["left","right"].includes(t.on)?this.wallFit(e,{on:t.on,u:Fs(t.u),y:Fs(t.y)}):null:t.on!=="floor"&&(n.kind==="floor"||n.floorOnly||!(this.R.tops?.[t.on]||ft[t.on]?.top)||t.on===e)?null:{on:t.on,x:Ti(Fs(t.x),-4,4),z:Ti(Fs(t.z),-4,4),r:Math.round(Fs(t.r))&7}}fallback(e){let t=ft[e],n=this.R.place?.[e];if(n&&(n.on==="floor"||n.u!==void 0||this.top(n.on))){if(n.u!==void 0)return{on:n.on,u:n.u,y:n.y};let r={on:n.on,x:n.x,z:n.z,r:n.r};return this.R.tops?.[n.on]&&(this.R.tops[n.on].c?r.x+=0:r.x=n.x),r}if(t.file!=="heya"&&t.file!=="plush"){let[r,o,a]=t.pivot;if(t.kind==="magnet")return{on:"fridge",u:r,y:o};if(t.kind==="wall")return{on:t.face,u:t.face==="left"?a:r,y:o};for(let[l,c]of Object.entries(this.R.tops??{}))if(Math.abs(c.y-o)<.08){if(c.c&&Math.hypot(r-c.c[0],a-c.c[1])<c.r+.1)return{on:l,x:r-c.c[0],z:a-c.c[1],r:0};if(c.x&&r>c.x[0]-.2&&r<c.x[1]+.2&&a>c.z[0]-.2&&a<c.z[1]+.2)return{on:l,x:r,z:a,r:0}}return{on:"floor",x:r,z:a,r:0}}if(t.kind==="magnet")return this.R.fridge?{on:"fridge",u:1.14,y:2}:{on:"right",u:1.2,y:2.4};if(t.kind==="wall")return t.arch&&this.R.arch?{on:"right",...this.R.arch}:{...d1[e]??{on:"right",u:0,y:3}};let i=f1[e];return i?{on:"floor",x:i[0],z:i[1],r:0}:null}spot(e){let t=this.saved[e];if(t&&(t.on==="floor"||t.u!==void 0||this.top(t.on)&&!this.loop(e,t.on)))return t;let n=this.fallback(e);return n&&(n.on==="floor"||n.u!==void 0||this.top(n.on))?ft[e].file!=="heya"||this.R.with.includes(e)?n:this.auto(e,n):this.auto(e,null)}loop(e,t){for(let n=t,i=0;n&&i<6;i++){if(n===e)return!0;n=this.saved[n]?.on}return!1}auto(e,t){this.guess??={};let n=[...this.present].join()+JSON.stringify(this.saved),i=this.guess[e];if(i&&i.key===n)return i.s;if(this.deep)return t??{on:"floor",x:0,z:1,r:0};this.deep=!0;let r=this.nearest(e,t??{on:"floor",x:.9,z:1.7,r:0})??t??{on:"floor",x:0,z:1,r:0};return this.deep=!1,this.guess[e]={key:n,s:r},r}floorY(e){let t=this.R.step;return t&&e>t.z?t.y:0}pose(e){let t=ft[e];if(t.kind==="fixed")return{p:[0,0,0],yaw:0,ground:0};let n=this.spot(e);if(n.on==="fridge")return{p:[n.u,n.y,this.R.fridge.z],yaw:0,wall:"right",ground:0};if(n.u!==void 0){let u=t.fixY??n.y;return{p:n.on==="left"?[-Ht,u,n.u]:[n.u,u,-Ht],yaw:n.on===t.face?0:n.on==="left"?Math.PI/2:-Math.PI/2,wall:n.on,ground:0}}let i=t.plush?0:Os(n.r);if(n.on==="floor"){let u=this.floorY(n.z);return{p:[n.x,u,n.z],yaw:i,ground:u,flip:n.r&1}}let r=this.R.tops?.[n.on];if(r)return{p:[n.x+(r.c?.[0]??0),r.y,n.z+(r.c?.[1]??0)],yaw:i,ground:r.y,flip:n.r&1};let o=this.pose(n.on),a=Math.cos(o.yaw),l=Math.sin(o.yaw),c=o.p[1]+ft[n.on].top.y;return{p:[o.p[0]+n.x*a+n.z*l,c,o.p[2]-n.x*l+n.z*a],yaw:t.plush?0:i+o.yaw,ground:c,on:n.on,flip:n.r&1}}children(e){return[...this.present].filter(t=>ft[t]?.kind==="small"&&this.spot(t).on===e)}clear(e,t){let n=ft[e];if(n.kind==="wall"||n.kind==="magnet")return this.wallClear(e,t);let i=n.plush?0:Os(t.r),r=Ho([t.x,t.z],i,n),[o,a]=Nd(n,i);if(t.on==="floor"){if(r.x-o<-Ht-.01||r.z-a<-Ht-.01||r.x+o>Nr+.08||r.z+a>Nr+.08)return!1;let l=this.R.step;if(l&&r.z-a<l.z&&r.z+a>l.z-.02&&!(n.low&&r.z-a>l.z-.1))return!1;if(n.free)return!0;for(let c of this.R.block??[])if(Bs(r,fl(c)))return!1;if(!n.low&&!n.plush){for(let c of this.R.door??[])if(Bs(r,fl(c)))return!1}if(n.plush){for(let c of this.R.door??[])if(Bs(r,fl(c)))return!1}}else if(!this.fits(e,t))return!1;for(let l of this.present){if(l===e||!ft[l]||ft[l].kind==="wall"||ft[l].kind==="magnet"||ft[l].kind==="fixed"||ft[l].free)continue;let c=this.saved[l]??(this.deep?this.R.with.includes(l)?this.fallback(l):null:this.spot(l));if(!c||c.on!==t.on)continue;let u=ft[l];if(!(u.low!==n.low&&(u.low||n.low))){if(u.low&&n.low&&t.on==="floor"){if(Bs(r,Ho([c.x,c.z],Os(c.r),u),.5))return!1;continue}if(Bs(r,Ho([c.x,c.z],u.plush?0:Os(c.r),u)))return!1}}return!0}fits(e,t){let n=ft[e],i=this.top(t.on);if(!i||i.full)return!1;let[r,o]=Nd(n,Os(t.r)),a=t.x+n.cx,l=t.z+n.cz,c=.72;return i.r?Math.hypot(a/(i.sx??1),l)+Math.max(r,o)*c<=i.r+.02:a-r*c<i.x[0]-.02||a+r*c>i.x[1]+.02||l-o*c<i.z[0]-.02||l+o*c>i.z[1]+.02?!1:!(i.holes??[]).some(u=>Bs(Ho([t.x,t.z],Os(t.r),n),fl(u)))}wallFit(e,t){let n=ft[e];if(t.on==="fridge"){let o=this.R.fridge;return{on:"fridge",u:Ti(t.u,o.x[0]+n.w*.6,o.x[1]-n.w*.6),y:Ti(t.y,o.y[0]+n.hy[0]*.6,o.y[1]-n.hy[1]*.6)}}if(n.arch&&this.R.arch&&t.on==="right"&&Math.abs(t.u-this.R.arch.u)<1.1)return{on:"right",...this.R.arch};let i=-Ht+n.w+.04,r=2.96-n.w;return{on:t.on,u:r<i?.2:Ti(t.u,i,r),y:n.fixY??Ti(t.y,.34+n.hy[0],5.02-n.hy[1])}}wallClear(e,t){if(t.on==="fridge")return!0;let n=ft[e],i=n.fixY??t.y,r=[t.u-n.w,t.u+n.w,i-n.hy[0],i+n.hy[1]],o=(a,l,c=.02)=>a[0]<l[1]-c&&a[1]>l[0]+c&&a[2]<l[3]-c&&a[3]>l[2]+c;return n.arch&&this.R.arch&&t.on==="right"&&t.u===this.R.arch.u?!0:(this.R.walls?.[t.on]??[]).some(a=>o(r,a))?!1:![...this.present].some(a=>{let l=ft[a];if(a===e||l?.kind!=="wall")return!1;let c=this.saved[a]??(this.deep&&!this.R.with.includes(a)?null:this.fallback(a));if(!c||c.on!==t.on)return!1;let u=l.fixY??c.y;return o(r,[c.u-l.w,c.u+l.w,u-l.hy[0],u+l.hy[1]])})}nearest(e,t){let n=ft[e];if(this.clear(e,t))return t;if(t.u!==void 0){if(t.on==="fridge")return t;let r=null,o=99;for(let a of["left","right"])for(let l=-Ht+n.w+.05;l<=2.96-n.w;l+=.1)for(let c=n.fixY??.34+n.hy[0];c<=(n.fixY??5.02-n.hy[1]);c+=n.fixY!==void 0?9:.14){let u={on:a,u:l,y:c},h=Math.hypot(l-t.u,c-t.y)+(a===t.on?0:5);h<o&&this.wallClear(e,u)&&(o=h,r=u)}return r}let i=(r,o,a,l,c,u)=>{let h=null,f=99;for(let p=o;p<=a;p+=u)for(let m=l;m<=c;m+=u){let y=Math.hypot(p-t.x,m-t.z);if(y<f){let g={on:r,x:p,z:m,r:t.r};this.clear(e,g)&&(f=y,h=g)}}return h};if(t.on!=="floor"){let r=this.top(t.on);if(r){let a=r.r?i(t.on,-r.r*(r.sx??1),r.r*(r.sx??1),-r.r,r.r,.06):i(t.on,r.x[0],r.x[1],r.z[0],r.z[1],.06);if(a)return a}let o=this.pose0(t);if(t={on:"floor",x:o[0],z:o[1],r:t.r},this.clear(e,t))return t}return i("floor",-Ht,Nr,-Ht,Nr,.1)}pose0(e){let t=this.R.tops?.[e.on];if(t)return[e.x+(t.c?.[0]??0),e.z+(t.c?.[1]??0)];if(!this.has(e.on))return[e.x,e.z];let n=this.pose(e.on),i=Math.cos(n.yaw),r=Math.sin(n.yaw);return[n.p[0]+e.x*i+e.z*r,n.p[2]-e.x*r+e.z*i]}find(e,t,n,i=0){let r=ft[e],o=(p,m)=>{let y=(m-t[p])/n[p];return[t[0]+n[0]*y,t[1]+n[1]*y,t[2]+n[2]*y]};if(r.kind==="magnet"&&this.R.fridge){let p=o(2,this.R.fridge.z);return this.wallFit(e,{on:"fridge",u:p[0],y:p[1]})}if(r.kind==="wall"||r.kind==="magnet"){let p=o(0,-Ht),m=o(2,-Ht),y=p[2]>-Ht&&p[2]<3,g=m[0]>-Ht&&m[0]<3,v=y&&(!g||p[2]>m[0])?"left":"right",E=v==="left"?p:m;return this.wallFit(e,{on:v,u:v==="left"?E[2]:E[0],y:E[1]})}if(r.kind==="small"&&!r.floorOnly){let p=[...Object.entries(this.R.tops??{}).filter(m=>!m[1].full).map(([m,y])=>[m,y,y.y]),...[...this.present].filter(m=>m!==e&&ft[m].top&&!this.loop(e,m)).map(m=>[m,ft[m].top,this.pose(m).p[1]+ft[m].top.y])].sort((m,y)=>y[2]-m[2]);for(let[m,y,g]of p){let v=o(1,g),E,C;if(this.R.tops?.[m])E=v[0]-(y.c?.[0]??0),C=v[2]-(y.c?.[1]??0);else{let P=this.pose(m),A=Math.cos(P.yaw),x=Math.sin(P.yaw),T=v[0]-P.p[0],q=v[2]-P.p[2];E=T*A-q*x,C=T*x+q*A}let w=Math.min(r.hx,.22)*.72;if(y.r){let P=y.sx??1,A=Math.hypot(E/P,C);if(A<y.r+.16){let x=Math.max(0,y.r-w),T=A>x?x/Math.max(A,1e-4):1;return{on:m,x:E*T,z:C*T,r:i}}}else if(E>y.x[0]-.16&&E<y.x[1]+.16&&C>y.z[0]-.16&&C<y.z[1]+.16)return{on:m,x:Ti(E,y.x[0]+w,Math.max(y.x[0]+w,y.x[1]-w)),z:Ti(C,y.z[0]+Math.min(w,(y.z[1]-y.z[0])/2),Math.max((y.z[0]+y.z[1])/2,y.z[1]-w)),r:i}}}let a=this.R.step,l=o(1,0);if(a){let p=o(1,a.y);p[2]>a.z&&(l=p)}let[c,u]=Nd(r,Os(i)),h=Ti(l[0],-Ht+c+.02,Nr-c),f=Ti(l[2],-Ht+u+.02,Nr-u);return a&&Math.abs(f-a.z)<u+.05&&(f=f>a.z||r.hz*2>1.3&&f>a.z-.3?Math.min(Nr-u,a.z+u+.06):Math.max(-Ht+u+.02,a.z-u-.06)),{on:"floor",x:h,z:f,r:i}}settle(e,t){let n=this.saved[e]??this.spot(e),i=this.nearest(e,n);return i?(this.saved[e]=i,!0):(t?this.saved[e]=t:delete this.saved[e],!1)}turn(e){let t=ft[e];if(!t?.turns||t.round&&!t.lamp&&!t.plush&&t.file==="heya"&&t.low)return!1;let n=this.spot(e);for(let i=1;i<8;i++){let r=this.nearest(e,{...n,r:n.r+i&7});if(r&&Math.hypot(r.x-n.x,r.z-n.z)<1.2&&r.on===n.on)return this.saved[e]=r,!0}return!1}koron(){let[e,t,n]=this.R.koron,i=u=>({x:u[0],z:u[1],hx:1.05*n,hz:1.05*n,c:1,n:0,round:!0}),r=[...(this.R.block??[]).map(fl),...[...this.present].filter(u=>!ft[u].low&&!ft[u].free&&["floor","small"].includes(ft[u].kind)&&this.spot(u).on==="floor").map(u=>{let h=this.spot(u);return Ho([h.x,h.z],ft[u].plush?0:Os(h.r),ft[u])})],o=u=>r.filter(h=>Bs(i(u),h,.1)).length,a=[e,t],l=o(a)*9;if(l)for(let u=-1.6;u<=1.95;u+=.15)for(let h=-1.5;h<=(this.R.step?.3:1.95);h+=.15){let f=o([u,h])*9+Math.hypot(u-e,h-t);f<l-1e-6&&(l=f,a=[u,h])}let c=[...this.present].filter(u=>ft[u].low&&this.spot(u).on==="floor"&&Bs(i(a),Ho([this.spot(u).x,this.spot(u).z],Os(this.spot(u).r),ft[u]),.5));return{x:a[0],y:this.floorY(a[1])+(c.length?.06:.02),z:a[1],scale:n}}casters(e){let t=[];for(let n of this.present){let i=ft[n];if(!i||i.kind==="fixed"||i.window||i.free||i.solid===0||e?.has(n))continue;let{p:r,yaw:o,wall:a}=this.pose(n);if(a){let h=i.face==="left"?i.hz:i.hx,f=i.face==="left"?i.hx:i.hz,p=r[1]+(i.hy[1]-i.hy[0])/2,m=a==="left";t.push({id:n,c:m?[-Ht+f,p,r[2]]:[r[0],p,r[2]+f],h:m?[f*.8,(i.hy[0]+i.hy[1])/2*.8,h*.84]:[h*.84,(i.hy[0]+i.hy[1])/2*.8,f*.8],yaw:0,round:!1,k:i.shade??.34});continue}if(i.low)continue;let l=i.solid??i.h,c=Math.cos(o),u=Math.sin(o);t.push({id:n,c:[r[0]+i.cx*c+i.cz*u,r[1]+l/2,r[2]-i.cx*u+i.cz*c],h:[i.hx*.94,l/2,i.hz*.94],yaw:o,round:i.round,k:i.hollow??1})}return t.sort((n,i)=>i.h[0]*i.h[2]-n.h[0]*n.h[2]).slice(0,24)}};var qt=2.56,en=(s,e,t)=>Math.max(e,Math.min(t,s)),tt={rug:{kind:"floor",pivot:[-.12,0,.55],r:2.05,low:!0},table:{kind:"floor",pivot:[1.62,0,-1.2],r:.98,top:1,topR:.82},dresser:{kind:"floor",pivot:[-.98,0,-2.1],r:1,box:[1,.42],top:1.36},star:{kind:"floor",pivot:[2.22,0,1.05],r:.74},pillows:{kind:"floor",pivot:[-1.5,0,1.75],r:.86},bow:{kind:"floor",pivot:[-1.75,0,.2],r:.54,at:[.85,2.32]},zabuton:{kind:"floor",pivot:[-1.7,0,1.9],r:1.18,at:[-.1,.86],low:!0,turns:!0,scale:[1.78,1.2,1.78]},andon:{kind:"small",pivot:[2.45,0,2.3],r:.27,home:"floor",at:[2.62,.02]},wagashi:{kind:"small",pivot:[1.96,1,-.84],r:.3,home:"floor",at:[1.9,1.95]},kagami:{kind:"small",pivot:[-.55,0,-.35],r:.27,home:"floor",at:[-2.1,-1.5]},kadomatsu:{kind:"floor",pivot:[-.6,0,2.2],r:.34,at:[-.8,2.58]},shimenawa:{kind:"wall",pivot:[2.2,2.1,-qt],face:"right",w:.32,h:[.66,.34],at:[1.5,4.2]},kakejiku:{kind:"wall",pivot:[1.5,1.66,-qt],face:"right",w:.5,h:[.94,1.06]},bunny:{kind:"small",pivot:[.98,2.88,-2.17],r:.36,home:"low"},dome:{kind:"small",pivot:[-.05,3.85,-2.17],r:.36,home:"up"},shelf_books:{kind:"small",pivot:[1.95,2.88,-2.155],r:.33,home:"low"},candle:{kind:"small",pivot:[2.35,2.88,-2.16],r:.18,home:"low"},diffuser:{kind:"small",pivot:[.55,3.85,-2.16],r:.17,home:"up"},plant:{kind:"shelf",pivot:[-1.5,3.85,-2.15],r:.4,home:"up"},prints:{kind:"wall",pivot:[-qt,2.5,-1.63],face:"left",w:.7,h:[.62,.86]},vine:{kind:"wall",pivot:[2.45,4.62,-qt],face:"right",w:.5,h:[1.6,.2]},garland:{kind:"wall",pivot:[.2,4.93,-qt],face:"right",w:2.36,h:[.48,.06]},curtain:{kind:"fixed",pivot:[0,0,0]},door:{kind:"wall",pivot:[0,0,0],face:"right",w:.6,h:[0,2.1],fixY:0}},m1=[[2.35,2.5],[1.65,2.6],[.95,2.6],[.25,2.62],[-.45,2.62],[-1.15,2.6],[2.6,1.75],[2.6,1.05],[2.62,.35],[-1.85,2.6],[-2.15,1.9],[-2.15,1.2],[-2.15,.5],[2.42,-.6],[2.62,-1.45],[1.62,1.75]],g1=[[2.2,1.5],[-1.75,1.95],[2.2,.1],[1.3,2.2],[-1.75,.55],[-.2,2.25]];for(let s=0;s<64;s++){let e=s&15,t=!!(s&16),n=!!(s&32),[,i,r,o,a]=$g[e],l=(e===13?1.4:.98)*(t?e===13?1.65:1.9:1)/Math.max(o-i,a-r);tt["p"+s]={kind:"small",huge:t,pivot:[0,0,0],r:(e===13?.54:.38)*(t?1.7:1),home:"floor",at:t?g1[(e+(n?3:0))%6]:m1[n?(e+8)%16:e],sprite:{iro:n,x:i-4,y:r-4,w:o-i+8,h:a-r+8,W:(o-i+8)*l,H:(a-r+8)*l}}}var x1={tart:[1.2,2.2],mug:[.7,2.5],magnet:["right",1.35,2.55],vase:[2.3,2],bread:[1.7,2.5],wreath:["right",-.3,4.35],boots:[2.55,.4],fmat:[1.5,1.9],tulip:[2.55,1.3],keydish:[.2,2.6],starcush:[-1.9,.9],teddy:[2.3,2.3],ehon:[-.6,2.5],alarm:[-1.2,2.5],night:[2.4,-.2],duck:[1.1,2.6],soap:[-.9,2.7],bottle:[2.6,1.8],bstool:[-2,2.5],tbasket:[-2.1,1.6],openbook:[1.9,1.7],pencil:[2.6,.9],globe:[2.5,2.6],clock:["right",2.35,3.7],potted:[-2.1,2.45],frame:["left",-2,3.9],rrug:[1.6,1.7],basket:[2.3,1],stool:[1.3,2.4],flight:[-2.15,-1.6]};for(let[s,e]of Object.entries(x1)){let t=Jt[s];tt["h_"+s]=typeof e[0]=="string"?{kind:"wall",pivot:[0,0,0],face:"right",w:t.w,h:t.hy,at:[e[1],e[2]],more:!0}:{kind:t.kind==="floor"?"floor":"small",pivot:[0,0,0],r:Math.max(t.hx,t.hz)*(t.round?1:.9),home:"floor",at:e,more:!0,...t.low?{low:!0}:{}},e[0]==="left"&&(tt["h_"+s].on="left")}var pl={up:{y:3.85,x:[-2.25,.5],z:[-qt,-1.8]},low:{y:2.88,x:[.2,2.68],z:[-qt,-1.8]}},v1={x:-.1,z:.86},hi=1.16,Dr=s=>Number.isFinite(s)?s:0;function _1(s){let e={};if(!s||typeof s!="object")return e;for(let[t,n]of Object.entries(s)){if(!n||typeof n!="object")continue;if(t==="koron"){e.koron={x:en(Dr(n.x),-qt,3),z:en(Dr(n.z),-qt,3)};continue}let i=tt[t];!i||i.kind==="fixed"||!(i.kind==="wall"?["left","right"]:i.kind==="floor"||i.huge?["floor"]:i.kind==="shelf"?["up","low"]:["up","low","table","dresser","floor"]).includes(n.on)||(e[t]=i.kind==="wall"?{on:n.on,u:en(Dr(n.u),-qt,3),y:en(Dr(n.y),0,5.4)}:{on:n.on,x:en(Dr(n.x),-4,4),z:en(Dr(n.z),-4,4),r:Math.round(Dr(n.r))&7})}return e}var Hu=class{constructor(){this.present=new Set,this.saved={},this.away=!1}set(e,t){this.present=new Set(e),this.saved=_1(t)}has(e){return this.present.has(e)}fallback(e){let t=tt[e],[n,i,r]=t.pivot;if(e==="door"){let o=t.w>.8;return{on:"right",u:this.has("dresser")?o?1.72:2.3:o?-1.44:-1.7,y:0}}return t.kind==="wall"?{on:t.on??t.face,u:t.at?.[0]??(t.face==="left"?r:n),y:t.at?.[1]??i}:e==="dome"&&this.has("dresser")?{on:"dresser",x:-.38,z:0,r:0}:e==="kagami"&&this.has("dresser")?{on:"dresser",x:.52,z:0,r:0}:e==="wagashi"&&this.has("table")?{on:"table",x:.34,z:.36,r:0}:{on:t.home??"floor",x:t.at?.[0]??n,z:t.at?.[1]??r,r:0}}placeDoor(){this.door=null;let e=tt.door.w,t=e<.8,n=this.saved.door??this.fallback("door"),i=t?2:2.1,r=[];for(let u of this.present){let h=tt[u];if(!(u==="door"||!h)){if(h.kind==="wall"){let f=this.spot(u);f.y-h.h[0]<i-.1&&r.push([f.on,f.u,h.w])}else if(u==="dresser"){let f=this.spot(u),[p,m]=this.floorR(u,this.pose(u).yaw);f.on==="floor"&&(f.z-m<-qt+.5&&r.push(["right",f.x,p]),f.x-p<-qt+.5&&r.push(["left",f.z,m]))}}}let o=(u,h)=>!r.some(f=>f[0]===u&&Math.abs(h-f[1])<e*(t?1:.86)+f[2]-.04)&&!(u==="left"&&Math.abs(h-.8)<1.42+e),a=null,l=99,c=(u,h)=>{let f=(u===n.on?0:6)+Math.abs(h-n.u);f<l&&o(u,h)&&(l=f,a={on:u,u:h,y:0})};if(c(n.on,n.u),!a||l>0)for(let u of["right","left"])for(let h=-qt+e+.02;h<=2.95-e;h+=.06)c(u,h);this.doorFits=!!a,this.door=a??this.fallback("door")}spot(e){if(e==="door"&&this.door)return this.door;let t=this.saved[e];return!t||(t.on==="table"||t.on==="dresser")&&!this.has(t.on)?this.fallback(e):t}pose(e){let t=tt[e];if(t.kind==="fixed")return{p:[0,0,0],yaw:0};let n=this.spot(e),i=t.fixY??n.y;if(t.kind==="wall")return{p:n.on==="left"?[-qt,i,n.u]:[n.u,i,-qt],yaw:n.on===t.face?0:n.on==="right"?-Math.PI/2:Math.PI/2,wall:n.on};let r=-(n.r??0)*Math.PI/4;if(n.on==="table"||n.on==="dresser"){let o=this.pose(n.on),a=Math.cos(o.yaw),l=Math.sin(o.yaw);return{p:[o.p[0]+n.x*a+n.z*l,tt[n.on].top,o.p[2]-n.x*l+n.z*a],yaw:t.sprite?0:r+o.yaw,flip:n.r&1}}return{p:[n.x,n.on==="floor"?0:pl[n.on].y,n.z],yaw:t.sprite?0:r,flip:n.r&1}}koron(){return this.saved.koron??v1}children(e){return[...this.present].filter(t=>tt[t]?.kind==="small"&&this.spot(t).on===e)}floorR(e,t){let n=tt[e];if(!n.box)return[n.r,n.r];let i=Math.abs(Math.cos(t)),r=Math.abs(Math.sin(t));return[n.box[0]*i+n.box[1]*r,n.box[0]*r+n.box[1]*i]}find(e,t,n,i=0){let r=tt[e],o=(u,h)=>{let f=(h-t[u])/n[u];return[t[0]+n[0]*f,t[1]+n[1]*f,t[2]+n[2]*f]};if(r.kind==="wall"){let u=o(0,-qt),h=o(2,-qt),f=u[2]>-qt&&u[2]<3,p=h[0]>-qt&&h[0]<3,m=f&&(!p||u[2]- -qt>h[0]- -qt)?"left":"right",y=m==="left"?u:h,g=m==="left"?y[2]:y[0],v={on:m,u:en(g,-qt+r.w+.06,2.94-r.w),y:en(y[1],.34+r.h[0],5.02-r.h[1])};return r.fixY!==void 0&&(v.y=r.fixY),e!=="garland"&&m==="left"&&Math.abs(v.u-.8)<1.46+r.w&&v.y-r.h[0]<4.75&&(v.u=en(.8-1.46-r.w,-qt+r.w+.02,3)),v}if(r.kind!=="floor"&&!r.huge){for(let u of["up","low"]){let h=pl[u],f=o(1,h.y);if(f[0]>h.x[0]-.35&&f[0]<h.x[1]+.35&&f[2]>h.z[0]-.5&&f[2]<h.z[1]+.45)return{on:u,x:en(f[0],h.x[0]+r.r*.8,h.x[1]-r.r*.8),z:en(f[2],h.z[0]+r.r+.02,Math.max(h.z[0]+r.r+.02,h.z[1]-r.r*.85)),r:i}}if(r.kind==="shelf"){let u=o(1,3.4),h=u[0]>.35?"low":"up",f=pl[h];return{on:h,x:en(u[0],f.x[0]+r.r,f.x[1]-r.r),z:-2.15,r:i}}for(let u of["dresser","table"]){if(!this.has(u))continue;let h=this.pose(u),f=o(1,tt[u].top),p=Math.cos(h.yaw),m=Math.sin(h.yaw),y=f[0]-h.p[0],g=f[2]-h.p[2],v=y*p-g*m,E=y*m+g*p;if(u==="table"){let C=Math.hypot(v,E),w=tt.table.topR;if(C<w+.3){let P=Math.max(0,w-r.r*.8),A=C>P?P/C:1;return{on:u,x:v*A,z:E*A,r:i}}}else if(Math.abs(v)<1.2&&Math.abs(E)<.65)return{on:u,x:en(v,-1+r.r,1-r.r),z:en(E,-.4+r.r,.4-r.r)||0,r:i}}}let a=o(1,0),[l,c]=this.floorR(e,-i*Math.PI/4);return{on:"floor",x:en(a[0],-qt+l+.06,2.97-l),z:en(a[2],-qt+c+.06,2.97-c),r:i}}koronAt(e,t){let n=-e[1]/t[1];return{x:en(e[0]+t[0]*n,-qt+hi+.1,3-hi),z:en(e[2]+t[2]*n,-qt+hi+.1,3-hi)}}fitKoron(e=[]){let t=hi*.92,n=this.koron(),i=[...this.present].filter(h=>!["wall","fixed"].includes(tt[h].kind)&&!tt[h].low&&this.spot(h).on==="floor").map(h=>{let f=this.spot(h),p=-(f.r??0)*Math.PI/4;return{x:f.x,z:f.z,r:tt[h].r*.9,box:tt[h].box,c:Math.cos(p),n:Math.sin(p)}}),r=(h,f)=>i.reduce((p,m)=>{let y=h-m.x,g=f-m.z;if(!m.box)return p+Math.max(0,t+m.r-Math.hypot(y,g)-.02);let v=y*m.c-g*m.n,E=y*m.n+g*m.c;return p+Math.max(0,t-Math.hypot(v-en(v,-m.box[0],m.box[0]),E-en(E,-m.box[1],m.box[1]))-.02)},0),o=e.filter(h=>this.has(h)&&tt[h].kind==="small"&&this.spot(h).on==="floor").map(h=>this.spot(h)),a=(h,f)=>o.filter(p=>{let m=(h+f-p.x-p.z)*.707;return m>0&&m<3.1&&Math.abs(h-f-p.x+p.z)*.707<1.45}).length,l=(h,f)=>r(h,f)*9+a(h,f)*5,c=n,u=l(n.x,n.z);if(!u)return!1;for(let h=-qt+hi+.1;h<=3-hi;h+=.12)for(let f=-qt+hi+.1;f<=3-hi;f+=.12){let p=l(h,f)+Math.hypot(h-n.x,f-n.z);p<u&&(u=p,c={x:h,z:f})}return c===n?!1:(this.saved.koron={x:c.x,z:c.z},!0)}settle(e){let t=e==="koron"?{...this.koron(),on:"floor"}:{...this.spot(e)},n=tt[e];if(e!=="koron"&&(n.kind==="wall"||n.low))return;let i=e==="koron"?hi*.92:n.r*.9,r=[...this.present].filter(o=>o!==e&&tt[o].kind!=="wall"&&tt[o].kind!=="fixed"&&!tt[o].low&&this.spot(o).on===t.on).map(o=>{let a=this.spot(o);return{x:a.x,z:a.z,r:tt[o].r*.9,box:tt[o].box,sprite:tt[o].sprite,yaw:-(a.r??0)*Math.PI/4}});e!=="koron"&&t.on==="floor"&&!this.away&&r.push({...this.koron(),r:hi*.92}),t.on==="table"&&r.push({x:-.3,z:.18,r:.34},{x:.3,z:-.3,r:.22});for(let o=0;o<24;o++){let a=!1;for(let l of r){let c=t.x-l.x,u=t.z-l.z,h=(i+l.r)*(n?.sprite&&l.sprite?.6:1),f=Math.hypot(c,u);if(l.box||n?.box){let m=l.box?l:{box:n.box,yaw:-(t.r??0)*Math.PI/4},y=l.box?i:l.r,g=Math.cos(m.yaw),v=Math.sin(m.yaw),E=l.box?1:-1,C=E*(c*g-u*v),w=E*(c*v+u*g),P=C-en(C,-m.box[0],m.box[0]),A=w-en(w,-m.box[1],m.box[1]);f=Math.hypot(P,A),h=y,f<1e-4?(c=0,u=E,f=.001):(c=E*(P*g+A*v),u=E*(-P*v+A*g))}if(f>=h-.002)continue;f<1e-4&&(c=1,u=.3,f=1.04);let p=(h-Math.min(f,h))/Math.max(f,.001);t.x+=c*p,t.z+=u*p,a=!0}if(t.on==="floor"){let[l,c]=e==="koron"?[hi,hi]:this.floorR(e,-(t.r??0)*Math.PI/4);t.x=en(t.x,-qt+l+.06,2.97-l),t.z=en(t.z,-qt+c+.06,2.97-c)}else if(pl[t.on]){let l=pl[t.on];t.x=en(t.x,l.x[0]+n.r*.8,l.x[1]-n.r*.8),t.z=en(t.z,l.z[0]+n.r*.8,-1.8)}else if(t.on==="dresser")t.x=en(t.x,-1+n.r,1-n.r),t.z=en(t.z,-.4+n.r,.4-n.r)||0;else if(t.on==="table"){let l=Math.hypot(t.x,t.z),c=tt.table.topR-n.r*.5;l>c&&(t.x*=c/l,t.z*=c/l)}if(!a)break}e==="koron"?this.saved.koron={x:t.x,z:t.z}:this.saved[e]=t}};var ar={at:[.2,.5700000000000001,1.33],scale:.58,up:.4,door:[1.54,.38,-1.22]},ks={at:[.35,.02,.1],scale:.86,door:[.7,.02,-2.05],entry:[-.6,.2,2.75],floor:.2,edge:1.35,lamps:[[2.25,3.05,-2.2,.42],[.7,2.3,-1.9,.8]]},lr=["kitchen","room","genkan","soto"],ml=["room","genkan","kitchen"],e0={kitchen:{at:[-.85,.02,1.72],scale:.74,doors:{room:[-.15,.02,2.8]},lamps:[[2.25,3.05,-2.2,.42],[.6,1.5,.5,.22]],wall:"#f8ecd6",keep:[.55,1.75,-2.555,-1.3],back:{x:1.14,w:.44,h:2.42,c:"#a3cbbc"},cell:{x:1,z:0,r:0}},room:{scale:.96,doors:{kitchen:[-1.3,.02,2.7]},cell:{x:0,z:0,r:0}},genkan:{at:ks.at,scale:ks.scale,doors:{room:ks.entry,soto:ks.door},lamps:ks.lamps,keep:[-.35,1.75,-2.555,-2.1],back:{x:.7,w:.99,h:2.22,arch:!0,c:"#c99a68"},wall:"#f5ead7",cell:{x:0,z:1,r:0}},soto:{at:ar.at,scale:ar.scale,doors:{genkan:ar.door}}},Dd="varying vec3 vN; void main(){ vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",Ud=`uniform vec3 uSky, uSun, uSunDir, uC; varying vec3 vN; void main(){ vec3 n = normalize(vN); vec3 c = uC * (uSky * (.66 + .30 * n.y) + uSun * max(0., dot(n, uSunDir)) * .8); c = mix(c, 1. - .28 * exp(-(c - .72) / .28), step(.72, c)); gl_FragColor = vec4(c, 1.);
  #include <colorspace_fragment>
}`,gl=`varying vec2 vUv; varying vec3 vR, vN;
#ifdef LEAF
varying vec3 vC;
#endif
void main(){ vUv = uv; vR = position; vN = normal;
#ifdef LEAF
  vC = color.rgb;
#endif
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,Wu=`
uniform vec3 uSky, uSun; uniform float uOn, uShadowOn, uFlat; uniform vec4 uShadow, uL1, uL2; uniform float uClip; uniform vec4 uKeep; varying vec2 vUv; varying vec3 vR, vN;
#ifdef LEAF
varying vec3 vC;
#else
uniform sampler2D tA, tS, tU;
#endif
void main(){
  if (vR.y > uClip && !(vR.y < 3.4 && vR.x > uKeep.x && vR.x < uKeep.y && vR.z > uKeep.z && vR.z < uKeep.w)) discard;      // \u51B7\u8535\u5EAB\u3068\u7384\u95A2\u306E\u30C9\u30A2\u306F\u3001\u5207\u3089\u305A\u306B\u7ACB\u3066\u3066\u304A\u304F
#ifdef LIT
  vec3 c = mix(vec3(.96, .86, .60) * (uSky * .8 + uSun * .5), vec3(1.05, .80, .42), min(1., uOn * 1.5));
#else
#ifdef LEAF
  vec3 alb = vC; float sky = vUv.x * vUv.x, sun = (1. - vUv.y) * (1. - vUv.y); sky = .40 + .60 * sky; sun = .10 + .90 * sun;      // \u82B1\u3073\u3089\u3084\u8449\u306F\u5149\u3092\u901A\u3059\u306E\u3067\u3001\u771F\u3063\u6697\u306B\u3057\u306A\u3044
#else
  vec3 alb = texture2D(tA, vUv).rgb; float sky = texture2D(tS, vUv).r, sun = texture2D(tU, vUv).r; sky *= sky; sun *= sun;
#endif
  vec2 d = vR.xz - uShadow.xz; { float q = (d.x + d.y) * .7071; d += vec2(.7071) * ((q + (1. - uFlat) * .26) / uFlat - q); } float on = clamp(vN.y, 0., 1.) * uShadowOn * (1. - smoothstep(.1, .5, abs(vR.y - .1))), ao = (1. - smoothstep(uShadow.w * .35, uShadow.w * 1.15, length(d))) * on, sh = (1. - smoothstep(uShadow.w * .5, uShadow.w * 1.2, length(d - vec2(-.40, -.62) * uShadow.w * .52))) * on;
#ifdef LEAF
  ao = sh = 0.;
#endif
  vec3 c = alb * (uSky * pow(vec3(max(sky, 1e-4)), vec3(1.02, 1.12, 1.18)) * (1. - ao * .72) * 1.06 + uSun * sun * (1. - max(sh * .8, ao * .8)) * 1.15);
  float wl = exp(-pow(length(vR - uL1.xyz), 2.) * uL1.w) + exp(-pow(length(vR - uL2.xyz), 2.) * uL2.w) * .6;
#ifndef LEAF
#ifdef INDOOR
  c += alb * vec3(1., .66, .34) * uOn * (wl * .8 + .16);
#else
  c += alb * vec3(1., .62, .28) * uOn * wl * .9;
#endif
#endif
#endif
  c = mix(c, 1. - .28 * exp(-(c - .72) / .28), step(.72, c)); gl_FragColor = vec4(c, 1.);
  #include <colorspace_fragment>
}`,t0=`
uniform vec3 uSky, uSun, uTop; uniform float uT, uOn; varying vec2 vUv; varying vec3 vR, vN;
float n2(vec2 p){ return sin(p.x * 2.1 + uT * .7 + sin(p.y * 1.7 - uT * .5) * 1.3) * sin(p.y * 2.4 - uT * .6 + sin(p.x * 1.9 + uT * .4) * 1.2); }
void main(){
  float d = vUv.x; vec3 L = uSky + uSun * .75, c = mix(vec3(.36, .70, .64), vec3(.075, .36, .38), smoothstep(0., .8, d)); float a = mix(.42, .72, smoothstep(0., .7, d));
  if (abs(vN.y) > .5) {
    float w = n2(vR.xz * 1.5) * .5 + n2(vR.zx * 2.7 + 4.) * .5, line = smoothstep(.10, .0, abs(w - .12)) * .55 + smoothstep(.05, .0, abs(w + .35)) * .3;
    c = mix(c, uTop * .9, .16) + vec3(.16, .20, .19) * line; a += line * .16; c += vec3(.5) * smoothstep(.72, .95, w) * .5;
  } else { c = vec3(.11, .42, .43) * (.86 + .3 * smoothstep(-1., -.13, vR.y)); a = .66; }
  c *= L; float wl = exp(-pow(length(vR.xz - vec2(1.9, -.4)), 2.) * .55); c += vec3(1., .62, .28) * uOn * wl * .16;
  gl_FragColor = vec4(c, a);
  #include <colorspace_fragment>
}`,n0=`attribute vec4 aSeed; uniform float uT, uAmb, uPx; varying float vA, vS; varying float vK;
void main(){ float u = fract(aSeed.x + uT * (.055 + .035 * aSeed.y)); vec3 p = vec3(-2.7 + aSeed.z * 3.2 + u * 2.2, 4.4 - u * 4.6, -2.8 + aSeed.w * 3.0 + u * 1.6); p.x += sin(uT * 1.1 + aSeed.y * 40.) * .22; p.z += cos(uT * .9 + aSeed.x * 40.) * .18;
  vA = smoothstep(0., .08, u) * (1. - smoothstep(.86, 1., u)) * uAmb; vS = uT * (1.2 + aSeed.y) + aSeed.z * 9.; vK = aSeed.w; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); gl_PointSize = uPx * (.11 + .06 * aSeed.y); }`,i0=`uniform vec3 uSky, uSun; varying float vA, vS, vK;
void main(){ vec2 p = (gl_PointCoord - .5) * 2.; float c = cos(vS), s = sin(vS); p = mat2(c, s, -s, c) * p; p.y *= 1.5 + .7 * sin(vS * 1.7); float r = length(p * vec2(1. + .35 * p.x, 1.)), a = (1. - smoothstep(.72, .9, r)) * vA; if (a < .01) discard;
  gl_FragColor = vec4(mix(vec3(.93, .50, .60), vec3(1., .78, .82), vK) * (uSky + uSun * .7), a);
  #include <colorspace_fragment>
}`,s0="varying vec2 vUv; varying vec3 vP; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",r0=`uniform sampler2D tP; uniform vec3 uSky, uSun, uWin; uniform vec3 uLampPos[2], uLampCol[2]; varying vec2 vUv; varying vec3 vP;
void main(){ vec4 t = texture2D(tP, vUv); float a = smoothstep(.35, .72, t.a); if (a < .02) discard; vec3 l = uSky * 1.0 + uSun * .42 + uWin * .08; for (int i = 0; i < 2; i++){ vec3 d = uLampPos[i] - vP; l += uLampCol[i] * 2.6 / (2.6 + dot(d, d)); }
  gl_FragColor = vec4(min(t.rgb * l, 1.), a);
  #include <colorspace_fragment>
}`,Fd="varying vec2 vUv; void main(){ float r = length(vUv - .5) * 2.; gl_FragColor = vec4(.16, .08, .05, .42 * (1. - smoothstep(.15, 1., r))); }";var o0=52,y1=8,S1=5,M1=8,b1=14,a0="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",w1="varying float vZ; varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vec4 v = viewMatrix * w; vZ = -v.z; gl_Position = projectionMatrix * v; }",Od="vec2 pack(float v){ v = clamp(v, 0., .9999) * 255.; return vec2(floor(v) / 255., fract(v)); } float unpack(vec2 p){ return (floor(p.x * 255. + .5) + p.y) / 255.; }",T1=`uniform float uId; varying float vZ; varying vec3 vW; ${Od} void main(){ gl_FragColor = vec4(pack(vZ / 30.), uId / 255., 1.); }`,l0="varying vec3 vP, vN; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = vec4(uv * 2. - 1., 0., 1.); }",A1=`
uniform sampler2D tDepth; uniform mat4 uProj; uniform vec3 uDir; uniform float uId, uMode, uW, uPick; varying vec3 vP, vN; ${Od}
float blocked(vec3 P, float bias){
  vec4 q = uProj * vec4(P, 1.); vec2 u = q.xy * .5 + .5; if (u.x < 0. || u.y < 0. || u.x > 1. || u.y > 1.) return 0.;
  float z = q.z * .5 + .5, s = 0.;
  for (int i = 0; i < 4; i++){ vec2 o = vec2(i == 0 || i == 2 ? -.6 : .6, i < 2 ? -.6 : .6) * (uMode < .5 ? 5. : 1.) / 512.; vec4 d = texture2D(tDepth, u + o); float id = floor(d.b * 255. + .5);
    if (id > .5 && !(uMode < .5 && abs(id - uId) < .5)) s += step(unpack(d.rg) * 30. + bias, z * 30.) * .25; }
  return s;
}
float pane(vec3 P){                          // \u7A93\u306E\u5F62\u306B\u306C\u3051\u305F\u5149\uFF08build.py \u306E\u578B\u7D19\u3068\u540C\u3058\u5F62\uFF09
  float t = (-3.3 - P.x) / uDir.x; if (t < 0.) return 0.; vec3 q = P + uDir * t; vec2 w = vec2(-q.z + .8, q.y); w.x = abs(w.x);
  float in1 = smoothstep(.03, .09, w.x) * (1. - smoothstep(1.03, 1.09, w.x)) * smoothstep(1.55, 1.61, w.y) * (1. - smoothstep(2.885, 2.945, w.y));
  float r = w.y > 3.34 ? length(vec2(w.x, w.y - 3.34)) : w.x; float in2 = smoothstep(.03, .09, w.x) * smoothstep(3.005, 3.065, w.y) * (1. - smoothstep(1.03, 1.09, r)); return max(in1, in2);
}
void main(){
  vec3 N = normalize(gl_FrontFacing ? vN : vN); float nl = dot(N, uDir), own = step(.5, uId);
  if (uMode < .5) { float w = max(0., nl); gl_FragColor = vec4(w * blocked(vP + N * .02, .05), w, 0., 0.) * .25; return; }        // \u7A7A\u306E\u3084\u308F\u3089\u304B\u3044\u5149
  float b = nl <= 0. ? 1. : blocked(vP + N * .035, own > .5 ? .09 : .04), v = (1. - b) * (own > .5 ? max(0., nl) : 1.); if (uMode > 1.5 && own > .5) v *= pane(vP);
  gl_FragColor = uMode < 1.5 ? vec4(0., 0., v * uW, 0.) : vec4(0., 0., 0., v * uW);
}`,E1=`
uniform sampler2D tSky, tSun, tWin, tAcc; varying vec2 vUv;
void main(){
  vec4 a = texture2D(tAcc, vUv);
  if (a.g < .002) for (int i = 0; i < 16; i++){ float t = float(i) * .7854, r = i < 8 ? 1. : 2.2; vec4 b = texture2D(tAcc, vUv + vec2(cos(t), sin(t)) * r / 1024.); if (b.g > .002) { a = b; break; } }
  float sky = a.g > .002 ? 1. - .92 * clamp(a.r / a.g, 0., 1.) : 1.; if (a.g <= .002) a.ba = vec2(1.);
  gl_FragColor = vec4(texture2D(tSky, vUv).r * sqrt(max(sky, 0.)), texture2D(tSun, vUv).r * sqrt(clamp(a.b, 0., 1.)), texture2D(tWin, vUv).r * sqrt(clamp(a.a, 0., 1.)), 1.);
}`,R1=`
uniform sampler2D tFace[6]; uniform vec3 uAt; uniform float uGain, uShadow; uniform vec4 uOut; varying vec3 vP, vN; ${Od}
float face(int i, vec2 u){ vec4 t = i == 0 ? texture2D(tFace[0], u) : i == 1 ? texture2D(tFace[1], u) : i == 2 ? texture2D(tFace[2], u) : i == 3 ? texture2D(tFace[3], u) : i == 4 ? texture2D(tFace[4], u) : texture2D(tFace[5], u); return t.b > .002 ? unpack(t.rg) * 30. : 99.; }
float near(vec3 v){                          // \u305D\u306E\u5411\u304D\u3067\u3001\u3044\u3061\u3070\u3093\u8FD1\u3044\u7269\u307E\u3067\u306E\u5965\u884C\u304D
  vec3 a = abs(v); float m; vec2 u; int i;
  if (a.x >= a.y && a.x >= a.z) { m = a.x; i = v.x > 0. ? 0 : 1; u = vec2(v.x > 0. ? v.z : -v.z, v.y); } else if (a.y >= a.z) { m = a.y; i = v.y > 0. ? 2 : 3; u = vec2(v.x, v.y > 0. ? v.z : -v.z); } else { m = a.z; i = v.z > 0. ? 4 : 5; u = vec2(v.z > 0. ? -v.x : v.x, v.y); }
  return face(i, clamp(u / m * .5 + .5, .002, .998)) - m;
}
void main(){
  vec3 v = vP - uAt, N = normalize(vN); float r2 = dot(v, v), r = sqrt(r2), nl = max(0., dot(N, -v / r)), s = 1.;
  if (uShadow > .5) { s = 0.; vec3 t1 = normalize(cross(v, vec3(.3, 1., .2))), t2 = normalize(cross(v, t1)); for (int i = 0; i < 12; i++){ float k = float(i) * 2.4, q = sqrt((float(i) + .5) / 12.) * .15; s += smoothstep(-.07, -.02, near(v * (1. - .05 / r) + N * .05 + (t1 * cos(k) + t2 * sin(k)) * q)) / 12.; } }
  float e = uGain * (nl * s / (.10 + r2) + .13 / (.8 + r2) * (.5 + .5 * s));      // 2\u3064\u76EE\u306F\u3001\u58C1\u306B\u306F\u306D\u8FD4\u3063\u3066\u5C4A\u304F\u3042\u304B\u308A
  gl_FragColor = vec4(uOut.rgb * sqrt(min(1., e)), uOut.a);
}`,C1="uniform sampler2D tA; varying vec2 vUv; void main(){ vec4 a = texture2D(tA, vUv); if (a.a < .5) for (int i = 0; i < 16; i++){ float t = float(i) * .7854, r = i < 8 ? 1. : 2.2; vec4 b = texture2D(tA, vUv + vec2(cos(t), sin(t)) * r / 1024.); if (b.a > .5) { a = b; break; } } gl_FragColor = vec4(a.rgb, 1.); }";function c0({renderer:s,tex:e,receivers:t,sunDir:n,winDir:i}){let r=[],o=Q=>(r.push(Q),Q),a={minFilter:$t,magFilter:$t,generateMipmaps:!1,colorSpace:Nn},l=!!(s.extensions.get("EXT_color_buffer_float")||s.extensions.get("EXT_color_buffer_half_float")),c={generateMipmaps:!0,minFilter:Cn,magFilter:Zt,depthBuffer:!1,colorSpace:Nn},u=o(new Rn(2048,2048,c)),h=o(new Rn(1024,1024,c)),f=o(new Rn(512,512,a)),p=o(new Rn(1024,1024,{...a,type:ui,depthBuffer:!1})),m=o(new Rn(1024,1024,{...a,depthBuffer:!1})),y=Array.from({length:6},()=>o(new Rn(256,256,a))),g=Q=>o(new ei({blending:Ds,side:mn,depthTest:!1,depthWrite:!1,...Q})),v={transparent:!0,blending:Uo,blendSrc:Oi,blendDst:Oi,blendSrcAlpha:Oi,blendDstAlpha:Oi},E=new Fi,C=new Fi,w=new Fi,P=new Fi,A={tDepth:{value:f.texture},uProj:{value:new Qe},uDir:{value:new D},uMode:{value:0},uW:{value:1}},x={tFace:{value:y.map(Q=>Q.texture)},uAt:{value:new D},uGain:{value:1},uShadow:{value:1},uOut:{value:new ht}},T=t.map(({mesh:Q,id:re,glow:ve})=>{let me={mesh:Q,id:re,glow:ve,list:[]},xe=(Ke,He)=>{let at=new St(Q.geometry,He);return at.frustumCulled=!1,at.matrixAutoUpdate=!1,at.matrixWorldAutoUpdate=!1,Ke.add(at),me.list.push(at),at};return me.cast=xe(re?E:C,g({vertexShader:w1,fragmentShader:T1,uniforms:{uId:{value:re||200}},depthTest:!0,depthWrite:!0})),ve||(me.recv=xe(w,g({vertexShader:l0,fragmentShader:A1,uniforms:{...A,uId:{value:re}},...v})),me.lamp=xe(P,g({vertexShader:l0,fragmentShader:R1,uniforms:x,...v}))),me}),q=new St(o(new qn(2,2)),null);q.frustumCulled=!1;let U=new Fi;U.add(q);let z=new Mi(-1,1,1,-1,0,1),ee=g({vertexShader:a0,fragmentShader:E1,uniforms:{tSky:{value:e.sky},tSun:{value:e.sun},tWin:{value:e.win},tAcc:{value:p.texture}}}),W=g({vertexShader:a0,fragmentShader:C1,uniforms:{tA:{value:m.texture}}}),K=new Mi(-4.6,4.6,4.6,-4.6,0,30),X=new In(90,1,.02,30),N=new D(.2,2.3,.2),F=new D,V=new Ce(0,0,0),k=[];for(let Q=0;Q<o0;Q++){let re=(Q+.5)/o0*.97+.02,ve=Q*2.39996,me=Math.sqrt(1-re*re);k.push([0,new D(Math.cos(ve)*me,re,Math.sin(ve)*me),1])}let se=(Q,re,ve,me)=>{let xe=new D().crossVectors(Q,new D(0,1,0)).normalize(),Ke=new D().crossVectors(Q,xe);for(let He=0;He<re;He++){let at=He*2.39996,lt=Math.sqrt((He+.5)/re)*ve;k.push([me,Q.clone().addScaledVector(xe,Math.cos(at)*lt).addScaledVector(Ke,Math.sin(at)*lt).normalize(),1/re])}};se(n,y1,.085,1),se(i,S1,.025,2);let oe=[[[1,0,0],[0,1,0]],[[-1,0,0],[0,1,0]],[[0,1,0],[0,0,1]],[[0,-1,0],[0,0,-1]],[[0,0,1],[0,1,0]],[[0,0,-1],[0,1,0]]],he=o(new Qs(new Uint8Array(4),1,1));he.needsUpdate=!0;let ge=-1,Y=[],ae=new Set,ye=!l,Ae=(Q,re,ve,me)=>{s.setRenderTarget(Q),me&&(s.setClearColor(0,0),s.clear()),s.render(re,ve)};function _e(Q){let re=s.autoClear;s.autoClear=!1;try{Q()}finally{s.setRenderTarget(null),s.autoClear=re,s.setClearColor(0,0)}}function ze(){for(let Q of T)for(let re of Q.list)re.matrixWorld.copy(Q.mesh.matrix),re.visible=Q.id===0||Q.mesh.visible&&!ae.has(Q.id)}function Et(){s.setRenderTarget(m),s.setClearColor(0,0),s.clear();let Q=Y.filter(re=>!ae.has(re.id));x.uGain.value=0,x.uShadow.value=0,x.uOut.value.set(0,0,0,1),x.uAt.value.set(0,9,0),Ae(m,P,z,!1);for(let re of Q){if(x.uAt.value.copy(re.at),x.uGain.value=re.gain,x.uShadow.value=re.shadow?1:0,x.uOut.value.set(re.ch===0?1:0,re.ch===1?1:0,re.ch===2?1:0,0),re.shadow){let ve=T.filter(me=>me.id===re.id&&(me.glow||re.selfHide));for(let me of ve)me.cast.visible=!1;X.position.copy(re.at),oe.forEach(([me,xe],Ke)=>{X.up.set(...xe),X.lookAt(F.set(...me).add(re.at)),X.updateMatrixWorld(),Ae(y[Ke],E,X,!0),Ae(y[Ke],C,X,!1)});for(let me of ve)me.cast.visible=me.mesh.visible&&!ae.has(me.id)}Ae(m,P,z,!1)}q.material=W,Ae(h,U,z,!0)}function De(){ze(),s.setRenderTarget(p),s.setClearColor(0,0),s.clear(),ge=0}function We(Q){for(;Q>0&&ge<k.length;Q--,ge++){let[re,ve,me]=k[ge];K.position.copy(N).addScaledVector(ve,b1),K.up.set(0,1,0),Math.abs(ve.y)>.98&&K.up.set(1,0,0),K.lookAt(N),K.updateMatrixWorld(),K.updateProjectionMatrix(),Ae(f,E,K,!0),A.uProj.value.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),A.uDir.value.copy(ve),A.uMode.value=re,A.uW.value=me,Ae(p,w,z,!1)}return ge>=k.length?(q.material=ee,Ae(u,U,z,!0),Et(),ge=-1,!0):!1}function _t(){s.setRenderTarget(p),s.setClearColor(0,0),s.clear(),ee.uniforms.tAcc.value=he,q.material=ee,Ae(u,U,z,!0),ze(),Et()}return{light:u,lamp:h,get busy(){return ge>=0},refresh(Q,re,ve=!1){if(Y=Q,ae=new Set(re??[]),ye){_e(_t);return}_e(()=>{De(),ve&&We(999)})},step(){if(ge<0)return!1;let Q;return _e(()=>{Q=We(M1)}),Q},dispose(){for(let Q of r)Q.dispose()}}}var ls=24,I1=new D(0,1,0),P1=new D(.6496,.3949,.6496),u0={mint:"#b9dcc8",berry:"#f2b9c4",sky:"#bfd7ea",lav:"#d6c6ea",cream:"#f6e6c4",white:"#f6f2ea",sage:"#a9bfa2",honey:"#e2b878"},Bd={cab:[.4331,.6651,.5655],fridge:[.4586,.7061,.5997],panel:[.4191,.5367,.3958],door:[.2376,.4028,.3409],dado:[1,1,1]},L1={c_lav:["#f0e8ee","#cdbce0"],c_blue:["#eff0ee","#bccfe6"],c_apricot:["#fbf1df","#f0c092"],c_pink:["#faede6","#edbdc0"],c_mint:["#f3f3e6","#b7d5c3"]},N1={kitchen:[[.9245,.8676,.7584],[.4478,.6587,.567]],genkan:[[.8508,.78,.6675],[.6305,.3937,.2949]]},D1=`uniform mat4 uRoomInv; varying vec2 vUv; varying vec3 vR, vN, vL;
void main(){ vUv = uv; vL = position; mat4 m = uRoomInv * modelMatrix; vR = (m * vec4(position, 1.)).xyz; vN = normalize(mat3(m) * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,Xu="uniform float uClip; uniform vec4 uKeep; bool cut(vec3 p){ return p.y > uClip && !(p.y < 3.4 && p.x > uKeep.x && p.x < uKeep.y && p.z > uKeep.z && p.z < uKeep.w); }",qu=`c = mix(c, 1. - .28 * exp(-(c - .72) / .28), step(.72, c)); gl_FragColor = vec4(c, 1.);
#include <colorspace_fragment>
`,U1=`
uniform sampler2D tA, tS, tU; uniform vec3 uSky, uSun, uWin, uSunDir, uMul; uniform float uOn, uShadowOn, uFlat; uniform vec4 uShadow, uL1, uL2; varying vec2 vUv; varying vec3 vR, vN, vL; ${Xu}
uniform vec4 uBoxA[${ls}], uBoxB[${ls}]; uniform vec2 uBoxC[${ls}]; uniform int uBoxN, uSelf; uniform vec4 uPane, uPaneB, uLamp[3];
#ifdef WALL
uniform sampler2D tWallL, tWallR; uniform vec3 uBaseL, uInkL, uBaseR, uInkR; uniform vec2 uPaper, uFull;
#endif
#ifdef FLOOR
uniform sampler2D tFloor; uniform float uLaid;
#endif
float through(vec3 q, vec3 s, vec3 h, float round_){                // \u5149\u306E\u3059\u3058\u304C\u3001\u305D\u306E\u7269\u306B\u5F53\u305F\u308B\u304B\uFF08\u3075\u3061\u306F\u5C11\u3057\u307C\u304B\u3059\uFF09
  if (round_ > .5) { vec3 a = q / h, b = s / h; float t = -dot(a, b) / dot(b, b); return t > 0. ? 1. - smoothstep(.80, 1.14, length(a + b * t)) : 0.; }
  vec3 m = 1. / s, n = m * q, k = abs(m) * h, a = -n - k, b = -n + k; float t0 = max(max(a.x, a.y), a.z), t1 = min(min(b.x, b.y), b.z); return t1 > 0. ? smoothstep(-.10, .13, t1 - max(t0, 0.)) : 0.;
}
vec2 around(vec3 P, vec3 N){                                        // x=\u307E\u308F\u308A\u306E\u7269\u3067\u7A7A\u304C\u304B\u304F\u308C\u308B\u5206  y=\u65E5\u3056\u3057\u304C\u3055\u3048\u304E\u3089\u308C\u308B\u5206
  float occ = 1., sun = 0.;
  for (int i = 0; i < ${ls}; i++){
    if (i >= uBoxN) break; if (i == uSelf) continue; vec4 A = uBoxA[i], B = uBoxB[i]; vec3 q = P - A.xyz, h = B.xyz; float R = length(h); if (dot(q, q) > (R * 2. + .5) * (R * 2. + .5)) continue;
    vec2 C = uBoxC[i]; mat2 r = mat2(A.w, B.w, -B.w, A.w); q.xz = r * q.xz; vec3 s = uSunDir, n = N; s.xz = r * s.xz; n.xz = r * n.xz; float d; vec3 to;
    if (C.x > .5) { float l = length(q.xz), rr = (h.x + h.z) * .5; vec2 e = max(vec2(l - rr, abs(q.y) - h.y), 0.); d = length(e); to = vec3(-q.xz / max(l, 1e-3) * e.x, -sign(q.y) * e.y).xzy; } else { vec3 e = max(abs(q) - h, 0.); d = length(e); to = -e * sign(q); }
    float a = clamp(h.y * .85, .10, .46), f = mix(1., clamp(dot(n, to / max(d, 1e-4)) + .55, 0., 1.), smoothstep(.0, .14, d));
    occ *= 1. - exp(-d / a * 2.3) * f * C.y * .64; sun = max(sun, through(q, s, h, C.x) * C.y);
  }
  return vec2(1. - occ, sun);
}
float pane(vec3 P, vec3 N, out float nl){                           // \u7A93\u306E\u5F62\u306B\u306C\u3051\u3066\u3001\u5E8A\u3084\u5BB6\u5177\u306B\u843D\u3061\u308B\u3042\u304B\u308A
  bool left = uPaneB.x < 1.5; vec3 d = normalize(left ? vec3(-.86, 1., .22) : vec3(.22, 1., -.86)); nl = max(0., dot(N, d)); if (nl <= 0.) return 0.;
  float t = left ? (-2.95 - P.x) / d.x : (-2.95 - P.z) / d.z; if (t < 0.) return 0.; vec3 q = P + d * t; vec2 w = vec2(left ? q.z : q.x, q.y) - uPane.xy, a = abs(w), h = uPane.zw; float s = .05, m;
  if (uPaneB.w > .5) m = 1. - smoothstep(h.x - s, h.x + s, length(w)); else { m = (1. - smoothstep(h.x - s, h.x + s, a.x)) * (1. - smoothstep(h.y - s, h.y + s, a.y)); if (uPaneB.w < -.5 && w.y > h.y - h.x) m *= 1. - smoothstep(h.x - s, h.x + s, length(w - vec2(0., h.y - h.x))); }
  if (m < .01) return 0.; vec2 g = (w / h * .5 + .5) * uPaneB.yz, l = abs(fract(g + .5) - .5) / uPaneB.yz * h * 2.; vec2 in_ = step(vec2(.4), g) * step(g, uPaneB.yz - .4); m *= mix(1., smoothstep(.015, .075, l.x), in_.x) * mix(1., smoothstep(.015, .075, l.y), in_.y);
  for (int i = 0; i < ${ls}; i++){ if (i >= uBoxN) break; if (i == uSelf) continue; vec4 A = uBoxA[i], B = uBoxB[i]; vec3 v = P - A.xyz, e = d; mat2 r = mat2(A.w, B.w, -B.w, A.w); v.xz = r * v.xz; e.xz = r * e.xz; m *= 1. - through(v, e, B.xyz, uBoxC[i].x) * uBoxC[i].y; }
  return m;
}
void main(){
  if (cut(vR)) discard; vec3 N = normalize(vN), alb = texture2D(tA, vUv).rgb * uMul; float sky = texture2D(tS, vUv).r, sun = texture2D(tU, vUv).r; sky *= sky; sun *= sun;
#ifdef TINT
  if (uMul.r + uMul.g + uMul.b < 2.99) { vec3 t = texture2D(tA, vUv).rgb; float g = dot(t, vec3(.3333)); alb = mix(t, uMul * min(1.12, g / .56), smoothstep(.02, .20, t.b - t.r)); }      // \u304A\u3075\u308D\u306E\u30BF\u30A4\u30EB\uFF1A\u8272\u306E\u3064\u3044\u305F\u30BF\u30A4\u30EB\u3060\u3051\u3092\u5857\u308A\u304B\u3048\u3001\u767D\u3044\u30BF\u30A4\u30EB\u306F\u767D\u3044\u307E\u307E
#endif
#ifdef WALL
  { bool left = vR.x < -2.55, inner = (left ? vN.x > .7 : vN.z > .7) && vR.y < 5.2; if ((left ? uPaper.x : uPaper.y) > .5) { vec2 q = vec2(left ? vR.z : vR.x, -vR.y) / 2.8; vec4 k = left ? texture2D(tWallL, q) : texture2D(tWallR, q); alb = left ? uBaseL : uBaseR; if (inner) alb = (left ? uFull.x : uFull.y) > .5 ? mix(alb, pow(k.rgb, vec3(2.2)), k.a) : mix(alb, left ? uInkL : uInkR, k.r) * (1. + (k.g - .5) * 1.6); } }
#endif
#ifdef FLOOR
#ifdef DECK
#define FL_SIDE texture2D(tFloor, (vR.xz + 2.56) / 5.6).rgb * .86
#else
#define FL_SIDE vec3(.80, .69, .52)
#endif
  if (uLaid > .5) alb = N.y > .5 ? texture2D(tFloor, (vR.xz + 2.56) / 5.6).rgb : FL_SIDE;
#endif
#ifdef EDGE
  if (N.y > .5 && abs(vR.y + .012) < .03 && max(vR.x, vR.z) > 2.9) { alb = vec3(.86, .77, .62); sky = max(sky, .80); }      // \u30BF\u30A4\u30EB\u3068\u624B\u524D\u306E\u3075\u3061\u306E\u9593\uFF1A\u713C\u3044\u305F\u7D75\u3067\u306F\u5F71\u306E\u4E2D\u306A\u306E\u3067\u3001\u3075\u3061\u306E\u8272\u3067\u3064\u306A\u3050
#endif
#ifdef MOVE
  sky *= 1. - .20 * exp(-(vR.x + 2.56) / 1.3) - .20 * exp(-(vR.z + 2.56) / 1.3); sun = max(0., dot(N, uSunDir)) * smoothstep(.10, .78, sky);      // \u5411\u304D\u3092\u304B\u3048\u3089\u308C\u308B\u7269\u306F\u3001\u65E5\u3056\u3057\u3060\u3051\u305D\u306E\u5834\u3067\u8A08\u7B97\u3059\u308B
#endif
  vec2 d = vR.xz - uShadow.xz; { float q = (d.x + d.y) * .7071; d += vec2(.7071) * ((q + (1. - uFlat) * .26) / uFlat - q); } float on = clamp(N.y, 0., 1.) * uShadowOn * (1. - smoothstep(.1, .5, abs(vR.y - .1))), ao = (1. - smoothstep(uShadow.w * .35, uShadow.w * 1.15, length(d))) * on, sh = (1. - smoothstep(uShadow.w * .5, uShadow.w * 1.2, length(d - vec2(-.40, -.62) * uShadow.w * .52))) * on;
  vec2 near = around(vR + N * .012, N); float open = (1. - ao * .72) * (1. - near.x);
  vec3 c = alb * (uSky * pow(vec3(max(sky, 1e-4)), vec3(1.02, 1.12, 1.18)) * open * 1.06 + uSun * sun * (1. - max(max(sh, near.y) * .8, ao * .8)) * 1.15);
  if (uPaneB.x > .5) { float nl, m = pane(vR + N * .02, N, nl); c += alb * (uWin * 1.35 + uSun * .34) * m * nl * (1. - ao); }
  float wl = exp(-pow(length(vR - uL1.xyz), 2.) * uL1.w) + exp(-pow(length(vR - uL2.xyz), 2.) * uL2.w) * .6, near_ = 0.;
  for (int i = 0; i < 3; i++) { vec4 L = uLamp[i]; if (L.w <= 0.) continue; vec3 v = L.xyz - vR; float r2 = dot(v, v); near_ += L.w * (max(0., dot(N, v / sqrt(r2 + 1e-3))) * .62 / (.42 + r2) + .20 / (.9 + r2)); }
  c += alb * vec3(1., .66, .34) * uOn * (wl * .8 + .16 + near_) * (1. - near.x * .6);
  ${qu}}`,h0=`uniform vec3 uSky, uSun, uDay; uniform float uOn; varying vec3 vR, vN, vL; ${Xu} void main(){ if (cut(vR)) discard; vec3 day = uDay * (uSky * .8 + uSun * .5), on = vec3(1.05, .80, .42);
#ifdef ROUND
  { vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N; float nv = clamp(dot(N, vec3(.6496, .3949, .6496)), 0., 1.); day *= vec3(1.) - vec3(.16, .22, .34) * pow(1. - nv, 1.4) - .10 * max(0., -N.y); on = mix(vec3(1., .72, .32), vec3(1.06, .92, .62), pow(nv, .8)); }
#endif
  vec3 c = mix(day, on, min(1., uOn * 1.5)); ${qu}}`,F1=`uniform vec3 uSky, uSun, uSunDir; uniform float uOn; varying vec3 vR, vN, vL; ${Xu}
void main(){ if (cut(vR)) discard; vec3 N = normalize(vN), V = vec3(.6496, .3949, .6496); float f = pow(1. - clamp(dot(N, V), 0., 1.), 1.8), k = max(0., dot(N, uSunDir)); vec3 tint = mix(vec3(.80, .89, .98), vec3(.98, .90, .97), .5 + .5 * sin(vL.x * 9. + vL.z * 7. + N.x * 2.)), c = mix(vec3(.93, .965, 1.), tint, .35 + .5 * f) * (uSky * (.80 + .16 * N.y) + uSun * (.18 + k * .36) + vec3(1., .66, .34) * uOn * .24);      // \u6CE1\uFF1A\u3046\u3059\u3044\u8679\u8272\u304C\u307E\u3056\u3063\u305F\u3001\u3084\u308F\u3089\u304B\u3044\u767D
  c += (uSky + uSun) * (smoothstep(.955, .99, dot(N, normalize(uSunDir + V))) * .40 + f * .10); ${qu}}`,O1=`uniform vec3 uSky, uSun, uTop, uBot; uniform float uStars; varying vec3 vR, vN, vL; ${Xu} float h1(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
void main(){ if (cut(vR)) discard; vec2 p = vec2(vL.x, vL.y); vec3 g = mix(vec3(.38, .56, .16), vec3(.90, .88, .46), smoothstep(1.6, 3.7, p.y + .25 * sin(p.x * 2.3)));                  // \u7A93\u306E\u5916\uFF1A\u307C\u3093\u3084\u308A\u3057\u305F\u5EAD\u306E\u6728\u3082\u308C\u65E5
  for (int k = 0; k < 2; k++){ float s = k == 0 ? 3.1 : 5.3; vec2 q = p * s + float(k) * 7.3, id = floor(q), f = fract(q) - .5; float r = .26 + .20 * h1(id + 3.), e = 1. - smoothstep(r - .16, r + .04, length(f - (vec2(h1(id), h1(id + 9.)) - .5) * .34)); float w = h1(id + 5.); g = mix(g, w > .55 ? vec3(1., .97, .74) : w > .25 ? vec3(.74, .82, .34) : vec3(.36, .56, .20), e * .55); }
  float l = dot(uSky + uSun * .6, vec3(.3, .5, .2)); vec3 c = g * (uSky * .66 + uSun * .80); c = mix(c, mix(uBot, uTop, smoothstep(1.7, 3.6, p.y)) * (.4 + .6 * l), mix(.10, .62, uStars));
  { vec2 q = p * 5., id = floor(q), f = fract(q) - .5 - (vec2(h1(id), h1(id + 7.)) - .5) * .6; c += vec3(1., .96, .82) * step(.72, h1(id + 3.)) * (1. - smoothstep(.02, .12, length(f))) * uStars; } ${qu}}`;function f0({load:s,M:e,keep:t,Spring:n,light:i,clip:r,lampOn:o,sky:a,paper:l,colors:c,camQ:u,halo:h,blob:f,plush:p,tinted:m,isDead:y,wake:g}){let v={},E={},C={},w=new Ce(1,1,1),P=async(X,N)=>{let F=await createImageBitmap(await s(X),{colorSpaceConversion:"none",premultiplyAlpha:"none"});if(y())throw F.close?.(),Error("\u7D42\u4E86");let V=t(new rn(F));return V.flipY=!1,V.generateMipmaps=!0,V.minFilter=Cn,V.magFilter=Zt,V.anisotropy=N?4:1,V.colorSpace=N?sn:Nn,V.needsUpdate=!0,t({dispose:()=>F.close?.()}),V},A=X=>v[X]??=(async()=>{let[N,F,V,k]=await Promise.all([s(X+".glb").then(he=>he.arrayBuffer()),P(X+"_albedo.webp",!0),P(X+"_sky.webp"),P(X+"_sun.webp")]),se=await new or().parseAsync(N,""),oe={};if(y())throw Error("\u7D42\u4E86");return se.scene.updateMatrixWorld(!0),se.scene.traverse(he=>{if(he.isMesh){let ge=he.geometry;m(ge);for(let[Y,ae]of Object.entries(ge.attributes))if(!(ae.array instanceof Float32Array)){let ye=new Float32Array(ae.count*ae.itemSize);for(let Ae=0;Ae<ae.count;Ae++)for(let _e=0;_e<ae.itemSize;_e++)ye[Ae*ae.itemSize+_e]=ae.getComponent(Ae,_e);ge.setAttribute(Y,new Mn(ye,ae.itemSize))}ge.applyMatrix4(he.matrixWorld),t(ge),ge.computeBoundingBox(),oe[he.name.replace(/\./g,"")]=ge}}),E[X]={geo:oe,tex:{tA:{value:F},tS:{value:V},tU:{value:k}}}})().catch(N=>{throw delete v[X],N}),x=X=>new Ce(X),T=(X,N)=>{if(!u0[N])return w;let F=x(u0[N]),V=Bd[X];return new Ce(F.r/V[0],F.g/V[1],F.b/V[2])};class q{constructor(N,F,V,k,se={value:0}){this.id=N,this.type=F,this.group=V,this.items={},this.lifts={},this.high=!1,this.held="",this.main=F==="main",this.layout=this.main?null:new Gu(F);let oe=ge=>Array.from({length:ge},()=>new ht),he=k?.lamps??[[0,-9,0,9],[0,-9,0,9]];this.u={...i,uRoomInv:{value:new Qe},uClip:r,uKeep:{value:new ht(...k?.keep??[9,9,9,9])},uShadowOn:se,uL1:{value:new ht(...he[0])},uL2:{value:new ht(...he[1])},uBoxA:{value:oe(ls)},uBoxB:{value:oe(ls)},uBoxC:{value:Array.from({length:ls},()=>new Ee)},uBoxN:{value:0},uPane:{value:new ht},uPaneB:{value:new ht},uLamp:{value:oe(3)},uMul:{value:w}},this.wall={tWallL:{value:null},tWallR:{value:null},uBaseL:{value:new Ce},uInkL:{value:new Ce},uBaseR:{value:new Ce},uInkR:{value:new Ce},uPaper:{value:new Ee},uFull:{value:new Ee}},this.floor={floor:{tFloor:{value:null},uLaid:{value:0}},deck:{tFloor:{value:null},uLaid:{value:0}}},this.zone={},this.out=[0,1].map(()=>({value:new Ce(k?.wall??"#f3e9d8")})),this.wallHex=k?.wall??"#f3e9d8",this.mats=[],this.index={},this.lit=this.mat({fragmentShader:h0,uniforms:{...this.u,uDay:{value:new Ce(.96,.86,.6)}}}),this.glow=this.mat({fragmentShader:h0,uniforms:{...this.u,uClip:{value:99},uDay:{value:new Ce(1.02,.97,.84)}},defines:{ROUND:1},side:mn}),this.foam=this.mat({fragmentShader:F1,uniforms:{...this.u,uClip:{value:99}}}),this.glass=this.mat({fragmentShader:O1,uniforms:{...this.u,uTop:a.uTop,uBot:a.uBot,uStars:a.uStars}})}mat(N){let F=e({vertexShader:D1,fragmentShader:U1,...N});return this.mats.push(F),F}async build(){if(this.main)return await A("heya"),this;let N=this.type==="kitchen"||this.type==="genkan",F=await A(N?this.type:"shell"),V=F.tex;N||await A("heya");let k=this.mat({defines:N?{EDGE:1}:{},uniforms:{...this.u,...V,uSelf:{value:-1}}}),se=(ae,ye=V)=>this.zone[ae]=this.mat({uniforms:{...this.u,...ye,uSelf:{value:-1},uMul:{value:w}}}),oe=this.mat({defines:{WALL:1},uniforms:{...this.u,...V,...this.wall,uSelf:{value:-1}}}),he=ae=>this.mat({defines:ae==="deck"?{FLOOR:1,DECK:1}:{FLOOR:1},uniforms:{...this.u,...V,...this.floor[ae],uSelf:{value:-1}}}),ge=N?null:he("floor"),Y=this.type==="genkan"?he("deck"):null;for(let[ae,ye]of Object.entries(F.geo)){if(Jt[ae])continue;let Ae=ae==="lit"?this.lit:ae==="wall"?oe:/^floor/.test(ae)?ge??se(ae):ae==="deck"?Y:Bd[ae]?se(ae):k;this.add(ye,Ae)}if(N){let ae=await A("shell"),ye=this.layout.R,Ae=Object.fromEntries(["uBoxA","uBoxB","uBoxC"].map(_e=>[_e,{value:this.u[_e].value.map(ze=>ze.clone())}]));this.still=[...ye.solid??[]],this.under_={...Ae,uBoxN:{value:0}},this.laid=this.add(ae.geo.floor,this.mat({defines:{FLOOR:1},uniforms:{...this.u,...this.under_,...ae.tex,...this.floor.floor,uSelf:{value:-1}}})),this.laid.position.y=.004,this.laid.visible=!1}for(let ae of dl[this.type].extra??[]){let ye=se(ae,E.heya.tex);ye.defines.TINT=1,this.add(E.heya.geo[ae],ye)}return this.moveMat={},this}has(N){return!!E.heya||!N.some(F=>Jt[F]?.file==="heya")}mover(N){return this.moveMat[N]??=this.mat({defines:{MOVE:1},uniforms:{...this.u,...E[N].tex,uClip:{value:99},uSelf:{value:-1}}})}add(N,F){let V=new St(N,F);return V.frustumCulled=!1,this.group.add(V),V}item(N){if(this.items[N])return this.items[N];let F=Jt[N],V=[];if(this.lifts[N]={y:new n(170,15),s:new n(420,11)},F.plush)V.push(...p(N));else{let k=E[F.file].geo,se=this.mover(F.file),oe=new St(k[N],se);if(oe.onBeforeRender=()=>{let he=this.index[N]??-1;se.uniforms.uSelf.value!==he&&(se.uniforms.uSelf.value=he,se.uniformsNeedUpdate=!0)},V.push(oe),k[N+"_glow"]){V.push(new St(k[N+"_glow"],this.glow));let he=k[N+"_glow"].boundingBox.getCenter(new D),ge=h(N==="flight"?4:N==="moon"?3.4:2);ge.userData.at=he,V.push(ge)}k[N+"_foam"]&&V.push(new St(k[N+"_foam"],this.foam)),k[N+"_pane"]&&V.push(new St(k[N+"_pane"],this.glass))}for(let k of V)k.frustumCulled=!1,k.userData.item=N,k.userData.at||(k.matrixAutoUpdate=!1),this.group.add(k);return this.items[N]=V}set(N,F){this.layout.set(N,F);for(let V of N)Jt[V]&&this.item(V);this.show(),this.arrange()}show(){for(let[N,F]of Object.entries(this.items)){let V=this.layout.has(N)&&!(this.high&&this.tall(N));for(let k of F)k.visible=V&&!(this.high&&k.userData.at)}}tall(N){let F=Jt[N],V=this.layout.pose(N);return F.kind==="wall"||F.kind!=="magnet"&&V.p[1]>1.45||V.on&&Jt[V.on].kind==="wall"}hideHigh(N){this.high===N||this.main||(this.high=N,this.show())}lift(N){let F=this.layout.pose(N);return(this.lifts[N]?.y.x??0)+(F.on?this.lift(F.on):0)}arrange(){let N=this.layout,F=this.u,V=new Set(this.held?[this.held,...this.under(this.held)]:[]);for(let oe of N.present){let he=Jt[oe],ge=this.items[oe];if(!ge)continue;let{p:Y,yaw:ae,wall:ye,flip:Ae}=N.pose(oe),_e=this.lift(oe),ze=this.lifts[oe].s.x;U.set(Y[0]+(ye==="left"?_e:0),Y[1]+(ye?0:_e),Y[2]+(ye==="right"?_e:0)),z.setFromAxisAngle(I1,he.plush?Math.PI/4:ae),ee.set(1-ze*.45,1+ze,1-ze*.45),ye&&ee.setScalar(1+ze*.4),he.plush&&Ae&&(ee.x*=-1),W.compose(U,z,ee).multiply(K.makeTranslation(-he.pivot[0],-he.pivot[1],-he.pivot[2]));for(let Et of ge)Et.userData.at?Et.position.copy(Et.userData.at).applyMatrix4(W).addScaledVector(P1,1.5):Et.matrix.copy(W)}let k=N.casters(V);if(this.index={},k.forEach((oe,he)=>{this.index[oe.id]=he,F.uBoxA.value[he].set(...oe.c,Math.cos(oe.yaw)),F.uBoxB.value[he].set(...oe.h,Math.sin(oe.yaw)),F.uBoxC.value[he].set(oe.round?1:0,oe.k*(oe.h[1]<.06?.6:1))}),F.uBoxN.value=k.length,this.held&&this.layout.has(this.held)&&!["wall","magnet"].includes(Jt[this.held].kind)&&k.length<ls){let oe=Jt[this.held],he=N.pose(this.held),ge=k.length;F.uBoxA.value[ge].set(he.p[0],he.p[1]+.05,he.p[2],Math.cos(he.yaw)),F.uBoxB.value[ge].set(oe.hx*.9,.05,oe.hz*.9,Math.sin(he.yaw)),F.uBoxC.value[ge].set(oe.round?1:0,.7),F.uBoxN.value=ge+1,this.index[this.held]=ge;for(let Y of this.under(this.held))this.index[Y]=ge}if(this.laid?.visible){let oe=this.under_,he=this.still.length;this.still.forEach((Y,ae)=>{oe.uBoxA.value[ae].set((Y[0]+Y[1])/2,Y[4]/2,(Y[2]+Y[3])/2,1),oe.uBoxB.value[ae].set((Y[1]-Y[0])/2,Y[4]/2,(Y[3]-Y[2])/2,0),oe.uBoxC.value[ae].set(Y[5]??0,1)});let ge=Math.min(ls-he,F.uBoxN.value);for(let Y of["uBoxA","uBoxB","uBoxC"])for(let ae=0;ae<ge;ae++)oe[Y].value[he+ae].copy(F[Y].value[ae]);oe.uBoxN.value=he+ge}this.lamps=[];for(let oe of N.present){let he=Jt[oe].lamp;he&&this.items[oe]&&this.lamps.push([new D(he[0],he[1],he[2]).applyMatrix4(this.items[oe][0].matrix),he[3]])}F.uLamp.value.forEach((oe,he)=>{let ge=this.lamps[he];ge?oe.set(ge[0].x,ge[0].y,ge[0].z,ge[1]):oe.set(0,0,0,0)});let se=[...N.present].find(oe=>Jt[oe].window);if(F.uPaneB.value.x=0,se){let oe=N.spot(se),[he,ge,Y,ae,ye,Ae]={w_bed:[2.55,.62,.89,2,3,-1],w_empty:[2.55,.54,.84,2,3,-1],w_study:[2.75,1.04,1.09,4,3,0],w_bath:[2.9,.56,.56,2,2,1]}[se];F.uPane.value.set(oe.u,he,ge,Y),F.uPaneB.value.set(oe.on==="left"?1:2,ae,ye,Ae)}}under(N){let F=[];for(let V of this.layout.children(N))F.push(V,...this.under(V));return F}async decorate(N){let F=this.ticket=(this.ticket??0)+1;this.papers=[N.left[0]!=="base"&&"wall_"+N.left[0],N.right[0]!=="base"&&"wall_"+N.right[0],N.floor!=="base"&&"floor_"+N.floor,N.deck&&N.deck!=="base"&&"floor_"+N.deck].filter(Boolean);let V=ae=>ae&&ae!=="base"?l(ae):null,[k,se,oe,he]=await Promise.all([N.left[0]!=="base"&&V("wall_"+N.left[0]),N.right[0]!=="base"&&V("wall_"+N.right[0]),N.floor!=="base"&&V("floor_"+N.floor),N.deck&&N.deck!=="base"&&V("floor_"+N.deck)]);if(y()||F!==this.ticket)return;let ge=this.wall;ge.tWallL.value=k||null,ge.tWallR.value=se||null,ge.uPaper.value.set(k?1:0,se?1:0),ge.uFull.value.set(N.left[0]==="daisy"?1:0,N.right[0]==="daisy"?1:0);for(let[ae,ye]of[["L",N.left[1]],["R",N.right[1]]]){let Ae=c[ye]??c.cream;ge["uBase"+ae].value.set(Ae[1]),ge["uInk"+ae].value.set(Ae[2])}let Y=L1[N.floor];if(this.floor.floor.tFloor.value=oe||null,this.floor.floor.uLaid.value=oe?1:0,this.laid){this.laid.visible=!!(oe&&!Y);for(let[ae,ye]of[["floorA",0],["floorB",1]]){let Ae=this.zone[ae],_e=Y&&x(Y[ye]),ze=N1[this.type][ye];Ae.visible=!this.laid.visible,Ae.uniforms.uMul.value=_e?new Ce(_e.r/ze[0],_e.g/ze[1],_e.b/ze[2]):w}this.arrange()}this.floor.deck.tFloor.value=he||null,this.floor.deck.uLaid.value=he?1:0;for(let[ae,ye]of Object.entries(this.zone))Bd[ae]&&(ye.uniforms.uMul.value=T(ae,N[ae]));this.out[0].value.set(k?(c[N.left[1]]??c.cream)[1]:this.wallHex),this.out[1].value.set(se?(c[N.right[1]]??c.cream)[1]:this.wallHex),g()}frame(){this.group.updateMatrixWorld(!0),this.u.uRoomInv.value.copy(this.group.matrixWorld).invert();for(let N of Object.values(this.items))for(let F of N)F.userData.at&&F.quaternion.copy(this.group.quaternion).invert().multiply(u)}get springs(){return Object.values(this.lifts)}get busy(){return!!this.held||this.springs.some(N=>!N.y.calm||!N.s.calm)}step(N){let F=!1;for(let V of this.springs)(V.y.x||V.s.x||V.y.v||V.s.v||V.y.to)&&(F=!0,V.y.step(N),V.s.step(N),V.y.calm&&V.y.reset(),V.s.calm&&V.s.reset());return F}dispose(){this.gone=!0;for(let N of this.mats)N.dispose();for(let N of[...this.group.children])this.group.remove(N)}}let U=new D,z=new yn,ee=new D,W=new Qe,K=new Qe;return{rooms:C,file:A,halo:h,blob:f,open(X,N,F,V,k){return(C[X]??={ready:null,room:new q(X,N,F,V,k)}).ready??=C[X].room.build().catch(se=>{throw delete C[X],se})},get:X=>C[X]?.room,close(X){C[X]?.room.dispose(),delete C[X]},papers:()=>Object.values(C).flatMap(X=>X.room.papers??[]),async piece(X,N,F){await A("heya");let V=C.main??={room:new q("main","main",N)},k=V.room;k.u.uRoomInv=F,k.moveMat??=k.mat({defines:{MOVE:1},uniforms:{...k.u,uRoomInv:F,...E.heya.tex,uClip:{value:99},uSelf:{value:-1}}}),k.glow.uniforms.uRoomInv=F;let se=E.heya.geo,oe=[new St(se[X],k.moveMat)],he=se[X+"_glow"]?new St(se[X+"_glow"],k.glow):null;return{body:oe,glow:he}}}}var d0={white:{name:"\u3057\u308D",body:"#fdf8f8",shade:"#f4d8d4",rim:"#fff5f2"},sakura:{name:"\u3055\u304F\u3089",body:"#ffdce1",shade:"#efa3a8",rim:"#ffdfe1"},sora:{name:"\u305D\u3089",body:"#d9e8f7",shade:"#a9bfe0",rim:"#f2f9ff"},yomogi:{name:"\u3088\u3082\u304E",body:"#dcebcb",shade:"#adc791",rim:"#f7fdea"},kiiro:{name:"\u304D\u3044\u308D",body:"#ffedc2",shade:"#efc37d",rim:"#fffae6"},fuji:{name:"\u3075\u3058",body:"#e6dcf3",shade:"#bfa8dc",rim:"#f8f3ff"}},p0={oak:"#dba06a",walnut:"#96694a",white:"#e2d6c6",herring:"#cf9a68",tatami:"#c3c48c",tile:"#e0cdbb",c_lav:"#d9cbe4",c_blue:"#ccd9e8",c_apricot:"#f0cfa6",c_pink:"#f0ccca",c_mint:"#cbdfcf"},Fn=1.05,zs=2.62,on=2.66,B1=.62,fi=Object.keys(tt),k1={dome:[0,.3,!0],bunny:[1,.24,!0],candle:[2,.085,!1],garland:[2,.035,!1],andon:[2,.36,!0],h_flight:[2,.34,!1]},Wo={dawn:{sky:["#c3c6ea",.62],sun:["#ffd9c4",.13],win:["#ffc9b0",.32],lamp:.55,top:"#8f9bd0",bot:"#f6c9bd",cloud:"#f3d6d8",stars:.25,moon:0,bg:"#e6e2ee",bg2:"#f5e6e2"},morning:{sky:["#f1f3ff",.8],sun:["#fff0d6",.4],win:["#ffe6b8",.62],lamp:0,top:"#a9cdf0",bot:"#fdeccf",cloud:"#fffaf0",stars:0,moon:0,bg:"#f3f3ee",bg2:"#fdf8ec"},day:{sky:["#fffaf2",.84],sun:["#fff6e4",.5],win:["#fff3d6",.28],lamp:0,top:"#8fc0ec",bot:"#dcedfa",cloud:"#ffffff",stars:0,moon:0,bg:"#f6f2e7",bg2:"#fffcf5"},evening:{sky:["#fff1e4",.8],sun:["#ffe2c0",.4],win:["#ffa963",.72],lamp:.62,top:"#b9a9d6",bot:"#ffc27c",cloud:"#ffd9b4",stars:0,moon:0,bg:"#f9ecdc",bg2:"#fff8ec"},night:{sky:["#a3a6de",.4],sun:["#b4bdf2",.08],win:["#a8bcf8",.3],lamp:1,top:"#1f2754",bot:"#56599a",cloud:"#7b7db4",stars:1,moon:1,bg:"#2b2c4d",bg2:"#474a75"}},Ur=s=>new Ce(s),fn=(s,e=0,t=1)=>Math.max(e,Math.min(t,s)),At=(s,e,t)=>{let n=fn((t-s)/(e-s));return n*n*(3-2*n)},Yt=(s,e,t)=>s+(e-s)*t,kd=(s,e=1.4)=>1+(e+1)*(s-1)**3+e*(s-1)**2,wn=new D(-.1,.075,.86),m0=wn.clone(),wE=new D(...ar.at),Fr=new D,zd=Math.PI/4,y0=`
uniform float uSq, uWob, uDent, uTime, uShiver, uSag;
uniform vec2 uLean, uGaze;
uniform vec3 uDentPos, uDentN, uPullPos, uPull;
const float KH = 2.075;
// \u898B\u4E0A\u3052\u308B\uFF1A\u8DB3\u3082\u3068\u306F\u52D5\u304B\u3055\u305A\u3001\u4E0A\u307B\u3069\u5927\u304D\u304F\u3001\u3072\u306D\u3063\u3066\uFF08x\uFF09\u305D\u308B\uFF08y\uFF09\u3002\u4F53\u306E\u307E\u3093\u306A\u304B\u3092\u8EF8\u306B\u3059\u308B\u306E\u3067\u3001\u5F8C\u308D\u306E\u58C1\u3078\u5012\u308C\u3053\u307E\u306A\u3044
vec3 gaze(vec3 p){
  float w = smoothstep(0., .62, p.y / KH), a = uGaze.x * w, b = uGaze.y * w, c = .46 * KH, y = p.y - c;
  vec3 q = vec3(p.x, c + y * cos(b) + p.z * sin(b), p.z * cos(b) - y * sin(b));
  return vec3(q.x * cos(a) + q.z * sin(a), q.y, q.z * cos(a) - q.x * sin(a));
}
vec3 soft(vec3 p){
  vec3 q = gaze(p);
  float h = clamp(p.y / KH, 0., 1.);
  float sy = 1. + uSq;
  float bulge = 1. + uWob * sin(h * 6.283) * .55;
  q.xz *= bulge / sqrt(sy) * (1. + max(0., -uSq) * .34 * (1. - h) * (1. - h));
  q.xz *= 1. + uSag * .13 * (1. - smoothstep(.02, .46, h));        // \u91CD\u307F\u3067\u8DB3\u3082\u3068\u304C\u5E83\u304C\u308B
  q.y *= sy;
  q.xz += uLean * (h * h * 1.25 + h * .25);
  q.y -= dot(uLean, uLean) * h * h * .35;
  vec3 d = p - uDentPos;
  float r2 = dot(d, d);
  q -= uDentN * uDent * (exp(-r2 / .20) - .34 * exp(-pow(sqrt(r2) - .78, 2.) / .07));
  vec3 e = p - uPullPos;
  float w = exp(-dot(e, e) / .62) * smoothstep(-.02, .5, h + .18);
  q += uPull * (w + .10 * h);
  q.xz *= 1. - .10 * w * min(1.4, length(uPull));
  q.x += sin(uTime * 61. + p.y * 5.) * uShiver * h;
  return q;
}
vec3 softNormal(vec3 p, vec3 n, vec3 q){
  vec3 t1 = normalize(cross(n, abs(n.y) > .92 ? vec3(1., 0., 0.) : vec3(0., 1., 0.)));
  vec3 t2 = cross(n, t1);
  const float e = .035;
  return normalize(cross(soft(p + t1 * e) - q, soft(p + t2 * e) - q));
}`,g0=`${y0}
varying vec3 vN, vP, vL; varying vec2 vUv;
uniform float uBlink; uniform float uEyeY;
void main(){
  vUv = uv;
  vec3 p = position;
  p.y = mix(p.y, uEyeY, uBlink);
  vec3 q = soft(p);
  vec3 n = softNormal(p, normalize(normal), q);
  vec4 w = modelMatrix * vec4(q, 1.);
  vP = w.xyz; vL = p;
  vN = normalize(mat3(modelMatrix) * n);
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Gd=`
uniform vec3 uSky, uSun, uWin, uSunDir, uWinDir, uCam, uRight, uUp, uFloorCol;
uniform vec3 uLampPos[2], uLampCol[2];
// \u591C\u306E\u9752\u3044\u5149\u3067\u3082\u3001\u3053\u308D\u3093\u306E\u8272\u304C\u306B\u3054\u3089\u306A\u3044\u3088\u3046\u306B
vec3 skin(){ float l = dot(uSky, vec3(.3, .5, .2)); return mix(uSky, vec3(l) * vec3(1.04, .98, 1.), .62) * (1. + .75 * (1. - smoothstep(.1, .6, l))); }
vec3 lampAt(vec3 P, vec3 N, float wrap){
  vec3 c = vec3(0.);
  for (int i = 0; i < 2; i++){
    vec3 d = uLampPos[i] - P; float r2 = dot(d, d);
    c += uLampCol[i] * max(0., (dot(N, normalize(d)) + wrap) / (1. + wrap)) * 4.6 / (3.4 + r2);
  }
  return c;
}`,z1=`
${Gd}
uniform vec3 uBody, uShade, uRim; uniform float uWhite, uSweep, uGround, uOpen;
varying vec3 vN, vP, vL; varying vec2 vUv;
float box(vec2 p, vec2 c, vec2 s, float f){ vec2 d = abs(p - c) - s; return (1. - smoothstep(0., f, length(max(d, 0.)))); }
void main(){
  vec3 N = normalize(vN), V = uCam;
  float nv = clamp(dot(N, V), 0., 1.), h = clamp(vL.y / 2.075, 0., 1.);
  // \u6C42\u80A5\uFF1A\u5149\u304C\u4E2D\u3078\u3057\u307F\u3053\u3093\u3067\u88CF\u3078\u629C\u3051\u308B\u306E\u3067\u3001\u304B\u3052\u306F\u7070\u8272\u306B\u306A\u3089\u305A\u6FC3\u3044\u6843\u8272\u306B\u306A\u308B
  float key = (dot(N, uSunDir) + .75) / 1.75; key = clamp(key, 0., 1.); key *= key * (3. - 2. * key);
  float amb = .60 + .40 * N.y;
  float thin = pow(1. - nv, 2.2);                                   // \u3075\u3061\u307B\u3069\u8584\u3044
  float back = clamp(dot(-N, uSunDir) * .5 + .5, 0., 1.);
  vec3 light = (skin() * (amb * .62 + .30) + uSun * key * .80) * .86;
  float lit = clamp(amb * .50 + key * .50, 0., 1.);
  vec3 alb = mix(uShade, uBody, smoothstep(.10, 1.0, lit));
  alb = mix(alb, uShade, (1. - smoothstep(.0, .30, h)) * .30 * uGround);     // \u8DB3\u3082\u3068\u306B\u8272\u304C\u305F\u307E\u308B
  vec3 c = alb * light;
  c += uBody * uWin * pow(clamp((dot(N, uWinDir) + .35) / 1.35, 0., 1.), 1.5) * .55;
  c += uBody * lampAt(vP, N, .7);
  // \u900F\u3051\u3066\u629C\u3051\u305F\u5149
  vec3 glow = (skin() * .32 + uSun * (.24 + .42 * back) + uWin * .22) + lampAt(vP, -N, .9) * .6;
  c = mix(c, uRim * (light * .74 + glow * .60), thin * .70);
  c += uShade * glow * .16 * (1. - smoothstep(0., .5, abs(nv - .42)));
  // \u5E8A\u304B\u3089\u306E\u7167\u308A\u8FD4\u3057
  c += alb * uFloorCol * (uSky + uSun * .6) * max(0., -N.y + .15) * .42 * uGround;
  c *= 1. - uGround * .30 * exp(-h * 13.);
  // \u3064\u3084\uFF1A\u5927\u304D\u306A\u7A93\u660E\u304B\u308A2\u3064\u3068\u3001\u306B\u3058\u3080\u7167\u308A
  vec3 R = reflect(-V, N); vec3 rv = vec3(dot(R, uRight), dot(R, uUp), dot(R, V));
  vec2 sp = rv.xy / (1.25 + rv.z);
  float s1 = box(vec2(sp.x, sp.y + sp.x * sp.x * .45), vec2(.03, .60), vec2(.15, .0), .19); s1 *= s1;
  vec2 q2 = mat2(.86, .5, -.5, .86) * (sp - vec2(-.45, .36));
  float s2 = box(q2, vec2(0.), vec2(.015, .11), .23); s2 *= s2;
  float s3 = box(sp, vec2(.60, -.10), vec2(.0, .14), .15); s3 *= s3;
  float fres = .55 + .45 * pow(1. - nv, 3.);
  vec3 lum = uSky * .85 + uSun * .9 + uWin * .15;
  c += lum * (s1 * .46 + s2 * .40 + s3 * .09) * fres;
  c += lum * pow(clamp(dot(N, normalize(uSunDir + V)), 0., 1.), 26.) * .10;
  c += lum * pow(smoothstep(.34, .0, abs(sp.x * .8 + sp.y * .45 - uSweep)), 2.) * .34 * step(-1.4, uSweep) * step(uSweep, 1.4);
  c = mix(c, vec3(1.05, 1.0, .97), uWhite);
  c = mix(c, 1. - .22 * exp(-(c - .78) / .22), step(.78, c));
  gl_FragColor = vec4(c, mix(1. - .34 * pow(1. - nv, 3.2), 1., uWhite));
  #include <colorspace_fragment>
}`,G1=`
${Gd}
uniform vec3 uCol; uniform float uWhite, uKind, uShine;
varying vec3 vN, vP, vL; varying vec2 vUv;
void main(){
  vec3 N = normalize(vN), V = uCam;
  float key = clamp((dot(N, uSunDir) + .6) / 1.6, 0., 1.);
  vec3 light = skin() * .86 + uSun * key * .8 + uWin * .22 + lampAt(vP, N, .7);
  vec3 c = uCol * light; float a = 1.;
  if (uKind > .5) {                       // \u307B\u3063\u307A\uFF1A\u3075\u3061\u3092\u307C\u304B\u3059
    float r = length(vUv - .5) * 2.;
    a = (1. - smoothstep(.55, 1., r)) * .56;
  } else {
    c += (uSky + uSun) * (smoothstep(.24, .05, length(vUv - vec2(.35, .32))) * .50 + smoothstep(.5, .2, length(vUv - vec2(.62, .76))) * .025) * uShine;
    c += uCol * light * pow(1. - clamp(dot(N, V), 0., 1.), 2.) * .8;
  }
  c = mix(c, vec3(1.05, 1.0, .97), uWhite);
  gl_FragColor = vec4(c, a * (1. - uWhite * .9));
  #include <colorspace_fragment>
}`,xl=`
uniform mat4 uRoomInv; varying vec2 vUv; varying vec3 vR; varying vec3 vN;
void main(){ vUv = uv; mat4 m = uRoomInv * modelMatrix; vR = (m * vec4(position, 1.)).xyz; vN = normalize(mat3(m) * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,vl=`
uniform sampler2D tAlbedo, tLight, tLamp;
uniform vec3 uSky, uSun, uWin, uTint, uKoron, uKShade, uLampA, uLampB, uLampC;
uniform vec4 uLift;                        // \u6301\u3061\u4E0A\u3052\u3066\u3044\u308B\u7269\u306E\u5F71
uniform vec4 uShadow;                      // x,y,z=\u8DB3\u3082\u3068 w=\u534A\u5F84
uniform float uShadowOn, uFlat;
varying vec2 vUv; varying vec3 vR; varying vec3 vN;
#ifdef WALL
uniform sampler2D tWallL, tWallR; uniform vec3 uBaseL, uInkL, uBaseR, uInkR; uniform vec2 uFull;
#endif
#ifdef FLOOR
uniform sampler2D tFloor;
#endif
#ifdef CLIP
uniform float uClip;
#endif
void main(){
#ifdef CLIP
  if (vR.y > uClip) discard;
#endif
#if defined(WALL)
  // \u5DE6\u306E\u58C1\u3068\u53F3\u306E\u58C1\u3067\u3001\u5225\u306E\u7D19\u3092\u5F35\u308B\u3002\u58C1\u306E\u539A\u307F\u306E\u9762\u306F\u5730\u306E\u8272\u3060\u3051
  bool left = vR.x < -2.55; bool inner = (left ? vN.x > .7 : vN.z > .7) && vR.y < 5.2;
  vec2 q = vec2(left ? vR.z : vR.x, -vR.y) / 2.8;
  vec4 k = left ? texture2D(tWallL, q) : texture2D(tWallR, q);
  vec3 alb = left ? uBaseL : uBaseR;
  if (inner) alb = (left ? uFull.x : uFull.y) > .5 ? mix(alb, pow(k.rgb, vec3(2.2)), k.a) : mix(alb, left ? uInkL : uInkR, k.r) * (1. + (k.g - .5) * 1.6);
#elif defined(FLOOR)
  vec3 alb = texture2D(tFloor, (vR.xz + 2.56) / 5.6).rgb * (vN.y > .5 ? 1. : .9);
#else
  vec3 alb = texture2D(tAlbedo, vUv).rgb * uTint;
#endif
  vec3 l = texture2D(tLight, vUv).rgb; l *= l;
  vec3 g = texture2D(tLamp, vUv).rgb; g *= g;
  // \u3053\u308D\u3093\u306E\u5F71\uFF1A\u771F\u4E0B\u306E\u3084\u308F\u3089\u304B\u3044\u5F71\u3068\u3001\u65E5\u3056\u3057\u306E\u5411\u304D\u3078\u306E\u3073\u308B\u5F71
  vec2 d = vR.xz - uShadow.xz; { float q = (d.x + d.y) * .7071; d += vec2(.7071) * ((q + (1. - uFlat) * .26) / uFlat - q); }      // \u7D75\u306E\u5B50\u306F\u5E73\u3089\u306A\u306E\u3067\u3001\u5F71\u3082\u5965\u884C\u304D\u3092\u7D30\u304F
  float up = clamp(vN.y, 0., 1.) * (1. - smoothstep(.0, .5, vR.y - .15));
  float hgt = max(0., uShadow.y - .08);
  float ao = (1. - smoothstep(uShadow.w * .30, uShadow.w * (1.12 + hgt * .5), length(d))) / (1. + hgt * 2.2);
  vec2 sdir = vec2(-.40, -.62);
  vec2 e = d - sdir * (uShadow.w * .52 + hgt * .75);
  float sunny = (1. - smoothstep(uShadow.w * .50, uShadow.w * (1.18 + hgt * .4), length(e))) / (1. + hgt * .7);
  float la = uLift.w > 0. ? (1. - smoothstep(uLift.w * .35, uLift.w * 1.15, length(vR.xz - uLift.xz))) * clamp(vN.y, 0., 1.) * step(abs(vR.y - uLift.y - .05), .16) * .62 : 0.;
  ao *= up * uShadowOn; sunny *= up * uShadowOn;
  vec3 sky = pow(vec3(max(l.r, 1e-4)), vec3(1.14, 1.27, 1.34));          // \u5F71\u306F\u3042\u305F\u305F\u304B\u3044\u8272\u306B
  vec3 c = alb * (uSky * sky * (1. - max(ao * .74, la)) + uSun * l.g * (1. - max(max(sunny * .8, ao * .8), la)) + uWin * l.b * (1. - ao * .7)
         + (uLampA * g.r + uLampB * g.g + uLampC * g.b) * (1. - ao * .5));
  c += alb * uKoron * uSky * .16 * exp(-pow(length(d) / uShadow.w - 1.02, 2.) * 14.) * up * uShadowOn;   // \u6843\u8272\u306E\u7167\u308A\u8FD4\u3057
  c = mix(c, 1. - .28 * exp(-(c - .72) / .28), step(.72, c));
  gl_FragColor = vec4(c, 1.);
  #include <colorspace_fragment>
}`,V1=`
uniform vec3 uBase, uSky, uSun, uEmit, uCam, uSunDir; uniform float uOn, uTopY, uH;
varying vec3 vN, vP; varying vec3 vR;
void main(){
  vec3 N = normalize(gl_FrontFacing ? vN : -vN); float nv = clamp(dot(N, uCam), 0., 1.);
  float key = clamp((dot(N, uSunDir) + .5) / 1.5, 0., 1.);
  vec3 c = uBase * (uSky * (.62 + .30 * N.y) + uSun * key * .9);
  c = mix(c, c * vec3(1.05, .93, .80), pow(1. - nv, 2.) * .6);
  float hy = clamp((vR.y - uTopY) / uH, 0., 1.);
  vec3 em = mix(vec3(1., .66, .24), vec3(1., .88, .55), pow(nv, .75)) * (1.05 - .09 * smoothstep(.45, 1., hy));
  c = mix(c, em, min(1., uOn * 1.7));
  gl_FragColor = vec4(c, 1.);
  #include <colorspace_fragment>
}`,H1="varying vec3 vN, vP, vR; void main(){ vR = position; vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",W1=`
uniform vec3 uTop, uBot, uCloud; uniform float uStars, uMoon; varying vec2 vUv;
float h1(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
float puff(vec2 p, vec2 c, float s){           // \u3082\u3053\u3082\u3053\u96F2
  p = (p - c) / s; float d = 1e3;
  d = min(d, length((p - vec2(-.62, .02)) * vec2(1., 1.1)) - .30); d = min(d, length(p - vec2(-.22, .20)) - .40);
  d = min(d, length(p - vec2(.28, .13)) - .34); d = min(d, length((p - vec2(.70, .0)) * vec2(1., 1.1)) - .24);
  d = max(d, -(p.y + .20)); return d;
}
void main(){
  vec2 uv = vec2(vUv.x, 1. - vUv.y); vec2 p = vec2(uv.x * 2.24, uv.y * 2.96);
  vec3 c = mix(uBot, uTop, smoothstep(.05, .95, uv.y));
  for (int i = 0; i < 4; i++){
    vec2 q = i == 0 ? vec2(1.72, 2.02) : i == 1 ? vec2(.42, 1.18) : i == 2 ? vec2(1.62, .62) : vec2(.36, .30);
    float s = i == 0 ? .42 : i == 1 ? .50 : i == 2 ? .46 : .40;
    float d = puff(p, q, s);
    float a = 1. - smoothstep(-.02, .10, d);
    vec3 cl = mix(mix(uBot, uCloud, .45), uCloud, smoothstep(-.25, .30, (p.y - q.y) / s));
    c = mix(c, cl, a * .92);
  }
  vec2 g = p * 6.; vec2 id = floor(g); vec2 f = fract(g) - .5 - (vec2(h1(id), h1(id + 7.)) - .5) * .6;
  float st = step(.66, h1(id + 3.)) * (1. - smoothstep(.02, .11, length(f)));
  c += vec3(1., .96, .82) * st * uStars * smoothstep(.25, .7, uv.y);
  float m = length(p - vec2(.60, 2.32));
  float mo = (1. - smoothstep(.17, .185, m)) * smoothstep(.15, .175, length(p - vec2(.68, 2.38)));
  c = mix(c, vec3(1., .94, .74), mo * uMoon); c += vec3(.5, .45, .3) * exp(-m * 4.) * uMoon * .5;
  gl_FragColor = vec4(c, 1.);
  #include <colorspace_fragment>
}`,_l={transparent:!0,depthWrite:!1,depthTest:!1,blending:Uo,blendSrc:Oi,blendDst:Oi,blendSrcAlpha:Vc,blendDstAlpha:Oi},x0=`
uniform float uGlow, uRay, uRot, uRing; uniform vec3 uTintA; varying vec2 vUv;
void main(){
  vec2 p = (vUv - .5) * 2.; float r = length(p), a = atan(p.y, p.x) + uRot;
  float core = exp(-r * r * 13.) * .80 + exp(-r * 4.2) * .42;
  float ray = pow(.5 + .5 * cos(a * 7.), 5.) * .5 + pow(.5 + .5 * cos(a * 11. + 1.7 - uRot * 2.), 9.) * .38;
  ray *= exp(-r * 2.9) * smoothstep(1., .55, r);
  float ring = exp(-pow((r - uRing) / .045, 2.)) * (1. - smoothstep(.3, .95, uRing)) * step(.01, uRing);
  float edge = smoothstep(1., .7, r);
  vec3 c = uTintA * (core * uGlow + ray * uRay) * edge + vec3(1., .86, .72) * ring * .42;
  gl_FragColor = vec4(c, 0.);
}`,X1=`
attribute vec4 aSeed; uniform float uT, uGather, uBurst, uLand, uPx; uniform vec3 uFrom, uAt; uniform vec3 uR, uU; varying float vA; varying float vK; varying float vS;
void main(){
  float s = aSeed.x * 6.283, kind = aSeed.w; vec3 dir = uR * cos(s) + uU * sin(s); vec3 p; float a = 0., size = 1.;
  if (kind < .4) {               // \u96C6\u307E\u308B\u5149
    float u = clamp(uGather * 1.5 - aSeed.y * .5, 0., 1.);
    float rad = mix(3.2 + aSeed.z * 1.4, .55, u * u); float sw = s + (1. - u) * 1.9;
    p = uFrom + (uR * cos(sw) + uU * sin(sw)) * rad; a = sin(u * 3.1416) * step(.001, uGather); size = .8 + aSeed.z * .8;
  } else if (kind < .82) {       // \u306F\u3058\u3051\u308B\u5149
    float u = clamp(uBurst * 1.15 - aSeed.y * .15, 0., 1.); float e = 1. - pow(1. - u, 3.);
    p = uFrom + dir * (.9 + e * (1.5 + aSeed.z * 2.2)) - uU * u * u * .8; a = (1. - u) * step(.001, u) * (.65 + .35 * sin(uT * 26. + s * 9.)); size = 1. + aSeed.z * 1.3;
  } else {                        // \u7740\u5730\u306E\u304D\u3089\u304D\u3089
    float u = clamp(uLand, 0., 1.); float e = 1. - pow(1. - u, 2.5);
    p = uAt + uR * (cos(s) * .75 + (cos(s) < 0. ? -1. : 1.) * .95) * (1. + e * .55) + uU * (-.25 + .3 * abs(sin(s * 3.)) + e * (.35 + aSeed.z * .7) * abs(sin(s)) ) ; a = (1. - u) * step(.001, u) * .9; size = .7 + aSeed.z * .7;
  }
  vA = a; vK = kind; vS = aSeed.y;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); gl_PointSize = size * uPx * (.35 + .65 * a);
}`,q1=`
varying float vA; varying float vK; varying float vS;
void main(){
  vec2 p = (gl_PointCoord - .5) * 2.; float r = length(p);
  float star = pow(max(0., 1. - abs(p.x)), 9.) * smoothstep(.16, 0., abs(p.y)) + pow(max(0., 1. - abs(p.y)), 9.) * smoothstep(.16, 0., abs(p.x));
  float v = (vS > .45 ? star * 1.1 : 0.) + exp(-r * r * 11.) * .85;
  vec3 c = mix(vec3(1., .80, .46), vec3(1., .72, .78), step(.72, vS)); c = mix(c, vec3(1., .97, .9), exp(-r * 6.));
  gl_FragColor = vec4(c * v * vA, 0.);
}`,v0="uniform float uOn; varying vec2 vUv; void main(){ float r = length(vUv - .5) * 2.; float v = exp(-r * r * 5.) * .30 + exp(-r * 6.) * .16; gl_FragColor = vec4(vec3(1., .72, .38) * v * uOn * smoothstep(1., .6, r), 0.); }",cr="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",_0=["albedo","sky","sun","win"],Dt=class{constructor(e,t){this.k=e,this.c=t,this.x=0,this.v=0,this.to=0}step(e){this.v+=(-this.k*(this.x-this.to)-this.c*this.v)*e,this.x+=this.v*e}get calm(){return Math.abs(this.x-this.to)<9e-4&&Math.abs(this.v)<.006}reset(){this.x=this.to,this.v=0}};async function TE({canvas:s,front:e=null,load:t,maxDpr:n=2,onFrame:i,onLost:r,onPoke:o,onPlace:a,onLift:l,onTap:c,onSwipe:u,onHouse:h,onWide:f,onPick:p,reduced:m=!1,skin:y=null}){let[g,v,...E]=await Promise.all([t("hakoniwa.glb").then(d=>d.arrayBuffer()),t("door.glb").then(d=>d.arrayBuffer()),..._0.map(d=>t(d+".webp").then(_=>createImageBitmap(_,{colorSpaceConversion:"none",premultiplyAlpha:"none"})))]),C=await new or().parseAsync(g,""),w=new Uu({canvas:s,alpha:!0,antialias:!0,premultipliedAlpha:!0,powerPreference:"low-power",failIfMajorPerformanceCaveat:!1});if(!w.capabilities.isWebGL2&&w.capabilities.maxTextures<13)throw Error("WebGL2 \u304C\u4F7F\u3048\u307E\u305B\u3093");w.setClearColor(0,0),w.debug.onShaderError=(d,_,S,I)=>{throw Error("shader: "+d.getShaderInfoLog(S)+d.getShaderInfoLog(I))};let P=!1,A=1,x=1,T=40,q=d=>{d.preventDefault(),P||r?.()};s.addEventListener("webglcontextlost",q);let U=[],z=d=>(U.push(d),d),ee={};_0.forEach((d,_)=>{let S=z(new rn(E[_]));S.flipY=!1,S.generateMipmaps=d==="albedo",S.minFilter=d==="albedo"?Cn:Zt,S.magFilter=Zt,S.colorSpace=d==="albedo"?sn:Nn,d==="albedo"&&(S.anisotropy=4),S.needsUpdate=!0,ee[d]=S});let W=[...lr],K=[...ml],X={},N={...e0},F=new Fi,V=new Pn,k=new Pn,se=new Pn,oe=new Pn,he=new Pn,ge={room:V,genkan:oe,kitchen:he,soto:se};F.add(k,...Object.values(ge)),se.visible=oe.visible=he.visible=!1;let Y=new Mi(-1,1,1,-1,.1,120),ae=23.256*Math.PI/180,ye=new D(Math.cos(ae)*Math.SQRT1_2,Math.sin(ae),Math.cos(ae)*Math.SQRT1_2),Ae=new D(Math.SQRT1_2,0,-Math.SQRT1_2),_e=new D().crossVectors(ye,Ae).normalize(),ze=new D(0,1.77,0).addScaledVector(_e,.52);Y.position.copy(ze).addScaledVector(ye,50),Y.up.set(0,1,0),Y.lookAt(ze),Y.updateMatrixWorld();let Et=Y.quaternion.clone(),De={uSky:{value:new Ce},uSun:{value:new Ce},uWin:{value:new Ce},uSunDir:{value:new D(.42,.95,.72).normalize()},uWinDir:{value:new D(-.86,1,.22).normalize()},uCam:{value:ye},uRight:{value:Ae},uUp:{value:_e},uFloorCol:{value:Ur("#dba06a")},uLampPos:{value:[new D,new D]},uLampCol:{value:[new Ce(0,0,0),new Ce(0,0,0)]}},We={uSq:{value:0},uWob:{value:0},uDent:{value:0},uTime:{value:0},uShiver:{value:0},uSag:{value:0},uLean:{value:new Ee},uGaze:{value:new Ee},uDentPos:{value:new D},uDentN:{value:new D(0,0,1)},uPullPos:{value:new D},uPull:{value:new D},uWhite:{value:0},uSweep:{value:9},uGround:{value:1}},_t={uBody:{value:new Ce},uShade:{value:new Ce},uRim:{value:new Ce}},Q={value:0},re={},ve=[],me=d=>{let _=z(new ei(d));return ve.push(_),_},xe={tAlbedo:{value:ee.albedo},tLight:{value:null},tLamp:{value:null},uRoomInv:{value:new Qe},uLift:{value:new ht},uLampC:{value:new Ce},uKoron:_t.uBody,uKShade:_t.uShade,uShadow:{value:new ht(0,0,0,1.18)},uShadowOn:{value:1},uFlat:{value:1},uLampA:{value:new Ce},uLampB:{value:new Ce},uSky:De.uSky,uSun:De.uSun,uWin:De.uWin},Ke={tWallL:{value:null},tWallR:{value:null},uBaseL:{value:new Ce},uInkL:{value:new Ce},uBaseR:{value:new Ce},uInkR:{value:new Ce},uFull:{value:new Ee},tFloor:{value:null}},He={value:new Ce(1,1,1)},at=me({vertexShader:xl,fragmentShader:vl,uniforms:{...xe,uTint:He}}),lt={value:99},kt=me({vertexShader:xl,fragmentShader:vl,defines:{CLIP:1},uniforms:{...xe,uTint:He,uClip:lt}}),H=me({vertexShader:xl,fragmentShader:vl,defines:{WALL:1,CLIP:1},uniforms:{...xe,...Ke,uTint:He,uClip:lt}}),xn=me({vertexShader:xl,fragmentShader:vl,defines:{FLOOR:1},uniforms:{...xe,...Ke,uTint:He}}),Mt=me({vertexShader:xl,fragmentShader:vl,uniforms:{...xe,uTint:He},side:mn}),Ut={uTop:{value:new Ce},uBot:{value:new Ce},uCloud:{value:new Ce},uStars:{value:0},uMoon:{value:0}},Re={value:0},Nt={},it=me({vertexShader:g0,fragmentShader:z1,transparent:!0,uniforms:{...De,...We,..._t,uBlink:{value:0},uEyeY:{value:0},uOpen:{value:1}}}),ct=Ur("#5e392c"),L=Ur("#f8a9ab");C.scene.updateMatrixWorld(!0);let M=[];C.scene.traverse(d=>{d.isMesh&&M.push(d)});for(let d of M){let _=(d.parent&&d.parent!==C.scene&&!/^Scene/.test(d.parent.name)?d.parent.name:d.name).replace(/_\d+$/,"").replace(/\./g,"");if(z(d.geometry),d.matrix.copy(d.matrixWorld),d.matrix.decompose(d.position,d.quaternion,d.scale),d.frustumCulled=!1,_.startsWith("koron")){let S=_!=="koron_body";if(!S)d.material=it;else{d.geometry.computeBoundingBox();let I=d.geometry.boundingBox,B=_.includes("eye"),J=_.includes("cheek");d.material=me({vertexShader:g0,fragmentShader:G1,transparent:!0,depthWrite:!J,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{...De,...We,uCol:{value:J?L:ct},uKind:{value:J?1:0},uShine:{value:B?1:0},uBlink:B?Q:{value:0},uEyeY:{value:(I.min.y+I.max.y)/2-.02}}})}d.renderOrder=S?_.includes("cheek")?11:12:10,k.add(d),re[_]=d}else if(_==="sky")d.material=me({vertexShader:cr,fragmentShader:W1,uniforms:Ut,side:mn}),V.add(d),re.sky=d;else if(_.endsWith("_glow")){d.geometry.computeBoundingBox();let S=d.geometry.boundingBox;d.material=me({vertexShader:H1,fragmentShader:V1,side:mn,uniforms:{...De,uBase:{value:Ur("#fbefd6")},uEmit:He,uOn:Re,uTopY:{value:S.min.y},uH:{value:S.max.y-S.min.y}}});let I=S.getCenter(new D),B=new St(z(new qn(1,1)),me({vertexShader:cr,fragmentShader:v0,uniforms:{uOn:Re},..._l,depthTest:!0}));B.userData.at=I.clone(),B.scale.setScalar({bunny:3,candle:1.5,garland:0,andon:2.6}[_.replace("_glow","")]??3.3),B.visible=_!=="garland_glow",B.renderOrder=5,V.add(d,B),(Nt[_.replace("_glow","")]??=[]).push(d,B),B.userData.halo=!0,d.userData.center=I}else d.material=d.material?.name==="wallpaint"?H:d.material?.name==="floorpaint"?xn:_==="plant"?Mt:_==="base"?kt:at,V.add(d),(re[_]??=[]).push(d)}re.koron_smile.visible=!1;let Z=y?await y({BufferGeometry:Ln,BufferAttribute:Mn,Mesh:St,Texture:rn,Vector2:Ee,Vector3:D,LinearFilter:Zt,LinearMipmapLinearFilter:Cn,NoColorSpace:Nn,M:me,keep:z,U:De,S:We,group:k,DEFORM:y0,LIGHTING:Gd}).catch(d=>(console.warn("\u5225\u306E3D\u306E\u5B50:",d?.message||d),null)):null,Se=["koron_body","koron_mouth","koron_smile"],pe=Object.fromEntries(Object.entries(re).filter(([d])=>d.startsWith("koron"))),we=!1;Z&&Z.show(!1);let Pe={value:0},ue={value:0},ce={uSky:De.uSky,uSun:De.uSun,uOn:Re,uShadow:xe.uShadow,uFlat:xe.uFlat,uShadowOn:{value:0},uAmb:Pe,uT:ue,uPx:{value:30},uL1:{value:new ht(3,.75,-2.05,.9)},uL2:{value:new ht(1.5,.75,-1,1.1)},uClip:{value:99},uKeep:{value:new ht(9,9,9,9)},uTop:Ut.uTop},Le=me({vertexShader:gl,fragmentShader:Wu,vertexColors:!0,defines:{LEAF:1},side:mn,uniforms:ce}),Xe=d=>(d.attributes.color_1&&(d.setAttribute("color",d.attributes.color_1),d.deleteAttribute("color_1")),d);{let d=await new or().parseAsync(v,"");d.scene.updateMatrixWorld(!0),d.scene.traverse(_=>{_.isMesh&&(z(Xe(_.geometry)),_.material=Le,_.frustumCulled=!1,(re.door??=[]).push(_),_.userData.style=/^wa/.test(_.name)?"wa":"yo",_.userData.slide=/slide/.test(_.name))});for(let _ of re.door)V.add(_)}let O=[["home",[1.62,.95,-2.12],[2.2,2.7,1.9]],["rod",[1.68,.72,.62],[1.5,1.75,1]]].map(([d,_,S])=>{let I=new St(z(new Si(...S)));return I.position.set(_[0],_[1]+ar.up,_[2]),I.visible=!1,I.userData.item=d,se.add(I),I}),le=[["exit",[.7,1.5,-2.45],[2.2,3.1,.5]],["in",[.2,.15,2.18],[5.6,.4,1.6]]].map(([d,_,S])=>{let I=new St(z(new Si(...S)));return I.position.set(..._),I.visible=!1,I.userData.item=d,oe.add(I),I}),Me=[["in",[-.4,.1,2.6],[3.6,.3,.8]]].map(([d,_,S])=>{let I=new St(z(new Si(...S)));return I.position.set(..._),I.visible=!1,I.userData.item=d,he.add(I),I}),Te={soto:O,genkan:le,kitchen:Me},Fe={},ke=[],nt={room:xe.uShadowOn,soto:ce.uShadowOn,genkan:{value:0},kitchen:{value:0}},de=f0({load:t,M:me,keep:z,Spring:Dt,light:{uSky:De.uSky,uSun:De.uSun,uWin:De.uWin,uSunDir:De.uSunDir,uOn:Re,uShadow:xe.uShadow,uFlat:xe.uFlat},clip:lt,lampOn:Re,sky:Ut,paper:d=>Kd(d),colors:zu,camQ:Et,tinted:Xe,isDead:()=>P,wake:()=>Je(),halo:d=>{let _=new St(z(new qn(1,1)),me({vertexShader:cr,fragmentShader:v0,uniforms:{uOn:Re},..._l,depthTest:!0}));return _.scale.setScalar(d),_.renderOrder=5,_},plush:d=>Jn(d)}),ut={};function Ye(d){let _=de.get(d),S=ut[d];if(!_?.moveMat||!S)return;for(let B of S.items)if(/^p\d+$/.test(B)){let J=tt[B]?.sprite;J&&Qg(B,tt[B].r,J.H)}let I=S.items;if(!_.has(I)){if(S.miss===1)return;if(!S.miss){S.miss=1,de.file("heya").then(()=>{S.miss=0,P||Ye(d)},B=>{P||(console.warn("\u5C0F\u7269:",B?.message||B),S.miss=2,Ye(d))});return}S.miss=0,I=I.filter(B=>Jt[B]?.file!=="heya")}if(S.sent!==S.key){if(S.sent=S.key,_.held)return;_.set(I,S.place),$n()}S.decorSent!==S.decorKey&&(S.decorSent=S.decorKey,_.decorate(S.decor).then(Jd,B=>{S.decorSent="",console.warn("\u304A\u90E8\u5C4B\u306E\u67C4:",B?.message||B)})),Je()}function Be(d){return d==="room"?Promise.resolve():d!=="soto"?de.open(d,X[d]??d,ge[d],N[d],nt[d]).then(async()=>{let _=de.get(d);_&&!_.has(ut[d]?.items??[])&&await de.file("heya").catch(()=>{}),P||Ye(d)}):Fe[d]??=(async()=>{let _=ge[d],S=ar.up,I=ce,[B,...J]=await Promise.all([t(d+".glb").then(Bt=>Bt.arrayBuffer()),...["albedo","sky","sun"].map(Bt=>t(`${d}_${Bt}.webp`).then(vs=>createImageBitmap(vs,{colorSpaceConversion:"none",premultiplyAlpha:"none"})))]),te=await new or().parseAsync(B,"");if(P)throw Error("\u7D42\u4E86");let[fe,Ie,et]=J.map((Bt,vs)=>{let Ci=z(new rn(Bt));return Ci.flipY=!1,Ci.generateMipmaps=!0,Ci.minFilter=Cn,Ci.magFilter=Zt,Ci.anisotropy=vs?1:4,Ci.colorSpace=vs?Nn:sn,Ci.needsUpdate=!0,E.push(Bt),Ci}),mt={tex:me({vertexShader:gl,fragmentShader:Wu,uniforms:{...I,tA:{value:fe},tS:{value:Ie},tU:{value:et}}}),leaf:Le,lit:me({vertexShader:gl,fragmentShader:Wu,defines:{LIT:1},uniforms:I}),water:me({vertexShader:gl,fragmentShader:t0,transparent:!0,depthWrite:!1,side:mn,uniforms:I})};te.scene.updateMatrixWorld(!0);let Ft=[];te.scene.traverse(Bt=>{Bt.isMesh&&Ft.push(Bt)});for(let Bt of Ft){z(Xe(Bt.geometry)),Bt.matrix.copy(Bt.matrixWorld),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.position.y+=S;let vs=Bt.material.name.split(".")[0];Bt.material=mt[vs]??mt.tex,Bt.frustumCulled=!1,vs==="water"&&(Bt.renderOrder=3),/bob/.test(Bt.name)&&(Bt.userData.y=Bt.position.y,ke.push(Bt)),_.add(Bt)}let It=46,hn=[],qi=77,Rl=()=>(qi=qi*16807%2147483647)/2147483647;for(let Bt=0;Bt<It*4;Bt++)hn.push(Rl());let gr=z(new Ln);gr.setAttribute("position",new _n(new Float32Array(It*3),3)),gr.setAttribute("aSeed",new _n(hn,4));let qs=new tr(gr,me({vertexShader:n0,fragmentShader:i0,transparent:!0,depthWrite:!1,uniforms:ce}));qs.frustumCulled=!1,qs.renderOrder=13,qs.position.y=ar.up,se.add(qs)})().catch(_=>{throw delete Fe[d],_})}let xt={},nn=null;function Jn(d){let _=tt[d].sprite,S=_.iro?"plush2":"plush";if(nn??=me({vertexShader:cr,fragmentShader:Fd,transparent:!0,depthWrite:!1}),!xt[S]){let fe={value:null};xt[S]=me({vertexShader:s0,fragmentShader:r0,transparent:!0,side:mn,uniforms:{...De,tP:fe}}),t(`../pond/${S}.webp`).then(Ie=>createImageBitmap(Ie,{colorSpaceConversion:"none",premultiplyAlpha:"none"})).then(Ie=>{if(P)return Ie.close?.();let et=z(new rn(Ie));et.flipY=!1,et.generateMipmaps=!0,et.minFilter=Cn,et.magFilter=Zt,et.colorSpace=sn,et.needsUpdate=!0,E.push(Ie),fe.value=et,Je()}).catch(Ie=>console.warn("\u306C\u3044\u3050\u308B\u307F:",Ie?.message||Ie))}let I=z(new qn(_.W,_.H)),B=I.attributes.uv;I.translate(0,_.H/2+.005,0);for(let fe=0;fe<4;fe++)B.setXY(fe,(_.x+B.getX(fe)*_.w)/1254,(_.y+(1-B.getY(fe))*_.h)/1254);let J=new St(I,xt[S]),te=new St(z(new qn(_.W*1.15,_.W*.62)),nn);return te.geometry.rotateX(-Math.PI/2),te.geometry.translate(0,.014,0),J.renderOrder=6,te.renderOrder=4,[J,te]}function yl(d){if(re[d])return;let[_,S]=Jn(d);for(let I of[_,S])I.matrixAutoUpdate=!1,I.frustumCulled=!1,I.userData.item=d,V.add(I);re[d]=[_,S],ii.push(_)}let Or={};function Yu(d){return Or[d]??=de.piece(d.slice(2),V,xe.uRoomInv).then(({body:_,glow:S})=>{if(P)return;let I=tt[d],B=[..._];if(I.kind!=="wall"&&!I.low){nn??=me({vertexShader:cr,fragmentShader:Fd,transparent:!0,depthWrite:!1});let te=new St(z(new qn(I.r*2.9,I.r*2.9)),nn);te.geometry.rotateX(-Math.PI/2),te.geometry.translate(0,.014,0),te.renderOrder=4,B.push(te)}if(S){let te=S.geometry.boundingBox.getCenter(new D),fe=de.halo(4);fe.userData.at=te,fe.userData.halo=!0,S.userData.center=te,Nt[d]=[S,fe]}for(let te of[...B,...S?[S]:[]])te.matrixAutoUpdate=!1,te.frustumCulled=!1,te.userData.item=d,V.add(te);S&&V.add(Nt[d][1]),re[d]=B,ii.push(..._,...S?[S]:[]);let J=!!R.present[d];for(let te of[...B,...Nt[d]??[]])te.visible=J;dt?.live||b(),Je()}).catch(_=>{delete Or[d],console.warn("\u5C0F\u7269:",_?.message||_)})}let $e=new Hu,ur=[],ii=[],cs={},Sn={};fi.forEach((d,_)=>{cs[d]=_+1,Sn[d]={y:new Dt(170,15),s:new Dt(420,11)}});for(let d of re.base)ur.push({mesh:d,id:0});for(let d of fi){for(let _ of re[d]??[])_.matrixAutoUpdate=!1,ur.push({mesh:_,id:cs[d],glow:d==="door"}),d!=="curtain"&&ii.push(_),_.userData.item=d;for(let _ of Nt[d]??[])_.userData.halo||(_.matrixAutoUpdate=!1,ur.push({mesh:_,id:cs[d],glow:!0}),ii.push(_),_.userData.item=d)}let Ai=c0({renderer:w,tex:ee,receivers:ur,sunDir:De.uSunDir.value,winDir:De.uWinDir.value});U.push(Ai),xe.tLight.value=Ai.light.texture,xe.tLamp.value=Ai.lamp.texture;let zi=new Qe,hr=new Qe,Xo=new D,us=new yn,fr=new D,qo=new D(0,1,0),dt=null,hs="",Ku=d=>{let _=$e.spot(d),S=_.on==="table"||_.on==="dresser"?Sn[_.on].y.x:0;return Sn[d].y.x+S};function Gi(){for(let J of fi){if(!$e.has(J))continue;let{p:te,yaw:fe,wall:Ie,flip:et}=$e.pose(J),mt=tt[J],Ft=Sn[J].s.x,It=Ku(J);Xo.set(te[0]+(Ie==="left"?It:0),te[1]+(Ie?0:It),te[2]+(Ie==="right"?It:0)),us.setFromAxisAngle(qo,fe),fr.set(1-Ft*.45,1+Ft,1-Ft*.45),Ie&&fr.setScalar(1+Ft*.4),mt.scale&&fr.multiply(Hi.set(...mt.scale)),mt.sprite&&(us.setFromAxisAngle(qo,zd),et&&(fr.x*=-1)),zi.compose(Xo,us,fr).multiply(hr.makeTranslation(-mt.pivot[0],-mt.pivot[1],-mt.pivot[2])),J==="door"&&Wd.copy(zi);for(let hn of re[J]??[])hn.matrix.copy(zi);for(let hn of Nt[J]??[])hn.userData.halo?hn.position.copy(hn.userData.at).applyMatrix4(zi):hn.matrix.copy(zi)}let d=m0,_=$e.koron(),S=$e.has("rug")&&(()=>{let J=$e.pose("rug").p;return Math.hypot(_.x-J[0],_.z-J[2])<1.9})(),I=$e.has("zabuton")?$e.pose("zabuton").p:null,B=I?1-At(.55,1.15,Math.hypot(_.x-I[0],_.z-I[2])):0;d.set(_.x,Math.max(S?.075:0,B*.215),_.z)}let Sl=()=>{let d=[];for(let[_,[S,I,B]]of Object.entries(k1)){if(!$e.has(_))continue;let J=Nt[_]?.[0];if(!J)continue;let te=_==="garland"?[-1.9,-1.2,-.6,.6,1.2,1.9].map(fe=>new D(tt.garland.pivot[0]+fe,4.62,-2.36)):[J.userData.center.clone()];for(let fe of te)d.push({id:cs[_],at:fe.applyMatrix4(J.matrix),ch:S,gain:I,shadow:B})}return d};function b(d=!1,_=null){let S=_?[_,...$e.children(_)]:[];Gi(),Ai.refresh(Sl(),S.map(I=>cs[I]),d),$n(),Je()}let G=new St(z(new qn(1,1)),me({vertexShader:cr,fragmentShader:x0,..._l,uniforms:{uGlow:{value:0},uRay:{value:0},uRot:{value:0},uRing:{value:0},uTintA:{value:new Ce(1,.9,.74)}}}));G.quaternion.copy(Et),G.renderOrder=8;let ne=G.clone();ne.material=me({vertexShader:cr,fragmentShader:x0,..._l,uniforms:{...G.material.uniforms,uGlow:{value:0},uRay:{value:0},uRing:{value:0}}}),ne.renderOrder=20,F.add(G,ne);let $=96,j=[],Ue=11,qe=()=>(Ue=Ue*16807%2147483647)/2147483647;for(let d=0;d<$;d++)j.push(qe(),qe(),qe(),d/$);let Ne=z(new Ln);Ne.setAttribute("position",new _n(new Float32Array($*3),3)),Ne.setAttribute("aSeed",new _n(j,4));let Oe=new tr(Ne,me({vertexShader:X1,fragmentShader:q1,..._l,uniforms:{uT:We.uTime,uGather:{value:0},uBurst:{value:0},uLand:{value:0},uPx:{value:20},uFrom:{value:new D},uAt:{value:new D},uR:{value:Ae},uU:{value:_e}}}));Oe.frustumCulled=!1,Oe.renderOrder=21,F.add(Oe);let R={cx:0,cy:0,t:0,dirn:0,rate:1,actor:"koron",from:{x:0,y:0,w:100},danceTo:0,yaw:0,pitch:0,view:1,landed:9,clock:0,picW:2.48,present:{},at:"room",get out(){return this.at!=="room"},trip:null,touch:0,hu:0,hv:0},ie={sq:new Dt(300,8.5),wob:new Dt(520,8),lx:new Dt(210,6.4),lz:new Dt(210,6.4),dent:new Dt(420,15),px:new Dt(260,8),py:new Dt(260,8),pz:new Dt(260,8),yaw:new Dt(90,15),pit:new Dt(90,15),kl:new Dt(150,14),ex:new Dt(120,4.2),ey:new Dt(150,4.6),ez:new Dt(120,4.2)},Rt={sq:[230,6.2],wob:[420,6.4],lx:[210,5.2],lz:[210,5.2]},Ze=Object.fromEntries(Object.keys(Rt).map(d=>[d,[ie[d].k,ie[d].c]]));function bt(d){if(d=!!(d&&Z),d!==we){we=d;for(let _ of Object.values(pe))_.visible=!d;Z.show(d);for(let _ of Se)re[_]=d?Z.parts[_]:pe[_];for(let[_,[S,I]]of Object.entries(d?Rt:Ze))ie[_].k=S,ie[_].c=I;for(let _ of["ex","ey","ez"])ie[_].to=0,ie[_].reset()}}let an=()=>{we&&(ie.ex.to=ie.lx.x*1.5+ie.px.x*.55,ie.ey.to=ie.sq.x*1.1+ie.py.x*.5,ie.ez.to=ie.lz.x*1.5+ie.pz.x*.55)},Wt=d=>.42*Math.tanh(d/.42),zt=0,ln=null,Ge=0,dn=0,pt=!1,si=null,cn=0,di=0,pi=!0,Ei=.15,Ot=.29,be={yaw:new Dt(34,10.5),up:new Dt(34,10.5),turn:new Dt(110,19),ry:0,rp:0,sy:0,sp:0,movedAt:0,wait:!1,joyAt:0,joyTo:0,go:0,goTo:0,plan:null,busyAt:0},Bn=[be.yaw,be.up,be.turn],Vt=0,un=()=>R.actor==="koron"&&!(we&&(Z.gaze===!1||Z.rigid?.())),ri=(d,_,S)=>{let I=Math.atan2(d,_)-zd,B=Math.atan2(Math.sin(I),Math.cos(I));return Math.abs(B)>2.5&&be.go?Math.sign(be.go)*S:fn(B,-S,S)};function Yo(){let d=un()&&R.t>=on,_=R.hu>0,S=_?0:R.yaw,I=_?0:R.pitch,B=R.clock;if(R.trip||(be.turn.to=0),(S!==be.ry||I!==be.rp)&&(be.ry=S,be.rp=I,be.movedAt=B,be.wait=!0),be.wait&&B-be.movedAt>.3&&(be.wait=!1,be.sy=S,be.sp=I),be.plan&&B>be.plan[0].till&&(be.plan.shift(),be.plan[0]?be.plan[0].till=B+be.plan[0].t:be.plan=null),!d){be.plan=null,be.yaw.to=be.up.to=be.turn.to=0;return}if(m){be.yaw.to=0,be.up.to=Ei;return}let J=fn(-be.sy*.86,-.42,.42),te=Ei+be.sp*.6;R.trip?(J=0,te=.02):dt?.live&&dt.id==="koron"&&B<be.goTo?(J=be.go,te=.03):B>=be.joyAt&&B<be.joyTo?te+=Ot-Ei:be.plan&&(J=fn(J+be.plan[0].y,-.5,.5),te=be.plan[0].u),be.yaw.to=J,be.up.to=te}let Zu=(d=1.6)=>{be.plan=null,be.busyAt=performance.now(),m||(be.joyAt=R.clock+.08,be.joyTo=R.clock+d)},S0=()=>{be.plan=null,be.wait=!1,be.ry=be.sy=R.yaw,be.rp=be.sp=R.pitch,be.joyTo=be.goTo=0,Yo();for(let d of Bn)d.reset()},M0=()=>be.wait||be.plan||R.clock<be.joyTo||Bn.some(d=>!d.calm);function Vd(d=Math.random()<.5?-1:1){if(m||!un()||R.t<on||ln||yt||dt||fs||R.trip||R.dirn||R.hu>0||rt.on||R.danceTo||R.clock<be.joyTo)return!1;let _=1+Math.random()*.6;return be.plan=[{t:_,till:R.clock+_,y:d*(.26+Math.random()*.1),u:.05}],Math.random()<.45&&be.plan.push({t:.9,till:0,y:-d*.2,u:.1}),cn||(cn=R.clock),Je(),!0}function b0(){Vt||m||pt||P||!un()||R.t<on||(Vt=setTimeout(()=>{Vt=0,!(pt||P||document.hidden)&&(performance.now()-be.busyAt<6e3||!Vd())&&Je()},8e3+Math.random()*8e3))}let Hd=d=>{let _=de.get(d);if(!_?.moveMat||!ut[d])return null;let S=ut[d].key+(_.moves??0);return _.stayKey!==S&&(_.stayKey=S,_.stay=_.layout.koron()),_.stay},Tn={},Y1=structuredClone(Wo.day),Ml=null,Br="day",Vi=1;function w0(d,_){if(dt?.live)return;let S=R.present,I=Object.fromEntries(fi.map(te=>[te,d.includes(te)])),B=JSON.stringify([I,_??{}]);if(B===hs)return;let J=!hs;hs=B,R.present=I;for(let te of fi)I[te]&&(tt[te].sprite?yl(te):te.startsWith("h_")&&Yu(te));$e.set(fi.filter(te=>I[te]),_);for(let te of fi)I[te]&&te.startsWith("h_")&&!$e.saved[te]&&$e.settle(te);$e.placeDoor();for(let te of fi){for(let fe of re[te]??[])fe.visible=I[te];for(let fe of Nt[te]??[])fe.visible=I[te]&&!(te==="garland"&&fe.userData.halo)}if(Zo(),rt.on)for(let te of fi)I[te]&&!S[te]&&(Sn[te].s.v=2.4);b(J||!R.dirn&&R.t<on)}let Ko="yo",Wd=new Qe,T0=new Qe,Xd=()=>!!(R.present.door&&$e.doorFits&&Ko!=="none"),Zo=()=>{for(let d of re.door)d.visible=R.present.door&&$e.doorFits&&d.userData.style===Ko};function A0(d){d!==Ko&&(Ko=d,tt.door.w=d==="wa"?1.14:.6,$e.placeDoor(),Zo(),hs&&b())}function qd(d){let _=d0[d]??d0.white;_t.uBody.value.set(_.body),_t.uShade.value.set(_.shade),_t.uRim.value.set(_.rim),Je()}let kr=new Map,Yd=0;function Kd(d){return kr.has(d)||kr.set(d,t(d+".webp").then(_=>createImageBitmap(_,{colorSpaceConversion:"none",premultiplyAlpha:"none"})).then(_=>{if(P)throw _.close?.(),Error("\u7D42\u4E86");let S=z(new rn(_));return S.flipY=!1,S.wrapS=S.wrapT=Ji,S.generateMipmaps=!0,S.minFilter=Cn,S.magFilter=Zt,S.anisotropy=4,S.colorSpace=d.startsWith("floor")?sn:Nn,S.needsUpdate=!0,S.userData={img:_},S}).catch(_=>{throw kr.delete(d),_})),kr.get(d)}async function E0({floor:d,left:_,right:S}){let I=++Yd,B=["floor_"+d,"wall_"+_[0],"wall_"+S[0]],[J,te,fe]=await Promise.all(B.map(Kd));if(!(P||I!==Yd)){Ke.tFloor.value=J,Ke.tWallL.value=te,Ke.tWallR.value=fe,Ke.uFull.value.set(_[0]==="daisy"?1:0,S[0]==="daisy"?1:0),De.uFloorCol.value.set(p0[d]??p0.oak);for(let[Ie,et]of[["L",_[1]],["R",S[1]]]){let mt=zu[et]??zu.cream;Ke["uBase"+Ie].value.set(mt[1]),Ke["uInk"+Ie].value.set(mt[2])}Zd=B,Jd(),Je()}}let Zd=[];function Jd(){let d=[...Zd,...de.papers()];for(let[_,S]of kr)d.includes(_)||(kr.delete(_),S.then(I=>{I.dispose(),I.userData.img.close?.(),U.splice(U.indexOf(I),1)},()=>{}))}let Gs=(d,_,S)=>new Ce(d).lerp(new Ce(_),S),Ju=()=>R.trip?R.trip.u<.5?R.trip.from:R.trip.to:R.at,$d=()=>Ju()!=="room";function $n(){let d=Ml??Wo[Br],_=Wo[Br],S=Vi,I=(fe,Ie)=>Gs(d[fe][0],_[fe][0],S).multiplyScalar(Yt(d[fe][1],_[fe][1],S));Tn.sky=I("sky"),Tn.sun=I("sun"),Tn.win=I("win"),Tn.lamp=Yt(d.lamp,_.lamp,S),De.uSky.value.copy(Tn.sky),De.uSun.value.copy(Tn.sun),De.uWin.value.copy(Tn.win),Ut.uTop.value.copy(Gs(d.top,_.top,S)),Ut.uBot.value.copy(Gs(d.bot,_.bot,S)),Ut.uCloud.value.copy(Gs(d.cloud,_.cloud,S)),Ut.uStars.value=Yt(d.stars,_.stars,S),Ut.uMoon.value=Yt(d.moon,_.moon,S),Re.value=Tn.lamp;let B=new Ce(1,.66,.3),J=R.present.dome?"dome":"",te=R.present.bunny;xe.uLampA.value.copy(B).multiplyScalar(J?Tn.lamp*1.15:0),xe.uLampB.value.copy(new Ce(1,.74,.36)).multiplyScalar(te?Tn.lamp*.9:0),xe.uLampC.value.copy(new Ce(1,.72,.4)).multiplyScalar(Tn.lamp),De.uLampCol.value[0].copy(B).multiplyScalar(J?Tn.lamp*.85*($d()?0:1):0),De.uLampCol.value[1].copy(B).multiplyScalar(te?Tn.lamp*.6*($d()?0:1):0),R.lampAt=[J?Nt.dome[0].userData.center.clone().applyMatrix4(Nt.dome[0].matrix):null,te?Nt.bunny[0].userData.center.clone().applyMatrix4(Nt.bunny[0].matrix):null],(de.get(Ju())?.lamps??[]).slice(0,2).forEach(([Ie,et],mt)=>{R.lampAt[mt]=Ie,De.uLampCol.value[mt].copy(B).multiplyScalar(Tn.lamp*.5*et)}),Tn.bg="#"+Gs(d.bg,_.bg,S).getHexString(),Tn.bg2="#"+Gs(d.bg2,_.bg2,S).getHexString(),Tn.dark=Yt(d.stars,_.stars,S)}function R0(d,_=!1){if(!Wo[d]||d===Br&&(Vi===1||!_))return;let S=Ml??Wo[Br],I=Wo[Br],B=Vi,J=fe=>"#"+Gs(S[fe],I[fe],B).getHexString(),te=fe=>["#"+Gs(S[fe][0],I[fe][0],B).getHexString(),Yt(S[fe][1],I[fe][1],B)];Ml={sky:te("sky"),sun:te("sun"),win:te("win"),lamp:Yt(S.lamp,I.lamp,B),top:J("top"),bot:J("bot"),cloud:J("cloud"),stars:Yt(S.stars,I.stars,B),moon:Yt(S.moon,I.moon,B),bg:J("bg"),bg2:J("bg2")},Br=d,Vi=_||m?1:0,$n(),Je()}let Vs={top:0,bottom:0},Jo=1;function C0(d,_,S=Vs){A=Math.max(1,d),x=Math.max(1,_),Vs=S,Jo=Math.min(window.devicePixelRatio||1,n),w.setPixelRatio(Jo),w.setSize(A,x,!1),Ri(),Je()}let bl=40,$o=0,fs=null,vn={z:new Dt(170,24),x:new Dt(170,24),y:new Dt(170,24)};vn.z.x=vn.z.to=1;let I0=2.5,P0=.84,L0=1.2,jd=(d,_)=>{let S=Math.max(0,_-1)*.46;return fn(d,-S,S)},rt={on:!1,u:0,bottom:0,pick:"",touched:new Set},N0=new D(-2.42,5.36,-2.42),D0=.4,$u=d=>{let _=x-Vs.top-d;return[Math.min(A/8.72,_/9.15),Vs.top+_/2]};function U0(d,_=Vs.bottom){if(d!==rt.on){if(rt.on=d,rt.bottom=Math.max(Vs.bottom,_),dt&&Xr(!1),clearTimeout(Xs),rt.pick="",$e.away=d,gi.clear(),yt=null,mr(),ie.dent.to=ie.sq.to=0,d||mi(),!d&&R.at!=="room"&&rt.touched.clear(),!d&&rt.touched.size){let S=[...rt.touched];rt.touched.clear(),$e.fitKoron(S)&&(Gi(),hs=JSON.stringify([R.present,$e.saved]),a?.(structuredClone($e.saved)))}m||pt||R.t<on||R.trip||R.hu>0?rt.u=d?1:0:(ie.sq.v+=2.2,ie.wob.v+=1.6),Ri(),Je()}}let Hn={px:0,u:new Dt(120,22)};function F0(d){let _=d>Vs.bottom?1:0;if(_&&Math.abs(d-Hn.px)>1&&(Hn.px=d,Hn.u.x&&Ri()),Hn.u.to===_){Je();return}Hn.u.to=_,(m||pt)&&(Hn.u.reset(),Ri()),Je()}function Ri(){let d=$u(Vs.bottom),_=$u(rt.bottom),S=rt.u&&At(0,1,rt.u);if(bl=Yt(d[0],_[0],S),$o=Yt(d[1],_[1],S),Hn.u.x){let I=$u(Hn.px);bl=Yt(bl,I[0],Hn.u.x),$o=Yt($o,I[1],Hn.u.x)}T=bl*vn.z.x,R.cx=A*(.5+vn.x.x),R.cy=$o+x*vn.y.x,Y.left=-R.cx/T,Y.right=(A-R.cx)/T,Y.top=R.cy/T,Y.bottom=-(x-R.cy)/T,Y.updateProjectionMatrix()}function mi(){if(fs=null,vn.z.to=1,vn.x.to=vn.y.to=0,m||pt){for(let d of Object.values(vn))d.reset();Ri()}Je()}let O0=()=>fs||Object.values(vn).some(d=>!d.calm);function B0(d,_,S,I){if(d==="start"){if(pt||R.trip||R.dirn||R.hv||R.t<on||dt?.live||yt?.kind==="carry"||vt?.moved&&vt.b)return!1;clearTimeout(Xs),be.plan=null,vt&&(vt=null),gi.clear(),yt=null,ln=null,ie.dent.to=ie.sq.to=0;for(let te of["px","py","pz"])ie[te].to=0;return R.touch=R.clock,fs={x:_,y:S,d:Math.max(24,I),z:vn.z.x,ox:vn.x.x*A,oy:vn.y.x*x},Je(),!0}let B=fs;if(!B)return!1;if(d==="move"){let te=R.hu>0,fe=te?.85:.66,Ie=te?1.7:I0,et=fn(B.z*Math.max(24,I)/B.d,fe,Ie),mt=et/B.z,Ft=A/2,It=$o;vn.z.x=et,vn.x.x=jd((_-Ft-(B.x-Ft-B.ox)*mt)/A,et),vn.y.x=jd((S-It-(B.y-It-B.oy)*mt)/x,et);for(let hn of Object.values(vn))hn.to=hn.x,hn.v=0;return B.lx=_,B.ly=S,Ri(),Je(),!0}fs=null;let J=vn.z.x;if(R.hu>0){if(J>L0&&d==="end"&&!Ws){let te=sh(B.lx,B.ly);rh(rp(te)??K.reduce((fe,Ie)=>Math.hypot(te.x-Ct[fe].x.x,te.z-Ct[fe].z.x)<=Math.hypot(te.x-Ct[Ie].x.x,te.z-Ct[Ie].z.x)?fe:Ie))}mi()}else J<P0&&d==="end"&&!rt.on?(mi(),f?.()):J<1.08&&mi();return Je(),!0}let wl=(d,_,S,I=new D)=>I.copy(ze).addScaledVector(Ae,(d-R.cx)/T).addScaledVector(_e,(R.cy-_)/T).addScaledVector(ye,S),ds=d=>{let _=d.clone().sub(ze);return{x:R.cx+_.dot(Ae)*T,y:R.cy-_.dot(_e)*T}},Qd=new yn().setFromAxisAngle(new D(0,1,0),zd),ps=new yn,Hi=new D,ep=new D,jo=new D,Wi=new yn,Qo=new D,ms=new D(0,1,0),tp=9.4,An={};function ju(){let d=R.t,_=R.actor==="koron",S=fn((d-1.42)/.82),I=d>=on?1:S<=0?0:kd(S,1.15),B=R.trip,J=B?B.u:1,te=.5,fe=Ju(),Ie=B&&B.from!=="soto"&&B.to!=="soto",et=Ie?.47:te,mt=B?J<et?At(.04,.4,J):1-At(.6,.97,J):0,Ft=!B||Ie?1:J<te?1-.92*At(.4,te,J)**1.6:.08+.92*kd(fn((J-te)/.17),1),It=N[fe].scale,hn=fe==="room"||fe==="soto"?null:Hd(fe);fe==="room"?wn.copy(m0):hn?wn.set(hn.x,hn.y,hn.z):wn.set(...N[fe].at);let qi=fe!=="soto"&&!B&&!R.hu?At(0,1,rt.u):0,Rl=Yt(1,D0,qi);qi&&(wn.lerp(N0,qi),wn.y+=4*rt.u*(1-rt.u)*.9);let gr=1,qs=B?Math.sign(W.indexOf(B.to)-W.indexOf(B.from)):0,Bt=Ie?qs>0?At(.36,.72,J):At(.28,.64,J):0;if(B){let st=fe===B.from?B.to:B.from,kn=Ie&&fe==="room"&&st==="genkan";if(kn&&!Xd())Fr.set(2.8,.02,.95);else if(kn){let Ii=$e.pose("door");Fr.set(Ii.p[0],.02,Ii.p[2]),Hi.set(Ko==="wa"?-.46:0,0,.34).applyAxisAngle(ms,Ii.yaw),Fr.add(Hi)}else Fr.set(...N[fe].doors[st]??N[fe].doors.any??N[fe].doors[fe==="room"?"kitchen":"room"]);let Cx=wn.x,Ix=wn.z,Ap=At(.86,1,mt);if(wn.lerp(Fr,mt),fe==="genkan"&&Ie&&(wn.y=ks.floor*At(ks.edge-.25,ks.edge+.25,wn.z)),wn.y+=Math.abs(Math.sin(mt*Math.PI*2.5))*(fe==="soto"?.3:.5)*(1-Ap),gr=Yt(1,fe==="soto"?.36:.4,At(.1,.95,mt))*(1-Ap),un()){let Ii=J<et?1:-1,Lx=J>.02&&J<.9;be.go=be.turn.to=Lx?ri((Fr.x-Cx)*Ii,(Fr.z-Ix)*Ii,.85):0,B.half!==Ii&&(B.half&&be.turn.reset(),B.half=Ii)}fe==="room"&&Gi();let Px=Ie&&(B.from==="genkan"||B.to==="genkan")?B.to==="genkan"?At(.1,.26,J):At(.42,.52,J)*(1-At(.86,.97,J)):0;for(let Ii of re.door)Ii.userData.slide&&Ii.matrix.copy(Wd).multiply(T0.makeTranslation(.9*Px,0,0))}let vs=(B&&!Ie?J<te?.9*At(.38,te,J):-.9*(1-At(te,.7,J)):0)+R.yaw+ie.yaw.x+(d>=on?0:(1-At(0,1,S))*-.95),Ci=R.pitch+ie.pit.x;Wi.setFromAxisAngle(Ae,Ci).multiply(ps.setFromAxisAngle(ms,vs)),V.quaternion.copy(Wi);let qr=Yt(.16,1,I)*Ft;V.scale.setScalar(qr);for(let st of W)ge[st].visible=S>0&&(Ie?st===B.from&&Bt<.999||st===B.to&&Bt>.001:fe===st);Qo.copy(ze).sub(Hi.copy(ze).applyQuaternion(Wi).multiplyScalar(qr)),V.position.copy(Qo);for(let st of W)st!=="room"&&(ge[st].quaternion.copy(Wi),ge[st].position.copy(Qo),ge[st].scale.setScalar(qr));if(Ie){for(let st of[B.from,B.to])de.get(st)?.hideHigh(!1);ge[B.from].position.addScaledVector(Ae,-qs*tp*Bt),ge[B.to].position.addScaledVector(Ae,qs*tp*(1-Bt))}let ph=R.hu>0;if(ph?X0(Ci):lt.value<90&&W0(),fe==="soto"){Pe.value=m?0:fn((40-(R.clock-R.touch))/4),ce.uPx.value=T*Jo;for(let st of ke)st.position.y=st.userData.y+Math.sin(ue.value*1.9)*.028*Pe.value}if((Object.values(Sn).some(st=>!st.y.calm||!st.s.calm||st.y.x||st.s.x)||dt?.live)&&Gi(),V.updateMatrixWorld(!0),xe.uRoomInv.value.copy(V.matrixWorld).invert(),!ph)for(let st of B?[B.from,B.to]:[fe])de.get(st)?.frame();let ia=R.from,Cl=ia.w/T/2.48,gx=Yt(ia.x,A/2,.55),Il=At(Fn,1.54,d),xx=1+.42*kd(fn((d-1.08)/.5),1.6)*At(1.05,1.2,d),vx=Yt(Cl,Math.max(Cl,1),.35*Il)*xx,_x=Yt(ia.y,Math.min(ia.y,R.cy+1.2*T),Il)-Il*.55*T;wl(Yt(ia.x,gx,Il),_x,14,ep),jo.copy(wn).applyQuaternion(Wi).add(Qo),qr!==1&&jo.copy(wn).applyQuaternion(Wi).multiplyScalar(1).add(Hi.copy(ze).sub(Hi.clone().applyQuaternion(Wi)));let jt=fn((d-2.12)/(zs-2.12)),yp=jt*jt*(3-2*jt)*.35+jt*.65,yx=At(1.9,2.1,d)*(1-At(2.1,2.2,d));k.position.lerpVectors(ep,jo,yp);let Sx=4*jt*(1-jt);k.position.addScaledVector(_e,Sx*(1.15+(1-jt)*.9)),B&&k.position.copy(wn).multiplyScalar(qr).applyQuaternion(Wi).add(ge[fe].position);let Yr=B?Math.max(.001,It*gr*qr):Yt(vx,It,yp)*Rl;k.scale.setScalar(Yr),ps.copy(Wi).multiply(Qd),k.quaternion.copy(Et).slerp(ps,At(.25,1,jt));let mh=At(.55,1,jt);be.turn.x&&k.quaternion.multiply(ps.setFromAxisAngle(ms,be.turn.x*mh));let Mx=Math.sin(fn((d-1.1)/.9)*Math.PI*2)*.26*(d<2.1?1:0);k.quaternion.multiply(ps.setFromAxisAngle(ms,Mx)),jt>0&&jt<1&&k.quaternion.multiply(ps.setFromAxisAngle(new D(0,0,1),Math.sin(jt*Math.PI)*-.3));let bx=jt>0&&jt<1?Math.cos(jt*Math.PI)**2*.17*At(0,.15,jt)-(1-Math.abs(2*jt-1))*.04:0,Sp=d>Fn&&d<2?.2*Math.exp(-(d-Fn)*4.2)*Math.cos((d-Fn)*17):0,wx=-.065*At(.8,1,jt);We.uSag.value=At(.8,1,jt)*(we?.4:1),We.uSq.value=fn(wx+ie.sq.x+(B&&mt>0&&mt<1?(Math.abs(Math.sin(mt*Math.PI*2.5))-.45)*.26:0)+bx+Sp-yx*.24,-.52,.6),We.uWob.value=ie.wob.x+Sp*.35,We.uGaze.value.set(be.yaw.x*mh,be.up.x*mh),We.uLean.value.set(ie.lx.x,ie.lz.x),We.uDent.value=ie.dent.x,We.uPull.value.set(ie.px.x,ie.py.x,ie.pz.x),we&&(an(),Z.uEar.value.set(Wt(ie.ex.x-ie.ex.to),Wt(ie.ey.x-ie.ey.to)*.8,Wt(ie.ez.x-ie.ez.to)),Z.uFlop.value.set(Wt(ie.ey.to-ie.ey.x)*.55,0)),We.uTime.value=R.clock,We.uShiver.value=0,We.uWhite.value=d>=1.75?0:1-At(Fn+.05,1.62,d),We.uSweep.value=d>1.5&&d<2.1?Yt(-1.3,1.3,(d-1.5)/.55):9,We.uGround.value=jt,k.visible=_&&d>=Fn;let Mp=B||we&&Q.value>.3||R.clock<zt||d>1.5&&d<zs;if(re.koron_smile.visible=Mp,re.koron_mouth.visible=!Mp,jt>=1&&(ie.kl.x>5e-4||dt?.live)&&k.position.addScaledVector(ms,ie.kl.x),dt?.live&&!dt.R&&dt.id!=="koron"){let{p:st,wall:kn}=$e.pose(dt.id);xe.uLift.value.set(st[0],st[1],st[2],kn?0:tt[dt.id].r*1.05)}else xe.uLift.value.w=0;if(ph){let st=ge[fe];k.position.copy(wn).multiplyScalar(st.scale.x).applyQuaternion(st.quaternion).add(st.position),Yr=It*st.scale.x,k.scale.setScalar(Yr),k.quaternion.copy(zr).multiply(Qd),be.turn.x&&k.quaternion.multiply(ps.setFromAxisAngle(ms,be.turn.x))}xe.uFlat.value=_?1:.36;let Tx=Math.max(0,k.position.y-jo.y);xe.uShadow.value.set(wn.x+ie.lx.x*.1,.08+Tx*(jt<1?1:0)+ie.kl.x,wn.z,(_?1.16:R.picW*.4)*(It/.96)*Rl*(B?Math.max(.001,gr):1)*(1-Math.min(0,ie.sq.x)*.3));let Ax=jt<=0?0:_?At(.45,1,jt):At(.45,1,jt)*.8;for(let st of W)nt[st].value=st===fe?Ax*(1-qi):0;for(let st of[0,1]){let kn=R.lampAt?.[st];kn&&De.uLampPos.value[st].copy(kn).applyQuaternion(Wi).add(Qo)}for(let st of Object.values(Nt))for(let kn of st)kn.userData.halo&&kn.quaternion.copy(V.quaternion).invert().multiply(Et);let Ex=fn((d-.35)/.7),sa=d<Fn?At(.45,Fn,d)**2:Math.exp(-(d-Fn)*4.6),bp=Hi.copy(k.position).addScaledVector(d<2.12?_e:ms,.95*Yr);for(let st of[G,ne])st.position.copy(bp).addScaledVector(ye,st===G?-4:4),st.visible=d>.3&&d<2.3;let Pl=G.material.uniforms,wp=ne.material.uniforms;G.scale.setScalar(5+7*sa*Cl+3),Pl.uGlow.value=sa*.95,Pl.uRay.value=sa*1.15*At(.6,1,d),Pl.uRot.value=d*.9,Pl.uRing.value=fn((d-Fn)/.75),ne.scale.setScalar(4.6+2.5*sa),wp.uGlow.value=sa*.62*(d<Fn+.55?1:0),wp.uRing.value=0;let Kr=Oe.material.uniforms;Kr.uGather.value=d<1.15?Ex:0,Kr.uBurst.value=d>Fn?fn((d-Fn)/1.05):0,Kr.uLand.value=R.landed<.75?R.landed/.75:0,Kr.uFrom.value.copy(bp).addScaledVector(ye,6),Kr.uAt.value.copy(jo).addScaledVector(ye,5),Kr.uPx.value=T*.42*Jo,Oe.visible=d>.3&&d<2.2||R.landed<.75;let Tp=d<Fn?At(.28,.95,d):0,Rx=d<.3?Math.sin(fn(d/.28)*Math.PI):0,gh=At(1.34,1.98,d);if(An.flat=1-At(1.42,1.98,d),An.flatScale=Yt(1,.36,gh*gh*.6+gh*.4),An.bg=At(1.22,1.75,d),An.shakeX=Math.sin(d*74)*Tp*2.6,An.shakeR=Math.sin(d*63+1)*Tp*1.9,An.hop=Rx*7,An.white=d<Fn?At(.55,Fn,d):_?0:1-At(Fn+.05,1.62,d),An.actor=_?d<Fn?"pic":"gl":"pic",An.t=d,An.done=d>=on,An.bgA=Tn.bg,An.bgB=Tn.bg2,An.dark=Tn.dark,!_){let st=ds(k.position),kn=1+We.uSq.value;An.pic=d<Fn?null:{x:st.x,y:st.y,s:Yr/Cl,sx:1/Math.sqrt(kn),sy:kn,r:-(ie.lx.x-ie.lz.x)*12+(jt>0&&jt<1?Math.sin(jt*Math.PI)*9:0)}}An.pick=rt.on&&rt.pick&&!dt&&(xs()?.layout??$e).has(rt.pick)?xp(rt.pick):null,An.house=R.hu>.85?K.map(st=>{th.set(0,0,0);let kn=ds(ta(Ct[st].x.x+.33,Ct[st].y.x,Ct[st].z.x+.33,th));return{id:st,x:kn.x,y:kn.y}}):null;let xh=ds(k.position);An.head={x:xh.x,y:xh.y-(_?we?Z.top:1.93:0)*T*Yr,foot:xh.y}}function Qu(){return pi||!Hn.u.calm||rt.u!==(rt.on?1:0)||O0()||R.trip||j0()||Ai.busy||dt?.live||Object.values(Sn).some(d=>!d.y.calm||!d.s.calm)||de.get(R.at)?.busy||R.dirn||R.danceTo||ln||Vi<1||R.landed<.8||R.clock<zt+.05||Q.value>0||cn||M0()||!Object.values(ie).every(d=>d.calm)}let zr=new yn,eh=new yn,th=new D,Tl=new D,nh=new D,Gt={},Ct={},dr={},vt=null,ih=!1,ea=.45,gs={x:new Dt(120,20),z:new Dt(120,20),k:new Dt(120,20)};for(let d of K)Gt[d]={...N[d].cell},Ct[d]={x:new Dt(260,22),z:new Dt(260,22),a:new Dt(150,14),y:new Dt(200,16)};function k0(d){let _=Object.fromEntries(d.map(I=>[I.id,I.type])),S=!1;for(let I of Object.keys(X))if(_[I]!==X[I]){R.at===I&&(R.at="room",$n()),vt?.b===I&&(vt=null),dt?.R?.id===I&&(dt=null,yt=null),de.close(I),F.remove(ge[I]);for(let B of[ge,Ct,Gt,dr,Te,nt,N,X,ut])delete B[I];S=!0}for(let{id:I,type:B,x:J,z:te,r:fe}of d)if(X[I])Gt[I]={x:J,z:te,r:fe&3};else{let[Ie,et,mt]=dl[B].koron,Ft=ge[I]=new Pn;Ft.visible=!1,F.add(Ft),X[I]=B,nt[I]={value:0},N[I]={at:[Ie,.02,et],scale:mt,doors:{any:[-1.3,.02,2.75]},wall:"#f3e9d8",cell:{x:J,z:te,r:fe}};let It=new St(z(new Si(3.6,.3,.8)),le[0].material);It.position.set(-.9,.1,2.6),It.visible=!1,It.userData.item="in",Ft.add(It),Te[I]=[It],Ct[I]={x:new Dt(260,22),z:new Dt(260,22),a:new Dt(150,14),y:new Dt(200,16)},Gt[I]={x:J,z:te,r:fe&3},Ct[I].x.x=J,Ct[I].z.x=te,Ct[I].a.x=Ct[I].a.to=(fe&3)*Math.PI/2,Ct[I].y.x=R.hu>0?2.4:0,S=!0}if(S){let I=d.map(B=>B.id);W=[...I.slice().reverse(),...lr],K=[...ml,...I]}Gr(R.hu===0),Je()}function z0(d,{items:_,place:S,decor:I}){let B=ut[d]??={},J=JSON.stringify([_,S]),te=JSON.stringify(I);B.key===J&&B.decorKey===te||(Object.assign(B,{items:_,place:S,decor:I,key:J,decorKey:te}),Ye(d))}let Hs=6,G0=(d,_)=>Math.abs(d.x-_.x)+Math.abs(d.z-_.z)===1,np=d=>{let _=Object.keys(d),S=new Set([_[0]]),I=[_[0]];for(;I.length;){let B=I.pop();for(let J of _)!S.has(J)&&G0(d[B],d[J])&&(S.add(J),I.push(J))}return S.size===_.length},V0=d=>{let _=K.filter(I=>I!==d),S=[];for(let I of _)for(let[B,J]of[[1,0],[-1,0],[0,1],[0,-1]]){let te={x:Gt[I].x+B,z:Gt[I].z+J};!_.some(fe=>Gt[fe].x===te.x&&Gt[fe].z===te.z)&&!S.some(fe=>fe.x===te.x&&fe.z===te.z)&&np({...Gt,[d]:te})&&S.push(te)}return S};function Gr(d=!1){let _=Ie=>{let et=K.map(mt=>Ie(Gt[mt]));return[Math.min(...et),Math.max(...et)]},[S,I]=_(Ie=>Ie.x-Ie.z),[B,J]=_(Ie=>Ie.x+Ie.z),te=(S+I)/2,fe=(B+J)/2;gs.x.to=(te+fe)/2,gs.z.to=(fe-te)/2,gs.k.to=Math.min(.66,8.4/((I-S+2)*Hs*Math.SQRT1_2),9.5/((J-B+2)*Hs*.46));for(let Ie of K)if(Ct[Ie].x.to=Gt[Ie].x,Ct[Ie].z.to=Gt[Ie].z,d){Ct[Ie].a.to=Gt[Ie].r*Math.PI/2;for(let et of Object.values(Ct[Ie]))et.reset()}if(d)for(let Ie of Object.values(gs))Ie.reset()}let H0={};function ip(){let d=H0.box??=z(new Si(1,1,1)).translate(0,.5,0);for(let _ of K){if(dr[_])continue;let S=dr[_]=new Pn,I=(te,fe,Ie,et,mt,Ft)=>{let It=new St(d,me({vertexShader:Dd,fragmentShader:Ud,uniforms:{uSky:De.uSky,uSun:De.uSun,uSunDir:De.uSunDir,uC:te}}));return It.position.set(et,-.24,mt),It.scale.set(fe,1,Ie),It.userData.wall=Ft,It.frustumCulled=!1,S.add(It),It},B=_==="room"?[Ke.uBaseL,Ke.uBaseR]:de.get(_)?.out??[0,1].map(()=>({value:Ur(N[_].wall)}));I(B[0],.41,5.98,-2.785,0,!0),I(B[1],5.98,.41,0,-2.785,!0);for(let te of[I(B[0],.53,5.985,-2.725,0,!1),I(B[1],5.985,.53,0,-2.725,!1)])te.userData.cap=!0,te.scale.y=.07;let J=I({value:Ur("#efe2d0")},5.975,5.975,0,0,!1);if(J.position.y=-.588,J.scale.y=.345,ge[_].add(S),N[_].back){let{x:te,w:fe,h:Ie,arch:et,c:mt}=N[_].back,Ft=new Eo;Ft.moveTo(te-fe,0),Ft.lineTo(te+fe,0),Ft.lineTo(te+fe,Ie),et?Ft.absarc(te,Ie,fe,0,Math.PI):Ft.lineTo(te-fe,Ie),Ft.lineTo(te-fe,0);let It=new St(z(new za(Ft,{depth:.1,bevelEnabled:!1,curveSegments:24})),me({vertexShader:Dd,fragmentShader:Ud,uniforms:{uSky:De.uSky,uSun:De.uSun,uSunDir:De.uSunDir,uC:{value:Ur(mt)}}}));It.position.z=-2.62,It.userData.back=!0,S.add(It)}}}let Xi=new St(z(new qn(5.7,5.7)),me({vertexShader:cr,fragmentShader:"varying vec2 vUv; void main(){ vec2 d = abs(vUv - .5) * 2.; float e = max(d.x, d.y); gl_FragColor = vec4(.98, .72, .60, (.30 + .5 * smoothstep(.90, .93, e)) * (1. - smoothstep(.985, 1., e))); }",transparent:!0,depthWrite:!1,depthTest:!1}));Xi.geometry.rotateX(-Math.PI/2),Xi.visible=!1,Xi.renderOrder=2,F.add(Xi);function sp(d){if(ih!==d){ih=d,re.sky.visible=!d;for(let _ of fi){if(_==="door")continue;let S=R.present[_]&&!(d&&(tt[_].kind==="wall"||tt[_].kind==="fixed"||$e.pose(_).p[1]>1.45));for(let I of re[_]??[])I.visible=S;for(let I of Nt[_]??[])I.visible=S&&!(_==="garland"&&I.userData.halo)&&!(d&&I.userData.halo)}for(let _ of K)de.get(_)?.hideHigh(d);Zo()}}function W0(){lt.value=99,sp(!1),Ws="",Xi.visible=!1;for(let d of Object.values(dr))d.visible=!1}let ta=(d,_,S,I)=>I.set(d*Hs-Tl.x,_,S*Hs-Tl.z).sub(nh).multiplyScalar(ea).applyQuaternion(zr).add(ze);function X0(d){let _=At(0,1,R.hu),S=Ct[R.at]??Ct.room,I=-S.a.x,B=Math.atan2(Math.sin(I),Math.cos(I));ea=Math.exp(Yt(0,Math.log(gs.k.x),_)),zr.setFromAxisAngle(Ae,d+.24*_).multiply(eh.setFromAxisAngle(ms,B*(1-_)+R.yaw)),Tl.set(Yt(S.x.x,gs.x.x,_)*Hs,0,Yt(S.z.x,gs.z.x,_)*Hs),nh.copy(ze).lerp(th.set(0,.1,0),_),lt.value=Yt(5.6,1.32,At(.05,.75,R.hu)),sp(R.hu>.3);for(let J of K){let te=Ct[J],fe=ge[J];if(fe.visible=R.hu>.02||J===R.at,fe.quaternion.copy(zr).multiply(eh.setFromAxisAngle(ms,te.a.x)),fe.scale.setScalar(ea),ta(te.x.x,te.y.x,te.z.x,fe.position),dr[J]){dr[J].visible=!0;for(let Ie of dr[J].children)Ie.userData.back?Ie.visible=lt.value<5:Ie.userData.cap?(Ie.position.y=lt.value-.05,Ie.visible=lt.value<5):Ie.userData.wall&&(Ie.scale.y=Math.min(5.46,lt.value)+.24)}}Xi.visible=!!(vt?.cell&&vt.moved),Xi.visible&&(ta(vt.cell.x,-.6,vt.cell.z,Xi.position),Xi.quaternion.copy(zr),Xi.scale.setScalar(ea)),V.updateMatrixWorld(!0),xe.uRoomInv.value.copy(V.matrixWorld).invert();for(let J of K)de.get(J)?.frame()}let Ws="",sh=(d,_)=>{let S=eh.copy(zr).invert(),I=wl(d,_,40).sub(ze).applyQuaternion(S).multiplyScalar(1/ea).add(nh).add(Tl),B=ye.clone().negate().applyQuaternion(S),J=(.4-I.y)/B.y;return{x:(I.x+B.x*J)/Hs,z:(I.z+B.z*J)/Hs}},rp=d=>K.find(_=>Math.abs(d.x-Ct[_].x.x)<.5&&Math.abs(d.z-Ct[_].z.x)<.5);function q0(d,_,S){let I=sh(_,S),B=rp(I),J=Ws&&B!==Ws?void 0:B;return vt={id:d,b:J,x:_,y:S,p:I,moved:!1,yaw:R.yaw,from:J&&{...Gt[J]}},Je(),"house"}function Y0(d,_,S){if(!vt||vt.id!==d||!vt.moved&&Math.hypot(_-vt.x,S-vt.y)<9)return;if(!vt.b){vt.moved=!0;let fe=.6;R.yaw=fe*Math.tanh((vt.yaw+(_-vt.x)*.005)/fe),Je();return}vt.moved||(vt.moved=!0,Ct[vt.b].y.to=1.1,vt.cells=V0(vt.b),l?.(vt.b));let I=sh(_,S),B=Ct[vt.b];B.x.to=vt.from.x+I.x-vt.p.x,B.z.to=vt.from.z+I.z-vt.p.z;let J=vt.from,te=Math.hypot(B.x.to-J.x,B.z.to-J.z);for(let fe of vt.cells){let Ie=Math.hypot(B.x.to-fe.x,B.z.to-fe.z);Ie<te&&(te=Ie,J=fe)}vt.cell=J,Je()}function K0(d,_){let S=vt;if(!S||S.id!==d)return;if(vt=null,!S.b){Je();return}if(!S.moved){!_&&!Ws&&rh(S.b);return}let I=_?S.from:S.cell??S.from;Gt[S.b]={...Gt[S.b],x:I.x,z:I.z},Ct[S.b].y.to=0,Z0(),Gr(),h?.(structuredClone(Gt)),Je()}function Z0(){let d=Gt.room.x,_=Gt.room.z;if(!(Math.max(...K.flatMap(S=>[Math.abs(Gt[S].x),Math.abs(Gt[S].z)]))<40))for(let S of K){Gt[S].x-=d,Gt[S].z-=_;for(let I of["x","z"])Ct[S][I].x-=I==="x"?d:_}}function J0(d){Ct[d]&&(Gt[d].r=(Gt[d].r+1)%4,Ct[d].a.to+=Math.PI/2,Ct[d].y.v=5,h?.(structuredClone(Gt)),Je())}let pr=null,op=!1;function rh(d){Ws||R.hv||!K.includes(d)||(mi(),R.at=d,R.yaw=R.pitch=0,$n(),R.hv=-1,c?.("enter:"+d),Je())}function $0(d,_=!0){for(let S of K){let I=d?.[S];Number.isInteger(I?.x)&&Number.isInteger(I?.z)?Gt[S]={x:I.x,z:I.z,r:(I.r|0)&3}:ml.includes(S)&&(Gt[S]={...N[S].cell})}if(new Set(K.map(S=>Gt[S].x+","+Gt[S].z)).size<K.length||!np(Gt))for(let S of ml)Object.keys(X).length||(Gt[S]={...N[S].cell});Gr(_)}Gr(!0);let j0=()=>R.hv||vt||R.hu>0&&[...Object.values(gs),...K.flatMap(d=>Object.values(Ct[d]))].some(d=>!d.calm),Q0=()=>R.at==="soto"&&!m&&R.t>=on&&R.clock-R.touch<40;function oh(d){if(Ge=0,P||pt)return;if(dn&&d-dn<30&&!Qu()){Ge=requestAnimationFrame(oh);return}let _=dn?Math.min(.05,(d-dn)/1e3):1/60;dn=d;try{ap(_),Vr()}catch(S){console.warn(S),r?.(S);return}Qu()||Q0()?(Ge||(Ge=requestAnimationFrame(oh)),R.at==="soto"&&!Qu()&&up(!0)):Ge||(dn=0,up())}function ap(d){if(pi=!1,R.clock+=d,R.landed+=d,ue.value+=d*(.15+.85*Pe.value),!fs&&Object.values(vn).some(S=>S.x!==S.to||S.v)){let S=Math.max(1,Math.ceil(d*240));for(let I of Object.values(vn)){for(let B=0;B<S;B++)I.step(d/S);I.calm&&I.reset()}Ri()}if(Hn.u.calm||(Hn.u.step(d),Hn.u.calm&&Hn.u.reset(),Ri()),rt.u!==(rt.on?1:0)&&(rt.u=fn(rt.u+(rt.on?d:-d)/.5),rt.u===(rt.on?1:0)&&(R.landed=.3,ie.sq.v=-3,ie.wob.v=2),Ri()),R.trip){let S=R.trip.u;R.trip.u+=d/2.1,S<.5&&R.trip.u>=.5&&$n(),R.trip.u>=1&&uh(!0)}if(R.dirn){let S=R.t;R.t=fn(R.t+R.dirn*d*R.rate,0,on),S<zs&&R.t>=zs&&R.dirn>0&&hh(),(R.dirn>0&&R.t>=on||R.dirn<0&&R.t<=0)&&hp()}if(R.hv&&(R.hu=fn(R.hu+R.hv*d/.85),R.hu===(R.hv>0?1:0))){R.hv=0;let S=pr;pr=null,S?.(),R.hu||(R.landed=.25,ie.sq.v=-2.2)}if(R.hu>0){let S=Math.max(1,Math.ceil(d*240)),I=[...Object.values(gs),...K.flatMap(B=>Object.values(Ct[B]))];for(let B=0;B<S;B++)for(let J of I)J.step(d/S);for(let B of I)B.calm&&B.reset()}if(R.danceTo){let S=R.clock<R.danceTo,I=Math.sin((R.danceTo-R.clock)*12.2);ie.lx.to=S?I*.3:0,ie.lz.to=S?-I*.3:0,ie.sq.to=S?-.05+.07*Math.cos((R.danceTo-R.clock)*24.4):0,S||(R.danceTo=0)}if(Vi<1&&(Vi=Math.min(1,Vi+d/1.1),$n(),Vi>=1&&(Ml=null)),cn){let S=(R.clock-cn)/.19;Q.value=S>=1?0:Math.sin(fn(S)*Math.PI)**.6*.94,S>=1&&(cn=0)}{let S=de.get(R.at);if(S?.busy){for(let I=0;I<8;I++)S.step(d/8);S.arrange()}}Yo();let _=Math.max(1,Math.ceil(d/(1/240)));for(let S=0;S<_;S++){an();for(let I of Bn)I.step(d/_);for(let I of Object.values(ie))I.step(d/_);for(let I of Object.values(Sn))I.y.step(d/_),I.s.step(d/_)}for(let S of Object.values(Sn))S.y.calm&&S.y.reset(),S.s.calm&&S.s.reset();for(let S of[...Object.values(ie),...Bn])S.calm&&S.reset()}let ah=e?.getContext("2d"),lp=new D,lh="",ch=!1;function ex(){if(!ah)return;let d=[];if(An.pic&&R.actor!=="koron"&&R.at==="room"&&!R.trip&&!R.hu){let S=B=>B.x*ye.x+B.z*ye.z,I=S(k.position);for(let B of fi){if(!$e.has(B)||tt[B].low||tt[B].kind==="wall"||tt[B].kind==="fixed")continue;let J=$e.spot(B).on;J==="up"||J==="low"||(lp.set(...$e.pose(J==="table"||J==="dresser"?J:B).p).applyMatrix4(V.matrixWorld),S(lp)>I+.02&&d.push(B))}}let _=d.join();if(_!==lh){lh=_;for(let S of fi)for(let I of[...re[S]??[],...Nt[S]??[]])d.includes(S)&&!I.userData.halo&&I.material!==nn?I.layers.enable(1):I.layers.disable(1)}!d.length&&!ch||(e.width!==s.width||e.height!==s.height?(e.width=s.width,e.height=s.height):ah.clearRect(0,0,e.width,e.height),ch=d.length>0,ch&&(Y.layers.set(1),w.render(F,Y),Y.layers.set(0),ah.drawImage(s,0,0)))}function Vr(){Ai.busy&&Ai.step(),ju(),ex(),w.render(F,Y),cp++,i?.(An)}let cp=0;function Je(){pi=!0,!Ge&&!pt&&!P&&(dn=0,Ge=requestAnimationFrame(oh))}function uh(d){let _=R.trip;_&&(R.trip=null,R.at=_.to,be.busyAt=performance.now(),Gi(),R.touch=R.clock,$n(),d&&(hh(),ie.sq.v=-2.6,ie.wob.v=1.8),_.done(),Je())}function up(d){b0(),!(d&&di)&&(clearTimeout(di),!(m||pt||P||R.actor!=="koron"||R.t<on)&&(di=setTimeout(()=>{di=0,!(pt||P||document.hidden)&&(cn=R.clock,Je())},4200+Math.random()*4200)))}function hh(){R.landed=0,ie.sq.v=-5.6,ie.wob.v=3.4,ie.lx.v=.9,ie.lz.v=.4}function hp(){R.dirn=0;let d=si;si=null,d?.()}function Al(d){R.t=d;for(let _ of Object.values(ie))_.reset();d>=on&&(R.landed=9),hp(),S0(),Je()}function mr(){ln=null;for(let d of["px","py","pz","yaw","pit"])ie[d].to=0}let fp=(d,_,S)=>new Promise(I=>{si?.(),si=I,S!==void 0&&(R.t=S),R.dirn=d,R.rate=_,Je()}),tx=(d,_)=>{let S=lr.includes(d),I=lr.includes(_);if(!S||!I)return d==="soto"||_==="soto"?["genkan",_].filter((Ie,et,mt)=>mt.indexOf(Ie)===et&&Ie!==d):[_];let B=lr.indexOf(d),J=lr.indexOf(_),te=Math.sign(J-B),fe=[];for(let Ie=B;Ie!==J;Ie+=te)fe.push(lr[Ie+te]);return fe},Hr=new Za,Wr=new Ee,gi=new Map,yt=null,nx=(d,_)=>{if(R.actor!=="koron"||R.t<on||rt.on||rt.u>0)return null;Wr.set(d/A*2-1,1-_/x*2),k.updateMatrixWorld(!0),Hr.setFromCamera(Wr,Y);let S=re.koron_body,I=We.uGaze.value,B=2.075,J=.46*B,te=S.matrixWorld.clone(),fe=new Qe,Ie=new Qe,et=.9,mt=null;for(let Ft=0;Ft<3;Ft++){fe.makeTranslation(0,J,0).premultiply(hr.makeRotationY(I.x*et)).multiply(hr.makeRotationX(-I.y*et)).multiply(hr.makeTranslation(0,-J,0)),S.matrixWorld.multiplyMatrices(k.matrixWorld,fe).multiply(S.matrix);let It=Hr.intersectObject(S,!1)[0];if(!It){if(mt||et<.3)break;et=.2;continue}let hn=It.point.clone().applyMatrix4(Ie.multiplyMatrices(k.matrixWorld,fe).invert());mt={p:hn,n:It.face.normal.clone().transformDirection(fe),d:It.distance};let qi=At(0,.62,hn.y/B);if(Math.abs(qi-et)<.03||!(I.x||I.y))break;et=qi}return S.matrixWorld.copy(te),mt},ix=d=>d.applyQuaternion(ps.copy(k.quaternion).invert());function sx(d,_=1){We.uDentPos.value.copy(d.p),We.uDentN.value.copy(d.n),ie.dent.v+=8.2*_,ie.sq.v-=1.9*_*(.4+Math.max(0,d.n.y)),ie.wob.v+=2.4*_,ie.lx.v-=d.n.x*2.6*_,ie.lz.v-=d.n.z*2.6*_,zt=R.clock+1.4,Zu(),Je()}let xs=()=>rt.on&&R.at!=="soto"?de.get(R.at):null,rx=(d,_,S)=>{Wr.set(_/A*2-1,1-S/x*2),Hr.setFromCamera(Wr,Y);let I=d.layout,B=Object.entries(d.items).flatMap(([et,mt])=>I.has(et)?mt.filter(Ft=>!Ft.userData.at&&Ft.visible):[]),J=Hr.intersectObjects(B,!1)[0]?.object.userData.item,te=et=>["small","magnet"].includes(Jt[et].kind);if(J&&te(J))return J;let fe=J,Ie=J&&!Jt[J].low?16:28;for(let et of I.present){if(!te(et))continue;let mt=na(d,et),Ft=na(d,et,Jt[et].h),It=fn((mt.y-S)/Math.max(1,mt.y-Ft.y)),hn=Math.max(0,Math.hypot(_-Yt(mt.x,Ft.x,It),S-Yt(mt.y,Ft.y,It))-Jt[et].hx*T*.6);hn<Ie&&(Ie=hn,fe=et)}return fe},na=(d,_,S=0)=>{let I=d.layout.pose(_).p,B=Jt[_];return ds(Hi.set(I[0],I[1]+(B.fixY===0?2.6:0)+S,I[2]).applyMatrix4(d.group.matrixWorld))},dp=d=>{let _=ut[d.id];d.moves=(d.moves??0)+1,d.arrange(),$n(),_.place=structuredClone(d.layout.saved),_.sent=_.key=JSON.stringify([_.items,_.place]),a?.(structuredClone(d.layout.saved),d.id),Je()},pp=(d,_)=>{if(R.t<on)return null;Wr.set(d/A*2-1,1-_/x*2),Hr.setFromCamera(Wr,Y);let S=Hr.intersectObjects(R.at!=="room"?Te[R.at]:ii.filter(I=>I.visible),!1)[0];return S?{id:S.object.userData.item,d:S.distance}:null},mp=d=>tt[d].kind==="small"||tt[d].kind==="shelf",ox={},gp=(d,_=0)=>{let S=$e.pose(d).p;return ds(Hi.set(S[0],S[1]+_,S[2]).applyMatrix4(V.matrixWorld))},ax=d=>ox[d]??=tt[d].sprite?.H??Math.max(.2,...(re[d]??[]).map(_=>(_.geometry.boundingBox||_.geometry.computeBoundingBox(),_.geometry.boundingBox.max.y-tt[d].pivot[1])).filter(Number.isFinite)),xp=d=>{let _=xs();return _?na(_,d,Jt[d].kind==="wall"?Jt[d].fixY===0?.9:Jt[d].hy[1]:Jt[d].h):gp(d,ax(d))};function lx(d,_){let S=pp(d,_)?.id;if(S&&mp(S))return S;let I=S,B=S&&!tt[S].low?18:30;for(let J of fi){if(!$e.has(J)||!mp(J))continue;let te=gp(J),fe=xp(J),Ie=fn((te.y-_)/Math.max(1,te.y-fe.y)),et=Math.max(0,Math.hypot(d-Yt(te.x,fe.x,Ie),_-Yt(te.y,fe.y,Ie))-tt[J].r*T*.5);et<B&&(B=et,I=J)}return I}let vp=d=>{rt.pick=d??"",d&&((xs()?.lifts??Sn)[d].s.v=1.8),p?.(rt.pick),Je()},cx=(d,_)=>{let S=xe.uRoomInv.value,I=wl(d,_,40).applyMatrix4(S),B=ye.clone().negate().transformDirection(S);return[I.toArray(),B.toArray()]},El=d=>{let _=d==="koron"?[wn.x,wn.y,wn.z]:$e.pose(d).p;return ds(new D(..._).applyMatrix4(V.matrixWorld))};function fh(d,_,S){let I=d==="koron"?null:xs();if(I){let J=na(I,d),te=structuredClone(I.layout.spot(d));dt={id:d,R:I,dx:J.x-_,dy:J.y-S,live:!0,turn:te.r??0,before:te},I.layout.saved[d]=te,I.held=d,I.lifts[d].y.to=["wall","magnet"].includes(Jt[d].kind)?.16:Jt[d].low?.12:.3,I.lifts[d].s.v+=1.6,I.arrange(),l?.(d),Je();return}let B=El(d);dt={id:d,dx:B.x-_,dy:B.y-S,live:!0,turn:d==="koron"?0:$e.spot(d).r??0,before:structuredClone($e.saved)},d==="koron"?(ie.kl.to=.42,ie.dent.to=0,ln=null,ie.sq.v+=2.4,ie.wob.v+=1.6):(Sn[d].y.to=tt[d].kind==="wall"?.16:tt[d].low?.12:.34,Sn[d].s.v+=1.6,b(!1,d)),l?.(d),Je()}function dh(d,_){let[S,I]=cx(d+dt.dx,_+dt.dy);if(dt.R){let B=dt.R,J=B.layout.find(dt.id,S,I,dt.turn);J&&(B.layout.saved[dt.id]=J),B.arrange(),Je();return}if(dt.id==="koron"){let B=$e.koronAt(S,I),J=$e.koron();ie.lx.v-=(B.x-J.x)*5,ie.lz.v-=(B.z-J.z)*5,Math.hypot(B.x-J.x,B.z-J.z)>.012&&(be.go=ri(B.x-J.x,B.z-J.z,.62),be.goTo=R.clock+.38),$e.saved.koron=B}else{let B=$e.find(dt.id,S,I,dt.turn);B&&($e.saved[dt.id]=B,dt.id==="door"&&($e.door=B))}Gi(),Je()}function Xr(d=!0){if(dt?.R){let{id:S,R:I,before:B}=dt;dt=null,I.held="";let J=!0;d?J=I.layout.settle(S,B):I.layout.saved[S]=B,I.lifts[S].y.to=0,I.lifts[S].y.reset(),I.lifts[S].s.v=-2.4;for(let te of I.under(S))I.lifts[te].s.v=-1.6;d?dp(I):I.arrange(),J||c?.("full"),Je();return}let _=dt;if(_){if(dt=null,d&&rt.on&&rt.touched.add(_.id),d?$e.settle(_.id):$e.saved=_.before,$e.placeDoor(),_.id==="door"&&$e.doorFits&&($e.saved.door={...$e.door}),Zo(),_.id==="koron")ie.kl.to=0,ie.kl.reset(),ie.sq.v=-3.6,ie.wob.v=2.6,R.landed=.2,Gi(),Je();else{Sn[_.id].y.to=0,Sn[_.id].y.reset(),Sn[_.id].s.v=-2.4;for(let S of $e.children(_.id))Sn[S].s.v=-1.6;b()}hs=JSON.stringify([R.present,$e.saved]),d&&a?.(structuredClone($e.saved))}}function _p(d){{let I=xs();if(I){Jt[d]&&I.layout.turn(d)&&(I.lifts[d].s.v=2.2,dp(I));return}}if(R.out){c?.(d);return}if(d==="door"){Sn.door.s.v=1.6,Je(),c?.("door");return}let _=tt[d];if(_.low&&!_.turns||(Sn[d].s.v=2.2,Je(),_.kind==="wall"))return;let S={...$e.spot(d)};S.r=(S.r??0)+1&7,$e.saved[d]=S,$e.settle(d),$e.placeDoor(),Zo(),b(),hs=JSON.stringify([R.present,$e.saved]),a?.(structuredClone($e.saved))}let Xs=0,ux=420;function hx(d,_,S){if(fs)return"skip";if(R.touch=R.clock,be.plan=null,be.busyAt=performance.now(),R.trip)return uh(!0),"skip";if(R.hu>0)return R.hv||gi.size?"skip":(gi.set(d,{x:_,y:S}),q0(d,_,S));if(gi.set(d,{x:_,y:S}),R.dirn)return Al(R.dirn>0?on:0),yt=null,"skip";if(yt?.kind==="carry")return"carry";if(gi.size>=2&&yt)return clearTimeout(Xs),yt.kind;let I=nx(_,S),B=xs(),J=rt.on?B?rx(B,_,S):lx(_,S):null,te=rt.on?J&&{id:J,d:0}:pp(_,S);te&&I&&te.d<I.d&&(I=null),clearTimeout(Xs);let fe=I?"koron":te?.id;return fe&&gi.size===1&&(!R.out||B&&fe!=="koron")&&(Xs=setTimeout(()=>{yt?.id===d&&!yt.moved&&(yt={kind:"carry",id:d,moved:!0},fh(fe,_,S))},ux)),yt=I?{kind:"koron",h:I,x:_,y:S,id:d,moved:!1,at:performance.now()}:{kind:"room",item:te?.id,x:_,y:S,lx:_,ly:S,id:d,at:performance.now(),yaw:R.yaw,pitch:R.pitch,moved:!1},I&&(ln=I,We.uDentPos.value.copy(I.p),We.uDentN.value.copy(I.n),ie.dent.to=.13,Je()),yt.kind}let fx=(d,_)=>{let S=Math.hypot(d,_)/T,I=S>0?1.55*Math.tanh(S/1.55)/S:0,B=ix(Hi.copy(Ae).multiplyScalar(d/T*I).addScaledVector(_e,-_/T*I)).divideScalar(k.scale.x);B.y<-.8&&(B.y=-.8),ie.px.to=B.x,ie.py.to=B.y,ie.pz.to=B.z;for(let J of["px","py","pz"])ie[J].k=900,ie[J].c=46};function dx(d,_,S){if(vt){Y0(d,_,S);return}if(!gi.has(d)||!yt)return;if(gi.set(d,{x:_,y:S}),yt.kind==="carry"){yt.id===d&&dt&&dh(_,S);return}if(yt.id!==d)return;let I=_-yt.x,B=S-yt.y;if(!(!yt.moved&&Math.hypot(I,B)<9)){if(clearTimeout(Xs),yt.moved||(yt.moved=!0,yt.kind==="koron"&&(We.uPullPos.value.copy(yt.h.p),ie.dent.to=0)),rt.on&&yt.item&&(yt.item!=="rug"||rt.pick==="rug")&&(!xs()||!Jt[yt.item]?.low||rt.pick===yt.item)){let J=yt;yt={kind:"carry",id:d,moved:!0},rt.pick=J.item,fh(J.item,J.x,J.y),dh(_,S);return}if(yt.kind==="koron")fx(I,B);else{yt.lx=_,yt.ly=S;let J=(te,fe)=>fe*Math.tanh(te/fe);R.yaw=J(yt.yaw+I*.0052,.46),R.pitch=fn(J(yt.pitch+B*.0024,.15),-.13,.15)}Je()}}function px(d,_=!1){if(gi.delete(d),clearTimeout(Xs),vt){K0(d,_);return}if(!yt)return;let S=yt;if(S.kind==="carry")return S.id===d&&(yt=null,Xr(!_)),S;if(!gi.size){if(yt=null,ln=null,ie.dent.to=0,ie.sq.to=0,S.kind==="koron")if(S.moved){for(let I of["px","py","pz"])ie[I].to=0,ie[I].k=250,ie[I].c=7;ie.wob.v+=1.6,zt=R.clock+1.2,Zu(1.4)}else _||(sx(S.h),o?.());else if(rt.on)!S.moved&&!_&&(!R.out||xs())&&vp(S.item);else if(!S.moved&&!_&&S.item)_p(S.item);else if(S.moved&&!_&&u){let I=S.lx-S.x,B=S.ly-S.y;Math.abs(I)>Math.max(48,A*.14)&&Math.abs(I)>Math.abs(B)*1.8&&performance.now()-S.at<420&&(ie.yaw.x+=R.yaw,ie.pit.x+=R.pitch,R.yaw=R.pitch=0,u(I<0?1:-1))}return Je(),S}}function mx(){if(!P){P=!0,cancelAnimationFrame(Ge),clearTimeout(di),clearTimeout(Vt),s.removeEventListener("webglcontextlost",q),si?.();for(let d of U)d.dispose?.();for(let d of E)d.close?.();w.dispose(),w.forceContextLoss()}}return qd("white"),$n(),{resize:C0,setItems:w0,setColor:qd,setDecor:E0,setDoor:A0,setTime:R0,down:hx,drag:dx,release:px,dispose:mx,wake:Je,get guest(){return!!Z},setActor(d,_,S){bt(d==="guest"),R.actor=d==="guest"?we?"koron":"picture":d,_&&(R.from=_),S&&(R.picW=S),Je()},enter:({short:d=!1}={})=>(mi(),mr(),R.yaw=R.pitch=0,R.landed=9,fp(1,d?1.45:1,d?B1:0)),leave:()=>(mi(),R.hu=R.hv=0,vt=null,mr(),R.yaw=R.pitch=0,ie.sq.v=-2.2,fp(-1,1.55,on)),jump(d){mi();for(let _ of Object.values(vn))_.reset();Ri(),R.hu=R.hv=0,vt=null,mr(),R.yaw=d?R.yaw:0,Al(d?on:0),ju()},skip(){R.dirn&&Al(R.dirn>0?on:0)},carryActor(d,_,S){d==="start"?R.t>=on&&!dt&&!R.out&&!R.trip&&fh("koron",_,S):d==="move"?dt&&dh(_,S):Xr(d==="end")},spots:()=>structuredClone($e.saved),get carrying(){return dt?.id??""},get front(){return lh},screenOf:d=>El(d),get shading(){return Ai.busy},async travel(d,_=!1){if(R.trip||R.hu>0||d===R.at||!W.includes(d))return;let S=tx(R.at,d);if(await Promise.all([R.at,...S].map(Be)),!(P||R.trip)){if(mi(),_||m||R.t<on){R.at=d,R.touch=R.clock,$n(),ju(),Je();return}dt&&Xr(!1),mr(),R.yaw=R.pitch=0;for(let I of S){if(P||pt){R.at=d;break}await new Promise(B=>{R.trip={from:R.at,to:I,u:0,done:B},$n(),Je()})}$n(),Je()}},async house(d){if(op=d,mi(),R.hv){R.hv=d?1:-1;let _=pr;await new Promise(S=>{pr=()=>{_?.(),S()},Je()});return}if(!(R.trip||R.dirn||d===R.hu>0||R.t<on)){if(d){if(R.at==="soto"&&await this.travel("genkan"),await Promise.all(K.map(Be)),P||!op||R.trip||R.hu>0)return;dt&&Xr(!1),mr(),R.yaw=R.pitch=0,ip(),Gr(!0)}else R.yaw=0;if(m){R.hu=d?1:0,Je();return}R.hv=d?1:-1,await new Promise(_=>{pr=_,Je()})}},turnBlock:J0,enterBlock:rh,setGrid:$0,setRooms:k0,setInside:z0,loadRoom:d=>Be(d).then(()=>{ip(),ih&&de.get(d)?.hideHigh(!0),Ct[d]&&(Ct[d].y.to=0),Je()}),get rooms(){return{...X}},roomReady:d=>!!de.get(d)?.moveMat,insideSpots:d=>structuredClone(de.get(d)?.layout.saved??{}),insidePose:(d,_)=>de.get(d)?.layout.pose(_),insideScreen:(d,_,S=0)=>na(de.get(d),_,S),koronIn:d=>Hd(d),tryRoom(d){Ws=d,Je()},get trying(){return Ws},get grid(){return structuredClone(Gt)},get inHouse(){return R.hu>0},blockScreen:d=>ds(ta(Ct[d].x.x,0,Ct[d].z.x,new D)),cellScreen:(d,_)=>ds(ta(d,.4,_,new D)),get out(){return R.out},get at(){return R.at},get doorShown(){return Xd()},nudge(d){ie.yaw.v+=d*1.5,Je()},get traveling(){return!!R.trip},tapAt:d=>{let _=(Te[R.at]??[]).find(I=>I.userData.item===d),S=new D;return _?ds(_.getWorldPosition(S)):El(d)},freezeTrip(d,_,S){cancelAnimationFrame(Ge),Ge=0,pt=!0,R.trip={from:d,to:_,u:S,done(){}},$n(),Vr(),R.trip=null},decorate:U0,houseSheet:F0,select:vp,turn:_p,canTurn:d=>xs()?!!Jt[d]?.turns:!!tt[d]&&d!=="door"&&tt[d].kind!=="wall"&&(!tt[d].low||!!tt[d].turns),get decorating(){return rt.on},get picked(){return rt.pick},get aside(){return rt.u},dance(){R.danceTo=R.clock+1.55,zt=R.danceTo+.3,Je()},pokeTop(d=1){ie.sq.v-=2.6*d,ie.wob.v+=2.2*d,zt=R.clock+1.4,Zu(),Je()},pinch:B0,unzoom:mi,get zoom(){return vn.z.x},pause(d){if(pt=d,d){if(rt.u!==(rt.on?1:0)&&(rt.u=rt.on?1:0,Ri()),fs&&mi(),cancelAnimationFrame(Ge),Ge=0,clearTimeout(di),clearTimeout(Vt),di=Vt=0,be.plan=null,R.trip&&uh(!1),vt){let _=vt;vt=null,_.b&&Ct[_.b]&&(Ct[_.b].y.to=0,Gr())}if(R.hv){R.hu=R.hv>0?1:0,R.hv=0;let _=pr;pr=null,_?.()}R.dirn&&Al(R.dirn>0?on:0),clearTimeout(Xs),dt&&Xr(!1),yt&&(gi.clear(),yt=null,ln=null,ie.dent.to=ie.sq.to=0,mr())}else Je()},get moving(){return!!R.dirn},get tone(){return Vi},get inside(){return R.t>=on},get frames(){return cp},get koronWidth(){return k.scale.x*2.48*T},get head(){return An.head},glance:Vd,get gaze(){return{yaw:be.yaw.x,up:be.up.x,turn:be.turn.x,around:!!be.plan}},get ppu(){return T},get info(){return{...w.info.render,textures:w.info.memory.textures,dpr:Jo}},view(d,_){T=d,R.cy=_,R.cx=A/2,Y.left=-A/2/T,Y.right=A/2/T,Y.top=_/T,Y.bottom=-(x-_)/T,Y.updateProjectionMatrix(),Vr()},portrait(d,_,S=1,I=0){this.freeze(9),V.visible=!1,wl(d,_,14,k.position),k.quaternion.copy(Et).multiply(ps.setFromAxisAngle(new D(1,0,0),I)),k.scale.setScalar(1),We.uSq.value=We.uSag.value=0,We.uGaze.value.set(0,0),We.uGround.value=S,k.visible=!0,Oe.visible=!1,w.render(F,Y)},solo(d){this.freeze(9);for(let _ of[...V.children])_.visible=_.userData.item===d;return k.visible=!1,Oe.visible=!1,w.render(F,Y),El(d)},freeze(d){cancelAnimationFrame(Ge),Ge=0,pt=!0,R.dirn=0,R.t=d,R.clock=d,R.landed=d>=zs?d-zs:9;for(let _ of Object.values(ie))_.reset();if(d>zs){R.t=on,hh(),R.landed=0;for(let _=0;_<Math.round((d-zs)*240);_++)for(let S of Object.values(ie))S.step(1/240);R.landed=d-zs}Vr()},thaw(){pt=!1,Je()},step(d){ap(d),Vr()},ready:()=>{V.visible=k.visible=!0,Gi(),w.compile(F,Y),Vr()}}}export{d0 as COLORS,fi as ITEMS,TE as createEngine};
