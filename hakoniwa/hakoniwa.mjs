/* 箱庭のお部屋の表示。three.js (MIT License, Copyright 2010-2026 three.js authors) を同梱。元のコードは docs/hakoniwa-20261223/trial/src/engine.js */
var Gm=0,wf=1,Vm=2;var sl=1,Hm=2,Bo=3,is=0,jn=1,gn=2,Is=0,zo=1,Tf=2,Af=3,Ef=4,ko=5;var Pr=100,Wm=101,Xm=102,qm=103,Ym=104,iu=200,Bi=201,Km=202,Zm=203,Rf=204,Cf=205,Jm=206,$m=207,jm=208,Qm=209,eg=210,tg=211,ng=212,ig=213,sg=214,Ec=0,Rc=1,Cc=2,go=3,Ic=4,Pc=5,Lc=6,Nc=7,If=0,rg=1,og=2,ss=0,Pf=1,Lf=2,Nf=3,Df=4,Uf=5,Ff=6,Of=7,af="attached",ag="detached",Bf=300,Ps=301,rr=302,rl=303,ol=304,$i=1e3,yi=1001,xo=1002,Qt=1003,Go=1004;var al=1005;var Jt=1006,su=1007;var En=1008;var oi=1009,zf=1010,kf=1011,Vo=1012,ru=1013,zi=1014,Qn=1015,fi=1016,ou=1017,au=1018,Lr=1020,Gf=35902,Vf=35899,Hf=1021,Wf=1022,Ti=1023,ji=1026,rs=1027,lu=1028,cu=1029,or=1030,uu=1031;var hu=1033,ll=33776,cl=33777,ul=33778,hl=33779,fu=35840,du=35841,pu=35842,mu=35843,gu=36196,xu=37492,vu=37496,_u=37488,yu=37489,fl=37490,Su=37491,Mu=37808,bu=37809,wu=37810,Tu=37811,Au=37812,Eu=37813,Ru=37814,Cu=37815,Iu=37816,Pu=37817,Lu=37818,Nu=37819,Du=37820,Uu=37821,Fu=36492,Ou=36494,Bu=36495,zu=36283,ku=36284,dl=36285,Gu=36286;var Tr=2300,Ar=2301,Tc=2302,lf=2303,cf=2400,uf=2401,hf=2402,lg=2500;var Xf=0,pl=1,Ho=2,cg=3200;var Vu=0,ug=1,Un="",rn="srgb",Zn="srgb-linear",Ra="linear",Zt="srgb";var Ac=7680;var hg=519,fg=512,dg=513,pg=514,qf=515,mg=516,gg=517,Yf=518,Kf=519,Zf=35044;var Jf="300 es",Si=2e3,vo=2001;function jx(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var Qx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Qx.Float16Array=Float16Array);function ev(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function _o(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function xg(){let s=_o("canvas");return s.style.display="block",s}var Wp={},yo=null;function Ca(...s){let e="THREE."+s.shift();yo?yo("log",e,...s):console.log(e,...s)}function vg(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function st(...s){s=vg(s);let e="THREE."+s.shift();if(yo)yo("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function ht(...s){s=vg(s);let e="THREE."+s.shift();if(yo)yo("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Mi(...s){let e=s.join(" ");e in Wp||(Wp[e]=!0,st(...s))}function _g(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var yg={[Ec]:Ec,[Cc]:Lc,[Ic]:Ic,[go]:Pc,[Rc]:Rc,[Lc]:Cc,[Nc]:Nc,[Pc]:go},Qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xp=1234567,wa=Math.PI/180,Er=180/Math.PI;function ki(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vn[s&255]+Vn[s>>8&255]+Vn[s>>16&255]+Vn[s>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[t&63|128]+Vn[t>>8&255]+"-"+Vn[t>>16&255]+Vn[t>>24&255]+Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]).toLowerCase()}function Ct(s,e,t){return Math.max(e,Math.min(t,s))}function $f(s,e){return(s%e+e)%e}function tv(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function nv(s,e,t){return s!==e?(t-s)/(e-s):0}function Ta(s,e,t){return(1-t)*s+t*e}function iv(s,e,t,n){return Ta(s,e,1-Math.exp(-t*n))}function sv(s,e=1){return e-Math.abs($f(s,e*2)-e)}function rv(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function ov(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function av(s,e){return s+Math.floor(Math.random()*(e-s+1))}function lv(s,e){return s+Math.random()*(e-s)}function cv(s){return s*(.5-Math.random())}function uv(s){s!==void 0&&(Xp=s);let e=Xp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function hv(s){return s*wa}function fv(s){return s*Er}function dv(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function pv(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function ml(s){return Math.pow(2,Math.floor(Math.log2(s)))}function mv(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*h,l*f,a*c);break;case"YZY":s.set(l*f,a*u,l*h,a*c);break;case"ZXZ":s.set(l*h,l*f,a*u,a*c);break;case"XZX":s.set(a*u,l*m,l*p,a*c);break;case"YXY":s.set(l*p,a*u,l*m,a*c);break;case"ZYZ":s.set(l*m,l*p,a*u,a*c);break;default:st("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Hu(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jf(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Hu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Qf(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Hu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Wu={DEG2RAD:wa,RAD2DEG:Er,generateUUID:ki,clamp:Ct,euclideanModulo:$f,mapLinear:tv,inverseLerp:nv,lerp:Ta,damp:iv,pingpong:sv,smoothstep:rv,smootherstep:ov,randInt:av,randFloat:lv,randFloatSpread:cv,seededRandom:uv,degToRad:hv,radToDeg:fv,isPowerOfTwo:dv,ceilPowerOfTwo:pv,floorPowerOfTwo:ml,setQuaternionFromProperEuler:mv,normalize:Qf,denormalize:jf},Te=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=r[o+0],p=r[o+1],m=r[o+2],y=r[o+3];if(h!==y||l!==f||c!==p||u!==m){let g=l*f+c*p+u*m+h*y;g<0&&(f=-f,p=-p,m=-m,y=-y,g=-g);let v=1-a;if(g<.9995){let A=Math.acos(g),I=Math.sin(A);v=Math.sin(v*A)/I,a=Math.sin(a*A)/I,l=l*v+f*a,c=c*v+p*a,u=u*v+m*a,h=h*v+y*a}else{l=l*v+f*a,c=c*v+p*a,u=u*v+m*a,h=h*v+y*a;let A=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=A,c*=A,u*=A,h*=A}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],f=r[o+1],p=r[o+2],m=r[o+3];return e[t]=a*m+u*h+l*p-c*f,e[t+1]=l*m+u*f+c*h-a*p,e[t+2]=c*m+u*p+a*f-l*h,e[t+3]=u*m-a*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),f=l(n/2),p=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*p*m,this._y=c*p*h-f*u*m,this._z=c*u*m+f*p*h,this._w=c*u*h-f*p*m;break;case"YXZ":this._x=f*u*h+c*p*m,this._y=c*p*h-f*u*m,this._z=c*u*m-f*p*h,this._w=c*u*h+f*p*m;break;case"ZXY":this._x=f*u*h-c*p*m,this._y=c*p*h+f*u*m,this._z=c*u*m+f*p*h,this._w=c*u*h-f*p*m;break;case"ZYX":this._x=f*u*h-c*p*m,this._y=c*p*h+f*u*m,this._z=c*u*m-f*p*h,this._w=c*u*h+f*p*m;break;case"YZX":this._x=f*u*h+c*p*m,this._y=c*p*h+f*u*m,this._z=c*u*m-f*p*h,this._w=c*u*h-f*p*m;break;case"XZY":this._x=f*u*h-c*p*m,this._y=c*p*h-f*u*m,this._z=c*u*m+f*p*h,this._w=c*u*h+f*p*m;break;default:st("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ph.copy(this).projectOnVector(e),this.sub(Ph)}reflect(e){return this.sub(Ph.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ph=new N,qp=new mn,_t=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],p=n[5],m=n[8],y=i[0],g=i[3],v=i[6],A=i[1],I=i[4],T=i[7],P=i[2],w=i[5],x=i[8];return r[0]=o*y+a*A+l*P,r[3]=o*g+a*I+l*w,r[6]=o*v+a*T+l*x,r[1]=c*y+u*A+h*P,r[4]=c*g+u*I+h*w,r[7]=c*v+u*T+h*x,r[2]=f*y+p*A+m*P,r[5]=f*g+p*I+m*w,r[8]=f*v+p*T+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,p=c*r-o*l,m=t*h+n*f+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=h*y,e[1]=(i*c-u*n)*y,e[2]=(a*n-i*o)*y,e[3]=f*y,e[4]=(u*t-i*l)*y,e[5]=(i*r-a*t)*y,e[6]=p*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lh.makeScale(e,t)),this}rotate(e){return Mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lh.makeRotation(-e)),this}translate(e,t){return Mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Lh=new _t,Yp=new _t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kp=new _t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gv(){let s={enabled:!0,workingColorSpace:Zn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Zt&&(i.r=Ss(i.r),i.g=Ss(i.g),i.b=Ss(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Zt&&(i.r=mo(i.r),i.g=mo(i.g),i.b=mo(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Un?Ra:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Zn]:{primaries:e,whitePoint:n,transfer:Ra,toXYZ:Yp,fromXYZ:Kp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:Zt,toXYZ:Yp,fromXYZ:Kp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),s}var Nt=gv();function Ss(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function mo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var eo,Dc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{eo===void 0&&(eo=_o("canvas")),eo.width=e.width,eo.height=e.height;let i=eo.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=eo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_o("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ss(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ss(t[n]/255)*255):t[n]=Ss(t[n]);return{data:t,width:e.width,height:e.height}}else return st("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xv=0,So=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xv++}),this.uuid=ki(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Nh(i[o].image)):r.push(Nh(i[o]))}else r=Nh(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Nh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Dc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(st("Texture: Unable to serialize Texture."),{})}var vv=0,Dh=new N,on=class s extends Qi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=yi,i=yi,r=Jt,o=En,a=Ti,l=oi,c=s.DEFAULT_ANISOTROPY,u=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vv++}),this.uuid=ki(),this.name="",this.source=new So(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dh).x}get height(){return this.source.getSize(Dh).y}get depth(){return this.source.getSize(Dh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){st(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){st(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $i:e.x=e.x-Math.floor(e.x);break;case yi:e.x=e.x<0?0:1;break;case xo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $i:e.y=e.y-Math.floor(e.y);break;case yi:e.y=e.y<0?0:1;break;case xo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Bf;on.DEFAULT_ANISOTROPY=1;var mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ct(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],m=l[9],y=l[2],g=l[6],v=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(c+1)/2,T=(p+1)/2,P=(v+1)/2,w=(u+f)/4,x=(h+y)/4,E=(m+g)/4;return I>T&&I>P?I<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(I),i=w/n,r=x/n):T>P?T<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(T),n=w/i,r=E/i):P<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(P),n=x/r,i=E/r),this.set(n,i,r,t),this}let A=Math.sqrt((g-m)*(g-m)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(A)<.001&&(A=1),this.x=(g-m)/A,this.y=(h-y)/A,this.z=(f-u)/A,this.w=Math.acos((c+p+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uc=class extends Qi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new on({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new So(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends Uc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ia=class extends on{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fc=class extends on{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var et=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,o,a,l,c,u,h,f,p,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,h,f,p,m,y,g)}set(e,t,n,i,r,o,a,l,c,u,h,f,p,m,y,g){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=i,v[1]=r,v[5]=o,v[9]=a,v[13]=l,v[2]=c,v[6]=u,v[10]=h,v[14]=f,v[3]=p,v[7]=m,v[11]=y,v[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/to.setFromMatrixColumn(e,0).length(),r=1/to.setFromMatrixColumn(e,1).length(),o=1/to.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,p=o*h,m=a*u,y=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+m*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=m+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,p=l*h,m=c*u,y=c*h;t[0]=f+y*a,t[4]=m*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-m,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,p=l*h,m=c*u,y=c*h;t[0]=f-y*a,t[4]=-o*h,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*u,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,p=o*h,m=a*u,y=a*h;t[0]=l*u,t[4]=m*c-p,t[8]=f*c+y,t[1]=l*h,t[5]=y*c+f,t[9]=p*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,m=a*l,y=a*c;t[0]=l*u,t[4]=y-f*h,t[8]=m*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*h+m,t[10]=f-y*h}else if(e.order==="XZY"){let f=o*l,p=o*c,m=a*l,y=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+y,t[5]=o*u,t[9]=p*h-m,t[2]=m*h-p,t[6]=a*u,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_v,e,yv)}lookAt(e,t,n){let i=this.elements;return li.subVectors(e,t),li.lengthSq()===0&&(li.z=1),li.normalize(),Zs.crossVectors(n,li),Zs.lengthSq()===0&&(Math.abs(n.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),Zs.crossVectors(n,li)),Zs.normalize(),Yl.crossVectors(li,Zs),i[0]=Zs.x,i[4]=Yl.x,i[8]=li.x,i[1]=Zs.y,i[5]=Yl.y,i[9]=li.y,i[2]=Zs.z,i[6]=Yl.z,i[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],p=n[13],m=n[2],y=n[6],g=n[10],v=n[14],A=n[3],I=n[7],T=n[11],P=n[15],w=i[0],x=i[4],E=i[8],k=i[12],B=i[1],X=i[5],Z=i[9],q=i[13],K=i[2],Y=i[6],ae=i[10],H=i[14],U=i[3],O=i[7],z=i[11],ce=i[15];return r[0]=o*w+a*B+l*K+c*U,r[4]=o*x+a*X+l*Y+c*O,r[8]=o*E+a*Z+l*ae+c*z,r[12]=o*k+a*q+l*H+c*ce,r[1]=u*w+h*B+f*K+p*U,r[5]=u*x+h*X+f*Y+p*O,r[9]=u*E+h*Z+f*ae+p*z,r[13]=u*k+h*q+f*H+p*ce,r[2]=m*w+y*B+g*K+v*U,r[6]=m*x+y*X+g*Y+v*O,r[10]=m*E+y*Z+g*ae+v*z,r[14]=m*k+y*q+g*H+v*ce,r[3]=A*w+I*B+T*K+P*U,r[7]=A*x+I*X+T*Y+P*O,r[11]=A*E+I*Z+T*ae+P*z,r[15]=A*k+I*q+T*H+P*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],m=e[3],y=e[7],g=e[11],v=e[15],A=l*p-c*f,I=a*p-c*h,T=a*f-l*h,P=o*p-c*u,w=o*f-l*u,x=o*h-a*u;return t*(y*A-g*I+v*T)-n*(m*A-g*P+v*w)+i*(m*I-y*P+v*x)-r*(m*T-y*w+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+i*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],m=e[12],y=e[13],g=e[14],v=e[15],A=t*a-n*o,I=t*l-i*o,T=t*c-r*o,P=n*l-i*a,w=n*c-r*a,x=i*c-r*l,E=u*y-h*m,k=u*g-f*m,B=u*v-p*m,X=h*g-f*y,Z=h*v-p*y,q=f*v-p*g,K=A*q-I*Z+T*X+P*B-w*k+x*E;if(K===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/K;return e[0]=(a*q-l*Z+c*X)*Y,e[1]=(i*Z-n*q-r*X)*Y,e[2]=(y*x-g*w+v*P)*Y,e[3]=(f*w-h*x-p*P)*Y,e[4]=(l*B-o*q-c*k)*Y,e[5]=(t*q-i*B+r*k)*Y,e[6]=(g*T-m*x-v*I)*Y,e[7]=(u*x-f*T+p*I)*Y,e[8]=(o*Z-a*B+c*E)*Y,e[9]=(n*B-t*Z-r*E)*Y,e[10]=(m*w-y*T+v*A)*Y,e[11]=(h*T-u*w-p*A)*Y,e[12]=(a*k-o*X-l*E)*Y,e[13]=(t*X-n*k+i*E)*Y,e[14]=(y*I-m*P-g*A)*Y,e[15]=(u*P-h*I+f*A)*Y,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,p=r*u,m=r*h,y=o*u,g=o*h,v=a*h,A=l*c,I=l*u,T=l*h,P=n.x,w=n.y,x=n.z;return i[0]=(1-(y+v))*P,i[1]=(p+T)*P,i[2]=(m-I)*P,i[3]=0,i[4]=(p-T)*w,i[5]=(1-(f+v))*w,i[6]=(g+A)*w,i[7]=0,i[8]=(m+I)*x,i[9]=(g-A)*x,i[10]=(1-(f+y))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=to.set(i[0],i[1],i[2]).length(),a=to.set(i[4],i[5],i[6]).length(),l=to.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Li.copy(this);let c=1/o,u=1/a,h=1/l;return Li.elements[0]*=c,Li.elements[1]*=c,Li.elements[2]*=c,Li.elements[4]*=u,Li.elements[5]*=u,Li.elements[6]*=u,Li.elements[8]*=h,Li.elements[9]*=h,Li.elements[10]*=h,t.setFromRotationMatrix(Li),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=Si,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),p=(n+i)/(n-i),m,y;if(l)m=r/(o-r),y=o*r/(o-r);else if(a===Si)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===vo)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Si,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),p=-(n+i)/(n-i),m,y;if(l)m=1/(o-r),y=o/(o-r);else if(a===Si)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===vo)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},to=new N,Li=new et,_v=new N(0,0,0),yv=new N(1,1,1),Zs=new N,Yl=new N,li=new N,Zp=new et,Jp=new mn,Ms=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ct(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:st("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jp.setFromEuler(this),this.setFromQuaternion(Jp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ms.DEFAULT_ORDER="XYZ";var Mo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Sv=0,$p=new N,no=new mn,ms=new et,Kl=new N,da=new N,Mv=new N,bv=new mn,jp=new N(1,0,0),Qp=new N(0,1,0),em=new N(0,0,1),tm={type:"added"},wv={type:"removed"},io={type:"childadded",child:null},Uh={type:"childremoved",child:null},Fh=!0,Oh=!0,bn=class s extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sv++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new N,t=new Ms,n=new mn,i=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new et},normalMatrix:{value:new _t}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=Fh,this.matrixWorldAutoUpdate=Oh,this.matrixWorldNeedsUpdate=!1,this.layers=new Mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return no.setFromAxisAngle(e,t),this.quaternion.multiply(no),this}rotateOnWorldAxis(e,t){return no.setFromAxisAngle(e,t),this.quaternion.premultiply(no),this}rotateX(e){return this.rotateOnAxis(jp,e)}rotateY(e){return this.rotateOnAxis(Qp,e)}rotateZ(e){return this.rotateOnAxis(em,e)}translateOnAxis(e,t){return $p.copy(e).applyQuaternion(this.quaternion),this.position.add($p.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jp,e)}translateY(e){return this.translateOnAxis(Qp,e)}translateZ(e){return this.translateOnAxis(em,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ms.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Kl.copy(e):Kl.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ms.lookAt(da,Kl,this.up):ms.lookAt(Kl,da,this.up),this.quaternion.setFromRotationMatrix(ms),i&&(ms.extractRotation(i.matrixWorld),no.setFromRotationMatrix(ms),this.quaternion.premultiply(no.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tm),io.child=e,this.dispatchEvent(io),io.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wv),Uh.child=e,this.dispatchEvent(Uh),Uh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ms.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ms.multiply(e.parent.matrixWorld)),e.applyMatrix4(ms),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tm),io.child=e,this.dispatchEvent(io),io.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,e,Mv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,bv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oh=e}};bn.DEFAULT_UP=new N(0,1,0);var Nn=class extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tv={type:"move"},bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),v=this._getHandJoint(c,y);g!==null&&(v.matrix.fromArray(g.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=g.radius),v.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,m=.005;c.inputState.pinching&&f>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Tv)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Sg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},_r={h:0,s:0,l:0};function Bh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Nt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Nt.workingColorSpace){if(e=$f(e,1),t=Ct(t,0,1),n=Ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Bh(o,r,e+1/3),this.g=Bh(o,r,e),this.b=Bh(o,r,e-1/3)}return Nt.colorSpaceToWorking(this,i),this}setStyle(e,t=rn){function n(r){r!==void 0&&parseFloat(r)<1&&st("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:st("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);st("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=Sg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):st("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}copyLinearToSRGB(e){return this.r=mo(e.r),this.g=mo(e.g),this.b=mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return Nt.workingToColorSpace(Hn.copy(this),e),Math.round(Ct(Hn.r*255,0,255))*65536+Math.round(Ct(Hn.g*255,0,255))*256+Math.round(Ct(Hn.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.workingToColorSpace(Hn.copy(this),t);let n=Hn.r,i=Hn.g,r=Hn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Nt.workingColorSpace){return Nt.workingToColorSpace(Hn.copy(this),t),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=rn){Nt.workingToColorSpace(Hn.copy(this),e);let t=Hn.r,n=Hn.g,i=Hn.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL(_r),Ni.s===0&&(Ni.h=_r.h),_r.s===0&&(_r.h=Ni.h);let n=Ta(Ni.h,_r.h,t),i=Ta(Ni.s,_r.s,t),r=Ta(Ni.l,_r.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new Ie;Ie.NAMES=Sg;var Oi=class extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ms,this.environmentIntensity=1,this.environmentRotation=new Ms,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Di=new N,gs=new N,zh=new N,xs=new N,so=new N,ro=new N,nm=new N,kh=new N,Gh=new N,Vh=new N,Hh=new mt,Wh=new mt,Xh=new mt,Pa=class s{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Di.subVectors(e,t),i.cross(Di);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Di.subVectors(i,t),gs.subVectors(n,t),zh.subVectors(e,t);let o=Di.dot(Di),a=Di.dot(gs),l=Di.dot(zh),c=gs.dot(gs),u=gs.dot(zh),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(c*l-a*u)*f,m=(o*u-a*l)*f;return r.set(1-p-m,m,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,xs)===null?!1:xs.x>=0&&xs.y>=0&&xs.x+xs.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,xs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xs.x),l.addScaledVector(o,xs.y),l.addScaledVector(a,xs.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Hh.setScalar(0),Wh.setScalar(0),Xh.setScalar(0),Hh.fromBufferAttribute(e,t),Wh.fromBufferAttribute(e,n),Xh.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Hh,r.x),o.addScaledVector(Wh,r.y),o.addScaledVector(Xh,r.z),o}static isFrontFacing(e,t,n,i){return Di.subVectors(n,t),gs.subVectors(e,t),Di.cross(gs).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Di.subVectors(this.c,this.b),gs.subVectors(this.a,this.b),Di.cross(gs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;so.subVectors(i,n),ro.subVectors(r,n),kh.subVectors(e,n);let l=so.dot(kh),c=ro.dot(kh);if(l<=0&&c<=0)return t.copy(n);Gh.subVectors(e,i);let u=so.dot(Gh),h=ro.dot(Gh);if(u>=0&&h<=u)return t.copy(i);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(so,o);Vh.subVectors(e,r);let p=so.dot(Vh),m=ro.dot(Vh);if(m>=0&&p<=m)return t.copy(r);let y=p*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(ro,a);let g=u*m-p*h;if(g<=0&&h-u>=0&&p-m>=0)return nm.subVectors(r,i),a=(h-u)/(h-u+(p-m)),t.copy(i).addScaledVector(nm,a);let v=1/(g+y+f);return o=y*v,a=f*v,t.copy(n).addScaledVector(so,o).addScaledVector(ro,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ui=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ui):Ui.fromBufferAttribute(r,o),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zl.copy(n.boundingBox)),Zl.applyMatrix4(e.matrixWorld),this.union(Zl)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(pa),Jl.subVectors(this.max,pa),oo.subVectors(e.a,pa),ao.subVectors(e.b,pa),lo.subVectors(e.c,pa),!qh(Av,oo,ao,lo,Jl)))return!1;Js.subVectors(ao,oo),$s.subVectors(lo,ao),yr.subVectors(oo,lo);let t=[0,-Js.z,Js.y,0,-$s.z,$s.y,0,-yr.z,yr.y,Js.z,0,-Js.x,$s.z,0,-$s.x,yr.z,0,-yr.x,-Js.y,Js.x,0,-$s.y,$s.x,0,-yr.y,yr.x,0];return qh(t,oo,ao,lo,Jl)?($l.crossVectors(Js,$s),t=[$l.x,$l.y,$l.z],qh(t,oo,ao,lo,Jl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vs=[new N,new N,new N,new N,new N,new N,new N,new N],Ui=new N,Zl=new ui,oo=new N,ao=new N,lo=new N,Js=new N,$s=new N,yr=new N,pa=new N,Jl=new N,$l=new N,Sr=new N,Av=[1,0,0,0,1,0,0,0,1];function qh(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Sr.fromArray(s,r);let a=i.x*Math.abs(Sr.x)+i.y*Math.abs(Sr.y)+i.z*Math.abs(Sr.z),l=e.dot(Sr),c=t.dot(Sr),u=n.dot(Sr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Tn=new N,jl=new Te,Ev=0,Mn=class extends Qi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ev++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zf,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=e!==void 0?Hu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)jl.fromBufferAttribute(this,t),jl.applyMatrix3(e),this.setXY(t,jl.x,jl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix3(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):jf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qf(e,this.array)}};var wo=class extends Mn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var To=class extends Mn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Sn=class extends Mn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Rv=new ui,ma=new N,Yh=new N,ni=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Rv.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ma.subVectors(e,this.center);let t=ma.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ma,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ma.copy(e.center).add(Yh)),this.expandByPoint(ma.copy(e.center).sub(Yh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Cv=0,_i=new et,Kh=new bn,co=new N,ci=new ui,ga=new ui,Ki=new N,Ql=new N,ec=new N,Dn=class s extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cv++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jx(e)?To:wo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new _t().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,t,n){return _i.makeTranslation(e,t,n),this.applyMatrix4(_i),this}scale(e,t,n){return _i.makeScale(e,t,n),this.applyMatrix4(_i),this}lookAt(e){return Kh.lookAt(e),Kh.updateMatrix(),this.applyMatrix4(Kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(co).negate(),this.translate(co.x,co.y,co.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Sn(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&st("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];ci.setFromBufferAttribute(r),this.morphTargetsRelative?(Ql.addVectors(this.boundingBox.min,ci.min),ec.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(Ql),this.boundingBox.expandByPoint(ec)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(ci.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ga.setFromBufferAttribute(a),this.morphTargetsRelative?(Ql.addVectors(ci.min,ga.min),ec.addVectors(ci.max,ga.max),ci.expandByPoint(Ql),ci.expandByPoint(ec)):(ci.expandByPoint(ga.min),ci.expandByPoint(ga.max))}ci.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Ki.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ki));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ki.fromBufferAttribute(a,c),l&&(co.fromBufferAttribute(e,c),Ki.add(co)),i=Math.max(i,n.distanceToSquared(Ki))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let k=0;k<n.count;k++)a[k]=new N,l[k]=new N;let u=new N,h=new N,f=new N,p=new Te,m=new Te,y=new Te,g=new N,v=new N;function A(k,B,X){c[k]=c[B]=c[X]=1,u.fromBufferAttribute(n,k),h.fromBufferAttribute(n,B),f.fromBufferAttribute(n,X),p.fromBufferAttribute(r,k),m.fromBufferAttribute(r,B),y.fromBufferAttribute(r,X),h.sub(u),f.sub(u),m.sub(p),y.sub(p);let Z=1/(m.x*y.y-y.x*m.y);isFinite(Z)&&(g.copy(h).multiplyScalar(y.y).addScaledVector(f,-m.y).multiplyScalar(Z),v.copy(f).multiplyScalar(m.x).addScaledVector(h,-y.x).multiplyScalar(Z),a[k].add(g),a[B].add(g),a[X].add(g),l[k].add(v),l[B].add(v),l[X].add(v))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let k=0,B=I.length;k<B;++k){let X=I[k],Z=X.start,q=X.count;for(let K=Z,Y=Math.min(e.count,Z+q);K<Y;K+=3)A(e.getX(K+0),e.getX(K+1),e.getX(K+2))}let T=new N,P=new N,w=new N,x=new N;function E(k){w.fromBufferAttribute(i,k),x.copy(w);let B=a[k];T.copy(B),T.sub(w.multiplyScalar(w.dot(B))).normalize(),T.lengthSq()===0&&(Math.abs(x.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(x,T).normalize()),P.crossVectors(x,B);let Z=P.dot(l[k])<0?-1:1;o.setXYZW(k,T.x,T.y,T.z,Z)}for(let k=0,B=n.count;k<B;++k)c[k]&&E(k);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Mn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new N,r=new N,o=new N,a=new N,l=new N,c=new N,u=new N,h=new N;if(e)for(let f=0,p=e.count;f<p;f+=3){let m=e.getX(f+0),y=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ki.fromBufferAttribute(e,t),Ki.normalize(),e.setXYZ(t,Ki.x,Ki.y,Ki.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),p=0,m=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*u;for(let v=0;v<u;v++)f[m++]=c[p++]}return new Mn(f,u,h)}if(this.index===null)return st("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=e(f,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ao=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zf,this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=im(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=im(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function im(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ki()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Kn=new N,Eo=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Hu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix4(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyNormalMatrix(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.transformDirection(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ca("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ca("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):jf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qf(e,this.data.array)}},Zh=new N,Iv=new N,Pv=new _t,Fi=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Zh.subVectors(n,t).cross(Iv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Zh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Pv.getNormalMatrix(e),i=this.coplanarPoint(Zh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Lv=0,ii=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lv++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=zo,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rf,this.blendDst=Cf,this.blendEquation=Pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=go,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ac,this.stencilZFail=Ac,this.stencilZPass=Ac,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){st(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){st(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Fi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Te().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var _s=new N,Jh=new N,tc=new N,nc=new N,er=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_s)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_s.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_s.copy(this.origin).addScaledVector(this.direction,t),_s.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Jh.copy(e).add(t).multiplyScalar(.5),tc.copy(t).sub(e).normalize(),nc.copy(this.origin).sub(Jh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(tc),a=nc.dot(this.direction),l=-nc.dot(tc),c=nc.lengthSq(),u=Math.abs(1-o*o),h,f,p,m;if(u>0)if(h=o*l-a,f=o*a-l,m=r*u,h>=0)if(f>=-m)if(f<=m){let y=1/u;h*=y,f*=y,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Jh).addScaledVector(tc,f),p}intersectSphere(e,t){if(e.radius<0)return null;_s.subVectors(e.center,this.origin);let n=_s.dot(this.direction),i=_s.dot(_s)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,_s)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,p=e.z-o.z,m=t.x-o.x,y=t.y-o.y,g=t.z-o.z,v=n.x-o.x,A=n.y-o.y,I=n.z-o.z,T=Math.abs(l),P=Math.abs(c),w=Math.abs(u),x,E,k,B,X,Z,q,K,Y,ae,H,U;if(T>=P&&T>=w?(k=l,Z=h,Y=m,U=v,l>=0?(x=c,E=u,B=f,X=p,q=y,K=g,ae=A,H=I):(x=u,E=c,B=p,X=f,q=g,K=y,ae=I,H=A)):P>=w?(k=c,Z=f,Y=y,U=A,c>=0?(x=u,E=l,B=p,X=h,q=g,K=m,ae=I,H=v):(x=l,E=u,B=h,X=p,q=m,K=g,ae=v,H=I)):(k=u,Z=p,Y=g,U=I,u>=0?(x=l,E=c,B=h,X=f,q=m,K=y,ae=v,H=A):(x=c,E=l,B=f,X=h,q=y,K=m,ae=A,H=v)),k===0)return null;let O=x/k,z=E/k,ce=1/k,ye=B-O*Z,ve=X-z*Z,W=q-O*Y,ne=K-z*Y,be=ae-O*U,fe=H-z*U,ge=be*ne-fe*W,Ne=ye*fe-ve*be,rt=W*ve-ne*ye;if(i){if(ge<0||Ne<0||rt<0)return null}else if((ge<0||Ne<0||rt<0)&&(ge>0||Ne>0||rt>0))return null;let Xe=ge+Ne+rt;if(Xe===0)return null;let ze=ce*(ge*Z+Ne*Y+rt*U);return(Xe>0?ze<0:ze>0)?null:this.at(ze/Xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},es=class extends ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ms,this.combine=If,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sm=new et,Mr=new er,ic=new ni,rm=new N,sc=new N,rc=new N,oc=new N,om=new N,am=new N,lm=new N,ac=new Te,lc=new Te,cc=new Te,$h=new mt,uc=new mt,cm=new N,hc=new N,At=class extends bn{constructor(e=new Dn,t=new es){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],o=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){uc.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&($h.fromBufferAttribute(o[c],t),a?uc.addScaledVector($h,h):uc.addScaledVector($h.sub(n),h))}n.add(uc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ic.copy(n.boundingSphere),ic.applyMatrix4(r),Mr.copy(e.ray).recast(e.near),!(ic.containsPoint(Mr.origin)===!1&&(Mr.intersectSphere(ic,rm)===null||Mr.origin.distanceToSquared(rm)>(e.far-e.near)**2))&&(sm.copy(r).invert(),Mr.copy(e.ray).applyMatrix4(sm),!(n.boundingBox!==null&&Mr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Mr)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let g=f[m],v=o[g.materialIndex],A=Math.max(g.start,p.start),I=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let T=A,P=I;T<P;T+=3){let w=a.getX(T),x=a.getX(T+1),E=a.getX(T+2);i=fc(this,v,e,n,c,u,h,w,x,E),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let g=m,v=y;g<v;g+=3){let A=a.getX(g),I=a.getX(g+1),T=a.getX(g+2);i=fc(this,o,e,n,c,u,h,A,I,T),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let g=f[m],v=o[g.materialIndex],A=Math.max(g.start,p.start),I=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let T=A,P=I;T<P;T+=3){let w=T,x=T+1,E=T+2;i=fc(this,v,e,n,c,u,h,w,x,E),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=m,v=y;g<v;g+=3){let A=g,I=g+1,T=g+2;i=fc(this,o,e,n,c,u,h,A,I,T),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Nv(s,e,t,n,i,r,o,a){let l;if(e.side===jn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===is,a),l===null)return null;hc.copy(a),hc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(hc);return c<t.near||c>t.far?null:{distance:c,point:hc.clone(),object:s}}function fc(s,e,t,n,i,r,o,a,l,c){s.getVertexAttribute("position",a,sc),s.getVertexAttribute("position",l,rc),s.getVertexAttribute("position",c,oc);let u=Nv(s,e,t,n,sc,rc,oc,cm);if(u){let h=new N;Pa.getBarycoord(cm,sc,rc,oc,h),i&&(s.getVertexAttribute("uv",a,ac),s.getVertexAttribute("uv",l,lc),s.getVertexAttribute("uv",c,cc),u.uv=new Te().addScaledVector(ac,h.x).addScaledVector(lc,h.y).addScaledVector(cc,h.z)),r&&(s.getVertexAttribute("uv1",a,ac),s.getVertexAttribute("uv1",l,lc),s.getVertexAttribute("uv1",c,cc),u.uv1=new Te().addScaledVector(ac,h.x).addScaledVector(lc,h.y).addScaledVector(cc,h.z)),o&&(s.getVertexAttribute("normal",a,om),s.getVertexAttribute("normal",l,am),s.getVertexAttribute("normal",c,lm),u.normal=new N().addScaledVector(om,h.x).addScaledVector(am,h.y).addScaledVector(lm,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new N,materialIndex:0};Pa.getNormal(sc,rc,oc,f.normal),u.face=f,u.barycoord=h}return u}var xa=new mt,um=new mt,hm=new mt,fm=new mt,va=new mt,dc=new N,jh=new ni,dm=new et,Qh=new er,La=class extends At{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=af,this.bindMatrix=new et,this.bindMatrixInverse=new et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ui),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,dc),this.boundingBox.expandByPoint(dc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ni),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,dc),this.boundingSphere.expandByPoint(dc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jh.copy(this.boundingSphere),jh.applyMatrix4(i),e.ray.intersectsSphere(jh)!==!1&&(dm.copy(i).invert(),Qh.copy(e.ray).applyMatrix4(dm),!(this.boundingBox!==null&&Qh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Qh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(va.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,va),n.x=va.x,n.y=va.y,n.z=va.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new mt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===af?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ag?this.bindMatrixInverse.copy(this.bindMatrix).invert():st("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;um.fromBufferAttribute(i.attributes.skinIndex,e),hm.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(xa.copy(t),t.set(0,0,0,0)):(xa.set(t.x,t.y,t.z,1),t.set(0,0,0)),xa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=hm.getComponent(r);if(o!==0){let a=um.getComponent(r);fm.copy(xa).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(fm,o)}}return t.isVector4&&(t.w=xa.w),t.applyMatrix4(this.bindMatrixInverse)}},Ro=class extends bn{constructor(){super(),this.isBone=!0,this.type="Bone"}},tr=class extends on{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Qt,u=Qt,h,f){super(null,o,a,l,c,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pm=new et,Dv=new et,Na=class s{constructor(e=[],t=[]){this.uuid=ki(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){st("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new et;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Dv;pm.multiplyMatrices(a,t[r]),pm.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new tr(t,e,e,Ti,Qn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(st("Skeleton: No bone found with UUID:",r),o=new Ro),this.bones.push(o),this.boneInverses.push(new et().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},bs=class extends Mn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},uo=new et,mm=new et,pc=[],gm=new ui,Uv=new et,_a=new At,ya=new ni,Da=class extends At{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Uv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,uo),gm.copy(e.boundingBox).applyMatrix4(uo),this.boundingBox.union(gm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,uo),ya.copy(e.boundingSphere).applyMatrix4(uo),this.boundingSphere.union(ya)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(_a.geometry=this.geometry,_a.material=this.material,_a.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ya.copy(this.boundingSphere),ya.applyMatrix4(n),e.ray.intersectsSphere(ya)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,uo),mm.multiplyMatrices(n,uo),_a.matrixWorld=mm,_a.raycast(e,pc);for(let o=0,a=pc.length;o<a;o++){let l=pc[o];l.instanceId=r,l.object=this,t.push(l)}pc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new tr(new Float32Array(i*this.count),i,this.count,lu,Qn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},br=new ni,Fv=new Te(.5,.5),mc=new N,nr=class{constructor(e=new Fi,t=new Fi,n=new Fi,i=new Fi,r=new Fi,o=new Fi){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Si,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],p=r[7],m=r[8],y=r[9],g=r[10],v=r[11],A=r[12],I=r[13],T=r[14],P=r[15];if(i[0].setComponents(c-o,p-u,v-m,P-A).normalize(),i[1].setComponents(c+o,p+u,v+m,P+A).normalize(),i[2].setComponents(c+a,p+h,v+y,P+I).normalize(),i[3].setComponents(c-a,p-h,v-y,P-I).normalize(),n)i[4].setComponents(l,f,g,T).normalize(),i[5].setComponents(c-l,p-f,v-g,P-T).normalize();else if(i[4].setComponents(c-l,p-f,v-g,P-T).normalize(),t===Si)i[5].setComponents(c+l,p+f,v+g,P+T).normalize();else if(t===vo)i[5].setComponents(l,f,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(e){br.center.set(0,0,0);let t=Fv.distanceTo(e.center);return br.radius=.7071067811865476+t,br.applyMatrix4(e.matrixWorld),this.intersectsSphere(br)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(mc.x=i.normal.x>0?e.max.x:e.min.x,mc.y=i.normal.y>0?e.max.y:e.min.y,mc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(mc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xm=new et,Oc=class s{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];xm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new nr),n[i].setFromProjectionMatrix(xm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new nr),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Co=class extends ii{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Bc=new N,zc=new N,vm=new et,Sa=new er,gc=new ni,ef=new N,_m=new N,Rr=class extends bn{constructor(e=new Dn,t=new Co){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Bc.fromBufferAttribute(t,i-1),zc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Bc.distanceTo(zc);e.setAttribute("lineDistance",new Sn(n,1))}else st("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(i),gc.radius+=r,e.ray.intersectsSphere(gc)===!1)return;vm.copy(i).invert(),Sa.copy(e.ray).applyMatrix4(vm);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let y=p,g=m-1;y<g;y+=c){let v=u.getX(y),A=u.getX(y+1),I=xc(this,e,Sa,l,v,A,y);I&&t.push(I)}if(this.isLineLoop){let y=u.getX(m-1),g=u.getX(p),v=xc(this,e,Sa,l,y,g,m-1);v&&t.push(v)}}else{let p=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let y=p,g=m-1;y<g;y+=c){let v=xc(this,e,Sa,l,y,y+1,y);v&&t.push(v)}if(this.isLineLoop){let y=xc(this,e,Sa,l,m-1,p,m-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xc(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Bc.fromBufferAttribute(a,i),zc.fromBufferAttribute(a,r),t.distanceSqToSegment(Bc,zc,ef,_m)>n)return;ef.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ef);if(!(c<e.near||c>e.far))return{distance:c,point:_m.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var ym=new N,Sm=new N,Ua=class extends Rr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)ym.fromBufferAttribute(t,i),Sm.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ym.distanceTo(Sm);e.setAttribute("lineDistance",new Sn(n,1))}else st("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Fa=class extends Rr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Io=class extends ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mm=new et,ff=new er,vc=new ni,_c=new N,ir=class extends bn{constructor(e=new Dn,t=new Io){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vc.copy(n.boundingSphere),vc.applyMatrix4(i),vc.radius+=r,e.ray.intersectsSphere(vc)===!1)return;Mm.copy(i).invert(),ff.copy(e.ray).applyMatrix4(Mm);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let m=f,y=p;m<y;m++){let g=c.getX(m);_c.fromBufferAttribute(h,g),bm(_c,g,l,i,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let m=f,y=p;m<y;m++)_c.fromBufferAttribute(h,m),bm(_c,m,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function bm(s,e,t,n,i,r,o){let a=ff.distanceSqToPoint(s);if(a<t){let l=new N;ff.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Oa=class extends on{constructor(e=[],t=Ps,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var ws=class extends on{constructor(e,t,n=zi,i,r,o,a=Qt,l=Qt,c,u=ji,h=1){if(u!==ji&&u!==rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new So(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ba=class extends ws{constructor(e,t=zi,n=Ps,i,r,o=Qt,a=Qt,l,c=ji){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,i,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},za=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bi=class s extends Dn{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,p=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Sn(c,3)),this.setAttribute("normal",new Sn(u,3)),this.setAttribute("uv",new Sn(h,2));function m(y,g,v,A,I,T,P,w,x,E,k){let B=T/x,X=P/E,Z=T/2,q=P/2,K=w/2,Y=x+1,ae=E+1,H=0,U=0,O=new N;for(let z=0;z<ae;z++){let ce=z*X-q;for(let ye=0;ye<Y;ye++){let ve=ye*B-Z;O[y]=ve*A,O[g]=ce*I,O[v]=K,c.push(O.x,O.y,O.z),O[y]=0,O[g]=0,O[v]=w>0?1:-1,u.push(O.x,O.y,O.z),h.push(ye/x),h.push(1-z/E),H+=1}}for(let z=0;z<E;z++)for(let ce=0;ce<x;ce++){let ye=f+ce+Y*z,ve=f+ce+Y*(z+1),W=f+(ce+1)+Y*(z+1),ne=f+(ce+1)+Y*z;l.push(ye,ve,ne),l.push(ve,W,ne),U+=6}a.addGroup(p,U,k),p+=U,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){st("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],f=n[i+1]-u,p=(o-u)/f;return(i+p)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new Te:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,i=[],r=[],o=[],a=new N,l=new et;for(let p=0;p<=e;p++){let m=p/e;i[p]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ct(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(Ct(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],p*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Po=class extends hi{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Te){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*h+this.aX,c=f*h+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},kc=class extends Po{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ed(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,p*=u,i(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var wm=new N,Tm=new N,tf=new ed,nf=new ed,sf=new ed,Gc=class extends hi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new N){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(Tm.subVectors(i[0],i[1]).add(i[0]),c=Tm);let h=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(wm.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=wm),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),p),y=Math.pow(h.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(u),p);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),tf.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,y,g),nf.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,y,g),sf.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,y,g)}else this.curveType==="catmullrom"&&(tf.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),nf.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),sf.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(tf.calc(l),nf.calc(l),sf.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new N().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Am(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function Ov(s,e){let t=1-s;return t*t*e}function Bv(s,e){return 2*(1-s)*s*e}function zv(s,e){return s*s*e}function Aa(s,e,t,n){return Ov(s,e)+Bv(s,t)+zv(s,n)}function kv(s,e){let t=1-s;return t*t*t*e}function Gv(s,e){let t=1-s;return 3*t*t*s*e}function Vv(s,e){return 3*(1-s)*s*s*e}function Hv(s,e){return s*s*s*e}function Ea(s,e,t,n,i){return kv(s,e)+Gv(s,t)+Vv(s,n)+Hv(s,i)}var ka=class extends hi{constructor(e=new Te,t=new Te,n=new Te,i=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Te){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ea(e,i.x,r.x,o.x,a.x),Ea(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vc=class extends hi{constructor(e=new N,t=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new N){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ea(e,i.x,r.x,o.x,a.x),Ea(e,i.y,r.y,o.y,a.y),Ea(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ga=class extends hi{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hc=class extends hi{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Va=class extends hi{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Aa(e,i.x,r.x,o.x),Aa(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wc=class extends hi{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Aa(e,i.x,r.x,o.x),Aa(e,i.y,r.y,o.y),Aa(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ha=class extends hi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(Am(a,l.x,c.x,u.x,h.x),Am(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Te().fromArray(i))}return this}},df=Object.freeze({__proto__:null,ArcCurve:kc,CatmullRomCurve3:Gc,CubicBezierCurve:ka,CubicBezierCurve3:Vc,EllipseCurve:Po,LineCurve:Ga,LineCurve3:Hc,QuadraticBezierCurve:Va,QuadraticBezierCurve3:Wc,SplineCurve:Ha}),Xc=class extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new df[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new df[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Wa=class extends Xc{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ga(this.currentPoint.clone(),new Te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Va(this.currentPoint.clone(),new Te(e,t),new Te(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new ka(this.currentPoint.clone(),new Te(e,t),new Te(n,i),new Te(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ha(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new Po(e,t,n,i,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Lo=class extends Wa{constructor(e){super(e),this.uuid=ki(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Wa().fromJSON(i))}return this}};function Wv(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Mg(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Zv(s,e,r,t)),s.length>80*t){a=s[0],l=s[1];let u=a,h=l;for(let f=t;f<i;f+=t){let p=s[f],m=s[f+1];p<a&&(a=p),m<l&&(l=m),p>u&&(u=p),m>h&&(h=m)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Xa(r,o,t,a,l,c,0),o}function Mg(s,e,t,n,i){let r;if(i===o_(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=Em(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Em(o/n|0,s[o],s[o+1],r);return r&&No(r,r.next)&&(Ya(r),r=r.next),r}function Cr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(No(t,t.next)||pn(t.prev,t,t.next)===0)){if(Ya(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Xa(s,e,t,n,i,r,o){if(!s)return;!o&&r&&e_(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?qv(s,n,i,r):Xv(s)){e.push(l.i,s.i,c.i),Ya(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Yv(Cr(s),e),Xa(s,e,t,n,i,r,2)):o===2&&Kv(s,e,t,n,i,r):Xa(Cr(s),e,t,n,i,r,1);break}}}function Xv(s){let e=s.prev,t=s,n=s.next;if(pn(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(i,r,o),h=Math.min(a,l,c),f=Math.max(i,r,o),p=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=p&&Ma(i,a,r,l,o,c,m.x,m.y)&&pn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function qv(s,e,t,n){let i=s.prev,r=s,o=s.next;if(pn(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,u=i.y,h=r.y,f=o.y,p=Math.min(a,l,c),m=Math.min(u,h,f),y=Math.max(a,l,c),g=Math.max(u,h,f),v=pf(p,m,e,t,n),A=pf(y,g,e,t,n),I=s.prevZ,T=s.nextZ;for(;I&&I.z>=v&&T&&T.z<=A;){if(I.x>=p&&I.x<=y&&I.y>=m&&I.y<=g&&I!==i&&I!==o&&Ma(a,u,l,h,c,f,I.x,I.y)&&pn(I.prev,I,I.next)>=0||(I=I.prevZ,T.x>=p&&T.x<=y&&T.y>=m&&T.y<=g&&T!==i&&T!==o&&Ma(a,u,l,h,c,f,T.x,T.y)&&pn(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;I&&I.z>=v;){if(I.x>=p&&I.x<=y&&I.y>=m&&I.y<=g&&I!==i&&I!==o&&Ma(a,u,l,h,c,f,I.x,I.y)&&pn(I.prev,I,I.next)>=0)return!1;I=I.prevZ}for(;T&&T.z<=A;){if(T.x>=p&&T.x<=y&&T.y>=m&&T.y<=g&&T!==i&&T!==o&&Ma(a,u,l,h,c,f,T.x,T.y)&&pn(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function Yv(s,e){let t=s;do{let n=t.prev,i=t.next.next;!No(n,i)&&wg(n,t,t.next,i)&&qa(n,i)&&qa(i,n)&&(e.push(n.i,t.i,i.i),Ya(t),Ya(t.next),t=s=i),t=t.next}while(t!==s);return Cr(t)}function Kv(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&i_(o,a)){let l=Tg(o,a);o=Cr(o,o.next),l=Cr(l,l.next),Xa(o,e,t,n,i,r,0),Xa(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Zv(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=Mg(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(n_(c))}i.sort(Jv);for(let r=0;r<i.length;r++)t=$v(i[r],t);return t}function Jv(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function $v(s,e){let t=jv(s,e);if(!t)return e;let n=Tg(t,s);return Cr(n,n.next),Cr(t,t.next)}function jv(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(No(s,t))return t;do{if(No(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&bg(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let h=Math.abs(i-t.y)/(n-t.x);qa(t,s)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Qv(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function Qv(s,e){return pn(s.prev,s,e.prev)<0&&pn(e.next,s,s.next)<0}function e_(s,e,t,n){let i=s;do i.z===0&&(i.z=pf(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,t_(i)}function t_(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function pf(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function n_(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function bg(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Ma(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&bg(s,e,t,n,i,r,o,a)}function i_(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!s_(s,e)&&(qa(s,e)&&qa(e,s)&&r_(s,e)&&(pn(s.prev,s,e.prev)||pn(s,e.prev,e))||No(s,e)&&pn(s.prev,s,s.next)>0&&pn(e.prev,e,e.next)>0)}function pn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function No(s,e){return s.x===e.x&&s.y===e.y}function wg(s,e,t,n){let i=Sc(pn(s,e,t)),r=Sc(pn(s,e,n)),o=Sc(pn(t,n,s)),a=Sc(pn(t,n,e));return!!(i!==r&&o!==a||i===0&&yc(s,t,e)||r===0&&yc(s,n,e)||o===0&&yc(t,s,n)||a===0&&yc(t,e,n))}function yc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Sc(s){return s>0?1:s<0?-1:0}function s_(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&wg(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function qa(s,e){return pn(s.prev,s,s.next)<0?pn(s,e,s.next)>=0&&pn(s,s.prev,e)>=0:pn(s,e,s.prev)<0||pn(s,s.next,e)<0}function r_(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Tg(s,e){let t=mf(s.i,s.x,s.y),n=mf(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Em(s,e,t,n){let i=mf(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ya(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function mf(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function o_(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var gf=class{static triangulate(e,t,n=2){return Wv(e,t,n)}},wr=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Rm(e),Cm(n,e);let o=e.length;t.forEach(Rm);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Cm(n,t[l]);let a=gf.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Rm(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Cm(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Ka=class s extends Dn{constructor(e=new Lo([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Sn(i,3)),this.setAttribute("uv",new Sn(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,A=t.UVGenerator!==void 0?t.UVGenerator:a_,I,T=!1,P,w,x,E;if(v){I=v.getSpacedPoints(u),T=!0,f=!1;let Q=v.isCatmullRomCurve3?v.closed:!1;P=v.computeFrenetFrames(u,Q),w=new N,x=new N,E=new N}f||(g=0,p=0,m=0,y=0);let k=a.extractPoints(c),B=k.shape,X=k.holes;!wr.isClockWise(B)&&(B=B.reverse());for(let Q=0,pe=X.length;Q<pe;Q++){let he=X[Q];wr.isClockWise(he)&&(X[Q]=he.reverse())}function q(Q){let he=10000000000000001e-36,we=Q[0];for(let xe=1;xe<=Q.length;xe++){let Ge=xe%Q.length,Ve=Q[Ge],lt=Ve.x-we.x,Tt=Ve.y-we.y,Mt=lt*lt+Tt*Tt,V=Math.max(Math.abs(Ve.x),Math.abs(Ve.y),Math.abs(we.x),Math.abs(we.y)),vn=he*V*V;if(Mt<=vn){Q.splice(Ge,1),xe--;continue}we=Ve}}q(B),X.forEach(q);let K=X.length,Y=B;for(let Q=0;Q<K;Q++){let pe=X[Q];B=B.concat(pe)}function ae(Q,pe,he){return pe||ht("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(pe,he)}let H=B.length;function U(Q,pe,he){let we,xe,Ge,Ve=Q.x-pe.x,lt=Q.y-pe.y,Tt=he.x-Q.x,Mt=he.y-Q.y,V=Ve*Ve+lt*lt,vn=Ve*Mt-lt*Tt;if(Math.abs(vn)>Number.EPSILON){let Rt=Math.sqrt(V),jt=Math.sqrt(Tt*Tt+Mt*Mt),Ae=pe.x-lt/Rt,Yt=pe.y+Ve/Rt,Ke=he.x-Mt/jt,dt=he.y+Tt/jt,L=((Ke-Ae)*Mt-(dt-Yt)*Tt)/(Ve*Mt-lt*Tt);we=Ae+Ve*L-Q.x,xe=Yt+lt*L-Q.y;let b=we*we+xe*xe;if(b<=2)return new Te(we,xe);Ge=Math.sqrt(b/2)}else{let Rt=!1;Ve>Number.EPSILON?Tt>Number.EPSILON&&(Rt=!0):Ve<-Number.EPSILON?Tt<-Number.EPSILON&&(Rt=!0):Math.sign(lt)===Math.sign(Mt)&&(Rt=!0),Rt?(we=-lt,xe=Ve,Ge=Math.sqrt(V)):(we=Ve,xe=lt,Ge=Math.sqrt(V/2))}return new Te(we/Ge,xe/Ge)}let O=[];for(let Q=0,pe=Y.length,he=pe-1,we=Q+1;Q<pe;Q++,he++,we++)he===pe&&(he=0),we===pe&&(we=0),O[Q]=U(Y[Q],Y[he],Y[we]);let z=[],ce,ye=O.concat();for(let Q=0,pe=K;Q<pe;Q++){let he=X[Q];ce=[];for(let we=0,xe=he.length,Ge=xe-1,Ve=we+1;we<xe;we++,Ge++,Ve++)Ge===xe&&(Ge=0),Ve===xe&&(Ve=0),ce[we]=U(he[we],he[Ge],he[Ve]);z.push(ce),ye=ye.concat(ce)}let ve;if(g===0)ve=wr.triangulateShape(Y,X);else{let Q=[],pe=[];for(let he=0;he<g;he++){let we=he/g,xe=p*Math.cos(we*Math.PI/2),Ge=m*Math.sin(we*Math.PI/2)+y;for(let Ve=0,lt=Y.length;Ve<lt;Ve++){let Tt=ae(Y[Ve],O[Ve],Ge);Ne(Tt.x,Tt.y,-xe),we===0&&Q.push(Tt)}for(let Ve=0,lt=K;Ve<lt;Ve++){let Tt=X[Ve];ce=z[Ve];let Mt=[];for(let V=0,vn=Tt.length;V<vn;V++){let Rt=ae(Tt[V],ce[V],Ge);Ne(Rt.x,Rt.y,-xe),we===0&&Mt.push(Rt)}we===0&&pe.push(Mt)}}ve=wr.triangulateShape(Q,pe)}let W=ve.length,ne=m+y;for(let Q=0;Q<H;Q++){let pe=f?ae(B[Q],ye[Q],ne):B[Q];T?(x.copy(P.normals[0]).multiplyScalar(pe.x),w.copy(P.binormals[0]).multiplyScalar(pe.y),E.copy(I[0]).add(x).add(w),Ne(E.x,E.y,E.z)):Ne(pe.x,pe.y,0)}for(let Q=1;Q<=u;Q++)for(let pe=0;pe<H;pe++){let he=f?ae(B[pe],ye[pe],ne):B[pe];T?(x.copy(P.normals[Q]).multiplyScalar(he.x),w.copy(P.binormals[Q]).multiplyScalar(he.y),E.copy(I[Q]).add(x).add(w),Ne(E.x,E.y,E.z)):Ne(he.x,he.y,h/u*Q)}for(let Q=g-1;Q>=0;Q--){let pe=Q/g,he=p*Math.cos(pe*Math.PI/2),we=m*Math.sin(pe*Math.PI/2)+y;for(let xe=0,Ge=Y.length;xe<Ge;xe++){let Ve=ae(Y[xe],O[xe],we);Ne(Ve.x,Ve.y,h+he)}for(let xe=0,Ge=X.length;xe<Ge;xe++){let Ve=X[xe];ce=z[xe];for(let lt=0,Tt=Ve.length;lt<Tt;lt++){let Mt=ae(Ve[lt],ce[lt],we);T?Ne(Mt.x,Mt.y+I[u-1].y,I[u-1].x+he):Ne(Mt.x,Mt.y,h+he)}}}be(),fe();function be(){let Q=i.length/3;if(f){let pe=0,he=H*pe;for(let we=0;we<W;we++){let xe=ve[we];rt(xe[2]+he,xe[1]+he,xe[0]+he)}pe=u+g*2,he=H*pe;for(let we=0;we<W;we++){let xe=ve[we];rt(xe[0]+he,xe[1]+he,xe[2]+he)}}else{for(let pe=0;pe<W;pe++){let he=ve[pe];rt(he[2],he[1],he[0])}for(let pe=0;pe<W;pe++){let he=ve[pe];rt(he[0]+H*u,he[1]+H*u,he[2]+H*u)}}n.addGroup(Q,i.length/3-Q,0)}function fe(){let Q=i.length/3,pe=0;ge(Y,pe),pe+=Y.length;for(let he=0,we=X.length;he<we;he++){let xe=X[he];ge(xe,pe),pe+=xe.length}n.addGroup(Q,i.length/3-Q,1)}function ge(Q,pe){let he=Q.length;for(;--he>=0;){let we=he,xe=he-1;xe<0&&(xe=Q.length-1);for(let Ge=0,Ve=u+g*2;Ge<Ve;Ge++){let lt=H*Ge,Tt=H*(Ge+1),Mt=pe+we+lt,V=pe+xe+lt,vn=pe+xe+Tt,Rt=pe+we+Tt;Xe(Mt,V,vn,Rt)}}}function Ne(Q,pe,he){l.push(Q),l.push(pe),l.push(he)}function rt(Q,pe,he){ze(Q),ze(pe),ze(he);let we=i.length/3,xe=A.generateTopUV(n,i,we-3,we-2,we-1);qe(xe[0]),qe(xe[1]),qe(xe[2])}function Xe(Q,pe,he,we){ze(Q),ze(pe),ze(we),ze(pe),ze(he),ze(we);let xe=i.length/3,Ge=A.generateSideWallUV(n,i,xe-6,xe-3,xe-2,xe-1);qe(Ge[0]),qe(Ge[1]),qe(Ge[3]),qe(Ge[1]),qe(Ge[2]),qe(Ge[3])}function ze(Q){i.push(l[Q*3+0]),i.push(l[Q*3+1]),i.push(l[Q*3+2])}function qe(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return l_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new df[i.type]().fromJSON(i)),new s(n,e.options)}},a_={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new Te(r,o),new Te(a,l),new Te(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[i*3],p=e[i*3+1],m=e[i*3+2],y=e[r*3],g=e[r*3+1],v=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Te(o,1-l),new Te(c,1-h),new Te(f,1-m),new Te(y,1-v)]:[new Te(a,1-l),new Te(u,1-h),new Te(p,1-m),new Te(g,1-v)]}};function l_(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Jn=class s extends Dn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,f=t/l,p=[],m=[],y=[],g=[];for(let v=0;v<u;v++){let A=v*f-o;for(let I=0;I<c;I++){let T=I*h-r;m.push(T,-A,0),y.push(0,0,1),g.push(I/a),g.push(1-v/l)}}for(let v=0;v<l;v++)for(let A=0;A<a;A++){let I=A+c*v,T=A+c*(v+1),P=A+1+c*(v+1),w=A+1+c*v;p.push(I,T,w),p.push(T,P,w)}this.setIndex(p),this.setAttribute("position",new Sn(m,3)),this.setAttribute("normal",new Sn(y,3)),this.setAttribute("uv",new Sn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};function Nr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Im(i))i.isRenderTargetTexture?(st("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Im(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Wn(s){let e={};for(let t=0;t<s.length;t++){let n=Nr(s[t]);for(let i in n)e[i]=n[i]}return e}function Im(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function c_(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function td(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Nt.workingColorSpace}var Ag={clone:Nr,merge:Wn},u_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,h_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=u_,this.fragmentShader=h_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Nr(e.uniforms),this.uniformsGroups=c_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ie().setHex(i.value);break;case"v2":this.uniforms[n].value=new Te().fromArray(i.value);break;case"v3":this.uniforms[n].value=new N().fromArray(i.value);break;case"v4":this.uniforms[n].value=new mt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new _t().fromArray(i.value);break;case"m4":this.uniforms[n].value=new et().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},qc=class extends si{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ir=class extends ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vu,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ms,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$n=class extends Ir{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Te(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Ct(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Mi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Mi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Yc=class extends ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Kc=class extends ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qs(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function ba(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function f_(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Pm(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function d_(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var ts=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zc=class extends ts{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cf,endingEnd:cf}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case uf:r=e,a=2*t-n;break;case hf:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case uf:o=e,l=2*n-t;break;case hf:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(n-t)/(i-t),y=m*m,g=y*m,v=-f*g+2*f*y-f*m,A=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*m+1,I=(-1-p)*g+(1.5+p)*y+.5*m,T=p*g-p*y;for(let P=0;P!==a;++P)r[P]=v*o[u+P]+A*o[c+P]+I*o[l+P]+T*o[h+P];return r}},Jc=class extends ts{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},$c=class extends ts{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},jc=class extends ts{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(n-t)/(i-t),y=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*y+o[l+g]*m;return r}let f=a*2,p=e-1;for(let m=0;m!==a;++m){let y=o[c+m],g=o[l+m],v=p*f+m*2,A=h[v],I=h[v+1],T=e*f+m*2,P=u[T],w=u[T+1],x=m_(n,t,A,P,i);r[m]=Eg(x,y,I,w,g)}return r}};function Eg(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function p_(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function m_(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=Eg(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let l=p_(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ri=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qs(t,this.TimeBufferType),this.values=Qs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qs(e.times,Array),values:Qs(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),ba(e.settings)&&(n.settings={inTangents:Qs(e.settings.inTangents,Array),outTangents:Qs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new jc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Tr:t=this.InterpolantFactoryMethodDiscrete;break;case Ar:t=this.InterpolantFactoryMethodLinear;break;case Tc:t=this.InterpolantFactoryMethodSmooth;break;case lf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return st("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tr;case this.InterpolantFactoryMethodLinear:return Ar;case this.InterpolantFactoryMethodSmooth:return Tc;case this.InterpolantFactoryMethodBezier:return lf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;ba(this.settings)&&(Lm(this.settings.inTangents,e),Lm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;ba(this.settings)&&(Nm(this.settings.inTangents,e),Nm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ht("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ht("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ht("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ht("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&ev(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){ht("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Tc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,f=h-n,p=h+n;for(let m=0;m!==n;++m){let y=t[h+m];if(y!==t[f+m]||y!==t[p+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,ba(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Lm(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Nm(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=Ar;var Ts=class extends ri{constructor(e,t,n){super(e,t,n)}};Ts.prototype.ValueTypeName="bool";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=Tr;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends ri{constructor(e,t,n,i){super(e,t,n,i)}};Za.prototype.ValueTypeName="color";var As=class extends ri{constructor(e,t,n,i){super(e,t,n,i)}};As.prototype.ValueTypeName="number";var Qc=class extends ts{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)mn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Es=class extends ri{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Qc(this.times,this.values,this.getValueSize(),e)}};Es.prototype.ValueTypeName="quaternion";Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends ri{constructor(e,t,n){super(e,t,n)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=Tr;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var sr=class extends ri{constructor(e,t,n,i){super(e,t,n,i)}};sr.prototype.ValueTypeName="vector";var Ja=class{constructor(e="",t=-1,n=[],i=lg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ki(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(x_(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(ri.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=f_(l);l=Pm(l,1,u),c=Pm(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new As(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function g_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return As;case"vector":case"vector2":case"vector3":case"vector4":return sr;case"color":return Za;case"quaternion":return Es;case"bool":case"boolean":return Ts;case"string":return Rs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function x_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=g_(s.type);if(s.times===void 0){let n=[],i=[];d_(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),ba(s.settings)&&(t.settings={inTangents:Qs(s.settings.inTangents,Float32Array),outTangents:Qs(s.settings.outTangents,Float32Array)}),t}var Ji={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Dm(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Dm(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Dm(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var eu=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],m=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rg=new eu,ns=class{constructor(e){this.manager=e!==void 0?e:Rg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ns.DEFAULT_MATERIAL_NAME="__DEFAULT";var ys={},xf=class extends Error{constructor(e,t){super(e),this.response=t}},Do=class extends ns{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ji.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ys[e]!==void 0){ys[e].push({onLoad:t,onProgress:n,onError:i});return}ys[e]=[],ys[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&st("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=ys[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,m=p!==0,y=0,g=new ReadableStream({start(v){A();function A(){h.read().then(({done:I,value:T})=>{if(I)v.close();else{y+=T.byteLength;let P=new ProgressEvent("progress",{lengthComputable:m,loaded:y,total:p});for(let w=0,x=u.length;w<x;w++){let E=u[w];E.onProgress&&E.onProgress(P)}v.enqueue(T),A()}},I=>{v.error(I)})}}});return new Response(g)}else throw new xf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(m=>p.decode(m))}}}).then(c=>{Ji.add(`file:${e}`,c);let u=ys[e];delete ys[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=ys[e];if(u===void 0)throw this.manager.itemError(e),c;delete ys[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ho=new WeakMap,tu=class extends ns{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ji.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=ho.get(o);h===void 0&&(h=[],ho.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=_o("img");function l(){u(),t&&t(this);let h=ho.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onLoad&&p.onLoad(this)}ho.delete(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),Ji.remove(`image:${e}`);let f=ho.get(this)||[];for(let p=0;p<f.length;p++){let m=f[p];m.onError&&m.onError(h)}ho.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ji.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var $a=class extends ns{constructor(e){super(e)}load(e,t,n,i){let r=new on,o=new tu(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Uo=class extends bn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var rf=new et,Um=new N,Fm=new N,Fo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nr,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Um.setFromMatrixPosition(e.matrixWorld),t.position.copy(Um),Fm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){rf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(rf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===vo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(rf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Mc=new N,bc=new mn,Zi=new N,ja=class extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Mc,bc,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mc,bc,Zi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Mc,bc,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mc,bc,Zi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},js=new N,Om=new Te,Bm=new Te,Ln=class extends ja{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Er*2*Math.atan(Math.tan(wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){js.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(js.x,js.y).multiplyScalar(-e/js.z),js.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(js.x,js.y).multiplyScalar(-e/js.z)}getViewSize(e,t){return this.getViewBounds(e,Om,Bm),t.subVectors(Bm,Om)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wa*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vf=class extends Fo{constructor(){super(new Ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Er*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Qa=class extends Uo{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new vf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},_f=class extends Fo{constructor(){super(new Ln(90,1,.5,500)),this.isPointLightShadow=!0}},el=class extends Uo{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new _f}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},wi=class extends ja{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yf=class extends Fo{constructor(){super(new wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},tl=class extends Uo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new yf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Cs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var of=new WeakMap,nl=class extends ns{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&st("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&st("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ji.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{of.has(o)===!0?(i&&i(of.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ji.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),of.set(l,c),Ji.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ji.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var fo=-90,po=1,Oo=class extends bn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ln(fo,po,e,t);i.layers=this.layers,this.add(i);let r=new Ln(fo,po,e,t);r.layers=this.layers,this.add(r);let o=new Ln(fo,po,e,t);o.layers=this.layers,this.add(o);let a=new Ln(fo,po,e,t);a.layers=this.layers,this.add(a);let l=new Ln(fo,po,e,t);l.layers=this.layers,this.add(l);let c=new Ln(fo,po,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Si)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},nu=class extends Ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var nd="\\[\\]\\.:\\/",v_=new RegExp("["+nd+"]","g"),id="[^"+nd+"]",__="[^"+nd.replace("\\.","")+"]",y_=/((?:WC+[\/:])*)/.source.replace("WC",id),S_=/(WCOD+)?/.source.replace("WCOD",__),M_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",id),b_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",id),w_=new RegExp("^"+y_+S_+M_+b_+"$"),T_=["material","materials","bones","map"],wc=["__proto__","constructor","prototype"],Sf=class{constructor(e,t,n){let i=n||sn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},sn=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(v_,"")}static parseTrackName(e){let t=w_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);T_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){st("PropertyBinding: No target node found for track: "+this.path+".");return}if(wc.includes(n)||wc.includes(t.objectIndex)||wc.includes(i)||wc.includes(r)){ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;ht("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sn.Composite=Sf;sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};sn.prototype.GetterByBindingType=[sn.prototype._getValue_direct,sn.prototype._getValue_array,sn.prototype._getValue_arrayElement,sn.prototype._getValue_toArray];sn.prototype.SetterByBindingTypeAndVersioning=[[sn.prototype._setValue_direct,sn.prototype._setValue_direct_setNeedsUpdate,sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_array,sn.prototype._setValue_array_setNeedsUpdate,sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_arrayElement,sn.prototype._setValue_arrayElement_setNeedsUpdate,sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_fromArray,sn.prototype._setValue_fromArray_setNeedsUpdate,sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dw=new Float32Array(1);var zm=new et,il=class{constructor(e,t,n=0,i=1/0){this.ray=new er(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Mo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ht("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return zm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zm),this}intersectObject(e,t=!0,n=[]){return Mf(e,this,n,t),n.sort(km),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Mf(e[i],this,n,t);return n.sort(km),n}};function km(s,e){return s.distance-e.distance}function Mf(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Mf(r[o],e,t,!0)}}var bf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};function sd(s,e,t,n){let i=A_(n);switch(t){case Hf:return s*e;case lu:return s*e/i.components*i.byteLength;case cu:return s*e/i.components*i.byteLength;case or:return s*e*2/i.components*i.byteLength;case uu:return s*e*2/i.components*i.byteLength;case Wf:return s*e*3/i.components*i.byteLength;case Ti:return s*e*4/i.components*i.byteLength;case hu:return s*e*4/i.components*i.byteLength;case ll:case cl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ul:case hl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case du:case mu:return Math.max(s,16)*Math.max(e,8)/4;case fu:case pu:return Math.max(s,8)*Math.max(e,8)/2;case gu:case xu:case _u:case yu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case vu:case fl:case Su:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Mu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case bu:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case wu:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Tu:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Au:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Eu:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ru:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Cu:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Iu:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Pu:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Lu:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Nu:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Du:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Uu:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Fu:case Ou:case Bu:return Math.ceil(s/4)*Math.ceil(e/4)*16;case zu:case ku:return Math.ceil(s/4)*Math.ceil(e/4)*8;case dl:case Gu:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function A_(s){switch(s){case oi:case zf:return{byteLength:1,components:1};case Vo:case kf:case fi:return{byteLength:2,components:1};case ou:case au:return{byteLength:2,components:4};case zi:case ru:case Qn:return{byteLength:4,components:1};case Gf:case Vf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?st("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jg(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function R_(s){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,f=u.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,u,h),l.onUploadCallback();let m;if(u instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=s.HALF_FLOAT;else if(u instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=s.SHORT;else if(u instanceof Uint32Array)m=s.UNSIGNED_INT;else if(u instanceof Int32Array)m=s.INT;else if(u instanceof Int8Array)m=s.BYTE;else if(u instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let h=c.array,f=c.updateRanges;if(s.bindBuffer(u,l),f.length===0)s.bufferSubData(u,0,h);else{f.sort(i);let p=0;for(let m=1;m<f.length;m++){let y=f[p],g=f[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++p,f[p]=g)}f.length=p+1;for(let m=0,y=f.length;m<y;m++){let g=f[m];s.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var C_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I_=`#ifdef USE_ALPHAHASH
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
#endif`,P_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,D_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U_=`#ifdef USE_AOMAP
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
#endif`,F_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O_=`#ifdef USE_BATCHING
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
#endif`,B_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,k_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,G_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,V_=`#ifdef USE_IRIDESCENCE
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
#endif`,H_=`#ifdef USE_BUMPMAP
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
#endif`,W_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,X_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Z_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,J_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,j_=`#define PI 3.141592653589793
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
} // validated`,Q_=`vec3 transformedNormal = objectNormal;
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
#endif`,ey=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ty=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ny=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,iy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sy="gl_FragColor = linearToOutputTexel( gl_FragColor );",ry=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,oy=`#ifdef USE_ENVMAP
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
#endif`,ay=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ly=`#ifdef USE_ENVMAP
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
#endif`,cy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uy=`#ifdef USE_ENVMAP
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
#endif`,hy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,py=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,my=`#ifdef USE_GRADIENTMAP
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
}`,gy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_y=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yy=`#ifdef USE_ANISOTROPY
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
#endif`,Sy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,My=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,by=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ty=`PhysicalMaterial material;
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
#endif`,Ay=`uniform sampler2D dfgLUT;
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
}`,Ey=`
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
#endif`,Ry=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Iy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Py=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ly=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ny=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Uy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Oy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,By=`#if defined( USE_POINTS_UV )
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
#endif`,zy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ky=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wy=`#ifdef USE_MORPHTARGETS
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
#endif`,Xy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$y=`#ifdef USE_NORMALMAP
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
#endif`,jy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,oS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,aS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dS=`float getShadowMask() {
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
}`,pS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mS=`#ifdef USE_SKINNING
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
#endif`,gS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xS=`#ifdef USE_SKINNING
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
#endif`,vS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_S=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,SS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,MS=`#ifdef USE_TRANSMISSION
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
#endif`,bS=`#ifdef USE_TRANSMISSION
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
#endif`,wS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ES=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,RS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,CS=`uniform sampler2D t2D;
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
}`,IS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PS=`uniform float backgroundBlurriness;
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
}`,LS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DS=`#include <common>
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
}`,US=`#if DEPTH_PACKING == 3200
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
}`,FS=`#define DISTANCE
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
}`,OS=`#define DISTANCE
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
}`,BS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kS=`uniform float scale;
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
}`,GS=`uniform vec3 diffuse;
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
}`,VS=`#include <common>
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
}`,HS=`uniform vec3 diffuse;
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
}`,WS=`#define LAMBERT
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
}`,XS=`#define LAMBERT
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
}`,qS=`#define MATCAP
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
}`,YS=`#define MATCAP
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
}`,KS=`#define NORMAL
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
}`,ZS=`#define NORMAL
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
}`,JS=`#define PHONG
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
}`,$S=`#define PHONG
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
}`,jS=`#define STANDARD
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
}`,QS=`#define STANDARD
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
}`,eM=`#define TOON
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
}`,tM=`#define TOON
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
}`,nM=`uniform float size;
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
}`,iM=`uniform vec3 diffuse;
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
}`,sM=`#include <common>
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
}`,rM=`uniform vec3 color;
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
}`,oM=`uniform float rotation;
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
}`,aM=`uniform vec3 diffuse;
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
}`,It={alphahash_fragment:C_,alphahash_pars_fragment:I_,alphamap_fragment:P_,alphamap_pars_fragment:L_,alphatest_fragment:N_,alphatest_pars_fragment:D_,aomap_fragment:U_,aomap_pars_fragment:F_,batching_pars_vertex:O_,batching_vertex:B_,begin_vertex:z_,beginnormal_vertex:k_,bsdfs:G_,iridescence_fragment:V_,bumpmap_pars_fragment:H_,clipping_planes_fragment:W_,clipping_planes_pars_fragment:X_,clipping_planes_pars_vertex:q_,clipping_planes_vertex:Y_,color_fragment:K_,color_pars_fragment:Z_,color_pars_vertex:J_,color_vertex:$_,common:j_,defaultnormal_vertex:Q_,displacementmap_pars_vertex:ey,displacementmap_vertex:ty,emissivemap_fragment:ny,emissivemap_pars_fragment:iy,colorspace_fragment:sy,colorspace_pars_fragment:ry,envmap_fragment:oy,envmap_common_pars_fragment:ay,envmap_pars_fragment:ly,envmap_pars_vertex:cy,envmap_physical_pars_fragment:yy,envmap_vertex:uy,fog_vertex:hy,fog_pars_vertex:fy,fog_fragment:dy,fog_pars_fragment:py,gradientmap_pars_fragment:my,lightmap_pars_fragment:gy,lights_lambert_fragment:xy,lights_lambert_pars_fragment:vy,lights_pars_begin:_y,lights_toon_fragment:Sy,lights_toon_pars_fragment:My,lights_phong_fragment:by,lights_phong_pars_fragment:wy,lights_physical_fragment:Ty,lights_physical_pars_fragment:Ay,lights_fragment_begin:Ey,lights_fragment_maps:Ry,lights_fragment_end:Cy,lightprobes_pars_fragment:Iy,logdepthbuf_fragment:Py,logdepthbuf_pars_fragment:Ly,logdepthbuf_pars_vertex:Ny,logdepthbuf_vertex:Dy,map_fragment:Uy,map_pars_fragment:Fy,map_particle_fragment:Oy,map_particle_pars_fragment:By,metalnessmap_fragment:zy,metalnessmap_pars_fragment:ky,morphinstance_vertex:Gy,morphcolor_vertex:Vy,morphnormal_vertex:Hy,morphtarget_pars_vertex:Wy,morphtarget_vertex:Xy,normal_fragment_begin:qy,normal_fragment_maps:Yy,normal_pars_fragment:Ky,normal_pars_vertex:Zy,normal_vertex:Jy,normalmap_pars_fragment:$y,clearcoat_normal_fragment_begin:jy,clearcoat_normal_fragment_maps:Qy,clearcoat_pars_fragment:eS,iridescence_pars_fragment:tS,opaque_fragment:nS,packing:iS,premultiplied_alpha_fragment:sS,project_vertex:rS,dithering_fragment:oS,dithering_pars_fragment:aS,roughnessmap_fragment:lS,roughnessmap_pars_fragment:cS,shadowmap_pars_fragment:uS,shadowmap_pars_vertex:hS,shadowmap_vertex:fS,shadowmask_pars_fragment:dS,skinbase_vertex:pS,skinning_pars_vertex:mS,skinning_vertex:gS,skinnormal_vertex:xS,specularmap_fragment:vS,specularmap_pars_fragment:_S,tonemapping_fragment:yS,tonemapping_pars_fragment:SS,transmission_fragment:MS,transmission_pars_fragment:bS,uv_pars_fragment:wS,uv_pars_vertex:TS,uv_vertex:AS,worldpos_vertex:ES,background_vert:RS,background_frag:CS,backgroundCube_vert:IS,backgroundCube_frag:PS,cube_vert:LS,cube_frag:NS,depth_vert:DS,depth_frag:US,distance_vert:FS,distance_frag:OS,equirect_vert:BS,equirect_frag:zS,linedashed_vert:kS,linedashed_frag:GS,meshbasic_vert:VS,meshbasic_frag:HS,meshlambert_vert:WS,meshlambert_frag:XS,meshmatcap_vert:qS,meshmatcap_frag:YS,meshnormal_vert:KS,meshnormal_frag:ZS,meshphong_vert:JS,meshphong_frag:$S,meshphysical_vert:jS,meshphysical_frag:QS,meshtoon_vert:eM,meshtoon_frag:tM,points_vert:nM,points_frag:iM,shadow_vert:sM,shadow_frag:rM,sprite_vert:oM,sprite_frag:aM},vl=class extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Oa(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new bi(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:Nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jn,blending:Is});r.uniforms.tEquirect.value=t;let o=new At(i,r),a=t.minFilter;return t.minFilter===En&&(t.minFilter=Jt),new Oo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Yu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Oo(1,10,null),this._boxMesh=new At(new bi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ps||e.mapping===rr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ig(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ig(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ku(s,e,t){return new vl(s,{minFilter:En,generateMipmaps:e,type:fi,colorSpace:Zn,depthBuffer:t})}function Xo(s,e,t){return new si({name:s,uniforms:e,vertexShader:It.cube_vert,fragmentShader:t,side:jn,blending:Is,depthTest:!1,depthWrite:!1})}function Cg(s){return Xo(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ig(s){return Xo(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var lM=256,Pg=256,cM=512,ad=class{constructor(e){this._cubeMapGenerator=new Yu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(ml(6/r),16),lM),a=Math.min(2*o,Pg),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ku(o,!1,!1),n.texture.minFilter=Jt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=uM());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Ps||e.mapping===rr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ml(i),Pg),cM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ku(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function uM(){return Xo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var He={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},as={basic:{uniforms:Wn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:It.meshbasic_vert,fragmentShader:It.meshbasic_frag},lambert:{uniforms:Wn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:It.meshlambert_vert,fragmentShader:It.meshlambert_frag},phong:{uniforms:Wn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:It.meshphong_vert,fragmentShader:It.meshphong_frag},standard:{uniforms:Wn([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag},toon:{uniforms:Wn([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new Ie(0)}}]),vertexShader:It.meshtoon_vert,fragmentShader:It.meshtoon_frag},matcap:{uniforms:Wn([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:It.meshmatcap_vert,fragmentShader:It.meshmatcap_frag},points:{uniforms:Wn([He.points,He.fog]),vertexShader:It.points_vert,fragmentShader:It.points_frag},dashed:{uniforms:Wn([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:It.linedashed_vert,fragmentShader:It.linedashed_frag},depth:{uniforms:Wn([He.common,He.displacementmap]),vertexShader:It.depth_vert,fragmentShader:It.depth_frag},normal:{uniforms:Wn([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:It.meshnormal_vert,fragmentShader:It.meshnormal_frag},sprite:{uniforms:Wn([He.sprite,He.fog]),vertexShader:It.sprite_vert,fragmentShader:It.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:It.background_vert,fragmentShader:It.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:It.backgroundCube_vert,fragmentShader:It.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:It.cube_vert,fragmentShader:It.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:It.equirect_vert,fragmentShader:It.equirect_frag},distance:{uniforms:Wn([He.common,He.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:It.distance_vert,fragmentShader:It.distance_frag},shadow:{uniforms:Wn([He.lights,He.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:It.shadow_vert,fragmentShader:It.shadow_frag}};as.physical={uniforms:Wn([as.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag};var Xu={r:0,b:0,g:0},hM=new et,$g=new _t;$g.set(-1,0,0,0,1,0,0,0,1);function fM(s,e,t,n,i,r){let o=new Ie(0),a=i===!0?0:1,l,c,u=null,h=0,f=null,p=new WeakMap,m=null;function y(P){let w=P.isScene===!0?P.background:null;if(w&&w.isTexture){let x=w.mapping;(x===Ps||x===rr||x===rl||x===ol)&&P.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(P):w=e.get(w)}return w}function g(P){let w=P.background,x=p.get(P);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(P,x));let E=P.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==E){let k=w.image;if(!(k&&(w.isCubeTexture===!0?k.length===6&&k.includes(void 0)===!1:k.height>0)))return null;m===null&&(m=new ad(s)),x.renderTarget=m.fromTexture(w,E,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=E}return x.renderTarget.texture}function v(P){let w=!1,x=y(P);x===null?I(o,a):x&&x.isColor&&(I(x,1),w=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function A(P,w){let x=y(w);x&&x.isCubeTexture?(c===void 0&&(c=new At(new bi(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:Nr(as.backgroundCube.uniforms),vertexShader:as.backgroundCube.vertexShader,fragmentShader:as.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,k,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hM.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($g),c.material.toneMapped=Nt.getTransfer(x.colorSpace)!==Zt,(u!==x||h!==x.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,f=s.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new At(new Jn(2,2),new si({name:"BackgroundMaterial",uniforms:Nr(as.background.uniforms),vertexShader:as.background.vertexShader,fragmentShader:as.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Nt.getTransfer(x.colorSpace)!==Zt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,f=s.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function I(P,w){P.getRGB(Xu,td(s)),t.buffers.color.setClear(Xu.r,Xu.g,Xu.b,w,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(P,w=1){o.set(P),a=w,I(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(P){a=P,I(o,a)},render:v,addToRenderList:A,dispose:T}}function dM(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(X,Z,q,K,Y){let ae=!1,H=h(X,K,q,Z);r!==H&&(r=H,c(r.object)),ae=p(X,K,q,Y),ae&&m(X,K,q,Y),Y!==null&&e.update(Y,s.ELEMENT_ARRAY_BUFFER),(ae||o)&&(o=!1,T(X,Z,q,K),Y!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return s.createVertexArray()}function c(X){return s.bindVertexArray(X)}function u(X){return s.deleteVertexArray(X)}function h(X,Z,q,K){let Y=K.wireframe===!0,ae=n[Z.id];ae===void 0&&(ae={},n[Z.id]=ae);let H=X.isInstancedMesh===!0?X.id:0,U=ae[H];U===void 0&&(U={},ae[H]=U);let O=U[q.id];O===void 0&&(O={},U[q.id]=O);let z=O[Y];return z===void 0&&(z=f(l()),O[Y]=z),z}function f(X){let Z=[],q=[],K=[];for(let Y=0;Y<t;Y++)Z[Y]=0,q[Y]=0,K[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:q,attributeDivisors:K,object:X,attributes:{},index:null}}function p(X,Z,q,K){let Y=r.attributes,ae=Z.attributes,H=0,U=q.getAttributes();for(let O in U)if(U[O].location>=0){let ce=Y[O],ye=ae[O];if(ye===void 0&&(O==="instanceMatrix"&&X.instanceMatrix&&(ye=X.instanceMatrix),O==="instanceColor"&&X.instanceColor&&(ye=X.instanceColor)),ce===void 0||ce.attribute!==ye||ye&&ce.data!==ye.data)return!0;H++}return r.attributesNum!==H||r.index!==K}function m(X,Z,q,K){let Y={},ae=Z.attributes,H=0,U=q.getAttributes();for(let O in U)if(U[O].location>=0){let ce=ae[O];ce===void 0&&(O==="instanceMatrix"&&X.instanceMatrix&&(ce=X.instanceMatrix),O==="instanceColor"&&X.instanceColor&&(ce=X.instanceColor));let ye={};ye.attribute=ce,ce&&ce.data&&(ye.data=ce.data),Y[O]=ye,H++}r.attributes=Y,r.attributesNum=H,r.index=K}function y(){let X=r.newAttributes;for(let Z=0,q=X.length;Z<q;Z++)X[Z]=0}function g(X){v(X,0)}function v(X,Z){let q=r.newAttributes,K=r.enabledAttributes,Y=r.attributeDivisors;q[X]=1,K[X]===0&&(s.enableVertexAttribArray(X),K[X]=1),Y[X]!==Z&&(s.vertexAttribDivisor(X,Z),Y[X]=Z)}function A(){let X=r.newAttributes,Z=r.enabledAttributes;for(let q=0,K=Z.length;q<K;q++)Z[q]!==X[q]&&(s.disableVertexAttribArray(q),Z[q]=0)}function I(X,Z,q,K,Y,ae,H){H===!0?s.vertexAttribIPointer(X,Z,q,Y,ae):s.vertexAttribPointer(X,Z,q,K,Y,ae)}function T(X,Z,q,K){y();let Y=K.attributes,ae=q.getAttributes(),H=Z.defaultAttributeValues;for(let U in ae){let O=ae[U];if(O.location>=0){let z=Y[U];if(z===void 0&&(U==="instanceMatrix"&&X.instanceMatrix&&(z=X.instanceMatrix),U==="instanceColor"&&X.instanceColor&&(z=X.instanceColor)),z!==void 0){let ce=z.normalized,ye=z.itemSize,ve=e.get(z);if(ve===void 0)continue;let W=ve.buffer,ne=ve.type,be=ve.bytesPerElement,fe=ne===s.INT||ne===s.UNSIGNED_INT||z.gpuType===ru;if(z.isInterleavedBufferAttribute){let ge=z.data,Ne=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,rt=z.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Xe=0;Xe<O.locationSize;Xe++)v(O.location+Xe,ge.meshPerAttribute);X.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Xe=0;Xe<O.locationSize;Xe++)g(O.location+Xe);s.bindBuffer(s.ARRAY_BUFFER,W);for(let Xe=0;Xe<O.locationSize;Xe++)I(O.location+Xe,ye/O.locationSize,ne,ce,Ne*be,(rt+ye/O.locationSize*Xe)*be,fe)}else{if(z.isInstancedBufferAttribute){for(let ge=0;ge<O.locationSize;ge++)v(O.location+ge,z.meshPerAttribute);X.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ge=0;ge<O.locationSize;ge++)g(O.location+ge);s.bindBuffer(s.ARRAY_BUFFER,W);for(let ge=0;ge<O.locationSize;ge++)I(O.location+ge,ye/O.locationSize,ne,ce,ye*be,ye/O.locationSize*ge*be,fe)}}else if(H!==void 0){let ce=H[U];if(ce!==void 0)switch(ce.length){case 2:s.vertexAttrib2fv(O.location,ce);break;case 3:s.vertexAttrib3fv(O.location,ce);break;case 4:s.vertexAttrib4fv(O.location,ce);break;default:s.vertexAttrib1fv(O.location,ce)}}}}A()}function P(){k();for(let X in n){let Z=n[X];for(let q in Z){let K=Z[q];for(let Y in K){let ae=K[Y];for(let H in ae)u(ae[H].object),delete ae[H];delete K[Y]}}delete n[X]}}function w(X){if(n[X.id]===void 0)return;let Z=n[X.id];for(let q in Z){let K=Z[q];for(let Y in K){let ae=K[Y];for(let H in ae)u(ae[H].object),delete ae[H];delete K[Y]}}delete n[X.id]}function x(X){for(let Z in n){let q=n[Z];for(let K in q){let Y=q[K];if(Y[X.id]===void 0)continue;let ae=Y[X.id];for(let H in ae)u(ae[H].object),delete ae[H];delete Y[X.id]}}}function E(X){for(let Z in n){let q=n[Z],K=X.isInstancedMesh===!0?X.id:0,Y=q[K];if(Y!==void 0){for(let ae in Y){let H=Y[ae];for(let U in H)u(H[U].object),delete H[U];delete Y[ae]}delete q[K],Object.keys(q).length===0&&delete n[Z]}}}function k(){B(),o=!0,r!==i&&(r=i,c(r.object))}function B(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:k,resetDefaultState:B,dispose:P,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:A}}function pM(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];t.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function mM(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==Ti&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let E=x===fi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==oi&&x!==Qn&&!E&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(st("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&st("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&st("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),A=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),I=s.getParameter(s.MAX_VARYING_VECTORS),T=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:A,maxVaryings:I,maxFragmentUniforms:T,maxSamples:P,samples:w}}function gM(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Fi,a=new _t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||i;return i=f,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let m=h.clippingPlanes,y=h.clipIntersection,g=h.clipShadows,v=s.get(h);if(!i||m===null||m.length===0||r&&!g)r?u(null):c();else{let A=r?0:n,I=A*4,T=v.clippingState||null;l.value=T,T=u(m,f,I,p);for(let P=0;P!==I;++P)T[P]=t[P];v.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,p,m){let y=h!==null?h.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let v=p+y*4,A=f.matrixWorldInverse;a.getNormalMatrix(A),(g===null||g.length<v)&&(g=new Float32Array(v));for(let I=0,T=p;I!==y;++I,T+=4)o.copy(h[I]).applyMatrix4(A,a),o.normal.toArray(g,T),g[T+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var Lg=256,xM=3,vM=20,jg=256,Qg=16,_M=3,yM=new N,SM=new Ie,Zu=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Yu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=yM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(SM));let g=new Oo(n,i,u);return g.position.copy(a),g.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=m,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Lg,ml(e))}_fromTexture(e,t){e.mapping===Ps||e.mapping===rr?this._setSize(e.image.length===0?Lg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ku(e,!1,!1),n=Math.log2(e)-xM;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ku(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=MM(),this._integrationMaterial=bM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Qg);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-_M)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(jg*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=wM());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function MM(){return Xo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jg}u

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
	`)}function bM(){return Xo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qg}},`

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
	`)}function wM(){return Xo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vM}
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
	`)}function TM(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===rl||p===ol)if(e.has(f)){let m=e.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let y=new vl(m.height);return y.fromEquirectangularTexture(s,f),e.set(f,y),f.addEventListener("dispose",c),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,m=p===rl||p===ol,y=p===Ps||p===rr;if(m||y){let g=t.get(f),v=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==v)return n===null&&(n=new Zu(s)),g=m?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let A=f.image;return m&&A&&A.height>0||y&&A&&l(A)?(n===null&&(n=new Zu(s)),g=m?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function a(f,p){return p===rl?f.mapping=Ps:p===ol&&(f.mapping=rr),f}function l(f){let p=0,m=6;for(let y=0;y<m;y++)f[y]!==void 0&&p++;return p===m}function c(f){let p=f.target;p.removeEventListener("dispose",c);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function AM(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Mi("WebGLRenderer: "+n+" extension not supported."),i}}}function EM(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(m=>delete i[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete i[m.id],o.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return i[y.id]!==void 0||(y.addEventListener("dispose",a),i[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(m){let y=m.attributes;for(let g in y)e.update(y[g],s.ARRAY_BUFFER)}function h(m){let y=m.index,g=m.attributes.position,v=0;if(g===void 0)return;let A=y!==null?y.count:g.count-1,I=g.count>=65535?To:wo,T=new I(Math.ceil(A/3)*6,1),P=T.array;if(y!==null){let x=y.array;v=y.version;for(let E=0,k=0;E<A;E+=3){let B=x[E+0],X=x[E+1],Z=x[E+2];P[k++]=B,P[k++]=X,P[k++]=X,P[k++]=Z,P[k++]=Z,P[k++]=B}}else{v=g.version;for(let x=0,E=0;x<A;x+=3){let k=x+0,B=x+1,X=x+2;P[E++]=k,P[E++]=B,P[E++]=B,P[E++]=X,P[E++]=X,P[E++]=k}}T.version=v;let w=r.get(m);w&&e.remove(w),r.set(m,T)}function f(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&h(m)}else h(m);return r.get(m)}function p(){for(let m in i){let y=i[m].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function RM(s,e,t){let n;function i(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){s.drawElements(n,f,r,h*o),t.update(f,n,1)}function c(h,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,h*o,p),t.update(f,n,p))}function u(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,p);let y=0;for(let g=0;g<p;g++)y+=f[g];t.update(y,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function CM(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:ht("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function IM(s,e,t){let n=new WeakMap,i=new mt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let k=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",k)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],I=0;p===!0&&(I=1),m===!0&&(I=2),y===!0&&(I=3);let T=a.attributes.position.count*I,P=1;T>e.maxTextureSize&&(P=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let w=new Float32Array(T*P*4*h),x=new Ia(w,T,P,h);x.type=Qn,x.needsUpdate=!0;let E=I*4;for(let B=0;B<h;B++){let X=g[B],Z=v[B],q=A[B],K=T*P*4*B;for(let Y=0;Y<X.count;Y++){let ae=Y*E;p===!0&&(i.fromBufferAttribute(X,Y),w[K+ae+0]=i.x,w[K+ae+1]=i.y,w[K+ae+2]=i.z,w[K+ae+3]=0),m===!0&&(i.fromBufferAttribute(Z,Y),w[K+ae+4]=i.x,w[K+ae+5]=i.y,w[K+ae+6]=i.z,w[K+ae+7]=0),y===!0&&(i.fromBufferAttribute(q,Y),w[K+ae+8]=i.x,w[K+ae+9]=i.y,w[K+ae+10]=i.z,w[K+ae+11]=q.itemSize===4?i.w:1)}}f={count:h,texture:x,size:new Te(T,P)},n.set(a,f),a.addEventListener("dispose",k)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function PM(s,e,t,n,i){let r=new WeakMap;function o(c){let u=i.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var LM={[Pf]:"LINEAR_TONE_MAPPING",[Lf]:"REINHARD_TONE_MAPPING",[Nf]:"CINEON_TONE_MAPPING",[Df]:"ACES_FILMIC_TONE_MAPPING",[Ff]:"AGX_TONE_MAPPING",[Of]:"NEUTRAL_TONE_MAPPING",[Uf]:"CUSTOM_TONE_MAPPING"};function NM(s,e,t,n,i,r){let o=new An(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Dn;u.setAttribute("position",new Sn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Sn([0,2,0,0,2,0],2));let h=new qc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new At(u,h),p=new wi(-1,1,1,-1,0,1),m=null,y=null,g=!1,v,A=null,I=[],T=!1,P=performance.now();this.setSize=function(w,x){o.setSize(w,x),a!==null&&a.setSize(w,x),l!==null&&l.setSize(w,x);for(let E=0;E<I.length;E++){let k=I[E];k.setSize&&k.setSize(w,x)}},this.setEffects=function(w){I=w,T=I.length>0&&I[0].isRenderPass===!0;let x=o.width,E=o.height;I.length>0&&a===null&&(a=new An(x,E,{type:fi,depthBuffer:!1,stencilBuffer:!1}),l=new An(x,E,{type:fi,depthBuffer:!1,stencilBuffer:!1}));let k=i===!0&&I.some(B=>B.needsDepthTexture===!0);k!==(o.depthTexture!==null)&&(k===!0&&c===null&&(c=new ws(x,E),r===!0&&(c.format=rs,c.type=Lr)),o.dispose(),o.depthTexture=k?c:null,o.resolveDepthBuffer=k,o.storeMultisampledDepthBuffer=k);for(let B=0;B<I.length;B++){let X=I[B];X.setSize&&X.setSize(x,E),k&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(c)}},this.begin=function(w,x){if(g||w.toneMapping===ss&&I.length===0)return!1;if(A=x,x!==null){let E=x.width,k=x.height;(o.width!==E||o.height!==k)&&this.setSize(E,k)}return T===!1&&w.setRenderTarget(o),v=w.toneMapping,w.toneMapping=ss,!0},this.hasRenderPass=function(){return T},this.end=function(w){w.toneMapping=v,g=!0;let x=performance.now(),E=(x-P)/1e3;P=x;let k=o,B=a;for(let X=0;X<I.length;X++){let Z=I[X];Z.enabled!==!1&&(Z.render(w,B,k,E),Z.needsSwap!==!1&&(k=B,B=B===a?l:a))}if(m!==w.outputColorSpace||y!==w.toneMapping){m=w.outputColorSpace,y=w.toneMapping,h.defines={},Nt.getTransfer(m)===Zt&&(h.defines.SRGB_TRANSFER="");let X=LM[y];X&&(h.defines[X]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=k.texture,w.setRenderTarget(A),w.render(f,p),A=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var e0=new on,t0=new ws(1,1),n0=new Ba(1),i0=new Ia,s0=new Fc,r0=new Oa,Ng=[],Dg=[],Ug=new Float32Array(16),Fg=new Float32Array(9),Og=new Float32Array(4);function qo(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Ng[i];if(r===void 0&&(r=new Float32Array(i),Ng[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Fn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function On(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function $u(s,e){let t=Dg[e];t===void 0&&(t=new Int32Array(e),Dg[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function DM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function UM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;s.uniform2fv(this.addr,e),On(t,e)}}function FM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Fn(t,e))return;s.uniform3fv(this.addr,e),On(t,e)}}function OM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;s.uniform4fv(this.addr,e),On(t,e)}}function BM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Fn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),On(t,e)}else{if(Fn(t,n))return;Og.set(n),s.uniformMatrix2fv(this.addr,!1,Og),On(t,n)}}function zM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Fn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),On(t,e)}else{if(Fn(t,n))return;Fg.set(n),s.uniformMatrix3fv(this.addr,!1,Fg),On(t,n)}}function kM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Fn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),On(t,e)}else{if(Fn(t,n))return;Ug.set(n),s.uniformMatrix4fv(this.addr,!1,Ug),On(t,n)}}function GM(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function VM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;s.uniform2iv(this.addr,e),On(t,e)}}function HM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fn(t,e))return;s.uniform3iv(this.addr,e),On(t,e)}}function WM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;s.uniform4iv(this.addr,e),On(t,e)}}function XM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function qM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;s.uniform2uiv(this.addr,e),On(t,e)}}function YM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fn(t,e))return;s.uniform3uiv(this.addr,e),On(t,e)}}function KM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;s.uniform4uiv(this.addr,e),On(t,e)}}function ju(s){return s.version===0&&(s.compareFunction=Kf,s.needsUpdate=!0),s}function ZM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=ju(t0):r=e0,t.setTexture2D(e||r,i)}function JM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||s0,i)}function $M(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=ju(n0):r=r0,t.setTextureCube(e||r,i)}function jM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||i0,i)}function QM(s){switch(s){case 5126:return DM;case 35664:return UM;case 35665:return FM;case 35666:return OM;case 35674:return BM;case 35675:return zM;case 35676:return kM;case 5124:case 35670:return GM;case 35667:case 35671:return VM;case 35668:case 35672:return HM;case 35669:case 35673:return WM;case 5125:return XM;case 36294:return qM;case 36295:return YM;case 36296:return KM;case 35678:case 36198:case 36298:case 36306:case 35682:return ZM;case 35679:case 36299:case 36307:return JM;case 35680:case 36300:case 36308:case 36293:return $M;case 36289:case 36303:case 36311:case 36292:return jM}}function eb(s,e){s.uniform1fv(this.addr,e)}function tb(s,e){let t=qo(e,this.size,2);s.uniform2fv(this.addr,t)}function nb(s,e){let t=qo(e,this.size,3);s.uniform3fv(this.addr,t)}function ib(s,e){let t=qo(e,this.size,4);s.uniform4fv(this.addr,t)}function sb(s,e){let t=qo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function rb(s,e){let t=qo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function ob(s,e){let t=qo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function ab(s,e){s.uniform1iv(this.addr,e)}function lb(s,e){s.uniform2iv(this.addr,e)}function cb(s,e){s.uniform3iv(this.addr,e)}function ub(s,e){s.uniform4iv(this.addr,e)}function hb(s,e){s.uniform1uiv(this.addr,e)}function fb(s,e){s.uniform2uiv(this.addr,e)}function db(s,e){s.uniform3uiv(this.addr,e)}function pb(s,e){s.uniform4uiv(this.addr,e)}function mb(s,e,t){let n=this.cache,i=e.length,r=$u(t,i);Fn(n,r)||(s.uniform1iv(this.addr,r),On(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=ju(t0):o=e0;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function gb(s,e,t){let n=this.cache,i=e.length,r=$u(t,i);Fn(n,r)||(s.uniform1iv(this.addr,r),On(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||s0,r[o])}function xb(s,e,t){let n=this.cache,i=e.length,r=$u(t,i);Fn(n,r)||(s.uniform1iv(this.addr,r),On(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=ju(n0):o=r0;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function vb(s,e,t){let n=this.cache,i=e.length,r=$u(t,i);Fn(n,r)||(s.uniform1iv(this.addr,r),On(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||i0,r[o])}function _b(s){switch(s){case 5126:return eb;case 35664:return tb;case 35665:return nb;case 35666:return ib;case 35674:return sb;case 35675:return rb;case 35676:return ob;case 5124:case 35670:return ab;case 35667:case 35671:return lb;case 35668:case 35672:return cb;case 35669:case 35673:return ub;case 5125:return hb;case 36294:return fb;case 36295:return db;case 36296:return pb;case 35678:case 36198:case 36298:case 36306:case 35682:return mb;case 35679:case 36299:case 36307:return gb;case 35680:case 36300:case 36308:case 36293:return xb;case 36289:case 36303:case 36311:case 36292:return vb}}var ld=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=QM(t.type)}},cd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_b(t.type)}},ud=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},rd=/(\w+)(\])?(\[|\.)?/g;function Bg(s,e){s.seq.push(e),s.map[e.id]=e}function yb(s,e,t){let n=s.name,i=n.length;for(rd.lastIndex=0;;){let r=rd.exec(n),o=rd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Bg(t,c===void 0?new ld(a,s,e):new cd(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new ud(a),Bg(t,h)),t=h}}}var Wo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);yb(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function zg(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Sb=37297,Mb=0;function bb(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var kg=new _t;function wb(s){Nt._getMatrix(kg,Nt.workingColorSpace,s);let e=`mat3( ${kg.elements.map(t=>t.toFixed(4))} )`;switch(Nt.getTransfer(s)){case Ra:return[e,"LinearTransferOETF"];case Zt:return[e,"sRGBTransferOETF"];default:return st("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Gg(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+bb(s.getShaderSource(e),a)}else return r}function Tb(s,e){let t=wb(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ab={[Pf]:"Linear",[Lf]:"Reinhard",[Nf]:"Cineon",[Df]:"ACESFilmic",[Ff]:"AgX",[Of]:"Neutral",[Uf]:"Custom"};function Eb(s,e){let t=Ab[e];return t===void 0?(st("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qu=new N;function Rb(){Nt.getLuminanceCoefficients(qu);let s=qu.x.toFixed(4),e=qu.y.toFixed(4),t=qu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xl).join(`
`)}function Ib(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Pb(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function xl(s){return s!==""}function Vg(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Hg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Lb=/^[ \t]*#include +<([\w\d./]+)>/gm;function hd(s){return s.replace(Lb,Nb)}function Nb(s,e){let t=It[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hd(t)}var Db=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wg(s){return s.replace(Db,Ub)}function Ub(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Xg(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var Fb={[sl]:"SHADOWMAP_TYPE_PCF",[Bo]:"SHADOWMAP_TYPE_VSM"};function Ob(s){return Fb[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Bb={[rr]:"ENVMAP_MODE_REFRACTION"};function zb(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Bb[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var kb={[If]:"ENVMAP_BLENDING_MULTIPLY",[rg]:"ENVMAP_BLENDING_MIX",[og]:"ENVMAP_BLENDING_ADD"};function Gb(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":kb[s.combine]||"ENVMAP_BLENDING_NONE"}function Vb(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Ob(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=zb(t),h=Gb(t),f=Cb(t),p=Ib(r),m=i.createProgram(),y,g,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(xl).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(xl).join(`
`),g.length>0&&(g+=`
`)):(y=[Xg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xl).join(`
`),g=[Xg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ss?"#define TONE_MAPPING":"",t.toneMapping!==ss?It.tonemapping_pars_fragment:"",t.toneMapping!==ss?Eb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",It.colorspace_pars_fragment,Tb("linearToOutputTexel",t.outputColorSpace),Rb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xl).join(`
`)),o=hd(o),o=Vg(o,t),o=Hg(o,t),a=hd(a),a=Vg(a,t),a=Hg(a,t),o=Wg(o),a=Wg(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===Jf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let A=v+y+o,I=v+g+a,T=zg(i,i.VERTEX_SHADER,A),P=zg(i,i.FRAGMENT_SHADER,I);i.attachShader(m,T),i.attachShader(m,P),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function w(B){if(s.debug.checkShaderErrors){let X=i.getProgramInfoLog(m)||"",Z=i.getShaderInfoLog(T)||"",q=i.getShaderInfoLog(P)||"",K=X.trim(),Y=Z.trim(),ae=q.trim(),H=!0,U=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,T,P);else{let O=Gg(i,T,"vertex"),z=Gg(i,P,"fragment");ht("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+K+`
`+O+`
`+z)}else K!==""?st("WebGLProgram: Program Info Log:",K):(Y===""||ae==="")&&(U=!1);U&&(B.diagnostics={runnable:H,programLog:K,vertexShader:{log:Y,prefix:y},fragmentShader:{log:ae,prefix:g}})}i.deleteShader(T),i.deleteShader(P),x=new Wo(i,m),E=Pb(i,m)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=i.getProgramParameter(m,Sb)),k},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Mb++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=P,this}var Hb=0,fd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dd(e),t.set(e,n)),n}},dd=class{constructor(e){this.id=Hb++,this.code=e,this.usedTimes=0}};function Wb(s){return s===or||s===fl||s===dl}function Xb(s,e,t,n,i,r){let o=new Mo,a=new fd,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,E,k,B,X,Z){let q=B.fog,K=X.geometry,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?B.environment:null,ae=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=e.get(x.envMap||Y,ae),U=f[x.type],O=n.precision;x.precision!==null&&(O=n.getMaxPrecision(x.precision),O!==x.precision&&st("WebGLProgram.getParameters:",x.precision,"not supported, using",O,"instead."));let z=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ce=z!==void 0?z.length:0,ye=0;K.morphAttributes.position!==void 0&&(ye=1),K.morphAttributes.normal!==void 0&&(ye=2),K.morphAttributes.color!==void 0&&(ye=3);let ve,W,ne,be;if(U){let Be=as[U];ve=Be.vertexShader,W=Be.fragmentShader}else{ve=x.vertexShader,W=x.fragmentShader;let Be=a.getVertexShaderStage(x),yt=a.getFragmentShaderStage(x);a.update(x,Be,yt),ne=Be.id,be=yt.id}let fe=s.getRenderTarget(),ge=s.state.buffers.depth.getReversed(),Ne=X.isInstancedMesh===!0,rt=X.isBatchedMesh===!0,Xe=!!x.map,ze=!!x.matcap,qe=!!H,Q=qe&&H.isPMREMTexture===!0,pe=!!x.aoMap,he=!!x.lightMap,we=!!x.bumpMap&&x.wireframe===!1,xe=!!x.normalMap,Ge=!!x.displacementMap,Ve=!!x.emissiveMap,lt=!!x.metalnessMap,Tt=!!x.roughnessMap,Mt=x.anisotropy>0,V=x.clearcoat>0,vn=x.diffuseRoughness>0,Rt=x.dispersion>0,jt=x.retroreflectivity>0,Ae=x.iridescence>0,Yt=x.sheen>0,Ke=x.transmission>0,dt=Mt&&!!x.anisotropyMap,L=V&&!!x.clearcoatMap,b=V&&!!x.clearcoatNormalMap,j=V&&!!x.clearcoatRoughnessMap,re=vn&&!!x.diffuseRoughnessMap,me=Ae&&!!x.iridescenceMap,Le=Ae&&!!x.iridescenceThicknessMap,Se=Yt&&!!x.sheenColorMap,se=Yt&&!!x.sheenRoughnessMap,de=!!x.specularMap,Pe=!!x.specularColorMap,Ye=!!x.specularIntensityMap,F=Ke&&!!x.transmissionMap,le=Ke&&!!x.thicknessMap,_e=!!x.gradientMap,Ee=!!x.alphaMap,Ue=x.alphaTest>0,ke=!!x.alphaHash,ct=!!x.extensions,Me=ss;x.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Me=s.toneMapping);let xt=Q?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Qe={shaderID:U,shaderType:x.type,shaderName:x.name,vertexShader:ve,fragmentShader:W,defines:x.defines,customVertexShaderID:ne,customFragmentShaderID:be,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:O,batching:rt,batchingColor:rt&&X._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&X.instanceColor!==null,instancingMorph:Ne&&X.morphTexture!==null,outputColorSpace:fe===null?s.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Nt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Xe,matcap:ze,envMap:qe,envMapMode:qe&&H.mapping,envMapPMREM:Q,envMapMaxLod:Q?xt.length-1:null,envMapSize:Q?xt[0].width:null,aoMap:pe,lightMap:he,bumpMap:we,normalMap:xe,displacementMap:Ge,emissiveMap:Ve,normalMapObjectSpace:xe&&x.normalMapType===ug,normalMapTangentSpace:xe&&x.normalMapType===Vu,packedNormalMap:xe&&x.normalMapType===Vu&&Wb(x.normalMap.format),metalnessMap:lt,roughnessMap:Tt,anisotropy:Mt,anisotropyMap:dt,clearcoat:V,clearcoatMap:L,clearcoatNormalMap:b,clearcoatRoughnessMap:j,diffuseRoughness:vn,diffuseRoughnessMap:re,dispersion:Rt,retroreflection:jt,iridescence:Ae,iridescenceMap:me,iridescenceThicknessMap:Le,sheen:Yt,sheenColorMap:Se,sheenRoughnessMap:se,specularMap:de,specularColorMap:Pe,specularIntensityMap:Ye,transmission:Ke,transmissionMap:F,thicknessMap:le,gradientMap:_e,opaque:x.transparent===!1&&x.blending===zo&&x.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Ue,alphaHash:ke,combine:x.combine,mapUv:Xe&&p(x.map.channel),aoMapUv:pe&&p(x.aoMap.channel),lightMapUv:he&&p(x.lightMap.channel),bumpMapUv:we&&p(x.bumpMap.channel),normalMapUv:xe&&p(x.normalMap.channel),displacementMapUv:Ge&&p(x.displacementMap.channel),emissiveMapUv:Ve&&p(x.emissiveMap.channel),metalnessMapUv:lt&&p(x.metalnessMap.channel),roughnessMapUv:Tt&&p(x.roughnessMap.channel),anisotropyMapUv:dt&&p(x.anisotropyMap.channel),clearcoatMapUv:L&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:me&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:se&&p(x.sheenRoughnessMap.channel),specularMapUv:de&&p(x.specularMap.channel),specularColorMapUv:Pe&&p(x.specularColorMap.channel),specularIntensityMapUv:Ye&&p(x.specularIntensityMap.channel),transmissionMapUv:F&&p(x.transmissionMap.channel),thicknessMapUv:le&&p(x.thicknessMap.channel),alphaMapUv:Ee&&p(x.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(xe||Mt),vertexNormals:!!K.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!K.attributes.uv&&(Xe||Ee),fog:!!q,useFog:x.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||K.attributes.normal===void 0&&xe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ge,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:K.attributes.position!==void 0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:ye,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:Z.filter(Be=>Be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&k.length>0,shadowMapType:s.shadowMap.type,toneMapping:Me,decodeVideoTexture:Xe&&x.map.isVideoTexture===!0&&Nt.getTransfer(x.map.colorSpace)===Zt,decodeVideoTextureEmissive:Ve&&x.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(x.emissiveMap.colorSpace)===Zt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===gn,flipSided:x.side===jn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ct&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&x.extensions.multiDraw===!0||rt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Qe.vertexUv1s=l.has(1),Qe.vertexUv2s=l.has(2),Qe.vertexUv3s=l.has(3),l.clear(),Qe}function y(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let k in x.defines)E.push(k),E.push(x.defines[k]);return x.isRawShaderMaterial===!1&&(g(E,x),v(E,x)),E.push(x.customProgramCacheKey),E.join()}function g(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function v(x,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function A(x){let E=f[x.type],k;if(E){let B=as[E];k=Ag.clone(B.uniforms)}else k=x.uniforms;return k}function I(x,E){let k=u.get(E);return k!==void 0?++k.usedTimes:(k=new Vb(s,E,x,i),c.push(k),u.set(E,k)),k}function T(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function P(x){a.remove(x)}function w(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:A,acquireProgram:I,releaseProgram:T,releaseShaderCache:P,programs:c,dispose:w}}function qb(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Yb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function qg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Yg(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,m,y,g,v){let A=s[e];return A===void 0?(A={id:f.id,object:f,geometry:p,material:m,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:g,group:v},s[e]=A):(A.id=f.id,A.object=f,A.geometry=p,A.material=m,A.materialVariant=o(f),A.groupOrder=y,A.renderOrder=f.renderOrder,A.z=g,A.group=v),e++,A}function l(f,p,m,y,g,v,A){A.reversedDepth===!0&&(g=-g);let I=a(f,p,m,y,g,v);m.transmission>0?n.push(I):m.transparent===!0?i.push(I):t.push(I)}function c(f,p,m,y,g,v){let A=a(f,p,m,y,g,v);m.transmission>0?n.unshift(A):m.transparent===!0?i.unshift(A):t.unshift(A)}function u(f,p){t.length>1&&t.sort(f||Yb),n.length>1&&n.sort(p||qg),i.length>1&&i.sort(p||qg)}function h(){for(let f=e,p=s.length;f<p;f++){let m=s[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:h,sort:u}}function Kb(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Yg,s.set(n,[o])):i>=r.length?(o=new Yg,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Zb(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Ie};break;case"SpotLight":t={position:new N,direction:new N,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new N,halfWidth:new N,halfHeight:new N};break}return s[e.id]=t,t}}}function Jb(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var $b=0;function jb(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Qb(s){let e=new Zb,t=Jb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new N,r=new et,o=new et;function a(c){let u=0,h=0,f=0,p=0,m=0,y=0,g=0,v=0,A=0,I=0,T=0,P=0,w=0,x=0,E=0,k=0;c.sort(jb);for(let X=0,Z=c.length;X<Z;X++){let q=c[X],K=q.color,Y=q.intensity,ae=q.distance,H=null;if(q.shadow&&q.shadow.map&&(q.shadow.map.texture.format===or?H=q.shadow.map.texture:H=q.shadow.map.depthTexture||q.shadow.map.texture),q.isAmbientLight)u+=K.r*Y,h+=K.g*Y,f+=K.b*Y;else if(q.isSunLight){let U=e.get(q);if(U.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){let O=q.shadow,z=t.get(q);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[m]=z,n.sunShadowMap[m]=H;let ce=O.getViewportCount();for(let ye=0;ye<ce;ye++)n.sunShadowMatrix[y+ye]=O.getMatrix(ye),n.sunShadowCascade[y+ye]=O._cascadeData[ye];y+=ce,m++}n.sun[p]=U,p++}else if(q.isDirectionalLight){let U=e.get(q);if(U.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){let O=q.shadow,z=t.get(q);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,n.directionalShadow[g]=z,n.directionalShadowMap[g]=H,n.directionalShadowMatrix[g]=q.shadow.matrix,P++}n.directional[g]=U,g++}else if(q.isSpotLight){let U=e.get(q);U.position.setFromMatrixPosition(q.matrixWorld),U.color.copy(K).multiplyScalar(Y),U.distance=ae,U.coneCos=Math.cos(q.angle),U.penumbraCos=Math.cos(q.angle*(1-q.penumbra)),U.decay=q.decay,n.spot[A]=U;let O=q.shadow;if(q.map&&(n.spotLightMap[E]=q.map,E++,O.updateMatrices(q),q.castShadow&&k++),n.spotLightMatrix[A]=O.matrix,q.castShadow){let z=t.get(q);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,n.spotShadow[A]=z,n.spotShadowMap[A]=H,x++}A++}else if(q.isRectAreaLight){let U=e.get(q);U.color.copy(K).multiplyScalar(Y),U.halfWidth.set(q.width*.5,0,0),U.halfHeight.set(0,q.height*.5,0),n.rectArea[I]=U,I++}else if(q.isPointLight){let U=e.get(q);if(U.color.copy(q.color).multiplyScalar(q.intensity),U.distance=q.distance,U.decay=q.decay,q.castShadow){let O=q.shadow,z=t.get(q);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,z.shadowCameraNear=O.camera.near,z.shadowCameraFar=O.camera.far,n.pointShadow[v]=z,n.pointShadowMap[v]=H,n.pointShadowMatrix[v]=q.shadow.matrix,w++}n.point[v]=U,v++}else if(q.isHemisphereLight){let U=e.get(q);U.skyColor.copy(q.color).multiplyScalar(Y),U.groundColor.copy(q.groundColor).multiplyScalar(Y),n.hemi[T]=U,T++}}I>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let B=n.hash;(B.sunLength!==p||B.directionalLength!==g||B.pointLength!==v||B.spotLength!==A||B.rectAreaLength!==I||B.hemiLength!==T||B.numSunShadows!==m||B.numDirectionalShadows!==P||B.numPointShadows!==w||B.numSpotShadows!==x||B.numSpotMaps!==E)&&(n.sun.length=p,n.directional.length=g,n.spot.length=A,n.rectArea.length=I,n.point.length=v,n.hemi.length=T,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+E-k,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=k,B.sunLength=p,B.directionalLength=g,B.pointLength=v,B.spotLength=A,B.rectAreaLength=I,B.hemiLength=T,B.numSunShadows=m,B.numDirectionalShadows=P,B.numPointShadows=w,B.numSpotShadows=x,B.numSpotMaps=E,n.version=$b++)}function l(c,u){let h=0,f=0,p=0,m=0,y=0,g=0,v=u.matrixWorldInverse;for(let A=0,I=c.length;A<I;A++){let T=c[A];if(T.isSunLight){let P=n.sun[h];P.direction.setFromMatrixPosition(T.matrixWorld),P.direction.transformDirection(v),h++}else if(T.isDirectionalLight){let P=n.directional[f];P.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),P.direction.sub(i),P.direction.transformDirection(v),f++}else if(T.isSpotLight){let P=n.spot[m];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(v),P.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),P.direction.sub(i),P.direction.transformDirection(v),m++}else if(T.isRectAreaLight){let P=n.rectArea[y];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(v),o.identity(),r.copy(T.matrixWorld),r.premultiply(v),o.extractRotation(r),P.halfWidth.set(T.width*.5,0,0),P.halfHeight.set(0,T.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),y++}else if(T.isPointLight){let P=n.point[p];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(v),p++}else if(T.isHemisphereLight){let P=n.hemi[g];P.direction.setFromMatrixPosition(T.matrixWorld),P.direction.transformDirection(v),g++}}}return{setup:a,setupView:l,state:n}}function Kg(s){let e=new Qb(s),t=[],n=[],i=[];function r(h){u.camera=h,t.length=0,n.length=0,i.length=0}function o(h){h.isLightProbeGrid?i.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),i.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function e1(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Kg(s),e.set(i,[a])):r>=o.length?(a=new Kg(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var t1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n1=`uniform sampler2D shadow_pass;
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
}`,i1=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],s1=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Zg=new et,gl=new N,od=new N;function r1(s,e,t){let n=new nr,i=new Te,r=new Te,o=new mt,a=new Yc,l=new Kc,c={},u=t.maxTextureSize,h={[is]:jn,[jn]:is,[gn]:gn},f=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:t1,fragmentShader:n1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Dn;m.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new At(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sl;let v=this.type;this.render=function(w,x,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Hm&&(st("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sl);let k=s.getRenderTarget(),B=s.getActiveCubeFace(),X=s.getActiveMipmapLevel(),Z=s.state;Z.setBlending(Is),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let q=v!==this.type;q&&x.traverse(function(K){K.material&&(Array.isArray(K.material)?K.material.forEach(Y=>Y.needsUpdate=!0):K.material.needsUpdate=!0)});for(let K=0,Y=w.length;K<Y;K++){let ae=w[K],H=ae.shadow;if(H===void 0){st("WebGLShadowMap:",ae,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let U=H.getFrameExtents();i.multiply(U),r.copy(H.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/U.x),i.x=r.x*U.x,H.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/U.y),i.y=r.y*U.y,H.mapSize.y=r.y));let O=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=O,H.map===null||q===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Bo){if(ae.isPointLight){st("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new An(i.x,i.y,{format:or,type:fi,minFilter:Jt,magFilter:Jt,generateMipmaps:!1}),H.map.texture.name=ae.name+".shadowMap",H.map.depthTexture=new ws(i.x,i.y,Qn),H.map.depthTexture.name=ae.name+".shadowMapDepth",H.map.depthTexture.format=ji,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Qt,H.map.depthTexture.magFilter=Qt}else ae.isPointLight?(H.map=new vl(i.x),H.map.depthTexture=new Ba(i.x,zi)):(H.map=new An(i.x,i.y),H.map.depthTexture=new ws(i.x,i.y,zi)),H.map.depthTexture.name=ae.name+".shadowMap",H.map.depthTexture.format=ji,this.type===sl?(H.map.depthTexture.compareFunction=O?Yf:qf,H.map.depthTexture.minFilter=Jt,H.map.depthTexture.magFilter=Jt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Qt,H.map.depthTexture.magFilter=Qt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==i.x||H.map.height!==i.y)&&H.map.setSize(i.x,i.y);let z=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();ae.isPointLight!==!0&&H.updateMatrices(ae,E);let ce=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:E.layers;for(let ye=0;ye<z;ye++){let ve=H.getCamera(ye);if(ae.isPointLight){let W=H.camera,ne=H.matrix,be=ae.distance||W.far;be!==W.far&&(W.far=be,W.updateProjectionMatrix()),gl.setFromMatrixPosition(ae.matrixWorld),W.position.copy(gl),od.copy(W.position),od.add(i1[ye]),W.up.copy(s1[ye]),W.lookAt(od),W.updateMatrixWorld(),ne.makeTranslation(-gl.x,-gl.y,-gl.z),Zg.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Zg,W.coordinateSystem,W.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,ye),s.clear();else{ye===0&&(s.setRenderTarget(H.map),s.clear());let W=H.getViewport(ye);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),Z.viewport(o)}n=H.getFrustum(ye),T(x,E,ve,ae,ce,this.type)}H.isPointLightShadow!==!0&&this.type===Bo&&A(H,E),H.needsUpdate=!1}v=this.type,g.needsUpdate=!1,s.setRenderTarget(k,B,X)};function A(w,x){let E=e.update(y);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new An(i.x,i.y,{format:or,type:fi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(x,null,E,f,y,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(x,null,E,p,y,null)}function I(w,x,E,k){let B=null,X=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(X!==void 0)B=X;else if(B=E.isPointLight===!0?l:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let Z=B.uuid,q=x.uuid,K=c[Z];K===void 0&&(K={},c[Z]=K);let Y=K[q];Y===void 0&&(Y=B.clone(),K[q]=Y,x.addEventListener("dispose",P)),B=Y}if(B.visible=x.visible,B.wireframe=x.wireframe,k===Bo?B.side=x.shadowSide!==null?x.shadowSide:x.side:B.side=x.shadowSide!==null?x.shadowSide:h[x.side],B.alphaMap=x.alphaMap,B.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,B.map=x.map,B.clipShadows=x.clipShadows,B.clippingPlanes=x.clippingPlanes,B.clipIntersection=x.clipIntersection,B.displacementMap=x.displacementMap,B.displacementScale=x.displacementScale,B.displacementBias=x.displacementBias,B.wireframeLinewidth=x.wireframeLinewidth,B.linewidth=x.linewidth,E.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let Z=s.properties.get(B);Z.light=E}return B}function T(w,x,E,k,B,X){if(w.visible===!1)return;if(w.layers.test(B)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&X===Bo)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let K=e.update(w),Y=w.material;if(Array.isArray(Y)){let ae=K.groups;for(let H=0,U=ae.length;H<U;H++){let O=ae[H],z=Y[O.materialIndex];if(z&&z.visible){let ce=I(w,z,k,X);w.onBeforeShadow(s,w,x,E,K,ce,O),s.renderBufferDirect(E,null,K,ce,w,O),w.onAfterShadow(s,w,x,E,K,ce,O)}}}else if(Y.visible){let ae=I(w,Y,k,X);w.onBeforeShadow(s,w,x,E,K,ae,null),s.renderBufferDirect(E,null,K,ae,w,null),w.onAfterShadow(s,w,x,E,K,ae,null)}}let q=w.children;for(let K=0,Y=q.length;K<Y;K++)T(q[K],x,E,k,B,X)}function P(w){w.target.removeEventListener("dispose",P);for(let E in c){let k=c[E],B=w.target.uuid;B in k&&(k[B].dispose(),delete k[B])}}}function o1(s,e){function t(){let F=!1,le=new mt,_e=null,Ee=new mt(0,0,0,0);return{setMask:function(Ue){_e!==Ue&&!F&&(s.colorMask(Ue,Ue,Ue,Ue),_e=Ue)},setLocked:function(Ue){F=Ue},setClear:function(Ue,ke,ct,Me,xt){xt===!0&&(Ue*=Me,ke*=Me,ct*=Me),le.set(Ue,ke,ct,Me),Ee.equals(le)===!1&&(s.clearColor(Ue,ke,ct,Me),Ee.copy(le))},reset:function(){F=!1,_e=null,Ee.set(-1,0,0,0)}}}function n(){let F=!1,le=!1,_e=null,Ee=null,Ue=null;return{setReversed:function(ke){if(le!==ke){let ct=e.get("EXT_clip_control");ke?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT),le=ke;let Me=Ue;Ue=null,this.setClear(Me)}},getReversed:function(){return le},setTest:function(ke){ke?ge(s.DEPTH_TEST):Ne(s.DEPTH_TEST)},setMask:function(ke){_e!==ke&&!F&&(s.depthMask(ke),_e=ke)},setFunc:function(ke){if(le&&(ke=yg[ke]),Ee!==ke){switch(ke){case Ec:s.depthFunc(s.NEVER);break;case Rc:s.depthFunc(s.ALWAYS);break;case Cc:s.depthFunc(s.LESS);break;case go:s.depthFunc(s.LEQUAL);break;case Ic:s.depthFunc(s.EQUAL);break;case Pc:s.depthFunc(s.GEQUAL);break;case Lc:s.depthFunc(s.GREATER);break;case Nc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ee=ke}},setLocked:function(ke){F=ke},setClear:function(ke){Ue!==ke&&(Ue=ke,le&&(ke=1-ke),s.clearDepth(ke))},reset:function(){F=!1,_e=null,Ee=null,Ue=null,le=!1}}}function i(){let F=!1,le=null,_e=null,Ee=null,Ue=null,ke=null,ct=null,Me=null,xt=null;return{setTest:function(Qe){F||(Qe?ge(s.STENCIL_TEST):Ne(s.STENCIL_TEST))},setMask:function(Qe){le!==Qe&&!F&&(s.stencilMask(Qe),le=Qe)},setFunc:function(Qe,Be,yt){(_e!==Qe||Ee!==Be||Ue!==yt)&&(s.stencilFunc(Qe,Be,yt),_e=Qe,Ee=Be,Ue=yt)},setOp:function(Qe,Be,yt){(ke!==Qe||ct!==Be||Me!==yt)&&(s.stencilOp(Qe,Be,yt),ke=Qe,ct=Be,Me=yt)},setLocked:function(Qe){F=Qe},setClear:function(Qe){xt!==Qe&&(s.clearStencil(Qe),xt=Qe)},reset:function(){F=!1,le=null,_e=null,Ee=null,Ue=null,ke=null,ct=null,Me=null,xt=null}}}let r=new t,o=new n,a=new i,l={},c=new WeakMap,u={},h={},f={},p=new WeakMap,m=[],y=null,g=!1,v=null,A=null,I=null,T=null,P=null,w=null,x=null,E=new Ie(0,0,0),k=0,B=!1,X=null,Z=null,q=null,K=null,Y=null,ae=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,U=0,O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(O)[1]),H=U>=1):O.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),H=U>=2);let z=null,ce={},ye=s.getParameter(s.SCISSOR_BOX),ve=s.getParameter(s.VIEWPORT),W=new mt().fromArray(ye),ne=new mt().fromArray(ve);function be(F,le,_e,Ee){let Ue=new Uint8Array(4),ke=s.createTexture();s.bindTexture(F,ke),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ct=0;ct<_e;ct++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(le,0,s.RGBA,1,1,Ee,0,s.RGBA,s.UNSIGNED_BYTE,Ue):s.texImage2D(le+ct,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ue);return ke}let fe={};fe[s.TEXTURE_2D]=be(s.TEXTURE_2D,s.TEXTURE_2D,1),fe[s.TEXTURE_CUBE_MAP]=be(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[s.TEXTURE_2D_ARRAY]=be(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),fe[s.TEXTURE_3D]=be(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ge(s.DEPTH_TEST),o.setFunc(go),xe(!1),Ge(wf),ge(s.CULL_FACE),he(Is);function ge(F){u[F]!==!0&&(s.enable(F),u[F]=!0)}function Ne(F){u[F]!==!1&&(s.disable(F),u[F]=!1)}function rt(F,le){return F===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===le&&f[s.READ_FRAMEBUFFER]===le?!1:(s.bindFramebuffer(s.FRAMEBUFFER,le),f[s.DRAW_FRAMEBUFFER]=le,f[s.READ_FRAMEBUFFER]=le,!0):f[F]===le?!1:(s.bindFramebuffer(F,le),f[F]=le,!0)}function Xe(F){return F===s.FRAMEBUFFER&&(F=s.DRAW_FRAMEBUFFER),f[F]||null}function ze(F,le){let _e=m,Ee=!1;if(F){_e=p.get(le),_e===void 0&&(_e=[],p.set(le,_e));let Ue=F.textures;if(_e.length!==Ue.length||_e[0]!==s.COLOR_ATTACHMENT0){for(let ke=0,ct=Ue.length;ke<ct;ke++)_e[ke]=s.COLOR_ATTACHMENT0+ke;_e.length=Ue.length,Ee=!0}}else _e[0]!==s.BACK&&(_e[0]=s.BACK,Ee=!0);Ee&&s.drawBuffers(_e)}function qe(F){return y!==F?(s.useProgram(F),y=F,!0):!1}let Q={[Pr]:s.FUNC_ADD,[Wm]:s.FUNC_SUBTRACT,[Xm]:s.FUNC_REVERSE_SUBTRACT};Q[qm]=s.MIN,Q[Ym]=s.MAX;let pe={[iu]:s.ZERO,[Bi]:s.ONE,[Km]:s.SRC_COLOR,[Rf]:s.SRC_ALPHA,[eg]:s.SRC_ALPHA_SATURATE,[jm]:s.DST_COLOR,[Jm]:s.DST_ALPHA,[Zm]:s.ONE_MINUS_SRC_COLOR,[Cf]:s.ONE_MINUS_SRC_ALPHA,[Qm]:s.ONE_MINUS_DST_COLOR,[$m]:s.ONE_MINUS_DST_ALPHA,[tg]:s.CONSTANT_COLOR,[ng]:s.ONE_MINUS_CONSTANT_COLOR,[ig]:s.CONSTANT_ALPHA,[sg]:s.ONE_MINUS_CONSTANT_ALPHA};function he(F,le,_e,Ee,Ue,ke,ct,Me,xt,Qe){if(F===Is){g===!0&&(Ne(s.BLEND),g=!1);return}if(g===!1&&(ge(s.BLEND),g=!0),F!==ko){if(F!==v||Qe!==B){if((A!==Pr||P!==Pr)&&(s.blendEquation(s.FUNC_ADD),A=Pr,P=Pr),Qe)switch(F){case zo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Tf:s.blendFunc(s.ONE,s.ONE);break;case Af:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ef:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ht("WebGLState: Invalid blending: ",F);break}else switch(F){case zo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Tf:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Af:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ef:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",F);break}I=null,T=null,w=null,x=null,E.set(0,0,0),k=0,v=F,B=Qe}return}Ue=Ue||le,ke=ke||_e,ct=ct||Ee,(le!==A||Ue!==P)&&(s.blendEquationSeparate(Q[le],Q[Ue]),A=le,P=Ue),(_e!==I||Ee!==T||ke!==w||ct!==x)&&(s.blendFuncSeparate(pe[_e],pe[Ee],pe[ke],pe[ct]),I=_e,T=Ee,w=ke,x=ct),(Me.equals(E)===!1||xt!==k)&&(s.blendColor(Me.r,Me.g,Me.b,xt),E.copy(Me),k=xt),v=F,B=!1}function we(F,le){F.side===gn?Ne(s.CULL_FACE):ge(s.CULL_FACE);let _e=F.side===jn;le&&(_e=!_e),xe(_e),F.blending===zo&&F.transparent===!1?he(Is):he(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let Ee=F.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),lt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ge(s.SAMPLE_ALPHA_TO_COVERAGE):Ne(s.SAMPLE_ALPHA_TO_COVERAGE)}function xe(F){X!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),X=F)}function Ge(F){F!==Gm?(ge(s.CULL_FACE),F!==Z&&(F===wf?s.cullFace(s.BACK):F===Vm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ne(s.CULL_FACE),Z=F}function Ve(F){F!==q&&(H&&s.lineWidth(F),q=F)}function lt(F,le,_e){F?(ge(s.POLYGON_OFFSET_FILL),(K!==le||Y!==_e)&&(K=le,Y=_e,o.getReversed()&&(le=-le,_e=-_e),s.polygonOffset(le,_e))):Ne(s.POLYGON_OFFSET_FILL)}function Tt(F){F?ge(s.SCISSOR_TEST):Ne(s.SCISSOR_TEST)}function Mt(F){F===void 0&&(F=s.TEXTURE0+ae-1),z!==F&&(s.activeTexture(F),z=F)}function V(F,le,_e){_e===void 0&&(z===null?_e=s.TEXTURE0+ae-1:_e=z);let Ee=ce[_e];Ee===void 0&&(Ee={type:void 0,texture:void 0},ce[_e]=Ee),(Ee.type!==F||Ee.texture!==le)&&(z!==_e&&(s.activeTexture(_e),z=_e),s.bindTexture(F,le||fe[F]),Ee.type=F,Ee.texture=le)}function vn(){let F=ce[z];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Rt(){try{s.compressedTexImage2D(...arguments)}catch(F){ht("WebGLState:",F)}}function jt(){try{s.compressedTexImage3D(...arguments)}catch(F){ht("WebGLState:",F)}}function Ae(){try{s.texSubImage2D(...arguments)}catch(F){ht("WebGLState:",F)}}function Yt(){try{s.texSubImage3D(...arguments)}catch(F){ht("WebGLState:",F)}}function Ke(){try{s.compressedTexSubImage2D(...arguments)}catch(F){ht("WebGLState:",F)}}function dt(){try{s.compressedTexSubImage3D(...arguments)}catch(F){ht("WebGLState:",F)}}function L(){try{s.texStorage2D(...arguments)}catch(F){ht("WebGLState:",F)}}function b(){try{s.texStorage3D(...arguments)}catch(F){ht("WebGLState:",F)}}function j(){try{s.texImage2D(...arguments)}catch(F){ht("WebGLState:",F)}}function re(){try{s.texImage3D(...arguments)}catch(F){ht("WebGLState:",F)}}function me(F){return h[F]!==void 0?h[F]:s.getParameter(F)}function Le(F,le){h[F]!==le&&(s.pixelStorei(F,le),h[F]=le)}function Se(F){W.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),W.copy(F))}function se(F){ne.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),ne.copy(F))}function de(F,le){let _e=c.get(le);_e===void 0&&(_e=new WeakMap,c.set(le,_e));let Ee=_e.get(F);Ee===void 0&&(Ee=s.getUniformBlockIndex(le,F.name),s.uniformBlockBinding(le,Ee,Ee),_e.set(F,Ee))}function Pe(F,le,_e){let Ue=c.get(le).get(F);l[Ue]!==_e&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ue,_e),l[Ue]=_e)}function Ye(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},h={},z=null,ce={},f={},l={},p=new WeakMap,m=[],y=null,g=!1,v=null,A=null,I=null,T=null,P=null,w=null,x=null,E=new Ie(0,0,0),k=0,B=!1,X=null,Z=null,q=null,K=null,Y=null,W.set(0,0,s.canvas.width,s.canvas.height),ne.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ge,disable:Ne,bindFramebuffer:rt,getBoundFramebuffer:Xe,drawBuffers:ze,useProgram:qe,setBlending:he,setMaterial:we,setFlipSided:xe,setCullFace:Ge,setLineWidth:Ve,setPolygonOffset:lt,setScissorTest:Tt,activeTexture:Mt,bindTexture:V,unbindTexture:vn,compressedTexImage2D:Rt,compressedTexImage3D:jt,texImage2D:j,texImage3D:re,pixelStorei:Le,getParameter:me,updateUBOMapping:de,uniformBlockBinding:Pe,texStorage2D:L,texStorage3D:b,texSubImage2D:Ae,texSubImage3D:Yt,compressedTexSubImage2D:Ke,compressedTexSubImage3D:dt,scissor:Se,viewport:se,reset:Ye}}function a1(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,u=new WeakMap,h=new Set,f,p=new WeakMap,m=new Set,y=new FinalizationRegistry(L=>m.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(L,b){return g?new OffscreenCanvas(L,b):_o("canvas")}function A(L,b,j){let re=1,me=dt(L);if((me.width>j||me.height>j)&&(re=j/Math.max(me.width,me.height)),re<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Le=Math.floor(re*me.width),Se=Math.floor(re*me.height);f===void 0&&(f=v(Le,Se));let se=b?v(Le,Se):f;return se.width=Le,se.height=Se,se.getContext("2d").drawImage(L,0,0,Le,Se),st("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Le+"x"+Se+")."),se}else return"data"in L&&st("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),L;return L}function I(L){return L.type===Qn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function T(L){s.generateMipmap(L)}function P(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(L,b,j,re,me,Le=!1){if(L!==null){if(s[L]!==void 0)return s[L];st("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Se;re&&(Se=e.get("EXT_texture_norm16"),Se||st("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=b;if(b===s.RED&&(j===s.FLOAT&&(se=s.R32F),j===s.HALF_FLOAT&&(se=s.R16F),j===s.UNSIGNED_BYTE&&(se=s.R8),j===s.UNSIGNED_SHORT&&Se&&(se=Se.R16_EXT),j===s.SHORT&&Se&&(se=Se.R16_SNORM_EXT)),b===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(se=s.R8UI),j===s.UNSIGNED_SHORT&&(se=s.R16UI),j===s.UNSIGNED_INT&&(se=s.R32UI),j===s.BYTE&&(se=s.R8I),j===s.SHORT&&(se=s.R16I),j===s.INT&&(se=s.R32I)),b===s.RG&&(j===s.FLOAT&&(se=s.RG32F),j===s.HALF_FLOAT&&(se=s.RG16F),j===s.UNSIGNED_BYTE&&(se=s.RG8),j===s.UNSIGNED_SHORT&&Se&&(se=Se.RG16_EXT),j===s.SHORT&&Se&&(se=Se.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(j===s.UNSIGNED_BYTE&&(se=s.RG8UI),j===s.UNSIGNED_SHORT&&(se=s.RG16UI),j===s.UNSIGNED_INT&&(se=s.RG32UI),j===s.BYTE&&(se=s.RG8I),j===s.SHORT&&(se=s.RG16I),j===s.INT&&(se=s.RG32I)),b===s.RGB_INTEGER&&(j===s.UNSIGNED_BYTE&&(se=s.RGB8UI),j===s.UNSIGNED_SHORT&&(se=s.RGB16UI),j===s.UNSIGNED_INT&&(se=s.RGB32UI),j===s.BYTE&&(se=s.RGB8I),j===s.SHORT&&(se=s.RGB16I),j===s.INT&&(se=s.RGB32I)),b===s.RGBA_INTEGER&&(j===s.UNSIGNED_BYTE&&(se=s.RGBA8UI),j===s.UNSIGNED_SHORT&&(se=s.RGBA16UI),j===s.UNSIGNED_INT&&(se=s.RGBA32UI),j===s.BYTE&&(se=s.RGBA8I),j===s.SHORT&&(se=s.RGBA16I),j===s.INT&&(se=s.RGBA32I)),b===s.RGB&&(j===s.UNSIGNED_SHORT&&Se&&(se=Se.RGB16_EXT),j===s.SHORT&&Se&&(se=Se.RGB16_SNORM_EXT),j===s.UNSIGNED_INT_5_9_9_9_REV&&(se=s.RGB9_E5),j===s.UNSIGNED_INT_10F_11F_11F_REV&&(se=s.R11F_G11F_B10F)),b===s.RGBA){let de=Le?Ra:Nt.getTransfer(me);j===s.FLOAT&&(se=s.RGBA32F),j===s.HALF_FLOAT&&(se=s.RGBA16F),j===s.UNSIGNED_BYTE&&(se=de===Zt?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT&&Se&&(se=Se.RGBA16_EXT),j===s.SHORT&&Se&&(se=Se.RGBA16_SNORM_EXT),j===s.UNSIGNED_SHORT_4_4_4_4&&(se=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(se=s.RGB5_A1)}return(se===s.R16F||se===s.R32F||se===s.RG16F||se===s.RG32F||se===s.RGBA16F||se===s.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function x(L,b){let j;return L?b===null||b===zi||b===Lr?j=s.DEPTH24_STENCIL8:b===Qn?j=s.DEPTH32F_STENCIL8:b===Vo&&(j=s.DEPTH24_STENCIL8,st("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===zi||b===Lr?j=s.DEPTH_COMPONENT24:b===Qn?j=s.DEPTH_COMPONENT32F:b===Vo&&(j=s.DEPTH_COMPONENT16),j}function E(L,b){return I(L)===!0||L.isFramebufferTexture&&L.minFilter!==Qt&&L.minFilter!==Jt?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function k(L){let b=new WeakRef(L);n.get(L).__ref=b,m.add(b),y.register(L,b,b)}function B(L){let b=n.get(L).__ref;b!==void 0&&(m.delete(b),y.unregister(b))}function X(L){q(L.target)}function Z(L){K(L.target)}function q(L){L.removeEventListener("dispose",X),B(L),ae(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&h.delete(L)}function K(L){L.removeEventListener("dispose",Z),B(L),U(L)}function Y(){for(let L of m){let b=L.deref();b!==void 0&&(b.isRenderTarget===!0?K(b):q(b))}m.clear(),h.clear()}function ae(L){let b=n.get(L);if(b.__webglInit===void 0)return;let j=L.source,re=p.get(j);if(re){let me=re[b.__cacheKey];me.usedTimes--,me.usedTimes===0&&H(L),Object.keys(re).length===0&&p.delete(j)}n.remove(L)}function H(L){let b=n.get(L);s.deleteTexture(b.__webglTexture);let j=L.source,re=p.get(j);delete re[b.__cacheKey],o.memory.textures--}function U(L){let b=n.get(L);b.__depthDisposeCallback&&b.__depthDisposeCallback();let j=L.depthTexture;if(j&&j.renderTarget===L&&q(j),L.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(b.__webglFramebuffer[me]))for(let Le=0;Le<b.__webglFramebuffer[me].length;Le++)s.deleteFramebuffer(b.__webglFramebuffer[me][Le]);else s.deleteFramebuffer(b.__webglFramebuffer[me]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[me])}else{if(Array.isArray(b.__webglFramebuffer))for(let me=0;me<b.__webglFramebuffer.length;me++)s.deleteFramebuffer(b.__webglFramebuffer[me]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let me=0;me<b.__webglColorRenderbuffer.length;me++)b.__webglColorRenderbuffer[me]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[me]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let re=L.textures;for(let me=0,Le=re.length;me<Le;me++){let Se=n.get(re[me]);Se.__webglTexture&&(s.deleteTexture(Se.__webglTexture),o.memory.textures--),n.remove(re[me])}n.remove(L)}let O=0;function z(){O=0}function ce(){return O}function ye(L){O=L}function ve(){let L=O;return L>=i.maxTextures&&st("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),O+=1,L}function W(L){let b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.mipmapsAutoUpdate),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function ne(L,b){let j=n.get(L);if(L.isVideoTexture&&Yt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&j.__version!==L.version){let re=L.image;if(re===null)st("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)st("WebGLRenderer: Texture marked for update but image is incomplete");else{he(j,L,b);return}}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+b)}function be(L,b){let j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){he(j,L,b);return}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+b)}function fe(L,b){let j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){he(j,L,b);return}t.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+b)}function ge(L,b){let j=n.get(L);if(L.version>0&&j.__version!==L.version){we(j,L,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+b)}let Ne={[$i]:s.REPEAT,[yi]:s.CLAMP_TO_EDGE,[xo]:s.MIRRORED_REPEAT},rt={[Qt]:s.NEAREST,[Go]:s.NEAREST_MIPMAP_NEAREST,[al]:s.NEAREST_MIPMAP_LINEAR,[Jt]:s.LINEAR,[su]:s.LINEAR_MIPMAP_NEAREST,[En]:s.LINEAR_MIPMAP_LINEAR},Xe={[fg]:s.NEVER,[Kf]:s.ALWAYS,[dg]:s.LESS,[qf]:s.LEQUAL,[pg]:s.EQUAL,[Yf]:s.GEQUAL,[mg]:s.GREATER,[gg]:s.NOTEQUAL};function ze(L,b){let j=b.magFilter,re=b.minFilter;if(b.type===Qn&&b.format!==ji&&b.format!==rs&&e.has("OES_texture_float_linear")===!1&&((j!==Qt||re!==Qt&&re!==Go)&&Mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=Qt,re=re!==Qt&&re!==Jt&&b.mipmaps.length>0?Go:Qt),s.texParameteri(L,s.TEXTURE_WRAP_S,Ne[b.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,Ne[b.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,Ne[b.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,rt[j]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,rt[re]),b.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,Xe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Qt||b.minFilter!==al&&b.minFilter!==En||b.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let me=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function qe(L,b){let j=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",X),k(b));let re=b.source,me=p.get(re);me===void 0&&(me={},p.set(re,me));let Le=W(b);if(Le!==L.__cacheKey){me[Le]===void 0&&(me[Le]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,j=!0),me[Le].usedTimes++;let Se=me[L.__cacheKey];Se!==void 0&&(me[L.__cacheKey].usedTimes--,Se.usedTimes===0&&H(b)),L.__cacheKey=Le,L.__webglTexture=me[Le].texture}return j}function Q(L,b,j){return Math.floor(Math.floor(L/j)/b)}function pe(L,b,j,re){let Le=L.updateRanges;if(Le.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,j,re,b.data);else{Le.sort((Ye,F)=>Ye.start-F.start);let Se=0;for(let Ye=1;Ye<Le.length;Ye++){let F=Le[Se],le=Le[Ye],_e=F.start+F.count,Ee=Q(le.start,b.width,4),Ue=Q(F.start,b.width,4);le.start<=_e+1&&Ee===Ue&&Q(le.start+le.count-1,b.width,4)===Ee?F.count=Math.max(F.count,le.start+le.count-F.start):(++Se,Le[Se]=le)}Le.length=Se+1;let se=t.getParameter(s.UNPACK_ROW_LENGTH),de=t.getParameter(s.UNPACK_SKIP_PIXELS),Pe=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let Ye=0,F=Le.length;Ye<F;Ye++){let le=Le[Ye],_e=Math.floor(le.start/4),Ee=Math.ceil(le.count/4),Ue=_e%b.width,ke=Math.floor(_e/b.width),ct=Ee,Me=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ue),t.pixelStorei(s.UNPACK_SKIP_ROWS,ke),t.texSubImage2D(s.TEXTURE_2D,0,Ue,ke,ct,Me,j,re,b.data)}L.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,se),t.pixelStorei(s.UNPACK_SKIP_PIXELS,de),t.pixelStorei(s.UNPACK_SKIP_ROWS,Pe)}}function he(L,b,j){let re=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(re=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(re=s.TEXTURE_3D);let me=qe(L,b),Le=b.source;t.bindTexture(re,L.__webglTexture,s.TEXTURE0+j);let Se=n.get(Le);if(Le.version!==Se.__version||me===!0){if(t.activeTexture(s.TEXTURE0+j),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let Me=Nt.getPrimaries(Nt.workingColorSpace),xt=b.colorSpace===Un?null:Nt.getPrimaries(b.colorSpace),Qe=b.colorSpace===Un||Me===xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}t.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let de=A(b.image,!1,i.maxTextureSize);de=Ke(b,de);let Pe=r.convert(b.format,b.colorSpace),Ye=r.convert(b.type),F=w(b.internalFormat,Pe,Ye,b.normalized,b.colorSpace,b.isVideoTexture);ze(re,b);let le,_e=b.mipmaps,Ee=b.isVideoTexture!==!0,Ue=Se.__version===void 0||me===!0,ke=Le.dataReady,ct=E(b,de);if(b.isDepthTexture)F=x(b.format===rs,b.type),Ue&&(Ee?t.texStorage2D(s.TEXTURE_2D,1,F,de.width,de.height):t.texImage2D(s.TEXTURE_2D,0,F,de.width,de.height,0,Pe,Ye,null));else if(b.isDataTexture)if(_e.length>0){Ee&&Ue&&t.texStorage2D(s.TEXTURE_2D,ct,F,_e[0].width,_e[0].height);for(let Me=0,xt=_e.length;Me<xt;Me++)le=_e[Me],Ee?ke&&t.texSubImage2D(s.TEXTURE_2D,Me,0,0,le.width,le.height,Pe,Ye,le.data):t.texImage2D(s.TEXTURE_2D,Me,F,le.width,le.height,0,Pe,Ye,le.data);b.generateMipmaps=!1}else Ee?(Ue&&t.texStorage2D(s.TEXTURE_2D,ct,F,de.width,de.height),ke&&pe(b,de,Pe,Ye)):t.texImage2D(s.TEXTURE_2D,0,F,de.width,de.height,0,Pe,Ye,de.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ee&&Ue&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ct,F,_e[0].width,_e[0].height,de.depth);for(let Me=0,xt=_e.length;Me<xt;Me++)if(le=_e[Me],b.format!==Ti)if(Pe!==null)if(Ee){if(ke)if(b.layerUpdates.size>0){let Qe=sd(le.width,le.height,b.format,b.type);for(let Be of b.layerUpdates){let yt=le.data.subarray(Be*Qe/le.data.BYTES_PER_ELEMENT,(Be+1)*Qe/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Me,0,0,Be,le.width,le.height,1,Pe,yt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Me,0,0,0,le.width,le.height,de.depth,Pe,le.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Me,F,le.width,le.height,de.depth,0,le.data,0,0);else st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?ke&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Me,0,0,0,le.width,le.height,de.depth,Pe,Ye,le.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Me,F,le.width,le.height,de.depth,0,Pe,Ye,le.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Ee&&Ue&&t.texStorage2D(s.TEXTURE_2D,ct,F,_e[0].width,_e[0].height);for(let Me=0,xt=_e.length;Me<xt;Me++)le=_e[Me],b.format!==Ti?Pe!==null?Ee?ke&&t.compressedTexSubImage2D(s.TEXTURE_2D,Me,0,0,le.width,le.height,Pe,le.data):t.compressedTexImage2D(s.TEXTURE_2D,Me,F,le.width,le.height,0,le.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?ke&&t.texSubImage2D(s.TEXTURE_2D,Me,0,0,le.width,le.height,Pe,Ye,le.data):t.texImage2D(s.TEXTURE_2D,Me,F,le.width,le.height,0,Pe,Ye,le.data)}else if(b.isDataArrayTexture)if(Ee){if(Ue&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ct,F,de.width,de.height,de.depth),ke)if(b.layerUpdates.size>0){let Me=sd(de.width,de.height,b.format,b.type);for(let xt of b.layerUpdates){let Qe=de.data.subarray(xt*Me/de.data.BYTES_PER_ELEMENT,(xt+1)*Me/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,xt,de.width,de.height,1,Pe,Ye,Qe)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Pe,Ye,de.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,F,de.width,de.height,de.depth,0,Pe,Ye,de.data);else if(b.isData3DTexture)Ee?(Ue&&t.texStorage3D(s.TEXTURE_3D,ct,F,de.width,de.height,de.depth),ke&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Pe,Ye,de.data)):t.texImage3D(s.TEXTURE_3D,0,F,de.width,de.height,de.depth,0,Pe,Ye,de.data);else if(b.isFramebufferTexture){if(Ue)if(Ee)t.texStorage2D(s.TEXTURE_2D,ct,F,de.width,de.height);else{let Me=de.width,xt=de.height;for(let Qe=0;Qe<ct;Qe++)t.texImage2D(s.TEXTURE_2D,Qe,F,Me,xt,0,Pe,Ye,null),Me>>=1,xt>>=1}}else if(b.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let Me=s.canvas;if(Me.getAttribute("content")!=="drawable"&&Me.setAttribute("content","drawable"),de.hasAttribute("drawable")||de.setAttribute("drawable",""),de.parentNode!==Me){Me.appendChild(de),h.add(b),Me.onpaint=yt=>{let vt=yt.changedElements;for(let Rn of h)vt.includes(Rn.image)&&(Rn.needsUpdate=!0)},Me.requestPaint();return}let xt;try{xt=Me.getElementImageDefaultSize(de)}catch(yt){if(yt.name!=="InvalidStateError")throw yt;Me.requestPaint();return}let Qe=Math.ceil(xt.width),Be=Math.ceil(xt.height);if(Qe===0||Be===0)return;(Ue||L.__width!==Qe||L.__height!==Be)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Qe,Be,0,s.RGBA,s.UNSIGNED_BYTE,null),L.__width=Qe,L.__height=Be),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,de,{width:Qe,height:Be}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(_e.length>0){if(Ee&&Ue){let Me=dt(_e[0]);t.texStorage2D(s.TEXTURE_2D,ct,F,Me.width,Me.height)}for(let Me=0,xt=_e.length;Me<xt;Me++)le=_e[Me],Ee?ke&&t.texSubImage2D(s.TEXTURE_2D,Me,0,0,Pe,Ye,le):t.texImage2D(s.TEXTURE_2D,Me,F,Pe,Ye,le);b.generateMipmaps=!1}else if(Ee){if(Ue){let Me=dt(de);t.texStorage2D(s.TEXTURE_2D,ct,F,Me.width,Me.height)}ke&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Pe,Ye,de)}else t.texImage2D(s.TEXTURE_2D,0,F,Pe,Ye,de);I(b)&&b.mipmapsAutoUpdate===!0&&T(re),Se.__version=Le.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function we(L,b,j){if(b.image.length!==6)return;let re=qe(L,b),me=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+j);let Le=n.get(me);if(me.version!==Le.__version||re===!0){t.activeTexture(s.TEXTURE0+j);let Se=Nt.getPrimaries(Nt.workingColorSpace),se=b.colorSpace===Un?null:Nt.getPrimaries(b.colorSpace),de=b.colorSpace===Un||Se===se?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Pe=b.isCompressedTexture||b.image[0].isCompressedTexture,Ye=b.image[0]&&b.image[0].isDataTexture,F=[];for(let Be=0;Be<6;Be++)!Pe&&!Ye?F[Be]=A(b.image[Be],!0,i.maxCubemapSize):F[Be]=Ye?b.image[Be].image:b.image[Be],F[Be]=Ke(b,F[Be]);let le=F[0],_e=r.convert(b.format,b.colorSpace),Ee=r.convert(b.type),Ue=w(b.internalFormat,_e,Ee,b.normalized,b.colorSpace),ke=b.isVideoTexture!==!0,ct=Le.__version===void 0||re===!0,Me=me.dataReady,xt=E(b,le);ze(s.TEXTURE_CUBE_MAP,b);let Qe;if(b.isDepthTexture){if(Ue=x(b.format===rs,b.type),ct)if(ke)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ue,le.width,le.height);else for(let Be=0;Be<6;Be++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ue,le.width,le.height,0,_e,Ee,null)}else if(Pe){ke&&ct&&t.texStorage2D(s.TEXTURE_CUBE_MAP,xt,Ue,le.width,le.height);for(let Be=0;Be<6;Be++){Qe=F[Be].mipmaps;for(let yt=0;yt<Qe.length;yt++){let vt=Qe[yt];b.format!==Ti?_e!==null?ke?Me&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt,0,0,vt.width,vt.height,_e,vt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt,Ue,vt.width,vt.height,0,vt.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt,0,0,vt.width,vt.height,_e,Ee,vt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt,Ue,vt.width,vt.height,0,_e,Ee,vt.data)}}}else{if(Qe=b.mipmaps,ke&&ct){Qe.length>0&&xt++;let Be=dt(F[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,xt,Ue,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(Ye){ke?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,F[Be].width,F[Be].height,_e,Ee,F[Be].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ue,F[Be].width,F[Be].height,0,_e,Ee,F[Be].data);for(let yt=0;yt<Qe.length;yt++){let Rn=Qe[yt].image[Be].image;ke?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt+1,0,0,Rn.width,Rn.height,_e,Ee,Rn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt+1,Ue,Rn.width,Rn.height,0,_e,Ee,Rn.data)}}else{ke?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,_e,Ee,F[Be]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ue,_e,Ee,F[Be]);for(let yt=0;yt<Qe.length;yt++){let vt=Qe[yt];ke?Me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt+1,0,0,_e,Ee,vt.image[Be]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt+1,Ue,_e,Ee,vt.image[Be])}}}I(b)&&b.mipmapsAutoUpdate===!0&&T(s.TEXTURE_CUBE_MAP),Le.__version=me.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function xe(L,b,j,re,me,Le){let Se=r.convert(j.format,j.colorSpace),se=r.convert(j.type),de=w(j.internalFormat,Se,se,j.normalized,j.colorSpace),Pe=n.get(b),Ye=n.get(j);if(Ye.__renderTarget=b,!Pe.__hasExternalTextures){let F=Math.max(1,b.width>>Le),le=Math.max(1,b.height>>Le);me===s.TEXTURE_3D||me===s.TEXTURE_2D_ARRAY?t.texImage3D(me,Le,de,F,le,b.depth,0,Se,se,null):t.texImage2D(me,Le,de,F,le,0,Se,se,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),Ae(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,re,me,Ye.__webglTexture,0,jt(b)):(me===s.TEXTURE_2D||me>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,re,me,Ye.__webglTexture,Le),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ge(L,b,j){if(s.bindRenderbuffer(s.RENDERBUFFER,L),b.depthBuffer){let re=b.depthTexture,me=re&&re.isDepthTexture?re.type:null,Le=x(b.stencilBuffer,me),Se=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Ae(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,jt(b),Le,b.width,b.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,jt(b),Le,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Le,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Se,s.RENDERBUFFER,L)}else{let re=b.textures;for(let me=0;me<re.length;me++){let Le=re[me],Se=r.convert(Le.format,Le.colorSpace),se=r.convert(Le.type),de=w(Le.internalFormat,Se,se,Le.normalized,Le.colorSpace);Ae(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,jt(b),de,b.width,b.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,jt(b),de,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,de,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ve(L,b,j){let re=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let me=n.get(b.depthTexture);me.__renderTarget=b;let Le=re?b.depthTexture.image[0]:b.depthTexture.image;(!me.__webglTexture||Le.width!==b.width||Le.height!==b.height)&&(Le.width=b.width,Le.height=b.height,b.depthTexture.needsUpdate=!0),re?ge(b.depthTexture,0):ne(b.depthTexture,0);let Se=me.__webglTexture,se=jt(b),de=re?s.TEXTURE_CUBE_MAP_POSITIVE_X+j:s.TEXTURE_2D,Pe=b.depthTexture.format===rs?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===ji)Ae(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pe,de,Se,0,se):s.framebufferTexture2D(s.FRAMEBUFFER,Pe,de,Se,0);else if(b.depthTexture.format===rs)Ae(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pe,de,Se,0,se):s.framebufferTexture2D(s.FRAMEBUFFER,Pe,de,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(L){let b=n.get(L),j=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){let re=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),re){let me=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,re.removeEventListener("dispose",me)};re.addEventListener("dispose",me),b.__depthDisposeCallback=me}b.__boundDepthTexture=re}if(L.depthTexture&&!b.__autoAllocateDepthBuffer)if(j)for(let re=0;re<6;re++)Ve(b.__webglFramebuffer[re],L,re);else L.texture.mipmaps.length>0?Ve(b.__webglFramebuffer[0],L,0):Ve(b.__webglFramebuffer,L,0);else if(j){b.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[re]),b.__webglDepthbuffer[re]===void 0)b.__webglDepthbuffer[re]=s.createRenderbuffer(),Ge(b.__webglDepthbuffer[re],L,!1);else{let me=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Le=b.__webglDepthbuffer[re];s.bindRenderbuffer(s.RENDERBUFFER,Le),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,Le)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),Ge(b.__webglDepthbuffer,L,!1);else{let me=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Le=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Le),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,Le)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Tt(L,b,j){let re=n.get(L);b!==void 0&&xe(re.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&lt(L)}function Mt(L){let b=L.texture,j=n.get(L),re=n.get(b);L.addEventListener("dispose",Z),k(L);let me=L.textures,Le=L.isWebGLCubeRenderTarget===!0,Se=me.length>1;if(Se||(re.__webglTexture===void 0&&(re.__webglTexture=s.createTexture()),re.__version=b.version,o.memory.textures++),Le){j.__webglFramebuffer=[];for(let se=0;se<6;se++)if(b.mipmaps.length>0){j.__webglFramebuffer[se]=[];for(let de=0;de<b.mipmaps.length;de++)j.__webglFramebuffer[se][de]=s.createFramebuffer()}else j.__webglFramebuffer[se]=s.createFramebuffer()}else{if(b.mipmaps.length>0){j.__webglFramebuffer=[];for(let se=0;se<b.mipmaps.length;se++)j.__webglFramebuffer[se]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(Se)for(let se=0,de=me.length;se<de;se++){let Pe=n.get(me[se]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=s.createTexture(),o.memory.textures++)}if(L.samples>0&&Ae(L)===!1){j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let se=0;se<me.length;se++){let de=me[se];j.__webglColorRenderbuffer[se]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[se]);let Pe=r.convert(de.format,de.colorSpace),Ye=r.convert(de.type),F=w(de.internalFormat,Pe,Ye,de.normalized,de.colorSpace,L.isXRRenderTarget===!0),le=jt(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,le,F,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.RENDERBUFFER,j.__webglColorRenderbuffer[se])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),Ge(j.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Le){t.bindTexture(s.TEXTURE_CUBE_MAP,re.__webglTexture),ze(s.TEXTURE_CUBE_MAP,b);for(let se=0;se<6;se++)if(b.mipmaps.length>0)for(let de=0;de<b.mipmaps.length;de++)xe(j.__webglFramebuffer[se][de],L,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,de);else xe(j.__webglFramebuffer[se],L,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);I(b)?T(s.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let se=0,de=me.length;se<de;se++){let Pe=me[se],Ye=n.get(Pe),F=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(F=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(F,Ye.__webglTexture),ze(F,Pe),xe(j.__webglFramebuffer,L,Pe,s.COLOR_ATTACHMENT0+se,F,0),I(Pe)&&T(F)}t.unbindTexture()}else{let se=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(se=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(se,re.__webglTexture),ze(se,b),b.mipmaps.length>0)for(let de=0;de<b.mipmaps.length;de++)xe(j.__webglFramebuffer[de],L,b,s.COLOR_ATTACHMENT0,se,de);else xe(j.__webglFramebuffer,L,b,s.COLOR_ATTACHMENT0,se,0);I(b)?T(se):b.mipmaps.length>0&&s.texParameteri(se,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&lt(L)}function V(L){let b=L.textures;for(let j=0,re=b.length;j<re;j++){let me=b[j];if(I(me)&&me.mipmapsAutoUpdate===!0){let Le=P(L),Se=n.get(me).__webglTexture;t.bindTexture(Le,Se),T(Le),t.unbindTexture()}}}let vn=[];function Rt(L){if(L.samples>0){if(Ae(L)===!1){let b=L.textures,j=L.width,re=L.height,me=s.COLOR_BUFFER_BIT,Le=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Se=n.get(L),se=b.length>1;if(se)for(let Pe=0;Pe<b.length;Pe++)t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Pe=0;Pe<b.length;Pe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(me|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(me|=s.STENCIL_BUFFER_BIT)),se){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Se.__webglColorRenderbuffer[Pe]);let Ye=n.get(b[Pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ye,0)}s.blitFramebuffer(0,0,j,re,0,0,j,re,me,s.NEAREST),l===!0&&(vn.length=0,vn.push(s.COLOR_ATTACHMENT0+Pe),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&vn.push(Le),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,vn))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),se)for(let Pe=0;Pe<b.length;Pe++){t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,Se.__webglColorRenderbuffer[Pe]);let Ye=n.get(b[Pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,Ye,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let b=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function jt(L){return Math.min(i.maxSamples,L.samples)}function Ae(L){let b=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Yt(L){let b=o.render.frame;u.get(L)!==b&&(u.set(L,b),L.update())}function Ke(L,b){let j=L.colorSpace,re=L.format,me=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||j!==Zn&&j!==Un&&(Nt.getTransfer(j)===Zt?(re!==Ti||me!==oi)&&st("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",j)),b}function dt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=ve,this.resetTextureUnits=z,this.getTextureUnits=ce,this.setTextureUnits=ye,this.setTexture2D=ne,this.setTexture2DArray=be,this.setTexture3D=fe,this.setTextureCube=ge,this.rebindTextures=Tt,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=Ae,this.dispose=Y}function l1(s,e){function t(n,i=Un){let r,o=Nt.getTransfer(i);if(n===oi)return s.UNSIGNED_BYTE;if(n===ou)return s.UNSIGNED_SHORT_4_4_4_4;if(n===au)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Gf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Vf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===zf)return s.BYTE;if(n===kf)return s.SHORT;if(n===Vo)return s.UNSIGNED_SHORT;if(n===ru)return s.INT;if(n===zi)return s.UNSIGNED_INT;if(n===Qn)return s.FLOAT;if(n===fi)return s.HALF_FLOAT;if(n===Hf)return s.ALPHA;if(n===Wf)return s.RGB;if(n===Ti)return s.RGBA;if(n===ji)return s.DEPTH_COMPONENT;if(n===rs)return s.DEPTH_STENCIL;if(n===lu)return s.RED;if(n===cu)return s.RED_INTEGER;if(n===or)return s.RG;if(n===uu)return s.RG_INTEGER;if(n===hu)return s.RGBA_INTEGER;if(n===ll||n===cl||n===ul||n===hl)if(o===Zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ll)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ll)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ul)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fu||n===du||n===pu||n===mu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===du)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gu||n===xu||n===vu||n===_u||n===yu||n===fl||n===Su)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gu||n===xu)return o===Zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vu)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_u)return r.COMPRESSED_R11_EAC;if(n===yu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fl)return r.COMPRESSED_RG11_EAC;if(n===Su)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Mu||n===bu||n===wu||n===Tu||n===Au||n===Eu||n===Ru||n===Cu||n===Iu||n===Pu||n===Lu||n===Nu||n===Du||n===Uu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mu)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bu)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wu)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tu)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Au)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Eu)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ru)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cu)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Iu)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pu)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lu)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nu)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Du)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uu)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fu||n===Ou||n===Bu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Fu)return o===Zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ou)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zu||n===ku||n===dl||n===Gu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===zu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ku)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Lr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var c1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u1=`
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

}`,pd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new za(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new si({vertexShader:c1,fragmentShader:u1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new Jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},md=class extends Qi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,m=null,y=typeof XRWebGLBinding<"u",g=new pd,v={},A=t.getContextAttributes(),I=null,T=null,P=[],w=[],x=new Te,E=null,k=null,B=new Ln;B.viewport=new mt;let X=new Ln;X.viewport=new mt;let Z=[B,X],q=new nu,K=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ne=P[W];return ne===void 0&&(ne=new bo,P[W]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(W){let ne=P[W];return ne===void 0&&(ne=new bo,P[W]=ne),ne.getGripSpace()},this.getHand=function(W){let ne=P[W];return ne===void 0&&(ne=new bo,P[W]=ne),ne.getHandSpace()};function ae(W){let ne=w.indexOf(W.inputSource);if(ne===-1)return;let be=P[ne];be!==void 0&&(be.update(W.inputSource,W.frame,c||o),be.dispatchEvent({type:W.type,data:W.inputSource}))}function H(){i.removeEventListener("select",ae),i.removeEventListener("selectstart",ae),i.removeEventListener("selectend",ae),i.removeEventListener("squeeze",ae),i.removeEventListener("squeezestart",ae),i.removeEventListener("squeezeend",ae),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",U);for(let W=0;W<P.length;W++){let ne=w[W];ne!==null&&(w[W]=null,P[W].disconnect(ne))}K=null,Y=null,g.reset();for(let W in v)delete v[W];if(e.setRenderTarget(I),p=null,f=null,h=null,i=null,T=null,ve.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(x.width,x.height,!1),k!==null){let W=k.camera;W.fov=k.fov,W.zoom=k.zoom,W.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&st("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&st("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(I=e.getRenderTarget(),i.addEventListener("select",ae),i.addEventListener("selectstart",ae),i.addEventListener("selectend",ae),i.addEventListener("squeeze",ae),i.addEventListener("squeezestart",ae),i.addEventListener("squeezeend",ae),i.addEventListener("end",H),i.addEventListener("inputsourceschange",U),A.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,fe=null,ge=null;A.depth&&(ge=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=A.stencil?rs:ji,fe=A.stencil?Lr:zi);let Ne={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ne),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),T=new An(f.textureWidth,f.textureHeight,{format:Ti,type:oi,depthTexture:new ws(f.textureWidth,f.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let be={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,be),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new An(p.framebufferWidth,p.framebufferHeight,{format:Ti,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ve.setContext(i),ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function U(W){for(let ne=0;ne<W.removed.length;ne++){let be=W.removed[ne],fe=w.indexOf(be);fe>=0&&(w[fe]=null,P[fe].disconnect(be))}for(let ne=0;ne<W.added.length;ne++){let be=W.added[ne],fe=w.indexOf(be);if(fe===-1){for(let Ne=0;Ne<P.length;Ne++)if(Ne>=w.length){w.push(be),fe=Ne;break}else if(w[Ne]===null){w[Ne]=be,fe=Ne;break}if(fe===-1)break}let ge=P[fe];ge&&ge.connect(be)}}function O(W,ne){ne===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ne.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let ne=W.near,be=W.far;g.texture!==null&&(g.depthNear>0&&(ne=g.depthNear),g.depthFar>0&&(be=g.depthFar)),q.near=X.near=B.near=ne,q.far=X.far=B.far=be,(K!==q.near||Y!==q.far)&&(i.updateRenderState({depthNear:q.near,depthFar:q.far}),K=q.near,Y=q.far),q.layers.mask=W.layers.mask|6,B.layers.mask=q.layers.mask&-5,X.layers.mask=q.layers.mask&-3;let fe=W.parent,ge=q.cameras;O(q,fe);for(let Ne=0;Ne<ge.length;Ne++)O(ge[Ne],fe);q.projectionMatrix.copy(B.projectionMatrix),q.projectionMatrixInverse.copy(B.projectionMatrixInverse),k===null&&W.isPerspectiveCamera&&(k={camera:W,fov:W.fov,zoom:W.zoom}),z(W,q,fe)};function z(W,ne,be){be===null?W.matrix.copy(ne.matrixWorld):(W.matrix.copy(be.matrixWorld),W.matrix.invert(),W.matrix.multiply(ne.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ne.projectionMatrix),W.projectionMatrixInverse.copy(ne.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Er*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(q)},this.getCameraTexture=function(W){return v[W]};let ce=null;function ye(W,ne){if(u=ne.getViewerPose(c||o),m=ne,u!==null){let be=u.views;p!==null&&(e.setRenderTargetFramebuffer(T,p.framebuffer),e.setRenderTarget(T));let fe=!1;be.length!==q.cameras.length&&(q.cameras.length=0,fe=!0);for(let Xe=0;Xe<be.length;Xe++){let ze=be[Xe],qe=null;if(p!==null)qe=p.getViewport(ze);else{let pe=h.getViewSubImage(f,ze);qe=pe.viewport,Xe===0&&(e.setRenderTargetTextures(T,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(T))}let Q=Z[Xe];Q===void 0&&(Q=new Ln,Q.layers.enable(Xe),Q.viewport=new mt,Z[Xe]=Q),Q.matrix.fromArray(ze.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(ze.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(qe.x,qe.y,qe.width,qe.height),Xe===0&&(q.matrix.copy(Q.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),fe===!0&&q.cameras.push(Q)}let ge=i.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let Xe=h.getDepthInformation(be[0]);Xe&&Xe.isValid&&Xe.texture&&g.init(Xe,i.renderState)}if(ge&&ge.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let Xe=0;Xe<be.length;Xe++){let ze=be[Xe].camera;if(ze){let qe=v[ze];qe||(qe=new za,v[ze]=qe);let Q=h.getCameraImage(ze);qe.sourceTexture=Q}}}}for(let be=0;be<P.length;be++){let fe=w[be],ge=P[be];fe!==null&&ge!==void 0&&ge.update(fe,ne,c||o)}ce&&ce(W,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),m=null}let ve=new Jg;ve.setAnimationLoop(ye),this.setAnimationLoop=function(W){ce=W},this.dispose=function(){}}},h1=new et,o0=new _t;o0.set(-1,0,0,0,1,0,0,0,1);function f1(s,e){function t(g,v){g.matrixAutoUpdate===!0&&g.updateMatrix(),v.value.copy(g.matrix)}function n(g,v){v.color.getRGB(g.fogColor.value,td(s)),v.isFog?(g.fogNear.value=v.near,g.fogFar.value=v.far):v.isFogExp2&&(g.fogDensity.value=v.density)}function i(g,v,A,I,T){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(g,v):v.isMeshLambertMaterial?(r(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(g,v),h(g,v)):v.isMeshPhongMaterial?(r(g,v),u(g,v),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(g,v),f(g,v),v.isMeshPhysicalMaterial&&p(g,v,T)):v.isMeshMatcapMaterial?(r(g,v),m(g,v)):v.isMeshDepthMaterial?r(g,v):v.isMeshDistanceMaterial?(r(g,v),y(g,v)):v.isMeshNormalMaterial?r(g,v):v.isLineBasicMaterial?(o(g,v),v.isLineDashedMaterial&&a(g,v)):v.isPointsMaterial?l(g,v,A,I):v.isSpriteMaterial?c(g,v):v.isShadowMaterial?(g.color.value.copy(v.color),g.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(g,v){g.opacity.value=v.opacity,v.color&&g.diffuse.value.copy(v.color),v.emissive&&g.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(g.map.value=v.map,t(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,t(v.alphaMap,g.alphaMapTransform)),v.bumpMap&&(g.bumpMap.value=v.bumpMap,t(v.bumpMap,g.bumpMapTransform),g.bumpScale.value=v.bumpScale,v.side===jn&&(g.bumpScale.value*=-1)),v.normalMap&&(g.normalMap.value=v.normalMap,t(v.normalMap,g.normalMapTransform),g.normalScale.value.copy(v.normalScale),v.side===jn&&g.normalScale.value.negate()),v.displacementMap&&(g.displacementMap.value=v.displacementMap,t(v.displacementMap,g.displacementMapTransform),g.displacementScale.value=v.displacementScale,g.displacementBias.value=v.displacementBias),v.emissiveMap&&(g.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,g.emissiveMapTransform)),v.specularMap&&(g.specularMap.value=v.specularMap,t(v.specularMap,g.specularMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest);let A=e.get(v),I=A.envMap,T=A.envMapRotation;I&&(g.envMap.value=I,g.envMapRotation.value.setFromMatrix4(h1.makeRotationFromEuler(T)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(o0),g.reflectivity.value=v.reflectivity,g.ior.value=v.ior,g.refractionRatio.value=v.refractionRatio),v.lightMap&&(g.lightMap.value=v.lightMap,g.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,g.lightMapTransform)),v.aoMap&&(g.aoMap.value=v.aoMap,g.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,g.aoMapTransform))}function o(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,v.map&&(g.map.value=v.map,t(v.map,g.mapTransform))}function a(g,v){g.dashSize.value=v.dashSize,g.totalSize.value=v.dashSize+v.gapSize,g.scale.value=v.scale}function l(g,v,A,I){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.size.value=v.size*A,g.scale.value=I*.5,v.map&&(g.map.value=v.map,t(v.map,g.uvTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,t(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function c(g,v){g.diffuse.value.copy(v.color),g.opacity.value=v.opacity,g.rotation.value=v.rotation,v.map&&(g.map.value=v.map,t(v.map,g.mapTransform)),v.alphaMap&&(g.alphaMap.value=v.alphaMap,t(v.alphaMap,g.alphaMapTransform)),v.alphaTest>0&&(g.alphaTest.value=v.alphaTest)}function u(g,v){g.specular.value.copy(v.specular),g.shininess.value=Math.max(v.shininess,1e-4)}function h(g,v){v.gradientMap&&(g.gradientMap.value=v.gradientMap)}function f(g,v){g.metalness.value=v.metalness,v.metalnessMap&&(g.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,g.metalnessMapTransform)),g.roughness.value=v.roughness,v.roughnessMap&&(g.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,g.roughnessMapTransform)),v.envMap&&(g.envMapIntensity.value=v.envMapIntensity)}function p(g,v,A){g.ior.value=v.ior,v.diffuseRoughness>0&&(g.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),v.sheen>0&&(g.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),g.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(g.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,g.sheenColorMapTransform)),v.sheenRoughnessMap&&(g.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,g.sheenRoughnessMapTransform))),v.clearcoat>0&&(g.clearcoat.value=v.clearcoat,g.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(g.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,g.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(g.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===jn&&g.clearcoatNormalScale.value.negate())),v.dispersion>0&&(g.dispersion.value=v.dispersion),v.retroreflectivity>0&&(g.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(g.iridescence.value=v.iridescence,g.iridescenceIOR.value=v.iridescenceIOR,g.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(g.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,g.iridescenceMapTransform)),v.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),v.transmission>0&&(g.transmission.value=v.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),v.transmissionMap&&(g.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,g.transmissionMapTransform)),g.thickness.value=v.thickness,v.thicknessMap&&(g.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=v.attenuationDistance,g.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(g.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(g.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=v.specularIntensity,g.specularColor.value.copy(v.specularColor),v.specularColorMap&&(g.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,g.specularColorMapTransform)),v.specularIntensityMap&&(g.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,v){v.matcap&&(g.matcap.value=v.matcap)}function y(g,v){let A=e.get(v).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function d1(s,e,t,n){let i={},r={};function o(A,I){let T=I.program;n.uniformBlockBinding(A,T,i[A.id])}function a(A,I){let T=i[A.id];T===void 0&&(m(A),T=l(A),i[A.id]=T,A.addEventListener("dispose",g));let P=I.program;n.updateUBOMapping(A,P);let w=e.render.frame;r[A.id]!==w&&(c(A),r[A.id]=w)}function l(A){let I=s.createBuffer(),T=A.__size,P=A.usage;return s.bindBuffer(s.UNIFORM_BUFFER,I),s.bufferData(s.UNIFORM_BUFFER,T,P),s.bindBuffer(s.UNIFORM_BUFFER,null),I}function c(A){let I=i[A.id],T=A.uniforms,P=A.__cache;s.bindBuffer(s.UNIFORM_BUFFER,I);for(let w=0,x=T.length;w<x;w++){let E=T[w];if(Array.isArray(E))for(let k=0,B=E.length;k<B;k++)u(E[k],w,k,P);else u(E,w,0,P)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(A,I,T,P){if(f(A,I,T,P)===!0){let w=A.__offset,x=A.value;if(Array.isArray(x)){let E=0;for(let k=0;k<x.length;k++){let B=x[k],X=y(B,!0);h(B,A.__data,E),E+=X.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,A.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,A.__data)}}function h(A,I,T){typeof A=="number"||typeof A=="boolean"?I[T]=A:A.isMatrix3?(I[T]=A.elements[0],I[T+1]=A.elements[1],I[T+2]=A.elements[2],I[T+3]=0,I[T+4]=A.elements[3],I[T+5]=A.elements[4],I[T+6]=A.elements[5],I[T+7]=0,I[T+8]=A.elements[6],I[T+9]=A.elements[7],I[T+10]=A.elements[8],I[T+11]=0):ArrayBuffer.isView(A)?I.set(A.subarray(0,I.length-T),T):A.toArray(I,T)}function f(A,I,T,P){let w=A.value,x=I+"_"+T;if(Array.isArray(w)){P[x]===void 0&&(P[x]=[]);let E=P[x],k=!1;for(let B=0;B<w.length;B++)p(w[B],E,B)===!0&&(k=!0);return k}return p(w,P,x)}function p(A,I,T){if(I[T]===void 0)return typeof A=="number"||typeof A=="boolean"?I[T]=A:ArrayBuffer.isView(A)?I[T]=A.slice():I[T]=A.clone(),!0;{let P=I[T];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return I[T]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(P.equals(A)===!1)return P.copy(A),!0}}return!1}function m(A){let I=A.uniforms,T=0,P=16;for(let x=0,E=I.length;x<E;x++){let k=Array.isArray(I[x])?I[x]:[I[x]];for(let B=0,X=k.length;B<X;B++){let Z=k[B],q=Array.isArray(Z.value)?Z.value:[Z.value],K=Array.isArray(I[x])||Array.isArray(Z.value),Y=T;for(let H=0,U=q.length;H<U;H++){let O=q[H],z=y(O,K),ce=T%P,ye=ce%z.boundary,ve=ce+ye;T+=ye,ve!==0&&P-ve<z.storage&&(T+=P-ve),H===0&&(Y=T),T+=z.storage}let ae=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new ae((T-Y)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=Y}}let w=T%P;return w>0&&(T+=P-w),A.__size=T,A.__cache={},this}function y(A,I){let T={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(T.boundary=4,T.storage=4):A.isVector2?(T.boundary=8,T.storage=8):A.isVector3||A.isColor?(T.boundary=16,T.storage=12):A.isVector4?(T.boundary=16,T.storage=16):A.isMatrix3?(T.boundary=16,T.storage=48):A.isMatrix4?(T.boundary=16,T.storage=64):A.isTexture?st("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(T.boundary=16,T.storage=A.byteLength):st("WebGLRenderer: Unsupported uniform value type.",A),I===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function g(A){let I=A.target;I.removeEventListener("dispose",g),s.deleteBuffer(i[I.id]),delete i[I.id],delete r[I.id]}function v(){for(let A in i)s.deleteBuffer(i[A]);i={},r={}}return{bind:o,update:a,dispose:v}}var p1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),os=null;function m1(){return os===null&&(os=new tr(p1,16,16,or,fi),os.name="DFG_LUT",os.minFilter=Jt,os.magFilter=Jt,os.wrapS=yi,os.wrapT=yi,os.generateMipmaps=!1,os.needsUpdate=!0),os}var Ju=class{constructor(e={}){let{canvas:t=xg(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=oi}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let y=p,g=new Set([hu,uu,cu]),v=new Set([oi,zi,Vo,Lr,ou,au]),A=new Uint32Array(4),I=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,w=null,x=[],E=[],k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ss,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,X=!1,Z=null,q=null,K=null,Y=null;this._outputColorSpace=rn;let ae=0,H=0,U=null,O=-1,z=null,ce=new mt,ye=new mt,ve=null,W=new Ie(0),ne=0,be=t.width,fe=t.height,ge=1,Ne=null,rt=null,Xe=new mt(0,0,be,fe),ze=new mt(0,0,be,fe),qe=!1,Q=new nr,pe=new Oc,he=!1,we=!1,xe=new et,Ge=new N,Ve=new mt,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tt=!1;function Mt(){return U===null?ge:1}let V=n;function vn(S,G){return t.getContext(S,G)}let Rt,jt,Ae,Yt,Ke,dt,L,b,j,re,me,Le,Se,se,de,Pe,Ye,F,le,_e,Ee,Ue,ke;try{let S={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",xt,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",Be,!1),V===null){let G="webgl2";if(V=vn(G,S),V===null)throw vn(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ct()}catch(S){throw t.removeEventListener("webglcontextlost",xt,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),ht("WebGLRenderer: "+S.message),S}function ct(){Rt=new AM(V),Rt.init(),Ee=new l1(V,Rt),jt=new mM(V,Rt,e,Ee),Ae=new o1(V,Rt),jt.reversedDepthBuffer&&f&&Ae.buffers.depth.setReversed(!0),q=V.createFramebuffer(),K=V.createFramebuffer(),Y=V.createFramebuffer(),Yt=new CM(V),Ke=new qb,dt=new a1(V,Rt,Ae,Ke,jt,Ee,Yt),L=new TM(B),b=new R_(V),Ue=new dM(V,b),j=new EM(V,b,Yt,Ue),re=new PM(V,j,b,Ue,Yt),F=new IM(V,jt,dt),de=new gM(Ke),me=new Xb(B,L,Rt,jt,Ue,de),Le=new f1(B,Ke),Se=new Kb,se=new e1(Rt),Ye=new fM(B,L,Ae,re,m,l),Pe=new r1(B,re,jt),ke=new d1(V,Yt,jt,Ae),le=new pM(V,Rt,Yt),_e=new RM(V,Rt,Yt),Yt.programs=me.programs,B.capabilities=jt,B.extensions=Rt,B.properties=Ke,B.renderLists=Se,B.shadowMap=Pe,B.state=Ae,B.info=Yt}y!==oi&&(k=new NM(y,t.width,t.height,a,i,r));let Me=new md(B,V);this.xr=Me,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let S=Rt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Rt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(S){S===void 0||S===ge||(ge=S,this.setSize(be,fe,!1))},this.getSize=function(S){return S.set(be,fe)},this.setSize=function(S,G,ie=!0){if(Me.isPresenting){st("WebGLRenderer: Can't change size while VR device is presenting.");return}be=S,fe=G,t.width=Math.floor(S*ge),t.height=Math.floor(G*ge),ie===!0&&(t.style.width=S+"px",t.style.height=G+"px"),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,S,G)},this.getDrawingBufferSize=function(S){return S.set(be*ge,fe*ge).floor()},this.setDrawingBufferSize=function(S,G,ie){be=S,fe=G,ge=ie,t.width=Math.floor(S*ie),t.height=Math.floor(G*ie),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,S,G)},this.setEffects=function(S){if(y===oi){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let G=0;G<S.length;G++)if(S[G].isOutputPass===!0){st("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ce)},this.getViewport=function(S){return S.copy(Xe)},this.setViewport=function(S,G,ie,J){S.isVector4?Xe.set(S.x,S.y,S.z,S.w):Xe.set(S,G,ie,J),Ae.viewport(ce.copy(Xe).multiplyScalar(Mt()).round())},this.getScissor=function(S){return S.copy(ze)},this.setScissor=function(S,G,ie,J){S.isVector4?ze.set(S.x,S.y,S.z,S.w):ze.set(S,G,ie,J),Ae.scissor(ye.copy(ze).multiplyScalar(Mt()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(S){Ae.setScissorTest(qe=S)},this.setOpaqueSort=function(S){Ne=S},this.setTransparentSort=function(S){rt=S},this.getClearColor=function(S){return S.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(S=!0,G=!0,ie=!0){let J=0;if(S){let ee=!1;if(U!==null){let Fe=U.texture.format;ee=g.has(Fe)}if(ee){let Fe=U.texture.type,We=v.has(Fe),Ce=Ye.getClearColor(),Oe=Ye.getClearAlpha(),it=Ce.r,ut=Ce.g,Pt=Ce.b;We?(A[0]=it,A[1]=ut,A[2]=Pt,A[3]=Oe,V.clearBufferuiv(V.COLOR,0,A)):(I[0]=it,I[1]=ut,I[2]=Pt,I[3]=Oe,V.clearBufferiv(V.COLOR,0,I))}else J|=V.COLOR_BUFFER_BIT}G&&(J|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(J|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&V.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),Z=S},this.dispose=function(){t.removeEventListener("webglcontextlost",xt,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),k!==null&&k.dispose(),Ye.dispose(),Se.dispose(),se.dispose(),dt.dispose(),Ke.dispose(),L.dispose(),re.dispose(),j.dispose(),Ue.dispose(),ke.dispose(),me.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",zs),Me.removeEventListener("sessionend",$o),us.stop()};function xt(S){S.preventDefault(),Ca("WebGLRenderer: Context Lost."),X=!0}function Qe(){Ca("WebGLRenderer: Context Restored."),X=!1;let S=Yt.autoReset,G=Pe.enabled,ie=Pe.autoUpdate,J=Pe.needsUpdate,ee=Pe.type;ct(),Yt.autoReset=S,Pe.enabled=G,Pe.autoUpdate=ie,Pe.needsUpdate=J,Pe.type=ee}function Be(S){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function yt(S){let G=S.target;G.removeEventListener("dispose",yt),vt(G)}function vt(S){Rn(S),Ke.remove(S)}function Rn(S){let G=Ke.get(S).programs;G!==void 0&&(G.forEach(function(ie){me.releaseProgram(ie)}),(S.isShaderMaterial||S.isNodeMaterial)&&me.releaseShaderCache(S))}this.renderBufferDirect=function(S,G,ie,J,ee,Fe){G===null&&(G=lt);let We=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Ce=Cl(S,G,ie,J,ee);Ae.setMaterial(J,We);let Oe=ie.index,it=1;if(J.wireframe===!0){if(Oe=j.getWireframeAttribute(ie),Oe===void 0)return;it=2}let ut=ie.drawRange,Pt=ie.attributes.position,je=ut.start*it,bt=(ut.start+ut.count)*it;Fe!==null&&(je=Math.max(je,Fe.start*it),bt=Math.min(bt,(Fe.start+Fe.count)*it)),Oe!==null?(je=Math.max(je,0),bt=Math.min(bt,Oe.count)):Pt!=null&&(je=Math.max(je,0),bt=Math.min(bt,Pt.count));let Kt=bt-je;if(Kt<0||Kt===1/0)return;Ue.setup(ee,J,Ce,ie,Oe);let R,ue=le;if(Oe!==null&&(R=b.get(Oe),ue=_e,ue.setIndex(R)),ee.isMesh)J.wireframe===!0?(Ae.setLineWidth(J.wireframeLinewidth*Mt()),ue.setMode(V.LINES)):ue.setMode(V.TRIANGLES);else if(ee.isLine){let Cn=J.linewidth;Cn===void 0&&(Cn=1),Ae.setLineWidth(Cn*Mt()),ee.isLineSegments?ue.setMode(V.LINES):ee.isLineLoop?ue.setMode(V.LINE_LOOP):ue.setMode(V.LINE_STRIP)}else ee.isPoints?ue.setMode(V.POINTS):ee.isSprite&&ue.setMode(V.TRIANGLES);if(ee.isBatchedMesh)if(Rt.get("WEBGL_multi_draw"))ue.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let Cn=ee._multiDrawStarts,Ze=ee._multiDrawCounts,zn=ee._multiDrawCount,Ot=Oe?b.get(Oe).bytesPerElement:1,mi=Ke.get(J).currentProgram.getUniforms();for(let ln=0;ln<zn;ln++)mi.setValue(V,"_gl_DrawID",ln),ue.render(Cn[ln]/Ot,Ze[ln])}else if(ee.isInstancedMesh)ue.renderInstances(je,Kt,ee.count);else if(ie.isInstancedBufferGeometry){let Cn=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Ze=Math.min(ie.instanceCount,Cn);ue.renderInstances(je,Kt,Ze)}else ue.render(je,Kt)};function hr(S,G,ie,J){Z!==null&&S.isNodeMaterial&&Z.setObject(J,S),he===!0&&de.setState(S,ie,!1),S.transparent===!0&&S.side===gn&&S.forceSinglePass===!1?(S.side=jn,S.needsUpdate=!0,un(S,G,J),S.side=is,S.needsUpdate=!0,un(S,G,J),S.side=gn):un(S,G,J)}this.compile=function(S,G,ie=null){ie===null&&(ie=S),Z!==null&&Z.renderStart(S,G,ie),w=se.get(ie),w.init(G),E.push(w),ie.traverseVisible(function(ee){ee.isLight&&ee.layers.test(G.layers)&&(w.pushLight(ee),ee.castShadow&&w.pushShadow(ee))}),S!==ie&&S.traverseVisible(function(ee){ee.isLight&&ee.layers.test(G.layers)&&(w.pushLight(ee),ee.castShadow&&w.pushShadow(ee))}),w.setupLights(),Z!==null&&Z.updateLights(w.state.lightsArray),we=this.localClippingEnabled,he=de.init(this.clippingPlanes,we),he===!0&&de.setGlobalState(this.clippingPlanes,G),Z!==null&&Pe.render(w.state.shadowsArray,ie,G);let J=new Set;return S.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Fe=ee.material;if(Fe)if(Array.isArray(Fe))for(let We=0;We<Fe.length;We++){let Ce=Fe[We];hr(Ce,ie,G,ee),J.add(Ce)}else hr(Fe,ie,G,ee),J.add(Fe)}),w=E.pop(),Z!==null&&Z.renderEnd(),J},this.compileAsync=function(S,G,ie=null){let J=this.compile(S,G,ie);return new Promise(ee=>{function Fe(){if(J.forEach(function(We){let Oe=Ke.get(We).currentProgram;(Oe===void 0||Oe.isReady())&&J.delete(We)}),J.size===0){ee(S);return}setTimeout(Fe,10)}Rt.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let fr=null;function Jo(S){fr&&fr(S)}function zs(){us.stop()}function $o(){us.start()}let us=new Jg;us.setAnimationLoop(Jo),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(S){fr=S,Me.setAnimationLoop(S),S===null?us.stop():us.start()},Me.addEventListener("sessionstart",zs),Me.addEventListener("sessionend",$o),this.render=function(S,G){if(G!==void 0&&G.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;Z!==null&&Z.renderStart(S,G);let ie=Me.enabled===!0&&Me.isPresenting===!0,J=k!==null&&(U===null||ie)&&k.begin(B,U);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(G),G=Me.getCamera()),S.isScene===!0&&S.onBeforeRender(B,S,G,U),w=se.get(S,E.length),w.init(G),w.state.textureUnits=dt.getTextureUnits(),E.push(w),xe.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?pe.setFromArrayCamera(G):Q.setFromProjectionMatrix(xe,Si,G.reversedDepth),we=this.localClippingEnabled,he=de.init(this.clippingPlanes,we),P=Se.get(S,x.length),P.init(),x.push(P),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let We=B.xr.getDepthSensingMesh();We!==null&&Br(We,G,-1/0,B.sortObjects)}Br(S,G,0,B.sortObjects),P.finish(),Z!==null&&Z.updateLights(w.state.lightsArray),B.sortObjects===!0&&P.sort(Ne,rt),Tt=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,Tt&&Ye.addToRenderList(P,S),this.info.autoReset===!0&&this.info.reset(),he===!0&&de.beginShadows();let ee=w.state.shadowsArray;if(Pe.render(ee,S,G),he===!0&&de.endShadows(),(J&&k.hasRenderPass())===!1){let We=P.opaque,Ce=P.transmissive;if(w.setupLights(),G.isArrayCamera){let Oe=G.cameras;if(Ce.length>0)for(let it=0,ut=Oe.length;it<ut;it++){let Pt=Oe[it];nt(We,Ce,S,Pt)}Tt&&Ye.render(S);for(let it=0,ut=Oe.length;it<ut;it++){let Pt=Oe[it];Rl(P,S,Pt,Pt.viewport)}}else Ce.length>0&&nt(We,Ce,S,G),Tt&&Ye.render(S),Rl(P,S,G)}U!==null&&H===0&&(dt.updateMultisampleRenderTarget(U),dt.updateRenderTargetMipmap(U)),J&&k.end(B),S.isScene===!0&&S.onAfterRender(B,S,G),Ue.resetDefaultState(),O=-1,z=null,E.pop(),E.length>0?(w=E[E.length-1],dt.setTextureUnits(w.state.textureUnits),he===!0&&de.setGlobalState(B.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?P=x[x.length-1]:P=null,Z!==null&&Z.renderEnd()};function Br(S,G,ie,J){if(S.visible===!1)return;if(S.layers.test(G.layers)){if(S.isGroup)ie=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(G);else if(S.isLight)w.pushLight(S),S.castShadow&&w.pushShadow(S);else if(S.isSprite){let We=G.isArrayCamera?pe:Q;if(!S.frustumCulled||S.intersectsFrustum(We)){J&&Ve.setFromMatrixPosition(S.matrixWorld).applyMatrix4(xe);let Ce=re.update(S),Oe=S.material;Oe.visible&&P.push(S,Ce,Oe,ie,Ve.z,null,G)}}else if(S.isMesh||S.isLine||S.isPoints){let We=G.isArrayCamera?pe:Q;if(!S.frustumCulled||S.intersectsFrustum(We)){let Ce=re.update(S),Oe=S.material;if(J&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ve.copy(S.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Ve.copy(Ce.boundingSphere.center)),Ve.applyMatrix4(S.matrixWorld).applyMatrix4(xe)),Array.isArray(Oe)){let it=Ce.groups;for(let ut=0,Pt=it.length;ut<Pt;ut++){let je=it[ut],bt=Oe[je.materialIndex];bt&&bt.visible&&P.push(S,Ce,bt,ie,Ve.z,je,G)}}else Oe.visible&&P.push(S,Ce,Oe,ie,Ve.z,null,G)}}}let Fe=S.children;for(let We=0,Ce=Fe.length;We<Ce;We++)Br(Fe[We],G,ie,J)}function Rl(S,G,ie,J){let{opaque:ee,transmissive:Fe,transparent:We}=S;w.setupLightsView(ie),he===!0&&de.setGlobalState(B.clippingPlanes,ie),J&&Ae.viewport(ce.copy(J)),ee.length>0&&hs(ee,G,ie),Fe.length>0&&hs(Fe,G,ie),We.length>0&&hs(We,G,ie),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function nt(S,G,ie,J){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[J.id]===void 0){let je=Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[J.id]=new An(1,1,{generateMipmaps:!0,type:je?fi:oi,minFilter:En,samples:Math.max(4,jt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Nt.workingColorSpace})}let Fe=w.state.transmissionRenderTarget[J.id],We=J.viewport||ce;Fe.setSize(We.z*B.transmissionResolutionScale,We.w*B.transmissionResolutionScale);let Ce=B.getRenderTarget(),Oe=B.getActiveCubeFace(),it=B.getActiveMipmapLevel();B.setRenderTarget(Fe),B.getClearColor(W),ne=B.getClearAlpha(),ne<1&&B.setClearColor(16777215,.5),B.clear(),Tt&&Ye.render(ie);let ut=B.toneMapping;B.toneMapping=ss;let Pt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),w.setupLightsView(J),he===!0&&de.setGlobalState(B.clippingPlanes,J),hs(S,ie,J),dt.updateMultisampleRenderTarget(Fe),dt.updateRenderTargetMipmap(Fe),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let bt=0,Kt=G.length;bt<Kt;bt++){let R=G[bt],{object:ue,geometry:Cn,material:Ze,group:zn}=R;if(Ze.side===gn&&ue.layers.test(J.layers)){let Ot=Ze.side;Ze.side=jn,Ze.needsUpdate=!0,ks(ue,ie,J,Cn,Ze,zn),Ze.side=Ot,Ze.needsUpdate=!0,je=!0}}je===!0&&(dt.updateMultisampleRenderTarget(Fe),dt.updateRenderTargetMipmap(Fe))}B.setRenderTarget(Ce,Oe,it),B.setClearColor(W,ne),Pt!==void 0&&(J.viewport=Pt),B.toneMapping=ut}function hs(S,G,ie){let J=G.isScene===!0?G.overrideMaterial:null;for(let ee=0,Fe=S.length;ee<Fe;ee++){let We=S[ee],{object:Ce,geometry:Oe,group:it}=We,ut=We.material;ut.allowOverride===!0&&J!==null&&(ut=J),Ce.layers.test(ie.layers)&&ks(Ce,G,ie,Oe,ut,it)}}function ks(S,G,ie,J,ee,Fe){Z!==null&&ee.isNodeMaterial&&Z.setObject(S,ee),S.onBeforeRender(B,G,ie,J,ee,Fe),S.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),ee.onBeforeRender(B,G,ie,J,S,Fe),ee.transparent===!0&&ee.side===gn&&ee.forceSinglePass===!1?(ee.side=jn,ee.needsUpdate=!0,B.renderBufferDirect(ie,G,J,ee,S,Fe),ee.side=is,ee.needsUpdate=!0,B.renderBufferDirect(ie,G,J,ee,S,Fe),ee.side=gn):B.renderBufferDirect(ie,G,J,ee,S,Fe),S.onAfterRender(B,G,ie,J,ee,Fe)}function Gs(S){let G=0;for(let ie of S)ie.texture!==null&&G++;return G}function un(S,G,ie){G.isScene!==!0&&(G=lt);let J=Ke.get(S),ee=w.state.lights,Fe=w.state.shadowsArray,We=ee.state.version,Ce=me.getParameters(S,ee.state,Fe,G,ie,w.state.lightProbeGridArray),Oe=me.getProgramCacheKey(Ce),it=J.programs;J.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?G.environment:null,J.fog=G.fog;let ut=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;J.envMap=L.get(S.envMap||J.environment,ut),J.envMapRotation=J.environment!==null&&S.envMap===null?G.environmentRotation:S.envMapRotation,it===void 0&&(S.addEventListener("dispose",yt),it=new Map,J.programs=it,J.programVariants=new Map);let Pt=it.get(Oe);if(Pt!==void 0){if(J.currentProgram===Pt&&J.lightsStateVersion===We)return dr(S,Ce),Pt}else Ce.uniforms=me.getUniforms(S),Z!==null&&S.isNodeMaterial&&Z.build(S,ie,Ce),S.onBeforeCompile(Ce,B),Pt=me.acquireProgram(Ce,Oe),it.set(Oe,Pt),J.uniforms=Ce.uniforms;let je=J.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(je.clippingPlanes=de.uniform),dr(S,Ce),J.needsLights=Hs(S),J.lightsStateVersion=We,J.needsLights&&(je.ambientLightColor.value=ee.state.ambient,je.sunLights.value=ee.state.sun,je.sunLightShadows.value=ee.state.sunShadow,je.directionalLights.value=ee.state.directional,je.directionalLightShadows.value=ee.state.directionalShadow,je.spotLights.value=ee.state.spot,je.spotLightShadows.value=ee.state.spotShadow,je.rectAreaLights.value=ee.state.rectArea,je.ltc_1.value=ee.state.rectAreaLTC1,je.ltc_2.value=ee.state.rectAreaLTC2,je.pointLights.value=ee.state.point,je.pointLightShadows.value=ee.state.pointShadow,je.hemisphereLights.value=ee.state.hemi,je.sunShadowMatrix.value=ee.state.sunShadowMatrix,je.sunShadowCascade.value=ee.state.sunShadowCascade,je.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,je.spotLightMatrix.value=ee.state.spotLightMatrix,je.spotLightMap.value=ee.state.spotLightMap,je.pointShadowMatrix.value=ee.state.pointShadowMatrix),J.numLightProbeGrids=Gs(w.state.lightProbeGridArray),J.currentProgram=Pt,J.uniformsList=null,Pt}function Gi(S,G,ie,J,ee){let Fe=Ke.get(S),We=Fe.currentProgram.id+","+J+","+ee,Ce=Fe.programVariants.get(We);return Ce===void 0?(Ce=un(S,G,ie),Fe.programVariants.set(We,Ce)):(Fe.currentProgram=Ce,Fe.uniformsList=null,Fe.outputColorSpace=J,Fe.toneMapping=ee),Ce}function Vs(S){if(S.uniformsList===null){let G=S.currentProgram.getUniforms();S.uniformsList=Wo.seqWithValue(G.seq,S.uniforms)}return S.uniformsList}function dr(S,G){let ie=Ke.get(S);ie.outputColorSpace=G.outputColorSpace,ie.batching=G.batching,ie.batchingColor=G.batchingColor,ie.instancing=G.instancing,ie.instancingColor=G.instancingColor,ie.instancingMorph=G.instancingMorph,ie.skinning=G.skinning,ie.morphTargets=G.morphTargets,ie.morphNormals=G.morphNormals,ie.morphColors=G.morphColors,ie.morphTargetsCount=G.morphTargetsCount,ie.numClippingPlanes=G.numClippingPlanes,ie.numIntersection=G.numClipIntersection,ie.vertexAlphas=G.vertexAlphas,ie.vertexTangents=G.vertexTangents,ie.toneMapping=G.toneMapping}function Cl(S,G,ie,J,ee){G.isScene!==!0&&(G=lt),dt.resetTextureUnits();let Fe=G.fog,We=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?G.environment:null,Ce=U===null?B.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Nt.workingColorSpace,Oe=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,it=L.get(J.envMap||We,Oe),ut=J.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,Pt=!!ie.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),je=!!ie.morphAttributes.position,bt=!!ie.morphAttributes.normal,Kt=!!ie.morphAttributes.color,R=ss;J.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(R=B.toneMapping);let ue=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Cn=ue!==void 0?ue.length:0,Ze=Ke.get(J),zn=w.state.lights;if(he===!0&&(we===!0||S!==z)){let kt=S===z&&J.id===O;de.setState(J,S,kt)}let Ot=!1,mi=!1;J.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==zn.state.version||ee.isBatchedMesh&&Ze.batching===!1||!ee.isBatchedMesh&&Ze.batching===!0||ee.isBatchedMesh&&Ze.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Ze.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Ze.instancing===!1||!ee.isInstancedMesh&&Ze.instancing===!0||ee.isSkinnedMesh&&Ze.skinning===!1||!ee.isSkinnedMesh&&Ze.skinning===!0||ee.isInstancedMesh&&Ze.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Ze.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Ze.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Ze.instancingMorph===!1&&ee.morphTexture!==null||Ze.envMap!==it||J.fog===!0&&Ze.fog!==Fe||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==de.numPlanes||Ze.numIntersection!==de.numIntersection)||Ze.vertexAlphas!==ut||Ze.vertexTangents!==Pt||Ze.morphTargets!==je||Ze.morphNormals!==bt||Ze.morphColors!==Kt||Ze.morphTargetsCount!==Cn||Ze.numLightProbeGrids!==Gs(w.state.lightProbeGridArray)?Ot=!0:(Ze.outputColorSpace!==Ce||Ze.toneMapping!==R)&&(mi=!0):(Ot=!0,Ze.__version=J.version);let ln=Ze.currentProgram;(Ot===!0||mi===!0)&&(ln=mi===!0?Gi(J,G,ee,Ce,R):un(J,G,ee),Z&&J.isNodeMaterial&&Z.onUpdateProgram(J,ln,Ze));let ai=!1,fn=!1,Xn=!1,pt=ln.getUniforms(),hn=Ze.uniforms;if(Ae.useProgram(ln.program)&&(ai=!0,fn=!0,Xn=!0),J.id!==O&&(O=J.id,fn=!0),ai||z!==S){Ae.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),pt.setValue(V,"projectionMatrix",S.projectionMatrix),pt.setValue(V,"viewMatrix",S.matrixWorldInverse);let dn=pt.map.cameraPosition;dn!==void 0&&dn.setValue(V,Ge.setFromMatrixPosition(S.matrixWorld)),jt.logarithmicDepthBuffer&&pt.setValue(V,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&pt.setValue(V,"isOrthographic",S.isOrthographicCamera===!0),z!==S&&(z=S,fn=!0,Xn=!0)}if(Ze.needsLights&&(zn.state.sunShadowMap.length>0&&pt.setValue(V,"sunShadowMap",zn.state.sunShadowMap,dt),zn.state.directionalShadowMap.length>0&&pt.setValue(V,"directionalShadowMap",zn.state.directionalShadowMap,dt),zn.state.spotShadowMap.length>0&&pt.setValue(V,"spotShadowMap",zn.state.spotShadowMap,dt),zn.state.pointShadowMap.length>0&&pt.setValue(V,"pointShadowMap",zn.state.pointShadowMap,dt)),ee.isSkinnedMesh){pt.setOptional(V,ee,"bindMatrix"),pt.setOptional(V,ee,"bindMatrixInverse");let kt=ee.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),pt.setValue(V,"boneTexture",kt.boneTexture,dt))}ee.isBatchedMesh&&(pt.setOptional(V,ee,"batchingTexture"),pt.setValue(V,"batchingTexture",ee._matricesTexture,dt),pt.setOptional(V,ee,"batchingIdTexture"),pt.setValue(V,"batchingIdTexture",ee._indirectTexture,dt),pt.setOptional(V,ee,"batchingColorTexture"),ee._colorsTexture!==null&&pt.setValue(V,"batchingColorTexture",ee._colorsTexture,dt));let In=ie.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&F.update(ee,ie,ln),(fn||Ze.receiveShadow!==ee.receiveShadow)&&(Ze.receiveShadow=ee.receiveShadow,pt.setValue(V,"receiveShadow",ee.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&G.environment!==null&&(hn.envMapIntensity.value=G.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=m1()),fn){if(pt.setValue(V,"toneMappingExposure",B.toneMappingExposure),Ze.needsLights&&zr(hn,Xn),Fe&&J.fog===!0&&Le.refreshFogUniforms(hn,Fe),Le.refreshMaterialUniforms(hn,J,ge,fe,w.state.transmissionRenderTarget[S.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let kt=T,dn=0;for(let ei of w.state.lightProbeGridArray)ei.texture!==null&&(kt.textures[dn]=ei.texture,kt.min[dn]=ei.boundingBox.min,kt.max[dn]=ei.boundingBox.max,kt.resolution[dn]=ei.resolution,kt.intensity[dn]=ei.intensity,dn++);for(let ei in kt)kt[ei].length=dn;hn.probesSH.value=kt.textures,hn.probesMin.value=kt.min,hn.probesMax.value=kt.max,hn.probesResolution.value=kt.resolution,hn.probesIntensity.value=kt.intensity}Wo.upload(V,Vs(Ze),hn,dt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Wo.upload(V,Vs(Ze),hn,dt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&pt.setValue(V,"center",ee.center),pt.setValue(V,"modelViewMatrix",ee.modelViewMatrix),pt.setValue(V,"normalMatrix",ee.normalMatrix),pt.setValue(V,"modelMatrix",ee.matrixWorld),J.uniformsGroups!==void 0){let kt=J.uniformsGroups;for(let dn=0,ei=kt.length;dn<ei;dn++){let Il=kt[dn];ke.update(Il,ln),ke.bind(Il,ln)}}return ln}function zr(S,G){S.ambientLightColor.needsUpdate=G,S.sunLights.needsUpdate=G,S.sunLightShadows.needsUpdate=G,S.directionalLights.needsUpdate=G,S.directionalLightShadows.needsUpdate=G,S.pointLights.needsUpdate=G,S.pointLightShadows.needsUpdate=G,S.spotLights.needsUpdate=G,S.spotLightShadows.needsUpdate=G,S.rectAreaLights.needsUpdate=G,S.hemisphereLights.needsUpdate=G}function Hs(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(S,G,ie){let J=Ke.get(S);J.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ke.get(S.texture).__webglTexture=G,Ke.get(S.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ie,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,G){let ie=Ke.get(S);ie.__webglFramebuffer=G,ie.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(S,G=0,ie=0){U=S,ae=G,H=ie;let J=null,ee=!1,Fe=!1;if(S){let Ce=Ke.get(S);if(Ce.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(V.FRAMEBUFFER,Ce.__webglFramebuffer),ce.copy(S.viewport),ye.copy(S.scissor),ve=S.scissorTest,Ae.viewport(ce),Ae.scissor(ye),Ae.setScissorTest(ve),O=-1;return}else if(Ce.__webglFramebuffer===void 0)dt.setupRenderTarget(S);else if(Ce.__hasExternalTextures)dt.rebindTextures(S,Ke.get(S.texture).__webglTexture,Ke.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ut=S.depthTexture;if(Ce.__boundDepthTexture!==ut){if(ut!==null&&Ke.has(ut)&&(S.width!==ut.image.width||S.height!==ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(S)}}let Oe=S.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Fe=!0);let it=Ke.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(it[G])?J=it[G][ie]:J=it[G],ee=!0):S.samples>0&&dt.useMultisampledRTT(S)===!1?J=Ke.get(S).__webglMultisampledFramebuffer:Array.isArray(it)?J=it[ie]:J=it,ce.copy(S.viewport),ye.copy(S.scissor),ve=S.scissorTest}else ce.copy(Xe).multiplyScalar(ge).round(),ye.copy(ze).multiplyScalar(ge).round(),ve=qe;if(ie!==0&&(J=q),Ae.bindFramebuffer(V.FRAMEBUFFER,J)&&Ae.drawBuffers(S,J),Ae.viewport(ce),Ae.scissor(ye),Ae.setScissorTest(ve),ee){let Ce=Ke.get(S.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ce.__webglTexture,ie)}else if(Fe){let Ce=G;for(let Oe=0;Oe<S.textures.length;Oe++){let it=Ke.get(S.textures[Oe]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Oe,it.__webglTexture,ie,Ce)}}else if(S!==null&&ie!==0){let Ce=Ke.get(S.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ce.__webglTexture,ie)}O=-1};function kr(S){let G=Ke.get(S);return(G.__readFormat!==S.format||G.__readType!==S.type)&&(G.__readFormat=S.format,G.__readType=S.type,G.__formatReadable=jt.textureFormatReadable(S.format),G.__typeReadable=jt.textureTypeReadable(S.type)),G}this.readRenderTargetPixels=function(S,G,ie,J,ee,Fe,We,Ce=0){if(!(S&&S.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Ke.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&We!==void 0&&(Oe=Oe[We]),Array.isArray(Oe)&&(Oe=Oe[0]),Oe){let it=Ae.getBoundFramebuffer(V.READ_FRAMEBUFFER);Ae.bindFramebuffer(V.READ_FRAMEBUFFER,Oe);try{let ut=S.textures[Ce],Pt=ut.format,je=ut.type;S.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ce);let bt=kr(ut);if(bt.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=S.width-J&&ie>=0&&ie<=S.height-ee&&V.readPixels(G,ie,J,ee,Ee.convert(Pt),Ee.convert(je),Fe)}finally{Ae.bindFramebuffer(V.READ_FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(S,G,ie,J,ee,Fe,We,Ce=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Ke.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&We!==void 0&&(Oe=Oe[We]),Array.isArray(Oe)&&(Oe=Oe[0]),Oe)if(G>=0&&G<=S.width-J&&ie>=0&&ie<=S.height-ee){let it=Ae.getBoundFramebuffer(V.READ_FRAMEBUFFER);Ae.bindFramebuffer(V.READ_FRAMEBUFFER,Oe);let ut=S.textures[Ce],Pt=ut.format,je=ut.type;S.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ce);let bt=kr(ut);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Kt),V.bufferData(V.PIXEL_PACK_BUFFER,Fe.byteLength,V.STREAM_READ),V.readPixels(G,ie,J,ee,Ee.convert(Pt),Ee.convert(je),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),Ae.bindFramebuffer(V.READ_FRAMEBUFFER,it);let R=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await _g(V,R,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Kt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Fe),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Kt),V.deleteSync(R),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,G=null,ie=0){let J=Math.pow(2,-ie),ee=Math.floor(S.image.width*J),Fe=Math.floor(S.image.height*J),We=G!==null?G.x:0,Ce=G!==null?G.y:0;dt.setTexture2D(S,0),Ae.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,ie,0,0,We,Ce,ee,Fe),Ae.unbindTexture()},this.copyTextureToTexture=function(S,G,ie=null,J=null,ee=0,Fe=0){let We,Ce,Oe,it,ut,Pt,je,bt,Kt,R=S.isCompressedTexture?S.mipmaps[Fe]:S.image;if(ie!==null)We=ie.max.x-ie.min.x,Ce=ie.max.y-ie.min.y,Oe=ie.isBox3?ie.max.z-ie.min.z:1,it=ie.min.x,ut=ie.min.y,Pt=ie.isBox3?ie.min.z:0;else{let pt=Math.pow(2,-ee);We=Math.floor(S.width*pt),Ce=Math.floor(S.height*pt),S.isDataArrayTexture?Oe=R.depth:S.isData3DTexture?Oe=Math.floor(R.depth*pt):Oe=1,it=0,ut=0,Pt=0}J!==null?(je=J.x,bt=J.y,Kt=J.z):(je=0,bt=0,Kt=0);let ue=Ee.convert(G.format),Cn=Ee.convert(G.type),Ze;G.isData3DTexture?(dt.setTexture3D(G,0),Ze=V.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(dt.setTexture2DArray(G,0),Ze=V.TEXTURE_2D_ARRAY):(dt.setTexture2D(G,0),Ze=V.TEXTURE_2D),Ae.activeTexture(V.TEXTURE0),Ae.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,G.flipY),Ae.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Ae.pixelStorei(V.UNPACK_ALIGNMENT,G.unpackAlignment);let zn=Ae.getParameter(V.UNPACK_ROW_LENGTH),Ot=Ae.getParameter(V.UNPACK_IMAGE_HEIGHT),mi=Ae.getParameter(V.UNPACK_SKIP_PIXELS),ln=Ae.getParameter(V.UNPACK_SKIP_ROWS),ai=Ae.getParameter(V.UNPACK_SKIP_IMAGES);Ae.pixelStorei(V.UNPACK_ROW_LENGTH,R.width),Ae.pixelStorei(V.UNPACK_IMAGE_HEIGHT,R.height),Ae.pixelStorei(V.UNPACK_SKIP_PIXELS,it),Ae.pixelStorei(V.UNPACK_SKIP_ROWS,ut),Ae.pixelStorei(V.UNPACK_SKIP_IMAGES,Pt);let fn=S.isDataArrayTexture||S.isData3DTexture,Xn=G.isDataArrayTexture||G.isData3DTexture;if(S.isDepthTexture){let pt=Ke.get(S),hn=Ke.get(G),In=Ke.get(pt.__renderTarget),kt=Ke.get(hn.__renderTarget);Ae.bindFramebuffer(V.READ_FRAMEBUFFER,In.__webglFramebuffer),Ae.bindFramebuffer(V.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let dn=0;dn<Oe;dn++)fn&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ke.get(S).__webglTexture,ee,Pt+dn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ke.get(G).__webglTexture,Fe,Kt+dn)),V.blitFramebuffer(it,ut,it+We,ut+Ce,je,bt,je+We,bt+Ce,V.DEPTH_BUFFER_BIT,V.NEAREST);Ae.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(ee!==0||S.isRenderTargetTexture||Ke.has(S)){let pt=Ke.get(S),hn=Ke.get(G);Ae.bindFramebuffer(V.READ_FRAMEBUFFER,K),Ae.bindFramebuffer(V.DRAW_FRAMEBUFFER,Y);for(let In=0;In<Oe;In++)fn?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,pt.__webglTexture,ee,Pt+In):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,pt.__webglTexture,ee),Xn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,hn.__webglTexture,Fe,Kt+In):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,hn.__webglTexture,Fe),ee!==0?V.blitFramebuffer(it,ut,it+We,ut+Ce,je,bt,je+We,bt+Ce,V.COLOR_BUFFER_BIT,V.NEAREST):Xn?V.copyTexSubImage3D(Ze,Fe,je,bt,Kt+In,it,ut,We,Ce):V.copyTexSubImage2D(Ze,Fe,je,bt,it,ut,We,Ce);Ae.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Xn?S.isDataTexture||S.isData3DTexture?V.texSubImage3D(Ze,Fe,je,bt,Kt,We,Ce,Oe,ue,Cn,R.data):G.isCompressedArrayTexture?V.compressedTexSubImage3D(Ze,Fe,je,bt,Kt,R.width,R.height,Oe,ue,R.data):V.texSubImage3D(Ze,Fe,je,bt,Kt,We,Ce,Oe,ue,Cn,R):S.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Fe,je,bt,We,Ce,ue,Cn,R.data):S.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Fe,je,bt,R.width,R.height,ue,R.data):V.texSubImage2D(V.TEXTURE_2D,Fe,je,bt,We,Ce,ue,Cn,R);Ae.pixelStorei(V.UNPACK_ROW_LENGTH,zn),Ae.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ot),Ae.pixelStorei(V.UNPACK_SKIP_PIXELS,mi),Ae.pixelStorei(V.UNPACK_SKIP_ROWS,ln),Ae.pixelStorei(V.UNPACK_SKIP_IMAGES,ai),Fe===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&V.generateMipmap(Ze),Ae.unbindTexture()},this.initRenderTarget=function(S){Ke.get(S).__webglFramebuffer===void 0&&dt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?dt.setTextureCube(S,0):S.isData3DTexture?dt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?dt.setTexture2DArray(S,0):dt.setTexture2D(S,0),Ae.unbindTexture()},this.resetState=function(){ae=0,H=0,U=null,Ae.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Nt._getUnpackColorSpace()}};var g1=new Float64Array(1),lE=new Int32Array(g1.buffer);function gd(s,e){if(e===Xf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ho||e===pl){let t=s.getIndex();if(t===null){let r=[],o=s.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Ho)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function a0(s){let e=new Map,t=new Map,n=s.clone();return l0(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function l0(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)l0(s.children[n],e.children[n],t)}var Ls=class extends ns{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new bd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new Qu(t,Dt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Qu(t,Dt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Od(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Cs.extractUrlBase(e);o=Cs.resolveURL(c,this.path)}else o=Cs.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Do(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===d0){try{o[Dt.KHR_BINARY_GLTF]=new Bd(e)}catch(h){i&&i(h);return}r=JSON.parse(o[Dt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Xd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case Dt.KHR_MATERIALS_UNLIT:o[h]=new Sd;break;case Dt.KHR_DRACO_MESH_COMPRESSION:o[h]=new zd(r,this.dracoLoader);break;case Dt.KHR_TEXTURE_TRANSFORM:o[h]=new kd;break;case Dt.KHR_MESH_QUANTIZATION:o[h]=new Gd;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function x1(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function xn(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},yd=class{constructor(e){this.parser=e,this.name=Dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ie(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Zn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new tl(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new el(u),c.distance=h;break;case"spot":c=new Qa(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ls(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Sd=class{constructor(){this.name=Dt.KHR_MATERIALS_UNLIT}getMaterialType(){return es}extendParams(e,t,n){let i=[];e.color=new Ie(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Zn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,rn))}return Promise.all(i)}},Md=class{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=xn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},bd=class{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return xn(this.parser,e,this.name)!==null?$n:null}extendMaterialParams(e,t){let n=xn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Te(r,r)}return Promise.all(i)}},wd=class{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return xn(this.parser,e,this.name)!==null?$n:null}extendMaterialParams(e,t){let n=xn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Td=class{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return xn(this.parser,e,this.name)!==null?$n:null}extendMaterialParams(e,t){let n=xn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Ad=class{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return xn(this.parser,e,this.name)!==null?$n:null}extendMaterialParams(e,t){let n=xn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Ed=class{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_SHEEN}getMaterialType(e){return xn(this.parser,e,this.name)!==null?$n:null}extendMaterialParams(e,t){let n=xn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Zn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,rn)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Rd=class{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return xn(this.parser,e,this.name)!==null?$n:null}extendMaterialParams(e,t){let n=xn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Cd=class{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_VOLUME}getMaterialType(e){return xn(this.parser,e,this.name)!==null?$n:null}extendMaterialParams(e,t){let n=xn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(r[0],r[1],r[2],Zn),Promise.all(i)}},Id=class{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_IOR}getMaterialType(e){return xn(this.parser,e,this.name)!==null?$n:null}extendMaterialParams(e,t){let n=xn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Pd=class{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return xn(this.parser,e,this.name)!==null?$n:null}extendMaterialParams(e,t){let n=xn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ie().setRGB(r[0],r[1],r[2],Zn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,rn)),Promise.all(i)}},Ld=class{constructor(e){this.parser=e,this.name=Dt.EXT_MATERIALS_BUMP}getMaterialType(e){return xn(this.parser,e,this.name)!==null?$n:null}extendMaterialParams(e,t){let n=xn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Nd=class{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return xn(this.parser,e,this.name)!==null?$n:null}extendMaterialParams(e,t){let n=xn(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Dd=class{constructor(e){this.parser=e,this.name=Dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Ud=class{constructor(e){this.parser=e,this.name=Dt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Fd=class{constructor(e){this.parser=e,this.name=Dt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Qu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(p),u,h,f,i.mode,i.filter),p})})}else return null}},Od=class{constructor(e){this.name=Dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Ai.TRIANGLES&&c.mode!==Ai.TRIANGLE_STRIP&&c.mode!==Ai.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,p=[];for(let m of h){let y=new et,g=new N,v=new mn,A=new N(1,1,1),I=new Da(m.geometry,m.material,f);for(let P=0;P<f;P++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,P),l.ROTATION&&v.fromBufferAttribute(l.ROTATION,P),l.SCALE&&A.fromBufferAttribute(l.SCALE,P),I.setMatrixAt(P,y.compose(g,v,A));let T=null;for(let P in l)if(P==="_COLOR_0"){let w=l[P];I.instanceColor=new bs(w.array,w.itemSize,w.normalized)}else if(P!=="TRANSLATION"&&P!=="ROTATION"&&P!=="SCALE"){if(T===null){let x=I.geometry;T=new Dn,T.name=x.name;for(let E in x.attributes)T.setAttribute(E,x.attributes[E]);for(let E in x.morphAttributes)T.morphAttributes[E]=x.morphAttributes[E];x.index!==null&&T.setIndex(x.index),T.morphTargetsRelative=x.morphTargetsRelative;for(let E of x.groups)T.addGroup(E.start,E.count,E.materialIndex);x.boundingBox!==null&&(T.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(T.boundingSphere=x.boundingSphere.clone()),T.drawRange.start=x.drawRange.start,T.drawRange.count=x.drawRange.count,T.userData=Object.assign({},x.userData),I.geometry=T}let w=l[P];T.setAttribute(P,new bs(w.array,w.itemSize,w.normalized))}bn.prototype.copy.call(I,m),this.parser.assignFinalMaterial(I),p.push(I)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},d0="glTF",_l=12,c0={JSON:1313821514,BIN:5130562},Bd=class{constructor(e){this.name=Dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,_l),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==d0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-_l,r=new DataView(e,_l),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===c0.JSON){let c=new Uint8Array(e,_l+o,a);this.content=n.decode(c)}else if(l===c0.BIN){let c=_l+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},zd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Hd[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Hd[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],p=Yo[f.componentType];c[h]=p.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(p){for(let m in p.attributes){let y=p.attributes[m],g=l[m];g!==void 0&&(y.normalized=g)}h(p)},a,c,Zn,f)})})}},kd=class{constructor(){this.name=Dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Gd=class{constructor(){this.name=Dt.KHR_MESH_QUANTIZATION}},eh=class extends ts{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,h=(n-t)/u,f=h*h,p=f*h,m=e*c,y=m-c,g=-2*p+3*f,v=p-f,A=1-g,I=v-f+h;for(let T=0;T!==a;T++){let P=o[y+T+a],w=o[y+T+l]*u,x=o[m+T+a],E=o[m+T]*u;r[T]=A*P+I*w+g*x+v*E}return r}},v1=new mn,Vd=class extends eh{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return v1.fromArray(r).normalize().toArray(r),r}},Ai={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Yo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},u0={9728:Qt,9729:Jt,9984:Go,9985:su,9986:al,9987:En},h0={33071:yi,33648:xo,10497:$i},xd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Hd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ar={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},_1={CUBICSPLINE:void 0,LINEAR:Ar,STEP:Tr},vd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function y1(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ir({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:is})),s.DefaultMaterial}function Dr(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ls(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function S1(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function M1(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function b1(s){let e,t=s.extensions&&s.extensions[Dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+_d(t.attributes):e=s.indices+":"+_d(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+_d(s.targets[n]);return e}function _d(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Wd(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function w1(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var T1=new et,Xd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new x1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?(this.textureLoader=new $a(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new nl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Do(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Dr(r,a,i),ls(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Dt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Cs.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=xd[i.type],a=Yo[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Mn(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=xd[i.type],c=Yo[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,y,g;if(p&&p!==h){let v=Math.floor(f/p),A="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+v+":"+i.count,I=t.cache.get(A);I||(y=new c(a,v*p,i.count*p/u),I=new Ao(y,p/u),t.cache.add(A,I)),g=new Eo(I,l,f%p/u,m)}else a===null?y=new c(i.count*l):y=new c(a,f,i.count*l),g=new Mn(y,l,m);if(i.sparse!==void 0){let v=xd.SCALAR,A=Yo[i.sparse.indices.componentType],I=i.sparse.indices.byteOffset||0,T=i.sparse.values.byteOffset||0,P=new A(o[1],I,i.sparse.count*v),w=new c(o[2],T,i.sparse.count*l);a!==null&&(g=new Mn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let x=0,E=P.length;x<E;x++){let k=P[x];if(g.setX(k,w[x*l]),l>=2&&g.setY(k,w[x*l+1]),l>=3&&g.setZ(k,w[x*l+2]),l>=4&&g.setW(k,w[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=u0[f.magFilter]||Jt,u.minFilter=u0[f.minFilter]||En,u.wrapS=h0[f.wrapS]||$i,u.wrapT=h0[f.wrapT]||$i,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Qt&&u.minFilter!==Jt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(p,m){t.parse(f,p,m)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let p=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(p),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(f){return new Promise(function(p,m){let y=p;t.isImageBitmapLoader===!0&&(y=function(g){let v=new on(g);v.needsUpdate=!0,p(v)}),t.load(Cs.resolveURL(f,r.path),y,void 0,m)})})}let h=u.then(function(f){return c===!0&&a.revokeObjectURL(l),ls(f,o),f.userData.mimeType=o.mimeType||w1(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Dt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Dt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Dt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Io,ii.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Co,ii.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ir}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Dt.KHR_MATERIALS_UNLIT]){let h=i[Dt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Ie(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Zn),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,rn)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=gn);let u=r.alphaMode||vd.OPAQUE;if(u===vd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===vd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==es&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Te(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==es&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==es){let h=r.emissiveFactor;a.emissive=new Ie().setRGB(h[0],h[1],h[2],Zn)}return r.emissiveTexture!==void 0&&o!==es&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,rn)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),ls(h,r),t.associations.set(h,{materials:e}),r.extensions&&Dr(i,h,r),h})}createUniqueName(e){let t=sn.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return f0(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=b1(c),h=i[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[Dt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=f0(new Dn,c,t),c.mode===Ai.TRIANGLE_STRIP?f=f.then(p=>gd(p,pl)):c.mode===Ai.TRIANGLE_FAN&&(f=f.then(p=>gd(p,Ho))),i[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?y1(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let p=0,m=u.length;p<m;p++){let y=u[p],g=o[p],v,A=c[p];if(g.mode===Ai.TRIANGLES||g.mode===Ai.TRIANGLE_STRIP||g.mode===Ai.TRIANGLE_FAN||g.mode===void 0){let I=r.isSkinnedMesh===!0,T=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");I&&T===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),v=I&&T?new La(y,A):new At(y,A),v.isSkinnedMesh===!0&&v.normalizeSkinWeights()}else if(g.mode===Ai.LINES)v=new Ua(y,A);else if(g.mode===Ai.LINE_STRIP)v=new Rr(y,A);else if(g.mode===Ai.LINE_LOOP)v=new Fa(y,A);else if(g.mode===Ai.POINTS)v=new ir(y,A);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(v.geometry.morphAttributes).length>0&&M1(v,r),v.name=t.createUniqueName(r.name||"mesh_"+e),ls(v,r),g.extensions&&Dr(i,v,g),t.assignFinalMaterial(v),h.push(v)}for(let p=0,m=h.length;p<m;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&Dr(i,h[0],r),h[0];let f=new Nn;r.extensions&&Dr(i,f,r),t.associations.set(f,{meshes:e});for(let p=0,m=h.length;p<m;p++)f.add(h[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ln(Wu.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new wi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ls(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new et;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Na(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let p=i.channels[h],m=i.samplers[p.sampler],y=p.target,g=y.node,v=i.parameters!==void 0?i.parameters[m.input]:m.input,A=i.parameters!==void 0?i.parameters[m.output]:m.output;y.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",v)),l.push(this.getDependency("accessor",A)),c.push(m),u.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],p=h[1],m=h[2],y=h[3],g=h[4],v=[];for(let I=0,T=f.length;I<T;I++){let P=f[I],w=p[I],x=m[I],E=y[I],k=g[I];if(P===void 0)continue;P.updateMatrix&&P.updateMatrix();let B=n._createAnimationTracks(P,w,x,E,k);if(B)for(let X=0;X<B.length;X++)v.push(B[X])}let A=new Ja(r,void 0,v);return ls(A,i),A})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,T1)});for(let p=0,m=h.length;p<m;p++)u.add(h[p]);if(u.userData.pivot!==void 0&&h.length>0){let p=u.userData.pivot,m=h[0];u.pivot=new N().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Ro:c.length>1?u=new Nn:c.length===1?u=c[0]:u=new bn,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),ls(u,r),r.extensions&&Dr(n,u,r),r.matrix!==void 0){let h=new et;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Nn;n.name&&(r.name=i.createUniqueName(n.name)),ls(r,n),n.extensions&&Dr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let f=l[u];f.parent!==null?r.add(a0(f)):r.add(f)}let c=u=>{let h=new Map;for(let[f,p]of i.associations)(f instanceof ii||f instanceof on)&&h.set(f,p);return u.traverse(f=>{let p=i.associations.get(f);p!=null&&h.set(f,p)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}ar[r.path]===ar.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(ar[r.path]){case ar.weights:u=As;break;case ar.rotation:u=Es;break;case ar.translation:case ar.scale:u=sr;break;default:n.itemSize===1?u=As:u=sr;break}let h=i.interpolation!==void 0?_1[i.interpolation]:Ar,f=this._getArrayFromAccessor(n);for(let p=0,m=l.length;p<m;p++){let y=new u(l[p]+"."+ar[r.path],t.array,f,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),o.push(y)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Wd(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Es?Vd:eh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function A1(s,e,t){let n=e.attributes,i=new ui;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),a.normalized){let u=Wd(Yo[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new N,l=new N;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],p=f.min,m=f.max;if(p!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(m[2]))),f.normalized){let y=Wd(Yo[f.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new ni;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function f0(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=Hd[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Nt.workingColorSpace!==Zn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Nt.workingColorSpace}" not supported.`),ls(s,e),A1(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?S1(s,e.targets,t):s})}var th={white:["\u3057\u308D","#f3efe8","#d6cfc6"],cream:["\u30AF\u30EA\u30FC\u30E0","#f2e3c6","#fff8ea"],pink:["\u30D4\u30F3\u30AF","#f3cdd2","#fff3f1"],blue:["\u307F\u305A\u3044\u308D","#c6dbe6","#f4fafc"],green:["\u307F\u3069\u308A","#cfdcc8","#f3f8ea"],lavender:["\u3075\u3058","#dccfe8","#f8f3fd"],sand:["\u3059\u306A","#d8bf92","#b8945f"],brown:["\u3061\u3083","#c39b7c","#e6cdb4"],navy:["\u3088\u305E\u3089","#5a6a96","#f4e2a2"],milk:["\u30DF\u30EB\u30AF","#f8ead9","#ffffff"]};var p0=[["\u3061\u3073\u3056\u304B\u306A",32,86,306,295],["\u3074\u304B\u3074\u304B\u30B3\u30A4",319,56,604,303],["\u3077\u304B\u3077\u304B\u30AF\u30E9\u30B2",643,54,901,317],["\u3075\u308B\u3044\u306A\u304C\u3050\u3064",947,54,1196,309],["\u304D\u3044\u308D\u3044\u30D2\u30C8\u30C7",21,342,285,602],["\u3042\u304B\u3044\u30AB\u30CB\u3055\u3093",315,363,599,597],["\u306B\u3058\u3044\u308D\u30D5\u30A3\u30C3\u30B7\u30E5",619,343,916,602],["\u3082\u3082\u3044\u308D\u30D1\u30FC\u30EB",941,344,1231,611],["\u307E\u3093\u307E\u308B\u30D5\u30B0",16,635,297,887],["\u30A6\u30A4\u30F3\u30AF\u305F\u3053",321,638,597,891],["\u307F\u3069\u308A\u306E\u3053\u304C\u3081",620,660,913,882],["\u304A\u3072\u308B\u306D\u30E9\u30C3\u30B3",938,635,1237,891],["\u304A\u3046\u3055\u307E\u30BF\u30C4\u30CE\u30B3",43,907,265,1224],["\u307B\u3057\u305E\u3089\u304F\u3058\u3089",290,922,594,1203],["\u3055\u304F\u3089\u30A6\u30FC\u30D1\u30FC",604,949,903,1210],["\u3064\u304D\u3042\u304B\u308A\u30D9\u30BF",924,918,1236,1217]];var m0={heya:{bed:[[-1.099,-1.547,0],[1.099,1.534,1.915]],moon:[[-.18,-.179,0],[.18,.179,.12]],cloud:[[-1.119,-.66,0],[1.12,.72,.099]],w_bed:[[-1.433,-.37,1.22],[1.433,0,3.935]],w_empty:[[-.77,-.27,1.5],[.77,0,3.5]],w_study:[[-1.27,-.27,1.45],[1.27,0,3.95]],w_bath:[[-.68,-.407,1.643],[.92,0,3.58]],s_bed:[[-.95,-.495,-.679],[.95,0,.58]],tub:[[-1.223,-.755,.002],[1.223,.755,1.015]],shower:[[-.333,-1.089,0],[.333,.173,4.006]],towels:[[-.92,-.44,-1.4],[.92,0,1.035]],dado:[[-2.56,-2.994,.28],[2.994,2.56,1.65]],desk:[[-1.25,-.529,0],[1.25,.46,1.12]],chair:[[-.401,-.4,-.002],[.401,.518,1.438]],books:[[-.95,-.26,0],[.95,.24,1.56]],lamp:[[-.392,-.204,0],[.195,.204,.96]],tart:[[-.345,-.343,0],[.345,.343,.419]],mug:[[-.138,-.144,0],[.24,.137,.25]],magnet:[[-.301,-.079,-.255],[.332,.005,.257]],vase:[[-.209,-.179,0],[.27,.238,.785]],bread:[[-.407,-.407,-.021],[.407,.407,.544]],wreath:[[-1.09,-.162,-.589],[1.09,-.023,.41]],boots:[[-.26,-.245,0],[.26,.195,.45]],fmat:[[-.798,-.844,0],[.86,.844,.107]],tulip:[[-.2,-.164,0],[.235,.164,1.048]],keydish:[[-.226,-.226,0],[.226,.226,.068]],starcush:[[-.418,-.112,.014],[.418,.21,.81]],teddy:[[-.334,-.368,-.004],[.334,.233,.86]],ehon:[[-.32,-.23,0],[.32,.23,.103]],alarm:[[-.197,-.112,-.008],[.197,.085,.549]],night:[[-.42,-.422,0],[.42,.34,.88]],duck:[[-.192,-.29,.009],[.192,.22,.43]],soap:[[-.205,-.205,0],[.205,.205,.169]],bottle:[[-.216,-.114,0],[.225,.139,.448]],bstool:[[-.36,-.36,-.003],[.36,.36,.627]],tbasket:[[-.347,-.347,-.021],[.347,.347,.397]],openbook:[[-.36,-.294,0],[.36,.25,.085]],pencil:[[-.133,-.122,0],[.141,.114,.524]],globe:[[-.22,-.258,0],[.218,.215,.618]],clock:[[-.35,-.126,-.35],[.35,0,.35]],potted:[[-.475,-.495,0],[.511,.452,1.334]],frame:[[-.28,-.068,-.35],[.28,0,.35]],rrug:[[-1.09,-1.09,0],[1.09,1.09,.08]],basket:[[-.451,-.428,-.021],[.451,.428,.465]],stool:[[-.355,-.353,-.003],[.355,.353,.67]],flight:[[-.28,-.279,0],[.28,.279,2.245]]},kitchen:{k_memo:[[1.12,1.511,.82],[1.45,1.525,2.169]],k_bread:[[-2.42,-1.42,.96],[-1.98,-.82,1.19]],k_fruit:[[1.05,-1.35,.92],[1.85,-.55,1.254]],k_stool1:[[.14,-1.789,-.004],[.72,-1.211,.645]],k_stool2:[[1.06,-2.619,-.004],[1.64,-2.041,.645]],k_mat:[[-1.539,-.65,0],[-.701,.95,.03]],k_frame:[[1.95,2.494,1.85],[2.55,2.56,2.45]]},genkan:{g_mat:[[-.22,1.14,0],[1.62,2.14,.045]],g_vase:[[-2.403,.841,1.3],[-2.031,1.238,2.291]],g_dish:[[-2.31,.161,1.3],[-1.99,.479,1.35]],g_photo:[[-2.301,-.68,1.299],[-2.192,-.22,1.715]],g_mirror:[[-2.56,-.32,2.16],[-2.484,.92,3.4]],g_hooks:[[-2.27,2.165,1.67],[-.72,2.56,2.965]],g_umb:[[2.16,1.761,0],[2.68,2.279,1.373]],g_boots:[[-1.521,-.098,.02],[-.98,.26,.38]],g_rug:[[-.25,-2.7,.2],[1.65,-1.66,.252]],g_slip:[[-1.557,-1.89,.192],[-1.143,-1.535,.287]]}};var Vt=2.56,Ur=2.94,Ei=(s,e,t)=>Math.max(e,Math.min(t,s)),Ns=s=>Number.isFinite(s)?s:0,Ds=s=>-(s??0)*Math.PI/4,I1=(s,e="heya")=>{let[t,n]=m0[e][s];return{x:[t[0],n[0]],z:[-n[1],-t[1]],y:[t[2],n[2]]}},gt={};function tn(s,e,t={},n="heya"){let i=I1(s,n),r=e==="wall"||e==="magnet",o=n!=="heya",a=o?r&&t.face==="left"?[-Vt,(i.y[0]+i.y[1])/2,(i.z[0]+i.z[1])/2]:r?[(i.x[0]+i.x[1])/2,(i.y[0]+i.y[1])/2,t.plane??-Vt]:[(i.x[0]+i.x[1])/2,i.y[0],(i.z[0]+i.z[1])/2]:[0,0,0],l=t.face==="left";gt[s]={kind:e,file:n,pivot:a,face:"right",hx:(i.x[1]-i.x[0])/2,hz:(i.z[1]-i.z[0])/2,h:i.y[1]-(r?a[1]:i.y[0]),cx:o?0:(i.x[0]+i.x[1])/2,cz:o?0:(i.z[0]+i.z[1])/2,w:l?(i.z[1]-i.z[0])/2:(i.x[1]-i.x[0])/2,hy:[a[1]-i.y[0],i.y[1]-a[1]],round:!1,turns:!r,...t}}var ih=(...s)=>s;tn("bed","floor",{top:{y:.8,x:[-.74,.74],z:[-.55,1.3]},solid:.72});tn("moon","small",{round:!0,lamp:[0,.4,0,1]});tn("cloud","floor",{low:!0});tn("tub","floor",{round:!0,top:{y:1,r:.62,sx:1.45},solid:1});tn("shower","floor",{solid:0,hx:.33,hz:.14,cz:-.03,free:!0});tn("desk","floor",{top:{y:1.12,x:[-1.2,1.2],z:[-.42,.44]},solid:1.12,hollow:.55});tn("chair","floor",{solid:.72,hollow:.6});tn("books","floor",{top:{y:1.56,x:[-.9,.9],z:[-.2,.2]}});tn("lamp","small",{hx:.18,hz:.18,cx:0,round:!0,lamp:[-.21,.74,0,1],solid:.1});for(let s of ih("w_bed","w_empty","w_study","w_bath"))tn(s,"wall",{window:!0,fixY:0});tn("s_bed","wall",{shade:.3,top:{y:0,x:[-.86,.86],z:[.1,.36],wall:!0}});tn("towels","wall");tn("dado","fixed");for(let s of ih("tart","mug","vase","bread","tulip","keydish","duck","soap","globe","pencil","potted"))tn(s,"small",{round:!0});gt.mug.hx=.14;gt.vase.hx=gt.vase.hz=.15;gt.tulip.hx=gt.tulip.hz=.15;gt.potted.hx=gt.potted.hz=.3;for(let s of ih("starcush","teddy","ehon","alarm","bottle","openbook","boots"))tn(s,"small");gt.starcush.hx=.3;for(let s of ih("starcush","teddy","boots"))Object.assign(gt[s],{round:!0,solid:gt[s].h*.62});tn("magnet","magnet");tn("wreath","wall",{arch:!0});tn("clock","wall");tn("frame","wall");tn("fmat","floor",{low:!0,round:!0});tn("rrug","floor",{low:!0,round:!0});tn("night","floor",{top:{y:.88,x:[-.38,.38],z:[-.32,.36]}});tn("bstool","floor",{round:!0,hollow:.5,top:{y:.63,r:.3}});tn("stool","floor",{round:!0,hollow:.5,top:{y:.67,r:.29}});tn("tbasket","floor",{round:!0});tn("basket","floor",{round:!0});tn("flight","floor",{round:!0,solid:.1,lamp:[0,1.95,0,1.5]});var Gn=(s,e,t,n)=>tn(s,e,n,t);Gn("k_mat","floor","kitchen",{low:!0});Gn("k_fruit","small","kitchen",{round:!0});Gn("k_stool1","floor","kitchen",{round:!0,hollow:.5,top:{y:.64,r:.27}});Gn("k_stool2","floor","kitchen",{round:!0,hollow:.5,top:{y:.64,r:.27}});Gn("k_bread","small","kitchen",{solid:.18,hollow:.7});Gn("k_frame","wall","kitchen",{});Gn("k_memo","magnet","kitchen",{plane:-1.525});Gn("g_rug","floor","genkan",{low:!0});Gn("g_mat","floor","genkan",{low:!0});Gn("g_boots","small","genkan",{});Gn("g_slip","floor","genkan",{low:!0});Gn("g_vase","small","genkan",{round:!0});Gn("g_dish","small","genkan",{round:!0});Gn("g_photo","small","genkan",{});Gn("g_mirror","wall","genkan",{face:"left"});Gn("g_hooks","wall","genkan",{});Gn("g_umb","floor","genkan",{round:!0});function g0(s,e,t){gt[s]??={kind:"small",file:"plush",pivot:[0,0,0],face:"right",hx:e,hz:e*.5,h:t,cx:0,cz:0,w:e,hy:[0,t],round:!0,plush:!0,floorOnly:e>.5,turns:!0,solid:0}}var Wt=gt,Ht=(s,e,t,n,i=0)=>({on:s,x:e,z:n,y:t,r:i}),Sl={kitchen:{koron:[-.85,1.72,.74],with:["k_mat","k_fruit","k_bread","k_stool1","k_stool2","k_frame","k_memo"],tops:{counterL:{y:.96,x:[-2.5,-1.78],z:[-2.5,1.74],holes:[[-2.5,-1.7,-.62,.62]]},counterR:{y:.96,x:[-1.78,-.78],z:[-2.5,-1.78]},table:{y:.92,c:[1.45,.95],r:.86},shelf1:{y:2.5,x:[-2.5,-2.12],z:[-1.7,1.5],full:!0},shelf2:{y:3.18,x:[-2.5,-2.12],z:[-1.7,1.5],full:!0}},block:[[-Vt,-1.66,-Vt,1.84],[-1.7,.62,-Vt,-1.62],[.58,1.72,-Vt,-1.44],{c:[1.45,.95],r:.8}],door:[[-1.05,.75,2.35,3]],walls:{left:[[-1.9,1.8,0,3.75]],right:[[-Vt,1.75,0,2.62],[-1.9,.6,0,3.3],[2,2.5,2.95,3.4]]},solid:[[-Vt,-1.7,-Vt,1.76,.96],[-1.7,.6,-Vt,-1.7,.96],[.66,1.62,-Vt,-1.56,2.4],[1.05,1.85,.55,1.35,.1,1]],fridge:{x:[.72,1.56],y:[.35,2.25],z:-1.525},place:{tart:Ht("counterL",-2.12,0,-1.25),mug:Ht("table",.52,0,.22),vase:Ht("counterL",-2.1,0,-2.05),bread:Ht("counterR",-1.15,0,-2.1),magnet:{on:"fridge",u:1.14,y:2.05},k_fruit:null}},genkan:{koron:[.35,.1,.86],with:["g_rug","g_mat","g_boots","g_slip","g_vase","g_dish","g_photo","g_mirror","g_hooks","g_umb"],step:{z:1.35,y:.2},tops:{chest:{y:1.3,x:[-2.48,-1.88],z:[-1.5,.9]}},block:[[-Vt,-1.78,-1.62,1.02],[-Vt,3,1.18,1.44]],door:[[-.3,1.72,-Vt,-.55]],solid:[[-Vt,-1.84,-1.55,.95,1.3],[-Vt,3,1.35,3,.2]],arch:{u:.7,y:2.99},walls:{left:[[-1.6,1,0,1.5]],right:[[-.36,1.76,0,3.35],[2,2.5,2.95,3.4]]},place:{boots:Ht("floor",2.42,0,-1.15),fmat:Ht("floor",2.06,0,2.15),tulip:Ht("chest",-2.18,0,-.55),keydish:Ht("chest",-2.18,0,.05),wreath:{on:"right",u:.7,y:2.99}}},empty:{koron:[-.6,1,.82],with:["w_empty"],place:{w_empty:{on:"left",u:.35,y:0}}},bed:{koron:[-1.12,1.92,.74],with:["bed","moon","cloud","w_bed","s_bed"],place:{bed:Ht("floor",.3,0,-.98),moon:Ht("s_bed",.62,0,.22),cloud:Ht("floor",1.62,0,1.72,1),w_bed:{on:"left",u:.55,y:0},s_bed:{on:"right",u:-1.05,y:3.05},night:Ht("floor",1.98,0,-2.1),teddy:Ht("floor",2.4,0,-1.1,7),starcush:Ht("bed",.35,0,.1),ehon:Ht("bed",-.35,0,.75,1),alarm:Ht("night",.05,0,.02)}},bath:{koron:[-1.12,1.92,.74],with:["tub","shower","towels","w_bath"],extra:["dado"],place:{tub:Ht("floor",.42,0,-1.4),shower:Ht("floor",-.35,0,-2.36),towels:{on:"left",u:.15,y:2.45},w_bath:{on:"right",u:1.65,y:0},duck:Ht("tub",.3,0,.12),bottle:Ht("bstool",0,0,0),bstool:Ht("floor",2.2,0,.45),soap:Ht("floor",1.5,0,.55),tbasket:Ht("floor",2.45,0,-2.05)}},study:{koron:[.35,1.75,.74],with:["desk","chair","books","lamp","w_study"],place:{desk:Ht("floor",-2.02,0,-.05,6),chair:Ht("floor",-1.1,0,.25,6),books:Ht("floor",.8,0,-2.26),lamp:Ht("desk",-.92,0,-.08,6),w_study:{on:"left",u:.05,y:0},openbook:Ht("desk",.05,0,.06),pencil:Ht("desk",.55,0,-.2),globe:Ht("books",.45,0,0),clock:{on:"right",u:.8,y:3.4},potted:Ht("floor",2.38,0,-1.75)}}},P1={flight:[2.35,-1.95],basket:[2.35,.55],stool:[1.75,-.55],rrug:[1.05,1.55],potted:[2.3,-1.2],night:[2.1,-2.1],teddy:[2.4,1.5],starcush:[.6,2.4],bstool:[1.9,1.9],tbasket:[2.4,2.3],boots:[-.2,2.5],fmat:[1,1.6]},L1={frame:{on:"right",u:2.3,y:3.1},clock:{on:"right",u:-1.6,y:3.9},wreath:{on:"right",u:0,y:4.1}},Ko=(s,e,t)=>{let n=Math.cos(e),i=Math.sin(e);return{x:s[0]+t.cx*n+t.cz*i,z:s[1]-t.cx*i+t.cz*n,hx:t.hx,hz:t.hz,c:n,n:i,round:t.round}},yl=s=>Array.isArray(s)?{x:(s[0]+s[1])/2,z:(s[2]+s[3])/2,hx:(s[1]-s[0])/2,hz:(s[3]-s[2])/2,c:1,n:0,round:!1}:{x:s.c[0],z:s.c[1],hx:s.r,hz:s.r,c:1,n:0,round:!0},N1=(s,e,t)=>{let n=e-s.x,i=t-s.z;return[n*s.c-i*s.n,n*s.n+i*s.c]};function Us(s,e,t=.03){if(s.round&&!e.round)return Us(e,s,t);if(e.round){let[n,i]=N1(s,e.x,e.z),r=(e.hx+e.hz)/2;return s.round?Math.hypot(n,i)<(s.hx+s.hz)/2+r-t:Math.hypot(n-Ei(n,-s.hx,s.hx),i-Ei(i,-s.hz,s.hz))<r-t}for(let[n,i]of[[s,e],[e,s]])for(let r of[0,1]){let o=r?[n.n,n.c]:[n.c,-n.n],a=l=>Math.abs(l.c*o[0]-l.n*o[1])*l.hx+Math.abs(l.n*o[0]+l.c*o[1])*l.hz;if(Math.abs((s.x-e.x)*o[0]+(s.z-e.z)*o[1])>a(s)+a(e)-t)return!1}return!0}var qd=(s,e)=>{let t=Math.abs(Math.cos(e)),n=Math.abs(Math.sin(e));return s.round?[Math.max(s.hx,s.hz),Math.max(s.hx,s.hz)]:[s.hx*t+s.hz*n,s.hx*n+s.hz*t]},nh=class{constructor(e){this.type=e,this.R=Sl[e],this.present=new Set,this.saved={}}set(e,t){this.present=new Set(e.filter(n=>gt[n])),this.saved={};for(let[n,i]of Object.entries(t??{})){let r=this.check(n,i);r&&(this.saved[n]=r)}this.seat()}seat(){let e=this.kept??{};this.kept={},this.guess={},this.deep=!0;for(let t of this.present){let n=gt[t];if(this.saved[t]||n.kind==="fixed"||n.file!=="heya"&&n.file!=="plush"||this.R.with.includes(t))continue;let i=this.fallback(t);i&&i.on!=="floor"&&i.u===void 0&&!this.top(i.on)&&(i=null);let r=e[t],o=r&&(r.on==="floor"||r.u!==void 0||this.top(r.on))&&this.clear(t,r)?r:this.nearest(t,i??{on:"floor",x:.9,z:1.7,r:0});o&&(this.saved[t]=this.kept[t]={...o})}this.deep=!1}has(e){return this.present.has(e)}top(e){let t=this.R.tops?.[e];return t||(this.has(e)?gt[e]?.top:null)}check(e,t){let n=gt[e];return!n||n.kind==="fixed"||!t?null:n.kind==="magnet"?t.on==="fridge"&&this.R.fridge?this.wallFit(e,{on:"fridge",u:Ns(t.u),y:Ns(t.y)}):["left","right"].includes(t.on)&&!this.R.fridge?this.wallFit(e,{on:t.on,u:Ns(t.u),y:Ns(t.y)}):null:n.kind==="wall"?["left","right"].includes(t.on)?this.wallFit(e,{on:t.on,u:Ns(t.u),y:Ns(t.y)}):null:t.on!=="floor"&&(n.kind==="floor"||n.floorOnly||!(this.R.tops?.[t.on]||gt[t.on]?.top)||t.on===e)?null:{on:t.on,x:Ei(Ns(t.x),-4,4),z:Ei(Ns(t.z),-4,4),r:Math.round(Ns(t.r))&7}}fallback(e){let t=gt[e],n=this.R.place?.[e];if(n&&(n.on==="floor"||n.u!==void 0||this.top(n.on))){if(n.u!==void 0)return{on:n.on,u:n.u,y:n.y};let r={on:n.on,x:n.x,z:n.z,r:n.r};return this.R.tops?.[n.on]&&(this.R.tops[n.on].c?r.x+=0:r.x=n.x),r}if(t.file!=="heya"&&t.file!=="plush"){let[r,o,a]=t.pivot;if(t.kind==="magnet")return{on:"fridge",u:r,y:o};if(t.kind==="wall")return{on:t.face,u:t.face==="left"?a:r,y:o};for(let[l,c]of Object.entries(this.R.tops??{}))if(Math.abs(c.y-o)<.08){if(c.c&&Math.hypot(r-c.c[0],a-c.c[1])<c.r+.1)return{on:l,x:r-c.c[0],z:a-c.c[1],r:0};if(c.x&&r>c.x[0]-.2&&r<c.x[1]+.2&&a>c.z[0]-.2&&a<c.z[1]+.2)return{on:l,x:r,z:a,r:0}}return{on:"floor",x:r,z:a,r:0}}if(t.kind==="magnet")return this.R.fridge?{on:"fridge",u:1.14,y:2}:{on:"right",u:1.2,y:2.4};if(t.kind==="wall")return t.arch&&this.R.arch?{on:"right",...this.R.arch}:{...L1[e]??{on:"right",u:0,y:3}};let i=P1[e];return i?{on:"floor",x:i[0],z:i[1],r:0}:null}spot(e){let t=this.saved[e];if(t&&(t.on==="floor"||t.u!==void 0||this.top(t.on)&&!this.loop(e,t.on)))return t;let n=this.fallback(e);return n&&(n.on==="floor"||n.u!==void 0||this.top(n.on))?gt[e].file!=="heya"||this.R.with.includes(e)?n:this.auto(e,n):this.auto(e,null)}loop(e,t){for(let n=t,i=0;n&&i<6;i++){if(n===e)return!0;n=this.saved[n]?.on}return!1}auto(e,t){this.guess??={};let n=[...this.present].join()+JSON.stringify(this.saved),i=this.guess[e];if(i&&i.key===n)return i.s;if(this.deep)return t??{on:"floor",x:0,z:1,r:0};this.deep=!0;let r=this.nearest(e,t??{on:"floor",x:.9,z:1.7,r:0})??t??{on:"floor",x:0,z:1,r:0};return this.deep=!1,this.guess[e]={key:n,s:r},r}floorY(e){let t=this.R.step;return t&&e>t.z?t.y:0}pose(e){let t=gt[e];if(t.kind==="fixed")return{p:[0,0,0],yaw:0,ground:0};let n=this.spot(e);if(n.on==="fridge")return{p:[n.u,n.y,this.R.fridge.z],yaw:0,wall:"right",ground:0};if(n.u!==void 0){let u=t.fixY??n.y;return{p:n.on==="left"?[-Vt,u,n.u]:[n.u,u,-Vt],yaw:n.on===t.face?0:n.on==="left"?Math.PI/2:-Math.PI/2,wall:n.on,ground:0}}let i=t.plush?0:Ds(n.r);if(n.on==="floor"){let u=this.floorY(n.z);return{p:[n.x,u,n.z],yaw:i,ground:u,flip:n.r&1}}let r=this.R.tops?.[n.on];if(r)return{p:[n.x+(r.c?.[0]??0),r.y,n.z+(r.c?.[1]??0)],yaw:i,ground:r.y,flip:n.r&1};let o=this.pose(n.on),a=Math.cos(o.yaw),l=Math.sin(o.yaw),c=o.p[1]+gt[n.on].top.y;return{p:[o.p[0]+n.x*a+n.z*l,c,o.p[2]-n.x*l+n.z*a],yaw:t.plush?0:i+o.yaw,ground:c,on:n.on,flip:n.r&1}}children(e){return[...this.present].filter(t=>gt[t]?.kind==="small"&&this.spot(t).on===e)}clear(e,t){let n=gt[e];if(n.kind==="wall"||n.kind==="magnet")return this.wallClear(e,t);let i=n.plush?0:Ds(t.r),r=Ko([t.x,t.z],i,n),[o,a]=qd(n,i);if(t.on==="floor"){if(r.x-o<-Vt-.01||r.z-a<-Vt-.01||r.x+o>Ur+.08||r.z+a>Ur+.08)return!1;let l=this.R.step;if(l&&r.z-a<l.z&&r.z+a>l.z-.02&&!(n.low&&r.z-a>l.z-.1))return!1;if(n.free)return!0;for(let c of this.R.block??[])if(Us(r,yl(c)))return!1;if(!n.low&&!n.plush){for(let c of this.R.door??[])if(Us(r,yl(c)))return!1}if(n.plush){for(let c of this.R.door??[])if(Us(r,yl(c)))return!1}}else if(!this.fits(e,t))return!1;for(let l of this.present){if(l===e||!gt[l]||gt[l].kind==="wall"||gt[l].kind==="magnet"||gt[l].kind==="fixed"||gt[l].free)continue;let c=this.saved[l]??(this.deep?this.R.with.includes(l)?this.fallback(l):null:this.spot(l));if(!c||c.on!==t.on)continue;let u=gt[l];if(!(u.low!==n.low&&(u.low||n.low))){if(u.low&&n.low&&t.on==="floor"){if(Us(r,Ko([c.x,c.z],Ds(c.r),u),.5))return!1;continue}if(Us(r,Ko([c.x,c.z],u.plush?0:Ds(c.r),u)))return!1}}return!0}fits(e,t){let n=gt[e],i=this.top(t.on);if(!i||i.full)return!1;let[r,o]=qd(n,Ds(t.r)),a=t.x+n.cx,l=t.z+n.cz,c=.72;return i.r?Math.hypot(a/(i.sx??1),l)+Math.max(r,o)*c<=i.r+.02:a-r*c<i.x[0]-.02||a+r*c>i.x[1]+.02||l-o*c<i.z[0]-.02||l+o*c>i.z[1]+.02?!1:!(i.holes??[]).some(u=>Us(Ko([t.x,t.z],Ds(t.r),n),yl(u)))}wallFit(e,t){let n=gt[e];if(t.on==="fridge"){let o=this.R.fridge;return{on:"fridge",u:Ei(t.u,o.x[0]+n.w*.6,o.x[1]-n.w*.6),y:Ei(t.y,o.y[0]+n.hy[0]*.6,o.y[1]-n.hy[1]*.6)}}if(n.arch&&this.R.arch&&t.on==="right"&&Math.abs(t.u-this.R.arch.u)<1.1)return{on:"right",...this.R.arch};let i=-Vt+n.w+.04,r=2.96-n.w;return{on:t.on,u:r<i?.2:Ei(t.u,i,r),y:n.fixY??Ei(t.y,.34+n.hy[0],5.02-n.hy[1])}}wallClear(e,t){if(t.on==="fridge")return!0;let n=gt[e],i=n.fixY??t.y,r=[t.u-n.w,t.u+n.w,i-n.hy[0],i+n.hy[1]],o=(a,l,c=.02)=>a[0]<l[1]-c&&a[1]>l[0]+c&&a[2]<l[3]-c&&a[3]>l[2]+c;return n.arch&&this.R.arch&&t.on==="right"&&t.u===this.R.arch.u?!0:(this.R.walls?.[t.on]??[]).some(a=>o(r,a))?!1:![...this.present].some(a=>{let l=gt[a];if(a===e||l?.kind!=="wall")return!1;let c=this.saved[a]??(this.deep&&!this.R.with.includes(a)?null:this.fallback(a));if(!c||c.on!==t.on)return!1;let u=l.fixY??c.y;return o(r,[c.u-l.w,c.u+l.w,u-l.hy[0],u+l.hy[1]])})}nearest(e,t){let n=gt[e];if(this.clear(e,t))return t;if(t.u!==void 0){if(t.on==="fridge")return t;let r=null,o=99;for(let a of["left","right"])for(let l=-Vt+n.w+.05;l<=2.96-n.w;l+=.1)for(let c=n.fixY??.34+n.hy[0];c<=(n.fixY??5.02-n.hy[1]);c+=n.fixY!==void 0?9:.14){let u={on:a,u:l,y:c},h=Math.hypot(l-t.u,c-t.y)+(a===t.on?0:5);h<o&&this.wallClear(e,u)&&(o=h,r=u)}return r}let i=(r,o,a,l,c,u)=>{let h=null,f=99;for(let p=o;p<=a;p+=u)for(let m=l;m<=c;m+=u){let y=Math.hypot(p-t.x,m-t.z);if(y<f){let g={on:r,x:p,z:m,r:t.r};this.clear(e,g)&&(f=y,h=g)}}return h};if(t.on!=="floor"){let r=this.top(t.on);if(r){let a=r.r?i(t.on,-r.r*(r.sx??1),r.r*(r.sx??1),-r.r,r.r,.06):i(t.on,r.x[0],r.x[1],r.z[0],r.z[1],.06);if(a)return a}let o=this.pose0(t);if(t={on:"floor",x:o[0],z:o[1],r:t.r},this.clear(e,t))return t}return i("floor",-Vt,Ur,-Vt,Ur,.1)}pose0(e){let t=this.R.tops?.[e.on];if(t)return[e.x+(t.c?.[0]??0),e.z+(t.c?.[1]??0)];if(!this.has(e.on))return[e.x,e.z];let n=this.pose(e.on),i=Math.cos(n.yaw),r=Math.sin(n.yaw);return[n.p[0]+e.x*i+e.z*r,n.p[2]-e.x*r+e.z*i]}find(e,t,n,i=0){let r=gt[e],o=(p,m)=>{let y=(m-t[p])/n[p];return[t[0]+n[0]*y,t[1]+n[1]*y,t[2]+n[2]*y]};if(r.kind==="magnet"&&this.R.fridge){let p=o(2,this.R.fridge.z);return this.wallFit(e,{on:"fridge",u:p[0],y:p[1]})}if(r.kind==="wall"||r.kind==="magnet"){let p=o(0,-Vt),m=o(2,-Vt),y=p[2]>-Vt&&p[2]<3,g=m[0]>-Vt&&m[0]<3,v=y&&(!g||p[2]>m[0])?"left":"right",A=v==="left"?p:m;return this.wallFit(e,{on:v,u:v==="left"?A[2]:A[0],y:A[1]})}if(r.kind==="small"&&!r.floorOnly){let p=[...Object.entries(this.R.tops??{}).filter(m=>!m[1].full).map(([m,y])=>[m,y,y.y]),...[...this.present].filter(m=>m!==e&&gt[m].top&&!this.loop(e,m)).map(m=>[m,gt[m].top,this.pose(m).p[1]+gt[m].top.y])].sort((m,y)=>y[2]-m[2]);for(let[m,y,g]of p){let v=o(1,g),A,I;if(this.R.tops?.[m])A=v[0]-(y.c?.[0]??0),I=v[2]-(y.c?.[1]??0);else{let P=this.pose(m),w=Math.cos(P.yaw),x=Math.sin(P.yaw),E=v[0]-P.p[0],k=v[2]-P.p[2];A=E*w-k*x,I=E*x+k*w}let T=Math.min(r.hx,.22)*.72;if(y.r){let P=y.sx??1,w=Math.hypot(A/P,I);if(w<y.r+.16){let x=Math.max(0,y.r-T),E=w>x?x/Math.max(w,1e-4):1;return{on:m,x:A*E,z:I*E,r:i}}}else if(A>y.x[0]-.16&&A<y.x[1]+.16&&I>y.z[0]-.16&&I<y.z[1]+.16)return{on:m,x:Ei(A,y.x[0]+T,Math.max(y.x[0]+T,y.x[1]-T)),z:Ei(I,y.z[0]+Math.min(T,(y.z[1]-y.z[0])/2),Math.max((y.z[0]+y.z[1])/2,y.z[1]-T)),r:i}}}let a=this.R.step,l=o(1,0);if(a){let p=o(1,a.y);p[2]>a.z&&(l=p)}let[c,u]=qd(r,Ds(i)),h=Ei(l[0],-Vt+c+.02,Ur-c),f=Ei(l[2],-Vt+u+.02,Ur-u);return a&&Math.abs(f-a.z)<u+.05&&(f=f>a.z||r.hz*2>1.3&&f>a.z-.3?Math.min(Ur-u,a.z+u+.06):Math.max(-Vt+u+.02,a.z-u-.06)),{on:"floor",x:h,z:f,r:i}}settle(e,t){let n=this.saved[e]??this.spot(e),i=this.nearest(e,n);return i?(this.saved[e]=i,!0):(t?this.saved[e]=t:delete this.saved[e],!1)}turn(e){let t=gt[e];if(!t?.turns||t.round&&!t.lamp&&!t.plush&&t.file==="heya"&&t.low)return!1;let n=this.spot(e);for(let i=1;i<8;i++){let r=this.nearest(e,{...n,r:n.r+i&7});if(r&&Math.hypot(r.x-n.x,r.z-n.z)<1.2&&r.on===n.on)return this.saved[e]=r,!0}return!1}koron(){let[e,t,n]=this.R.koron,i=u=>({x:u[0],z:u[1],hx:1.05*n,hz:1.05*n,c:1,n:0,round:!0}),r=[...(this.R.block??[]).map(yl),...[...this.present].filter(u=>!gt[u].low&&!gt[u].free&&["floor","small"].includes(gt[u].kind)&&this.spot(u).on==="floor").map(u=>{let h=this.spot(u);return Ko([h.x,h.z],gt[u].plush?0:Ds(h.r),gt[u])})],o=u=>r.filter(h=>Us(i(u),h,.1)).length,a=[e,t],l=o(a)*9;if(l)for(let u=-1.6;u<=1.95;u+=.15)for(let h=-1.5;h<=(this.R.step?.3:1.95);h+=.15){let f=o([u,h])*9+Math.hypot(u-e,h-t);f<l-1e-6&&(l=f,a=[u,h])}let c=[...this.present].filter(u=>gt[u].low&&this.spot(u).on==="floor"&&Us(i(a),Ko([this.spot(u).x,this.spot(u).z],Ds(this.spot(u).r),gt[u]),.5));return{x:a[0],y:this.floorY(a[1])+(c.length?.06:.02),z:a[1],scale:n}}casters(e){let t=[];for(let n of this.present){let i=gt[n];if(!i||i.kind==="fixed"||i.window||i.free||i.solid===0||e?.has(n))continue;let{p:r,yaw:o,wall:a}=this.pose(n),l=this.look?.(n),c=l?.size??1,u=o-(l?.angle??0)*Math.PI/180;if(a){let m=i.face==="left"?i.hz:i.hx,y=i.face==="left"?i.hx:i.hz,g=r[1]+(i.hy[1]-i.hy[0])/2,v=a==="left";t.push({id:n,c:v?[-Vt+y,g,r[2]]:[r[0],g,r[2]+y],h:v?[y*.8,(i.hy[0]+i.hy[1])/2*.8,m*.84]:[m*.84,(i.hy[0]+i.hy[1])/2*.8,y*.8],yaw:0,round:!1,k:i.shade??.34});continue}if(i.low)continue;let h=(i.solid??i.h)*c,f=Math.cos(u)*c,p=Math.sin(u)*c;t.push({id:n,c:[r[0]+i.cx*f+i.cz*p,r[1]+h/2,r[2]-i.cx*p+i.cz*f],h:[i.hx*.94*c,h/2,i.hz*.94*c],yaw:u,round:i.round,k:i.hollow??1})}return t.sort((n,i)=>i.h[0]*i.h[2]-n.h[0]*n.h[2]).slice(0,24)}};var Xt=2.56,nn=(s,e,t)=>Math.max(e,Math.min(t,s)),at={rug:{kind:"floor",pivot:[-.12,0,.55],r:2.05,low:!0},table:{kind:"floor",pivot:[1.62,0,-1.2],r:.98,top:1,topR:.82},dresser:{kind:"floor",pivot:[-.98,0,-2.1],r:1,box:[1,.42],top:1.36},star:{kind:"floor",pivot:[2.22,0,1.05],r:.74},pillows:{kind:"floor",pivot:[-1.5,0,1.75],r:.86},bow:{kind:"floor",pivot:[-1.75,0,.2],r:.54,at:[.85,2.32]},zabuton:{kind:"floor",pivot:[-1.7,0,1.9],r:1.18,at:[-.1,.86],low:!0,turns:!0,scale:[1.78,1.2,1.78]},andon:{kind:"small",pivot:[2.45,0,2.3],r:.27,home:"floor",at:[2.62,.02]},wagashi:{kind:"small",pivot:[1.96,1,-.84],r:.3,home:"floor",at:[1.9,1.95]},kagami:{kind:"small",pivot:[-.55,0,-.35],r:.27,home:"floor",at:[-2.1,-1.5]},kadomatsu:{kind:"floor",pivot:[-.6,0,2.2],r:.34,at:[-.8,2.58]},shimenawa:{kind:"wall",pivot:[2.2,2.1,-Xt],face:"right",w:.32,h:[.66,.34],at:[1.5,4.2]},kakejiku:{kind:"wall",pivot:[1.5,1.66,-Xt],face:"right",w:.5,h:[.94,1.06]},bunny:{kind:"small",pivot:[.98,2.88,-2.17],r:.36,home:"low"},dome:{kind:"small",pivot:[-.05,3.85,-2.17],r:.36,home:"up"},shelf_books:{kind:"small",pivot:[1.95,2.88,-2.155],r:.33,home:"low"},candle:{kind:"small",pivot:[2.35,2.88,-2.16],r:.18,home:"low"},diffuser:{kind:"small",pivot:[.55,3.85,-2.16],r:.17,home:"up"},plant:{kind:"shelf",pivot:[-1.5,3.85,-2.15],r:.4,home:"up"},prints:{kind:"wall",pivot:[-Xt,2.5,-1.63],face:"left",w:.7,h:[.62,.86]},vine:{kind:"wall",pivot:[2.45,4.62,-Xt],face:"right",w:.5,h:[1.6,.2]},garland:{kind:"wall",pivot:[.2,4.93,-Xt],face:"right",w:2.36,h:[.48,.06]},curtain:{kind:"fixed",pivot:[0,0,0]},door:{kind:"wall",pivot:[0,0,0],face:"right",w:.6,h:[0,2.1],fixY:0}},D1=[[2.35,2.5],[1.65,2.6],[.95,2.6],[.25,2.62],[-.45,2.62],[-1.15,2.6],[2.6,1.75],[2.6,1.05],[2.62,.35],[-1.85,2.6],[-2.15,1.9],[-2.15,1.2],[-2.15,.5],[2.42,-.6],[2.62,-1.45],[1.62,1.75]],U1=[[2.2,1.5],[-1.75,1.95],[2.2,.1],[1.3,2.2],[-1.75,.55],[-.2,2.25]];for(let s=0;s<64;s++){let e=s&15,t=!!(s&16),n=!!(s&32),[,i,r,o,a]=p0[e],l=(e===13?1.4:.98)*(t?e===13?1.65:1.9:1)/Math.max(o-i,a-r);at["p"+s]={kind:"small",huge:t,pivot:[0,0,0],r:(e===13?.54:.38)*(t?1.7:1),home:"floor",at:t?U1[(e+(n?3:0))%6]:D1[n?(e+8)%16:e],sprite:{iro:n,x:i-4,y:r-4,w:o-i+8,h:a-r+8,W:(o-i+8)*l,H:(a-r+8)*l}}}var F1={tart:[1.2,2.2],mug:[.7,2.5],magnet:["right",1.35,2.55],vase:[2.3,2],bread:[1.7,2.5],wreath:["right",-.3,4.35],boots:[2.55,.4],fmat:[1.5,1.9],tulip:[2.55,1.3],keydish:[.2,2.6],starcush:[-1.9,.9],teddy:[2.3,2.3],ehon:[-.6,2.5],alarm:[-1.2,2.5],night:[2.4,-.2],duck:[1.1,2.6],soap:[-.9,2.7],bottle:[2.6,1.8],bstool:[-2,2.5],tbasket:[-2.1,1.6],openbook:[1.9,1.7],pencil:[2.6,.9],globe:[2.5,2.6],clock:["right",2.35,3.7],potted:[-2.1,2.45],frame:["left",-2,3.9],rrug:[1.6,1.7],basket:[2.3,1],stool:[1.3,2.4],flight:[-2.15,-1.6]};for(let[s,e]of Object.entries(F1)){let t=Wt[s];at["h_"+s]=typeof e[0]=="string"?{kind:"wall",pivot:[0,0,0],face:"right",w:t.w,h:t.hy,at:[e[1],e[2]],more:!0}:{kind:t.kind==="floor"?"floor":"small",pivot:[0,0,0],r:Math.max(t.hx,t.hz)*(t.round?1:.9),home:"floor",at:e,more:!0,...t.low?{low:!0}:{}},e[0]==="left"&&(at["h_"+s].on="left")}var Ml={up:{y:3.85,x:[-2.25,.5],z:[-Xt,-1.8]},low:{y:2.88,x:[.2,2.68],z:[-Xt,-1.8]}},O1={x:-.1,z:.86},di=1.16,Fr=s=>Number.isFinite(s)?s:0;function B1(s){let e={};if(!s||typeof s!="object")return e;for(let[t,n]of Object.entries(s)){if(!n||typeof n!="object")continue;if(t==="koron"){e.koron={x:nn(Fr(n.x),-Xt,3),z:nn(Fr(n.z),-Xt,3)};continue}let i=at[t];!i||i.kind==="fixed"||!(i.kind==="wall"?["left","right"]:i.kind==="floor"||i.huge?["floor"]:i.kind==="shelf"?["up","low"]:["up","low","table","dresser","floor"]).includes(n.on)||(e[t]=i.kind==="wall"?{on:n.on,u:nn(Fr(n.u),-Xt,3),y:nn(Fr(n.y),0,5.4)}:{on:n.on,x:nn(Fr(n.x),-4,4),z:nn(Fr(n.z),-4,4),r:Math.round(Fr(n.r))&7})}return e}var sh=class{constructor(){this.present=new Set,this.saved={},this.away=!1}set(e,t){this.present=new Set(e),this.saved=B1(t)}has(e){return this.present.has(e)}fallback(e){let t=at[e],[n,i,r]=t.pivot;if(e==="door"){let o=t.w>.8;return{on:"right",u:this.has("dresser")?o?1.72:2.3:o?-1.44:-1.7,y:0}}return t.kind==="wall"?{on:t.on??t.face,u:t.at?.[0]??(t.face==="left"?r:n),y:t.at?.[1]??i}:e==="dome"&&this.has("dresser")?{on:"dresser",x:-.38,z:0,r:0}:e==="kagami"&&this.has("dresser")?{on:"dresser",x:.52,z:0,r:0}:e==="wagashi"&&this.has("table")?{on:"table",x:.34,z:.36,r:0}:{on:t.home??"floor",x:t.at?.[0]??n,z:t.at?.[1]??r,r:0}}placeDoor(){this.door=null;let e=at.door.w,t=e<.8,n=this.saved.door??this.fallback("door"),i=t?2:2.1,r=[];for(let u of this.present){let h=at[u];if(!(u==="door"||!h)){if(h.kind==="wall"){let f=this.spot(u);f.y-h.h[0]<i-.1&&r.push([f.on,f.u,h.w])}else if(u==="dresser"){let f=this.spot(u),[p,m]=this.floorR(u,this.pose(u).yaw);f.on==="floor"&&(f.z-m<-Xt+.5&&r.push(["right",f.x,p]),f.x-p<-Xt+.5&&r.push(["left",f.z,m]))}}}let o=(u,h)=>!r.some(f=>f[0]===u&&Math.abs(h-f[1])<e*(t?1:.86)+f[2]-.04)&&!(u==="left"&&Math.abs(h-.8)<1.42+e),a=null,l=99,c=(u,h)=>{let f=(u===n.on?0:6)+Math.abs(h-n.u);f<l&&o(u,h)&&(l=f,a={on:u,u:h,y:0})};if(c(n.on,n.u),!a||l>0)for(let u of["right","left"])for(let h=-Xt+e+.02;h<=2.95-e;h+=.06)c(u,h);this.doorFits=!!a,this.door=a??this.fallback("door")}spot(e){if(e==="door"&&this.door)return this.door;let t=this.saved[e];return!t||(t.on==="table"||t.on==="dresser")&&!this.has(t.on)?this.fallback(e):t}pose(e){let t=at[e];if(t.kind==="fixed")return{p:[0,0,0],yaw:0};let n=this.spot(e),i=t.fixY??n.y;if(t.kind==="wall")return{p:n.on==="left"?[-Xt,i,n.u]:[n.u,i,-Xt],yaw:n.on===t.face?0:n.on==="right"?-Math.PI/2:Math.PI/2,wall:n.on};let r=-(n.r??0)*Math.PI/4;if(n.on==="table"||n.on==="dresser"){let o=this.pose(n.on),a=Math.cos(o.yaw),l=Math.sin(o.yaw);return{p:[o.p[0]+n.x*a+n.z*l,at[n.on].top,o.p[2]-n.x*l+n.z*a],yaw:t.sprite?0:r+o.yaw,flip:n.r&1}}return{p:[n.x,n.on==="floor"?0:Ml[n.on].y,n.z],yaw:t.sprite?0:r,flip:n.r&1}}koron(){return this.saved.koron??O1}children(e){return[...this.present].filter(t=>at[t]?.kind==="small"&&this.spot(t).on===e)}floorR(e,t){let n=at[e];if(!n.box)return[n.r,n.r];let i=Math.abs(Math.cos(t)),r=Math.abs(Math.sin(t));return[n.box[0]*i+n.box[1]*r,n.box[0]*r+n.box[1]*i]}find(e,t,n,i=0){let r=at[e],o=(u,h)=>{let f=(h-t[u])/n[u];return[t[0]+n[0]*f,t[1]+n[1]*f,t[2]+n[2]*f]};if(r.kind==="wall"){let u=o(0,-Xt),h=o(2,-Xt),f=u[2]>-Xt&&u[2]<3,p=h[0]>-Xt&&h[0]<3,m=f&&(!p||u[2]- -Xt>h[0]- -Xt)?"left":"right",y=m==="left"?u:h,g=m==="left"?y[2]:y[0],v={on:m,u:nn(g,-Xt+r.w+.06,2.94-r.w),y:nn(y[1],.34+r.h[0],5.02-r.h[1])};return r.fixY!==void 0&&(v.y=r.fixY),e!=="garland"&&m==="left"&&Math.abs(v.u-.8)<1.46+r.w&&v.y-r.h[0]<4.75&&(v.u=nn(.8-1.46-r.w,-Xt+r.w+.02,3)),v}if(r.kind!=="floor"&&!r.huge){for(let u of["up","low"]){let h=Ml[u],f=o(1,h.y);if(f[0]>h.x[0]-.35&&f[0]<h.x[1]+.35&&f[2]>h.z[0]-.5&&f[2]<h.z[1]+.45)return{on:u,x:nn(f[0],h.x[0]+r.r*.8,h.x[1]-r.r*.8),z:nn(f[2],h.z[0]+r.r+.02,Math.max(h.z[0]+r.r+.02,h.z[1]-r.r*.85)),r:i}}if(r.kind==="shelf"){let u=o(1,3.4),h=u[0]>.35?"low":"up",f=Ml[h];return{on:h,x:nn(u[0],f.x[0]+r.r,f.x[1]-r.r),z:-2.15,r:i}}for(let u of["dresser","table"]){if(!this.has(u))continue;let h=this.pose(u),f=o(1,at[u].top),p=Math.cos(h.yaw),m=Math.sin(h.yaw),y=f[0]-h.p[0],g=f[2]-h.p[2],v=y*p-g*m,A=y*m+g*p;if(u==="table"){let I=Math.hypot(v,A),T=at.table.topR;if(I<T+.3){let P=Math.max(0,T-r.r*.8),w=I>P?P/I:1;return{on:u,x:v*w,z:A*w,r:i}}}else if(Math.abs(v)<1.2&&Math.abs(A)<.65)return{on:u,x:nn(v,-1+r.r,1-r.r),z:nn(A,-.4+r.r,.4-r.r)||0,r:i}}}let a=o(1,0),[l,c]=this.floorR(e,-i*Math.PI/4);return{on:"floor",x:nn(a[0],-Xt+l+.06,2.97-l),z:nn(a[2],-Xt+c+.06,2.97-c),r:i}}koronAt(e,t){let n=-e[1]/t[1];return{x:nn(e[0]+t[0]*n,-Xt+di+.1,3-di),z:nn(e[2]+t[2]*n,-Xt+di+.1,3-di)}}fitKoron(e=[]){let t=di*.92,n=this.koron(),i=[...this.present].filter(h=>!["wall","fixed"].includes(at[h].kind)&&!at[h].low&&this.spot(h).on==="floor").map(h=>{let f=this.spot(h),p=-(f.r??0)*Math.PI/4;return{x:f.x,z:f.z,r:at[h].r*.9,box:at[h].box,c:Math.cos(p),n:Math.sin(p)}}),r=(h,f)=>i.reduce((p,m)=>{let y=h-m.x,g=f-m.z;if(!m.box)return p+Math.max(0,t+m.r-Math.hypot(y,g)-.02);let v=y*m.c-g*m.n,A=y*m.n+g*m.c;return p+Math.max(0,t-Math.hypot(v-nn(v,-m.box[0],m.box[0]),A-nn(A,-m.box[1],m.box[1]))-.02)},0),o=e.filter(h=>this.has(h)&&at[h].kind==="small"&&this.spot(h).on==="floor").map(h=>this.spot(h)),a=(h,f)=>o.filter(p=>{let m=(h+f-p.x-p.z)*.707;return m>0&&m<3.1&&Math.abs(h-f-p.x+p.z)*.707<1.45}).length,l=(h,f)=>r(h,f)*9+a(h,f)*5,c=n,u=l(n.x,n.z);if(!u)return!1;for(let h=-Xt+di+.1;h<=3-di;h+=.12)for(let f=-Xt+di+.1;f<=3-di;f+=.12){let p=l(h,f)+Math.hypot(h-n.x,f-n.z);p<u&&(u=p,c={x:h,z:f})}return c===n?!1:(this.saved.koron={x:c.x,z:c.z},!0)}settle(e){let t=e==="koron"?{...this.koron(),on:"floor"}:{...this.spot(e)},n=at[e];if(e!=="koron"&&(n.kind==="wall"||n.low))return;let i=e==="koron"?di*.92:n.r*.9,r=[...this.present].filter(o=>o!==e&&at[o].kind!=="wall"&&at[o].kind!=="fixed"&&!at[o].low&&this.spot(o).on===t.on).map(o=>{let a=this.spot(o);return{x:a.x,z:a.z,r:at[o].r*.9,box:at[o].box,sprite:at[o].sprite,yaw:-(a.r??0)*Math.PI/4}});e!=="koron"&&t.on==="floor"&&!this.away&&r.push({...this.koron(),r:di*.92}),t.on==="table"&&r.push({x:-.3,z:.18,r:.34},{x:.3,z:-.3,r:.22});for(let o=0;o<24;o++){let a=!1;for(let l of r){let c=t.x-l.x,u=t.z-l.z,h=(i+l.r)*(n?.sprite&&l.sprite?.6:1),f=Math.hypot(c,u);if(l.box||n?.box){let m=l.box?l:{box:n.box,yaw:-(t.r??0)*Math.PI/4},y=l.box?i:l.r,g=Math.cos(m.yaw),v=Math.sin(m.yaw),A=l.box?1:-1,I=A*(c*g-u*v),T=A*(c*v+u*g),P=I-nn(I,-m.box[0],m.box[0]),w=T-nn(T,-m.box[1],m.box[1]);f=Math.hypot(P,w),h=y,f<1e-4?(c=0,u=A,f=.001):(c=A*(P*g+w*v),u=A*(-P*v+w*g))}if(f>=h-.002)continue;f<1e-4&&(c=1,u=.3,f=1.04);let p=(h-Math.min(f,h))/Math.max(f,.001);t.x+=c*p,t.z+=u*p,a=!0}if(t.on==="floor"){let[l,c]=e==="koron"?[di,di]:this.floorR(e,-(t.r??0)*Math.PI/4);t.x=nn(t.x,-Xt+l+.06,2.97-l),t.z=nn(t.z,-Xt+c+.06,2.97-c)}else if(Ml[t.on]){let l=Ml[t.on];t.x=nn(t.x,l.x[0]+n.r*.8,l.x[1]-n.r*.8),t.z=nn(t.z,l.z[0]+n.r*.8,-1.8)}else if(t.on==="dresser")t.x=nn(t.x,-1+n.r,1-n.r),t.z=nn(t.z,-.4+n.r,.4-n.r)||0;else if(t.on==="table"){let l=Math.hypot(t.x,t.z),c=at.table.topR-n.r*.5;l>c&&(t.x*=c/l,t.z*=c/l)}if(!a)break}e==="koron"?this.saved.koron={x:t.x,z:t.z}:this.saved[e]=t}};var lr={at:[.2,.5700000000000001,1.33],scale:.58,up:.4,door:[1.54,.38,-1.22]},Fs={at:[.35,.02,.1],scale:.86,door:[.7,.02,-2.05],entry:[-.6,.2,2.75],floor:.2,edge:1.35,lamps:[[2.25,3.05,-2.2,.42],[.7,2.3,-1.9,.8]]},cr=["kitchen","room","genkan","soto"],bl=["room","genkan","kitchen"],x0={kitchen:{at:[-.85,.02,1.72],scale:.74,doors:{room:[-.15,.02,2.8]},lamps:[[2.25,3.05,-2.2,.42],[.6,1.5,.5,.22]],wall:"#f8ecd6",keep:[.55,1.75,-2.555,-1.3],back:{x:1.14,w:.44,h:2.42,c:"#a3cbbc"},cell:{x:1,z:0,r:0}},room:{scale:.96,doors:{kitchen:[-1.3,.02,2.7]},cell:{x:0,z:0,r:0}},genkan:{at:Fs.at,scale:Fs.scale,doors:{room:Fs.entry,soto:Fs.door},lamps:Fs.lamps,keep:[-.35,1.75,-2.555,-2.1],back:{x:.7,w:.99,h:2.22,arch:!0,c:"#c99a68"},wall:"#f5ead7",cell:{x:0,z:1,r:0}},soto:{at:lr.at,scale:lr.scale,doors:{genkan:lr.door}}},Yd="varying vec3 vN; void main(){ vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",Kd=`uniform vec3 uSky, uSun, uSunDir, uC; varying vec3 vN; void main(){ vec3 n = normalize(vN); vec3 c = uC * (uSky * (.66 + .30 * n.y) + uSun * max(0., dot(n, uSunDir)) * .8); c = mix(c, 1. - .28 * exp(-(c - .72) / .28), step(.72, c)); gl_FragColor = vec4(c, 1.);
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
}`,v0=`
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
}`,_0=`attribute vec4 aSeed; uniform float uT, uAmb, uPx; varying float vA, vS; varying float vK;
void main(){ float u = fract(aSeed.x + uT * (.055 + .035 * aSeed.y)); vec3 p = vec3(-2.7 + aSeed.z * 3.2 + u * 2.2, 4.4 - u * 4.6, -2.8 + aSeed.w * 3.0 + u * 1.6); p.x += sin(uT * 1.1 + aSeed.y * 40.) * .22; p.z += cos(uT * .9 + aSeed.x * 40.) * .18;
  vA = smoothstep(0., .08, u) * (1. - smoothstep(.86, 1., u)) * uAmb; vS = uT * (1.2 + aSeed.y) + aSeed.z * 9.; vK = aSeed.w; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); gl_PointSize = uPx * (.11 + .06 * aSeed.y); }`,y0=`uniform vec3 uSky, uSun; varying float vA, vS, vK;
void main(){ vec2 p = (gl_PointCoord - .5) * 2.; float c = cos(vS), s = sin(vS); p = mat2(c, s, -s, c) * p; p.y *= 1.5 + .7 * sin(vS * 1.7); float r = length(p * vec2(1. + .35 * p.x, 1.)), a = (1. - smoothstep(.72, .9, r)) * vA; if (a < .01) discard;
  gl_FragColor = vec4(mix(vec3(.93, .50, .60), vec3(1., .78, .82), vK) * (uSky + uSun * .7), a);
  #include <colorspace_fragment>
}`,S0="varying vec2 vUv; varying vec3 vP; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",M0=`uniform sampler2D tP; uniform vec3 uSky, uSun, uWin; uniform vec3 uLampPos[2], uLampCol[2]; varying vec2 vUv; varying vec3 vP;
void main(){ vec4 t = texture2D(tP, vUv); float a = smoothstep(.35, .72, t.a); if (a < .02) discard; vec3 l = uSky * 1.0 + uSun * .42 + uWin * .08; for (int i = 0; i < 2; i++){ vec3 d = uLampPos[i] - vP; l += uLampCol[i] * 2.6 / (2.6 + dot(d, d)); }
  gl_FragColor = vec4(min(t.rgb * l, 1.), a);
  #include <colorspace_fragment>
}`,Zd="varying vec2 vUv; void main(){ float r = length(vUv - .5) * 2.; gl_FragColor = vec4(.16, .08, .05, .42 * (1. - smoothstep(.15, 1., r))); }";var b0=52,z1=8,k1=5,G1=8,V1=14,w0="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",H1="varying float vZ; varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vec4 v = viewMatrix * w; vZ = -v.z; gl_Position = projectionMatrix * v; }",Jd="vec2 pack(float v){ v = clamp(v, 0., .9999) * 255.; return vec2(floor(v) / 255., fract(v)); } float unpack(vec2 p){ return (floor(p.x * 255. + .5) + p.y) / 255.; }",W1=`uniform float uId; varying float vZ; varying vec3 vW; ${Jd} void main(){ gl_FragColor = vec4(pack(vZ / 30.), uId / 255., 1.); }`,T0="varying vec3 vP, vN; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = vec4(uv * 2. - 1., 0., 1.); }",X1=`
uniform sampler2D tDepth; uniform mat4 uProj; uniform vec3 uDir; uniform float uId, uMode, uW, uPick; varying vec3 vP, vN; ${Jd}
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
}`,q1=`
uniform sampler2D tSky, tSun, tWin, tAcc; varying vec2 vUv;
void main(){
  vec4 a = texture2D(tAcc, vUv);
  if (a.g < .002) for (int i = 0; i < 16; i++){ float t = float(i) * .7854, r = i < 8 ? 1. : 2.2; vec4 b = texture2D(tAcc, vUv + vec2(cos(t), sin(t)) * r / 1024.); if (b.g > .002) { a = b; break; } }
  float sky = a.g > .002 ? 1. - .92 * clamp(a.r / a.g, 0., 1.) : 1.; if (a.g <= .002) a.ba = vec2(1.);
  gl_FragColor = vec4(texture2D(tSky, vUv).r * sqrt(max(sky, 0.)), texture2D(tSun, vUv).r * sqrt(clamp(a.b, 0., 1.)), texture2D(tWin, vUv).r * sqrt(clamp(a.a, 0., 1.)), 1.);
}`,Y1=`
uniform sampler2D tFace[6]; uniform vec3 uAt; uniform float uGain, uShadow; uniform vec4 uOut; varying vec3 vP, vN; ${Jd}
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
}`,K1="uniform sampler2D tA; varying vec2 vUv; void main(){ vec4 a = texture2D(tA, vUv); if (a.a < .5) for (int i = 0; i < 16; i++){ float t = float(i) * .7854, r = i < 8 ? 1. : 2.2; vec4 b = texture2D(tA, vUv + vec2(cos(t), sin(t)) * r / 1024.); if (b.a > .5) { a = b; break; } } gl_FragColor = vec4(a.rgb, 1.); }";function A0({renderer:s,tex:e,receivers:t,sunDir:n,winDir:i}){let r=[],o=Q=>(r.push(Q),Q),a={minFilter:Qt,magFilter:Qt,generateMipmaps:!1,colorSpace:Un},l=!!(s.extensions.get("EXT_color_buffer_float")||s.extensions.get("EXT_color_buffer_half_float")),c={generateMipmaps:!0,minFilter:En,magFilter:Jt,depthBuffer:!1,colorSpace:Un},u=o(new An(2048,2048,c)),h=o(new An(1024,1024,c)),f=o(new An(512,512,a)),p=o(new An(1024,1024,{...a,type:fi,depthBuffer:!1})),m=o(new An(1024,1024,{...a,depthBuffer:!1})),y=Array.from({length:6},()=>o(new An(256,256,a))),g=Q=>o(new si({blending:Is,side:gn,depthTest:!1,depthWrite:!1,...Q})),v={transparent:!0,blending:ko,blendSrc:Bi,blendDst:Bi,blendSrcAlpha:Bi,blendDstAlpha:Bi},A=new Oi,I=new Oi,T=new Oi,P=new Oi,w={tDepth:{value:f.texture},uProj:{value:new et},uDir:{value:new N},uMode:{value:0},uW:{value:1}},x={tFace:{value:y.map(Q=>Q.texture)},uAt:{value:new N},uGain:{value:1},uShadow:{value:1},uOut:{value:new mt}},E=t.map(({mesh:Q,id:pe,glow:he})=>{let we={mesh:Q,id:pe,glow:he,list:[]},xe=(Ge,Ve)=>{let lt=new At(Q.geometry,Ve);return lt.frustumCulled=!1,lt.matrixAutoUpdate=!1,lt.matrixWorldAutoUpdate=!1,Ge.add(lt),we.list.push(lt),lt};return we.cast=xe(pe?A:I,g({vertexShader:H1,fragmentShader:W1,uniforms:{uId:{value:pe||200}},depthTest:!0,depthWrite:!0})),he||(we.recv=xe(T,g({vertexShader:T0,fragmentShader:X1,uniforms:{...w,uId:{value:pe}},...v})),we.lamp=xe(P,g({vertexShader:T0,fragmentShader:Y1,uniforms:x,...v}))),we}),k=new At(o(new Jn(2,2)),null);k.frustumCulled=!1;let B=new Oi;B.add(k);let X=new wi(-1,1,1,-1,0,1),Z=g({vertexShader:w0,fragmentShader:q1,uniforms:{tSky:{value:e.sky},tSun:{value:e.sun},tWin:{value:e.win},tAcc:{value:p.texture}}}),q=g({vertexShader:w0,fragmentShader:K1,uniforms:{tA:{value:m.texture}}}),K=new wi(-4.6,4.6,4.6,-4.6,0,30),Y=new Ln(90,1,.02,30),ae=new N(.2,2.3,.2),H=new N,U=new Ie(0,0,0),O=[];for(let Q=0;Q<b0;Q++){let pe=(Q+.5)/b0*.97+.02,he=Q*2.39996,we=Math.sqrt(1-pe*pe);O.push([0,new N(Math.cos(he)*we,pe,Math.sin(he)*we),1])}let z=(Q,pe,he,we)=>{let xe=new N().crossVectors(Q,new N(0,1,0)).normalize(),Ge=new N().crossVectors(Q,xe);for(let Ve=0;Ve<pe;Ve++){let lt=Ve*2.39996,Tt=Math.sqrt((Ve+.5)/pe)*he;O.push([we,Q.clone().addScaledVector(xe,Math.cos(lt)*Tt).addScaledVector(Ge,Math.sin(lt)*Tt).normalize(),1/pe])}};z(n,z1,.085,1),z(i,k1,.025,2);let ce=[[[1,0,0],[0,1,0]],[[-1,0,0],[0,1,0]],[[0,1,0],[0,0,1]],[[0,-1,0],[0,0,-1]],[[0,0,1],[0,1,0]],[[0,0,-1],[0,1,0]]],ye=o(new tr(new Uint8Array(4),1,1));ye.needsUpdate=!0;let ve=-1,W=[],ne=new Set,be=!l,fe=(Q,pe,he,we)=>{s.setRenderTarget(Q),we&&(s.setClearColor(0,0),s.clear()),s.render(pe,he)};function ge(Q){let pe=s.autoClear;s.autoClear=!1;try{Q()}finally{s.setRenderTarget(null),s.autoClear=pe,s.setClearColor(0,0)}}function Ne(){for(let Q of E)for(let pe of Q.list)pe.matrixWorld.copy(Q.mesh.matrix),pe.visible=Q.id===0||Q.mesh.visible&&!ne.has(Q.id)}function rt(){s.setRenderTarget(m),s.setClearColor(0,0),s.clear();let Q=W.filter(pe=>!ne.has(pe.id));x.uGain.value=0,x.uShadow.value=0,x.uOut.value.set(0,0,0,1),x.uAt.value.set(0,9,0),fe(m,P,X,!1);for(let pe of Q){if(x.uAt.value.copy(pe.at),x.uGain.value=pe.gain,x.uShadow.value=pe.shadow?1:0,x.uOut.value.set(pe.ch===0?1:0,pe.ch===1?1:0,pe.ch===2?1:0,0),pe.shadow){let he=E.filter(we=>we.id===pe.id&&(we.glow||pe.selfHide));for(let we of he)we.cast.visible=!1;Y.position.copy(pe.at),ce.forEach(([we,xe],Ge)=>{Y.up.set(...xe),Y.lookAt(H.set(...we).add(pe.at)),Y.updateMatrixWorld(),fe(y[Ge],A,Y,!0),fe(y[Ge],I,Y,!1)});for(let we of he)we.cast.visible=we.mesh.visible&&!ne.has(we.id)}fe(m,P,X,!1)}k.material=q,fe(h,B,X,!0)}function Xe(){Ne(),s.setRenderTarget(p),s.setClearColor(0,0),s.clear(),ve=0}function ze(Q){for(;Q>0&&ve<O.length;Q--,ve++){let[pe,he,we]=O[ve];K.position.copy(ae).addScaledVector(he,V1),K.up.set(0,1,0),Math.abs(he.y)>.98&&K.up.set(1,0,0),K.lookAt(ae),K.updateMatrixWorld(),K.updateProjectionMatrix(),fe(f,A,K,!0),w.uProj.value.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),w.uDir.value.copy(he),w.uMode.value=pe,w.uW.value=we,fe(p,T,X,!1)}return ve>=O.length?(k.material=Z,fe(u,B,X,!0),rt(),ve=-1,!0):!1}function qe(){s.setRenderTarget(p),s.setClearColor(0,0),s.clear(),Z.uniforms.tAcc.value=ye,k.material=Z,fe(u,B,X,!0),Ne(),rt()}return{light:u,lamp:h,get busy(){return ve>=0},refresh(Q,pe,he=!1){if(W=Q,ne=new Set(pe??[]),be){ge(qe);return}ge(()=>{Xe(),he&&ze(999)})},step(){if(ve<0)return!1;let Q;return ge(()=>{Q=ze(G1)}),Q},dispose(){for(let Q of r)Q.dispose()}}}var cs=24,E0=new N(0,1,0),Z1=new N(.6496,.3949,.6496),R0={mint:"#b9dcc8",berry:"#f2b9c4",sky:"#bfd7ea",lav:"#d6c6ea",cream:"#f6e6c4",white:"#f6f2ea",sage:"#a9bfa2",honey:"#e2b878"},$d={cab:[.4331,.6651,.5655],fridge:[.4586,.7061,.5997],panel:[.4191,.5367,.3958],door:[.2376,.4028,.3409],dado:[1,1,1]},J1={c_lav:["#f0e8ee","#cdbce0"],c_blue:["#eff0ee","#bccfe6"],c_apricot:["#fbf1df","#f0c092"],c_pink:["#faede6","#edbdc0"],c_mint:["#f3f3e6","#b7d5c3"]},$1={kitchen:[[.9245,.8676,.7584],[.4478,.6587,.567]],genkan:[[.8508,.78,.6675],[.6305,.3937,.2949]]},j1=`uniform mat4 uRoomInv; varying vec2 vUv; varying vec3 vR, vN, vL;
void main(){ vUv = uv; vL = position; mat4 m = uRoomInv * modelMatrix; vR = (m * vec4(position, 1.)).xyz; vN = normalize(mat3(m) * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,oh="uniform float uClip; uniform vec4 uKeep; bool cut(vec3 p){ return p.y > uClip && !(p.y < 3.4 && p.x > uKeep.x && p.x < uKeep.y && p.z > uKeep.z && p.z < uKeep.w); }",ah=`c = mix(c, 1. - .28 * exp(-(c - .72) / .28), step(.72, c)); gl_FragColor = vec4(c, 1.);
#include <colorspace_fragment>
`,Q1=`
uniform sampler2D tA, tS, tU; uniform vec3 uSky, uSun, uWin, uSunDir, uMul; uniform float uOn, uShadowOn, uFlat; uniform vec4 uShadow, uL1, uL2; varying vec2 vUv; varying vec3 vR, vN, vL; ${oh}
uniform vec4 uBoxA[${cs}], uBoxB[${cs}]; uniform vec2 uBoxC[${cs}]; uniform int uBoxN, uSelf; uniform vec4 uPane, uPaneB, uLamp[3];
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
  for (int i = 0; i < ${cs}; i++){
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
  for (int i = 0; i < ${cs}; i++){ if (i >= uBoxN) break; if (i == uSelf) continue; vec4 A = uBoxA[i], B = uBoxB[i]; vec3 v = P - A.xyz, e = d; mat2 r = mat2(A.w, B.w, -B.w, A.w); v.xz = r * v.xz; e.xz = r * e.xz; m *= 1. - through(v, e, B.xyz, uBoxC[i].x) * uBoxC[i].y; }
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
  ${ah}}`,C0=`uniform vec3 uSky, uSun, uDay; uniform float uOn; varying vec3 vR, vN, vL; ${oh} void main(){ if (cut(vR)) discard; vec3 day = uDay * (uSky * .8 + uSun * .5), on = vec3(1.05, .80, .42);
#ifdef ROUND
  { vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N; float nv = clamp(dot(N, vec3(.6496, .3949, .6496)), 0., 1.); day *= vec3(1.) - vec3(.16, .22, .34) * pow(1. - nv, 1.4) - .10 * max(0., -N.y); on = mix(vec3(1., .72, .32), vec3(1.06, .92, .62), pow(nv, .8)); }
#endif
  vec3 c = mix(day, on, min(1., uOn * 1.5)); ${ah}}`,ew=`uniform vec3 uSky, uSun, uSunDir; uniform float uOn; varying vec3 vR, vN, vL; ${oh}
void main(){ if (cut(vR)) discard; vec3 N = normalize(vN), V = vec3(.6496, .3949, .6496); float f = pow(1. - clamp(dot(N, V), 0., 1.), 1.8), k = max(0., dot(N, uSunDir)); vec3 tint = mix(vec3(.80, .89, .98), vec3(.98, .90, .97), .5 + .5 * sin(vL.x * 9. + vL.z * 7. + N.x * 2.)), c = mix(vec3(.93, .965, 1.), tint, .35 + .5 * f) * (uSky * (.80 + .16 * N.y) + uSun * (.18 + k * .36) + vec3(1., .66, .34) * uOn * .24);      // \u6CE1\uFF1A\u3046\u3059\u3044\u8679\u8272\u304C\u307E\u3056\u3063\u305F\u3001\u3084\u308F\u3089\u304B\u3044\u767D
  c += (uSky + uSun) * (smoothstep(.955, .99, dot(N, normalize(uSunDir + V))) * .40 + f * .10); ${ah}}`,tw=`uniform vec3 uSky, uSun, uTop, uBot; uniform float uStars; varying vec3 vR, vN, vL; ${oh} float h1(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
void main(){ if (cut(vR)) discard; vec2 p = vec2(vL.x, vL.y); vec3 g = mix(vec3(.38, .56, .16), vec3(.90, .88, .46), smoothstep(1.6, 3.7, p.y + .25 * sin(p.x * 2.3)));                  // \u7A93\u306E\u5916\uFF1A\u307C\u3093\u3084\u308A\u3057\u305F\u5EAD\u306E\u6728\u3082\u308C\u65E5
  for (int k = 0; k < 2; k++){ float s = k == 0 ? 3.1 : 5.3; vec2 q = p * s + float(k) * 7.3, id = floor(q), f = fract(q) - .5; float r = .26 + .20 * h1(id + 3.), e = 1. - smoothstep(r - .16, r + .04, length(f - (vec2(h1(id), h1(id + 9.)) - .5) * .34)); float w = h1(id + 5.); g = mix(g, w > .55 ? vec3(1., .97, .74) : w > .25 ? vec3(.74, .82, .34) : vec3(.36, .56, .20), e * .55); }
  float l = dot(uSky + uSun * .6, vec3(.3, .5, .2)); vec3 c = g * (uSky * .66 + uSun * .80); c = mix(c, mix(uBot, uTop, smoothstep(1.7, 3.6, p.y)) * (.4 + .6 * l), mix(.10, .62, uStars));
  { vec2 q = p * 5., id = floor(q), f = fract(q) - .5 - (vec2(h1(id), h1(id + 7.)) - .5) * .6; c += vec3(1., .96, .82) * step(.72, h1(id + 3.)) * (1. - smoothstep(.02, .12, length(f))) * uStars; } ${ah}}`;function I0({load:s,M:e,keep:t,Spring:n,light:i,clip:r,lampOn:o,sky:a,paper:l,colors:c,camQ:u,halo:h,blob:f,plush:p,tinted:m,isDead:y,wake:g}){let v={},A={},I={},T=new Ie(1,1,1),P=async(H,U)=>{let O=await createImageBitmap(await s(H),{colorSpaceConversion:"none",premultiplyAlpha:"none"});if(y())throw O.close?.(),Error("\u7D42\u4E86");let z=t(new on(O));return z.flipY=!1,z.generateMipmaps=!0,z.minFilter=En,z.magFilter=Jt,z.anisotropy=U?4:1,z.colorSpace=U?rn:Un,z.needsUpdate=!0,t({dispose:()=>O.close?.()}),z},w=H=>v[H]??=(async()=>{let[U,O,z,ce]=await Promise.all([s(H+".glb").then(W=>W.arrayBuffer()),P(H+"_albedo.webp",!0),P(H+"_sky.webp"),P(H+"_sun.webp")]),ye=await new Ls().parseAsync(U,""),ve={};if(y())throw Error("\u7D42\u4E86");return ye.scene.updateMatrixWorld(!0),ye.scene.traverse(W=>{if(W.isMesh){let ne=W.geometry;m(ne);for(let[be,fe]of Object.entries(ne.attributes))if(!(fe.array instanceof Float32Array)){let ge=new Float32Array(fe.count*fe.itemSize);for(let Ne=0;Ne<fe.count;Ne++)for(let rt=0;rt<fe.itemSize;rt++)ge[Ne*fe.itemSize+rt]=fe.getComponent(Ne,rt);ne.setAttribute(be,new Mn(ge,fe.itemSize))}ne.applyMatrix4(W.matrixWorld),t(ne),ne.computeBoundingBox(),ve[W.name.replace(/\./g,"")]=ne}}),A[H]={geo:ve,tex:{tA:{value:O},tS:{value:z},tU:{value:ce}}}})().catch(U=>{throw delete v[H],U}),x=H=>new Ie(H),E=(H,U)=>{if(!R0[U])return T;let O=x(R0[U]),z=$d[H];return new Ie(O.r/z[0],O.g/z[1],O.b/z[2])};class k{constructor(U,O,z,ce,ye={value:0}){this.id=U,this.type=O,this.group=z,this.items={},this.lifts={},this.high=!1,this.held="",this.main=O==="main",this.layout=this.main?null:new nh(O);let ve=ne=>Array.from({length:ne},()=>new mt),W=ce?.lamps??[[0,-9,0,9],[0,-9,0,9]];this.u={...i,uRoomInv:{value:new et},uClip:r,uKeep:{value:new mt(...ce?.keep??[9,9,9,9])},uShadowOn:ye,uL1:{value:new mt(...W[0])},uL2:{value:new mt(...W[1])},uBoxA:{value:ve(cs)},uBoxB:{value:ve(cs)},uBoxC:{value:Array.from({length:cs},()=>new Te)},uBoxN:{value:0},uPane:{value:new mt},uPaneB:{value:new mt},uLamp:{value:ve(3)},uMul:{value:T}},this.wall={tWallL:{value:null},tWallR:{value:null},uBaseL:{value:new Ie},uInkL:{value:new Ie},uBaseR:{value:new Ie},uInkR:{value:new Ie},uPaper:{value:new Te},uFull:{value:new Te}},this.floor={floor:{tFloor:{value:null},uLaid:{value:0}},deck:{tFloor:{value:null},uLaid:{value:0}}},this.zone={},this.out=[0,1].map(()=>({value:new Ie(ce?.wall??"#f3e9d8")})),this.wallHex=ce?.wall??"#f3e9d8",this.mats=[],this.index={},this.lit=this.mat({fragmentShader:C0,uniforms:{...this.u,uDay:{value:new Ie(.96,.86,.6)}}}),this.glow=this.mat({fragmentShader:C0,uniforms:{...this.u,uClip:{value:99},uDay:{value:new Ie(1.02,.97,.84)}},defines:{ROUND:1},side:gn}),this.foam=this.mat({fragmentShader:ew,uniforms:{...this.u,uClip:{value:99}}}),this.glass=this.mat({fragmentShader:tw,uniforms:{...this.u,uTop:a.uTop,uBot:a.uBot,uStars:a.uStars}})}mat(U){let O=e({vertexShader:j1,fragmentShader:Q1,...U});return this.mats.push(O),O}async build(){if(this.main)return await w("heya"),this;let U=this.type==="kitchen"||this.type==="genkan",O=await w(U?this.type:"shell"),z=O.tex;U||await w("heya");let ce=this.mat({defines:U?{EDGE:1}:{},uniforms:{...this.u,...z,uSelf:{value:-1}}}),ye=(fe,ge=z)=>this.zone[fe]=this.mat({uniforms:{...this.u,...ge,uSelf:{value:-1},uMul:{value:T}}}),ve=this.mat({defines:{WALL:1},uniforms:{...this.u,...z,...this.wall,uSelf:{value:-1}}}),W=fe=>this.mat({defines:fe==="deck"?{FLOOR:1,DECK:1}:{FLOOR:1},uniforms:{...this.u,...z,...this.floor[fe],uSelf:{value:-1}}}),ne=U?null:W("floor"),be=this.type==="genkan"?W("deck"):null;for(let[fe,ge]of Object.entries(O.geo)){if(Wt[fe])continue;let Ne=fe==="lit"?this.lit:fe==="wall"?ve:/^floor/.test(fe)?ne??ye(fe):fe==="deck"?be:$d[fe]?ye(fe):ce;this.add(ge,Ne)}if(U){let fe=await w("shell"),ge=this.layout.R,Ne=Object.fromEntries(["uBoxA","uBoxB","uBoxC"].map(rt=>[rt,{value:this.u[rt].value.map(Xe=>Xe.clone())}]));this.still=[...ge.solid??[]],this.under_={...Ne,uBoxN:{value:0}},this.laid=this.add(fe.geo.floor,this.mat({defines:{FLOOR:1},uniforms:{...this.u,...this.under_,...fe.tex,...this.floor.floor,uSelf:{value:-1}}})),this.laid.position.y=.004,this.laid.visible=!1}for(let fe of Sl[this.type].extra??[]){let ge=ye(fe,A.heya.tex);ge.defines.TINT=1,this.add(A.heya.geo[fe],ge)}return this.moveMat={},this}has(U){return!!A.heya||!U.some(O=>Wt[O]?.file==="heya")}mover(U){return this.moveMat[U]??=this.mat({defines:{MOVE:1},uniforms:{...this.u,...A[U].tex,uClip:{value:99},uSelf:{value:-1}}})}add(U,O){let z=new At(U,O);return z.frustumCulled=!1,this.group.add(z),z}item(U){if(this.items[U])return this.items[U];let O=Wt[U],z=[];if(this.lifts[U]={y:new n(170,15),s:new n(420,11)},O.plush)z.push(...p(U));else{let ce=A[O.file].geo,ye=this.mover(O.file),ve=new At(ce[U],ye);if(ve.onBeforeRender=()=>{let W=this.index[U]??-1;ye.uniforms.uSelf.value!==W&&(ye.uniforms.uSelf.value=W,ye.uniformsNeedUpdate=!0)},z.push(ve),ce[U+"_glow"]){z.push(new At(ce[U+"_glow"],this.glow));let W=ce[U+"_glow"].boundingBox.getCenter(new N),ne=h(U==="flight"?4:U==="moon"?3.4:2);ne.userData.at=W,z.push(ne)}ce[U+"_foam"]&&z.push(new At(ce[U+"_foam"],this.foam)),ce[U+"_pane"]&&z.push(new At(ce[U+"_pane"],this.glass))}for(let ce of z)ce.frustumCulled=!1,ce.userData.item=U,ce.userData.at||(ce.matrixAutoUpdate=!1),this.group.add(ce);return this.items[U]=z}set(U,O){this.layout.set(U,O);for(let z of U)Wt[z]&&this.item(z);this.show(),this.arrange()}show(){for(let[U,O]of Object.entries(this.items)){let z=this.layout.has(U)&&!(this.high&&this.tall(U));for(let ce of O)ce.visible=z&&!(this.high&&ce.userData.at)}}tall(U){let O=Wt[U],z=this.layout.pose(U);return O.kind==="wall"||O.kind!=="magnet"&&z.p[1]>1.45||z.on&&Wt[z.on].kind==="wall"}hideHigh(U){this.high===U||this.main||(this.high=U,this.show())}lift(U){let O=this.layout.pose(U);return(this.lifts[U]?.y.x??0)+(O.on?this.lift(O.on):0)}arrange(){let U=this.layout,O=this.u,z=new Set(this.held?[this.held,...this.under(this.held)]:[]);for(let ve of U.present){let W=Wt[ve],ne=this.items[ve];if(!ne)continue;let{p:be,yaw:fe,wall:ge,flip:Ne}=U.pose(ve),rt=this.lift(ve),Xe=this.lifts[ve].s.x;Z.set(be[0]+(ge==="left"?rt:0),be[1]+(ge?0:rt),be[2]+(ge==="right"?rt:0)),q.setFromAxisAngle(E0,W.plush?Math.PI/4:fe),K.set(1-Xe*.45,1+Xe,1-Xe*.45),ge&&K.setScalar(1+Xe*.4),W.plush&&Ne&&(K.x*=-1);let ze=U.look?.(ve);ze&&(K.multiplyScalar(ze.size),ze.angle&&q.multiply(B.setFromAxisAngle(W.plush?X:E0,-ze.angle*Math.PI/180))),Y.compose(Z,q,K).multiply(ae.makeTranslation(-W.pivot[0],-W.pivot[1],-W.pivot[2]));for(let qe of ne)qe.userData.at?qe.position.copy(qe.userData.at).applyMatrix4(Y).addScaledVector(Z1,1.5):qe.matrix.copy(Y)}let ce=U.casters(z);if(this.index={},ce.forEach((ve,W)=>{this.index[ve.id]=W,O.uBoxA.value[W].set(...ve.c,Math.cos(ve.yaw)),O.uBoxB.value[W].set(...ve.h,Math.sin(ve.yaw)),O.uBoxC.value[W].set(ve.round?1:0,ve.k*(ve.h[1]<.06?.6:1))}),O.uBoxN.value=ce.length,this.held&&this.layout.has(this.held)&&!["wall","magnet"].includes(Wt[this.held].kind)&&ce.length<cs){let ve=Wt[this.held],W=U.pose(this.held),ne=ce.length;O.uBoxA.value[ne].set(W.p[0],W.p[1]+.05,W.p[2],Math.cos(W.yaw)),O.uBoxB.value[ne].set(ve.hx*.9,.05,ve.hz*.9,Math.sin(W.yaw)),O.uBoxC.value[ne].set(ve.round?1:0,.7),O.uBoxN.value=ne+1,this.index[this.held]=ne;for(let be of this.under(this.held))this.index[be]=ne}if(this.laid?.visible){let ve=this.under_,W=this.still.length;this.still.forEach((be,fe)=>{ve.uBoxA.value[fe].set((be[0]+be[1])/2,be[4]/2,(be[2]+be[3])/2,1),ve.uBoxB.value[fe].set((be[1]-be[0])/2,be[4]/2,(be[3]-be[2])/2,0),ve.uBoxC.value[fe].set(be[5]??0,1)});let ne=Math.min(cs-W,O.uBoxN.value);for(let be of["uBoxA","uBoxB","uBoxC"])for(let fe=0;fe<ne;fe++)ve[be].value[W+fe].copy(O[be].value[fe]);ve.uBoxN.value=W+ne}this.lamps=[];for(let ve of U.present){let W=Wt[ve].lamp;W&&this.items[ve]&&this.lamps.push([new N(W[0],W[1],W[2]).applyMatrix4(this.items[ve][0].matrix),W[3]])}O.uLamp.value.forEach((ve,W)=>{let ne=this.lamps[W];ne?ve.set(ne[0].x,ne[0].y,ne[0].z,ne[1]):ve.set(0,0,0,0)});let ye=[...U.present].find(ve=>Wt[ve].window);if(O.uPaneB.value.x=0,ye){let ve=U.spot(ye),[W,ne,be,fe,ge,Ne]={w_bed:[2.55,.62,.89,2,3,-1],w_empty:[2.55,.54,.84,2,3,-1],w_study:[2.75,1.04,1.09,4,3,0],w_bath:[2.9,.56,.56,2,2,1]}[ye];O.uPane.value.set(ve.u,W,ne,be),O.uPaneB.value.set(ve.on==="left"?1:2,fe,ge,Ne)}}under(U){let O=[];for(let z of this.layout.children(U))O.push(z,...this.under(z));return O}async decorate(U){let O=this.ticket=(this.ticket??0)+1;this.papers=[U.left[0]!=="base"&&"wall_"+U.left[0],U.right[0]!=="base"&&"wall_"+U.right[0],U.floor!=="base"&&"floor_"+U.floor,U.deck&&U.deck!=="base"&&"floor_"+U.deck].filter(Boolean);let z=fe=>fe&&fe!=="base"?l(fe):null,[ce,ye,ve,W]=await Promise.all([U.left[0]!=="base"&&z("wall_"+U.left[0]),U.right[0]!=="base"&&z("wall_"+U.right[0]),U.floor!=="base"&&z("floor_"+U.floor),U.deck&&U.deck!=="base"&&z("floor_"+U.deck)]);if(y()||O!==this.ticket)return;let ne=this.wall;ne.tWallL.value=ce||null,ne.tWallR.value=ye||null,ne.uPaper.value.set(ce?1:0,ye?1:0),ne.uFull.value.set(U.left[0]==="daisy"?1:0,U.right[0]==="daisy"?1:0);for(let[fe,ge]of[["L",U.left[1]],["R",U.right[1]]]){let Ne=c[ge]??c.cream;ne["uBase"+fe].value.set(Ne[1]),ne["uInk"+fe].value.set(Ne[2])}let be=J1[U.floor];if(this.floor.floor.tFloor.value=ve||null,this.floor.floor.uLaid.value=ve?1:0,this.laid){this.laid.visible=!!(ve&&!be);for(let[fe,ge]of[["floorA",0],["floorB",1]]){let Ne=this.zone[fe],rt=be&&x(be[ge]),Xe=$1[this.type][ge];Ne.visible=!this.laid.visible,Ne.uniforms.uMul.value=rt?new Ie(rt.r/Xe[0],rt.g/Xe[1],rt.b/Xe[2]):T}this.arrange()}this.floor.deck.tFloor.value=W||null,this.floor.deck.uLaid.value=W?1:0;for(let[fe,ge]of Object.entries(this.zone))$d[fe]&&(ge.uniforms.uMul.value=E(fe,U[fe]));this.out[0].value.set(ce?(c[U.left[1]]??c.cream)[1]:this.wallHex),this.out[1].value.set(ye?(c[U.right[1]]??c.cream)[1]:this.wallHex),g()}frame(){this.group.updateMatrixWorld(!0),this.u.uRoomInv.value.copy(this.group.matrixWorld).invert();for(let U of Object.values(this.items))for(let O of U)O.userData.at&&O.quaternion.copy(this.group.quaternion).invert().multiply(u)}get springs(){return Object.values(this.lifts)}get busy(){return!!this.held||this.springs.some(U=>!U.y.calm||!U.s.calm)}step(U){let O=!1;for(let z of this.springs)(z.y.x||z.s.x||z.y.v||z.s.v||z.y.to)&&(O=!0,z.y.step(U),z.s.step(U),z.y.calm&&z.y.reset(),z.s.calm&&z.s.reset());return O}dispose(){this.gone=!0;for(let U of this.mats)U.dispose();for(let U of[...this.group.children])this.group.remove(U)}}let B=new mn,X=new N(0,0,1),Z=new N,q=new mn,K=new N,Y=new et,ae=new et;return{rooms:I,file:w,halo:h,blob:f,open(H,U,O,z,ce){return(I[H]??={ready:null,room:new k(H,U,O,z,ce)}).ready??=I[H].room.build().catch(ye=>{throw delete I[H],ye})},get:H=>I[H]?.room,close(H){I[H]?.room.dispose(),delete I[H]},papers:()=>Object.values(I).flatMap(H=>H.room.papers??[]),async piece(H,U,O){await w("heya");let z=I.main??={room:new k("main","main",U)},ce=z.room;ce.u.uRoomInv=O,ce.moveMat??=ce.mat({defines:{MOVE:1},uniforms:{...ce.u,uRoomInv:O,...A.heya.tex,uClip:{value:99},uSelf:{value:-1}}}),ce.glow.uniforms.uRoomInv=O;let ye=A.heya.geo,ve=[new At(ye[H],ce.moveMat)],W=ye[H+"_glow"]?new At(ye[H+"_glow"],ce.glow):null;return{body:ve,glow:W}}}}var P0={white:{name:"\u3057\u308D",body:"#fdf8f8",shade:"#f4d8d4",rim:"#fff5f2"},sakura:{name:"\u3055\u304F\u3089",body:"#ffdce1",shade:"#efa3a8",rim:"#ffdfe1"},sora:{name:"\u305D\u3089",body:"#d9e8f7",shade:"#a9bfe0",rim:"#f2f9ff"},yomogi:{name:"\u3088\u3082\u304E",body:"#dcebcb",shade:"#adc791",rim:"#f7fdea"},kiiro:{name:"\u304D\u3044\u308D",body:"#ffedc2",shade:"#efc37d",rim:"#fffae6"},fuji:{name:"\u3075\u3058",body:"#e6dcf3",shade:"#bfa8dc",rim:"#f8f3ff"}},L0={oak:"#dba06a",walnut:"#96694a",white:"#e2d6c6",herring:"#cf9a68",tatami:"#c3c48c",tile:"#e0cdbb",c_lav:"#d9cbe4",c_blue:"#ccd9e8",c_apricot:"#f0cfa6",c_pink:"#f0ccca",c_mint:"#cbdfcf"},Bn=1.05,Os=2.62,$t=2.66,nw=.62,pi=Object.keys(at),iw={dome:[0,.3,!0],bunny:[1,.24,!0],candle:[2,.085,!1],garland:[2,.035,!1],andon:[2,.36,!0],h_flight:[2,.34,!1]},Zo={dawn:{sky:["#c3c6ea",.62],sun:["#ffd9c4",.13],win:["#ffc9b0",.32],lamp:.55,top:"#8f9bd0",bot:"#f6c9bd",cloud:"#f3d6d8",stars:.25,moon:0,bg:"#e6e2ee",bg2:"#f5e6e2"},morning:{sky:["#f1f3ff",.8],sun:["#fff0d6",.4],win:["#ffe6b8",.62],lamp:0,top:"#a9cdf0",bot:"#fdeccf",cloud:"#fffaf0",stars:0,moon:0,bg:"#f3f3ee",bg2:"#fdf8ec"},day:{sky:["#fffaf2",.84],sun:["#fff6e4",.5],win:["#fff3d6",.28],lamp:0,top:"#8fc0ec",bot:"#dcedfa",cloud:"#ffffff",stars:0,moon:0,bg:"#f6f2e7",bg2:"#fffcf5"},evening:{sky:["#fff1e4",.8],sun:["#ffe2c0",.4],win:["#ffa963",.72],lamp:.62,top:"#b9a9d6",bot:"#ffc27c",cloud:"#ffd9b4",stars:0,moon:0,bg:"#f9ecdc",bg2:"#fff8ec"},night:{sky:["#a3a6de",.4],sun:["#b4bdf2",.08],win:["#a8bcf8",.3],lamp:1,top:"#1f2754",bot:"#56599a",cloud:"#7b7db4",stars:1,moon:1,bg:"#2b2c4d",bg2:"#474a75"}},Or=s=>new Ie(s),cn=(s,e=0,t=1)=>Math.max(e,Math.min(t,s)),Et=(s,e,t)=>{let n=cn((t-s)/(e-s));return n*n*(3-2*n)},qt=(s,e,t)=>s+(e-s)*t,jd=(s,e=1.4)=>1+(e+1)*(s-1)**3+e*(s-1)**2,an=new N(-.1,.075,.86),Qd=an.clone(),HE=new N(...lr.at),Bs=new N,lh=Math.PI/4,sw=`
uniform vec2 uGz; uniform float uGzTop; uniform mat4 uGzTo, uGzFrom;
vec3 lookUp(vec3 p){
  float w = smoothstep(0., .62, p.y / uGzTop), a = uGz.x * w, b = uGz.y * w, c = .46 * uGzTop, y = p.y - c;
  vec3 q = vec3(p.x, c + y * cos(b) + p.z * sin(b), p.z * cos(b) - y * sin(b));
  return vec3(q.x * cos(a) + q.z * sin(a), q.y, q.z * cos(a) - q.x * sin(a));
}
`,O0=`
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
}`,N0=`${O0}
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
}`,ep=`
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
}`,rw=`
${ep}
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
}`,ow=`
${ep}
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
}`,aw=`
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
}`,lw="varying vec3 vN, vP, vR; void main(){ vR = position; vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",cw=`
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
}`,El={transparent:!0,depthWrite:!1,depthTest:!1,blending:ko,blendSrc:Bi,blendDst:Bi,blendSrcAlpha:iu,blendDstAlpha:Bi},D0=`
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
}`,uw=`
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
}`,hw=`
varying float vA; varying float vK; varying float vS;
void main(){
  vec2 p = (gl_PointCoord - .5) * 2.; float r = length(p);
  float star = pow(max(0., 1. - abs(p.x)), 9.) * smoothstep(.16, 0., abs(p.y)) + pow(max(0., 1. - abs(p.y)), 9.) * smoothstep(.16, 0., abs(p.x));
  float v = (vS > .45 ? star * 1.1 : 0.) + exp(-r * r * 11.) * .85;
  vec3 c = mix(vec3(1., .80, .46), vec3(1., .72, .78), step(.72, vS)); c = mix(c, vec3(1., .97, .9), exp(-r * 6.));
  gl_FragColor = vec4(c * v * vA, 0.);
}`,U0="uniform float uOn; varying vec2 vUv; void main(){ float r = length(vUv - .5) * 2.; float v = exp(-r * r * 5.) * .30 + exp(-r * 6.) * .16; gl_FragColor = vec4(vec3(1., .72, .38) * v * uOn * smoothstep(1., .6, r), 0.); }",ur="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",F0=["albedo","sky","sun","win"],Ut=class{constructor(e,t){this.k=e,this.c=t,this.x=0,this.v=0,this.to=0}step(e){this.v+=(-this.k*(this.x-this.to)-this.c*this.v)*e,this.x+=this.v*e}get calm(){return Math.abs(this.x-this.to)<9e-4&&Math.abs(this.v)<.006}reset(){this.x=this.to,this.v=0}};async function WE({itemLook:s,canvas:e,front:t=null,load:n,maxDpr:i=2,onFrame:r,onLost:o,onPoke:a,onPlace:l,onLift:c,onTap:u,onSwipe:h,onHouse:f,onWide:p,onPick:m,reduced:y=!1,skin:g=null}){let[v,A,...I]=await Promise.all([n("hakoniwa.glb").then(d=>d.arrayBuffer()),n("door.glb").then(d=>d.arrayBuffer()),...F0.map(d=>n(d+".webp").then(_=>createImageBitmap(_,{colorSpaceConversion:"none",premultiplyAlpha:"none"})))]),T=await new Ls().parseAsync(v,""),P=new Ju({canvas:e,alpha:!0,antialias:!0,premultipliedAlpha:!0,powerPreference:"low-power",failIfMajorPerformanceCaveat:!1});if(!P.capabilities.isWebGL2&&P.capabilities.maxTextures<13)throw Error("WebGL2 \u304C\u4F7F\u3048\u307E\u305B\u3093");P.setClearColor(0,0),P.debug.onShaderError=(d,_,M,C)=>{throw Error("shader: "+d.getShaderInfoLog(M)+d.getShaderInfoLog(C))};let w=!1,x=1,E=1,k=40,B=d=>{d.preventDefault(),w||o?.()};e.addEventListener("webglcontextlost",B);let X=[],Z=d=>(X.push(d),d),q={};F0.forEach((d,_)=>{let M=Z(new on(I[_]));M.flipY=!1,M.generateMipmaps=d==="albedo",M.minFilter=d==="albedo"?En:Jt,M.magFilter=Jt,M.colorSpace=d==="albedo"?rn:Un,d==="albedo"&&(M.anisotropy=4),M.needsUpdate=!0,q[d]=M});let K=[...cr],Y=[...bl],ae={},H={...x0},U=new Oi,O=new Nn,z=new Nn,ce=new Nn,ye=new Nn,ve=new Nn,W={room:O,genkan:ye,kitchen:ve,soto:ce};U.add(z,...Object.values(W)),ce.visible=ye.visible=ve.visible=!1;let ne=new wi(-1,1,1,-1,.1,120),be=23.256*Math.PI/180,fe=new N(Math.cos(be)*Math.SQRT1_2,Math.sin(be),Math.cos(be)*Math.SQRT1_2),ge=new N(Math.SQRT1_2,0,-Math.SQRT1_2),Ne=new N().crossVectors(fe,ge).normalize(),rt=new N(0,1.77,0).addScaledVector(Ne,.52);ne.position.copy(rt).addScaledVector(fe,50),ne.up.set(0,1,0),ne.lookAt(rt),ne.updateMatrixWorld();let Xe=ne.quaternion.clone(),ze={uSky:{value:new Ie},uSun:{value:new Ie},uWin:{value:new Ie},uSunDir:{value:new N(.42,.95,.72).normalize()},uWinDir:{value:new N(-.86,1,.22).normalize()},uCam:{value:fe},uRight:{value:ge},uUp:{value:Ne},uFloorCol:{value:Or("#dba06a")},uLampPos:{value:[new N,new N]},uLampCol:{value:[new Ie(0,0,0),new Ie(0,0,0)]}},qe={uSq:{value:0},uWob:{value:0},uDent:{value:0},uTime:{value:0},uShiver:{value:0},uSag:{value:0},uLean:{value:new Te},uGaze:{value:new Te},uDentPos:{value:new N},uDentN:{value:new N(0,0,1)},uPullPos:{value:new N},uPull:{value:new N},uWhite:{value:0},uSweep:{value:9},uGround:{value:1}},Q={uBody:{value:new Ie},uShade:{value:new Ie},uRim:{value:new Ie}},pe={value:0},he={},we=[],xe=d=>{let _=Z(new si(d));return we.push(_),_},Ge={tAlbedo:{value:q.albedo},tLight:{value:null},tLamp:{value:null},uRoomInv:{value:new et},uLift:{value:new mt},uLampC:{value:new Ie},uKoron:Q.uBody,uKShade:Q.uShade,uShadow:{value:new mt(0,0,0,1.18)},uShadowOn:{value:1},uFlat:{value:1},uLampA:{value:new Ie},uLampB:{value:new Ie},uSky:ze.uSky,uSun:ze.uSun,uWin:ze.uWin},Ve={tWallL:{value:null},tWallR:{value:null},uBaseL:{value:new Ie},uInkL:{value:new Ie},uBaseR:{value:new Ie},uInkR:{value:new Ie},uFull:{value:new Te},tFloor:{value:null}},lt={value:new Ie(1,1,1)},Tt=xe({vertexShader:Tl,fragmentShader:Al,uniforms:{...Ge,uTint:lt}}),Mt={value:99},V=xe({vertexShader:Tl,fragmentShader:Al,defines:{CLIP:1},uniforms:{...Ge,uTint:lt,uClip:Mt}}),vn=xe({vertexShader:Tl,fragmentShader:Al,defines:{WALL:1,CLIP:1},uniforms:{...Ge,...Ve,uTint:lt,uClip:Mt}}),Rt=xe({vertexShader:Tl,fragmentShader:Al,defines:{FLOOR:1},uniforms:{...Ge,...Ve,uTint:lt}}),jt=xe({vertexShader:Tl,fragmentShader:Al,uniforms:{...Ge,uTint:lt},side:gn}),Ae={uTop:{value:new Ie},uBot:{value:new Ie},uCloud:{value:new Ie},uStars:{value:0},uMoon:{value:0}},Yt={value:0},Ke={},dt=xe({vertexShader:N0,fragmentShader:rw,transparent:!0,uniforms:{...ze,...qe,...Q,uBlink:{value:0},uEyeY:{value:0},uOpen:{value:1}}}),L=Or("#5e392c"),b=Or("#f8a9ab");T.scene.updateMatrixWorld(!0);let j=[];T.scene.traverse(d=>{d.isMesh&&j.push(d)});for(let d of j){let _=(d.parent&&d.parent!==T.scene&&!/^Scene/.test(d.parent.name)?d.parent.name:d.name).replace(/_\d+$/,"").replace(/\./g,"");if(Z(d.geometry),d.matrix.copy(d.matrixWorld),d.matrix.decompose(d.position,d.quaternion,d.scale),d.frustumCulled=!1,_.startsWith("koron")){let M=_!=="koron_body";if(!M)d.material=dt;else{d.geometry.computeBoundingBox();let C=d.geometry.boundingBox,D=_.includes("eye"),$=_.includes("cheek");d.material=xe({vertexShader:N0,fragmentShader:ow,transparent:!0,depthWrite:!$,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{...ze,...qe,uCol:{value:$?b:L},uKind:{value:$?1:0},uShine:{value:D?1:0},uBlink:D?pe:{value:0},uEyeY:{value:(C.min.y+C.max.y)/2-.02}}})}d.renderOrder=M?_.includes("cheek")?11:12:10,z.add(d),he[_]=d}else if(_==="sky")d.material=xe({vertexShader:ur,fragmentShader:cw,uniforms:Ae,side:gn}),O.add(d),he.sky=d;else if(_.endsWith("_glow")){d.geometry.computeBoundingBox();let M=d.geometry.boundingBox;d.material=xe({vertexShader:lw,fragmentShader:aw,side:gn,uniforms:{...ze,uBase:{value:Or("#fbefd6")},uEmit:lt,uOn:Yt,uTopY:{value:M.min.y},uH:{value:M.max.y-M.min.y}}});let C=M.getCenter(new N),D=new At(Z(new Jn(1,1)),xe({vertexShader:ur,fragmentShader:U0,uniforms:{uOn:Yt},...El,depthTest:!0}));D.userData.at=C.clone(),D.scale.setScalar({bunny:3,candle:1.5,garland:0,andon:2.6}[_.replace("_glow","")]??3.3),D.visible=_!=="garland_glow",D.renderOrder=5,O.add(d,D),(Ke[_.replace("_glow","")]??=[]).push(d,D),D.userData.halo=!0,d.userData.center=C}else d.material=d.material?.name==="wallpaint"?vn:d.material?.name==="floorpaint"?Rt:_==="plant"?jt:_==="base"?V:Tt,O.add(d),(he[_]??=[]).push(d)}he.koron_smile.visible=!1;let re=g?await g({BufferGeometry:Dn,BufferAttribute:Mn,Mesh:At,Texture:on,Vector2:Te,Vector3:N,LinearFilter:Jt,LinearMipmapLinearFilter:En,NoColorSpace:Un,M:xe,keep:Z,U:ze,S:qe,group:z,DEFORM:O0,LIGHTING:ep,GLTFLoader:Ls,wake:Je}).catch(d=>(console.warn("\u5225\u306E3D\u306E\u5B50:",d?.message||d),null)):null,me=["koron_body","koron_mouth","koron_smile"],Le=Object.fromEntries(Object.entries(he).filter(([d])=>d.startsWith("koron"))),Se=!1;re&&re.show(!1);let se=()=>!!(Se&&re.rigid?.()),de=()=>!!(Se&&!y&&R.t>=$t&&re.ambient?.()),Pe={uGz:{value:new Te},uGzTop:{value:2.04},uGzTo:{value:new et},uGzFrom:{value:new et}},Ye=!!re?.rigid&&re.gaze!==!1;if(Ye){let d=_=>{Object.assign(_.uniforms,Pe),_.vertexShader=_.vertexShader.replace("void main() {",sw+"void main() {").replace("#include <project_vertex>",`#include <project_vertex>
  mvPosition = viewMatrix * uGzFrom * vec4(lookUp((uGzTo * modelMatrix * vec4(transformed, 1.)).xyz), 1.); gl_Position = projectionMatrix * mvPosition;`)};z.traverse(_=>{if(_.isMesh)for(let M of[_.material].flat())M&&!M.isShaderMaterial&&(M.onBeforeCompile=d)})}let F={value:0},le={value:0},_e={uSky:ze.uSky,uSun:ze.uSun,uOn:Yt,uShadow:Ge.uShadow,uFlat:Ge.uFlat,uShadowOn:{value:0},uAmb:F,uT:le,uPx:{value:30},uL1:{value:new mt(3,.75,-2.05,.9)},uL2:{value:new mt(1.5,.75,-1,1.1)},uClip:{value:99},uKeep:{value:new mt(9,9,9,9)},uTop:Ae.uTop},Ee=xe({vertexShader:wl,fragmentShader:rh,vertexColors:!0,defines:{LEAF:1},side:gn,uniforms:_e}),Ue=d=>(d.attributes.color_1&&(d.setAttribute("color",d.attributes.color_1),d.deleteAttribute("color_1")),d);{let d=await new Ls().parseAsync(A,"");d.scene.updateMatrixWorld(!0),d.scene.traverse(_=>{_.isMesh&&(Z(Ue(_.geometry)),_.material=Ee,_.frustumCulled=!1,(he.door??=[]).push(_),_.userData.style=/^wa/.test(_.name)?"wa":"yo",_.userData.slide=/slide/.test(_.name))});for(let _ of he.door)O.add(_)}let ke=[["home",[1.62,.95,-2.12],[2.2,2.7,1.9]],["rod",[1.68,.72,.62],[1.5,1.75,1]]].map(([d,_,M])=>{let C=new At(Z(new bi(...M)));return C.position.set(_[0],_[1]+lr.up,_[2]),C.visible=!1,C.userData.item=d,ce.add(C),C}),ct=[["exit",[.7,1.5,-2.45],[2.2,3.1,.5]],["in",[.2,.15,2.18],[5.6,.4,1.6]]].map(([d,_,M])=>{let C=new At(Z(new bi(...M)));return C.position.set(..._),C.visible=!1,C.userData.item=d,ye.add(C),C}),Me=[["in",[-.4,.1,2.6],[3.6,.3,.8]]].map(([d,_,M])=>{let C=new At(Z(new bi(...M)));return C.position.set(..._),C.visible=!1,C.userData.item=d,ve.add(C),C}),xt={soto:ke,genkan:ct,kitchen:Me},Qe={},Be=[],yt={room:Ge.uShadowOn,soto:_e.uShadowOn,genkan:{value:0},kitchen:{value:0}},vt=I0({load:n,M:xe,keep:Z,Spring:Ut,light:{uSky:ze.uSky,uSun:ze.uSun,uWin:ze.uWin,uSunDir:ze.uSunDir,uOn:Yt,uShadow:Ge.uShadow,uFlat:Ge.uFlat},clip:Mt,lampOn:Yt,sky:Ae,paper:d=>cp(d),colors:th,camQ:Xe,tinted:Ue,isDead:()=>w,wake:()=>Je(),halo:d=>{let _=new At(Z(new Jn(1,1)),xe({vertexShader:ur,fragmentShader:U0,uniforms:{uOn:Yt},...El,depthTest:!0}));return _.scale.setScalar(d),_.renderOrder=5,_},plush:d=>$o(d)}),Rn={};function hr(d){let _=vt.get(d),M=Rn[d];if(!_?.moveMat||!M)return;_.layout.look=D=>s?.(d,D);for(let D of M.items)if(/^p\d+$/.test(D)){let $=at[D]?.sprite;$&&g0(D,at[D].r,$.H)}let C=M.items;if(!_.has(C)){if(M.miss===1)return;if(!M.miss){M.miss=1,vt.file("heya").then(()=>{M.miss=0,w||hr(d)},D=>{w||(console.warn("\u5C0F\u7269:",D?.message||D),M.miss=2,hr(d))});return}M.miss=0,C=C.filter(D=>Wt[D]?.file!=="heya")}if(M.sent!==M.key){if(M.sent=M.key,_.held)return;_.set(C,M.place),qn()}M.decorSent!==M.decorKey&&(M.decorSent=M.decorKey,_.decorate(M.decor).then(hp,D=>{M.decorSent="",console.warn("\u304A\u90E8\u5C4B\u306E\u67C4:",D?.message||D)})),Je()}function fr(d){return d==="room"?Promise.resolve():d!=="soto"?vt.open(d,ae[d]??d,W[d],H[d],yt[d]).then(async()=>{let _=vt.get(d);_&&!_.has(Rn[d]?.items??[])&&await vt.file("heya").catch(()=>{}),w||hr(d)}):Qe[d]??=(async()=>{let _=W[d],M=lr.up,C=_e,[D,...$]=await Promise.all([n(d+".glb").then(zt=>zt.arrayBuffer()),...["albedo","sky","sun"].map(zt=>n(`${d}_${zt}.webp`).then(vi=>createImageBitmap(vi,{colorSpaceConversion:"none",premultiplyAlpha:"none"})))]),te=await new Ls().parseAsync(D,"");if(w)throw Error("\u7D42\u4E86");let[oe,Re,$e]=$.map((zt,vi)=>{let Yi=Z(new on(zt));return Yi.flipY=!1,Yi.generateMipmaps=!0,Yi.minFilter=En,Yi.magFilter=Jt,Yi.anisotropy=vi?1:4,Yi.colorSpace=vi?Un:rn,Yi.needsUpdate=!0,I.push(zt),Yi}),ft={tex:xe({vertexShader:wl,fragmentShader:rh,uniforms:{...C,tA:{value:oe},tS:{value:Re},tU:{value:$e}}}),leaf:Ee,lit:xe({vertexShader:wl,fragmentShader:rh,defines:{LIT:1},uniforms:C}),water:xe({vertexShader:wl,fragmentShader:v0,transparent:!0,depthWrite:!1,side:gn,uniforms:C})};te.scene.updateMatrixWorld(!0);let Bt=[];te.scene.traverse(zt=>{zt.isMesh&&Bt.push(zt)});for(let zt of Bt){Z(Ue(zt.geometry)),zt.matrix.copy(zt.matrixWorld),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.position.y+=M;let vi=zt.material.name.split(".")[0];zt.material=ft[vi]??ft.tex,zt.frustumCulled=!1,vi==="water"&&(zt.renderOrder=3),/bob/.test(zt.name)&&(zt.userData.y=zt.position.y,Be.push(zt)),_.add(zt)}let Ft=46,kn=[],qi=77,Vl=()=>(qi=qi*16807%2147483647)/2147483647;for(let zt=0;zt<Ft*4;zt++)kn.push(Vl());let xr=Z(new Dn);xr.setAttribute("position",new Sn(new Float32Array(Ft*3),3)),xr.setAttribute("aSeed",new Sn(kn,4));let vr=new ir(xr,xe({vertexShader:_0,fragmentShader:y0,transparent:!0,depthWrite:!1,uniforms:_e}));vr.frustumCulled=!1,vr.renderOrder=13,vr.position.y=lr.up,ce.add(vr)})().catch(_=>{throw delete Qe[d],_})}let Jo={},zs=null;function $o(d){let _=at[d].sprite,M=_.iro?"plush2":"plush";if(zs??=xe({vertexShader:ur,fragmentShader:Zd,transparent:!0,depthWrite:!1}),!Jo[M]){let oe={value:null};Jo[M]=xe({vertexShader:S0,fragmentShader:M0,transparent:!0,side:gn,uniforms:{...ze,tP:oe}}),n(`../pond/${M}.webp`).then(Re=>createImageBitmap(Re,{colorSpaceConversion:"none",premultiplyAlpha:"none"})).then(Re=>{if(w)return Re.close?.();let $e=Z(new on(Re));$e.flipY=!1,$e.generateMipmaps=!0,$e.minFilter=En,$e.magFilter=Jt,$e.colorSpace=rn,$e.needsUpdate=!0,I.push(Re),oe.value=$e,Je()}).catch(Re=>console.warn("\u306C\u3044\u3050\u308B\u307F:",Re?.message||Re))}let C=Z(new Jn(_.W,_.H)),D=C.attributes.uv;C.translate(0,_.H/2+.005,0);for(let oe=0;oe<4;oe++)D.setXY(oe,(_.x+D.getX(oe)*_.w)/1254,(_.y+(1-D.getY(oe))*_.h)/1254);let $=new At(C,Jo[M]),te=new At(Z(new Jn(_.W*1.15,_.W*.62)),zs);return te.geometry.rotateX(-Math.PI/2),te.geometry.translate(0,.014,0),$.renderOrder=6,te.renderOrder=4,[$,te]}function us(d){if(he[d])return;let[_,M]=$o(d);for(let C of[_,M])C.matrixAutoUpdate=!1,C.frustumCulled=!1,C.userData.item=d,O.add(C);he[d]=[_,M],ks.push(_)}let Br={};function Rl(d){return Br[d]??=vt.piece(d.slice(2),O,Ge.uRoomInv).then(({body:_,glow:M})=>{if(w)return;let C=at[d],D=[..._];if(C.kind!=="wall"&&!C.low){zs??=xe({vertexShader:ur,fragmentShader:Zd,transparent:!0,depthWrite:!1});let te=new At(Z(new Jn(C.r*2.9,C.r*2.9)),zs);te.geometry.rotateX(-Math.PI/2),te.geometry.translate(0,.014,0),te.renderOrder=4,D.push(te)}if(M){let te=M.geometry.boundingBox.getCenter(new N),oe=vt.halo(4);oe.userData.at=te,oe.userData.halo=!0,M.userData.center=te,Ke[d]=[M,oe]}for(let te of[...D,...M?[M]:[]])te.matrixAutoUpdate=!1,te.frustumCulled=!1,te.userData.item=d,O.add(te);M&&O.add(Ke[d][1]),he[d]=D,ks.push(..._,...M?[M]:[]);let $=!!R.present[d];for(let te of[...D,...Ke[d]??[]])te.visible=$;S?.live||We(),Je()}).catch(_=>{delete Br[d],console.warn("\u5C0F\u7269:",_?.message||_)})}let nt=new sh,hs=[],ks=[],Gs={},un={};pi.forEach((d,_)=>{Gs[d]=_+1,un[d]={y:new Ut(170,15),s:new Ut(420,11)}});for(let d of he.base)hs.push({mesh:d,id:0});for(let d of pi){for(let _ of he[d]??[])_.matrixAutoUpdate=!1,hs.push({mesh:_,id:Gs[d],glow:d==="door"}),d!=="curtain"&&ks.push(_),_.userData.item=d;for(let _ of Ke[d]??[])_.userData.halo||(_.matrixAutoUpdate=!1,hs.push({mesh:_,id:Gs[d],glow:!0}),ks.push(_),_.userData.item=d)}let Gi=A0({renderer:P,tex:q,receivers:hs,sunDir:ze.uSunDir.value,winDir:ze.uWinDir.value});X.push(Gi),Ge.tLight.value=Gi.light.texture,Ge.tLamp.value=Gi.lamp.texture;let Vs=new et,dr=new et,Cl=new N,zr=new mn,Hs=new N,kr=new N(0,1,0),S=null,G="",ie=d=>{let _=nt.spot(d),M=_.on==="table"||_.on==="dresser"?un[_.on].y.x:0;return un[d].y.x+M};function J(){for(let _ of pi){if(!nt.has(_))continue;let{p:M,yaw:C,wall:D,flip:$}=nt.pose(_),te=at[_],oe=un[_].s.x,Re=ie(_);Cl.set(M[0]+(D==="left"?Re:0),M[1]+(D?0:Re),M[2]+(D==="right"?Re:0)),zr.setFromAxisAngle(kr,C),Hs.set(1-oe*.45,1+oe,1-oe*.45),D&&Hs.setScalar(1+oe*.4),te.scale&&Hs.multiply(Ii.set(...te.scale)),te.sprite&&(zr.setFromAxisAngle(kr,lh),$&&(Hs.x*=-1));let $e=s?.("room",_);$e&&(Hs.multiplyScalar($e.size),$e.angle&&zr.multiply(Ci.setFromAxisAngle(D||te.sprite?Ii.set(0,0,1):kr,-$e.angle*Math.PI/180))),Vs.compose(Cl,zr,Hs).multiply(dr.makeTranslation(-te.pivot[0],-te.pivot[1],-te.pivot[2])),_==="door"&&rp.copy(Vs);for(let ft of he[_]??[])ft.matrix.copy(Vs);for(let ft of Ke[_]??[])ft.userData.halo?ft.position.copy(ft.userData.at).applyMatrix4(Vs):ft.matrix.copy(Vs)}let d=nt.koron();Qd.set(d.x,ee(d.x,d.z),d.z)}function ee(d,_){let M=nt.has("rug")&&(()=>{let $=nt.pose("rug").p;return Math.hypot(d-$[0],_-$[2])<1.9*(s?.("room","rug").size??1)})(),C=nt.has("zabuton")?nt.pose("zabuton").p:null,D=C?1-Et(.55,1.15,Math.hypot(d-C[0],_-C[2])):0;return Math.max(M?.075:0,D*.215)}let Fe=()=>{let d=[];for(let[_,[M,C,D]]of Object.entries(iw)){if(!nt.has(_))continue;let $=Ke[_]?.[0];if(!$)continue;let te=_==="garland"?[-1.9,-1.2,-.6,.6,1.2,1.9].map(oe=>new N(at.garland.pivot[0]+oe,4.62,-2.36)):[$.userData.center.clone()];for(let oe of te)d.push({id:Gs[_],at:oe.applyMatrix4($.matrix),ch:M,gain:C,shadow:D})}return d};function We(d=!1,_=null){let M=_?[_,...nt.children(_)]:[];J(),Gi.refresh(Fe(),M.map(C=>Gs[C]),d),qn(),Je()}let Ce=new At(Z(new Jn(1,1)),xe({vertexShader:ur,fragmentShader:D0,...El,uniforms:{uGlow:{value:0},uRay:{value:0},uRot:{value:0},uRing:{value:0},uTintA:{value:new Ie(1,.9,.74)}}}));Ce.quaternion.copy(Xe),Ce.renderOrder=8;let Oe=Ce.clone();Oe.material=xe({vertexShader:ur,fragmentShader:D0,...El,uniforms:{...Ce.material.uniforms,uGlow:{value:0},uRay:{value:0},uRing:{value:0}}}),Oe.renderOrder=20,U.add(Ce,Oe);let it=96,ut=[],Pt=11,je=()=>(Pt=Pt*16807%2147483647)/2147483647;for(let d=0;d<it;d++)ut.push(je(),je(),je(),d/it);let bt=Z(new Dn);bt.setAttribute("position",new Sn(new Float32Array(it*3),3)),bt.setAttribute("aSeed",new Sn(ut,4));let Kt=new ir(bt,xe({vertexShader:uw,fragmentShader:hw,...El,uniforms:{uT:qe.uTime,uGather:{value:0},uBurst:{value:0},uLand:{value:0},uPx:{value:20},uFrom:{value:new N},uAt:{value:new N},uR:{value:ge},uU:{value:Ne}}}));Kt.frustumCulled=!1,Kt.renderOrder=21,U.add(Kt);let R={cx:0,cy:0,t:0,dirn:0,rate:1,actor:"koron",from:{x:0,y:0,w:100},danceTo:0,yaw:0,pitch:0,view:1,landed:9,clock:0,picW:2.48,actorSize:1,present:{},at:"room",get out(){return this.at!=="room"},trip:null,touch:0,hu:0,hv:0},ue={sq:new Ut(300,8.5),wob:new Ut(520,8),lx:new Ut(210,6.4),lz:new Ut(210,6.4),dent:new Ut(420,15),px:new Ut(260,8),py:new Ut(260,8),pz:new Ut(260,8),yaw:new Ut(90,15),pit:new Ut(90,15),kl:new Ut(150,14),ex:new Ut(120,4.2),ey:new Ut(150,4.6),ez:new Ut(120,4.2)},Cn={sq:[230,6.2],wob:[420,6.4],lx:[210,5.2],lz:[210,5.2]},Ze=Object.fromEntries(Object.keys(Cn).map(d=>[d,[ue[d].k,ue[d].c]]));function zn(d){if(d=!!(d&&re),d!==Se){Se=d;for(let _ of Object.values(Le))_.visible=!d;re.show(d);for(let _ of me)he[_]=d?re.parts[_]:Le[_];for(let[_,[M,C]]of Object.entries(d?Cn:Ze))ue[_].k=M,ue[_].c=C;for(let _ of["ex","ey","ez"])ue[_].to=0,ue[_].reset()}}let Ot=()=>{Se&&(ue.ex.to=ue.lx.x*1.5+ue.px.x*.55,ue.ey.to=ue.sq.x*1.1+ue.py.x*.5,ue.ez.to=ue.lz.x*1.5+ue.pz.x*.55)},mi=d=>.42*Math.tanh(d/.42),ln=0,ai=null,fn=0,Xn=0,pt=!1,hn=null,In=0,kt=0,dn=!0,ei=.15,Il=.29,B0=.25,De={yaw:new Ut(34,10.5),up:new Ut(34,10.5),turn:new Ut(110,19),ry:0,rp:0,sy:0,sp:0,movedAt:0,wait:!1,joyAt:0,joyTo:0,go:0,goTo:0,plan:null,busyAt:0},Pl=[De.yaw,De.up,De.turn],Gr=0,Ll=()=>R.actor==="koron"&&!(Se&&(re.gaze===!1||re.rigid?.())),Nl=()=>R.actor!=="koron",z0=()=>Nl()||Ll()||se()&&Ye&&(!!re.ambient?.()||(re.headTop?.()??9)<2.03||R.clock<De.joyTo||ot.on||R.hu>0)&&!R.trip&&S?.id!=="koron",tp=(d,_,M)=>{let C=Math.atan2(d,_)-lh,D=Math.atan2(Math.sin(C),Math.cos(C));return Math.abs(D)>2.5&&De.go?Math.sign(De.go)*M:cn(D,-M,M)};function np(){let d=z0()&&R.t>=$t,_=R.hu>0,M=_?0:R.yaw,C=_?0:R.pitch,D=R.clock;if(R.trip||(De.turn.to=0),(M!==De.ry||C!==De.rp)&&(De.ry=M,De.rp=C,De.movedAt=D,De.wait=!0),De.wait&&D-De.movedAt>.3&&(De.wait=!1,De.sy=M,De.sp=C),De.plan&&D>De.plan[0].till&&(De.plan.shift(),De.plan[0]?De.plan[0].till=D+De.plan[0].t:De.plan=null),!d){De.plan=null,De.yaw.to=De.up.to=De.turn.to=0;return}if(y){De.yaw.to=0,De.up.to=ei;return}let $=cn(-De.sy*.86,-.42,.42),te=ei+De.sp*.6;R.trip?($=0,te=.02):S?.live&&S.id==="koron"&&D<De.goTo?($=De.go,te=.03):D>=De.joyAt&&D<De.joyTo?te+=Il-ei:De.plan&&($=cn($+De.plan[0].y,-.5,.5),te=De.plan[0].u),De.yaw.to=$,De.up.to=te}let Dl=(d=1.6)=>{De.plan=null,De.busyAt=performance.now(),y||(De.joyAt=R.clock+.08,De.joyTo=R.clock+d)},Ul=()=>Dl((re.headTop?.()??9)<2?4.6:2.9),k0=()=>{De.plan=null,De.wait=!1,De.ry=De.sy=R.yaw,De.rp=De.sp=R.pitch,De.joyTo=De.goTo=0,np();for(let d of Pl)d.reset()},G0=()=>De.wait||De.plan||R.clock<De.joyTo||Pl.some(d=>!d.calm);function ip(d=Math.random()<.5?-1:1){if(y||!(Ll()||Nl())||R.t<$t||ai||wt||S||fs||R.trip||R.dirn||R.hu>0||ot.on||R.danceTo||R.clock<De.joyTo)return!1;if(Nl())return De.plan=[{t:1.5,till:R.clock+1.5,y:d*.16,u:B0}],Je(),!0;let _=1+Math.random()*.6;return De.plan=[{t:_,till:R.clock+_,y:d*(.26+Math.random()*.1),u:.05}],Math.random()<.45&&De.plan.push({t:.9,till:0,y:-d*.2,u:.1}),In||(In=R.clock),Je(),!0}function V0(){Gr||y||pt||w||!(Ll()||Nl())||R.t<$t||(Gr=setTimeout(()=>{Gr=0,!(pt||w||document.hidden)&&(performance.now()-De.busyAt<6e3||!ip())&&Je()},8e3+Math.random()*8e3))}let sp=d=>{let _=vt.get(d);if(!_?.moveMat||!Rn[d])return null;let M=Rn[d].key+(_.moves??0);return _.stayKey!==M&&(_.stayKey=M,_.stay=_.layout.koron()),_.stay},wn={},fw=structuredClone(Zo.day),Fl=null,Vr="day",Vi=1;function H0(d,_){if(S?.live)return;let M=R.present,C=Object.fromEntries(pi.map(te=>[te,d.includes(te)])),D=JSON.stringify([C,_??{}]);if(D===G)return;let $=!G;G=D,R.present=C;for(let te of pi)C[te]&&(at[te].sprite?us(te):te.startsWith("h_")&&Rl(te));nt.set(pi.filter(te=>C[te]),_);for(let te of pi)C[te]&&te.startsWith("h_")&&!nt.saved[te]&&nt.settle(te);nt.placeDoor();for(let te of pi){for(let oe of he[te]??[])oe.visible=C[te];for(let oe of Ke[te]??[])oe.visible=C[te]&&!(te==="garland"&&oe.userData.halo)}if(Qo(),ot.on)for(let te of pi)C[te]&&!M[te]&&(un[te].s.v=2.4);We($||!R.dirn&&R.t<$t)}let jo="yo",rp=new et,W0=new et,op=()=>!!(R.present.door&&nt.doorFits&&jo!=="none"),Qo=()=>{for(let d of he.door)d.visible=R.present.door&&nt.doorFits&&d.userData.style===jo};function X0(d){d!==jo&&(jo=d,at.door.w=d==="wa"?1.14:.6,nt.placeDoor(),Qo(),G&&We())}function ap(d){let _=P0[d]??P0.white;Q.uBody.value.set(_.body),Q.uShade.value.set(_.shade),Q.uRim.value.set(_.rim),Je()}let Hr=new Map,lp=0;function cp(d){return Hr.has(d)||Hr.set(d,n(d+".webp").then(_=>createImageBitmap(_,{colorSpaceConversion:"none",premultiplyAlpha:"none"})).then(_=>{if(w)throw _.close?.(),Error("\u7D42\u4E86");let M=Z(new on(_));return M.flipY=!1,M.wrapS=M.wrapT=$i,M.generateMipmaps=!0,M.minFilter=En,M.magFilter=Jt,M.anisotropy=4,M.colorSpace=d.startsWith("floor")?rn:Un,M.needsUpdate=!0,M.userData={img:_},M}).catch(_=>{throw Hr.delete(d),_})),Hr.get(d)}async function q0({floor:d,left:_,right:M}){let C=++lp,D=["floor_"+d,"wall_"+_[0],"wall_"+M[0]],[$,te,oe]=await Promise.all(D.map(cp));if(!(w||C!==lp)){Ve.tFloor.value=$,Ve.tWallL.value=te,Ve.tWallR.value=oe,Ve.uFull.value.set(_[0]==="daisy"?1:0,M[0]==="daisy"?1:0),ze.uFloorCol.value.set(L0[d]??L0.oak);for(let[Re,$e]of[["L",_[1]],["R",M[1]]]){let ft=th[$e]??th.cream;Ve["uBase"+Re].value.set(ft[1]),Ve["uInk"+Re].value.set(ft[2])}up=D,hp(),Je()}}let up=[];function hp(){let d=[...up,...vt.papers()];for(let[_,M]of Hr)d.includes(_)||(Hr.delete(_),M.then(C=>{C.dispose(),C.userData.img.close?.(),X.splice(X.indexOf(C),1)},()=>{}))}let Ws=(d,_,M)=>new Ie(d).lerp(new Ie(_),M),ch=()=>R.trip?R.trip.u<.5?R.trip.from:R.trip.to:R.at,fp=()=>ch()!=="room";function qn(){let d=Fl??Zo[Vr],_=Zo[Vr],M=Vi,C=(oe,Re)=>Ws(d[oe][0],_[oe][0],M).multiplyScalar(qt(d[oe][1],_[oe][1],M));wn.sky=C("sky"),wn.sun=C("sun"),wn.win=C("win"),wn.lamp=qt(d.lamp,_.lamp,M),ze.uSky.value.copy(wn.sky),ze.uSun.value.copy(wn.sun),ze.uWin.value.copy(wn.win),Ae.uTop.value.copy(Ws(d.top,_.top,M)),Ae.uBot.value.copy(Ws(d.bot,_.bot,M)),Ae.uCloud.value.copy(Ws(d.cloud,_.cloud,M)),Ae.uStars.value=qt(d.stars,_.stars,M),Ae.uMoon.value=qt(d.moon,_.moon,M),Yt.value=wn.lamp;let D=new Ie(1,.66,.3),$=R.present.dome?"dome":"",te=R.present.bunny;Ge.uLampA.value.copy(D).multiplyScalar($?wn.lamp*1.15:0),Ge.uLampB.value.copy(new Ie(1,.74,.36)).multiplyScalar(te?wn.lamp*.9:0),Ge.uLampC.value.copy(new Ie(1,.72,.4)).multiplyScalar(wn.lamp),ze.uLampCol.value[0].copy(D).multiplyScalar($?wn.lamp*.85*(fp()?0:1):0),ze.uLampCol.value[1].copy(D).multiplyScalar(te?wn.lamp*.6*(fp()?0:1):0),R.lampAt=[$?Ke.dome[0].userData.center.clone().applyMatrix4(Ke.dome[0].matrix):null,te?Ke.bunny[0].userData.center.clone().applyMatrix4(Ke.bunny[0].matrix):null],(vt.get(ch())?.lamps??[]).slice(0,2).forEach(([Re,$e],ft)=>{R.lampAt[ft]=Re,ze.uLampCol.value[ft].copy(D).multiplyScalar(wn.lamp*.5*$e)}),wn.bg="#"+Ws(d.bg,_.bg,M).getHexString(),wn.bg2="#"+Ws(d.bg2,_.bg2,M).getHexString(),wn.dark=qt(d.stars,_.stars,M)}function Y0(d,_=!1){if(!Zo[d]||d===Vr&&(Vi===1||!_))return;let M=Fl??Zo[Vr],C=Zo[Vr],D=Vi,$=oe=>"#"+Ws(M[oe],C[oe],D).getHexString(),te=oe=>["#"+Ws(M[oe][0],C[oe][0],D).getHexString(),qt(M[oe][1],C[oe][1],D)];Fl={sky:te("sky"),sun:te("sun"),win:te("win"),lamp:qt(M.lamp,C.lamp,D),top:$("top"),bot:$("bot"),cloud:$("cloud"),stars:qt(M.stars,C.stars,D),moon:qt(M.moon,C.moon,D),bg:$("bg"),bg2:$("bg2")},Vr=d,Vi=_||y?1:0,qn(),Je()}let Xs={top:0,bottom:0},ea=1;function K0(d,_,M=Xs){x=Math.max(1,d),E=Math.max(1,_),Xs=M,ea=Math.min(window.devicePixelRatio||1,i),P.setPixelRatio(ea),P.setSize(x,E,!1),Ri(),Je()}let Ol=40,ta=0,fs=null,_n={z:new Ut(170,24),x:new Ut(170,24),y:new Ut(170,24)};_n.z.x=_n.z.to=1;let Z0=2.5,J0=.84,$0=1.2,dp=(d,_)=>{let M=Math.max(0,_-1)*.46;return cn(d,-M,M)},ot={on:!1,u:0,bottom:0,pick:"",touched:new Set},j0=new N(-2.42,5.36,-2.42),Q0=.4,uh=d=>{let _=E-Xs.top-d;return[Math.min(x/8.72,_/9.15),Xs.top+_/2]};function ex(d,_=Xs.bottom){if(d!==ot.on){if(ot.on=d,ot.bottom=Math.max(Xs.bottom,_),S&&Zr(!1),clearTimeout(Ks),ot.pick="",nt.away=d,xi.clear(),wt=null,gr(),ue.dent.to=ue.sq.to=0,d||gi(),!d&&R.at!=="room"&&ot.touched.clear(),!d&&ot.touched.size){let M=[...ot.touched];ot.touched.clear(),nt.fitKoron(M)&&(J(),G=JSON.stringify([R.present,nt.saved]),l?.(structuredClone(nt.saved)))}y||pt||R.t<$t||R.trip||R.hu>0?ot.u=d?1:0:(ue.sq.v+=2.2,ue.wob.v+=1.6),Ri(),Je()}}let Yn={px:0,u:new Ut(120,22)};function tx(d){let _=d>Xs.bottom?1:0;if(_&&Math.abs(d-Yn.px)>1&&(Yn.px=d,Yn.u.x&&Ri()),Yn.u.to===_){Je();return}Yn.u.to=_,(y||pt)&&(Yn.u.reset(),Ri()),Je()}function Ri(){let d=uh(Xs.bottom),_=uh(ot.bottom),M=ot.u&&Et(0,1,ot.u);if(Ol=qt(d[0],_[0],M),ta=qt(d[1],_[1],M),Yn.u.x){let C=uh(Yn.px);Ol=qt(Ol,C[0],Yn.u.x),ta=qt(ta,C[1],Yn.u.x)}k=Ol*_n.z.x,R.cx=x*(.5+_n.x.x),R.cy=ta+E*_n.y.x,ne.left=-R.cx/k,ne.right=(x-R.cx)/k,ne.top=R.cy/k,ne.bottom=-(E-R.cy)/k,ne.updateProjectionMatrix()}function gi(){if(fs=null,_n.z.to=1,_n.x.to=_n.y.to=0,y||pt){for(let d of Object.values(_n))d.reset();Ri()}Je()}let nx=()=>fs||Object.values(_n).some(d=>!d.calm);function ix(d,_,M,C){if(d==="start"){if(pt||R.trip||R.dirn||R.hv||R.t<$t||S?.live||wt?.kind==="carry"||St?.moved&&St.b)return!1;clearTimeout(Ks),De.plan=null,St&&(St=null),xi.clear(),wt=null,ai=null,ue.dent.to=ue.sq.to=0;for(let te of["px","py","pz"])ue[te].to=0;return R.touch=R.clock,fs={x:_,y:M,d:Math.max(24,C),z:_n.z.x,ox:_n.x.x*x,oy:_n.y.x*E},Je(),!0}let D=fs;if(!D)return!1;if(d==="move"){let te=R.hu>0,oe=te?.85:.66,Re=te?1.7:Z0,$e=cn(D.z*Math.max(24,C)/D.d,oe,Re),ft=$e/D.z,Bt=x/2,Ft=ta;_n.z.x=$e,_n.x.x=dp((_-Bt-(D.x-Bt-D.ox)*ft)/x,$e),_n.y.x=dp((M-Ft-(D.y-Ft-D.oy)*ft)/E,$e);for(let kn of Object.values(_n))kn.to=kn.x,kn.v=0;return D.lx=_,D.ly=M,Ri(),Je(),!0}fs=null;let $=_n.z.x;if(R.hu>0){if($>$0&&d==="end"&&!Ys){let te=xh(D.lx,D.ly);vh(yp(te)??Y.reduce((oe,Re)=>Math.hypot(te.x-Lt[oe].x.x,te.z-Lt[oe].z.x)<=Math.hypot(te.x-Lt[Re].x.x,te.z-Lt[Re].z.x)?oe:Re))}gi()}else $<J0&&d==="end"&&!ot.on?(gi(),p?.()):$<1.08&&gi();return Je(),!0}let Bl=(d,_,M,C=new N)=>C.copy(rt).addScaledVector(ge,(d-R.cx)/k).addScaledVector(Ne,(R.cy-_)/k).addScaledVector(fe,M),ds=d=>{let _=d.clone().sub(rt);return{x:R.cx+_.dot(ge)*k,y:R.cy-_.dot(Ne)*k}},pp=new mn().setFromAxisAngle(new N(0,1,0),lh),Ci=new mn,Ii=new N,mp=new N,na=new N,Hi=new mn,ia=new N,Wi=new N(0,1,0),gp=9.4,yn={};function hh(){let d=R.t,_=R.actor==="koron",M=cn((d-1.42)/.82),C=d>=$t?1:M<=0?0:jd(M,1.15),D=R.trip,$=D?D.u:1,te=.5,oe=ch(),Re=D&&D.from!=="soto"&&D.to!=="soto",$e=Re?.47:te,ft=D?$<$e?Et(.04,.4,$):1-Et(.6,.97,$):0,Bt=!D||Re?1:$<te?1-.92*Et(.4,te,$)**1.6:.08+.92*jd(cn(($-te)/.17),1),Ft=H[oe].scale*R.actorSize,kn=oe==="room"||oe==="soto"?null:sp(oe);oe==="room"?an.copy(Qd):kn?an.set(kn.x,kn.y,kn.z):an.set(...H[oe].at);let qi=oe!=="soto"&&!D&&!R.hu?Et(0,1,ot.u):0,Vl=qt(1,Q0,qi);qi&&(an.lerp(j0,qi),an.y+=4*ot.u*(1-ot.u)*.9),Se&&re.roam&&!D&&!(R.hu>0)&&!(oe==="room"&&ot.u>0)&&d>=$t&&S?.id!=="koron"&&(an.x+=re.roam.x,an.z+=re.roam.z,oe==="room"&&(re.roam.x||re.roam.z)&&(an.y=ee(an.x,an.z)));let xr=1,vr=0,zt=D?Math.sign(K.indexOf(D.to)-K.indexOf(D.from)):0,vi=Re?zt>0?Et(.36,.72,$):Et(.28,.64,$):0;if(D){let tt=oe===D.from?D.to:D.from,Pn=Re&&oe==="room"&&tt==="genkan";if(Pn&&!op())Bs.set(2.8,.02,.95);else if(Pn){let ti=nt.pose("door");Bs.set(ti.p[0],.02,ti.p[2]),Ii.set(jo==="wa"?-.46:0,0,.34).applyAxisAngle(Wi,ti.yaw),Bs.add(Ii)}else Bs.set(...H[oe].doors[tt]??H[oe].doors.any??H[oe].doors[oe==="room"?"kitchen":"room"]);let ua=an.x,ha=an.z,fa=Et(.86,1,ft);if(se()){let ti=$<$e?1:-1,ql=(Bs.x-ua)*ti,Hp=(Bs.z-ha)*ti;Math.hypot(ql,Hp)>.05&&(vr=Math.atan2(ql,Hp)-lh)}if(an.lerp(Bs,ft),oe==="genkan"&&Re&&(an.y=Fs.floor*Et(Fs.edge-.25,Fs.edge+.25,an.z)),se()||(an.y+=Math.abs(Math.sin(ft*Math.PI*2.5))*(oe==="soto"?.3:.5)*(1-fa)),xr=qt(1,oe==="soto"?.36:.4,Et(.1,.95,ft))*(1-fa),Ll()){let ti=$<$e?1:-1,ql=$>.02&&$<.9;De.go=De.turn.to=ql?tp((Bs.x-ua)*ti,(Bs.z-ha)*ti,.85):0,D.half!==ti&&(D.half&&De.turn.reset(),D.half=ti)}oe==="room"&&J();let $x=Re&&(D.from==="genkan"||D.to==="genkan")?D.to==="genkan"?Et(.1,.26,$):Et(.42,.52,$)*(1-Et(.86,.97,$)):0;for(let ti of he.door)ti.userData.slide&&ti.matrix.copy(rp).multiply(W0.makeTranslation(.9*$x,0,0))}let Yi=(D&&!Re?$<te?.9*Et(.38,te,$):-.9*(1-Et(te,.7,$)):0)+R.yaw+ue.yaw.x+(d>=$t?0:(1-Et(0,1,M))*-.95),Fp=R.pitch+ue.pit.x;Hi.setFromAxisAngle(ge,Fp).multiply(Ci.setFromAxisAngle(Wi,Yi)),O.quaternion.copy(Hi);let Jr=qt(.16,1,C)*Bt;O.scale.setScalar(Jr);for(let tt of K)W[tt].visible=M>0&&(Re?tt===D.from&&vi<.999||tt===D.to&&vi>.001:oe===tt);ia.copy(rt).sub(Ii.copy(rt).applyQuaternion(Hi).multiplyScalar(Jr)),O.position.copy(ia);for(let tt of K)tt!=="room"&&(W[tt].quaternion.copy(Hi),W[tt].position.copy(ia),W[tt].scale.setScalar(Jr));if(Re){for(let tt of[D.from,D.to])vt.get(tt)?.hideHigh(!1);W[D.from].position.addScaledVector(ge,-zt*gp*vi),W[D.to].position.addScaledVector(ge,zt*gp*(1-vi))}let aa=R.hu>0;if(aa?ux(Fp):Mt.value<90&&cx(),oe==="soto"){F.value=y?0:cn((40-(R.clock-R.touch))/4),_e.uPx.value=k*ea;for(let tt of Be)tt.position.y=tt.userData.y+Math.sin(le.value*1.9)*.028*F.value}if((Object.values(un).some(tt=>!tt.y.calm||!tt.s.calm||tt.y.x||tt.s.x)||S?.live)&&J(),O.updateMatrixWorld(!0),Ge.uRoomInv.value.copy(O.matrixWorld).invert(),!aa)for(let tt of D?[D.from,D.to]:[oe])vt.get(tt)?.frame();let la=R.from,Hl=la.w/k/2.48,Bx=qt(la.x,x/2,.55),Wl=Et(Bn,1.54,d),zx=1+.42*jd(cn((d-1.08)/.5),1.6)*Et(1.05,1.2,d),kx=qt(Hl,Math.max(Hl,1),.35*Wl)*zx,Gx=qt(la.y,Math.min(la.y,R.cy+1.2*k),Wl)-Wl*.55*k;Bl(qt(la.x,Bx,Wl),Gx,14,mp),na.copy(an).applyQuaternion(Hi).add(ia),Jr!==1&&na.copy(an).applyQuaternion(Hi).multiplyScalar(1).add(Ii.copy(rt).sub(Ii.clone().applyQuaternion(Hi)));let en=cn((d-2.12)/(Os-2.12)),Op=en*en*(3-2*en)*.35+en*.65,Vx=Et(1.9,2.1,d)*(1-Et(2.1,2.2,d));z.position.lerpVectors(mp,na,Op);let Hx=4*en*(1-en);z.position.addScaledVector(Ne,Hx*(1.15+(1-en)*.9)),D&&z.position.copy(an).multiplyScalar(Jr).applyQuaternion(Hi).add(W[oe].position);let $r=D?Math.max(.001,Ft*xr*Jr):qt(kx,Ft,Op)*Vl;if(z.scale.setScalar($r),Ci.copy(Hi).multiply(pp),z.quaternion.copy(Xe).slerp(Ci,Et(.25,1,en)),Se&&!aa&&d>=$t){let tt=D?vr:re.roam?.yaw;tt&&z.quaternion.multiply(Ci.setFromAxisAngle(Wi,tt))}let jr=Et(.55,1,en);De.turn.x&&z.quaternion.multiply(Ci.setFromAxisAngle(Wi,De.turn.x*jr));let Wx=Math.sin(cn((d-1.1)/.9)*Math.PI*2)*.26*(d<2.1?1:0);z.quaternion.multiply(Ci.setFromAxisAngle(Wi,Wx)),en>0&&en<1&&z.quaternion.multiply(Ci.setFromAxisAngle(new N(0,0,1),Math.sin(en*Math.PI)*-.3));let Xx=en>0&&en<1?Math.cos(en*Math.PI)**2*.17*Et(0,.15,en)-(1-Math.abs(2*en-1))*.04:0,Bp=d>Bn&&d<2?.2*Math.exp(-(d-Bn)*4.2)*Math.cos((d-Bn)*17):0,qx=-.065*Et(.8,1,en);qe.uSag.value=Et(.8,1,en)*(Se?.4:1),qe.uSq.value=cn(qx+ue.sq.x+(D&&ft>0&&ft<1?(Math.abs(Math.sin(ft*Math.PI*2.5))-.45)*.26:0)+Xx+Bp-Vx*.24,-.52,.6),qe.uWob.value=ue.wob.x+Bp*.35;{let tt=se(),Pn=De.yaw.x*jr,ua=De.up.x*jr;if(qe.uGaze.value.set(tt?0:Pn,tt?0:ua),tt){let ha=re.headTop?.()??re.top,fa=1-Et(1.05,1.5,ha);Pe.uGz.value.set(Pn*(1-.6*fa),ua*(1-.35*fa)),Pe.uGzTop.value=ha}}qe.uLean.value.set(ue.lx.x,ue.lz.x),qe.uDent.value=ue.dent.x,qe.uPull.value.set(ue.px.x,ue.py.x,ue.pz.x),Se&&(Ot(),re.uEar.value.set(mi(ue.ex.x-ue.ex.to),mi(ue.ey.x-ue.ey.to)*.8,mi(ue.ez.x-ue.ez.to)),re.uFlop.value.set(mi(ue.ey.to-ue.ey.x)*.55,0)),qe.uTime.value=R.clock,qe.uShiver.value=0,qe.uWhite.value=d>=1.75?0:1-Et(Bn+.05,1.62,d),qe.uSweep.value=d>1.5&&d<2.1?qt(-1.3,1.3,(d-1.5)/.55):9,qe.uGround.value=en,z.visible=_&&d>=Bn;let zp=D||Se&&pe.value>.3||R.clock<ln||d>1.5&&d<Os;if(he.koron_smile.visible=zp,he.koron_mouth.visible=!zp,en>=1&&(ue.kl.x>5e-4||S?.live)&&z.position.addScaledVector(Wi,ue.kl.x),S?.live&&!S.R&&S.id!=="koron"){let{p:tt,wall:Pn}=nt.pose(S.id);Ge.uLift.value.set(tt[0],tt[1],tt[2],Pn?0:at[S.id].r*1.05)}else Ge.uLift.value.w=0;if(aa){let tt=W[oe];z.position.copy(an).multiplyScalar(tt.scale.x).applyQuaternion(tt.quaternion).add(tt.position),$r=Ft*tt.scale.x,z.scale.setScalar($r),z.quaternion.copy(Wr).multiply(pp),De.turn.x&&z.quaternion.multiply(Ci.setFromAxisAngle(Wi,De.turn.x))}Ye&&Se&&(z.updateMatrix(),Pe.uGzFrom.value.copy(z.matrix),Pe.uGzTo.value.copy(z.matrix).invert()),Ge.uFlat.value=_?1:.36;let Yx=Math.max(0,z.position.y-na.y);Ge.uShadow.value.set(an.x+ue.lx.x*.1,.08+Yx*(en<1?1:0)+ue.kl.x,an.z,(_?1.16:R.picW*.4)*(Ft/.96)*Vl*(D?Math.max(.001,xr):1)*(Se&&re.roam?.shadowScale||1)*(se()?1:1-Math.min(0,ue.sq.x)*.3));let Kx=en<=0?0:_?Et(.45,1,en):Et(.45,1,en)*.8;for(let tt of K)yt[tt].value=tt===oe?Kx*(1-qi):0;for(let tt of[0,1]){let Pn=R.lampAt?.[tt];Pn&&ze.uLampPos.value[tt].copy(Pn).applyQuaternion(Hi).add(ia)}for(let tt of Object.values(Ke))for(let Pn of tt)Pn.userData.halo&&Pn.quaternion.copy(O.quaternion).invert().multiply(Xe);let Zx=cn((d-.35)/.7),ca=d<Bn?Et(.45,Bn,d)**2:Math.exp(-(d-Bn)*4.6),kp=Ii.copy(z.position).addScaledVector(d<2.12?Ne:Wi,.95*$r);for(let tt of[Ce,Oe])tt.position.copy(kp).addScaledVector(fe,tt===Ce?-4:4),tt.visible=d>.3&&d<2.3;let Xl=Ce.material.uniforms,Gp=Oe.material.uniforms;Ce.scale.setScalar(5+7*ca*Hl+3),Xl.uGlow.value=ca*.95,Xl.uRay.value=ca*1.15*Et(.6,1,d),Xl.uRot.value=d*.9,Xl.uRing.value=cn((d-Bn)/.75),Oe.scale.setScalar(4.6+2.5*ca),Gp.uGlow.value=ca*.62*(d<Bn+.55?1:0),Gp.uRing.value=0;let Qr=Kt.material.uniforms;Qr.uGather.value=d<1.15?Zx:0,Qr.uBurst.value=d>Bn?cn((d-Bn)/1.05):0,Qr.uLand.value=R.landed<.75?R.landed/.75:0,Qr.uFrom.value.copy(kp).addScaledVector(fe,6),Qr.uAt.value.copy(na).addScaledVector(fe,5),Qr.uPx.value=k*.42*ea,Kt.visible=d>.3&&d<2.2||R.landed<.75;let Vp=d<Bn?Et(.28,.95,d):0,Jx=d<.3?Math.sin(cn(d/.28)*Math.PI):0,Ch=Et(1.34,1.98,d);if(yn.flat=1-Et(1.42,1.98,d),yn.flatScale=qt(1,.36,Ch*Ch*.6+Ch*.4),yn.bg=Et(1.22,1.75,d),yn.shakeX=Math.sin(d*74)*Vp*2.6,yn.shakeR=Math.sin(d*63+1)*Vp*1.9,yn.hop=Jx*7,yn.white=d<Bn?Et(.55,Bn,d):_?0:1-Et(Bn+.05,1.62,d),yn.actor=_?d<Bn?"pic":"gl":"pic",yn.t=d,yn.done=d>=$t,yn.bgA=wn.bg,yn.bgB=wn.bg2,yn.dark=wn.dark,!_){let tt=ds(z.position),Pn=1+qe.uSq.value;yn.pic=d<Bn?null:{x:tt.x,y:tt.y,s:$r/Hl,sx:1/Math.sqrt(Pn),sy:Pn,r:-(ue.lx.x-ue.lz.x)*12+(en>0&&en<1?Math.sin(en*Math.PI)*9:0),up:De.up.x*jr,yaw:y||aa||D?De.yaw.x*jr:(De.yaw.x+(R.yaw+ue.yaw.x)*.86)*jr}}yn.pick=ot.on&&ot.pick&&!S&&(Pi()?.layout??nt).has(ot.pick)?Lp(ot.pick):null,yn.frame=yn.pick&&s?Ex(ot.pick):null,yn.house=R.hu>.85?Y.map(tt=>{ph.set(0,0,0);let Pn=ds(ra(Lt[tt].x.x+.33,Lt[tt].y.x,Lt[tt].z.x+.33,ph));return{id:tt,x:Pn.x,y:Pn.y}}):null;let Ih=ds(z.position);yn.head={x:Ih.x,y:Ih.y-(_?Se?re.headTop?.()??re.top:1.93:0)*k*$r,foot:Ih.y}}function fh(){return dn||!Yn.u.calm||ot.u!==(ot.on?1:0)||nx()||R.trip||xx()||Gi.busy||S?.live||Object.values(un).some(d=>!d.y.calm||!d.s.calm)||vt.get(R.at)?.busy||R.dirn||R.danceTo||ai||Vi<1||R.landed<.8||R.clock<ln+.05||pe.value>0||In||G0()||!Object.values(ue).every(d=>d.calm)||!!(Se&&re.busy?.())}let Wr=new mn,dh=new mn,ph=new N,zl=new N,mh=new N,Gt={},Lt={},pr={},St=null,gh=!1,sa=.45,ps={x:new Ut(120,20),z:new Ut(120,20),k:new Ut(120,20)};for(let d of Y)Gt[d]={...H[d].cell},Lt[d]={x:new Ut(260,22),z:new Ut(260,22),a:new Ut(150,14),y:new Ut(200,16)};function sx(d){let _=Object.fromEntries(d.map(C=>[C.id,C.type])),M=!1;for(let C of Object.keys(ae))if(_[C]!==ae[C]){R.at===C&&(R.at="room",qn()),St?.b===C&&(St=null),S?.R?.id===C&&(S=null,wt=null),vt.close(C),U.remove(W[C]);for(let D of[W,Lt,Gt,pr,xt,yt,H,ae,Rn])delete D[C];M=!0}for(let{id:C,type:D,x:$,z:te,r:oe}of d)if(ae[C])Gt[C]={x:$,z:te,r:oe&3};else{let[Re,$e,ft]=Sl[D].koron,Bt=W[C]=new Nn;Bt.visible=!1,U.add(Bt),ae[C]=D,yt[C]={value:0},H[C]={at:[Re,.02,$e],scale:ft,doors:{any:[-1.3,.02,2.75]},wall:"#f3e9d8",cell:{x:$,z:te,r:oe}};let Ft=new At(Z(new bi(3.6,.3,.8)),ct[0].material);Ft.position.set(-.9,.1,2.6),Ft.visible=!1,Ft.userData.item="in",Bt.add(Ft),xt[C]=[Ft],Lt[C]={x:new Ut(260,22),z:new Ut(260,22),a:new Ut(150,14),y:new Ut(200,16)},Gt[C]={x:$,z:te,r:oe&3},Lt[C].x.x=$,Lt[C].z.x=te,Lt[C].a.x=Lt[C].a.to=(oe&3)*Math.PI/2,Lt[C].y.x=R.hu>0?2.4:0,M=!0}if(M){let C=d.map(D=>D.id);K=[...C.slice().reverse(),...cr],Y=[...bl,...C]}Xr(R.hu===0),Je()}function rx(d,{items:_,place:M,decor:C}){let D=Rn[d]??={},$=JSON.stringify([_,M]),te=JSON.stringify(C);D.key===$&&D.decorKey===te||(Object.assign(D,{items:_,place:M,decor:C,key:$,decorKey:te}),hr(d))}let qs=6,ox=(d,_)=>Math.abs(d.x-_.x)+Math.abs(d.z-_.z)===1,xp=d=>{let _=Object.keys(d),M=new Set([_[0]]),C=[_[0]];for(;C.length;){let D=C.pop();for(let $ of _)!M.has($)&&ox(d[D],d[$])&&(M.add($),C.push($))}return M.size===_.length},ax=d=>{let _=Y.filter(C=>C!==d),M=[];for(let C of _)for(let[D,$]of[[1,0],[-1,0],[0,1],[0,-1]]){let te={x:Gt[C].x+D,z:Gt[C].z+$};!_.some(oe=>Gt[oe].x===te.x&&Gt[oe].z===te.z)&&!M.some(oe=>oe.x===te.x&&oe.z===te.z)&&xp({...Gt,[d]:te})&&M.push(te)}return M};function Xr(d=!1){let _=Re=>{let $e=Y.map(ft=>Re(Gt[ft]));return[Math.min(...$e),Math.max(...$e)]},[M,C]=_(Re=>Re.x-Re.z),[D,$]=_(Re=>Re.x+Re.z),te=(M+C)/2,oe=(D+$)/2;ps.x.to=(te+oe)/2,ps.z.to=(oe-te)/2,ps.k.to=Math.min(.66,8.4/((C-M+2)*qs*Math.SQRT1_2),9.5/(($-D+2)*qs*.46));for(let Re of Y)if(Lt[Re].x.to=Gt[Re].x,Lt[Re].z.to=Gt[Re].z,d){Lt[Re].a.to=Gt[Re].r*Math.PI/2;for(let $e of Object.values(Lt[Re]))$e.reset()}if(d)for(let Re of Object.values(ps))Re.reset()}let lx={};function vp(){let d=lx.box??=Z(new bi(1,1,1)).translate(0,.5,0);for(let _ of Y){if(pr[_])continue;let M=pr[_]=new Nn,C=(te,oe,Re,$e,ft,Bt)=>{let Ft=new At(d,xe({vertexShader:Yd,fragmentShader:Kd,uniforms:{uSky:ze.uSky,uSun:ze.uSun,uSunDir:ze.uSunDir,uC:te}}));return Ft.position.set($e,-.24,ft),Ft.scale.set(oe,1,Re),Ft.userData.wall=Bt,Ft.frustumCulled=!1,M.add(Ft),Ft},D=_==="room"?[Ve.uBaseL,Ve.uBaseR]:vt.get(_)?.out??[0,1].map(()=>({value:Or(H[_].wall)}));C(D[0],.41,5.98,-2.785,0,!0),C(D[1],5.98,.41,0,-2.785,!0);for(let te of[C(D[0],.53,5.985,-2.725,0,!1),C(D[1],5.985,.53,0,-2.725,!1)])te.userData.cap=!0,te.scale.y=.07;let $=C({value:Or("#efe2d0")},5.975,5.975,0,0,!1);if($.position.y=-.588,$.scale.y=.345,W[_].add(M),H[_].back){let{x:te,w:oe,h:Re,arch:$e,c:ft}=H[_].back,Bt=new Lo;Bt.moveTo(te-oe,0),Bt.lineTo(te+oe,0),Bt.lineTo(te+oe,Re),$e?Bt.absarc(te,Re,oe,0,Math.PI):Bt.lineTo(te-oe,Re),Bt.lineTo(te-oe,0);let Ft=new At(Z(new Ka(Bt,{depth:.1,bevelEnabled:!1,curveSegments:24})),xe({vertexShader:Yd,fragmentShader:Kd,uniforms:{uSky:ze.uSky,uSun:ze.uSun,uSunDir:ze.uSunDir,uC:{value:Or(ft)}}}));Ft.position.z=-2.62,Ft.userData.back=!0,M.add(Ft)}}}let Xi=new At(Z(new Jn(5.7,5.7)),xe({vertexShader:ur,fragmentShader:"varying vec2 vUv; void main(){ vec2 d = abs(vUv - .5) * 2.; float e = max(d.x, d.y); gl_FragColor = vec4(.98, .72, .60, (.30 + .5 * smoothstep(.90, .93, e)) * (1. - smoothstep(.985, 1., e))); }",transparent:!0,depthWrite:!1,depthTest:!1}));Xi.geometry.rotateX(-Math.PI/2),Xi.visible=!1,Xi.renderOrder=2,U.add(Xi);function _p(d){if(gh!==d){gh=d,he.sky.visible=!d;for(let _ of pi){if(_==="door")continue;let M=R.present[_]&&!(d&&(at[_].kind==="wall"||at[_].kind==="fixed"||nt.pose(_).p[1]>1.45));for(let C of he[_]??[])C.visible=M;for(let C of Ke[_]??[])C.visible=M&&!(_==="garland"&&C.userData.halo)&&!(d&&C.userData.halo)}for(let _ of Y)vt.get(_)?.hideHigh(d);Qo()}}function cx(){Mt.value=99,_p(!1),Ys="",Xi.visible=!1;for(let d of Object.values(pr))d.visible=!1}let ra=(d,_,M,C)=>C.set(d*qs-zl.x,_,M*qs-zl.z).sub(mh).multiplyScalar(sa).applyQuaternion(Wr).add(rt);function ux(d){let _=Et(0,1,R.hu),M=Lt[R.at]??Lt.room,C=-M.a.x,D=Math.atan2(Math.sin(C),Math.cos(C));sa=Math.exp(qt(0,Math.log(ps.k.x),_)),Wr.setFromAxisAngle(ge,d+.24*_).multiply(dh.setFromAxisAngle(Wi,D*(1-_)+R.yaw)),zl.set(qt(M.x.x,ps.x.x,_)*qs,0,qt(M.z.x,ps.z.x,_)*qs),mh.copy(rt).lerp(ph.set(0,.1,0),_),Mt.value=qt(5.6,1.32,Et(.05,.75,R.hu)),_p(R.hu>.3);for(let $ of Y){let te=Lt[$],oe=W[$];if(oe.visible=R.hu>.02||$===R.at,oe.quaternion.copy(Wr).multiply(dh.setFromAxisAngle(Wi,te.a.x)),oe.scale.setScalar(sa),ra(te.x.x,te.y.x,te.z.x,oe.position),pr[$]){pr[$].visible=!0;for(let Re of pr[$].children)Re.userData.back?Re.visible=Mt.value<5:Re.userData.cap?(Re.position.y=Mt.value-.05,Re.visible=Mt.value<5):Re.userData.wall&&(Re.scale.y=Math.min(5.46,Mt.value)+.24)}}Xi.visible=!!(St?.cell&&St.moved),Xi.visible&&(ra(St.cell.x,-.6,St.cell.z,Xi.position),Xi.quaternion.copy(Wr),Xi.scale.setScalar(sa)),O.updateMatrixWorld(!0),Ge.uRoomInv.value.copy(O.matrixWorld).invert();for(let $ of Y)vt.get($)?.frame()}let Ys="",xh=(d,_)=>{let M=dh.copy(Wr).invert(),C=Bl(d,_,40).sub(rt).applyQuaternion(M).multiplyScalar(1/sa).add(mh).add(zl),D=fe.clone().negate().applyQuaternion(M),$=(.4-C.y)/D.y;return{x:(C.x+D.x*$)/qs,z:(C.z+D.z*$)/qs}},yp=d=>Y.find(_=>Math.abs(d.x-Lt[_].x.x)<.5&&Math.abs(d.z-Lt[_].z.x)<.5);function hx(d,_,M){let C=xh(_,M),D=yp(C),$=Ys&&D!==Ys?void 0:D;return St={id:d,b:$,x:_,y:M,p:C,moved:!1,yaw:R.yaw,from:$&&{...Gt[$]}},Je(),"house"}function fx(d,_,M){if(!St||St.id!==d||!St.moved&&Math.hypot(_-St.x,M-St.y)<9)return;if(!St.b){St.moved=!0;let oe=.6;R.yaw=oe*Math.tanh((St.yaw+(_-St.x)*.005)/oe),Je();return}St.moved||(St.moved=!0,Lt[St.b].y.to=1.1,St.cells=ax(St.b),c?.(St.b));let C=xh(_,M),D=Lt[St.b];D.x.to=St.from.x+C.x-St.p.x,D.z.to=St.from.z+C.z-St.p.z;let $=St.from,te=Math.hypot(D.x.to-$.x,D.z.to-$.z);for(let oe of St.cells){let Re=Math.hypot(D.x.to-oe.x,D.z.to-oe.z);Re<te&&(te=Re,$=oe)}St.cell=$,Je()}function dx(d,_){let M=St;if(!M||M.id!==d)return;if(St=null,!M.b){Je();return}if(!M.moved){!_&&!Ys&&vh(M.b);return}let C=_?M.from:M.cell??M.from;Gt[M.b]={...Gt[M.b],x:C.x,z:C.z},Lt[M.b].y.to=0,px(),Xr(),f?.(structuredClone(Gt)),Je()}function px(){let d=Gt.room.x,_=Gt.room.z;if(!(Math.max(...Y.flatMap(M=>[Math.abs(Gt[M].x),Math.abs(Gt[M].z)]))<40))for(let M of Y){Gt[M].x-=d,Gt[M].z-=_;for(let C of["x","z"])Lt[M][C].x-=C==="x"?d:_}}function mx(d){Lt[d]&&(Gt[d].r=(Gt[d].r+1)%4,Lt[d].a.to+=Math.PI/2,Lt[d].y.v=5,f?.(structuredClone(Gt)),Je())}let mr=null,Sp=!1;function vh(d){Ys||R.hv||!Y.includes(d)||(gi(),R.at=d,R.yaw=R.pitch=0,qn(),R.hv=-1,u?.("enter:"+d),Je())}function gx(d,_=!0){for(let M of Y){let C=d?.[M];Number.isInteger(C?.x)&&Number.isInteger(C?.z)?Gt[M]={x:C.x,z:C.z,r:(C.r|0)&3}:bl.includes(M)&&(Gt[M]={...H[M].cell})}if(new Set(Y.map(M=>Gt[M].x+","+Gt[M].z)).size<Y.length||!xp(Gt))for(let M of bl)Object.keys(ae).length||(Gt[M]={...H[M].cell});Xr(_)}Xr(!0);let xx=()=>R.hv||St||R.hu>0&&[...Object.values(ps),...Y.flatMap(d=>Object.values(Lt[d]))].some(d=>!d.calm),vx=()=>R.at==="soto"&&!y&&R.t>=$t&&R.clock-R.touch<40||de();function _h(d){if(fn=0,w||pt)return;if(Xn&&d-Xn<30&&!fh()){fn=requestAnimationFrame(_h);return}let _=Xn?Math.min(.05,(d-Xn)/1e3):1/60;Xn=d;try{Mp(_),qr()}catch(M){console.warn(M),o?.(M);return}fh()||vx()?(fn||(fn=requestAnimationFrame(_h)),R.at==="soto"&&!fh()&&Tp(!0)):fn||(Xn=0,Tp())}function Mp(d){if(dn=!1,R.clock+=d,R.landed+=d,Se&&re.step?.(d,{at:R.at,inside:R.t>=$t,trip:!!R.trip,carry:S?.id==="koron",decorate:ot.on||ot.u>0,house:R.hu>0,reduced:y,layout:nt,home:Qd,clock:R.clock}),le.value+=d*(.15+.85*F.value),!fs&&Object.values(_n).some(M=>M.x!==M.to||M.v)){let M=Math.max(1,Math.ceil(d*240));for(let C of Object.values(_n)){for(let D=0;D<M;D++)C.step(d/M);C.calm&&C.reset()}Ri()}if(Yn.u.calm||(Yn.u.step(d),Yn.u.calm&&Yn.u.reset(),Ri()),ot.u!==(ot.on?1:0)&&(ot.u=cn(ot.u+(ot.on?d:-d)/.5),ot.u===(ot.on?1:0)&&(R.landed=.3,ue.sq.v=-3,ue.wob.v=2),Ri()),R.trip){let M=R.trip.u;R.trip.u+=d/2.1,M<.5&&R.trip.u>=.5&&qn(),R.trip.u>=1&&bh(!0)}if(R.dirn){let M=R.t;R.t=cn(R.t+R.dirn*d*R.rate,0,$t),M<Os&&R.t>=Os&&R.dirn>0&&wh(),(R.dirn>0&&R.t>=$t||R.dirn<0&&R.t<=0)&&Ap()}if(R.hv&&(R.hu=cn(R.hu+R.hv*d/.85),R.hu===(R.hv>0?1:0))){R.hv=0;let M=mr;mr=null,M?.(),R.hu||(R.landed=.25,ue.sq.v=-2.2)}if(R.hu>0){let M=Math.max(1,Math.ceil(d*240)),C=[...Object.values(ps),...Y.flatMap(D=>Object.values(Lt[D]))];for(let D=0;D<M;D++)for(let $ of C)$.step(d/M);for(let D of C)D.calm&&D.reset()}if(R.danceTo){let M=R.clock<R.danceTo,C=Math.sin((R.danceTo-R.clock)*12.2);ue.lx.to=M?C*.3:0,ue.lz.to=M?-C*.3:0,ue.sq.to=M?-.05+.07*Math.cos((R.danceTo-R.clock)*24.4):0,M||(R.danceTo=0)}if(Vi<1&&(Vi=Math.min(1,Vi+d/1.1),qn(),Vi>=1&&(Fl=null)),In){let M=(R.clock-In)/.19;pe.value=M>=1?0:Math.sin(cn(M)*Math.PI)**.6*.94,M>=1&&(In=0)}{let M=vt.get(R.at);if(M?.busy){for(let C=0;C<8;C++)M.step(d/8);M.arrange()}}np();let _=Math.max(1,Math.ceil(d/(1/240)));for(let M=0;M<_;M++){Ot();for(let C of Pl)C.step(d/_);for(let C of Object.values(ue))C.step(d/_);for(let C of Object.values(un))C.y.step(d/_),C.s.step(d/_)}for(let M of Object.values(un))M.y.calm&&M.y.reset(),M.s.calm&&M.s.reset();for(let M of[...Object.values(ue),...Pl])M.calm&&M.reset()}let yh=t?.getContext("2d"),bp=new N,Sh="",Mh=!1;function _x(){if(!yh)return;let d=[];if(yn.pic&&R.actor!=="koron"&&R.at==="room"&&!R.trip&&!R.hu){let M=D=>D.x*fe.x+D.z*fe.z,C=M(z.position);for(let D of pi){if(!nt.has(D)||at[D].low||at[D].kind==="wall"||at[D].kind==="fixed")continue;let $=nt.spot(D).on;$==="up"||$==="low"||(bp.set(...nt.pose($==="table"||$==="dresser"?$:D).p).applyMatrix4(O.matrixWorld),M(bp)>C+.02&&d.push(D))}}let _=d.join();if(_!==Sh){Sh=_;for(let M of pi)for(let C of[...he[M]??[],...Ke[M]??[]])d.includes(M)&&!C.userData.halo&&C.material!==zs?C.layers.enable(1):C.layers.disable(1)}!d.length&&!Mh||(t.width!==e.width||t.height!==e.height?(t.width=e.width,t.height=e.height):yh.clearRect(0,0,t.width,t.height),Mh=d.length>0,Mh&&(ne.layers.set(1),P.render(U,ne),ne.layers.set(0),yh.drawImage(e,0,0)))}function qr(){Gi.busy&&Gi.step(),hh(),_x(),P.render(U,ne),wp++,r?.(yn)}let wp=0;function Je(){dn=!0,!fn&&!pt&&!w&&(Xn=0,fn=requestAnimationFrame(_h))}function bh(d){let _=R.trip;_&&(R.trip=null,R.at=_.to,De.busyAt=performance.now(),J(),R.touch=R.clock,qn(),d&&(wh(),ue.sq.v=-2.6,ue.wob.v=1.8),_.done(),Je())}function Tp(d){V0(),!(d&&kt)&&(clearTimeout(kt),!(y||pt||w||R.actor!=="koron"||se()||R.t<$t)&&(kt=setTimeout(()=>{kt=0,!(pt||w||document.hidden)&&(In=R.clock,Je())},4200+Math.random()*4200)))}function wh(){R.landed=0,ue.sq.v=-5.6,ue.wob.v=3.4,ue.lx.v=.9,ue.lz.v=.4}function Ap(){R.dirn=0;let d=hn;hn=null,d?.()}function kl(d){R.t=d;for(let _ of Object.values(ue))_.reset();d>=$t&&(R.landed=9),Ap(),k0(),Je()}function gr(){ai=null;for(let d of["px","py","pz","yaw","pit"])ue[d].to=0}let Ep=(d,_,M)=>new Promise(C=>{hn?.(),hn=C,M!==void 0&&(R.t=M),R.dirn=d,R.rate=_,Je()}),yx=(d,_)=>{let M=cr.includes(d),C=cr.includes(_);if(!M||!C)return d==="soto"||_==="soto"?["genkan",_].filter((Re,$e,ft)=>ft.indexOf(Re)===$e&&Re!==d):[_];let D=cr.indexOf(d),$=cr.indexOf(_),te=Math.sign($-D),oe=[];for(let Re=D;Re!==$;Re+=te)oe.push(cr[Re+te]);return oe},Yr=new il,Kr=new Te,xi=new Map,wt=null,Sx=(d,_)=>{if(R.actor!=="koron"||R.t<$t||ot.on||ot.u>0)return null;Kr.set(d/x*2-1,1-_/E*2),z.updateMatrixWorld(!0),Yr.setFromCamera(Kr,ne);let M=he.koron_body,C=qe.uGaze.value,D=2.075,$=.46*D,te=M.matrixWorld.clone(),oe=new et,Re=new et,$e=.9,ft=null;for(let Bt=0;Bt<3;Bt++){oe.makeTranslation(0,$,0).premultiply(dr.makeRotationY(C.x*$e)).multiply(dr.makeRotationX(-C.y*$e)).multiply(dr.makeTranslation(0,-$,0)),M.matrixWorld.multiplyMatrices(z.matrixWorld,oe).multiply(M.matrix);let Ft=Yr.intersectObject(M,!1)[0];if(!Ft){if(ft||$e<.3)break;$e=.2;continue}let kn=Ft.point.clone().applyMatrix4(Re.multiplyMatrices(z.matrixWorld,oe).invert());ft={p:kn,n:Ft.face.normal.clone().transformDirection(oe),d:Ft.distance};let qi=Et(0,.62,kn.y/D);if(Math.abs(qi-$e)<.03||!(C.x||C.y))break;$e=qi}return M.matrixWorld.copy(te),ft},Mx=d=>d.applyQuaternion(Ci.copy(z.quaternion).invert());function bx(d,_=1){if(Se&&re.onPoke?.(),se()){ln=R.clock+1.4,Ul(),Je();return}qe.uDentPos.value.copy(d.p),qe.uDentN.value.copy(d.n),ue.dent.v+=8.2*_,ue.sq.v-=1.9*_*(.4+Math.max(0,d.n.y)),ue.wob.v+=2.4*_,ue.lx.v-=d.n.x*2.6*_,ue.lz.v-=d.n.z*2.6*_,ln=R.clock+1.4,Dl(),Je()}let Pi=()=>ot.on&&R.at!=="soto"?vt.get(R.at):null,wx=(d,_,M)=>{Kr.set(_/x*2-1,1-M/E*2),Yr.setFromCamera(Kr,ne);let C=d.layout,D=Object.entries(d.items).flatMap(([$e,ft])=>C.has($e)?ft.filter(Bt=>!Bt.userData.at&&Bt.visible):[]),$=Yr.intersectObjects(D,!1)[0]?.object.userData.item,te=$e=>["small","magnet"].includes(Wt[$e].kind);if($&&te($))return $;let oe=$,Re=$&&!Wt[$].low?16:28;for(let $e of C.present){if(!te($e))continue;let ft=oa(d,$e),Bt=oa(d,$e,Wt[$e].h),Ft=cn((ft.y-M)/Math.max(1,ft.y-Bt.y)),kn=Math.max(0,Math.hypot(_-qt(ft.x,Bt.x,Ft),M-qt(ft.y,Bt.y,Ft))-Wt[$e].hx*k*.6);kn<Re&&(Re=kn,oe=$e)}return oe},oa=(d,_,M=0)=>{let C=d.layout.pose(_).p,D=Wt[_];return ds(Ii.set(C[0],C[1]+(D.fixY===0?2.6:0)+M,C[2]).applyMatrix4(d.group.matrixWorld))},Rp=d=>{let _=Rn[d.id];d.moves=(d.moves??0)+1,d.arrange(),qn(),_.place=structuredClone(d.layout.saved),_.sent=_.key=JSON.stringify([_.items,_.place]),l?.(structuredClone(d.layout.saved),d.id),Je()},Cp=(d,_)=>{if(R.t<$t)return null;Kr.set(d/x*2-1,1-_/E*2),Yr.setFromCamera(Kr,ne);let M=Yr.intersectObjects(R.at!=="room"?xt[R.at]:ks.filter(C=>C.visible),!1)[0];return M?{id:M.object.userData.item,d:M.distance}:null},Ip=d=>at[d].kind==="small"||at[d].kind==="shelf",Tx={},Pp=(d,_=0)=>{let M=nt.pose(d).p;return ds(Ii.set(M[0],M[1]+_,M[2]).applyMatrix4(O.matrixWorld))},Ax=d=>Tx[d]??=at[d].sprite?.H??Math.max(.2,...(he[d]??[]).map(_=>(_.geometry.boundingBox||_.geometry.computeBoundingBox(),_.geometry.boundingBox.max.y-at[d].pivot[1])).filter(Number.isFinite)),Lp=d=>{let _=Pi();return _?oa(_,d,Wt[d].kind==="wall"?Wt[d].fixY===0?.9:Wt[d].hy[1]:Wt[d].h):Pp(d,Ax(d))},Np=new et,Th=new N;function Ex(d){let _=Pi(),M=(_?Wt:at)[d];if(!M||M.top||M.kind==="fixed"||M.window||d==="door"||M.kind==="wall"||M.kind==="magnet")return null;let C=1/0,D=1/0,$=-1/0,te=-1/0;for(let oe of(_?_.items[d]:he[d])??[]){let Re=oe.geometry?.attributes.position;if(!(!Re||!oe.visible||oe.userData.at)){Np.multiplyMatrices((_?.group??O).matrixWorld,oe.matrix);for(let $e=0;$e<Re.count;$e++){Th.fromBufferAttribute(Re,$e).applyMatrix4(Np).sub(rt);let ft=R.cx+Th.dot(ge)*k,Bt=R.cy-Th.dot(Ne)*k;C=Math.min(C,ft),D=Math.min(D,Bt),$=Math.max($,ft),te=Math.max(te,Bt)}}}return Number.isFinite(C)?{id:d,x:C-4,y:D-4,w:$-C+8,h:te-D+8}:null}let Ah;function Rx(d){if(d===Ah)return;let _=Ah!==void 0;if(Ah=d,!!_){for(let M of Y)vt.get(M)?.arrange();We()}}function Cx(){let d=Pi();d?(d.arrange(),qn(),Je()):We()}function Ix(d,_){let M=Cp(d,_)?.id;if(M&&Ip(M))return M;let C=M,D=M&&!at[M].low?18:30;for(let $ of pi){if(!nt.has($)||!Ip($))continue;let te=Pp($),oe=Lp($),Re=cn((te.y-_)/Math.max(1,te.y-oe.y)),$e=Math.max(0,Math.hypot(d-qt(te.x,oe.x,Re),_-qt(te.y,oe.y,Re))-at[$].r*k*.5);$e<D&&(D=$e,C=$)}return C}let Dp=d=>{ot.pick=d??"",d&&((Pi()?.lifts??un)[d].s.v=1.8),m?.(ot.pick),Je()},Px=(d,_)=>{let M=Ge.uRoomInv.value,C=Bl(d,_,40).applyMatrix4(M),D=fe.clone().negate().transformDirection(M);return[C.toArray(),D.toArray()]},Gl=d=>{let _=d==="koron"?[an.x,an.y,an.z]:nt.pose(d).p;return ds(new N(..._).applyMatrix4(O.matrixWorld))};function Eh(d,_,M){let C=d==="koron"?null:Pi();if(C){let $=oa(C,d),te=structuredClone(C.layout.spot(d));S={id:d,R:C,dx:$.x-_,dy:$.y-M,live:!0,turn:te.r??0,before:te},C.layout.saved[d]=te,C.held=d,C.lifts[d].y.to=["wall","magnet"].includes(Wt[d].kind)?.16:Wt[d].low?.12:.3,C.lifts[d].s.v+=1.6,C.arrange(),c?.(d),Je();return}let D=Gl(d);S={id:d,dx:D.x-_,dy:D.y-M,live:!0,turn:d==="koron"?0:nt.spot(d).r??0,before:structuredClone(nt.saved)},d==="koron"?(ue.kl.to=.42,ue.dent.to=0,ai=null,Se&&re.onCarry?.(!0),se()||(ue.sq.v+=2.4,ue.wob.v+=1.6)):(un[d].y.to=at[d].kind==="wall"?.16:at[d].low?.12:.34,un[d].s.v+=1.6,We(!1,d)),c?.(d),Je()}function Rh(d,_){let[M,C]=Px(d+S.dx,_+S.dy);if(S.R){let D=S.R,$=D.layout.find(S.id,M,C,S.turn);$&&(D.layout.saved[S.id]=$),D.arrange(),Je();return}if(S.id==="koron"){let D=nt.koronAt(M,C),$=nt.koron();ue.lx.v-=(D.x-$.x)*5,ue.lz.v-=(D.z-$.z)*5,Math.hypot(D.x-$.x,D.z-$.z)>.012&&(De.go=tp(D.x-$.x,D.z-$.z,.62),De.goTo=R.clock+.38),nt.saved.koron=D}else{let D=nt.find(S.id,M,C,S.turn);D&&(nt.saved[S.id]=D,S.id==="door"&&(nt.door=D))}J(),Je()}function Zr(d=!0){if(S?.R){let{id:M,R:C,before:D}=S;S=null,C.held="";let $=!0;d?$=C.layout.settle(M,D):C.layout.saved[M]=D,C.lifts[M].y.to=0,C.lifts[M].y.reset(),C.lifts[M].s.v=-2.4;for(let te of C.under(M))C.lifts[te].s.v=-1.6;d?Rp(C):C.arrange(),$||u?.("full"),Je();return}let _=S;if(_){if(S=null,d&&ot.on&&ot.touched.add(_.id),d?nt.settle(_.id):nt.saved=_.before,nt.placeDoor(),_.id==="door"&&nt.doorFits&&(nt.saved.door={...nt.door}),Qo(),_.id==="koron")ue.kl.to=0,ue.kl.reset(),Se&&re.onCarry?.(!1),se()||(ue.sq.v=-3.6,ue.wob.v=2.6),R.landed=.2,J(),Je();else{un[_.id].y.to=0,un[_.id].y.reset(),un[_.id].s.v=-2.4;for(let M of nt.children(_.id))un[M].s.v=-1.6;We()}G=JSON.stringify([R.present,nt.saved]),d&&l?.(structuredClone(nt.saved))}}function Up(d){{let C=Pi();if(C){Wt[d]&&C.layout.turn(d)&&(C.lifts[d].s.v=2.2,Rp(C));return}}if(R.out){u?.(d);return}if(d==="door"){un.door.s.v=1.6,Je(),u?.("door");return}let _=at[d];if(_.low&&!_.turns||(un[d].s.v=2.2,Je(),_.kind==="wall"))return;let M={...nt.spot(d)};M.r=(M.r??0)+1&7,nt.saved[d]=M,nt.settle(d),nt.placeDoor(),Qo(),We(),G=JSON.stringify([R.present,nt.saved]),l?.(structuredClone(nt.saved))}let Ks=0,Lx=420;function Nx(d,_,M){if(fs)return"skip";if(R.touch=R.clock,De.plan=null,De.busyAt=performance.now(),R.trip)return bh(!0),"skip";if(R.hu>0)return R.hv||xi.size?"skip":(xi.set(d,{x:_,y:M}),hx(d,_,M));if(xi.set(d,{x:_,y:M}),R.dirn)return kl(R.dirn>0?$t:0),wt=null,"skip";if(wt?.kind==="carry")return"carry";if(xi.size>=2&&wt)return clearTimeout(Ks),wt.kind;let C=Sx(_,M),D=Pi(),$=ot.on?D?wx(D,_,M):Ix(_,M):null,te=ot.on?$&&{id:$,d:0}:Cp(_,M);te&&C&&te.d<C.d&&(C=null),clearTimeout(Ks);let oe=C?"koron":te?.id;return oe&&xi.size===1&&(!R.out||D&&oe!=="koron")&&(Ks=setTimeout(()=>{wt?.id===d&&!wt.moved&&(wt={kind:"carry",id:d,moved:!0},Eh(oe,_,M))},Lx)),wt=C?{kind:"koron",h:C,x:_,y:M,id:d,moved:!1,at:performance.now()}:{kind:"room",item:te?.id,x:_,y:M,lx:_,ly:M,id:d,at:performance.now(),yaw:R.yaw,pitch:R.pitch,moved:!1},C&&(ai=C,qe.uDentPos.value.copy(C.p),qe.uDentN.value.copy(C.n),ue.dent.to=.13,Je()),wt.kind}let Dx=(d,_)=>{let M=Math.hypot(d,_)/k,C=M>0?1.55*Math.tanh(M/1.55)/M:0,D=Mx(Ii.copy(ge).multiplyScalar(d/k*C).addScaledVector(Ne,-_/k*C)).divideScalar(z.scale.x);D.y<-.8&&(D.y=-.8),ue.px.to=D.x,ue.py.to=D.y,ue.pz.to=D.z;for(let $ of["px","py","pz"])ue[$].k=900,ue[$].c=46};function Ux(d,_,M){if(St){fx(d,_,M);return}if(!xi.has(d)||!wt)return;if(xi.set(d,{x:_,y:M}),wt.kind==="carry"){wt.id===d&&S&&Rh(_,M);return}if(wt.id!==d)return;let C=_-wt.x,D=M-wt.y;if(!(!wt.moved&&Math.hypot(C,D)<9)){if(clearTimeout(Ks),wt.moved||(wt.moved=!0,wt.kind==="koron"&&(qe.uPullPos.value.copy(wt.h.p),ue.dent.to=0)),ot.on&&wt.item&&(wt.item!=="rug"||ot.pick==="rug")&&(!Pi()||!Wt[wt.item]?.low||ot.pick===wt.item)){let $=wt;wt={kind:"carry",id:d,moved:!0},ot.pick=$.item,Eh($.item,$.x,$.y),Rh(_,M);return}if(wt.kind==="koron")Dx(C,D);else{wt.lx=_,wt.ly=M;let $=(te,oe)=>oe*Math.tanh(te/oe);R.yaw=$(wt.yaw+C*.0052,.46),R.pitch=cn($(wt.pitch+D*.0024,.15),-.13,.15)}Je()}}function Fx(d,_=!1){if(xi.delete(d),clearTimeout(Ks),St){dx(d,_);return}if(!wt)return;let M=wt;if(M.kind==="carry")return M.id===d&&(wt=null,Zr(!_)),M;if(!xi.size){if(wt=null,ai=null,ue.dent.to=0,ue.sq.to=0,M.kind==="koron")if(M.moved&&se()){for(let C of["px","py","pz"])ue[C].to=0,ue[C].reset();re.onPoke?.(),ln=R.clock+1.2,Ul()}else if(M.moved){for(let C of["px","py","pz"])ue[C].to=0,ue[C].k=250,ue[C].c=7;ue.wob.v+=1.6,ln=R.clock+1.2,Dl(1.4)}else _||(bx(M.h),a?.());else if(ot.on)!M.moved&&!_&&(!R.out||Pi())&&Dp(M.item);else if(!M.moved&&!_&&M.item)Up(M.item);else if(M.moved&&!_&&h){let C=M.lx-M.x,D=M.ly-M.y;Math.abs(C)>Math.max(48,x*.14)&&Math.abs(C)>Math.abs(D)*1.8&&performance.now()-M.at<420&&(ue.yaw.x+=R.yaw,ue.pit.x+=R.pitch,R.yaw=R.pitch=0,h(C<0?1:-1))}return Je(),M}}function Ox(){if(!w){w=!0,cancelAnimationFrame(fn),clearTimeout(kt),clearTimeout(Gr),e.removeEventListener("webglcontextlost",B),hn?.();for(let d of X)d.dispose?.();for(let d of I)d.close?.();P.dispose(),P.forceContextLoss()}}return ap("white"),qn(),{resize:K0,setItems:H0,setColor:ap,setDecor:q0,setDoor:X0,setTime:Y0,down:Nx,drag:Ux,release:Fx,dispose:Ox,wake:Je,get guest(){return!!re},setActor(d,_,M,C=1){R.actorSize=cn(C,.6,1.6),zn(d==="guest"),R.actor=d==="guest"?Se?"koron":"picture":d,_&&(R.from=_),M&&(R.picW=M),Je()},enter:({short:d=!1}={})=>(gi(),gr(),R.yaw=R.pitch=0,R.landed=9,Ep(1,d?1.45:1,d?nw:0)),leave:()=>(gi(),R.hu=R.hv=0,St=null,gr(),R.yaw=R.pitch=0,ue.sq.v=-2.2,Ep(-1,1.55,$t)),jump(d){gi();for(let _ of Object.values(_n))_.reset();Ri(),R.hu=R.hv=0,St=null,gr(),R.yaw=d?R.yaw:0,kl(d?$t:0),hh()},skip(){R.dirn&&kl(R.dirn>0?$t:0)},carryActor(d,_,M){d==="start"?R.t>=$t&&!S&&!R.out&&!R.trip&&Eh("koron",_,M):d==="move"?S&&Rh(_,M):Zr(d==="end")},spots:()=>structuredClone(nt.saved),get carrying(){return S?.id??""},get front(){return Sh},screenOf:d=>Gl(d),get shading(){return Gi.busy},async travel(d,_=!1){if(R.trip||R.hu>0||d===R.at||!K.includes(d))return;let M=yx(R.at,d);if(await Promise.all([R.at,...M].map(fr)),!(w||R.trip)){if(gi(),_||y||R.t<$t){R.at=d,R.touch=R.clock,qn(),hh(),Je();return}S&&Zr(!1),gr(),R.yaw=R.pitch=0;for(let C of M){if(w||pt){R.at=d;break}await new Promise(D=>{R.trip={from:R.at,to:C,u:0,done:D},qn(),Je()})}qn(),Je()}},async house(d){if(Sp=d,gi(),R.hv){R.hv=d?1:-1;let _=mr;await new Promise(M=>{mr=()=>{_?.(),M()},Je()});return}if(!(R.trip||R.dirn||d===R.hu>0||R.t<$t)){if(d){if(R.at==="soto"&&await this.travel("genkan"),await Promise.all(Y.map(fr)),w||!Sp||R.trip||R.hu>0)return;S&&Zr(!1),gr(),R.yaw=R.pitch=0,vp(),Xr(!0)}else R.yaw=0;if(y){R.hu=d?1:0,Je();return}R.hv=d?1:-1,await new Promise(_=>{mr=_,Je()})}},turnBlock:mx,enterBlock:vh,setGrid:gx,setRooms:sx,setInside:rx,loadRoom:d=>fr(d).then(()=>{vp(),gh&&vt.get(d)?.hideHigh(!0),Lt[d]&&(Lt[d].y.to=0),Je()}),get rooms(){return{...ae}},roomReady:d=>!!vt.get(d)?.moveMat,insideSpots:d=>structuredClone(vt.get(d)?.layout.saved??{}),insidePose:(d,_)=>vt.get(d)?.layout.pose(_),insideScreen:(d,_,M=0)=>oa(vt.get(d),_,M),koronIn:d=>sp(d),tryRoom(d){Ys=d,Je()},get trying(){return Ys},get grid(){return structuredClone(Gt)},get inHouse(){return R.hu>0},blockScreen:d=>ds(ra(Lt[d].x.x,0,Lt[d].z.x,new N)),cellScreen:(d,_)=>ds(ra(d,.4,_,new N)),get out(){return R.out},get at(){return R.at},get doorShown(){return op()},nudge(d){ue.yaw.v+=d*1.5,Je()},get traveling(){return!!R.trip},tapAt:d=>{let _=(xt[R.at]??[]).find(C=>C.userData.item===d),M=new N;return _?ds(_.getWorldPosition(M)):Gl(d)},freezeTrip(d,_,M){cancelAnimationFrame(fn),fn=0,pt=!0,R.trip={from:d,to:_,u:M,done(){}},qn(),qr(),R.trip=null},adjustItem:Cx,itemSlot:Rx,decorate:ex,houseSheet:tx,select:Dp,turn:Up,canTurn:d=>Pi()?!!Wt[d]?.turns:!!at[d]&&d!=="door"&&at[d].kind!=="wall"&&(!at[d].low||!!at[d].turns),get decorating(){return ot.on},get picked(){return ot.pick},get aside(){return ot.u},dance(){if(Se&&re.onPoke?.(),se()){Ul(),Je();return}R.danceTo=R.clock+1.55,ln=R.danceTo+.3,Je()},pokeTop(d=1){if(Se&&re.onPoke?.(),se()){Ul(),Je();return}ue.sq.v-=2.6*d,ue.wob.v+=2.2*d,ln=R.clock+1.4,Dl(),Je()},pinch:ix,unzoom:gi,get zoom(){return _n.z.x},pause(d){if(pt=d,d){if(ot.u!==(ot.on?1:0)&&(ot.u=ot.on?1:0,Ri()),fs&&gi(),cancelAnimationFrame(fn),fn=0,clearTimeout(kt),clearTimeout(Gr),kt=Gr=0,De.plan=null,R.trip&&bh(!1),St){let _=St;St=null,_.b&&Lt[_.b]&&(Lt[_.b].y.to=0,Xr())}if(R.hv){R.hu=R.hv>0?1:0,R.hv=0;let _=mr;mr=null,_?.()}R.dirn&&kl(R.dirn>0?$t:0),clearTimeout(Ks),S&&Zr(!1),wt&&(xi.clear(),wt=null,ai=null,ue.dent.to=ue.sq.to=0,gr())}else Je()},get moving(){return!!R.dirn},get tone(){return Vi},get inside(){return R.t>=$t},get frames(){return wp},get koronWidth(){return z.scale.x*2.48*k},get head(){return yn.head},glance:ip,get gaze(){return{yaw:De.yaw.x,up:De.up.x,turn:De.turn.x,around:!!De.plan}},get ppu(){return k},get info(){return{...P.info.render,textures:P.info.memory.textures,dpr:ea}},view(d,_){k=d,R.cy=_,R.cx=x/2,ne.left=-x/2/k,ne.right=x/2/k,ne.top=_/k,ne.bottom=-(E-_)/k,ne.updateProjectionMatrix(),qr()},portrait(d,_,M=1,C=0){this.freeze(9),O.visible=!1,Bl(d,_,14,z.position),z.quaternion.copy(Xe).multiply(Ci.setFromAxisAngle(new N(1,0,0),C)),z.scale.setScalar(1),qe.uSq.value=qe.uSag.value=0,qe.uGaze.value.set(0,0),qe.uGround.value=M,z.visible=!0,Kt.visible=!1,P.render(U,ne)},solo(d){this.freeze(9);for(let _ of[...O.children])_.visible=_.userData.item===d;return z.visible=!1,Kt.visible=!1,P.render(U,ne),Gl(d)},freeze(d){cancelAnimationFrame(fn),fn=0,pt=!0,R.dirn=0,R.t=d,R.clock=d,R.landed=d>=Os?d-Os:9;for(let _ of Object.values(ue))_.reset();if(d>Os){R.t=$t,wh(),R.landed=0;for(let _=0;_<Math.round((d-Os)*240);_++)for(let M of Object.values(ue))M.step(1/240);R.landed=d-Os}qr()},thaw(){pt=!1,Je()},step(d){Mp(d),qr()},ready:()=>{O.visible=z.visible=!0,J(),P.compile(U,ne),qr()}}}export{P0 as COLORS,pi as ITEMS,WE as createEngine};
