/* 箱庭のお部屋の表示。three.js (MIT License, Copyright 2010-2026 three.js authors) を同梱。元のコードは docs/hakoniwa-20261223/trial/src/engine.js */
var Bm=0,Mf=1,zm=2;var sl=1,km=2,Fo=3,rs=0,ei=1,mn=2,Ps=0,Oo=1,bf=2,wf=3,Tf=4,Bo=5;var Pr=100,Gm=101,Vm=102,Hm=103,Wm=104,iu=200,Oi=201,qm=202,Xm=203,Af=204,Ef=205,Ym=206,Km=207,Zm=208,Jm=209,$m=210,jm=211,Qm=212,eg=213,tg=214,Ec=0,Rc=1,Cc=2,po=3,Ic=4,Pc=5,Lc=6,Nc=7,Rf=0,ng=1,ig=2,os=0,Cf=1,If=2,Pf=3,Lf=4,Nf=5,Df=6,Uf=7,rf="attached",sg="detached",Ff=300,Ls=301,nr=302,rl=303,ol=304,Qi=1e3,Mi=1001,mo=1002,Qt=1003,zo=1004;var al=1005;var Zt=1006,su=1007;var Rn=1008;var ci=1009,Of=1010,Bf=1011,ko=1012,ru=1013,Bi=1014,ti=1015,pi=1016,ou=1017,au=1018,Lr=1020,zf=35902,kf=35899,Gf=1021,Vf=1022,Ei=1023,es=1026,as=1027,lu=1028,cu=1029,ir=1030,uu=1031;var hu=1033,ll=33776,cl=33777,ul=33778,hl=33779,fu=35840,du=35841,pu=35842,mu=35843,gu=36196,xu=37492,vu=37496,_u=37488,yu=37489,fl=37490,Su=37491,Mu=37808,bu=37809,wu=37810,Tu=37811,Au=37812,Eu=37813,Ru=37814,Cu=37815,Iu=37816,Pu=37817,Lu=37818,Nu=37819,Du=37820,Uu=37821,Fu=36492,Ou=36494,Bu=36495,zu=36283,ku=36284,dl=36285,Gu=36286;var Tr=2300,Ar=2301,Tc=2302,of=2303,af=2400,lf=2401,cf=2402,rg=2500;var Hf=0,pl=1,Go=2,og=3200;var Vu=0,ag=1,Un="",an="srgb",$n="srgb-linear",Ra="linear",Kt="srgb";var Ac=7680;var lg=519,cg=512,ug=513,hg=514,Wf=515,fg=516,dg=517,qf=518,Xf=519,Yf=35044;var Kf="300 es",bi=2e3,go=2001;function Wx(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var qx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(qx.Float16Array=Float16Array);function Xx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function xo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function pg(){let s=xo("canvas");return s.style.display="block",s}var Gp={},vo=null;function Ca(...s){let e="THREE."+s.shift();vo?vo("log",e,...s):console.log(e,...s)}function mg(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function nt(...s){s=mg(s);let e="THREE."+s.shift();if(vo)vo("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function ct(...s){s=mg(s);let e="THREE."+s.shift();if(vo)vo("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function wi(...s){let e=s.join(" ");e in Gp||(Gp[e]=!0,nt(...s))}function gg(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var xg={[Ec]:Ec,[Cc]:Lc,[Ic]:Ic,[po]:Pc,[Rc]:Rc,[Lc]:Cc,[Nc]:Nc,[Pc]:po},ts=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vp=1234567,wa=Math.PI/180,Er=180/Math.PI;function zi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xn[s&255]+Xn[s>>8&255]+Xn[s>>16&255]+Xn[s>>24&255]+"-"+Xn[e&255]+Xn[e>>8&255]+"-"+Xn[e>>16&15|64]+Xn[e>>24&255]+"-"+Xn[t&63|128]+Xn[t>>8&255]+"-"+Xn[t>>16&255]+Xn[t>>24&255]+Xn[n&255]+Xn[n>>8&255]+Xn[n>>16&255]+Xn[n>>24&255]).toLowerCase()}function Et(s,e,t){return Math.max(e,Math.min(t,s))}function Zf(s,e){return(s%e+e)%e}function Yx(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Kx(s,e,t){return s!==e?(t-s)/(e-s):0}function Ta(s,e,t){return(1-t)*s+t*e}function Zx(s,e,t,n){return Ta(s,e,1-Math.exp(-t*n))}function Jx(s,e=1){return e-Math.abs(Zf(s,e*2)-e)}function $x(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function jx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Qx(s,e){return s+Math.floor(Math.random()*(e-s+1))}function ev(s,e){return s+Math.random()*(e-s)}function tv(s){return s*(.5-Math.random())}function nv(s){s!==void 0&&(Vp=s);let e=Vp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function iv(s){return s*wa}function sv(s){return s*Er}function rv(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function ov(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function ml(s){return Math.pow(2,Math.floor(Math.log2(s)))}function av(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*h,l*f,a*c);break;case"YZY":s.set(l*f,a*u,l*h,a*c);break;case"ZXZ":s.set(l*h,l*f,a*u,a*c);break;case"XZX":s.set(a*u,l*m,l*p,a*c);break;case"YXY":s.set(l*p,a*u,l*m,a*c);break;case"ZYZ":s.set(l*m,l*p,a*u,a*c);break;default:nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Hu(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jf(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Hu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function $f(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Hu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Wu={DEG2RAD:wa,RAD2DEG:Er,generateUUID:zi,clamp:Et,euclideanModulo:Zf,mapLinear:Yx,inverseLerp:Kx,lerp:Ta,damp:Zx,pingpong:Jx,smoothstep:$x,smootherstep:jx,randInt:Qx,randFloat:ev,randFloatSpread:tv,seededRandom:nv,degToRad:iv,radToDeg:sv,isPowerOfTwo:rv,ceilPowerOfTwo:ov,floorPowerOfTwo:ml,setQuaternionFromProperEuler:av,normalize:$f,denormalize:Jf},Te=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=r[o+0],p=r[o+1],m=r[o+2],y=r[o+3];if(h!==y||l!==f||c!==p||u!==m){let g=l*f+c*p+u*m+h*y;g<0&&(f=-f,p=-p,m=-m,y=-y,g=-g);let v=1-a;if(g<.9995){let E=Math.acos(g),C=Math.sin(E);v=Math.sin(v*E)/C,a=Math.sin(a*E)/C,l=l*v+f*a,c=c*v+p*a,u=u*v+m*a,h=h*v+y*a}else{l=l*v+f*a,c=c*v+p*a,u=u*v+m*a,h=h*v+y*a;let E=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=E,c*=E,u*=E,h*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],f=r[o+1],p=r[o+2],m=r[o+3];return e[t]=a*m+u*h+l*p-c*f,e[t+1]=l*m+u*f+c*h-a*p,e[t+2]=c*m+u*p+a*f-l*h,e[t+3]=u*m-a*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),f=l(n/2),p=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*p*m,this._y=c*p*h-f*u*m,this._z=c*u*m+f*p*h,this._w=c*u*h-f*p*m;break;case"YXZ":this._x=f*u*h+c*p*m,this._y=c*p*h-f*u*m,this._z=c*u*m-f*p*h,this._w=c*u*h+f*p*m;break;case"ZXY":this._x=f*u*h-c*p*m,this._y=c*p*h+f*u*m,this._z=c*u*m+f*p*h,this._w=c*u*h-f*p*m;break;case"ZYX":this._x=f*u*h-c*p*m,this._y=c*p*h+f*u*m,this._z=c*u*m-f*p*h,this._w=c*u*h+f*p*m;break;case"YZX":this._x=f*u*h+c*p*m,this._y=c*p*h+f*u*m,this._z=c*u*m-f*p*h,this._w=c*u*h-f*p*m;break;case"XZY":this._x=f*u*h-c*p*m,this._y=c*p*h-f*u*m,this._z=c*u*m+f*p*h,this._w=c*u*h+f*p*m;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ch.copy(this).projectOnVector(e),this.sub(Ch)}reflect(e){return this.sub(Ch.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ch=new D,Hp=new yn,xt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],p=n[5],m=n[8],y=i[0],g=i[3],v=i[6],E=i[1],C=i[4],w=i[7],P=i[2],A=i[5],x=i[8];return r[0]=o*y+a*E+l*P,r[3]=o*g+a*C+l*A,r[6]=o*v+a*w+l*x,r[1]=c*y+u*E+h*P,r[4]=c*g+u*C+h*A,r[7]=c*v+u*w+h*x,r[2]=f*y+p*E+m*P,r[5]=f*g+p*C+m*A,r[8]=f*v+p*w+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,p=c*r-o*l,m=t*h+n*f+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=h*y,e[1]=(i*c-u*n)*y,e[2]=(a*n-i*o)*y,e[3]=f*y,e[4]=(u*t-i*l)*y,e[5]=(i*r-a*t)*y,e[6]=p*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ih.makeScale(e,t)),this}rotate(e){return wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ih.makeRotation(-e)),this}translate(e,t){return wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ih.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ih=new xt,Wp=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qp=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lv(){let s={enabled:!0,workingColorSpace:$n,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Kt&&(i.r=Ms(i.r),i.g=Ms(i.g),i.b=Ms(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Kt&&(i.r=fo(i.r),i.g=fo(i.g),i.b=fo(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Un?Ra:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[$n]:{primaries:e,whitePoint:n,transfer:Ra,toXYZ:Wp,fromXYZ:qp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:e,whitePoint:n,transfer:Kt,toXYZ:Wp,fromXYZ:qp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),s}var Lt=lv();function Ms(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function fo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var jr,Dc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{jr===void 0&&(jr=xo("canvas")),jr.width=e.width,jr.height=e.height;let i=jr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=jr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ms(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ms(t[n]/255)*255):t[n]=Ms(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cv=0,_o=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cv++}),this.uuid=zi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ph(i[o].image)):r.push(Ph(i[o]))}else r=Ph(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ph(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Dc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var uv=0,Lh=new D,ln=class s extends ts{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Mi,i=Mi,r=Zt,o=Rn,a=Ei,l=ci,c=s.DEFAULT_ANISOTROPY,u=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uv++}),this.uuid=zi(),this.name="",this.source=new _o(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lh).x}get height(){return this.source.getSize(Lh).y}get depth(){return this.source.getSize(Lh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ff)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qi:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qi:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Ff;ln.DEFAULT_ANISOTROPY=1;var pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Et(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],m=l[9],y=l[2],g=l[6],v=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,w=(p+1)/2,P=(v+1)/2,A=(u+f)/4,x=(h+y)/4,T=(m+g)/4;return C>w&&C>P?C<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(C),i=A/n,r=x/n):w>P?w<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(w),n=A/i,r=T/i):P<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(P),n=x/r,i=T/r),this.set(n,i,r,t),this}let E=Math.sqrt((g-m)*(g-m)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(h-y)/E,this.z=(f-u)/E,this.w=Math.acos((c+p+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uc=class extends ts{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new ln({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new _o(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends Uc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ia=class extends ln{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fc=class extends ln{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var et=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,o,a,l,c,u,h,f,p,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,h,f,p,m,y,g)}set(e,t,n,i,r,o,a,l,c,u,h,f,p,m,y,g){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=i,v[1]=r,v[5]=o,v[9]=a,v[13]=l,v[2]=c,v[6]=u,v[10]=h,v[14]=f,v[3]=p,v[7]=m,v[11]=y,v[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Qr.setFromMatrixColumn(e,0).length(),r=1/Qr.setFromMatrixColumn(e,1).length(),o=1/Qr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,p=o*h,m=a*u,y=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+m*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=m+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,p=l*h,m=c*u,y=c*h;t[0]=f+y*a,t[4]=m*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-m,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,p=l*h,m=c*u,y=c*h;t[0]=f-y*a,t[4]=-o*h,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*u,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,p=o*h,m=a*u,y=a*h;t[0]=l*u,t[4]=m*c-p,t[8]=f*c+y,t[1]=l*h,t[5]=y*c+f,t[9]=p*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,m=a*l,y=a*c;t[0]=l*u,t[4]=y-f*h,t[8]=m*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*h+m,t[10]=f-y*h}else if(e.order==="XZY"){let f=o*l,p=o*c,m=a*l,y=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+y,t[5]=o*u,t[9]=p*h-m,t[2]=m*h-p,t[6]=a*u,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hv,e,fv)}lookAt(e,t,n){let i=this.elements;return ui.subVectors(e,t),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),Xs.crossVectors(n,ui),Xs.lengthSq()===0&&(Math.abs(n.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),Xs.crossVectors(n,ui)),Xs.normalize(),Yl.crossVectors(ui,Xs),i[0]=Xs.x,i[4]=Yl.x,i[8]=ui.x,i[1]=Xs.y,i[5]=Yl.y,i[9]=ui.y,i[2]=Xs.z,i[6]=Yl.z,i[10]=ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],p=n[13],m=n[2],y=n[6],g=n[10],v=n[14],E=n[3],C=n[7],w=n[11],P=n[15],A=i[0],x=i[4],T=i[8],Y=i[12],F=i[1],k=i[5],te=i[9],q=i[13],Z=i[2],X=i[6],N=i[10],O=i[14],G=i[3],z=i[7],ie=i[11],re=i[15];return r[0]=o*A+a*F+l*Z+c*G,r[4]=o*x+a*k+l*X+c*z,r[8]=o*T+a*te+l*N+c*ie,r[12]=o*Y+a*q+l*O+c*re,r[1]=u*A+h*F+f*Z+p*G,r[5]=u*x+h*k+f*X+p*z,r[9]=u*T+h*te+f*N+p*ie,r[13]=u*Y+h*q+f*O+p*re,r[2]=m*A+y*F+g*Z+v*G,r[6]=m*x+y*k+g*X+v*z,r[10]=m*T+y*te+g*N+v*ie,r[14]=m*Y+y*q+g*O+v*re,r[3]=E*A+C*F+w*Z+P*G,r[7]=E*x+C*k+w*X+P*z,r[11]=E*T+C*te+w*N+P*ie,r[15]=E*Y+C*q+w*O+P*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],m=e[3],y=e[7],g=e[11],v=e[15],E=l*p-c*f,C=a*p-c*h,w=a*f-l*h,P=o*p-c*u,A=o*f-l*u,x=o*h-a*u;return t*(y*E-g*C+v*w)-n*(m*E-g*P+v*A)+i*(m*C-y*P+v*x)-r*(m*w-y*A+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+i*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],m=e[12],y=e[13],g=e[14],v=e[15],E=t*a-n*o,C=t*l-i*o,w=t*c-r*o,P=n*l-i*a,A=n*c-r*a,x=i*c-r*l,T=u*y-h*m,Y=u*g-f*m,F=u*v-p*m,k=h*g-f*y,te=h*v-p*y,q=f*v-p*g,Z=E*q-C*te+w*k+P*F-A*Y+x*T;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/Z;return e[0]=(a*q-l*te+c*k)*X,e[1]=(i*te-n*q-r*k)*X,e[2]=(y*x-g*A+v*P)*X,e[3]=(f*A-h*x-p*P)*X,e[4]=(l*F-o*q-c*Y)*X,e[5]=(t*q-i*F+r*Y)*X,e[6]=(g*w-m*x-v*C)*X,e[7]=(u*x-f*w+p*C)*X,e[8]=(o*te-a*F+c*T)*X,e[9]=(n*F-t*te-r*T)*X,e[10]=(m*A-y*w+v*E)*X,e[11]=(h*w-u*A-p*E)*X,e[12]=(a*Y-o*k-l*T)*X,e[13]=(t*k-n*Y+i*T)*X,e[14]=(y*C-m*P-g*E)*X,e[15]=(u*P-h*C+f*E)*X,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,p=r*u,m=r*h,y=o*u,g=o*h,v=a*h,E=l*c,C=l*u,w=l*h,P=n.x,A=n.y,x=n.z;return i[0]=(1-(y+v))*P,i[1]=(p+w)*P,i[2]=(m-C)*P,i[3]=0,i[4]=(p-w)*A,i[5]=(1-(f+v))*A,i[6]=(g+E)*A,i[7]=0,i[8]=(m+C)*x,i[9]=(g-E)*x,i[10]=(1-(f+y))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Qr.set(i[0],i[1],i[2]).length(),a=Qr.set(i[4],i[5],i[6]).length(),l=Qr.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Pi.copy(this);let c=1/o,u=1/a,h=1/l;return Pi.elements[0]*=c,Pi.elements[1]*=c,Pi.elements[2]*=c,Pi.elements[4]*=u,Pi.elements[5]*=u,Pi.elements[6]*=u,Pi.elements[8]*=h,Pi.elements[9]*=h,Pi.elements[10]*=h,t.setFromRotationMatrix(Pi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=bi,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),p=(n+i)/(n-i),m,y;if(l)m=r/(o-r),y=o*r/(o-r);else if(a===bi)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===go)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=bi,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),p=-(n+i)/(n-i),m,y;if(l)m=1/(o-r),y=o/(o-r);else if(a===bi)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===go)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Qr=new D,Pi=new et,hv=new D(0,0,0),fv=new D(1,1,1),Xs=new D,Yl=new D,ui=new D,Xp=new et,Yp=new yn,bs=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yp.setFromEuler(this),this.setFromQuaternion(Yp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bs.DEFAULT_ORDER="XYZ";var yo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dv=0,Kp=new D,eo=new yn,gs=new et,Kl=new D,da=new D,pv=new D,mv=new yn,Zp=new D(1,0,0),Jp=new D(0,1,0),$p=new D(0,0,1),jp={type:"added"},gv={type:"removed"},to={type:"childadded",child:null},Nh={type:"childremoved",child:null},Dh=!0,Uh=!0,bn=class s extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dv++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new D,t=new bs,n=new yn,i=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new et},normalMatrix:{value:new xt}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=Dh,this.matrixWorldAutoUpdate=Uh,this.matrixWorldNeedsUpdate=!1,this.layers=new yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return eo.setFromAxisAngle(e,t),this.quaternion.multiply(eo),this}rotateOnWorldAxis(e,t){return eo.setFromAxisAngle(e,t),this.quaternion.premultiply(eo),this}rotateX(e){return this.rotateOnAxis(Zp,e)}rotateY(e){return this.rotateOnAxis(Jp,e)}rotateZ(e){return this.rotateOnAxis($p,e)}translateOnAxis(e,t){return Kp.copy(e).applyQuaternion(this.quaternion),this.position.add(Kp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zp,e)}translateY(e){return this.translateOnAxis(Jp,e)}translateZ(e){return this.translateOnAxis($p,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Kl.copy(e):Kl.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gs.lookAt(da,Kl,this.up):gs.lookAt(Kl,da,this.up),this.quaternion.setFromRotationMatrix(gs),i&&(gs.extractRotation(i.matrixWorld),eo.setFromRotationMatrix(gs),this.quaternion.premultiply(eo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jp),to.child=e,this.dispatchEvent(to),to.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gv),Nh.child=e,this.dispatchEvent(Nh),Nh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gs.multiply(e.parent.matrixWorld)),e.applyMatrix4(gs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jp),to.child=e,this.dispatchEvent(to),to.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,e,pv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,mv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uh=e}};bn.DEFAULT_UP=new D(0,1,0);var Nn=class extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},xv={type:"move"},So=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),v=this._getHandJoint(c,y);g!==null&&(v.matrix.fromArray(g.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=g.radius),v.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,m=.005;c.inputState.pinching&&f>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xv)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},_r={h:0,s:0,l:0};function Fh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Lt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Lt.workingColorSpace){if(e=Zf(e,1),t=Et(t,0,1),n=Et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Fh(o,r,e+1/3),this.g=Fh(o,r,e),this.b=Fh(o,r,e-1/3)}return Lt.colorSpaceToWorking(this,i),this}setStyle(e,t=an){function n(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){let n=vg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}copyLinearToSRGB(e){return this.r=fo(e.r),this.g=fo(e.g),this.b=fo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return Lt.workingToColorSpace(Yn.copy(this),e),Math.round(Et(Yn.r*255,0,255))*65536+Math.round(Et(Yn.g*255,0,255))*256+Math.round(Et(Yn.b*255,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.workingToColorSpace(Yn.copy(this),t);let n=Yn.r,i=Yn.g,r=Yn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Lt.workingColorSpace){return Lt.workingToColorSpace(Yn.copy(this),t),e.r=Yn.r,e.g=Yn.g,e.b=Yn.b,e}getStyle(e=an){Lt.workingToColorSpace(Yn.copy(this),e);let t=Yn.r,n=Yn.g,i=Yn.b;return e!==an?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(_r),Li.s===0&&(Li.h=_r.h),_r.s===0&&(_r.h=Li.h);let n=Ta(Li.h,_r.h,t),i=Ta(Li.s,_r.s,t),r=Ta(Li.l,_r.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new Ce;Ce.NAMES=vg;var Fi=class extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bs,this.environmentIntensity=1,this.environmentRotation=new bs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ni=new D,xs=new D,Oh=new D,vs=new D,no=new D,io=new D,Qp=new D,Bh=new D,zh=new D,kh=new D,Gh=new pt,Vh=new pt,Hh=new pt,Pa=class s{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ni.subVectors(e,t),i.cross(Ni);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Ni.subVectors(i,t),xs.subVectors(n,t),Oh.subVectors(e,t);let o=Ni.dot(Ni),a=Ni.dot(xs),l=Ni.dot(Oh),c=xs.dot(xs),u=xs.dot(Oh),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(c*l-a*u)*f,m=(o*u-a*l)*f;return r.set(1-p-m,m,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,vs)===null?!1:vs.x>=0&&vs.y>=0&&vs.x+vs.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,vs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vs.x),l.addScaledVector(o,vs.y),l.addScaledVector(a,vs.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Gh.setScalar(0),Vh.setScalar(0),Hh.setScalar(0),Gh.fromBufferAttribute(e,t),Vh.fromBufferAttribute(e,n),Hh.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Gh,r.x),o.addScaledVector(Vh,r.y),o.addScaledVector(Hh,r.z),o}static isFrontFacing(e,t,n,i){return Ni.subVectors(n,t),xs.subVectors(e,t),Ni.cross(xs).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),xs.subVectors(this.a,this.b),Ni.cross(xs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;no.subVectors(i,n),io.subVectors(r,n),Bh.subVectors(e,n);let l=no.dot(Bh),c=io.dot(Bh);if(l<=0&&c<=0)return t.copy(n);zh.subVectors(e,i);let u=no.dot(zh),h=io.dot(zh);if(u>=0&&h<=u)return t.copy(i);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(no,o);kh.subVectors(e,r);let p=no.dot(kh),m=io.dot(kh);if(m>=0&&p<=m)return t.copy(r);let y=p*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(io,a);let g=u*m-p*h;if(g<=0&&h-u>=0&&p-m>=0)return Qp.subVectors(r,i),a=(h-u)/(h-u+(p-m)),t.copy(i).addScaledVector(Qp,a);let v=1/(g+y+f);return o=y*v,a=f*v,t.copy(n).addScaledVector(no,o).addScaledVector(io,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fi=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Di):Di.fromBufferAttribute(r,o),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zl.copy(n.boundingBox)),Zl.applyMatrix4(e.matrixWorld),this.union(Zl)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(pa),Jl.subVectors(this.max,pa),so.subVectors(e.a,pa),ro.subVectors(e.b,pa),oo.subVectors(e.c,pa),!Wh(vv,so,ro,oo,Jl)))return!1;Ys.subVectors(ro,so),Ks.subVectors(oo,ro),yr.subVectors(so,oo);let t=[0,-Ys.z,Ys.y,0,-Ks.z,Ks.y,0,-yr.z,yr.y,Ys.z,0,-Ys.x,Ks.z,0,-Ks.x,yr.z,0,-yr.x,-Ys.y,Ys.x,0,-Ks.y,Ks.x,0,-yr.y,yr.x,0];return Wh(t,so,ro,oo,Jl)?($l.crossVectors(Ys,Ks),t=[$l.x,$l.y,$l.z],Wh(t,so,ro,oo,Jl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_s[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_s[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_s[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_s[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_s[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_s[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_s[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_s[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_s),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_s=[new D,new D,new D,new D,new D,new D,new D,new D],Di=new D,Zl=new fi,so=new D,ro=new D,oo=new D,Ys=new D,Ks=new D,yr=new D,pa=new D,Jl=new D,$l=new D,Sr=new D,vv=[1,0,0,0,1,0,0,0,1];function Wh(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Sr.fromArray(s,r);let a=i.x*Math.abs(Sr.x)+i.y*Math.abs(Sr.y)+i.z*Math.abs(Sr.z),l=e.dot(Sr),c=t.dot(Sr),u=n.dot(Sr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var An=new D,jl=new Te,_v=0,Mn=class extends ts{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_v++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yf,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=e!==void 0?Hu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)jl.fromBufferAttribute(this,t),jl.applyMatrix3(e),this.setXY(t,jl.x,jl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix3(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$f(e,this.array)}};var Mo=class extends Mn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var bo=class extends Mn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _n=class extends Mn{constructor(e,t,n){super(new Float32Array(e),t,n)}},yv=new fi,ma=new D,qh=new D,ri=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):yv.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ma.subVectors(e,this.center);let t=ma.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ma,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ma.copy(e.center).add(qh)),this.expandByPoint(ma.copy(e.center).sub(qh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Sv=0,Si=new et,Xh=new bn,ao=new D,hi=new fi,ga=new fi,Ji=new D,Ql=new D,ec=new D,Dn=class s extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sv++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wx(e)?bo:Mo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Si.makeRotationFromQuaternion(e),this.applyMatrix4(Si),this}rotateX(e){return Si.makeRotationX(e),this.applyMatrix4(Si),this}rotateY(e){return Si.makeRotationY(e),this.applyMatrix4(Si),this}rotateZ(e){return Si.makeRotationZ(e),this.applyMatrix4(Si),this}translate(e,t,n){return Si.makeTranslation(e,t,n),this.applyMatrix4(Si),this}scale(e,t,n){return Si.makeScale(e,t,n),this.applyMatrix4(Si),this}lookAt(e){return Xh.lookAt(e),Xh.updateMatrix(),this.applyMatrix4(Xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ao).negate(),this.translate(ao.x,ao.y,ao.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _n(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];hi.setFromBufferAttribute(r),this.morphTargetsRelative?(Ql.addVectors(this.boundingBox.min,hi.min),ec.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(Ql),this.boundingBox.expandByPoint(ec)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(hi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ga.setFromBufferAttribute(a),this.morphTargetsRelative?(Ql.addVectors(hi.min,ga.min),ec.addVectors(hi.max,ga.max),hi.expandByPoint(Ql),hi.expandByPoint(ec)):(hi.expandByPoint(ga.min),hi.expandByPoint(ga.max))}hi.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Ji.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ji));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ji.fromBufferAttribute(a,c),l&&(ao.fromBufferAttribute(e,c),Ji.add(ao)),i=Math.max(i,n.distanceToSquared(Ji))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let Y=0;Y<n.count;Y++)a[Y]=new D,l[Y]=new D;let u=new D,h=new D,f=new D,p=new Te,m=new Te,y=new Te,g=new D,v=new D;function E(Y,F,k){c[Y]=c[F]=c[k]=1,u.fromBufferAttribute(n,Y),h.fromBufferAttribute(n,F),f.fromBufferAttribute(n,k),p.fromBufferAttribute(r,Y),m.fromBufferAttribute(r,F),y.fromBufferAttribute(r,k),h.sub(u),f.sub(u),m.sub(p),y.sub(p);let te=1/(m.x*y.y-y.x*m.y);isFinite(te)&&(g.copy(h).multiplyScalar(y.y).addScaledVector(f,-m.y).multiplyScalar(te),v.copy(f).multiplyScalar(m.x).addScaledVector(h,-y.x).multiplyScalar(te),a[Y].add(g),a[F].add(g),a[k].add(g),l[Y].add(v),l[F].add(v),l[k].add(v))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let Y=0,F=C.length;Y<F;++Y){let k=C[Y],te=k.start,q=k.count;for(let Z=te,X=Math.min(e.count,te+q);Z<X;Z+=3)E(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}let w=new D,P=new D,A=new D,x=new D;function T(Y){A.fromBufferAttribute(i,Y),x.copy(A);let F=a[Y];w.copy(F),w.sub(A.multiplyScalar(A.dot(F))).normalize(),w.lengthSq()===0&&(Math.abs(x.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(x,w).normalize()),P.crossVectors(x,F);let te=P.dot(l[Y])<0?-1:1;o.setXYZW(Y,w.x,w.y,w.z,te)}for(let Y=0,F=n.count;Y<F;++Y)c[Y]&&T(Y);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Mn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new D,r=new D,o=new D,a=new D,l=new D,c=new D,u=new D,h=new D;if(e)for(let f=0,p=e.count;f<p;f+=3){let m=e.getX(f+0),y=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ji.fromBufferAttribute(e,t),Ji.normalize(),e.setXYZ(t,Ji.x,Ji.y,Ji.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),p=0,m=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*u;for(let v=0;v<u;v++)f[m++]=c[p++]}return new Mn(f,u,h)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=e(f,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},wo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yf,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=em(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=em(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function em(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=zi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Jn=new D,To=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Hu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyMatrix4(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyNormalMatrix(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.transformDirection(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ca("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ca("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$f(e,this.data.array)}},Yh=new D,Mv=new D,bv=new xt,Ui=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Yh.subVectors(n,t).cross(Mv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Yh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bv.getNormalMatrix(e),i=this.coplanarPoint(Yh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wv=0,oi=class extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wv++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=Oo,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Af,this.blendDst=Ef,this.blendEquation=Pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ac,this.stencilZFail=Ac,this.stencilZPass=Ac,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ui().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Te().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ys=new D,Kh=new D,tc=new D,nc=new D,$s=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ys)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ys.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ys.copy(this.origin).addScaledVector(this.direction,t),ys.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Kh.copy(e).add(t).multiplyScalar(.5),tc.copy(t).sub(e).normalize(),nc.copy(this.origin).sub(Kh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(tc),a=nc.dot(this.direction),l=-nc.dot(tc),c=nc.lengthSq(),u=Math.abs(1-o*o),h,f,p,m;if(u>0)if(h=o*l-a,f=o*a-l,m=r*u,h>=0)if(f>=-m)if(f<=m){let y=1/u;h*=y,f*=y,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Kh).addScaledVector(tc,f),p}intersectSphere(e,t){if(e.radius<0)return null;ys.subVectors(e.center,this.origin);let n=ys.dot(this.direction),i=ys.dot(ys)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ys)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,p=e.z-o.z,m=t.x-o.x,y=t.y-o.y,g=t.z-o.z,v=n.x-o.x,E=n.y-o.y,C=n.z-o.z,w=Math.abs(l),P=Math.abs(c),A=Math.abs(u),x,T,Y,F,k,te,q,Z,X,N,O,G;if(w>=P&&w>=A?(Y=l,te=h,X=m,G=v,l>=0?(x=c,T=u,F=f,k=p,q=y,Z=g,N=E,O=C):(x=u,T=c,F=p,k=f,q=g,Z=y,N=C,O=E)):P>=A?(Y=c,te=f,X=y,G=E,c>=0?(x=u,T=l,F=p,k=h,q=g,Z=m,N=C,O=v):(x=l,T=u,F=h,k=p,q=m,Z=g,N=v,O=C)):(Y=u,te=p,X=g,G=C,u>=0?(x=l,T=c,F=h,k=f,q=m,Z=y,N=v,O=E):(x=c,T=l,F=f,k=h,q=y,Z=m,N=E,O=v)),Y===0)return null;let z=x/Y,ie=T/Y,re=1/Y,he=F-z*te,me=k-ie*te,K=q-z*X,oe=Z-ie*X,Se=N-z*G,Ae=O-ie*G,ve=Se*oe-Ae*K,ze=he*Ae-me*Se,Ct=K*me-oe*he;if(i){if(ve<0||ze<0||Ct<0)return null}else if((ve<0||ze<0||Ct<0)&&(ve>0||ze>0||Ct>0))return null;let Ue=ve+ze+Ct;if(Ue===0)return null;let We=re*(ve*te+ze*X+Ct*G);return(Ue>0?We<0:We>0)?null:this.at(We/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ns=class extends oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bs,this.combine=Rf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tm=new et,Mr=new $s,ic=new ri,nm=new D,sc=new D,rc=new D,oc=new D,im=new D,sm=new D,rm=new D,ac=new Te,lc=new Te,cc=new Te,Zh=new pt,uc=new pt,om=new D,hc=new D,Mt=class extends bn{constructor(e=new Dn,t=new ns){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],o=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){uc.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(Zh.fromBufferAttribute(o[c],t),a?uc.addScaledVector(Zh,h):uc.addScaledVector(Zh.sub(n),h))}n.add(uc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ic.copy(n.boundingSphere),ic.applyMatrix4(r),Mr.copy(e.ray).recast(e.near),!(ic.containsPoint(Mr.origin)===!1&&(Mr.intersectSphere(ic,nm)===null||Mr.origin.distanceToSquared(nm)>(e.far-e.near)**2))&&(tm.copy(r).invert(),Mr.copy(e.ray).applyMatrix4(tm),!(n.boundingBox!==null&&Mr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Mr)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let g=f[m],v=o[g.materialIndex],E=Math.max(g.start,p.start),C=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let w=E,P=C;w<P;w+=3){let A=a.getX(w),x=a.getX(w+1),T=a.getX(w+2);i=fc(this,v,e,n,c,u,h,A,x,T),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let g=m,v=y;g<v;g+=3){let E=a.getX(g),C=a.getX(g+1),w=a.getX(g+2);i=fc(this,o,e,n,c,u,h,E,C,w),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let g=f[m],v=o[g.materialIndex],E=Math.max(g.start,p.start),C=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let w=E,P=C;w<P;w+=3){let A=w,x=w+1,T=w+2;i=fc(this,v,e,n,c,u,h,A,x,T),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=m,v=y;g<v;g+=3){let E=g,C=g+1,w=g+2;i=fc(this,o,e,n,c,u,h,E,C,w),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Tv(s,e,t,n,i,r,o,a){let l;if(e.side===ei?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===rs,a),l===null)return null;hc.copy(a),hc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(hc);return c<t.near||c>t.far?null:{distance:c,point:hc.clone(),object:s}}function fc(s,e,t,n,i,r,o,a,l,c){s.getVertexAttribute("position",a,sc),s.getVertexAttribute("position",l,rc),s.getVertexAttribute("position",c,oc);let u=Tv(s,e,t,n,sc,rc,oc,om);if(u){let h=new D;Pa.getBarycoord(om,sc,rc,oc,h),i&&(s.getVertexAttribute("uv",a,ac),s.getVertexAttribute("uv",l,lc),s.getVertexAttribute("uv",c,cc),u.uv=new Te().addScaledVector(ac,h.x).addScaledVector(lc,h.y).addScaledVector(cc,h.z)),r&&(s.getVertexAttribute("uv1",a,ac),s.getVertexAttribute("uv1",l,lc),s.getVertexAttribute("uv1",c,cc),u.uv1=new Te().addScaledVector(ac,h.x).addScaledVector(lc,h.y).addScaledVector(cc,h.z)),o&&(s.getVertexAttribute("normal",a,im),s.getVertexAttribute("normal",l,sm),s.getVertexAttribute("normal",c,rm),u.normal=new D().addScaledVector(im,h.x).addScaledVector(sm,h.y).addScaledVector(rm,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new D,materialIndex:0};Pa.getNormal(sc,rc,oc,f.normal),u.face=f,u.barycoord=h}return u}var xa=new pt,am=new pt,lm=new pt,cm=new pt,va=new pt,dc=new D,Jh=new ri,um=new et,$h=new $s,La=class extends Mt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=rf,this.bindMatrix=new et,this.bindMatrixInverse=new et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new fi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,dc),this.boundingBox.expandByPoint(dc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ri),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,dc),this.boundingSphere.expandByPoint(dc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jh.copy(this.boundingSphere),Jh.applyMatrix4(i),e.ray.intersectsSphere(Jh)!==!1&&(um.copy(i).invert(),$h.copy(e.ray).applyMatrix4(um),!(this.boundingBox!==null&&$h.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,$h)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(va.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,va),n.x=va.x,n.y=va.y,n.z=va.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===rf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===sg?this.bindMatrixInverse.copy(this.bindMatrix).invert():nt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;am.fromBufferAttribute(i.attributes.skinIndex,e),lm.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(xa.copy(t),t.set(0,0,0,0)):(xa.set(t.x,t.y,t.z,1),t.set(0,0,0)),xa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=lm.getComponent(r);if(o!==0){let a=am.getComponent(r);cm.copy(xa).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(cm,o)}}return t.isVector4&&(t.w=xa.w),t.applyMatrix4(this.bindMatrixInverse)}},Ao=class extends bn{constructor(){super(),this.isBone=!0,this.type="Bone"}},js=class extends ln{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Qt,u=Qt,h,f){super(null,o,a,l,c,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hm=new et,Av=new et,Na=class s{constructor(e=[],t=[]){this.uuid=zi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){nt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new et;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Av;hm.multiplyMatrices(a,t[r]),hm.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new js(t,e,e,Ei,ti);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(nt("Skeleton: No bone found with UUID:",r),o=new Ao),this.bones.push(o),this.boneInverses.push(new et().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},ws=class extends Mn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},lo=new et,fm=new et,pc=[],dm=new fi,Ev=new et,_a=new Mt,ya=new ri,Da=class extends Mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ws(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ev)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lo),dm.copy(e.boundingBox).applyMatrix4(lo),this.boundingBox.union(dm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lo),ya.copy(e.boundingSphere).applyMatrix4(lo),this.boundingSphere.union(ya)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(_a.geometry=this.geometry,_a.material=this.material,_a.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ya.copy(this.boundingSphere),ya.applyMatrix4(n),e.ray.intersectsSphere(ya)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,lo),fm.multiplyMatrices(n,lo),_a.matrixWorld=fm,_a.raycast(e,pc);for(let o=0,a=pc.length;o<a;o++){let l=pc[o];l.instanceId=r,l.object=this,t.push(l)}pc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new js(new Float32Array(i*this.count),i,this.count,lu,ti));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},br=new ri,Rv=new Te(.5,.5),mc=new D,Qs=class{constructor(e=new Ui,t=new Ui,n=new Ui,i=new Ui,r=new Ui,o=new Ui){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bi,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],p=r[7],m=r[8],y=r[9],g=r[10],v=r[11],E=r[12],C=r[13],w=r[14],P=r[15];if(i[0].setComponents(c-o,p-u,v-m,P-E).normalize(),i[1].setComponents(c+o,p+u,v+m,P+E).normalize(),i[2].setComponents(c+a,p+h,v+y,P+C).normalize(),i[3].setComponents(c-a,p-h,v-y,P-C).normalize(),n)i[4].setComponents(l,f,g,w).normalize(),i[5].setComponents(c-l,p-f,v-g,P-w).normalize();else if(i[4].setComponents(c-l,p-f,v-g,P-w).normalize(),t===bi)i[5].setComponents(c+l,p+f,v+g,P+w).normalize();else if(t===go)i[5].setComponents(l,f,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(e){br.center.set(0,0,0);let t=Rv.distanceTo(e.center);return br.radius=.7071067811865476+t,br.applyMatrix4(e.matrixWorld),this.intersectsSphere(br)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(mc.x=i.normal.x>0?e.max.x:e.min.x,mc.y=i.normal.y>0?e.max.y:e.min.y,mc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(mc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pm=new et,Oc=class s{constructor(){this.coordinateSystem=bi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];pm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Qs),n[i].setFromProjectionMatrix(pm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Qs),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Eo=class extends oi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Bc=new D,zc=new D,mm=new et,Sa=new $s,gc=new ri,jh=new D,gm=new D,Rr=class extends bn{constructor(e=new Dn,t=new Eo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Bc.fromBufferAttribute(t,i-1),zc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Bc.distanceTo(zc);e.setAttribute("lineDistance",new _n(n,1))}else nt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(i),gc.radius+=r,e.ray.intersectsSphere(gc)===!1)return;mm.copy(i).invert(),Sa.copy(e.ray).applyMatrix4(mm);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let y=p,g=m-1;y<g;y+=c){let v=u.getX(y),E=u.getX(y+1),C=xc(this,e,Sa,l,v,E,y);C&&t.push(C)}if(this.isLineLoop){let y=u.getX(m-1),g=u.getX(p),v=xc(this,e,Sa,l,y,g,m-1);v&&t.push(v)}}else{let p=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let y=p,g=m-1;y<g;y+=c){let v=xc(this,e,Sa,l,y,y+1,y);v&&t.push(v)}if(this.isLineLoop){let y=xc(this,e,Sa,l,m-1,p,m-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xc(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Bc.fromBufferAttribute(a,i),zc.fromBufferAttribute(a,r),t.distanceSqToSegment(Bc,zc,jh,gm)>n)return;jh.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(jh);if(!(c<e.near||c>e.far))return{distance:c,point:gm.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var xm=new D,vm=new D,Ua=class extends Rr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)xm.fromBufferAttribute(t,i),vm.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+xm.distanceTo(vm);e.setAttribute("lineDistance",new _n(n,1))}else nt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Fa=class extends Rr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ro=class extends oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_m=new et,uf=new $s,vc=new ri,_c=new D,er=class extends bn{constructor(e=new Dn,t=new Ro){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vc.copy(n.boundingSphere),vc.applyMatrix4(i),vc.radius+=r,e.ray.intersectsSphere(vc)===!1)return;_m.copy(i).invert(),uf.copy(e.ray).applyMatrix4(_m);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let m=f,y=p;m<y;m++){let g=c.getX(m);_c.fromBufferAttribute(h,g),ym(_c,g,l,i,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let m=f,y=p;m<y;m++)_c.fromBufferAttribute(h,m),ym(_c,m,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ym(s,e,t,n,i,r,o){let a=uf.distanceSqToPoint(s);if(a<t){let l=new D;uf.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Oa=class extends ln{constructor(e=[],t=Ls,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ts=class extends ln{constructor(e,t,n=Bi,i,r,o,a=Qt,l=Qt,c,u=es,h=1){if(u!==es&&u!==as)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _o(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ba=class extends Ts{constructor(e,t=Bi,n=Ls,i,r,o=Qt,a=Qt,l,c=es){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,i,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},za=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ti=class s extends Dn{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,p=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new _n(c,3)),this.setAttribute("normal",new _n(u,3)),this.setAttribute("uv",new _n(h,2));function m(y,g,v,E,C,w,P,A,x,T,Y){let F=w/x,k=P/T,te=w/2,q=P/2,Z=A/2,X=x+1,N=T+1,O=0,G=0,z=new D;for(let ie=0;ie<N;ie++){let re=ie*k-q;for(let he=0;he<X;he++){let me=he*F-te;z[y]=me*E,z[g]=re*C,z[v]=Z,c.push(z.x,z.y,z.z),z[y]=0,z[g]=0,z[v]=A>0?1:-1,u.push(z.x,z.y,z.z),h.push(he/x),h.push(1-ie/T),O+=1}}for(let ie=0;ie<T;ie++)for(let re=0;re<x;re++){let he=f+re+X*ie,me=f+re+X*(ie+1),K=f+(re+1)+X*(ie+1),oe=f+(re+1)+X*ie;l.push(he,me,oe),l.push(me,K,oe),G+=6}a.addGroup(p,G,Y),p+=G,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],f=n[i+1]-u,p=(o-u)/f;return(i+p)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new Te:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,i=[],r=[],o=[],a=new D,l=new et;for(let p=0;p<=e;p++){let m=p/e;i[p]=this.getTangentAt(m,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Et(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(Et(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],p*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Co=class extends di{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Te){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*h+this.aX,c=f*h+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},kc=class extends Co{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function jf(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,p*=u,i(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Sm=new D,Mm=new D,Qh=new jf,ef=new jf,tf=new jf,Gc=class extends di{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new D){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(Mm.subVectors(i[0],i[1]).add(i[0]),c=Mm);let h=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Sm.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Sm),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),p),y=Math.pow(h.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(u),p);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),Qh.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,y,g),ef.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,y,g),tf.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,y,g)}else this.curveType==="catmullrom"&&(Qh.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),ef.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),tf.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Qh.calc(l),ef.calc(l),tf.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new D().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bm(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function Cv(s,e){let t=1-s;return t*t*e}function Iv(s,e){return 2*(1-s)*s*e}function Pv(s,e){return s*s*e}function Aa(s,e,t,n){return Cv(s,e)+Iv(s,t)+Pv(s,n)}function Lv(s,e){let t=1-s;return t*t*t*e}function Nv(s,e){let t=1-s;return 3*t*t*s*e}function Dv(s,e){return 3*(1-s)*s*s*e}function Uv(s,e){return s*s*s*e}function Ea(s,e,t,n,i){return Lv(s,e)+Nv(s,t)+Dv(s,n)+Uv(s,i)}var ka=class extends di{constructor(e=new Te,t=new Te,n=new Te,i=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Te){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ea(e,i.x,r.x,o.x,a.x),Ea(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vc=class extends di{constructor(e=new D,t=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new D){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ea(e,i.x,r.x,o.x,a.x),Ea(e,i.y,r.y,o.y,a.y),Ea(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ga=class extends di{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hc=class extends di{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Va=class extends di{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Aa(e,i.x,r.x,o.x),Aa(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wc=class extends di{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Aa(e,i.x,r.x,o.x),Aa(e,i.y,r.y,o.y),Aa(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ha=class extends di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(bm(a,l.x,c.x,u.x,h.x),bm(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Te().fromArray(i))}return this}},hf=Object.freeze({__proto__:null,ArcCurve:kc,CatmullRomCurve3:Gc,CubicBezierCurve:ka,CubicBezierCurve3:Vc,EllipseCurve:Co,LineCurve:Ga,LineCurve3:Hc,QuadraticBezierCurve:Va,QuadraticBezierCurve3:Wc,SplineCurve:Ha}),qc=class extends di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new hf[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Wa=class extends qc{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ga(this.currentPoint.clone(),new Te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Va(this.currentPoint.clone(),new Te(e,t),new Te(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new ka(this.currentPoint.clone(),new Te(e,t),new Te(n,i),new Te(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ha(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new Co(e,t,n,i,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Io=class extends Wa{constructor(e){super(e),this.uuid=zi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Wa().fromJSON(i))}return this}};function Fv(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=_g(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Gv(s,e,r,t)),s.length>80*t){a=s[0],l=s[1];let u=a,h=l;for(let f=t;f<i;f+=t){let p=s[f],m=s[f+1];p<a&&(a=p),m<l&&(l=m),p>u&&(u=p),m>h&&(h=m)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return qa(r,o,t,a,l,c,0),o}function _g(s,e,t,n,i){let r;if(i===jv(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=wm(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=wm(o/n|0,s[o],s[o+1],r);return r&&Po(r,r.next)&&(Ya(r),r=r.next),r}function Cr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Po(t,t.next)||pn(t.prev,t,t.next)===0)){if(Ya(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function qa(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Xv(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Bv(s,n,i,r):Ov(s)){e.push(l.i,s.i,c.i),Ya(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=zv(Cr(s),e),qa(s,e,t,n,i,r,2)):o===2&&kv(s,e,t,n,i,r):qa(Cr(s),e,t,n,i,r,1);break}}}function Ov(s){let e=s.prev,t=s,n=s.next;if(pn(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(i,r,o),h=Math.min(a,l,c),f=Math.max(i,r,o),p=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=p&&Ma(i,a,r,l,o,c,m.x,m.y)&&pn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Bv(s,e,t,n){let i=s.prev,r=s,o=s.next;if(pn(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,u=i.y,h=r.y,f=o.y,p=Math.min(a,l,c),m=Math.min(u,h,f),y=Math.max(a,l,c),g=Math.max(u,h,f),v=ff(p,m,e,t,n),E=ff(y,g,e,t,n),C=s.prevZ,w=s.nextZ;for(;C&&C.z>=v&&w&&w.z<=E;){if(C.x>=p&&C.x<=y&&C.y>=m&&C.y<=g&&C!==i&&C!==o&&Ma(a,u,l,h,c,f,C.x,C.y)&&pn(C.prev,C,C.next)>=0||(C=C.prevZ,w.x>=p&&w.x<=y&&w.y>=m&&w.y<=g&&w!==i&&w!==o&&Ma(a,u,l,h,c,f,w.x,w.y)&&pn(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;C&&C.z>=v;){if(C.x>=p&&C.x<=y&&C.y>=m&&C.y<=g&&C!==i&&C!==o&&Ma(a,u,l,h,c,f,C.x,C.y)&&pn(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;w&&w.z<=E;){if(w.x>=p&&w.x<=y&&w.y>=m&&w.y<=g&&w!==i&&w!==o&&Ma(a,u,l,h,c,f,w.x,w.y)&&pn(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function zv(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Po(n,i)&&Sg(n,t,t.next,i)&&Xa(n,i)&&Xa(i,n)&&(e.push(n.i,t.i,i.i),Ya(t),Ya(t.next),t=s=i),t=t.next}while(t!==s);return Cr(t)}function kv(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Zv(o,a)){let l=Mg(o,a);o=Cr(o,o.next),l=Cr(l,l.next),qa(o,e,t,n,i,r,0),qa(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Gv(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=_g(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Kv(c))}i.sort(Vv);for(let r=0;r<i.length;r++)t=Hv(i[r],t);return t}function Vv(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Hv(s,e){let t=Wv(s,e);if(!t)return e;let n=Mg(t,s);return Cr(n,n.next),Cr(t,t.next)}function Wv(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(Po(s,t))return t;do{if(Po(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&yg(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let h=Math.abs(i-t.y)/(n-t.x);Xa(t,s)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&qv(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function qv(s,e){return pn(s.prev,s,e.prev)<0&&pn(e.next,s,s.next)<0}function Xv(s,e,t,n){let i=s;do i.z===0&&(i.z=ff(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Yv(i)}function Yv(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function ff(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Kv(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function yg(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Ma(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&yg(s,e,t,n,i,r,o,a)}function Zv(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Jv(s,e)&&(Xa(s,e)&&Xa(e,s)&&$v(s,e)&&(pn(s.prev,s,e.prev)||pn(s,e.prev,e))||Po(s,e)&&pn(s.prev,s,s.next)>0&&pn(e.prev,e,e.next)>0)}function pn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Po(s,e){return s.x===e.x&&s.y===e.y}function Sg(s,e,t,n){let i=Sc(pn(s,e,t)),r=Sc(pn(s,e,n)),o=Sc(pn(t,n,s)),a=Sc(pn(t,n,e));return!!(i!==r&&o!==a||i===0&&yc(s,t,e)||r===0&&yc(s,n,e)||o===0&&yc(t,s,n)||a===0&&yc(t,e,n))}function yc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Sc(s){return s>0?1:s<0?-1:0}function Jv(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Sg(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Xa(s,e){return pn(s.prev,s,s.next)<0?pn(s,e,s.next)>=0&&pn(s,s.prev,e)>=0:pn(s,e,s.prev)<0||pn(s,s.next,e)<0}function $v(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Mg(s,e){let t=df(s.i,s.x,s.y),n=df(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function wm(s,e,t,n){let i=df(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ya(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function df(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jv(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var pf=class{static triangulate(e,t,n=2){return Fv(e,t,n)}},wr=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Tm(e),Am(n,e);let o=e.length;t.forEach(Tm);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Am(n,t[l]);let a=pf.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Tm(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Am(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Ka=class s extends Dn{constructor(e=new Io([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new _n(i,3)),this.setAttribute("uv",new _n(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:Qv,C,w=!1,P,A,x,T;if(v){C=v.getSpacedPoints(u),w=!0,f=!1;let j=v.isCatmullRomCurve3?v.closed:!1;P=v.computeFrenetFrames(u,j),A=new D,x=new D,T=new D}f||(g=0,p=0,m=0,y=0);let Y=a.extractPoints(c),F=Y.shape,k=Y.holes;!wr.isClockWise(F)&&(F=F.reverse());for(let j=0,se=k.length;j<se;j++){let xe=k[j];wr.isClockWise(xe)&&(k[j]=xe.reverse())}function q(j){let xe=10000000000000001e-36,pe=j[0];for(let ge=1;ge<=j.length;ge++){let $e=ge%j.length,He=j[$e],ut=He.x-pe.x,ht=He.y-pe.y,zt=ut*ut+ht*ht,H=Math.max(Math.abs(He.x),Math.abs(He.y),Math.abs(pe.x),Math.abs(pe.y)),xn=xe*H*H;if(zt<=xn){j.splice($e,1),ge--;continue}pe=He}}q(F),k.forEach(q);let Z=k.length,X=F;for(let j=0;j<Z;j++){let se=k[j];F=F.concat(se)}function N(j,se,xe){return se||ct("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(se,xe)}let O=F.length;function G(j,se,xe){let pe,ge,$e,He=j.x-se.x,ut=j.y-se.y,ht=xe.x-j.x,zt=xe.y-j.y,H=He*He+ut*ut,xn=He*zt-ut*ht;if(Math.abs(xn)>Number.EPSILON){let wt=Math.sqrt(H),Ft=Math.sqrt(ht*ht+zt*zt),Re=se.x-ut/wt,Dt=se.y+He/wt,ot=xe.x-zt/Ft,dt=xe.y+ht/Ft,L=((ot-Re)*zt-(dt-Dt)*ht)/(He*zt-ut*ht);pe=Re+He*L-j.x,ge=Dt+ut*L-j.y;let M=pe*pe+ge*ge;if(M<=2)return new Te(pe,ge);$e=Math.sqrt(M/2)}else{let wt=!1;He>Number.EPSILON?ht>Number.EPSILON&&(wt=!0):He<-Number.EPSILON?ht<-Number.EPSILON&&(wt=!0):Math.sign(ut)===Math.sign(zt)&&(wt=!0),wt?(pe=-ut,ge=He,$e=Math.sqrt(H)):(pe=He,ge=ut,$e=Math.sqrt(H/2))}return new Te(pe/$e,ge/$e)}let z=[];for(let j=0,se=X.length,xe=se-1,pe=j+1;j<se;j++,xe++,pe++)xe===se&&(xe=0),pe===se&&(pe=0),z[j]=G(X[j],X[xe],X[pe]);let ie=[],re,he=z.concat();for(let j=0,se=Z;j<se;j++){let xe=k[j];re=[];for(let pe=0,ge=xe.length,$e=ge-1,He=pe+1;pe<ge;pe++,$e++,He++)$e===ge&&($e=0),He===ge&&(He=0),re[pe]=G(xe[pe],xe[$e],xe[He]);ie.push(re),he=he.concat(re)}let me;if(g===0)me=wr.triangulateShape(X,k);else{let j=[],se=[];for(let xe=0;xe<g;xe++){let pe=xe/g,ge=p*Math.cos(pe*Math.PI/2),$e=m*Math.sin(pe*Math.PI/2)+y;for(let He=0,ut=X.length;He<ut;He++){let ht=N(X[He],z[He],$e);ze(ht.x,ht.y,-ge),pe===0&&j.push(ht)}for(let He=0,ut=Z;He<ut;He++){let ht=k[He];re=ie[He];let zt=[];for(let H=0,xn=ht.length;H<xn;H++){let wt=N(ht[H],re[H],$e);ze(wt.x,wt.y,-ge),pe===0&&zt.push(wt)}pe===0&&se.push(zt)}}me=wr.triangulateShape(j,se)}let K=me.length,oe=m+y;for(let j=0;j<O;j++){let se=f?N(F[j],he[j],oe):F[j];w?(x.copy(P.normals[0]).multiplyScalar(se.x),A.copy(P.binormals[0]).multiplyScalar(se.y),T.copy(C[0]).add(x).add(A),ze(T.x,T.y,T.z)):ze(se.x,se.y,0)}for(let j=1;j<=u;j++)for(let se=0;se<O;se++){let xe=f?N(F[se],he[se],oe):F[se];w?(x.copy(P.normals[j]).multiplyScalar(xe.x),A.copy(P.binormals[j]).multiplyScalar(xe.y),T.copy(C[j]).add(x).add(A),ze(T.x,T.y,T.z)):ze(xe.x,xe.y,h/u*j)}for(let j=g-1;j>=0;j--){let se=j/g,xe=p*Math.cos(se*Math.PI/2),pe=m*Math.sin(se*Math.PI/2)+y;for(let ge=0,$e=X.length;ge<$e;ge++){let He=N(X[ge],z[ge],pe);ze(He.x,He.y,h+xe)}for(let ge=0,$e=k.length;ge<$e;ge++){let He=k[ge];re=ie[ge];for(let ut=0,ht=He.length;ut<ht;ut++){let zt=N(He[ut],re[ut],pe);w?ze(zt.x,zt.y+C[u-1].y,C[u-1].x+xe):ze(zt.x,zt.y,h+xe)}}}Se(),Ae();function Se(){let j=i.length/3;if(f){let se=0,xe=O*se;for(let pe=0;pe<K;pe++){let ge=me[pe];Ct(ge[2]+xe,ge[1]+xe,ge[0]+xe)}se=u+g*2,xe=O*se;for(let pe=0;pe<K;pe++){let ge=me[pe];Ct(ge[0]+xe,ge[1]+xe,ge[2]+xe)}}else{for(let se=0;se<K;se++){let xe=me[se];Ct(xe[2],xe[1],xe[0])}for(let se=0;se<K;se++){let xe=me[se];Ct(xe[0]+O*u,xe[1]+O*u,xe[2]+O*u)}}n.addGroup(j,i.length/3-j,0)}function Ae(){let j=i.length/3,se=0;ve(X,se),se+=X.length;for(let xe=0,pe=k.length;xe<pe;xe++){let ge=k[xe];ve(ge,se),se+=ge.length}n.addGroup(j,i.length/3-j,1)}function ve(j,se){let xe=j.length;for(;--xe>=0;){let pe=xe,ge=xe-1;ge<0&&(ge=j.length-1);for(let $e=0,He=u+g*2;$e<He;$e++){let ut=O*$e,ht=O*($e+1),zt=se+pe+ut,H=se+ge+ut,xn=se+ge+ht,wt=se+pe+ht;Ue(zt,H,xn,wt)}}}function ze(j,se,xe){l.push(j),l.push(se),l.push(xe)}function Ct(j,se,xe){We(j),We(se),We(xe);let pe=i.length/3,ge=E.generateTopUV(n,i,pe-3,pe-2,pe-1);yt(ge[0]),yt(ge[1]),yt(ge[2])}function Ue(j,se,xe,pe){We(j),We(se),We(pe),We(se),We(xe),We(pe);let ge=i.length/3,$e=E.generateSideWallUV(n,i,ge-6,ge-3,ge-2,ge-1);yt($e[0]),yt($e[1]),yt($e[3]),yt($e[1]),yt($e[2]),yt($e[3])}function We(j){i.push(l[j*3+0]),i.push(l[j*3+1]),i.push(l[j*3+2])}function yt(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return e_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new hf[i.type]().fromJSON(i)),new s(n,e.options)}},Qv={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new Te(r,o),new Te(a,l),new Te(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[i*3],p=e[i*3+1],m=e[i*3+2],y=e[r*3],g=e[r*3+1],v=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Te(o,1-l),new Te(c,1-h),new Te(f,1-m),new Te(y,1-v)]:[new Te(a,1-l),new Te(u,1-h),new Te(p,1-m),new Te(g,1-v)]}};function e_(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var jn=class s extends Dn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,f=t/l,p=[],m=[],y=[],g=[];for(let v=0;v<u;v++){let E=v*f-o;for(let C=0;C<c;C++){let w=C*h-r;m.push(w,-E,0),y.push(0,0,1),g.push(C/a),g.push(1-v/l)}}for(let v=0;v<l;v++)for(let E=0;E<a;E++){let C=E+c*v,w=E+c*(v+1),P=E+1+c*(v+1),A=E+1+c*v;p.push(C,w,A),p.push(w,P,A)}this.setIndex(p),this.setAttribute("position",new _n(m,3)),this.setAttribute("normal",new _n(y,3)),this.setAttribute("uv",new _n(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};function Nr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Em(i))i.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Em(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Kn(s){let e={};for(let t=0;t<s.length;t++){let n=Nr(s[t]);for(let i in n)e[i]=n[i]}return e}function Em(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function t_(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Qf(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Lt.workingColorSpace}var bg={clone:Nr,merge:Kn},n_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n_,this.fragmentShader=i_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Nr(e.uniforms),this.uniformsGroups=t_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ce().setHex(i.value);break;case"v2":this.uniforms[n].value=new Te().fromArray(i.value);break;case"v3":this.uniforms[n].value=new D().fromArray(i.value);break;case"v4":this.uniforms[n].value=new pt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new xt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new et().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Xc=class extends ai{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ir=class extends oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vu,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qn=class extends Ir{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Te(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Et(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return wi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){wi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Yc=class extends oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=og,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Kc=class extends oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Js(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function ba(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function s_(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Rm(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function r_(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var is=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zc=class extends is{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:af,endingEnd:af}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case lf:r=e,a=2*t-n;break;case cf:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case lf:o=e,l=2*n-t;break;case cf:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(n-t)/(i-t),y=m*m,g=y*m,v=-f*g+2*f*y-f*m,E=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*m+1,C=(-1-p)*g+(1.5+p)*y+.5*m,w=p*g-p*y;for(let P=0;P!==a;++P)r[P]=v*o[u+P]+E*o[c+P]+C*o[l+P]+w*o[h+P];return r}},Jc=class extends is{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},$c=class extends is{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},jc=class extends is{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(n-t)/(i-t),y=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*y+o[l+g]*m;return r}let f=a*2,p=e-1;for(let m=0;m!==a;++m){let y=o[c+m],g=o[l+m],v=p*f+m*2,E=h[v],C=h[v+1],w=e*f+m*2,P=u[w],A=u[w+1],x=a_(n,t,E,P,i);r[m]=wg(x,y,C,A,g)}return r}};function wg(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function o_(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function a_(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=wg(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let l=o_(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var li=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Js(t,this.TimeBufferType),this.values=Js(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Js(e.times,Array),values:Js(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),ba(e.settings)&&(n.settings={inTangents:Js(e.settings.inTangents,Array),outTangents:Js(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new jc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Tr:t=this.InterpolantFactoryMethodDiscrete;break;case Ar:t=this.InterpolantFactoryMethodLinear;break;case Tc:t=this.InterpolantFactoryMethodSmooth;break;case of:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tr;case this.InterpolantFactoryMethodLinear:return Ar;case this.InterpolantFactoryMethodSmooth:return Tc;case this.InterpolantFactoryMethodBezier:return of}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;ba(this.settings)&&(Cm(this.settings.inTangents,e),Cm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;ba(this.settings)&&(Im(this.settings.inTangents,e),Im(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ct("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ct("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ct("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Xx(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){ct("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Tc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,f=h-n,p=h+n;for(let m=0;m!==n;++m){let y=t[h+m];if(y!==t[f+m]||y!==t[p+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,ba(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Cm(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Im(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=Ar;var As=class extends li{constructor(e,t,n){super(e,t,n)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=Tr;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends li{constructor(e,t,n,i){super(e,t,n,i)}};Za.prototype.ValueTypeName="color";var Es=class extends li{constructor(e,t,n,i){super(e,t,n,i)}};Es.prototype.ValueTypeName="number";var Qc=class extends is{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)yn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Rs=class extends li{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Qc(this.times,this.values,this.getValueSize(),e)}};Rs.prototype.ValueTypeName="quaternion";Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends li{constructor(e,t,n){super(e,t,n)}};Cs.prototype.ValueTypeName="string";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Tr;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var tr=class extends li{constructor(e,t,n,i){super(e,t,n,i)}};tr.prototype.ValueTypeName="vector";var Ja=class{constructor(e="",t=-1,n=[],i=rg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=zi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(c_(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(li.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=s_(l);l=Rm(l,1,u),c=Rm(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Es(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function l_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Es;case"vector":case"vector2":case"vector3":case"vector4":return tr;case"color":return Za;case"quaternion":return Rs;case"bool":case"boolean":return As;case"string":return Cs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function c_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=l_(s.type);if(s.times===void 0){let n=[],i=[];r_(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),ba(s.settings)&&(t.settings={inTangents:Js(s.settings.inTangents,Float32Array),outTangents:Js(s.settings.outTangents,Float32Array)}),t}var ji={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Pm(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Pm(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Pm(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var eu=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],m=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tg=new eu,ss=class{constructor(e){this.manager=e!==void 0?e:Tg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ss.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ss={},mf=class extends Error{constructor(e,t){super(e),this.response=t}},Lo=class extends ss{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ji.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ss[e]!==void 0){Ss[e].push({onLoad:t,onProgress:n,onError:i});return}Ss[e]=[],Ss[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&nt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Ss[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,m=p!==0,y=0,g=new ReadableStream({start(v){E();function E(){h.read().then(({done:C,value:w})=>{if(C)v.close();else{y+=w.byteLength;let P=new ProgressEvent("progress",{lengthComputable:m,loaded:y,total:p});for(let A=0,x=u.length;A<x;A++){let T=u[A];T.onProgress&&T.onProgress(P)}v.enqueue(w),E()}},C=>{v.error(C)})}}});return new Response(g)}else throw new mf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(m=>p.decode(m))}}}).then(c=>{ji.add(`file:${e}`,c);let u=Ss[e];delete Ss[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=Ss[e];if(u===void 0)throw this.manager.itemError(e),c;delete Ss[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var co=new WeakMap,tu=class extends ss{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ji.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=co.get(o);h===void 0&&(h=[],co.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=xo("img");function l(){u(),t&&t(this);let h=co.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onLoad&&p.onLoad(this)}co.delete(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),ji.remove(`image:${e}`);let f=co.get(this)||[];for(let p=0;p<f.length;p++){let m=f[p];m.onError&&m.onError(h)}co.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ji.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var $a=class extends ss{constructor(e){super(e)}load(e,t,n,i){let r=new ln,o=new tu(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},No=class extends bn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var nf=new et,Lm=new D,Nm=new D,Do=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qs,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Lm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lm),Nm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){nf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(nf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===go||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(nf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Mc=new D,bc=new yn,$i=new D,ja=class extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Mc,bc,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mc,bc,$i.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Mc,bc,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mc,bc,$i.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Zs=new D,Dm=new Te,Um=new Te,Ln=class extends ja{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Er*2*Math.atan(Math.tan(wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zs.x,Zs.y).multiplyScalar(-e/Zs.z),Zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zs.x,Zs.y).multiplyScalar(-e/Zs.z)}getViewSize(e,t){return this.getViewBounds(e,Dm,Um),t.subVectors(Um,Dm)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wa*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gf=class extends Do{constructor(){super(new Ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Er*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Qa=class extends No{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new gf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},xf=class extends Do{constructor(){super(new Ln(90,1,.5,500)),this.isPointLightShadow=!0}},el=class extends No{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new xf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ai=class extends ja{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vf=class extends Do{constructor(){super(new Ai(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},tl=class extends No{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new vf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Is=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var sf=new WeakMap,nl=class extends ss{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&nt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&nt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ji.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{sf.has(o)===!0?(i&&i(sf.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ji.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),sf.set(l,c),ji.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ji.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var uo=-90,ho=1,Uo=class extends bn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ln(uo,ho,e,t);i.layers=this.layers,this.add(i);let r=new Ln(uo,ho,e,t);r.layers=this.layers,this.add(r);let o=new Ln(uo,ho,e,t);o.layers=this.layers,this.add(o);let a=new Ln(uo,ho,e,t);a.layers=this.layers,this.add(a);let l=new Ln(uo,ho,e,t);l.layers=this.layers,this.add(l);let c=new Ln(uo,ho,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===bi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===go)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},nu=class extends Ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ed="\\[\\]\\.:\\/",u_=new RegExp("["+ed+"]","g"),td="[^"+ed+"]",h_="[^"+ed.replace("\\.","")+"]",f_=/((?:WC+[\/:])*)/.source.replace("WC",td),d_=/(WCOD+)?/.source.replace("WCOD",h_),p_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",td),m_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",td),g_=new RegExp("^"+f_+d_+p_+m_+"$"),x_=["material","materials","bones","map"],wc=["__proto__","constructor","prototype"],_f=class{constructor(e,t,n){let i=n||rn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rn=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(u_,"")}static parseTrackName(e){let t=g_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);x_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(wc.includes(n)||wc.includes(t.objectIndex)||wc.includes(i)||wc.includes(r)){ct("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;ct("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){ct("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rn.Composite=_f;rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rn.prototype.GetterByBindingType=[rn.prototype._getValue_direct,rn.prototype._getValue_array,rn.prototype._getValue_arrayElement,rn.prototype._getValue_toArray];rn.prototype.SetterByBindingTypeAndVersioning=[[rn.prototype._setValue_direct,rn.prototype._setValue_direct_setNeedsUpdate,rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_array,rn.prototype._setValue_array_setNeedsUpdate,rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_arrayElement,rn.prototype._setValue_arrayElement_setNeedsUpdate,rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_fromArray,rn.prototype._setValue_fromArray_setNeedsUpdate,rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ow=new Float32Array(1);var Fm=new et,il=class{constructor(e,t,n=0,i=1/0){this.ray=new $s(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new yo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ct("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Fm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fm),this}intersectObject(e,t=!0,n=[]){return yf(e,this,n,t),n.sort(Om),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)yf(e[i],this,n,t);return n.sort(Om),n}};function Om(s,e){return s.distance-e.distance}function yf(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)yf(r[o],e,t,!0)}}var Sf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function nd(s,e,t,n){let i=v_(n);switch(t){case Gf:return s*e;case lu:return s*e/i.components*i.byteLength;case cu:return s*e/i.components*i.byteLength;case ir:return s*e*2/i.components*i.byteLength;case uu:return s*e*2/i.components*i.byteLength;case Vf:return s*e*3/i.components*i.byteLength;case Ei:return s*e*4/i.components*i.byteLength;case hu:return s*e*4/i.components*i.byteLength;case ll:case cl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ul:case hl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case du:case mu:return Math.max(s,16)*Math.max(e,8)/4;case fu:case pu:return Math.max(s,8)*Math.max(e,8)/2;case gu:case xu:case _u:case yu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case vu:case fl:case Su:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Mu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case bu:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case wu:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Tu:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Au:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Eu:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ru:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Cu:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Iu:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Pu:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Lu:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Nu:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Du:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Uu:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Fu:case Ou:case Bu:return Math.ceil(s/4)*Math.ceil(e/4)*16;case zu:case ku:return Math.ceil(s/4)*Math.ceil(e/4)*8;case dl:case Gu:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function v_(s){switch(s){case ci:case Of:return{byteLength:1,components:1};case ko:case Bf:case pi:return{byteLength:2,components:1};case ou:case au:return{byteLength:2,components:4};case Bi:case ru:case ti:return{byteLength:4,components:1};case zf:case kf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Yg(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function y_(s){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,f=u.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,u,h),l.onUploadCallback();let m;if(u instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=s.HALF_FLOAT;else if(u instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=s.SHORT;else if(u instanceof Uint32Array)m=s.UNSIGNED_INT;else if(u instanceof Int32Array)m=s.INT;else if(u instanceof Int8Array)m=s.BYTE;else if(u instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let h=c.array,f=c.updateRanges;if(s.bindBuffer(u,l),f.length===0)s.bufferSubData(u,0,h);else{f.sort(i);let p=0;for(let m=1;m<f.length;m++){let y=f[p],g=f[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++p,f[p]=g)}f.length=p+1;for(let m=0,y=f.length;m<y;m++){let g=f[m];s.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var S_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M_=`#ifdef USE_ALPHAHASH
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
#endif`,b_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E_=`#ifdef USE_AOMAP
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
#endif`,R_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C_=`#ifdef USE_BATCHING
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
#endif`,I_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,P_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,L_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,D_=`#ifdef USE_IRIDESCENCE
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
#endif`,U_=`#ifdef USE_BUMPMAP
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
#endif`,F_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,O_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,B_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,G_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,V_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,H_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,W_=`#define PI 3.141592653589793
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
} // validated`,q_=`vec3 transformedNormal = objectNormal;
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
#endif`,X_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,K_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Z_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J_="gl_FragColor = linearToOutputTexel( gl_FragColor );",$_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j_=`#ifdef USE_ENVMAP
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
#endif`,Q_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ey=`#ifdef USE_ENVMAP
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
#endif`,ty=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ny=`#ifdef USE_ENVMAP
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
#endif`,iy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ry=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,oy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ay=`#ifdef USE_GRADIENTMAP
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
}`,ly=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fy=`#ifdef USE_ANISOTROPY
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
#endif`,dy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,my=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xy=`PhysicalMaterial material;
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
#endif`,vy=`uniform sampler2D dfgLUT;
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
}`,_y=`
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
#endif`,yy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,My=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,by=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ty=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ay=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ey=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ry=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Iy=`#if defined( USE_POINTS_UV )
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
#endif`,Py=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ly=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ny=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Uy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fy=`#ifdef USE_MORPHTARGETS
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
#endif`,Oy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,By=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hy=`#ifdef USE_NORMALMAP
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
#endif`,Wy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ky=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$y=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rS=`float getShadowMask() {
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
}`,oS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,aS=`#ifdef USE_SKINNING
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
#endif`,lS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cS=`#ifdef USE_SKINNING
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
#endif`,uS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pS=`#ifdef USE_TRANSMISSION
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
#endif`,mS=`#ifdef USE_TRANSMISSION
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
#endif`,gS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_S=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,SS=`uniform sampler2D t2D;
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
}`,MS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bS=`uniform float backgroundBlurriness;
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
}`,wS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AS=`#include <common>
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
}`,ES=`#if DEPTH_PACKING == 3200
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
}`,RS=`#define DISTANCE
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
}`,CS=`#define DISTANCE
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
}`,IS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,PS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LS=`uniform float scale;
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
}`,NS=`uniform vec3 diffuse;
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
}`,DS=`#include <common>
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
}`,US=`uniform vec3 diffuse;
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
}`,FS=`#define LAMBERT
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
}`,OS=`#define LAMBERT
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
}`,BS=`#define MATCAP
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
}`,zS=`#define MATCAP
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
}`,kS=`#define NORMAL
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
}`,GS=`#define NORMAL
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
}`,VS=`#define PHONG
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
}`,HS=`#define PHONG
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
}`,WS=`#define STANDARD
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
}`,qS=`#define STANDARD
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
}`,XS=`#define TOON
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
}`,YS=`#define TOON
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
}`,KS=`uniform float size;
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
}`,ZS=`uniform vec3 diffuse;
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
}`,JS=`#include <common>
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
}`,$S=`uniform vec3 color;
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
}`,jS=`uniform float rotation;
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
}`,QS=`uniform vec3 diffuse;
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
}`,Rt={alphahash_fragment:S_,alphahash_pars_fragment:M_,alphamap_fragment:b_,alphamap_pars_fragment:w_,alphatest_fragment:T_,alphatest_pars_fragment:A_,aomap_fragment:E_,aomap_pars_fragment:R_,batching_pars_vertex:C_,batching_vertex:I_,begin_vertex:P_,beginnormal_vertex:L_,bsdfs:N_,iridescence_fragment:D_,bumpmap_pars_fragment:U_,clipping_planes_fragment:F_,clipping_planes_pars_fragment:O_,clipping_planes_pars_vertex:B_,clipping_planes_vertex:z_,color_fragment:k_,color_pars_fragment:G_,color_pars_vertex:V_,color_vertex:H_,common:W_,defaultnormal_vertex:q_,displacementmap_pars_vertex:X_,displacementmap_vertex:Y_,emissivemap_fragment:K_,emissivemap_pars_fragment:Z_,colorspace_fragment:J_,colorspace_pars_fragment:$_,envmap_fragment:j_,envmap_common_pars_fragment:Q_,envmap_pars_fragment:ey,envmap_pars_vertex:ty,envmap_physical_pars_fragment:fy,envmap_vertex:ny,fog_vertex:iy,fog_pars_vertex:sy,fog_fragment:ry,fog_pars_fragment:oy,gradientmap_pars_fragment:ay,lightmap_pars_fragment:ly,lights_lambert_fragment:cy,lights_lambert_pars_fragment:uy,lights_pars_begin:hy,lights_toon_fragment:dy,lights_toon_pars_fragment:py,lights_phong_fragment:my,lights_phong_pars_fragment:gy,lights_physical_fragment:xy,lights_physical_pars_fragment:vy,lights_fragment_begin:_y,lights_fragment_maps:yy,lights_fragment_end:Sy,lightprobes_pars_fragment:My,logdepthbuf_fragment:by,logdepthbuf_pars_fragment:wy,logdepthbuf_pars_vertex:Ty,logdepthbuf_vertex:Ay,map_fragment:Ey,map_pars_fragment:Ry,map_particle_fragment:Cy,map_particle_pars_fragment:Iy,metalnessmap_fragment:Py,metalnessmap_pars_fragment:Ly,morphinstance_vertex:Ny,morphcolor_vertex:Dy,morphnormal_vertex:Uy,morphtarget_pars_vertex:Fy,morphtarget_vertex:Oy,normal_fragment_begin:By,normal_fragment_maps:zy,normal_pars_fragment:ky,normal_pars_vertex:Gy,normal_vertex:Vy,normalmap_pars_fragment:Hy,clearcoat_normal_fragment_begin:Wy,clearcoat_normal_fragment_maps:qy,clearcoat_pars_fragment:Xy,iridescence_pars_fragment:Yy,opaque_fragment:Ky,packing:Zy,premultiplied_alpha_fragment:Jy,project_vertex:$y,dithering_fragment:jy,dithering_pars_fragment:Qy,roughnessmap_fragment:eS,roughnessmap_pars_fragment:tS,shadowmap_pars_fragment:nS,shadowmap_pars_vertex:iS,shadowmap_vertex:sS,shadowmask_pars_fragment:rS,skinbase_vertex:oS,skinning_pars_vertex:aS,skinning_vertex:lS,skinnormal_vertex:cS,specularmap_fragment:uS,specularmap_pars_fragment:hS,tonemapping_fragment:fS,tonemapping_pars_fragment:dS,transmission_fragment:pS,transmission_pars_fragment:mS,uv_pars_fragment:gS,uv_pars_vertex:xS,uv_vertex:vS,worldpos_vertex:_S,background_vert:yS,background_frag:SS,backgroundCube_vert:MS,backgroundCube_frag:bS,cube_vert:wS,cube_frag:TS,depth_vert:AS,depth_frag:ES,distance_vert:RS,distance_frag:CS,equirect_vert:IS,equirect_frag:PS,linedashed_vert:LS,linedashed_frag:NS,meshbasic_vert:DS,meshbasic_frag:US,meshlambert_vert:FS,meshlambert_frag:OS,meshmatcap_vert:BS,meshmatcap_frag:zS,meshnormal_vert:kS,meshnormal_frag:GS,meshphong_vert:VS,meshphong_frag:HS,meshphysical_vert:WS,meshphysical_frag:qS,meshtoon_vert:XS,meshtoon_frag:YS,points_vert:KS,points_frag:ZS,shadow_vert:JS,shadow_frag:$S,sprite_vert:jS,sprite_frag:QS},vl=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Oa(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ti(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:Nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ei,blending:Ps});r.uniforms.tEquirect.value=t;let o=new Mt(i,r),a=t.minFilter;return t.minFilter===Rn&&(t.minFilter=Zt),new Uo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Yu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Uo(1,10,null),this._boxMesh=new Mt(new Ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ls||e.mapping===nr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ag(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ag(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ku(s,e,t){return new vl(s,{minFilter:Rn,generateMipmaps:e,type:pi,colorSpace:$n,depthBuffer:t})}function Ho(s,e,t){return new ai({name:s,uniforms:e,vertexShader:Rt.cube_vert,fragmentShader:t,side:ei,blending:Ps,depthTest:!1,depthWrite:!1})}function Ag(s){return Ho(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Eg(s){return Ho(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var eM=256,Rg=256,tM=512,rd=class{constructor(e){this._cubeMapGenerator=new Yu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(ml(6/r),16),eM),a=Math.min(2*o,Rg),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ku(o,!1,!1),n.texture.minFilter=Zt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=nM());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Ls||e.mapping===nr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ml(i),Rg),tM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ku(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function nM(){return Ho("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ge={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},cs={basic:{uniforms:Kn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:Rt.meshbasic_vert,fragmentShader:Rt.meshbasic_frag},lambert:{uniforms:Kn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:Rt.meshlambert_vert,fragmentShader:Rt.meshlambert_frag},phong:{uniforms:Kn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphong_vert,fragmentShader:Rt.meshphong_frag},standard:{uniforms:Kn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag},toon:{uniforms:Kn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Rt.meshtoon_vert,fragmentShader:Rt.meshtoon_frag},matcap:{uniforms:Kn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:Rt.meshmatcap_vert,fragmentShader:Rt.meshmatcap_frag},points:{uniforms:Kn([Ge.points,Ge.fog]),vertexShader:Rt.points_vert,fragmentShader:Rt.points_frag},dashed:{uniforms:Kn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Rt.linedashed_vert,fragmentShader:Rt.linedashed_frag},depth:{uniforms:Kn([Ge.common,Ge.displacementmap]),vertexShader:Rt.depth_vert,fragmentShader:Rt.depth_frag},normal:{uniforms:Kn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:Rt.meshnormal_vert,fragmentShader:Rt.meshnormal_frag},sprite:{uniforms:Kn([Ge.sprite,Ge.fog]),vertexShader:Rt.sprite_vert,fragmentShader:Rt.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Rt.background_vert,fragmentShader:Rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:Rt.backgroundCube_vert,fragmentShader:Rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Rt.cube_vert,fragmentShader:Rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Rt.equirect_vert,fragmentShader:Rt.equirect_frag},distance:{uniforms:Kn([Ge.common,Ge.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Rt.distance_vert,fragmentShader:Rt.distance_frag},shadow:{uniforms:Kn([Ge.lights,Ge.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:Rt.shadow_vert,fragmentShader:Rt.shadow_frag}};cs.physical={uniforms:Kn([cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag};var qu={r:0,b:0,g:0},iM=new et,Kg=new xt;Kg.set(-1,0,0,0,1,0,0,0,1);function sM(s,e,t,n,i,r){let o=new Ce(0),a=i===!0?0:1,l,c,u=null,h=0,f=null,p=new WeakMap,m=null;function y(P){let A=P.isScene===!0?P.background:null;if(A&&A.isTexture){let x=A.mapping;(x===Ls||x===nr||x===rl||x===ol)&&P.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=g(P):A=e.get(A)}return A}function g(P){let A=P.background,x=p.get(P);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(P,x));let T=P.backgroundBlurriness;if(x.texture!==A||x.version!==A.pmremVersion||x.blurriness!==T){let Y=A.image;if(!(Y&&(A.isCubeTexture===!0?Y.length===6&&Y.includes(void 0)===!1:Y.height>0)))return null;m===null&&(m=new rd(s)),x.renderTarget=m.fromTexture(A,T,x.renderTarget),x.texture!==A&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),A.addEventListener("dispose",x.onTextureDispose),x.texture=A),x.version=A.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function v(P){let A=!1,x=y(P);x===null?C(o,a):x&&x.isColor&&(C(x,1),A=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function E(P,A){let x=y(A);x&&x.isCubeTexture?(c===void 0&&(c=new Mt(new Ti(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:Nr(cs.backgroundCube.uniforms),vertexShader:cs.backgroundCube.vertexShader,fragmentShader:cs.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,Y,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(iM.makeRotationFromEuler(A.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Kg),c.material.toneMapped=Lt.getTransfer(x.colorSpace)!==Kt,(u!==x||h!==x.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,f=s.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Mt(new jn(2,2),new ai({name:"BackgroundMaterial",uniforms:Nr(cs.background.uniforms),vertexShader:cs.background.vertexShader,fragmentShader:cs.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Lt.getTransfer(x.colorSpace)!==Kt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,f=s.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function C(P,A){P.getRGB(qu,Qf(s)),t.buffers.color.setClear(qu.r,qu.g,qu.b,A,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(P,A=1){o.set(P),a=A,C(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(P){a=P,C(o,a)},render:v,addToRenderList:E,dispose:w}}function rM(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(k,te,q,Z,X){let N=!1,O=h(k,Z,q,te);r!==O&&(r=O,c(r.object)),N=p(k,Z,q,X),N&&m(k,Z,q,X),X!==null&&e.update(X,s.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,w(k,te,q,Z),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return s.createVertexArray()}function c(k){return s.bindVertexArray(k)}function u(k){return s.deleteVertexArray(k)}function h(k,te,q,Z){let X=Z.wireframe===!0,N=n[te.id];N===void 0&&(N={},n[te.id]=N);let O=k.isInstancedMesh===!0?k.id:0,G=N[O];G===void 0&&(G={},N[O]=G);let z=G[q.id];z===void 0&&(z={},G[q.id]=z);let ie=z[X];return ie===void 0&&(ie=f(l()),z[X]=ie),ie}function f(k){let te=[],q=[],Z=[];for(let X=0;X<t;X++)te[X]=0,q[X]=0,Z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:te,enabledAttributes:q,attributeDivisors:Z,object:k,attributes:{},index:null}}function p(k,te,q,Z){let X=r.attributes,N=te.attributes,O=0,G=q.getAttributes();for(let z in G)if(G[z].location>=0){let re=X[z],he=N[z];if(he===void 0&&(z==="instanceMatrix"&&k.instanceMatrix&&(he=k.instanceMatrix),z==="instanceColor"&&k.instanceColor&&(he=k.instanceColor)),re===void 0||re.attribute!==he||he&&re.data!==he.data)return!0;O++}return r.attributesNum!==O||r.index!==Z}function m(k,te,q,Z){let X={},N=te.attributes,O=0,G=q.getAttributes();for(let z in G)if(G[z].location>=0){let re=N[z];re===void 0&&(z==="instanceMatrix"&&k.instanceMatrix&&(re=k.instanceMatrix),z==="instanceColor"&&k.instanceColor&&(re=k.instanceColor));let he={};he.attribute=re,re&&re.data&&(he.data=re.data),X[z]=he,O++}r.attributes=X,r.attributesNum=O,r.index=Z}function y(){let k=r.newAttributes;for(let te=0,q=k.length;te<q;te++)k[te]=0}function g(k){v(k,0)}function v(k,te){let q=r.newAttributes,Z=r.enabledAttributes,X=r.attributeDivisors;q[k]=1,Z[k]===0&&(s.enableVertexAttribArray(k),Z[k]=1),X[k]!==te&&(s.vertexAttribDivisor(k,te),X[k]=te)}function E(){let k=r.newAttributes,te=r.enabledAttributes;for(let q=0,Z=te.length;q<Z;q++)te[q]!==k[q]&&(s.disableVertexAttribArray(q),te[q]=0)}function C(k,te,q,Z,X,N,O){O===!0?s.vertexAttribIPointer(k,te,q,X,N):s.vertexAttribPointer(k,te,q,Z,X,N)}function w(k,te,q,Z){y();let X=Z.attributes,N=q.getAttributes(),O=te.defaultAttributeValues;for(let G in N){let z=N[G];if(z.location>=0){let ie=X[G];if(ie===void 0&&(G==="instanceMatrix"&&k.instanceMatrix&&(ie=k.instanceMatrix),G==="instanceColor"&&k.instanceColor&&(ie=k.instanceColor)),ie!==void 0){let re=ie.normalized,he=ie.itemSize,me=e.get(ie);if(me===void 0)continue;let K=me.buffer,oe=me.type,Se=me.bytesPerElement,Ae=oe===s.INT||oe===s.UNSIGNED_INT||ie.gpuType===ru;if(ie.isInterleavedBufferAttribute){let ve=ie.data,ze=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Ct=ie.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Ue=0;Ue<z.locationSize;Ue++)v(z.location+Ue,ve.meshPerAttribute);k.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ue=0;Ue<z.locationSize;Ue++)g(z.location+Ue);s.bindBuffer(s.ARRAY_BUFFER,K);for(let Ue=0;Ue<z.locationSize;Ue++)C(z.location+Ue,he/z.locationSize,oe,re,ze*Se,(Ct+he/z.locationSize*Ue)*Se,Ae)}else{if(ie.isInstancedBufferAttribute){for(let ve=0;ve<z.locationSize;ve++)v(z.location+ve,ie.meshPerAttribute);k.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ve=0;ve<z.locationSize;ve++)g(z.location+ve);s.bindBuffer(s.ARRAY_BUFFER,K);for(let ve=0;ve<z.locationSize;ve++)C(z.location+ve,he/z.locationSize,oe,re,he*Se,he/z.locationSize*ve*Se,Ae)}}else if(O!==void 0){let re=O[G];if(re!==void 0)switch(re.length){case 2:s.vertexAttrib2fv(z.location,re);break;case 3:s.vertexAttrib3fv(z.location,re);break;case 4:s.vertexAttrib4fv(z.location,re);break;default:s.vertexAttrib1fv(z.location,re)}}}}E()}function P(){Y();for(let k in n){let te=n[k];for(let q in te){let Z=te[q];for(let X in Z){let N=Z[X];for(let O in N)u(N[O].object),delete N[O];delete Z[X]}}delete n[k]}}function A(k){if(n[k.id]===void 0)return;let te=n[k.id];for(let q in te){let Z=te[q];for(let X in Z){let N=Z[X];for(let O in N)u(N[O].object),delete N[O];delete Z[X]}}delete n[k.id]}function x(k){for(let te in n){let q=n[te];for(let Z in q){let X=q[Z];if(X[k.id]===void 0)continue;let N=X[k.id];for(let O in N)u(N[O].object),delete N[O];delete X[k.id]}}}function T(k){for(let te in n){let q=n[te],Z=k.isInstancedMesh===!0?k.id:0,X=q[Z];if(X!==void 0){for(let N in X){let O=X[N];for(let G in O)u(O[G].object),delete O[G];delete X[N]}delete q[Z],Object.keys(q).length===0&&delete n[te]}}}function Y(){F(),o=!0,r!==i&&(r=i,c(r.object))}function F(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:Y,resetDefaultState:F,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:E}}function oM(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];t.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function aM(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==Ei&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let T=x===pi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ci&&x!==ti&&!T&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(nt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),C=s.getParameter(s.MAX_VARYING_VECTORS),w=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=s.getParameter(s.MAX_SAMPLES),A=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:E,maxVaryings:C,maxFragmentUniforms:w,maxSamples:P,samples:A}}function lM(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Ui,a=new xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||i;return i=f,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let m=h.clippingPlanes,y=h.clipIntersection,g=h.clipShadows,v=s.get(h);if(!i||m===null||m.length===0||r&&!g)r?u(null):c();else{let E=r?0:n,C=E*4,w=v.clippingState||null;l.value=w,w=u(m,f,C,p);for(let P=0;P!==C;++P)w[P]=t[P];v.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,p,m){let y=h!==null?h.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let v=p+y*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<v)&&(g=new Float32Array(v));for(let C=0,w=p;C!==y;++C,w+=4)o.copy(h[C]).applyMatrix4(E,a),o.normal.toArray(g,w),g[w+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var Cg=256,cM=3,uM=20,Zg=256,Jg=16,hM=3,fM=new D,dM=new Ce,Zu=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Yu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=fM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(dM));let g=new Uo(n,i,u);return g.position.copy(a),g.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=m,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cg,ml(e))}_fromTexture(e,t){e.mapping===Ls||e.mapping===nr?this._setSize(e.image.length===0?Cg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ku(e,!1,!1),n=Math.log2(e)-cM;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ku(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=pM(),this._integrationMaterial=mM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Jg);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-hM)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Zg*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=gM());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function pM(){return Ho("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zg}u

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
	`)}function mM(){return Ho("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jg}},`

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
	`)}function gM(){return Ho("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${uM}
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
	`)}function xM(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===rl||p===ol)if(e.has(f)){let m=e.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let y=new vl(m.height);return y.fromEquirectangularTexture(s,f),e.set(f,y),f.addEventListener("dispose",c),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,m=p===rl||p===ol,y=p===Ls||p===nr;if(m||y){let g=t.get(f),v=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==v)return n===null&&(n=new Zu(s)),g=m?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let E=f.image;return m&&E&&E.height>0||y&&E&&l(E)?(n===null&&(n=new Zu(s)),g=m?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function a(f,p){return p===rl?f.mapping=Ls:p===ol&&(f.mapping=nr),f}function l(f){let p=0,m=6;for(let y=0;y<m;y++)f[y]!==void 0&&p++;return p===m}function c(f){let p=f.target;p.removeEventListener("dispose",c);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function vM(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&wi("WebGLRenderer: "+n+" extension not supported."),i}}}function _M(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(m=>delete i[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete i[m.id],o.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return i[y.id]!==void 0||(y.addEventListener("dispose",a),i[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(m){let y=m.attributes;for(let g in y)e.update(y[g],s.ARRAY_BUFFER)}function h(m){let y=m.index,g=m.attributes.position,v=0;if(g===void 0)return;let E=y!==null?y.count:g.count-1,C=g.count>=65535?bo:Mo,w=new C(Math.ceil(E/3)*6,1),P=w.array;if(y!==null){let x=y.array;v=y.version;for(let T=0,Y=0;T<E;T+=3){let F=x[T+0],k=x[T+1],te=x[T+2];P[Y++]=F,P[Y++]=k,P[Y++]=k,P[Y++]=te,P[Y++]=te,P[Y++]=F}}else{v=g.version;for(let x=0,T=0;x<E;x+=3){let Y=x+0,F=x+1,k=x+2;P[T++]=Y,P[T++]=F,P[T++]=F,P[T++]=k,P[T++]=k,P[T++]=Y}}w.version=v;let A=r.get(m);A&&e.remove(A),r.set(m,w)}function f(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&h(m)}else h(m);return r.get(m)}function p(){for(let m in i){let y=i[m].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function yM(s,e,t){let n;function i(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){s.drawElements(n,f,r,h*o),t.update(f,n,1)}function c(h,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,h*o,p),t.update(f,n,p))}function u(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,p);let y=0;for(let g=0;g<p;g++)y+=f[g];t.update(y,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function SM(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:ct("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function MM(s,e,t){let n=new WeakMap,i=new pt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let Y=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",Y)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],C=0;p===!0&&(C=1),m===!0&&(C=2),y===!0&&(C=3);let w=a.attributes.position.count*C,P=1;w>e.maxTextureSize&&(P=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let A=new Float32Array(w*P*4*h),x=new Ia(A,w,P,h);x.type=ti,x.needsUpdate=!0;let T=C*4;for(let F=0;F<h;F++){let k=g[F],te=v[F],q=E[F],Z=w*P*4*F;for(let X=0;X<k.count;X++){let N=X*T;p===!0&&(i.fromBufferAttribute(k,X),A[Z+N+0]=i.x,A[Z+N+1]=i.y,A[Z+N+2]=i.z,A[Z+N+3]=0),m===!0&&(i.fromBufferAttribute(te,X),A[Z+N+4]=i.x,A[Z+N+5]=i.y,A[Z+N+6]=i.z,A[Z+N+7]=0),y===!0&&(i.fromBufferAttribute(q,X),A[Z+N+8]=i.x,A[Z+N+9]=i.y,A[Z+N+10]=i.z,A[Z+N+11]=q.itemSize===4?i.w:1)}}f={count:h,texture:x,size:new Te(w,P)},n.set(a,f),a.addEventListener("dispose",Y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function bM(s,e,t,n,i){let r=new WeakMap;function o(c){let u=i.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var wM={[Cf]:"LINEAR_TONE_MAPPING",[If]:"REINHARD_TONE_MAPPING",[Pf]:"CINEON_TONE_MAPPING",[Lf]:"ACES_FILMIC_TONE_MAPPING",[Df]:"AGX_TONE_MAPPING",[Uf]:"NEUTRAL_TONE_MAPPING",[Nf]:"CUSTOM_TONE_MAPPING"};function TM(s,e,t,n,i,r){let o=new En(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Dn;u.setAttribute("position",new _n([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new _n([0,2,0,0,2,0],2));let h=new Xc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Mt(u,h),p=new Ai(-1,1,1,-1,0,1),m=null,y=null,g=!1,v,E=null,C=[],w=!1,P=performance.now();this.setSize=function(A,x){o.setSize(A,x),a!==null&&a.setSize(A,x),l!==null&&l.setSize(A,x);for(let T=0;T<C.length;T++){let Y=C[T];Y.setSize&&Y.setSize(A,x)}},this.setEffects=function(A){C=A,w=C.length>0&&C[0].isRenderPass===!0;let x=o.width,T=o.height;C.length>0&&a===null&&(a=new En(x,T,{type:pi,depthBuffer:!1,stencilBuffer:!1}),l=new En(x,T,{type:pi,depthBuffer:!1,stencilBuffer:!1}));let Y=i===!0&&C.some(F=>F.needsDepthTexture===!0);Y!==(o.depthTexture!==null)&&(Y===!0&&c===null&&(c=new Ts(x,T),r===!0&&(c.format=as,c.type=Lr)),o.dispose(),o.depthTexture=Y?c:null,o.resolveDepthBuffer=Y,o.storeMultisampledDepthBuffer=Y);for(let F=0;F<C.length;F++){let k=C[F];k.setSize&&k.setSize(x,T),Y&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(A,x){if(g||A.toneMapping===os&&C.length===0)return!1;if(E=x,x!==null){let T=x.width,Y=x.height;(o.width!==T||o.height!==Y)&&this.setSize(T,Y)}return w===!1&&A.setRenderTarget(o),v=A.toneMapping,A.toneMapping=os,!0},this.hasRenderPass=function(){return w},this.end=function(A){A.toneMapping=v,g=!0;let x=performance.now(),T=(x-P)/1e3;P=x;let Y=o,F=a;for(let k=0;k<C.length;k++){let te=C[k];te.enabled!==!1&&(te.render(A,F,Y,T),te.needsSwap!==!1&&(Y=F,F=F===a?l:a))}if(m!==A.outputColorSpace||y!==A.toneMapping){m=A.outputColorSpace,y=A.toneMapping,h.defines={},Lt.getTransfer(m)===Kt&&(h.defines.SRGB_TRANSFER="");let k=wM[y];k&&(h.defines[k]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=Y.texture,A.setRenderTarget(E),A.render(f,p),E=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var $g=new ln,jg=new Ts(1,1),Qg=new Ba(1),e0=new Ia,t0=new Fc,n0=new Oa,Ig=[],Pg=[],Lg=new Float32Array(16),Ng=new Float32Array(9),Dg=new Float32Array(4);function Wo(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Ig[i];if(r===void 0&&(r=new Float32Array(i),Ig[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Fn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function On(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function $u(s,e){let t=Pg[e];t===void 0&&(t=new Int32Array(e),Pg[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function AM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function EM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;s.uniform2fv(this.addr,e),On(t,e)}}function RM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Fn(t,e))return;s.uniform3fv(this.addr,e),On(t,e)}}function CM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;s.uniform4fv(this.addr,e),On(t,e)}}function IM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Fn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),On(t,e)}else{if(Fn(t,n))return;Dg.set(n),s.uniformMatrix2fv(this.addr,!1,Dg),On(t,n)}}function PM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Fn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),On(t,e)}else{if(Fn(t,n))return;Ng.set(n),s.uniformMatrix3fv(this.addr,!1,Ng),On(t,n)}}function LM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Fn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),On(t,e)}else{if(Fn(t,n))return;Lg.set(n),s.uniformMatrix4fv(this.addr,!1,Lg),On(t,n)}}function NM(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function DM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;s.uniform2iv(this.addr,e),On(t,e)}}function UM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fn(t,e))return;s.uniform3iv(this.addr,e),On(t,e)}}function FM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;s.uniform4iv(this.addr,e),On(t,e)}}function OM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function BM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;s.uniform2uiv(this.addr,e),On(t,e)}}function zM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fn(t,e))return;s.uniform3uiv(this.addr,e),On(t,e)}}function kM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;s.uniform4uiv(this.addr,e),On(t,e)}}function ju(s){return s.version===0&&(s.compareFunction=Xf,s.needsUpdate=!0),s}function GM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=ju(jg):r=$g,t.setTexture2D(e||r,i)}function VM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||t0,i)}function HM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=ju(Qg):r=n0,t.setTextureCube(e||r,i)}function WM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||e0,i)}function qM(s){switch(s){case 5126:return AM;case 35664:return EM;case 35665:return RM;case 35666:return CM;case 35674:return IM;case 35675:return PM;case 35676:return LM;case 5124:case 35670:return NM;case 35667:case 35671:return DM;case 35668:case 35672:return UM;case 35669:case 35673:return FM;case 5125:return OM;case 36294:return BM;case 36295:return zM;case 36296:return kM;case 35678:case 36198:case 36298:case 36306:case 35682:return GM;case 35679:case 36299:case 36307:return VM;case 35680:case 36300:case 36308:case 36293:return HM;case 36289:case 36303:case 36311:case 36292:return WM}}function XM(s,e){s.uniform1fv(this.addr,e)}function YM(s,e){let t=Wo(e,this.size,2);s.uniform2fv(this.addr,t)}function KM(s,e){let t=Wo(e,this.size,3);s.uniform3fv(this.addr,t)}function ZM(s,e){let t=Wo(e,this.size,4);s.uniform4fv(this.addr,t)}function JM(s,e){let t=Wo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function $M(s,e){let t=Wo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function jM(s,e){let t=Wo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function QM(s,e){s.uniform1iv(this.addr,e)}function eb(s,e){s.uniform2iv(this.addr,e)}function tb(s,e){s.uniform3iv(this.addr,e)}function nb(s,e){s.uniform4iv(this.addr,e)}function ib(s,e){s.uniform1uiv(this.addr,e)}function sb(s,e){s.uniform2uiv(this.addr,e)}function rb(s,e){s.uniform3uiv(this.addr,e)}function ob(s,e){s.uniform4uiv(this.addr,e)}function ab(s,e,t){let n=this.cache,i=e.length,r=$u(t,i);Fn(n,r)||(s.uniform1iv(this.addr,r),On(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=ju(jg):o=$g;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function lb(s,e,t){let n=this.cache,i=e.length,r=$u(t,i);Fn(n,r)||(s.uniform1iv(this.addr,r),On(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||t0,r[o])}function cb(s,e,t){let n=this.cache,i=e.length,r=$u(t,i);Fn(n,r)||(s.uniform1iv(this.addr,r),On(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=ju(Qg):o=n0;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function ub(s,e,t){let n=this.cache,i=e.length,r=$u(t,i);Fn(n,r)||(s.uniform1iv(this.addr,r),On(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||e0,r[o])}function hb(s){switch(s){case 5126:return XM;case 35664:return YM;case 35665:return KM;case 35666:return ZM;case 35674:return JM;case 35675:return $M;case 35676:return jM;case 5124:case 35670:return QM;case 35667:case 35671:return eb;case 35668:case 35672:return tb;case 35669:case 35673:return nb;case 5125:return ib;case 36294:return sb;case 36295:return rb;case 36296:return ob;case 35678:case 36198:case 36298:case 36306:case 35682:return ab;case 35679:case 36299:case 36307:return lb;case 35680:case 36300:case 36308:case 36293:return cb;case 36289:case 36303:case 36311:case 36292:return ub}}var od=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qM(t.type)}},ad=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hb(t.type)}},ld=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},id=/(\w+)(\])?(\[|\.)?/g;function Ug(s,e){s.seq.push(e),s.map[e.id]=e}function fb(s,e,t){let n=s.name,i=n.length;for(id.lastIndex=0;;){let r=id.exec(n),o=id.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Ug(t,c===void 0?new od(a,s,e):new ad(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new ld(a),Ug(t,h)),t=h}}}var Vo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);fb(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Fg(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var db=37297,pb=0;function mb(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Og=new xt;function gb(s){Lt._getMatrix(Og,Lt.workingColorSpace,s);let e=`mat3( ${Og.elements.map(t=>t.toFixed(4))} )`;switch(Lt.getTransfer(s)){case Ra:return[e,"LinearTransferOETF"];case Kt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Bg(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+mb(s.getShaderSource(e),a)}else return r}function xb(s,e){let t=gb(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var vb={[Cf]:"Linear",[If]:"Reinhard",[Pf]:"Cineon",[Lf]:"ACESFilmic",[Df]:"AgX",[Uf]:"Neutral",[Nf]:"Custom"};function _b(s,e){let t=vb[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xu=new D;function yb(){Lt.getLuminanceCoefficients(Xu);let s=Xu.x.toFixed(4),e=Xu.y.toFixed(4),t=Xu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xl).join(`
`)}function Mb(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function bb(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function xl(s){return s!==""}function zg(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function kg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var wb=/^[ \t]*#include +<([\w\d./]+)>/gm;function cd(s){return s.replace(wb,Tb)}function Tb(s,e){let t=Rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return cd(t)}var Ab=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gg(s){return s.replace(Ab,Eb)}function Eb(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Vg(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var Rb={[sl]:"SHADOWMAP_TYPE_PCF",[Fo]:"SHADOWMAP_TYPE_VSM"};function Cb(s){return Rb[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ib={[nr]:"ENVMAP_MODE_REFRACTION"};function Pb(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Ib[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Lb={[Rf]:"ENVMAP_BLENDING_MULTIPLY",[ng]:"ENVMAP_BLENDING_MIX",[ig]:"ENVMAP_BLENDING_ADD"};function Nb(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Lb[s.combine]||"ENVMAP_BLENDING_NONE"}function Db(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Cb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Pb(t),h=Nb(t),f=Sb(t),p=Mb(r),m=i.createProgram(),y,g,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(xl).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(xl).join(`
`),g.length>0&&(g+=`
`)):(y=[Vg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xl).join(`
`),g=[Vg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==os?"#define TONE_MAPPING":"",t.toneMapping!==os?Rt.tonemapping_pars_fragment:"",t.toneMapping!==os?_b("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Rt.colorspace_pars_fragment,xb("linearToOutputTexel",t.outputColorSpace),yb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xl).join(`
`)),o=cd(o),o=zg(o,t),o=kg(o,t),a=cd(a),a=zg(a,t),a=kg(a,t),o=Gg(o),a=Gg(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===Kf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let E=v+y+o,C=v+g+a,w=Fg(i,i.VERTEX_SHADER,E),P=Fg(i,i.FRAGMENT_SHADER,C);i.attachShader(m,w),i.attachShader(m,P),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function A(F){if(s.debug.checkShaderErrors){let k=i.getProgramInfoLog(m)||"",te=i.getShaderInfoLog(w)||"",q=i.getShaderInfoLog(P)||"",Z=k.trim(),X=te.trim(),N=q.trim(),O=!0,G=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,w,P);else{let z=Bg(i,w,"vertex"),ie=Bg(i,P,"fragment");ct("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+Z+`
`+z+`
`+ie)}else Z!==""?nt("WebGLProgram: Program Info Log:",Z):(X===""||N==="")&&(G=!1);G&&(F.diagnostics={runnable:O,programLog:Z,vertexShader:{log:X,prefix:y},fragmentShader:{log:N,prefix:g}})}i.deleteShader(w),i.deleteShader(P),x=new Vo(i,m),T=bb(i,m)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let Y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Y===!1&&(Y=i.getProgramParameter(m,db)),Y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=pb++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=P,this}var Ub=0,ud=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new hd(e),t.set(e,n)),n}},hd=class{constructor(e){this.id=Ub++,this.code=e,this.usedTimes=0}};function Fb(s){return s===ir||s===fl||s===dl}function Ob(s,e,t,n,i,r){let o=new yo,a=new ud,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,T,Y,F,k,te){let q=F.fog,Z=k.geometry,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?F.environment:null,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=e.get(x.envMap||X,N),G=f[x.type],z=n.precision;x.precision!==null&&(z=n.getMaxPrecision(x.precision),z!==x.precision&&nt("WebGLProgram.getParameters:",x.precision,"not supported, using",z,"instead."));let ie=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,re=ie!==void 0?ie.length:0,he=0;Z.morphAttributes.position!==void 0&&(he=1),Z.morphAttributes.normal!==void 0&&(he=2),Z.morphAttributes.color!==void 0&&(he=3);let me,K,oe,Se;if(G){let Oe=cs[G];me=Oe.vertexShader,K=Oe.fragmentShader}else{me=x.vertexShader,K=x.fragmentShader;let Oe=a.getVertexShaderStage(x),Xe=a.getFragmentShaderStage(x);a.update(x,Oe,Xe),oe=Oe.id,Se=Xe.id}let Ae=s.getRenderTarget(),ve=s.state.buffers.depth.getReversed(),ze=k.isInstancedMesh===!0,Ct=k.isBatchedMesh===!0,Ue=!!x.map,We=!!x.matcap,yt=!!O,j=yt&&O.isPMREMTexture===!0,se=!!x.aoMap,xe=!!x.lightMap,pe=!!x.bumpMap&&x.wireframe===!1,ge=!!x.normalMap,$e=!!x.displacementMap,He=!!x.emissiveMap,ut=!!x.metalnessMap,ht=!!x.roughnessMap,zt=x.anisotropy>0,H=x.clearcoat>0,xn=x.diffuseRoughness>0,wt=x.dispersion>0,Ft=x.retroreflectivity>0,Re=x.iridescence>0,Dt=x.sheen>0,ot=x.transmission>0,dt=zt&&!!x.anisotropyMap,L=H&&!!x.clearcoatMap,M=H&&!!x.clearcoatNormalMap,W=H&&!!x.clearcoatRoughnessMap,be=xn&&!!x.diffuseRoughnessMap,de=Re&&!!x.iridescenceMap,_e=Re&&!!x.iridescenceThicknessMap,we=Dt&&!!x.sheenColorMap,fe=Dt&&!!x.sheenRoughnessMap,ce=!!x.specularMap,Ne=!!x.specularColorMap,qe=!!x.specularIntensityMap,B=ot&&!!x.transmissionMap,ae=ot&&!!x.thicknessMap,Me=!!x.gradientMap,Ee=!!x.alphaMap,Fe=x.alphaTest>0,Be=!!x.alphaHash,at=!!x.extensions,ye=os;x.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(ye=s.toneMapping);let vt=j?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,je={shaderID:G,shaderType:x.type,shaderName:x.name,vertexShader:me,fragmentShader:K,defines:x.defines,customVertexShaderID:oe,customFragmentShaderID:Se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:z,batching:Ct,batchingColor:Ct&&k._colorsTexture!==null,instancing:ze,instancingColor:ze&&k.instanceColor!==null,instancingMorph:ze&&k.morphTexture!==null,outputColorSpace:Ae===null?s.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:Lt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ue,matcap:We,envMap:yt,envMapMode:yt&&O.mapping,envMapPMREM:j,envMapMaxLod:j?vt.length-1:null,envMapSize:j?vt[0].width:null,aoMap:se,lightMap:xe,bumpMap:pe,normalMap:ge,displacementMap:$e,emissiveMap:He,normalMapObjectSpace:ge&&x.normalMapType===ag,normalMapTangentSpace:ge&&x.normalMapType===Vu,packedNormalMap:ge&&x.normalMapType===Vu&&Fb(x.normalMap.format),metalnessMap:ut,roughnessMap:ht,anisotropy:zt,anisotropyMap:dt,clearcoat:H,clearcoatMap:L,clearcoatNormalMap:M,clearcoatRoughnessMap:W,diffuseRoughness:xn,diffuseRoughnessMap:be,dispersion:wt,retroreflection:Ft,iridescence:Re,iridescenceMap:de,iridescenceThicknessMap:_e,sheen:Dt,sheenColorMap:we,sheenRoughnessMap:fe,specularMap:ce,specularColorMap:Ne,specularIntensityMap:qe,transmission:ot,transmissionMap:B,thicknessMap:ae,gradientMap:Me,opaque:x.transparent===!1&&x.blending===Oo&&x.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Fe,alphaHash:Be,combine:x.combine,mapUv:Ue&&p(x.map.channel),aoMapUv:se&&p(x.aoMap.channel),lightMapUv:xe&&p(x.lightMap.channel),bumpMapUv:pe&&p(x.bumpMap.channel),normalMapUv:ge&&p(x.normalMap.channel),displacementMapUv:$e&&p(x.displacementMap.channel),emissiveMapUv:He&&p(x.emissiveMap.channel),metalnessMapUv:ut&&p(x.metalnessMap.channel),roughnessMapUv:ht&&p(x.roughnessMap.channel),anisotropyMapUv:dt&&p(x.anisotropyMap.channel),clearcoatMapUv:L&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:de&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:fe&&p(x.sheenRoughnessMap.channel),specularMapUv:ce&&p(x.specularMap.channel),specularColorMapUv:Ne&&p(x.specularColorMap.channel),specularIntensityMapUv:qe&&p(x.specularIntensityMap.channel),transmissionMapUv:B&&p(x.transmissionMap.channel),thicknessMapUv:ae&&p(x.thicknessMap.channel),alphaMapUv:Ee&&p(x.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(ge||zt),vertexNormals:!!Z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Z.attributes.uv&&(Ue||Ee),fog:!!q,useFog:x.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||Z.attributes.normal===void 0&&ge===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ve,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:he,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:te.filter(Oe=>Oe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&Y.length>0,shadowMapType:s.shadowMap.type,toneMapping:ye,decodeVideoTexture:Ue&&x.map.isVideoTexture===!0&&Lt.getTransfer(x.map.colorSpace)===Kt,decodeVideoTextureEmissive:He&&x.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(x.emissiveMap.colorSpace)===Kt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===mn,flipSided:x.side===ei,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:at&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&x.extensions.multiDraw===!0||Ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function y(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let Y in x.defines)T.push(Y),T.push(x.defines[Y]);return x.isRawShaderMaterial===!1&&(g(T,x),v(T,x)),T.push(x.customProgramCacheKey),T.join()}function g(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function v(x,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function E(x){let T=f[x.type],Y;if(T){let F=cs[T];Y=bg.clone(F.uniforms)}else Y=x.uniforms;return Y}function C(x,T){let Y=u.get(T);return Y!==void 0?++Y.usedTimes:(Y=new Db(s,T,x,i),c.push(Y),u.set(T,Y)),Y}function w(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function P(x){a.remove(x)}function A(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:E,acquireProgram:C,releaseProgram:w,releaseShaderCache:P,programs:c,dispose:A}}function Bb(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function zb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Hg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Wg(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,m,y,g,v){let E=s[e];return E===void 0?(E={id:f.id,object:f,geometry:p,material:m,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:g,group:v},s[e]=E):(E.id=f.id,E.object=f,E.geometry=p,E.material=m,E.materialVariant=o(f),E.groupOrder=y,E.renderOrder=f.renderOrder,E.z=g,E.group=v),e++,E}function l(f,p,m,y,g,v,E){E.reversedDepth===!0&&(g=-g);let C=a(f,p,m,y,g,v);m.transmission>0?n.push(C):m.transparent===!0?i.push(C):t.push(C)}function c(f,p,m,y,g,v){let E=a(f,p,m,y,g,v);m.transmission>0?n.unshift(E):m.transparent===!0?i.unshift(E):t.unshift(E)}function u(f,p){t.length>1&&t.sort(f||zb),n.length>1&&n.sort(p||Hg),i.length>1&&i.sort(p||Hg)}function h(){for(let f=e,p=s.length;f<p;f++){let m=s[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:h,sort:u}}function kb(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Wg,s.set(n,[o])):i>=r.length?(o=new Wg,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Gb(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Ce};break;case"SpotLight":t={position:new D,direction:new D,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new D,halfWidth:new D,halfHeight:new D};break}return s[e.id]=t,t}}}function Vb(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Hb=0;function Wb(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function qb(s){let e=new Gb,t=Vb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new D,r=new et,o=new et;function a(c){let u=0,h=0,f=0,p=0,m=0,y=0,g=0,v=0,E=0,C=0,w=0,P=0,A=0,x=0,T=0,Y=0;c.sort(Wb);for(let k=0,te=c.length;k<te;k++){let q=c[k],Z=q.color,X=q.intensity,N=q.distance,O=null;if(q.shadow&&q.shadow.map&&(q.shadow.map.texture.format===ir?O=q.shadow.map.texture:O=q.shadow.map.depthTexture||q.shadow.map.texture),q.isAmbientLight)u+=Z.r*X,h+=Z.g*X,f+=Z.b*X;else if(q.isSunLight){let G=e.get(q);if(G.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){let z=q.shadow,ie=t.get(q);ie.shadowIntensity=z.intensity,ie.shadowBias=z.bias,ie.shadowNormalBias=z.normalBias,ie.shadowRadius=z.radius,ie.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[m]=ie,n.sunShadowMap[m]=O;let re=z.getViewportCount();for(let he=0;he<re;he++)n.sunShadowMatrix[y+he]=z.getMatrix(he),n.sunShadowCascade[y+he]=z._cascadeData[he];y+=re,m++}n.sun[p]=G,p++}else if(q.isDirectionalLight){let G=e.get(q);if(G.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){let z=q.shadow,ie=t.get(q);ie.shadowIntensity=z.intensity,ie.shadowBias=z.bias,ie.shadowNormalBias=z.normalBias,ie.shadowRadius=z.radius,ie.shadowMapSize=z.mapSize,n.directionalShadow[g]=ie,n.directionalShadowMap[g]=O,n.directionalShadowMatrix[g]=q.shadow.matrix,P++}n.directional[g]=G,g++}else if(q.isSpotLight){let G=e.get(q);G.position.setFromMatrixPosition(q.matrixWorld),G.color.copy(Z).multiplyScalar(X),G.distance=N,G.coneCos=Math.cos(q.angle),G.penumbraCos=Math.cos(q.angle*(1-q.penumbra)),G.decay=q.decay,n.spot[E]=G;let z=q.shadow;if(q.map&&(n.spotLightMap[T]=q.map,T++,z.updateMatrices(q),q.castShadow&&Y++),n.spotLightMatrix[E]=z.matrix,q.castShadow){let ie=t.get(q);ie.shadowIntensity=z.intensity,ie.shadowBias=z.bias,ie.shadowNormalBias=z.normalBias,ie.shadowRadius=z.radius,ie.shadowMapSize=z.mapSize,n.spotShadow[E]=ie,n.spotShadowMap[E]=O,x++}E++}else if(q.isRectAreaLight){let G=e.get(q);G.color.copy(Z).multiplyScalar(X),G.halfWidth.set(q.width*.5,0,0),G.halfHeight.set(0,q.height*.5,0),n.rectArea[C]=G,C++}else if(q.isPointLight){let G=e.get(q);if(G.color.copy(q.color).multiplyScalar(q.intensity),G.distance=q.distance,G.decay=q.decay,q.castShadow){let z=q.shadow,ie=t.get(q);ie.shadowIntensity=z.intensity,ie.shadowBias=z.bias,ie.shadowNormalBias=z.normalBias,ie.shadowRadius=z.radius,ie.shadowMapSize=z.mapSize,ie.shadowCameraNear=z.camera.near,ie.shadowCameraFar=z.camera.far,n.pointShadow[v]=ie,n.pointShadowMap[v]=O,n.pointShadowMatrix[v]=q.shadow.matrix,A++}n.point[v]=G,v++}else if(q.isHemisphereLight){let G=e.get(q);G.skyColor.copy(q.color).multiplyScalar(X),G.groundColor.copy(q.groundColor).multiplyScalar(X),n.hemi[w]=G,w++}}C>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let F=n.hash;(F.sunLength!==p||F.directionalLength!==g||F.pointLength!==v||F.spotLength!==E||F.rectAreaLength!==C||F.hemiLength!==w||F.numSunShadows!==m||F.numDirectionalShadows!==P||F.numPointShadows!==A||F.numSpotShadows!==x||F.numSpotMaps!==T)&&(n.sun.length=p,n.directional.length=g,n.spot.length=E,n.rectArea.length=C,n.point.length=v,n.hemi.length=w,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+T-Y,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=Y,F.sunLength=p,F.directionalLength=g,F.pointLength=v,F.spotLength=E,F.rectAreaLength=C,F.hemiLength=w,F.numSunShadows=m,F.numDirectionalShadows=P,F.numPointShadows=A,F.numSpotShadows=x,F.numSpotMaps=T,n.version=Hb++)}function l(c,u){let h=0,f=0,p=0,m=0,y=0,g=0,v=u.matrixWorldInverse;for(let E=0,C=c.length;E<C;E++){let w=c[E];if(w.isSunLight){let P=n.sun[h];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(v),h++}else if(w.isDirectionalLight){let P=n.directional[f];P.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(i),P.direction.transformDirection(v),f++}else if(w.isSpotLight){let P=n.spot[m];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(v),P.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(i),P.direction.transformDirection(v),m++}else if(w.isRectAreaLight){let P=n.rectArea[y];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(v),o.identity(),r.copy(w.matrixWorld),r.premultiply(v),o.extractRotation(r),P.halfWidth.set(w.width*.5,0,0),P.halfHeight.set(0,w.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),y++}else if(w.isPointLight){let P=n.point[p];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(v),p++}else if(w.isHemisphereLight){let P=n.hemi[g];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(v),g++}}}return{setup:a,setupView:l,state:n}}function qg(s){let e=new qb(s),t=[],n=[],i=[];function r(h){u.camera=h,t.length=0,n.length=0,i.length=0}function o(h){h.isLightProbeGrid?i.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),i.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Xb(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new qg(s),e.set(i,[a])):r>=o.length?(a=new qg(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Yb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kb=`uniform sampler2D shadow_pass;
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
}`,Zb=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Jb=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Xg=new et,gl=new D,sd=new D;function $b(s,e,t){let n=new Qs,i=new Te,r=new Te,o=new pt,a=new Yc,l=new Kc,c={},u=t.maxTextureSize,h={[rs]:ei,[ei]:rs,[mn]:mn},f=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:Yb,fragmentShader:Kb}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Dn;m.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Mt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sl;let v=this.type;this.render=function(A,x,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===km&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sl);let Y=s.getRenderTarget(),F=s.getActiveCubeFace(),k=s.getActiveMipmapLevel(),te=s.state;te.setBlending(Ps),te.buffers.depth.getReversed()===!0?te.buffers.color.setClear(0,0,0,0):te.buffers.color.setClear(1,1,1,1),te.buffers.depth.setTest(!0),te.setScissorTest(!1);let q=v!==this.type;q&&x.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(X=>X.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,X=A.length;Z<X;Z++){let N=A[Z],O=N.shadow;if(O===void 0){nt("WebGLShadowMap:",N,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let G=O.getFrameExtents();i.multiply(G),r.copy(O.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/G.x),i.x=r.x*G.x,O.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/G.y),i.y=r.y*G.y,O.mapSize.y=r.y));let z=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=z,O.map===null||q===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Fo){if(N.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new En(i.x,i.y,{format:ir,type:pi,minFilter:Zt,magFilter:Zt,generateMipmaps:!1}),O.map.texture.name=N.name+".shadowMap",O.map.depthTexture=new Ts(i.x,i.y,ti),O.map.depthTexture.name=N.name+".shadowMapDepth",O.map.depthTexture.format=es,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Qt,O.map.depthTexture.magFilter=Qt}else N.isPointLight?(O.map=new vl(i.x),O.map.depthTexture=new Ba(i.x,Bi)):(O.map=new En(i.x,i.y),O.map.depthTexture=new Ts(i.x,i.y,Bi)),O.map.depthTexture.name=N.name+".shadowMap",O.map.depthTexture.format=es,this.type===sl?(O.map.depthTexture.compareFunction=z?qf:Wf,O.map.depthTexture.minFilter=Zt,O.map.depthTexture.magFilter=Zt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Qt,O.map.depthTexture.magFilter=Qt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==i.x||O.map.height!==i.y)&&O.map.setSize(i.x,i.y);let ie=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();N.isPointLight!==!0&&O.updateMatrices(N,T);let re=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:T.layers;for(let he=0;he<ie;he++){let me=O.getCamera(he);if(N.isPointLight){let K=O.camera,oe=O.matrix,Se=N.distance||K.far;Se!==K.far&&(K.far=Se,K.updateProjectionMatrix()),gl.setFromMatrixPosition(N.matrixWorld),K.position.copy(gl),sd.copy(K.position),sd.add(Zb[he]),K.up.copy(Jb[he]),K.lookAt(sd),K.updateMatrixWorld(),oe.makeTranslation(-gl.x,-gl.y,-gl.z),Xg.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Xg,K.coordinateSystem,K.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,he),s.clear();else{he===0&&(s.setRenderTarget(O.map),s.clear());let K=O.getViewport(he);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),te.viewport(o)}n=O.getFrustum(he),w(x,T,me,N,re,this.type)}O.isPointLightShadow!==!0&&this.type===Fo&&E(O,T),O.needsUpdate=!1}v=this.type,g.needsUpdate=!1,s.setRenderTarget(Y,F,k)};function E(A,x){let T=e.update(y);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new En(i.x,i.y,{format:ir,type:pi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(x,null,T,f,y,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(x,null,T,p,y,null)}function C(A,x,T,Y){let F=null,k=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(k!==void 0)F=k;else if(F=T.isPointLight===!0?l:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let te=F.uuid,q=x.uuid,Z=c[te];Z===void 0&&(Z={},c[te]=Z);let X=Z[q];X===void 0&&(X=F.clone(),Z[q]=X,x.addEventListener("dispose",P)),F=X}if(F.visible=x.visible,F.wireframe=x.wireframe,Y===Fo?F.side=x.shadowSide!==null?x.shadowSide:x.side:F.side=x.shadowSide!==null?x.shadowSide:h[x.side],F.alphaMap=x.alphaMap,F.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,F.map=x.map,F.clipShadows=x.clipShadows,F.clippingPlanes=x.clippingPlanes,F.clipIntersection=x.clipIntersection,F.displacementMap=x.displacementMap,F.displacementScale=x.displacementScale,F.displacementBias=x.displacementBias,F.wireframeLinewidth=x.wireframeLinewidth,F.linewidth=x.linewidth,T.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let te=s.properties.get(F);te.light=T}return F}function w(A,x,T,Y,F,k){if(A.visible===!1)return;if(A.layers.test(F)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&k===Fo)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let Z=e.update(A),X=A.material;if(Array.isArray(X)){let N=Z.groups;for(let O=0,G=N.length;O<G;O++){let z=N[O],ie=X[z.materialIndex];if(ie&&ie.visible){let re=C(A,ie,Y,k);A.onBeforeShadow(s,A,x,T,Z,re,z),s.renderBufferDirect(T,null,Z,re,A,z),A.onAfterShadow(s,A,x,T,Z,re,z)}}}else if(X.visible){let N=C(A,X,Y,k);A.onBeforeShadow(s,A,x,T,Z,N,null),s.renderBufferDirect(T,null,Z,N,A,null),A.onAfterShadow(s,A,x,T,Z,N,null)}}let q=A.children;for(let Z=0,X=q.length;Z<X;Z++)w(q[Z],x,T,Y,F,k)}function P(A){A.target.removeEventListener("dispose",P);for(let T in c){let Y=c[T],F=A.target.uuid;F in Y&&(Y[F].dispose(),delete Y[F])}}}function jb(s,e){function t(){let B=!1,ae=new pt,Me=null,Ee=new pt(0,0,0,0);return{setMask:function(Fe){Me!==Fe&&!B&&(s.colorMask(Fe,Fe,Fe,Fe),Me=Fe)},setLocked:function(Fe){B=Fe},setClear:function(Fe,Be,at,ye,vt){vt===!0&&(Fe*=ye,Be*=ye,at*=ye),ae.set(Fe,Be,at,ye),Ee.equals(ae)===!1&&(s.clearColor(Fe,Be,at,ye),Ee.copy(ae))},reset:function(){B=!1,Me=null,Ee.set(-1,0,0,0)}}}function n(){let B=!1,ae=!1,Me=null,Ee=null,Fe=null;return{setReversed:function(Be){if(ae!==Be){let at=e.get("EXT_clip_control");Be?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT),ae=Be;let ye=Fe;Fe=null,this.setClear(ye)}},getReversed:function(){return ae},setTest:function(Be){Be?ve(s.DEPTH_TEST):ze(s.DEPTH_TEST)},setMask:function(Be){Me!==Be&&!B&&(s.depthMask(Be),Me=Be)},setFunc:function(Be){if(ae&&(Be=xg[Be]),Ee!==Be){switch(Be){case Ec:s.depthFunc(s.NEVER);break;case Rc:s.depthFunc(s.ALWAYS);break;case Cc:s.depthFunc(s.LESS);break;case po:s.depthFunc(s.LEQUAL);break;case Ic:s.depthFunc(s.EQUAL);break;case Pc:s.depthFunc(s.GEQUAL);break;case Lc:s.depthFunc(s.GREATER);break;case Nc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ee=Be}},setLocked:function(Be){B=Be},setClear:function(Be){Fe!==Be&&(Fe=Be,ae&&(Be=1-Be),s.clearDepth(Be))},reset:function(){B=!1,Me=null,Ee=null,Fe=null,ae=!1}}}function i(){let B=!1,ae=null,Me=null,Ee=null,Fe=null,Be=null,at=null,ye=null,vt=null;return{setTest:function(je){B||(je?ve(s.STENCIL_TEST):ze(s.STENCIL_TEST))},setMask:function(je){ae!==je&&!B&&(s.stencilMask(je),ae=je)},setFunc:function(je,Oe,Xe){(Me!==je||Ee!==Oe||Fe!==Xe)&&(s.stencilFunc(je,Oe,Xe),Me=je,Ee=Oe,Fe=Xe)},setOp:function(je,Oe,Xe){(Be!==je||at!==Oe||ye!==Xe)&&(s.stencilOp(je,Oe,Xe),Be=je,at=Oe,ye=Xe)},setLocked:function(je){B=je},setClear:function(je){vt!==je&&(s.clearStencil(je),vt=je)},reset:function(){B=!1,ae=null,Me=null,Ee=null,Fe=null,Be=null,at=null,ye=null,vt=null}}}let r=new t,o=new n,a=new i,l={},c=new WeakMap,u={},h={},f={},p=new WeakMap,m=[],y=null,g=!1,v=null,E=null,C=null,w=null,P=null,A=null,x=null,T=new Ce(0,0,0),Y=0,F=!1,k=null,te=null,q=null,Z=null,X=null,N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,G=0,z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(z)[1]),O=G>=1):z.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),O=G>=2);let ie=null,re={},he=s.getParameter(s.SCISSOR_BOX),me=s.getParameter(s.VIEWPORT),K=new pt().fromArray(he),oe=new pt().fromArray(me);function Se(B,ae,Me,Ee){let Fe=new Uint8Array(4),Be=s.createTexture();s.bindTexture(B,Be),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let at=0;at<Me;at++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(ae,0,s.RGBA,1,1,Ee,0,s.RGBA,s.UNSIGNED_BYTE,Fe):s.texImage2D(ae+at,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Fe);return Be}let Ae={};Ae[s.TEXTURE_2D]=Se(s.TEXTURE_2D,s.TEXTURE_2D,1),Ae[s.TEXTURE_CUBE_MAP]=Se(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[s.TEXTURE_2D_ARRAY]=Se(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ae[s.TEXTURE_3D]=Se(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(s.DEPTH_TEST),o.setFunc(po),ge(!1),$e(Mf),ve(s.CULL_FACE),xe(Ps);function ve(B){u[B]!==!0&&(s.enable(B),u[B]=!0)}function ze(B){u[B]!==!1&&(s.disable(B),u[B]=!1)}function Ct(B,ae){return B===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===ae&&f[s.READ_FRAMEBUFFER]===ae?!1:(s.bindFramebuffer(s.FRAMEBUFFER,ae),f[s.DRAW_FRAMEBUFFER]=ae,f[s.READ_FRAMEBUFFER]=ae,!0):f[B]===ae?!1:(s.bindFramebuffer(B,ae),f[B]=ae,!0)}function Ue(B){return B===s.FRAMEBUFFER&&(B=s.DRAW_FRAMEBUFFER),f[B]||null}function We(B,ae){let Me=m,Ee=!1;if(B){Me=p.get(ae),Me===void 0&&(Me=[],p.set(ae,Me));let Fe=B.textures;if(Me.length!==Fe.length||Me[0]!==s.COLOR_ATTACHMENT0){for(let Be=0,at=Fe.length;Be<at;Be++)Me[Be]=s.COLOR_ATTACHMENT0+Be;Me.length=Fe.length,Ee=!0}}else Me[0]!==s.BACK&&(Me[0]=s.BACK,Ee=!0);Ee&&s.drawBuffers(Me)}function yt(B){return y!==B?(s.useProgram(B),y=B,!0):!1}let j={[Pr]:s.FUNC_ADD,[Gm]:s.FUNC_SUBTRACT,[Vm]:s.FUNC_REVERSE_SUBTRACT};j[Hm]=s.MIN,j[Wm]=s.MAX;let se={[iu]:s.ZERO,[Oi]:s.ONE,[qm]:s.SRC_COLOR,[Af]:s.SRC_ALPHA,[$m]:s.SRC_ALPHA_SATURATE,[Zm]:s.DST_COLOR,[Ym]:s.DST_ALPHA,[Xm]:s.ONE_MINUS_SRC_COLOR,[Ef]:s.ONE_MINUS_SRC_ALPHA,[Jm]:s.ONE_MINUS_DST_COLOR,[Km]:s.ONE_MINUS_DST_ALPHA,[jm]:s.CONSTANT_COLOR,[Qm]:s.ONE_MINUS_CONSTANT_COLOR,[eg]:s.CONSTANT_ALPHA,[tg]:s.ONE_MINUS_CONSTANT_ALPHA};function xe(B,ae,Me,Ee,Fe,Be,at,ye,vt,je){if(B===Ps){g===!0&&(ze(s.BLEND),g=!1);return}if(g===!1&&(ve(s.BLEND),g=!0),B!==Bo){if(B!==v||je!==F){if((E!==Pr||P!==Pr)&&(s.blendEquation(s.FUNC_ADD),E=Pr,P=Pr),je)switch(B){case Oo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case bf:s.blendFunc(s.ONE,s.ONE);break;case wf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Tf:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ct("WebGLState: Invalid blending: ",B);break}else switch(B){case Oo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case bf:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case wf:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tf:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",B);break}C=null,w=null,A=null,x=null,T.set(0,0,0),Y=0,v=B,F=je}return}Fe=Fe||ae,Be=Be||Me,at=at||Ee,(ae!==E||Fe!==P)&&(s.blendEquationSeparate(j[ae],j[Fe]),E=ae,P=Fe),(Me!==C||Ee!==w||Be!==A||at!==x)&&(s.blendFuncSeparate(se[Me],se[Ee],se[Be],se[at]),C=Me,w=Ee,A=Be,x=at),(ye.equals(T)===!1||vt!==Y)&&(s.blendColor(ye.r,ye.g,ye.b,vt),T.copy(ye),Y=vt),v=B,F=!1}function pe(B,ae){B.side===mn?ze(s.CULL_FACE):ve(s.CULL_FACE);let Me=B.side===ei;ae&&(Me=!Me),ge(Me),B.blending===Oo&&B.transparent===!1?xe(Ps):xe(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ee=B.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ut(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ve(s.SAMPLE_ALPHA_TO_COVERAGE):ze(s.SAMPLE_ALPHA_TO_COVERAGE)}function ge(B){k!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),k=B)}function $e(B){B!==Bm?(ve(s.CULL_FACE),B!==te&&(B===Mf?s.cullFace(s.BACK):B===zm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ze(s.CULL_FACE),te=B}function He(B){B!==q&&(O&&s.lineWidth(B),q=B)}function ut(B,ae,Me){B?(ve(s.POLYGON_OFFSET_FILL),(Z!==ae||X!==Me)&&(Z=ae,X=Me,o.getReversed()&&(ae=-ae,Me=-Me),s.polygonOffset(ae,Me))):ze(s.POLYGON_OFFSET_FILL)}function ht(B){B?ve(s.SCISSOR_TEST):ze(s.SCISSOR_TEST)}function zt(B){B===void 0&&(B=s.TEXTURE0+N-1),ie!==B&&(s.activeTexture(B),ie=B)}function H(B,ae,Me){Me===void 0&&(ie===null?Me=s.TEXTURE0+N-1:Me=ie);let Ee=re[Me];Ee===void 0&&(Ee={type:void 0,texture:void 0},re[Me]=Ee),(Ee.type!==B||Ee.texture!==ae)&&(ie!==Me&&(s.activeTexture(Me),ie=Me),s.bindTexture(B,ae||Ae[B]),Ee.type=B,Ee.texture=ae)}function xn(){let B=re[ie];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function wt(){try{s.compressedTexImage2D(...arguments)}catch(B){ct("WebGLState:",B)}}function Ft(){try{s.compressedTexImage3D(...arguments)}catch(B){ct("WebGLState:",B)}}function Re(){try{s.texSubImage2D(...arguments)}catch(B){ct("WebGLState:",B)}}function Dt(){try{s.texSubImage3D(...arguments)}catch(B){ct("WebGLState:",B)}}function ot(){try{s.compressedTexSubImage2D(...arguments)}catch(B){ct("WebGLState:",B)}}function dt(){try{s.compressedTexSubImage3D(...arguments)}catch(B){ct("WebGLState:",B)}}function L(){try{s.texStorage2D(...arguments)}catch(B){ct("WebGLState:",B)}}function M(){try{s.texStorage3D(...arguments)}catch(B){ct("WebGLState:",B)}}function W(){try{s.texImage2D(...arguments)}catch(B){ct("WebGLState:",B)}}function be(){try{s.texImage3D(...arguments)}catch(B){ct("WebGLState:",B)}}function de(B){return h[B]!==void 0?h[B]:s.getParameter(B)}function _e(B,ae){h[B]!==ae&&(s.pixelStorei(B,ae),h[B]=ae)}function we(B){K.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),K.copy(B))}function fe(B){oe.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),oe.copy(B))}function ce(B,ae){let Me=c.get(ae);Me===void 0&&(Me=new WeakMap,c.set(ae,Me));let Ee=Me.get(B);Ee===void 0&&(Ee=s.getUniformBlockIndex(ae,B.name),s.uniformBlockBinding(ae,Ee,Ee),Me.set(B,Ee))}function Ne(B,ae,Me){let Fe=c.get(ae).get(B);l[Fe]!==Me&&(s.bindBufferBase(s.UNIFORM_BUFFER,Fe,Me),l[Fe]=Me)}function qe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},h={},ie=null,re={},f={},l={},p=new WeakMap,m=[],y=null,g=!1,v=null,E=null,C=null,w=null,P=null,A=null,x=null,T=new Ce(0,0,0),Y=0,F=!1,k=null,te=null,q=null,Z=null,X=null,K.set(0,0,s.canvas.width,s.canvas.height),oe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ve,disable:ze,bindFramebuffer:Ct,getBoundFramebuffer:Ue,drawBuffers:We,useProgram:yt,setBlending:xe,setMaterial:pe,setFlipSided:ge,setCullFace:$e,setLineWidth:He,setPolygonOffset:ut,setScissorTest:ht,activeTexture:zt,bindTexture:H,unbindTexture:xn,compressedTexImage2D:wt,compressedTexImage3D:Ft,texImage2D:W,texImage3D:be,pixelStorei:_e,getParameter:de,updateUBOMapping:ce,uniformBlockBinding:Ne,texStorage2D:L,texStorage3D:M,texSubImage2D:Re,texSubImage3D:Dt,compressedTexSubImage2D:ot,compressedTexSubImage3D:dt,scissor:we,viewport:fe,reset:qe}}function Qb(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,u=new WeakMap,h=new Set,f,p=new WeakMap,m=new Set,y=new FinalizationRegistry(L=>m.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(L,M){return g?new OffscreenCanvas(L,M):xo("canvas")}function E(L,M,W){let be=1,de=dt(L);if((de.width>W||de.height>W)&&(be=W/Math.max(de.width,de.height)),be<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let _e=Math.floor(be*de.width),we=Math.floor(be*de.height);f===void 0&&(f=v(_e,we));let fe=M?v(_e,we):f;return fe.width=_e,fe.height=we,fe.getContext("2d").drawImage(L,0,0,_e,we),nt("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+_e+"x"+we+")."),fe}else return"data"in L&&nt("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),L;return L}function C(L){return L.type===ti&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function w(L){s.generateMipmap(L)}function P(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function A(L,M,W,be,de,_e=!1){if(L!==null){if(s[L]!==void 0)return s[L];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let we;be&&(we=e.get("EXT_texture_norm16"),we||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=M;if(M===s.RED&&(W===s.FLOAT&&(fe=s.R32F),W===s.HALF_FLOAT&&(fe=s.R16F),W===s.UNSIGNED_BYTE&&(fe=s.R8),W===s.UNSIGNED_SHORT&&we&&(fe=we.R16_EXT),W===s.SHORT&&we&&(fe=we.R16_SNORM_EXT)),M===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(fe=s.R8UI),W===s.UNSIGNED_SHORT&&(fe=s.R16UI),W===s.UNSIGNED_INT&&(fe=s.R32UI),W===s.BYTE&&(fe=s.R8I),W===s.SHORT&&(fe=s.R16I),W===s.INT&&(fe=s.R32I)),M===s.RG&&(W===s.FLOAT&&(fe=s.RG32F),W===s.HALF_FLOAT&&(fe=s.RG16F),W===s.UNSIGNED_BYTE&&(fe=s.RG8),W===s.UNSIGNED_SHORT&&we&&(fe=we.RG16_EXT),W===s.SHORT&&we&&(fe=we.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(fe=s.RG8UI),W===s.UNSIGNED_SHORT&&(fe=s.RG16UI),W===s.UNSIGNED_INT&&(fe=s.RG32UI),W===s.BYTE&&(fe=s.RG8I),W===s.SHORT&&(fe=s.RG16I),W===s.INT&&(fe=s.RG32I)),M===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(fe=s.RGB8UI),W===s.UNSIGNED_SHORT&&(fe=s.RGB16UI),W===s.UNSIGNED_INT&&(fe=s.RGB32UI),W===s.BYTE&&(fe=s.RGB8I),W===s.SHORT&&(fe=s.RGB16I),W===s.INT&&(fe=s.RGB32I)),M===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(fe=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(fe=s.RGBA16UI),W===s.UNSIGNED_INT&&(fe=s.RGBA32UI),W===s.BYTE&&(fe=s.RGBA8I),W===s.SHORT&&(fe=s.RGBA16I),W===s.INT&&(fe=s.RGBA32I)),M===s.RGB&&(W===s.UNSIGNED_SHORT&&we&&(fe=we.RGB16_EXT),W===s.SHORT&&we&&(fe=we.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(fe=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(fe=s.R11F_G11F_B10F)),M===s.RGBA){let ce=_e?Ra:Lt.getTransfer(de);W===s.FLOAT&&(fe=s.RGBA32F),W===s.HALF_FLOAT&&(fe=s.RGBA16F),W===s.UNSIGNED_BYTE&&(fe=ce===Kt?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&we&&(fe=we.RGBA16_EXT),W===s.SHORT&&we&&(fe=we.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(fe=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(fe=s.RGB5_A1)}return(fe===s.R16F||fe===s.R32F||fe===s.RG16F||fe===s.RG32F||fe===s.RGBA16F||fe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function x(L,M){let W;return L?M===null||M===Bi||M===Lr?W=s.DEPTH24_STENCIL8:M===ti?W=s.DEPTH32F_STENCIL8:M===ko&&(W=s.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Bi||M===Lr?W=s.DEPTH_COMPONENT24:M===ti?W=s.DEPTH_COMPONENT32F:M===ko&&(W=s.DEPTH_COMPONENT16),W}function T(L,M){return C(L)===!0||L.isFramebufferTexture&&L.minFilter!==Qt&&L.minFilter!==Zt?Math.log2(Math.max(M.width,M.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?M.mipmaps.length:1}function Y(L){let M=new WeakRef(L);n.get(L).__ref=M,m.add(M),y.register(L,M,M)}function F(L){let M=n.get(L).__ref;M!==void 0&&(m.delete(M),y.unregister(M))}function k(L){q(L.target)}function te(L){Z(L.target)}function q(L){L.removeEventListener("dispose",k),F(L),N(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&h.delete(L)}function Z(L){L.removeEventListener("dispose",te),F(L),G(L)}function X(){for(let L of m){let M=L.deref();M!==void 0&&(M.isRenderTarget===!0?Z(M):q(M))}m.clear(),h.clear()}function N(L){let M=n.get(L);if(M.__webglInit===void 0)return;let W=L.source,be=p.get(W);if(be){let de=be[M.__cacheKey];de.usedTimes--,de.usedTimes===0&&O(L),Object.keys(be).length===0&&p.delete(W)}n.remove(L)}function O(L){let M=n.get(L);s.deleteTexture(M.__webglTexture);let W=L.source,be=p.get(W);delete be[M.__cacheKey],o.memory.textures--}function G(L){let M=n.get(L);M.__depthDisposeCallback&&M.__depthDisposeCallback();let W=L.depthTexture;if(W&&W.renderTarget===L&&q(W),L.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(M.__webglFramebuffer[de]))for(let _e=0;_e<M.__webglFramebuffer[de].length;_e++)s.deleteFramebuffer(M.__webglFramebuffer[de][_e]);else s.deleteFramebuffer(M.__webglFramebuffer[de]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[de])}else{if(Array.isArray(M.__webglFramebuffer))for(let de=0;de<M.__webglFramebuffer.length;de++)s.deleteFramebuffer(M.__webglFramebuffer[de]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let de=0;de<M.__webglColorRenderbuffer.length;de++)M.__webglColorRenderbuffer[de]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[de]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let be=L.textures;for(let de=0,_e=be.length;de<_e;de++){let we=n.get(be[de]);we.__webglTexture&&(s.deleteTexture(we.__webglTexture),o.memory.textures--),n.remove(be[de])}n.remove(L)}let z=0;function ie(){z=0}function re(){return z}function he(L){z=L}function me(){let L=z;return L>=i.maxTextures&&nt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),z+=1,L}function K(L){let M=[];return M.push(L.wrapS),M.push(L.wrapT),M.push(L.wrapR||0),M.push(L.magFilter),M.push(L.minFilter),M.push(L.anisotropy),M.push(L.internalFormat),M.push(L.format),M.push(L.type),M.push(L.generateMipmaps),M.push(L.mipmapsAutoUpdate),M.push(L.premultiplyAlpha),M.push(L.flipY),M.push(L.unpackAlignment),M.push(L.colorSpace),M.join()}function oe(L,M){let W=n.get(L);if(L.isVideoTexture&&Dt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&W.__version!==L.version){let be=L.image;if(be===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(be.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(W,L,M);return}}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+M)}function Se(L,M){let W=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){xe(W,L,M);return}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+M)}function Ae(L,M){let W=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){xe(W,L,M);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+M)}function ve(L,M){let W=n.get(L);if(L.version>0&&W.__version!==L.version){pe(W,L,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+M)}let ze={[Qi]:s.REPEAT,[Mi]:s.CLAMP_TO_EDGE,[mo]:s.MIRRORED_REPEAT},Ct={[Qt]:s.NEAREST,[zo]:s.NEAREST_MIPMAP_NEAREST,[al]:s.NEAREST_MIPMAP_LINEAR,[Zt]:s.LINEAR,[su]:s.LINEAR_MIPMAP_NEAREST,[Rn]:s.LINEAR_MIPMAP_LINEAR},Ue={[cg]:s.NEVER,[Xf]:s.ALWAYS,[ug]:s.LESS,[Wf]:s.LEQUAL,[hg]:s.EQUAL,[qf]:s.GEQUAL,[fg]:s.GREATER,[dg]:s.NOTEQUAL};function We(L,M){let W=M.magFilter,be=M.minFilter;if(M.type===ti&&M.format!==es&&M.format!==as&&e.has("OES_texture_float_linear")===!1&&((W!==Qt||be!==Qt&&be!==zo)&&wi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Qt,be=be!==Qt&&be!==Zt&&M.mipmaps.length>0?zo:Qt),s.texParameteri(L,s.TEXTURE_WRAP_S,ze[M.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,ze[M.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,ze[M.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,Ct[W]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,Ct[be]),M.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,Ue[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Qt||M.minFilter!==al&&M.minFilter!==Rn||M.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let de=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function yt(L,M){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,M.addEventListener("dispose",k),Y(M));let be=M.source,de=p.get(be);de===void 0&&(de={},p.set(be,de));let _e=K(M);if(_e!==L.__cacheKey){de[_e]===void 0&&(de[_e]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,W=!0),de[_e].usedTimes++;let we=de[L.__cacheKey];we!==void 0&&(de[L.__cacheKey].usedTimes--,we.usedTimes===0&&O(M)),L.__cacheKey=_e,L.__webglTexture=de[_e].texture}return W}function j(L,M,W){return Math.floor(Math.floor(L/W)/M)}function se(L,M,W,be){let _e=L.updateRanges;if(_e.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,W,be,M.data);else{_e.sort((qe,B)=>qe.start-B.start);let we=0;for(let qe=1;qe<_e.length;qe++){let B=_e[we],ae=_e[qe],Me=B.start+B.count,Ee=j(ae.start,M.width,4),Fe=j(B.start,M.width,4);ae.start<=Me+1&&Ee===Fe&&j(ae.start+ae.count-1,M.width,4)===Ee?B.count=Math.max(B.count,ae.start+ae.count-B.start):(++we,_e[we]=ae)}_e.length=we+1;let fe=t.getParameter(s.UNPACK_ROW_LENGTH),ce=t.getParameter(s.UNPACK_SKIP_PIXELS),Ne=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let qe=0,B=_e.length;qe<B;qe++){let ae=_e[qe],Me=Math.floor(ae.start/4),Ee=Math.ceil(ae.count/4),Fe=Me%M.width,Be=Math.floor(Me/M.width),at=Ee,ye=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Fe),t.pixelStorei(s.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(s.TEXTURE_2D,0,Fe,Be,at,ye,W,be,M.data)}L.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,fe),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ne)}}function xe(L,M,W){let be=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(be=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(be=s.TEXTURE_3D);let de=yt(L,M),_e=M.source;t.bindTexture(be,L.__webglTexture,s.TEXTURE0+W);let we=n.get(_e);if(_e.version!==we.__version||de===!0){if(t.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ye=Lt.getPrimaries(Lt.workingColorSpace),vt=M.colorSpace===Un?null:Lt.getPrimaries(M.colorSpace),je=M.colorSpace===Un||ye===vt?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let ce=E(M.image,!1,i.maxTextureSize);ce=ot(M,ce);let Ne=r.convert(M.format,M.colorSpace),qe=r.convert(M.type),B=A(M.internalFormat,Ne,qe,M.normalized,M.colorSpace,M.isVideoTexture);We(be,M);let ae,Me=M.mipmaps,Ee=M.isVideoTexture!==!0,Fe=we.__version===void 0||de===!0,Be=_e.dataReady,at=T(M,ce);if(M.isDepthTexture)B=x(M.format===as,M.type),Fe&&(Ee?t.texStorage2D(s.TEXTURE_2D,1,B,ce.width,ce.height):t.texImage2D(s.TEXTURE_2D,0,B,ce.width,ce.height,0,Ne,qe,null));else if(M.isDataTexture)if(Me.length>0){Ee&&Fe&&t.texStorage2D(s.TEXTURE_2D,at,B,Me[0].width,Me[0].height);for(let ye=0,vt=Me.length;ye<vt;ye++)ae=Me[ye],Ee?Be&&t.texSubImage2D(s.TEXTURE_2D,ye,0,0,ae.width,ae.height,Ne,qe,ae.data):t.texImage2D(s.TEXTURE_2D,ye,B,ae.width,ae.height,0,Ne,qe,ae.data);M.generateMipmaps=!1}else Ee?(Fe&&t.texStorage2D(s.TEXTURE_2D,at,B,ce.width,ce.height),Be&&se(M,ce,Ne,qe)):t.texImage2D(s.TEXTURE_2D,0,B,ce.width,ce.height,0,Ne,qe,ce.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ee&&Fe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,at,B,Me[0].width,Me[0].height,ce.depth);for(let ye=0,vt=Me.length;ye<vt;ye++)if(ae=Me[ye],M.format!==Ei)if(Ne!==null)if(Ee){if(Be)if(M.layerUpdates.size>0){let je=nd(ae.width,ae.height,M.format,M.type);for(let Oe of M.layerUpdates){let Xe=ae.data.subarray(Oe*je/ae.data.BYTES_PER_ELEMENT,(Oe+1)*je/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,Oe,ae.width,ae.height,1,Ne,Xe)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,0,ae.width,ae.height,ce.depth,Ne,ae.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ye,B,ae.width,ae.height,ce.depth,0,ae.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?Be&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,0,ae.width,ae.height,ce.depth,Ne,qe,ae.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ye,B,ae.width,ae.height,ce.depth,0,Ne,qe,ae.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Ee&&Fe&&t.texStorage2D(s.TEXTURE_2D,at,B,Me[0].width,Me[0].height);for(let ye=0,vt=Me.length;ye<vt;ye++)ae=Me[ye],M.format!==Ei?Ne!==null?Ee?Be&&t.compressedTexSubImage2D(s.TEXTURE_2D,ye,0,0,ae.width,ae.height,Ne,ae.data):t.compressedTexImage2D(s.TEXTURE_2D,ye,B,ae.width,ae.height,0,ae.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?Be&&t.texSubImage2D(s.TEXTURE_2D,ye,0,0,ae.width,ae.height,Ne,qe,ae.data):t.texImage2D(s.TEXTURE_2D,ye,B,ae.width,ae.height,0,Ne,qe,ae.data)}else if(M.isDataArrayTexture)if(Ee){if(Fe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,at,B,ce.width,ce.height,ce.depth),Be)if(M.layerUpdates.size>0){let ye=nd(ce.width,ce.height,M.format,M.type);for(let vt of M.layerUpdates){let je=ce.data.subarray(vt*ye/ce.data.BYTES_PER_ELEMENT,(vt+1)*ye/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,vt,ce.width,ce.height,1,Ne,qe,je)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Ne,qe,ce.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,B,ce.width,ce.height,ce.depth,0,Ne,qe,ce.data);else if(M.isData3DTexture)Ee?(Fe&&t.texStorage3D(s.TEXTURE_3D,at,B,ce.width,ce.height,ce.depth),Be&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Ne,qe,ce.data)):t.texImage3D(s.TEXTURE_3D,0,B,ce.width,ce.height,ce.depth,0,Ne,qe,ce.data);else if(M.isFramebufferTexture){if(Fe)if(Ee)t.texStorage2D(s.TEXTURE_2D,at,B,ce.width,ce.height);else{let ye=ce.width,vt=ce.height;for(let je=0;je<at;je++)t.texImage2D(s.TEXTURE_2D,je,B,ye,vt,0,Ne,qe,null),ye>>=1,vt>>=1}}else if(M.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ye=s.canvas;if(ye.getAttribute("content")!=="drawable"&&ye.setAttribute("content","drawable"),ce.hasAttribute("drawable")||ce.setAttribute("drawable",""),ce.parentNode!==ye){ye.appendChild(ce),h.add(M),ye.onpaint=Xe=>{let en=Xe.changedElements;for(let Hn of h)en.includes(Hn.image)&&(Hn.needsUpdate=!0)},ye.requestPaint();return}let vt;try{vt=ye.getElementImageDefaultSize(ce)}catch(Xe){if(Xe.name!=="InvalidStateError")throw Xe;ye.requestPaint();return}let je=Math.ceil(vt.width),Oe=Math.ceil(vt.height);if(je===0||Oe===0)return;(Fe||L.__width!==je||L.__height!==Oe)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,je,Oe,0,s.RGBA,s.UNSIGNED_BYTE,null),L.__width=je,L.__height=Oe),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,ce,{width:je,height:Oe}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Me.length>0){if(Ee&&Fe){let ye=dt(Me[0]);t.texStorage2D(s.TEXTURE_2D,at,B,ye.width,ye.height)}for(let ye=0,vt=Me.length;ye<vt;ye++)ae=Me[ye],Ee?Be&&t.texSubImage2D(s.TEXTURE_2D,ye,0,0,Ne,qe,ae):t.texImage2D(s.TEXTURE_2D,ye,B,Ne,qe,ae);M.generateMipmaps=!1}else if(Ee){if(Fe){let ye=dt(ce);t.texStorage2D(s.TEXTURE_2D,at,B,ye.width,ye.height)}Be&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ne,qe,ce)}else t.texImage2D(s.TEXTURE_2D,0,B,Ne,qe,ce);C(M)&&M.mipmapsAutoUpdate===!0&&w(be),we.__version=_e.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function pe(L,M,W){if(M.image.length!==6)return;let be=yt(L,M),de=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+W);let _e=n.get(de);if(de.version!==_e.__version||be===!0){t.activeTexture(s.TEXTURE0+W);let we=Lt.getPrimaries(Lt.workingColorSpace),fe=M.colorSpace===Un?null:Lt.getPrimaries(M.colorSpace),ce=M.colorSpace===Un||we===fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let Ne=M.isCompressedTexture||M.image[0].isCompressedTexture,qe=M.image[0]&&M.image[0].isDataTexture,B=[];for(let Oe=0;Oe<6;Oe++)!Ne&&!qe?B[Oe]=E(M.image[Oe],!0,i.maxCubemapSize):B[Oe]=qe?M.image[Oe].image:M.image[Oe],B[Oe]=ot(M,B[Oe]);let ae=B[0],Me=r.convert(M.format,M.colorSpace),Ee=r.convert(M.type),Fe=A(M.internalFormat,Me,Ee,M.normalized,M.colorSpace),Be=M.isVideoTexture!==!0,at=_e.__version===void 0||be===!0,ye=de.dataReady,vt=T(M,ae);We(s.TEXTURE_CUBE_MAP,M);let je;if(M.isDepthTexture){if(Fe=x(M.format===as,M.type),at)if(Be)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Fe,ae.width,ae.height);else for(let Oe=0;Oe<6;Oe++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Fe,ae.width,ae.height,0,Me,Ee,null)}else if(Ne){Be&&at&&t.texStorage2D(s.TEXTURE_CUBE_MAP,vt,Fe,ae.width,ae.height);for(let Oe=0;Oe<6;Oe++){je=B[Oe].mipmaps;for(let Xe=0;Xe<je.length;Xe++){let en=je[Xe];M.format!==Ei?Me!==null?Be?ye&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Xe,0,0,en.width,en.height,Me,en.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Xe,Fe,en.width,en.height,0,en.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Xe,0,0,en.width,en.height,Me,Ee,en.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Xe,Fe,en.width,en.height,0,Me,Ee,en.data)}}}else{if(je=M.mipmaps,Be&&at){je.length>0&&vt++;let Oe=dt(B[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,vt,Fe,Oe.width,Oe.height)}for(let Oe=0;Oe<6;Oe++)if(qe){Be?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,B[Oe].width,B[Oe].height,Me,Ee,B[Oe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Fe,B[Oe].width,B[Oe].height,0,Me,Ee,B[Oe].data);for(let Xe=0;Xe<je.length;Xe++){let Hn=je[Xe].image[Oe].image;Be?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Xe+1,0,0,Hn.width,Hn.height,Me,Ee,Hn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Xe+1,Fe,Hn.width,Hn.height,0,Me,Ee,Hn.data)}}else{Be?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,Me,Ee,B[Oe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Fe,Me,Ee,B[Oe]);for(let Xe=0;Xe<je.length;Xe++){let en=je[Xe];Be?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Xe+1,0,0,Me,Ee,en.image[Oe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Xe+1,Fe,Me,Ee,en.image[Oe])}}}C(M)&&M.mipmapsAutoUpdate===!0&&w(s.TEXTURE_CUBE_MAP),_e.__version=de.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function ge(L,M,W,be,de,_e){let we=r.convert(W.format,W.colorSpace),fe=r.convert(W.type),ce=A(W.internalFormat,we,fe,W.normalized,W.colorSpace),Ne=n.get(M),qe=n.get(W);if(qe.__renderTarget=M,!Ne.__hasExternalTextures){let B=Math.max(1,M.width>>_e),ae=Math.max(1,M.height>>_e);de===s.TEXTURE_3D||de===s.TEXTURE_2D_ARRAY?t.texImage3D(de,_e,ce,B,ae,M.depth,0,we,fe,null):t.texImage2D(de,_e,ce,B,ae,0,we,fe,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),Re(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,be,de,qe.__webglTexture,0,Ft(M)):(de===s.TEXTURE_2D||de>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,be,de,qe.__webglTexture,_e),t.bindFramebuffer(s.FRAMEBUFFER,null)}function $e(L,M,W){if(s.bindRenderbuffer(s.RENDERBUFFER,L),M.depthBuffer){let be=M.depthTexture,de=be&&be.isDepthTexture?be.type:null,_e=x(M.stencilBuffer,de),we=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Re(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ft(M),_e,M.width,M.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ft(M),_e,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,_e,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,we,s.RENDERBUFFER,L)}else{let be=M.textures;for(let de=0;de<be.length;de++){let _e=be[de],we=r.convert(_e.format,_e.colorSpace),fe=r.convert(_e.type),ce=A(_e.internalFormat,we,fe,_e.normalized,_e.colorSpace);Re(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ft(M),ce,M.width,M.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ft(M),ce,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,ce,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function He(L,M,W){let be=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=n.get(M.depthTexture);de.__renderTarget=M;let _e=be?M.depthTexture.image[0]:M.depthTexture.image;(!de.__webglTexture||_e.width!==M.width||_e.height!==M.height)&&(_e.width=M.width,_e.height=M.height,M.depthTexture.needsUpdate=!0),be?ve(M.depthTexture,0):oe(M.depthTexture,0);let we=de.__webglTexture,fe=Ft(M),ce=be?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,Ne=M.depthTexture.format===as?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===es)Re(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ne,ce,we,0,fe):s.framebufferTexture2D(s.FRAMEBUFFER,Ne,ce,we,0);else if(M.depthTexture.format===as)Re(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ne,ce,we,0,fe):s.framebufferTexture2D(s.FRAMEBUFFER,Ne,ce,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ut(L){let M=n.get(L),W=L.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==L.depthTexture){let be=L.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),be){let de=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,be.removeEventListener("dispose",de)};be.addEventListener("dispose",de),M.__depthDisposeCallback=de}M.__boundDepthTexture=be}if(L.depthTexture&&!M.__autoAllocateDepthBuffer)if(W)for(let be=0;be<6;be++)He(M.__webglFramebuffer[be],L,be);else L.texture.mipmaps.length>0?He(M.__webglFramebuffer[0],L,0):He(M.__webglFramebuffer,L,0);else if(W){M.__webglDepthbuffer=[];for(let be=0;be<6;be++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[be]),M.__webglDepthbuffer[be]===void 0)M.__webglDepthbuffer[be]=s.createRenderbuffer(),$e(M.__webglDepthbuffer[be],L,!1);else{let de=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=M.__webglDepthbuffer[be];s.bindRenderbuffer(s.RENDERBUFFER,_e),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,_e)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),$e(M.__webglDepthbuffer,L,!1);else{let de=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,_e),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,_e)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ht(L,M,W){let be=n.get(L);M!==void 0&&ge(be.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&ut(L)}function zt(L){let M=L.texture,W=n.get(L),be=n.get(M);L.addEventListener("dispose",te),Y(L);let de=L.textures,_e=L.isWebGLCubeRenderTarget===!0,we=de.length>1;if(we||(be.__webglTexture===void 0&&(be.__webglTexture=s.createTexture()),be.__version=M.version,o.memory.textures++),_e){W.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(M.mipmaps.length>0){W.__webglFramebuffer[fe]=[];for(let ce=0;ce<M.mipmaps.length;ce++)W.__webglFramebuffer[fe][ce]=s.createFramebuffer()}else W.__webglFramebuffer[fe]=s.createFramebuffer()}else{if(M.mipmaps.length>0){W.__webglFramebuffer=[];for(let fe=0;fe<M.mipmaps.length;fe++)W.__webglFramebuffer[fe]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(we)for(let fe=0,ce=de.length;fe<ce;fe++){let Ne=n.get(de[fe]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=s.createTexture(),o.memory.textures++)}if(L.samples>0&&Re(L)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let fe=0;fe<de.length;fe++){let ce=de[fe];W.__webglColorRenderbuffer[fe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[fe]);let Ne=r.convert(ce.format,ce.colorSpace),qe=r.convert(ce.type),B=A(ce.internalFormat,Ne,qe,ce.normalized,ce.colorSpace,L.isXRRenderTarget===!0),ae=Ft(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,ae,B,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+fe,s.RENDERBUFFER,W.__webglColorRenderbuffer[fe])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),$e(W.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(_e){t.bindTexture(s.TEXTURE_CUBE_MAP,be.__webglTexture),We(s.TEXTURE_CUBE_MAP,M);for(let fe=0;fe<6;fe++)if(M.mipmaps.length>0)for(let ce=0;ce<M.mipmaps.length;ce++)ge(W.__webglFramebuffer[fe][ce],L,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ce);else ge(W.__webglFramebuffer[fe],L,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);C(M)?w(s.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(we){for(let fe=0,ce=de.length;fe<ce;fe++){let Ne=de[fe],qe=n.get(Ne),B=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(B=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(B,qe.__webglTexture),We(B,Ne),ge(W.__webglFramebuffer,L,Ne,s.COLOR_ATTACHMENT0+fe,B,0),C(Ne)&&w(B)}t.unbindTexture()}else{let fe=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(fe=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(fe,be.__webglTexture),We(fe,M),M.mipmaps.length>0)for(let ce=0;ce<M.mipmaps.length;ce++)ge(W.__webglFramebuffer[ce],L,M,s.COLOR_ATTACHMENT0,fe,ce);else ge(W.__webglFramebuffer,L,M,s.COLOR_ATTACHMENT0,fe,0);C(M)?w(fe):M.mipmaps.length>0&&s.texParameteri(fe,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&ut(L)}function H(L){let M=L.textures;for(let W=0,be=M.length;W<be;W++){let de=M[W];if(C(de)&&de.mipmapsAutoUpdate===!0){let _e=P(L),we=n.get(de).__webglTexture;t.bindTexture(_e,we),w(_e),t.unbindTexture()}}}let xn=[];function wt(L){if(L.samples>0){if(Re(L)===!1){let M=L.textures,W=L.width,be=L.height,de=s.COLOR_BUFFER_BIT,_e=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=n.get(L),fe=M.length>1;if(fe)for(let Ne=0;Ne<M.length;Ne++)t.bindFramebuffer(s.FRAMEBUFFER,we.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,we.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Ne=0;Ne<M.length;Ne++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(de|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(de|=s.STENCIL_BUFFER_BIT)),fe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,we.__webglColorRenderbuffer[Ne]);let qe=n.get(M[Ne]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,qe,0)}s.blitFramebuffer(0,0,W,be,0,0,W,be,de,s.NEAREST),l===!0&&(xn.length=0,xn.push(s.COLOR_ATTACHMENT0+Ne),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&xn.push(_e),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,xn))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),fe)for(let Ne=0;Ne<M.length;Ne++){t.bindFramebuffer(s.FRAMEBUFFER,we.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,we.__webglColorRenderbuffer[Ne]);let qe=n.get(M[Ne]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,we.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,qe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let M=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function Ft(L){return Math.min(i.maxSamples,L.samples)}function Re(L){let M=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Dt(L){let M=o.render.frame;u.get(L)!==M&&(u.set(L,M),L.update())}function ot(L,M){let W=L.colorSpace,be=L.format,de=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==$n&&W!==Un&&(Lt.getTransfer(W)===Kt?(be!==Ei||de!==ci)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",W)),M}function dt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=me,this.resetTextureUnits=ie,this.getTextureUnits=re,this.setTextureUnits=he,this.setTexture2D=oe,this.setTexture2DArray=Se,this.setTexture3D=Ae,this.setTextureCube=ve,this.rebindTextures=ht,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Re,this.dispose=X}function e1(s,e){function t(n,i=Un){let r,o=Lt.getTransfer(i);if(n===ci)return s.UNSIGNED_BYTE;if(n===ou)return s.UNSIGNED_SHORT_4_4_4_4;if(n===au)return s.UNSIGNED_SHORT_5_5_5_1;if(n===zf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===kf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Of)return s.BYTE;if(n===Bf)return s.SHORT;if(n===ko)return s.UNSIGNED_SHORT;if(n===ru)return s.INT;if(n===Bi)return s.UNSIGNED_INT;if(n===ti)return s.FLOAT;if(n===pi)return s.HALF_FLOAT;if(n===Gf)return s.ALPHA;if(n===Vf)return s.RGB;if(n===Ei)return s.RGBA;if(n===es)return s.DEPTH_COMPONENT;if(n===as)return s.DEPTH_STENCIL;if(n===lu)return s.RED;if(n===cu)return s.RED_INTEGER;if(n===ir)return s.RG;if(n===uu)return s.RG_INTEGER;if(n===hu)return s.RGBA_INTEGER;if(n===ll||n===cl||n===ul||n===hl)if(o===Kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ll)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ll)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ul)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fu||n===du||n===pu||n===mu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===du)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gu||n===xu||n===vu||n===_u||n===yu||n===fl||n===Su)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gu||n===xu)return o===Kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vu)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_u)return r.COMPRESSED_R11_EAC;if(n===yu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fl)return r.COMPRESSED_RG11_EAC;if(n===Su)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Mu||n===bu||n===wu||n===Tu||n===Au||n===Eu||n===Ru||n===Cu||n===Iu||n===Pu||n===Lu||n===Nu||n===Du||n===Uu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mu)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bu)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wu)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tu)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Au)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Eu)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ru)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cu)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Iu)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pu)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lu)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nu)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Du)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uu)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fu||n===Ou||n===Bu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Fu)return o===Kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ou)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zu||n===ku||n===dl||n===Gu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===zu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ku)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Lr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var t1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n1=`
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

}`,fd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new za(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ai({vertexShader:t1,fragmentShader:n1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dd=class extends ts{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,m=null,y=typeof XRWebGLBinding<"u",g=new fd,v={},E=t.getContextAttributes(),C=null,w=null,P=[],A=[],x=new Te,T=null,Y=null,F=new Ln;F.viewport=new pt;let k=new Ln;k.viewport=new pt;let te=[F,k],q=new nu,Z=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let oe=P[K];return oe===void 0&&(oe=new So,P[K]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(K){let oe=P[K];return oe===void 0&&(oe=new So,P[K]=oe),oe.getGripSpace()},this.getHand=function(K){let oe=P[K];return oe===void 0&&(oe=new So,P[K]=oe),oe.getHandSpace()};function N(K){let oe=A.indexOf(K.inputSource);if(oe===-1)return;let Se=P[oe];Se!==void 0&&(Se.update(K.inputSource,K.frame,c||o),Se.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",G);for(let K=0;K<P.length;K++){let oe=A[K];oe!==null&&(A[K]=null,P[K].disconnect(oe))}Z=null,X=null,g.reset();for(let K in v)delete v[K];if(e.setRenderTarget(C),p=null,f=null,h=null,i=null,w=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(x.width,x.height,!1),Y!==null){let K=Y.camera;K.fov=Y.fov,K.zoom=Y.zoom,K.updateProjectionMatrix(),Y=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(C=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",O),i.addEventListener("inputsourceschange",G),E.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ae=null,ve=null;E.depth&&(ve=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=E.stencil?as:es,Ae=E.stencil?Lr:Bi);let ze={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(ze),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new En(f.textureWidth,f.textureHeight,{format:Ei,type:ci,depthTexture:new Ts(f.textureWidth,f.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Se={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,Se),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new En(p.framebufferWidth,p.framebufferHeight,{format:Ei,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),me.setContext(i),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(K){for(let oe=0;oe<K.removed.length;oe++){let Se=K.removed[oe],Ae=A.indexOf(Se);Ae>=0&&(A[Ae]=null,P[Ae].disconnect(Se))}for(let oe=0;oe<K.added.length;oe++){let Se=K.added[oe],Ae=A.indexOf(Se);if(Ae===-1){for(let ze=0;ze<P.length;ze++)if(ze>=A.length){A.push(Se),Ae=ze;break}else if(A[ze]===null){A[ze]=Se,Ae=ze;break}if(Ae===-1)break}let ve=P[Ae];ve&&ve.connect(Se)}}function z(K,oe){oe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(oe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let oe=K.near,Se=K.far;g.texture!==null&&(g.depthNear>0&&(oe=g.depthNear),g.depthFar>0&&(Se=g.depthFar)),q.near=k.near=F.near=oe,q.far=k.far=F.far=Se,(Z!==q.near||X!==q.far)&&(i.updateRenderState({depthNear:q.near,depthFar:q.far}),Z=q.near,X=q.far),q.layers.mask=K.layers.mask|6,F.layers.mask=q.layers.mask&-5,k.layers.mask=q.layers.mask&-3;let Ae=K.parent,ve=q.cameras;z(q,Ae);for(let ze=0;ze<ve.length;ze++)z(ve[ze],Ae);q.projectionMatrix.copy(F.projectionMatrix),q.projectionMatrixInverse.copy(F.projectionMatrixInverse),Y===null&&K.isPerspectiveCamera&&(Y={camera:K,fov:K.fov,zoom:K.zoom}),ie(K,q,Ae)};function ie(K,oe,Se){Se===null?K.matrix.copy(oe.matrixWorld):(K.matrix.copy(Se.matrixWorld),K.matrix.invert(),K.matrix.multiply(oe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(oe.projectionMatrix),K.projectionMatrixInverse.copy(oe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Er*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(q)},this.getCameraTexture=function(K){return v[K]};let re=null;function he(K,oe){if(u=oe.getViewerPose(c||o),m=oe,u!==null){let Se=u.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let Ae=!1;Se.length!==q.cameras.length&&(q.cameras.length=0,Ae=!0);for(let Ue=0;Ue<Se.length;Ue++){let We=Se[Ue],yt=null;if(p!==null)yt=p.getViewport(We);else{let se=h.getViewSubImage(f,We);yt=se.viewport,Ue===0&&(e.setRenderTargetTextures(w,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(w))}let j=te[Ue];j===void 0&&(j=new Ln,j.layers.enable(Ue),j.viewport=new pt,te[Ue]=j),j.matrix.fromArray(We.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(We.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(yt.x,yt.y,yt.width,yt.height),Ue===0&&(q.matrix.copy(j.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Ae===!0&&q.cameras.push(j)}let ve=i.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let Ue=h.getDepthInformation(Se[0]);Ue&&Ue.isValid&&Ue.texture&&g.init(Ue,i.renderState)}if(ve&&ve.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let Ue=0;Ue<Se.length;Ue++){let We=Se[Ue].camera;if(We){let yt=v[We];yt||(yt=new za,v[We]=yt);let j=h.getCameraImage(We);yt.sourceTexture=j}}}}for(let Se=0;Se<P.length;Se++){let Ae=A[Se],ve=P[Se];Ae!==null&&ve!==void 0&&ve.update(Ae,oe,c||o)}re&&re(K,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),m=null}let me=new Yg;me.setAnimationLoop(he),this.setAnimationLoop=function(K){re=K},this.dispose=function(){}}},i1=new et,i0=new xt;i0.set(-1,0,0,0,1,0,0,0,1);function s1(s,e){function t(g,v){g.matrixAutoUpdate===!0&&g.updateMatrix(),v.value.copy(g.matrix)}function n(g,v){v.color.getRGB(g.fogColor.value,Qf(s)),v.isFog?(g.fogNear.value=v.near,g.fogFar.value=v.far):v.isFogExp2&&(g.fogDensity.value=v.density)}function i(g,v,E,C,w){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(g,v):v.isMeshLambertMaterial?(r(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(g,v),h(g,v)):v.isMeshPhongMaterial?(r(g,v),u(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(g,v),f(g,v),v.isMeshPhysicalMaterial&&p(g,v,w)):v.isMeshMatcapMaterial?(r(g,v),m(g,v)):v.isMeshDepthMaterial?r(g,v):v.isMeshDistanceMaterial?(r(g,v),y(g,v)):v.isMeshNormalMaterial?r(g,v):v.isLineBasicMaterial?(o(g,v),v.isLineDashedMaterial&&a(g,v)):v.isPointsMaterial?l(g,v,E,C):v.isSpriteMaterial?c(g,v):v.isShadowMaterial?(g.color.value.copy(v.color),g.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(g,v){g.opacity.value=v.opacity,v.color&&g.diffuse.value.copy(v.color),v.emissive&&g.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(g.map.value=v.map,t(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,t(v.alphaMap,g.alphaMapTransform)),v.bumpMap&&(g.bumpMap.value=v.bumpMap,t(v.bumpMap,g.bumpMapTransform),g.bumpScale.value=v.bumpScale,v.side===ei&&(g.bumpScale.value*=-1)),v.normalMap&&(g.normalMap.value=v.normalMap,t(v.normalMap,g.normalMapTransform),g.normalScale.value.copy(v.normalScale),v.side===ei&&g.normalScale.value.negate()),v.displacementMap&&(g.displacementMap.value=v.displacementMap,t(v.displacementMap,g.displacementMapTransform),g.displacementScale.value=v.displacementScale,g.displacementBias.value=v.displacementBias),v.emissiveMap&&(g.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,g.emissiveMapTransform)),v.specularMap&&(g.specularMap.value=v.specularMap,t(v.specularMap,g.specularMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest);let E=e.get(v),C=E.envMap,w=E.envMapRotation;C&&(g.envMap.value=C,g.envMapRotation.value.setFromMatrix4(i1.makeRotationFromEuler(w)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(i0),g.reflectivity.value=v.reflectivity,g.ior.value=v.ior,g.refractionRatio.value=v.refractionRatio),v.lightMap&&(g.lightMap.value=v.lightMap,g.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,g.lightMapTransform)),v.aoMap&&(g.aoMap.value=v.aoMap,g.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,g.aoMapTransform))}function o(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,v.map&&(g.map.value=v.map,t(v.map,g.mapTransform))}function a(g,v){g.dashSize.value=v.dashSize,g.totalSize.value=v.dashSize+v.gapSize,g.scale.value=v.scale}function l(g,v,E,C){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.size.value=v.size*E,g.scale.value=C*.5,v.map&&(g.map.value=v.map,t(v.map,g.uvTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,t(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function c(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.rotation.value=v.rotation,v.map&&(g.map.value=v.map,t(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,t(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function u(g,v){g.specular.value.copy(v.specular),g.shininess.value=Math.max(v.shininess,1e-4)}function h(g,v){v.gradientMap&&(g.gradientMap.value=v.gradientMap)}function f(g,v){g.metalness.value=v.metalness,v.metalnessMap&&(g.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,g.metalnessMapTransform)),g.roughness.value=v.roughness,v.roughnessMap&&(g.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,g.roughnessMapTransform)),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)}function p(g,v,E){g.ior.value=v.ior,v.diffuseRoughness>0&&(g.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),v.sheen>0&&(g.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),g.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(g.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,g.sheenColorMapTransform)),v.sheenRoughnessMap&&(g.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,g.sheenRoughnessMapTransform))),v.clearcoat>0&&(g.clearcoat.value=v.clearcoat,g.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(g.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,g.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(g.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===ei&&g.clearcoatNormalScale.value.negate())),v.dispersion>0&&(g.dispersion.value=v.dispersion),v.retroreflectivity>0&&(g.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(g.iridescence.value=v.iridescence,g.iridescenceIOR.value=v.iridescenceIOR,g.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(g.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,g.iridescenceMapTransform)),v.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),v.transmission>0&&(g.transmission.value=v.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),v.transmissionMap&&(g.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,g.transmissionMapTransform)),g.thickness.value=v.thickness,v.thicknessMap&&(g.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=v.attenuationDistance,g.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(g.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(g.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=v.specularIntensity,g.specularColor.value.copy(v.specularColor),v.specularColorMap&&(g.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,g.specularColorMapTransform)),v.specularIntensityMap&&(g.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,v){v.matcap&&(g.matcap.value=v.matcap)}function y(g,v){let E=e.get(v).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function r1(s,e,t,n){let i={},r={};function o(E,C){let w=C.program;n.uniformBlockBinding(E,w,i[E.id])}function a(E,C){let w=i[E.id];w===void 0&&(m(E),w=l(E),i[E.id]=w,E.addEventListener("dispose",g));let P=C.program;n.updateUBOMapping(E,P);let A=e.render.frame;r[E.id]!==A&&(c(E),r[E.id]=A)}function l(E){let C=s.createBuffer(),w=E.__size,P=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,C),s.bufferData(s.UNIFORM_BUFFER,w,P),s.bindBuffer(s.UNIFORM_BUFFER,null),C}function c(E){let C=i[E.id],w=E.uniforms,P=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,C);for(let A=0,x=w.length;A<x;A++){let T=w[A];if(Array.isArray(T))for(let Y=0,F=T.length;Y<F;Y++)u(T[Y],A,Y,P);else u(T,A,0,P)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(E,C,w,P){if(f(E,C,w,P)===!0){let A=E.__offset,x=E.value;if(Array.isArray(x)){let T=0;for(let Y=0;Y<x.length;Y++){let F=x[Y],k=y(F,!0);h(F,E.__data,T),T+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,E.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,A,E.__data)}}function h(E,C,w){typeof E=="number"||typeof E=="boolean"?C[w]=E:E.isMatrix3?(C[w]=E.elements[0],C[w+1]=E.elements[1],C[w+2]=E.elements[2],C[w+3]=0,C[w+4]=E.elements[3],C[w+5]=E.elements[4],C[w+6]=E.elements[5],C[w+7]=0,C[w+8]=E.elements[6],C[w+9]=E.elements[7],C[w+10]=E.elements[8],C[w+11]=0):ArrayBuffer.isView(E)?C.set(E.subarray(0,C.length-w),w):E.toArray(C,w)}function f(E,C,w,P){let A=E.value,x=C+"_"+w;if(Array.isArray(A)){P[x]===void 0&&(P[x]=[]);let T=P[x],Y=!1;for(let F=0;F<A.length;F++)p(A[F],T,F)===!0&&(Y=!0);return Y}return p(A,P,x)}function p(E,C,w){if(C[w]===void 0)return typeof E=="number"||typeof E=="boolean"?C[w]=E:ArrayBuffer.isView(E)?C[w]=E.slice():C[w]=E.clone(),!0;{let P=C[w];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return C[w]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(P.equals(E)===!1)return P.copy(E),!0}}return!1}function m(E){let C=E.uniforms,w=0,P=16;for(let x=0,T=C.length;x<T;x++){let Y=Array.isArray(C[x])?C[x]:[C[x]];for(let F=0,k=Y.length;F<k;F++){let te=Y[F],q=Array.isArray(te.value)?te.value:[te.value],Z=Array.isArray(C[x])||Array.isArray(te.value),X=w;for(let O=0,G=q.length;O<G;O++){let z=q[O],ie=y(z,Z),re=w%P,he=re%ie.boundary,me=re+he;w+=he,me!==0&&P-me<ie.storage&&(w+=P-me),O===0&&(X=w),w+=ie.storage}let N=te.type==="int"?Int32Array:te.type==="uint"?Uint32Array:Float32Array;te.__data=new N((w-X)/Float32Array.BYTES_PER_ELEMENT),te.__offset=X}}let A=w%P;return A>0&&(w+=P-A),E.__size=w,E.__cache={},this}function y(E,C){let w={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(w.boundary=4,w.storage=4):E.isVector2?(w.boundary=8,w.storage=8):E.isVector3||E.isColor?(w.boundary=16,w.storage=12):E.isVector4?(w.boundary=16,w.storage=16):E.isMatrix3?(w.boundary=16,w.storage=48):E.isMatrix4?(w.boundary=16,w.storage=64):E.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(w.boundary=16,w.storage=E.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",E),C===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(E){let C=E.target;C.removeEventListener("dispose",g),s.deleteBuffer(i[C.id]),delete i[C.id],delete r[C.id]}function v(){for(let E in i)s.deleteBuffer(i[E]);i={},r={}}return{bind:o,update:a,dispose:v}}var o1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ls=null;function a1(){return ls===null&&(ls=new js(o1,16,16,ir,pi),ls.name="DFG_LUT",ls.minFilter=Zt,ls.magFilter=Zt,ls.wrapS=Mi,ls.wrapT=Mi,ls.generateMipmaps=!1,ls.needsUpdate=!0),ls}var Ju=class{constructor(e={}){let{canvas:t=pg(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=ci}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let y=p,g=new Set([hu,uu,cu]),v=new Set([ci,Bi,ko,Lr,ou,au]),E=new Uint32Array(4),C=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,A=null,x=[],T=[],Y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=os,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,k=!1,te=null,q=null,Z=null,X=null;this._outputColorSpace=an;let N=0,O=0,G=null,z=-1,ie=null,re=new pt,he=new pt,me=null,K=new Ce(0),oe=0,Se=t.width,Ae=t.height,ve=1,ze=null,Ct=null,Ue=new pt(0,0,Se,Ae),We=new pt(0,0,Se,Ae),yt=!1,j=new Qs,se=new Oc,xe=!1,pe=!1,ge=new et,$e=new D,He=new pt,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function zt(){return G===null?ve:1}let H=n;function xn(b,V){return t.getContext(b,V)}let wt,Ft,Re,Dt,ot,dt,L,M,W,be,de,_e,we,fe,ce,Ne,qe,B,ae,Me,Ee,Fe,Be;try{let b={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",vt,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),H===null){let V="webgl2";if(H=xn(V,b),H===null)throw xn(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(b){throw t.removeEventListener("webglcontextlost",vt,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),ct("WebGLRenderer: "+b.message),b}function at(){wt=new vM(H),wt.init(),Ee=new e1(H,wt),Ft=new aM(H,wt,e,Ee),Re=new jb(H,wt),Ft.reversedDepthBuffer&&f&&Re.buffers.depth.setReversed(!0),q=H.createFramebuffer(),Z=H.createFramebuffer(),X=H.createFramebuffer(),Dt=new SM(H),ot=new Bb,dt=new Qb(H,wt,Re,ot,Ft,Ee,Dt),L=new xM(F),M=new y_(H),Fe=new rM(H,M),W=new _M(H,M,Dt,Fe),be=new bM(H,W,M,Fe,Dt),B=new MM(H,Ft,dt),ce=new lM(ot),de=new Ob(F,L,wt,Ft,Fe,ce),_e=new s1(F,ot),we=new kb,fe=new Xb(wt),qe=new sM(F,L,Re,be,m,l),Ne=new $b(F,be,Ft),Be=new r1(H,Dt,Ft,Re),ae=new oM(H,wt,Dt),Me=new yM(H,wt,Dt),Dt.programs=de.programs,F.capabilities=Ft,F.extensions=wt,F.properties=ot,F.renderLists=we,F.shadowMap=Ne,F.state=Re,F.info=Dt}y!==ci&&(Y=new TM(y,t.width,t.height,a,i,r));let ye=new dd(F,H);this.xr=ye,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let b=wt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=wt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(b){b===void 0||b===ve||(ve=b,this.setSize(Se,Ae,!1))},this.getSize=function(b){return b.set(Se,Ae)},this.setSize=function(b,V,ne=!0){if(ye.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=b,Ae=V,t.width=Math.floor(b*ve),t.height=Math.floor(V*ve),ne===!0&&(t.style.width=b+"px",t.style.height=V+"px"),Y!==null&&Y.setSize(t.width,t.height),this.setViewport(0,0,b,V)},this.getDrawingBufferSize=function(b){return b.set(Se*ve,Ae*ve).floor()},this.setDrawingBufferSize=function(b,V,ne){Se=b,Ae=V,ve=ne,t.width=Math.floor(b*ne),t.height=Math.floor(V*ne),Y!==null&&Y.setSize(t.width,t.height),this.setViewport(0,0,b,V)},this.setEffects=function(b){if(y===ci){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let V=0;V<b.length;V++)if(b[V].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Y.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(re)},this.getViewport=function(b){return b.copy(Ue)},this.setViewport=function(b,V,ne,J){b.isVector4?Ue.set(b.x,b.y,b.z,b.w):Ue.set(b,V,ne,J),Re.viewport(re.copy(Ue).multiplyScalar(zt()).round())},this.getScissor=function(b){return b.copy(We)},this.setScissor=function(b,V,ne,J){b.isVector4?We.set(b.x,b.y,b.z,b.w):We.set(b,V,ne,J),Re.scissor(he.copy(We).multiplyScalar(zt()).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(b){Re.setScissorTest(yt=b)},this.setOpaqueSort=function(b){ze=b},this.setTransparentSort=function(b){Ct=b},this.getClearColor=function(b){return b.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(b=!0,V=!0,ne=!0){let J=0;if(b){let Q=!1;if(G!==null){let Ie=G.texture.format;Q=g.has(Ie)}if(Q){let Ie=G.texture.type,Ve=v.has(Ie),Pe=qe.getClearColor(),ke=qe.getClearAlpha(),it=Pe.r,lt=Pe.g,Tt=Pe.b;Ve?(E[0]=it,E[1]=lt,E[2]=Tt,E[3]=ke,H.clearBufferuiv(H.COLOR,0,E)):(C[0]=it,C[1]=lt,C[2]=Tt,C[3]=ke,H.clearBufferiv(H.COLOR,0,C))}else J|=H.COLOR_BUFFER_BIT}V&&(J|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(J|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&H.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),te=b},this.dispose=function(){t.removeEventListener("webglcontextlost",vt,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),Y!==null&&Y.dispose(),qe.dispose(),we.dispose(),fe.dispose(),dt.dispose(),ot.dispose(),L.dispose(),be.dispose(),W.dispose(),Fe.dispose(),Be.dispose(),de.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Ko),ye.removeEventListener("sessionend",Rl),ki.stop()};function vt(b){b.preventDefault(),Ca("WebGLRenderer: Context Lost."),k=!0}function je(){Ca("WebGLRenderer: Context Restored."),k=!1;let b=Dt.autoReset,V=Ne.enabled,ne=Ne.autoUpdate,J=Ne.needsUpdate,Q=Ne.type;at(),Dt.autoReset=b,Ne.enabled=V,Ne.autoUpdate=ne,Ne.needsUpdate=J,Ne.type=Q}function Oe(b){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Xe(b){let V=b.target;V.removeEventListener("dispose",Xe),en(V)}function en(b){Hn(b),ot.remove(b)}function Hn(b){let V=ot.get(b).programs;V!==void 0&&(V.forEach(function(ne){de.releaseProgram(ne)}),(b.isShaderMaterial||b.isNodeMaterial)&&de.releaseShaderCache(b))}this.renderBufferDirect=function(b,V,ne,J,Q,Ie){V===null&&(V=ut);let Ve=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Pe=$o(b,V,ne,J,Q);Re.setMaterial(J,Ve);let ke=ne.index,it=1;if(J.wireframe===!0){if(ke=W.getWireframeAttribute(ne),ke===void 0)return;it=2}let lt=ne.drawRange,Tt=ne.attributes.position,Ke=lt.start*it,gt=(lt.start+lt.count)*it;Ie!==null&&(Ke=Math.max(Ke,Ie.start*it),gt=Math.min(gt,(Ie.start+Ie.count)*it)),ke!==null?(Ke=Math.max(Ke,0),gt=Math.min(gt,ke.count)):Tt!=null&&(Ke=Math.max(Ke,0),gt=Math.min(gt,Tt.count));let R=gt-Ke;if(R<0||R===1/0)return;Fe.setup(Q,J,Pe,ne,ke);let ue,Yt=ae;if(ke!==null&&(ue=M.get(ke),Yt=Me,Yt.setIndex(ue)),Q.isMesh)J.wireframe===!0?(Re.setLineWidth(J.wireframeLinewidth*zt()),Yt.setMode(H.LINES)):Yt.setMode(H.TRIANGLES);else if(Q.isLine){let zn=J.linewidth;zn===void 0&&(zn=1),Re.setLineWidth(zn*zt()),Q.isLineSegments?Yt.setMode(H.LINES):Q.isLineLoop?Yt.setMode(H.LINE_LOOP):Yt.setMode(H.LINE_STRIP)}else Q.isPoints?Yt.setMode(H.POINTS):Q.isSprite&&Yt.setMode(H.TRIANGLES);if(Q.isBatchedMesh)if(wt.get("WEBGL_multi_draw"))Yt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let zn=Q._multiDrawStarts,Ye=Q._multiDrawCounts,kn=Q._multiDrawCount,Ot=ke?M.get(ke).bytesPerElement:1,Wn=ot.get(J).currentProgram.getUniforms();for(let un=0;un<kn;un++)Wn.setValue(H,"_gl_DrawID",un),Yt.render(zn[un]/Ot,Ye[un])}else if(Q.isInstancedMesh)Yt.renderInstances(Ke,R,Q.count);else if(ne.isInstancedBufferGeometry){let zn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ye=Math.min(ne.instanceCount,zn);Yt.renderInstances(Ke,R,Ye)}else Yt.render(Ke,R)};function Br(b,V,ne,J){te!==null&&b.isNodeMaterial&&te.setObject(J,b),xe===!0&&ce.setState(b,ne,!1),b.transparent===!0&&b.side===mn&&b.forceSinglePass===!1?(b.side=ei,b.needsUpdate=!0,ni(b,V,J),b.side=rs,b.needsUpdate=!0,ni(b,V,J),b.side=mn):ni(b,V,J)}this.compile=function(b,V,ne=null){ne===null&&(ne=b),te!==null&&te.renderStart(b,V,ne),A=fe.get(ne),A.init(V),T.push(A),ne.traverseVisible(function(Q){Q.isLight&&Q.layers.test(V.layers)&&(A.pushLight(Q),Q.castShadow&&A.pushShadow(Q))}),b!==ne&&b.traverseVisible(function(Q){Q.isLight&&Q.layers.test(V.layers)&&(A.pushLight(Q),Q.castShadow&&A.pushShadow(Q))}),A.setupLights(),te!==null&&te.updateLights(A.state.lightsArray),pe=this.localClippingEnabled,xe=ce.init(this.clippingPlanes,pe),xe===!0&&ce.setGlobalState(this.clippingPlanes,V),te!==null&&Ne.render(A.state.shadowsArray,ne,V);let J=new Set;return b.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Ie=Q.material;if(Ie)if(Array.isArray(Ie))for(let Ve=0;Ve<Ie.length;Ve++){let Pe=Ie[Ve];Br(Pe,ne,V,Q),J.add(Pe)}else Br(Ie,ne,V,Q),J.add(Ie)}),A=T.pop(),te!==null&&te.renderEnd(),J},this.compileAsync=function(b,V,ne=null){let J=this.compile(b,V,ne);return new Promise(Q=>{function Ie(){if(J.forEach(function(Ve){let ke=ot.get(Ve).currentProgram;(ke===void 0||ke.isReady())&&J.delete(Ve)}),J.size===0){Q(b);return}setTimeout(Ie,10)}wt.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let lr=null;function cr(b){lr&&lr(b)}function Ko(){ki.stop()}function Rl(){ki.start()}let ki=new Yg;ki.setAnimationLoop(cr),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(b){lr=b,ye.setAnimationLoop(b),b===null?ki.stop():ki.start()},ye.addEventListener("sessionstart",Ko),ye.addEventListener("sessionend",Rl),this.render=function(b,V){if(V!==void 0&&V.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;te!==null&&te.renderStart(b,V);let ne=ye.enabled===!0&&ye.isPresenting===!0,J=Y!==null&&(G===null||ne)&&Y.begin(F,G);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(Y===null||Y.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(V),V=ye.getCamera()),b.isScene===!0&&b.onBeforeRender(F,b,V,G),A=fe.get(b,T.length),A.init(V),A.state.textureUnits=dt.getTextureUnits(),T.push(A),ge.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?se.setFromArrayCamera(V):j.setFromProjectionMatrix(ge,bi,V.reversedDepth),pe=this.localClippingEnabled,xe=ce.init(this.clippingPlanes,pe),P=we.get(b,x.length),P.init(),x.push(P),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){let Ve=F.xr.getDepthSensingMesh();Ve!==null&&Zo(Ve,V,-1/0,F.sortObjects)}Zo(b,V,0,F.sortObjects),P.finish(),te!==null&&te.updateLights(A.state.lightsArray),F.sortObjects===!0&&P.sort(ze,Ct),ht=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,ht&&qe.addToRenderList(P,b),this.info.autoReset===!0&&this.info.reset(),xe===!0&&ce.beginShadows();let Q=A.state.shadowsArray;if(Ne.render(Q,b,V),xe===!0&&ce.endShadows(),(J&&Y.hasRenderPass())===!1){let Ve=P.opaque,Pe=P.transmissive;if(A.setupLights(),V.isArrayCamera){let ke=V.cameras;if(Pe.length>0)for(let it=0,lt=ke.length;it<lt;it++){let Tt=ke[it];ur(Ve,Pe,b,Tt)}ht&&qe.render(b);for(let it=0,lt=ke.length;it<lt;it++){let Tt=ke[it];tt(P,b,Tt,Tt.viewport)}}else Pe.length>0&&ur(Ve,Pe,b,V),ht&&qe.render(b),tt(P,b,V)}G!==null&&O===0&&(dt.updateMultisampleRenderTarget(G),dt.updateRenderTargetMipmap(G)),J&&Y.end(F),b.isScene===!0&&b.onAfterRender(F,b,V),Fe.resetDefaultState(),z=-1,ie=null,T.pop(),T.length>0?(A=T[T.length-1],dt.setTextureUnits(A.state.textureUnits),xe===!0&&ce.setGlobalState(F.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?P=x[x.length-1]:P=null,te!==null&&te.renderEnd()};function Zo(b,V,ne,J){if(b.visible===!1)return;if(b.layers.test(V.layers)){if(b.isGroup)ne=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(V);else if(b.isLight)A.pushLight(b),b.castShadow&&A.pushShadow(b);else if(b.isSprite){let Ve=V.isArrayCamera?se:j;if(!b.frustumCulled||b.intersectsFrustum(Ve)){J&&He.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ge);let Pe=be.update(b),ke=b.material;ke.visible&&P.push(b,Pe,ke,ne,He.z,null,V)}}else if(b.isMesh||b.isLine||b.isPoints){let Ve=V.isArrayCamera?se:j;if(!b.frustumCulled||b.intersectsFrustum(Ve)){let Pe=be.update(b),ke=b.material;if(J&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),He.copy(b.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),He.copy(Pe.boundingSphere.center)),He.applyMatrix4(b.matrixWorld).applyMatrix4(ge)),Array.isArray(ke)){let it=Pe.groups;for(let lt=0,Tt=it.length;lt<Tt;lt++){let Ke=it[lt],gt=ke[Ke.materialIndex];gt&&gt.visible&&P.push(b,Pe,gt,ne,He.z,Ke,V)}}else ke.visible&&P.push(b,Pe,ke,ne,He.z,null,V)}}}let Ie=b.children;for(let Ve=0,Pe=Ie.length;Ve<Pe;Ve++)Zo(Ie[Ve],V,ne,J)}function tt(b,V,ne,J){let{opaque:Q,transmissive:Ie,transparent:Ve}=b;A.setupLightsView(ne),xe===!0&&ce.setGlobalState(F.clippingPlanes,ne),J&&Re.viewport(re.copy(J)),Q.length>0&&Gi(Q,V,ne),Ie.length>0&&Gi(Ie,V,ne),Ve.length>0&&Gi(Ve,V,ne),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function ur(b,V,ne,J){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[J.id]===void 0){let Ke=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[J.id]=new En(1,1,{generateMipmaps:!0,type:Ke?pi:ci,minFilter:Rn,samples:Math.max(4,Ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Lt.workingColorSpace})}let Ie=A.state.transmissionRenderTarget[J.id],Ve=J.viewport||re;Ie.setSize(Ve.z*F.transmissionResolutionScale,Ve.w*F.transmissionResolutionScale);let Pe=F.getRenderTarget(),ke=F.getActiveCubeFace(),it=F.getActiveMipmapLevel();F.setRenderTarget(Ie),F.getClearColor(K),oe=F.getClearAlpha(),oe<1&&F.setClearColor(16777215,.5),F.clear(),ht&&qe.render(ne);let lt=F.toneMapping;F.toneMapping=os;let Tt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),A.setupLightsView(J),xe===!0&&ce.setGlobalState(F.clippingPlanes,J),Gi(b,ne,J),dt.updateMultisampleRenderTarget(Ie),dt.updateRenderTargetMipmap(Ie),wt.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let gt=0,R=V.length;gt<R;gt++){let ue=V[gt],{object:Yt,geometry:zn,material:Ye,group:kn}=ue;if(Ye.side===mn&&Yt.layers.test(J.layers)){let Ot=Ye.side;Ye.side=ei,Ye.needsUpdate=!0,ks(Yt,ne,J,zn,Ye,kn),Ye.side=Ot,Ye.needsUpdate=!0,Ke=!0}}Ke===!0&&(dt.updateMultisampleRenderTarget(Ie),dt.updateRenderTargetMipmap(Ie))}F.setRenderTarget(Pe,ke,it),F.setClearColor(K,oe),Tt!==void 0&&(J.viewport=Tt),F.toneMapping=lt}function Gi(b,V,ne){let J=V.isScene===!0?V.overrideMaterial:null;for(let Q=0,Ie=b.length;Q<Ie;Q++){let Ve=b[Q],{object:Pe,geometry:ke,group:it}=Ve,lt=Ve.material;lt.allowOverride===!0&&J!==null&&(lt=J),Pe.layers.test(ne.layers)&&ks(Pe,V,ne,ke,lt,it)}}function ks(b,V,ne,J,Q,Ie){te!==null&&Q.isNodeMaterial&&te.setObject(b,Q),b.onBeforeRender(F,V,ne,J,Q,Ie),b.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Q.onBeforeRender(F,V,ne,J,b,Ie),Q.transparent===!0&&Q.side===mn&&Q.forceSinglePass===!1?(Q.side=ei,Q.needsUpdate=!0,F.renderBufferDirect(ne,V,J,Q,b,Ie),Q.side=rs,Q.needsUpdate=!0,F.renderBufferDirect(ne,V,J,Q,b,Ie),Q.side=mn):F.renderBufferDirect(ne,V,J,Q,b,Ie),b.onAfterRender(F,V,ne,J,Q,Ie)}function Sn(b){let V=0;for(let ne of b)ne.texture!==null&&V++;return V}function ni(b,V,ne){V.isScene!==!0&&(V=ut);let J=ot.get(b),Q=A.state.lights,Ie=A.state.shadowsArray,Ve=Q.state.version,Pe=de.getParameters(b,Q.state,Ie,V,ne,A.state.lightProbeGridArray),ke=de.getProgramCacheKey(Pe),it=J.programs;J.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?V.environment:null,J.fog=V.fog;let lt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;J.envMap=L.get(b.envMap||J.environment,lt),J.envMapRotation=J.environment!==null&&b.envMap===null?V.environmentRotation:b.envMapRotation,it===void 0&&(b.addEventListener("dispose",Xe),it=new Map,J.programs=it,J.programVariants=new Map);let Tt=it.get(ke);if(Tt!==void 0){if(J.currentProgram===Tt&&J.lightsStateVersion===Ve)return Jo(b,Pe),Tt}else Pe.uniforms=de.getUniforms(b),te!==null&&b.isNodeMaterial&&te.build(b,ne,Pe),b.onBeforeCompile(Pe,F),Tt=de.acquireProgram(Pe,ke),it.set(ke,Tt),J.uniforms=Pe.uniforms;let Ke=J.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ke.clippingPlanes=ce.uniform),Jo(b,Pe),J.needsLights=Cl(b),J.lightsStateVersion=Ve,J.needsLights&&(Ke.ambientLightColor.value=Q.state.ambient,Ke.sunLights.value=Q.state.sun,Ke.sunLightShadows.value=Q.state.sunShadow,Ke.directionalLights.value=Q.state.directional,Ke.directionalLightShadows.value=Q.state.directionalShadow,Ke.spotLights.value=Q.state.spot,Ke.spotLightShadows.value=Q.state.spotShadow,Ke.rectAreaLights.value=Q.state.rectArea,Ke.ltc_1.value=Q.state.rectAreaLTC1,Ke.ltc_2.value=Q.state.rectAreaLTC2,Ke.pointLights.value=Q.state.point,Ke.pointLightShadows.value=Q.state.pointShadow,Ke.hemisphereLights.value=Q.state.hemi,Ke.sunShadowMatrix.value=Q.state.sunShadowMatrix,Ke.sunShadowCascade.value=Q.state.sunShadowCascade,Ke.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ke.spotLightMatrix.value=Q.state.spotLightMatrix,Ke.spotLightMap.value=Q.state.spotLightMap,Ke.pointShadowMatrix.value=Q.state.pointShadowMatrix),J.numLightProbeGrids=Sn(A.state.lightProbeGridArray),J.currentProgram=Tt,J.uniformsList=null,Tt}function hr(b,V,ne,J,Q){let Ie=ot.get(b),Ve=Ie.currentProgram.id+","+J+","+Q,Pe=Ie.programVariants.get(Ve);return Pe===void 0?(Pe=ni(b,V,ne),Ie.programVariants.set(Ve,Pe)):(Ie.currentProgram=Pe,Ie.uniformsList=null,Ie.outputColorSpace=J,Ie.toneMapping=Q),Pe}function fr(b){if(b.uniformsList===null){let V=b.currentProgram.getUniforms();b.uniformsList=Vo.seqWithValue(V.seq,b.uniforms)}return b.uniformsList}function Jo(b,V){let ne=ot.get(b);ne.outputColorSpace=V.outputColorSpace,ne.batching=V.batching,ne.batchingColor=V.batchingColor,ne.instancing=V.instancing,ne.instancingColor=V.instancingColor,ne.instancingMorph=V.instancingMorph,ne.skinning=V.skinning,ne.morphTargets=V.morphTargets,ne.morphNormals=V.morphNormals,ne.morphColors=V.morphColors,ne.morphTargetsCount=V.morphTargetsCount,ne.numClippingPlanes=V.numClippingPlanes,ne.numIntersection=V.numClipIntersection,ne.vertexAlphas=V.vertexAlphas,ne.vertexTangents=V.vertexTangents,ne.toneMapping=V.toneMapping}function $o(b,V,ne,J,Q){V.isScene!==!0&&(V=ut),dt.resetTextureUnits();let Ie=V.fog,Ve=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?V.environment:null,Pe=G===null?F.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Lt.workingColorSpace,ke=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,it=L.get(J.envMap||Ve,ke),lt=J.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Tt=!!ne.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ke=!!ne.morphAttributes.position,gt=!!ne.morphAttributes.normal,R=!!ne.morphAttributes.color,ue=os;J.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(ue=F.toneMapping);let Yt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,zn=Yt!==void 0?Yt.length:0,Ye=ot.get(J),kn=A.state.lights;if(xe===!0&&(pe===!0||b!==ie)){let jt=b===ie&&J.id===z;ce.setState(J,b,jt)}let Ot=!1,Wn=!1;J.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==kn.state.version||Q.isBatchedMesh&&Ye.batching===!1||!Q.isBatchedMesh&&Ye.batching===!0||Q.isBatchedMesh&&Ye.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ye.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ye.instancing===!1||!Q.isInstancedMesh&&Ye.instancing===!0||Q.isSkinnedMesh&&Ye.skinning===!1||!Q.isSkinnedMesh&&Ye.skinning===!0||Q.isInstancedMesh&&Ye.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ye.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ye.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ye.instancingMorph===!1&&Q.morphTexture!==null||Ye.envMap!==it||J.fog===!0&&Ye.fog!==Ie||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==ce.numPlanes||Ye.numIntersection!==ce.numIntersection)||Ye.vertexAlphas!==lt||Ye.vertexTangents!==Tt||Ye.morphTargets!==Ke||Ye.morphNormals!==gt||Ye.morphColors!==R||Ye.morphTargetsCount!==zn||Ye.numLightProbeGrids!==Sn(A.state.lightProbeGridArray)?Ot=!0:(Ye.outputColorSpace!==Pe||Ye.toneMapping!==ue)&&(Wn=!0):(Ot=!0,Ye.__version=J.version);let un=Ye.currentProgram;(Ot===!0||Wn===!0)&&(un=Wn===!0?hr(J,V,Q,Pe,ue):ni(J,V,Q),te&&J.isNodeMaterial&&te.onUpdateProgram(J,un,Ye));let Cn=!1,qn=!1,fn=!1,It=un.getUniforms(),on=Ye.uniforms;if(Re.useProgram(un.program)&&(Cn=!0,qn=!0,fn=!0),J.id!==z&&(z=J.id,qn=!0),Cn||ie!==b){Re.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),It.setValue(H,"projectionMatrix",b.projectionMatrix),It.setValue(H,"viewMatrix",b.matrixWorldInverse);let dn=It.map.cameraPosition;dn!==void 0&&dn.setValue(H,$e.setFromMatrixPosition(b.matrixWorld)),Ft.logarithmicDepthBuffer&&It.setValue(H,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&It.setValue(H,"isOrthographic",b.isOrthographicCamera===!0),ie!==b&&(ie=b,qn=!0,fn=!0)}if(Ye.needsLights&&(kn.state.sunShadowMap.length>0&&It.setValue(H,"sunShadowMap",kn.state.sunShadowMap,dt),kn.state.directionalShadowMap.length>0&&It.setValue(H,"directionalShadowMap",kn.state.directionalShadowMap,dt),kn.state.spotShadowMap.length>0&&It.setValue(H,"spotShadowMap",kn.state.spotShadowMap,dt),kn.state.pointShadowMap.length>0&&It.setValue(H,"pointShadowMap",kn.state.pointShadowMap,dt)),Q.isSkinnedMesh){It.setOptional(H,Q,"bindMatrix"),It.setOptional(H,Q,"bindMatrixInverse");let jt=Q.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),It.setValue(H,"boneTexture",jt.boneTexture,dt))}Q.isBatchedMesh&&(It.setOptional(H,Q,"batchingTexture"),It.setValue(H,"batchingTexture",Q._matricesTexture,dt),It.setOptional(H,Q,"batchingIdTexture"),It.setValue(H,"batchingIdTexture",Q._indirectTexture,dt),It.setOptional(H,Q,"batchingColorTexture"),Q._colorsTexture!==null&&It.setValue(H,"batchingColorTexture",Q._colorsTexture,dt));let In=ne.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&B.update(Q,ne,un),(qn||Ye.receiveShadow!==Q.receiveShadow)&&(Ye.receiveShadow=Q.receiveShadow,It.setValue(H,"receiveShadow",Q.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&V.environment!==null&&(on.envMapIntensity.value=V.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=a1()),qn){if(It.setValue(H,"toneMappingExposure",F.toneMappingExposure),Ye.needsLights&&dr(on,fn),Ie&&J.fog===!0&&_e.refreshFogUniforms(on,Ie),_e.refreshMaterialUniforms(on,J,ve,Ae,A.state.transmissionRenderTarget[b.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let jt=w,dn=0;for(let xi of A.state.lightProbeGridArray)xi.texture!==null&&(jt.textures[dn]=xi.texture,jt.min[dn]=xi.boundingBox.min,jt.max[dn]=xi.boundingBox.max,jt.resolution[dn]=xi.resolution,jt.intensity[dn]=xi.intensity,dn++);for(let xi in jt)jt[xi].length=dn;on.probesSH.value=jt.textures,on.probesMin.value=jt.min,on.probesMax.value=jt.max,on.probesResolution.value=jt.resolution,on.probesIntensity.value=jt.intensity}Vo.upload(H,fr(Ye),on,dt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Vo.upload(H,fr(Ye),on,dt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&It.setValue(H,"center",Q.center),It.setValue(H,"modelViewMatrix",Q.modelViewMatrix),It.setValue(H,"normalMatrix",Q.normalMatrix),It.setValue(H,"modelMatrix",Q.matrixWorld),J.uniformsGroups!==void 0){let jt=J.uniformsGroups;for(let dn=0,xi=jt.length;dn<xi;dn++){let Il=jt[dn];Be.update(Il,un),Be.bind(Il,un)}}return un}function dr(b,V){b.ambientLightColor.needsUpdate=V,b.sunLights.needsUpdate=V,b.sunLightShadows.needsUpdate=V,b.directionalLights.needsUpdate=V,b.directionalLightShadows.needsUpdate=V,b.pointLights.needsUpdate=V,b.pointLightShadows.needsUpdate=V,b.spotLights.needsUpdate=V,b.spotLightShadows.needsUpdate=V,b.rectAreaLights.needsUpdate=V,b.hemisphereLights.needsUpdate=V}function Cl(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(b,V,ne){let J=ot.get(b);J.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),ot.get(b.texture).__webglTexture=V,ot.get(b.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ne,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,V){let ne=ot.get(b);ne.__webglFramebuffer=V,ne.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(b,V=0,ne=0){G=b,N=V,O=ne;let J=null,Q=!1,Ie=!1;if(b){let Pe=ot.get(b);if(Pe.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(H.FRAMEBUFFER,Pe.__webglFramebuffer),re.copy(b.viewport),he.copy(b.scissor),me=b.scissorTest,Re.viewport(re),Re.scissor(he),Re.setScissorTest(me),z=-1;return}else if(Pe.__webglFramebuffer===void 0)dt.setupRenderTarget(b);else if(Pe.__hasExternalTextures)dt.rebindTextures(b,ot.get(b.texture).__webglTexture,ot.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let lt=b.depthTexture;if(Pe.__boundDepthTexture!==lt){if(lt!==null&&ot.has(lt)&&(b.width!==lt.image.width||b.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(b)}}let ke=b.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Ie=!0);let it=ot.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(it[V])?J=it[V][ne]:J=it[V],Q=!0):b.samples>0&&dt.useMultisampledRTT(b)===!1?J=ot.get(b).__webglMultisampledFramebuffer:Array.isArray(it)?J=it[ne]:J=it,re.copy(b.viewport),he.copy(b.scissor),me=b.scissorTest}else re.copy(Ue).multiplyScalar(ve).round(),he.copy(We).multiplyScalar(ve).round(),me=yt;if(ne!==0&&(J=q),Re.bindFramebuffer(H.FRAMEBUFFER,J)&&Re.drawBuffers(b,J),Re.viewport(re),Re.scissor(he),Re.setScissorTest(me),Q){let Pe=ot.get(b.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+V,Pe.__webglTexture,ne)}else if(Ie){let Pe=V;for(let ke=0;ke<b.textures.length;ke++){let it=ot.get(b.textures[ke]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+ke,it.__webglTexture,ne,Pe)}}else if(b!==null&&ne!==0){let Pe=ot.get(b.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Pe.__webglTexture,ne)}z=-1};function ft(b){let V=ot.get(b);return(V.__readFormat!==b.format||V.__readType!==b.type)&&(V.__readFormat=b.format,V.__readType=b.type,V.__formatReadable=Ft.textureFormatReadable(b.format),V.__typeReadable=Ft.textureTypeReadable(b.type)),V}this.readRenderTargetPixels=function(b,V,ne,J,Q,Ie,Ve,Pe=0){if(!(b&&b.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=ot.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ve!==void 0&&(ke=ke[Ve]),Array.isArray(ke)&&(ke=ke[0]),ke){let it=Re.getBoundFramebuffer(H.READ_FRAMEBUFFER);Re.bindFramebuffer(H.READ_FRAMEBUFFER,ke);try{let lt=b.textures[Pe],Tt=lt.format,Ke=lt.type;b.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Pe);let gt=ft(lt);if(gt.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(gt.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=b.width-J&&ne>=0&&ne<=b.height-Q&&H.readPixels(V,ne,J,Q,Ee.convert(Tt),Ee.convert(Ke),Ie)}finally{Re.bindFramebuffer(H.READ_FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(b,V,ne,J,Q,Ie,Ve,Pe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=ot.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ve!==void 0&&(ke=ke[Ve]),Array.isArray(ke)&&(ke=ke[0]),ke)if(V>=0&&V<=b.width-J&&ne>=0&&ne<=b.height-Q){let it=Re.getBoundFramebuffer(H.READ_FRAMEBUFFER);Re.bindFramebuffer(H.READ_FRAMEBUFFER,ke);let lt=b.textures[Pe],Tt=lt.format,Ke=lt.type;b.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Pe);let gt=ft(lt);if(gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let R=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,R),H.bufferData(H.PIXEL_PACK_BUFFER,Ie.byteLength,H.STREAM_READ),H.readPixels(V,ne,J,Q,Ee.convert(Tt),Ee.convert(Ke),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),Re.bindFramebuffer(H.READ_FRAMEBUFFER,it);let ue=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await gg(H,ue,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,R),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ie),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(R),H.deleteSync(ue),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,V=null,ne=0){let J=Math.pow(2,-ne),Q=Math.floor(b.image.width*J),Ie=Math.floor(b.image.height*J),Ve=V!==null?V.x:0,Pe=V!==null?V.y:0;dt.setTexture2D(b,0),Re.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,ne,0,0,Ve,Pe,Q,Ie),Re.unbindTexture()},this.copyTextureToTexture=function(b,V,ne=null,J=null,Q=0,Ie=0){let Ve,Pe,ke,it,lt,Tt,Ke,gt,R,ue=b.isCompressedTexture?b.mipmaps[Ie]:b.image;if(ne!==null)Ve=ne.max.x-ne.min.x,Pe=ne.max.y-ne.min.y,ke=ne.isBox3?ne.max.z-ne.min.z:1,it=ne.min.x,lt=ne.min.y,Tt=ne.isBox3?ne.min.z:0;else{let It=Math.pow(2,-Q);Ve=Math.floor(b.width*It),Pe=Math.floor(b.height*It),b.isDataArrayTexture?ke=ue.depth:b.isData3DTexture?ke=Math.floor(ue.depth*It):ke=1,it=0,lt=0,Tt=0}J!==null?(Ke=J.x,gt=J.y,R=J.z):(Ke=0,gt=0,R=0);let Yt=Ee.convert(V.format),zn=Ee.convert(V.type),Ye;V.isData3DTexture?(dt.setTexture3D(V,0),Ye=H.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(dt.setTexture2DArray(V,0),Ye=H.TEXTURE_2D_ARRAY):(dt.setTexture2D(V,0),Ye=H.TEXTURE_2D),Re.activeTexture(H.TEXTURE0),Re.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,V.flipY),Re.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Re.pixelStorei(H.UNPACK_ALIGNMENT,V.unpackAlignment);let kn=Re.getParameter(H.UNPACK_ROW_LENGTH),Ot=Re.getParameter(H.UNPACK_IMAGE_HEIGHT),Wn=Re.getParameter(H.UNPACK_SKIP_PIXELS),un=Re.getParameter(H.UNPACK_SKIP_ROWS),Cn=Re.getParameter(H.UNPACK_SKIP_IMAGES);Re.pixelStorei(H.UNPACK_ROW_LENGTH,ue.width),Re.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ue.height),Re.pixelStorei(H.UNPACK_SKIP_PIXELS,it),Re.pixelStorei(H.UNPACK_SKIP_ROWS,lt),Re.pixelStorei(H.UNPACK_SKIP_IMAGES,Tt);let qn=b.isDataArrayTexture||b.isData3DTexture,fn=V.isDataArrayTexture||V.isData3DTexture;if(b.isDepthTexture){let It=ot.get(b),on=ot.get(V),In=ot.get(It.__renderTarget),jt=ot.get(on.__renderTarget);Re.bindFramebuffer(H.READ_FRAMEBUFFER,In.__webglFramebuffer),Re.bindFramebuffer(H.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let dn=0;dn<ke;dn++)qn&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ot.get(b).__webglTexture,Q,Tt+dn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ot.get(V).__webglTexture,Ie,R+dn)),H.blitFramebuffer(it,lt,it+Ve,lt+Pe,Ke,gt,Ke+Ve,gt+Pe,H.DEPTH_BUFFER_BIT,H.NEAREST);Re.bindFramebuffer(H.READ_FRAMEBUFFER,null),Re.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Q!==0||b.isRenderTargetTexture||ot.has(b)){let It=ot.get(b),on=ot.get(V);Re.bindFramebuffer(H.READ_FRAMEBUFFER,Z),Re.bindFramebuffer(H.DRAW_FRAMEBUFFER,X);for(let In=0;In<ke;In++)qn?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,It.__webglTexture,Q,Tt+In):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,It.__webglTexture,Q),fn?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,on.__webglTexture,Ie,R+In):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,on.__webglTexture,Ie),Q!==0?H.blitFramebuffer(it,lt,it+Ve,lt+Pe,Ke,gt,Ke+Ve,gt+Pe,H.COLOR_BUFFER_BIT,H.NEAREST):fn?H.copyTexSubImage3D(Ye,Ie,Ke,gt,R+In,it,lt,Ve,Pe):H.copyTexSubImage2D(Ye,Ie,Ke,gt,it,lt,Ve,Pe);Re.bindFramebuffer(H.READ_FRAMEBUFFER,null),Re.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else fn?b.isDataTexture||b.isData3DTexture?H.texSubImage3D(Ye,Ie,Ke,gt,R,Ve,Pe,ke,Yt,zn,ue.data):V.isCompressedArrayTexture?H.compressedTexSubImage3D(Ye,Ie,Ke,gt,R,ue.width,ue.height,ke,Yt,ue.data):H.texSubImage3D(Ye,Ie,Ke,gt,R,Ve,Pe,ke,Yt,zn,ue):b.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ie,Ke,gt,Ve,Pe,Yt,zn,ue.data):b.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ie,Ke,gt,ue.width,ue.height,Yt,ue.data):H.texSubImage2D(H.TEXTURE_2D,Ie,Ke,gt,Ve,Pe,Yt,zn,ue);Re.pixelStorei(H.UNPACK_ROW_LENGTH,kn),Re.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ot),Re.pixelStorei(H.UNPACK_SKIP_PIXELS,Wn),Re.pixelStorei(H.UNPACK_SKIP_ROWS,un),Re.pixelStorei(H.UNPACK_SKIP_IMAGES,Cn),Ie===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&H.generateMipmap(Ye),Re.unbindTexture()},this.initRenderTarget=function(b){ot.get(b).__webglFramebuffer===void 0&&dt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?dt.setTextureCube(b,0):b.isData3DTexture?dt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?dt.setTexture2DArray(b,0):dt.setTexture2D(b,0),Re.unbindTexture()},this.resetState=function(){N=0,O=0,G=null,Re.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Lt._getUnpackColorSpace()}};var l1=new Float64Array(1),tE=new Int32Array(l1.buffer);function pd(s,e){if(e===Hf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Go||e===pl){let t=s.getIndex();if(t===null){let r=[],o=s.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Go)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function s0(s){let e=new Map,t=new Map,n=s.clone();return r0(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function r0(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)r0(s.children[n],e.children[n],t)}var Ns=class extends ss{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Sd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new Qu(t,Nt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Qu(t,Nt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ud(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Is.extractUrlBase(e);o=Is.resolveURL(c,this.path)}else o=Is.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Lo(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===u0){try{o[Nt.KHR_BINARY_GLTF]=new Fd(e)}catch(h){i&&i(h);return}r=JSON.parse(o[Nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Hd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case Nt.KHR_MATERIALS_UNLIT:o[h]=new _d;break;case Nt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Od(r,this.dracoLoader);break;case Nt.KHR_TEXTURE_TRANSFORM:o[h]=new Bd;break;case Nt.KHR_MESH_QUANTIZATION:o[h]=new zd;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function c1(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function gn(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},vd=class{constructor(e){this.parser=e,this.name=Nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ce(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],$n);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new tl(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new el(u),c.distance=h;break;case"spot":c=new Qa(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),us(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},_d=class{constructor(){this.name=Nt.KHR_MATERIALS_UNLIT}getMaterialType(){return ns}extendParams(e,t,n){let i=[];e.color=new Ce(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],$n),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,an))}return Promise.all(i)}},yd=class{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=gn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Sd=class{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return gn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=gn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Te(r,r)}return Promise.all(i)}},Md=class{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return gn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=gn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},bd=class{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return gn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=gn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},wd=class{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return gn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=gn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Td=class{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_SHEEN}getMaterialType(e){return gn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=gn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],$n)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,an)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Ad=class{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return gn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=gn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Ed=class{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_VOLUME}getMaterialType(e){return gn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=gn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(r[0],r[1],r[2],$n),Promise.all(i)}},Rd=class{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_IOR}getMaterialType(e){return gn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=gn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Cd=class{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return gn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=gn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(r[0],r[1],r[2],$n),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,an)),Promise.all(i)}},Id=class{constructor(e){this.parser=e,this.name=Nt.EXT_MATERIALS_BUMP}getMaterialType(e){return gn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=gn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Pd=class{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return gn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=gn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Ld=class{constructor(e){this.parser=e,this.name=Nt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Nd=class{constructor(e){this.parser=e,this.name=Nt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Dd=class{constructor(e){this.parser=e,this.name=Nt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Qu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(p),u,h,f,i.mode,i.filter),p})})}else return null}},Ud=class{constructor(e){this.name=Nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Ri.TRIANGLES&&c.mode!==Ri.TRIANGLE_STRIP&&c.mode!==Ri.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,p=[];for(let m of h){let y=new et,g=new D,v=new yn,E=new D(1,1,1),C=new Da(m.geometry,m.material,f);for(let P=0;P<f;P++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,P),l.ROTATION&&v.fromBufferAttribute(l.ROTATION,P),l.SCALE&&E.fromBufferAttribute(l.SCALE,P),C.setMatrixAt(P,y.compose(g,v,E));let w=null;for(let P in l)if(P==="_COLOR_0"){let A=l[P];C.instanceColor=new ws(A.array,A.itemSize,A.normalized)}else if(P!=="TRANSLATION"&&P!=="ROTATION"&&P!=="SCALE"){if(w===null){let x=C.geometry;w=new Dn,w.name=x.name;for(let T in x.attributes)w.setAttribute(T,x.attributes[T]);for(let T in x.morphAttributes)w.morphAttributes[T]=x.morphAttributes[T];x.index!==null&&w.setIndex(x.index),w.morphTargetsRelative=x.morphTargetsRelative;for(let T of x.groups)w.addGroup(T.start,T.count,T.materialIndex);x.boundingBox!==null&&(w.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(w.boundingSphere=x.boundingSphere.clone()),w.drawRange.start=x.drawRange.start,w.drawRange.count=x.drawRange.count,w.userData=Object.assign({},x.userData),C.geometry=w}let A=l[P];w.setAttribute(P,new ws(A.array,A.itemSize,A.normalized))}bn.prototype.copy.call(C,m),this.parser.assignFinalMaterial(C),p.push(C)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},u0="glTF",_l=12,o0={JSON:1313821514,BIN:5130562},Fd=class{constructor(e){this.name=Nt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,_l),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==u0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-_l,r=new DataView(e,_l),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===o0.JSON){let c=new Uint8Array(e,_l+o,a);this.content=n.decode(c)}else if(l===o0.BIN){let c=_l+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Od=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Gd[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Gd[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],p=qo[f.componentType];c[h]=p.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(p){for(let m in p.attributes){let y=p.attributes[m],g=l[m];g!==void 0&&(y.normalized=g)}h(p)},a,c,$n,f)})})}},Bd=class{constructor(){this.name=Nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},zd=class{constructor(){this.name=Nt.KHR_MESH_QUANTIZATION}},eh=class extends is{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,h=(n-t)/u,f=h*h,p=f*h,m=e*c,y=m-c,g=-2*p+3*f,v=p-f,E=1-g,C=v-f+h;for(let w=0;w!==a;w++){let P=o[y+w+a],A=o[y+w+l]*u,x=o[m+w+a],T=o[m+w]*u;r[w]=E*P+C*A+g*x+v*T}return r}},u1=new yn,kd=class extends eh{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return u1.fromArray(r).normalize().toArray(r),r}},Ri={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},qo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},a0={9728:Qt,9729:Zt,9984:zo,9985:su,9986:al,9987:Rn},l0={33071:Mi,33648:mo,10497:Qi},md={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Gd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},sr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},h1={CUBICSPLINE:void 0,LINEAR:Ar,STEP:Tr},gd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function f1(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ir({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:rs})),s.DefaultMaterial}function Dr(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function us(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function d1(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function p1(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function m1(s){let e,t=s.extensions&&s.extensions[Nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+xd(t.attributes):e=s.indices+":"+xd(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+xd(s.targets[n]);return e}function xd(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Vd(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function g1(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var x1=new et,Hd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new c1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?(this.textureLoader=new $a(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new nl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Lo(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Dr(r,a,i),us(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Nt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Is.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=md[i.type],a=qo[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Mn(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=md[i.type],c=qo[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,y,g;if(p&&p!==h){let v=Math.floor(f/p),E="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+v+":"+i.count,C=t.cache.get(E);C||(y=new c(a,v*p,i.count*p/u),C=new wo(y,p/u),t.cache.add(E,C)),g=new To(C,l,f%p/u,m)}else a===null?y=new c(i.count*l):y=new c(a,f,i.count*l),g=new Mn(y,l,m);if(i.sparse!==void 0){let v=md.SCALAR,E=qo[i.sparse.indices.componentType],C=i.sparse.indices.byteOffset||0,w=i.sparse.values.byteOffset||0,P=new E(o[1],C,i.sparse.count*v),A=new c(o[2],w,i.sparse.count*l);a!==null&&(g=new Mn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let x=0,T=P.length;x<T;x++){let Y=P[x];if(g.setX(Y,A[x*l]),l>=2&&g.setY(Y,A[x*l+1]),l>=3&&g.setZ(Y,A[x*l+2]),l>=4&&g.setW(Y,A[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=a0[f.magFilter]||Zt,u.minFilter=a0[f.minFilter]||Rn,u.wrapS=l0[f.wrapS]||Qi,u.wrapT=l0[f.wrapT]||Qi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Qt&&u.minFilter!==Zt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(p,m){t.parse(f,p,m)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let p=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(p),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(f){return new Promise(function(p,m){let y=p;t.isImageBitmapLoader===!0&&(y=function(g){let v=new ln(g);v.needsUpdate=!0,p(v)}),t.load(Is.resolveURL(f,r.path),y,void 0,m)})})}let h=u.then(function(f){return c===!0&&a.revokeObjectURL(l),us(f,o),f.userData.mimeType=o.mimeType||g1(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Nt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Nt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Nt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ro,oi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Eo,oi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ir}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Nt.KHR_MATERIALS_UNLIT]){let h=i[Nt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Ce(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],$n),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,an)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=mn);let u=r.alphaMode||gd.OPAQUE;if(u===gd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===gd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ns&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Te(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==ns&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ns){let h=r.emissiveFactor;a.emissive=new Ce().setRGB(h[0],h[1],h[2],$n)}return r.emissiveTexture!==void 0&&o!==ns&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,an)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),us(h,r),t.associations.set(h,{materials:e}),r.extensions&&Dr(i,h,r),h})}createUniqueName(e){let t=rn.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return c0(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=m1(c),h=i[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[Nt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=c0(new Dn,c,t),c.mode===Ri.TRIANGLE_STRIP?f=f.then(p=>pd(p,pl)):c.mode===Ri.TRIANGLE_FAN&&(f=f.then(p=>pd(p,Go))),i[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?f1(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let p=0,m=u.length;p<m;p++){let y=u[p],g=o[p],v,E=c[p];if(g.mode===Ri.TRIANGLES||g.mode===Ri.TRIANGLE_STRIP||g.mode===Ri.TRIANGLE_FAN||g.mode===void 0){let C=r.isSkinnedMesh===!0,w=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");C&&w===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),v=C&&w?new La(y,E):new Mt(y,E),v.isSkinnedMesh===!0&&v.normalizeSkinWeights()}else if(g.mode===Ri.LINES)v=new Ua(y,E);else if(g.mode===Ri.LINE_STRIP)v=new Rr(y,E);else if(g.mode===Ri.LINE_LOOP)v=new Fa(y,E);else if(g.mode===Ri.POINTS)v=new er(y,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(v.geometry.morphAttributes).length>0&&p1(v,r),v.name=t.createUniqueName(r.name||"mesh_"+e),us(v,r),g.extensions&&Dr(i,v,g),t.assignFinalMaterial(v),h.push(v)}for(let p=0,m=h.length;p<m;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&Dr(i,h[0],r),h[0];let f=new Nn;r.extensions&&Dr(i,f,r),t.associations.set(f,{meshes:e});for(let p=0,m=h.length;p<m;p++)f.add(h[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ln(Wu.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ai(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),us(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new et;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Na(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let p=i.channels[h],m=i.samplers[p.sampler],y=p.target,g=y.node,v=i.parameters!==void 0?i.parameters[m.input]:m.input,E=i.parameters!==void 0?i.parameters[m.output]:m.output;y.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",v)),l.push(this.getDependency("accessor",E)),c.push(m),u.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],p=h[1],m=h[2],y=h[3],g=h[4],v=[];for(let C=0,w=f.length;C<w;C++){let P=f[C],A=p[C],x=m[C],T=y[C],Y=g[C];if(P===void 0)continue;P.updateMatrix&&P.updateMatrix();let F=n._createAnimationTracks(P,A,x,T,Y);if(F)for(let k=0;k<F.length;k++)v.push(F[k])}let E=new Ja(r,void 0,v);return us(E,i),E})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,x1)});for(let p=0,m=h.length;p<m;p++)u.add(h[p]);if(u.userData.pivot!==void 0&&h.length>0){let p=u.userData.pivot,m=h[0];u.pivot=new D().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Ao:c.length>1?u=new Nn:c.length===1?u=c[0]:u=new bn,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),us(u,r),r.extensions&&Dr(n,u,r),r.matrix!==void 0){let h=new et;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Nn;n.name&&(r.name=i.createUniqueName(n.name)),us(r,n),n.extensions&&Dr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let f=l[u];f.parent!==null?r.add(s0(f)):r.add(f)}let c=u=>{let h=new Map;for(let[f,p]of i.associations)(f instanceof oi||f instanceof ln)&&h.set(f,p);return u.traverse(f=>{let p=i.associations.get(f);p!=null&&h.set(f,p)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}sr[r.path]===sr.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(sr[r.path]){case sr.weights:u=Es;break;case sr.rotation:u=Rs;break;case sr.translation:case sr.scale:u=tr;break;default:n.itemSize===1?u=Es:u=tr;break}let h=i.interpolation!==void 0?h1[i.interpolation]:Ar,f=this._getArrayFromAccessor(n);for(let p=0,m=l.length;p<m;p++){let y=new u(l[p]+"."+sr[r.path],t.array,f,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),o.push(y)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Vd(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Rs?kd:eh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function v1(s,e,t){let n=e.attributes,i=new fi;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),a.normalized){let u=Vd(qo[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,l=new D;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],p=f.min,m=f.max;if(p!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(m[2]))),f.normalized){let y=Vd(qo[f.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new ri;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function c0(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=Gd[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Lt.workingColorSpace!==$n&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Lt.workingColorSpace}" not supported.`),us(s,e),v1(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?d1(s,e.targets,t):s})}var th={white:["\u3057\u308D","#f3efe8","#d6cfc6"],cream:["\u30AF\u30EA\u30FC\u30E0","#f2e3c6","#fff8ea"],pink:["\u30D4\u30F3\u30AF","#f3cdd2","#fff3f1"],blue:["\u307F\u305A\u3044\u308D","#c6dbe6","#f4fafc"],green:["\u307F\u3069\u308A","#cfdcc8","#f3f8ea"],lavender:["\u3075\u3058","#dccfe8","#f8f3fd"],sand:["\u3059\u306A","#d8bf92","#b8945f"],brown:["\u3061\u3083","#c39b7c","#e6cdb4"],navy:["\u3088\u305E\u3089","#5a6a96","#f4e2a2"],milk:["\u30DF\u30EB\u30AF","#f8ead9","#ffffff"]};var h0=[["\u3061\u3073\u3056\u304B\u306A",32,86,306,295],["\u3074\u304B\u3074\u304B\u30B3\u30A4",319,56,604,303],["\u3077\u304B\u3077\u304B\u30AF\u30E9\u30B2",643,54,901,317],["\u3075\u308B\u3044\u306A\u304C\u3050\u3064",947,54,1196,309],["\u304D\u3044\u308D\u3044\u30D2\u30C8\u30C7",21,342,285,602],["\u3042\u304B\u3044\u30AB\u30CB\u3055\u3093",315,363,599,597],["\u306B\u3058\u3044\u308D\u30D5\u30A3\u30C3\u30B7\u30E5",619,343,916,602],["\u3082\u3082\u3044\u308D\u30D1\u30FC\u30EB",941,344,1231,611],["\u307E\u3093\u307E\u308B\u30D5\u30B0",16,635,297,887],["\u30A6\u30A4\u30F3\u30AF\u305F\u3053",321,638,597,891],["\u307F\u3069\u308A\u306E\u3053\u304C\u3081",620,660,913,882],["\u304A\u3072\u308B\u306D\u30E9\u30C3\u30B3",938,635,1237,891],["\u304A\u3046\u3055\u307E\u30BF\u30C4\u30CE\u30B3",43,907,265,1224],["\u307B\u3057\u305E\u3089\u304F\u3058\u3089",290,922,594,1203],["\u3055\u304F\u3089\u30A6\u30FC\u30D1\u30FC",604,949,903,1210],["\u3064\u304D\u3042\u304B\u308A\u30D9\u30BF",924,918,1236,1217]];var f0={heya:{bed:[[-1.099,-1.547,0],[1.099,1.534,1.915]],moon:[[-.18,-.179,0],[.18,.179,.12]],cloud:[[-1.119,-.66,0],[1.12,.72,.099]],w_bed:[[-1.433,-.37,1.22],[1.433,0,3.935]],w_empty:[[-.77,-.27,1.5],[.77,0,3.5]],w_study:[[-1.27,-.27,1.45],[1.27,0,3.95]],w_bath:[[-.68,-.407,1.643],[.92,0,3.58]],s_bed:[[-.95,-.495,-.679],[.95,0,.58]],tub:[[-1.223,-.755,.002],[1.223,.755,1.015]],shower:[[-.333,-1.089,0],[.333,.173,4.006]],towels:[[-.92,-.44,-1.4],[.92,0,1.035]],dado:[[-2.56,-2.994,.28],[2.994,2.56,1.65]],desk:[[-1.25,-.529,0],[1.25,.46,1.12]],chair:[[-.401,-.4,-.002],[.401,.518,1.438]],books:[[-.95,-.26,0],[.95,.24,1.56]],lamp:[[-.392,-.204,0],[.195,.204,.96]],tart:[[-.345,-.343,0],[.345,.343,.419]],mug:[[-.138,-.144,0],[.24,.137,.25]],magnet:[[-.301,-.079,-.255],[.332,.005,.257]],vase:[[-.209,-.179,0],[.27,.238,.785]],bread:[[-.407,-.407,-.021],[.407,.407,.544]],wreath:[[-1.09,-.162,-.589],[1.09,-.023,.41]],boots:[[-.26,-.245,0],[.26,.195,.45]],fmat:[[-.798,-.844,0],[.86,.844,.107]],tulip:[[-.2,-.164,0],[.235,.164,1.048]],keydish:[[-.226,-.226,0],[.226,.226,.068]],starcush:[[-.418,-.112,.014],[.418,.21,.81]],teddy:[[-.334,-.368,-.004],[.334,.233,.86]],ehon:[[-.32,-.23,0],[.32,.23,.103]],alarm:[[-.197,-.112,-.008],[.197,.085,.549]],night:[[-.42,-.422,0],[.42,.34,.88]],duck:[[-.192,-.29,.009],[.192,.22,.43]],soap:[[-.205,-.205,0],[.205,.205,.169]],bottle:[[-.216,-.114,0],[.225,.139,.448]],bstool:[[-.36,-.36,-.003],[.36,.36,.627]],tbasket:[[-.347,-.347,-.021],[.347,.347,.397]],openbook:[[-.36,-.294,0],[.36,.25,.085]],pencil:[[-.133,-.122,0],[.141,.114,.524]],globe:[[-.22,-.258,0],[.218,.215,.618]],clock:[[-.35,-.126,-.35],[.35,0,.35]],potted:[[-.475,-.495,0],[.511,.452,1.334]],frame:[[-.28,-.068,-.35],[.28,0,.35]],rrug:[[-1.09,-1.09,0],[1.09,1.09,.08]],basket:[[-.451,-.428,-.021],[.451,.428,.465]],stool:[[-.355,-.353,-.003],[.355,.353,.67]],flight:[[-.28,-.279,0],[.28,.279,2.245]]},kitchen:{k_memo:[[1.12,1.511,.82],[1.45,1.525,2.169]],k_bread:[[-2.42,-1.42,.96],[-1.98,-.82,1.19]],k_fruit:[[1.05,-1.35,.92],[1.85,-.55,1.254]],k_stool1:[[.14,-1.789,-.004],[.72,-1.211,.645]],k_stool2:[[1.06,-2.619,-.004],[1.64,-2.041,.645]],k_mat:[[-1.539,-.65,0],[-.701,.95,.03]],k_frame:[[1.95,2.494,1.85],[2.55,2.56,2.45]]},genkan:{g_mat:[[-.22,1.14,0],[1.62,2.14,.045]],g_vase:[[-2.403,.841,1.3],[-2.031,1.238,2.291]],g_dish:[[-2.31,.161,1.3],[-1.99,.479,1.35]],g_photo:[[-2.301,-.68,1.299],[-2.192,-.22,1.715]],g_mirror:[[-2.56,-.32,2.16],[-2.484,.92,3.4]],g_hooks:[[-2.27,2.165,1.67],[-.72,2.56,2.965]],g_umb:[[2.16,1.761,0],[2.68,2.279,1.373]],g_boots:[[-1.521,-.098,.02],[-.98,.26,.38]],g_rug:[[-.25,-2.7,.2],[1.65,-1.66,.252]],g_slip:[[-1.557,-1.89,.192],[-1.143,-1.535,.287]]}};var Vt=2.56,Ur=2.94,Ci=(s,e,t)=>Math.max(e,Math.min(t,s)),Ds=s=>Number.isFinite(s)?s:0,Us=s=>-(s??0)*Math.PI/4,M1=(s,e="heya")=>{let[t,n]=f0[e][s];return{x:[t[0],n[0]],z:[-n[1],-t[1]],y:[t[2],n[2]]}},mt={};function nn(s,e,t={},n="heya"){let i=M1(s,n),r=e==="wall"||e==="magnet",o=n!=="heya",a=o?r&&t.face==="left"?[-Vt,(i.y[0]+i.y[1])/2,(i.z[0]+i.z[1])/2]:r?[(i.x[0]+i.x[1])/2,(i.y[0]+i.y[1])/2,t.plane??-Vt]:[(i.x[0]+i.x[1])/2,i.y[0],(i.z[0]+i.z[1])/2]:[0,0,0],l=t.face==="left";mt[s]={kind:e,file:n,pivot:a,face:"right",hx:(i.x[1]-i.x[0])/2,hz:(i.z[1]-i.z[0])/2,h:i.y[1]-(r?a[1]:i.y[0]),cx:o?0:(i.x[0]+i.x[1])/2,cz:o?0:(i.z[0]+i.z[1])/2,w:l?(i.z[1]-i.z[0])/2:(i.x[1]-i.x[0])/2,hy:[a[1]-i.y[0],i.y[1]-a[1]],round:!1,turns:!r,...t}}var ih=(...s)=>s;nn("bed","floor",{top:{y:.8,x:[-.74,.74],z:[-.55,1.3]},solid:.72});nn("moon","small",{round:!0,lamp:[0,.4,0,1]});nn("cloud","floor",{low:!0});nn("tub","floor",{round:!0,top:{y:1,r:.62,sx:1.45},solid:1});nn("shower","floor",{solid:0,hx:.33,hz:.14,cz:-.03,free:!0});nn("desk","floor",{top:{y:1.12,x:[-1.2,1.2],z:[-.42,.44]},solid:1.12,hollow:.55});nn("chair","floor",{solid:.72,hollow:.6});nn("books","floor",{top:{y:1.56,x:[-.9,.9],z:[-.2,.2]}});nn("lamp","small",{hx:.18,hz:.18,cx:0,round:!0,lamp:[-.21,.74,0,1],solid:.1});for(let s of ih("w_bed","w_empty","w_study","w_bath"))nn(s,"wall",{window:!0,fixY:0});nn("s_bed","wall",{shade:.3,top:{y:0,x:[-.86,.86],z:[.1,.36],wall:!0}});nn("towels","wall");nn("dado","fixed");for(let s of ih("tart","mug","vase","bread","tulip","keydish","duck","soap","globe","pencil","potted"))nn(s,"small",{round:!0});mt.mug.hx=.14;mt.vase.hx=mt.vase.hz=.15;mt.tulip.hx=mt.tulip.hz=.15;mt.potted.hx=mt.potted.hz=.3;for(let s of ih("starcush","teddy","ehon","alarm","bottle","openbook","boots"))nn(s,"small");mt.starcush.hx=.3;for(let s of ih("starcush","teddy","boots"))Object.assign(mt[s],{round:!0,solid:mt[s].h*.62});nn("magnet","magnet");nn("wreath","wall",{arch:!0});nn("clock","wall");nn("frame","wall");nn("fmat","floor",{low:!0,round:!0});nn("rrug","floor",{low:!0,round:!0});nn("night","floor",{top:{y:.88,x:[-.38,.38],z:[-.32,.36]}});nn("bstool","floor",{round:!0,hollow:.5,top:{y:.63,r:.3}});nn("stool","floor",{round:!0,hollow:.5,top:{y:.67,r:.29}});nn("tbasket","floor",{round:!0});nn("basket","floor",{round:!0});nn("flight","floor",{round:!0,solid:.1,lamp:[0,1.95,0,1.5]});var Vn=(s,e,t,n)=>nn(s,e,n,t);Vn("k_mat","floor","kitchen",{low:!0});Vn("k_fruit","small","kitchen",{round:!0});Vn("k_stool1","floor","kitchen",{round:!0,hollow:.5,top:{y:.64,r:.27}});Vn("k_stool2","floor","kitchen",{round:!0,hollow:.5,top:{y:.64,r:.27}});Vn("k_bread","small","kitchen",{solid:.18,hollow:.7});Vn("k_frame","wall","kitchen",{});Vn("k_memo","magnet","kitchen",{plane:-1.525});Vn("g_rug","floor","genkan",{low:!0});Vn("g_mat","floor","genkan",{low:!0});Vn("g_boots","small","genkan",{});Vn("g_slip","floor","genkan",{low:!0});Vn("g_vase","small","genkan",{round:!0});Vn("g_dish","small","genkan",{round:!0});Vn("g_photo","small","genkan",{});Vn("g_mirror","wall","genkan",{face:"left"});Vn("g_hooks","wall","genkan",{});Vn("g_umb","floor","genkan",{round:!0});function d0(s,e,t){mt[s]??={kind:"small",file:"plush",pivot:[0,0,0],face:"right",hx:e,hz:e*.5,h:t,cx:0,cz:0,w:e,hy:[0,t],round:!0,plush:!0,floorOnly:e>.5,turns:!0,solid:0}}var Jt=mt,Wt=(s,e,t,n,i=0)=>({on:s,x:e,z:n,y:t,r:i}),Sl={kitchen:{koron:[-.85,1.72,.74],with:["k_mat","k_fruit","k_bread","k_stool1","k_stool2","k_frame","k_memo"],tops:{counterL:{y:.96,x:[-2.5,-1.78],z:[-2.5,1.74],holes:[[-2.5,-1.7,-.62,.62]]},counterR:{y:.96,x:[-1.78,-.78],z:[-2.5,-1.78]},table:{y:.92,c:[1.45,.95],r:.86},shelf1:{y:2.5,x:[-2.5,-2.12],z:[-1.7,1.5],full:!0},shelf2:{y:3.18,x:[-2.5,-2.12],z:[-1.7,1.5],full:!0}},block:[[-Vt,-1.66,-Vt,1.84],[-1.7,.62,-Vt,-1.62],[.58,1.72,-Vt,-1.44],{c:[1.45,.95],r:.8}],door:[[-1.05,.75,2.35,3]],walls:{left:[[-1.9,1.8,0,3.75]],right:[[-Vt,1.75,0,2.62],[-1.9,.6,0,3.3],[2,2.5,2.95,3.4]]},solid:[[-Vt,-1.7,-Vt,1.76,.96],[-1.7,.6,-Vt,-1.7,.96],[.66,1.62,-Vt,-1.56,2.4],[1.05,1.85,.55,1.35,.1,1]],fridge:{x:[.72,1.56],y:[.35,2.25],z:-1.525},place:{tart:Wt("counterL",-2.12,0,-1.25),mug:Wt("table",.52,0,.22),vase:Wt("counterL",-2.1,0,-2.05),bread:Wt("counterR",-1.15,0,-2.1),magnet:{on:"fridge",u:1.14,y:2.05},k_fruit:null}},genkan:{koron:[.35,.1,.86],with:["g_rug","g_mat","g_boots","g_slip","g_vase","g_dish","g_photo","g_mirror","g_hooks","g_umb"],step:{z:1.35,y:.2},tops:{chest:{y:1.3,x:[-2.48,-1.88],z:[-1.5,.9]}},block:[[-Vt,-1.78,-1.62,1.02],[-Vt,3,1.18,1.44]],door:[[-.3,1.72,-Vt,-.55]],solid:[[-Vt,-1.84,-1.55,.95,1.3],[-Vt,3,1.35,3,.2]],arch:{u:.7,y:2.99},walls:{left:[[-1.6,1,0,1.5]],right:[[-.36,1.76,0,3.35],[2,2.5,2.95,3.4]]},place:{boots:Wt("floor",2.42,0,-1.15),fmat:Wt("floor",2.06,0,2.15),tulip:Wt("chest",-2.18,0,-.55),keydish:Wt("chest",-2.18,0,.05),wreath:{on:"right",u:.7,y:2.99}}},empty:{koron:[-.6,1,.82],with:["w_empty"],place:{w_empty:{on:"left",u:.35,y:0}}},bed:{koron:[-1.12,1.92,.74],with:["bed","moon","cloud","w_bed","s_bed"],place:{bed:Wt("floor",.3,0,-.98),moon:Wt("s_bed",.62,0,.22),cloud:Wt("floor",1.62,0,1.72,1),w_bed:{on:"left",u:.55,y:0},s_bed:{on:"right",u:-1.05,y:3.05},night:Wt("floor",1.98,0,-2.1),teddy:Wt("floor",2.4,0,-1.1,7),starcush:Wt("bed",.35,0,.1),ehon:Wt("bed",-.35,0,.75,1),alarm:Wt("night",.05,0,.02)}},bath:{koron:[-1.12,1.92,.74],with:["tub","shower","towels","w_bath"],extra:["dado"],place:{tub:Wt("floor",.42,0,-1.4),shower:Wt("floor",-.35,0,-2.36),towels:{on:"left",u:.15,y:2.45},w_bath:{on:"right",u:1.65,y:0},duck:Wt("tub",.3,0,.12),bottle:Wt("bstool",0,0,0),bstool:Wt("floor",2.2,0,.45),soap:Wt("floor",1.5,0,.55),tbasket:Wt("floor",2.45,0,-2.05)}},study:{koron:[.35,1.75,.74],with:["desk","chair","books","lamp","w_study"],place:{desk:Wt("floor",-2.02,0,-.05,6),chair:Wt("floor",-1.1,0,.25,6),books:Wt("floor",.8,0,-2.26),lamp:Wt("desk",-.92,0,-.08,6),w_study:{on:"left",u:.05,y:0},openbook:Wt("desk",.05,0,.06),pencil:Wt("desk",.55,0,-.2),globe:Wt("books",.45,0,0),clock:{on:"right",u:.8,y:3.4},potted:Wt("floor",2.38,0,-1.75)}}},b1={flight:[2.35,-1.95],basket:[2.35,.55],stool:[1.75,-.55],rrug:[1.05,1.55],potted:[2.3,-1.2],night:[2.1,-2.1],teddy:[2.4,1.5],starcush:[.6,2.4],bstool:[1.9,1.9],tbasket:[2.4,2.3],boots:[-.2,2.5],fmat:[1,1.6]},w1={frame:{on:"right",u:2.3,y:3.1},clock:{on:"right",u:-1.6,y:3.9},wreath:{on:"right",u:0,y:4.1}},Xo=(s,e,t)=>{let n=Math.cos(e),i=Math.sin(e);return{x:s[0]+t.cx*n+t.cz*i,z:s[1]-t.cx*i+t.cz*n,hx:t.hx,hz:t.hz,c:n,n:i,round:t.round}},yl=s=>Array.isArray(s)?{x:(s[0]+s[1])/2,z:(s[2]+s[3])/2,hx:(s[1]-s[0])/2,hz:(s[3]-s[2])/2,c:1,n:0,round:!1}:{x:s.c[0],z:s.c[1],hx:s.r,hz:s.r,c:1,n:0,round:!0},T1=(s,e,t)=>{let n=e-s.x,i=t-s.z;return[n*s.c-i*s.n,n*s.n+i*s.c]};function Fs(s,e,t=.03){if(s.round&&!e.round)return Fs(e,s,t);if(e.round){let[n,i]=T1(s,e.x,e.z),r=(e.hx+e.hz)/2;return s.round?Math.hypot(n,i)<(s.hx+s.hz)/2+r-t:Math.hypot(n-Ci(n,-s.hx,s.hx),i-Ci(i,-s.hz,s.hz))<r-t}for(let[n,i]of[[s,e],[e,s]])for(let r of[0,1]){let o=r?[n.n,n.c]:[n.c,-n.n],a=l=>Math.abs(l.c*o[0]-l.n*o[1])*l.hx+Math.abs(l.n*o[0]+l.c*o[1])*l.hz;if(Math.abs((s.x-e.x)*o[0]+(s.z-e.z)*o[1])>a(s)+a(e)-t)return!1}return!0}var Wd=(s,e)=>{let t=Math.abs(Math.cos(e)),n=Math.abs(Math.sin(e));return s.round?[Math.max(s.hx,s.hz),Math.max(s.hx,s.hz)]:[s.hx*t+s.hz*n,s.hx*n+s.hz*t]},nh=class{constructor(e){this.type=e,this.R=Sl[e],this.present=new Set,this.saved={}}set(e,t){this.present=new Set(e.filter(n=>mt[n])),this.saved={};for(let[n,i]of Object.entries(t??{})){let r=this.check(n,i);r&&(this.saved[n]=r)}this.seat()}seat(){let e=this.kept??{};this.kept={},this.guess={},this.deep=!0;for(let t of this.present){let n=mt[t];if(this.saved[t]||n.kind==="fixed"||n.file!=="heya"&&n.file!=="plush"||this.R.with.includes(t))continue;let i=this.fallback(t);i&&i.on!=="floor"&&i.u===void 0&&!this.top(i.on)&&(i=null);let r=e[t],o=r&&(r.on==="floor"||r.u!==void 0||this.top(r.on))&&this.clear(t,r)?r:this.nearest(t,i??{on:"floor",x:.9,z:1.7,r:0});o&&(this.saved[t]=this.kept[t]={...o})}this.deep=!1}has(e){return this.present.has(e)}top(e){let t=this.R.tops?.[e];return t||(this.has(e)?mt[e]?.top:null)}check(e,t){let n=mt[e];return!n||n.kind==="fixed"||!t?null:n.kind==="magnet"?t.on==="fridge"&&this.R.fridge?this.wallFit(e,{on:"fridge",u:Ds(t.u),y:Ds(t.y)}):["left","right"].includes(t.on)&&!this.R.fridge?this.wallFit(e,{on:t.on,u:Ds(t.u),y:Ds(t.y)}):null:n.kind==="wall"?["left","right"].includes(t.on)?this.wallFit(e,{on:t.on,u:Ds(t.u),y:Ds(t.y)}):null:t.on!=="floor"&&(n.kind==="floor"||n.floorOnly||!(this.R.tops?.[t.on]||mt[t.on]?.top)||t.on===e)?null:{on:t.on,x:Ci(Ds(t.x),-4,4),z:Ci(Ds(t.z),-4,4),r:Math.round(Ds(t.r))&7}}fallback(e){let t=mt[e],n=this.R.place?.[e];if(n&&(n.on==="floor"||n.u!==void 0||this.top(n.on))){if(n.u!==void 0)return{on:n.on,u:n.u,y:n.y};let r={on:n.on,x:n.x,z:n.z,r:n.r};return this.R.tops?.[n.on]&&(this.R.tops[n.on].c?r.x+=0:r.x=n.x),r}if(t.file!=="heya"&&t.file!=="plush"){let[r,o,a]=t.pivot;if(t.kind==="magnet")return{on:"fridge",u:r,y:o};if(t.kind==="wall")return{on:t.face,u:t.face==="left"?a:r,y:o};for(let[l,c]of Object.entries(this.R.tops??{}))if(Math.abs(c.y-o)<.08){if(c.c&&Math.hypot(r-c.c[0],a-c.c[1])<c.r+.1)return{on:l,x:r-c.c[0],z:a-c.c[1],r:0};if(c.x&&r>c.x[0]-.2&&r<c.x[1]+.2&&a>c.z[0]-.2&&a<c.z[1]+.2)return{on:l,x:r,z:a,r:0}}return{on:"floor",x:r,z:a,r:0}}if(t.kind==="magnet")return this.R.fridge?{on:"fridge",u:1.14,y:2}:{on:"right",u:1.2,y:2.4};if(t.kind==="wall")return t.arch&&this.R.arch?{on:"right",...this.R.arch}:{...w1[e]??{on:"right",u:0,y:3}};let i=b1[e];return i?{on:"floor",x:i[0],z:i[1],r:0}:null}spot(e){let t=this.saved[e];if(t&&(t.on==="floor"||t.u!==void 0||this.top(t.on)&&!this.loop(e,t.on)))return t;let n=this.fallback(e);return n&&(n.on==="floor"||n.u!==void 0||this.top(n.on))?mt[e].file!=="heya"||this.R.with.includes(e)?n:this.auto(e,n):this.auto(e,null)}loop(e,t){for(let n=t,i=0;n&&i<6;i++){if(n===e)return!0;n=this.saved[n]?.on}return!1}auto(e,t){this.guess??={};let n=[...this.present].join()+JSON.stringify(this.saved),i=this.guess[e];if(i&&i.key===n)return i.s;if(this.deep)return t??{on:"floor",x:0,z:1,r:0};this.deep=!0;let r=this.nearest(e,t??{on:"floor",x:.9,z:1.7,r:0})??t??{on:"floor",x:0,z:1,r:0};return this.deep=!1,this.guess[e]={key:n,s:r},r}floorY(e){let t=this.R.step;return t&&e>t.z?t.y:0}pose(e){let t=mt[e];if(t.kind==="fixed")return{p:[0,0,0],yaw:0,ground:0};let n=this.spot(e);if(n.on==="fridge")return{p:[n.u,n.y,this.R.fridge.z],yaw:0,wall:"right",ground:0};if(n.u!==void 0){let u=t.fixY??n.y;return{p:n.on==="left"?[-Vt,u,n.u]:[n.u,u,-Vt],yaw:n.on===t.face?0:n.on==="left"?Math.PI/2:-Math.PI/2,wall:n.on,ground:0}}let i=t.plush?0:Us(n.r);if(n.on==="floor"){let u=this.floorY(n.z);return{p:[n.x,u,n.z],yaw:i,ground:u,flip:n.r&1}}let r=this.R.tops?.[n.on];if(r)return{p:[n.x+(r.c?.[0]??0),r.y,n.z+(r.c?.[1]??0)],yaw:i,ground:r.y,flip:n.r&1};let o=this.pose(n.on),a=Math.cos(o.yaw),l=Math.sin(o.yaw),c=o.p[1]+mt[n.on].top.y;return{p:[o.p[0]+n.x*a+n.z*l,c,o.p[2]-n.x*l+n.z*a],yaw:t.plush?0:i+o.yaw,ground:c,on:n.on,flip:n.r&1}}children(e){return[...this.present].filter(t=>mt[t]?.kind==="small"&&this.spot(t).on===e)}clear(e,t){let n=mt[e];if(n.kind==="wall"||n.kind==="magnet")return this.wallClear(e,t);let i=n.plush?0:Us(t.r),r=Xo([t.x,t.z],i,n),[o,a]=Wd(n,i);if(t.on==="floor"){if(r.x-o<-Vt-.01||r.z-a<-Vt-.01||r.x+o>Ur+.08||r.z+a>Ur+.08)return!1;let l=this.R.step;if(l&&r.z-a<l.z&&r.z+a>l.z-.02&&!(n.low&&r.z-a>l.z-.1))return!1;if(n.free)return!0;for(let c of this.R.block??[])if(Fs(r,yl(c)))return!1;if(!n.low&&!n.plush){for(let c of this.R.door??[])if(Fs(r,yl(c)))return!1}if(n.plush){for(let c of this.R.door??[])if(Fs(r,yl(c)))return!1}}else if(!this.fits(e,t))return!1;for(let l of this.present){if(l===e||!mt[l]||mt[l].kind==="wall"||mt[l].kind==="magnet"||mt[l].kind==="fixed"||mt[l].free)continue;let c=this.saved[l]??(this.deep?this.R.with.includes(l)?this.fallback(l):null:this.spot(l));if(!c||c.on!==t.on)continue;let u=mt[l];if(!(u.low!==n.low&&(u.low||n.low))){if(u.low&&n.low&&t.on==="floor"){if(Fs(r,Xo([c.x,c.z],Us(c.r),u),.5))return!1;continue}if(Fs(r,Xo([c.x,c.z],u.plush?0:Us(c.r),u)))return!1}}return!0}fits(e,t){let n=mt[e],i=this.top(t.on);if(!i||i.full)return!1;let[r,o]=Wd(n,Us(t.r)),a=t.x+n.cx,l=t.z+n.cz,c=.72;return i.r?Math.hypot(a/(i.sx??1),l)+Math.max(r,o)*c<=i.r+.02:a-r*c<i.x[0]-.02||a+r*c>i.x[1]+.02||l-o*c<i.z[0]-.02||l+o*c>i.z[1]+.02?!1:!(i.holes??[]).some(u=>Fs(Xo([t.x,t.z],Us(t.r),n),yl(u)))}wallFit(e,t){let n=mt[e];if(t.on==="fridge"){let o=this.R.fridge;return{on:"fridge",u:Ci(t.u,o.x[0]+n.w*.6,o.x[1]-n.w*.6),y:Ci(t.y,o.y[0]+n.hy[0]*.6,o.y[1]-n.hy[1]*.6)}}if(n.arch&&this.R.arch&&t.on==="right"&&Math.abs(t.u-this.R.arch.u)<1.1)return{on:"right",...this.R.arch};let i=-Vt+n.w+.04,r=2.96-n.w;return{on:t.on,u:r<i?.2:Ci(t.u,i,r),y:n.fixY??Ci(t.y,.34+n.hy[0],5.02-n.hy[1])}}wallClear(e,t){if(t.on==="fridge")return!0;let n=mt[e],i=n.fixY??t.y,r=[t.u-n.w,t.u+n.w,i-n.hy[0],i+n.hy[1]],o=(a,l,c=.02)=>a[0]<l[1]-c&&a[1]>l[0]+c&&a[2]<l[3]-c&&a[3]>l[2]+c;return n.arch&&this.R.arch&&t.on==="right"&&t.u===this.R.arch.u?!0:(this.R.walls?.[t.on]??[]).some(a=>o(r,a))?!1:![...this.present].some(a=>{let l=mt[a];if(a===e||l?.kind!=="wall")return!1;let c=this.saved[a]??(this.deep&&!this.R.with.includes(a)?null:this.fallback(a));if(!c||c.on!==t.on)return!1;let u=l.fixY??c.y;return o(r,[c.u-l.w,c.u+l.w,u-l.hy[0],u+l.hy[1]])})}nearest(e,t){let n=mt[e];if(this.clear(e,t))return t;if(t.u!==void 0){if(t.on==="fridge")return t;let r=null,o=99;for(let a of["left","right"])for(let l=-Vt+n.w+.05;l<=2.96-n.w;l+=.1)for(let c=n.fixY??.34+n.hy[0];c<=(n.fixY??5.02-n.hy[1]);c+=n.fixY!==void 0?9:.14){let u={on:a,u:l,y:c},h=Math.hypot(l-t.u,c-t.y)+(a===t.on?0:5);h<o&&this.wallClear(e,u)&&(o=h,r=u)}return r}let i=(r,o,a,l,c,u)=>{let h=null,f=99;for(let p=o;p<=a;p+=u)for(let m=l;m<=c;m+=u){let y=Math.hypot(p-t.x,m-t.z);if(y<f){let g={on:r,x:p,z:m,r:t.r};this.clear(e,g)&&(f=y,h=g)}}return h};if(t.on!=="floor"){let r=this.top(t.on);if(r){let a=r.r?i(t.on,-r.r*(r.sx??1),r.r*(r.sx??1),-r.r,r.r,.06):i(t.on,r.x[0],r.x[1],r.z[0],r.z[1],.06);if(a)return a}let o=this.pose0(t);if(t={on:"floor",x:o[0],z:o[1],r:t.r},this.clear(e,t))return t}return i("floor",-Vt,Ur,-Vt,Ur,.1)}pose0(e){let t=this.R.tops?.[e.on];if(t)return[e.x+(t.c?.[0]??0),e.z+(t.c?.[1]??0)];if(!this.has(e.on))return[e.x,e.z];let n=this.pose(e.on),i=Math.cos(n.yaw),r=Math.sin(n.yaw);return[n.p[0]+e.x*i+e.z*r,n.p[2]-e.x*r+e.z*i]}find(e,t,n,i=0){let r=mt[e],o=(p,m)=>{let y=(m-t[p])/n[p];return[t[0]+n[0]*y,t[1]+n[1]*y,t[2]+n[2]*y]};if(r.kind==="magnet"&&this.R.fridge){let p=o(2,this.R.fridge.z);return this.wallFit(e,{on:"fridge",u:p[0],y:p[1]})}if(r.kind==="wall"||r.kind==="magnet"){let p=o(0,-Vt),m=o(2,-Vt),y=p[2]>-Vt&&p[2]<3,g=m[0]>-Vt&&m[0]<3,v=y&&(!g||p[2]>m[0])?"left":"right",E=v==="left"?p:m;return this.wallFit(e,{on:v,u:v==="left"?E[2]:E[0],y:E[1]})}if(r.kind==="small"&&!r.floorOnly){let p=[...Object.entries(this.R.tops??{}).filter(m=>!m[1].full).map(([m,y])=>[m,y,y.y]),...[...this.present].filter(m=>m!==e&&mt[m].top&&!this.loop(e,m)).map(m=>[m,mt[m].top,this.pose(m).p[1]+mt[m].top.y])].sort((m,y)=>y[2]-m[2]);for(let[m,y,g]of p){let v=o(1,g),E,C;if(this.R.tops?.[m])E=v[0]-(y.c?.[0]??0),C=v[2]-(y.c?.[1]??0);else{let P=this.pose(m),A=Math.cos(P.yaw),x=Math.sin(P.yaw),T=v[0]-P.p[0],Y=v[2]-P.p[2];E=T*A-Y*x,C=T*x+Y*A}let w=Math.min(r.hx,.22)*.72;if(y.r){let P=y.sx??1,A=Math.hypot(E/P,C);if(A<y.r+.16){let x=Math.max(0,y.r-w),T=A>x?x/Math.max(A,1e-4):1;return{on:m,x:E*T,z:C*T,r:i}}}else if(E>y.x[0]-.16&&E<y.x[1]+.16&&C>y.z[0]-.16&&C<y.z[1]+.16)return{on:m,x:Ci(E,y.x[0]+w,Math.max(y.x[0]+w,y.x[1]-w)),z:Ci(C,y.z[0]+Math.min(w,(y.z[1]-y.z[0])/2),Math.max((y.z[0]+y.z[1])/2,y.z[1]-w)),r:i}}}let a=this.R.step,l=o(1,0);if(a){let p=o(1,a.y);p[2]>a.z&&(l=p)}let[c,u]=Wd(r,Us(i)),h=Ci(l[0],-Vt+c+.02,Ur-c),f=Ci(l[2],-Vt+u+.02,Ur-u);return a&&Math.abs(f-a.z)<u+.05&&(f=f>a.z||r.hz*2>1.3&&f>a.z-.3?Math.min(Ur-u,a.z+u+.06):Math.max(-Vt+u+.02,a.z-u-.06)),{on:"floor",x:h,z:f,r:i}}settle(e,t){let n=this.saved[e]??this.spot(e),i=this.nearest(e,n);return i?(this.saved[e]=i,!0):(t?this.saved[e]=t:delete this.saved[e],!1)}turn(e){let t=mt[e];if(!t?.turns||t.round&&!t.lamp&&!t.plush&&t.file==="heya"&&t.low)return!1;let n=this.spot(e);for(let i=1;i<8;i++){let r=this.nearest(e,{...n,r:n.r+i&7});if(r&&Math.hypot(r.x-n.x,r.z-n.z)<1.2&&r.on===n.on)return this.saved[e]=r,!0}return!1}koron(){let[e,t,n]=this.R.koron,i=u=>({x:u[0],z:u[1],hx:1.05*n,hz:1.05*n,c:1,n:0,round:!0}),r=[...(this.R.block??[]).map(yl),...[...this.present].filter(u=>!mt[u].low&&!mt[u].free&&["floor","small"].includes(mt[u].kind)&&this.spot(u).on==="floor").map(u=>{let h=this.spot(u);return Xo([h.x,h.z],mt[u].plush?0:Us(h.r),mt[u])})],o=u=>r.filter(h=>Fs(i(u),h,.1)).length,a=[e,t],l=o(a)*9;if(l)for(let u=-1.6;u<=1.95;u+=.15)for(let h=-1.5;h<=(this.R.step?.3:1.95);h+=.15){let f=o([u,h])*9+Math.hypot(u-e,h-t);f<l-1e-6&&(l=f,a=[u,h])}let c=[...this.present].filter(u=>mt[u].low&&this.spot(u).on==="floor"&&Fs(i(a),Xo([this.spot(u).x,this.spot(u).z],Us(this.spot(u).r),mt[u]),.5));return{x:a[0],y:this.floorY(a[1])+(c.length?.06:.02),z:a[1],scale:n}}casters(e){let t=[];for(let n of this.present){let i=mt[n];if(!i||i.kind==="fixed"||i.window||i.free||i.solid===0||e?.has(n))continue;let{p:r,yaw:o,wall:a}=this.pose(n);if(a){let h=i.face==="left"?i.hz:i.hx,f=i.face==="left"?i.hx:i.hz,p=r[1]+(i.hy[1]-i.hy[0])/2,m=a==="left";t.push({id:n,c:m?[-Vt+f,p,r[2]]:[r[0],p,r[2]+f],h:m?[f*.8,(i.hy[0]+i.hy[1])/2*.8,h*.84]:[h*.84,(i.hy[0]+i.hy[1])/2*.8,f*.8],yaw:0,round:!1,k:i.shade??.34});continue}if(i.low)continue;let l=i.solid??i.h,c=Math.cos(o),u=Math.sin(o);t.push({id:n,c:[r[0]+i.cx*c+i.cz*u,r[1]+l/2,r[2]-i.cx*u+i.cz*c],h:[i.hx*.94,l/2,i.hz*.94],yaw:o,round:i.round,k:i.hollow??1})}return t.sort((n,i)=>i.h[0]*i.h[2]-n.h[0]*n.h[2]).slice(0,24)}};var qt=2.56,sn=(s,e,t)=>Math.max(e,Math.min(t,s)),rt={rug:{kind:"floor",pivot:[-.12,0,.55],r:2.05,low:!0},table:{kind:"floor",pivot:[1.62,0,-1.2],r:.98,top:1,topR:.82},dresser:{kind:"floor",pivot:[-.98,0,-2.1],r:1,box:[1,.42],top:1.36},star:{kind:"floor",pivot:[2.22,0,1.05],r:.74},pillows:{kind:"floor",pivot:[-1.5,0,1.75],r:.86},bow:{kind:"floor",pivot:[-1.75,0,.2],r:.54,at:[.85,2.32]},zabuton:{kind:"floor",pivot:[-1.7,0,1.9],r:1.18,at:[-.1,.86],low:!0,turns:!0,scale:[1.78,1.2,1.78]},andon:{kind:"small",pivot:[2.45,0,2.3],r:.27,home:"floor",at:[2.62,.02]},wagashi:{kind:"small",pivot:[1.96,1,-.84],r:.3,home:"floor",at:[1.9,1.95]},kagami:{kind:"small",pivot:[-.55,0,-.35],r:.27,home:"floor",at:[-2.1,-1.5]},kadomatsu:{kind:"floor",pivot:[-.6,0,2.2],r:.34,at:[-.8,2.58]},shimenawa:{kind:"wall",pivot:[2.2,2.1,-qt],face:"right",w:.32,h:[.66,.34],at:[1.5,4.2]},kakejiku:{kind:"wall",pivot:[1.5,1.66,-qt],face:"right",w:.5,h:[.94,1.06]},bunny:{kind:"small",pivot:[.98,2.88,-2.17],r:.36,home:"low"},dome:{kind:"small",pivot:[-.05,3.85,-2.17],r:.36,home:"up"},shelf_books:{kind:"small",pivot:[1.95,2.88,-2.155],r:.33,home:"low"},candle:{kind:"small",pivot:[2.35,2.88,-2.16],r:.18,home:"low"},diffuser:{kind:"small",pivot:[.55,3.85,-2.16],r:.17,home:"up"},plant:{kind:"shelf",pivot:[-1.5,3.85,-2.15],r:.4,home:"up"},prints:{kind:"wall",pivot:[-qt,2.5,-1.63],face:"left",w:.7,h:[.62,.86]},vine:{kind:"wall",pivot:[2.45,4.62,-qt],face:"right",w:.5,h:[1.6,.2]},garland:{kind:"wall",pivot:[.2,4.93,-qt],face:"right",w:2.36,h:[.48,.06]},curtain:{kind:"fixed",pivot:[0,0,0]},door:{kind:"wall",pivot:[0,0,0],face:"right",w:.6,h:[0,2.1],fixY:0}},A1=[[2.35,2.5],[1.65,2.6],[.95,2.6],[.25,2.62],[-.45,2.62],[-1.15,2.6],[2.6,1.75],[2.6,1.05],[2.62,.35],[-1.85,2.6],[-2.15,1.9],[-2.15,1.2],[-2.15,.5],[2.42,-.6],[2.62,-1.45],[1.62,1.75]],E1=[[2.2,1.5],[-1.75,1.95],[2.2,.1],[1.3,2.2],[-1.75,.55],[-.2,2.25]];for(let s=0;s<64;s++){let e=s&15,t=!!(s&16),n=!!(s&32),[,i,r,o,a]=h0[e],l=(e===13?1.4:.98)*(t?e===13?1.65:1.9:1)/Math.max(o-i,a-r);rt["p"+s]={kind:"small",huge:t,pivot:[0,0,0],r:(e===13?.54:.38)*(t?1.7:1),home:"floor",at:t?E1[(e+(n?3:0))%6]:A1[n?(e+8)%16:e],sprite:{iro:n,x:i-4,y:r-4,w:o-i+8,h:a-r+8,W:(o-i+8)*l,H:(a-r+8)*l}}}var R1={tart:[1.2,2.2],mug:[.7,2.5],magnet:["right",1.35,2.55],vase:[2.3,2],bread:[1.7,2.5],wreath:["right",-.3,4.35],boots:[2.55,.4],fmat:[1.5,1.9],tulip:[2.55,1.3],keydish:[.2,2.6],starcush:[-1.9,.9],teddy:[2.3,2.3],ehon:[-.6,2.5],alarm:[-1.2,2.5],night:[2.4,-.2],duck:[1.1,2.6],soap:[-.9,2.7],bottle:[2.6,1.8],bstool:[-2,2.5],tbasket:[-2.1,1.6],openbook:[1.9,1.7],pencil:[2.6,.9],globe:[2.5,2.6],clock:["right",2.35,3.7],potted:[-2.1,2.45],frame:["left",-2,3.9],rrug:[1.6,1.7],basket:[2.3,1],stool:[1.3,2.4],flight:[-2.15,-1.6]};for(let[s,e]of Object.entries(R1)){let t=Jt[s];rt["h_"+s]=typeof e[0]=="string"?{kind:"wall",pivot:[0,0,0],face:"right",w:t.w,h:t.hy,at:[e[1],e[2]],more:!0}:{kind:t.kind==="floor"?"floor":"small",pivot:[0,0,0],r:Math.max(t.hx,t.hz)*(t.round?1:.9),home:"floor",at:e,more:!0,...t.low?{low:!0}:{}},e[0]==="left"&&(rt["h_"+s].on="left")}var Ml={up:{y:3.85,x:[-2.25,.5],z:[-qt,-1.8]},low:{y:2.88,x:[.2,2.68],z:[-qt,-1.8]}},C1={x:-.1,z:.86},mi=1.16,Fr=s=>Number.isFinite(s)?s:0;function I1(s){let e={};if(!s||typeof s!="object")return e;for(let[t,n]of Object.entries(s)){if(!n||typeof n!="object")continue;if(t==="koron"){e.koron={x:sn(Fr(n.x),-qt,3),z:sn(Fr(n.z),-qt,3)};continue}let i=rt[t];!i||i.kind==="fixed"||!(i.kind==="wall"?["left","right"]:i.kind==="floor"||i.huge?["floor"]:i.kind==="shelf"?["up","low"]:["up","low","table","dresser","floor"]).includes(n.on)||(e[t]=i.kind==="wall"?{on:n.on,u:sn(Fr(n.u),-qt,3),y:sn(Fr(n.y),0,5.4)}:{on:n.on,x:sn(Fr(n.x),-4,4),z:sn(Fr(n.z),-4,4),r:Math.round(Fr(n.r))&7})}return e}var sh=class{constructor(){this.present=new Set,this.saved={},this.away=!1}set(e,t){this.present=new Set(e),this.saved=I1(t)}has(e){return this.present.has(e)}fallback(e){let t=rt[e],[n,i,r]=t.pivot;if(e==="door"){let o=t.w>.8;return{on:"right",u:this.has("dresser")?o?1.72:2.3:o?-1.44:-1.7,y:0}}return t.kind==="wall"?{on:t.on??t.face,u:t.at?.[0]??(t.face==="left"?r:n),y:t.at?.[1]??i}:e==="dome"&&this.has("dresser")?{on:"dresser",x:-.38,z:0,r:0}:e==="kagami"&&this.has("dresser")?{on:"dresser",x:.52,z:0,r:0}:e==="wagashi"&&this.has("table")?{on:"table",x:.34,z:.36,r:0}:{on:t.home??"floor",x:t.at?.[0]??n,z:t.at?.[1]??r,r:0}}placeDoor(){this.door=null;let e=rt.door.w,t=e<.8,n=this.saved.door??this.fallback("door"),i=t?2:2.1,r=[];for(let u of this.present){let h=rt[u];if(!(u==="door"||!h)){if(h.kind==="wall"){let f=this.spot(u);f.y-h.h[0]<i-.1&&r.push([f.on,f.u,h.w])}else if(u==="dresser"){let f=this.spot(u),[p,m]=this.floorR(u,this.pose(u).yaw);f.on==="floor"&&(f.z-m<-qt+.5&&r.push(["right",f.x,p]),f.x-p<-qt+.5&&r.push(["left",f.z,m]))}}}let o=(u,h)=>!r.some(f=>f[0]===u&&Math.abs(h-f[1])<e*(t?1:.86)+f[2]-.04)&&!(u==="left"&&Math.abs(h-.8)<1.42+e),a=null,l=99,c=(u,h)=>{let f=(u===n.on?0:6)+Math.abs(h-n.u);f<l&&o(u,h)&&(l=f,a={on:u,u:h,y:0})};if(c(n.on,n.u),!a||l>0)for(let u of["right","left"])for(let h=-qt+e+.02;h<=2.95-e;h+=.06)c(u,h);this.doorFits=!!a,this.door=a??this.fallback("door")}spot(e){if(e==="door"&&this.door)return this.door;let t=this.saved[e];return!t||(t.on==="table"||t.on==="dresser")&&!this.has(t.on)?this.fallback(e):t}pose(e){let t=rt[e];if(t.kind==="fixed")return{p:[0,0,0],yaw:0};let n=this.spot(e),i=t.fixY??n.y;if(t.kind==="wall")return{p:n.on==="left"?[-qt,i,n.u]:[n.u,i,-qt],yaw:n.on===t.face?0:n.on==="right"?-Math.PI/2:Math.PI/2,wall:n.on};let r=-(n.r??0)*Math.PI/4;if(n.on==="table"||n.on==="dresser"){let o=this.pose(n.on),a=Math.cos(o.yaw),l=Math.sin(o.yaw);return{p:[o.p[0]+n.x*a+n.z*l,rt[n.on].top,o.p[2]-n.x*l+n.z*a],yaw:t.sprite?0:r+o.yaw,flip:n.r&1}}return{p:[n.x,n.on==="floor"?0:Ml[n.on].y,n.z],yaw:t.sprite?0:r,flip:n.r&1}}koron(){return this.saved.koron??C1}children(e){return[...this.present].filter(t=>rt[t]?.kind==="small"&&this.spot(t).on===e)}floorR(e,t){let n=rt[e];if(!n.box)return[n.r,n.r];let i=Math.abs(Math.cos(t)),r=Math.abs(Math.sin(t));return[n.box[0]*i+n.box[1]*r,n.box[0]*r+n.box[1]*i]}find(e,t,n,i=0){let r=rt[e],o=(u,h)=>{let f=(h-t[u])/n[u];return[t[0]+n[0]*f,t[1]+n[1]*f,t[2]+n[2]*f]};if(r.kind==="wall"){let u=o(0,-qt),h=o(2,-qt),f=u[2]>-qt&&u[2]<3,p=h[0]>-qt&&h[0]<3,m=f&&(!p||u[2]- -qt>h[0]- -qt)?"left":"right",y=m==="left"?u:h,g=m==="left"?y[2]:y[0],v={on:m,u:sn(g,-qt+r.w+.06,2.94-r.w),y:sn(y[1],.34+r.h[0],5.02-r.h[1])};return r.fixY!==void 0&&(v.y=r.fixY),e!=="garland"&&m==="left"&&Math.abs(v.u-.8)<1.46+r.w&&v.y-r.h[0]<4.75&&(v.u=sn(.8-1.46-r.w,-qt+r.w+.02,3)),v}if(r.kind!=="floor"&&!r.huge){for(let u of["up","low"]){let h=Ml[u],f=o(1,h.y);if(f[0]>h.x[0]-.35&&f[0]<h.x[1]+.35&&f[2]>h.z[0]-.5&&f[2]<h.z[1]+.45)return{on:u,x:sn(f[0],h.x[0]+r.r*.8,h.x[1]-r.r*.8),z:sn(f[2],h.z[0]+r.r+.02,Math.max(h.z[0]+r.r+.02,h.z[1]-r.r*.85)),r:i}}if(r.kind==="shelf"){let u=o(1,3.4),h=u[0]>.35?"low":"up",f=Ml[h];return{on:h,x:sn(u[0],f.x[0]+r.r,f.x[1]-r.r),z:-2.15,r:i}}for(let u of["dresser","table"]){if(!this.has(u))continue;let h=this.pose(u),f=o(1,rt[u].top),p=Math.cos(h.yaw),m=Math.sin(h.yaw),y=f[0]-h.p[0],g=f[2]-h.p[2],v=y*p-g*m,E=y*m+g*p;if(u==="table"){let C=Math.hypot(v,E),w=rt.table.topR;if(C<w+.3){let P=Math.max(0,w-r.r*.8),A=C>P?P/C:1;return{on:u,x:v*A,z:E*A,r:i}}}else if(Math.abs(v)<1.2&&Math.abs(E)<.65)return{on:u,x:sn(v,-1+r.r,1-r.r),z:sn(E,-.4+r.r,.4-r.r)||0,r:i}}}let a=o(1,0),[l,c]=this.floorR(e,-i*Math.PI/4);return{on:"floor",x:sn(a[0],-qt+l+.06,2.97-l),z:sn(a[2],-qt+c+.06,2.97-c),r:i}}koronAt(e,t){let n=-e[1]/t[1];return{x:sn(e[0]+t[0]*n,-qt+mi+.1,3-mi),z:sn(e[2]+t[2]*n,-qt+mi+.1,3-mi)}}fitKoron(e=[]){let t=mi*.92,n=this.koron(),i=[...this.present].filter(h=>!["wall","fixed"].includes(rt[h].kind)&&!rt[h].low&&this.spot(h).on==="floor").map(h=>{let f=this.spot(h),p=-(f.r??0)*Math.PI/4;return{x:f.x,z:f.z,r:rt[h].r*.9,box:rt[h].box,c:Math.cos(p),n:Math.sin(p)}}),r=(h,f)=>i.reduce((p,m)=>{let y=h-m.x,g=f-m.z;if(!m.box)return p+Math.max(0,t+m.r-Math.hypot(y,g)-.02);let v=y*m.c-g*m.n,E=y*m.n+g*m.c;return p+Math.max(0,t-Math.hypot(v-sn(v,-m.box[0],m.box[0]),E-sn(E,-m.box[1],m.box[1]))-.02)},0),o=e.filter(h=>this.has(h)&&rt[h].kind==="small"&&this.spot(h).on==="floor").map(h=>this.spot(h)),a=(h,f)=>o.filter(p=>{let m=(h+f-p.x-p.z)*.707;return m>0&&m<3.1&&Math.abs(h-f-p.x+p.z)*.707<1.45}).length,l=(h,f)=>r(h,f)*9+a(h,f)*5,c=n,u=l(n.x,n.z);if(!u)return!1;for(let h=-qt+mi+.1;h<=3-mi;h+=.12)for(let f=-qt+mi+.1;f<=3-mi;f+=.12){let p=l(h,f)+Math.hypot(h-n.x,f-n.z);p<u&&(u=p,c={x:h,z:f})}return c===n?!1:(this.saved.koron={x:c.x,z:c.z},!0)}settle(e){let t=e==="koron"?{...this.koron(),on:"floor"}:{...this.spot(e)},n=rt[e];if(e!=="koron"&&(n.kind==="wall"||n.low))return;let i=e==="koron"?mi*.92:n.r*.9,r=[...this.present].filter(o=>o!==e&&rt[o].kind!=="wall"&&rt[o].kind!=="fixed"&&!rt[o].low&&this.spot(o).on===t.on).map(o=>{let a=this.spot(o);return{x:a.x,z:a.z,r:rt[o].r*.9,box:rt[o].box,sprite:rt[o].sprite,yaw:-(a.r??0)*Math.PI/4}});e!=="koron"&&t.on==="floor"&&!this.away&&r.push({...this.koron(),r:mi*.92}),t.on==="table"&&r.push({x:-.3,z:.18,r:.34},{x:.3,z:-.3,r:.22});for(let o=0;o<24;o++){let a=!1;for(let l of r){let c=t.x-l.x,u=t.z-l.z,h=(i+l.r)*(n?.sprite&&l.sprite?.6:1),f=Math.hypot(c,u);if(l.box||n?.box){let m=l.box?l:{box:n.box,yaw:-(t.r??0)*Math.PI/4},y=l.box?i:l.r,g=Math.cos(m.yaw),v=Math.sin(m.yaw),E=l.box?1:-1,C=E*(c*g-u*v),w=E*(c*v+u*g),P=C-sn(C,-m.box[0],m.box[0]),A=w-sn(w,-m.box[1],m.box[1]);f=Math.hypot(P,A),h=y,f<1e-4?(c=0,u=E,f=.001):(c=E*(P*g+A*v),u=E*(-P*v+A*g))}if(f>=h-.002)continue;f<1e-4&&(c=1,u=.3,f=1.04);let p=(h-Math.min(f,h))/Math.max(f,.001);t.x+=c*p,t.z+=u*p,a=!0}if(t.on==="floor"){let[l,c]=e==="koron"?[mi,mi]:this.floorR(e,-(t.r??0)*Math.PI/4);t.x=sn(t.x,-qt+l+.06,2.97-l),t.z=sn(t.z,-qt+c+.06,2.97-c)}else if(Ml[t.on]){let l=Ml[t.on];t.x=sn(t.x,l.x[0]+n.r*.8,l.x[1]-n.r*.8),t.z=sn(t.z,l.z[0]+n.r*.8,-1.8)}else if(t.on==="dresser")t.x=sn(t.x,-1+n.r,1-n.r),t.z=sn(t.z,-.4+n.r,.4-n.r)||0;else if(t.on==="table"){let l=Math.hypot(t.x,t.z),c=rt.table.topR-n.r*.5;l>c&&(t.x*=c/l,t.z*=c/l)}if(!a)break}e==="koron"?this.saved.koron={x:t.x,z:t.z}:this.saved[e]=t}};var rr={at:[.2,.5700000000000001,1.33],scale:.58,up:.4,door:[1.54,.38,-1.22]},Os={at:[.35,.02,.1],scale:.86,door:[.7,.02,-2.05],entry:[-.6,.2,2.75],floor:.2,edge:1.35,lamps:[[2.25,3.05,-2.2,.42],[.7,2.3,-1.9,.8]]},or=["kitchen","room","genkan","soto"],bl=["room","genkan","kitchen"],p0={kitchen:{at:[-.85,.02,1.72],scale:.74,doors:{room:[-.15,.02,2.8]},lamps:[[2.25,3.05,-2.2,.42],[.6,1.5,.5,.22]],wall:"#f8ecd6",keep:[.55,1.75,-2.555,-1.3],back:{x:1.14,w:.44,h:2.42,c:"#a3cbbc"},cell:{x:1,z:0,r:0}},room:{scale:.96,doors:{kitchen:[-1.3,.02,2.7]},cell:{x:0,z:0,r:0}},genkan:{at:Os.at,scale:Os.scale,doors:{room:Os.entry,soto:Os.door},lamps:Os.lamps,keep:[-.35,1.75,-2.555,-2.1],back:{x:.7,w:.99,h:2.22,arch:!0,c:"#c99a68"},wall:"#f5ead7",cell:{x:0,z:1,r:0}},soto:{at:rr.at,scale:rr.scale,doors:{genkan:rr.door}}},qd="varying vec3 vN; void main(){ vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",Xd=`uniform vec3 uSky, uSun, uSunDir, uC; varying vec3 vN; void main(){ vec3 n = normalize(vN); vec3 c = uC * (uSky * (.66 + .30 * n.y) + uSun * max(0., dot(n, uSunDir)) * .8); c = mix(c, 1. - .28 * exp(-(c - .72) / .28), step(.72, c)); gl_FragColor = vec4(c, 1.);
  #include <colorspace_fragment>
}`,wl=`varying vec2 vUv; varying vec3 vR, vN;
#ifdef LEAF
varying vec3 vC;
#endif
void main(){ vUv = uv; vR = position; vN = normal;
#ifdef LEAF
  vC = color.rgb;
#endif
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,rh=`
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
}`,m0=`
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
}`,g0=`attribute vec4 aSeed; uniform float uT, uAmb, uPx; varying float vA, vS; varying float vK;
void main(){ float u = fract(aSeed.x + uT * (.055 + .035 * aSeed.y)); vec3 p = vec3(-2.7 + aSeed.z * 3.2 + u * 2.2, 4.4 - u * 4.6, -2.8 + aSeed.w * 3.0 + u * 1.6); p.x += sin(uT * 1.1 + aSeed.y * 40.) * .22; p.z += cos(uT * .9 + aSeed.x * 40.) * .18;
  vA = smoothstep(0., .08, u) * (1. - smoothstep(.86, 1., u)) * uAmb; vS = uT * (1.2 + aSeed.y) + aSeed.z * 9.; vK = aSeed.w; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); gl_PointSize = uPx * (.11 + .06 * aSeed.y); }`,x0=`uniform vec3 uSky, uSun; varying float vA, vS, vK;
void main(){ vec2 p = (gl_PointCoord - .5) * 2.; float c = cos(vS), s = sin(vS); p = mat2(c, s, -s, c) * p; p.y *= 1.5 + .7 * sin(vS * 1.7); float r = length(p * vec2(1. + .35 * p.x, 1.)), a = (1. - smoothstep(.72, .9, r)) * vA; if (a < .01) discard;
  gl_FragColor = vec4(mix(vec3(.93, .50, .60), vec3(1., .78, .82), vK) * (uSky + uSun * .7), a);
  #include <colorspace_fragment>
}`,v0="varying vec2 vUv; varying vec3 vP; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",_0=`uniform sampler2D tP; uniform vec3 uSky, uSun, uWin; uniform vec3 uLampPos[2], uLampCol[2]; varying vec2 vUv; varying vec3 vP;
void main(){ vec4 t = texture2D(tP, vUv); float a = smoothstep(.35, .72, t.a); if (a < .02) discard; vec3 l = uSky * 1.0 + uSun * .42 + uWin * .08; for (int i = 0; i < 2; i++){ vec3 d = uLampPos[i] - vP; l += uLampCol[i] * 2.6 / (2.6 + dot(d, d)); }
  gl_FragColor = vec4(min(t.rgb * l, 1.), a);
  #include <colorspace_fragment>
}`,Yd="varying vec2 vUv; void main(){ float r = length(vUv - .5) * 2.; gl_FragColor = vec4(.16, .08, .05, .42 * (1. - smoothstep(.15, 1., r))); }";var y0=52,P1=8,L1=5,N1=8,D1=14,S0="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",U1="varying float vZ; varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vec4 v = viewMatrix * w; vZ = -v.z; gl_Position = projectionMatrix * v; }",Kd="vec2 pack(float v){ v = clamp(v, 0., .9999) * 255.; return vec2(floor(v) / 255., fract(v)); } float unpack(vec2 p){ return (floor(p.x * 255. + .5) + p.y) / 255.; }",F1=`uniform float uId; varying float vZ; varying vec3 vW; ${Kd} void main(){ gl_FragColor = vec4(pack(vZ / 30.), uId / 255., 1.); }`,M0="varying vec3 vP, vN; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = vec4(uv * 2. - 1., 0., 1.); }",O1=`
uniform sampler2D tDepth; uniform mat4 uProj; uniform vec3 uDir; uniform float uId, uMode, uW, uPick; varying vec3 vP, vN; ${Kd}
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
}`,B1=`
uniform sampler2D tSky, tSun, tWin, tAcc; varying vec2 vUv;
void main(){
  vec4 a = texture2D(tAcc, vUv);
  if (a.g < .002) for (int i = 0; i < 16; i++){ float t = float(i) * .7854, r = i < 8 ? 1. : 2.2; vec4 b = texture2D(tAcc, vUv + vec2(cos(t), sin(t)) * r / 1024.); if (b.g > .002) { a = b; break; } }
  float sky = a.g > .002 ? 1. - .92 * clamp(a.r / a.g, 0., 1.) : 1.; if (a.g <= .002) a.ba = vec2(1.);
  gl_FragColor = vec4(texture2D(tSky, vUv).r * sqrt(max(sky, 0.)), texture2D(tSun, vUv).r * sqrt(clamp(a.b, 0., 1.)), texture2D(tWin, vUv).r * sqrt(clamp(a.a, 0., 1.)), 1.);
}`,z1=`
uniform sampler2D tFace[6]; uniform vec3 uAt; uniform float uGain, uShadow; uniform vec4 uOut; varying vec3 vP, vN; ${Kd}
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
}`,k1="uniform sampler2D tA; varying vec2 vUv; void main(){ vec4 a = texture2D(tA, vUv); if (a.a < .5) for (int i = 0; i < 16; i++){ float t = float(i) * .7854, r = i < 8 ? 1. : 2.2; vec4 b = texture2D(tA, vUv + vec2(cos(t), sin(t)) * r / 1024.); if (b.a > .5) { a = b; break; } } gl_FragColor = vec4(a.rgb, 1.); }";function b0({renderer:s,tex:e,receivers:t,sunDir:n,winDir:i}){let r=[],o=j=>(r.push(j),j),a={minFilter:Qt,magFilter:Qt,generateMipmaps:!1,colorSpace:Un},l=!!(s.extensions.get("EXT_color_buffer_float")||s.extensions.get("EXT_color_buffer_half_float")),c={generateMipmaps:!0,minFilter:Rn,magFilter:Zt,depthBuffer:!1,colorSpace:Un},u=o(new En(2048,2048,c)),h=o(new En(1024,1024,c)),f=o(new En(512,512,a)),p=o(new En(1024,1024,{...a,type:pi,depthBuffer:!1})),m=o(new En(1024,1024,{...a,depthBuffer:!1})),y=Array.from({length:6},()=>o(new En(256,256,a))),g=j=>o(new ai({blending:Ps,side:mn,depthTest:!1,depthWrite:!1,...j})),v={transparent:!0,blending:Bo,blendSrc:Oi,blendDst:Oi,blendSrcAlpha:Oi,blendDstAlpha:Oi},E=new Fi,C=new Fi,w=new Fi,P=new Fi,A={tDepth:{value:f.texture},uProj:{value:new et},uDir:{value:new D},uMode:{value:0},uW:{value:1}},x={tFace:{value:y.map(j=>j.texture)},uAt:{value:new D},uGain:{value:1},uShadow:{value:1},uOut:{value:new pt}},T=t.map(({mesh:j,id:se,glow:xe})=>{let pe={mesh:j,id:se,glow:xe,list:[]},ge=($e,He)=>{let ut=new Mt(j.geometry,He);return ut.frustumCulled=!1,ut.matrixAutoUpdate=!1,ut.matrixWorldAutoUpdate=!1,$e.add(ut),pe.list.push(ut),ut};return pe.cast=ge(se?E:C,g({vertexShader:U1,fragmentShader:F1,uniforms:{uId:{value:se||200}},depthTest:!0,depthWrite:!0})),xe||(pe.recv=ge(w,g({vertexShader:M0,fragmentShader:O1,uniforms:{...A,uId:{value:se}},...v})),pe.lamp=ge(P,g({vertexShader:M0,fragmentShader:z1,uniforms:x,...v}))),pe}),Y=new Mt(o(new jn(2,2)),null);Y.frustumCulled=!1;let F=new Fi;F.add(Y);let k=new Ai(-1,1,1,-1,0,1),te=g({vertexShader:S0,fragmentShader:B1,uniforms:{tSky:{value:e.sky},tSun:{value:e.sun},tWin:{value:e.win},tAcc:{value:p.texture}}}),q=g({vertexShader:S0,fragmentShader:k1,uniforms:{tA:{value:m.texture}}}),Z=new Ai(-4.6,4.6,4.6,-4.6,0,30),X=new Ln(90,1,.02,30),N=new D(.2,2.3,.2),O=new D,G=new Ce(0,0,0),z=[];for(let j=0;j<y0;j++){let se=(j+.5)/y0*.97+.02,xe=j*2.39996,pe=Math.sqrt(1-se*se);z.push([0,new D(Math.cos(xe)*pe,se,Math.sin(xe)*pe),1])}let ie=(j,se,xe,pe)=>{let ge=new D().crossVectors(j,new D(0,1,0)).normalize(),$e=new D().crossVectors(j,ge);for(let He=0;He<se;He++){let ut=He*2.39996,ht=Math.sqrt((He+.5)/se)*xe;z.push([pe,j.clone().addScaledVector(ge,Math.cos(ut)*ht).addScaledVector($e,Math.sin(ut)*ht).normalize(),1/se])}};ie(n,P1,.085,1),ie(i,L1,.025,2);let re=[[[1,0,0],[0,1,0]],[[-1,0,0],[0,1,0]],[[0,1,0],[0,0,1]],[[0,-1,0],[0,0,-1]],[[0,0,1],[0,1,0]],[[0,0,-1],[0,1,0]]],he=o(new js(new Uint8Array(4),1,1));he.needsUpdate=!0;let me=-1,K=[],oe=new Set,Se=!l,Ae=(j,se,xe,pe)=>{s.setRenderTarget(j),pe&&(s.setClearColor(0,0),s.clear()),s.render(se,xe)};function ve(j){let se=s.autoClear;s.autoClear=!1;try{j()}finally{s.setRenderTarget(null),s.autoClear=se,s.setClearColor(0,0)}}function ze(){for(let j of T)for(let se of j.list)se.matrixWorld.copy(j.mesh.matrix),se.visible=j.id===0||j.mesh.visible&&!oe.has(j.id)}function Ct(){s.setRenderTarget(m),s.setClearColor(0,0),s.clear();let j=K.filter(se=>!oe.has(se.id));x.uGain.value=0,x.uShadow.value=0,x.uOut.value.set(0,0,0,1),x.uAt.value.set(0,9,0),Ae(m,P,k,!1);for(let se of j){if(x.uAt.value.copy(se.at),x.uGain.value=se.gain,x.uShadow.value=se.shadow?1:0,x.uOut.value.set(se.ch===0?1:0,se.ch===1?1:0,se.ch===2?1:0,0),se.shadow){let xe=T.filter(pe=>pe.id===se.id&&(pe.glow||se.selfHide));for(let pe of xe)pe.cast.visible=!1;X.position.copy(se.at),re.forEach(([pe,ge],$e)=>{X.up.set(...ge),X.lookAt(O.set(...pe).add(se.at)),X.updateMatrixWorld(),Ae(y[$e],E,X,!0),Ae(y[$e],C,X,!1)});for(let pe of xe)pe.cast.visible=pe.mesh.visible&&!oe.has(pe.id)}Ae(m,P,k,!1)}Y.material=q,Ae(h,F,k,!0)}function Ue(){ze(),s.setRenderTarget(p),s.setClearColor(0,0),s.clear(),me=0}function We(j){for(;j>0&&me<z.length;j--,me++){let[se,xe,pe]=z[me];Z.position.copy(N).addScaledVector(xe,D1),Z.up.set(0,1,0),Math.abs(xe.y)>.98&&Z.up.set(1,0,0),Z.lookAt(N),Z.updateMatrixWorld(),Z.updateProjectionMatrix(),Ae(f,E,Z,!0),A.uProj.value.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),A.uDir.value.copy(xe),A.uMode.value=se,A.uW.value=pe,Ae(p,w,k,!1)}return me>=z.length?(Y.material=te,Ae(u,F,k,!0),Ct(),me=-1,!0):!1}function yt(){s.setRenderTarget(p),s.setClearColor(0,0),s.clear(),te.uniforms.tAcc.value=he,Y.material=te,Ae(u,F,k,!0),ze(),Ct()}return{light:u,lamp:h,get busy(){return me>=0},refresh(j,se,xe=!1){if(K=j,oe=new Set(se??[]),Se){ve(yt);return}ve(()=>{Ue(),xe&&We(999)})},step(){if(me<0)return!1;let j;return ve(()=>{j=We(N1)}),j},dispose(){for(let j of r)j.dispose()}}}var hs=24,G1=new D(0,1,0),V1=new D(.6496,.3949,.6496),w0={mint:"#b9dcc8",berry:"#f2b9c4",sky:"#bfd7ea",lav:"#d6c6ea",cream:"#f6e6c4",white:"#f6f2ea",sage:"#a9bfa2",honey:"#e2b878"},Zd={cab:[.4331,.6651,.5655],fridge:[.4586,.7061,.5997],panel:[.4191,.5367,.3958],door:[.2376,.4028,.3409],dado:[1,1,1]},H1={c_lav:["#f0e8ee","#cdbce0"],c_blue:["#eff0ee","#bccfe6"],c_apricot:["#fbf1df","#f0c092"],c_pink:["#faede6","#edbdc0"],c_mint:["#f3f3e6","#b7d5c3"]},W1={kitchen:[[.9245,.8676,.7584],[.4478,.6587,.567]],genkan:[[.8508,.78,.6675],[.6305,.3937,.2949]]},q1=`uniform mat4 uRoomInv; varying vec2 vUv; varying vec3 vR, vN, vL;
void main(){ vUv = uv; vL = position; mat4 m = uRoomInv * modelMatrix; vR = (m * vec4(position, 1.)).xyz; vN = normalize(mat3(m) * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,oh="uniform float uClip; uniform vec4 uKeep; bool cut(vec3 p){ return p.y > uClip && !(p.y < 3.4 && p.x > uKeep.x && p.x < uKeep.y && p.z > uKeep.z && p.z < uKeep.w); }",ah=`c = mix(c, 1. - .28 * exp(-(c - .72) / .28), step(.72, c)); gl_FragColor = vec4(c, 1.);
#include <colorspace_fragment>
`,X1=`
uniform sampler2D tA, tS, tU; uniform vec3 uSky, uSun, uWin, uSunDir, uMul; uniform float uOn, uShadowOn, uFlat; uniform vec4 uShadow, uL1, uL2; varying vec2 vUv; varying vec3 vR, vN, vL; ${oh}
uniform vec4 uBoxA[${hs}], uBoxB[${hs}]; uniform vec2 uBoxC[${hs}]; uniform int uBoxN, uSelf; uniform vec4 uPane, uPaneB, uLamp[3];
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
  for (int i = 0; i < ${hs}; i++){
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
  for (int i = 0; i < ${hs}; i++){ if (i >= uBoxN) break; if (i == uSelf) continue; vec4 A = uBoxA[i], B = uBoxB[i]; vec3 v = P - A.xyz, e = d; mat2 r = mat2(A.w, B.w, -B.w, A.w); v.xz = r * v.xz; e.xz = r * e.xz; m *= 1. - through(v, e, B.xyz, uBoxC[i].x) * uBoxC[i].y; }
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
  ${ah}}`,T0=`uniform vec3 uSky, uSun, uDay; uniform float uOn; varying vec3 vR, vN, vL; ${oh} void main(){ if (cut(vR)) discard; vec3 day = uDay * (uSky * .8 + uSun * .5), on = vec3(1.05, .80, .42);
#ifdef ROUND
  { vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N; float nv = clamp(dot(N, vec3(.6496, .3949, .6496)), 0., 1.); day *= vec3(1.) - vec3(.16, .22, .34) * pow(1. - nv, 1.4) - .10 * max(0., -N.y); on = mix(vec3(1., .72, .32), vec3(1.06, .92, .62), pow(nv, .8)); }
#endif
  vec3 c = mix(day, on, min(1., uOn * 1.5)); ${ah}}`,Y1=`uniform vec3 uSky, uSun, uSunDir; uniform float uOn; varying vec3 vR, vN, vL; ${oh}
void main(){ if (cut(vR)) discard; vec3 N = normalize(vN), V = vec3(.6496, .3949, .6496); float f = pow(1. - clamp(dot(N, V), 0., 1.), 1.8), k = max(0., dot(N, uSunDir)); vec3 tint = mix(vec3(.80, .89, .98), vec3(.98, .90, .97), .5 + .5 * sin(vL.x * 9. + vL.z * 7. + N.x * 2.)), c = mix(vec3(.93, .965, 1.), tint, .35 + .5 * f) * (uSky * (.80 + .16 * N.y) + uSun * (.18 + k * .36) + vec3(1., .66, .34) * uOn * .24);      // \u6CE1\uFF1A\u3046\u3059\u3044\u8679\u8272\u304C\u307E\u3056\u3063\u305F\u3001\u3084\u308F\u3089\u304B\u3044\u767D
  c += (uSky + uSun) * (smoothstep(.955, .99, dot(N, normalize(uSunDir + V))) * .40 + f * .10); ${ah}}`,K1=`uniform vec3 uSky, uSun, uTop, uBot; uniform float uStars; varying vec3 vR, vN, vL; ${oh} float h1(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
void main(){ if (cut(vR)) discard; vec2 p = vec2(vL.x, vL.y); vec3 g = mix(vec3(.38, .56, .16), vec3(.90, .88, .46), smoothstep(1.6, 3.7, p.y + .25 * sin(p.x * 2.3)));                  // \u7A93\u306E\u5916\uFF1A\u307C\u3093\u3084\u308A\u3057\u305F\u5EAD\u306E\u6728\u3082\u308C\u65E5
  for (int k = 0; k < 2; k++){ float s = k == 0 ? 3.1 : 5.3; vec2 q = p * s + float(k) * 7.3, id = floor(q), f = fract(q) - .5; float r = .26 + .20 * h1(id + 3.), e = 1. - smoothstep(r - .16, r + .04, length(f - (vec2(h1(id), h1(id + 9.)) - .5) * .34)); float w = h1(id + 5.); g = mix(g, w > .55 ? vec3(1., .97, .74) : w > .25 ? vec3(.74, .82, .34) : vec3(.36, .56, .20), e * .55); }
  float l = dot(uSky + uSun * .6, vec3(.3, .5, .2)); vec3 c = g * (uSky * .66 + uSun * .80); c = mix(c, mix(uBot, uTop, smoothstep(1.7, 3.6, p.y)) * (.4 + .6 * l), mix(.10, .62, uStars));
  { vec2 q = p * 5., id = floor(q), f = fract(q) - .5 - (vec2(h1(id), h1(id + 7.)) - .5) * .6; c += vec3(1., .96, .82) * step(.72, h1(id + 3.)) * (1. - smoothstep(.02, .12, length(f))) * uStars; } ${ah}}`;function A0({load:s,M:e,keep:t,Spring:n,light:i,clip:r,lampOn:o,sky:a,paper:l,colors:c,camQ:u,halo:h,blob:f,plush:p,tinted:m,isDead:y,wake:g}){let v={},E={},C={},w=new Ce(1,1,1),P=async(X,N)=>{let O=await createImageBitmap(await s(X),{colorSpaceConversion:"none",premultiplyAlpha:"none"});if(y())throw O.close?.(),Error("\u7D42\u4E86");let G=t(new ln(O));return G.flipY=!1,G.generateMipmaps=!0,G.minFilter=Rn,G.magFilter=Zt,G.anisotropy=N?4:1,G.colorSpace=N?an:Un,G.needsUpdate=!0,t({dispose:()=>O.close?.()}),G},A=X=>v[X]??=(async()=>{let[N,O,G,z]=await Promise.all([s(X+".glb").then(he=>he.arrayBuffer()),P(X+"_albedo.webp",!0),P(X+"_sky.webp"),P(X+"_sun.webp")]),ie=await new Ns().parseAsync(N,""),re={};if(y())throw Error("\u7D42\u4E86");return ie.scene.updateMatrixWorld(!0),ie.scene.traverse(he=>{if(he.isMesh){let me=he.geometry;m(me);for(let[K,oe]of Object.entries(me.attributes))if(!(oe.array instanceof Float32Array)){let Se=new Float32Array(oe.count*oe.itemSize);for(let Ae=0;Ae<oe.count;Ae++)for(let ve=0;ve<oe.itemSize;ve++)Se[Ae*oe.itemSize+ve]=oe.getComponent(Ae,ve);me.setAttribute(K,new Mn(Se,oe.itemSize))}me.applyMatrix4(he.matrixWorld),t(me),me.computeBoundingBox(),re[he.name.replace(/\./g,"")]=me}}),E[X]={geo:re,tex:{tA:{value:O},tS:{value:G},tU:{value:z}}}})().catch(N=>{throw delete v[X],N}),x=X=>new Ce(X),T=(X,N)=>{if(!w0[N])return w;let O=x(w0[N]),G=Zd[X];return new Ce(O.r/G[0],O.g/G[1],O.b/G[2])};class Y{constructor(N,O,G,z,ie={value:0}){this.id=N,this.type=O,this.group=G,this.items={},this.lifts={},this.high=!1,this.held="",this.main=O==="main",this.layout=this.main?null:new nh(O);let re=me=>Array.from({length:me},()=>new pt),he=z?.lamps??[[0,-9,0,9],[0,-9,0,9]];this.u={...i,uRoomInv:{value:new et},uClip:r,uKeep:{value:new pt(...z?.keep??[9,9,9,9])},uShadowOn:ie,uL1:{value:new pt(...he[0])},uL2:{value:new pt(...he[1])},uBoxA:{value:re(hs)},uBoxB:{value:re(hs)},uBoxC:{value:Array.from({length:hs},()=>new Te)},uBoxN:{value:0},uPane:{value:new pt},uPaneB:{value:new pt},uLamp:{value:re(3)},uMul:{value:w}},this.wall={tWallL:{value:null},tWallR:{value:null},uBaseL:{value:new Ce},uInkL:{value:new Ce},uBaseR:{value:new Ce},uInkR:{value:new Ce},uPaper:{value:new Te},uFull:{value:new Te}},this.floor={floor:{tFloor:{value:null},uLaid:{value:0}},deck:{tFloor:{value:null},uLaid:{value:0}}},this.zone={},this.out=[0,1].map(()=>({value:new Ce(z?.wall??"#f3e9d8")})),this.wallHex=z?.wall??"#f3e9d8",this.mats=[],this.index={},this.lit=this.mat({fragmentShader:T0,uniforms:{...this.u,uDay:{value:new Ce(.96,.86,.6)}}}),this.glow=this.mat({fragmentShader:T0,uniforms:{...this.u,uClip:{value:99},uDay:{value:new Ce(1.02,.97,.84)}},defines:{ROUND:1},side:mn}),this.foam=this.mat({fragmentShader:Y1,uniforms:{...this.u,uClip:{value:99}}}),this.glass=this.mat({fragmentShader:K1,uniforms:{...this.u,uTop:a.uTop,uBot:a.uBot,uStars:a.uStars}})}mat(N){let O=e({vertexShader:q1,fragmentShader:X1,...N});return this.mats.push(O),O}async build(){if(this.main)return await A("heya"),this;let N=this.type==="kitchen"||this.type==="genkan",O=await A(N?this.type:"shell"),G=O.tex;N||await A("heya");let z=this.mat({defines:N?{EDGE:1}:{},uniforms:{...this.u,...G,uSelf:{value:-1}}}),ie=(oe,Se=G)=>this.zone[oe]=this.mat({uniforms:{...this.u,...Se,uSelf:{value:-1},uMul:{value:w}}}),re=this.mat({defines:{WALL:1},uniforms:{...this.u,...G,...this.wall,uSelf:{value:-1}}}),he=oe=>this.mat({defines:oe==="deck"?{FLOOR:1,DECK:1}:{FLOOR:1},uniforms:{...this.u,...G,...this.floor[oe],uSelf:{value:-1}}}),me=N?null:he("floor"),K=this.type==="genkan"?he("deck"):null;for(let[oe,Se]of Object.entries(O.geo)){if(Jt[oe])continue;let Ae=oe==="lit"?this.lit:oe==="wall"?re:/^floor/.test(oe)?me??ie(oe):oe==="deck"?K:Zd[oe]?ie(oe):z;this.add(Se,Ae)}if(N){let oe=await A("shell"),Se=this.layout.R,Ae=Object.fromEntries(["uBoxA","uBoxB","uBoxC"].map(ve=>[ve,{value:this.u[ve].value.map(ze=>ze.clone())}]));this.still=[...Se.solid??[]],this.under_={...Ae,uBoxN:{value:0}},this.laid=this.add(oe.geo.floor,this.mat({defines:{FLOOR:1},uniforms:{...this.u,...this.under_,...oe.tex,...this.floor.floor,uSelf:{value:-1}}})),this.laid.position.y=.004,this.laid.visible=!1}for(let oe of Sl[this.type].extra??[]){let Se=ie(oe,E.heya.tex);Se.defines.TINT=1,this.add(E.heya.geo[oe],Se)}return this.moveMat={},this}has(N){return!!E.heya||!N.some(O=>Jt[O]?.file==="heya")}mover(N){return this.moveMat[N]??=this.mat({defines:{MOVE:1},uniforms:{...this.u,...E[N].tex,uClip:{value:99},uSelf:{value:-1}}})}add(N,O){let G=new Mt(N,O);return G.frustumCulled=!1,this.group.add(G),G}item(N){if(this.items[N])return this.items[N];let O=Jt[N],G=[];if(this.lifts[N]={y:new n(170,15),s:new n(420,11)},O.plush)G.push(...p(N));else{let z=E[O.file].geo,ie=this.mover(O.file),re=new Mt(z[N],ie);if(re.onBeforeRender=()=>{let he=this.index[N]??-1;ie.uniforms.uSelf.value!==he&&(ie.uniforms.uSelf.value=he,ie.uniformsNeedUpdate=!0)},G.push(re),z[N+"_glow"]){G.push(new Mt(z[N+"_glow"],this.glow));let he=z[N+"_glow"].boundingBox.getCenter(new D),me=h(N==="flight"?4:N==="moon"?3.4:2);me.userData.at=he,G.push(me)}z[N+"_foam"]&&G.push(new Mt(z[N+"_foam"],this.foam)),z[N+"_pane"]&&G.push(new Mt(z[N+"_pane"],this.glass))}for(let z of G)z.frustumCulled=!1,z.userData.item=N,z.userData.at||(z.matrixAutoUpdate=!1),this.group.add(z);return this.items[N]=G}set(N,O){this.layout.set(N,O);for(let G of N)Jt[G]&&this.item(G);this.show(),this.arrange()}show(){for(let[N,O]of Object.entries(this.items)){let G=this.layout.has(N)&&!(this.high&&this.tall(N));for(let z of O)z.visible=G&&!(this.high&&z.userData.at)}}tall(N){let O=Jt[N],G=this.layout.pose(N);return O.kind==="wall"||O.kind!=="magnet"&&G.p[1]>1.45||G.on&&Jt[G.on].kind==="wall"}hideHigh(N){this.high===N||this.main||(this.high=N,this.show())}lift(N){let O=this.layout.pose(N);return(this.lifts[N]?.y.x??0)+(O.on?this.lift(O.on):0)}arrange(){let N=this.layout,O=this.u,G=new Set(this.held?[this.held,...this.under(this.held)]:[]);for(let re of N.present){let he=Jt[re],me=this.items[re];if(!me)continue;let{p:K,yaw:oe,wall:Se,flip:Ae}=N.pose(re),ve=this.lift(re),ze=this.lifts[re].s.x;F.set(K[0]+(Se==="left"?ve:0),K[1]+(Se?0:ve),K[2]+(Se==="right"?ve:0)),k.setFromAxisAngle(G1,he.plush?Math.PI/4:oe),te.set(1-ze*.45,1+ze,1-ze*.45),Se&&te.setScalar(1+ze*.4),he.plush&&Ae&&(te.x*=-1),q.compose(F,k,te).multiply(Z.makeTranslation(-he.pivot[0],-he.pivot[1],-he.pivot[2]));for(let Ct of me)Ct.userData.at?Ct.position.copy(Ct.userData.at).applyMatrix4(q).addScaledVector(V1,1.5):Ct.matrix.copy(q)}let z=N.casters(G);if(this.index={},z.forEach((re,he)=>{this.index[re.id]=he,O.uBoxA.value[he].set(...re.c,Math.cos(re.yaw)),O.uBoxB.value[he].set(...re.h,Math.sin(re.yaw)),O.uBoxC.value[he].set(re.round?1:0,re.k*(re.h[1]<.06?.6:1))}),O.uBoxN.value=z.length,this.held&&this.layout.has(this.held)&&!["wall","magnet"].includes(Jt[this.held].kind)&&z.length<hs){let re=Jt[this.held],he=N.pose(this.held),me=z.length;O.uBoxA.value[me].set(he.p[0],he.p[1]+.05,he.p[2],Math.cos(he.yaw)),O.uBoxB.value[me].set(re.hx*.9,.05,re.hz*.9,Math.sin(he.yaw)),O.uBoxC.value[me].set(re.round?1:0,.7),O.uBoxN.value=me+1,this.index[this.held]=me;for(let K of this.under(this.held))this.index[K]=me}if(this.laid?.visible){let re=this.under_,he=this.still.length;this.still.forEach((K,oe)=>{re.uBoxA.value[oe].set((K[0]+K[1])/2,K[4]/2,(K[2]+K[3])/2,1),re.uBoxB.value[oe].set((K[1]-K[0])/2,K[4]/2,(K[3]-K[2])/2,0),re.uBoxC.value[oe].set(K[5]??0,1)});let me=Math.min(hs-he,O.uBoxN.value);for(let K of["uBoxA","uBoxB","uBoxC"])for(let oe=0;oe<me;oe++)re[K].value[he+oe].copy(O[K].value[oe]);re.uBoxN.value=he+me}this.lamps=[];for(let re of N.present){let he=Jt[re].lamp;he&&this.items[re]&&this.lamps.push([new D(he[0],he[1],he[2]).applyMatrix4(this.items[re][0].matrix),he[3]])}O.uLamp.value.forEach((re,he)=>{let me=this.lamps[he];me?re.set(me[0].x,me[0].y,me[0].z,me[1]):re.set(0,0,0,0)});let ie=[...N.present].find(re=>Jt[re].window);if(O.uPaneB.value.x=0,ie){let re=N.spot(ie),[he,me,K,oe,Se,Ae]={w_bed:[2.55,.62,.89,2,3,-1],w_empty:[2.55,.54,.84,2,3,-1],w_study:[2.75,1.04,1.09,4,3,0],w_bath:[2.9,.56,.56,2,2,1]}[ie];O.uPane.value.set(re.u,he,me,K),O.uPaneB.value.set(re.on==="left"?1:2,oe,Se,Ae)}}under(N){let O=[];for(let G of this.layout.children(N))O.push(G,...this.under(G));return O}async decorate(N){let O=this.ticket=(this.ticket??0)+1;this.papers=[N.left[0]!=="base"&&"wall_"+N.left[0],N.right[0]!=="base"&&"wall_"+N.right[0],N.floor!=="base"&&"floor_"+N.floor,N.deck&&N.deck!=="base"&&"floor_"+N.deck].filter(Boolean);let G=oe=>oe&&oe!=="base"?l(oe):null,[z,ie,re,he]=await Promise.all([N.left[0]!=="base"&&G("wall_"+N.left[0]),N.right[0]!=="base"&&G("wall_"+N.right[0]),N.floor!=="base"&&G("floor_"+N.floor),N.deck&&N.deck!=="base"&&G("floor_"+N.deck)]);if(y()||O!==this.ticket)return;let me=this.wall;me.tWallL.value=z||null,me.tWallR.value=ie||null,me.uPaper.value.set(z?1:0,ie?1:0),me.uFull.value.set(N.left[0]==="daisy"?1:0,N.right[0]==="daisy"?1:0);for(let[oe,Se]of[["L",N.left[1]],["R",N.right[1]]]){let Ae=c[Se]??c.cream;me["uBase"+oe].value.set(Ae[1]),me["uInk"+oe].value.set(Ae[2])}let K=H1[N.floor];if(this.floor.floor.tFloor.value=re||null,this.floor.floor.uLaid.value=re?1:0,this.laid){this.laid.visible=!!(re&&!K);for(let[oe,Se]of[["floorA",0],["floorB",1]]){let Ae=this.zone[oe],ve=K&&x(K[Se]),ze=W1[this.type][Se];Ae.visible=!this.laid.visible,Ae.uniforms.uMul.value=ve?new Ce(ve.r/ze[0],ve.g/ze[1],ve.b/ze[2]):w}this.arrange()}this.floor.deck.tFloor.value=he||null,this.floor.deck.uLaid.value=he?1:0;for(let[oe,Se]of Object.entries(this.zone))Zd[oe]&&(Se.uniforms.uMul.value=T(oe,N[oe]));this.out[0].value.set(z?(c[N.left[1]]??c.cream)[1]:this.wallHex),this.out[1].value.set(ie?(c[N.right[1]]??c.cream)[1]:this.wallHex),g()}frame(){this.group.updateMatrixWorld(!0),this.u.uRoomInv.value.copy(this.group.matrixWorld).invert();for(let N of Object.values(this.items))for(let O of N)O.userData.at&&O.quaternion.copy(this.group.quaternion).invert().multiply(u)}get springs(){return Object.values(this.lifts)}get busy(){return!!this.held||this.springs.some(N=>!N.y.calm||!N.s.calm)}step(N){let O=!1;for(let G of this.springs)(G.y.x||G.s.x||G.y.v||G.s.v||G.y.to)&&(O=!0,G.y.step(N),G.s.step(N),G.y.calm&&G.y.reset(),G.s.calm&&G.s.reset());return O}dispose(){this.gone=!0;for(let N of this.mats)N.dispose();for(let N of[...this.group.children])this.group.remove(N)}}let F=new D,k=new yn,te=new D,q=new et,Z=new et;return{rooms:C,file:A,halo:h,blob:f,open(X,N,O,G,z){return(C[X]??={ready:null,room:new Y(X,N,O,G,z)}).ready??=C[X].room.build().catch(ie=>{throw delete C[X],ie})},get:X=>C[X]?.room,close(X){C[X]?.room.dispose(),delete C[X]},papers:()=>Object.values(C).flatMap(X=>X.room.papers??[]),async piece(X,N,O){await A("heya");let G=C.main??={room:new Y("main","main",N)},z=G.room;z.u.uRoomInv=O,z.moveMat??=z.mat({defines:{MOVE:1},uniforms:{...z.u,uRoomInv:O,...E.heya.tex,uClip:{value:99},uSelf:{value:-1}}}),z.glow.uniforms.uRoomInv=O;let ie=E.heya.geo,re=[new Mt(ie[X],z.moveMat)],he=ie[X+"_glow"]?new Mt(ie[X+"_glow"],z.glow):null;return{body:re,glow:he}}}}var E0={white:{name:"\u3057\u308D",body:"#fdf8f8",shade:"#f4d8d4",rim:"#fff5f2"},sakura:{name:"\u3055\u304F\u3089",body:"#ffdce1",shade:"#efa3a8",rim:"#ffdfe1"},sora:{name:"\u305D\u3089",body:"#d9e8f7",shade:"#a9bfe0",rim:"#f2f9ff"},yomogi:{name:"\u3088\u3082\u304E",body:"#dcebcb",shade:"#adc791",rim:"#f7fdea"},kiiro:{name:"\u304D\u3044\u308D",body:"#ffedc2",shade:"#efc37d",rim:"#fffae6"},fuji:{name:"\u3075\u3058",body:"#e6dcf3",shade:"#bfa8dc",rim:"#f8f3ff"}},R0={oak:"#dba06a",walnut:"#96694a",white:"#e2d6c6",herring:"#cf9a68",tatami:"#c3c48c",tile:"#e0cdbb",c_lav:"#d9cbe4",c_blue:"#ccd9e8",c_apricot:"#f0cfa6",c_pink:"#f0ccca",c_mint:"#cbdfcf"},Bn=1.05,Bs=2.62,$t=2.66,Z1=.62,gi=Object.keys(rt),J1={dome:[0,.3,!0],bunny:[1,.24,!0],candle:[2,.085,!1],garland:[2,.035,!1],andon:[2,.36,!0],h_flight:[2,.34,!1]},Yo={dawn:{sky:["#c3c6ea",.62],sun:["#ffd9c4",.13],win:["#ffc9b0",.32],lamp:.55,top:"#8f9bd0",bot:"#f6c9bd",cloud:"#f3d6d8",stars:.25,moon:0,bg:"#e6e2ee",bg2:"#f5e6e2"},morning:{sky:["#f1f3ff",.8],sun:["#fff0d6",.4],win:["#ffe6b8",.62],lamp:0,top:"#a9cdf0",bot:"#fdeccf",cloud:"#fffaf0",stars:0,moon:0,bg:"#f3f3ee",bg2:"#fdf8ec"},day:{sky:["#fffaf2",.84],sun:["#fff6e4",.5],win:["#fff3d6",.28],lamp:0,top:"#8fc0ec",bot:"#dcedfa",cloud:"#ffffff",stars:0,moon:0,bg:"#f6f2e7",bg2:"#fffcf5"},evening:{sky:["#fff1e4",.8],sun:["#ffe2c0",.4],win:["#ffa963",.72],lamp:.62,top:"#b9a9d6",bot:"#ffc27c",cloud:"#ffd9b4",stars:0,moon:0,bg:"#f9ecdc",bg2:"#fff8ec"},night:{sky:["#a3a6de",.4],sun:["#b4bdf2",.08],win:["#a8bcf8",.3],lamp:1,top:"#1f2754",bot:"#56599a",cloud:"#7b7db4",stars:1,moon:1,bg:"#2b2c4d",bg2:"#474a75"}},Or=s=>new Ce(s),hn=(s,e=0,t=1)=>Math.max(e,Math.min(t,s)),bt=(s,e,t)=>{let n=hn((t-s)/(e-s));return n*n*(3-2*n)},Xt=(s,e,t)=>s+(e-s)*t,Jd=(s,e=1.4)=>1+(e+1)*(s-1)**3+e*(s-1)**2,cn=new D(-.1,.075,.86),$d=cn.clone(),FE=new D(...rr.at),zs=new D,lh=Math.PI/4,$1=`
uniform vec2 uGz; uniform float uGzTop; uniform mat4 uGzTo, uGzFrom;
vec3 lookUp(vec3 p){
  float w = smoothstep(0., .62, p.y / uGzTop), a = uGz.x * w, b = uGz.y * w, c = .46 * uGzTop, y = p.y - c;
  vec3 q = vec3(p.x, c + y * cos(b) + p.z * sin(b), p.z * cos(b) - y * sin(b));
  return vec3(q.x * cos(a) + q.z * sin(a), q.y, q.z * cos(a) - q.x * sin(a));
}
`,N0=`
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
}`,C0=`${N0}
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
}`,jd=`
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
}`,j1=`
${jd}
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
}`,Q1=`
${jd}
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
}`,Tl=`
uniform mat4 uRoomInv; varying vec2 vUv; varying vec3 vR; varying vec3 vN;
void main(){ vUv = uv; mat4 m = uRoomInv * modelMatrix; vR = (m * vec4(position, 1.)).xyz; vN = normalize(mat3(m) * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,Al=`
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
}`,ew=`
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
}`,tw="varying vec3 vN, vP, vR; void main(){ vR = position; vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",nw=`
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
}`,El={transparent:!0,depthWrite:!1,depthTest:!1,blending:Bo,blendSrc:Oi,blendDst:Oi,blendSrcAlpha:iu,blendDstAlpha:Oi},I0=`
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
}`,iw=`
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
}`,sw=`
varying float vA; varying float vK; varying float vS;
void main(){
  vec2 p = (gl_PointCoord - .5) * 2.; float r = length(p);
  float star = pow(max(0., 1. - abs(p.x)), 9.) * smoothstep(.16, 0., abs(p.y)) + pow(max(0., 1. - abs(p.y)), 9.) * smoothstep(.16, 0., abs(p.x));
  float v = (vS > .45 ? star * 1.1 : 0.) + exp(-r * r * 11.) * .85;
  vec3 c = mix(vec3(1., .80, .46), vec3(1., .72, .78), step(.72, vS)); c = mix(c, vec3(1., .97, .9), exp(-r * 6.));
  gl_FragColor = vec4(c * v * vA, 0.);
}`,P0="uniform float uOn; varying vec2 vUv; void main(){ float r = length(vUv - .5) * 2.; float v = exp(-r * r * 5.) * .30 + exp(-r * 6.) * .16; gl_FragColor = vec4(vec3(1., .72, .38) * v * uOn * smoothstep(1., .6, r), 0.); }",ar="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",L0=["albedo","sky","sun","win"],Ut=class{constructor(e,t){this.k=e,this.c=t,this.x=0,this.v=0,this.to=0}step(e){this.v+=(-this.k*(this.x-this.to)-this.c*this.v)*e,this.x+=this.v*e}get calm(){return Math.abs(this.x-this.to)<9e-4&&Math.abs(this.v)<.006}reset(){this.x=this.to,this.v=0}};async function OE({canvas:s,front:e=null,load:t,maxDpr:n=2,onFrame:i,onLost:r,onPoke:o,onPlace:a,onLift:l,onTap:c,onSwipe:u,onHouse:h,onWide:f,onPick:p,reduced:m=!1,skin:y=null}){let[g,v,...E]=await Promise.all([t("hakoniwa.glb").then(d=>d.arrayBuffer()),t("door.glb").then(d=>d.arrayBuffer()),...L0.map(d=>t(d+".webp").then(_=>createImageBitmap(_,{colorSpaceConversion:"none",premultiplyAlpha:"none"})))]),C=await new Ns().parseAsync(g,""),w=new Ju({canvas:s,alpha:!0,antialias:!0,premultipliedAlpha:!0,powerPreference:"low-power",failIfMajorPerformanceCaveat:!1});if(!w.capabilities.isWebGL2&&w.capabilities.maxTextures<13)throw Error("WebGL2 \u304C\u4F7F\u3048\u307E\u305B\u3093");w.setClearColor(0,0),w.debug.onShaderError=(d,_,S,I)=>{throw Error("shader: "+d.getShaderInfoLog(S)+d.getShaderInfoLog(I))};let P=!1,A=1,x=1,T=40,Y=d=>{d.preventDefault(),P||r?.()};s.addEventListener("webglcontextlost",Y);let F=[],k=d=>(F.push(d),d),te={};L0.forEach((d,_)=>{let S=k(new ln(E[_]));S.flipY=!1,S.generateMipmaps=d==="albedo",S.minFilter=d==="albedo"?Rn:Zt,S.magFilter=Zt,S.colorSpace=d==="albedo"?an:Un,d==="albedo"&&(S.anisotropy=4),S.needsUpdate=!0,te[d]=S});let q=[...or],Z=[...bl],X={},N={...p0},O=new Fi,G=new Nn,z=new Nn,ie=new Nn,re=new Nn,he=new Nn,me={room:G,genkan:re,kitchen:he,soto:ie};O.add(z,...Object.values(me)),ie.visible=re.visible=he.visible=!1;let K=new Ai(-1,1,1,-1,.1,120),oe=23.256*Math.PI/180,Se=new D(Math.cos(oe)*Math.SQRT1_2,Math.sin(oe),Math.cos(oe)*Math.SQRT1_2),Ae=new D(Math.SQRT1_2,0,-Math.SQRT1_2),ve=new D().crossVectors(Se,Ae).normalize(),ze=new D(0,1.77,0).addScaledVector(ve,.52);K.position.copy(ze).addScaledVector(Se,50),K.up.set(0,1,0),K.lookAt(ze),K.updateMatrixWorld();let Ct=K.quaternion.clone(),Ue={uSky:{value:new Ce},uSun:{value:new Ce},uWin:{value:new Ce},uSunDir:{value:new D(.42,.95,.72).normalize()},uWinDir:{value:new D(-.86,1,.22).normalize()},uCam:{value:Se},uRight:{value:Ae},uUp:{value:ve},uFloorCol:{value:Or("#dba06a")},uLampPos:{value:[new D,new D]},uLampCol:{value:[new Ce(0,0,0),new Ce(0,0,0)]}},We={uSq:{value:0},uWob:{value:0},uDent:{value:0},uTime:{value:0},uShiver:{value:0},uSag:{value:0},uLean:{value:new Te},uGaze:{value:new Te},uDentPos:{value:new D},uDentN:{value:new D(0,0,1)},uPullPos:{value:new D},uPull:{value:new D},uWhite:{value:0},uSweep:{value:9},uGround:{value:1}},yt={uBody:{value:new Ce},uShade:{value:new Ce},uRim:{value:new Ce}},j={value:0},se={},xe=[],pe=d=>{let _=k(new ai(d));return xe.push(_),_},ge={tAlbedo:{value:te.albedo},tLight:{value:null},tLamp:{value:null},uRoomInv:{value:new et},uLift:{value:new pt},uLampC:{value:new Ce},uKoron:yt.uBody,uKShade:yt.uShade,uShadow:{value:new pt(0,0,0,1.18)},uShadowOn:{value:1},uFlat:{value:1},uLampA:{value:new Ce},uLampB:{value:new Ce},uSky:Ue.uSky,uSun:Ue.uSun,uWin:Ue.uWin},$e={tWallL:{value:null},tWallR:{value:null},uBaseL:{value:new Ce},uInkL:{value:new Ce},uBaseR:{value:new Ce},uInkR:{value:new Ce},uFull:{value:new Te},tFloor:{value:null}},He={value:new Ce(1,1,1)},ut=pe({vertexShader:Tl,fragmentShader:Al,uniforms:{...ge,uTint:He}}),ht={value:99},zt=pe({vertexShader:Tl,fragmentShader:Al,defines:{CLIP:1},uniforms:{...ge,uTint:He,uClip:ht}}),H=pe({vertexShader:Tl,fragmentShader:Al,defines:{WALL:1,CLIP:1},uniforms:{...ge,...$e,uTint:He,uClip:ht}}),xn=pe({vertexShader:Tl,fragmentShader:Al,defines:{FLOOR:1},uniforms:{...ge,...$e,uTint:He}}),wt=pe({vertexShader:Tl,fragmentShader:Al,uniforms:{...ge,uTint:He},side:mn}),Ft={uTop:{value:new Ce},uBot:{value:new Ce},uCloud:{value:new Ce},uStars:{value:0},uMoon:{value:0}},Re={value:0},Dt={},ot=pe({vertexShader:C0,fragmentShader:j1,transparent:!0,uniforms:{...Ue,...We,...yt,uBlink:{value:0},uEyeY:{value:0},uOpen:{value:1}}}),dt=Or("#5e392c"),L=Or("#f8a9ab");C.scene.updateMatrixWorld(!0);let M=[];C.scene.traverse(d=>{d.isMesh&&M.push(d)});for(let d of M){let _=(d.parent&&d.parent!==C.scene&&!/^Scene/.test(d.parent.name)?d.parent.name:d.name).replace(/_\d+$/,"").replace(/\./g,"");if(k(d.geometry),d.matrix.copy(d.matrixWorld),d.matrix.decompose(d.position,d.quaternion,d.scale),d.frustumCulled=!1,_.startsWith("koron")){let S=_!=="koron_body";if(!S)d.material=ot;else{d.geometry.computeBoundingBox();let I=d.geometry.boundingBox,U=_.includes("eye"),$=_.includes("cheek");d.material=pe({vertexShader:C0,fragmentShader:Q1,transparent:!0,depthWrite:!$,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{...Ue,...We,uCol:{value:$?L:dt},uKind:{value:$?1:0},uShine:{value:U?1:0},uBlink:U?j:{value:0},uEyeY:{value:(I.min.y+I.max.y)/2-.02}}})}d.renderOrder=S?_.includes("cheek")?11:12:10,z.add(d),se[_]=d}else if(_==="sky")d.material=pe({vertexShader:ar,fragmentShader:nw,uniforms:Ft,side:mn}),G.add(d),se.sky=d;else if(_.endsWith("_glow")){d.geometry.computeBoundingBox();let S=d.geometry.boundingBox;d.material=pe({vertexShader:tw,fragmentShader:ew,side:mn,uniforms:{...Ue,uBase:{value:Or("#fbefd6")},uEmit:He,uOn:Re,uTopY:{value:S.min.y},uH:{value:S.max.y-S.min.y}}});let I=S.getCenter(new D),U=new Mt(k(new jn(1,1)),pe({vertexShader:ar,fragmentShader:P0,uniforms:{uOn:Re},...El,depthTest:!0}));U.userData.at=I.clone(),U.scale.setScalar({bunny:3,candle:1.5,garland:0,andon:2.6}[_.replace("_glow","")]??3.3),U.visible=_!=="garland_glow",U.renderOrder=5,G.add(d,U),(Dt[_.replace("_glow","")]??=[]).push(d,U),U.userData.halo=!0,d.userData.center=I}else d.material=d.material?.name==="wallpaint"?H:d.material?.name==="floorpaint"?xn:_==="plant"?wt:_==="base"?zt:ut,G.add(d),(se[_]??=[]).push(d)}se.koron_smile.visible=!1;let W=y?await y({BufferGeometry:Dn,BufferAttribute:Mn,Mesh:Mt,Texture:ln,Vector2:Te,Vector3:D,LinearFilter:Zt,LinearMipmapLinearFilter:Rn,NoColorSpace:Un,M:pe,keep:k,U:Ue,S:We,group:z,DEFORM:N0,LIGHTING:jd,GLTFLoader:Ns,wake:Ze}).catch(d=>(console.warn("\u5225\u306E3D\u306E\u5B50:",d?.message||d),null)):null,be=["koron_body","koron_mouth","koron_smile"],de=Object.fromEntries(Object.entries(se).filter(([d])=>d.startsWith("koron"))),_e=!1;W&&W.show(!1);let we=()=>!!(_e&&W.rigid?.()),fe=()=>!!(_e&&!m&&R.t>=$t&&W.ambient?.()),ce={uGz:{value:new Te},uGzTop:{value:2.04},uGzTo:{value:new et},uGzFrom:{value:new et}},Ne=!!W?.rigid&&W.gaze!==!1;if(Ne){let d=_=>{Object.assign(_.uniforms,ce),_.vertexShader=_.vertexShader.replace("void main() {",$1+"void main() {").replace("#include <project_vertex>",`#include <project_vertex>
  mvPosition = viewMatrix * uGzFrom * vec4(lookUp((uGzTo * modelMatrix * vec4(transformed, 1.)).xyz), 1.); gl_Position = projectionMatrix * mvPosition;`)};z.traverse(_=>{if(_.isMesh)for(let S of[_.material].flat())S&&!S.isShaderMaterial&&(S.onBeforeCompile=d)})}let qe={value:0},B={value:0},ae={uSky:Ue.uSky,uSun:Ue.uSun,uOn:Re,uShadow:ge.uShadow,uFlat:ge.uFlat,uShadowOn:{value:0},uAmb:qe,uT:B,uPx:{value:30},uL1:{value:new pt(3,.75,-2.05,.9)},uL2:{value:new pt(1.5,.75,-1,1.1)},uClip:{value:99},uKeep:{value:new pt(9,9,9,9)},uTop:Ft.uTop},Me=pe({vertexShader:wl,fragmentShader:rh,vertexColors:!0,defines:{LEAF:1},side:mn,uniforms:ae}),Ee=d=>(d.attributes.color_1&&(d.setAttribute("color",d.attributes.color_1),d.deleteAttribute("color_1")),d);{let d=await new Ns().parseAsync(v,"");d.scene.updateMatrixWorld(!0),d.scene.traverse(_=>{_.isMesh&&(k(Ee(_.geometry)),_.material=Me,_.frustumCulled=!1,(se.door??=[]).push(_),_.userData.style=/^wa/.test(_.name)?"wa":"yo",_.userData.slide=/slide/.test(_.name))});for(let _ of se.door)G.add(_)}let Fe=[["home",[1.62,.95,-2.12],[2.2,2.7,1.9]],["rod",[1.68,.72,.62],[1.5,1.75,1]]].map(([d,_,S])=>{let I=new Mt(k(new Ti(...S)));return I.position.set(_[0],_[1]+rr.up,_[2]),I.visible=!1,I.userData.item=d,ie.add(I),I}),Be=[["exit",[.7,1.5,-2.45],[2.2,3.1,.5]],["in",[.2,.15,2.18],[5.6,.4,1.6]]].map(([d,_,S])=>{let I=new Mt(k(new Ti(...S)));return I.position.set(..._),I.visible=!1,I.userData.item=d,re.add(I),I}),at=[["in",[-.4,.1,2.6],[3.6,.3,.8]]].map(([d,_,S])=>{let I=new Mt(k(new Ti(...S)));return I.position.set(..._),I.visible=!1,I.userData.item=d,he.add(I),I}),ye={soto:Fe,genkan:Be,kitchen:at},vt={},je=[],Oe={room:ge.uShadowOn,soto:ae.uShadowOn,genkan:{value:0},kitchen:{value:0}},Xe=A0({load:t,M:pe,keep:k,Spring:Ut,light:{uSky:Ue.uSky,uSun:Ue.uSun,uWin:Ue.uWin,uSunDir:Ue.uSunDir,uOn:Re,uShadow:ge.uShadow,uFlat:ge.uFlat},clip:ht,lampOn:Re,sky:Ft,paper:d=>ap(d),colors:th,camQ:Ct,tinted:Ee,isDead:()=>P,wake:()=>Ze(),halo:d=>{let _=new Mt(k(new jn(1,1)),pe({vertexShader:ar,fragmentShader:P0,uniforms:{uOn:Re},...El,depthTest:!0}));return _.scale.setScalar(d),_.renderOrder=5,_},plush:d=>Ko(d)}),en={};function Hn(d){let _=Xe.get(d),S=en[d];if(!_?.moveMat||!S)return;for(let U of S.items)if(/^p\d+$/.test(U)){let $=rt[U]?.sprite;$&&d0(U,rt[U].r,$.H)}let I=S.items;if(!_.has(I)){if(S.miss===1)return;if(!S.miss){S.miss=1,Xe.file("heya").then(()=>{S.miss=0,P||Hn(d)},U=>{P||(console.warn("\u5C0F\u7269:",U?.message||U),S.miss=2,Hn(d))});return}S.miss=0,I=I.filter(U=>Jt[U]?.file!=="heya")}if(S.sent!==S.key){if(S.sent=S.key,_.held)return;_.set(I,S.place),ii()}S.decorSent!==S.decorKey&&(S.decorSent=S.decorKey,_.decorate(S.decor).then(cp,U=>{S.decorSent="",console.warn("\u304A\u90E8\u5C4B\u306E\u67C4:",U?.message||U)})),Ze()}function Br(d){return d==="room"?Promise.resolve():d!=="soto"?Xe.open(d,X[d]??d,me[d],N[d],Oe[d]).then(async()=>{let _=Xe.get(d);_&&!_.has(en[d]?.items??[])&&await Xe.file("heya").catch(()=>{}),P||Hn(d)}):vt[d]??=(async()=>{let _=me[d],S=rr.up,I=ae,[U,...$]=await Promise.all([t(d+".glb").then(kt=>kt.arrayBuffer()),...["albedo","sky","sun"].map(kt=>t(`${d}_${kt}.webp`).then(yi=>createImageBitmap(yi,{colorSpaceConversion:"none",premultiplyAlpha:"none"})))]),ee=await new Ns().parseAsync(U,"");if(P)throw Error("\u7D42\u4E86");let[le,Le,Je]=$.map((kt,yi)=>{let Zi=k(new ln(kt));return Zi.flipY=!1,Zi.generateMipmaps=!0,Zi.minFilter=Rn,Zi.magFilter=Zt,Zi.anisotropy=yi?1:4,Zi.colorSpace=yi?Un:an,Zi.needsUpdate=!0,E.push(kt),Zi}),At={tex:pe({vertexShader:wl,fragmentShader:rh,uniforms:{...I,tA:{value:le},tS:{value:Le},tU:{value:Je}}}),leaf:Me,lit:pe({vertexShader:wl,fragmentShader:rh,defines:{LIT:1},uniforms:I}),water:pe({vertexShader:wl,fragmentShader:m0,transparent:!0,depthWrite:!1,side:mn,uniforms:I})};ee.scene.updateMatrixWorld(!0);let Ht=[];ee.scene.traverse(kt=>{kt.isMesh&&Ht.push(kt)});for(let kt of Ht){k(Ee(kt.geometry)),kt.matrix.copy(kt.matrixWorld),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.position.y+=S;let yi=kt.material.name.split(".")[0];kt.material=At[yi]??At.tex,kt.frustumCulled=!1,yi==="water"&&(kt.renderOrder=3),/bob/.test(kt.name)&&(kt.userData.y=kt.position.y,je.push(kt)),_.add(kt)}let Bt=46,Gn=[],Ki=77,Vl=()=>(Ki=Ki*16807%2147483647)/2147483647;for(let kt=0;kt<Bt*4;kt++)Gn.push(Vl());let xr=k(new Dn);xr.setAttribute("position",new _n(new Float32Array(Bt*3),3)),xr.setAttribute("aSeed",new _n(Gn,4));let vr=new er(xr,pe({vertexShader:g0,fragmentShader:x0,transparent:!0,depthWrite:!1,uniforms:ae}));vr.frustumCulled=!1,vr.renderOrder=13,vr.position.y=rr.up,ie.add(vr)})().catch(_=>{throw delete vt[d],_})}let lr={},cr=null;function Ko(d){let _=rt[d].sprite,S=_.iro?"plush2":"plush";if(cr??=pe({vertexShader:ar,fragmentShader:Yd,transparent:!0,depthWrite:!1}),!lr[S]){let le={value:null};lr[S]=pe({vertexShader:v0,fragmentShader:_0,transparent:!0,side:mn,uniforms:{...Ue,tP:le}}),t(`../pond/${S}.webp`).then(Le=>createImageBitmap(Le,{colorSpaceConversion:"none",premultiplyAlpha:"none"})).then(Le=>{if(P)return Le.close?.();let Je=k(new ln(Le));Je.flipY=!1,Je.generateMipmaps=!0,Je.minFilter=Rn,Je.magFilter=Zt,Je.colorSpace=an,Je.needsUpdate=!0,E.push(Le),le.value=Je,Ze()}).catch(Le=>console.warn("\u306C\u3044\u3050\u308B\u307F:",Le?.message||Le))}let I=k(new jn(_.W,_.H)),U=I.attributes.uv;I.translate(0,_.H/2+.005,0);for(let le=0;le<4;le++)U.setXY(le,(_.x+U.getX(le)*_.w)/1254,(_.y+(1-U.getY(le))*_.h)/1254);let $=new Mt(I,lr[S]),ee=new Mt(k(new jn(_.W*1.15,_.W*.62)),cr);return ee.geometry.rotateX(-Math.PI/2),ee.geometry.translate(0,.014,0),$.renderOrder=6,ee.renderOrder=4,[$,ee]}function Rl(d){if(se[d])return;let[_,S]=Ko(d);for(let I of[_,S])I.matrixAutoUpdate=!1,I.frustumCulled=!1,I.userData.item=d,G.add(I);se[d]=[_,S],Gi.push(_)}let ki={};function Zo(d){return ki[d]??=Xe.piece(d.slice(2),G,ge.uRoomInv).then(({body:_,glow:S})=>{if(P)return;let I=rt[d],U=[..._];if(I.kind!=="wall"&&!I.low){cr??=pe({vertexShader:ar,fragmentShader:Yd,transparent:!0,depthWrite:!1});let ee=new Mt(k(new jn(I.r*2.9,I.r*2.9)),cr);ee.geometry.rotateX(-Math.PI/2),ee.geometry.translate(0,.014,0),ee.renderOrder=4,U.push(ee)}if(S){let ee=S.geometry.boundingBox.getCenter(new D),le=Xe.halo(4);le.userData.at=ee,le.userData.halo=!0,S.userData.center=ee,Dt[d]=[S,le]}for(let ee of[...U,...S?[S]:[]])ee.matrixAutoUpdate=!1,ee.frustumCulled=!1,ee.userData.item=d,G.add(ee);S&&G.add(Dt[d][1]),se[d]=U,Gi.push(..._,...S?[S]:[]);let $=!!R.present[d];for(let ee of[...U,...Dt[d]??[]])ee.visible=$;ft?.live||Ie(),Ze()}).catch(_=>{delete ki[d],console.warn("\u5C0F\u7269:",_?.message||_)})}let tt=new sh,ur=[],Gi=[],ks={},Sn={};gi.forEach((d,_)=>{ks[d]=_+1,Sn[d]={y:new Ut(170,15),s:new Ut(420,11)}});for(let d of se.base)ur.push({mesh:d,id:0});for(let d of gi){for(let _ of se[d]??[])_.matrixAutoUpdate=!1,ur.push({mesh:_,id:ks[d],glow:d==="door"}),d!=="curtain"&&Gi.push(_),_.userData.item=d;for(let _ of Dt[d]??[])_.userData.halo||(_.matrixAutoUpdate=!1,ur.push({mesh:_,id:ks[d],glow:!0}),Gi.push(_),_.userData.item=d)}let ni=b0({renderer:w,tex:te,receivers:ur,sunDir:Ue.uSunDir.value,winDir:Ue.uWinDir.value});F.push(ni),ge.tLight.value=ni.light.texture,ge.tLamp.value=ni.lamp.texture;let hr=new et,fr=new et,Jo=new D,$o=new yn,dr=new D,Cl=new D(0,1,0),ft=null,b="",V=d=>{let _=tt.spot(d),S=_.on==="table"||_.on==="dresser"?Sn[_.on].y.x:0;return Sn[d].y.x+S};function ne(){for(let _ of gi){if(!tt.has(_))continue;let{p:S,yaw:I,wall:U,flip:$}=tt.pose(_),ee=rt[_],le=Sn[_].s.x,Le=V(_);Jo.set(S[0]+(U==="left"?Le:0),S[1]+(U?0:Le),S[2]+(U==="right"?Le:0)),$o.setFromAxisAngle(Cl,I),dr.set(1-le*.45,1+le,1-le*.45),U&&dr.setScalar(1+le*.4),ee.scale&&dr.multiply(Wi.set(...ee.scale)),ee.sprite&&($o.setFromAxisAngle(Cl,lh),$&&(dr.x*=-1)),hr.compose(Jo,$o,dr).multiply(fr.makeTranslation(-ee.pivot[0],-ee.pivot[1],-ee.pivot[2])),_==="door"&&ip.copy(hr);for(let Je of se[_]??[])Je.matrix.copy(hr);for(let Je of Dt[_]??[])Je.userData.halo?Je.position.copy(Je.userData.at).applyMatrix4(hr):Je.matrix.copy(hr)}let d=tt.koron();$d.set(d.x,J(d.x,d.z),d.z)}function J(d,_){let S=tt.has("rug")&&(()=>{let $=tt.pose("rug").p;return Math.hypot(d-$[0],_-$[2])<1.9})(),I=tt.has("zabuton")?tt.pose("zabuton").p:null,U=I?1-bt(.55,1.15,Math.hypot(d-I[0],_-I[2])):0;return Math.max(S?.075:0,U*.215)}let Q=()=>{let d=[];for(let[_,[S,I,U]]of Object.entries(J1)){if(!tt.has(_))continue;let $=Dt[_]?.[0];if(!$)continue;let ee=_==="garland"?[-1.9,-1.2,-.6,.6,1.2,1.9].map(le=>new D(rt.garland.pivot[0]+le,4.62,-2.36)):[$.userData.center.clone()];for(let le of ee)d.push({id:ks[_],at:le.applyMatrix4($.matrix),ch:S,gain:I,shadow:U})}return d};function Ie(d=!1,_=null){let S=_?[_,...tt.children(_)]:[];ne(),ni.refresh(Q(),S.map(I=>ks[I]),d),ii(),Ze()}let Ve=new Mt(k(new jn(1,1)),pe({vertexShader:ar,fragmentShader:I0,...El,uniforms:{uGlow:{value:0},uRay:{value:0},uRot:{value:0},uRing:{value:0},uTintA:{value:new Ce(1,.9,.74)}}}));Ve.quaternion.copy(Ct),Ve.renderOrder=8;let Pe=Ve.clone();Pe.material=pe({vertexShader:ar,fragmentShader:I0,...El,uniforms:{...Ve.material.uniforms,uGlow:{value:0},uRay:{value:0},uRing:{value:0}}}),Pe.renderOrder=20,O.add(Ve,Pe);let ke=96,it=[],lt=11,Tt=()=>(lt=lt*16807%2147483647)/2147483647;for(let d=0;d<ke;d++)it.push(Tt(),Tt(),Tt(),d/ke);let Ke=k(new Dn);Ke.setAttribute("position",new _n(new Float32Array(ke*3),3)),Ke.setAttribute("aSeed",new _n(it,4));let gt=new er(Ke,pe({vertexShader:iw,fragmentShader:sw,...El,uniforms:{uT:We.uTime,uGather:{value:0},uBurst:{value:0},uLand:{value:0},uPx:{value:20},uFrom:{value:new D},uAt:{value:new D},uR:{value:Ae},uU:{value:ve}}}));gt.frustumCulled=!1,gt.renderOrder=21,O.add(gt);let R={cx:0,cy:0,t:0,dirn:0,rate:1,actor:"koron",from:{x:0,y:0,w:100},danceTo:0,yaw:0,pitch:0,view:1,landed:9,clock:0,picW:2.48,actorSize:1,present:{},at:"room",get out(){return this.at!=="room"},trip:null,touch:0,hu:0,hv:0},ue={sq:new Ut(300,8.5),wob:new Ut(520,8),lx:new Ut(210,6.4),lz:new Ut(210,6.4),dent:new Ut(420,15),px:new Ut(260,8),py:new Ut(260,8),pz:new Ut(260,8),yaw:new Ut(90,15),pit:new Ut(90,15),kl:new Ut(150,14),ex:new Ut(120,4.2),ey:new Ut(150,4.6),ez:new Ut(120,4.2)},Yt={sq:[230,6.2],wob:[420,6.4],lx:[210,5.2],lz:[210,5.2]},zn=Object.fromEntries(Object.keys(Yt).map(d=>[d,[ue[d].k,ue[d].c]]));function Ye(d){if(d=!!(d&&W),d!==_e){_e=d;for(let _ of Object.values(de))_.visible=!d;W.show(d);for(let _ of be)se[_]=d?W.parts[_]:de[_];for(let[_,[S,I]]of Object.entries(d?Yt:zn))ue[_].k=S,ue[_].c=I;for(let _ of["ex","ey","ez"])ue[_].to=0,ue[_].reset()}}let kn=()=>{_e&&(ue.ex.to=ue.lx.x*1.5+ue.px.x*.55,ue.ey.to=ue.sq.x*1.1+ue.py.x*.5,ue.ez.to=ue.lz.x*1.5+ue.pz.x*.55)},Ot=d=>.42*Math.tanh(d/.42),Wn=0,un=null,Cn=0,qn=0,fn=!1,It=null,on=0,In=0,jt=!0,dn=.15,xi=.29,Il=.25,De={yaw:new Ut(34,10.5),up:new Ut(34,10.5),turn:new Ut(110,19),ry:0,rp:0,sy:0,sp:0,movedAt:0,wait:!1,joyAt:0,joyTo:0,go:0,goTo:0,plan:null,busyAt:0},Pl=[De.yaw,De.up,De.turn],zr=0,Ll=()=>R.actor==="koron"&&!(_e&&(W.gaze===!1||W.rigid?.())),Nl=()=>R.actor!=="koron",D0=()=>Nl()||Ll()||we()&&Ne&&(!!W.ambient?.()||(W.headTop?.()??9)<2.03||R.clock<De.joyTo||st.on||R.hu>0)&&!R.trip&&ft?.id!=="koron",Qd=(d,_,S)=>{let I=Math.atan2(d,_)-lh,U=Math.atan2(Math.sin(I),Math.cos(I));return Math.abs(U)>2.5&&De.go?Math.sign(De.go)*S:hn(U,-S,S)};function ep(){let d=D0()&&R.t>=$t,_=R.hu>0,S=_?0:R.yaw,I=_?0:R.pitch,U=R.clock;if(R.trip||(De.turn.to=0),(S!==De.ry||I!==De.rp)&&(De.ry=S,De.rp=I,De.movedAt=U,De.wait=!0),De.wait&&U-De.movedAt>.3&&(De.wait=!1,De.sy=S,De.sp=I),De.plan&&U>De.plan[0].till&&(De.plan.shift(),De.plan[0]?De.plan[0].till=U+De.plan[0].t:De.plan=null),!d){De.plan=null,De.yaw.to=De.up.to=De.turn.to=0;return}if(m){De.yaw.to=0,De.up.to=dn;return}let $=hn(-De.sy*.86,-.42,.42),ee=dn+De.sp*.6;R.trip?($=0,ee=.02):ft?.live&&ft.id==="koron"&&U<De.goTo?($=De.go,ee=.03):U>=De.joyAt&&U<De.joyTo?ee+=xi-dn:De.plan&&($=hn($+De.plan[0].y,-.5,.5),ee=De.plan[0].u),De.yaw.to=$,De.up.to=ee}let Dl=(d=1.6)=>{De.plan=null,De.busyAt=performance.now(),m||(De.joyAt=R.clock+.08,De.joyTo=R.clock+d)},Ul=()=>Dl((W.headTop?.()??9)<2?4.6:2.9),U0=()=>{De.plan=null,De.wait=!1,De.ry=De.sy=R.yaw,De.rp=De.sp=R.pitch,De.joyTo=De.goTo=0,ep();for(let d of Pl)d.reset()},F0=()=>De.wait||De.plan||R.clock<De.joyTo||Pl.some(d=>!d.calm);function tp(d=Math.random()<.5?-1:1){if(m||!(Ll()||Nl())||R.t<$t||un||St||ft||fs||R.trip||R.dirn||R.hu>0||st.on||R.danceTo||R.clock<De.joyTo)return!1;if(Nl())return De.plan=[{t:1.5,till:R.clock+1.5,y:d*.16,u:Il}],Ze(),!0;let _=1+Math.random()*.6;return De.plan=[{t:_,till:R.clock+_,y:d*(.26+Math.random()*.1),u:.05}],Math.random()<.45&&De.plan.push({t:.9,till:0,y:-d*.2,u:.1}),on||(on=R.clock),Ze(),!0}function O0(){zr||m||fn||P||!(Ll()||Nl())||R.t<$t||(zr=setTimeout(()=>{zr=0,!(fn||P||document.hidden)&&(performance.now()-De.busyAt<6e3||!tp())&&Ze()},8e3+Math.random()*8e3))}let np=d=>{let _=Xe.get(d);if(!_?.moveMat||!en[d])return null;let S=en[d].key+(_.moves??0);return _.stayKey!==S&&(_.stayKey=S,_.stay=_.layout.koron()),_.stay},wn={},rw=structuredClone(Yo.day),Fl=null,kr="day",Vi=1;function B0(d,_){if(ft?.live)return;let S=R.present,I=Object.fromEntries(gi.map(ee=>[ee,d.includes(ee)])),U=JSON.stringify([I,_??{}]);if(U===b)return;let $=!b;b=U,R.present=I;for(let ee of gi)I[ee]&&(rt[ee].sprite?Rl(ee):ee.startsWith("h_")&&Zo(ee));tt.set(gi.filter(ee=>I[ee]),_);for(let ee of gi)I[ee]&&ee.startsWith("h_")&&!tt.saved[ee]&&tt.settle(ee);tt.placeDoor();for(let ee of gi){for(let le of se[ee]??[])le.visible=I[ee];for(let le of Dt[ee]??[])le.visible=I[ee]&&!(ee==="garland"&&le.userData.halo)}if(Qo(),st.on)for(let ee of gi)I[ee]&&!S[ee]&&(Sn[ee].s.v=2.4);Ie($||!R.dirn&&R.t<$t)}let jo="yo",ip=new et,z0=new et,sp=()=>!!(R.present.door&&tt.doorFits&&jo!=="none"),Qo=()=>{for(let d of se.door)d.visible=R.present.door&&tt.doorFits&&d.userData.style===jo};function k0(d){d!==jo&&(jo=d,rt.door.w=d==="wa"?1.14:.6,tt.placeDoor(),Qo(),b&&Ie())}function rp(d){let _=E0[d]??E0.white;yt.uBody.value.set(_.body),yt.uShade.value.set(_.shade),yt.uRim.value.set(_.rim),Ze()}let Gr=new Map,op=0;function ap(d){return Gr.has(d)||Gr.set(d,t(d+".webp").then(_=>createImageBitmap(_,{colorSpaceConversion:"none",premultiplyAlpha:"none"})).then(_=>{if(P)throw _.close?.(),Error("\u7D42\u4E86");let S=k(new ln(_));return S.flipY=!1,S.wrapS=S.wrapT=Qi,S.generateMipmaps=!0,S.minFilter=Rn,S.magFilter=Zt,S.anisotropy=4,S.colorSpace=d.startsWith("floor")?an:Un,S.needsUpdate=!0,S.userData={img:_},S}).catch(_=>{throw Gr.delete(d),_})),Gr.get(d)}async function G0({floor:d,left:_,right:S}){let I=++op,U=["floor_"+d,"wall_"+_[0],"wall_"+S[0]],[$,ee,le]=await Promise.all(U.map(ap));if(!(P||I!==op)){$e.tFloor.value=$,$e.tWallL.value=ee,$e.tWallR.value=le,$e.uFull.value.set(_[0]==="daisy"?1:0,S[0]==="daisy"?1:0),Ue.uFloorCol.value.set(R0[d]??R0.oak);for(let[Le,Je]of[["L",_[1]],["R",S[1]]]){let At=th[Je]??th.cream;$e["uBase"+Le].value.set(At[1]),$e["uInk"+Le].value.set(At[2])}lp=U,cp(),Ze()}}let lp=[];function cp(){let d=[...lp,...Xe.papers()];for(let[_,S]of Gr)d.includes(_)||(Gr.delete(_),S.then(I=>{I.dispose(),I.userData.img.close?.(),F.splice(F.indexOf(I),1)},()=>{}))}let Gs=(d,_,S)=>new Ce(d).lerp(new Ce(_),S),ch=()=>R.trip?R.trip.u<.5?R.trip.from:R.trip.to:R.at,up=()=>ch()!=="room";function ii(){let d=Fl??Yo[kr],_=Yo[kr],S=Vi,I=(le,Le)=>Gs(d[le][0],_[le][0],S).multiplyScalar(Xt(d[le][1],_[le][1],S));wn.sky=I("sky"),wn.sun=I("sun"),wn.win=I("win"),wn.lamp=Xt(d.lamp,_.lamp,S),Ue.uSky.value.copy(wn.sky),Ue.uSun.value.copy(wn.sun),Ue.uWin.value.copy(wn.win),Ft.uTop.value.copy(Gs(d.top,_.top,S)),Ft.uBot.value.copy(Gs(d.bot,_.bot,S)),Ft.uCloud.value.copy(Gs(d.cloud,_.cloud,S)),Ft.uStars.value=Xt(d.stars,_.stars,S),Ft.uMoon.value=Xt(d.moon,_.moon,S),Re.value=wn.lamp;let U=new Ce(1,.66,.3),$=R.present.dome?"dome":"",ee=R.present.bunny;ge.uLampA.value.copy(U).multiplyScalar($?wn.lamp*1.15:0),ge.uLampB.value.copy(new Ce(1,.74,.36)).multiplyScalar(ee?wn.lamp*.9:0),ge.uLampC.value.copy(new Ce(1,.72,.4)).multiplyScalar(wn.lamp),Ue.uLampCol.value[0].copy(U).multiplyScalar($?wn.lamp*.85*(up()?0:1):0),Ue.uLampCol.value[1].copy(U).multiplyScalar(ee?wn.lamp*.6*(up()?0:1):0),R.lampAt=[$?Dt.dome[0].userData.center.clone().applyMatrix4(Dt.dome[0].matrix):null,ee?Dt.bunny[0].userData.center.clone().applyMatrix4(Dt.bunny[0].matrix):null],(Xe.get(ch())?.lamps??[]).slice(0,2).forEach(([Le,Je],At)=>{R.lampAt[At]=Le,Ue.uLampCol.value[At].copy(U).multiplyScalar(wn.lamp*.5*Je)}),wn.bg="#"+Gs(d.bg,_.bg,S).getHexString(),wn.bg2="#"+Gs(d.bg2,_.bg2,S).getHexString(),wn.dark=Xt(d.stars,_.stars,S)}function V0(d,_=!1){if(!Yo[d]||d===kr&&(Vi===1||!_))return;let S=Fl??Yo[kr],I=Yo[kr],U=Vi,$=le=>"#"+Gs(S[le],I[le],U).getHexString(),ee=le=>["#"+Gs(S[le][0],I[le][0],U).getHexString(),Xt(S[le][1],I[le][1],U)];Fl={sky:ee("sky"),sun:ee("sun"),win:ee("win"),lamp:Xt(S.lamp,I.lamp,U),top:$("top"),bot:$("bot"),cloud:$("cloud"),stars:Xt(S.stars,I.stars,U),moon:Xt(S.moon,I.moon,U),bg:$("bg"),bg2:$("bg2")},kr=d,Vi=_||m?1:0,ii(),Ze()}let Vs={top:0,bottom:0},ea=1;function H0(d,_,S=Vs){A=Math.max(1,d),x=Math.max(1,_),Vs=S,ea=Math.min(window.devicePixelRatio||1,n),w.setPixelRatio(ea),w.setSize(A,x,!1),Ii(),Ze()}let Ol=40,ta=0,fs=null,vn={z:new Ut(170,24),x:new Ut(170,24),y:new Ut(170,24)};vn.z.x=vn.z.to=1;let W0=2.5,q0=.84,X0=1.2,hp=(d,_)=>{let S=Math.max(0,_-1)*.46;return hn(d,-S,S)},st={on:!1,u:0,bottom:0,pick:"",touched:new Set},Y0=new D(-2.42,5.36,-2.42),K0=.4,uh=d=>{let _=x-Vs.top-d;return[Math.min(A/8.72,_/9.15),Vs.top+_/2]};function Z0(d,_=Vs.bottom){if(d!==st.on){if(st.on=d,st.bottom=Math.max(Vs.bottom,_),ft&&Yr(!1),clearTimeout(qs),st.pick="",tt.away=d,_i.clear(),St=null,gr(),ue.dent.to=ue.sq.to=0,d||vi(),!d&&R.at!=="room"&&st.touched.clear(),!d&&st.touched.size){let S=[...st.touched];st.touched.clear(),tt.fitKoron(S)&&(ne(),b=JSON.stringify([R.present,tt.saved]),a?.(structuredClone(tt.saved)))}m||fn||R.t<$t||R.trip||R.hu>0?st.u=d?1:0:(ue.sq.v+=2.2,ue.wob.v+=1.6),Ii(),Ze()}}let Zn={px:0,u:new Ut(120,22)};function J0(d){let _=d>Vs.bottom?1:0;if(_&&Math.abs(d-Zn.px)>1&&(Zn.px=d,Zn.u.x&&Ii()),Zn.u.to===_){Ze();return}Zn.u.to=_,(m||fn)&&(Zn.u.reset(),Ii()),Ze()}function Ii(){let d=uh(Vs.bottom),_=uh(st.bottom),S=st.u&&bt(0,1,st.u);if(Ol=Xt(d[0],_[0],S),ta=Xt(d[1],_[1],S),Zn.u.x){let I=uh(Zn.px);Ol=Xt(Ol,I[0],Zn.u.x),ta=Xt(ta,I[1],Zn.u.x)}T=Ol*vn.z.x,R.cx=A*(.5+vn.x.x),R.cy=ta+x*vn.y.x,K.left=-R.cx/T,K.right=(A-R.cx)/T,K.top=R.cy/T,K.bottom=-(x-R.cy)/T,K.updateProjectionMatrix()}function vi(){if(fs=null,vn.z.to=1,vn.x.to=vn.y.to=0,m||fn){for(let d of Object.values(vn))d.reset();Ii()}Ze()}let $0=()=>fs||Object.values(vn).some(d=>!d.calm);function j0(d,_,S,I){if(d==="start"){if(fn||R.trip||R.dirn||R.hv||R.t<$t||ft?.live||St?.kind==="carry"||_t?.moved&&_t.b)return!1;clearTimeout(qs),De.plan=null,_t&&(_t=null),_i.clear(),St=null,un=null,ue.dent.to=ue.sq.to=0;for(let ee of["px","py","pz"])ue[ee].to=0;return R.touch=R.clock,fs={x:_,y:S,d:Math.max(24,I),z:vn.z.x,ox:vn.x.x*A,oy:vn.y.x*x},Ze(),!0}let U=fs;if(!U)return!1;if(d==="move"){let ee=R.hu>0,le=ee?.85:.66,Le=ee?1.7:W0,Je=hn(U.z*Math.max(24,I)/U.d,le,Le),At=Je/U.z,Ht=A/2,Bt=ta;vn.z.x=Je,vn.x.x=hp((_-Ht-(U.x-Ht-U.ox)*At)/A,Je),vn.y.x=hp((S-Bt-(U.y-Bt-U.oy)*At)/x,Je);for(let Gn of Object.values(vn))Gn.to=Gn.x,Gn.v=0;return U.lx=_,U.ly=S,Ii(),Ze(),!0}fs=null;let $=vn.z.x;if(R.hu>0){if($>X0&&d==="end"&&!Ws){let ee=xh(U.lx,U.ly);vh(vp(ee)??Z.reduce((le,Le)=>Math.hypot(ee.x-Pt[le].x.x,ee.z-Pt[le].z.x)<=Math.hypot(ee.x-Pt[Le].x.x,ee.z-Pt[Le].z.x)?le:Le))}vi()}else $<q0&&d==="end"&&!st.on?(vi(),f?.()):$<1.08&&vi();return Ze(),!0}let Bl=(d,_,S,I=new D)=>I.copy(ze).addScaledVector(Ae,(d-R.cx)/T).addScaledVector(ve,(R.cy-_)/T).addScaledVector(Se,S),ds=d=>{let _=d.clone().sub(ze);return{x:R.cx+_.dot(Ae)*T,y:R.cy-_.dot(ve)*T}},fp=new yn().setFromAxisAngle(new D(0,1,0),lh),Hi=new yn,Wi=new D,dp=new D,na=new D,qi=new yn,ia=new D,Xi=new D(0,1,0),pp=9.4,Tn={};function hh(){let d=R.t,_=R.actor==="koron",S=hn((d-1.42)/.82),I=d>=$t?1:S<=0?0:Jd(S,1.15),U=R.trip,$=U?U.u:1,ee=.5,le=ch(),Le=U&&U.from!=="soto"&&U.to!=="soto",Je=Le?.47:ee,At=U?$<Je?bt(.04,.4,$):1-bt(.6,.97,$):0,Ht=!U||Le?1:$<ee?1-.92*bt(.4,ee,$)**1.6:.08+.92*Jd(hn(($-ee)/.17),1),Bt=N[le].scale*R.actorSize,Gn=le==="room"||le==="soto"?null:np(le);le==="room"?cn.copy($d):Gn?cn.set(Gn.x,Gn.y,Gn.z):cn.set(...N[le].at);let Ki=le!=="soto"&&!U&&!R.hu?bt(0,1,st.u):0,Vl=Xt(1,K0,Ki);Ki&&(cn.lerp(Y0,Ki),cn.y+=4*st.u*(1-st.u)*.9),_e&&W.roam&&!U&&!(R.hu>0)&&!(le==="room"&&st.u>0)&&d>=$t&&ft?.id!=="koron"&&(cn.x+=W.roam.x,cn.z+=W.roam.z,le==="room"&&(W.roam.x||W.roam.z)&&(cn.y=J(cn.x,cn.z)));let xr=1,vr=0,kt=U?Math.sign(q.indexOf(U.to)-q.indexOf(U.from)):0,yi=Le?kt>0?bt(.36,.72,$):bt(.28,.64,$):0;if(U){let Qe=le===U.from?U.to:U.from,Pn=Le&&le==="room"&&Qe==="genkan";if(Pn&&!sp())zs.set(2.8,.02,.95);else if(Pn){let si=tt.pose("door");zs.set(si.p[0],.02,si.p[2]),Wi.set(jo==="wa"?-.46:0,0,.34).applyAxisAngle(Xi,si.yaw),zs.add(Wi)}else zs.set(...N[le].doors[Qe]??N[le].doors.any??N[le].doors[le==="room"?"kitchen":"room"]);let ua=cn.x,ha=cn.z,fa=bt(.86,1,At);if(we()){let si=$<Je?1:-1,Xl=(zs.x-ua)*si,kp=(zs.z-ha)*si;Math.hypot(Xl,kp)>.05&&(vr=Math.atan2(Xl,kp)-lh)}if(cn.lerp(zs,At),le==="genkan"&&Le&&(cn.y=Os.floor*bt(Os.edge-.25,Os.edge+.25,cn.z)),we()||(cn.y+=Math.abs(Math.sin(At*Math.PI*2.5))*(le==="soto"?.3:.5)*(1-fa)),xr=Xt(1,le==="soto"?.36:.4,bt(.1,.95,At))*(1-fa),Ll()){let si=$<Je?1:-1,Xl=$>.02&&$<.9;De.go=De.turn.to=Xl?Qd((zs.x-ua)*si,(zs.z-ha)*si,.85):0,U.half!==si&&(U.half&&De.turn.reset(),U.half=si)}le==="room"&&ne();let Hx=Le&&(U.from==="genkan"||U.to==="genkan")?U.to==="genkan"?bt(.1,.26,$):bt(.42,.52,$)*(1-bt(.86,.97,$)):0;for(let si of se.door)si.userData.slide&&si.matrix.copy(ip).multiply(z0.makeTranslation(.9*Hx,0,0))}let Zi=(U&&!Le?$<ee?.9*bt(.38,ee,$):-.9*(1-bt(ee,.7,$)):0)+R.yaw+ue.yaw.x+(d>=$t?0:(1-bt(0,1,S))*-.95),Np=R.pitch+ue.pit.x;qi.setFromAxisAngle(Ae,Np).multiply(Hi.setFromAxisAngle(Xi,Zi)),G.quaternion.copy(qi);let Kr=Xt(.16,1,I)*Ht;G.scale.setScalar(Kr);for(let Qe of q)me[Qe].visible=S>0&&(Le?Qe===U.from&&yi<.999||Qe===U.to&&yi>.001:le===Qe);ia.copy(ze).sub(Wi.copy(ze).applyQuaternion(qi).multiplyScalar(Kr)),G.position.copy(ia);for(let Qe of q)Qe!=="room"&&(me[Qe].quaternion.copy(qi),me[Qe].position.copy(ia),me[Qe].scale.setScalar(Kr));if(Le){for(let Qe of[U.from,U.to])Xe.get(Qe)?.hideHigh(!1);me[U.from].position.addScaledVector(Ae,-kt*pp*yi),me[U.to].position.addScaledVector(Ae,kt*pp*(1-yi))}let aa=R.hu>0;if(aa?rx(Np):ht.value<90&&sx(),le==="soto"){qe.value=m?0:hn((40-(R.clock-R.touch))/4),ae.uPx.value=T*ea;for(let Qe of je)Qe.position.y=Qe.userData.y+Math.sin(B.value*1.9)*.028*qe.value}if((Object.values(Sn).some(Qe=>!Qe.y.calm||!Qe.s.calm||Qe.y.x||Qe.s.x)||ft?.live)&&ne(),G.updateMatrixWorld(!0),ge.uRoomInv.value.copy(G.matrixWorld).invert(),!aa)for(let Qe of U?[U.from,U.to]:[le])Xe.get(Qe)?.frame();let la=R.from,Hl=la.w/T/2.48,Ix=Xt(la.x,A/2,.55),Wl=bt(Bn,1.54,d),Px=1+.42*Jd(hn((d-1.08)/.5),1.6)*bt(1.05,1.2,d),Lx=Xt(Hl,Math.max(Hl,1),.35*Wl)*Px,Nx=Xt(la.y,Math.min(la.y,R.cy+1.2*T),Wl)-Wl*.55*T;Bl(Xt(la.x,Ix,Wl),Nx,14,dp),na.copy(cn).applyQuaternion(qi).add(ia),Kr!==1&&na.copy(cn).applyQuaternion(qi).multiplyScalar(1).add(Wi.copy(ze).sub(Wi.clone().applyQuaternion(qi)));let tn=hn((d-2.12)/(Bs-2.12)),Dp=tn*tn*(3-2*tn)*.35+tn*.65,Dx=bt(1.9,2.1,d)*(1-bt(2.1,2.2,d));z.position.lerpVectors(dp,na,Dp);let Ux=4*tn*(1-tn);z.position.addScaledVector(ve,Ux*(1.15+(1-tn)*.9)),U&&z.position.copy(cn).multiplyScalar(Kr).applyQuaternion(qi).add(me[le].position);let Zr=U?Math.max(.001,Bt*xr*Kr):Xt(Lx,Bt,Dp)*Vl;if(z.scale.setScalar(Zr),Hi.copy(qi).multiply(fp),z.quaternion.copy(Ct).slerp(Hi,bt(.25,1,tn)),_e&&!aa&&d>=$t){let Qe=U?vr:W.roam?.yaw;Qe&&z.quaternion.multiply(Hi.setFromAxisAngle(Xi,Qe))}let Jr=bt(.55,1,tn);De.turn.x&&z.quaternion.multiply(Hi.setFromAxisAngle(Xi,De.turn.x*Jr));let Fx=Math.sin(hn((d-1.1)/.9)*Math.PI*2)*.26*(d<2.1?1:0);z.quaternion.multiply(Hi.setFromAxisAngle(Xi,Fx)),tn>0&&tn<1&&z.quaternion.multiply(Hi.setFromAxisAngle(new D(0,0,1),Math.sin(tn*Math.PI)*-.3));let Ox=tn>0&&tn<1?Math.cos(tn*Math.PI)**2*.17*bt(0,.15,tn)-(1-Math.abs(2*tn-1))*.04:0,Up=d>Bn&&d<2?.2*Math.exp(-(d-Bn)*4.2)*Math.cos((d-Bn)*17):0,Bx=-.065*bt(.8,1,tn);We.uSag.value=bt(.8,1,tn)*(_e?.4:1),We.uSq.value=hn(Bx+ue.sq.x+(U&&At>0&&At<1?(Math.abs(Math.sin(At*Math.PI*2.5))-.45)*.26:0)+Ox+Up-Dx*.24,-.52,.6),We.uWob.value=ue.wob.x+Up*.35;{let Qe=we(),Pn=De.yaw.x*Jr,ua=De.up.x*Jr;if(We.uGaze.value.set(Qe?0:Pn,Qe?0:ua),Qe){let ha=W.headTop?.()??W.top,fa=1-bt(1.05,1.5,ha);ce.uGz.value.set(Pn*(1-.6*fa),ua*(1-.35*fa)),ce.uGzTop.value=ha}}We.uLean.value.set(ue.lx.x,ue.lz.x),We.uDent.value=ue.dent.x,We.uPull.value.set(ue.px.x,ue.py.x,ue.pz.x),_e&&(kn(),W.uEar.value.set(Ot(ue.ex.x-ue.ex.to),Ot(ue.ey.x-ue.ey.to)*.8,Ot(ue.ez.x-ue.ez.to)),W.uFlop.value.set(Ot(ue.ey.to-ue.ey.x)*.55,0)),We.uTime.value=R.clock,We.uShiver.value=0,We.uWhite.value=d>=1.75?0:1-bt(Bn+.05,1.62,d),We.uSweep.value=d>1.5&&d<2.1?Xt(-1.3,1.3,(d-1.5)/.55):9,We.uGround.value=tn,z.visible=_&&d>=Bn;let Fp=U||_e&&j.value>.3||R.clock<Wn||d>1.5&&d<Bs;if(se.koron_smile.visible=Fp,se.koron_mouth.visible=!Fp,tn>=1&&(ue.kl.x>5e-4||ft?.live)&&z.position.addScaledVector(Xi,ue.kl.x),ft?.live&&!ft.R&&ft.id!=="koron"){let{p:Qe,wall:Pn}=tt.pose(ft.id);ge.uLift.value.set(Qe[0],Qe[1],Qe[2],Pn?0:rt[ft.id].r*1.05)}else ge.uLift.value.w=0;if(aa){let Qe=me[le];z.position.copy(cn).multiplyScalar(Qe.scale.x).applyQuaternion(Qe.quaternion).add(Qe.position),Zr=Bt*Qe.scale.x,z.scale.setScalar(Zr),z.quaternion.copy(Vr).multiply(fp),De.turn.x&&z.quaternion.multiply(Hi.setFromAxisAngle(Xi,De.turn.x))}Ne&&_e&&(z.updateMatrix(),ce.uGzFrom.value.copy(z.matrix),ce.uGzTo.value.copy(z.matrix).invert()),ge.uFlat.value=_?1:.36;let zx=Math.max(0,z.position.y-na.y);ge.uShadow.value.set(cn.x+ue.lx.x*.1,.08+zx*(tn<1?1:0)+ue.kl.x,cn.z,(_?1.16:R.picW*.4)*(Bt/.96)*Vl*(U?Math.max(.001,xr):1)*(_e&&W.roam?.shadowScale||1)*(we()?1:1-Math.min(0,ue.sq.x)*.3));let kx=tn<=0?0:_?bt(.45,1,tn):bt(.45,1,tn)*.8;for(let Qe of q)Oe[Qe].value=Qe===le?kx*(1-Ki):0;for(let Qe of[0,1]){let Pn=R.lampAt?.[Qe];Pn&&Ue.uLampPos.value[Qe].copy(Pn).applyQuaternion(qi).add(ia)}for(let Qe of Object.values(Dt))for(let Pn of Qe)Pn.userData.halo&&Pn.quaternion.copy(G.quaternion).invert().multiply(Ct);let Gx=hn((d-.35)/.7),ca=d<Bn?bt(.45,Bn,d)**2:Math.exp(-(d-Bn)*4.6),Op=Wi.copy(z.position).addScaledVector(d<2.12?ve:Xi,.95*Zr);for(let Qe of[Ve,Pe])Qe.position.copy(Op).addScaledVector(Se,Qe===Ve?-4:4),Qe.visible=d>.3&&d<2.3;let ql=Ve.material.uniforms,Bp=Pe.material.uniforms;Ve.scale.setScalar(5+7*ca*Hl+3),ql.uGlow.value=ca*.95,ql.uRay.value=ca*1.15*bt(.6,1,d),ql.uRot.value=d*.9,ql.uRing.value=hn((d-Bn)/.75),Pe.scale.setScalar(4.6+2.5*ca),Bp.uGlow.value=ca*.62*(d<Bn+.55?1:0),Bp.uRing.value=0;let $r=gt.material.uniforms;$r.uGather.value=d<1.15?Gx:0,$r.uBurst.value=d>Bn?hn((d-Bn)/1.05):0,$r.uLand.value=R.landed<.75?R.landed/.75:0,$r.uFrom.value.copy(Op).addScaledVector(Se,6),$r.uAt.value.copy(na).addScaledVector(Se,5),$r.uPx.value=T*.42*ea,gt.visible=d>.3&&d<2.2||R.landed<.75;let zp=d<Bn?bt(.28,.95,d):0,Vx=d<.3?Math.sin(hn(d/.28)*Math.PI):0,Eh=bt(1.34,1.98,d);if(Tn.flat=1-bt(1.42,1.98,d),Tn.flatScale=Xt(1,.36,Eh*Eh*.6+Eh*.4),Tn.bg=bt(1.22,1.75,d),Tn.shakeX=Math.sin(d*74)*zp*2.6,Tn.shakeR=Math.sin(d*63+1)*zp*1.9,Tn.hop=Vx*7,Tn.white=d<Bn?bt(.55,Bn,d):_?0:1-bt(Bn+.05,1.62,d),Tn.actor=_?d<Bn?"pic":"gl":"pic",Tn.t=d,Tn.done=d>=$t,Tn.bgA=wn.bg,Tn.bgB=wn.bg2,Tn.dark=wn.dark,!_){let Qe=ds(z.position),Pn=1+We.uSq.value;Tn.pic=d<Bn?null:{x:Qe.x,y:Qe.y,s:Zr/Hl,sx:1/Math.sqrt(Pn),sy:Pn,r:-(ue.lx.x-ue.lz.x)*12+(tn>0&&tn<1?Math.sin(tn*Math.PI)*9:0),up:De.up.x*Jr,yaw:m||aa||U?De.yaw.x*Jr:(De.yaw.x+(R.yaw+ue.yaw.x)*.86)*Jr}}Tn.pick=st.on&&st.pick&&!ft&&(ms()?.layout??tt).has(st.pick)?Ip(st.pick):null,Tn.house=R.hu>.85?Z.map(Qe=>{ph.set(0,0,0);let Pn=ds(ra(Pt[Qe].x.x+.33,Pt[Qe].y.x,Pt[Qe].z.x+.33,ph));return{id:Qe,x:Pn.x,y:Pn.y}}):null;let Rh=ds(z.position);Tn.head={x:Rh.x,y:Rh.y-(_?_e?W.headTop?.()??W.top:1.93:0)*T*Zr,foot:Rh.y}}function fh(){return jt||!Zn.u.calm||st.u!==(st.on?1:0)||$0()||R.trip||fx()||ni.busy||ft?.live||Object.values(Sn).some(d=>!d.y.calm||!d.s.calm)||Xe.get(R.at)?.busy||R.dirn||R.danceTo||un||Vi<1||R.landed<.8||R.clock<Wn+.05||j.value>0||on||F0()||!Object.values(ue).every(d=>d.calm)||!!(_e&&W.busy?.())}let Vr=new yn,dh=new yn,ph=new D,zl=new D,mh=new D,Gt={},Pt={},pr={},_t=null,gh=!1,sa=.45,ps={x:new Ut(120,20),z:new Ut(120,20),k:new Ut(120,20)};for(let d of Z)Gt[d]={...N[d].cell},Pt[d]={x:new Ut(260,22),z:new Ut(260,22),a:new Ut(150,14),y:new Ut(200,16)};function Q0(d){let _=Object.fromEntries(d.map(I=>[I.id,I.type])),S=!1;for(let I of Object.keys(X))if(_[I]!==X[I]){R.at===I&&(R.at="room",ii()),_t?.b===I&&(_t=null),ft?.R?.id===I&&(ft=null,St=null),Xe.close(I),O.remove(me[I]);for(let U of[me,Pt,Gt,pr,ye,Oe,N,X,en])delete U[I];S=!0}for(let{id:I,type:U,x:$,z:ee,r:le}of d)if(X[I])Gt[I]={x:$,z:ee,r:le&3};else{let[Le,Je,At]=Sl[U].koron,Ht=me[I]=new Nn;Ht.visible=!1,O.add(Ht),X[I]=U,Oe[I]={value:0},N[I]={at:[Le,.02,Je],scale:At,doors:{any:[-1.3,.02,2.75]},wall:"#f3e9d8",cell:{x:$,z:ee,r:le}};let Bt=new Mt(k(new Ti(3.6,.3,.8)),Be[0].material);Bt.position.set(-.9,.1,2.6),Bt.visible=!1,Bt.userData.item="in",Ht.add(Bt),ye[I]=[Bt],Pt[I]={x:new Ut(260,22),z:new Ut(260,22),a:new Ut(150,14),y:new Ut(200,16)},Gt[I]={x:$,z:ee,r:le&3},Pt[I].x.x=$,Pt[I].z.x=ee,Pt[I].a.x=Pt[I].a.to=(le&3)*Math.PI/2,Pt[I].y.x=R.hu>0?2.4:0,S=!0}if(S){let I=d.map(U=>U.id);q=[...I.slice().reverse(),...or],Z=[...bl,...I]}Hr(R.hu===0),Ze()}function ex(d,{items:_,place:S,decor:I}){let U=en[d]??={},$=JSON.stringify([_,S]),ee=JSON.stringify(I);U.key===$&&U.decorKey===ee||(Object.assign(U,{items:_,place:S,decor:I,key:$,decorKey:ee}),Hn(d))}let Hs=6,tx=(d,_)=>Math.abs(d.x-_.x)+Math.abs(d.z-_.z)===1,mp=d=>{let _=Object.keys(d),S=new Set([_[0]]),I=[_[0]];for(;I.length;){let U=I.pop();for(let $ of _)!S.has($)&&tx(d[U],d[$])&&(S.add($),I.push($))}return S.size===_.length},nx=d=>{let _=Z.filter(I=>I!==d),S=[];for(let I of _)for(let[U,$]of[[1,0],[-1,0],[0,1],[0,-1]]){let ee={x:Gt[I].x+U,z:Gt[I].z+$};!_.some(le=>Gt[le].x===ee.x&&Gt[le].z===ee.z)&&!S.some(le=>le.x===ee.x&&le.z===ee.z)&&mp({...Gt,[d]:ee})&&S.push(ee)}return S};function Hr(d=!1){let _=Le=>{let Je=Z.map(At=>Le(Gt[At]));return[Math.min(...Je),Math.max(...Je)]},[S,I]=_(Le=>Le.x-Le.z),[U,$]=_(Le=>Le.x+Le.z),ee=(S+I)/2,le=(U+$)/2;ps.x.to=(ee+le)/2,ps.z.to=(le-ee)/2,ps.k.to=Math.min(.66,8.4/((I-S+2)*Hs*Math.SQRT1_2),9.5/(($-U+2)*Hs*.46));for(let Le of Z)if(Pt[Le].x.to=Gt[Le].x,Pt[Le].z.to=Gt[Le].z,d){Pt[Le].a.to=Gt[Le].r*Math.PI/2;for(let Je of Object.values(Pt[Le]))Je.reset()}if(d)for(let Le of Object.values(ps))Le.reset()}let ix={};function gp(){let d=ix.box??=k(new Ti(1,1,1)).translate(0,.5,0);for(let _ of Z){if(pr[_])continue;let S=pr[_]=new Nn,I=(ee,le,Le,Je,At,Ht)=>{let Bt=new Mt(d,pe({vertexShader:qd,fragmentShader:Xd,uniforms:{uSky:Ue.uSky,uSun:Ue.uSun,uSunDir:Ue.uSunDir,uC:ee}}));return Bt.position.set(Je,-.24,At),Bt.scale.set(le,1,Le),Bt.userData.wall=Ht,Bt.frustumCulled=!1,S.add(Bt),Bt},U=_==="room"?[$e.uBaseL,$e.uBaseR]:Xe.get(_)?.out??[0,1].map(()=>({value:Or(N[_].wall)}));I(U[0],.41,5.98,-2.785,0,!0),I(U[1],5.98,.41,0,-2.785,!0);for(let ee of[I(U[0],.53,5.985,-2.725,0,!1),I(U[1],5.985,.53,0,-2.725,!1)])ee.userData.cap=!0,ee.scale.y=.07;let $=I({value:Or("#efe2d0")},5.975,5.975,0,0,!1);if($.position.y=-.588,$.scale.y=.345,me[_].add(S),N[_].back){let{x:ee,w:le,h:Le,arch:Je,c:At}=N[_].back,Ht=new Io;Ht.moveTo(ee-le,0),Ht.lineTo(ee+le,0),Ht.lineTo(ee+le,Le),Je?Ht.absarc(ee,Le,le,0,Math.PI):Ht.lineTo(ee-le,Le),Ht.lineTo(ee-le,0);let Bt=new Mt(k(new Ka(Ht,{depth:.1,bevelEnabled:!1,curveSegments:24})),pe({vertexShader:qd,fragmentShader:Xd,uniforms:{uSky:Ue.uSky,uSun:Ue.uSun,uSunDir:Ue.uSunDir,uC:{value:Or(At)}}}));Bt.position.z=-2.62,Bt.userData.back=!0,S.add(Bt)}}}let Yi=new Mt(k(new jn(5.7,5.7)),pe({vertexShader:ar,fragmentShader:"varying vec2 vUv; void main(){ vec2 d = abs(vUv - .5) * 2.; float e = max(d.x, d.y); gl_FragColor = vec4(.98, .72, .60, (.30 + .5 * smoothstep(.90, .93, e)) * (1. - smoothstep(.985, 1., e))); }",transparent:!0,depthWrite:!1,depthTest:!1}));Yi.geometry.rotateX(-Math.PI/2),Yi.visible=!1,Yi.renderOrder=2,O.add(Yi);function xp(d){if(gh!==d){gh=d,se.sky.visible=!d;for(let _ of gi){if(_==="door")continue;let S=R.present[_]&&!(d&&(rt[_].kind==="wall"||rt[_].kind==="fixed"||tt.pose(_).p[1]>1.45));for(let I of se[_]??[])I.visible=S;for(let I of Dt[_]??[])I.visible=S&&!(_==="garland"&&I.userData.halo)&&!(d&&I.userData.halo)}for(let _ of Z)Xe.get(_)?.hideHigh(d);Qo()}}function sx(){ht.value=99,xp(!1),Ws="",Yi.visible=!1;for(let d of Object.values(pr))d.visible=!1}let ra=(d,_,S,I)=>I.set(d*Hs-zl.x,_,S*Hs-zl.z).sub(mh).multiplyScalar(sa).applyQuaternion(Vr).add(ze);function rx(d){let _=bt(0,1,R.hu),S=Pt[R.at]??Pt.room,I=-S.a.x,U=Math.atan2(Math.sin(I),Math.cos(I));sa=Math.exp(Xt(0,Math.log(ps.k.x),_)),Vr.setFromAxisAngle(Ae,d+.24*_).multiply(dh.setFromAxisAngle(Xi,U*(1-_)+R.yaw)),zl.set(Xt(S.x.x,ps.x.x,_)*Hs,0,Xt(S.z.x,ps.z.x,_)*Hs),mh.copy(ze).lerp(ph.set(0,.1,0),_),ht.value=Xt(5.6,1.32,bt(.05,.75,R.hu)),xp(R.hu>.3);for(let $ of Z){let ee=Pt[$],le=me[$];if(le.visible=R.hu>.02||$===R.at,le.quaternion.copy(Vr).multiply(dh.setFromAxisAngle(Xi,ee.a.x)),le.scale.setScalar(sa),ra(ee.x.x,ee.y.x,ee.z.x,le.position),pr[$]){pr[$].visible=!0;for(let Le of pr[$].children)Le.userData.back?Le.visible=ht.value<5:Le.userData.cap?(Le.position.y=ht.value-.05,Le.visible=ht.value<5):Le.userData.wall&&(Le.scale.y=Math.min(5.46,ht.value)+.24)}}Yi.visible=!!(_t?.cell&&_t.moved),Yi.visible&&(ra(_t.cell.x,-.6,_t.cell.z,Yi.position),Yi.quaternion.copy(Vr),Yi.scale.setScalar(sa)),G.updateMatrixWorld(!0),ge.uRoomInv.value.copy(G.matrixWorld).invert();for(let $ of Z)Xe.get($)?.frame()}let Ws="",xh=(d,_)=>{let S=dh.copy(Vr).invert(),I=Bl(d,_,40).sub(ze).applyQuaternion(S).multiplyScalar(1/sa).add(mh).add(zl),U=Se.clone().negate().applyQuaternion(S),$=(.4-I.y)/U.y;return{x:(I.x+U.x*$)/Hs,z:(I.z+U.z*$)/Hs}},vp=d=>Z.find(_=>Math.abs(d.x-Pt[_].x.x)<.5&&Math.abs(d.z-Pt[_].z.x)<.5);function ox(d,_,S){let I=xh(_,S),U=vp(I),$=Ws&&U!==Ws?void 0:U;return _t={id:d,b:$,x:_,y:S,p:I,moved:!1,yaw:R.yaw,from:$&&{...Gt[$]}},Ze(),"house"}function ax(d,_,S){if(!_t||_t.id!==d||!_t.moved&&Math.hypot(_-_t.x,S-_t.y)<9)return;if(!_t.b){_t.moved=!0;let le=.6;R.yaw=le*Math.tanh((_t.yaw+(_-_t.x)*.005)/le),Ze();return}_t.moved||(_t.moved=!0,Pt[_t.b].y.to=1.1,_t.cells=nx(_t.b),l?.(_t.b));let I=xh(_,S),U=Pt[_t.b];U.x.to=_t.from.x+I.x-_t.p.x,U.z.to=_t.from.z+I.z-_t.p.z;let $=_t.from,ee=Math.hypot(U.x.to-$.x,U.z.to-$.z);for(let le of _t.cells){let Le=Math.hypot(U.x.to-le.x,U.z.to-le.z);Le<ee&&(ee=Le,$=le)}_t.cell=$,Ze()}function lx(d,_){let S=_t;if(!S||S.id!==d)return;if(_t=null,!S.b){Ze();return}if(!S.moved){!_&&!Ws&&vh(S.b);return}let I=_?S.from:S.cell??S.from;Gt[S.b]={...Gt[S.b],x:I.x,z:I.z},Pt[S.b].y.to=0,cx(),Hr(),h?.(structuredClone(Gt)),Ze()}function cx(){let d=Gt.room.x,_=Gt.room.z;if(!(Math.max(...Z.flatMap(S=>[Math.abs(Gt[S].x),Math.abs(Gt[S].z)]))<40))for(let S of Z){Gt[S].x-=d,Gt[S].z-=_;for(let I of["x","z"])Pt[S][I].x-=I==="x"?d:_}}function ux(d){Pt[d]&&(Gt[d].r=(Gt[d].r+1)%4,Pt[d].a.to+=Math.PI/2,Pt[d].y.v=5,h?.(structuredClone(Gt)),Ze())}let mr=null,_p=!1;function vh(d){Ws||R.hv||!Z.includes(d)||(vi(),R.at=d,R.yaw=R.pitch=0,ii(),R.hv=-1,c?.("enter:"+d),Ze())}function hx(d,_=!0){for(let S of Z){let I=d?.[S];Number.isInteger(I?.x)&&Number.isInteger(I?.z)?Gt[S]={x:I.x,z:I.z,r:(I.r|0)&3}:bl.includes(S)&&(Gt[S]={...N[S].cell})}if(new Set(Z.map(S=>Gt[S].x+","+Gt[S].z)).size<Z.length||!mp(Gt))for(let S of bl)Object.keys(X).length||(Gt[S]={...N[S].cell});Hr(_)}Hr(!0);let fx=()=>R.hv||_t||R.hu>0&&[...Object.values(ps),...Z.flatMap(d=>Object.values(Pt[d]))].some(d=>!d.calm),dx=()=>R.at==="soto"&&!m&&R.t>=$t&&R.clock-R.touch<40||fe();function _h(d){if(Cn=0,P||fn)return;if(qn&&d-qn<30&&!fh()){Cn=requestAnimationFrame(_h);return}let _=qn?Math.min(.05,(d-qn)/1e3):1/60;qn=d;try{yp(_),Wr()}catch(S){console.warn(S),r?.(S);return}fh()||dx()?(Cn||(Cn=requestAnimationFrame(_h)),R.at==="soto"&&!fh()&&bp(!0)):Cn||(qn=0,bp())}function yp(d){if(jt=!1,R.clock+=d,R.landed+=d,_e&&W.step?.(d,{at:R.at,inside:R.t>=$t,trip:!!R.trip,carry:ft?.id==="koron",decorate:st.on||st.u>0,house:R.hu>0,reduced:m,layout:tt,home:$d,clock:R.clock}),B.value+=d*(.15+.85*qe.value),!fs&&Object.values(vn).some(S=>S.x!==S.to||S.v)){let S=Math.max(1,Math.ceil(d*240));for(let I of Object.values(vn)){for(let U=0;U<S;U++)I.step(d/S);I.calm&&I.reset()}Ii()}if(Zn.u.calm||(Zn.u.step(d),Zn.u.calm&&Zn.u.reset(),Ii()),st.u!==(st.on?1:0)&&(st.u=hn(st.u+(st.on?d:-d)/.5),st.u===(st.on?1:0)&&(R.landed=.3,ue.sq.v=-3,ue.wob.v=2),Ii()),R.trip){let S=R.trip.u;R.trip.u+=d/2.1,S<.5&&R.trip.u>=.5&&ii(),R.trip.u>=1&&bh(!0)}if(R.dirn){let S=R.t;R.t=hn(R.t+R.dirn*d*R.rate,0,$t),S<Bs&&R.t>=Bs&&R.dirn>0&&wh(),(R.dirn>0&&R.t>=$t||R.dirn<0&&R.t<=0)&&wp()}if(R.hv&&(R.hu=hn(R.hu+R.hv*d/.85),R.hu===(R.hv>0?1:0))){R.hv=0;let S=mr;mr=null,S?.(),R.hu||(R.landed=.25,ue.sq.v=-2.2)}if(R.hu>0){let S=Math.max(1,Math.ceil(d*240)),I=[...Object.values(ps),...Z.flatMap(U=>Object.values(Pt[U]))];for(let U=0;U<S;U++)for(let $ of I)$.step(d/S);for(let U of I)U.calm&&U.reset()}if(R.danceTo){let S=R.clock<R.danceTo,I=Math.sin((R.danceTo-R.clock)*12.2);ue.lx.to=S?I*.3:0,ue.lz.to=S?-I*.3:0,ue.sq.to=S?-.05+.07*Math.cos((R.danceTo-R.clock)*24.4):0,S||(R.danceTo=0)}if(Vi<1&&(Vi=Math.min(1,Vi+d/1.1),ii(),Vi>=1&&(Fl=null)),on){let S=(R.clock-on)/.19;j.value=S>=1?0:Math.sin(hn(S)*Math.PI)**.6*.94,S>=1&&(on=0)}{let S=Xe.get(R.at);if(S?.busy){for(let I=0;I<8;I++)S.step(d/8);S.arrange()}}ep();let _=Math.max(1,Math.ceil(d/(1/240)));for(let S=0;S<_;S++){kn();for(let I of Pl)I.step(d/_);for(let I of Object.values(ue))I.step(d/_);for(let I of Object.values(Sn))I.y.step(d/_),I.s.step(d/_)}for(let S of Object.values(Sn))S.y.calm&&S.y.reset(),S.s.calm&&S.s.reset();for(let S of[...Object.values(ue),...Pl])S.calm&&S.reset()}let yh=e?.getContext("2d"),Sp=new D,Sh="",Mh=!1;function px(){if(!yh)return;let d=[];if(Tn.pic&&R.actor!=="koron"&&R.at==="room"&&!R.trip&&!R.hu){let S=U=>U.x*Se.x+U.z*Se.z,I=S(z.position);for(let U of gi){if(!tt.has(U)||rt[U].low||rt[U].kind==="wall"||rt[U].kind==="fixed")continue;let $=tt.spot(U).on;$==="up"||$==="low"||(Sp.set(...tt.pose($==="table"||$==="dresser"?$:U).p).applyMatrix4(G.matrixWorld),S(Sp)>I+.02&&d.push(U))}}let _=d.join();if(_!==Sh){Sh=_;for(let S of gi)for(let I of[...se[S]??[],...Dt[S]??[]])d.includes(S)&&!I.userData.halo&&I.material!==cr?I.layers.enable(1):I.layers.disable(1)}!d.length&&!Mh||(e.width!==s.width||e.height!==s.height?(e.width=s.width,e.height=s.height):yh.clearRect(0,0,e.width,e.height),Mh=d.length>0,Mh&&(K.layers.set(1),w.render(O,K),K.layers.set(0),yh.drawImage(s,0,0)))}function Wr(){ni.busy&&ni.step(),hh(),px(),w.render(O,K),Mp++,i?.(Tn)}let Mp=0;function Ze(){jt=!0,!Cn&&!fn&&!P&&(qn=0,Cn=requestAnimationFrame(_h))}function bh(d){let _=R.trip;_&&(R.trip=null,R.at=_.to,De.busyAt=performance.now(),ne(),R.touch=R.clock,ii(),d&&(wh(),ue.sq.v=-2.6,ue.wob.v=1.8),_.done(),Ze())}function bp(d){O0(),!(d&&In)&&(clearTimeout(In),!(m||fn||P||R.actor!=="koron"||we()||R.t<$t)&&(In=setTimeout(()=>{In=0,!(fn||P||document.hidden)&&(on=R.clock,Ze())},4200+Math.random()*4200)))}function wh(){R.landed=0,ue.sq.v=-5.6,ue.wob.v=3.4,ue.lx.v=.9,ue.lz.v=.4}function wp(){R.dirn=0;let d=It;It=null,d?.()}function kl(d){R.t=d;for(let _ of Object.values(ue))_.reset();d>=$t&&(R.landed=9),wp(),U0(),Ze()}function gr(){un=null;for(let d of["px","py","pz","yaw","pit"])ue[d].to=0}let Tp=(d,_,S)=>new Promise(I=>{It?.(),It=I,S!==void 0&&(R.t=S),R.dirn=d,R.rate=_,Ze()}),mx=(d,_)=>{let S=or.includes(d),I=or.includes(_);if(!S||!I)return d==="soto"||_==="soto"?["genkan",_].filter((Le,Je,At)=>At.indexOf(Le)===Je&&Le!==d):[_];let U=or.indexOf(d),$=or.indexOf(_),ee=Math.sign($-U),le=[];for(let Le=U;Le!==$;Le+=ee)le.push(or[Le+ee]);return le},qr=new il,Xr=new Te,_i=new Map,St=null,gx=(d,_)=>{if(R.actor!=="koron"||R.t<$t||st.on||st.u>0)return null;Xr.set(d/A*2-1,1-_/x*2),z.updateMatrixWorld(!0),qr.setFromCamera(Xr,K);let S=se.koron_body,I=We.uGaze.value,U=2.075,$=.46*U,ee=S.matrixWorld.clone(),le=new et,Le=new et,Je=.9,At=null;for(let Ht=0;Ht<3;Ht++){le.makeTranslation(0,$,0).premultiply(fr.makeRotationY(I.x*Je)).multiply(fr.makeRotationX(-I.y*Je)).multiply(fr.makeTranslation(0,-$,0)),S.matrixWorld.multiplyMatrices(z.matrixWorld,le).multiply(S.matrix);let Bt=qr.intersectObject(S,!1)[0];if(!Bt){if(At||Je<.3)break;Je=.2;continue}let Gn=Bt.point.clone().applyMatrix4(Le.multiplyMatrices(z.matrixWorld,le).invert());At={p:Gn,n:Bt.face.normal.clone().transformDirection(le),d:Bt.distance};let Ki=bt(0,.62,Gn.y/U);if(Math.abs(Ki-Je)<.03||!(I.x||I.y))break;Je=Ki}return S.matrixWorld.copy(ee),At},xx=d=>d.applyQuaternion(Hi.copy(z.quaternion).invert());function vx(d,_=1){if(_e&&W.onPoke?.(),we()){Wn=R.clock+1.4,Ul(),Ze();return}We.uDentPos.value.copy(d.p),We.uDentN.value.copy(d.n),ue.dent.v+=8.2*_,ue.sq.v-=1.9*_*(.4+Math.max(0,d.n.y)),ue.wob.v+=2.4*_,ue.lx.v-=d.n.x*2.6*_,ue.lz.v-=d.n.z*2.6*_,Wn=R.clock+1.4,Dl(),Ze()}let ms=()=>st.on&&R.at!=="soto"?Xe.get(R.at):null,_x=(d,_,S)=>{Xr.set(_/A*2-1,1-S/x*2),qr.setFromCamera(Xr,K);let I=d.layout,U=Object.entries(d.items).flatMap(([Je,At])=>I.has(Je)?At.filter(Ht=>!Ht.userData.at&&Ht.visible):[]),$=qr.intersectObjects(U,!1)[0]?.object.userData.item,ee=Je=>["small","magnet"].includes(Jt[Je].kind);if($&&ee($))return $;let le=$,Le=$&&!Jt[$].low?16:28;for(let Je of I.present){if(!ee(Je))continue;let At=oa(d,Je),Ht=oa(d,Je,Jt[Je].h),Bt=hn((At.y-S)/Math.max(1,At.y-Ht.y)),Gn=Math.max(0,Math.hypot(_-Xt(At.x,Ht.x,Bt),S-Xt(At.y,Ht.y,Bt))-Jt[Je].hx*T*.6);Gn<Le&&(Le=Gn,le=Je)}return le},oa=(d,_,S=0)=>{let I=d.layout.pose(_).p,U=Jt[_];return ds(Wi.set(I[0],I[1]+(U.fixY===0?2.6:0)+S,I[2]).applyMatrix4(d.group.matrixWorld))},Ap=d=>{let _=en[d.id];d.moves=(d.moves??0)+1,d.arrange(),ii(),_.place=structuredClone(d.layout.saved),_.sent=_.key=JSON.stringify([_.items,_.place]),a?.(structuredClone(d.layout.saved),d.id),Ze()},Ep=(d,_)=>{if(R.t<$t)return null;Xr.set(d/A*2-1,1-_/x*2),qr.setFromCamera(Xr,K);let S=qr.intersectObjects(R.at!=="room"?ye[R.at]:Gi.filter(I=>I.visible),!1)[0];return S?{id:S.object.userData.item,d:S.distance}:null},Rp=d=>rt[d].kind==="small"||rt[d].kind==="shelf",yx={},Cp=(d,_=0)=>{let S=tt.pose(d).p;return ds(Wi.set(S[0],S[1]+_,S[2]).applyMatrix4(G.matrixWorld))},Sx=d=>yx[d]??=rt[d].sprite?.H??Math.max(.2,...(se[d]??[]).map(_=>(_.geometry.boundingBox||_.geometry.computeBoundingBox(),_.geometry.boundingBox.max.y-rt[d].pivot[1])).filter(Number.isFinite)),Ip=d=>{let _=ms();return _?oa(_,d,Jt[d].kind==="wall"?Jt[d].fixY===0?.9:Jt[d].hy[1]:Jt[d].h):Cp(d,Sx(d))};function Mx(d,_){let S=Ep(d,_)?.id;if(S&&Rp(S))return S;let I=S,U=S&&!rt[S].low?18:30;for(let $ of gi){if(!tt.has($)||!Rp($))continue;let ee=Cp($),le=Ip($),Le=hn((ee.y-_)/Math.max(1,ee.y-le.y)),Je=Math.max(0,Math.hypot(d-Xt(ee.x,le.x,Le),_-Xt(ee.y,le.y,Le))-rt[$].r*T*.5);Je<U&&(U=Je,I=$)}return I}let Pp=d=>{st.pick=d??"",d&&((ms()?.lifts??Sn)[d].s.v=1.8),p?.(st.pick),Ze()},bx=(d,_)=>{let S=ge.uRoomInv.value,I=Bl(d,_,40).applyMatrix4(S),U=Se.clone().negate().transformDirection(S);return[I.toArray(),U.toArray()]},Gl=d=>{let _=d==="koron"?[cn.x,cn.y,cn.z]:tt.pose(d).p;return ds(new D(..._).applyMatrix4(G.matrixWorld))};function Th(d,_,S){let I=d==="koron"?null:ms();if(I){let $=oa(I,d),ee=structuredClone(I.layout.spot(d));ft={id:d,R:I,dx:$.x-_,dy:$.y-S,live:!0,turn:ee.r??0,before:ee},I.layout.saved[d]=ee,I.held=d,I.lifts[d].y.to=["wall","magnet"].includes(Jt[d].kind)?.16:Jt[d].low?.12:.3,I.lifts[d].s.v+=1.6,I.arrange(),l?.(d),Ze();return}let U=Gl(d);ft={id:d,dx:U.x-_,dy:U.y-S,live:!0,turn:d==="koron"?0:tt.spot(d).r??0,before:structuredClone(tt.saved)},d==="koron"?(ue.kl.to=.42,ue.dent.to=0,un=null,_e&&W.onCarry?.(!0),we()||(ue.sq.v+=2.4,ue.wob.v+=1.6)):(Sn[d].y.to=rt[d].kind==="wall"?.16:rt[d].low?.12:.34,Sn[d].s.v+=1.6,Ie(!1,d)),l?.(d),Ze()}function Ah(d,_){let[S,I]=bx(d+ft.dx,_+ft.dy);if(ft.R){let U=ft.R,$=U.layout.find(ft.id,S,I,ft.turn);$&&(U.layout.saved[ft.id]=$),U.arrange(),Ze();return}if(ft.id==="koron"){let U=tt.koronAt(S,I),$=tt.koron();ue.lx.v-=(U.x-$.x)*5,ue.lz.v-=(U.z-$.z)*5,Math.hypot(U.x-$.x,U.z-$.z)>.012&&(De.go=Qd(U.x-$.x,U.z-$.z,.62),De.goTo=R.clock+.38),tt.saved.koron=U}else{let U=tt.find(ft.id,S,I,ft.turn);U&&(tt.saved[ft.id]=U,ft.id==="door"&&(tt.door=U))}ne(),Ze()}function Yr(d=!0){if(ft?.R){let{id:S,R:I,before:U}=ft;ft=null,I.held="";let $=!0;d?$=I.layout.settle(S,U):I.layout.saved[S]=U,I.lifts[S].y.to=0,I.lifts[S].y.reset(),I.lifts[S].s.v=-2.4;for(let ee of I.under(S))I.lifts[ee].s.v=-1.6;d?Ap(I):I.arrange(),$||c?.("full"),Ze();return}let _=ft;if(_){if(ft=null,d&&st.on&&st.touched.add(_.id),d?tt.settle(_.id):tt.saved=_.before,tt.placeDoor(),_.id==="door"&&tt.doorFits&&(tt.saved.door={...tt.door}),Qo(),_.id==="koron")ue.kl.to=0,ue.kl.reset(),_e&&W.onCarry?.(!1),we()||(ue.sq.v=-3.6,ue.wob.v=2.6),R.landed=.2,ne(),Ze();else{Sn[_.id].y.to=0,Sn[_.id].y.reset(),Sn[_.id].s.v=-2.4;for(let S of tt.children(_.id))Sn[S].s.v=-1.6;Ie()}b=JSON.stringify([R.present,tt.saved]),d&&a?.(structuredClone(tt.saved))}}function Lp(d){{let I=ms();if(I){Jt[d]&&I.layout.turn(d)&&(I.lifts[d].s.v=2.2,Ap(I));return}}if(R.out){c?.(d);return}if(d==="door"){Sn.door.s.v=1.6,Ze(),c?.("door");return}let _=rt[d];if(_.low&&!_.turns||(Sn[d].s.v=2.2,Ze(),_.kind==="wall"))return;let S={...tt.spot(d)};S.r=(S.r??0)+1&7,tt.saved[d]=S,tt.settle(d),tt.placeDoor(),Qo(),Ie(),b=JSON.stringify([R.present,tt.saved]),a?.(structuredClone(tt.saved))}let qs=0,wx=420;function Tx(d,_,S){if(fs)return"skip";if(R.touch=R.clock,De.plan=null,De.busyAt=performance.now(),R.trip)return bh(!0),"skip";if(R.hu>0)return R.hv||_i.size?"skip":(_i.set(d,{x:_,y:S}),ox(d,_,S));if(_i.set(d,{x:_,y:S}),R.dirn)return kl(R.dirn>0?$t:0),St=null,"skip";if(St?.kind==="carry")return"carry";if(_i.size>=2&&St)return clearTimeout(qs),St.kind;let I=gx(_,S),U=ms(),$=st.on?U?_x(U,_,S):Mx(_,S):null,ee=st.on?$&&{id:$,d:0}:Ep(_,S);ee&&I&&ee.d<I.d&&(I=null),clearTimeout(qs);let le=I?"koron":ee?.id;return le&&_i.size===1&&(!R.out||U&&le!=="koron")&&(qs=setTimeout(()=>{St?.id===d&&!St.moved&&(St={kind:"carry",id:d,moved:!0},Th(le,_,S))},wx)),St=I?{kind:"koron",h:I,x:_,y:S,id:d,moved:!1,at:performance.now()}:{kind:"room",item:ee?.id,x:_,y:S,lx:_,ly:S,id:d,at:performance.now(),yaw:R.yaw,pitch:R.pitch,moved:!1},I&&(un=I,We.uDentPos.value.copy(I.p),We.uDentN.value.copy(I.n),ue.dent.to=.13,Ze()),St.kind}let Ax=(d,_)=>{let S=Math.hypot(d,_)/T,I=S>0?1.55*Math.tanh(S/1.55)/S:0,U=xx(Wi.copy(Ae).multiplyScalar(d/T*I).addScaledVector(ve,-_/T*I)).divideScalar(z.scale.x);U.y<-.8&&(U.y=-.8),ue.px.to=U.x,ue.py.to=U.y,ue.pz.to=U.z;for(let $ of["px","py","pz"])ue[$].k=900,ue[$].c=46};function Ex(d,_,S){if(_t){ax(d,_,S);return}if(!_i.has(d)||!St)return;if(_i.set(d,{x:_,y:S}),St.kind==="carry"){St.id===d&&ft&&Ah(_,S);return}if(St.id!==d)return;let I=_-St.x,U=S-St.y;if(!(!St.moved&&Math.hypot(I,U)<9)){if(clearTimeout(qs),St.moved||(St.moved=!0,St.kind==="koron"&&(We.uPullPos.value.copy(St.h.p),ue.dent.to=0)),st.on&&St.item&&(St.item!=="rug"||st.pick==="rug")&&(!ms()||!Jt[St.item]?.low||st.pick===St.item)){let $=St;St={kind:"carry",id:d,moved:!0},st.pick=$.item,Th($.item,$.x,$.y),Ah(_,S);return}if(St.kind==="koron")Ax(I,U);else{St.lx=_,St.ly=S;let $=(ee,le)=>le*Math.tanh(ee/le);R.yaw=$(St.yaw+I*.0052,.46),R.pitch=hn($(St.pitch+U*.0024,.15),-.13,.15)}Ze()}}function Rx(d,_=!1){if(_i.delete(d),clearTimeout(qs),_t){lx(d,_);return}if(!St)return;let S=St;if(S.kind==="carry")return S.id===d&&(St=null,Yr(!_)),S;if(!_i.size){if(St=null,un=null,ue.dent.to=0,ue.sq.to=0,S.kind==="koron")if(S.moved&&we()){for(let I of["px","py","pz"])ue[I].to=0,ue[I].reset();W.onPoke?.(),Wn=R.clock+1.2,Ul()}else if(S.moved){for(let I of["px","py","pz"])ue[I].to=0,ue[I].k=250,ue[I].c=7;ue.wob.v+=1.6,Wn=R.clock+1.2,Dl(1.4)}else _||(vx(S.h),o?.());else if(st.on)!S.moved&&!_&&(!R.out||ms())&&Pp(S.item);else if(!S.moved&&!_&&S.item)Lp(S.item);else if(S.moved&&!_&&u){let I=S.lx-S.x,U=S.ly-S.y;Math.abs(I)>Math.max(48,A*.14)&&Math.abs(I)>Math.abs(U)*1.8&&performance.now()-S.at<420&&(ue.yaw.x+=R.yaw,ue.pit.x+=R.pitch,R.yaw=R.pitch=0,u(I<0?1:-1))}return Ze(),S}}function Cx(){if(!P){P=!0,cancelAnimationFrame(Cn),clearTimeout(In),clearTimeout(zr),s.removeEventListener("webglcontextlost",Y),It?.();for(let d of F)d.dispose?.();for(let d of E)d.close?.();w.dispose(),w.forceContextLoss()}}return rp("white"),ii(),{resize:H0,setItems:B0,setColor:rp,setDecor:G0,setDoor:k0,setTime:V0,down:Tx,drag:Ex,release:Rx,dispose:Cx,wake:Ze,get guest(){return!!W},setActor(d,_,S,I=1){R.actorSize=hn(I,.6,1.6),Ye(d==="guest"),R.actor=d==="guest"?_e?"koron":"picture":d,_&&(R.from=_),S&&(R.picW=S),Ze()},enter:({short:d=!1}={})=>(vi(),gr(),R.yaw=R.pitch=0,R.landed=9,Tp(1,d?1.45:1,d?Z1:0)),leave:()=>(vi(),R.hu=R.hv=0,_t=null,gr(),R.yaw=R.pitch=0,ue.sq.v=-2.2,Tp(-1,1.55,$t)),jump(d){vi();for(let _ of Object.values(vn))_.reset();Ii(),R.hu=R.hv=0,_t=null,gr(),R.yaw=d?R.yaw:0,kl(d?$t:0),hh()},skip(){R.dirn&&kl(R.dirn>0?$t:0)},carryActor(d,_,S){d==="start"?R.t>=$t&&!ft&&!R.out&&!R.trip&&Th("koron",_,S):d==="move"?ft&&Ah(_,S):Yr(d==="end")},spots:()=>structuredClone(tt.saved),get carrying(){return ft?.id??""},get front(){return Sh},screenOf:d=>Gl(d),get shading(){return ni.busy},async travel(d,_=!1){if(R.trip||R.hu>0||d===R.at||!q.includes(d))return;let S=mx(R.at,d);if(await Promise.all([R.at,...S].map(Br)),!(P||R.trip)){if(vi(),_||m||R.t<$t){R.at=d,R.touch=R.clock,ii(),hh(),Ze();return}ft&&Yr(!1),gr(),R.yaw=R.pitch=0;for(let I of S){if(P||fn){R.at=d;break}await new Promise(U=>{R.trip={from:R.at,to:I,u:0,done:U},ii(),Ze()})}ii(),Ze()}},async house(d){if(_p=d,vi(),R.hv){R.hv=d?1:-1;let _=mr;await new Promise(S=>{mr=()=>{_?.(),S()},Ze()});return}if(!(R.trip||R.dirn||d===R.hu>0||R.t<$t)){if(d){if(R.at==="soto"&&await this.travel("genkan"),await Promise.all(Z.map(Br)),P||!_p||R.trip||R.hu>0)return;ft&&Yr(!1),gr(),R.yaw=R.pitch=0,gp(),Hr(!0)}else R.yaw=0;if(m){R.hu=d?1:0,Ze();return}R.hv=d?1:-1,await new Promise(_=>{mr=_,Ze()})}},turnBlock:ux,enterBlock:vh,setGrid:hx,setRooms:Q0,setInside:ex,loadRoom:d=>Br(d).then(()=>{gp(),gh&&Xe.get(d)?.hideHigh(!0),Pt[d]&&(Pt[d].y.to=0),Ze()}),get rooms(){return{...X}},roomReady:d=>!!Xe.get(d)?.moveMat,insideSpots:d=>structuredClone(Xe.get(d)?.layout.saved??{}),insidePose:(d,_)=>Xe.get(d)?.layout.pose(_),insideScreen:(d,_,S=0)=>oa(Xe.get(d),_,S),koronIn:d=>np(d),tryRoom(d){Ws=d,Ze()},get trying(){return Ws},get grid(){return structuredClone(Gt)},get inHouse(){return R.hu>0},blockScreen:d=>ds(ra(Pt[d].x.x,0,Pt[d].z.x,new D)),cellScreen:(d,_)=>ds(ra(d,.4,_,new D)),get out(){return R.out},get at(){return R.at},get doorShown(){return sp()},nudge(d){ue.yaw.v+=d*1.5,Ze()},get traveling(){return!!R.trip},tapAt:d=>{let _=(ye[R.at]??[]).find(I=>I.userData.item===d),S=new D;return _?ds(_.getWorldPosition(S)):Gl(d)},freezeTrip(d,_,S){cancelAnimationFrame(Cn),Cn=0,fn=!0,R.trip={from:d,to:_,u:S,done(){}},ii(),Wr(),R.trip=null},decorate:Z0,houseSheet:J0,select:Pp,turn:Lp,canTurn:d=>ms()?!!Jt[d]?.turns:!!rt[d]&&d!=="door"&&rt[d].kind!=="wall"&&(!rt[d].low||!!rt[d].turns),get decorating(){return st.on},get picked(){return st.pick},get aside(){return st.u},dance(){if(_e&&W.onPoke?.(),we()){Ul(),Ze();return}R.danceTo=R.clock+1.55,Wn=R.danceTo+.3,Ze()},pokeTop(d=1){if(_e&&W.onPoke?.(),we()){Ul(),Ze();return}ue.sq.v-=2.6*d,ue.wob.v+=2.2*d,Wn=R.clock+1.4,Dl(),Ze()},pinch:j0,unzoom:vi,get zoom(){return vn.z.x},pause(d){if(fn=d,d){if(st.u!==(st.on?1:0)&&(st.u=st.on?1:0,Ii()),fs&&vi(),cancelAnimationFrame(Cn),Cn=0,clearTimeout(In),clearTimeout(zr),In=zr=0,De.plan=null,R.trip&&bh(!1),_t){let _=_t;_t=null,_.b&&Pt[_.b]&&(Pt[_.b].y.to=0,Hr())}if(R.hv){R.hu=R.hv>0?1:0,R.hv=0;let _=mr;mr=null,_?.()}R.dirn&&kl(R.dirn>0?$t:0),clearTimeout(qs),ft&&Yr(!1),St&&(_i.clear(),St=null,un=null,ue.dent.to=ue.sq.to=0,gr())}else Ze()},get moving(){return!!R.dirn},get tone(){return Vi},get inside(){return R.t>=$t},get frames(){return Mp},get koronWidth(){return z.scale.x*2.48*T},get head(){return Tn.head},glance:tp,get gaze(){return{yaw:De.yaw.x,up:De.up.x,turn:De.turn.x,around:!!De.plan}},get ppu(){return T},get info(){return{...w.info.render,textures:w.info.memory.textures,dpr:ea}},view(d,_){T=d,R.cy=_,R.cx=A/2,K.left=-A/2/T,K.right=A/2/T,K.top=_/T,K.bottom=-(x-_)/T,K.updateProjectionMatrix(),Wr()},portrait(d,_,S=1,I=0){this.freeze(9),G.visible=!1,Bl(d,_,14,z.position),z.quaternion.copy(Ct).multiply(Hi.setFromAxisAngle(new D(1,0,0),I)),z.scale.setScalar(1),We.uSq.value=We.uSag.value=0,We.uGaze.value.set(0,0),We.uGround.value=S,z.visible=!0,gt.visible=!1,w.render(O,K)},solo(d){this.freeze(9);for(let _ of[...G.children])_.visible=_.userData.item===d;return z.visible=!1,gt.visible=!1,w.render(O,K),Gl(d)},freeze(d){cancelAnimationFrame(Cn),Cn=0,fn=!0,R.dirn=0,R.t=d,R.clock=d,R.landed=d>=Bs?d-Bs:9;for(let _ of Object.values(ue))_.reset();if(d>Bs){R.t=$t,wh(),R.landed=0;for(let _=0;_<Math.round((d-Bs)*240);_++)for(let S of Object.values(ue))S.step(1/240);R.landed=d-Bs}Wr()},thaw(){fn=!1,Ze()},step(d){yp(d),Wr()},ready:()=>{G.visible=z.visible=!0,ne(),w.compile(O,K),Wr()}}}export{E0 as COLORS,gi as ITEMS,OE as createEngine};
