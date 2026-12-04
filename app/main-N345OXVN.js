import{a as ge,b as dd,c as fd,d as pd}from"./chunk-5IIDW4I3.js";var Yd=0,Bu=1,Zd=2;var as=1,Pc=2,oo=3,Ls=0,je=1,Ye=2,Ge=0,ao=1,ku=2,zu=3,Hu=4,lo=5;var ti=100,Jd=101,Kd=102,Ic=103,jd=104,rr=200,Ra=201,Qd=202,tf=203,Vu=204,Gu=205,Ca=206,ef=207,Pa=208,nf=209,sf=210,rf=211,of=212,af=213,lf=214,ql=0,$l=1,Yl=2,Hr=3,Zl=4,Jl=5,Kl=6,jl=7,Lc=0,cf=1,hf=2,xi=0,Ia=1,La=2,Da=3,Na=4,Ua=5,Fa=6,or=7;var Wu=300,Ds=301,ar=302,Dc=303,Nc=304,Oa=306,Fn=1e3,Ii=1001,Ql=1002,He=1003,uf=1004;var Ba=1005;var Je=1006,Uc=1007;var Fi=1008;var _n=1009,Xu=1010,qu=1011,co=1012,Fc=1013,vi=1014,_i=1015,ln=1016,Oc=1017,Bc=1018,Ns=1020,$u=35902,Yu=35899,Zu=1021,Ju=1022,yn=1023,Li=1026,Oi=1027,Ku=1028,kc=1029,Us=1030,zc=1031;var Hc=1033,ka=33776,za=33777,Ha=33778,Va=33779,Vc=35840,Gc=35841,Wc=35842,Xc=35843,qc=36196,$c=37492,Yc=37496,Zc=37488,Jc=37489,Ga=37490,Kc=37491,jc=37808,Qc=37809,th=37810,eh=37811,nh=37812,ih=37813,sh=37814,rh=37815,oh=37816,ah=37817,lh=37818,ch=37819,hh=37820,uh=37821,dh=36492,fh=36494,ph=36495,mh=36283,gh=36284,Wa=36285,xh=36286;var Zo=2300,tc=2301,Gl=2302,Au=2303,Ru=2400,Cu=2401,Pu=2402;var df=3200,ju=3201;var ho=0,ff=1,ls="",hn="srgb",Jo="srgb-linear",Ko="linear",Ee="srgb";var Wl=7680;var pf=519,mf=512,gf=513,xf=514,vh=515,vf=516,_f=517,_h=518,yf=519,bf=35044;var Qu="300 es",mi=2e3,Vr=2001;function Om(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Bm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function jo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Mf(){let n=jo("canvas");return n.style.display="block",n}var md={},Gr=null;function t0(...n){let t="THREE."+n.shift();Gr?Gr("log",t,...n):console.log(t,...n)}function Sf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Qt(...n){n=Sf(n);let t="THREE."+n.shift();if(Gr)Gr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ne(...n){n=Sf(n);let t="THREE."+n.shift();if(Gr)Gr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Qs(...n){let t=n.join(" ");t in md||(md[t]=!0,Qt(...n))}function wf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Ef={[ql]:$l,[Yl]:Kl,[Zl]:jl,[Hr]:Jl,[$l]:ql,[Kl]:Yl,[jl]:Zl,[Jl]:Hr},Di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xl=Math.PI/180,ec=180/Math.PI;function uo(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function de(n,t,e){return Math.max(t,Math.min(e,n))}function km(n,t){return(n%t+t)%t}function tu(n,t,e){return(1-e)*n+e*t}function zo(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Un(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var mt=class n{static{n.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},un=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],h=i[s+1],g=i[s+2],u=i[s+3],d=r[o+0],c=r[o+1],f=r[o+2],x=r[o+3];if(u!==x||l!==d||h!==c||g!==f){let m=l*d+h*c+g*f+u*x;m<0&&(d=-d,c=-c,f=-f,x=-x,m=-m);let p=1-a;if(m<.9995){let v=Math.acos(m),y=Math.sin(v);p=Math.sin(p*v)/y,a=Math.sin(a*v)/y,l=l*p+d*a,h=h*p+c*a,g=g*p+f*a,u=u*p+x*a}else{l=l*p+d*a,h=h*p+c*a,g=g*p+f*a,u=u*p+x*a;let v=1/Math.sqrt(l*l+h*h+g*g+u*u);l*=v,h*=v,g*=v,u*=v}}t[e]=l,t[e+1]=h,t[e+2]=g,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],h=i[s+2],g=i[s+3],u=r[o],d=r[o+1],c=r[o+2],f=r[o+3];return t[e]=a*f+g*u+l*c-h*d,t[e+1]=l*f+g*d+h*u-a*c,t[e+2]=h*f+g*c+a*d-l*u,t[e+3]=g*f-a*u-l*d-h*c,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(i/2),g=a(s/2),u=a(r/2),d=l(i/2),c=l(s/2),f=l(r/2);switch(o){case"XYZ":this._x=d*g*u+h*c*f,this._y=h*c*u-d*g*f,this._z=h*g*f+d*c*u,this._w=h*g*u-d*c*f;break;case"YXZ":this._x=d*g*u+h*c*f,this._y=h*c*u-d*g*f,this._z=h*g*f-d*c*u,this._w=h*g*u+d*c*f;break;case"ZXY":this._x=d*g*u-h*c*f,this._y=h*c*u+d*g*f,this._z=h*g*f+d*c*u,this._w=h*g*u-d*c*f;break;case"ZYX":this._x=d*g*u-h*c*f,this._y=h*c*u+d*g*f,this._z=h*g*f-d*c*u,this._w=h*g*u+d*c*f;break;case"YZX":this._x=d*g*u+h*c*f,this._y=h*c*u+d*g*f,this._z=h*g*f-d*c*u,this._w=h*g*u-d*c*f;break;case"XZY":this._x=d*g*u-h*c*f,this._y=h*c*u-d*g*f,this._z=h*g*f+d*c*u,this._w=h*g*u+d*c*f;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],g=e[6],u=e[10],d=i+a+u;if(d>0){let c=.5/Math.sqrt(d+1);this._w=.25/c,this._x=(g-l)*c,this._y=(r-h)*c,this._z=(o-s)*c}else if(i>a&&i>u){let c=2*Math.sqrt(1+i-a-u);this._w=(g-l)/c,this._x=.25*c,this._y=(s+o)/c,this._z=(r+h)/c}else if(a>u){let c=2*Math.sqrt(1+a-i-u);this._w=(r-h)/c,this._x=(s+o)/c,this._y=.25*c,this._z=(l+g)/c}else{let c=2*Math.sqrt(1+u-i-a);this._w=(o-s)/c,this._x=(r+h)/c,this._y=(l+g)/c,this._z=.25*c}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,g=e._w;return this._x=i*g+o*a+s*h-r*l,this._y=s*g+o*l+r*a-i*h,this._z=r*g+o*h+i*l-s*a,this._w=o*g-i*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let h=Math.acos(a),g=Math.sin(h);l=Math.sin(l*h)/g,e=Math.sin(e*h)/g,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{static{n.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*i),g=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*h+o*u-a*g,this.y=i+l*g+a*h-r*u,this.z=s+l*u+r*g-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return eu.copy(this).projectOnVector(t),this.sub(eu)}reflect(t){return this.sub(eu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eu=new O,gd=new un,ae=class n{static{n.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,h)}set(t,e,i,s,r,o,a,l,h){let g=this.elements;return g[0]=t,g[1]=s,g[2]=a,g[3]=e,g[4]=r,g[5]=l,g[6]=i,g[7]=o,g[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],h=i[1],g=i[4],u=i[7],d=i[2],c=i[5],f=i[8],x=s[0],m=s[3],p=s[6],v=s[1],y=s[4],_=s[7],b=s[2],S=s[5],E=s[8];return r[0]=o*x+a*v+l*b,r[3]=o*m+a*y+l*S,r[6]=o*p+a*_+l*E,r[1]=h*x+g*v+u*b,r[4]=h*m+g*y+u*S,r[7]=h*p+g*_+u*E,r[2]=d*x+c*v+f*b,r[5]=d*m+c*y+f*S,r[8]=d*p+c*_+f*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],g=t[8];return e*o*g-e*a*h-i*r*g+i*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],g=t[8],u=g*o-a*h,d=a*l-g*r,c=h*r-o*l,f=e*u+i*d+s*c;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return t[0]=u*x,t[1]=(s*h-g*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(g*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=c*x,t[7]=(i*l-h*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return Qs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nu.makeScale(t,e)),this}rotate(t){return Qs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nu.makeRotation(-t)),this}translate(t,e){return Qs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nu=new ae,xd=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vd=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zm(){let n={enabled:!0,workingColorSpace:Jo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ee&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ee&&(s.r=zr(s.r),s.g=zr(s.g),s.b=zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ls?Ko:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Qs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Qs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Jo]:{primaries:t,whitePoint:i,transfer:Ko,toXYZ:xd,fromXYZ:vd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:t,whitePoint:i,transfer:Ee,toXYZ:xd,fromXYZ:vd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),n}var pe=zm();function is(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ar,nc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ar===void 0&&(Ar=jo("canvas")),Ar.width=t.width,Ar.height=t.height;let s=Ar.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ar}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=is(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(is(e[i]/255)*255):e[i]=is(e[i]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hm=0,Wr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=uo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(iu(s[o].image)):r.push(iu(s[o]))}else r=iu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function iu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?nc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var Vm=0,su=new O,Pn=class n extends Di{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ii,s=Ii,r=Je,o=Fi,a=yn,l=_n,h=n.DEFAULT_ANISOTROPY,g=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=uo(),this.name="",this.source=new Wr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(su).x}get height(){return this.source.getSize(su).y}get depth(){return this.source.getSize(su).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fn:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case Ql:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fn:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case Ql:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=Wu;Pn.DEFAULT_ANISOTROPY=1;var Ae=class n{static{n.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,h=l[0],g=l[4],u=l[8],d=l[1],c=l[5],f=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(g-d)<.01&&Math.abs(u-x)<.01&&Math.abs(f-m)<.01){if(Math.abs(g+d)<.1&&Math.abs(u+x)<.1&&Math.abs(f+m)<.1&&Math.abs(h+c+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(h+1)/2,_=(c+1)/2,b=(p+1)/2,S=(g+d)/4,E=(u+x)/4,M=(f+m)/4;return y>_&&y>b?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=S/i,r=E/i):_>b?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=S/s,r=M/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=E/r,s=M/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-f)*(m-f)+(u-x)*(u-x)+(d-g)*(d-g));return Math.abs(v)<.001&&(v=1),this.x=(m-f)/v,this.y=(u-x)/v,this.z=(d-g)/v,this.w=Math.acos((h+c+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ic=class extends Di{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},r=new Pn(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Wr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ve=class extends ic{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Qo=class extends Pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sc=class extends Pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Jt=class n{static{n.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,h,g,u,d,c,f,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,h,g,u,d,c,f,x,m)}set(t,e,i,s,r,o,a,l,h,g,u,d,c,f,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=h,p[6]=g,p[10]=u,p[14]=d,p[3]=c,p[7]=f,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Rr.setFromMatrixColumn(t,0).length(),r=1/Rr.setFromMatrixColumn(t,1).length(),o=1/Rr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),h=Math.sin(s),g=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*g,c=o*u,f=a*g,x=a*u;e[0]=l*g,e[4]=-l*u,e[8]=h,e[1]=c+f*h,e[5]=d-x*h,e[9]=-a*l,e[2]=x-d*h,e[6]=f+c*h,e[10]=o*l}else if(t.order==="YXZ"){let d=l*g,c=l*u,f=h*g,x=h*u;e[0]=d+x*a,e[4]=f*a-c,e[8]=o*h,e[1]=o*u,e[5]=o*g,e[9]=-a,e[2]=c*a-f,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*g,c=l*u,f=h*g,x=h*u;e[0]=d-x*a,e[4]=-o*u,e[8]=f+c*a,e[1]=c+f*a,e[5]=o*g,e[9]=x-d*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*g,c=o*u,f=a*g,x=a*u;e[0]=l*g,e[4]=f*h-c,e[8]=d*h+x,e[1]=l*u,e[5]=x*h+d,e[9]=c*h-f,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,c=o*h,f=a*l,x=a*h;e[0]=l*g,e[4]=x-d*u,e[8]=f*u+c,e[1]=u,e[5]=o*g,e[9]=-a*g,e[2]=-h*g,e[6]=c*u+f,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,c=o*h,f=a*l,x=a*h;e[0]=l*g,e[4]=-u,e[8]=h*g,e[1]=d*u+x,e[5]=o*g,e[9]=c*u-f,e[2]=f*u-c,e[6]=a*g,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gm,t,Wm)}lookAt(t,e,i){let s=this.elements;return kn.subVectors(t,e),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),bs.crossVectors(i,kn),bs.lengthSq()===0&&(Math.abs(i.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),bs.crossVectors(i,kn)),bs.normalize(),ml.crossVectors(kn,bs),s[0]=bs.x,s[4]=ml.x,s[8]=kn.x,s[1]=bs.y,s[5]=ml.y,s[9]=kn.y,s[2]=bs.z,s[6]=ml.z,s[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],h=i[12],g=i[1],u=i[5],d=i[9],c=i[13],f=i[2],x=i[6],m=i[10],p=i[14],v=i[3],y=i[7],_=i[11],b=i[15],S=s[0],E=s[4],M=s[8],w=s[12],R=s[1],P=s[5],C=s[9],D=s[13],N=s[2],B=s[6],X=s[10],W=s[14],st=s[3],V=s[7],$=s[11],j=s[15];return r[0]=o*S+a*R+l*N+h*st,r[4]=o*E+a*P+l*B+h*V,r[8]=o*M+a*C+l*X+h*$,r[12]=o*w+a*D+l*W+h*j,r[1]=g*S+u*R+d*N+c*st,r[5]=g*E+u*P+d*B+c*V,r[9]=g*M+u*C+d*X+c*$,r[13]=g*w+u*D+d*W+c*j,r[2]=f*S+x*R+m*N+p*st,r[6]=f*E+x*P+m*B+p*V,r[10]=f*M+x*C+m*X+p*$,r[14]=f*w+x*D+m*W+p*j,r[3]=v*S+y*R+_*N+b*st,r[7]=v*E+y*P+_*B+b*V,r[11]=v*M+y*C+_*X+b*$,r[15]=v*w+y*D+_*W+b*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],g=t[2],u=t[6],d=t[10],c=t[14],f=t[3],x=t[7],m=t[11],p=t[15],v=l*c-h*d,y=a*c-h*u,_=a*d-l*u,b=o*c-h*g,S=o*d-l*g,E=o*u-a*g;return e*(x*v-m*y+p*_)-i*(f*v-m*b+p*S)+s*(f*y-x*b+p*E)-r*(f*_-x*S+m*E)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],h=t[6],g=t[10];return e*(o*g-a*h)-i*(r*g-a*l)+s*(r*h-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],g=t[8],u=t[9],d=t[10],c=t[11],f=t[12],x=t[13],m=t[14],p=t[15],v=e*a-i*o,y=e*l-s*o,_=e*h-r*o,b=i*l-s*a,S=i*h-r*a,E=s*h-r*l,M=g*x-u*f,w=g*m-d*f,R=g*p-c*f,P=u*m-d*x,C=u*p-c*x,D=d*p-c*m,N=v*D-y*C+_*P+b*R-S*w+E*M;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/N;return t[0]=(a*D-l*C+h*P)*B,t[1]=(s*C-i*D-r*P)*B,t[2]=(x*E-m*S+p*b)*B,t[3]=(d*S-u*E-c*b)*B,t[4]=(l*R-o*D-h*w)*B,t[5]=(e*D-s*R+r*w)*B,t[6]=(m*_-f*E-p*y)*B,t[7]=(g*E-d*_+c*y)*B,t[8]=(o*C-a*R+h*M)*B,t[9]=(i*R-e*C-r*M)*B,t[10]=(f*S-x*_+p*v)*B,t[11]=(u*_-g*S-c*v)*B,t[12]=(a*w-o*P-l*M)*B,t[13]=(e*P-i*w+s*M)*B,t[14]=(x*y-f*b-m*v)*B,t[15]=(g*b-u*y+d*v)*B,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,h=r*o,g=r*a;return this.set(h*o+i,h*a-s*l,h*l+s*a,0,h*a+s*l,g*a+i,g*l-s*o,0,h*l-s*a,g*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,g=o+o,u=a+a,d=r*h,c=r*g,f=r*u,x=o*g,m=o*u,p=a*u,v=l*h,y=l*g,_=l*u,b=i.x,S=i.y,E=i.z;return s[0]=(1-(x+p))*b,s[1]=(c+_)*b,s[2]=(f-y)*b,s[3]=0,s[4]=(c-_)*S,s[5]=(1-(d+p))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(f+y)*E,s[9]=(m-v)*E,s[10]=(1-(d+x))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Rr.set(s[0],s[1],s[2]).length(),a=Rr.set(s[4],s[5],s[6]).length(),l=Rr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ui.copy(this);let h=1/o,g=1/a,u=1/l;return ui.elements[0]*=h,ui.elements[1]*=h,ui.elements[2]*=h,ui.elements[4]*=g,ui.elements[5]*=g,ui.elements[6]*=g,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,e.setFromRotationMatrix(ui),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=mi,l=!1){let h=this.elements,g=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),c=(i+s)/(i-s),f,x;if(l)f=r/(o-r),x=o*r/(o-r);else if(a===mi)f=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Vr)f=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=g,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=c,h[13]=0,h[2]=0,h[6]=0,h[10]=f,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=mi,l=!1){let h=this.elements,g=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),c=-(i+s)/(i-s),f,x;if(l)f=1/(o-r),x=o/(o-r);else if(a===mi)f=-2/(o-r),x=-(o+r)/(o-r);else if(a===Vr)f=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=g,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=c,h[2]=0,h[6]=0,h[10]=f,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Rr=new O,ui=new Jt,Gm=new O(0,0,0),Wm=new O(1,1,1),bs=new O,ml=new O,kn=new O,_d=new Jt,yd=new un,dn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],g=s[9],u=s[2],d=s[6],c=s[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-g,c),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-de(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(a,c),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,c),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,c),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-g,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,c));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-g,c),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return _d.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_d,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yd.setFromEuler(this),this.setFromQuaternion(yd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var ta=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xm=0,bd=new O,Cr=new un,Ki=new Jt,gl=new O,Ho=new O,qm=new O,$m=new un,Md=new O(1,0,0),Sd=new O(0,1,0),wd=new O(0,0,1),Ed={type:"added"},Ym={type:"removed"},Pr={type:"childadded",child:null},ru={type:"childremoved",child:null},an=class n extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=uo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new dn,i=new un,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new ae}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cr.setFromAxisAngle(t,e),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(t,e){return Cr.setFromAxisAngle(t,e),this.quaternion.premultiply(Cr),this}rotateX(t){return this.rotateOnAxis(Md,t)}rotateY(t){return this.rotateOnAxis(Sd,t)}rotateZ(t){return this.rotateOnAxis(wd,t)}translateOnAxis(t,e){return bd.copy(t).applyQuaternion(this.quaternion),this.position.add(bd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Md,t)}translateY(t){return this.translateOnAxis(Sd,t)}translateZ(t){return this.translateOnAxis(wd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?gl.copy(t):gl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(Ho,gl,this.up):Ki.lookAt(gl,Ho,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),Cr.setFromRotationMatrix(Ki),this.quaternion.premultiply(Cr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ed),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ym),ru.child=t,this.dispatchEvent(ru),ru.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ed),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,t,qm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,$m,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,g=l.length;h<g;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),g=o(t.images),u=o(t.shapes),d=o(t.skeletons),c=o(t.animations),f=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),g.length>0&&(i.images=g),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),c.length>0&&(i.animations=c),f.length>0&&(i.nodes=f)}return i.object=s,i;function o(a){let l=[];for(let h in a){let g=a[h];delete g.metadata,l.push(g)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};an.DEFAULT_UP=new O(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Cn=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zm={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(h,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let g=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=g.position.distanceTo(u.position),c=.02,f=.005;h.inputState.pinching&&d>c+f?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=c-f&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Cn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},xl={h:0,s:0,l:0};function ou(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=pe.workingColorSpace){if(t=km(t,1),e=de(e,0,1),i=de(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ou(o,r,t+1/3),this.g=ou(o,r,t),this.b=ou(o,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=hn){function i(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){let i=Tf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}copyLinearToSRGB(t){return this.r=zr(t.r),this.g=zr(t.g),this.b=zr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return pe.workingToColorSpace(xn.copy(this),t),Math.round(de(xn.r*255,0,255))*65536+Math.round(de(xn.g*255,0,255))*256+Math.round(de(xn.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(xn.copy(this),e);let i=xn.r,s=xn.g,r=xn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,h,g=(a+o)/2;if(a===o)l=0,h=0;else{let u=o-a;switch(h=g<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=g,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=hn){pe.workingToColorSpace(xn.copy(this),t);let e=xn.r,i=xn.g,s=xn.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ms),this.setHSL(Ms.h+t,Ms.s+e,Ms.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ms),t.getHSL(xl);let i=tu(Ms.h,xl.h,e),s=tu(Ms.s,xl.s,e),r=tu(Ms.l,xl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new zt;zt.NAMES=Tf;var ss=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},di=new O,ji=new O,au=new O,Qi=new O,Ir=new O,Lr=new O,Td=new O,lu=new O,cu=new O,hu=new O,uu=new Ae,du=new Ae,fu=new Ae,ns=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),di.subVectors(t,e),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){di.subVectors(s,e),ji.subVectors(i,e),au.subVectors(t,e);let o=di.dot(di),a=di.dot(ji),l=di.dot(au),h=ji.dot(ji),g=ji.dot(au),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,c=(h*l-a*g)*d,f=(o*g-a*l)*d;return r.set(1-c-f,f,c)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qi.x),l.addScaledVector(o,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return uu.setScalar(0),du.setScalar(0),fu.setScalar(0),uu.fromBufferAttribute(t,e),du.fromBufferAttribute(t,i),fu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(uu,r.x),o.addScaledVector(du,r.y),o.addScaledVector(fu,r.z),o}static isFrontFacing(t,e,i,s){return di.subVectors(i,e),ji.subVectors(t,e),di.cross(ji).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),di.cross(ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ir.subVectors(s,i),Lr.subVectors(r,i),lu.subVectors(t,i);let l=Ir.dot(lu),h=Lr.dot(lu);if(l<=0&&h<=0)return e.copy(i);cu.subVectors(t,s);let g=Ir.dot(cu),u=Lr.dot(cu);if(g>=0&&u<=g)return e.copy(s);let d=l*u-g*h;if(d<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(i).addScaledVector(Ir,o);hu.subVectors(t,r);let c=Ir.dot(hu),f=Lr.dot(hu);if(f>=0&&c<=f)return e.copy(r);let x=c*h-l*f;if(x<=0&&h>=0&&f<=0)return a=h/(h-f),e.copy(i).addScaledVector(Lr,a);let m=g*f-c*u;if(m<=0&&u-g>=0&&c-f>=0)return Td.subVectors(r,s),a=(u-g)/(u-g+(c-f)),e.copy(s).addScaledVector(Td,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(i).addScaledVector(Ir,o).addScaledVector(Lr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gi=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,fi):fi.fromBufferAttribute(r,o),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),vl.copy(i.boundingBox)),vl.applyMatrix4(t.matrixWorld),this.union(vl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vo),_l.subVectors(this.max,Vo),Dr.subVectors(t.a,Vo),Nr.subVectors(t.b,Vo),Ur.subVectors(t.c,Vo),Ss.subVectors(Nr,Dr),ws.subVectors(Ur,Nr),Ys.subVectors(Dr,Ur);let e=[0,-Ss.z,Ss.y,0,-ws.z,ws.y,0,-Ys.z,Ys.y,Ss.z,0,-Ss.x,ws.z,0,-ws.x,Ys.z,0,-Ys.x,-Ss.y,Ss.x,0,-ws.y,ws.x,0,-Ys.y,Ys.x,0];return!pu(e,Dr,Nr,Ur,_l)||(e=[1,0,0,0,1,0,0,0,1],!pu(e,Dr,Nr,Ur,_l))?!1:(yl.crossVectors(Ss,ws),e=[yl.x,yl.y,yl.z],pu(e,Dr,Nr,Ur,_l))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ts=[new O,new O,new O,new O,new O,new O,new O,new O],fi=new O,vl=new gi,Dr=new O,Nr=new O,Ur=new O,Ss=new O,ws=new O,Ys=new O,Vo=new O,_l=new O,yl=new O,Zs=new O;function pu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Zs.fromArray(n,r);let a=s.x*Math.abs(Zs.x)+s.y*Math.abs(Zs.y)+s.z*Math.abs(Zs.z),l=t.dot(Zs),h=e.dot(Zs),g=i.dot(Zs);if(Math.max(-Math.max(l,h,g),Math.min(l,h,g))>a)return!1}return!0}var $e=new O,bl=new mt,Jm=0,on=class extends Di{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=bf,this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)bl.fromBufferAttribute(this,e),bl.applyMatrix3(t),this.setXY(e,bl.x,bl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=zo(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Un(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=zo(e,this.array)),e}setX(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=zo(e,this.array)),e}setY(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=zo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=zo(e,this.array)),e}setW(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Un(e,this.array),i=Un(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Un(e,this.array),i=Un(i,this.array),s=Un(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Un(e,this.array),i=Un(i,this.array),s=Un(s,this.array),r=Un(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var ea=class extends on{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var na=class extends on{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var qt=class extends on{constructor(t,e,i){super(new Float32Array(t),e,i)}},Km=new gi,Go=new O,mu=new O,Ts=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Km.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Go.subVectors(t,this.center);let e=Go.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Go,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Go.copy(t.center).add(mu)),this.expandByPoint(Go.copy(t.center).sub(mu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},jm=0,jn=new Jt,gu=new an,Fr=new O,zn=new gi,Wo=new gi,rn=new O,he=class n extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=uo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Om(t)?na:ea)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ae().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return jn.makeRotationFromQuaternion(t),this.applyMatrix4(jn),this}rotateX(t){return jn.makeRotationX(t),this.applyMatrix4(jn),this}rotateY(t){return jn.makeRotationY(t),this.applyMatrix4(jn),this}rotateZ(t){return jn.makeRotationZ(t),this.applyMatrix4(jn),this}translate(t,e,i){return jn.makeTranslation(t,e,i),this.applyMatrix4(jn),this}scale(t,e,i){return jn.makeScale(t,e,i),this.applyMatrix4(jn),this}lookAt(t){return gu.lookAt(t),gu.updateMatrix(),this.applyMatrix4(gu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Wo.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(zn.min,Wo.min),zn.expandByPoint(rn),rn.addVectors(zn.max,Wo.max),zn.expandByPoint(rn)):(zn.expandByPoint(Wo.min),zn.expandByPoint(Wo.max))}zn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)rn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(rn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,g=a.count;h<g;h++)rn.fromBufferAttribute(a,h),l&&(Fr.fromBufferAttribute(t,h),rn.add(Fr)),s=Math.max(s,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new on(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let M=0;M<i.count;M++)a[M]=new O,l[M]=new O;let h=new O,g=new O,u=new O,d=new mt,c=new mt,f=new mt,x=new O,m=new O;function p(M,w,R){h.fromBufferAttribute(i,M),g.fromBufferAttribute(i,w),u.fromBufferAttribute(i,R),d.fromBufferAttribute(r,M),c.fromBufferAttribute(r,w),f.fromBufferAttribute(r,R),g.sub(h),u.sub(h),c.sub(d),f.sub(d);let P=1/(c.x*f.y-f.x*c.y);isFinite(P)&&(x.copy(g).multiplyScalar(f.y).addScaledVector(u,-c.y).multiplyScalar(P),m.copy(u).multiplyScalar(c.x).addScaledVector(g,-f.x).multiplyScalar(P),a[M].add(x),a[w].add(x),a[R].add(x),l[M].add(m),l[w].add(m),l[R].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let M=0,w=v.length;M<w;++M){let R=v[M],P=R.start,C=R.count;for(let D=P,N=P+C;D<N;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let y=new O,_=new O,b=new O,S=new O;function E(M){b.fromBufferAttribute(s,M),S.copy(b);let w=a[M];y.copy(w),y.sub(b.multiplyScalar(b.dot(w))).normalize(),_.crossVectors(S,w);let P=_.dot(l[M])<0?-1:1;o.setXYZW(M,y.x,y.y,y.z,P)}for(let M=0,w=v.length;M<w;++M){let R=v[M],P=R.start,C=R.count;for(let D=P,N=P+C;D<N;D+=3)E(t.getX(D+0)),E(t.getX(D+1)),E(t.getX(D+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new on(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,c=i.count;d<c;d++)i.setXYZ(d,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,h=new O,g=new O,u=new O;if(t)for(let d=0,c=t.count;d<c;d+=3){let f=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),g.subVectors(o,r),u.subVectors(s,r),g.cross(u),a.fromBufferAttribute(i,f),l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,m),a.add(g),l.add(g),h.add(g),i.setXYZ(f,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,c=e.count;d<c;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),g.subVectors(o,r),u.subVectors(s,r),g.cross(u),i.setXYZ(d+0,g.x,g.y,g.z),i.setXYZ(d+1,g.x,g.y,g.z),i.setXYZ(d+2,g.x,g.y,g.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(a,l){let h=a.array,g=a.itemSize,u=a.normalized,d=new h.constructor(l.length*g),c=0,f=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?c=l[x]*a.data.stride+a.offset:c=l[x]*g;for(let p=0;p<g;p++)d[f++]=h[c++]}return new on(d,g,u)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,i);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let g=0,u=h.length;g<u;g++){let d=h[g],c=t(d,i);l.push(c)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],g=[];for(let u=0,d=h.length;u<d;u++){let c=h[u];g.push(c.toJSON(t.data))}g.length>0&&(s[l]=g,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let h in s){let g=s[h];this.setAttribute(h,g.clone(e))}let r=t.morphAttributes;for(let h in r){let g=[],u=r[h];for(let d=0,c=u.length;d<c;d++)g.push(u[d].clone(e));this.morphAttributes[h]=g}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,g=o.length;h<g;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var xu=new O,Qm=new O,tg=new ae,pi=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=xu.subVectors(i,e).cross(Qm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(xu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||tg.getNormalMatrix(t),s=this.coplanarPoint(xu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},eg=0,Hn=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=uo(),this.name="",this.type="Material",this.blending=ao,this.side=Ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vu,this.blendDst=Gu,this.blendEquation=ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wl,this.stencilZFail=Wl,this.stencilZPass=Wl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new pi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new mt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new mt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var es=new O,vu=new O,Ml=new O,Sl=new O,qr=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,es)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=es.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(es.copy(this.origin).addScaledVector(this.direction,e),es.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){vu.copy(t).add(e).multiplyScalar(.5),Ml.copy(e).sub(t).normalize(),Sl.copy(this.origin).sub(vu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ml),a=Sl.dot(this.direction),l=-Sl.dot(Ml),h=Sl.lengthSq(),g=Math.abs(1-o*o),u,d,c,f;if(g>0)if(u=o*l-a,d=o*a-l,f=r*g,u>=0)if(d>=-f)if(d<=f){let x=1/g;u*=x,d*=x,c=u*(u+o*d+2*a)+d*(o*u+d+2*l)+h}else d=r,u=Math.max(0,-(o*d+a)),c=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(o*d+a)),c=-u*u+d*(d+2*l)+h;else d<=-f?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),c=-u*u+d*(d+2*l)+h):d<=f?(u=0,d=Math.min(Math.max(-r,-l),r),c=d*(d+2*l)+h):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),c=-u*u+d*(d+2*l)+h);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),c=-u*u+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(vu).addScaledVector(Ml,d),c}intersectSphere(t,e){if(t.radius<0)return null;es.subVectors(t.center,this.origin);let i=es.dot(this.direction),s=es.dot(es)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,h=1/this.direction.x,g=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),g>=0?(r=(t.min.y-d.y)*g,o=(t.max.y-d.y)*g):(r=(t.max.y-d.y)*g,o=(t.min.y-d.y)*g),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,es)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,h=a.y,g=a.z,u=t.x-o.x,d=t.y-o.y,c=t.z-o.z,f=e.x-o.x,x=e.y-o.y,m=e.z-o.z,p=i.x-o.x,v=i.y-o.y,y=i.z-o.z,_=Math.abs(l),b=Math.abs(h),S=Math.abs(g),E,M,w,R,P,C,D,N,B,X,W,st;if(_>=b&&_>=S?(w=l,C=u,B=f,st=p,l>=0?(E=h,M=g,R=d,P=c,D=x,N=m,X=v,W=y):(E=g,M=h,R=c,P=d,D=m,N=x,X=y,W=v)):b>=S?(w=h,C=d,B=x,st=v,h>=0?(E=g,M=l,R=c,P=u,D=m,N=f,X=y,W=p):(E=l,M=g,R=u,P=c,D=f,N=m,X=p,W=y)):(w=g,C=c,B=m,st=y,g>=0?(E=l,M=h,R=u,P=d,D=f,N=x,X=p,W=v):(E=h,M=l,R=d,P=u,D=x,N=f,X=v,W=p)),w===0)return null;let V=E/w,$=M/w,j=1/w,at=R-V*C,bt=P-$*C,ft=D-V*B,Bt=N-$*B,Ut=X-V*st,tt=W-$*st,k=Ut*Bt-tt*ft,et=at*tt-bt*Ut,ot=ft*bt-Bt*at;if(s){if(k<0||et<0||ot<0)return null}else if((k<0||et<0||ot<0)&&(k>0||et>0||ot>0))return null;let xt=k+et+ot;if(xt===0)return null;let Ct=j*(k*C+et*B+ot*st);return(xt>0?Ct<0:Ct>0)?null:this.at(Ct/xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qn=class extends Hn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ad=new Jt,Js=new qr,wl=new Ts,Rd=new O,El=new O,Tl=new O,Al=new O,_u=new O,Rl=new O,Cd=new O,Cl=new O,Me=class extends an{constructor(t=new he,e=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Rl.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let g=a[l],u=r[l];g!==0&&(_u.fromBufferAttribute(u,t),o?Rl.addScaledVector(_u,g):Rl.addScaledVector(_u.sub(e),g))}e.add(Rl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wl.copy(i.boundingSphere),wl.applyMatrix4(r),Js.copy(t.ray).recast(t.near),!(wl.containsPoint(Js.origin)===!1&&(Js.intersectSphere(wl,Rd)===null||Js.origin.distanceToSquared(Rd)>(t.far-t.near)**2))&&(Ad.copy(r).invert(),Js.copy(t.ray).applyMatrix4(Ad),!(i.boundingBox!==null&&Js.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Js)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,g=r.attributes.uv1,u=r.attributes.normal,d=r.groups,c=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,x=d.length;f<x;f++){let m=d[f],p=o[m.materialIndex],v=Math.max(m.start,c.start),y=Math.min(a.count,Math.min(m.start+m.count,c.start+c.count));for(let _=v,b=y;_<b;_+=3){let S=a.getX(_),E=a.getX(_+1),M=a.getX(_+2);s=Pl(this,p,t,i,h,g,u,S,E,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let f=Math.max(0,c.start),x=Math.min(a.count,c.start+c.count);for(let m=f,p=x;m<p;m+=3){let v=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);s=Pl(this,o,t,i,h,g,u,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,x=d.length;f<x;f++){let m=d[f],p=o[m.materialIndex],v=Math.max(m.start,c.start),y=Math.min(l.count,Math.min(m.start+m.count,c.start+c.count));for(let _=v,b=y;_<b;_+=3){let S=_,E=_+1,M=_+2;s=Pl(this,p,t,i,h,g,u,S,E,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let f=Math.max(0,c.start),x=Math.min(l.count,c.start+c.count);for(let m=f,p=x;m<p;m+=3){let v=m,y=m+1,_=m+2;s=Pl(this,o,t,i,h,g,u,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ng(n,t,e,i,s,r,o,a){let l;if(t.side===je?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ls,a),l===null)return null;Cl.copy(a),Cl.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(Cl);return h<e.near||h>e.far?null:{distance:h,point:Cl.clone(),object:n}}function Pl(n,t,e,i,s,r,o,a,l,h){n.getVertexPosition(a,El),n.getVertexPosition(l,Tl),n.getVertexPosition(h,Al);let g=ng(n,t,e,i,El,Tl,Al,Cd);if(g){let u=new O;ns.getBarycoord(Cd,El,Tl,Al,u),s&&(g.uv=ns.getInterpolatedAttribute(s,a,l,h,u,new mt)),r&&(g.uv1=ns.getInterpolatedAttribute(r,a,l,h,u,new mt)),o&&(g.normal=ns.getInterpolatedAttribute(o,a,l,h,u,new O),g.normal.dot(i.direction)>0&&g.normal.multiplyScalar(-1));let d={a,b:l,c:h,normal:new O,materialIndex:0};ns.getNormal(El,Tl,Al,d.normal),g.face=d,g.barycoord=u}return g}var Ni=class extends Pn{constructor(t=null,e=1,i=1,s,r,o,a,l,h=He,g=He,u,d){super(null,o,a,l,h,g,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ks=new Ts,ig=new mt(.5,.5),Il=new O,$r=class{constructor(t=new pi,e=new pi,i=new pi,s=new pi,r=new pi,o=new pi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=mi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],h=r[3],g=r[4],u=r[5],d=r[6],c=r[7],f=r[8],x=r[9],m=r[10],p=r[11],v=r[12],y=r[13],_=r[14],b=r[15];if(s[0].setComponents(h-o,c-g,p-f,b-v).normalize(),s[1].setComponents(h+o,c+g,p+f,b+v).normalize(),s[2].setComponents(h+a,c+u,p+x,b+y).normalize(),s[3].setComponents(h-a,c-u,p-x,b-y).normalize(),i)s[4].setComponents(l,d,m,_).normalize(),s[5].setComponents(h-l,c-d,p-m,b-_).normalize();else if(s[4].setComponents(h-l,c-d,p-m,b-_).normalize(),e===mi)s[5].setComponents(h+l,c+d,p+m,b+_).normalize();else if(e===Vr)s[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(t){Ks.center.set(0,0,0);let e=ig.distanceTo(t.center);return Ks.radius=.7071067811865476+e,Ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Il.x=s.normal.x>0?t.max.x:t.min.x,Il.y=s.normal.y>0?t.max.y:t.min.y,Il.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Il)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var tr=class extends Hn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},rc=new O,oc=new O,Pd=new Jt,Xo=new qr,Ll=new Ts,yu=new O,Id=new O,ac=class extends an{constructor(t=new he,e=new tr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)rc.fromBufferAttribute(e,s-1),oc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=rc.distanceTo(oc);t.setAttribute("lineDistance",new qt(i,1))}else Qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ll.copy(i.boundingSphere),Ll.applyMatrix4(s),Ll.radius+=r,t.ray.intersectsSphere(Ll)===!1)return;Pd.copy(s).invert(),Xo.copy(t.ray).applyMatrix4(Pd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=this.isLineSegments?2:1,g=i.index,d=i.attributes.position;if(g!==null){let c=Math.max(0,o.start),f=Math.min(g.count,o.start+o.count);for(let x=c,m=f-1;x<m;x+=h){let p=g.getX(x),v=g.getX(x+1),y=Dl(this,t,Xo,l,p,v,x);y&&e.push(y)}if(this.isLineLoop){let x=g.getX(f-1),m=g.getX(c),p=Dl(this,t,Xo,l,x,m,f-1);p&&e.push(p)}}else{let c=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let x=c,m=f-1;x<m;x+=h){let p=Dl(this,t,Xo,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=Dl(this,t,Xo,l,f-1,c,f-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Dl(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(rc.fromBufferAttribute(a,s),oc.fromBufferAttribute(a,r),e.distanceSqToSegment(rc,oc,yu,Id)>i)return;yu.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(yu);if(!(h<t.near||h>t.far))return{distance:h,point:Id.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Ld=new O,Dd=new O,er=class extends ac{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Ld.fromBufferAttribute(e,s),Dd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ld.distanceTo(Dd);t.setAttribute("lineDistance",new qt(i,1))}else Qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var lc=class extends Hn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Nd=new Jt,Iu=new qr,Nl=new Ts,Ul=new O,ia=class extends an{constructor(t=new he,e=new lc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Nl.copy(i.boundingSphere),Nl.applyMatrix4(s),Nl.radius+=r,t.ray.intersectsSphere(Nl)===!1)return;Nd.copy(s).invert(),Iu.copy(t.ray).applyMatrix4(Nd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),c=Math.min(h.count,o.start+o.count);for(let f=d,x=c;f<x;f++){let m=h.getX(f);Ul.fromBufferAttribute(u,m),Ud(Ul,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),c=Math.min(u.count,o.start+o.count);for(let f=d,x=c;f<x;f++)Ul.fromBufferAttribute(u,f),Ud(Ul,f,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ud(n,t,e,i,s,r,o){let a=Iu.distanceSqToPoint(n);if(a<e){let l=new O;Iu.closestPointToPoint(n,l),l.applyMatrix4(i);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var sa=class extends Pn{constructor(t=[],e=Ds,i,s,r,o,a,l,h,g){super(t,e,i,s,r,o,a,l,h,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},rs=class extends Pn{constructor(t,e,i,s,r,o,a,l,h){super(t,e,i,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ui=class extends Pn{constructor(t,e,i=vi,s,r,o,a=He,l=He,h,g=Li,u=1){if(g!==Li&&g!==Oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,g,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Wr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},cc=class extends Ui{constructor(t,e=vi,i=Ds,s,r,o=He,a=He,l,h=Li){let g={width:t,height:t,depth:1},u=[g,g,g,g,g,g];super(t,t,e,i,s,r,o,a,l,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ra=class extends Pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ke=class n extends he{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],g=[],u=[],d=0,c=0;f("z","y","x",-1,-1,i,e,t,o,r,0),f("z","y","x",1,-1,i,e,-t,o,r,1),f("x","z","y",1,1,t,i,e,s,o,2),f("x","z","y",1,-1,t,i,-e,s,o,3),f("x","y","z",1,-1,t,e,i,s,r,4),f("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(h,3)),this.setAttribute("normal",new qt(g,3)),this.setAttribute("uv",new qt(u,2));function f(x,m,p,v,y,_,b,S,E,M,w){let R=_/E,P=b/M,C=_/2,D=b/2,N=S/2,B=E+1,X=M+1,W=0,st=0,V=new O;for(let $=0;$<X;$++){let j=$*P-D;for(let at=0;at<B;at++){let bt=at*R-C;V[x]=bt*v,V[m]=j*y,V[p]=N,h.push(V.x,V.y,V.z),V[x]=0,V[m]=0,V[p]=S>0?1:-1,g.push(V.x,V.y,V.z),u.push(at/E),u.push(1-$/M),W+=1}}for(let $=0;$<M;$++)for(let j=0;j<E;j++){let at=d+j+B*$,bt=d+j+B*($+1),ft=d+(j+1)+B*($+1),Bt=d+(j+1)+B*$;l.push(at,bt,Bt),l.push(bt,ft,Bt),st+=6}a.addGroup(c,st,w),c+=st,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Yr=class n extends he{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],h=new O,g=new mt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let c=i+u/e*s;h.x=t*Math.cos(c),h.y=t*Math.sin(c),o.push(h.x,h.y,h.z),a.push(0,0,1),g.x=(o[d]/t+1)/2,g.y=(o[d+1]/t+1)/2,l.push(g.x,g.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(a,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Vn=class n extends he{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let g=[],u=[],d=[],c=[],f=0,x=[],m=i/2,p=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(g),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(d,3)),this.setAttribute("uv",new qt(c,2));function v(){let _=new O,b=new O,S=0,E=(e-t)/i;for(let M=0;M<=r;M++){let w=[],R=M/r,P=R*(e-t)+t;for(let C=0;C<=s;C++){let D=C/s,N=D*l+a,B=Math.sin(N),X=Math.cos(N);b.x=P*B,b.y=-R*i+m,b.z=P*X,u.push(b.x,b.y,b.z),_.set(B,E,X).normalize(),d.push(_.x,_.y,_.z),c.push(D,1-R),w.push(f++)}x.push(w)}for(let M=0;M<s;M++)for(let w=0;w<r;w++){let R=x[w][M],P=x[w+1][M],C=x[w+1][M+1],D=x[w][M+1];(t>0||w!==0)&&(g.push(R,P,D),S+=3),(e>0||w!==r-1)&&(g.push(P,C,D),S+=3)}h.addGroup(p,S,0),p+=S}function y(_){let b=f,S=new mt,E=new O,M=0,w=_===!0?t:e,R=_===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,m*R,0),d.push(0,R,0),c.push(.5,.5),f++;let P=f;for(let C=0;C<=s;C++){let N=C/s*l+a,B=Math.cos(N),X=Math.sin(N);E.x=w*X,E.y=m*R,E.z=w*B,u.push(E.x,E.y,E.z),d.push(0,R,0),S.x=B*.5+.5,S.y=X*.5*R+.5,c.push(S.x,S.y),f++}for(let C=0;C<s;C++){let D=b+C,N=P+C;_===!0?g.push(N,N+1,D):g.push(N+1,N,D),M+=3}h.addGroup(p,M,_===!0?1:2),p+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},oa=class n extends Vn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hc=class n extends he{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),h(i),g(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new O,_=new O,b=new O;for(let S=0;S<e.length;S+=3)c(e[S+0],y),c(e[S+1],_),c(e[S+2],b),l(y,_,b,v)}function l(v,y,_,b){let S=b+1,E=[];for(let M=0;M<=S;M++){E[M]=[];let w=v.clone().lerp(_,M/S),R=y.clone().lerp(_,M/S),P=S-M;for(let C=0;C<=P;C++)C===0&&M===S?E[M][C]=w:E[M][C]=w.clone().lerp(R,C/P)}for(let M=0;M<S;M++)for(let w=0;w<2*(S-M)-1;w++){let R=Math.floor(w/2);w%2===0?(d(E[M][R+1]),d(E[M+1][R]),d(E[M][R])):(d(E[M][R+1]),d(E[M+1][R+1]),d(E[M+1][R]))}}function h(v){let y=new O;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function g(){let v=new O;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=m(v)/2/Math.PI+.5,b=p(v)/Math.PI+.5;o.push(_,1-b)}f(),u()}function u(){for(let v=0;v<o.length;v+=6){let y=o[v+0],_=o[v+2],b=o[v+4],S=Math.max(y,_,b),E=Math.min(y,_,b);S>.9&&E<.1&&(y<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function c(v,y){let _=v*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function f(){let v=new O,y=new O,_=new O,b=new O,S=new mt,E=new mt,M=new mt;for(let w=0,R=0;w<r.length;w+=9,R+=6){v.set(r[w+0],r[w+1],r[w+2]),y.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),S.set(o[R+0],o[R+1]),E.set(o[R+2],o[R+3]),M.set(o[R+4],o[R+5]),b.copy(v).add(y).add(_).divideScalar(3);let P=m(b);x(S,R+0,v,P),x(E,R+2,y,P),x(M,R+4,_,P)}}function x(v,y,_,b){b<0&&v.x===1&&(o[y]=v.x-1),_.x===0&&_.z===0&&(o[y]=b/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Fl=new O,Ol=new O,bu=new O,Bl=new ns,aa=class extends he{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Xl*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,h=[0,0,0],g=["a","b","c"],u=new Array(3),d={},c=[];for(let f=0;f<l;f+=3){o?(h[0]=o.getX(f),h[1]=o.getX(f+1),h[2]=o.getX(f+2)):(h[0]=f,h[1]=f+1,h[2]=f+2);let{a:x,b:m,c:p}=Bl;if(x.fromBufferAttribute(a,h[0]),m.fromBufferAttribute(a,h[1]),p.fromBufferAttribute(a,h[2]),Bl.getNormal(bu),u[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let y=(v+1)%3,_=u[v],b=u[y],S=Bl[g[v]],E=Bl[g[y]],M=`${_}_${b}`,w=`${b}_${_}`;w in d&&d[w]?(bu.dot(d[w].normal)<=r&&(c.push(S.x,S.y,S.z),c.push(E.x,E.y,E.z)),d[w]=null):M in d||(d[M]={index0:h[v],index1:h[y],normal:bu.clone()})}}for(let f in d)if(d[f]){let{index0:x,index1:m}=d[f];Fl.fromBufferAttribute(a,x),Ol.fromBufferAttribute(a,m),c.push(Fl.x,Fl.y,Fl.z),c.push(Ol.x,Ol.y,Ol.z)}this.setAttribute("position",new qt(c,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=i[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let g=i[s],d=i[s+1]-g,c=(o-g)/d;return(s+c)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new mt:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new O,s=[],r=[],o=[],a=new O,l=new Jt;for(let c=0;c<=t;c++){let f=c/t;s[c]=this.getTangentAt(f,new O)}r[0]=new O,o[0]=new O;let h=Number.MAX_VALUE,g=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);g<=h&&(h=g,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),d<=h&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let c=1;c<=t;c++){if(r[c]=r[c-1].clone(),o[c]=o[c-1].clone(),a.crossVectors(s[c-1],s[c]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(de(s[c-1].dot(s[c]),-1,1));r[c].applyMatrix4(l.makeRotationAxis(a,f))}o[c].crossVectors(s[c],r[c])}if(e===!0){let c=Math.acos(de(r[0].dot(r[t]),-1,1));c/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(c=-c);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(s[f],c*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Zr=class extends Gn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new mt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let g=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,c=h-this.aY;l=d*g-c*u+this.aX,h=d*u+c*g+this.aY}return i.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},uc=class extends Zr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function e0(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,g,u){let d=(o-r)/h-(a-r)/(h+g)+(a-o)/g,c=(a-o)/g-(l-o)/(g+u)+(l-a)/u;d*=g,c*=g,s(o,a,d,c)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Fd=new O,Od=new O,Mu=new e0,Su=new e0,wu=new e0,Jr=class extends Gn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new O){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,g;this.closed||a>0?h=s[(a-1)%r]:(Od.subVectors(s[0],s[1]).add(s[0]),h=Od);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?g=s[(a+2)%r]:(Fd.subVectors(s[r-1],s[r-2]).add(s[r-1]),g=Fd),this.curveType==="centripetal"||this.curveType==="chordal"){let c=this.curveType==="chordal"?.5:.25,f=Math.pow(h.distanceToSquared(u),c),x=Math.pow(u.distanceToSquared(d),c),m=Math.pow(d.distanceToSquared(g),c);x<1e-4&&(x=1),f<1e-4&&(f=x),m<1e-4&&(m=x),Mu.initNonuniformCatmullRom(h.x,u.x,d.x,g.x,f,x,m),Su.initNonuniformCatmullRom(h.y,u.y,d.y,g.y,f,x,m),wu.initNonuniformCatmullRom(h.z,u.z,d.z,g.z,f,x,m)}else this.curveType==="catmullrom"&&(Mu.initCatmullRom(h.x,u.x,d.x,g.x,this.tension),Su.initCatmullRom(h.y,u.y,d.y,g.y,this.tension),wu.initCatmullRom(h.z,u.z,d.z,g.z,this.tension));return i.set(Mu.calc(l),Su.calc(l),wu.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Bd(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function sg(n,t){let e=1-n;return e*e*t}function rg(n,t){return 2*(1-n)*n*t}function og(n,t){return n*n*t}function $o(n,t,e,i){return sg(n,t)+rg(n,e)+og(n,i)}function ag(n,t){let e=1-n;return e*e*e*t}function lg(n,t){let e=1-n;return 3*e*e*n*t}function cg(n,t){return 3*(1-n)*n*n*t}function hg(n,t){return n*n*n*t}function Yo(n,t,e,i,s){return ag(n,t)+lg(n,e)+cg(n,i)+hg(n,s)}var la=class extends Gn{constructor(t=new mt,e=new mt,i=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new mt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Yo(t,s.x,r.x,o.x,a.x),Yo(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dc=class extends Gn{constructor(t=new O,e=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Yo(t,s.x,r.x,o.x,a.x),Yo(t,s.y,r.y,o.y,a.y),Yo(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ca=class extends Gn{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fc=class extends Gn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ha=class extends Gn{constructor(t=new mt,e=new mt,i=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new mt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set($o(t,s.x,r.x,o.x),$o(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ua=class extends Gn{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set($o(t,s.x,r.x,o.x),$o(t,s.y,r.y,o.y),$o(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],g=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Bd(a,l.x,h.x,g.x,u.x),Bd(a,l.y,h.y,g.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},pc=Object.freeze({__proto__:null,ArcCurve:uc,CatmullRomCurve3:Jr,CubicBezierCurve:la,CubicBezierCurve3:dc,EllipseCurve:Zr,LineCurve:ca,LineCurve3:fc,QuadraticBezierCurve:ha,QuadraticBezierCurve3:ua,SplineCurve:da}),mc=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let h=0;h<l.length;h++){let g=l[h];i&&i.equals(g)||(e.push(g),i=g)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new pc[s.type]().fromJSON(s))}return this}},nr=class extends mc{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ca(this.currentPoint.clone(),new mt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ha(this.currentPoint.clone(),new mt(t,e),new mt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new la(this.currentPoint.clone(),new mt(t,e),new mt(i,s),new mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new da(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let h=this.currentPoint.x,g=this.currentPoint.y;return this.absellipse(t+h,e+g,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let h=new Zr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let g=h.getPoint(1);return this.currentPoint.copy(g),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},As=class extends nr{constructor(t){super(t),this.uuid=uo(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new nr().fromJSON(s))}return this}};function ug(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Af(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,h;if(i&&(r=gg(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let g=a,u=l;for(let d=e;d<s;d+=e){let c=n[d],f=n[d+1];c<a&&(a=c),f<l&&(l=f),c>g&&(g=c),f>u&&(u=f)}h=Math.max(g-a,u-l),h=h!==0?32767/h:0}return fa(r,o,e,a,l,h,0),o}function Af(n,t,e,i,s){let r;if(s===Ag(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=kd(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=kd(o/i|0,n[o],n[o+1],r);return r&&Kr(r,r.next)&&(ma(r),r=r.next),r}function ir(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Kr(e,e.next)||Be(e.prev,e,e.next)===0)){if(ma(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function fa(n,t,e,i,s,r,o){if(!n)return;!o&&r&&bg(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,h=n.next;if(r?fg(n,i,s,r):dg(n)){t.push(l.i,n.i,h.i),ma(n),n=h.next,a=h.next;continue}if(n=h,n===a){o?o===1?(n=pg(ir(n),t),fa(n,t,e,i,s,r,2)):o===2&&mg(n,t,e,i,s,r):fa(ir(n),t,e,i,s,r,1);break}}}function dg(n){let t=n.prev,e=n,i=n.next;if(Be(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,h=i.y,g=Math.min(s,r,o),u=Math.min(a,l,h),d=Math.max(s,r,o),c=Math.max(a,l,h),f=i.next;for(;f!==t;){if(f.x>=g&&f.x<=d&&f.y>=u&&f.y<=c&&qo(s,a,r,l,o,h,f.x,f.y)&&Be(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function fg(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Be(s,r,o)>=0)return!1;let a=s.x,l=r.x,h=o.x,g=s.y,u=r.y,d=o.y,c=Math.min(a,l,h),f=Math.min(g,u,d),x=Math.max(a,l,h),m=Math.max(g,u,d),p=Lu(c,f,t,e,i),v=Lu(x,m,t,e,i),y=n.prevZ,_=n.nextZ;for(;y&&y.z>=p&&_&&_.z<=v;){if(y.x>=c&&y.x<=x&&y.y>=f&&y.y<=m&&y!==s&&y!==o&&qo(a,g,l,u,h,d,y.x,y.y)&&Be(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=c&&_.x<=x&&_.y>=f&&_.y<=m&&_!==s&&_!==o&&qo(a,g,l,u,h,d,_.x,_.y)&&Be(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=c&&y.x<=x&&y.y>=f&&y.y<=m&&y!==s&&y!==o&&qo(a,g,l,u,h,d,y.x,y.y)&&Be(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=c&&_.x<=x&&_.y>=f&&_.y<=m&&_!==s&&_!==o&&qo(a,g,l,u,h,d,_.x,_.y)&&Be(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function pg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Kr(i,s)&&Cf(i,e,e.next,s)&&pa(i,s)&&pa(s,i)&&(t.push(i.i,e.i,s.i),ma(e),ma(e.next),e=n=s),e=e.next}while(e!==n);return ir(e)}function mg(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&wg(o,a)){let l=Pf(o,a);o=ir(o,o.next),l=ir(l,l.next),fa(o,t,e,i,s,r,0),fa(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function gg(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,h=Af(n,a,l,i,!1);h===h.next&&(h.steiner=!0),s.push(Sg(h))}s.sort(xg);for(let r=0;r<s.length;r++)e=vg(s[r],e);return e}function xg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function vg(n,t){let e=_g(n,t);if(!e)return t;let i=Pf(e,n);return ir(i,i.next),ir(e,e.next)}function _g(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Kr(n,e))return e;do{if(Kr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,h=o.y,g=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Rf(s<h?i:r,s,l,h,s<h?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);pa(e,n)&&(u<g||u===g&&(e.x>o.x||e.x===o.x&&yg(o,e)))&&(o=e,g=u)}e=e.next}while(e!==a);return o}function yg(n,t){return Be(n.prev,n,t.prev)<0&&Be(t.next,n,n.next)<0}function bg(n,t,e,i){let s=n;do s.z===0&&(s.z=Lu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Mg(s)}function Mg(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let h=0;h<e&&(a++,o=o.nextZ,!!o);h++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Lu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Sg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Rf(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function qo(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Rf(n,t,e,i,s,r,o,a)}function wg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Eg(n,t)&&(pa(n,t)&&pa(t,n)&&Tg(n,t)&&(Be(n.prev,n,t.prev)||Be(n,t.prev,t))||Kr(n,t)&&Be(n.prev,n,n.next)>0&&Be(t.prev,t,t.next)>0)}function Be(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Kr(n,t){return n.x===t.x&&n.y===t.y}function Cf(n,t,e,i){let s=zl(Be(n,t,e)),r=zl(Be(n,t,i)),o=zl(Be(e,i,n)),a=zl(Be(e,i,t));return!!(s!==r&&o!==a||s===0&&kl(n,e,t)||r===0&&kl(n,i,t)||o===0&&kl(e,n,i)||a===0&&kl(e,t,i))}function kl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function zl(n){return n>0?1:n<0?-1:0}function Eg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Cf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function pa(n,t){return Be(n.prev,n,n.next)<0?Be(n,t,n.next)>=0&&Be(n,n.prev,t)>=0:Be(n,t,n.prev)<0||Be(n,n.next,t)<0}function Tg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Pf(n,t){let e=Du(n.i,n.x,n.y),i=Du(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function kd(n,t,e,i){let s=Du(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ma(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Du(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ag(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Nu=class{static triangulate(t,e,i=2){return ug(t,e,i)}},js=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];zd(t),Hd(i,t);let o=t.length;e.forEach(zd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Hd(i,e[l]);let a=Nu.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function zd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Hd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var sr=class n extends he{constructor(t=new As([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let h=t[a];o(h)}this.setAttribute("position",new qt(s,3)),this.setAttribute("uv",new qt(r,2)),this.computeVertexNormals();function o(a){let l=[],h=e.curveSegments!==void 0?e.curveSegments:12,g=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,c=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:c-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Rg,y,_=!1,b,S,E,M;if(p){y=p.getSpacedPoints(g),_=!0,d=!1;let Q=p.isCatmullRomCurve3?p.closed:!1;b=p.computeFrenetFrames(g,Q),S=new O,E=new O,M=new O}d||(m=0,c=0,f=0,x=0);let w=a.extractPoints(h),R=w.shape,P=w.holes;if(!js.isClockWise(R)){R=R.reverse();for(let Q=0,dt=P.length;Q<dt;Q++){let pt=P[Q];js.isClockWise(pt)&&(P[Q]=pt.reverse())}}function D(Q){let pt=10000000000000001e-36,U=Q[0];for(let Y=1;Y<=Q.length;Y++){let rt=Y%Q.length,ct=Q[rt],vt=ct.x-U.x,Pt=ct.y-U.y,F=vt*vt+Pt*Pt,Kt=Math.max(Math.abs(ct.x),Math.abs(ct.y),Math.abs(U.x),Math.abs(U.y)),Gt=pt*Kt*Kt;if(F<=Gt){Q.splice(rt,1),Y--;continue}U=ct}}D(R),P.forEach(D);let N=P.length,B=R;for(let Q=0;Q<N;Q++){let dt=P[Q];R=R.concat(dt)}function X(Q,dt,pt){return dt||ne("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(dt,pt)}let W=R.length;function st(Q,dt,pt){let U,Y,rt,ct=Q.x-dt.x,vt=Q.y-dt.y,Pt=pt.x-Q.x,F=pt.y-Q.y,Kt=ct*ct+vt*vt,Gt=ct*F-vt*Pt;if(Math.abs(Gt)>Number.EPSILON){let L=Math.sqrt(Kt),T=Math.sqrt(Pt*Pt+F*F),G=dt.x-vt/L,q=dt.y+ct/L,nt=pt.x-F/T,_t=pt.y+Pt/T,Mt=((nt-G)*F-(_t-q)*Pt)/(ct*F-vt*Pt);U=G+ct*Mt-Q.x,Y=q+vt*Mt-Q.y;let lt=U*U+Y*Y;if(lt<=2)return new mt(U,Y);rt=Math.sqrt(lt/2)}else{let L=!1;ct>Number.EPSILON?Pt>Number.EPSILON&&(L=!0):ct<-Number.EPSILON?Pt<-Number.EPSILON&&(L=!0):Math.sign(vt)===Math.sign(F)&&(L=!0),L?(U=-vt,Y=ct,rt=Math.sqrt(Kt)):(U=ct,Y=vt,rt=Math.sqrt(Kt/2))}return new mt(U/rt,Y/rt)}let V=[];for(let Q=0,dt=B.length,pt=dt-1,U=Q+1;Q<dt;Q++,pt++,U++)pt===dt&&(pt=0),U===dt&&(U=0),V[Q]=st(B[Q],B[pt],B[U]);let $=[],j,at=V.concat();for(let Q=0,dt=N;Q<dt;Q++){let pt=P[Q];j=[];for(let U=0,Y=pt.length,rt=Y-1,ct=U+1;U<Y;U++,rt++,ct++)rt===Y&&(rt=0),ct===Y&&(ct=0),j[U]=st(pt[U],pt[rt],pt[ct]);$.push(j),at=at.concat(j)}let bt;if(m===0)bt=js.triangulateShape(B,P);else{let Q=[],dt=[];for(let pt=0;pt<m;pt++){let U=pt/m,Y=c*Math.cos(U*Math.PI/2),rt=f*Math.sin(U*Math.PI/2)+x;for(let ct=0,vt=B.length;ct<vt;ct++){let Pt=X(B[ct],V[ct],rt);et(Pt.x,Pt.y,-Y),U===0&&Q.push(Pt)}for(let ct=0,vt=N;ct<vt;ct++){let Pt=P[ct];j=$[ct];let F=[];for(let Kt=0,Gt=Pt.length;Kt<Gt;Kt++){let L=X(Pt[Kt],j[Kt],rt);et(L.x,L.y,-Y),U===0&&F.push(L)}U===0&&dt.push(F)}}bt=js.triangulateShape(Q,dt)}let ft=bt.length,Bt=f+x;for(let Q=0;Q<W;Q++){let dt=d?X(R[Q],at[Q],Bt):R[Q];_?(E.copy(b.normals[0]).multiplyScalar(dt.x),S.copy(b.binormals[0]).multiplyScalar(dt.y),M.copy(y[0]).add(E).add(S),et(M.x,M.y,M.z)):et(dt.x,dt.y,0)}for(let Q=1;Q<=g;Q++)for(let dt=0;dt<W;dt++){let pt=d?X(R[dt],at[dt],Bt):R[dt];_?(E.copy(b.normals[Q]).multiplyScalar(pt.x),S.copy(b.binormals[Q]).multiplyScalar(pt.y),M.copy(y[Q]).add(E).add(S),et(M.x,M.y,M.z)):et(pt.x,pt.y,u/g*Q)}for(let Q=m-1;Q>=0;Q--){let dt=Q/m,pt=c*Math.cos(dt*Math.PI/2),U=f*Math.sin(dt*Math.PI/2)+x;for(let Y=0,rt=B.length;Y<rt;Y++){let ct=X(B[Y],V[Y],U);et(ct.x,ct.y,u+pt)}for(let Y=0,rt=P.length;Y<rt;Y++){let ct=P[Y];j=$[Y];for(let vt=0,Pt=ct.length;vt<Pt;vt++){let F=X(ct[vt],j[vt],U);_?et(F.x,F.y+y[g-1].y,y[g-1].x+pt):et(F.x,F.y,u+pt)}}}Ut(),tt();function Ut(){let Q=s.length/3;if(d){let dt=0,pt=W*dt;for(let U=0;U<ft;U++){let Y=bt[U];ot(Y[2]+pt,Y[1]+pt,Y[0]+pt)}dt=g+m*2,pt=W*dt;for(let U=0;U<ft;U++){let Y=bt[U];ot(Y[0]+pt,Y[1]+pt,Y[2]+pt)}}else{for(let dt=0;dt<ft;dt++){let pt=bt[dt];ot(pt[2],pt[1],pt[0])}for(let dt=0;dt<ft;dt++){let pt=bt[dt];ot(pt[0]+W*g,pt[1]+W*g,pt[2]+W*g)}}i.addGroup(Q,s.length/3-Q,0)}function tt(){let Q=s.length/3,dt=0;k(B,dt),dt+=B.length;for(let pt=0,U=P.length;pt<U;pt++){let Y=P[pt];k(Y,dt),dt+=Y.length}i.addGroup(Q,s.length/3-Q,1)}function k(Q,dt){let pt=Q.length;for(;--pt>=0;){let U=pt,Y=pt-1;Y<0&&(Y=Q.length-1);for(let rt=0,ct=g+m*2;rt<ct;rt++){let vt=W*rt,Pt=W*(rt+1),F=dt+U+vt,Kt=dt+Y+vt,Gt=dt+Y+Pt,L=dt+U+Pt;xt(F,Kt,Gt,L)}}}function et(Q,dt,pt){l.push(Q),l.push(dt),l.push(pt)}function ot(Q,dt,pt){Ct(Q),Ct(dt),Ct(pt);let U=s.length/3,Y=v.generateTopUV(i,s,U-3,U-2,U-1);jt(Y[0]),jt(Y[1]),jt(Y[2])}function xt(Q,dt,pt,U){Ct(Q),Ct(dt),Ct(U),Ct(dt),Ct(pt),Ct(U);let Y=s.length/3,rt=v.generateSideWallUV(i,s,Y-6,Y-3,Y-2,Y-1);jt(rt[0]),jt(rt[1]),jt(rt[3]),jt(rt[1]),jt(rt[2]),jt(rt[3])}function Ct(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function jt(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Cg(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new pc[s.type]().fromJSON(s)),new n(i,t.options)}},Rg={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],h=t[s*3],g=t[s*3+1];return[new mt(r,o),new mt(a,l),new mt(h,g)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],h=t[i*3],g=t[i*3+1],u=t[i*3+2],d=t[s*3],c=t[s*3+1],f=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-g)<Math.abs(o-h)?[new mt(o,1-l),new mt(h,1-u),new mt(d,1-f),new mt(x,1-p)]:[new mt(a,1-l),new mt(g,1-u),new mt(c,1-f),new mt(m,1-p)]}};function Cg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var jr=class n extends hc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},ga=class n extends he{constructor(t=[new mt(0,-.5),new mt(.5,0),new mt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=de(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],h=[],g=1/e,u=new O,d=new mt,c=new O,f=new O,x=new O,m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,c.x=p*1,c.y=-m,c.z=p*0,x.copy(c),c.normalize(),l.push(c.x,c.y,c.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,c.x=p*1,c.y=-m,c.z=p*0,f.copy(c),c.x+=x.x,c.y+=x.y,c.z+=x.z,c.normalize(),l.push(c.x,c.y,c.z),x.copy(f)}for(let v=0;v<=e;v++){let y=i+v*g*s,_=Math.sin(y),b=Math.cos(y);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*_,u.y=t[S].y,u.z=t[S].x*b,o.push(u.x,u.y,u.z),d.x=v/e,d.y=S/(t.length-1),a.push(d.x,d.y);let E=l[3*S+0]*_,M=l[3*S+1],w=l[3*S+0]*b;h.push(E,M,w)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){let _=y+v*t.length,b=_,S=_+t.length,E=_+t.length+1,M=_+1;r.push(b,S,M),r.push(E,M,S)}this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("uv",new qt(a,2)),this.setAttribute("normal",new qt(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Wn=class n extends he{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),h=a+1,g=l+1,u=t/a,d=e/l,c=[],f=[],x=[],m=[];for(let p=0;p<g;p++){let v=p*d-o;for(let y=0;y<h;y++){let _=y*u-r;f.push(_,-v,0),x.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let y=v+h*p,_=v+h*(p+1),b=v+1+h*(p+1),S=v+1+h*p;c.push(y,_,S),c.push(_,b,S)}this.setIndex(c),this.setAttribute("position",new qt(f,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},xa=class n extends he{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],h=[],g=[],u=t,d=(e-t)/s,c=new O,f=new mt;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*o;c.x=u*Math.cos(p),c.y=u*Math.sin(p),l.push(c.x,c.y,c.z),h.push(0,0,1),f.x=(c.x/e+1)/2,f.y=(c.y/e+1)/2,g.push(f.x,f.y)}u+=d}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let v=p+m,y=v,_=v+i+1,b=v+i+2,S=v+1;a.push(y,_,S),a.push(_,b,S)}}this.setIndex(a),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var os=class n extends he{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),h=0,g=[],u=new O,d=new O,c=[],f=[],x=[],m=[];for(let p=0;p<=i;p++){let v=[],y=p/i,_=o+y*a,b=t*Math.cos(_),S=Math.sqrt(t*t-b*b),E=0;p===0&&o===0?E=.5/e:p===i&&l===Math.PI&&(E=-.5/e);for(let M=0;M<=e;M++){let w=M/e,R=s+w*r;u.x=-S*Math.cos(R),u.y=b,u.z=S*Math.sin(R),f.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(w+E,1-y),v.push(h++)}g.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){let y=g[p][v+1],_=g[p][v],b=g[p+1][v],S=g[p+1][v+1];(p!==0||o>0)&&c.push(y,_,S),(p!==i-1||l<Math.PI)&&c.push(_,b,S)}this.setIndex(c),this.setAttribute("position",new qt(f,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var va=class n extends he{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],h=[],g=[],u=[],d=new O,c=new O,f=new O;for(let x=0;x<=i;x++){let m=o+x/i*a;for(let p=0;p<=s;p++){let v=p/s*r;c.x=(t+e*Math.cos(m))*Math.cos(v),c.y=(t+e*Math.cos(m))*Math.sin(v),c.z=e*Math.sin(m),h.push(c.x,c.y,c.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),f.subVectors(c,d).normalize(),g.push(f.x,f.y,f.z),u.push(p/s),u.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=s;m++){let p=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,y=(s+1)*(x-1)+m,_=(s+1)*x+m;l.push(p,v,_),l.push(v,y,_)}this.setIndex(l),this.setAttribute("position",new qt(h,3)),this.setAttribute("normal",new qt(g,3)),this.setAttribute("uv",new qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var _a=class n extends he{constructor(t=new ua(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,l=new O,h=new mt,g=new O,u=[],d=[],c=[],f=[];x(),this.setIndex(f),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(d,3)),this.setAttribute("uv",new qt(c,2));function x(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),v(),p()}function m(y){g=t.getPointAt(y/e,g);let _=o.normals[y],b=o.binormals[y];for(let S=0;S<=s;S++){let E=S/s*Math.PI*2,M=Math.sin(E),w=-Math.cos(E);l.x=w*_.x+M*b.x,l.y=w*_.y+M*b.y,l.z=w*_.z+M*b.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=g.x+i*l.x,a.y=g.y+i*l.y,a.z=g.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){let b=(s+1)*(y-1)+(_-1),S=(s+1)*y+(_-1),E=(s+1)*y+_,M=(s+1)*(y-1)+_;f.push(b,S,M),f.push(S,E,M)}}function v(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)h.x=y/e,h.y=_/s,c.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new pc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ya=class extends Hn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new zt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function lr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Vd(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Vd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function bn(n){let t={};for(let e=0;e<n.length;e++){let i=lr(n[e]);for(let s in i)t[s]=i[s]}return t}function Vd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Pg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function n0(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var ei={clone:lr,merge:bn},Ig=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Se=class extends Hn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ig,this.fragmentShader=Lg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=Pg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new zt().setHex(s.value);break;case"v2":this.uniforms[i].value=new mt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ae().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ae().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Jt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Qr=class extends Se{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},to=class extends Hn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ho,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},eo=class extends to{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new mt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return de(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ba=class extends Hn{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ho,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},no=class extends Hn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ho,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=Lc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},io=class extends Hn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gc=class extends Hn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};var Ma=class extends tr{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Or(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Eu(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Rs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xc=class extends Rs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ru,endingEnd:Ru}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cu:r=t,a=2*e-i;break;case Pu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Cu:o=t,l=2*i-e;break;case Pu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let h=(i-e)*.5,g=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-i),this._offsetPrev=r*g,this._offsetNext=o*g}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,g=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,c=this._weightNext,f=(i-e)/(s-e),x=f*f,m=x*f,p=-d*m+2*d*x-d*f,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*f+1,y=(-1-c)*m+(1.5+c)*x+.5*f,_=c*m-c*x;for(let b=0;b!==a;++b)r[b]=p*o[g+b]+v*o[h+b]+y*o[l+b]+_*o[u+b];return r}},vc=class extends Rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,g=(i-e)/(s-e),u=1-g;for(let d=0;d!==a;++d)r[d]=o[h+d]*u+o[l+d]*g;return r}},_c=class extends Rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},yc=class extends Rs{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,g=this.inTangents,u=this.outTangents;if(!g||!u){let f=(i-e)/(s-e),x=1-f;for(let m=0;m!==a;++m)r[m]=o[h+m]*x+o[l+m]*f;return r}let d=a*2,c=t-1;for(let f=0;f!==a;++f){let x=o[h+f],m=o[l+f],p=c*d+f*2,v=u[p],y=u[p+1],_=t*d+f*2,b=g[_],S=g[_+1],E=Ng(i,e,v,b,s);r[f]=If(E,x,y,S,m)}return r}};function If(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Dg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Ng(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=If(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Dg(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Xn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Or(e,this.TimeBufferType),this.values=Or(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Or(t.times,Array),values:Or(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Eu(t.settings)&&(i.settings={inTangents:Or(t.settings.inTangents,Array),outTangents:Or(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new _c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new yc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Zo:e=this.InterpolantFactoryMethodDiscrete;break;case tc:e=this.InterpolantFactoryMethodLinear;break;case Gl:e=this.InterpolantFactoryMethodSmooth;break;case Au:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Qt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zo;case this.InterpolantFactoryMethodLinear:return tc;case this.InterpolantFactoryMethodSmooth:return Gl;case this.InterpolantFactoryMethodBezier:return Au}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Eu(this.settings)&&(Gd(this.settings.inTangents,t),Gd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ne("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ne("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Bm(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){ne("KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Gl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],g=t[a+1];if(h!==g&&(a!==1||h!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,c=u+i;for(let f=0;f!==i;++f){let x=e[u+f];if(x!==e[d+f]||x!==e[c+f]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let c=0;c!==i;++c)e[d+c]=e[u+c]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,h=0;h!==i;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Eu(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=tc;var Cs=class extends Xn{constructor(t,e,i){super(t,e,i)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Zo;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends Xn{constructor(t,e,i,s){super(t,e,i,s)}};bc.prototype.ValueTypeName="color";var Mc=class extends Xn{constructor(t,e,i,s){super(t,e,i,s)}};Mc.prototype.ValueTypeName="number";var Sc=class extends Rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),h=t*a;for(let g=h+a;h!==g;h+=4)un.slerpFlat(r,0,o,h-a,o,h,l);return r}},Sa=class extends Xn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Sc(this.times,this.values,this.getValueSize(),t)}};Sa.prototype.ValueTypeName="quaternion";Sa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends Xn{constructor(t,e,i){super(t,e,i)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Zo;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var wc=class extends Xn{constructor(t,e,i,s){super(t,e,i,s)}};wc.prototype.ValueTypeName="vector";var Ec=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(g){a++,r===!1&&s.onStart!==void 0&&s.onStart(g,o,a),r=!0},this.itemEnd=function(g){o++,s.onProgress!==void 0&&s.onProgress(g,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(g){s.onError!==void 0&&s.onError(g)},this.resolveURL=function(g){return g=g.normalize("NFC"),l?l(g):g},this.setURLModifier=function(g){return l=g,this},this.addHandler=function(g,u){return h.push(g,u),this},this.removeHandler=function(g){let u=h.indexOf(g);return u!==-1&&h.splice(u,2),this},this.getHandler=function(g){for(let u=0,d=h.length;u<d;u+=2){let c=h[u],f=h[u+1];if(c.global&&(c.lastIndex=0),c.test(g))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lf=new Ec,Tc=class{constructor(t){this.manager=t!==void 0?t:Lf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Tc.DEFAULT_MATERIAL_NAME="__DEFAULT";var so=class extends an{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},wa=class extends so{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Tu=new Jt,Wd=new O,Xd=new O,Ac=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $r,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Wd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wd),Xd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Tu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Tu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===Vr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,.5,.5,0,0,0,1),e.multiply(Tu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Hl=new O,Vl=new un,Pi=new O,Ea=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Hl,Vl,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hl,Vl,Pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Hl,Vl,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hl,Vl,Pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Es=new O,qd=new mt,$d=new mt,vn=class extends Ea{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ec*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ec*2*Math.atan(Math.tan(Xl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Es.x,Es.y).multiplyScalar(-t/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Es.x,Es.y).multiplyScalar(-t/Es.z)}getViewSize(t,e){return this.getViewBounds(t,qd,$d),e.subVectors($d,qd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/h,s*=o.width/l,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Is=class extends Ea{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=g*this.view.offsetY,l=a-g*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Uu=class extends Ac{constructor(){super(new Is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ro=class extends so{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Uu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Ta=class extends so{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Br=-90,kr=1,Rc=class extends an{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(Br,kr,t,e);s.layers=this.layers,this.add(s);let r=new vn(Br,kr,t,e);r.layers=this.layers,this.add(r);let o=new vn(Br,kr,t,e);o.layers=this.layers,this.add(o);let a=new vn(Br,kr,t,e);a.layers=this.layers,this.add(a);let l=new vn(Br,kr,t,e);l.layers=this.layers,this.add(l);let h=new vn(Br,kr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,g]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),c=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,g),t.setRenderTarget(u,d,c),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Cc=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},Aa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Ug.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ug(){this._document.hidden===!1&&this.reset()}var i0="\\[\\]\\.:\\/",Fg=new RegExp("["+i0+"]","g"),s0="[^"+i0+"]",Og="[^"+i0.replace("\\.","")+"]",Bg=/((?:WC+[\/:])*)/.source.replace("WC",s0),kg=/(WCOD+)?/.source.replace("WCOD",Og),zg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",s0),Hg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",s0),Vg=new RegExp("^"+Bg+kg+zg+Hg+"$"),Gg=["material","materials","bones","map"],Fu=class{constructor(t,e,i){let s=i||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ne=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Fg,"")}static parseTrackName(t){let e=Vg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Gg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let g=0;g<t.length;g++)if(t[g].name===h){h=g;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=Fu;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eb=new Float32Array(1);var Ou=class n{static{n.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function r0(n,t,e,i){let s=Wg(i);switch(e){case Zu:return n*t;case Ku:return n*t/s.components*s.byteLength;case kc:return n*t/s.components*s.byteLength;case Us:return n*t*2/s.components*s.byteLength;case zc:return n*t*2/s.components*s.byteLength;case Ju:return n*t*3/s.components*s.byteLength;case yn:return n*t*4/s.components*s.byteLength;case Hc:return n*t*4/s.components*s.byteLength;case ka:case za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ha:case Va:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Gc:case Xc:return Math.max(n,16)*Math.max(t,8)/4;case Vc:case Wc:return Math.max(n,8)*Math.max(t,8)/2;case qc:case $c:case Zc:case Jc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Yc:case Ga:case Kc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case jc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case th:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case eh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case nh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ih:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case sh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case rh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case oh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ah:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case lh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ch:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case hh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case uh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case dh:case fh:case ph:return Math.ceil(n/4)*Math.ceil(t/4)*16;case mh:case gh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Wa:case xh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wg(n){switch(n){case _n:case Xu:return{byteLength:1,components:1};case co:case qu:case ln:return{byteLength:2,components:1};case Oc:case Bc:return{byteLength:2,components:4};case vi:case Fc:case _i:return{byteLength:4,components:1};case $u:case Yu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function tp(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function qg(n){let t=new WeakMap;function e(a,l){let h=a.array,g=a.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,h,g),a.onUploadCallback();let c;if(h instanceof Float32Array)c=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)c=n.HALF_FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?c=n.HALF_FLOAT:c=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)c=n.SHORT;else if(h instanceof Uint32Array)c=n.UNSIGNED_INT;else if(h instanceof Int32Array)c=n.INT;else if(h instanceof Int8Array)c=n.BYTE;else if(h instanceof Uint8Array)c=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)c=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:c,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,h){let g=l.array,u=l.updateRanges;if(n.bindBuffer(h,a),u.length===0)n.bufferSubData(h,0,g);else{u.sort((c,f)=>c.start-f.start);let d=0;for(let c=1;c<u.length;c++){let f=u[d],x=u[c];x.start<=f.start+f.count+1?f.count=Math.max(f.count,x.start+x.count-f.start):(++d,u[d]=x)}u.length=d+1;for(let c=0,f=u.length;c<f;c++){let x=u[c];n.bufferSubData(h,x.start*g.BYTES_PER_ELEMENT,g,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let g=t.get(a);(!g||g.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}var $g=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yg=`#ifdef USE_ALPHAHASH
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
#endif`,Zg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qg=`#ifdef USE_AOMAP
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
#endif`,t1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e1=`#ifdef USE_BATCHING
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
#endif`,n1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,i1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,s1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,r1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,o1=`#ifdef USE_IRIDESCENCE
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
#endif`,a1=`#ifdef USE_BUMPMAP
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
#endif`,l1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,c1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,h1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,f1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,p1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,m1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,g1=`#define PI 3.141592653589793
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
} // validated`,x1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,v1=`vec3 transformedNormal = objectNormal;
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
#endif`,_1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,S1="gl_FragColor = linearToOutputTexel( gl_FragColor );",w1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,E1=`#ifdef USE_ENVMAP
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
#endif`,T1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,A1=`#ifdef USE_ENVMAP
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
#endif`,R1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,C1=`#ifdef USE_ENVMAP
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
#endif`,P1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,L1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,D1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N1=`#ifdef USE_GRADIENTMAP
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
}`,U1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,F1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B1=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,k1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,z1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,G1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,W1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,X1=`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,q1=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Y1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Z1=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,J1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ex=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ix=`#if defined( USE_POINTS_UV )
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
#endif`,sx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ox=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ax=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cx=`#ifdef USE_MORPHTARGETS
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
#endif`,hx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ux=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gx=`#ifdef USE_NORMALMAP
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
#endif`,xx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_x=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ex=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ax=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ix=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lx=`float getShadowMask() {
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
}`,Dx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nx=`#ifdef USE_SKINNING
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
#endif`,Ux=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fx=`#ifdef USE_SKINNING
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
#endif`,Ox=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hx=`#ifdef USE_TRANSMISSION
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
#endif`,Vx=`#ifdef USE_TRANSMISSION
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
#endif`,Gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$x=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yx=`uniform sampler2D t2D;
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`#include <common>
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
}`,tv=`#if DEPTH_PACKING == 3200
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
}`,ev=`#define DISTANCE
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
}`,nv=`#define DISTANCE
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
}`,iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rv=`uniform float scale;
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
}`,ov=`uniform vec3 diffuse;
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
}`,av=`#include <common>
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
}`,lv=`uniform vec3 diffuse;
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
}`,cv=`#define LAMBERT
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
}`,hv=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,uv=`#define MATCAP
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
}`,dv=`#define MATCAP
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
}`,fv=`#define NORMAL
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
}`,pv=`#define NORMAL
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
}`,mv=`#define PHONG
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
}`,gv=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,xv=`#define STANDARD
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
}`,vv=`#define STANDARD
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
}`,_v=`#define TOON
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
}`,yv=`#define TOON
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
}`,bv=`uniform float size;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,Sv=`#include <common>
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
}`,wv=`uniform vec3 color;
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
}`,Ev=`uniform float rotation;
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
}`,Tv=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:$g,alphahash_pars_fragment:Yg,alphamap_fragment:Zg,alphamap_pars_fragment:Jg,alphatest_fragment:Kg,alphatest_pars_fragment:jg,aomap_fragment:Qg,aomap_pars_fragment:t1,batching_pars_vertex:e1,batching_vertex:n1,begin_vertex:i1,beginnormal_vertex:s1,bsdfs:r1,iridescence_fragment:o1,bumpmap_pars_fragment:a1,clipping_planes_fragment:l1,clipping_planes_pars_fragment:c1,clipping_planes_pars_vertex:h1,clipping_planes_vertex:u1,color_fragment:d1,color_pars_fragment:f1,color_pars_vertex:p1,color_vertex:m1,common:g1,cube_uv_reflection_fragment:x1,defaultnormal_vertex:v1,displacementmap_pars_vertex:_1,displacementmap_vertex:y1,emissivemap_fragment:b1,emissivemap_pars_fragment:M1,colorspace_fragment:S1,colorspace_pars_fragment:w1,envmap_fragment:E1,envmap_common_pars_fragment:T1,envmap_pars_fragment:A1,envmap_pars_vertex:R1,envmap_physical_pars_fragment:k1,envmap_vertex:C1,fog_vertex:P1,fog_pars_vertex:I1,fog_fragment:L1,fog_pars_fragment:D1,gradientmap_pars_fragment:N1,lightmap_pars_fragment:U1,lights_lambert_fragment:F1,lights_lambert_pars_fragment:O1,lights_pars_begin:B1,lights_toon_fragment:z1,lights_toon_pars_fragment:H1,lights_phong_fragment:V1,lights_phong_pars_fragment:G1,lights_physical_fragment:W1,lights_physical_pars_fragment:X1,lights_fragment_begin:q1,lights_fragment_maps:$1,lights_fragment_end:Y1,lightprobes_pars_fragment:Z1,logdepthbuf_fragment:J1,logdepthbuf_pars_fragment:K1,logdepthbuf_pars_vertex:j1,logdepthbuf_vertex:Q1,map_fragment:tx,map_pars_fragment:ex,map_particle_fragment:nx,map_particle_pars_fragment:ix,metalnessmap_fragment:sx,metalnessmap_pars_fragment:rx,morphinstance_vertex:ox,morphcolor_vertex:ax,morphnormal_vertex:lx,morphtarget_pars_vertex:cx,morphtarget_vertex:hx,normal_fragment_begin:ux,normal_fragment_maps:dx,normal_pars_fragment:fx,normal_pars_vertex:px,normal_vertex:mx,normalmap_pars_fragment:gx,clearcoat_normal_fragment_begin:xx,clearcoat_normal_fragment_maps:vx,clearcoat_pars_fragment:_x,iridescence_pars_fragment:yx,opaque_fragment:bx,packing:Mx,premultiplied_alpha_fragment:Sx,project_vertex:wx,dithering_fragment:Ex,dithering_pars_fragment:Tx,roughnessmap_fragment:Ax,roughnessmap_pars_fragment:Rx,shadowmap_pars_fragment:Cx,shadowmap_pars_vertex:Px,shadowmap_vertex:Ix,shadowmask_pars_fragment:Lx,skinbase_vertex:Dx,skinning_pars_vertex:Nx,skinning_vertex:Ux,skinnormal_vertex:Fx,specularmap_fragment:Ox,specularmap_pars_fragment:Bx,tonemapping_fragment:kx,tonemapping_pars_fragment:zx,transmission_fragment:Hx,transmission_pars_fragment:Vx,uv_pars_fragment:Gx,uv_pars_vertex:Wx,uv_vertex:Xx,worldpos_vertex:qx,background_vert:$x,background_frag:Yx,backgroundCube_vert:Zx,backgroundCube_frag:Jx,cube_vert:Kx,cube_frag:jx,depth_vert:Qx,depth_frag:tv,distance_vert:ev,distance_frag:nv,equirect_vert:iv,equirect_frag:sv,linedashed_vert:rv,linedashed_frag:ov,meshbasic_vert:av,meshbasic_frag:lv,meshlambert_vert:cv,meshlambert_frag:hv,meshmatcap_vert:uv,meshmatcap_frag:dv,meshnormal_vert:fv,meshnormal_frag:pv,meshphong_vert:mv,meshphong_frag:gv,meshphysical_vert:xv,meshphysical_frag:vv,meshtoon_vert:_v,meshtoon_frag:yv,points_vert:bv,points_frag:Mv,shadow_vert:Sv,shadow_frag:wv,sprite_vert:Ev,sprite_frag:Tv},It={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new O},probesMax:{value:new O},probesResolution:{value:new O}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},ki={basic:{uniforms:bn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:bn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:bn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:bn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:bn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new zt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:bn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:bn([It.points,It.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:bn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:bn([It.common,It.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:bn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:bn([It.sprite,It.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:bn([It.common,It.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:bn([It.lights,It.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};ki.physical={uniforms:bn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var yh={r:0,b:0,g:0},Av=new Jt,ep=new ae;ep.set(-1,0,0,0,1,0,0,0,1);function Rv(n,t,e,i,s,r){let o=new zt(0),a=s===!0?0:1,l,h,g=null,u=0,d=null;function c(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){let _=v.backgroundBlurriness>0;y=t.get(y,_)}return y}function f(v){let y=!1,_=c(v);_===null?m(o,a):_&&_.isColor&&(m(_,1),y=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,y){let _=c(y);_&&(_.isCubeTexture||_.mapping===Oa)?(h===void 0&&(h=new Me(new Ke(1,1,1),new Se({name:"BackgroundCubeMaterial",uniforms:lr(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Av.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(ep),h.material.toneMapped=pe.getTransfer(_.colorSpace)!==Ee,(g!==_||u!==_.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,g=_,u=_.version,d=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Me(new Wn(2,2),new Se({name:"BackgroundMaterial",uniforms:lr(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=pe.getTransfer(_.colorSpace)!==Ee,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(g!==_||u!==_.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,g=_,u=_.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,y){v.getRGB(yh,n0(n)),e.buffers.color.setClear(yh.r,yh.g,yh.b,y,r)}function p(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),a=y,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:f,addToRenderList:x,dispose:p}}function Cv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(P,C,D,N,B){let X=!1,W=u(P,N,D,C);r!==W&&(r=W,h(r.object)),X=c(P,N,D,B),X&&f(P,N,D,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,_(P,C,D,N),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return n.createVertexArray()}function h(P){return n.bindVertexArray(P)}function g(P){return n.deleteVertexArray(P)}function u(P,C,D,N){let B=N.wireframe===!0,X=i[C.id];X===void 0&&(X={},i[C.id]=X);let W=P.isInstancedMesh===!0?P.id:0,st=X[W];st===void 0&&(st={},X[W]=st);let V=st[D.id];V===void 0&&(V={},st[D.id]=V);let $=V[B];return $===void 0&&($=d(l()),V[B]=$),$}function d(P){let C=[],D=[],N=[];for(let B=0;B<e;B++)C[B]=0,D[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:N,object:P,attributes:{},index:null}}function c(P,C,D,N){let B=r.attributes,X=C.attributes,W=0,st=D.getAttributes();for(let V in st)if(st[V].location>=0){let j=B[V],at=X[V];if(at===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(at=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(at=P.instanceColor)),j===void 0||j.attribute!==at||at&&j.data!==at.data)return!0;W++}return r.attributesNum!==W||r.index!==N}function f(P,C,D,N){let B={},X=C.attributes,W=0,st=D.getAttributes();for(let V in st)if(st[V].location>=0){let j=X[V];j===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(j=P.instanceColor));let at={};at.attribute=j,j&&j.data&&(at.data=j.data),B[V]=at,W++}r.attributes=B,r.attributesNum=W,r.index=N}function x(){let P=r.newAttributes;for(let C=0,D=P.length;C<D;C++)P[C]=0}function m(P){p(P,0)}function p(P,C){let D=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;D[P]=1,N[P]===0&&(n.enableVertexAttribArray(P),N[P]=1),B[P]!==C&&(n.vertexAttribDivisor(P,C),B[P]=C)}function v(){let P=r.newAttributes,C=r.enabledAttributes;for(let D=0,N=C.length;D<N;D++)C[D]!==P[D]&&(n.disableVertexAttribArray(D),C[D]=0)}function y(P,C,D,N,B,X,W){W===!0?n.vertexAttribIPointer(P,C,D,B,X):n.vertexAttribPointer(P,C,D,N,B,X)}function _(P,C,D,N){x();let B=N.attributes,X=D.getAttributes(),W=C.defaultAttributeValues;for(let st in X){let V=X[st];if(V.location>=0){let $=B[st];if($===void 0&&(st==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),st==="instanceColor"&&P.instanceColor&&($=P.instanceColor)),$!==void 0){let j=$.normalized,at=$.itemSize,bt=t.get($);if(bt===void 0)continue;let ft=bt.buffer,Bt=bt.type,Ut=bt.bytesPerElement,tt=Bt===n.INT||Bt===n.UNSIGNED_INT||$.gpuType===Fc;if($.isInterleavedBufferAttribute){let k=$.data,et=k.stride,ot=$.offset;if(k.isInstancedInterleavedBuffer){for(let xt=0;xt<V.locationSize;xt++)p(V.location+xt,k.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let xt=0;xt<V.locationSize;xt++)m(V.location+xt);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let xt=0;xt<V.locationSize;xt++)y(V.location+xt,at/V.locationSize,Bt,j,et*Ut,(ot+at/V.locationSize*xt)*Ut,tt)}else{if($.isInstancedBufferAttribute){for(let k=0;k<V.locationSize;k++)p(V.location+k,$.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let k=0;k<V.locationSize;k++)m(V.location+k);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let k=0;k<V.locationSize;k++)y(V.location+k,at/V.locationSize,Bt,j,at*Ut,at/V.locationSize*k*Ut,tt)}}else if(W!==void 0){let j=W[st];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(V.location,j);break;case 3:n.vertexAttrib3fv(V.location,j);break;case 4:n.vertexAttrib4fv(V.location,j);break;default:n.vertexAttrib1fv(V.location,j)}}}}v()}function b(){w();for(let P in i){let C=i[P];for(let D in C){let N=C[D];for(let B in N){let X=N[B];for(let W in X)g(X[W].object),delete X[W];delete N[B]}}delete i[P]}}function S(P){if(i[P.id]===void 0)return;let C=i[P.id];for(let D in C){let N=C[D];for(let B in N){let X=N[B];for(let W in X)g(X[W].object),delete X[W];delete N[B]}}delete i[P.id]}function E(P){for(let C in i){let D=i[C];for(let N in D){let B=D[N];if(B[P.id]===void 0)continue;let X=B[P.id];for(let W in X)g(X[W].object),delete X[W];delete B[P.id]}}}function M(P){for(let C in i){let D=i[C],N=P.isInstancedMesh===!0?P.id:0,B=D[N];if(B!==void 0){for(let X in B){let W=B[X];for(let st in W)g(W[st].object),delete W[st];delete B[X]}delete D[N],Object.keys(D).length===0&&delete i[C]}}}function w(){R(),o=!0,r!==s&&(r=s,h(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Pv(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,g){g!==0&&(n.drawArraysInstanced(i,l,h,g),e.update(h,i,g))}function a(l,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,g);let d=0;for(let c=0;c<g;c++)d+=h[c];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Iv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==yn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let M=E===ln&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==_n&&E!==_i&&!M&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",g=l(h);g!==h&&(Qt("WebGLRenderer:",h,"not supported, using",g,"instead."),h=g);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&d===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let c=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:c,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,maxSamples:b,samples:S}}function Lv(n){let t=this,e=null,i=0,s=!1,r=!1,o=new pi,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let c=u.length!==0||d||i!==0||s;return s=d,i=u.length,c},this.beginShadows=function(){r=!0,g(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=g(u,d,0)},this.setState=function(u,d,c){let f=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||f===null||f.length===0||r&&!m)r?g(null):h();else{let v=r?0:i,y=v*4,_=p.clippingState||null;l.value=_,_=g(f,d,y,c);for(let b=0;b!==y;++b)_[b]=e[b];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function g(u,d,c,f){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,f!==!0||m===null){let p=c+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=c;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var po=4,Dv=6,Nv=20,Uv=256,Xa=new Is,Df=new zt,o0=null,a0=0,l0=0,c0=!1,Fv=new O,cr=new O,go=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Fv}=r;o0=this._renderer.getRenderTarget(),a0=this._renderer.getActiveCubeFace(),l0=this._renderer.getActiveMipmapLevel(),c0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ff(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(o0,a0,l0),this._renderer.xr.enabled=c0,t.scissorTest=!1,fo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ds||t.mapping===ar?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),o0=this._renderer.getRenderTarget(),a0=this._renderer.getActiveCubeFace(),l0=this._renderer.getActiveMipmapLevel(),c0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Je,minFilter:Je,generateMipmaps:!1,type:ln,format:yn,colorSpace:Jo,depthBuffer:!1},s=Nf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nf(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Ov(r)),this._blurMaterial=kv(r,t,e),this._ggxMaterial=Bv(r,t,e)}return s}_compileMaterial(t){let e=new Me(new he,t);this._renderer.compile(e,Xa)}_sceneToCubeUV(t,e,i,s,r){let l=new vn(90,1,e,i),h=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,c=u.toneMapping;u.getClearColor(Df),u.toneMapping=xi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Me(new Ke,new Qn({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,m=x.material,p=!1,v=t.background;v?v.isColor&&(m.color.copy(v),t.background=null,p=!0):(m.color.copy(Df),p=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,h[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+g[y],r.y,r.z)):_===1?(l.up.set(0,0,h[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+g[y],r.z)):(l.up.set(0,h[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+g[y]));let b=this._cubeSize;fo(s,_*b,y>2?b:0,b,b),u.setRenderTarget(s),p&&u.render(x,l),u.render(t,l)}u.toneMapping=c,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ds||t.mapping===ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ff()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;fo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Xa)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,h=i/(this._lodMeshes.length-1),g=e/(this._lodMeshes.length-1),u=Math.sqrt(h*h-g*g),d=h*1.25,c=u*d,{_lodMax:f}=this,x=this._sizeLods[i],m=3*x*(i>f-po?i-f+po:0),p=4*(this._cubeSize-x);l.envMap.value=t.texture,l.roughness.value=c,l.mipInt.value=f-e,fo(r,m,p,3*x,2*x),s.setRenderTarget(r),s.render(a,Xa),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=f-i,fo(t,m,p,3*x,2*x),s.setRenderTarget(t),s.render(a,Xa)}_blur(t,e,i,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,i,o),this._blurPass(r,t,i,i,o)}_blurPass(t,e,i,s,r){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;let h=a.uniforms;h.envMap.value=t.texture,h.sigma.value=r,h.mipInt.value=this._lodMax-i;let g=this._sizeLods[s],u=3*g*(s>this._lodMax-po?s-this._lodMax+po:0),d=4*(this._cubeSize-g);fo(e,u,d,3*g,2*g),o.setRenderTarget(e),o.render(l,Xa)}};function Ov(n){let t=[],e=[],i=n,s=n-po+1+Dv;for(let r=0;r<s;r++){let o=Math.pow(2,i);t.push(o);let a=1/(o-2),l=-a,h=1+a,g=[l,l,h,l,h,h,l,l,h,h,l,h],u=6,d=6,c=3,f=new Float32Array(c*d*u),x=new Float32Array(c*d*u);for(let p=0;p<u;p++){let v=p%3*2/3-1,y=p>2?0:-1,_=[v,y,0,v+2/3,y,0,v+2/3,y+1,0,v,y,0,v+2/3,y+1,0,v,y+1,0];f.set(_,c*d*p);for(let b=0;b<d;b++){let S=g[b*2]*2-1,E=g[b*2+1]*2-1;p===0?cr.set(1,E,S):p===1?cr.set(-S,1,-E):p===2?cr.set(-S,E,1):p===3?cr.set(-1,E,-S):p===4?cr.set(-S,-1,E):cr.set(S,E,-1),cr.toArray(x,(p*d+b)*c)}}let m=new he;m.setAttribute("position",new on(f,c)),m.setAttribute("outputDirection",new on(x,c)),e.push(new Me(m,null)),i>po&&i--}return{lodMeshes:e,sizeLods:t}}function Nf(n,t,e){let i=new Ve(n,t,e);return i.texture.mapping=Oa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Bv(n,t,e){return new Se({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Uv,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:wh(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Ge,depthTest:!1,depthWrite:!1})}function kv(n,t,e){return new Se({name:"SphericalGaussianBlur",defines:{SAMPLES:Nv,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:wh(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Ge,depthTest:!1,depthWrite:!1})}function Uf(){return new Se({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wh(),fragmentShader:`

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
		`,blending:Ge,depthTest:!1,depthWrite:!1})}function Ff(){return new Se({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ge,depthTest:!1,depthWrite:!1})}function wh(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Mh=class extends Ve{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new sa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ke(5,5,5),r=new Se({name:"CubemapFromEquirect",uniforms:lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:je,blending:Ge});r.uniforms.tEquirect.value=e;let o=new Me(s,r),a=e.minFilter;return e.minFilter===Fi&&(e.minFilter=Je),new Rc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}};function zv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,c=!1){return d==null?null:c?o(d):r(d)}function r(d){if(d&&d.isTexture){let c=d.mapping;if(c===Dc||c===Nc)if(t.has(d)){let f=t.get(d).texture;return a(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let x=new Mh(f.height);return x.fromEquirectangularTexture(n,d),t.set(d,x),d.addEventListener("dispose",h),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){let c=d.mapping,f=c===Dc||c===Nc,x=c===Ds||c===ar;if(f||x){let m=e.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new go(n)),m=f?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return f&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new go(n)),m=f?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",g),m.texture):null}}}return d}function a(d,c){return c===Dc?d.mapping=Ds:c===Nc&&(d.mapping=ar),d}function l(d){let c=0,f=6;for(let x=0;x<f;x++)d[x]!==void 0&&c++;return c===f}function h(d){let c=d.target;c.removeEventListener("dispose",h);let f=t.get(c);f!==void 0&&(t.delete(c),f.dispose())}function g(d){let c=d.target;c.removeEventListener("dispose",g);let f=e.get(c);f!==void 0&&(e.delete(c),f.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Hv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Qs("WebGLRenderer: "+i+" extension not supported."),s}}}function Vv(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let f in d.attributes)t.remove(d.attributes[f]);d.removeEventListener("dispose",o),delete s[d.id];let c=r.get(d);c&&(t.remove(c),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let c in d)t.update(d[c],n.ARRAY_BUFFER)}function h(u){let d=[],c=u.index,f=u.attributes.position,x=0;if(f===void 0)return;if(c!==null){let v=c.array;x=c.version;for(let y=0,_=v.length;y<_;y+=3){let b=v[y+0],S=v[y+1],E=v[y+2];d.push(b,S,S,E,E,b)}}else{let v=f.array;x=f.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let b=y+0,S=y+1,E=y+2;d.push(b,S,S,E,E,b)}}let m=new(f.count>=65535?na:ea)(d,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function g(u){let d=r.get(u);if(d){let c=u.index;c!==null&&d.version<c.version&&h(u)}else h(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:g}}function Gv(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function h(u,d,c){c!==0&&(n.drawElementsInstanced(i,d,r,u*o,c),e.update(d,i,c))}function g(u,d,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,c);let x=0;for(let m=0;m<c;m++)x+=d[m];e.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=g}function Wv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:ne("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Xv(n,t,e){let i=new WeakMap,s=new Ae;function r(o,a,l){let h=o.morphTargetInfluences,g=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=g!==void 0?g.length:0,d=i.get(a);if(d===void 0||d.count!==u){let w=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let c=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;c===!0&&(y=1),f===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*b*4*u),E=new Qo(S,_,b,u);E.type=_i,E.needsUpdate=!0;let M=y*4;for(let R=0;R<u;R++){let P=m[R],C=p[R],D=v[R],N=_*b*4*R;for(let B=0;B<P.count;B++){let X=B*M;c===!0&&(s.fromBufferAttribute(P,B),S[N+X+0]=s.x,S[N+X+1]=s.y,S[N+X+2]=s.z,S[N+X+3]=0),f===!0&&(s.fromBufferAttribute(C,B),S[N+X+4]=s.x,S[N+X+5]=s.y,S[N+X+6]=s.z,S[N+X+7]=0),x===!0&&(s.fromBufferAttribute(D,B),S[N+X+8]=s.x,S[N+X+9]=s.y,S[N+X+10]=s.z,S[N+X+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new mt(_,b)},i.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let c=0;for(let x=0;x<h.length;x++)c+=h[x];let f=a.morphTargetsRelative?1:1-c;l.getUniforms().setValue(n,"morphTargetBaseInfluence",f),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function qv(n,t,e,i,s){let r=new WeakMap;function o(h){let g=s.render.frame,u=h.geometry,d=t.get(h,u);if(r.get(d)!==g&&(t.update(d),r.set(d,g)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==g&&(e.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,g))),h.isSkinnedMesh){let c=h.skeleton;r.get(c)!==g&&(c.update(),r.set(c,g))}return d}function a(){r=new WeakMap}function l(h){let g=h.target;g.removeEventListener("dispose",l),i.releaseStatesOfObject(g),e.remove(g.instanceMatrix),g.instanceColor!==null&&e.remove(g.instanceColor)}return{update:o,dispose:a}}var $v={[Ia]:"LINEAR_TONE_MAPPING",[La]:"REINHARD_TONE_MAPPING",[Da]:"CINEON_TONE_MAPPING",[Na]:"ACES_FILMIC_TONE_MAPPING",[Fa]:"AGX_TONE_MAPPING",[or]:"NEUTRAL_TONE_MAPPING",[Ua]:"CUSTOM_TONE_MAPPING"};function Yv(n,t,e,i,s,r){let o=new Ve(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,h=new he;h.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qt([0,2,0,0,2,0],2));let g=new Qr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Me(h,g),d=new Is(-1,1,1,-1,0,1),c=null,f=null,x=!1,m,p=null,v=[],y=!1;this.setSize=function(_,b){o.setSize(_,b),a!==null&&a.setSize(_,b),l!==null&&l.setSize(_,b);for(let S=0;S<v.length;S++){let E=v[S];E.setSize&&E.setSize(_,b)}},this.setEffects=function(_){v=_,y=v.length>0&&v[0].isRenderPass===!0;let b=o.width,S=o.height;v.length>0&&a===null&&(a=new Ve(b,S,{type:ln,depthBuffer:!1,stencilBuffer:!1}),l=new Ve(b,S,{type:ln,depthBuffer:!1,stencilBuffer:!1}));for(let E=0;E<v.length;E++){let M=v[E];M.setSize&&M.setSize(b,S)}},this.begin=function(_,b){if(x||_.toneMapping===xi&&v.length===0)return!1;if(p=b,b!==null){let S=b.width,E=b.height;(o.width!==S||o.height!==E)&&this.setSize(S,E)}return y===!1&&_.setRenderTarget(o),m=_.toneMapping,_.toneMapping=xi,!0},this.hasRenderPass=function(){return y},this.end=function(_,b){_.toneMapping=m,x=!0;let S=o,E=a;for(let M=0;M<v.length;M++){let w=v[M];w.enabled!==!1&&(w.render(_,E,S,b),w.needsSwap!==!1&&(S=E,E=E===a?l:a))}if(c!==_.outputColorSpace||f!==_.toneMapping){c=_.outputColorSpace,f=_.toneMapping,g.defines={},pe.getTransfer(c)===Ee&&(g.defines.SRGB_TRANSFER="");let M=$v[f];M&&(g.defines[M]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=S.texture,_.setRenderTarget(p),_.render(u,d),p=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),g.dispose()}}var np=new Pn,d0=new Ui(1,1),ip=new Qo,sp=new sc,rp=new sa,Of=[],Bf=[],kf=new Float32Array(16),zf=new Float32Array(9),Hf=new Float32Array(4);function xo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Of[s];if(r===void 0&&(r=new Float32Array(s),Of[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function tn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Eh(n,t){let e=Bf[t];e===void 0&&(e=new Int32Array(t),Bf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Zv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2fv(this.addr,t),tn(e,t)}}function Kv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;n.uniform3fv(this.addr,t),tn(e,t)}}function jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4fv(this.addr,t),tn(e,t)}}function Qv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;Hf.set(i),n.uniformMatrix2fv(this.addr,!1,Hf),tn(e,i)}}function t_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;zf.set(i),n.uniformMatrix3fv(this.addr,!1,zf),tn(e,i)}}function e_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;kf.set(i),n.uniformMatrix4fv(this.addr,!1,kf),tn(e,i)}}function n_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function i_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2iv(this.addr,t),tn(e,t)}}function s_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3iv(this.addr,t),tn(e,t)}}function r_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4iv(this.addr,t),tn(e,t)}}function o_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function a_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2uiv(this.addr,t),tn(e,t)}}function l_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3uiv(this.addr,t),tn(e,t)}}function c_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4uiv(this.addr,t),tn(e,t)}}function h_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(d0.compareFunction=e.isReversedDepthBuffer()?_h:vh,r=d0):r=np,e.setTexture2D(t||r,s)}function u_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||sp,s)}function d_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||rp,s)}function f_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ip,s)}function p_(n){switch(n){case 5126:return Zv;case 35664:return Jv;case 35665:return Kv;case 35666:return jv;case 35674:return Qv;case 35675:return t_;case 35676:return e_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return s_;case 35669:case 35673:return r_;case 5125:return o_;case 36294:return a_;case 36295:return l_;case 36296:return c_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return u_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return f_}}function m_(n,t){n.uniform1fv(this.addr,t)}function g_(n,t){let e=xo(t,this.size,2);n.uniform2fv(this.addr,e)}function x_(n,t){let e=xo(t,this.size,3);n.uniform3fv(this.addr,e)}function v_(n,t){let e=xo(t,this.size,4);n.uniform4fv(this.addr,e)}function __(n,t){let e=xo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function y_(n,t){let e=xo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function b_(n,t){let e=xo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function M_(n,t){n.uniform1iv(this.addr,t)}function S_(n,t){n.uniform2iv(this.addr,t)}function w_(n,t){n.uniform3iv(this.addr,t)}function E_(n,t){n.uniform4iv(this.addr,t)}function T_(n,t){n.uniform1uiv(this.addr,t)}function A_(n,t){n.uniform2uiv(this.addr,t)}function R_(n,t){n.uniform3uiv(this.addr,t)}function C_(n,t){n.uniform4uiv(this.addr,t)}function P_(n,t,e){let i=this.cache,s=t.length,r=Eh(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=d0:o=np;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function I_(n,t,e){let i=this.cache,s=t.length,r=Eh(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||sp,r[o])}function L_(n,t,e){let i=this.cache,s=t.length,r=Eh(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||rp,r[o])}function D_(n,t,e){let i=this.cache,s=t.length,r=Eh(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ip,r[o])}function N_(n){switch(n){case 5126:return m_;case 35664:return g_;case 35665:return x_;case 35666:return v_;case 35674:return __;case 35675:return y_;case 35676:return b_;case 5124:case 35670:return M_;case 35667:case 35671:return S_;case 35668:case 35672:return w_;case 35669:case 35673:return E_;case 5125:return T_;case 36294:return A_;case 36295:return R_;case 36296:return C_;case 35678:case 36198:case 36298:case 36306:case 35682:return P_;case 35679:case 36299:case 36307:return I_;case 35680:case 36300:case 36308:case 36293:return L_;case 36289:case 36303:case 36311:case 36292:return D_}}var f0=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=p_(e.type)}},p0=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=N_(e.type)}},m0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},h0=/(\w+)(\])?(\[|\.)?/g;function Vf(n,t){n.seq.push(t),n.map[t.id]=t}function U_(n,t,e){let i=n.name,s=i.length;for(h0.lastIndex=0;;){let r=h0.exec(i),o=h0.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){Vf(e,h===void 0?new f0(a,n,t):new p0(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new m0(a),Vf(e,u)),e=u}}}var mo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);U_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Gf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var F_=37297,O_=0;function B_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Wf=new ae;function k_(n){pe._getMatrix(Wf,pe.workingColorSpace,n);let t=`mat3( ${Wf.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(n)){case Ko:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Xf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+B_(n.getShaderSource(t),a)}else return r}function z_(n,t){let e=k_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var H_={[Ia]:"Linear",[La]:"Reinhard",[Da]:"Cineon",[Na]:"ACESFilmic",[Fa]:"AgX",[or]:"Neutral",[Ua]:"Custom"};function V_(n,t){let e=H_[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var bh=new O;function G_(){pe.getLuminanceCoefficients(bh);let n=bh.x.toFixed(4),t=bh.y.toFixed(4),e=bh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($a).join(`
`)}function X_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function q_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function $a(n){return n!==""}function qf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $f(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $_=/^[ \t]*#include +<([\w\d./]+)>/gm;function g0(n){return n.replace($_,Z_)}var Y_=new Map;function Z_(n,t){let e=ue[t];if(e===void 0){let i=Y_.get(t);if(i!==void 0)e=ue[i],Qt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return g0(e)}var J_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yf(n){return n.replace(J_,K_)}function K_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var j_={[as]:"SHADOWMAP_TYPE_PCF",[oo]:"SHADOWMAP_TYPE_VSM"};function Q_(n){return j_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ty={[Ds]:"ENVMAP_TYPE_CUBE",[ar]:"ENVMAP_TYPE_CUBE",[Oa]:"ENVMAP_TYPE_CUBE_UV"};function ey(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":ty[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var ny={[ar]:"ENVMAP_MODE_REFRACTION"};function iy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ny[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sy={[Lc]:"ENVMAP_BLENDING_MULTIPLY",[cf]:"ENVMAP_BLENDING_MIX",[hf]:"ENVMAP_BLENDING_ADD"};function ry(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":sy[n.combine]||"ENVMAP_BLENDING_NONE"}function oy(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function ay(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Q_(e),h=ey(e),g=iy(e),u=ry(e),d=oy(e),c=W_(e),f=X_(r),x=s.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter($a).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter($a).join(`
`),p.length>0&&(p+=`
`)):(m=[Zf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+g:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($a).join(`
`),p=[Zf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+g:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?ue.tonemapping_pars_fragment:"",e.toneMapping!==xi?V_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,z_("linearToOutputTexel",e.outputColorSpace),G_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($a).join(`
`)),o=g0(o),o=qf(o,e),o=$f(o,e),a=g0(a),a=qf(a,e),a=$f(a,e),o=Yf(o),a=Yf(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+m+o,_=v+p+a,b=Gf(s,s.VERTEX_SHADER,y),S=Gf(s,s.FRAGMENT_SHADER,_);s.attachShader(x,b),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(P){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(b)||"",N=s.getShaderInfoLog(S)||"",B=C.trim(),X=D.trim(),W=N.trim(),st=!0,V=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(st=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,b,S);else{let $=Xf(s,b,"vertex"),j=Xf(s,S,"fragment");ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+B+`
`+$+`
`+j)}else B!==""?Qt("WebGLProgram: Program Info Log:",B):(X===""||W==="")&&(V=!1);V&&(P.diagnostics={runnable:st,programLog:B,vertexShader:{log:X,prefix:m},fragmentShader:{log:W,prefix:p}})}s.deleteShader(b),s.deleteShader(S),M=new mo(s,x),w=q_(s,x)}let M;this.getUniforms=function(){return M===void 0&&E(this),M};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(x,F_)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=O_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=S,this}var ly=0,x0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new v0(t),e.set(t,i)),i}},v0=class{constructor(t){this.id=ly++,this.code=t,this.usedTimes=0}};function cy(n){return n===Us||n===Ga||n===Wa}function hy(n,t,e,i,s,r){let o=new ta,a=new x0,l=new Set,h=[],g=new Map,u=i.logarithmicDepthBuffer,d=i.precision,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(M){return l.add(M),M===0?"uv":`uv${M}`}function x(M,w,R,P,C,D){let N=P.fog,B=C.geometry,X=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?P.environment:null,W=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,st=t.get(M.envMap||X,W),V=st&&st.mapping===Oa?st.image.height:null,$=c[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&Qt("WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let j=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,at=j!==void 0?j.length:0,bt=0;B.morphAttributes.position!==void 0&&(bt=1),B.morphAttributes.normal!==void 0&&(bt=2),B.morphAttributes.color!==void 0&&(bt=3);let ft,Bt,Ut,tt;if($){let se=ki[$];ft=se.vertexShader,Bt=se.fragmentShader}else{ft=M.vertexShader,Bt=M.fragmentShader;let se=a.getVertexShaderStage(M),fe=a.getFragmentShaderStage(M);a.update(M,se,fe),Ut=se.id,tt=fe.id}let k=n.getRenderTarget(),et=n.state.buffers.depth.getReversed(),ot=C.isInstancedMesh===!0,xt=C.isBatchedMesh===!0,Ct=!!M.map,jt=!!M.matcap,Q=!!st,dt=!!M.aoMap,pt=!!M.lightMap,U=!!M.bumpMap&&M.wireframe===!1,Y=!!M.normalMap,rt=!!M.displacementMap,ct=!!M.emissiveMap,vt=!!M.metalnessMap,Pt=!!M.roughnessMap,F=M.anisotropy>0,Kt=M.clearcoat>0,Gt=M.dispersion>0,L=M.retroreflectivity>0,T=M.iridescence>0,G=M.sheen>0,q=M.transmission>0,nt=F&&!!M.anisotropyMap,_t=Kt&&!!M.clearcoatMap,Mt=Kt&&!!M.clearcoatNormalMap,lt=Kt&&!!M.clearcoatRoughnessMap,ut=T&&!!M.iridescenceMap,Tt=T&&!!M.iridescenceThicknessMap,Ft=G&&!!M.sheenColorMap,wt=G&&!!M.sheenRoughnessMap,St=!!M.specularMap,kt=!!M.specularColorMap,Xt=!!M.specularIntensityMap,ee=q&&!!M.transmissionMap,H=q&&!!M.thicknessMap,Rt=!!M.gradientMap,ht=!!M.alphaMap,At=M.alphaTest>0,Dt=!!M.alphaHash,gt=!!M.extensions,yt=xi;M.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(yt=n.toneMapping);let Et={shaderID:$,shaderType:M.type,shaderName:M.name,vertexShader:ft,fragmentShader:Bt,defines:M.defines,customVertexShaderID:Ut,customFragmentShaderID:tt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:xt,batchingColor:xt&&C._colorsTexture!==null,instancing:ot,instancingColor:ot&&C.instanceColor!==null,instancingMorph:ot&&C.morphTexture!==null,outputColorSpace:k===null?n.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Ct,matcap:jt,envMap:Q,envMapMode:Q&&st.mapping,envMapCubeUVHeight:V,aoMap:dt,lightMap:pt,bumpMap:U,normalMap:Y,displacementMap:rt,emissiveMap:ct,normalMapObjectSpace:Y&&M.normalMapType===ff,normalMapTangentSpace:Y&&M.normalMapType===ho,packedNormalMap:Y&&M.normalMapType===ho&&cy(M.normalMap.format),metalnessMap:vt,roughnessMap:Pt,anisotropy:F,anisotropyMap:nt,clearcoat:Kt,clearcoatMap:_t,clearcoatNormalMap:Mt,clearcoatRoughnessMap:lt,dispersion:Gt,retroreflection:L,iridescence:T,iridescenceMap:ut,iridescenceThicknessMap:Tt,sheen:G,sheenColorMap:Ft,sheenRoughnessMap:wt,specularMap:St,specularColorMap:kt,specularIntensityMap:Xt,transmission:q,transmissionMap:ee,thicknessMap:H,gradientMap:Rt,opaque:M.transparent===!1&&M.blending===ao&&M.alphaToCoverage===!1,alphaMap:ht,alphaTest:At,alphaHash:Dt,combine:M.combine,mapUv:Ct&&f(M.map.channel),aoMapUv:dt&&f(M.aoMap.channel),lightMapUv:pt&&f(M.lightMap.channel),bumpMapUv:U&&f(M.bumpMap.channel),normalMapUv:Y&&f(M.normalMap.channel),displacementMapUv:rt&&f(M.displacementMap.channel),emissiveMapUv:ct&&f(M.emissiveMap.channel),metalnessMapUv:vt&&f(M.metalnessMap.channel),roughnessMapUv:Pt&&f(M.roughnessMap.channel),anisotropyMapUv:nt&&f(M.anisotropyMap.channel),clearcoatMapUv:_t&&f(M.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&f(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&f(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&f(M.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&f(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&f(M.sheenColorMap.channel),sheenRoughnessMapUv:wt&&f(M.sheenRoughnessMap.channel),specularMapUv:St&&f(M.specularMap.channel),specularColorMapUv:kt&&f(M.specularColorMap.channel),specularIntensityMapUv:Xt&&f(M.specularIntensityMap.channel),transmissionMapUv:ee&&f(M.transmissionMap.channel),thicknessMapUv:H&&f(M.thicknessMap.channel),alphaMapUv:ht&&f(M.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Y||F),vertexNormals:!!B.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!B.attributes.uv&&(Ct||ht),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||B.attributes.normal===void 0&&Y===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:et,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:bt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:D.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:yt,decodeVideoTexture:Ct&&M.map.isVideoTexture===!0&&pe.getTransfer(M.map.colorSpace)===Ee,decodeVideoTextureEmissive:ct&&M.emissiveMap.isVideoTexture===!0&&pe.getTransfer(M.emissiveMap.colorSpace)===Ee,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ye,flipSided:M.side===je,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:gt&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&M.extensions.multiDraw===!0||xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function m(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)w.push(R),w.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(p(w,M),v(w,M),w.push(n.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function p(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numSunLights),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numSunLightShadows),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function v(M,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function y(M){let w=c[M.type],R;if(w){let P=ki[w];R=ei.clone(P.uniforms)}else R=M.uniforms;return R}function _(M,w){let R=g.get(w);return R!==void 0?++R.usedTimes:(R=new ay(n,w,M,s),h.push(R),g.set(w,R)),R}function b(M){if(--M.usedTimes===0){let w=h.indexOf(M);h[w]=h[h.length-1],h.pop(),g.delete(M.cacheKey),M.destroy()}}function S(M){a.remove(M)}function E(){a.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:y,acquireProgram:_,releaseProgram:b,releaseShaderCache:S,programs:h,dispose:E}}function uy(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function dy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Jf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Kf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let c=0;return d.isInstancedMesh&&(c+=2),d.isSkinnedMesh&&(c+=1),c}function a(d,c,f,x,m,p){let v=n[t];return v===void 0?(v={id:d.id,object:d,geometry:c,material:f,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:p},n[t]=v):(v.id=d.id,v.object=d,v.geometry=c,v.material=f,v.materialVariant=o(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=m,v.group=p),t++,v}function l(d,c,f,x,m,p,v){v.reversedDepth===!0&&(m=-m);let y=a(d,c,f,x,m,p);f.transmission>0?i.push(y):f.transparent===!0?s.push(y):e.push(y)}function h(d,c,f,x,m,p){let v=a(d,c,f,x,m,p);f.transmission>0?i.unshift(v):f.transparent===!0?s.unshift(v):e.unshift(v)}function g(d,c){e.length>1&&e.sort(d||dy),i.length>1&&i.sort(c||Jf),s.length>1&&s.sort(c||Jf)}function u(){for(let d=t,c=n.length;d<c;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:h,finish:u,sort:g}}function fy(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Kf,n.set(i,[o])):s>=r.length?(o=new Kf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function py(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new zt};break;case"SpotLight":e={position:new O,direction:new O,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function my(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var gy=0;function xy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function vy(n){let t=new py,e=my(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new O);let s=new O,r=new Jt,o=new Jt;function a(h){let g=0,u=0,d=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let c=0,f=0,x=0,m=0,p=0,v=0,y=0,_=0,b=0,S=0,E=0,M=0,w=0,R=0;h.sort(xy);for(let C=0,D=h.length;C<D;C++){let N=h[C],B=N.color,X=N.intensity,W=N.distance,st=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Us?st=N.shadow.map.texture:st=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)g+=B.r*X,u+=B.g*X,d+=B.b*X;else if(N.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(N.sh.coefficients[V],X);R++}else if(N.isSunLight){let V=t.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let $=N.shadow,j=e.get(N);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[f]=j,i.sunShadowMap[f]=st;let at=$.getViewportCount();for(let bt=0;bt<at;bt++)i.sunShadowMatrix[x+bt]=$.getMatrix(bt),i.sunShadowCascade[x+bt]=$._cascadeData[bt];x+=at,f++}i.sun[c]=V,c++}else if(N.isDirectionalLight){let V=t.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let $=N.shadow,j=e.get(N);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,i.directionalShadow[m]=j,i.directionalShadowMap[m]=st,i.directionalShadowMatrix[m]=N.shadow.matrix,b++}i.directional[m]=V,m++}else if(N.isSpotLight){let V=t.get(N);V.position.setFromMatrixPosition(N.matrixWorld),V.color.copy(B).multiplyScalar(X),V.distance=W,V.coneCos=Math.cos(N.angle),V.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),V.decay=N.decay,i.spot[v]=V;let $=N.shadow;if(N.map&&(i.spotLightMap[M]=N.map,M++,$.updateMatrices(N),N.castShadow&&w++),i.spotLightMatrix[v]=$.matrix,N.castShadow){let j=e.get(N);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,i.spotShadow[v]=j,i.spotShadowMap[v]=st,E++}v++}else if(N.isRectAreaLight){let V=t.get(N);V.color.copy(B).multiplyScalar(X),V.halfWidth.set(N.width*.5,0,0),V.halfHeight.set(0,N.height*.5,0),i.rectArea[y]=V,y++}else if(N.isPointLight){let V=t.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),V.distance=N.distance,V.decay=N.decay,N.castShadow){let $=N.shadow,j=e.get(N);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,j.shadowCameraNear=$.camera.near,j.shadowCameraFar=$.camera.far,i.pointShadow[p]=j,i.pointShadowMap[p]=st,i.pointShadowMatrix[p]=N.shadow.matrix,S++}i.point[p]=V,p++}else if(N.isHemisphereLight){let V=t.get(N);V.skyColor.copy(N.color).multiplyScalar(X),V.groundColor.copy(N.groundColor).multiplyScalar(X),i.hemi[_]=V,_++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=g,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.sunLength!==c||P.directionalLength!==m||P.pointLength!==p||P.spotLength!==v||P.rectAreaLength!==y||P.hemiLength!==_||P.numSunShadows!==f||P.numDirectionalShadows!==b||P.numPointShadows!==S||P.numSpotShadows!==E||P.numSpotMaps!==M||P.numLightProbes!==R)&&(i.sun.length=c,i.directional.length=m,i.spot.length=v,i.rectArea.length=y,i.point.length=p,i.hemi.length=_,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=E,i.spotShadowMap.length=E,i.spotLightMatrix.length=E+M-w,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=R,P.sunLength=c,P.directionalLength=m,P.pointLength=p,P.spotLength=v,P.rectAreaLength=y,P.hemiLength=_,P.numSunShadows=f,P.numDirectionalShadows=b,P.numPointShadows=S,P.numSpotShadows=E,P.numSpotMaps=M,P.numLightProbes=R,i.version=gy++)}function l(h,g){let u=0,d=0,c=0,f=0,x=0,m=0,p=g.matrixWorldInverse;for(let v=0,y=h.length;v<y;v++){let _=h[v];if(_.isSunLight){let b=i.sun[u];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(p),u++}else if(_.isDirectionalLight){let b=i.directional[d];b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),d++}else if(_.isSpotLight){let b=i.spot[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),f++}else if(_.isRectAreaLight){let b=i.rectArea[x];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(p),o.identity(),r.copy(_.matrixWorld),r.premultiply(p),o.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let b=i.point[c];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(p),c++}else if(_.isHemisphereLight){let b=i.hemi[m];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:i}}function jf(n){let t=new vy(n),e=[],i=[],s=[];function r(d){u.camera=d,e.length=0,i.length=0,s.length=0}function o(d){e.push(d)}function a(d){i.push(d)}function l(d){s.push(d)}function h(){t.setup(e)}function g(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:h,setupLightsView:g,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function _y(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new jf(n),t.set(s,[a])):r>=o.length?(a=new jf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var yy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,by=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,My=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Sy=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Qf=new Jt,qa=new O,u0=new O;function wy(n,t,e){let i=new $r,s=new mt,r=new mt,o=new Ae,a=new io,l=new gc,h={},g=e.maxTextureSize,u={[Ls]:je,[je]:Ls,[Ye]:Ye},d=new Se({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:yy,fragmentShader:by}),c=d.clone();c.defines.HORIZONTAL_PASS=1;let f=new he;f.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Me(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=as;let p=this.type;this.render=function(S,E,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Pc&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=as);let w=n.getRenderTarget(),R=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Ge),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let D=p!==this.type;D&&E.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(B=>B.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,B=S.length;N<B;N++){let X=S[N],W=X.shadow;if(W===void 0){Qt("WebGLShadowMap:",X,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let st=W.getFrameExtents();s.multiply(st),r.copy(W.mapSize),(s.x>g||s.y>g)&&(s.x>g&&(r.x=Math.floor(g/st.x),s.x=r.x*st.x,W.mapSize.x=r.x),s.y>g&&(r.y=Math.floor(g/st.y),s.y=r.y*st.y,W.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=V,W.map===null||D===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===oo){if(X.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Ve(s.x,s.y,{format:Us,type:ln,minFilter:Je,magFilter:Je,generateMipmaps:!1}),W.map.texture.name=X.name+".shadowMap",W.map.depthTexture=new Ui(s.x,s.y,_i),W.map.depthTexture.name=X.name+".shadowMapDepth",W.map.depthTexture.format=Li,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=He,W.map.depthTexture.magFilter=He}else X.isPointLight?(W.map=new Mh(s.x),W.map.depthTexture=new cc(s.x,vi)):(W.map=new Ve(s.x,s.y),W.map.depthTexture=new Ui(s.x,s.y,vi)),W.map.depthTexture.name=X.name+".shadowMap",W.map.depthTexture.format=Li,this.type===as?(W.map.depthTexture.compareFunction=V?_h:vh,W.map.depthTexture.minFilter=Je,W.map.depthTexture.magFilter=Je):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=He,W.map.depthTexture.magFilter=He);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let $=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();X.isPointLight!==!0&&W.updateMatrices(X,M);for(let j=0;j<$;j++){let at=W.getCamera(j);if(X.isPointLight){let bt=W.camera,ft=W.matrix,Bt=X.distance||bt.far;Bt!==bt.far&&(bt.far=Bt,bt.updateProjectionMatrix()),qa.setFromMatrixPosition(X.matrixWorld),bt.position.copy(qa),u0.copy(bt.position),u0.add(My[j]),bt.up.copy(Sy[j]),bt.lookAt(u0),bt.updateMatrixWorld(),ft.makeTranslation(-qa.x,-qa.y,-qa.z),Qf.multiplyMatrices(bt.projectionMatrix,bt.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Qf,bt.coordinateSystem,bt.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,j),n.clear();else{j===0&&(n.setRenderTarget(W.map),n.clear());let bt=W.getViewport(j);o.set(r.x*bt.x,r.y*bt.y,r.x*bt.z,r.y*bt.w),C.viewport(o)}i=W.getFrustum(j),_(E,M,at,X,this.type)}W.isPointLightShadow!==!0&&this.type===oo&&v(W,M),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,R,P)};function v(S,E){let M=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,c.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,c.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ve(s.x,s.y,{format:Us,type:ln}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(E,null,M,d,x,null),c.uniforms.shadow_pass.value=S.mapPass.texture,c.uniforms.resolution.value.set(S.map.width,S.map.height),c.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(E,null,M,c,x,null)}function y(S,E,M,w){let R=null,P=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)R=P;else if(R=M.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let C=R.uuid,D=E.uuid,N=h[C];N===void 0&&(N={},h[C]=N);let B=N[D];B===void 0&&(B=R.clone(),N[D]=B,E.addEventListener("dispose",b)),R=B}if(R.visible=E.visible,R.wireframe=E.wireframe,w===oo?R.side=E.shadowSide!==null?E.shadowSide:E.side:R.side=E.shadowSide!==null?E.shadowSide:u[E.side],R.alphaMap=E.alphaMap,R.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,R.map=E.map,R.clipShadows=E.clipShadows,R.clippingPlanes=E.clippingPlanes,R.clipIntersection=E.clipIntersection,R.displacementMap=E.displacementMap,R.displacementScale=E.displacementScale,R.displacementBias=E.displacementBias,R.wireframeLinewidth=E.wireframeLinewidth,R.linewidth=E.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let C=n.properties.get(R);C.light=M}return R}function _(S,E,M,w,R){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===oo)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let D=t.update(S),N=S.material;if(Array.isArray(N)){let B=D.groups;for(let X=0,W=B.length;X<W;X++){let st=B[X],V=N[st.materialIndex];if(V&&V.visible){let $=y(S,V,w,R);S.onBeforeShadow(n,S,E,M,D,$,st),n.renderBufferDirect(M,null,D,$,S,st),S.onAfterShadow(n,S,E,M,D,$,st)}}}else if(N.visible){let B=y(S,N,w,R);S.onBeforeShadow(n,S,E,M,D,B,null),n.renderBufferDirect(M,null,D,B,S,null),S.onAfterShadow(n,S,E,M,D,B,null)}}let C=S.children;for(let D=0,N=C.length;D<N;D++)_(C[D],E,M,w,R)}function b(S){S.target.removeEventListener("dispose",b);for(let M in h){let w=h[M],R=S.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}function Ey(n,t){function e(){let H=!1,Rt=new Ae,ht=null,At=new Ae(0,0,0,0);return{setMask:function(Dt){ht!==Dt&&!H&&(n.colorMask(Dt,Dt,Dt,Dt),ht=Dt)},setLocked:function(Dt){H=Dt},setClear:function(Dt,gt,yt,Et,se){se===!0&&(Dt*=Et,gt*=Et,yt*=Et),Rt.set(Dt,gt,yt,Et),At.equals(Rt)===!1&&(n.clearColor(Dt,gt,yt,Et),At.copy(Rt))},reset:function(){H=!1,ht=null,At.set(-1,0,0,0)}}}function i(){let H=!1,Rt=!1,ht=null,At=null,Dt=null;return{setReversed:function(gt){if(Rt!==gt){let yt=t.get("EXT_clip_control");gt?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT),Rt=gt;let Et=Dt;Dt=null,this.setClear(Et)}},getReversed:function(){return Rt},setTest:function(gt){gt?k(n.DEPTH_TEST):et(n.DEPTH_TEST)},setMask:function(gt){ht!==gt&&!H&&(n.depthMask(gt),ht=gt)},setFunc:function(gt){if(Rt&&(gt=Ef[gt]),At!==gt){switch(gt){case ql:n.depthFunc(n.NEVER);break;case $l:n.depthFunc(n.ALWAYS);break;case Yl:n.depthFunc(n.LESS);break;case Hr:n.depthFunc(n.LEQUAL);break;case Zl:n.depthFunc(n.EQUAL);break;case Jl:n.depthFunc(n.GEQUAL);break;case Kl:n.depthFunc(n.GREATER);break;case jl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}At=gt}},setLocked:function(gt){H=gt},setClear:function(gt){Dt!==gt&&(Dt=gt,Rt&&(gt=1-gt),n.clearDepth(gt))},reset:function(){H=!1,ht=null,At=null,Dt=null,Rt=!1}}}function s(){let H=!1,Rt=null,ht=null,At=null,Dt=null,gt=null,yt=null,Et=null,se=null;return{setTest:function(fe){H||(fe?k(n.STENCIL_TEST):et(n.STENCIL_TEST))},setMask:function(fe){Rt!==fe&&!H&&(n.stencilMask(fe),Rt=fe)},setFunc:function(fe,pn,An){(ht!==fe||At!==pn||Dt!==An)&&(n.stencilFunc(fe,pn,An),ht=fe,At=pn,Dt=An)},setOp:function(fe,pn,An){(gt!==fe||yt!==pn||Et!==An)&&(n.stencilOp(fe,pn,An),gt=fe,yt=pn,Et=An)},setLocked:function(fe){H=fe},setClear:function(fe){se!==fe&&(n.clearStencil(fe),se=fe)},reset:function(){H=!1,Rt=null,ht=null,At=null,Dt=null,gt=null,yt=null,Et=null,se=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,h=new WeakMap,g={},u={},d={},c=new WeakMap,f=[],x=null,m=!1,p=null,v=null,y=null,_=null,b=null,S=null,E=null,M=new zt(0,0,0),w=0,R=!1,P=null,C=null,D=null,N=null,B=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,st=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(V)[1]),W=st>=1):V.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),W=st>=2);let $=null,j={},at=n.getParameter(n.SCISSOR_BOX),bt=n.getParameter(n.VIEWPORT),ft=new Ae().fromArray(at),Bt=new Ae().fromArray(bt);function Ut(H,Rt,ht,At){let Dt=new Uint8Array(4),gt=n.createTexture();n.bindTexture(H,gt),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let yt=0;yt<ht;yt++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(Rt,0,n.RGBA,1,1,At,0,n.RGBA,n.UNSIGNED_BYTE,Dt):n.texImage2D(Rt+yt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Dt);return gt}let tt={};tt[n.TEXTURE_2D]=Ut(n.TEXTURE_2D,n.TEXTURE_2D,1),tt[n.TEXTURE_CUBE_MAP]=Ut(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[n.TEXTURE_2D_ARRAY]=Ut(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),tt[n.TEXTURE_3D]=Ut(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),k(n.DEPTH_TEST),o.setFunc(Hr),U(!1),Y(Bu),k(n.CULL_FACE),dt(Ge);function k(H){g[H]!==!0&&(n.enable(H),g[H]=!0)}function et(H){g[H]!==!1&&(n.disable(H),g[H]=!1)}function ot(H,Rt){return d[H]!==Rt?(n.bindFramebuffer(H,Rt),d[H]=Rt,H===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Rt),H===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Rt),!0):!1}function xt(H,Rt){let ht=f,At=!1;if(H){ht=c.get(Rt),ht===void 0&&(ht=[],c.set(Rt,ht));let Dt=H.textures;if(ht.length!==Dt.length||ht[0]!==n.COLOR_ATTACHMENT0){for(let gt=0,yt=Dt.length;gt<yt;gt++)ht[gt]=n.COLOR_ATTACHMENT0+gt;ht.length=Dt.length,At=!0}}else ht[0]!==n.BACK&&(ht[0]=n.BACK,At=!0);At&&n.drawBuffers(ht)}function Ct(H){return x!==H?(n.useProgram(H),x=H,!0):!1}let jt={[ti]:n.FUNC_ADD,[Jd]:n.FUNC_SUBTRACT,[Kd]:n.FUNC_REVERSE_SUBTRACT};jt[Ic]=n.MIN,jt[jd]=n.MAX;let Q={[rr]:n.ZERO,[Ra]:n.ONE,[Qd]:n.SRC_COLOR,[Vu]:n.SRC_ALPHA,[sf]:n.SRC_ALPHA_SATURATE,[Pa]:n.DST_COLOR,[Ca]:n.DST_ALPHA,[tf]:n.ONE_MINUS_SRC_COLOR,[Gu]:n.ONE_MINUS_SRC_ALPHA,[nf]:n.ONE_MINUS_DST_COLOR,[ef]:n.ONE_MINUS_DST_ALPHA,[rf]:n.CONSTANT_COLOR,[of]:n.ONE_MINUS_CONSTANT_COLOR,[af]:n.CONSTANT_ALPHA,[lf]:n.ONE_MINUS_CONSTANT_ALPHA};function dt(H,Rt,ht,At,Dt,gt,yt,Et,se,fe){if(H===Ge){m===!0&&(et(n.BLEND),m=!1);return}if(m===!1&&(k(n.BLEND),m=!0),H!==lo){if(H!==p||fe!==R){if((v!==ti||b!==ti)&&(n.blendEquation(n.FUNC_ADD),v=ti,b=ti),fe)switch(H){case ao:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ku:n.blendFunc(n.ONE,n.ONE);break;case zu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ne("WebGLState: Invalid blending: ",H);break}else switch(H){case ao:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ku:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case zu:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hu:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",H);break}y=null,_=null,S=null,E=null,M.set(0,0,0),w=0,p=H,R=fe}return}Dt=Dt||Rt,gt=gt||ht,yt=yt||At,(Rt!==v||Dt!==b)&&(n.blendEquationSeparate(jt[Rt],jt[Dt]),v=Rt,b=Dt),(ht!==y||At!==_||gt!==S||yt!==E)&&(n.blendFuncSeparate(Q[ht],Q[At],Q[gt],Q[yt]),y=ht,_=At,S=gt,E=yt),(Et.equals(M)===!1||se!==w)&&(n.blendColor(Et.r,Et.g,Et.b,se),M.copy(Et),w=se),p=H,R=!1}function pt(H,Rt){H.side===Ye?et(n.CULL_FACE):k(n.CULL_FACE);let ht=H.side===je;Rt&&(ht=!ht),U(ht),H.blending===ao&&H.transparent===!1?dt(Ge):dt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let At=H.stencilWrite;a.setTest(At),At&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ct(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?k(n.SAMPLE_ALPHA_TO_COVERAGE):et(n.SAMPLE_ALPHA_TO_COVERAGE)}function U(H){P!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),P=H)}function Y(H){H!==Yd?(k(n.CULL_FACE),H!==C&&(H===Bu?n.cullFace(n.BACK):H===Zd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):et(n.CULL_FACE),C=H}function rt(H){H!==D&&(W&&n.lineWidth(H),D=H)}function ct(H,Rt,ht){H?(k(n.POLYGON_OFFSET_FILL),(N!==Rt||B!==ht)&&(N=Rt,B=ht,o.getReversed()&&(Rt=-Rt),n.polygonOffset(Rt,ht))):et(n.POLYGON_OFFSET_FILL)}function vt(H){H?k(n.SCISSOR_TEST):et(n.SCISSOR_TEST)}function Pt(H){H===void 0&&(H=n.TEXTURE0+X-1),$!==H&&(n.activeTexture(H),$=H)}function F(H,Rt,ht){ht===void 0&&($===null?ht=n.TEXTURE0+X-1:ht=$);let At=j[ht];At===void 0&&(At={type:void 0,texture:void 0},j[ht]=At),(At.type!==H||At.texture!==Rt)&&($!==ht&&(n.activeTexture(ht),$=ht),n.bindTexture(H,Rt||tt[H]),At.type=H,At.texture=Rt)}function Kt(){let H=j[$];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Gt(){try{n.compressedTexImage2D(...arguments)}catch(H){ne("WebGLState:",H)}}function L(){try{n.compressedTexImage3D(...arguments)}catch(H){ne("WebGLState:",H)}}function T(){try{n.texSubImage2D(...arguments)}catch(H){ne("WebGLState:",H)}}function G(){try{n.texSubImage3D(...arguments)}catch(H){ne("WebGLState:",H)}}function q(){try{n.compressedTexSubImage2D(...arguments)}catch(H){ne("WebGLState:",H)}}function nt(){try{n.compressedTexSubImage3D(...arguments)}catch(H){ne("WebGLState:",H)}}function _t(){try{n.texStorage2D(...arguments)}catch(H){ne("WebGLState:",H)}}function Mt(){try{n.texStorage3D(...arguments)}catch(H){ne("WebGLState:",H)}}function lt(){try{n.texImage2D(...arguments)}catch(H){ne("WebGLState:",H)}}function ut(){try{n.texImage3D(...arguments)}catch(H){ne("WebGLState:",H)}}function Tt(H){return u[H]!==void 0?u[H]:n.getParameter(H)}function Ft(H,Rt){u[H]!==Rt&&(n.pixelStorei(H,Rt),u[H]=Rt)}function wt(H){ft.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),ft.copy(H))}function St(H){Bt.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),Bt.copy(H))}function kt(H,Rt){let ht=h.get(Rt);ht===void 0&&(ht=new WeakMap,h.set(Rt,ht));let At=ht.get(H);At===void 0&&(At=n.getUniformBlockIndex(Rt,H.name),ht.set(H,At))}function Xt(H,Rt){let At=h.get(Rt).get(H);l.get(Rt)!==At&&(n.uniformBlockBinding(Rt,At,H.__bindingPointIndex),l.set(Rt,At))}function ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),g={},u={},$=null,j={},d={},c=new WeakMap,f=[],x=null,m=!1,p=null,v=null,y=null,_=null,b=null,S=null,E=null,M=new zt(0,0,0),w=0,R=!1,P=null,C=null,D=null,N=null,B=null,ft.set(0,0,n.canvas.width,n.canvas.height),Bt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:k,disable:et,bindFramebuffer:ot,drawBuffers:xt,useProgram:Ct,setBlending:dt,setMaterial:pt,setFlipSided:U,setCullFace:Y,setLineWidth:rt,setPolygonOffset:ct,setScissorTest:vt,activeTexture:Pt,bindTexture:F,unbindTexture:Kt,compressedTexImage2D:Gt,compressedTexImage3D:L,texImage2D:lt,texImage3D:ut,pixelStorei:Ft,getParameter:Tt,updateUBOMapping:kt,uniformBlockBinding:Xt,texStorage2D:_t,texStorage3D:Mt,texSubImage2D:T,texSubImage3D:G,compressedTexSubImage2D:q,compressedTexSubImage3D:nt,scissor:wt,viewport:St,reset:ee}}function Ty(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new mt,g=new WeakMap,u=new Set,d,c=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,T){return f?new OffscreenCanvas(L,T):jo("canvas")}function m(L,T,G){let q=1,nt=Gt(L);if((nt.width>G||nt.height>G)&&(q=G/Math.max(nt.width,nt.height)),q<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let _t=Math.floor(q*nt.width),Mt=Math.floor(q*nt.height);d===void 0&&(d=x(_t,Mt));let lt=T?x(_t,Mt):d;return lt.width=_t,lt.height=Mt,lt.getContext("2d").drawImage(L,0,0,_t,Mt),Qt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+_t+"x"+Mt+")."),lt}else return"data"in L&&Qt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),L;return L}function p(L){return L.generateMipmaps}function v(L){n.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(L,T,G,q,nt,_t=!1){if(L!==null){if(n[L]!==void 0)return n[L];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Mt;q&&(Mt=t.get("EXT_texture_norm16"),Mt||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=T;if(T===n.RED&&(G===n.FLOAT&&(lt=n.R32F),G===n.HALF_FLOAT&&(lt=n.R16F),G===n.UNSIGNED_BYTE&&(lt=n.R8),G===n.UNSIGNED_SHORT&&Mt&&(lt=Mt.R16_EXT),G===n.SHORT&&Mt&&(lt=Mt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(lt=n.R8UI),G===n.UNSIGNED_SHORT&&(lt=n.R16UI),G===n.UNSIGNED_INT&&(lt=n.R32UI),G===n.BYTE&&(lt=n.R8I),G===n.SHORT&&(lt=n.R16I),G===n.INT&&(lt=n.R32I)),T===n.RG&&(G===n.FLOAT&&(lt=n.RG32F),G===n.HALF_FLOAT&&(lt=n.RG16F),G===n.UNSIGNED_BYTE&&(lt=n.RG8),G===n.UNSIGNED_SHORT&&Mt&&(lt=Mt.RG16_EXT),G===n.SHORT&&Mt&&(lt=Mt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(lt=n.RG8UI),G===n.UNSIGNED_SHORT&&(lt=n.RG16UI),G===n.UNSIGNED_INT&&(lt=n.RG32UI),G===n.BYTE&&(lt=n.RG8I),G===n.SHORT&&(lt=n.RG16I),G===n.INT&&(lt=n.RG32I)),T===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(lt=n.RGB8UI),G===n.UNSIGNED_SHORT&&(lt=n.RGB16UI),G===n.UNSIGNED_INT&&(lt=n.RGB32UI),G===n.BYTE&&(lt=n.RGB8I),G===n.SHORT&&(lt=n.RGB16I),G===n.INT&&(lt=n.RGB32I)),T===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(lt=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(lt=n.RGBA16UI),G===n.UNSIGNED_INT&&(lt=n.RGBA32UI),G===n.BYTE&&(lt=n.RGBA8I),G===n.SHORT&&(lt=n.RGBA16I),G===n.INT&&(lt=n.RGBA32I)),T===n.RGB&&(G===n.UNSIGNED_SHORT&&Mt&&(lt=Mt.RGB16_EXT),G===n.SHORT&&Mt&&(lt=Mt.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(lt=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(lt=n.R11F_G11F_B10F)),T===n.RGBA){let ut=_t?Ko:pe.getTransfer(nt);G===n.FLOAT&&(lt=n.RGBA32F),G===n.HALF_FLOAT&&(lt=n.RGBA16F),G===n.UNSIGNED_BYTE&&(lt=ut===Ee?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&Mt&&(lt=Mt.RGBA16_EXT),G===n.SHORT&&Mt&&(lt=Mt.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(lt=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(lt=n.RGB5_A1)}return(lt===n.R16F||lt===n.R32F||lt===n.RG16F||lt===n.RG32F||lt===n.RGBA16F||lt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function b(L,T){let G;return L?T===null||T===vi||T===Ns?G=n.DEPTH24_STENCIL8:T===_i?G=n.DEPTH32F_STENCIL8:T===co&&(G=n.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===vi||T===Ns?G=n.DEPTH_COMPONENT24:T===_i?G=n.DEPTH_COMPONENT32F:T===co&&(G=n.DEPTH_COMPONENT16),G}function S(L,T){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==He&&L.minFilter!==Je?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function E(L){let T=L.target;T.removeEventListener("dispose",E),w(T),T.isVideoTexture&&g.delete(T),T.isHTMLTexture&&u.delete(T)}function M(L){let T=L.target;T.removeEventListener("dispose",M),P(T)}function w(L){let T=i.get(L);if(T.__webglInit===void 0)return;let G=L.source,q=c.get(G);if(q){let nt=q[T.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&R(L),Object.keys(q).length===0&&c.delete(G)}i.remove(L)}function R(L){let T=i.get(L);n.deleteTexture(T.__webglTexture);let G=L.source,q=c.get(G);delete q[T.__cacheKey],o.memory.textures--}function P(L){let T=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(T.__webglFramebuffer[q]))for(let nt=0;nt<T.__webglFramebuffer[q].length;nt++)n.deleteFramebuffer(T.__webglFramebuffer[q][nt]);else n.deleteFramebuffer(T.__webglFramebuffer[q]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[q])}else{if(Array.isArray(T.__webglFramebuffer))for(let q=0;q<T.__webglFramebuffer.length;q++)n.deleteFramebuffer(T.__webglFramebuffer[q]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let q=0;q<T.__webglColorRenderbuffer.length;q++)T.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[q]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let G=L.textures;for(let q=0,nt=G.length;q<nt;q++){let _t=i.get(G[q]);_t.__webglTexture&&(n.deleteTexture(_t.__webglTexture),o.memory.textures--),i.remove(G[q])}i.remove(L)}let C=0;function D(){C=0}function N(){return C}function B(L){C=L}function X(){let L=C;return L>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),C+=1,L}function W(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function st(L,T){let G=i.get(L);if(L.isVideoTexture&&F(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&G.__version!==L.version){let q=L.image;if(q===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{et(G,L,T);return}}else L.isExternalTexture&&(G.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+T)}function V(L,T){let G=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){et(G,L,T);return}else L.isExternalTexture&&(G.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+T)}function $(L,T){let G=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){et(G,L,T);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+T)}function j(L,T){let G=i.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&G.__version!==L.version){ot(G,L,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+T)}let at={[Fn]:n.REPEAT,[Ii]:n.CLAMP_TO_EDGE,[Ql]:n.MIRRORED_REPEAT},bt={[He]:n.NEAREST,[uf]:n.NEAREST_MIPMAP_NEAREST,[Ba]:n.NEAREST_MIPMAP_LINEAR,[Je]:n.LINEAR,[Uc]:n.LINEAR_MIPMAP_NEAREST,[Fi]:n.LINEAR_MIPMAP_LINEAR},ft={[mf]:n.NEVER,[yf]:n.ALWAYS,[gf]:n.LESS,[vh]:n.LEQUAL,[xf]:n.EQUAL,[_h]:n.GEQUAL,[vf]:n.GREATER,[_f]:n.NOTEQUAL};function Bt(L,T){if(T.type===_i&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Je||T.magFilter===Uc||T.magFilter===Ba||T.magFilter===Fi||T.minFilter===Je||T.minFilter===Uc||T.minFilter===Ba||T.minFilter===Fi)&&Qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,at[T.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,at[T.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,at[T.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,bt[T.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,bt[T.minFilter]),T.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,ft[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===He||T.minFilter!==Ba&&T.minFilter!==Fi||T.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ut(L,T){let G=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",E));let q=T.source,nt=c.get(q);nt===void 0&&(nt={},c.set(q,nt));let _t=W(T);if(_t!==L.__cacheKey){nt[_t]===void 0&&(nt[_t]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),nt[_t].usedTimes++;let Mt=nt[L.__cacheKey];Mt!==void 0&&(nt[L.__cacheKey].usedTimes--,Mt.usedTimes===0&&R(T)),L.__cacheKey=_t,L.__webglTexture=nt[_t].texture}return G}function tt(L,T,G){return Math.floor(Math.floor(L/G)/T)}function k(L,T,G,q){let _t=L.updateRanges;if(_t.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,G,q,T.data);else{_t.sort((Ft,wt)=>Ft.start-wt.start);let Mt=0;for(let Ft=1;Ft<_t.length;Ft++){let wt=_t[Mt],St=_t[Ft],kt=wt.start+wt.count,Xt=tt(St.start,T.width,4),ee=tt(wt.start,T.width,4);St.start<=kt+1&&Xt===ee&&tt(St.start+St.count-1,T.width,4)===Xt?wt.count=Math.max(wt.count,St.start+St.count-wt.start):(++Mt,_t[Mt]=St)}_t.length=Mt+1;let lt=e.getParameter(n.UNPACK_ROW_LENGTH),ut=e.getParameter(n.UNPACK_SKIP_PIXELS),Tt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Ft=0,wt=_t.length;Ft<wt;Ft++){let St=_t[Ft],kt=Math.floor(St.start/4),Xt=Math.ceil(St.count/4),ee=kt%T.width,H=Math.floor(kt/T.width),Rt=Xt,ht=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),e.pixelStorei(n.UNPACK_SKIP_ROWS,H),e.texSubImage2D(n.TEXTURE_2D,0,ee,H,Rt,ht,G,q,T.data)}L.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,lt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(n.UNPACK_SKIP_ROWS,Tt)}}function et(L,T,G){let q=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(q=n.TEXTURE_3D);let nt=Ut(L,T),_t=T.source;e.bindTexture(q,L.__webglTexture,n.TEXTURE0+G);let Mt=i.get(_t);if(_t.version!==Mt.__version||nt===!0){if(e.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ht=pe.getPrimaries(pe.workingColorSpace),At=T.colorSpace===ls?null:pe.getPrimaries(T.colorSpace),Dt=T.colorSpace===ls||ht===At?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let ut=m(T.image,!1,s.maxTextureSize);ut=Kt(T,ut);let Tt=r.convert(T.format,T.colorSpace),Ft=r.convert(T.type),wt=_(T.internalFormat,Tt,Ft,T.normalized,T.colorSpace,T.isVideoTexture);Bt(q,T);let St,kt=T.mipmaps,Xt=T.isVideoTexture!==!0,ee=Mt.__version===void 0||nt===!0,H=_t.dataReady,Rt=S(T,ut);if(T.isDepthTexture)wt=b(T.format===Oi,T.type),ee&&(Xt?e.texStorage2D(n.TEXTURE_2D,1,wt,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,wt,ut.width,ut.height,0,Tt,Ft,null));else if(T.isDataTexture)if(kt.length>0){Xt&&ee&&e.texStorage2D(n.TEXTURE_2D,Rt,wt,kt[0].width,kt[0].height);for(let ht=0,At=kt.length;ht<At;ht++)St=kt[ht],Xt?H&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,St.width,St.height,Tt,Ft,St.data):e.texImage2D(n.TEXTURE_2D,ht,wt,St.width,St.height,0,Tt,Ft,St.data);T.generateMipmaps=!1}else Xt?(ee&&e.texStorage2D(n.TEXTURE_2D,Rt,wt,ut.width,ut.height),H&&k(T,ut,Tt,Ft)):e.texImage2D(n.TEXTURE_2D,0,wt,ut.width,ut.height,0,Tt,Ft,ut.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Xt&&ee&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,wt,kt[0].width,kt[0].height,ut.depth);for(let ht=0,At=kt.length;ht<At;ht++)if(St=kt[ht],T.format!==yn)if(Tt!==null)if(Xt){if(H)if(T.layerUpdates.size>0){let Dt=r0(St.width,St.height,T.format,T.type);for(let gt of T.layerUpdates){let yt=St.data.subarray(gt*Dt/St.data.BYTES_PER_ELEMENT,(gt+1)*Dt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,gt,St.width,St.height,1,Tt,yt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,St.width,St.height,ut.depth,Tt,St.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ht,wt,St.width,St.height,ut.depth,0,St.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?H&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ht,0,0,0,St.width,St.height,ut.depth,Tt,Ft,St.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ht,wt,St.width,St.height,ut.depth,0,Tt,Ft,St.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Xt&&ee&&e.texStorage2D(n.TEXTURE_2D,Rt,wt,kt[0].width,kt[0].height);for(let ht=0,At=kt.length;ht<At;ht++)St=kt[ht],T.format!==yn?Tt!==null?Xt?H&&e.compressedTexSubImage2D(n.TEXTURE_2D,ht,0,0,St.width,St.height,Tt,St.data):e.compressedTexImage2D(n.TEXTURE_2D,ht,wt,St.width,St.height,0,St.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?H&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,St.width,St.height,Tt,Ft,St.data):e.texImage2D(n.TEXTURE_2D,ht,wt,St.width,St.height,0,Tt,Ft,St.data)}else if(T.isDataArrayTexture)if(Xt){if(ee&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,wt,ut.width,ut.height,ut.depth),H)if(T.layerUpdates.size>0){let ht=r0(ut.width,ut.height,T.format,T.type);for(let At of T.layerUpdates){let Dt=ut.data.subarray(At*ht/ut.data.BYTES_PER_ELEMENT,(At+1)*ht/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,At,ut.width,ut.height,1,Tt,Ft,Dt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Tt,Ft,ut.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,wt,ut.width,ut.height,ut.depth,0,Tt,Ft,ut.data);else if(T.isData3DTexture)Xt?(ee&&e.texStorage3D(n.TEXTURE_3D,Rt,wt,ut.width,ut.height,ut.depth),H&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Tt,Ft,ut.data)):e.texImage3D(n.TEXTURE_3D,0,wt,ut.width,ut.height,ut.depth,0,Tt,Ft,ut.data);else if(T.isFramebufferTexture){if(ee)if(Xt)e.texStorage2D(n.TEXTURE_2D,Rt,wt,ut.width,ut.height);else{let ht=ut.width,At=ut.height;for(let Dt=0;Dt<Rt;Dt++)e.texImage2D(n.TEXTURE_2D,Dt,wt,ht,At,0,Tt,Ft,null),ht>>=1,At>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){let ht=n.canvas;if(ht.hasAttribute("layoutsubtree")||ht.setAttribute("layoutsubtree","true"),ut.parentNode!==ht){ht.appendChild(ut),u.add(T),ht.onpaint=At=>{let Dt=At.changedElements;for(let gt of u)Dt.includes(gt.image)&&(gt.needsUpdate=!0)},ht.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ut);else{let Dt=n.RGBA,gt=n.RGBA,yt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Dt,gt,yt,ut)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(kt.length>0){if(Xt&&ee){let ht=Gt(kt[0]);e.texStorage2D(n.TEXTURE_2D,Rt,wt,ht.width,ht.height)}for(let ht=0,At=kt.length;ht<At;ht++)St=kt[ht],Xt?H&&e.texSubImage2D(n.TEXTURE_2D,ht,0,0,Tt,Ft,St):e.texImage2D(n.TEXTURE_2D,ht,wt,Tt,Ft,St);T.generateMipmaps=!1}else if(Xt){if(ee){let ht=Gt(ut);e.texStorage2D(n.TEXTURE_2D,Rt,wt,ht.width,ht.height)}H&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Tt,Ft,ut)}else e.texImage2D(n.TEXTURE_2D,0,wt,Tt,Ft,ut);p(T)&&v(q),Mt.__version=_t.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function ot(L,T,G){if(T.image.length!==6)return;let q=Ut(L,T),nt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+G);let _t=i.get(nt);if(nt.version!==_t.__version||q===!0){e.activeTexture(n.TEXTURE0+G);let Mt=pe.getPrimaries(pe.workingColorSpace),lt=T.colorSpace===ls?null:pe.getPrimaries(T.colorSpace),ut=T.colorSpace===ls||Mt===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Tt=T.isCompressedTexture||T.image[0].isCompressedTexture,Ft=T.image[0]&&T.image[0].isDataTexture,wt=[];for(let gt=0;gt<6;gt++)!Tt&&!Ft?wt[gt]=m(T.image[gt],!0,s.maxCubemapSize):wt[gt]=Ft?T.image[gt].image:T.image[gt],wt[gt]=Kt(T,wt[gt]);let St=wt[0],kt=r.convert(T.format,T.colorSpace),Xt=r.convert(T.type),ee=_(T.internalFormat,kt,Xt,T.normalized,T.colorSpace),H=T.isVideoTexture!==!0,Rt=_t.__version===void 0||q===!0,ht=nt.dataReady,At=S(T,St);Bt(n.TEXTURE_CUBE_MAP,T);let Dt;if(Tt){H&&Rt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,At,ee,St.width,St.height);for(let gt=0;gt<6;gt++){Dt=wt[gt].mipmaps;for(let yt=0;yt<Dt.length;yt++){let Et=Dt[yt];T.format!==yn?kt!==null?H?ht&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,yt,0,0,Et.width,Et.height,kt,Et.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,yt,ee,Et.width,Et.height,0,Et.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,yt,0,0,Et.width,Et.height,kt,Xt,Et.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,yt,ee,Et.width,Et.height,0,kt,Xt,Et.data)}}}else{if(Dt=T.mipmaps,H&&Rt){Dt.length>0&&At++;let gt=Gt(wt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,At,ee,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(Ft){H?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,wt[gt].width,wt[gt].height,kt,Xt,wt[gt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ee,wt[gt].width,wt[gt].height,0,kt,Xt,wt[gt].data);for(let yt=0;yt<Dt.length;yt++){let se=Dt[yt].image[gt].image;H?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,yt+1,0,0,se.width,se.height,kt,Xt,se.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,yt+1,ee,se.width,se.height,0,kt,Xt,se.data)}}else{H?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,kt,Xt,wt[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ee,kt,Xt,wt[gt]);for(let yt=0;yt<Dt.length;yt++){let Et=Dt[yt];H?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,yt+1,0,0,kt,Xt,Et.image[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,yt+1,ee,kt,Xt,Et.image[gt])}}}p(T)&&v(n.TEXTURE_CUBE_MAP),_t.__version=nt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function xt(L,T,G,q,nt,_t){let Mt=r.convert(G.format,G.colorSpace),lt=r.convert(G.type),ut=_(G.internalFormat,Mt,lt,G.normalized,G.colorSpace),Tt=i.get(T),Ft=i.get(G);if(Ft.__renderTarget=T,!Tt.__hasExternalTextures){let wt=Math.max(1,T.width>>_t),St=Math.max(1,T.height>>_t);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,_t,ut,wt,St,T.depth,0,Mt,lt,null):e.texImage2D(nt,_t,ut,wt,St,0,Mt,lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),Pt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,nt,Ft.__webglTexture,0,vt(T)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,nt,Ft.__webglTexture,_t),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ct(L,T,G){if(n.bindRenderbuffer(n.RENDERBUFFER,L),T.depthBuffer){let q=T.depthTexture,nt=q&&q.isDepthTexture?q.type:null,_t=b(T.stencilBuffer,nt),Mt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Pt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt(T),_t,T.width,T.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt(T),_t,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,_t,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,L)}else{let q=T.textures;for(let nt=0;nt<q.length;nt++){let _t=q[nt],Mt=r.convert(_t.format,_t.colorSpace),lt=r.convert(_t.type),ut=_(_t.internalFormat,Mt,lt,_t.normalized,_t.colorSpace);Pt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt(T),ut,T.width,T.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt(T),ut,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ut,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function jt(L,T,G){let q=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=i.get(T.depthTexture);if(nt.__renderTarget=T,(!nt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),q){if(nt.__webglInit===void 0&&(nt.__webglInit=!0,T.depthTexture.addEventListener("dispose",E)),nt.__webglTexture===void 0){nt.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),Bt(n.TEXTURE_CUBE_MAP,T.depthTexture);let Tt=r.convert(T.depthTexture.format),Ft=r.convert(T.depthTexture.type),wt;T.depthTexture.format===Li?wt=n.DEPTH_COMPONENT24:T.depthTexture.format===Oi&&(wt=n.DEPTH24_STENCIL8);for(let St=0;St<6;St++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,wt,T.width,T.height,0,Tt,Ft,null)}}else st(T.depthTexture,0);let _t=nt.__webglTexture,Mt=vt(T),lt=q?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ut=T.depthTexture.format===Oi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Li)Pt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,lt,_t,0,Mt):n.framebufferTexture2D(n.FRAMEBUFFER,ut,lt,_t,0);else if(T.depthTexture.format===Oi)Pt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,lt,_t,0,Mt):n.framebufferTexture2D(n.FRAMEBUFFER,ut,lt,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Q(L){let T=i.get(L),G=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let q=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),q){let nt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,q.removeEventListener("dispose",nt)};q.addEventListener("dispose",nt),T.__depthDisposeCallback=nt}T.__boundDepthTexture=q}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(G)for(let q=0;q<6;q++)jt(T.__webglFramebuffer[q],L,q);else{let q=L.texture.mipmaps;q&&q.length>0?jt(T.__webglFramebuffer[0],L,0):jt(T.__webglFramebuffer,L,0)}else if(G){T.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[q]),T.__webglDepthbuffer[q]===void 0)T.__webglDepthbuffer[q]=n.createRenderbuffer(),Ct(T.__webglDepthbuffer[q],L,!1);else{let nt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=T.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,_t),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,_t)}}else{let q=L.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Ct(T.__webglDepthbuffer,L,!1);else{let nt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_t),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,_t)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function dt(L,T,G){let q=i.get(L);T!==void 0&&xt(q.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Q(L)}function pt(L){let T=L.texture,G=i.get(L),q=i.get(T);L.addEventListener("dispose",M);let nt=L.textures,_t=L.isWebGLCubeRenderTarget===!0,Mt=nt.length>1;if(Mt||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=T.version,o.memory.textures++),_t){G.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[lt]=[];for(let ut=0;ut<T.mipmaps.length;ut++)G.__webglFramebuffer[lt][ut]=n.createFramebuffer()}else G.__webglFramebuffer[lt]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let lt=0;lt<T.mipmaps.length;lt++)G.__webglFramebuffer[lt]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Mt)for(let lt=0,ut=nt.length;lt<ut;lt++){let Tt=i.get(nt[lt]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&Pt(L)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let lt=0;lt<nt.length;lt++){let ut=nt[lt];G.__webglColorRenderbuffer[lt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[lt]);let Tt=r.convert(ut.format,ut.colorSpace),Ft=r.convert(ut.type),wt=_(ut.internalFormat,Tt,Ft,ut.normalized,ut.colorSpace,L.isXRRenderTarget===!0),St=vt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,St,wt,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,G.__webglColorRenderbuffer[lt])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Ct(G.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_t){e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),Bt(n.TEXTURE_CUBE_MAP,T);for(let lt=0;lt<6;lt++)if(T.mipmaps&&T.mipmaps.length>0)for(let ut=0;ut<T.mipmaps.length;ut++)xt(G.__webglFramebuffer[lt][ut],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ut);else xt(G.__webglFramebuffer[lt],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);p(T)&&v(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let lt=0,ut=nt.length;lt<ut;lt++){let Tt=nt[lt],Ft=i.get(Tt),wt=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(wt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(wt,Ft.__webglTexture),Bt(wt,Tt),xt(G.__webglFramebuffer,L,Tt,n.COLOR_ATTACHMENT0+lt,wt,0),p(Tt)&&v(wt)}e.unbindTexture()}else{let lt=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(lt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,q.__webglTexture),Bt(lt,T),T.mipmaps&&T.mipmaps.length>0)for(let ut=0;ut<T.mipmaps.length;ut++)xt(G.__webglFramebuffer[ut],L,T,n.COLOR_ATTACHMENT0,lt,ut);else xt(G.__webglFramebuffer,L,T,n.COLOR_ATTACHMENT0,lt,0);p(T)&&v(lt),e.unbindTexture()}L.depthBuffer&&Q(L)}function U(L){let T=L.textures;for(let G=0,q=T.length;G<q;G++){let nt=T[G];if(p(nt)){let _t=y(L),Mt=i.get(nt).__webglTexture;e.bindTexture(_t,Mt),v(_t),e.unbindTexture()}}}let Y=[],rt=[];function ct(L){if(L.samples>0){if(Pt(L)===!1){let T=L.textures,G=L.width,q=L.height,nt=n.COLOR_BUFFER_BIT,_t=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=i.get(L),lt=T.length>1;if(lt)for(let Tt=0;Tt<T.length;Tt++)e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer);let ut=L.texture.mipmaps;ut&&ut.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Tt=0;Tt<T.length;Tt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),lt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[Tt]);let Ft=i.get(T[Tt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ft,0)}n.blitFramebuffer(0,0,G,q,0,0,G,q,nt,n.NEAREST),l===!0&&(Y.length=0,rt.length=0,Y.push(n.COLOR_ATTACHMENT0+Tt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&(Y.push(_t),rt.push(_t),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,rt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Y))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),lt)for(let Tt=0;Tt<T.length;Tt++){e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[Tt]);let Ft=i.get(T[Tt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,Ft,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let T=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function vt(L){return Math.min(s.maxSamples,L.samples)}function Pt(L){let T=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function F(L){let T=o.render.frame;g.get(L)!==T&&(g.set(L,T),L.update())}function Kt(L,T){let G=L.colorSpace,q=L.format,nt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||G!==Jo&&G!==ls&&(pe.getTransfer(G)===Ee?(q!==yn||nt!==_n)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",G)),T}function Gt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=X,this.resetTextureUnits=D,this.getTextureUnits=N,this.setTextureUnits=B,this.setTexture2D=st,this.setTexture2DArray=V,this.setTexture3D=$,this.setTextureCube=j,this.rebindTextures=dt,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Pt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Ay(n,t){function e(i,s=ls){let r,o=pe.getTransfer(s);if(i===_n)return n.UNSIGNED_BYTE;if(i===Oc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Bc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$u)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Yu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xu)return n.BYTE;if(i===qu)return n.SHORT;if(i===co)return n.UNSIGNED_SHORT;if(i===Fc)return n.INT;if(i===vi)return n.UNSIGNED_INT;if(i===_i)return n.FLOAT;if(i===ln)return n.HALF_FLOAT;if(i===Zu)return n.ALPHA;if(i===Ju)return n.RGB;if(i===yn)return n.RGBA;if(i===Li)return n.DEPTH_COMPONENT;if(i===Oi)return n.DEPTH_STENCIL;if(i===Ku)return n.RED;if(i===kc)return n.RED_INTEGER;if(i===Us)return n.RG;if(i===zc)return n.RG_INTEGER;if(i===Hc)return n.RGBA_INTEGER;if(i===ka||i===za||i===Ha||i===Va)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vc||i===Gc||i===Wc||i===Xc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qc||i===$c||i===Yc||i===Zc||i===Jc||i===Ga||i===Kc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===qc||i===$c)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Yc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Zc)return r.COMPRESSED_R11_EAC;if(i===Jc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ga)return r.COMPRESSED_RG11_EAC;if(i===Kc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===jc||i===Qc||i===th||i===eh||i===nh||i===ih||i===sh||i===rh||i===oh||i===ah||i===lh||i===ch||i===hh||i===uh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===jc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===th)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===eh)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nh)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ih)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===sh)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===rh)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===oh)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ah)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===lh)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ch)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hh)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===uh)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===dh||i===fh||i===ph)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===dh)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ph)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===mh||i===gh||i===Wa||i===xh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===mh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===gh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ns?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Ry=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cy=`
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

}`,_0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ra(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Se({vertexShader:Ry,fragmentShader:Cy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new Wn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},y0=class extends Di{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,g=null,u=null,d=null,c=null,f=null,x=typeof XRWebGLBinding<"u",m=new _0,p={},v=e.getContextAttributes(),y=null,_=null,b=[],S=[],E=new mt,M=null,w=null,R=new vn;R.viewport=new Ae;let P=new vn;P.viewport=new Ae;let C=[R,P],D=new Cc,N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let k=b[tt];return k===void 0&&(k=new Xr,b[tt]=k),k.getTargetRaySpace()},this.getControllerGrip=function(tt){let k=b[tt];return k===void 0&&(k=new Xr,b[tt]=k),k.getGripSpace()},this.getHand=function(tt){let k=b[tt];return k===void 0&&(k=new Xr,b[tt]=k),k.getHandSpace()};function X(tt){let k=S.indexOf(tt.inputSource);if(k===-1)return;let et=b[k];et!==void 0&&(et.update(tt.inputSource,tt.frame,h||o),et.dispatchEvent({type:tt.type,data:tt.inputSource}))}function W(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",st);for(let tt=0;tt<b.length;tt++){let k=S[tt];k!==null&&(S[tt]=null,b[tt].disconnect(k))}N=null,B=null,m.reset();for(let tt in p)delete p[tt];if(t.setRenderTarget(y),c=null,d=null,u=null,s=null,_=null,Ut.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(E.width,E.height,!1),w!==null){let tt=w.camera;tt.fov=w.fov,tt.zoom=w.zoom,tt.updateProjectionMatrix(),w=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,i.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,i.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(tt){h=tt},this.getBaseLayer=function(){return d!==null?d:c},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",W),s.addEventListener("inputsourceschange",st),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let et=null,ot=null,xt=null;v.depth&&(xt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=v.stencil?Oi:Li,ot=v.stencil?Ns:vi);let Ct={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ct),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Ve(d.textureWidth,d.textureHeight,{format:yn,type:_n,depthTexture:new Ui(d.textureWidth,d.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let et={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};c=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:c}),t.setPixelRatio(1),t.setSize(c.framebufferWidth,c.framebufferHeight,!1),_=new Ve(c.framebufferWidth,c.framebufferHeight,{format:yn,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),Ut.setContext(s),Ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function st(tt){for(let k=0;k<tt.removed.length;k++){let et=tt.removed[k],ot=S.indexOf(et);ot>=0&&(S[ot]=null,b[ot].disconnect(et))}for(let k=0;k<tt.added.length;k++){let et=tt.added[k],ot=S.indexOf(et);if(ot===-1){for(let Ct=0;Ct<b.length;Ct++)if(Ct>=S.length){S.push(et),ot=Ct;break}else if(S[Ct]===null){S[Ct]=et,ot=Ct;break}if(ot===-1)break}let xt=b[ot];xt&&xt.connect(et)}}let V=new O,$=new O;function j(tt,k,et){V.setFromMatrixPosition(k.matrixWorld),$.setFromMatrixPosition(et.matrixWorld);let ot=V.distanceTo($),xt=k.projectionMatrix.elements,Ct=et.projectionMatrix.elements,jt=xt[14]/(xt[10]-1),Q=xt[14]/(xt[10]+1),dt=(xt[9]+1)/xt[5],pt=(xt[9]-1)/xt[5],U=(xt[8]-1)/xt[0],Y=(Ct[8]+1)/Ct[0],rt=jt*U,ct=jt*Y,vt=ot/(-U+Y),Pt=vt*-U;if(k.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(Pt),tt.translateZ(vt),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),xt[10]===-1)tt.projectionMatrix.copy(k.projectionMatrix),tt.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{let F=jt+vt,Kt=Q+vt,Gt=rt-Pt,L=ct+(ot-Pt),T=dt*Q/Kt*F,G=pt*Q/Kt*F;tt.projectionMatrix.makePerspective(Gt,L,T,G,F,Kt),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function at(tt,k){k===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(k.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let k=tt.near,et=tt.far;m.texture!==null&&(m.depthNear>0&&(k=m.depthNear),m.depthFar>0&&(et=m.depthFar)),D.near=P.near=R.near=k,D.far=P.far=R.far=et,(N!==D.near||B!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),N=D.near,B=D.far),D.layers.mask=tt.layers.mask|6,R.layers.mask=D.layers.mask&-5,P.layers.mask=D.layers.mask&-3;let ot=tt.parent,xt=D.cameras;at(D,ot);for(let Ct=0;Ct<xt.length;Ct++)at(xt[Ct],ot);xt.length===2?j(D,R,P):D.projectionMatrix.copy(R.projectionMatrix),w===null&&tt.isPerspectiveCamera&&(w={camera:tt,fov:tt.fov,zoom:tt.zoom}),bt(tt,D,ot)};function bt(tt,k,et){et===null?tt.matrix.copy(k.matrixWorld):(tt.matrix.copy(et.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(k.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(k.projectionMatrix),tt.projectionMatrixInverse.copy(k.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=ec*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&c===null))return l},this.setFoveation=function(tt){l=tt,d!==null&&(d.fixedFoveation=tt),c!==null&&c.fixedFoveation!==void 0&&(c.fixedFoveation=tt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(tt){return p[tt]};let ft=null;function Bt(tt,k){if(g=k.getViewerPose(h||o),f=k,g!==null){let et=g.views;c!==null&&(t.setRenderTargetFramebuffer(_,c.framebuffer),t.setRenderTarget(_));let ot=!1;et.length!==D.cameras.length&&(D.cameras.length=0,ot=!0);for(let Q=0;Q<et.length;Q++){let dt=et[Q],pt=null;if(c!==null)pt=c.getViewport(dt);else{let Y=u.getViewSubImage(d,dt);pt=Y.viewport,Q===0&&(t.setRenderTargetTextures(_,Y.colorTexture,Y.depthStencilTexture),t.setRenderTarget(_))}let U=C[Q];U===void 0&&(U=new vn,U.layers.enable(Q),U.viewport=new Ae,C[Q]=U),U.matrix.fromArray(dt.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(dt.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(pt.x,pt.y,pt.width,pt.height),Q===0&&(D.matrix.copy(U.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ot===!0&&D.cameras.push(U)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Q=u.getDepthInformation(et[0]);Q&&Q.isValid&&Q.texture&&m.init(Q,s.renderState)}if(xt&&xt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let Q=0;Q<et.length;Q++){let dt=et[Q].camera;if(dt){let pt=p[dt];pt||(pt=new ra,p[dt]=pt);let U=u.getCameraImage(dt);pt.sourceTexture=U}}}}for(let et=0;et<b.length;et++){let ot=S[et],xt=b[et];ot!==null&&xt!==void 0&&xt.update(ot,k,h||o)}ft&&ft(tt,k),k.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:k}),f=null}let Ut=new tp;Ut.setAnimationLoop(Bt),this.setAnimationLoop=function(tt){ft=tt},this.dispose=function(){}}},Py=new Jt,op=new ae;op.set(-1,0,0,0,1,0,0,0,1);function Iy(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,n0(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,y,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),g(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&c(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),f(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,y):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===je&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===je&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(Py.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(op),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function g(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function c(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ly(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,b){let S=b.program;i.uniformBlockBinding(_,S)}function h(_,b){let S=s[_.id];S===void 0&&(m(_),S=g(_),s[_.id]=S,_.addEventListener("dispose",v));let E=b.program;i.updateUBOMapping(_,E);let M=t.render.frame;r[_.id]!==M&&(d(_),r[_.id]=M)}function g(_){let b=u();_.__bindingPointIndex=b;let S=n.createBuffer(),E=_.__size,M=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,E,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,S),S}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return ne("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let b=s[_.id],S=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let M=0,w=S.length;M<w;M++){let R=S[M];if(Array.isArray(R))for(let P=0,C=R.length;P<C;P++)c(R[P],M,P,E);else c(R,M,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(_,b,S,E){if(x(_,b,S,E)===!0){let M=_.__offset,w=_.value;if(Array.isArray(w)){let R=0;for(let P=0;P<w.length;P++){let C=w[P],D=p(C);f(C,_.__data,R),typeof C!="number"&&typeof C!="boolean"&&!C.isMatrix3&&!ArrayBuffer.isView(C)&&(R+=D.storage/Float32Array.BYTES_PER_ELEMENT)}}else f(w,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,_.__data)}}function f(_,b,S){typeof _=="number"||typeof _=="boolean"?b[0]=_:_.isMatrix3?(b[0]=_.elements[0],b[1]=_.elements[1],b[2]=_.elements[2],b[3]=0,b[4]=_.elements[3],b[5]=_.elements[4],b[6]=_.elements[5],b[7]=0,b[8]=_.elements[6],b[9]=_.elements[7],b[10]=_.elements[8],b[11]=0):ArrayBuffer.isView(_)?b.set(new _.constructor(_.buffer,_.byteOffset,b.length)):_.toArray(b,S)}function x(_,b,S,E){let M=_.value,w=b+"_"+S;if(E[w]===void 0)return typeof M=="number"||typeof M=="boolean"?E[w]=M:ArrayBuffer.isView(M)?E[w]=M.slice():E[w]=M.clone(),!0;{let R=E[w];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return E[w]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function m(_){let b=_.uniforms,S=0,E=16;for(let w=0,R=b.length;w<R;w++){let P=Array.isArray(b[w])?b[w]:[b[w]];for(let C=0,D=P.length;C<D;C++){let N=P[C],B=Array.isArray(N.value)?N.value:[N.value];for(let X=0,W=B.length;X<W;X++){let st=B[X],V=p(st),$=S%E,j=$%V.boundary,at=$+j;S+=j,at!==0&&E-at<V.storage&&(S+=E-at),N.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=S,S+=V.storage}}}let M=S%E;return M>0&&(S+=E-M),_.__size=S,_.__cache={},this}function p(_){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",_),b}function v(_){let b=_.target;b.removeEventListener("dispose",v);let S=o.indexOf(b.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function y(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:h,dispose:y}}var Dy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bi=null;function Ny(){return Bi===null&&(Bi=new Ni(Dy,16,16,Us,ln),Bi.name="DFG_LUT",Bi.minFilter=Je,Bi.magFilter=Je,Bi.wrapS=Ii,Bi.wrapT=Ii,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}var Sh=class{constructor(t={}){let{canvas:e=Mf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:c=_n}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let x=c,m=new Set([Hc,zc,kc]),p=new Set([_n,vi,co,Ns,Oc,Bc]),v=new Uint32Array(4),y=new Int32Array(4),_=new O,b=null,S=null,E=[],M=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,C=null,D=null,N=null,B=null;this._outputColorSpace=hn;let X=0,W=0,st=null,V=-1,$=null,j=new Ae,at=new Ae,bt=null,ft=new zt(0),Bt=0,Ut=e.width,tt=e.height,k=1,et=null,ot=null,xt=new Ae(0,0,Ut,tt),Ct=new Ae(0,0,Ut,tt),jt=!1,Q=new $r,dt=!1,pt=!1,U=new Jt,Y=new O,rt=new Ae,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function Pt(){return st===null?k:1}let F=i;function Kt(I,z){return e.getContext(I,z)}let Gt,L,T,G,q,nt,_t,Mt,lt,ut,Tt,Ft,wt,St,kt,Xt,ee,H,Rt,ht,At,Dt,gt;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:g,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",se,!1),e.addEventListener("webglcontextrestored",fe,!1),e.addEventListener("webglcontextcreationerror",pn,!1),F===null){let z="webgl2";if(F=Kt(z,I),F===null)throw Kt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}yt()}catch(I){throw e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",pn,!1),ne("WebGLRenderer: "+I.message),I}function yt(){Gt=new Hv(F),Gt.init(),At=new Ay(F,Gt),L=new Iv(F,Gt,t,At),T=new Ey(F,Gt),L.reversedDepthBuffer&&d&&T.buffers.depth.setReversed(!0),D=F.createFramebuffer(),N=F.createFramebuffer(),B=F.createFramebuffer(),G=new Wv(F),q=new uy,nt=new Ty(F,Gt,T,q,L,At,G),_t=new zv(R),Mt=new qg(F),Dt=new Cv(F,Mt),lt=new Vv(F,Mt,G,Dt),ut=new qv(F,lt,Mt,Dt,G),H=new Xv(F,L,nt),kt=new Lv(q),Tt=new hy(R,_t,Gt,L,Dt,kt),Ft=new Iy(R,q),wt=new fy,St=new _y(Gt),ee=new Rv(R,_t,T,ut,f,l),Xt=new wy(R,ut,L),gt=new Ly(F,G,L,T),Rt=new Pv(F,Gt,G),ht=new Gv(F,Gt,G),G.programs=Tt.programs,R.capabilities=L,R.extensions=Gt,R.properties=q,R.renderLists=wt,R.shadowMap=Xt,R.state=T,R.info=G}x!==_n&&(w=new Yv(x,e.width,e.height,a,s,r));let Et=new y0(R,F);this.xr=Et,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let I=Gt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Gt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(I){I!==void 0&&(k=I,this.setSize(Ut,tt,!1))},this.getSize=function(I){return I.set(Ut,tt)},this.setSize=function(I,z,it=!0){if(Et.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ut=I,tt=z,e.width=Math.floor(I*k),e.height=Math.floor(z*k),it===!0&&(e.style.width=I+"px",e.style.height=z+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,I,z)},this.getDrawingBufferSize=function(I){return I.set(Ut*k,tt*k).floor()},this.setDrawingBufferSize=function(I,z,it){Ut=I,tt=z,k=it,e.width=Math.floor(I*it),e.height=Math.floor(z*it),this.setViewport(0,0,I,z)},this.setEffects=function(I){if(x===_n){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let z=0;z<I.length;z++)if(I[z].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(j)},this.getViewport=function(I){return I.copy(xt)},this.setViewport=function(I,z,it,Z){I.isVector4?xt.set(I.x,I.y,I.z,I.w):xt.set(I,z,it,Z),T.viewport(j.copy(xt).multiplyScalar(k).round())},this.getScissor=function(I){return I.copy(Ct)},this.setScissor=function(I,z,it,Z){I.isVector4?Ct.set(I.x,I.y,I.z,I.w):Ct.set(I,z,it,Z),T.scissor(at.copy(Ct).multiplyScalar(k).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(I){T.setScissorTest(jt=I)},this.setOpaqueSort=function(I){et=I},this.setTransparentSort=function(I){ot=I},this.getClearColor=function(I){return I.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(I=!0,z=!0,it=!0){let Z=0;if(I){let J=!1;if(st!==null){let Nt=st.texture.format;J=m.has(Nt)}if(J){let Nt=st.texture.type,Wt=p.has(Nt),Lt=ee.getClearColor(),$t=ee.getClearAlpha(),Zt=Lt.r,ce=Lt.g,me=Lt.b;Wt?(v[0]=Zt,v[1]=ce,v[2]=me,v[3]=$t,F.clearBufferuiv(F.COLOR,0,v)):(y[0]=Zt,y[1]=ce,y[2]=me,y[3]=$t,F.clearBufferiv(F.COLOR,0,y))}else Z|=F.COLOR_BUFFER_BIT}z&&(Z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(Z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&F.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),C=I},this.dispose=function(){e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",pn,!1),ee.dispose(),wt.dispose(),St.dispose(),q.dispose(),_t.dispose(),ut.dispose(),Dt.dispose(),gt.dispose(),Tt.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",Ti),Et.removeEventListener("sessionend",Ji),hi.stop()};function se(I){I.preventDefault(),t0("WebGLRenderer: Context Lost."),P=!0}function fe(){t0("WebGLRenderer: Context Restored."),P=!1;let I=G.autoReset,z=Xt.enabled,it=Xt.autoUpdate,Z=Xt.needsUpdate,J=Xt.type;yt(),G.autoReset=I,Xt.enabled=z,Xt.autoUpdate=it,Xt.needsUpdate=Z,Xt.type=J}function pn(I){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function An(I){let z=I.target;z.removeEventListener("dispose",An),ko(z)}function ko(I){Qh(I),q.remove(I)}function Qh(I){let z=q.get(I).programs;z!==void 0&&(z.forEach(function(it){Tt.releaseProgram(it)}),I.isShaderMaterial&&Tt.releaseShaderCache(I))}this.renderBufferDirect=function(I,z,it,Z,J,Nt){z===null&&(z=ct);let Wt=J.isMesh&&J.matrixWorld.determinantAffine()<0,Lt=Nm(I,z,it,Z,J);T.setMaterial(Z,Wt);let $t=it.index,Zt=1;if(Z.wireframe===!0){if($t=lt.getWireframeAttribute(it),$t===void 0)return;Zt=2}let ce=it.drawRange,me=it.attributes.position,Yt=ce.start*Zt,Te=(ce.start+ce.count)*Zt;Nt!==null&&(Yt=Math.max(Yt,Nt.start*Zt),Te=Math.min(Te,(Nt.start+Nt.count)*Zt)),$t!==null?(Yt=Math.max(Yt,0),Te=Math.min(Te,$t.count)):me!=null&&(Yt=Math.max(Yt,0),Te=Math.min(Te,me.count));let qe=Te-Yt;if(qe<0||qe===1/0)return;Dt.setup(J,Z,Lt,it,$t);let De,Ce=Rt;if($t!==null&&(De=Mt.get($t),Ce=ht,Ce.setIndex(De)),J.isMesh)Z.wireframe===!0?(T.setLineWidth(Z.wireframeLinewidth*Pt()),Ce.setMode(F.LINES)):Ce.setMode(F.TRIANGLES);else if(J.isLine){let mn=Z.linewidth;mn===void 0&&(mn=1),T.setLineWidth(mn*Pt()),J.isLineSegments?Ce.setMode(F.LINES):J.isLineLoop?Ce.setMode(F.LINE_LOOP):Ce.setMode(F.LINE_STRIP)}else J.isPoints?Ce.setMode(F.POINTS):J.isSprite&&Ce.setMode(F.TRIANGLES);if(J.isBatchedMesh)if(Gt.get("WEBGL_multi_draw"))Ce.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let mn=J._multiDrawStarts,Vt=J._multiDrawCounts,Rn=J._multiDrawCount,be=$t?Mt.get($t).bytesPerElement:1,Kn=q.get(Z).currentProgram.getUniforms();for(let Ci=0;Ci<Rn;Ci++)Kn.setValue(F,"_gl_DrawID",Ci),Ce.render(mn[Ci]/be,Vt[Ci])}else if(J.isInstancedMesh)Ce.renderInstances(Yt,qe,J.count);else if(it.isInstancedBufferGeometry){let mn=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Vt=Math.min(it.instanceCount,mn);Ce.renderInstances(Yt,qe,Vt)}else Ce.render(Yt,qe)};function Mr(I,z,it,Z){C!==null&&I.isNodeMaterial&&C.setObject(Z,I),dt===!0&&kt.setState(I,it,!1),I.transparent===!0&&I.side===Ye&&I.forceSinglePass===!1?(I.side=je,I.needsUpdate=!0,Ri(I,z,Z),I.side=Ls,I.needsUpdate=!0,Ri(I,z,Z),I.side=Ye):Ri(I,z,Z)}this.compile=function(I,z,it=null){it===null&&(it=I),C!==null&&C.renderStart(I,z,it),S=St.get(it),S.init(z),M.push(S),it.traverseVisible(function(J){J.isLight&&J.layers.test(z.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),I!==it&&I.traverseVisible(function(J){J.isLight&&J.layers.test(z.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),S.setupLights(),C!==null&&C.updateLights(S.state.lightsArray),pt=this.localClippingEnabled,dt=kt.init(this.clippingPlanes,pt),dt===!0&&kt.setGlobalState(this.clippingPlanes,z),C!==null&&Xt.render(S.state.shadowsArray,it,z);let Z=new Set;return I.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Nt=J.material;if(Nt)if(Array.isArray(Nt))for(let Wt=0;Wt<Nt.length;Wt++){let Lt=Nt[Wt];Mr(Lt,it,z,J),Z.add(Lt)}else Mr(Nt,it,z,J),Z.add(Nt)}),S=M.pop(),C!==null&&C.renderEnd(),Z},this.compileAsync=function(I,z,it=null){let Z=this.compile(I,z,it);return new Promise(J=>{function Nt(){if(Z.forEach(function(Wt){let $t=q.get(Wt).currentProgram;($t===void 0||$t.isReady())&&Z.delete(Wt)}),Z.size===0){J(I);return}setTimeout(Nt,10)}Gt.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let Ei=null;function Zi(I){Ei&&Ei(I)}function Ti(){hi.stop()}function Ji(){hi.start()}let hi=new tp;hi.setAnimationLoop(Zi),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(I){Ei=I,Et.setAnimationLoop(I),I===null?hi.stop():hi.start()},Et.addEventListener("sessionstart",Ti),Et.addEventListener("sessionend",Ji),this.render=function(I,z){if(z!==void 0&&z.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;C!==null&&C.renderStart(I,z);let it=Et.enabled===!0&&Et.isPresenting===!0,Z=w!==null&&(st===null||it)&&w.begin(R,st);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(z),z=Et.getCamera()),I.isScene===!0&&I.onBeforeRender(R,I,z,st),S=St.get(I,M.length),S.init(z),S.state.textureUnits=nt.getTextureUnits(),M.push(S),U.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Q.setFromProjectionMatrix(U,mi,z.reversedDepth),pt=this.localClippingEnabled,dt=kt.init(this.clippingPlanes,pt),b=wt.get(I,E.length),b.init(),E.push(b),Et.enabled===!0&&Et.isPresenting===!0){let Wt=R.xr.getDepthSensingMesh();Wt!==null&&$s(Wt,z,-1/0,R.sortObjects)}$s(I,z,0,R.sortObjects),b.finish(),C!==null&&C.updateLights(S.state.lightsArray),R.sortObjects===!0&&b.sort(et,ot),vt=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,vt&&ee.addToRenderList(b,I),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),dt===!0&&kt.beginShadows();let J=S.state.shadowsArray;if(Xt.render(J,I,z),dt===!0&&kt.endShadows(),(Z&&w.hasRenderPass())===!1){let Wt=b.opaque,Lt=b.transmissive;if(S.setupLights(),z.isArrayCamera){let $t=z.cameras;if(Lt.length>0)for(let Zt=0,ce=$t.length;Zt<ce;Zt++){let me=$t[Zt];Jn(Wt,Lt,I,me)}vt&&ee.render(I);for(let Zt=0,ce=$t.length;Zt<ce;Zt++){let me=$t[Zt];Sr(b,I,me,me.viewport)}}else Lt.length>0&&Jn(Wt,Lt,I,z),vt&&ee.render(I),Sr(b,I,z)}st!==null&&W===0&&(nt.updateMultisampleRenderTarget(st),nt.updateRenderTargetMipmap(st)),Z&&w.end(R),I.isScene===!0&&I.onAfterRender(R,I,z),Dt.resetDefaultState(),V=-1,$=null,M.pop(),M.length>0?(S=M[M.length-1],nt.setTextureUnits(S.state.textureUnits),dt===!0&&kt.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,E.pop(),E.length>0?b=E[E.length-1]:b=null,C!==null&&C.renderEnd()};function $s(I,z,it,Z){if(I.visible===!1)return;if(I.layers.test(z.layers)){if(I.isGroup)it=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(z);else if(I.isLightProbeGrid)S.pushLightProbeGrid(I);else if(I.isLight)S.pushLight(I),I.castShadow&&S.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||I.intersectsFrustum(Q)){Z&&rt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(U);let Wt=ut.update(I),Lt=I.material;Lt.visible&&b.push(I,Wt,Lt,it,rt.z,null,z)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||I.intersectsFrustum(Q))){let Wt=ut.update(I),Lt=I.material;if(Z&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),rt.copy(I.boundingSphere.center)):(Wt.boundingSphere===null&&Wt.computeBoundingSphere(),rt.copy(Wt.boundingSphere.center)),rt.applyMatrix4(I.matrixWorld).applyMatrix4(U)),Array.isArray(Lt)){let $t=Wt.groups;for(let Zt=0,ce=$t.length;Zt<ce;Zt++){let me=$t[Zt],Yt=Lt[me.materialIndex];Yt&&Yt.visible&&b.push(I,Wt,Yt,it,rt.z,me,z)}}else Lt.visible&&b.push(I,Wt,Lt,it,rt.z,null,z)}}let Nt=I.children;for(let Wt=0,Lt=Nt.length;Wt<Lt;Wt++)$s(Nt[Wt],z,it,Z)}function Sr(I,z,it,Z){let{opaque:J,transmissive:Nt,transparent:Wt}=I;S.setupLightsView(it),dt===!0&&kt.setGlobalState(R.clippingPlanes,it),Z&&T.viewport(j.copy(Z)),J.length>0&&Ai(J,z,it),Nt.length>0&&Ai(Nt,z,it),Wt.length>0&&Ai(Wt,z,it),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function Jn(I,z,it,Z){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Z.id]===void 0){let Yt=Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Z.id]=new Ve(1,1,{generateMipmaps:!0,type:Yt?ln:_n,minFilter:Fi,samples:Math.max(4,L.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let Nt=S.state.transmissionRenderTarget[Z.id],Wt=Z.viewport||j;Nt.setSize(Wt.z*R.transmissionResolutionScale,Wt.w*R.transmissionResolutionScale);let Lt=R.getRenderTarget(),$t=R.getActiveCubeFace(),Zt=R.getActiveMipmapLevel();R.setRenderTarget(Nt),R.getClearColor(ft),Bt=R.getClearAlpha(),Bt<1&&R.setClearColor(16777215,.5),R.clear(),vt&&ee.render(it);let ce=R.toneMapping;R.toneMapping=xi;let me=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),S.setupLightsView(Z),dt===!0&&kt.setGlobalState(R.clippingPlanes,Z),Ai(I,it,Z),nt.updateMultisampleRenderTarget(Nt),nt.updateRenderTargetMipmap(Nt),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Te=0,qe=z.length;Te<qe;Te++){let De=z[Te],{object:Ce,geometry:mn,material:Vt,group:Rn}=De;if(Vt.side===Ye&&Ce.layers.test(Z.layers)){let be=Vt.side;Vt.side=je,Vt.needsUpdate=!0,wr(Ce,it,Z,mn,Vt,Rn),Vt.side=be,Vt.needsUpdate=!0,Yt=!0}}Yt===!0&&(nt.updateMultisampleRenderTarget(Nt),nt.updateRenderTargetMipmap(Nt))}R.setRenderTarget(Lt,$t,Zt),R.setClearColor(ft,Bt),me!==void 0&&(Z.viewport=me),R.toneMapping=ce}function Ai(I,z,it){let Z=z.isScene===!0?z.overrideMaterial:null;for(let J=0,Nt=I.length;J<Nt;J++){let Wt=I[J],{object:Lt,geometry:$t,group:Zt}=Wt,ce=Wt.material;ce.allowOverride===!0&&Z!==null&&(ce=Z),Lt.layers.test(it.layers)&&wr(Lt,z,it,$t,ce,Zt)}}function wr(I,z,it,Z,J,Nt){C!==null&&J.isNodeMaterial&&C.setObject(I,J),I.onBeforeRender(R,z,it,Z,J,Nt),I.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),J.onBeforeRender(R,z,it,Z,I,Nt),J.transparent===!0&&J.side===Ye&&J.forceSinglePass===!1?(J.side=je,J.needsUpdate=!0,R.renderBufferDirect(it,z,Z,J,I,Nt),J.side=Ls,J.needsUpdate=!0,R.renderBufferDirect(it,z,Z,J,I,Nt),J.side=Ye):R.renderBufferDirect(it,z,Z,J,I,Nt),I.onAfterRender(R,z,it,Z,J,Nt)}function Ri(I,z,it){z.isScene!==!0&&(z=ct);let Z=q.get(I),J=S.state.lights,Nt=S.state.shadowsArray,Wt=J.state.version,Lt=Tt.getParameters(I,J.state,Nt,z,it,S.state.lightProbeGridArray),$t=Tt.getProgramCacheKey(Lt),Zt=Z.programs;Z.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?z.environment:null,Z.fog=z.fog;let ce=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;Z.envMap=_t.get(I.envMap||Z.environment,ce),Z.envMapRotation=Z.environment!==null&&I.envMap===null?z.environmentRotation:I.envMapRotation,Zt===void 0&&(I.addEventListener("dispose",An),Zt=new Map,Z.programs=Zt);let me=Zt.get($t);if(me!==void 0){if(Z.currentProgram===me&&Z.lightsStateVersion===Wt)return cd(I,Lt),me}else Lt.uniforms=Tt.getUniforms(I),C!==null&&I.isNodeMaterial&&C.build(I,it,Lt),I.onBeforeCompile(Lt,R),me=Tt.acquireProgram(Lt,$t),Zt.set($t,me),Z.uniforms=Lt.uniforms;let Yt=Z.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Yt.clippingPlanes=kt.uniform),cd(I,Lt),Z.needsLights=Fm(I),Z.lightsStateVersion=Wt,Z.needsLights&&(Yt.ambientLightColor.value=J.state.ambient,Yt.lightProbe.value=J.state.probe,Yt.sunLights.value=J.state.sun,Yt.sunLightShadows.value=J.state.sunShadow,Yt.directionalLights.value=J.state.directional,Yt.directionalLightShadows.value=J.state.directionalShadow,Yt.spotLights.value=J.state.spot,Yt.spotLightShadows.value=J.state.spotShadow,Yt.rectAreaLights.value=J.state.rectArea,Yt.ltc_1.value=J.state.rectAreaLTC1,Yt.ltc_2.value=J.state.rectAreaLTC2,Yt.pointLights.value=J.state.point,Yt.pointLightShadows.value=J.state.pointShadow,Yt.hemisphereLights.value=J.state.hemi,Yt.sunShadowMatrix.value=J.state.sunShadowMatrix,Yt.sunShadowCascade.value=J.state.sunShadowCascade,Yt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Yt.spotLightMatrix.value=J.state.spotLightMatrix,Yt.spotLightMap.value=J.state.spotLightMap,Yt.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.lightProbeGrid=S.state.lightProbeGridArray.length>0,Z.currentProgram=me,Z.uniformsList=null,me}function xs(I){if(I.uniformsList===null){let z=I.currentProgram.getUniforms();I.uniformsList=mo.seqWithValue(z.seq,I.uniforms)}return I.uniformsList}function cd(I,z){let it=q.get(I);it.outputColorSpace=z.outputColorSpace,it.batching=z.batching,it.batchingColor=z.batchingColor,it.instancing=z.instancing,it.instancingColor=z.instancingColor,it.instancingMorph=z.instancingMorph,it.skinning=z.skinning,it.morphTargets=z.morphTargets,it.morphNormals=z.morphNormals,it.morphColors=z.morphColors,it.morphTargetsCount=z.morphTargetsCount,it.numClippingPlanes=z.numClippingPlanes,it.numIntersection=z.numClipIntersection,it.vertexAlphas=z.vertexAlphas,it.vertexTangents=z.vertexTangents,it.toneMapping=z.toneMapping}function Dm(I,z){if(I.length===0)return null;if(I.length===1)return I[0].texture!==null?I[0]:null;_.setFromMatrixPosition(z.matrixWorld);for(let it=0,Z=I.length;it<Z;it++){let J=I[it];if(J.texture!==null&&J.boundingBox.containsPoint(_))return J}return null}function Nm(I,z,it,Z,J){z.isScene!==!0&&(z=ct),nt.resetTextureUnits();let Nt=z.fog,Wt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?z.environment:null,Lt=st===null?R.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:pe.workingColorSpace,$t=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Zt=_t.get(Z.envMap||Wt,$t),ce=Z.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,me=!!it.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Yt=!!it.morphAttributes.position,Te=!!it.morphAttributes.normal,qe=!!it.morphAttributes.color,De=xi;Z.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(De=R.toneMapping);let Ce=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,mn=Ce!==void 0?Ce.length:0,Vt=q.get(Z),Rn=S.state.lights;if(dt===!0&&(pt===!0||I!==$)){let Le=I===$&&Z.id===V;kt.setState(Z,I,Le)}let be=!1;Z.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Rn.state.version||Vt.outputColorSpace!==Lt||J.isBatchedMesh&&Vt.batching===!1||!J.isBatchedMesh&&Vt.batching===!0||J.isBatchedMesh&&Vt.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Vt.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Vt.instancing===!1||!J.isInstancedMesh&&Vt.instancing===!0||J.isSkinnedMesh&&Vt.skinning===!1||!J.isSkinnedMesh&&Vt.skinning===!0||J.isInstancedMesh&&Vt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Vt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Vt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Vt.instancingMorph===!1&&J.morphTexture!==null||Vt.envMap!==Zt||Z.fog===!0&&Vt.fog!==Nt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==kt.numPlanes||Vt.numIntersection!==kt.numIntersection)||Vt.vertexAlphas!==ce||Vt.vertexTangents!==me||Vt.morphTargets!==Yt||Vt.morphNormals!==Te||Vt.morphColors!==qe||Vt.toneMapping!==De||Vt.morphTargetsCount!==mn||!!Vt.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(be=!0):(be=!0,Vt.__version=Z.version);let Kn=Vt.currentProgram;be===!0&&(Kn=Ri(Z,z,J),C&&Z.isNodeMaterial&&C.onUpdateProgram(Z,Kn,Vt));let Ci=!1,vs=!1,Er=!1,Re=Kn.getUniforms(),ze=Vt.uniforms;if(T.useProgram(Kn.program)&&(Ci=!0,vs=!0,Er=!0),Z.id!==V&&(V=Z.id,vs=!0),Vt.needsLights){let Le=Dm(S.state.lightProbeGridArray,J);Vt.lightProbeGrid!==Le&&(Vt.lightProbeGrid=Le,vs=!0)}if(Ci||$!==I){T.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Re.setValue(F,"projectionMatrix",I.projectionMatrix),Re.setValue(F,"viewMatrix",I.matrixWorldInverse);let ys=Re.map.cameraPosition;ys!==void 0&&ys.setValue(F,Y.setFromMatrixPosition(I.matrixWorld)),L.logarithmicDepthBuffer&&Re.setValue(F,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Re.setValue(F,"isOrthographic",I.isOrthographicCamera===!0),$!==I&&($=I,vs=!0,Er=!0)}if(Vt.needsLights&&(Rn.state.sunShadowMap.length>0&&Re.setValue(F,"sunShadowMap",Rn.state.sunShadowMap,nt),Rn.state.directionalShadowMap.length>0&&Re.setValue(F,"directionalShadowMap",Rn.state.directionalShadowMap,nt),Rn.state.spotShadowMap.length>0&&Re.setValue(F,"spotShadowMap",Rn.state.spotShadowMap,nt),Rn.state.pointShadowMap.length>0&&Re.setValue(F,"pointShadowMap",Rn.state.pointShadowMap,nt)),J.isSkinnedMesh){Re.setOptional(F,J,"bindMatrix"),Re.setOptional(F,J,"bindMatrixInverse");let Le=J.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),Re.setValue(F,"boneTexture",Le.boneTexture,nt))}J.isBatchedMesh&&(Re.setOptional(F,J,"batchingTexture"),Re.setValue(F,"batchingTexture",J._matricesTexture,nt),Re.setOptional(F,J,"batchingIdTexture"),Re.setValue(F,"batchingIdTexture",J._indirectTexture,nt),Re.setOptional(F,J,"batchingColorTexture"),J._colorsTexture!==null&&Re.setValue(F,"batchingColorTexture",J._colorsTexture,nt));let _s=it.morphAttributes;if((_s.position!==void 0||_s.normal!==void 0||_s.color!==void 0)&&H.update(J,it,Kn),(vs||Vt.receiveShadow!==J.receiveShadow)&&(Vt.receiveShadow=J.receiveShadow,Re.setValue(F,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&z.environment!==null&&(ze.envMapIntensity.value=z.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=Ny()),vs){if(Re.setValue(F,"toneMappingExposure",R.toneMappingExposure),Vt.needsLights&&Um(ze,Er),Nt&&Z.fog===!0&&Ft.refreshFogUniforms(ze,Nt),Ft.refreshMaterialUniforms(ze,Z,k,tt,S.state.transmissionRenderTarget[I.id]),Vt.needsLights&&Vt.lightProbeGrid){let Le=Vt.lightProbeGrid;ze.probesSH.value=Le.texture,ze.probesMin.value.copy(Le.boundingBox.min),ze.probesMax.value.copy(Le.boundingBox.max),ze.probesResolution.value.copy(Le.resolution)}mo.upload(F,xs(Vt),ze,nt)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(mo.upload(F,xs(Vt),ze,nt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Re.setValue(F,"center",J.center),Re.setValue(F,"modelViewMatrix",J.modelViewMatrix),Re.setValue(F,"normalMatrix",J.normalMatrix),Re.setValue(F,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let Le=Z.uniformsGroups;for(let ys=0,Tr=Le.length;ys<Tr;ys++){let ud=Le[ys];gt.update(ud,Kn),gt.bind(ud,Kn)}}return Kn}function Um(I,z){I.ambientLightColor.needsUpdate=z,I.lightProbe.needsUpdate=z,I.sunLights.needsUpdate=z,I.sunLightShadows.needsUpdate=z,I.directionalLights.needsUpdate=z,I.directionalLightShadows.needsUpdate=z,I.pointLights.needsUpdate=z,I.pointLightShadows.needsUpdate=z,I.spotLights.needsUpdate=z,I.spotLightShadows.needsUpdate=z,I.rectAreaLights.needsUpdate=z,I.hemisphereLights.needsUpdate=z}function Fm(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(I,z,it){let Z=q.get(I);Z.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),q.get(I.texture).__webglTexture=z,q.get(I.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:it,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,z){let it=q.get(I);it.__webglFramebuffer=z,it.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(I,z=0,it=0){st=I,X=z,W=it;let Z=null,J=!1,Nt=!1;if(I){let Lt=q.get(I);if(Lt.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(F.FRAMEBUFFER,Lt.__webglFramebuffer),j.copy(I.viewport),at.copy(I.scissor),bt=I.scissorTest,T.viewport(j),T.scissor(at),T.setScissorTest(bt),V=-1;return}else if(Lt.__webglFramebuffer===void 0)nt.setupRenderTarget(I);else if(Lt.__hasExternalTextures)nt.rebindTextures(I,q.get(I.texture).__webglTexture,q.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let ce=I.depthTexture;if(Lt.__boundDepthTexture!==ce){if(ce!==null&&q.has(ce)&&(I.width!==ce.image.width||I.height!==ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(I)}}let $t=I.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Nt=!0);let Zt=q.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Zt[z])?Z=Zt[z][it]:Z=Zt[z],J=!0):I.samples>0&&nt.useMultisampledRTT(I)===!1?Z=q.get(I).__webglMultisampledFramebuffer:Array.isArray(Zt)?Z=Zt[it]:Z=Zt,j.copy(I.viewport),at.copy(I.scissor),bt=I.scissorTest}else j.copy(xt).multiplyScalar(k).floor(),at.copy(Ct).multiplyScalar(k).floor(),bt=jt;if(it!==0&&(Z=D),T.bindFramebuffer(F.FRAMEBUFFER,Z)&&T.drawBuffers(I,Z),T.viewport(j),T.scissor(at),T.setScissorTest(bt),J){let Lt=q.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+z,Lt.__webglTexture,it)}else if(Nt){let Lt=z;for(let $t=0;$t<I.textures.length;$t++){let Zt=q.get(I.textures[$t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+$t,Zt.__webglTexture,it,Lt)}}else if(I!==null&&it!==0){let Lt=q.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Lt.__webglTexture,it)}V=-1};function hd(I){let z=q.get(I);return(z.__readFormat!==I.format||z.__readType!==I.type)&&(z.__readFormat=I.format,z.__readType=I.type,z.__formatReadable=L.textureFormatReadable(I.format),z.__typeReadable=L.textureTypeReadable(I.type)),z}this.readRenderTargetPixels=function(I,z,it,Z,J,Nt,Wt,Lt=0){if(!(I&&I.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=q.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Wt!==void 0&&($t=$t[Wt]),$t){T.bindFramebuffer(F.FRAMEBUFFER,$t);try{let Zt=I.textures[Lt],ce=Zt.format,me=Zt.type;I.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Lt);let Yt=hd(Zt);if(Yt.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=I.width-Z&&it>=0&&it<=I.height-J&&F.readPixels(z,it,Z,J,At.convert(ce),At.convert(me),Nt)}finally{let Zt=st!==null?q.get(st).__webglFramebuffer:null;T.bindFramebuffer(F.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(I,z,it,Z,J,Nt,Wt,Lt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=q.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Wt!==void 0&&($t=$t[Wt]),$t)if(z>=0&&z<=I.width-Z&&it>=0&&it<=I.height-J){T.bindFramebuffer(F.FRAMEBUFFER,$t);let Zt=I.textures[Lt],ce=Zt.format,me=Zt.type;I.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Lt);let Yt=hd(Zt);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Te),F.bufferData(F.PIXEL_PACK_BUFFER,Nt.byteLength,F.STREAM_READ),F.readPixels(z,it,Z,J,At.convert(ce),At.convert(me),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let qe=st!==null?q.get(st).__webglFramebuffer:null;T.bindFramebuffer(F.FRAMEBUFFER,qe);let De=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await wf(F,De,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Te),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Nt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Te),F.deleteSync(De),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,z=null,it=0){let Z=Math.pow(2,-it),J=Math.floor(I.image.width*Z),Nt=Math.floor(I.image.height*Z),Wt=z!==null?z.x:0,Lt=z!==null?z.y:0;nt.setTexture2D(I,0),F.copyTexSubImage2D(F.TEXTURE_2D,it,0,0,Wt,Lt,J,Nt),T.unbindTexture()},this.copyTextureToTexture=function(I,z,it=null,Z=null,J=0,Nt=0){let Wt,Lt,$t,Zt,ce,me,Yt,Te,qe,De=I.isCompressedTexture?I.mipmaps[Nt]:I.image;if(it!==null)Wt=it.max.x-it.min.x,Lt=it.max.y-it.min.y,$t=it.isBox3?it.max.z-it.min.z:1,Zt=it.min.x,ce=it.min.y,me=it.isBox3?it.min.z:0;else{let ze=Math.pow(2,-J);Wt=Math.floor(De.width*ze),Lt=Math.floor(De.height*ze),I.isDataArrayTexture?$t=De.depth:I.isData3DTexture?$t=Math.floor(De.depth*ze):$t=1,Zt=0,ce=0,me=0}Z!==null?(Yt=Z.x,Te=Z.y,qe=Z.z):(Yt=0,Te=0,qe=0);let Ce=At.convert(z.format),mn=At.convert(z.type),Vt;z.isData3DTexture?(nt.setTexture3D(z,0),Vt=F.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(nt.setTexture2DArray(z,0),Vt=F.TEXTURE_2D_ARRAY):(nt.setTexture2D(z,0),Vt=F.TEXTURE_2D),T.activeTexture(F.TEXTURE0),T.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,z.flipY),T.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),T.pixelStorei(F.UNPACK_ALIGNMENT,z.unpackAlignment);let Rn=T.getParameter(F.UNPACK_ROW_LENGTH),be=T.getParameter(F.UNPACK_IMAGE_HEIGHT),Kn=T.getParameter(F.UNPACK_SKIP_PIXELS),Ci=T.getParameter(F.UNPACK_SKIP_ROWS),vs=T.getParameter(F.UNPACK_SKIP_IMAGES);T.pixelStorei(F.UNPACK_ROW_LENGTH,De.width),T.pixelStorei(F.UNPACK_IMAGE_HEIGHT,De.height),T.pixelStorei(F.UNPACK_SKIP_PIXELS,Zt),T.pixelStorei(F.UNPACK_SKIP_ROWS,ce),T.pixelStorei(F.UNPACK_SKIP_IMAGES,me);let Er=I.isDataArrayTexture||I.isData3DTexture,Re=z.isDataArrayTexture||z.isData3DTexture;if(I.isDepthTexture){let ze=q.get(I),_s=q.get(z),Le=q.get(ze.__renderTarget),ys=q.get(_s.__renderTarget);T.bindFramebuffer(F.READ_FRAMEBUFFER,Le.__webglFramebuffer),T.bindFramebuffer(F.DRAW_FRAMEBUFFER,ys.__webglFramebuffer);for(let Tr=0;Tr<$t;Tr++)Er&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,q.get(I).__webglTexture,J,me+Tr),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,q.get(z).__webglTexture,Nt,qe+Tr)),F.blitFramebuffer(Zt,ce,Wt,Lt,Yt,Te,Wt,Lt,F.DEPTH_BUFFER_BIT,F.NEAREST);T.bindFramebuffer(F.READ_FRAMEBUFFER,null),T.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(J!==0||I.isRenderTargetTexture||q.has(I)){let ze=q.get(I),_s=q.get(z);T.bindFramebuffer(F.READ_FRAMEBUFFER,N),T.bindFramebuffer(F.DRAW_FRAMEBUFFER,B);for(let Le=0;Le<$t;Le++)Er?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ze.__webglTexture,J,me+Le):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ze.__webglTexture,J),Re?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,_s.__webglTexture,Nt,qe+Le):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_s.__webglTexture,Nt),J!==0?F.blitFramebuffer(Zt,ce,Wt,Lt,Yt,Te,Wt,Lt,F.COLOR_BUFFER_BIT,F.NEAREST):Re?F.copyTexSubImage3D(Vt,Nt,Yt,Te,qe+Le,Zt,ce,Wt,Lt):F.copyTexSubImage2D(Vt,Nt,Yt,Te,Zt,ce,Wt,Lt);T.bindFramebuffer(F.READ_FRAMEBUFFER,null),T.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Re?I.isDataTexture||I.isData3DTexture?F.texSubImage3D(Vt,Nt,Yt,Te,qe,Wt,Lt,$t,Ce,mn,De.data):z.isCompressedArrayTexture?F.compressedTexSubImage3D(Vt,Nt,Yt,Te,qe,Wt,Lt,$t,Ce,De.data):F.texSubImage3D(Vt,Nt,Yt,Te,qe,Wt,Lt,$t,Ce,mn,De):I.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Nt,Yt,Te,Wt,Lt,Ce,mn,De.data):I.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Nt,Yt,Te,De.width,De.height,Ce,De.data):F.texSubImage2D(F.TEXTURE_2D,Nt,Yt,Te,Wt,Lt,Ce,mn,De);T.pixelStorei(F.UNPACK_ROW_LENGTH,Rn),T.pixelStorei(F.UNPACK_IMAGE_HEIGHT,be),T.pixelStorei(F.UNPACK_SKIP_PIXELS,Kn),T.pixelStorei(F.UNPACK_SKIP_ROWS,Ci),T.pixelStorei(F.UNPACK_SKIP_IMAGES,vs),Nt===0&&z.generateMipmaps&&F.generateMipmap(Vt),T.unbindTexture()},this.initRenderTarget=function(I){q.get(I).__webglFramebuffer===void 0&&nt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?nt.setTextureCube(I,0):I.isData3DTexture?nt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?nt.setTexture2DArray(I,0):nt.setTexture2D(I,0),T.unbindTexture()},this.resetState=function(){X=0,W=0,st=null,T.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var M0=new he;M0.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3));M0.setAttribute("uv",new qt([0,2,0,0,2,0],2));var Uy=new Wn(1,1),ap=n=>Object.values(n).flatMap(t=>t?.isMaterial?[t]:Array.isArray(t)?t.filter(e=>e?.isMaterial):[]),b0=n=>n.isMeshNormalMaterial||n.isMeshDepthMaterial||n.isMeshDistanceMaterial;function S0(n,t,e){n.shadowMap.type===Pc&&(n.shadowMap.type=as);let i=n.getRenderTarget(),s=e.map(({scene:r,materials:o=[],target:a=null,lights:l=null,override:h=!1})=>{let g=r;if(!g){g=new ss;for(let u of o)g.add(new Me(h||b0(u)?Uy:M0,u))}return n.setRenderTarget(a),n.compileAsync(g,t,l)});return n.setRenderTarget(i),Promise.all(s)}function lp(n,t,e,i,s=[]){let r=t.renderTarget1,o=t.passes.filter(h=>h.enabled),a=t.renderToScreen?o[o.length-1]:null;for(let h of o.filter(g=>g.isOutputPass)){let g=h._fsQuad;h._fsQuad={render(){}},h.render(n,t.renderTarget2,t.renderTarget1),h._fsQuad=g}let l=o.filter(h=>h!==a).flatMap(ap);return S0(n,i,[{scene:e,target:r},{materials:l.filter(h=>!b0(h)),target:r},{materials:l.filter(b0),target:r,lights:e},{materials:a?ap(a):[],target:null},...s])}var Ya=new O;function ni(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ya.copy(t),Ya[i]=0,Ya.normalize();let h=.5*o/(o+a),g=1-Ya.angleTo(n)/l;return Math.sign(Ya[e])===1?g*h:a/(o+a)+h+h*(1-g)}var Th=class n extends Ke{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new O,h=new O,g=new O(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,c=this.attributes.uv.array,f=u.length/6,x=new O,m=.5/o;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(l.fromArray(u,p),h.copy(l),h.x-=Math.sign(h.x)*m,h.y-=Math.sign(h.y)*m,h.z-=Math.sign(h.z)*m,h.normalize(),u[p+0]=g.x*Math.sign(l.x)+h.x*r,u[p+1]=g.y*Math.sign(l.y)+h.y*r,u[p+2]=g.z*Math.sign(l.z)+h.z*r,d[p+0]=h.x,d[p+1]=h.y,d[p+2]=h.z,Math.floor(p/f)){case 0:x.set(1,0,0),c[v+0]=ni(x,h,"z","y",r,i),c[v+1]=1-ni(x,h,"y","z",r,e);break;case 1:x.set(-1,0,0),c[v+0]=1-ni(x,h,"z","y",r,i),c[v+1]=1-ni(x,h,"y","z",r,e);break;case 2:x.set(0,1,0),c[v+0]=1-ni(x,h,"x","z",r,t),c[v+1]=ni(x,h,"z","x",r,i);break;case 3:x.set(0,-1,0),c[v+0]=1-ni(x,h,"x","z",r,t),c[v+1]=1-ni(x,h,"z","x",r,i);break;case 4:x.set(0,0,1),c[v+0]=1-ni(x,h,"x","y",r,t),c[v+1]=1-ni(x,h,"y","x",r,e);break;case 5:x.set(0,0,-1),c[v+0]=ni(x,h,"x","y",r,t),c[v+1]=1-ni(x,h,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var A=(n,t,e)=>new O(n,t,e),Ah=A(0,1,0),vo=Jt,_o=un,ie=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Ht=(n,t,e)=>n+(t-n)*e,Fy=n=>{let t=ie(n);return t*t*t*(t*(t*6-15)+10)},zi=(n,t,e)=>Fy((e-n)/(t-n)),Fs=n=>t=>{if(t<=n[0][0])return n[0].slice(1);let e=n.length;if(t>=n[e-1][0])return n[e-1].slice(1);let i=0;for(;n[i+1][0]<t;)i++;let s=u=>n[ie(u,0,e-1)],[r,o,a,l]=[s(i-1),s(i),s(i+1),s(i+2)],h=a[0]-o[0],g=(t-o[0])/h;return o.slice(1).map((u,d)=>{let c=d+1,f=(a[c]-o[c])/h,x=o===r?f:(o[c]-r[c])/(o[0]-r[0]),m=l===a?f:(l[c]-a[c])/(l[0]-a[0]),p=(S,E)=>S*E<=0?0:2*S*E/(S+E),v=p(x,f)*h,y=p(f,m)*h,_=g*g,b=_*g;return(2*b-3*_+1)*o[c]+(b-2*_+g)*v+(3*_-2*b)*a[c]+(b-_)*y})};function Oy(n,t,e=4){let i=[n[0]];for(let o=1;o<n.length-1;o++){let[a,l,h]=[n[o-1],n[o],n[o+1]],g=Math.hypot(a[0]-l[0],a[1]-l[1]),u=Math.hypot(h[0]-l[0],h[1]-l[1]),d=Math.min(Array.isArray(t)?t[o-1]:t,g*.49,u*.49);if(d<1e-4){i.push(l);continue}let c=[l[0]+(a[0]-l[0])/g*d,l[1]+(a[1]-l[1])/g*d],f=[l[0]+(h[0]-l[0])/u*d,l[1]+(h[1]-l[1])/u*d];for(let x=0;x<=e;x++){let m=x/e;i.push([0,1].map(p=>(1-m)*(1-m)*c[p]+2*m*(1-m)*l[p]+m*m*f[p]))}}i.push(n[n.length-1]);let s=[0];for(let o=1;o<i.length;o++)s.push(s[o-1]+Math.hypot(i[o][0]-i[o-1][0],i[o][1]-i[o-1][1]));let r=s[s.length-1];return o=>{let a=ie(o)*r,l=0;for(;l<s.length-2&&s[l+1]<a;)l++;let h=(a-s[l])/Math.max(1e-9,s[l+1]-s[l]);return[Ht(i[l][0],i[l+1][0],h),Ht(i[l][1],i[l+1][1],h)]}}function hr(n,t,e){let i=new Map;return(s,r)=>{let o=Math.round(s*2e3),a=i.get(o);a||i.set(o,a=Oy(n(o/2e3),typeof t=="function"?t(s):t,e));let[l,h]=a(r);return A(s,h,l)}}var Rh=(n,t,e)=>{let i=new he;return i.setAttribute("position",new qt(n,3)),t&&i.setAttribute("normal",new qt(t,3)),i.setIndex(e),t||i.computeVertexNormals(),i},cp=n=>{let t=n.index?n.toNonIndexed():n;return t.computeVertexNormals(),t},w0={},hp=()=>w0,qn={low:!1},Ch=class{constructor(t){this.name=t,this.items=new Map,this.side=1,this.bits=[],this.bit=null}one(t){let e=this.bit;return this.bit=e||this.newBit(),t(),this.bit=e,this}newBit(){let t={lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]};return this.bits.push(t),t}tag(t){return this.items=new Map([...this.items].map(([e,i])=>[`${e.split("|")[0]}|${t}`,i])),this}n(t,e=1){return w0[t]=(w0[t]||0)+e,this}add(t,e,i){let s=t;i&&(s=t.clone(),s.applyMatrix4(i)),s.attributes.normal||s.computeVertexNormals();let r=this.items.get(e);r||this.items.set(e,r={pos:[],nor:[],idx:[],own:[]});let o=r.pos.length/3,a=s.attributes.position.array;e==="screen"&&(r.uv??=[]).push(...s.attributes.uv.array);let l=s.attributes.normal.array,h=this.side;for(let p=0;p<a.length;p+=3)r.pos.push(a[p],a[p+1],a[p+2]*h),r.nor.push(l[p],l[p+1],l[p+2]*h);let g=this.bit||this.newBit();r.own.push([o,a.length/3,g]);for(let p=o*3;p<r.pos.length;p+=3)for(let v=0;v<3;v++){let y=r.pos[p+v];y<g.lo[v]&&(g.lo[v]=y),y>g.hi[v]&&(g.hi[v]=y)}let u=h<0!=(i?i.determinant()<0:!1),d=r.idx.length,c=[1e9,1e9,1e9],f=[-1e9,-1e9,-1e9];for(let p=0;p<a.length;p+=3)for(let v=0;v<3;v++)c[v]=Math.min(c[v],a[p+v]),f[v]=Math.max(f[v],a[p+v]);let x=s.index?s.index.array:null,m=x?x.length:a.length/3;for(let p=0;p<m;p+=3){let[v,y,_]=x?[x[p],x[p+1],x[p+2]]:[p,p+1,p+2];u?r.idx.push(o+v,o+_,o+y):r.idx.push(o+v,o+y,o+_)}return(r.pieces??=[]).push([Math.hypot(f[0]-c[0],f[1]-c[1],f[2]-c[2]),d,r.idx.length-d]),this}at(t,e,i,s=0,r=0,o=0){return new vo().compose(A(t,e,i),new _o().setFromEuler(new dn(s,r,o)),A(1,1,1))}box(t,e,i,s,r,o,a,l=0,h=0,g=0){return this.add(new Ke(e,i,s),t,this.at(r,o,a,l,h,g))}rbox(t,e,i,s,r,o,a,l,h=0,g=0,u=0){return this.add(qn.low&&(r<.04||Math.max(e,i,s)<.5)?new Ke(e,i,s):new Th(e,i,s,qn.low?1:2,Math.min(r,e*.49,i*.49,s*.49)),t,this.at(o,a,l,h,g,u))}cyl(t,e,i,s,r=s,o=16,a=!1){if(qn.low&&Math.max(s,r)<.009)return this;let l=qn.low?Math.max(5,Math.round(o*.5)):o,h=i.clone().sub(e),g=new vo().compose(e.clone().add(i).multiplyScalar(.5),new _o().setFromUnitVectors(Ah,h.clone().normalize()),A(1,1,1));return this.add(new Vn(r,s,h.length(),l,1,a),t,g)}tube(t,e,i,s=0,r=6){let o=new Jr(e.map(a=>a.isVector3?a:A(...a)),!1,"centripetal");return this.add(new _a(o,qn.low?Math.max(3,Math.round((s||e.length*5)*.4)):s||e.length*5,i,qn.low?4:r,!1),t)}lathe(t,e,i,s,r=32){let o=qn.low?Math.max(8,Math.round(r*.5)):r,a=new ga(e.map(([l,h])=>new mt(Math.max(h,1e-4),l)),o);return this.add(By(a,.6),t,new vo().compose(i,new _o().setFromUnitVectors(Ah,s.clone().normalize()),A(1,1,1)))}torus(t,e,i,s,r,o=32,a=8,l=Math.PI*2){let h=qn.low?Math.max(8,Math.round(o*.5)):o,g=qn.low?4:a;return this.add(new va(e,i,g,h,l),t,new vo().compose(s,new _o().setFromUnitVectors(A(0,0,1),r.clone().normalize()),A(1,1,1)))}ball(t,e,i,s,r,o=12){let a=qn.low?Math.max(5,Math.round(o*.5)):o;return this.add(new os(e,a,Math.ceil(a*.7)),t,this.at(i,s,r))}bolts(t,e,i,s,r,o=.008,a=.012,l=0){if(qn.low)return this;let h=new _o().setFromUnitVectors(Ah,i.clone().normalize()),g=new Vn(o,o,a,6);return this.one(()=>{for(let u=0;u<r;u++){let d=l+u/r*Math.PI*2;this.add(g,t,new vo().compose(A(Math.cos(d)*s,a/2,Math.sin(d)*s).applyQuaternion(h).add(e),h,A(1,1,1)))}})}gear(t,e,i,s,r,o,a=1,l=.3){let h=[],g=[],u=Math.min(.09*s,Math.PI*s/r),d=r*4,c=(f,x,m)=>{for(let p=0;p<d;p++){let v=p/d*Math.PI*2,y=m??(p%4<2?s+u*.5:s-u*.5);h.push(Math.cos(v)*y*x,f,Math.sin(v)*y*x)}};c(-o/2,1),c(o/2,a),c(o/2,1,s*l),c(-o/2,1,s*l);for(let f=0;f<4;f++)for(let x=0;x<d;x++){let[m,p,v,y]=[f*d+x,f*d+(x+1)%d,(f+1)%4*d+x,(f+1)%4*d+(x+1)%d];g.push(m,v,p,p,v,y)}return this.add(cp(Rh(h,null,g)),t,new vo().compose(e,new _o().setFromUnitVectors(Ah,i.clone().normalize()),A(1,1,1)))}plate(t,e,i,s,r,o=0){let a=new As(e.map(([g,u])=>new mt(g,u)));for(let g of i)a.holes.push(new nr(g.map(([u,d])=>new mt(u,d))));let l=new sr(a,{depth:s,bevelEnabled:o>0,bevelThickness:o,bevelSize:o,bevelOffset:-o,bevelSegments:1,curveSegments:6}),h=l.attributes.position;for(let g=0;g<h.count;g++)h.setZ(g,h.getZ(g)-s+r(h.getX(g),h.getY(g)));return l.computeVertexNormals(),this.add(l,t)}shell(...t){return this.one(()=>this.skin(...t))}skin(t,e,i,s,r,o,a,l,h,g,u=!1,d=e){let c=[],f=[];for(let v=0;v<=o;v++)for(let y=0;y<=h;y++){let _=Ht(s,r,v/o),b=Ht(a,l,y/h),S=i(_,b),E=i(_+.002,b).sub(i(_-.002,b)),M=i(_,Math.min(1,b+.002)).sub(i(_,Math.max(0,b-.002))),w=E.cross(M);w.lengthSq()<1e-16?w.copy(f[f.length-1]||A(0,1,0)):(w.normalize(),u&&w.negate()),c.push(S),f.push(w)}let m=h+1,p=(v,y)=>{let _=[],b=[],S=[];c.forEach((E,M)=>{let w=E.clone().addScaledVector(f[M],v);_.push(w.x,w.y,w.z),b.push(f[M].x*y,f[M].y*y,f[M].z*y)});for(let E=0;E<o;E++)for(let M=0;M<h;M++){let[w,R,P,C]=[E*m+M,E*m+M+1,(E+1)*m+M,(E+1)*m+M+1];y>0!==u?S.push(w,P,R,R,P,C):S.push(w,R,P,R,C,P)}return Rh(_,b,S)};if(this.add(p(0,1),t),g>0){this.add(p(-g,-1),e);let v=_=>{let b=[],S=[];_.forEach(M=>{let w=c[M].clone().addScaledVector(f[M],-g);b.push(c[M].x,c[M].y,c[M].z,w.x,w.y,w.z)});for(let M=0;M<_.length-1;M++)S.push(2*M,2*M+1,2*M+2,2*M+1,2*M+3,2*M+2,2*M,2*M+2,2*M+1,2*M+1,2*M+2,2*M+3);let E=new he;E.setAttribute("position",new qt(b,3)),E.setIndex(S),this.add(cp(E),d)},y=(_,b)=>Array.from({length:_},(S,E)=>b(E));v(y(o+1,_=>_*m)),v(y(o+1,_=>_*m+h)),v(y(h+1,_=>_)),v(y(h+1,_=>o*m+_))}return this}frame(t,e,i,s,r,o,a,l=.008,h=.012,g=!0,u=A(1,0,0)){let d=[],c=[],f=e(i,.5*(s+r));f.z*=.1,f.y=(e(i,s).y+e(i,r).y)/2;for(let E=0;E<=o;E++){let M=Ht(s,r,E/o),w=e(i,M),P=e(i,Math.min(1,M+.004)).sub(e(i,Math.max(0,M-.004))).normalize().cross(u);P.dot(f.clone().sub(w))<0&&P.negate(),d.push(w.clone().addScaledVector(P,h)),c.push(w.clone().addScaledVector(P,h+a))}let x=[],m=(...E)=>{for(let M of E)x.push(M.x,M.y,M.z)},p=(E,M,w,R)=>{m(E,M,w),m(M,R,w)};for(let E=0;E<o;E++){let[M,w,R,P]=[d[E],d[E+1],c[E],c[E+1]];for(let D of[-1,1]){let N=u.clone().multiplyScalar(D*l/2),[B,X,W,st]=[M,w,R,P].map(V=>V.clone().add(N));if(g&&E%2===0){let V=B.clone().add(X).add(W).add(st).multiplyScalar(.25),$=X.clone().sub(B),j=W.clone().sub(B),at=Math.min($.length(),j.length())*.3;$.normalize(),j.normalize();let bt=(Ut,tt)=>Ut.clone().add(tt).multiplyScalar(.5),ft=[bt(X,st),st,bt(st,W),W,bt(W,B),B,bt(B,X),X],Bt=ft.map((Ut,tt)=>{let k=tt/8*Math.PI*2;return V.clone().addScaledVector($,Math.cos(k)*at).addScaledVector(j,Math.sin(k)*at)});for(let Ut=0;Ut<8;Ut++)p(ft[Ut],ft[(Ut+1)%8],Bt[Ut],Bt[(Ut+1)%8])}else p(B,X,W,st)}let C=u.clone().multiplyScalar(.018);p(R.clone().sub(C),P.clone().sub(C),R.clone().add(C),P.clone().add(C))}let v=x.length/3,y=new he;y.setAttribute("position",new qt(x,3)),y.computeVertexNormals();let _=Array.from(y.attributes.normal.array),b=Array.from({length:v},(E,M)=>M),S=b.map((E,M)=>v+(M%3===1?M+1:M%3===2?M-1:M));return this.add(Rh([...x,...x],[..._,..._.map(E=>-E)],[...b,...S]),t)}stringer(t,e,i,s,r,o,a=.016,l=.02){let h=[];for(let g=0;g<=o;g++){let u=Ht(s,r,g/o),d=e(u,i),c=e(u+.01,i).sub(e(u-.01,i)).cross(e(u,Math.min(1,i+.01)).sub(e(u,Math.max(0,i-.01)))).normalize();c.dot(A(d.x,(e(u,0).y+e(u,1).y)/2,0).sub(d))<0&&c.negate(),h.push(d.addScaledVector(c,l))}return this.one(()=>{for(let g=0;g<o;g++)this.cyl(t,h[g],h[g+1],a*.7,a*.7,4,!0)})}};function By(n,t){let e=n.toNonIndexed(),i=e.attributes.position,s=e.attributes.normal,r=A(),o=A(),a=A(),l=A(),h=A();for(let g=0;g<i.count;g+=3)if(r.fromBufferAttribute(i,g),o.fromBufferAttribute(i,g+1),a.fromBufferAttribute(i,g+2),l.copy(o).sub(r).cross(a.clone().sub(r)),!(l.lengthSq()<1e-18)){l.normalize();for(let u=0;u<3;u++){if(h.fromBufferAttribute(s,g+u),h.dot(l)>Math.cos(t*.5))continue;let d=i.getX(g+u),c=i.getZ(g+u),f=Math.hypot(d,c),x=Math.sqrt(Math.max(0,1-l.y*l.y)),m=r.x+o.x+a.x,p=r.z+o.z+a.z,v=l.x*m+l.z*p<0?-1:1;f>.001?h.set(d/f*x*v,l.y,c/f*x*v):h.copy(l),s.setXYZ(g+u,h.x,h.y,h.z)}}return e}var yo=.64;function ky(n){let t=n.bits;if(!t.length)return;let e=[1e9,1e9,1e9],i=[-1e9,-1e9,-1e9],s=0,r=null;for(let g of t){g.c=[0,1,2].map(u=>(g.lo[u]+g.hi[u])/2),g.r=Math.hypot(...[0,1,2].map(u=>g.hi[u]-g.lo[u])),g.r>s&&(s=g.r,r=g);for(let u=0;u<3;u++)e[u]=Math.min(e[u],g.lo[u]),i[u]=Math.max(i[u],g.hi[u])}let o=[0,1,2].map(g=>(e[g]+i[g])/2),a=Math.max(...[0,1,2].map(g=>i[g]-e[g])),l=[...n.items.keys()].some(g=>/^skin/.test(g))&&s>a*.55,h=Math.min(.55,.6/a);t.forEach((g,u)=>{let d;if(l)if(g===r||g.r>s*.6)d=[0,0,0];else{let f=Math.abs(o[2])>.12?[0,0,Math.sign(o[2])]:[0,o[1]>1.6?1:-1,0],x=.16+.2*ie(1-g.r/.4)+.05*(u*.618%1);d=f.map(m=>m*x)}else d=[0,1,2].map(f=>(g.c[f]-o[f])*h);let c=Math.hypot(...d);g.d=c>yo?d.map(f=>f*yo/c):d})}function up(n,t){ky(n);let e=new Cn;e.name=n.name;for(let[i,s]of n.items){let r=s.pos.length/3>65535,o=(s.pieces||[]).slice().sort((d,c)=>c[0]-d[0]),a=[],l=[];for(let[d,c,f]of o){for(let x=c;x<c+f;x++)a.push(s.idx[x]);l.push([d,a.length])}let h=Rh(s.pos,s.nor,new on(r?new Uint32Array(a):new Uint16Array(a),1)),g=new Int8Array(s.pos.length/3*4);for(let[d,c,f]of s.own)for(let x=d;x<d+c;x++)for(let m=0;m<3;m++)g[x*4+m]=Math.round(f.d[m]/yo*127);h.setAttribute("aOut",new on(g,4,!0)),s.uv&&h.setAttribute("uv",new qt(s.uv,2));let u=new Me(h,t(i));u.userData.key=i,u.userData.lod=l,u.castShadow=u.receiveShadow=!0,e.add(u)}return e}var E0=2.5,zy=[[/^turret[PS]/,[-.5,0,.35],[-.95,-.1,.6],.04],[/^optics/,[-.3,0,.1],[-1.35,0,.12],.2],[/^turretMid/,[-.6,0,0],[-.1,-.35,0],.22],[/^pnvs/,[0,.4,0],[-.9,.6,0],.02],[/^noseYoke/,[-.4,0,0],[-.4,.75,0],.1],[/^nose[PS]/,[0,0,.6],[-.5,.1,.9],.06],[/^noseBelly/,[0,-.5,0],[-.4,-.8,0],.04],[/^noseBay/,[-.2,.2,0],[-.25,.35,0],.3],[/^canopyTop/,[0,.8,0],[-.5,1.5,0],0],[/^canopyDoorF/,[0,.2,.8],[-.5,1,1.9],0],[/^canopyDoorR/,[0,.2,.8],[.25,1.15,1.9],.02],[/^canopyP/,[0,.1,.6],[-.2,.9,1],.05],[/^canopyS/,[0,.1,-.6],[-.2,.9,-1],.05],[/^seat_front/,[0,.8,0],[-.3,.75,0],.28],[/^seat_rear/,[0,.8,0],[0,.75,0],.3],[/^panel_front/,[0,.6,0],[-.75,.5,0],.22],[/^panel_rear/,[0,.6,0],[-.4,.3,0],.25],[/^screenWall/,[0,.5,0],[-.15,.05,0],.32],[/^sidewall/,[0,0,.3],[0,.3,.55],.2],[/^cockpitFront/,[0,.3,0],[-.45,.25,0],.25],[/^bulkhead/,[0,.35,0],[.1,.15,0],.35],[/^cheek[PS]/,[0,0,.7],[-.45,-1.65,1.9],0],[/^cheekAft/,[0,0,.7],[.35,-1.7,1.7],.02],[/^fittings/,[0,0,.9],[-.3,-1.3,2.2],0],[/^rack/,[0,0,.5],[-.15,-1.25,1.1],.14],[/^hull_tub/,[0,0,.5],[-.15,-.85,.6],.12],[/^hull_mid/,[0,0,.5],[0,-.95,.75],.12],[/^hull_aft/,[0,0,.5],[.35,-.95,.7],.1],[/^hull_boomA/,[0,0,.5],[.8,-.75,.6],.08],[/^hull_boomB/,[0,0,.5],[1.3,-.65,.5],.06],[/^belly_(tub|mid)/,[0,-.6,0],[0,-1.6,0],.06],[/^belly_aft/,[0,-.6,0],[.35,-1.5,0],.05],[/^belly_boomA/,[0,-.5,0],[.8,-1.15,0],.04],[/^belly_boomB/,[0,-.5,0],[1.3,-1,0],.03],[/^houseA/,[0,.25,.6],[0,1.35,1.15],.02],[/^houseB/,[0,.3,.6],[.5,1.35,1],.04],[/^spineA/,[0,.5,.15],[.85,1.05,.5],.04],[/^spineB/,[0,.5,.15],[1.35,.95,.45],.06],[/^houseBoot/,[0,.4,0],[0,1.15,0],.1],[/^roofFit/,[0,.5,0],[-.1,1.45,0],0],[/^frames(Fwd|Mid)/,[0,0,0],[0,0,0],.3],[/^framesBoom/,[.2,0,0],[.6,0,0],.15],[/^canopyRail/,[0,0,0],[0,.12,0],.3],[/^cowl/,[0,.5,.3],[.3,1.3,2.1],0],[/^nac/,[0,0,.4],[.1,0,.6],.16],[/^exh/,[.6,0,0],[1.1,0,1],.04],[/^ngbFair/,[-.5,0,0],[-1,.15,1.9],0],[/^ngb/,[-.5,0,.1],[-.35,.1,2.2],.18],[/^engA/,[0,0,.9],[-.55,.1,1.6],.22],[/^core/,[0,0,.9],[-.1,.45,1.6],.28],[/^engB/,[0,0,.9],[.1,.1,1.6],.24],[/^pturb/,[0,0,.9],[.5,.45,1.6],.28],[/^engC/,[0,0,.9],[.8,.1,1.6],.26],[/^input/,[0,0,.3],[0,.6,.75],.3],[/^mgbDoor/,[0,.2,.4],[0,.6,.9],.2],[/^mgb/,[0,.55,0],[0,.3,0],.3],[/^struts/,[0,.2,0],[0,.15,0],.38],[/^g(Combine|Pin|Planet|Carrier|Ring)/,[0,.55,0],[0,.3,0],.3],[/^swashFixed/,[0,.5,0],[0,.95,0],.16],[/^swashTurn/,[0,.5,0],[0,1.2,0],.15],[/^mast/,[0,.5,0],[0,.85,0],.2],[/^link/,[0,.5,0],[0,1.45,0],.14],[/^(hub$|arm|damper|blade)/,[0,.6,0],[0,1.5,0],.1],[/^hubTop/,[0,.6,0],[0,1.8,0],.08],[/^derot/,[0,.7,0],[0,2,0],.06],[/^radar/,[0,.7,0],[0,2.55,0],.04],[/^radomeP/,[0,.7,0],[0,2.9,1.1],0],[/^radomeS/,[0,.7,0],[0,2.9,-1.1],0],[/^tshaft(\d)/,[0,.45,0],[0,.5,0],.28],[/^brake/,[0,.45,0],[.1,.45,0],.26],[/^igb/,[.1,.4,0],[1.05,.35,.3],.22],[/^finShaft/,[.2,0,.5],[1.3,.2,.55],.2],[/^tgbFair/,[0,0,.5],[1.1,.5,1.2],0],[/^tgb/,[0,0,.4],[1.5,.3,.5],.16],[/^tailMast/,[0,0,.5],[1.5,.3,.7],.12],[/^tailSwash/,[0,0,.6],[1.5,.3,1],.1],[/^tailBlade0/,[0,0,.7],[1.5,.3,1.3],.06],[/^tailBlade1/,[0,0,.8],[1.5,.3,1.7],.04],[/^finP/,[0,0,.5],[1.45,.2,.35],.05],[/^finS/,[0,0,-.5],[1.45,.2,-.4],.05],[/^fin$/,[.3,0,0],[1.15,.2,0],.18],[/^boomEnd/,[.4,0,0],[1.2,0,0],.12],[/^stabTop/,[.5,.2,0],[1.2,.15,.1],0],[/^stab$/,[.5,0,0],[1.2,-.35,0],.04],[/^tailGear/,[0,-.3,0],[1.3,-.65,0],.08],[/^wingTop/,[0,.4,.4],[.15,0,1.7],0],[/^wingRibs/,[0,0,.8],[.15,-.1,1.2],.08],[/^wing/,[0,0,.8],[.15,-.5,1.2],.06],[/^store/,[0,-.45,0],[.15,-.95,1.9],0],[/^gear/,[0,-.45,.2],[.1,-1.1,1],.06],[/^gun/,[0,-.5,0],[-.7,-1.2,0],.04],[/^fuelF/,[0,-.7,0],[-.25,-.3,0],.3],[/^magazine/,[0,-.7,0],[0,-.35,0],.3],[/^fuelA/,[0,-.7,0],[.3,-.3,0],.3],[/^aftBay/,[0,0,.35],[.5,0,.1],.3],[/^apu/,[0,.5,-.1],[.3,.5,-.2],.28],[/^coolers/,[0,.5,.1],[.35,.45,.2],.26],[/^controls/,[0,.4,0],[-.4,.5,.2],.26]];function T0(n){if(n.follow)return T0(n.follow);let t=n.name&&zy.find(([o])=>o.test(n.name));if(!t)return{a:n.exv.clone().multiplyScalar(.5),b:n.exv.clone().multiplyScalar(.7),at:.1};let e=/S$/.test(n.name)&&!/^canopyS|^finS|^radomeS/.test(n.name)?-1:1,i=([o,a,l])=>A(o,a,l*e),s=/^tshaft(\d)/.exec(n.name),r=i(t[2]);return s&&(r.x+=.35*Number(s[1])),{a:i(t[1]),b:r,at:t[3]}}var A0=(n,t,e)=>{let i=(t-n.at)/.6;return e.copy(n.a).multiplyScalar(zi(0,.62,i)).addScaledVector(n.b,zi(.3,1,i))},dp=(n,t)=>zi(.35,1,(t-n.at)/.6);function fp(n){let t=n.filter(a=>a.name&&!/^(g[A-Z]|blade|tailBlade|fittings|canopyRail|frames)/.test(a.name)&&a.path.a.length()+a.path.b.length()>.5&&!a.twin),e=new he,i=new Float32Array(t.length*6),s=new Float32Array(t.length*2);e.setAttribute("position",new on(i,3)),e.setAttribute("lineDistance",new on(s,1));let r=new Ma({color:"#4c524e",dashSize:.07,gapSize:.05,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),o=new er(e,r);return o.frustumCulled=!1,o.visible=!1,o.renderOrder=4,{o,update(a){o.visible=a>.02,o.visible&&(r.opacity=.75*zi(.05,.4,a),t.forEach((l,h)=>{let g=l.mid,u=l.off;i.set([g.x,g.y,g.z,g.x+u.x,g.y+u.y,g.z+u.z],h*6),s[h*2]=0,s[h*2+1]=u.length()}),e.attributes.position.needsUpdate=e.attributes.lineDistance.needsUpdate=!0)}}}var Ph=n=>{let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}};var P0=Fs([[1.24,1.76,.56,.57,1.12,.34],[1.8,1.81,.6,.62,1.05,.4],[2.72,1.88,.62,.64,.99,.42],[3.77,1.94,.62,.64,.94,.42],[4.8,1.92,.62,.64,.85,.41],[6.2,1.83,.62,.64,.72,.43],[7.4,1.72,.59,.61,.66,.4],[8.2,1.65,.54,.56,.66,.29],[9.14,1.56,.46,.49,.67,.24],[11.05,1.36,.37,.4,.65,.18],[12.63,1.17,.3,.32,.6,.14],[13.82,1.12,.25,.26,.54,.11]]),ke=hr(n=>{let[t,e,i,s,r]=P0(n),o=t-s;return[[e,t],[i,t-.34*o],[i*.95,s+.4*o],[r,s],[0,s]]},n=>[.5,Ht(.22,.3,ie((n-5)/4)),Ht(.1,.24,ie((n-7.4)/2))]),Hy=Fs([[3.6,2.94,.42],[3.74,3.02,.48],[3.95,3.06,.52],[4.2,3.06,.54],[4.9,3,.54],[5.8,2.97,.48],[6.6,2.72,.44],[7.5,2.4,.41],[8.16,2.07,.32],[8.7,1.88,.22],[9.14,1.81,.17],[11.05,1.58,.13],[12.63,1.39,.12],[13,1.38,.12]]),Oe=hr(n=>{let[t,e]=Hy(n),[i,s]=P0(n),r=ie((n-8)/1.2);return[[0,t],[e,t-.01],[Ht(s,Ht(e,s,.25),r),Ht(i+.02,i+.05,r)],[s,i]]},n=>[Ht(.12,.05,ie((n-7)/2)),.12]),Vy=Fs([[.5,1.99,.36,1.29],[.62,2.04,.46,1.25],[.8,2.075,.52,1.21],[1.26,2.13,.565,1.12]]),bi=hr(n=>{let[t,e,i]=Vy(n);return[[0,t],[e*.72,t-.04],[e,t-.34],[e,1.5],[e*.6,i],[0,i]]},[.2,.2,.2,.16]),Gy=Fs([[.6,.4,1.24],[.7,.47,1.16],[.85,.53,1.09],[1.05,.56,1.04],[1.3,.56,1]]),pp=hr(n=>{let[t,e]=Gy(n);return[[t,1.5],[t*1,e+.16],[t*.8,e],[0,e]]},[.1,.14]),Wy=Fs([[.72,.46,1.42,1.2],[.735,.55,1.45,1.14],[.77,.64,1.48,1.08],[.9,.78,1.52,1.01],[1.1,.9,1.53,.99],[1.4,.98,1.53,.99],[2.7,1.03,1.62,.95],[4,1.035,1.7,.83],[4.6,1.02,1.72,.805],[5.3,.84,1.66,.87],[5.95,.6,1.56,1.05]]),On=hr(n=>{let[t,e,i]=Wy(n),s=Math.min(P0(Math.max(1.24,n))[2],.6)*(n<1.24?.86:1),r=ie((n-.72)/.25),o=Math.max(i,ke(Math.max(n,1.3),.8).y-.004);return[[s-.06,e+.11*r],[t-.03*r,e],[t,e-.05*r],[t-.03*r,i+.035*r],[Ht(s-.06,s*.55,r),Ht(i,o,r)]]},[.02,.02,.05]),si=(n,t)=>.578+.014*(n-1.24)-.17*(t-1.8),Xy=Fs([[5.3,1.04,.315,2.41,.31],[5.34,1.04,.335,2.4,.345],[5.45,1.035,.347,2.385,.372],[5.75,1.03,.352,2.37,.393],[6.9,1.03,.36,2.35,.41],[7.2,1.03,.363,2.33,.445],[7.68,1.02,.355,2.325,.437]]),Os=hr(n=>{let[t,e,i,s]=Xy(n),r=[],o=26,a=Ht(1,.5,ie((n-5.32)/.25)),l=Ht(Ht(1,.86,ie((n-5.32)/.25)),.5,ie((n-6.75)/.3));for(let h=0;h<=o;h++){let g=Math.PI-h/o*Math.PI*2,u=Math.cos(g),d=Math.sin(g);r.push([t+e*Math.sign(u)*Math.abs(u)**(d>0?a:l),i+s*Math.sign(d)*Math.abs(d)**(d>0?a:l)])}return r},0),gp=n=>{let t=(n-.6)/1.86;return{le:Ht(4.68,4.76,t),te:Ht(5.82,5.64,t),y:Ht(1.725,1.715,t),t:Ht(.172,.138,t)}},I0=n=>{let t=ie(n);return Math.pow(ie(Math.sin(Math.PI*Math.pow(t,.62))),.62)*Ht(1,.62,t)},bo=(n,t)=>{let e=gp(n);return A(Ht(e.le,e.te,t),e.y+e.t*I0(t),n)},Ih=(n,t)=>{let e=gp(n);return A(Ht(e.le,e.te,t),e.y-e.t*I0(t)*1.12,n)},qy=Fs([[1.08,12.72,13.86],[1.4,12.82,14.03],[2.53,13.5,14.72],[3.4,14.02,15.04],[3.56,14.15,15],[3.64,14.27,14.9]]),ii=(n,t)=>{let[e,i]=qy(n),s=Ht(.145,.085,ie((n-1.08)/2.4))*ie((3.665-n)/.06)**.4,r=Math.sqrt(ie(1-(1-ie(t/.12))**2));return A(Ht(e,i,t),n,s*r*Ht(1,.62,ie((t-.3)/.7)))},$y=Math.PI/180,R0=(n,t,e,i)=>new Jt().makeTranslation(t,e,0).multiply(new Jt().makeRotationZ(i*Math.min(1,Math.max(0,n.height/.5)))).multiply(new Jt().makeTranslation(-t,-e,0)),Bs=(n,t)=>Array.from({length:n},(e,i)=>t(i));function xp(n){let e=(u,d,c,f)=>n(u,{panel:!0,...d},x=>{x.side=c,f(x)}),i=(u,d,c,f)=>{e(`${u}P`,{...c,cut:d,ex:c.ex},1,x=>f(x,`skin|${d}`,`bay|${d}`,`skin|${d}`,1)),e(`${u}S`,{...c,ex:[c.ex[0],c.ex[1],-c.ex[2]]},-1,x=>f(x,"skin","bay","skin",-1))},s=(u,d,c,f,x=.005)=>{for(let[m,p,v,y]of f){let _=(M,w)=>{let R=c(M,w),P=c(M+.004,w).sub(c(M-.004,w)).cross(c(M,Math.min(1,w+.004)).sub(c(M,Math.max(0,w-.004)))).normalize();return R.addScaledVector(P,-x)},b=Math.max(2,Math.round((p-m)/.12)),S=d.replace(/^skin2?/,M=>M==="skin"?"skin2":"skin");u.shell(u.alt?S:d,d,_,m,p,b,v,y,4,x,!0,d),u.alt=!u.alt;let E=[[.06,.1],[.94,.1],[.06,.9],[.94,.9],[.5,.1],[.5,.9],[.06,.5],[.94,.5]];for(let[M,w]of E){let R=_(Ht(m,p,M),Ht(v,y,w));if(c(m,v).distanceTo(c(m,y))<.1&&w===.5)continue;let C=c(Ht(m,p,M),Ht(v,y,w)),D=R.clone().sub(C).normalize();u.cyl(d.replace(/^skin2?/,"antenna"),R,R.clone().addScaledVector(D,.003),.0085,.007,8)}}},r={tub:[[1.4,1.75,.05,.16],[2.2,2.5,.04,.14]],mid:[[4.2,4.5,.06,.2],[4.7,5.2,.1,.34]],aft:[[5.7,6.3,.1,.36],[6.5,6.95,.1,.4],[7.1,7.55,.08,.34],[7.7,7.95,.3,.48],[5.8,6.1,.42,.56]],boomA:[[8.3,8.75,.12,.36],[9.1,9.5,.2,.42],[9.8,10.1,.3,.5],[10.3,10.7,.08,.26]],boomB:[[11.1,11.5,.14,.4],[11.8,12.1,.24,.46],[12.4,12.9,.1,.34],[13.2,13.5,.2,.5]],houseA:[[3.72,4.05,.42,.56],[4.15,4.45,.44,.62],[4.6,4.95,.42,.66],[5.02,5.3,.46,.6],[4.2,4.6,.7,.84]],houseB:[[5.7,6.2,.1,.24],[6.4,6.9,.12,.26],[7.2,7.7,.14,.4]],cheek:[[.98,1.3,.36,.62],[1.5,1.95,.3,.72],[2.02,2.3,.3,.5],[2.45,3,.3,.74],[3.1,3.5,.3,.52],[3.56,3.92,.34,.76],[1.5,2.2,.06,.2],[2.5,3.4,.06,.2]],cheekAft:[[4.12,4.5,.32,.5],[4.12,4.5,.54,.72],[4.7,5.3,.32,.68]],cowl:[[5.75,6.15,.2,.28],[6.3,6.85,.36,.56],[5.75,6.2,.38,.58]]};i("nose","nose",{ex:[-.75,.15,.75]},(u,d,c,f)=>{u.shell(d,c,bi,.5,1.26,10,0,.62,16,.022,!0,d);for(let x of[.54,1.2])for(let m of[!0,!1])u.shell(d,d,(p,v)=>bi(x,v*.62).lerp(A(x,1.64,0),p),0,1,1,0,1,16,0,m)}),n("noseBelly",{ex:[-.4,-.55,0]},u=>{for(let c of[1,-1]){u.side=c;let f="",x=c>0?"|nose":"";u.shell("skin","skin2",bi,.5,.62,2,.62,1,10,.022,!0,"skin2"),u.shell(`skin${x}`,`bay${x}`,bi,.62,1.26,7,.62,1,10,.022,!0,`skin2${x}`);for(let m of[.54,1.2])for(let p of[!0,!1])u.shell(`skin${f}`,`skin${f}`,(v,y)=>bi(m,.62+y*.38).lerp(A(m,1.64,0),v),0,1,1,0,1,10,0,p)}u.side=1;let d=(c,f)=>{let x=bi(c,f);return A(x.x,x.y+.035,x.z*.94)};for(let c of[!0,!1])u.shell("bay","bay",d,.63,1.25,7,.64,1,10,0,c);for(let c of[.72,.86,1,1.14])u.frame("rib",d,c,.64,.99,8,.02,.008,-.016);u.n("nose bay stiffeners",4),u.rbox("skin2",.08,.4,.2,.01,1,1.72,0);for(let c of[1,-1]){u.side=c;let f=c>0?"|nose":"";u.shell(`skin2${f}`,`skin2${f}`,pp,.6,1.3,12,0,1,20,.012,!0,`skin2${f}`);for(let x of[!0,!1])u.shell(`skin2${f}`,`skin2${f}`,(m,p)=>{let v=pp(.602,p);return A(v.x-.05*Math.sin(m*1.5),Ht(v.y,1.36,m),v.z*(1-m))},0,1,5,0,1,20,0,x)}u.side=1,u.shell("void","void",(c,f)=>bi(.515,f).lerp(A(.515,1.64,0),c),0,1,1,0,1,30,0,!0),u.side=-1,u.shell("void","void",(c,f)=>bi(.515,f).lerp(A(.515,1.64,0),c),0,1,1,0,1,30,0,!0),u.side=1,u.rbox("antenna",.16,.2,.3,.02,.56,1.42,0)});let o=[["tub","cheek",1.24,3.3,14,.8],["mid","mid",3.3,5.5,12,.85],["aft","boom",5.5,8.1,12,.8],["boomA","boom",8.1,10.9,12,.75],["boomB","boom",10.9,13.82,12,.75]];for(let[u,d,c,f,x,m]of o)i(`hull_${u}`,d,{ex:[c<5?-.1:(c-5)*.09,0,m]},(p,v,y,_)=>{p.shell(v,u==="tub"?y.replace("bay","cabin"):y,ke,c,f,x,0,.66,16,.022,!0,_),s(p,v,ke,r[u])}),n(`belly_${u}`,{ex:[c<5?0:(c-5)*.09,-.62,0]},p=>{for(let v of[1,-1]){p.side=v;let y=v>0&&c>=5.5?"|boom":"";p.shell(`skin2${y}`,`bay${y}`,ke,c,f,x,.66,1,8,.022,!0,`${u==="boomB"?"skin2":"rim"}${y}`)}if(p.side=1,u==="boomA"&&Yy(p),u==="boomB"){for(let v of[11.2,12.1])p.rbox("antenna",.12,.1,.02,.008,v,.56,0);p.cyl("antenna",A(10.95,.62,.08),A(11.1,.5,.08),.07,.09,12)}if(u==="aft"&&p.cyl("antenna",A(7.2,.68,0),A(7.25,.44,0),.045,.03,8),u==="tub")for(let v of[1.6,2])p.cyl("antenna",A(v,1.06,.25),A(v-.02,.93,.25),.03,.02,8)});i("houseA","mid",{ex:[0,.25,.95]},(u,d,c,f)=>{u.shell(d,c,Oe,3.6,5.5,14,.36,1,14,.022,!0,f),u.shell(d,c,Oe,3.6,4.6,8,0,.36,8,.022,!0,f),u.shell(d,c,Oe,4.6,5.32,6,.22,.36,4,.022,!0,f);for(let x of[!0,!1])u.shell(d,d,(m,p)=>Oe(3.62,p*.36).lerp(A(3.62,2.55,0),m),0,1,1,0,1,10,0,x);s(u,d,Oe,r.houseA)}),i("houseB","mid",{ex:[.3,.45,.75]},(u,d,c,f)=>{d.includes("|")?u.shell(d,c,Oe,5.5,8.1,16,0,1,20,.022,!0,f):(u.shell(d,c,Oe,5.5,8.1,16,.3,1,14,.022,!0,f),u.shell("skin|mid","bay|mid",Oe,5.5,8.1,16,0,.3,6,.022,!0,"skin|mid")),u.shell(d,c,Oe,5.32,5.5,2,0,.36,8,.022,!0,f),s(u,d,Oe,r.houseB)}),i("spineA","boom",{ex:[.45,.75,.3]},(u,d,c,f)=>{d.includes("|")?u.shell(d,c,Oe,8.1,10.9,14,0,1,12,.022,!0,f):(u.shell(d,c,Oe,8.1,10.9,14,.5,1,6,.022,!0,f),u.shell("skin|boom","bay|boom",Oe,8.1,10.9,14,0,.5,6,.022,!0,"skin|boom"))}),i("spineB","boom",{ex:[.7,.75,.3]},(u,d,c,f)=>{d.includes("|")?u.shell(d,c,Oe,10.9,12.96,10,0,1,12,.022,!0,f):(u.shell(d,c,Oe,10.9,12.96,10,.5,1,6,.022,!0,f),u.shell("skin|boom","bay|boom",Oe,10.9,12.96,10,0,.5,6,.022,!0,"skin|boom"))}),n("houseBoot",{panel:!0,cut:"mid",ex:[0,.25,.95]},u=>u.lathe("skin2|mid",[[-.03,.19],[-.03,.58],[0,.58],[.04,.52],[.1,.3],[.15,.205]],A(4.96,3,0),A(0,1,0),40)),n("roofFit",{ex:[.1,.95,0]},u=>{u.rbox("skin2",.46,.2,.42,.08,3.9,3.085,0);for(let d of[1,-1]){let c=d>0?"|mid":"";u.rbox(`skin2${c}`,.3,.17,.3,.035,4.06,3.045,d*.375),u.rbox(`dark${c}`,.02,.11,.21,.02,3.906,3.05,d*.375)}u.cyl("antenna",A(4.3,3.1,.3),A(4.33,3.38,.3),.022,.012,8),u.cyl("antenna",A(4.1,3.1,-.3),A(4.13,3.33,-.3),.022,.012,8);for(let d of[1,-1])u.rbox("skin2",.22,.15,.22,.02,5.3,3.02,d*.585),u.rbox("dark",.012,.09,.1,.01,5.186,3.02,d*.6);u.lathe("antenna",[[0,.13],[.05,.14],[.09,.12],[.12,.06],[.125,0]],A(5.95,2.95,0),A(0,1,0),24),u.cyl("antenna",A(9.6,1.74,0),A(9.64,2,0),.016,.01,6)}),n("canopyRail",{},u=>{for(let d of[1,-1])u.side=d,u.tube("skin2",Array.from({length:22},(c,f)=>{let x=ke(1.3+f*.1,0);return[x.x,x.y+.004,x.z]}),.034,10)}),n("framesFwd",{ex:[0,-.12,0]},u=>{for(let d of[1,-1]){u.side=d;for(let c of[1.3,1.75,2.2,2.7,3.2,3.64])u.frame("rib",ke,c,.24,.98,18,.075,.01,.022+.006);for(let c of[.66,.95,1.22])u.frame("rib",bi,c,.08,.96,18,.05,.01,.022+.02);for(let c of[.26,.42,.6,.8])u.stringer("rib",ke,c,1.28,3.6,8,.018,.022+.016)}}),n("framesMid",{inside:!0,under:["mid","boom"],ex:[0,0,0]},u=>{for(let d of[1,-1]){u.side=d;for(let c of[4.15,4.62,5.3,5.85,6.4,6.95,7.5,8.05])u.frame("rib",ke,c,0,.98,20,.08,.012,.022+.006);for(let c of[3.95,4.5,5.42,5.95,6.5,7.05,7.6])u.frame("rib",Oe,c,c>4.5&&c<5.4?.3:.02,.98,18,.06,.012,.022+.006);for(let c of[.02,.2,.4,.58,.78])u.stringer("rib",ke,c,3.7,8.1,12,.02,.022+.016);for(let c of[.45,.72,.97])u.stringer("rib",Oe,c,3.97,8.1,14,.02,.022+.016)}u.side=1,u.box("bay",3.9,.02,1.16,5.75,1.86,0);for(let d of[.36,-.36])u.rbox("rib",4.3,.12,.05,.01,5.7,1.92,d)}),n("framesBoom",{inside:!0,under:["boom"],ex:[.55,0,0]},u=>{let d=Bs(13,c=>8.45+c*.44);for(let c of[1,-1]){u.side=c;for(let f of d)u.frame("rib",ke,f,0,.98,18,.05,.01,.022+.004);for(let f of d.filter((x,m)=>m%2===0))u.frame("rib",Oe,Math.min(f,12.8),.04,.96,8,.03,.01,.022+.004,!1);for(let f of[.02,.14,.27,.4,.54,.68,.84])u.stringer("rib",ke,f,8.1,13.78,14,.016,.022+.01)}u.side=1,u.n("boom frames",13)}),i("cheek","cheek",{ex:[-.2,-.05,1.45],open:{airframe:[0,0,0]}},(u,d,c,f)=>{u.shell(d,d.includes("|")?c:"skin2",On,.722,2.35,22,0,1,40,.022,!0,f),u.shell(d,c,On,2.35,4,14,0,1,40,.022,!0,f),s(u,d,On,r.cheek);for(let x of[!0,!1])u.shell(d,d,(m,p)=>On(.724,p).lerp(A(.724,1.27,.495),m),0,1,1,0,1,24,0,x);for(let x of[1.4,1.7,2,2.3,2.6,2.9,3.2,3.5,3.8]){let m=On(x,.27);u.cyl(d.replace("skin","antenna"),m,m.clone().add(A(0,0,.008)),.016,.014,10)}}),n("cheekAftP",{panel:!0,cut:"cheek",ex:[.35,-.1,1.2]},u=>{u.shell("skin|cheek","bay|cheek",On,4,5.95,18,0,1,40,.022,!0,"skin|cheek"),s(u,"skin|cheek",On,r.cheekAft);for(let[d,c]of[[1.52,.1],[1.2,.14]])u.rbox("antenna|cheek",c,.1,.02,.004,4.32,d,1.016)}),n("cheekAftS",{ex:[.35,-.1,-1.2]},u=>{u.side=-1,u.shell("skin","bay",On,4,5.95,18,0,1,40,.022,!0,"skin"),s(u,"skin",On,r.cheekAft)});for(let u of[1,-1])n(`rack${u>0?"P":"S"}`,{inside:!0,ex:[-.15,-.05,.98*u],open:{airframe:[0,0,.22*u]}},d=>{d.side=u;for(let m of[1.05,1.4,1.9,2.36,2.85,3.35,3.95,4.5,5.1,5.6])d.frame("rib",On,m,.05,.95,30,.045,.01,.022+.012);for(let m of[.12,.3,.5,.72,.9])d.stringer("rib",On,m,1.06,5.6,18,.016,.022+.016);d.box("bay",.5,.012,.22,1.45,1.09,.73),d.box("bay",2.35,.012,.31,2.88,1.09,.775),d.box("bay",.9,.012,.28,4.48,1,.76),d.box("bay",.9,.01,.26,4.5,1.32,.74);for(let[m,p,v,y,_]of[[4.32,1.23,.5,.26,"box"],[4.8,1.22,.44,.24,"dark"],[4.3,1.5,.44,.24,"dark"],[4.8,1.5,.46,.25,"box"]]){d.rbox(_,v,y,.26,.012,m,p,.71);for(let b of[-.3,-.1,.1])d.cyl("brass",A(m+b*v,p-y*.2,.84),A(m+b*v,p-y*.2,.86),.016,.014,10);for(let b=0;b<4;b++)d.box("line",v*.4,.006,.006,m+v*.2,p+y*(.05+b*.09),.842);for(let b of[-.44,.44])d.cyl("steel",A(m+b*v,p+y*.5,.81),A(m+b*v,p+y*.5+.02,.81),.012,.012,6)}d.tube("wire",[[3.9,1.34,.95],[4.3,1.31,.93],[4.9,1.31,.9],[5.5,1.36,.72]],.013,20),d.tube("hose",[[3.9,1.05,.9],[4.6,1.04,.92],[5.3,1.1,.78],[5.6,1.3,.6]],.016,20),d.box("bay",2.4,.01,.3,2.8,1.3,.78);let c=[[1.16,1.23,.3,.2,.16,"dark"],[1.64,1.24,.36,.22,.26,"box"],[2.12,1.24,.34,.22,.28,"dark"],[2.6,1.23,.36,.2,.28,"box"],[3.1,1.24,.4,.22,.28,"box"],[3.64,1.24,.44,.22,.28,"dark"],[1.9,1.47,.3,.18,.26,"box"],[2.36,1.48,.4,.19,.26,"dark"],[2.94,1.48,.5,.2,.26,"box"],[3.6,1.5,.46,.22,.26,"box"]],f=m=>m<1.25?Ht(.76,.85,ie((m-1)/.25)):m<2?Ht(.85,.925,(m-1.25)/.75):.935;c.forEach(([m,p,v,y,_,b],S)=>{let E=Math.min(.8,f(m-v/2)-.02-_/2);d.rbox(b,v,y,_,.012,m,p,E);let M=E+_/2;for(let w of[-.3,0,.3])d.cyl(S%2?"steel":"brass",A(m+w*v,p-y*.22,M),A(m+w*v,p-y*.22,M+.022),.016,.014,10);for(let w of[-.42,.42])d.torus("line",.022,.004,A(m+w*v,p+y*.18,M+.008),A(0,0,1),10,5);if(S%2)for(let w=0;w<5;w++)d.box("line",v*.5,.006,.006,m,p+y*(.1+w*.07),M+.002)}),d.n("avionics boxes",10);let x=[[1.64,2.12],[2.12,2.6],[2.6,3.1],[3.1,3.64]];for(let[m,p]of x)d.tube("wire",[[m,1.11,f(m)],[(m+p)/2,1.055,f((m+p)/2)+.005],[p,1.11,f(p)]],.011,12);for(let[m,p]of[[1.9,2.36],[2.36,2.94],[2.94,3.6]])d.tube("wire",[[m,1.39,f(m)+.01],[(m+p)/2,1.335,f((m+p)/2)+.015],[p,1.39,f(p)+.01]],.01,12);d.tube("wire",[[1.25,1.28,.83],[2,1.315,.93],[3,1.32,.95],[3.9,1.34,.94]],.013,30),d.n("looms",8),d.tube("line",[[.95,1.2,.6],[1.3,1.17,.64],[2.4,1.15,.62],[3.8,1.14,.62]],.04,30,10),d.n("ducts"),d.cyl("antenna",A(.98,1.2,.76),A(.9,1.2,.81),.035,.03,12)});for(let u of[1,-1])n("",{ex:[.2,.2,.4*u]},d=>{d.side=u;let c=(m,p,v,y=0)=>{let _=m(p,v);return A(_.x,_.y,_.z+y)};for(let m of[6.35,7]){let p=c(ke,m,.5);d.tube("antenna",[[m,p.y,p.z-.01],[m+.02,p.y,p.z+.05],[m+.2,p.y,p.z+.05],[m+.22,p.y,p.z-.01]],.012,12)}let f=c(ke,12.1,.5);d.rbox("skin2",.26,.2,.14,.02,f.x,f.y,f.z+.02,0,0,-.06),d.box("dark",.2,.14,.01,f.x,f.y,f.z+.092,0,0,-.06);for(let[m,p]of[[8.6,.4],[10.2,.42],[13,.4]]){let v=c(ke,m,p);d.cyl("antenna",v,A(v.x,v.y,v.z+.018),.026,.02,12)}for(let[m,p]of[[4.2,.4],[4.2,.66],[5,.72]]){let v=c(Oe,m,p);d.tube("antenna",[[m,v.y,v.z-.01],[m+.02,v.y,v.z+.06],[m+.19,v.y,v.z+.06],[m+.21,v.y,v.z-.01]],.013,12)}let x=c(Oe,4.75,.45);d.cyl("antenna",x,A(x.x-.02,x.y,x.z+.1),.012,.01,8),d.cyl("lens2",A(x.x-.01,x.y-.14,x.z),A(x.x-.01,x.y-.14,x.z+.02),.035,.03,14)});for(let u of[1,-1])n(`fittings${u>0?"P":"S"}`,{ex:[.2,.1,1.1*u]},d=>{d.side=u;let c=(x,m,p)=>x(m,p),f=c(On,1.14,.46);d.cyl("antenna",A(f.x,f.y,f.z-.004),A(f.x,f.y,f.z+.016),.05,.046,20),d.cyl("dark",A(f.x,f.y,f.z+.014),A(f.x,f.y,f.z+.026),.03,.026,16),d.bolts("antenna",A(f.x,f.y,f.z+.014),A(0,0,1),.04,6,.005,.005);for(let[x,m,p,v]of[[1.86,.52,.16,.06],[2.78,.2,.2,.05],[3.6,.6,.1,.1],[3.3,.24,.12,.04]]){let y=c(On,x,m);d.rbox("antenna",p,v,.012,.005,y.x,y.y,y.z+.003);for(let _=0;_<3;_++)d.box("dark",p*.84,v*.16,.004,y.x,y.y+(_-1)*v*.27,y.z+.011)}for(let[x,m]of[[1.45,.42],[2.1,.5],[2.6,.5],[3.1,.5],[3.75,.48]]){let p=c(On,x,m);d.rbox("antenna",.07,.016,.014,.004,p.x,p.y,p.z+.004),d.cyl("steel",A(p.x+.045,p.y,p.z),A(p.x+.045,p.y,p.z+.01),.007,.007,8)}for(let[x,m]of[[6.1,.36],[7.25,.4],[8.9,.34],[9.9,.36],[11,.4],[12.6,.36]]){let p=c(ke,x,m);d.cyl("antenna",A(p.x,p.y,p.z-.004),A(p.x,p.y,p.z+.006),.036,.034,18),d.cyl("dark",A(p.x,p.y,p.z+.005),A(p.x,p.y,p.z+.009),.02,.02,14)}for(let[x,m]of[[6.5,.28],[7.6,.28],[9.3,.24],[10.5,.26],[11.7,.24]]){let p=c(ke,x,m);d.rbox("antenna",.1,.02,.016,.005,p.x,p.y,p.z+.004)}for(let[x,m]of[[3.9,.5],[4.5,.52],[5.15,.5]]){let p=c(Oe,x,m);d.cyl("antenna",A(p.x,p.y,p.z-.004),A(p.x,p.y,p.z+.008),.024,.02,12)}});for(let u of[-1])n("",{ex:[-.3,-.4,.3*u]},d=>{d.side=u;let c=.11,f=A(1.5,.95,.617);d.lathe("antenna",[[0,.03],[.01,c*.8],[.06,c],[.14,c],[.22,c*.7],[.24,0]],f,A(1,0,0),26),d.cyl("lampW",A(f.x-.004,f.y,f.z),A(f.x+.02,f.y,f.z),c*.8,c*.8,26),d.torus("antenna",c*.82,.008,A(f.x-.004,f.y,f.z),A(1,0,0),26,8),d.rbox("strut",.12,.1,.06,.01,f.x+.12,1.02,.617)});for(let u of[1,-1]){let d=u>0?"|wing":"",c=u>0?"P":"S";n(`wingTop${c}`,{panel:u>0,cut:u>0?"wing":void 0,ex:[.1,.3,1.5*u]},f=>{f.side=u,f.shell(`skin${d}`,u>0?"bay|wing":"skin",bo,.6,2.46,10,0,1,20,.012,!1,`skin${d}`)}),n(`wing${c}`,{ex:[.1,0,1.5*u]},f=>{f.side=u,f.shell("skin2","bay",Ih,.6,2.46,10,0,1,20,.012,!0,"skin2"),f.add(Zy(),"skin"),f.rbox("skin2",.62,.17,.22,.025,5.14,1.725,2.575),f.cyl(u>0?"lampR":"lampG",A(4.84,1.725,2.57),A(4.81,1.725,2.57),.04,.03,16);for(let[x,m]of[[1.61,1.35],[2.37,1.42]]){f.rbox("skin2",.6,1.65-m,.165,.05,5.12,(1.65+m)/2,x),f.rbox("antenna",.74,.05,.08,.02,5.12,m+.005,x);for(let p of[4.9,5.34])f.cyl("steel",A(p,m,x-.05),A(p,m,x+.05),.014,.014,8)}}),n(`wingRibs${c}`,{under:u>0?["wing"]:["none"],ex:[.1,0,1.5*u]},f=>{f.side=u;for(let x of[.7,1,1.3,1.6,1.9,2.2,2.4])g(f,x);for(let x of[.2,.45,.7]){let m=bo(.62,x),p=bo(2.44,x);f.add(mp(m,p,.1),"rib")}f.n("wing ribs",7),f.tube("wire",[[5,1.73,.62],[5.02,1.72,1.4],[5,1.7,2.4]],.012,16)}),n(`store${c}`,{ex:[.1,-.55,1.5*u],store:!0},f=>{f.side=u;let x=(m,p=0,v=0)=>A(m,1.17+p,2.37+v);f.lathe("store",[[.012,0],[.012,.192],[0,.196],[0,.205],[.03,.207],[.05,.2],[1.6,.2],[1.62,.196],[1.62,.186],[1.6,.184],[1.6,0]],x(4.5),A(1,0,0),40);for(let[m,p]of[[1,0],[6,.074],[12,.148]])for(let v=0;v<m;v++){let y=v/m*Math.PI*2+.26,_=p*(m===12?1-.03*(v%2):1);f.cyl("void",x(4.52,Math.sin(y)*_,Math.cos(y)*_),x(4.508,Math.sin(y)*_,Math.cos(y)*_),.031,.031,14),f.torus("store",.0325,.0028,x(4.507,Math.sin(y)*_,Math.cos(y)*_),A(1,0,0),16,5)}for(let m of[4.94,5.3,5.98])f.torus("store",.2,.005,x(m),A(1,0,0),40,6);for(let m of[4.96,5.28])f.rbox("antenna",.07,.04,.05,.008,m,1.385,2.37);f.rbox("antenna",.5,.05,.06,.01,5.12,1.38,2.37)})}for(let u of[1,-1]){let d=u>0?"|engine":"",c=u>0?"P":"S";n(`cowl${c}`,{panel:u>0,cut:u>0?"engine":void 0,ex:[.1,.75,1.9*u]},f=>{f.side=u,f.shell(`skin${d}`,`bay${d}`,Os,5.5,6.98,15,.12,.7,32,.016,!0,`skin${d}`),s(f,`skin${d}`,Os,r.cowl)}),n(`nac${c}`,{ex:[.1,.05,1.05*u]},f=>{f.side=u,f.shell("skin","dark",Os,5.3,5.5,7,0,1,44,.016,!0,"rim"),f.shell("skin","bay",Os,5.5,6.98,8,.7,1,14,.016,!0,"skin"),f.shell("skin","bay",Os,5.5,6.98,8,0,.12,6,.016,!0,"rim"),f.torus("skin",.29,.045,A(5.31,2.41,1.04),A(1,0,0),36,10),f.rbox(`skin2${d}`,1.5,.36,.3,.05,6.15,2.06,.67),f.rbox(`skin2${d}`,1.5,.4,.2,.04,6.2,2.4,.64),f.rbox(`skin2${d}`,1.6,.17,.44,.04,6.3,2.67,.66,0),f.rbox("rib",1.36,.6,.02,.008,6.2,2.36,.6);for(let m of[5.62,5.9,6.2,6.5,6.8])f.box("line",.016,.58,.02,m,2.36,.618);for(let m of[2.16,2.36,2.56])f.box("line",1.34,.012,.016,6.2,m,.616);for(let m of[2.12,2.62])f.rbox("rib",1.4,.05,.2,.012,6.2,m,.67),f.box("skin2",.02,.07,.22,5.488,m,.67);let x=(m,p,v)=>{let y=Os(m,p);return A(y.x,Ht(2.39,y.y,v),Ht(1.035,y.z,v))};for(let[m,p,v]of[[.03,"steel",.013],[.07,"hose",.011],[.95,"wire",.008],[.925,"wire",.008],[.89,"hose",.012]]){f.tube(p,Bs(10,y=>x(5.58+y*.145,m+.006*Math.sin(y*1.3),.9)),v,44);for(let y of[5.66,6.02,6.55,6.8]){let _=x(y,m,.9);f.rbox("steel",.022,.034,.034,.006,_.x,_.y,_.z)}}for(let m=0;m<24;m++)for(let p of[.1,.86,.99]){let v=x(5.57+m*.06,p,.935),y=x(5.57+m*.06,p,.915);f.cyl("steel",v,y,.006,.005,5)}f.n("shroud lines",4),f.lathe("dark",[[5.4,.02],[5.36,.3]].reverse(),A(0,2.41,1.04),A(1,0,0),30),f.lathe("dark",[[5.4,.02],[5.36,.3]],A(0,2.41,1.04),A(1,0,0),30);for(let m of[5.75,6.3,6.85])f.torus("rib",.318,.012,A(m,2.39,1.035),A(1,0,0),36,6)}),n(`exh${c}`,{ex:[.95,.15,1.15*u],open:{engines:u>0?[.85,0,.15]:[0,0,0]}},f=>{f.side=u;let x=[[6.98,7.5,.1,.6,!0],[6.98,7.5,.6,1,!1],[6.98,7.5,0,.1,!1],[7.5,7.68,0,1,!1]];for(let[m,p,v,y,_]of x){let b=_?d:"";f.shell(`skin${b}`,`dark${b}`,Os,m,p,6,v,y,44*(y-v)|0,.03,!0,`dark${b}`)}for(let m of[!0,!1])f.shell("dark","dark",(p,v)=>Os(6.99,v).lerp(A(6.99,2.35,1.03),p),0,1,1,0,1,44,0,m);for(let[m,p]of[[2.56,1.16],[2.36,1.2],[2.15,1.16]])f.tube("hot",[[6.86,2.4+(m-2.36)*.4,1.04],[7.05,m-.01,1.05],[7.25,m,p-.04],[7.48,m,p]],.093,18,16),f.torus("steel",.097,.008,A(7.08,m-.008,1.06),A(1,0,.1),24,6),f.torus("steel",.097,.008,A(7.4,m,p-.008),A(1,0,.1),24,6);for(let[m,p]of[[2.43,.44],[2.265,.5],[2.1,.4]])f.rbox("hot",.5,.14,p,.03,7.36,m,1.02,0,.1,0),f.rbox("dark",.05,.09,p-.08,.01,7.6,m,1.04,0,.1,0);for(let m=0;m<6;m++)f.box(`dark${d}`,.05,.02,.4,7.12+m*.075,2.752-m*.002,1.03,0,0,.5);f.rbox("skin2",.24,.16,.13,.03,7.2,2.377,1.425),f.rbox("lampW",.1,.1,.02,.01,7.16,2.377,1.493),f.tube("antenna",[[7.3,2.68,1.24],[7.31,2.76,1.3],[7.33,2.765,1.42],[7.4,2.765,1.72]],.016,14),f.cyl("antenna",A(7.36,2.765,1.6),A(7.42,2.765,1.83),.034,.03,12),f.cyl("antenna",A(7.42,2.765,1.83),A(7.46,2.765,2),.013,.013,8),f.torus("antenna",.045,.009,A(7.46,2.765,1.98),A(.2,0,1),14,6),u<0&&(f.cyl("antenna",A(6.5,2.74,.93),A(6.5,2.79,.93),.03,.02,10),f.cyl("antenna",A(6.5,2.79,.93),A(6.5,2.92,.93),.008,.006,8))})}n("finP",{panel:!0,cut:"fin",ex:[1,.2,.85]},u=>u.shell("skin|fin","bay|fin",ii,1.1,3.655,24,0,.8,22,.014,!0,"skin|fin")),n("finS",{ex:[1,.2,-.75]},u=>{u.side=-1,u.shell("skin","bay",ii,1.1,3.655,24,0,.8,22,.014,!0,"skin2")}),n("fin",{ex:[1,.2,0]},u=>{for(let c of[1,-1])u.side=c,u.shell("skin2","bay",ii,1.1,3.655,18,.8,1,4,.01,!0,"skin2");u.side=1;for(let c of[1,-1]){u.side=c;for(let f of[!0,!1])u.shell("skin2","skin2",(x,m)=>{let p=ii(3.65,m);return A(p.x,p.y,p.z*(1-x))},0,1,1,0,1,18,0,f)}u.side=1,u.shell("skin2","skin2",(c,f)=>{let x=ii(c,1);return x.z*=1-2*f,x},1.1,3.655,18,0,1,1,0,!0);for(let c=0;c<9;c++){let f=1.5+c*.25,x=Bs(9,p=>ii(f,.06+p*.09)),m=[];for(let p=0;p<8;p++)m.push([x[p],x[p+1]]);for(let[p,v]of m)for(let y of[1,-1])u.cyl("rib",A(p.x,p.y,(p.z-.02)*y),A(v.x,v.y,(v.z-.02)*y),.009,.009,4,!0);u.add(C0(x,.02),"rib")}for(let c of[.3,.62])for(let f=0;f<12;f++){let x=ii(1.45+f*.175,c),m=ii(1.45+(f+1)*.175,c);u.add(mp(A(x.x,x.y,0),A(m.x,m.y,0),x.z*1.7,!0),"rib")}let d=(c,f,x,m)=>u.tube(x,Bs(18,p=>{let v=ii(1.35+p*.1,c+.006*Math.sin(p*1.7));return A(v.x,v.y,v.z-f)}),m,60);d(.47,.05,"wire",.011),d(.495,.052,"wire",.008),d(.53,.05,"hose",.01),d(.555,.05,"steel",.007);for(let c=0;c<9;c++){let f=1.5+c*.25;if(f>3)continue;let x=ii(f,.512);u.rbox("steel",.11,.014,.012,.003,x.x,x.y+.018,x.z-.036);for(let m=1;m<9;m++){let p=ii(f,.06+m*.085);u.cyl("steel",A(p.x,p.y+.006,p.z-.022),A(p.x,p.y+.006,p.z-.016),.005,.004,5)}}for(let[c,f]of[[.485,"brass"],[.54,"steel"]]){let x=ii(3.06,c);u.rbox(f,.07,.05,.035,.006,x.x,x.y,x.z-.045)}u.n("fin looms",4),u.n("fin clamps",6),u.n("fin ribs",9),u.cyl("antenna",A(14.5,3.62,0),A(14.56,4.9,0),.011,.004,6),u.rbox("antenna",.1,.06,.09,.02,14.98,3.48,0),u.ball("lampW",.03,15.02,3.48,0)}),n("boomEnd",{ex:[1.3,0,0]},u=>{for(let d of[1,-1]){u.side=d;let c=d>0?"|boom":"",f=(x,m)=>ke(13.81,m).lerp(A(13.9+.1*Math.sin(Math.PI*m),.84,0),x*.999);for(let x of[!1,!0])u.shell(`skin2${c}`,`bay${c}`,f,0,1,5,0,1,14,0,x),u.shell(`skin2${c}`,`skin2${c}`,(m,p)=>{let v=ke(13.81,0);return A(v.x,v.y,v.z*(1-p)).lerp(A(13.9,.84,0),m*.999)},0,1,4,0,1,1,0,x);for(let x of[!1,!0])u.shell(`skin${c}`,`skin${c}`,(m,p)=>{let v=ke(12.9+m*.92,0);return A(v.x,v.y+.004,v.z*(1-p))},0,1,2,0,1,1,0,x)}for(let d of[1,-1]){u.side=d;let c=d>0?"|boom":"",f=Oe(12.955,1).y;for(let x of[!1,!0])u.shell(`skin2${c}`,`skin2${c}`,(m,p)=>Oe(12.955,p).lerp(A(12.955,f,0),m),0,1,1,0,1,12,0,x)}u.side=1,u.rbox("skin2",.3,.34,.2,.05,13.9,.95,0)});let a=u=>R0({height:Math.max(.058,u.stab===void 0?u.height||0:u.stab*.5)},14.06,1.245,-26*$y),l=u=>(d,c)=>{let f=Math.abs(d)/1.7,x=Ht(13.66,13.78,f),m=Ht(14.66,14.5,f);return A(Ht(x,m,c),1.235+(u?1:-1)*Ht(.07,.05,f)*I0(c),d)};n("stabTop",{local:a,panel:!0,cut:"fin",ex:[1.6,.55,.2]},u=>u.shell("skin|fin","bay|fin",l(!0),.08,1.64,8,.06,.92,12,.008,!1,"skin|fin")),n("stab",{local:a,ex:[1.55,-.15,0]},u=>{u.shell("skin","skin2",l(!0),-1.7,.08,10,0,1,14,.008,!1,"skin2"),u.shell("skin","skin2",l(!0),.08,1.7,10,0,.06,2,.008,!1,"skin2"),u.shell("skin","skin2",l(!0),.08,1.7,10,.92,1,2,.008,!1,"skin2"),u.shell("skin","skin2",l(!0),1.64,1.7,1,.06,.92,10,.008,!1,"skin2");for(let d of[.12,.36,.6,.84,1.08,1.32,1.5])u.add(C0(Bs(9,c=>l(!0)(d,.08+c*.1)),.016,Bs(9,c=>l(!1)(d,.08+c*.1))),"rib");for(let d of[.25,.62]){let c=l(!1)(.1,d),f=l(!1)(1.6,d);u.cyl("rib",A(c.x,1.25,c.z),A(f.x,1.25,f.z),.014,.014,6)}u.n("tailplane ribs",7),u.shell("skin2","skin2",l(!1),-1.7,1.7,12,0,1,14,.008,!0,"skin2"),u.shell("bay","bay",(d,c)=>l(!1)(d,c).add(A(0,.012,0)),.1,1.62,8,.1,.9,10,0,!1);for(let d of[1.7,-1.7])u.shell("skin2","skin2",(c,f)=>l(!0)(d,c).lerp(l(!1)(d,c),f),0,1,14,0,1,1,0,d>0);u.cyl("strut",A(14.2,1.3,.12),A(14.2,1.3,-.12),.04,.04,12)});for(let u of[1,-1])n(`gear${u>0?"P":"S"}`,{local:d=>R0(d,2.95,1.05,-.145),ex:[0,-.35,.55*u]},d=>{d.side=u;let c=A(3.82,.325,1.015);h(d,c,.325,.21),d.cyl("strut",A(2.95,1.05,.7),A(3.78,.38,.83),.075,.062,16),d.cyl("strut",A(3.78,.33,.78),A(3.82,.325,.95),.045,.045,12),d.rbox("strut",.2,.15,.09,.025,3.75,.36,.84,0,0,-.35),d.n("brake calipers"),d.tube("strut",[[3.78,.34,.8],[3.8,.33,.74],[3.8,.35,.7]],.018,10),d.tube("strut",[[3.5,.63,.82],[3.56,.66,.95],[3.66,.665,1.09],[3.9,.665,1.11]],.014,14),d.tube("strut",[[3.52,.6,.83],[3.66,.625,.96],[3.78,.62,1.05]],.012,12),d.cyl("strut",A(3.35,1.2,.69),A(3.6,.56,.8),.058,.058,14),d.cyl("steel",A(3.6,.56,.8),A(3.68,.42,.82),.038,.038,12);for(let f of[.1,.5,.9])d.torus("strut",.059,.01,A(3.35,1.2,.69).lerp(A(3.6,.56,.8),f),A(.25,-.64,.22),16,6);d.tube("hose",[[3,1,.56],[3.35,.76,.7],[3.7,.5,.82],[3.8,.4,.86]],.01,18),d.tube("line",[[3.02,1.06,.58],[3.4,.74,.71],[3.74,.46,.82]],.007,14),d.n("brake hoses",2),d.rbox("strut",.16,.03,.14,.01,3.2,.62,.72,0,0,-.5),d.cyl("strut",A(3.25,.82,.62),A(3.2,.62,.72),.018,.018,8),d.n("steps")});n("tailGear",{local:u=>R0(u,13.72,.66,-.17),ex:[1.2,-.4,0]},u=>{h(u,A(14.46,.195,0),.195,.13);for(let d of[.1,-.1])u.cyl("strut",A(14.44,.2,d),A(14.3,.56,d*.7),.024,.03,10);u.cyl("strut",A(14.42,.2,.1),A(14.42,.2,-.1),.022,.022,8),u.cyl("strut",A(14.3,.56,0),A(13.72,.66,0),.05,.06,12),u.cyl("strut",A(14.28,.6,0),A(13.82,1.08,0),.045,.045,12),u.cyl("steel",A(14.3,.57,0),A(14.1,.78,0),.032,.032,10),u.n("strut links",2)});function h(u,d,c,f){u.lathe("tyre",[[-f/2,c*.56],[-f/2,c*.8],[-f*.42,c*.93],[-f*.26,c],[f*.26,c],[f*.42,c*.93],[f/2,c*.8],[f/2,c*.58],[f*.36,c*.52]],d,A(0,0,1),44);for(let x of[-.12,0,.12])u.torus("antenna",c*1.001,.004,A(d.x,d.y,d.z+x*f*1.4),A(0,0,1),44,5);u.lathe("strut",[[-f*.46,0],[-f*.46,c*.56],[f*.4,c*.56],[f*.36,c*.48],[f*.2,c*.4],[f*.22,c*.2],[f*.4,c*.17],[f*.42,0]],d,A(0,0,1),32),u.bolts("steel",A(d.x,d.y,d.z+f*.21),A(0,0,1),c*.31,8,.011,.014)}function g(u,d){u.add(C0(Bs(11,c=>bo(d,.02+c*.096)),.012,Bs(11,c=>Ih(d,.02+c*.096))),"rib")}}function Yy(n){let t=[[7.3,.682],[7.85,.517],[8.8,.507],[9.4,.672]],e=a=>{let l=0;for(;l<2&&t[l+1][0]<a;)l++;return Ht(t[l][1],t[l+1][1],ie((a-t[l][0])/(t[l+1][0]-t[l][0])))},i=-.43,s=.29,r=(a,l)=>A(a,e(a),Ht(s-.03,i+.03,l));n.shell("skin2","bay",r,7.3,9.4,18,0,1,4,.008,!0,"skin2");for(let[a,l]of[[s,"|boom"],[i,""]])n.shell(`skin2${l}`,`bay${l}`,(h,g)=>A(h,Ht(.74,e(h),g),g>.99?a+(a>0?-.03:.03):a),7.32,9.38,18,0,1,3,.006,a>0,`skin2${l}`);for(let[a,l]of[[7.95,.34],[8.35,.34],[8.76,.34]]){n.rbox("box",l,.05,.4,.012,a,.565,.02),n.rbox("dark",l,.06,.4,.01,a,.63,.02);for(let h of[-.12,0,.12])n.box("line",.02,.012,.38,a+h,.594,.02);for(let h of[-.1,.1])n.cyl("brass",A(a+h,.63,.22),A(a+h,.63,.245),.014,.012,8)}let o=a=>{let l=.5;for(;l<1&&ke(a,l).y>.742;)l+=.005;return Math.abs(ke(a,l).z)-.02};for(let[a,l]of[[s,"|boom"],[i,""]])for(let h of[!0,!1])n.shell(`skin2${l}`,`skin2${l}`,(g,u)=>A(g,.74,a>0?Ht(Math.min(o(g),a),a,u):Ht(Math.max(-o(g),a),a,u)),7.34,9.36,18,0,1,1,0,h);for(let a of[7.33,9.37])for(let l of[!0,!1])n.shell("skin2","skin2",(h,g)=>A(a,Ht(.742,e(a),h),Ht(i+.01,s-.01,g)),0,1,1,0,1,1,0,l);n.tube("wire",[[7.8,.63,.245],[8.15,.61,.262],[8.55,.61,.262],[8.95,.66,.2]],.01,20)}function C0(n,t,e){let i=[],s=e||n.map(h=>A(h.x,h.y,-h.z)),r=n.map((h,g)=>h.clone().lerp(s[g],t/Math.max(.05,h.distanceTo(s[g])))),o=s.map((h,g)=>h.clone().lerp(n[g],t/Math.max(.05,h.distanceTo(n[g])))),a=(h,g,u,d)=>{for(let c of[h,g,u,g,d,u,h,u,g,g,u,d])i.push(c.x,c.y,c.z)};for(let h=0;h<n.length-1;h++){let g=y=>[r[h].clone().lerp(o[h],y),r[h+1].clone().lerp(o[h+1],y)],[u,d]=g(0),[c,f]=g(.25),[x,m]=g(.75),[p,v]=g(1);a(u,d,c,f),a(x,m,p,v),h%2===0&&a(c,f,x,m)}let l=new he;return l.setAttribute("position",new qt(i,3)),l.computeVertexNormals(),l}function mp(n,t,e,i=!1){let s=t.clone().sub(n),r=new Ke(i?e:.012,s.length(),i?.012:e),o=s.clone().normalize(),a=i?A(0,0,1):A(1,0,0).addScaledVector(o,-o.x).normalize(),l=a.clone().cross(o),h=n.clone().add(t).multiplyScalar(.5);return i||(h.y-=e/2),r.applyMatrix4(new Jt().makeBasis(a,o,l).setPosition(h)),r}function Zy(){let n=[];for(let e=0;e<20;e++){let[i,s]=[bo(2.46,e/20),bo(2.46,(e+1)/20)],[r,o]=[Ih(2.46,e/20),Ih(2.46,(e+1)/20)];for(let a of[i,r,s,s,r,o])n.push(a.x,a.y,a.z)}let t=new he;return t.setAttribute("position",new qt(n,3)),t.computeVertexNormals(),t}var L0=A(0,0,1),ri=(n,t,e,i,s,r,o)=>{let a=i.clone().sub(e),l=a.clone().normalize(),h=l.clone().cross(o).normalize(),g=h.clone().cross(l),u=new Ke(a.length(),r,s);u.applyMatrix4(new Jt().makeBasis(l,g,h).setPosition(e.clone().add(i).multiplyScalar(.5))),n.add(u,t)},Jy="#58e39a";function vp(){let n=document.createElement("canvas");n.width=512,n.height=512;let t=n.getContext("2d"),e=new rs(n);e.colorSpace=hn;let i="",s=(o,a,l,h=22,g="left")=>{t.font=`600 ${h}px Inter, Arial, sans-serif`,t.textAlign=g,t.fillText(o,a,l)},r=(o,a)=>{t.save(),t.translate(o%2*256,o>1?256:0),t.beginPath(),t.rect(0,0,256,256),t.clip(),t.fillStyle="#030705",t.fillRect(0,0,256,256),t.strokeStyle=t.fillStyle=Jy,t.lineWidth=3,a(),t.restore()};return{tex:e,draw(o,a={},l=!1){let h=(d,c)=>Math.round((d||0)/c),g=(-(a.yaw||0)%360+360)%360,u=l?[h(o.nr,.5),h(o.torque,1),h(g,1),h(a.pitch,.5),h(a.roll,.5),h(a.y,.3),h(o.core,100)].join():`far${h(o.nr,10)}`;u!==i&&(i=u,r(0,()=>{t.save(),t.translate(128,132),t.rotate(-(a.roll||0)*Math.PI/180);let d=(a.pitch||0)*4;t.beginPath(),t.moveTo(-84,d),t.lineTo(-22,d),t.moveTo(22,d),t.lineTo(84,d);for(let c of[-40,40])t.moveTo(-26,d+c),t.lineTo(26,d+c);t.stroke(),t.restore(),t.beginPath(),t.moveTo(116,138),t.lineTo(128,130),t.lineTo(140,138),t.stroke(),s(String(Math.round(g)).padStart(3,"0"),128,32,26,"center"),s(`${Math.round(o.torque||0)}%`,10,60),s(`${Math.max(0,Math.round((a.y||0)*3.281))}`,246,60,22,"right"),s("FLT",10,246,18),s("ENG",246,246,18,"right")}),r(1,()=>{[["TQ",o.torque/115],["TQ",o.torque/115],["NG",o.core/47e3],["NG",o.core/47e3],["NR",o.nr/115]].forEach(([d,c],f)=>{let x=22+f*46;t.strokeRect(x,40,24,160);let m=156*Math.min(1,Math.max(0,c||0));t.fillRect(x+3,198-m,18,m),s(d,x+12,226,18,"center")}),s(`${Math.round(o.nr)}`,128,28,24,"center")}),r(2,()=>{t.strokeRect(22,22,212,212),t.save(),t.translate(128,138),t.rotate(-g*Math.PI/180),t.lineWidth=2,t.beginPath(),t.arc(0,0,46,0,7),t.moveTo(84,0),t.arc(0,0,84,0,7);for(let[d,c,f,x]of[[-90,-20,10,-70],[10,-70,80,-30],[-60,60,40,30]])t.moveTo(d,c),t.lineTo(f,x);t.stroke(),s("N",0,-88,20,"center"),t.restore(),t.beginPath(),t.moveTo(128,122),t.lineTo(138,150),t.lineTo(118,150),t.closePath(),t.stroke()}),r(3,()=>{["ENG 1","ENG 2","HYD","FUEL","ELEC"].forEach((d,c)=>{s(d,20,50+c*40,22),s(c<2?o.nr>5?"RUN":"OFF":"OK",236,50+c*40,22,"right")})}),e.needsUpdate=!0)}}}function _p(n){let t=[[1.31,1.84],[1.75,1.86],[2.66,2.2],[2.63,2.765],[1.74,2.4],[1.31,2.08]],e=[[2.79,2.08],[3.36,2.15],[3.78,2.74],[3.74,2.805],[2.76,2.805]],i=[[1.24,1.75],[2.2,1.84],[3.62,1.93],[3.96,1.93],[3.98,2.876],[2.72,2.87],[1.7,2.47],[1.23,2.12]],s=(u,d)=>{let c=u.reduce((f,x)=>[f[0]+x[0]/u.length,f[1]+x[1]/u.length],[0,0]);return u.map(([f,x])=>[f+(c[0]-f)*d,x+(c[1]-x)*d])},r=u=>(d,c)=>si(d,c)+u,o=(u,d)=>{u.plate(d,i,[s(t,-.015),s(e,-.02)],.022,si),u.plate(d.includes("|")?"cabin|sill":"cabin",s(i,.01),[s(t,.01),s(e,.01)],.012,r(-.024))},a=(u,d,c)=>{u.plate(c,s(d,-.07),[d],.022,r(.015),.003),u.plate("cabin",s(d,-.05),[s(d,.035)],.02,r(-.01)),u.plate("seal",s(d,-.004),[s(d,.016)],.006,r(.0165)),u.plate("glass",s(d,-.02),[],.006,r(-.002)),d.forEach(([f,x],m)=>{let[p,v]=d[(m+1)%d.length],y=Math.max(2,Math.round(Math.hypot(p-f,v-x)/.07)),_=s(d,-.038),b=_[(m+1)%d.length];for(let S=0;S<y;S++){let E=(S+.5)/y,M=Ht(_[m][0],b[0],E),w=Ht(_[m][1],b[1],E);u.cyl("antenna",A(M,w,si(M,w)+.014),A(M,w,si(M,w)+.018),.006,.005,6)}})},l=(u,d,c)=>{let f=si(d,c)-.02;u.tube("cabin",[[d-.07,c,f],[d-.07,c-.01,f-.05],[d+.07,c+.03,f-.05],[d+.07,c+.04,f]],.009,18,8)};n("canopyP",{cut:"canopy",panel:!0,ex:[-.25,.55,1]},u=>{o(u,"skin|sill");for(let[d,c]of[[4.05,2.45],[4.05,2.1]])u.tube("antenna",[[d,c,.58],[d+.02,c,.66],[d+.16,c,.66],[d+.18,c,.58]],.012,12)});let h=(u,d)=>({sys:"cockpit",at:[u[0],u[1],si(...u)],axis:A(d[0]-u[0],d[1]-u[1],si(...d)-si(...u)).normalize().toArray(),deg:-104});n("canopyDoorF",{ex:[-.45,.8,1.5],tilt:h([1.74,2.42],[2.64,2.79])},u=>{a(u,t,"skin"),l(u,2.1,1.97)}),n("canopyDoorR",{ex:[.05,.95,1.5],tilt:h([2.76,2.825],[3.74,2.825])},u=>{a(u,e,"skin"),l(u,3.05,2.12)}),n("canopyS",{ex:[-.25,.55,-1]},u=>{u.side=-1,o(u,"skin"),a(u,t,"skin"),a(u,e,"skin"),l(u,2.1,1.97),l(u,3.05,2.12)}),n("canopyTop",{ex:[-.35,1.05,0]},u=>{let d=[[1.25,2.12],[1.71,2.475],[2.72,2.872],[3.62,2.882]].map(([c,f])=>[c,f,si(c,f)-.02]);for(let c=0;c<3;c++){let[f,x]=[d[c],d[c+1]],m=A(x[0]-f[0],x[1]-f[1],0),p=m.length();m.normalize();let v=A(-m.y,m.x,0),y=(_,b,S=0)=>A(f[0]+m.x*_,f[1]+m.y*_,b*Ht(f[2],x[2],_/p)).addScaledVector(v,S);u.shell("glass","glass",(_,b)=>y(_,b*2-1,.004),.02,p-.02,1,.03,.97,1,0,!0);for(let _ of[1,-1]){ri(u,"skin",y(-.012,_*.95,.012),y(p+.012,_*.95,.012),.062,.02,v),ri(u,"cabin",y(0,_*.94,-.016),y(p,_*.94,-.016),.05,.034,v),ri(u,"seal",y(.05,_*.875,.013),y(p-.05,_*.875,.013),.007,.008,v);for(let b=1;b<p/.06;b++)u.cyl("antenna",y(b*.06,_*.955,.02),y(b*.06,_*.955,.025),.0055,.005,6)}for(let[_,b]of[[.02,.06],[p-.02,.06]]){ri(u,"skin",y(_,.98,.012),y(_,-.98,.012),b,.022,v),ri(u,"cabin",y(_,.95,-.014),y(_,-.95,-.014),b*.8,.032,v);let S=_<.1?.036:-.036;ri(u,"seal",y(_+S,.87,.013),y(_+S,-.87,.013),.007,.008,v);for(let E=-8;E<=8;E++)u.cyl("antenna",y(_,E*.11,.022),y(_,E*.11,.027),.0055,.005,6)}if(c<2){let _=y(0,c?.62:-.5,.05),b=y(.2,c?-.1:.16,.04);u.cyl("antenna",y(0,c?.62:-.5,0),_,.018,.014,12),u.tube("void",[_,_.clone().lerp(b,.5).addScaledVector(v,.018),b],.007,12,6),ri(u,"void",y(.1,c?.42:-.42,.026),y(.16,c?-.62:.66,.026),.01,.018,v)}}u.plate("antenna",[[2.62,2.89],[2.95,2.9],[2.86,3.02]],[],.014,()=>.007)});let g=(u,d,c,f,x,m,p)=>{let v=new Wn(x,x),y=v.attributes.uv;for(let _=0;_<4;_++)y.setXY(_,(p%2+y.getX(_))/2,((p>1?0:1)+y.getY(_))/2);v.rotateY(Math.PI/2),u.add(v,"screen",u.at(d,c,f,0,0,m))};for(let[u,d,c]of[["front",1.98,1.18],["rear",3.16,1.62]]){let f=u==="front";n(`seat_${u}`,{ex:[f?-.5:-.1,f?1.15:1.5,0],open:{cockpit:[0,f?.04:.06,0]}},x=>{x.rbox("armour",.035,.9,.5,.012,d+.335,c+.54,0,0,0,-.2),x.rbox("armour",.5,.035,.5,.012,d+.02,c+.1,0,0,0,-.08);for(let p of[1,-1]){x.plate("armour",[[d-.22,c+.1],[d+.26,c+.08],[d+.45,c+.98],[d+.3,c+.99],[d+.16,c+.86],[d+.1,c+.46],[d-.02,c+.32],[d-.2,c+.26]],[],.018,()=>p*.262+.009,.004);for(let[v,y]of[[-.12,.17],[.2,.2],[.26,.6],[.34,.9]])x.cyl("steel",A(d+v,c+y,p*.27),A(d+v,c+y,p*.277),.007,.006,8)}x.rbox("seat",.42,.08,.4,.035,d+.02,c+.165,0,0,0,-.08);for(let p=0;p<7;p++)x.rbox("seat",.075,.075,.38,.03,d+.2+p*.0165,c+.26+p*.081,0,0,0,-.2);x.rbox("seat",.1,.16,.24,.04,d+.345,c+.94,0,0,0,-.2);for(let p of[1,-1])x.rbox("seat",.13,.15,.05,.02,d+.3,c+.94,p*.14,0,p*.3,-.2);for(let p of[1,-1]){let v=(y,_=.045)=>{for(let b=0;b<y.length-1;b++)ri(x,"strap",A(...y[b]),A(...y[b+1]),_,.006,A(-.9,.4,0))};v([[d+.27,c+.84,p*.08],[d+.2,c+.72,p*.09],[d+.12,c+.4,p*.05],[d+.05,c+.26,0]]),v([[d+.16,c+.24,p*.19],[d+.06,c+.262,p*.09],[d+.04,c+.26,0]]),x.cyl("steel",A(d+.22,c-.08,p*.18),A(d+.44,c+.82,p*.18),.014,.014,10),x.rbox("steel",.01,.03,.055,.003,d+.155,c+.56,p*.07,0,0,-.2)}x.lathe("steel",[[0,.032],[.01,.034],[.016,.028],[.016,0]],A(d+.045,c+.262,0),A(-.35,1,0),20),x.n("seat harnesses"),x.n("seat rails",2)}),n(`panel_${u}`,{ex:[f?-.75:-.35,f?.95:1.3,0]},x=>{let m=d-(f?.42:.5),p=c+(f?.46:.6),v=f?-.28:-.42,y=f?.31:.16,_=f?.215:.195,b=f?0:.055,S=Math.cos(v),E=Math.sin(v),M=(w,R,P=0)=>A(m+.062+P*S-w*E,p+P*E+w*S,R);x.rbox("cabin",.12,.36,.84,.03,m,p,0,0,0,v),x.shell("cabin","cabin",(w,R)=>{let P=(R*2-1)*.43,C=Math.abs(R*2-1);return A(m-.14+w*y,p+_-.05*C**4+.012*Math.sin(w*Math.PI)-w*.015,P)},0,1,8,0,1,24,.022,!1),x.tube("seat",Array.from({length:13},(w,R)=>{let P=R/6-1;return A(m-.135+y,p+_-.025-.05*Math.abs(P)**4,P*.425)}),.013,40,8);for(let w of[1,-1]){let R=M(b,w*.225,.008);x.rbox("dark",.026,.215,.215,.008,R.x,R.y,R.z,0,0,v);let P=M(b,w*.225,.0225);g(x,P.x,P.y,P.z,.15,v,f?w>0?2:3:w>0?1:0);for(let C=-2;C<=2;C++)for(let[D,N]of[[.092,C*.028],[-.092,C*.028],[C*.028,.092],[C*.028,-.092]]){let B=M(b+D,w*.225+N,.024);x.rbox("head",.008,.012,.014,.002,B.x,B.y,B.z,0,0,v)}for(let C of[.092,-.092]){let D=M(b+C,w*.317,.02);x.cyl("box",D,M(b+C,w*.317,.034),.007,.006,12)}x.n("displays")}if(f){let w=M(.1,0,.1);x.rbox("cabin",.15,.13,.24,.03,w.x,w.y,0,0,0,-.12);for(let P of[1,-1])x.lathe("seat",[[0,.046],[.02,.05],[.03,.046],[.03,.036],[.01,.034]],A(w.x+.07,w.y-.008,P*.055),A(1,-.12,0),28),x.cyl("lens",A(w.x+.072,w.y-.008,P*.055),A(w.x+.084,w.y-.01,P*.055),.035,.033,24);let R=M(-.1,0,.07);x.rbox("cabin",.11,.25,.17,.02,R.x,R.y,0,0,0,-.16),g(x,R.x+.0565,R.y+.045,0,.1,-.16,2);for(let P=0;P<8;P++)x.rbox("line",.008,.009,.014,.002,R.x+.05,R.y-.045-(P>>2)*.03,(P%4-1.5)*.03,0,0,-.16);for(let P of[1,-1])x.tube("seat",[[R.x,R.y-.02,P*.09],[R.x+.07,R.y-.03,P*.125],[R.x+.08,R.y-.12,P*.125]],.018,16,10),x.cyl("line",A(R.x+.078,R.y+0,P*.125),A(R.x+.078,R.y-.012,P*.125),.008,.008,10)}else for(let[w,R]of[[.115,.034],[.115,-.034],[.045,0],[-.03,0]]){let P=w===.045?.036:.028;x.lathe("head",[[0,P+.005],[.008,P+.004],[.008,P]],M(w,R,0),A(S,E,0),26),x.cyl("void",M(w,R,0),M(w,R,.004),P,P,24),ri(x,"line",M(w,R,.006),M(w+P*.7,R+P*.3,.006),.003,.002,A(S,E,0))}if(f)for(let w=0;w<12;w++){let R=M(.145,(w-5.5)*.064,0);x.cyl(w%4?"line":"brass",R,M(.145,(w-5.5)*.064,.02),.005,.004,8)}x.lathe("seat",[[0,.06],[.03,.05],[.06,.026],[.1,.018]],A(d-.2,c-.02,0),L0.clone().set(0,1,0),20),x.tube("cabin",[[d-.2,c+.04,0],[d-.22,c+.16,0],[d-.19,c+.3,0]],.014,14,10),x.rbox("seat",.045,.12,.045,.02,d-.185,c+.35,0,0,0,.2),x.cyl("line",A(d-.19,c+.41,.008),A(d-.193,c+.42,.008),.008,.007,10),x.tube("cabin",[[d+.1,c+.06,.34],[d-.14,c+.2,.34]],.016,8,10),x.rbox("seat",.13,.05,.05,.02,d-.2,c+.235,.34,0,0,-.5);for(let w of[1,-1]){x.rbox("head",.03,.12,.1,.01,d-.62,c+.1,w*.13,0,0,.4);for(let R=0;R<4;R++)x.box("line",.006,.005,.09,d-.604-R*.01,c+.075+R*.022,w*.13,0,0,.4);x.cyl("steel",A(d-.62,c+.04,w*.13),A(d-.5,c-.04,w*.13),.012,.012,8),x.n("pedals"),x.rbox("cabin",.72,.16,.13,.015,d,c+.18,w*.45),x.n("consoles");for(let R=0;R<6;R++){let P=d-.28+R*.108;x.rbox("dark",.1,.008,.116,.003,P,c+.262,w*.45);for(let C=0;C<6;C++)x.cyl((R+C)%5?"box":"brass",A(P-.03+C%3*.03,c+.266,w*.45-.026+(C>2)*.052),A(P-.03+C%3*.03,c+.276+R%2*.006,w*.45-.026+(C>2)*.052),R%2?.0045:.008,R%2?.003:.007,8)}x.tube("hose",[[m,p-.12,w*.3],[m+.04,c+.02,w*.42],[d+.4,c+0,w*.5]],.012,18),x.tube("cabin",[[m,p-.14,w*.22],[m+.06,c+0,w*.38],[d+.4,c-.01,w*.46]],.009,18)}x.n("sticks"),x.n("collectives"),x.n("conduits",4),x.box("cabin",1.02,.018,1.06,d+.02,c-.04,0)})}for(let u of[1,-1])n(`sidewall${u>0?"P":"S"}`,{ex:[-.2,.6,.7*u]},d=>{d.side=u;let c=u>0?"|cheek":"",f=(x,m,p=.045)=>A(x,m,si(x,m)-p);for(let x of[!0,!1])d.shell(`cabin${c}`,`cabin${c}`,(m,p)=>{let v=ke(m,p);return v.z-=.115,v},1.36,3.62,16,.02,.42,6,0,x);for(let[x,m,p]of[[[1.62,1.83],[2.2,1.89],.018],[[2.2,1.89],[3.9,1.985],.018],[[2.71,1.95],[2.7,2.8],.02],[[3.9,1.98],[3.9,2.82],.02],[[1.7,2.42],[2.7,2.81],.014],[[2.7,2.82],[3.9,2.83],.016]])ri(d,"cabin",f(...x),f(...m),p*2,p*1.7,L0);for(let[x,m,p,v]of[[2.95,2,.34,.12],[3.45,2.05,.3,.14],[1.55,1.84,.3,.1]]){let y=f(x,m,.1);d.rbox("cabin",p,v,.07,.008,y.x,y.y,y.z,0,0,.05);for(let _=0;_<8;_++)for(let b of[-1,1])d.cyl("box",A(x+(_-3.5)*p*.115,m+b*v*.26,y.z-.034),A(x+(_-3.5)*p*.115,m+b*v*.26,y.z-.044),.005,.004,6)}d.cyl("steel",f(3,2.76,.07),f(3.55,2.5,.07),.01,.01,10),d.cyl("cabin",f(3.55,2.5,.07),f(3.8,2.38,.07),.018,.018,12),d.tube("cabin",[f(1.62,1.79,.1),f(2.1,1.84,.07),f(3,1.91,.06),f(3.85,1.95,.06)],.011,30),d.tube("hose",[f(2.4,1.86,.08),f(3.1,1.88,.08),f(3.8,1.9,.08)],.014,20),d.n("breaker panels",3),d.n("hatch struts")});n("cockpitFront",{ex:[-.6,.5,0]},u=>{for(let d of[1,-1]){u.side=d;for(let c of[!0,!1])u.shell("cabin","cabin",(f,x)=>{let m=bi(1.258,x);return A(1.262+f*.004,Ht(m.y-.012,1.5,f),m.z*.97*(1-f))},0,1,1,0,.8,16,0,c)}u.side=1,u.rbox("cabin",.2,.02,.96,.008,1.36,2.02,0,0,0,.1)}),n("screenWall",{ex:[-.3,1.2,0]},u=>{u.rbox("armour",.03,.7,.86,.01,2.62,1.72,0,0,0,-.12),u.shell("glass","glass",(d,c)=>A(2.66+d*.1,2.08+d*.66,(c*2-1)*.42),0,1,1,.01,.99,1,0);for(let d of[1,-1])ri(u,"cabin",A(2.66,2.08,d*.42),A(2.76,2.74,d*.42),.022,.022,L0);ri(u,"cabin",A(2.76,2.74,-.42),A(2.76,2.74,.42),.022,.022,A(0,1,0))}),n("bulkhead",{ex:[0,0,0]},u=>{let d=c=>(c>1.9?si(3.66,c):.6)-.05;for(let c of[3.655,3.665])u.shell(c>3.66?"cabin":"bay","bay",(f,x)=>A(c,1+f*1.8,(x*2-1)*d(1+f*1.8)),0,1,12,0,1,1,0,c>3.66);for(let c of[-.3,0,.3])u.box("rib",.03,1.74,.03,3.685,1.88,c);for(let c of[1.3,1.7,2.1,2.5])u.box("rib",.03,.03,d(c)*2-.04,3.685,c,0);for(let c of[-.22,.22]){u.rbox("cabin",.05,.5,.36,.012,3.63,2.3,c);for(let f=0;f<4;f++)u.rbox("seat",.02,.1,.33,.01,3.602,2.12+f*.12,c)}})}var Ky="#ff5a1f",Ka={uX:{value:0},uThermal:{value:0},uPower:{value:0},uNr:{value:0},uSkin:{value:null},uAccent:{value:new zt(Ky)}},ja=Ka,D0={skin:["#6c6a64",.72,0,"skin"],skin2:["#605e58",.74,0,"skin"],turret:["#54544e",.6,0,"gear"],void:["#131416",.85,0,"gear"],seal:["#a7a8a1",.6,0,"gear"],antenna:["#45443f",.66,0,"skin"],blade:["#4a4845",.62,0,"blade"],tyre:["#1c1d21",.9,0,"gear"],strut:["#47453e",.55,.2,"gear"],store:["#605e57",.66,0,"store"],bay:["#767244",.68,0,"in"],rib:["#8c8757",.6,.05,"in"],rim:["#a39d6e",.6,0,"in"],box:["#5d605c",.55,.1,"in"],dark:["#23241f",.6,.1,"in"],gearbox:["#719c92",.5,.05,"in"],wire:["#8e7f3c",.6,0,"in"],steel:["#a3a39e",.46,.8,"in"],engine:["#6f6b64",.48,.75,"in"],hot:["#6a5e54",.5,.7,"in"],head:["#3d3c37",.52,.35,"in"],line:["#b7b9b4",.45,.6,"in"],hose:["#1f201e",.75,0,"in"],cabin:["#1e1f1f",.72,0,"in"],seat:["#262724",.88,0,"in"],strap:["#55564a",.85,0,"in"],armour:["#3a3c38",.6,.1,"in"],tank:["#33342f",.8,0,"in"],brass:["#857a58",.5,.55,"in"],screen:["#050807",.3,0,"in"]},Za=n=>n.split("|")[0],ur={lens:["#565260",.05,.9],lens2:["#3d372b",.06,.9],mirror:["#b0a79d",.09,1],lampW:["#8d908a",.16,.1],lampR:["#5a120d",.14,.1],lampG:["#0e3d2a",.14,.1]},U0=n=>Za(n)==="glass"||ur[Za(n)]?"glass":D0[Za(n)][3],jy={engine:.55,hot:1,gearbox:.42,steel:.3,head:.12,tyre:.02};function Qy(n,t=16){let e=n,i=n/2,s=document.createElement("canvas");s.width=e,s.height=i;let r=s.getContext("2d"),o=e/4.8,a=Ph(41);r.fillStyle="rgb(160,128,128)",r.fillRect(0,0,e,i);for(let m=0;m<260;m++){let p=a()*e,v=a()*i,y=(.04+a()*.28)*o,_=a()<.6?132:184,b=.1+.12*a();for(let S of[-e,0,e])for(let E of[-i,0,i]){if(p+S+y<0||p+S-y>e||v+E+y<0||v+E-y>i)continue;let M=r.createRadialGradient(p+S,v+E,0,p+S,v+E,y);M.addColorStop(0,`rgba(${_},128,${_<150?100:150},${b})`),M.addColorStop(1,`rgba(${_},128,128,0)`),r.fillStyle=M,r.fillRect(p+S-y,v+E-y,2*y,2*y)}}for(let m=0;m<90;m++){let p=a()*e,v=a()*i,y=(.08+a()*.4)*o,_=r.createLinearGradient(0,v,0,v+y);_.addColorStop(0,`rgba(112,128,104,${.16+.2*a()})`),_.addColorStop(1,"rgba(112,128,128,0)"),r.fillStyle=_,r.fillRect(p,v,(.004+a()*.012)*o,y)}for(let m=0;m<620;m++){let p=a()*4.8*o,v=a()*2.4*o,y=(.02+a()*a()*.14)*o,_=a()<.62,b=r.createRadialGradient(p,v,0,p,v,y);b.addColorStop(0,_?`rgba(112,128,146,${.06+.16*a()})`:`rgba(192,128,116,${.06+.12*a()})`),b.addColorStop(1,_?"rgba(112,128,146,0)":"rgba(192,128,116,0)"),r.fillStyle=b,r.save(),r.translate(p,v),r.scale(1,.5+a()),r.translate(-p,-v),r.fillRect(p-y,v-y,2*y,2*y),r.restore()}for(let m=0;m<420;m++){let p=a()*e,v=(.1+a()*a()*.8)*o,y=a()*i-v*.3,_=a()<.65?"84,128,150":"212,128,112",b=r.createLinearGradient(0,y,0,y+v);b.addColorStop(0,`rgba(${_},0)`),b.addColorStop(.15,`rgba(${_},${.05+.15*a()})`),b.addColorStop(1,`rgba(${_},0)`),r.fillStyle=b,r.fillRect(p,y,(.003+a()*a()*.026)*o,v)}let l=(m,p,v,y)=>{r.strokeStyle="rgba(100,122,140,0.26)",r.lineWidth=.026*o,r.beginPath(),r.moveTo(m*o,p*o),r.lineTo(v*o,y*o),r.stroke();let _=Math.hypot(v-m,y-p);for(let b=0;b<_;b+=.05){let S=b/_,E=(m+(v-m)*S)*o,M=(p+(y-p)*S)*o,w=(.02+a()*.07)*o,R=a()*a()*.5,P=r.createRadialGradient(E,M,0,E,M,w);if(P.addColorStop(0,`rgba(70,126,150,${R})`),P.addColorStop(1,"rgba(70,126,150,0)"),r.fillStyle=P,r.fillRect(E-w,M-w,2*w,2*w),p===y&&a()<.3){let C=(.05+a()*.3)*o,D=r.createLinearGradient(0,M,0,M+C);D.addColorStop(0,`rgba(66,126,150,${.15+.3*a()})`),D.addColorStop(1,"rgba(66,126,150,0)"),r.fillStyle=D,r.fillRect(E,M,(.003+a()*.014)*o,C)}}r.strokeStyle="rgb(58,52,168)",r.lineWidth=Math.max(1.4,.0085*o),r.beginPath(),r.moveTo(m*o,p*o),r.lineTo(v*o,y*o),r.stroke()},h=(m,p,v=.0052)=>{r.fillStyle="rgb(84,92,150)",r.beginPath(),r.arc(m*o,p*o,v*o*1.5,0,7),r.fill(),r.fillStyle="rgb(168,176,120)",r.beginPath(),r.arc(m*o,p*o,v*o,0,7),r.fill()},g=[0,.62,1.02,1.74,2.3,2.96,3.5,4.22,4.8],u=[0,.46,.98,1.36,1.92,2.4];for(let m=0;m<8;m++)for(let p=0;p<5;p++){let v=a();r.fillStyle=v<.45?`rgba(118,128,140,${.12+.34*a()})`:`rgba(186,128,116,${.08+.26*a()})`,r.fillRect(g[m]*o,u[p]*o,(g[m+1]-g[m])*o,(u[p+1]-u[p])*o)}let d=[0,.62,1.02,1.74,2.3,2.96,3.5,4.22],c=[0,.46,.98,1.36,1.92];d.forEach((m,p)=>l(m,p%3===1?.46:0,m,p%3===2?1.36:2.4)),c.forEach((m,p)=>l(p%2?.62:0,m,p%2?4.22:4.8,m));for(let m of d)for(let p=.02;p<2.4;p+=.034)h(m+.018,p),h(m-.018,p);for(let m of c)for(let p=.02;p<4.8;p+=.034)h(p,m+.018);let f=[[.12,.1,.36,.26],[.72,.56,.22,.32],[1.16,.08,.42,.3],[1.86,.52,.32,.36],[2.42,1.04,.4,.24],[3.06,.1,.3,.28],[3.58,.56,.48,.34],[.14,1.46,.36,.36],[1.14,1.46,.44,.36],[3.04,1.44,.34,.4],[4.3,1.02,.38,.26],[2.04,2,.2,.3],[4.34,2,.34,.3]];for(let[m,p,v,y]of f){r.strokeStyle="rgb(54,44,170)",r.lineWidth=Math.max(1.4,.009*o),r.beginPath(),r.roundRect(m*o,p*o,v*o,y*o,.035*o),r.stroke(),r.fillStyle=`rgba(${a()<.5?148:172},132,128,0.45)`,r.fill();for(let[_,b]of[[.1,.12],[.9,.12],[.1,.88],[.9,.88],[.5,.12],[.5,.88]])h(m+v*_,p+y*b,.008)}for(let m=0;m<420;m++){let p=a()<.5?d[a()*d.length|0]+(a()-.5)*.03:a()*4.8,v=a()<.5?c[a()*c.length|0]+(a()-.5)*.03:a()*2.4;r.fillStyle=`rgba(196,122,110,${.25+.4*a()})`,r.fillRect(p*o,v*o,(.002+a()*.008)*o,(.002+a()*.005)*o)}for(let m=0;m<260;m++){let p=a()*e,v=a()*i,y=(a()-.5)*1.2,_=(.01+a()*a()*.07)*o;r.strokeStyle=`rgba(222,134,104,${.2+.4*a()})`,r.lineWidth=Math.max(.8,(.001+a()*.0025)*o),r.beginPath(),r.moveTo(p,v),r.lineTo(p+Math.cos(y)*_,v+Math.sin(y)*_),r.stroke()}let x=new rs(s);return x.wrapS=x.wrapT=Fn,x.anisotropy=t,x}var t2=`
varying vec3 vRest; varying vec3 vRN;
uniform float uThermal, uPower, uNr, uWork, uDis, uHeat; uniform vec3 uAccent;
float h31(vec3 p){ p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float vn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
#ifdef SKIN
uniform sampler2D uSkin;
vec4 skinTex(){
  vec3 a = abs(vRN); vec3 dx = dFdx(vRest), dy = dFdy(vRest);
  vec2 uv, gx, gy;
  if (a.z >= a.x && a.z >= a.y) { uv = vec2(vRest.x, -vRest.y); gx = vec2(dx.x, -dx.y); gy = vec2(dy.x, -dy.y); }
  else if (a.y >= a.x) { uv = vec2(vRest.x, vRest.z + 0.7); gx = dx.xz; gy = dy.xz; }
  else { uv = vec2(vRest.z + 0.3, -vRest.y); gx = vec2(dx.z, -dx.y); gy = vec2(dy.z, -dy.y); }
  vec2 k = vec2(1.0/4.8, 1.0/2.4);
#ifdef LITE
  return texture2D(uSkin, uv * k);
#else
  return textureGrad(uSkin, uv * k, gx * k, gy * k);
#endif
}
#endif
float spot(vec3 c, vec3 r){ vec3 d = (vec3(vRest.xy, abs(vRest.z)) - c) / r; return exp(-dot(d, d)); }
`,e2=`
  vec4 tx = skinTex();
#ifdef LITE
  float gr = 0.5;
#else
  float gr = vn(vRest * vec3(1.3, 2.1, 1.7)) * 0.6 + vn(vRest * 5.0) * 0.4;
#endif
  diffuseColor.rgb *= max(0.2, 1.0 + (tx.r - 0.615) * 1.75) * (0.74 + 0.52 * gr);
  // dirt is brown, worn paint is grey; soot trails back from the exhausts onto the boom
  diffuseColor.rgb *= mix(vec3(0.985, 0.975, 0.93), vec3(1.0), smoothstep(0.36, 0.64, tx.r));
#ifndef LITE
  diffuseColor.rgb *= 1.0 - 0.34 * spot(vec3(9.3, 2.15, 0.6), vec3(1.5, 0.42, 0.6)) * (0.6 + 0.6 * gr);
#endif
  diffuseColor.rgb *= mix(vec3(0.80, 0.79, 0.775), vec3(1.0), smoothstep(0.7, 1.75, vRest.y));`,n2=`#include <normal_fragment_maps>
  { float h = tx.g * 0.0065; vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition);
    vec3 r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1) * faceDirection;
    vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
    float lim = 1.4 * abs(det) / max(length(g), 1e-12);
    normal = normalize(max(abs(det), 1e-12) * normal - g * min(1.0, lim)); }`,i2=`#include <opaque_fragment>
  if (uThermal > 0.001) {
    float eng = spot(vec3(6.1, 2.25, 1.04), vec3(0.75, 0.42, 0.42));
    float exh = spot(vec3(7.55, 2.2, 1.0), vec3(0.42, 0.5, 0.5));
    float box = spot(vec3(4.96, 2.5, 0.0), vec3(0.55, 0.6, 0.6)) * 0.7 + spot(vec3(14.0, 3.0, 0.1), vec3(0.3)) * 0.7 + spot(vec3(13.0, 1.4, 0.0), vec3(0.28)) * 0.5;
    float ngb = spot(vec3(5.15, 2.33, 1.04), vec3(0.3)) * 0.6;
    float heat = (eng * 0.5 + exh * 1.05) * uPower + (box * 0.5 + ngb) * uNr + uHeat * (0.25 * uNr + 0.75 * uPower);
    float lum = dot(gl_FragColor.rgb, vec3(0.3, 0.6, 0.1));
    float fres = 1.0 - abs(dot(normalize(vViewPosition), normal));
    float v = 0.17 + 0.3 * sqrt(max(lum, 0.0)) + 0.10 * fres + heat * 0.95;
    v = v / (1.0 + 0.16 * v * v);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(v * v * 1.05), uThermal);
  }`,yp=n=>`attribute vec4 aOut; uniform float uX;
`+n.replace("#include <project_vertex>",`transformed += aOut.xyz * uX;
#include <project_vertex>`),N0=(n,t)=>(n.onBeforeCompile=e=>{t==="glass"&&(e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 normal = normalize(normal + 0.05 * vec3(sin(vViewPosition.x * 2.3 + vViewPosition.y), sin(vViewPosition.y * 2.9), 0.0));`).replace("#include <opaque_fragment>","float rf = dot(totalSpecular, vec3(0.3, 0.6, 0.1)); gl_FragColor = vec4((outgoingLight - totalSpecular) * diffuseColor.a + totalSpecular, mix(diffuseColor.a, 1.0, clamp(rf * 0.8, 0.0, 0.85)));").replace("#include <premultiplied_alpha_fragment>","")),e.uniforms.uX=Ka.uX,e.vertexShader=yp(e.vertexShader),t!=="depth"&&(e.uniforms.uThermal=Ka.uThermal,e.fragmentShader=`uniform float uThermal;
`+e.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.05 + 0.35 * dot(gl_FragColor.rgb, vec3(0.333))) * gl_FragColor.a, uThermal);`))},n.customProgramCacheKey=()=>`apart-${t}`,n),bp=()=>N0(new io({depthPacking:ju}),"depth"),s2=new Set(["input","engine2","gears","mast","tailshaft","finshaft"]),Ja={tex:null};function Mp({texSize:n=4096}={}){let t=vp();Ka.uSkin.value=Qy(n,n<=1024?1:16);let e=new Map,i=(l,h,g,u,d=null)=>{let c=u.split("|")[1],f=!!c&&!s2.has(c),x=c==="blades",m=g==="skin"||g==="store";return l.userData.u=d?d.userData.u:{uWork:{value:0},uDis:{value:0},uHeat:{value:jy[h]||0}},l.onBeforeCompile=p=>{Object.assign(p.uniforms,Ka,l.userData.u),p.vertexShader=`varying vec3 vRest; varying vec3 vRN;
`+yp(p.vertexShader).replace("#include <begin_vertex>",`#include <begin_vertex>
 vRest = position; vRN = normal;`);let v=(m?`#define SKIN
`:"")+(d?`#define LITE
`:"")+(f?`#define DISSOLVE
`:"")+(x?`#define WIPE
`:"")+t2+p.fragmentShader;v=v.replace("#include <map_fragment>",`
        #ifdef DISSOLVE
        #ifdef WIPE
        // the rotor blades draw in from the tip to the hub
        if (uDis > 0.001 && distance(vRest.xz, vec2(4.96, 0.0)) > mix(7.5, 1.0, uDis)) discard;
        #else
        if (uDis > 0.001) { float n = vn(vRest * 9.0) * 0.6 + vn(vRest * 34.0) * 0.4; if (n < uDis * 1.04) discard; }
        #endif
        #endif
        ${m?e2:d?"":"diffuseColor.rgb *= 0.9 + 0.2 * vn(vRest * 14.0);"}
        diffuseColor.rgb = mix(diffuseColor.rgb, uAccent, uWork * 0.97);`),m&&!d&&(v=v.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = clamp(roughnessFactor + (tx.b - 0.5) * 0.5, 0.46, 1.0);`),v=v.replace("#include <normal_fragment_maps>",n2)),v=v.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += uAccent * uWork * 0.16; // enough to be seen in a dark bay, not enough to flatten the part`),p.fragmentShader=v.replace("#include <opaque_fragment>",i2)},l.customProgramCacheKey=()=>`apache-${m?"skin":"plain"}${d?"-lite":""}${f?"-cut":""}${x?"-wipe":""}${h==="screen"?"-screen":""}`,l},s=l=>{let h=e.get(l);if(h)return h;let g=Za(l);if(g==="glass")h=new eo({color:"#22303c",roughness:.03,metalness:0,ior:1.6,transparent:!0,premultipliedAlpha:!0,opacity:.3,envMap:Ja.tex,envMapIntensity:.62,depthWrite:!1});else if(ur[g]){let[u,d,c]=ur[g];h=new eo({color:u,roughness:d,metalness:c,clearcoat:g==="mirror"?0:1,clearcoatRoughness:.04,envMap:Ja.tex,envMapIntensity:g==="mirror"?.95:.8})}else{let[u,d,c,f]=D0[g];h=i(new to({color:u,roughness:d,metalness:c,envMapIntensity:.75}),g,f,l),g==="screen"&&(h.emissive.set("#ffffff"),h.emissiveMap=t.tex,h.emissiveIntensity=.9)}return(g==="glass"||ur[g])&&N0(h,g==="glass"?"glass":"optic"),h.name=l,e.set(l,h),h},r={},o=new Map;return{get:s,lite:l=>{let h=o.get(l);if(h)return h;let g=Za(l.name);return g==="glass"?h=new Qn({color:"#59615f",transparent:!0,opacity:.3,side:Ye,depthWrite:!1}):ur[g]?h=new no({color:{mirror:"#77736e",lens:"#1a2140",lens2:"#1b1d16"}[g]||ur[g][0],emissive:"#04060f"}):h=i(new no({color:l.color,emissive:l.emissive,emissiveMap:l.emissiveMap,emissiveIntensity:l.emissiveIntensity}),g,D0[g][3],l.name,l),(g==="glass"||ur[g])&&N0(h,g==="glass"?"glass-lite":"optic-lite"),h.name=l.name,o.set(l,h),h},screens:t,all:()=>[...e.values()],sky(l){Ja.tex=l;for(let h of e.values())h.envMap&&(h.envMap=l)},set(l,h,g){let u=r[l]??=[...e.entries()].filter(([d])=>d.split("|")[1]===l).map(([,d])=>d);for(let d of u)d.userData.u&&(d.userData.u[h].value=g)}}}var Sp=()=>new Se({transparent:!0,depthWrite:!1,side:Ye,uniforms:{uA:{value:0},uF:{value:0},uCol:{value:new zt("#3d4a52")}},vertexShader:"varying vec3 vN; varying vec3 vP; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalMatrix * normal; vP = -mv.xyz; gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform vec3 uCol; uniform float uA; uniform float uF; varying vec3 vN; varying vec3 vP; void main(){ float f = pow(clamp(1.0 - abs(dot(normalize(vN), normalize(vP))), 0.0, 1.0), 2.2); gl_FragColor = vec4(mix(uCol, vec3(0.115, 0.106, 0.092), uF), mix(0.018 + 0.34 * f, 0.6, uF) * mix(uA, 1.0, uF)); }"});var Mi=A(4.96,3.6,0),F0=.13,we=A(14.03,3,.7),Mn=A(0,1,0);function wp(n,t,e,i,s,r,o){let a=l=>(h,g)=>{let u=ie(g),d=r(h),c=d.le-u*d.c,f=d.t*2.6*(.2969*Math.sqrt(u)-.126*u-.3516*u*u+.2843*u**3-.1*u**4)*(l?1:-.72),x=Math.cos(d.tw),m=Math.sin(d.tw),p=c-d.mid;return A(d.mid+p*x-f*m,p*m+f*x,h).applyMatrix4(o)};n.shell(t,t,a(!0),e,i,s,0,1,12,0,!0),n.shell(t,t,a(!1),e,i,s,0,1,12,0,!1);for(let[l,h]of[[e,!0],[i,!1]])n.shell(t,t,(g,u)=>a(!0)(l,g).lerp(a(!1)(l,g),u),0,1,10,0,1,1,0,h)}function Ep(n){let t=(l,h,g)=>n(l,{...h,dy:F0},g),e=[{k:"rotor",at:Mi,axis:Mn}];t("mast",{ex:[0,1.35,0]},l=>{l.lathe("head",[[0,.27],[.04,.27],[.1,.2],[.3,.165],[.34,.165]],A(4.96,2.9,0),Mn,32),l.bolts("steel",A(4.96,2.94,0),Mn,.245,16,.011,.014),l.cyl("steel",A(4.96,3.2,0),A(4.96,3.46,0),.115,.115,32)}),t("derot",{ex:[0,2.35,0],open:{head:[0,.3,0]}},l=>{l.lathe("head",[[0,.125],[.17,.125],[.175,.16],[.34,.16],[.35,.19],[.41,.195],[.42,.13],[.6,.125]],A(4.96,3.72,0),Mn,36),l.bolts("steel",A(4.96,4.125,0),Mn,.175,20,.008,.01);for(let h=0;h<12;h++){let g=h/12*6.283;l.box("head",.012,.12,.02,4.96+Math.cos(g)*.165,3.97,Math.sin(g)*.165,0,-g,0)}l.rbox("box",.1,.13,.1,.015,4.85,4.25,.1),l.rbox("box",.11,.12,.11,.015,5.07,4.23,-.09),l.rbox("dark",.1,.1,.09,.01,5,4.24,.13);for(let h of[.4,1.7,2.9,4.2,5.4])l.tube("hose",[[4.96+Math.cos(h)*.15,4.1,Math.sin(h)*.15],[4.96+Math.cos(h)*.21,4.2,Math.sin(h)*.21],[4.96+Math.cos(h+.3)*.17,4.34,Math.sin(h+.3)*.17]],.012,12);l.cyl("head",A(4.96,4.28,0),A(4.96,4.345,0),.13,.24,24);for(let h of[1,-1])l.tube("hose",[[4.96,4.335,h*.4],[4.94,4.29,h*.36],[4.93,4.28,h*.26],[4.95,4.22,h*.21],[4.96,4.16,h*.17]],.013,18),l.cyl("antenna",A(4.96,4.35,h*.41),A(4.96,4.3,h*.41),.018,.018,8),l.tube("hose",[[4.9,4.14,h*.17],[4.88,4.16,h*.24],[4.9,4.2,h*.25],[4.92,4.22,h*.18]],.013,12)});let i=A(4.96,4.572,0),s=(l,h)=>{let g=(h-.5)*Math.PI,u=Math.cos(g),d=Math.sin(g),c=.47+.186*Math.sign(u)*Math.abs(u)**.8;return A(i.x+Math.cos(l)*c*ie(h*14),i.y-.228*Math.sign(d)*Math.abs(d)**.9,i.z+Math.sin(l)*c*ie(h*14)*1)};t("radomeP",{panel:!0,cut:"radome",ex:[-.1,3.75,.55],open:{head:[0,.42,0]}},l=>l.shell("skin2|radome","dark|radome",s,.02,Math.PI+.12,36,0,.86,26,.022,!1,"skin2|radome")),t("radomeS",{ex:[0,3.35,-.3],open:{head:[0,.42,0]}},l=>{l.shell("skin2","dark",s,Math.PI+.126,Math.PI*2+.014,34,0,.86,26,.022,!1,"skin2"),l.shell("skin2","dark",s,0,Math.PI*2,56,.862,1,6,.022,!1,"skin2");for(let h=0;h<40;h++){let g=h/40*6.283,u=s(g,.84);l.cyl("antenna",u,u.clone().add(A(Math.cos(g)*.004,-.003,Math.sin(g)*.004)),.008,.007,6)}}),t("radar",{ex:[0,3.05,0],open:{head:[0,.42,0]}},l=>{l.lathe("box",[[0,.1],[0,.36],[.02,.4],[.04,.4],[.05,.1],[.12,.1]],A(4.96,4.385,0),Mn,32),l.rbox("box",.06,.2,.98,.015,4.84,4.58,0,0,.5,.1);for(let h=0;h<11;h++)l.box("line",.008,.17,.012,4.805+(h-5)*.0405,4.585,(5-h)*.074+.02,0,.5,.1);l.rbox("dark",.26,.2,.3,.015,5.12,4.56,-.12),l.rbox("box",.22,.22,.22,.015,5.08,4.57,.2),l.rbox("armour",.16,.12,.2,.01,5.3,4.53,.08),l.tube("line",[[5.15,4.67,.2],[5.28,4.71,.16],[5.4,4.65,0],[5.36,4.49,-.08]],.035,20,10);for(let h of[-.2,0,.14])l.tube("wire",[[5,4.47,h],[5.02,4.43,h+.04],[4.96,4.39,h*.4]],.01,10);l.n("radar boxes",4),l.rbox("box",.2,.16,.24,.015,5.28,4.56,-.2),l.rbox("dark",.16,.18,.18,.012,5.1,4.56,-.4),l.rbox("box",.2,.15,.16,.012,5.2,4.54,.4),l.rbox("box",.5,.02,.8,.008,5.16,4.45,0);for(let h of[-.36,-.12,.12,.36])l.cyl("steel",A(5,4.44,h),A(4.88,4.56,h*.9),.012,.012,8),l.cyl("brass",A(5.19,4.5,h*.7),A(5.215,4.5,h*.7),.014,.012,8);l.tube("line",[[4.88,4.64,.36],[4.98,4.72,.36],[5.1,4.71,.3],[5.16,4.66,.22]],.022,18,8),l.tube("wire",[[5.2,4.47,.46],[5.05,4.46,.5],[4.9,4.47,.4],[4.86,4.5,.25]],.011,18)});let r=l=>new Jt().makeTranslation(0,l.coll/63*.05-.02,0);t("swashFixed",{ex:[0,1.55,0],local:r},l=>{l.lathe("head",[[0,.2],[0,.285],[.02,.31],[.06,.31],[.08,.28],[.08,.2],[0,.2]],A(4.96,3.16,0),Mn,40);for(let h of[.5,2.6,4.7])l.rbox("head",.1,.07,.07,.012,4.96+Math.cos(h)*.345,3.17,Math.sin(h)*.345,0,-h),l.n("actuator lugs")}),t("swashTurn",{ex:[0,1.75,0],spins:e,local:r},l=>{l.lathe("head",[[0,.2],[0,.31],[.015,.335],[.07,.335],[.1,.28],[.12,.2],[0,.2]],A(4.96,3.255,0),Mn,40);for(let h=0;h<4;h++){let g=h*Math.PI/2+.62;l.rbox("head",.13,.05,.07,.012,4.96+Math.cos(g)*.36,3.28,Math.sin(g)*.36,0,-g)}l.bolts("steel",A(4.96,3.35,0),Mn,.28,16,.009,.012)});for(let l of[.5,2.6,4.7])t("",{ex:[0,1.2,0]},h=>{let g=(u,d)=>A(4.96+Math.cos(l)*u,d,Math.sin(l)*u);h.cyl("steel",g(.36,3.16),g(.47,2.72),.018,.018,10),h.cyl("gearbox",g(.47,2.74),g(.52,2.3),.05,.05,14),h.rbox("gearbox",.12,.12,.1,.015,4.96+Math.cos(l)*.53,2.28,Math.sin(l)*.53,0,-l),h.tube("line",[g(.56,2.62),g(.62,2.5),g(.6,2.28)],.008,8),h.n("actuators"),h.n("control rods",2)});t("hub",{ex:[0,1.95,0],spins:e},l=>{l.lathe("head",[[-.2,.13],[-.2,.24],[-.16,.27],[-.1,.25],[-.085,.33],[-.055,.34],[-.05,.2],[.05,.2]],Mi,Mn,36),l.torus("steel",.2,.018,A(4.96,3.4,0),Mn,32,8)}),t("hubTop",{ex:[0,2.15,0],spins:e,open:{head:[0,.2,0]}},l=>{l.lathe("head",[[.05,.2],[.055,.34],[.085,.33],[.1,.22],[.15,.2],[.15,.14]],Mi,Mn,36),l.bolts("steel",A(4.96,3.665,0),Mn,.28,12,.014,.02),l.n("hub bolts",12),l.bolts("brass",A(4.96,3.73,0),Mn,.17,12,.009,.012)});for(let l=0;l<4;l++){let h=l*Math.PI/2,g=new Jt().makeTranslation(Mi.x,Mi.y,Mi.z).multiply(new Jt().makeRotationY(h)),u=(y,_,b)=>A(y,_,b).applyMatrix4(g),d=A(0,0,1).applyAxisAngle(Mn,h),c=A(1,0,0).applyAxisAngle(Mn,h),f=u(0,0,.3),x=y=>{let _=Ht(1.8,-3.4,ie(y.lift))*(1-.35*ie(y.nr/100)*(1-ie(y.lift))),b=y.disc?y.disc.a+h:0;return Hi(f,c,_*Math.PI/180-(y.disc?y.disc.f*Math.sin(b)+y.disc.r*Math.cos(b):0))},m=y=>x(y).multiply(Hi(Mi,d,-(y.pitch+1.5)*Math.PI/180)),p=y=>({rbox:(_,b,S,E,M,w,R,P,...C)=>{let D=u(w,R,P);y.rbox(_,b,S,E,M,D.x,D.y,D.z,0,h+(C[0]||0),0)},cyl:(_,b,S,...E)=>y.cyl(_,u(...b),u(...S),...E)}),v=(y,_=0)=>[d.x*y,_,d.z*y];t(`arm${l}`,{ex:[0,1.95,0],exl:v(.45),spins:e,local:m},y=>{let _=p(y);_.rbox("head",.24,.21,.3,.04,0,0,.42),_.rbox("head",.3,.19,.5,.045,0,0,.72),_.rbox("head",.32,.2,.18,.04,0,0,1);for(let b of[.098,.108])_.rbox(b>.1?"antenna":"steel",.1,.006,.56,.002,0,b,.64);for(let b of[1,-1]){for(let S of[.6,.72,.84])_.rbox("head",.02,.15,.03,.006,b*.15,0,S);_.cyl("steel",[b*.11,-.125,1],[b*.11,.125,1],.016,.016,12),_.cyl("head",[b*.11,.12,1],[b*.11,.135,1],.026,.024,10)}for(let b of[.46,.66,.9])_.cyl("steel",[0,.1,b],[0,.17,b],.006,.006,6);y.tube("wire",[u(.02,.17,.46),u(.04,.18,.56),u(.02,.165,.66),u(.05,.18,.78),u(.02,.165,.9),u(.1,.1,1.08),u(.1,.06,1.2)],.006,30);for(let b of[.36,.54])_.rbox("antenna",.018,.05,.018,.004,-.11,.11,b);y.n("strap packs"),_.cyl("steel",[0,-.1,1.02],[0,.1,1.02],.032,.032,14),_.rbox("head",.32,.12,.14,.02,0,0,1.13),y.n("lead-lag links");for(let b of[-.13,.13])_.cyl("steel",[b,-.075,1.14],[b,.085,1.14],.022,.022,12),_.cyl("head",[b,-.055,1.14],[b,.07,1.14],.04,.04,14);_.cyl("head",[.1,-.03,.4],[.3,-.06,.32],.036,.026,10),_.rbox("head",.05,.05,.05,.01,0,-.1,.5),y.n("droop stops"),y.tube("hose",[u(.05,.1,.3),u(.1,.14,.5),u(.06,.12,.8),u(.08,.06,1.05)],.007,16)}),t(`damper${l}`,{ex:[0,1.95,0],exl:v(.45,.16),spins:e,local:m,openl:{head:v(.1,.14)}},y=>{let _=p(y);for(let b of[1,-1]){_.rbox("head",.085,.16,.42,.025,b*.185,.01,.7),_.rbox("antenna",.014,.12,.34,.012,b*.226,.01,.7),_.rbox("head",.016,.06,.2,.008,b*.234,.01,.7);for(let S of[.46,.94])_.cyl("steel",[b*.175,.01,S-.05],[b*.175,.01,S+.05],.024,.024,10),_.cyl("brass",[b*.175,-.05,S+(S<.7?-.05:.05)],[b*.175,.07,S+(S<.7?-.05:.05)],.02,.02,10);for(let S of[.56,.84])for(let E of[-.03,.05])_.cyl("steel",[b*.23,E,S],[b*.246,E,S],.008,.008,6);y.n("dampers")}}),t(`link${l}`,{ex:[0,1.85,0],exl:v(.2),spins:e,local:r},y=>{let _=u(.3,-.06,.32),b=u(.24,-.31,.33);if(y.cyl("steel",_,b,.016,.016,10),y.cyl("brass",_.clone().lerp(b,.3),_.clone().lerp(b,.5),.024,.024,6),y.ball("head",.03,_.x,_.y,_.z),y.ball("head",.03,b.x,b.y,b.z),y.n("pitch links"),l%2===0){let S=u(-.2,-.16,.12),E=u(-.42,-.2,.1),M=u(-.32,-.32,.06);y.cyl("head",S,E,.026,.02,8),y.cyl("head",E,M,.02,.024,8),y.n("scissors")}}),t(`blade${l}`,{ex:[0,1.95,0],exl:v(1.35),spins:e,local:m,blade:!0},y=>{wp(y,"blade|blades",1.1,7.315,64,b=>{let S=ie((b-1.1)/.55),E=S*S*(3-2*S),M=Math.max(0,b-6.86)*Math.tan(20*Math.PI/180);return{c:Ht(.24,.533,E)-Math.max(0,b-6.86)*.12,le:Ht(.12,.16,E)-M,t:Ht(.1,.05,E),tw:-(9*Math.PI)/180*(b/7.315-.75),mid:0}},g);let _=p(y);_.rbox("blade|blades",.24,.1,.3,.035,0,0,1.3);for(let b=0;b<8;b++){let S=Ht(.1,.05,ie((.24+b*.045)/.55))*.5;_.cyl("steel|blades",[.02-b%2*.1,-.01,1.34+b*.045],[.02-b%2*.1,S+.005,1.34+b*.045],.011,.011,8)}})}let o=A(0,0,1),a=[{k:"tail",at:we,axis:o,s:-1}];n("tailMast",{ex:[1.1,.2,1],open:{tail:[0,0,.25]}},l=>{l.lathe("head",[[-.06,.12],[0,.13],[.05,.13],[.07,.09],[.34,.075]],A(we.x,we.y,.3),o,28),l.bolts("steel",A(we.x,we.y,.35),o,.11,10,.009,.012),l.cyl("head",A(we.x-.16,3.12,.3),A(we.x-.16,3.12,.52),.04,.04,12),l.cyl("steel",A(we.x-.16,3.12,.52),A(we.x-.16,3.12,.6),.016,.016,8),l.n("tail servo")}),n("tailSwash",{ex:[1.1,.2,1.25],spins:a,open:{tail:[0,0,.42]}},l=>{l.lathe("head",[[0,.07],[0,.15],[.03,.16],[.05,.15],[.05,.07]],A(we.x,we.y,.585),o,24);for(let h=0;h<4;h++){let g=h*1.571+.5;l.cyl("steel",A(we.x+Math.cos(g)*.15,we.y+Math.sin(g)*.15,.61),A(we.x+Math.cos(g)*.17,we.y+Math.sin(g)*.17,h%2?.8:.69),.01,.01,8)}l.n("tail pitch links",4),l.n("tail swashplate"),l.n("spider")}),[[0,.7,.62],[55,.82,1]].forEach(([l,h,g],u)=>{for(let d of[0,180])n(`tailBlade${u}${d?"b":"a"}`,{ex:[1.1,.2,1.45+u*.35],spins:a,open:{tail:[0,0,g]},blade:!0},c=>{let f=(l+d)*Math.PI/180,x=new Jt().makeTranslation(we.x,we.y,h).multiply(new Jt().makeRotationZ(-f)).multiply(new Jt().makeBasis(A(1,0,0),A(0,0,-1),A(0,1,0)));wp(c,"blade",.26,1.397,22,p=>{let v=ie((p-.26)/.16),y=Ht(.08,.253,v*v*(3-2*v))-Math.max(0,p-1.3)*.5;return{c:y,le:y*.42-Math.max(0,p-1.3)*.3,t:Ht(.05,.03,v),tw:.16,mid:0}},x);let m=(p,v,y)=>A(p,v,y).applyMatrix4(x);c.cyl("head",m(0,0,0),m(0,0,.3),.04,.03,12),c.cyl("steel",m(-.04,0,.2),m(.04,0,.2),.016,.016,8);for(let p of[.34,.4,.46])c.cyl("steel",m(0,-.03,p),m(0,.03,p),.01,.01,6);d||(c.cyl("head",A(we.x,we.y,h-.045),A(we.x,we.y,h+.045),.085,.085,20),c.bolts("steel",A(we.x,we.y,h+.045),o,.06,6,.009,.012),c.n("hub forks")),c.n("tail straps")})})}function Hi(n,t,e){return new Jt().makeTranslation(n.x,n.y,n.z).multiply(new Jt().makeRotationAxis(t,e)).multiply(new Jt().makeTranslation(-n.x,-n.y,-n.z))}var en=A(1,0,0),oi=A(0,1,0),Mo=A(0,0,1),Ze=A(4.96,0,0),So=2.4,$n=1.04,O0=1+138/48,r2=O0*141/52,Lh=[A(5.46,2.26,0),A(8.35,1.765,0),A(10.62,1.53,0),A(12.86,1.285,0)],cs=A(13,1.29,0);function Tp(n){for(let c of[1,-1]){let f=c>0?"P":"S",x=c>0?1:0,m=A(0,So,$n),p=(b,S=0,E=0)=>A(b,So+S,$n+E),v=(b,S,E,M={})=>n(`${b}${f}`,{inside:!0,ex:[S*.7+.1,.35,1.45*c],open:{engines:[S*x,0,.42*x]},...M},w=>{w.side=c,E(w)});v("engA",-.5,b=>{b.lathe("engine",[[5.5,.125],[5.5,.19],[5.52,.2],[5.6,.2],[5.68,.17],[5.7,.185],[5.715,.185],[5.73,.155],[5.86,.15],[5.865,.175],[5.885,.175],[5.89,.15],[6,.155],[6,.19],[6.02,.19],[6.02,.1]],m.clone().setX(0),en,44),b.lathe("engine",[[5.44,0],[5.45,.05],[5.5,.1],[5.62,.115]],m.clone().setX(0),en,28);for(let S=0;S<12;S++){let E=S/12*6.283;b.box("engine",.1,.07,.006,5.56,So+Math.cos(E)*.155,$n+Math.sin(E)*.155,E+.4,0,0)}for(let S of[5.715,5.885,6.02])b.bolts("steel",p(S),en,.172,24,.006,.01);b.rbox("engine",.34,.1,.26,.03,5.84,So+.225,$n),b.cyl("dark",p(5.72,.29,-.07),p(5.95,.29,-.07),.048,.048,16),b.cyl("engine",p(5.7,.3,.07),p(5.86,.3,.07),.055,.055,16),b.rbox("dark",.13,.1,.12,.015,5.97,So+.28,$n+.06),b.rbox("box",.2,.13,.05,.01,5.84,So-.02,$n+.2);for(let S of[-.06,0,.06])b.cyl("brass",p(5.84+S,-.06,.22),p(5.84+S,-.09,.235),.013,.013,8);b.n("separator"),b.n("engine sensors",4);for(let S=0;S<6;S++){let E=-.6+S*.62;b.tube(S%3===2?"wire":"line",[p(5.66,Math.cos(E)*.2,Math.sin(E)*.2),p(5.78,Math.cos(E+.2)*.2,Math.sin(E+.2)*.2),p(5.9,Math.cos(E+.1)*.19,Math.sin(E+.1)*.19),p(6,Math.cos(E)*.205,Math.sin(E)*.205)],.008,16)}b.n("engine tubes",4),b.n("engine harnesses",2)}),v("engB",.06,b=>{b.lathe("engine",[[6.03,.1],[6.03,.19],[6.05,.19],[6.06,.17],[6.1,.195],[6.2,.2],[6.25,.185],[6.26,.2],[6.28,.2],[6.28,.1]],m.clone().setX(0),en,44),b.lathe("hot",[[6.28,.1],[6.285,.175],[6.37,.165],[6.38,.185],[6.395,.185],[6.395,.1]],m.clone().setX(0),en,44);for(let S of[6.05,6.28])b.bolts("steel",p(S),en,.185,24,.006,.01);for(let S=0;S<12;S++){let E=S/12*6.283,M=(w,R)=>p(R,Math.cos(E)*w,Math.sin(E)*w);b.cyl("brass",M(.18,6.1),M(.222,6.09),.011,.009,8),b.tube("line",[M(.218,6.09),M(.236,6.12),M(.225,6.17)],.005,6,5)}b.torus("line",.226,.009,p(6.17),en,40,6),b.torus("wire",.214,.007,p(6.235),en,40,6),b.n("engine tubes",4),b.n("engine harnesses",2),b.n("engine sensors",2)}),v("engC",.56,b=>{b.lathe("hot",[[6.4,.1],[6.4,.185],[6.415,.185],[6.42,.17],[6.56,.185],[6.565,.205],[6.58,.205],[6.585,.19],[6.7,.2],[6.7,.21],[6.715,.21],[6.715,.19]],m.clone().setX(0),en,44),b.lathe("dark",[[6.69,.19],[6.6,.18],[6.55,.1],[6.72,.06],[6.8,0]],m.clone().setX(0),en,32);for(let S of[6.415,6.58,6.715])b.bolts("steel",p(S),en,.19,24,.006,.01);for(let S=0;S<3;S++){let E=S*2.1;b.tube("line",[p(6.36,Math.cos(E)*.21,Math.sin(E)*.21),p(6.48,Math.cos(E)*.215,Math.sin(E)*.215),p(6.6,Math.cos(E+.2)*.22,Math.sin(E+.2)*.22)],.007,10)}b.n("engine tubes",2),b.n("engine mounts",3)});let y=(b,S,E,M)=>v(b,E,M,{spins:[{k:S,at:m,axis:en,s:1,mirror:c}]});y("core","core",-.22,b=>{let S="|engine2";for(let E=0;E<5;E++)d(b,`steel${S}`,p(5.74+E*.05),.06,.135-E*.005,26,.02);b.lathe(`steel${S}`,[[5.96,.05],[5.99,.07],[6,.14],[6.01,.14],[6.015,.05]],m.clone().setX(0),en,30),b.cyl(`steel${S}`,p(5.68),p(6.36),.045,.045,18);for(let E of[6.31,6.36])d(b,`hot${S}`,p(E),.08,.15,30,.018)}),y("pturb","engine",.34,b=>{let S="|engine2";for(let E of[6.46,6.52])d(b,`hot${S}`,p(E),.08,.165,32,.02);b.cyl(`steel${S}`,p(5.56),p(6.5),.024,.024,14)}),n(`ngb${f}`,{inside:!0,ex:[-.75,.3,1.35*c],open:{engines:[-.85*x,0,.3*x]}},b=>{b.side=c;let S=A(5.1,2.43,$n);b.lathe("gearbox",[[-.13,0],[-.13,.07],[-.1,.12],[.02,.135],[.09,.13],[.1,.155],[.125,.155],[.13,.06]],S,en,30),b.lathe("gearbox",[[0,.1],[.12,.1],[.14,.125],[.16,.125],[.16,.05]],S,A(0,0,-1),26);for(let E=0;E<10;E++){let M=E/10*6.283;b.box("gearbox",.16,.03,.008,S.x-.04,S.y+Math.cos(M)*.135,S.z+Math.sin(M)*.135,M,0,0)}b.bolts("steel",S.clone().add(A(.125,0,0)),en,.142,14,.007,.01),b.tube("line",[[5.06,2.3,$n],[5.1,2.22,$n-.1],[5.12,2.24,$n-.3]],.01,12)});let _=c>0?"|engine":"";n(`ngbFair${f}`,{panel:c>0,cut:c>0?"engine":void 0,ex:[-1.25,.35,1.55*c]},b=>{b.side=c;let S=A(0,2.44,$n);b.lathe(`skin${_}`,[[5.24,.17],[5.22,.195],[5,.2],[4.93,.185],[4.895,.155],[4.9,.135],[4.95,.13]].reverse(),S,en,40),b.lathe(`dark${_}`,[[4.95,0],[4.95,.132]],S,en,24);for(let E=-3;E<=3;E++)b.box(`antenna${_}`,.012,.008,2*Math.sqrt(.0165-(E*.034)**2),4.942,2.44+E*.034,$n);b.lathe(`skin${_}`,[[.1,.125],[.46,.14]],A(5.1,2.44,$n),A(0,0,-1),24)}),n(`input${f}`,{ex:[0,.62,.75*c],spins:[{k:"input",at:A(5.08,2.43,0),axis:Mo,s:-1}]},b=>{b.side=c,b.lathe("steel|input",[[.44,0],[.44,.085],[.455,.085],[.46,.05],[.78,.05],[.785,.085],[.8,.085],[.8,0]],A(5.08,2.43,0),Mo,26);for(let S of[.48,.5,.74,.76])b.torus("steel|input",.066,.006,A(5.08,2.43,S),Mo,24,5);b.box("dark",.006,.02,.24,5.08,2.48,.62)})}let t=c=>{let f=[[1.98,.2],[2.02,.31],[2.16,.35],[2.22,.41],[2.5,.42],[2.54,.36],[2.6,.335],[2.8,.33],[2.86,.3],[2.96,.2]],x=0;for(;x<f.length-2&&f[x+1][0]<c;)x++;return Ht(f[x][1],f[x+1][1],ie((c-f[x][0])/(f[x+1][0]-f[x][0])))},e=(c,f)=>{let x=Ht(2.97,1.98,f),m=t(x);return A(Ze.x+Math.cos(c)*m,x,Math.sin(c)*m)},i=1.1,s=3;n("mgbDoor",{inside:!0,panel:!0,cut:"mgb",ex:[-.35,1,.7]},c=>{c.shell("gearbox|mgb","gearbox|mgb",e,i,s,22,.1,.78,22,.02,!1,"gearbox|mgb");for(let f=0;f<7;f++){let x=i+.14+f*.27;c.box("gearbox|mgb",.014,.26,.05,Ze.x+Math.cos(x)*.345,2.7,Math.sin(x)*.345,0,-x+1.571)}}),n("mgb",{inside:!0,ex:[0,.9,0]},c=>{c.shell("gearbox","gearbox",e,s+.006,i+Math.PI*2-.006,52,0,1,34,.02,!1,"gearbox"),c.shell("gearbox","gearbox",e,i,s,22,0,.096,4,.02,!1,"gearbox"),c.shell("gearbox","gearbox",e,i,s,22,.784,1,8,.02,!1,"gearbox");for(let f=0;f<14;f++){let x=s+.15+f*.3;c.box("gearbox",.014,.26,.05,Ze.x+Math.cos(x)*.345,2.7,Math.sin(x)*.345,0,-x+1.571)}c.bolts("steel",A(Ze.x,2.535,0),oi,.39,28,.008,.012),c.bolts("steel",A(Ze.x,2.87,0),oi,.27,20,.008,.012);for(let f of[1,-1])c.lathe("gearbox",[[0,.17],[.1,.14],[.11,.16],[.13,.16],[.13,.08]],A(5.06,2.43,f*.34),A(0,0,f),26),c.bolts("steel",A(5.06,2.43,f*.47),A(0,0,f),.145,12,.007,.01),c.cyl("dark",A(4.62,2.2,f*.2),A(4.36,2.2,f*.2),.085,.085,20),c.cyl("steel",A(4.4,2.2,f*.2),A(4.36,2.2,f*.2),.09,.09,20),c.n("generators"),c.cyl("line",A(4.66,2.44,f*.24),A(4.5,2.44,f*.24),.045,.045,14),c.rbox("gearbox",.1,.1,.1,.015,4.46,2.44,f*.24),c.n("hydraulic pumps"),c.cyl("dark",A(4.8,2.05,f*.4),A(4.8,1.92,f*.4),.04,.04,12),c.n("filters"),c.tube("line",[[4.6,2.5,f*.25],[4.4,2.62,f*.3],[4.25,2.4,f*.36],[4.3,2,f*.38]],.013,24),c.tube("line",[[4.82,2.06,f*.42],[4.7,2.1,f*.5],[5.2,2.08,f*.5],[5.42,2.2,f*.28]],.011,24),c.tube("hose",[[4.5,2.16,f*.28],[4.3,2.05,f*.42],[4.35,1.9,f*.45]],.016,14),c.tube("wire",[[4.4,2.28,f*.16],[4.3,2.5,f*.1],[4.5,2.75,f*.2],[4.72,2.8,f*.3]],.011,20),c.n("oil lines",4),c.n("transmission sensors",4);c.lathe("gearbox",[[0,.16],[.14,.12],[.15,.14],[.17,.14],[.17,.05]],A(5.26,2.295,0),A(.986,-.165,0),24),c.cyl("dark",A(4.95,2,0),A(4.95,1.9,0),.16,.13,18),c.n("sumps",2)}),n("struts",{inside:!0,ex:[0,.45,0]},c=>{for(let f=0;f<8;f++){let x=f/8*6.283+.39,m=A(Ze.x+Math.cos(x)*.31,2.84,Math.sin(x)*.31),p=A(Ze.x+Math.cos(x)*.66,1.89,ie(Math.sin(x)*.66,-.5,.5));c.cyl("steel",m,p,.02,.02,10),c.cyl("gearbox",p,p.clone().lerp(m,.08),.034,.026,10),c.n("support struts")}c.torus("gearbox",.31,.022,A(Ze.x,2.85,0),oi,40,8)});let r=[0,.9,0],o=(c,f,x)=>n(c,{inside:!0,ex:r,open:{drive:[0,0,0]},spins:f},x),a=(c,f=1)=>({k:"rotor",at:Ze,axis:oi,s:f*c});o("gCombine",[a(O0)],c=>{c.gear("steel|gears",A(Ze.x,2.36,0),oi,.29,94,.07,1,.5),c.gear("steel|gears",A(Ze.x,2.68,0),oi,.094,48,.1,1,.5),c.cyl("steel|gears",A(Ze.x,2.3,0),A(Ze.x,2.72,0),.05,.05,16);for(let f=0;f<6;f++){let x=f*1.047;c.box("steel|gears",.13,.03,.03,Ze.x+Math.cos(x)*.1,2.36,Math.sin(x)*.1,0,-x)}});for(let c of[1,-1]){let f=Ze.x-.11,x=Math.sqrt((.29*(1+52/141))**2-.11**2)*c;Math.abs(x)<.5&&o(`gPin${c}`,[{k:"rotor",at:A(f,0,x*.92),axis:oi,s:-r2}],m=>m.gear("steel|gears",A(f,2.36,x*.92),oi,.1,40,.075,1,.3))}let l=.094+.088;for(let c=0;c<6;c++){let f=c/6*Math.PI*2,x=A(Ze.x+Math.cos(f)*l,0,Math.sin(f)*l);o(`gPlanet${c}`,[a(1),{k:"rotor",at:x,axis:oi,s:-((O0-1)*48)/45}],m=>m.gear("steel|gears",A(x.x,2.68,x.z),oi,.088,45,.085,1,.35))}o("gCarrier",[a(1)],c=>{c.lathe("steel|gears",[[2.745,.06],[2.745,.25],[2.765,.25],[2.775,.11],[2.95,.1]],Ze,oi,36),c.cyl("steel|mast",A(Ze.x,2.78,0),A(Ze.x,3.5,0),.09,.09,24)}),n("gRing",{inside:!0,ex:r},c=>{c.torus("steel",.281,.016,A(Ze.x,2.68,0),oi,60,6)}),[[0,1],[1,2],[2,3]].forEach(([c,f],x)=>{let m=Lh[c],p=Lh[f],v=p.clone().sub(m).normalize(),y=m.distanceTo(p);n(`tshaft${x}`,{inside:!0,ex:[.25+x*.3,.55,0],spins:[{k:"tailShaft",at:m,axis:v}]},_=>{_.lathe("steel|tailshaft",[[.02,0],[.02,.075],[.035,.075],[.04,.05],[y-.04,.05],[y-.035,.075],[y-.02,.075],[y-.02,0]],m,v,20),_.box("dark",y*.9,.004,.016,(m.x+p.x)/2,(m.y+p.y)/2+.051,0,0,0,Math.atan2(v.y,v.x)),_.n("shaft couplings",2)}),n("",{inside:!0,under:["boom"],ex:[.25+x*.3,.35,0]},_=>{let b=x===0?m.clone().lerp(p,.52):p;for(let S of x===0?[b,p]:x===1?[m.clone().lerp(p,.5),p]:[m.clone().lerp(p,.5)])_.torus("gearbox",.085,.024,S,v,24,8),_.rbox("rib",.04,.16,.16,.01,S.x,S.y-.14,0),_.n("hanger bearings");x>0&&(_.lathe("line",[[0,.07],[.3,.07]],m.clone().addScaledVector(v,.4),v,18),_.n("antiflail sleeves"))})}),n("brake",{inside:!0,ex:[.2,.8,0],spins:[{k:"tailShaft",at:Lh[0],axis:A(.986,-.165,0).normalize()}]},c=>c.lathe("steel|tailshaft",[[0,.06],[0,.15],[.012,.15],[.012,.06]],Lh[0].clone().add(A(.02,0,0)),A(.986,-.165,0),36)),n("brakeCal",{inside:!0,ex:[.2,.8,0]},c=>{c.rbox("gearbox",.07,.07,.1,.012,5.49,2.385,.04),c.rbox("gearbox",.07,.07,.1,.012,5.46,2.14,.04),c.tube("line",[[5.49,2.42,.06],[5.4,2.6,.2],[5.3,2.62,.3]],.008,12),c.n("brake calipers",2)});let g=A(we.x-.06,2.9,.02),u=g.clone().sub(cs).normalize();n("igb",{inside:!0,ex:[.75,.45,0]},c=>{c.lathe("gearbox",[[-.13,.03],[-.13,.09],[-.1,.13],[.05,.135],[.07,.11],[.1,.1]],cs,en,26),c.lathe("gearbox",[[0,.11],[.12,.1],[.13,.12],[.15,.12],[.15,.04]],cs,u,24),c.bolts("steel",cs.clone().addScaledVector(u,.15),u,.105,10,.007,.01);for(let f=0;f<8;f++){let x=f/8*6.283;c.box("gearbox",.12,.03,.008,cs.x-.02,cs.y+Math.cos(x)*.14,Math.sin(x)*.14,x)}c.n("gearbox sensors",4)}),n("finShaft",{inside:!0,ex:[1,.45,.35],spins:[{k:"tailShaft",at:cs,axis:u}]},c=>{let f=cs.distanceTo(g);c.lathe("steel|finshaft",[[.16,0],[.16,.06],[.18,.06],[.185,.042],[f-.17,.042],[f-.16,.06],[f-.14,.06],[f-.14,0]],cs,u,18)}),n("tgb",{inside:!0,ex:[1.05,.2,.65],open:{tail:[0,0,.1]}},c=>{let f=A(we.x,3,.02);c.lathe("gearbox",[[-.1,.04],[-.1,.11],[-.07,.145],[.1,.15],[.12,.17],[.15,.17],[.16,.13],[.24,.12]],f,Mo,30),c.lathe("gearbox",[[-.02,.1],[.11,.1],[.12,.115],[.15,.115],[.15,.04]],f.clone().addScaledVector(u,0),u.clone().negate(),22),c.bolts("steel",f.clone().add(A(0,0,.15)),Mo,.15,14,.008,.01);for(let x=0;x<12;x++){let m=x/12*6.283;c.box("gearbox",.05,.01,.12,f.x+Math.cos(m)*.155,f.y+Math.sin(m)*.155,f.z+.03,0,0,m)}c.tube("line",[[f.x-.15,3.05,.1],[f.x-.25,2.9,.06],[f.x-.3,2.6,.04]],.009,12),c.tube("wire",[[f.x+.12,2.92,.1],[f.x+.16,2.7,.05],[f.x+.02,2.4,.04]],.01,12),c.n("gearbox sensors",4)}),n("tgbFair",{panel:!0,cut:"fin",ex:[.75,.4,.95]},c=>{c.lathe("skin|fin",[[.04,.27],[.2,.255],[.28,.2],[.3,.12]],A(we.x,3,0),Mo,32),c.rbox("skin|fin",.4,.34,.16,.06,we.x-.14,3.1,.12,0,0,1.05)});function d(c,f,x,m,p,v,y){c.lathe(f,[[-y*.5,.02],[-y*.5,m],[y*.5,m],[y*.5,.02]],x,en,24);for(let _=0;_<v;_++){let b=_/v*Math.PI*2,S=(m+p)/2;c.box(f,y,p-m,.004,x.x,x.y+Math.cos(b)*S,x.z+Math.sin(b)*S,b,.5,0)}}}var wo=A(1,0,0),ks=A(0,1,0),zs=A(0,0,1),Dh=Math.PI/180,Ot=A(.295,1.615,0),B0=.272,Hs=(n,t,e,i,s,r=.006,o)=>{let a=new sr(new As(e.map(([l,h])=>new mt(l,h))),{depth:s-2*r,bevelEnabled:r>0,bevelThickness:r,bevelSize:r,bevelOffset:-r,bevelSegments:3,curveSegments:10});if(a.rotateY(-Math.PI/2),a.translate(i+s-r,0,0),o){let l=a.attributes.position;for(let h=0;h<l.count;h++)l.setX(h,l.getX(h)+o(l.getZ(h),l.getY(h),l.getX(h)));a.computeVertexNormals()}n.add(a,t)},ai=(n,t,e,i,s)=>{let[r,o]=Array.isArray(s)?s:[s,s],a=[];for(let[l,h,g]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let u=0;u<=8;u++){let d=h>0?r:o,c=(g+u/8)*Math.PI/2;a.push([n+l*(e/2-d)+Math.cos(c)*d,t+h*(i/2-d)+Math.sin(c)*d])}return a},Vs=(n,t,e,i,s,r=5)=>{let o=e.length,a=e.reduce((c,f)=>[c[0]+f[0]/o,c[1]+f[1]/o],[0,0]),h=e.reduce((c,f,x)=>{let m=e[(x+1)%o];return c+f[0]*m[1]-f[1]*m[0]},0)>0?e:e.slice().reverse(),g=[i-s,a[1],a[0]],u=[];for(let c=1;c<=r;c++)for(let[f,x]of h){let m=c/r;g.push(i-s*(1-m*m),Ht(a[1],x,m),Ht(a[0],f,m))}for(let c=0;c<o;c++){let f=(c+1)%o;u.push(0,1+c,1+f);for(let x=0;x<r-1;x++){let m=1+x*o,p=m+o;u.push(m+c,p+c,p+f,m+c,p+f,m+f)}}let d=new he;d.setAttribute("position",new qt(g,3)),d.setIndex(u),d.computeVertexNormals(),n.add(d,t)},o2=(n,t,e)=>(Math.abs(n)**e+Math.abs(t)**e)**(-1/e),a2=n=>{if(n<.3)return[Ht(.084,.215,n/.3),B0];let t=(n-.3)/.7*Math.PI*.5*.985;return[.215+.152*Math.sin(t)**.72,B0*Math.cos(t)**.62]},Qa=(n,t,e=1)=>{let[i,s]=a2(ie(n)),r=t*Math.PI*2,o=Math.cos(r),a=Math.sin(r),l=o2(o,a,o>0?2.75:2.2)*s*e;return A(Ot.x-o*l,Ot.y+a*l*.93,i)},l2=new Jt().makeTranslation(-.055,0,0);function Ap(n){let t=i=>Hi(Ot,ks,i.slew.az*Dh).multiply(Hi(Ot,zs,i.slew.el*Dh)),e=i=>Hi(Ot,ks,i.slew.az*Dh);for(let i of[1,-1])n(`turret${i>0?"P":"S"}`,{ex:[-1,-.1,.4*i],open:{nose:[-.06,0,.5*i]},local:t},s=>{s.side=i,s.shell("turret","void",Qa,0,1,26,0,1,72,.012,!1,"turret"),s.lathe("turret",[[0,.062],[.006,.058],[.008,0]],A(Ot.x,Ot.y,.364),zs,28),s.bolts("antenna",A(Ot.x,Ot.y,.367),zs,.045,6,.005,.005),((a,l)=>s.tube("void",Array.from({length:49},(h,g)=>Qa(a,g/48,1)),l,96,4))(.4,.0022);for(let a of[.14,.22,.78,.86])for(let l of[.33,.47]){let h=Qa(l,a),g=Qa(l,a,1.012);s.cyl("antenna",h,g,.006,.005,8)}let o=Ot.x-B0;if(i>0){Hs(s,"turret",ai(.178,Ot.y+.012,.168,.338,[.083,.07]),o-.008,.06,.008),Vs(s,"void",ai(.178,Ot.y+.012,.142,.312,[.07,.056]),o-.0085,5e-4,1);let a=[.178,Ot.y+.094];Vs(s,"lens",(h=>ai(a[0],a[1],2*h,2*h,h))(.061),o-.0095,.016),s.torus("antenna",.063,.0036,A(o-.01,a[1],a[0]),wo,40,8),Vs(s,"lens2",ai(.178,Ot.y-.062,.124,.142,[.02,.05]),o-.0095,.01)}else{let a=[[.112,Ot.y-.128],[.276,Ot.y-.128],[.298,Ot.y-.07],[.3,Ot.y+.015],[.28,Ot.y+.1],[.246,Ot.y+.152],[.2,Ot.y+.168],[.158,Ot.y+.152],[.122,Ot.y+.07],[.1,Ot.y-.05]],l=h=>a.map(([g,u])=>[.2+(g-.2)*h,Ot.y+.02+(u-Ot.y-.02)*h]);Hs(s,"turret",l(1.09),o-.008,.07,.009),Hs(s,"void",l(1),o-.0095,.02,.002),Vs(s,"mirror",l(.965),o-.0105,.007),s.cyl("void",A(o+.03,Ot.y-.178,.15),A(o-.004,Ot.y-.178,.15),.034,.032,24),Vs(s,"lens",ai(.15,Ot.y-.178,.05,.05,.025),o-.005,.008)}i>0&&s.tag("drum")}),n(`optics${i>0?"P":"S"}`,{inside:!0,ex:[-1.35,-.05,.15*i],open:{nose:[-.02,0,.1*i]},local:t},s=>{s.side=i;let r=.18,o=(a,l=0,h=0)=>A(Ot.x+a,Ot.y+l,r+h);s.lathe("dark",[[-.2,.082],[-.2,.094],[-.185,.094],[-.18,.084],[-.1,.08],[-.095,.086],[-.08,.086],[-.075,.074],[.02,.066],[.025,.072],[.04,.072],[.045,.058],[.1,.052],[.1,0]],o(0),wo,40),Vs(s,"lens",ai(r,Ot.y,.164,.164,.082),Ot.x-.19,.018);for(let a of[-.13,-.05,.03])s.torus("steel",.079-(a+.13)*.16,.0022,o(a),wo,40,6);s.bolts("steel",o(-.2),wo.clone().negate(),.088,12,.003,.003);for(let a of[-1,1]){s.rbox("box",.15,.006,.1,.002,Ot.x-.02,Ot.y+a*.108,r);for(let l=0;l<5;l++)s.rbox(l%2?"dark":"line",.018,.01,.022,.002,Ot.x-.08+l*.03,Ot.y+a*.116,r+(l%3-1)*.024)}s.rbox("dark",.07,.11,.12,.008,Ot.x+.135,Ot.y,r);for(let a=0;a<7;a++)s.box("head",.05,.003,.124,Ot.x+.135,Ot.y-.045+a*.015,r);s.torus("head",.2,.009,A(Ot.x,Ot.y,.1),zs,56,10),s.torus("steel",.2,.0035,A(Ot.x,Ot.y,.112),zs,56,6),s.lathe("brass",[[0,.03],[0,.046],[.02,.046],[.02,.03]],A(Ot.x,Ot.y+.2,.09),zs,26),s.bolts("steel",A(Ot.x,Ot.y,.11),zs,.2,16,.004,.004);for(let[a,l]of[[.05,.02],[-.05,.02],[.02,.045]])s.tube("hose",[o(.16,a,l),o(.15,a*2.4,l*.4),o(.06,a*3.2,-.05)],.0045,18);s.n("gimbal rings"),s.n("sensor motors"),s.n("window frames"),s.n("sensor harnesses",2)});n("turretMid",{ex:[-.8,-.1,0],local:e},i=>{let s=(r,o)=>{let a=Qa(0,o,.9);return a.z=r,a};i.shell("antenna","antenna",s,-.076,.076,2,0,1,48,0,!1);for(let r of[1,-1])i.shell("void","void",(o,a)=>s(r*.076,a).lerp(A(Ot.x,Ot.y,r*.076),o),0,.999,1,0,1,48,0,r<0);i.rbox("turret",.09,.25,.15,.014,Ot.x-.235,Ot.y+.112,0),i.rbox("turret",.05,.05,.12,.01,Ot.x-.235,Ot.y-.235,0),i.bolts("antenna",A(Ot.x-.278,Ot.y+.19,0),wo.clone().negate(),.045,4,.006,.006,Math.PI/4),i.tube("antenna",[[Ot.x-.272,Ot.y+.21,.004],[Ot.x-.296,Ot.y+.17,.004],[Ot.x-.298,Ot.y,.002],[Ot.x-.285,Ot.y-.17,-.006],[Ot.x-.255,Ot.y-.24,-.01]],.0075,30,8),i.lathe("turret",[[0,.2],[0,.288],[.006,.296],[.046,.296],[.054,.288],[.058,.2],[.1,.19],[.1,0]],A(Ot.x+.03,1.862,0),ks,56),i.bolts("antenna",A(Ot.x+.03,1.918,0),ks,.27,22,.005,.006),i.cyl("antenna",A(Ot.x,1.375,0),A(Ot.x,1.3,0),.12,.09,24)}),n("pnvs",{ex:[-.7,.5,0],open:{nose:[-.05,.3,0]},local:i=>Hi(A(.34,2.05,0),ks,i.slew.az*1.25*Dh).premultiply(l2)},i=>{i.lathe("turret",[[0,0],[0,.17],[.012,.186],[.03,.186],[.036,.165],[.05,.165]],A(.34,1.935,0),ks,40);let s=(r,o,a)=>a<.3?Math.max(0,o-2.1)*.85+Math.max(0,2-o)*.4:0;Hs(i,"turret",ai(-.052,2.085,.335,.215,.02),.172,.33,.01,s),Hs(i,"turret",ai(.02,2.04,.4,.17,.03),.25,.28,.014,(r,o,a)=>a<.35?Math.max(0,Math.abs(r)-.12)*.5:0),i.lathe("antenna",[[0,.062],[.012,.062],[.016,.052],[.008,.05]],A(.176,2.075,-.012),wo.clone().negate(),36),Hs(i,"void",ai(-.012,2.075,.102,.102,.051),.166,.012,.001),Vs(i,"mirror",ai(-.012,2.075,.096,.096,.048),.165,.02),Hs(i,"antenna",ai(-.132,2.078,.068,.126,.01),.164,.02,.004),Vs(i,"lens",ai(-.132,2.078,.05,.106,.006),.1635,.004);for(let[r,o]of[[-.2,2],[.095,2],[.095,2.12],[-.06,2]])i.cyl("antenna",A(.18,o,r),A(.168,o,r),.006,.006,8);i.bolts("antenna",A(.36,2.19,-.05),ks,.1,6,.005,.005),i.tube("antenna",[[.5,2,.17],[.53,2.05,.2],[.56,2,.24],[.56,1.95,.26]],.009,14)}),n("noseYoke",{ex:[-.5,.1,0]},i=>{for(let s of[1,-1]){i.side=s,Hs(i,"turret",[[.215,1.865],[.235,1.935],[.29,1.965],[.425,1.968],[.448,1.93],[.448,1.72],[.42,1.69],[.385,1.74],[.3,1.84]],.395,.2,.012,(o,a,l)=>-.2*ie((.43-o)/.2));for(let[o,a]of[[.41,1.93],[.425,1.78]])i.cyl("antenna",A(.4,a,o),A(.388,a,o),.008,.008,8);i.cyl("antenna",A(.47,1.88,.452),A(.47,1.76,.452),.01,.01,10),i.rbox("turret",.2,.15,.15,.035,1.07,1.745,.575,0,.16,0),i.lathe("antenna",[[0,.06],[.014,.06],[.022,.05],[.02,.034]],A(.985,1.745,.59),A(-1,0,.12),32),i.lathe("turret",[[.012,.036],[.02,.034],[.02,.022]],A(.985,1.745,.59),A(-1,0,.12),28),i.cyl("lens",A(.985,1.745,.59),A(.963,1.745,.5927),.023,.02,24),i.bolts("antenna",A(.978,1.745,.591),A(-1,0,.12),.055,8,.004,.005)}}),n("noseBay",{ex:[-.3,.1,0]},i=>{for(let[s,r,o,a,l,h,g]of[[.98,1.9,.22,.34,.16,.26,"box"],[.98,1.9,-.2,.34,.16,.26,"dark"],[.96,1.62,.26,.3,.26,.22,"dark"],[.96,1.62,-.24,.3,.26,.22,"box"],[1,1.36,.16,.34,.16,.36,"box"]]){i.rbox(g,a,l,h,.014,s,r,o);let u=o>0?1:-1,d=o+u*h/2;for(let c of[-.25,.05,.3])i.cyl("brass",A(s+c*a,r,d),A(s+c*a,r,d+u*.02),.014,.012,12),i.torus("steel",.015,.002,A(s+c*a,r,d+u*.012),zs,16,5);for(let c=0;c<3;c++)i.box("line",a*.8,.004,.006,s,r+l*(.3+c*.06),d+u*.002);i.bolts("steel",A(s,r+l/2,o),ks,Math.min(a,h)*.4,4,.005,.005,Math.PI/4)}i.n("nose boxes",5);for(let s of[.3,.335,.36])i.tube("wire",[[.74,1.52,s],[.84,1.72,s+.02],[1.05,1.74,s],[1.2,1.6,s]],.006,24);i.tube("hose",[[.74,1.42,.28],[.86,1.48,.34],[1.2,1.4,.36]],.014,20),i.box("bay",.02,.62,.84,1.235,1.66,0)})}var Rp=A(1,0,0),Cp=A(0,1,0),c2=A(0,0,1),Pp=Math.PI/180;function Ip(n){Ap(n),_p(n);let t=A(2.42,.95,0);n("gun",{ex:[-.25,-.35,0],local:e=>Hi(t,Cp,e.slew.az*.6*Pp).multiply(Hi(t,c2,e.slew.el*.35*Pp))},e=>{e.lathe("strut",[[0,.2],[.05,.22],[.1,.22]],A(2.42,.9,0),Cp,28);for(let r of[1,-1])e.rbox("strut",.14,.4,.035,.01,2.47,.72,r*.15,0,0,-.2),e.cyl("steel",A(2.5,.56,r*.12),A(2.5,.56,r*.18),.04,.04,14),e.cyl("strut",A(2.7,.9,r*.1),A(2.62,.56,r*.08),.018,.018,8);e.rbox("strut",.62,.13,.17,.02,2.52,.55,0,0,0,-.17),e.rbox("antenna",.3,.1,.2,.02,2.68,.5,.02,0,0,-.17);let i=A(2.3,.6,0),s=A(1.22,.89,0);e.cyl("antenna",i,s,.032,.026,14),e.cyl("antenna",s,A(1.1,.922,0),.04,.036,14);for(let r of[1,-1])e.cyl("strut",A(2.24,.555,r*.07),A(1.75,.7,r*.05),.012,.012,8);for(let r of[.2,.4])e.torus("strut",.05,.01,i.clone().lerp(s,r),Rp,16,6);e.tube("hose",[[2.5,.5,.14],[2.66,.6,.27],[2.74,.8,.24],[2.7,.98,.2]],.07,20,10),e.tube("antenna",[[2.62,.62,-.08],[2.78,.78,-.14],[2.72,.98,-.16]],.045,16,8);for(let r of[1,-1])e.rbox("strut",.34,.13,.06,.015,2.5,.5,r*.12,0,0,-.17),e.tube("strut",[[2.2,.5,r*.06],[2.3,.45,r*.15],[2.62,.42,r*.15],[2.82,.5,r*.1]],.014,18,6),e.rbox("antenna",.2,.14,.08,.02,2.36,.72,r*.2);e.rbox("strut",.26,.09,.2,.02,2.56,.465,0,0,0,-.17);for(let r of[1,-1])e.rbox("strut",.3,.16,.09,.025,2.6,.66,r*.13,0,0,-.17),e.cyl("antenna",A(2.46,.6,r*.14),A(2.7,.56,r*.14),.04,.04,16),e.rbox("strut",.05,.42,.05,.01,2.78,.8,r*.18,0,0,.1)}),n("fuelF",{inside:!0,ex:[0,-1,.35]},e=>{e.rbox("tank",.72,.74,1,.09,4.06,1.4,0);for(let i of[3.86,4.26])e.box("armour",.04,.755,1.015,i,1.4,0);e.cyl("steel",A(4.06,1.77,.3),A(4.06,1.81,.3),.07,.07,18),e.tube("hose",[[4.06,1.5,.5],[4.1,1.3,.57],[4.4,1.15,.56],[4.6,1.2,.5]],.018,16),e.n("fuel hoses",2)}),n("magazine",{inside:!0,ex:[0,-1.25,0]},e=>{e.rbox("box",.86,.66,.92,.02,4.98,1.4,0);for(let i=0;i<6;i++)e.box("line",.012,.6,.93,4.6+i*.15,1.4,0)}),n("fuelA",{inside:!0,ex:[.25,-1,.35]},e=>{e.rbox("tank",.98,.8,.98,.1,5.98,1.28,0);for(let i of[5.7,6.26])e.box("armour",.04,.7,.86,i,1.26,0);e.cyl("steel",A(5.98,1.67,-.2),A(5.98,1.71,-.2),.07,.07,18),e.tube("hose",[[5.6,1.5,.46],[5.45,1.6,.5],[5.4,1.8,.4]],.018,14),e.tube("hose",[[6.4,1.4,.48],[6.7,1.6,.5],[6.9,1.78,.4]],.018,14),e.n("fuel hoses",4)}),n("aftBay",{inside:!0,ex:[.4,-.2,.8]},e=>{for(let[i,s,r,o,a]of[[6.86,1.12,.34,.3,"box"],[7.26,1.12,.36,.28,"dark"],[7.68,1.1,.36,.26,"box"],[6.9,1.48,.4,.26,"dark"],[7.36,1.46,.42,.26,"box"],[7.82,1.42,.3,.22,"dark"]]){e.rbox(a,r,o,.4,.014,i,s,.22);for(let l of[-.25,.05,.3])e.cyl("brass",A(i+l*r,s-.05,.42),A(i+l*r,s-.05,.445),.015,.013,8);e.box("line",r*.6,.02,.01,i,s+.07,.424)}e.n("aft boxes",6),e.tube("wire",[[6.7,1.3,.44],[7.2,1.29,.47],[7.9,1.26,.42],[8.6,1.2,.36],[10.5,1.06,.28],[12.5,.97,.2]],.014,60),e.tube("wire",[[6.7,1.27,.45],[7.5,1.26,.46],[9,1.15,.34],[11.9,1,.2]],.011,50),e.tube("line",[[6.6,.9,.36],[8.5,.92,.3],[11,.9,.22],[12.6,.88,.18]],.011,50),e.tube("line",[[6.6,.86,.36],[8.5,.885,.31],[11,.87,.225],[12.6,.85,.185]],.009,50),e.tube("head",[[5.7,1.98,.22],[8.2,1.48,.2],[10.6,1.3,.17],[12.4,1.14,.12]],.011,40),e.n("aft looms",4),e.n("control rods",2),e.n("bellcranks",6);for(let[i,s]of[[6.6,1.78],[7.7,1.57],[8.8,1.43],[9.9,1.34],[11,1.26],[12.1,1.16]])e.rbox("rib",.02,.09,.07,.006,i,s-.04,.2)}),n("apu",{inside:!0,ex:[.3,.75,-.6]},e=>{e.lathe("engine",[[0,0],[0,.09],[.05,.13],[.16,.14],[.18,.11],[.36,.13],[.4,.15],[.5,.12],[.52,0]],A(6.25,2.2,-.2),Rp,30),e.rbox("gearbox",.16,.2,.2,.03,6.2,2.16,-.2),e.cyl("hot",A(6.78,2.2,-.2),A(7.1,2.35,-.3),.07,.08,16),e.cyl("steel",A(5.5,2.3,-.1),A(6.12,2.2,-.18),.018,.018,10),e.tube("line",[[6.3,2.34,-.2],[6.5,2.4,-.12],[6.7,2.34,-.2]],.009,12),e.n("APU")}),n("coolers",{inside:!0,ex:[.2,.75,.5]},e=>{for(let i of[1,-1]){e.rbox("dark",.28,.24,.1,.012,5.72,2.52,i*.33);for(let s=0;s<9;s++)e.box("line",.006,.2,.008,5.61+s*.027,2.52,i*.383);e.tube("line",[[5.6,2.42,i*.33],[5.45,2.36,i*.34],[5.25,2.44,i*.36]],.013,12)}e.rbox("box",.36,.18,.26,.015,6.95,2.12,.2),e.cyl("line",A(6.36,2,.28),A(6.72,2,.28),.07,.07,18),e.tube("wire",[[5.6,1.96,.42],[6.4,1.94,.44],[7.4,1.88,.4]],.013,20),e.tube("line",[[5.6,1.93,.46],[6.5,1.91,.47],[7.6,1.8,.42]],.009,20),e.n("cooler lines",4)}),n("controls",{inside:!0,ex:[-.35,.6,.35]},e=>{for(let i of[.1,.22,.34])e.cyl("steel",A(3.84,1.95,i),A(3.94,2.82,i),.011,.011,8),e.cyl("steel",A(3.95,2.82,i),A(4.5,2.86,i*.9),.011,.011,8),e.rbox("head",.1,.07,.016,.006,3.94,2.83,i),e.n("control rods",2);e.tube("dark",[[3.82,2.2,-.3],[3.95,2.6,-.34],[4.2,2.85,-.3]],.05,16,10),e.rbox("box",.28,.3,.2,.02,4.1,2.15,.42),e.tube("wire",[[4.1,2.32,.46],[4.2,2.6,.48],[4.6,2.72,.42]],.011,14)})}var k0={nose:["nose","airframe"],drum:["airframe"],cheek:["airframe"],canopy:[],mid:["drive","airframe"],boom:["drive","airframe"],engine:["engines","drive","airframe"],fin:["tail","drive","airframe"],wing:["airframe"],sill:["airframe"],blades:["drive"],mgb:["drive"],radome:["head","airframe"]},z0=["input","engine2","gears","mast","tailshaft","finshaft"],h2={head:["arm","blade","damper","derot","hub","link","mast","radar","radome","swash"],engines:["eng","core","pturb","exh","cowl","nac","ngb"],drive:["mgb","struts","input","g","tshaft","igb","finShaft","tgb","brake","ngb","eng","core","pturb","mast","tailMast"],cockpit:["seat_","panel_","screenWall","canopy","bulkhead","cockpit","sidewall"],nose:["turret","optics","pnvs","nose","gun"],tail:["tail","tgb","finShaft","igb"],airframe:["frames","belly_","hull_","wing","stab","gear","fuel","rack","aftBay","magazine","fin","boomEnd","house","spine","cheek","bulkhead"]},u2={drive:["gear","gun"],tail:["tailGear"]},tl=(n,t)=>!!t&&h2[n].some(e=>t.startsWith(e))&&!(u2[n]||[]).some(e=>t.startsWith(e)),d2=A(4.96,1.9,0);function Lp(n={}){let t=Mp(n),e=new Cn,i=[],s={},r=(C,D,N)=>{let B=new Ch(C);N(B);let X=up(B,t.get);X.matrixAutoUpdate=!1,e.add(X);let W={name:C,g:X,ex:A(...D.ex||[0,0,0]),...D,exv:A(...D.ex||[0,0,0]),exl:A(...D.exl||[0,0,0]),rnd:i.length*.618%1};/^tshaft/.test(C)&&(W.under=["boom"]),/^(igb|finShaft)/.test(C)&&(W.under=["boom","fin"]),i.push(W),C&&(s[C]=W);let st=new Map;for(let V of[...X.children]){let $=V.userData.key.split("|")[1];$&&k0[$]&&$!==D.cut&&(st.has($)||st.set($,[]),st.get($).push(V))}for(let[V,$]of st){let j=new Cn;j.name=X.name,j.matrixAutoUpdate=!1,j.add(...$),e.add(j),i.push({...W,g:j,cut:V,panel:!0,twin:!0})}return W};xp(r),Ep(r),Tp(r),Ip(r);let o=new Me(new xa(1.2,7.3,96,1),new Se({transparent:!0,depthWrite:!1,side:Ye,toneMapped:!1,uniforms:{uA:{value:0},uPh:{value:0},uCone:{value:0},uInk:{value:new zt("#33373a")}},vertexShader:"uniform float uCone; varying vec2 q; void main(){ q = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(q, length(q) * uCone, 1.0); }",fragmentShader:`uniform float uA, uPh; uniform vec3 uInk; varying vec2 q;
      void main(){ float r = length(q); float a = atan(q.x, -q.y); float d = mod(uPh - a, 1.5707963); float e = smoothstep(1.2, 2.2, r) * (1.0 - smoothstep(7.05, 7.3, r));
        gl_FragColor = vec4(uInk, uA * e * (0.05 + 0.26 * exp(-d * 3.4))); }`}));o.matrixAutoUpdate=!1,o.renderOrder=6,o.frustumCulled=!1,e.add(o);let a=[],l=bp();for(let C of i){C.path=T0(C),C.off=A();let D=new gi().setFromObject(C.g);C.mid=D.isEmpty()?A():D.getCenter(A())}for(let C of i)for(let D of C.g.children){let N=D.userData.key.split("|")[0];D.userData.cls=C.store?"store":C.blade&&U0(D.userData.key)==="blade"?"blade":U0(D.userData.key),D.userData.solid=D.material,D.userData.drive=/^(gearbox|steel|engine|hot|brass)/.test(N)&&(tl("drive",C.name)||/^exh/.test(C.name)),D.userData.cls==="glass"&&(D.castShadow=!1,D.renderOrder=5),D.geometry.computeBoundingSphere(),D.geometry.boundingSphere.radius+=yo,D.customDepthMaterial=l,a.push(D)}let h=t.all().filter(C=>/^(gearbox|engine|hot)$/.test(C.name)&&C.userData.u),g=Sp(),u=fp(i);e.add(u.o);let d=new Jt,c=new Jt,f=A(),x={key:"false"},m=(C,D)=>Math.max(D.cut&&C!=="canopy"&&C!=="blades"?D.cut:0,...k0[C].map(N=>D.open[N]||0)),p=C=>{(C.seat||C.open.cockpit>.02||!y)&&(t.screens.draw(C.m,C.flight,!0),y=!0);let D={...C.m,slew:C.slew||{az:0,el:0}},N=C.explode||0;for(let ft of Object.keys(k0)){let Bt=m(ft,C)*(1-zi(.02,.2,N));t.set(ft,"uDis",Bt),v[ft]=Bt}for(let ft of z0)t.set(ft,"uWork",ie(Math.max(C.work?.[ft]||0,C.work?.all||0))*ie(C.m.nr/20));let B=ie(C.xray||0)*.42*ie(C.m.nr/20);for(let ft of h)ft.userData.u.uWork.value=B;ja.uThermal.value=C.thermal||0,ja.uPower.value=ie(C.m.power/1970,0,1.2)*.85+ie(C.m.nr/100)*.15,ja.uNr.value=C.m.nr/100,ja.uX.value=yo*zi(.4,1,N);let X=E0*zi(0,.6,N),W=C.solo||null,st=!W&&N<.001&&!(C.xray>.02)&&!(C.cut>0)&&!Object.values(C.open).some(ft=>ft>0);for(let ft of i){if(st&&ft.inside){ft.g.visible=!1;continue}if(ft.under&&N<.001&&!(C.xray>.02)&&!W&&!ft.under.some(k=>v[k]>.01)){ft.g.visible=!1;continue}let Bt=N>0?dp(ft.path,N):0;if(N>0?(A0(ft.path,N,f),f.y+=X,ft.off.copy(f),ft.off.y-=X):f.set(0,0,0),ft.open)for(let k in ft.open){let et=C.open[k]||0;if(et>0){let ot=ft.open[k],xt=et*(1-Bt);f.x+=ot[0]*xt,f.y+=ot[1]*xt,f.z+=ot[2]*xt}}if(d.makeTranslation(f.x,f.y+(ft.dy||0),f.z),ft.spins)for(let k of ft.spins){let et=(C.ph[k.k]||0)*(k.s??1)*(k.mirror??1),ot=k.mirror===-1?A(k.at.x,k.at.y,-k.at.z):k.at;d.multiply(c.makeTranslation(ot.x,ot.y,ot.z)).multiply(c.makeRotationAxis(k.axis,et)).multiply(c.makeTranslation(-ot.x,-ot.y,-ot.z))}if(f.copy(ft.exl).multiplyScalar(Bt*1.5),ft.openl)for(let k in ft.openl){let et=(C.open[k]||0)*(1-Bt),ot=ft.openl[k];f.x+=ot[0]*et,f.y+=ot[1]*et,f.z+=ot[2]*et}if(f.lengthSq()>0&&d.multiply(c.makeTranslation(f.x,f.y,f.z)),ft.tilt){let k=(C.open[ft.tilt.sys]||0)*(1-Bt);if(k>0){let et=ft.tilt.at;d.multiply(c.makeTranslation(...et)).multiply(c.makeRotationAxis(A(...ft.tilt.axis),ft.tilt.deg*k*Math.PI/180)).multiply(c.makeTranslation(-et[0],-et[1],-et[2]))}}ft.local&&d.multiply(ft.local(D)),ft.g.matrix.copy(d),ft.g.matrixWorldNeedsUpdate=!0;let Ut=ft.cut&&v[ft.cut]||0;ft.g.visible=Ut<.985&&!(W?.hide&&!tl(W.sys,ft.name));let tt=Ut<.4;if(ft.cast!==tt){ft.cast=tt;for(let k of ft.g.children)k.castShadow=tt&&!k.userData.noShadow&&!["glass","blade"].includes(k.userData.cls)}}let V=W&&!W.hide?W.sys:"",$=(C.xray||0)>.02||!!V;if($+V!==x.key){x.key=$+V;for(let ft of a){ft.visible=!$||(V?tl(V,ft.parent.name):ft.userData.drive)||ft.userData.cls!=="in"||tl("head",ft.parent.name);let Bt=V?tl(V,ft.parent.name):ft.userData.drive;ft.material=$&&!Bt?g:ft.userData.solid,ft.renderOrder=$&&!Bt?8:ft.userData.cls==="glass"?5:0,ft.receiveShadow=R}}g.uniforms.uA.value=Math.max(C.xray||0,V?.8:0),g.uniforms.uF.value=V?0:ie(1-(C.xray||0)*1.15)**1.5;let j=C.m.disc;o.visible=!!j&&N<.001&&C.m.nr>3,j&&(o.material.uniforms.uA.value=ie(C.m.nr/100)**1.4,o.material.uniforms.uPh.value=j.a%(Math.PI*2),o.material.uniforms.uCone.value=Math.tan((3.4*ie(C.m.lift)-1.2*(1-ie(C.m.lift)))*Math.PI/180),o.matrix.makeTranslation(Mi.x,Mi.y+F0+.03,Mi.z).multiply(c.makeRotationFromEuler(new dn(-j.r,0,j.f))).multiply(c.makeRotationX(-Math.PI/2)),o.matrixWorldNeedsUpdate=!0),u.update(N),u.o.position.y=X;let at=C.flight||{x:0,y:0,z:0,yaw:0,pitch:0,roll:0},bt=Math.PI/180;e.matrixAutoUpdate=!1,e.matrix.makeTranslation(at.x,at.y,at.z).multiply(c.makeRotationFromEuler(new dn(-(at.roll||0)*bt,(at.yaw||0)*bt,(at.pitch||0)*bt,"YZX"))).multiply(c.makeTranslation(-d2.x,0,0)),e.matrixWorldNeedsUpdate=!0},v={},y=!1,_=a.reduce((C,D)=>C+(D.geometry.index?D.geometry.index.count:0)/3,0),b=[];for(let C of i){if(/^blade/.test(C.name))continue;let D=new gi;for(let N of C.g.children)N.geometry.computeBoundingBox(),D.union(N.geometry.boundingBox);if(!D.isEmpty()){/^tailBlade/.test(C.name)&&(D.min.x=we.x-1.42,D.max.x=we.x+1.42,D.min.y=we.y-1.42,D.max.y=we.y+1.42);for(let N of[D.min.x,D.max.x])for(let B of[D.min.y,D.max.y])for(let X of[D.min.z,D.max.z])b.push([A(N,B,X),C])}}let S=(C=0)=>b.map(([D,N])=>{let B=A0(N.path,C,A()).add(D);return B.y+=E0*zi(0,.6,C),B}),E=(C,D,N=A())=>{let B=s[C]||i.find(X=>X.name&&X.name.startsWith(C));return B?(e.updateMatrixWorld(),N.set(...D).applyMatrix4(B.g.matrixWorld)):null},M=C=>{for(let D of a){let N=D.userData.lod,B=0;for(let[X,W]of N){if(X<C)break;B=W}D.userData.drawN=C>0?B:1/0,D.geometry.setDrawRange(0,D.userData.drawN),D.userData.empty=C>0&&B===0}},w=C=>{for(let D of a){let N=D.userData.lod,B=0;for(let[X,W]of N){if(X<C)break;B=W}D.userData.noShadow=C>0&&B===0,D.userData.shadowN=C>0?B:0,D.onBeforeShadow=C>0?()=>{D.geometry.setDrawRange(0,B)}:()=>{},D.onAfterShadow=C>0?()=>{D.geometry.setDrawRange(0,D.userData.drawN??1/0)}:()=>{}}for(let D of i)D.cast=void 0},R=!0;return{root:e,blur:o,leaders:u,nodes:i,byName:s,meshes:a,mats:t,pose:p,anchor:E,hull:S,ghost:g,setDetail:M,setShadowDetail:w,setLite:(C,D=!0)=>{R=D;for(let N of a){N.userData.full??=N.userData.solid;let B=C?t.lite(N.userData.full):N.userData.full;N.userData.solid=B}x.key=""},stats:{tris:_,meshes:a.length,nodes:i.length,small:hp()}}}var Eo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var In=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},f2=new Is(-1,1,1,-1,0,1),H0=class extends he{constructor(){super(),this.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qt([0,2,0,0,2,0],2))}},p2=new H0,Gs=class{constructor(t){this._mesh=new Me(p2,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,f2)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Nh=class extends In{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Se?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ei.clone(t.uniforms),this.material=new Se({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Gs(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var el=class extends In{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Uh=class extends In{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Fh=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new mt);this._width=i.width,this._height=i.height,e=new Ve(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ln}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Nh(Eo),this.copyPass.material.blending=Ge,this.timer=new Aa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}el!==void 0&&(o instanceof el?i=!0:o instanceof Uh&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new mt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var nl={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new mt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Jt},cameraProjectionMatrixInverse:{value:new Jt},cameraWorldMatrix:{value:new Jt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new O(-1,-1,-1)},sceneBoxMax:{value:new O(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},il={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Oh={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Dp(n=5){let t=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),e=m2(t),i=e.length,s=new Uint8Array(i*4);for(let o=0;o<i;++o){let a=e[o],l=2*Math.PI*a/i,h=new O(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(h.x*.5+.5)*255,s[o*4+1]=(h.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new Ni(s,t,t);return r.wrapS=Fn,r.wrapT=Fn,r.needsUpdate=!0,r}function m2(n){let t=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),e=t*t,i=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),i[s*t+r]!==0){r-=2,s++;continue}else i[s*t+r]=o++;r++,s--}return i}var sl={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:V0(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new mt},cameraProjectionMatrixInverse:{value:new Jt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function V0(n,t,e){let i=g2(n,t,e),s="vec3[SAMPLES](";for(let r=0;r<n;r++){let o=i[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<n-1?",":")"}`}return s}function g2(n,t,e){let i=[];for(let s=0;s<n;s++){let r=2*Math.PI*t*s/n,o=Math.pow(s/(n-1),e);i.push(new O(Math.cos(r),Math.sin(r),o))}return i}var Bh=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let i,s,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,l=Math.floor(t+a),h=Math.floor(e+a),g=(3-Math.sqrt(3))/6,u=(l+h)*g,d=l-u,c=h-u,f=t-d,x=e-c,m,p;f>x?(m=1,p=0):(m=0,p=1);let v=f-m+g,y=x-p+g,_=f-1+2*g,b=x-1+2*g,S=l&255,E=h&255,M=this.perm[S+this.perm[E]]%12,w=this.perm[S+m+this.perm[E+p]]%12,R=this.perm[S+1+this.perm[E+1]]%12,P=.5-f*f-x*x;P<0?i=0:(P*=P,i=P*P*this._dot(this.grad3[M],f,x));let C=.5-v*v-y*y;C<0?s=0:(C*=C,s=C*C*this._dot(this.grad3[w],v,y));let D=.5-_*_-b*b;return D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[R],_,b)),70*(i+s+r)}noise3d(t,e,i){let s,r,o,a,h=(t+e+i)*.3333333333333333,g=Math.floor(t+h),u=Math.floor(e+h),d=Math.floor(i+h),c=1/6,f=(g+u+d)*c,x=g-f,m=u-f,p=d-f,v=t-x,y=e-m,_=i-p,b,S,E,M,w,R;v>=y?y>=_?(b=1,S=0,E=0,M=1,w=1,R=0):v>=_?(b=1,S=0,E=0,M=1,w=0,R=1):(b=0,S=0,E=1,M=1,w=0,R=1):y<_?(b=0,S=0,E=1,M=0,w=1,R=1):v<_?(b=0,S=1,E=0,M=0,w=1,R=1):(b=0,S=1,E=0,M=1,w=1,R=0);let P=v-b+c,C=y-S+c,D=_-E+c,N=v-M+2*c,B=y-w+2*c,X=_-R+2*c,W=v-1+3*c,st=y-1+3*c,V=_-1+3*c,$=g&255,j=u&255,at=d&255,bt=this.perm[$+this.perm[j+this.perm[at]]]%12,ft=this.perm[$+b+this.perm[j+S+this.perm[at+E]]]%12,Bt=this.perm[$+M+this.perm[j+w+this.perm[at+R]]]%12,Ut=this.perm[$+1+this.perm[j+1+this.perm[at+1]]]%12,tt=.6-v*v-y*y-_*_;tt<0?s=0:(tt*=tt,s=tt*tt*this._dot3(this.grad3[bt],v,y,_));let k=.6-P*P-C*C-D*D;k<0?r=0:(k*=k,r=k*k*this._dot3(this.grad3[ft],P,C,D));let et=.6-N*N-B*B-X*X;et<0?o=0:(et*=et,o=et*et*this._dot3(this.grad3[Bt],N,B,X));let ot=.6-W*W-st*st-V*V;return ot<0?a=0:(ot*=ot,a=ot*ot*this._dot3(this.grad3[Ut],W,st,V)),32*(s+r+o+a)}noise4d(t,e,i,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,h=(5-Math.sqrt(5))/20,g,u,d,c,f,x=(t+e+i+s)*l,m=Math.floor(t+x),p=Math.floor(e+x),v=Math.floor(i+x),y=Math.floor(s+x),_=(m+p+v+y)*h,b=m-_,S=p-_,E=v-_,M=y-_,w=t-b,R=e-S,P=i-E,C=s-M,D=w>R?32:0,N=w>P?16:0,B=R>P?8:0,X=w>C?4:0,W=R>C?2:0,st=P>C?1:0,V=D+N+B+X+W+st,$=o[V][0]>=3?1:0,j=o[V][1]>=3?1:0,at=o[V][2]>=3?1:0,bt=o[V][3]>=3?1:0,ft=o[V][0]>=2?1:0,Bt=o[V][1]>=2?1:0,Ut=o[V][2]>=2?1:0,tt=o[V][3]>=2?1:0,k=o[V][0]>=1?1:0,et=o[V][1]>=1?1:0,ot=o[V][2]>=1?1:0,xt=o[V][3]>=1?1:0,Ct=w-$+h,jt=R-j+h,Q=P-at+h,dt=C-bt+h,pt=w-ft+2*h,U=R-Bt+2*h,Y=P-Ut+2*h,rt=C-tt+2*h,ct=w-k+3*h,vt=R-et+3*h,Pt=P-ot+3*h,F=C-xt+3*h,Kt=w-1+4*h,Gt=R-1+4*h,L=P-1+4*h,T=C-1+4*h,G=m&255,q=p&255,nt=v&255,_t=y&255,Mt=a[G+a[q+a[nt+a[_t]]]]%32,lt=a[G+$+a[q+j+a[nt+at+a[_t+bt]]]]%32,ut=a[G+ft+a[q+Bt+a[nt+Ut+a[_t+tt]]]]%32,Tt=a[G+k+a[q+et+a[nt+ot+a[_t+xt]]]]%32,Ft=a[G+1+a[q+1+a[nt+1+a[_t+1]]]]%32,wt=.6-w*w-R*R-P*P-C*C;wt<0?g=0:(wt*=wt,g=wt*wt*this._dot4(r[Mt],w,R,P,C));let St=.6-Ct*Ct-jt*jt-Q*Q-dt*dt;St<0?u=0:(St*=St,u=St*St*this._dot4(r[lt],Ct,jt,Q,dt));let kt=.6-pt*pt-U*U-Y*Y-rt*rt;kt<0?d=0:(kt*=kt,d=kt*kt*this._dot4(r[ut],pt,U,Y,rt));let Xt=.6-ct*ct-vt*vt-Pt*Pt-F*F;Xt<0?c=0:(Xt*=Xt,c=Xt*Xt*this._dot4(r[Tt],ct,vt,Pt,F));let ee=.6-Kt*Kt-Gt*Gt-L*L-T*T;return ee<0?f=0:(ee*=ee,f=ee*ee*this._dot4(r[Ft],Kt,Gt,L,T)),27*(g+u+d+c+f)}_dot(t,e,i){return t[0]*e+t[1]*i}_dot3(t,e,i,s){return t[0]*e+t[1]*i+t[2]*s}_dot4(t,e,i,s,r){return t[0]*e+t[1]*i+t[2]*s+t[3]*r}};var To=class n extends In{constructor(t,e,i=512,s=512,r,o,a){super(),this.width=i,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Dp(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Ve(this.width,this.height,{type:ln,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Se({defines:Object.assign({},nl.defines),uniforms:ei.clone(nl.uniforms),vertexShader:nl.vertexShader,fragmentShader:nl.fragmentShader,blending:Ge,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new ba,this.normalMaterial.blending=Ge,this.pdMaterial=new Se({defines:Object.assign({},sl.defines),uniforms:ei.clone(sl.uniforms),vertexShader:sl.vertexShader,fragmentShader:sl.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Se({defines:Object.assign({},il.defines),uniforms:ei.clone(il.uniforms),vertexShader:il.vertexShader,fragmentShader:il.fragmentShader,blending:Ge}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Se({uniforms:ei.clone(Eo.uniforms),vertexShader:Eo.vertexShader,fragmentShader:Eo.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Pa,blendDst:rr,blendEquation:ti,blendSrcAlpha:Ca,blendDstAlpha:rr,blendEquationAlpha:ti}),this.blendMaterial=new Se({uniforms:ei.clone(Oh.uniforms),vertexShader:Oh.vertexShader,fragmentShader:Oh.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:lo,blendSrc:Pa,blendDst:rr,blendEquation:ti,blendSrcAlpha:Ca,blendDstAlpha:rr,blendEquationAlpha:ti}),this._fsQuad=new Gs(null),this._originalClearColor=new zt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new Ui,this.depthTexture.format=Oi,this.depthTexture.type=Ns,this.normalRenderTarget=new Ve(this.width,this.height,{minFilter:He,magFilter:He,type:ln,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let i=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=V0(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case n.OUTPUT.Off:break;case n.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Ge,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Ge,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Ge,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Ge,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Ge,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,i,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,i,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,e.push(i))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new Bh,i=t*t*4,s=new Uint8Array(i);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=o,h=a;s[(o*t+a)*4]=(e.noise(l,h)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(l+t,h)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(l,h+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(l+t,h+t)*.5+.5)*255}let r=new Ni(s,t,t,yn,_n);return r.wrapS=Fn,r.wrapT=Fn,r.needsUpdate=!0,r}};To.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var rl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var kh=class extends In{constructor(){super(),this.isOutputPass=!0,this.uniforms=ei.clone(rl.uniforms),this.material=new Qr({name:rl.name,uniforms:this.uniforms,vertexShader:rl.vertexShader,fragmentShader:rl.fragmentShader}),this._fsQuad=new Gs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},pe.getTransfer(this._outputColorSpace)===Ee&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ia?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===La?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Da?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Na?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Fa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===or?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ua&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var zh=class extends In{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new zt}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var pr=9.80665,Pe=Math.PI/180,dr=1.35582,fr=.3048,gr=.514444,ve=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Vi=(n,t,e)=>n+(t-n)*e,cn=(n,t,e)=>{let i=ve((e-n)/(t-n));return i*i*(3-2*i)},Ao=n=>Math.atan2(Math.sin(n),Math.cos(n)),G0=289/60*2*Math.PI,x2=Math.PI*ge.R*ge.R,Up=1970*745.7/G0,K={G:pr,om0:G0,mass:ge.weight/pr,Ixx:6852*dr,Iyy:37961*dr,Izz:38260*dr,J:5630+2*.062*dr*(ge.engineOut/289)**2,tiltIn:1.483/32.174,stickIn:4.5,mBeta:.2353/(1.483/32.174)*37961*dr,mRoll:.8341/(1.483/32.174)*6852*dr,Lq:1.04,Mp:-.2272,lagLon:.0883,lagLat:.1206,lagPed:.0795,lagCol:.0611,Mq:[-.4192,-1.12],Lp:[-1.828,-3.68],Nr:[-.2702,-.482],Nv:[.003008/fr,.0063/fr],Lv:[-.004247/fr,-.0097/fr],Mu:8443e-7/fr,Xu:-.02,pedalN:.4943*38260*dr/9.07,pedalIn:2.7,pedalHover:-.54,arm:9.07,finH:1.4,fin:1.9,stabM:8.3,flat:33.8*fr*fr,side:14,top:12,attHover:5.5*Pe,engineMax:2*1800*745.7,engineLag:.45,startTorque:25500,cgH:1.6,strut:.13,hubH:3.73,wheels:[[1.09,1.015],[1.09,-1.015],[-9.5,0]],Jr:5630,ringUp:1.2,ringDown:.8,shudder:3.4,swallow:.85,lowNr:.93,glide:36,auto:{A:6.4,B:5.9,C:12.4,U:12.9,P:22,DEC:5.7,H:8,F:5,FF:18.5,GP:9,GI:148,L:5.5,O:1.7,V:38,Z:1.27,FH:34.5,FW:5,NF:.86,KP:171,KI:34.5,KD:50,NG:1.04},ngIdle:.63,ngStart:1.9,ngUp:.5,ngDown:5.5,damp:{q:1.5,p:.6,r:1.1,lon:.2,lat:.1,ped:.1},trim:4,roll:.02,grip:.7,hardLanding:2.4,wind:1.8,gust:.9};K.ratingQ=ge.ratingHp*745.7/G0;K.trimTr=-W0()*K.finH/K.mRoll;function W0(){return Up/K.arm}var Fp=K.wheels.map(([n])=>(n>0?9.5/10.59/2:1.09/10.59)*ge.weight),Np=Fp.map(n=>n/K.strut),v2=Fp.map(n=>1.3*Math.sqrt(n/K.strut*(n/pr))),Op=(n,t,e=1)=>{let i=(.35+.65*cn(0,12,t))*e,s=K.gust*(.5*Math.sin(n*.43)+.3*Math.sin(n*.97+1.3)+.2*Math.sin(n*2.1+4)),r=.6+.35*Math.sin(n*.11);return[-(K.wind+s)*Math.cos(r)*i,-(K.wind+s)*Math.sin(r)*i]},mr=(n={})=>({t:0,n:0,e:0,h:K.cgH,vn:0,ve:0,vh:0,psi:0,th:0,ph:0,p:0,q:0,r:0,vrs:0,om:0,qe:0,ng:0,hit:0,hits:0,gov:0,lam:0,start:0,coll:0,collL:0,tf:-K.attHover,tr:0,ped:0,power:0,torque:0,thrust:0,ground:1,light:1,agl:0,ext:0,va:0,warn:"",stop:"",land:0,sas:{uc:0,vc:0,iu:0,iv:0,psi:0,ir:0,hold:null,alt:null},lon:0,lat:0,pdl:0,...n}),Bp=(n={})=>mr({om:K.om0,start:1,qe:45e3,ng:.85,ground:0,light:0,h:K.cgH+K.strut+(n.agl??15),agl:15,coll:62,collL:62,lam:.057,th:K.attHover,tf:0,ped:K.pedalHover/K.pedalIn,thrust:ge.weight,mq:Up,tail:W0(),ph:-3*Pe,...n,sas:{...mr().sas,ic:n.coll??62,psi:n.psi??0,...n.sas}}),ol=(n={})=>({coll:0,lever:null,brk:null,climb:0,lon:0,lat:0,ped:0,power:0,assist:!0,damp:!1,wind:1,...n}),_2=(n,t)=>{if(n>-.2||t>=.95)return{in:0,more:0};let e=1-(t/.95)**2,i=-.975+.525*e**.2,s=-.975-.525*e**1.5,r=-2+(s+1.5),o=Math.sqrt(1-(t/.95)**6),a=1-cn(0,1,(s-n)/(s-r));return{in:cn(0,1,(n+.2)/(i+.2))*a*o,more:Vi(.05,.75,ve((i-n)/Math.max(.05,i-s)))*a*o}};function y2(n,t,e,i,s,r,o,a){let l=Math.max(n*ge.R,25),h=ge.hoverPitch*Pe*t/ge.hoverCollective,g=Math.min(.45,Math.hypot(i,s)/l),u=ve(r/l,-.25,.25),c=ge.sigmaA/6*(h*(1+1.5*g*g)-1.5*(e+u));c=ve(c,-.003,.0135);let f=Math.sqrt(Math.abs(c)/2),x=Math.max(Math.hypot(g,e+u),.5*f,.001),m=(ge.R/(4*Math.max(o,2.5)))**2/(1+(g/Math.max(f,.01))**2),p=_2(u/Math.max(f,.012),g/Math.max(f,.012)),v=c/(2*x)*(1-m)**2+a*(p.more*f+K.swallow*Math.max(0,h-.8*ge.hoverPitch*Pe)),y=.212/(Math.max(x,.03)*Math.max(n,6)),_=ge.rho*x2*(n*ge.R)**2,b=116e-6*(1+4.65*g*g)+1.475*c*e+c*u;return{thrust:_*c,torque:_*ge.R*b,want:v,tau:y,ring:p.in*(1-cn(.02,.06,m))}}function b2(n,t,e,i){let s=K.auto,r={...n.sas},o=Math.cos(n.psi),a=Math.sin(n.psi),l=n.vn*o+n.ve*a,h=-n.vn*a+n.ve*o,g=!n.ground,u=cn(9,17,l),d=Math.abs(t.lon)>.03||Math.abs(t.lat)>.03,c=($,j,at)=>$+ve(j-$,-at*e,at*e),f=t.lon*(t.lon>0?36:8),x=t.lat*8*(1-u);if(d||r.hold&&Math.hypot(r.hold[0]-n.n,r.hold[1]-n.e)>8?r.hold=null:(!g||!r.hold&&Math.hypot(r.uc,r.vc)<.1&&Math.hypot(l,h)<.8)&&(r.hold=[n.n,n.e]),r.uc=c(r.uc,f,f>r.uc?2:1.5),r.vc=c(r.vc,x,2.4),r.hold){let $=r.hold[0]-n.n,j=r.hold[1]-n.e;f=ve(.55*($*o+j*a),-1.5,1.5),x=ve(.55*(-$*a+j*o),-1.5,1.5)}else f=r.uc,x=r.vc;g||(r.uc=r.vc=r.iu=r.iv=0);let m=f-l,p=x-h;g&&(Math.abs(m)<1.5&&(r.iu=ve(r.iu+.22*m*e,-1.8,1.8)),Math.abs(p)<1.5&&(r.iv=ve(r.iv+.22*p*e*(1-u),-1.2,1.2)),r.iv*=1-u*1.5*e);let v=!t.power&&g,y=n.h-K.cgH-K.strut;r.fh=v?Math.max(r.fh||0,s.FH*Math.max(1,-n.vh/s.V)):0;let _=v?cn(r.fh,r.fh-s.FW,y):0,b=v?Math.max(cn(s.A,s.B,y),_*cn(s.U+3,s.U-1,l)):0,S=-(i.tail+i.fin)/Math.max(n.thrust,ge.weight*.6),E=ve(K.attHover-(.85*m+r.iu)/pr,-13*Pe,16*Pe);v&&(E=Vi(ve(K.attHover-3*Pe-.022*(K.glide-l),-(14+7*cn(22,10,l))*Pe,12*Pe),s.P*Pe*cn(4,14,l)+4*Pe,_),E=Vi(E,s.L*Pe,b)-t.lon*12*Pe,r.hold=null,r.uc=l,r.iu=0);let M=t.lat*28*Pe*u,w=ve(S+M+(.85*p*(1-u)+r.iv)/pr,-31*Pe,31*Pe),R=1-cn(.12,.5,n.light),P=Vi(n.th-K.attHover+.4*n.q,-(6.2*(E-n.th)-3.6*n.q)*(K.Iyy/K.mBeta),R),C=Vi(S-.5*n.ph-.25*n.p,(9*(w-n.ph)-3.4*n.p)*(K.Ixx/K.mRoll),R),D=ve(P/(K.tiltIn*K.stickIn),-1,1),N=ve((C-K.trimTr)/(K.tiltIn*K.stickIn),-1,1),B=pr*Math.tan(n.ph-S)/Math.max(l,9)*u*cn(2*Pe,5*Pe,Math.abs(n.ph-S)),X=g?t.ped*.52+B:0;r.psi=g?Ao(r.psi+X*e):n.psi,Math.abs(Ao(r.psi-n.psi))>.5&&(r.psi=Ao(n.psi+.5*Math.sign(Ao(r.psi-n.psi))));let W=3.2*Ao(r.psi-n.psi)+3*(X-n.r),st=ve((W*K.Izz-i.yaw)/(K.pedalN*K.pedalIn*K.arm)/Math.max(.4,(n.om/K.om0)**2),-1,1),V=n.coll;if(t.lever!==null){Math.abs(t.lever-(r.lref??-99))>.8?(r.lref=t.lever,r.still=0,r.alt=null):r.still=(r.still??0)+e,!n.ground&&r.alt===null&&r.still>.6&&Math.abs(n.vh)<.4&&(r.alt=n.h,r.hi=0);let $=r.alt===null?0:r.alt-n.h;r.hi=r.alt===null?0:ve((r.hi??0)+1.2*$*e,-K.trim,K.trim),V=t.lever+(n.ground?0:ve(5*$+r.hi-(r.alt===null?1.5:6)*n.vh,-K.trim,K.trim)),r.ic=V}else if(n.ground)r.alt=null,V+=(t.climb>.05?t.climb*(n.light>.3?26:7.2):-22)*e;else{if(v){let j=n.om/K.om0,at=Math.max(0,-n.vh);r.ig=ve((r.ig??22)+s.KI*(j-s.NG)*e,0,45);let bt=s.KD*((n.om-(r.om??n.om))/Math.max(e,.001))/K.om0;r.om=n.om;let ft=et=>ve(r.ig+s.KP*(j-et)+bt,0,80);(y<s.C||_>.9&&l<s.U||_>.5&&j<.9)&&(r.cu||(r.ci=Math.max(n.coll,s.FF),r.d0=at),r.cu=1);let Bt=Math.sqrt(.25+2*s.DEC*Math.max(0,y-s.O)),Ut=Math.sqrt(.2+2*s.H*Math.max(0,y-s.F)),tt=at-Math.min(Bt,r.d0+s.Z);r.cu&&(r.ci=ve(r.ci+s.GI*tt*e,0,100));let k=r.cu?r.ci/Math.max(.4,j)+s.GP*tt:Vi(ft(s.NG),ve(r.ig+20+12*(at-Ut),0,ft(s.NF)),_);return{sas:r,lon:D,lat:N,ped:st,coll:ve(k+t.climb*25,0,100)}}r.om=n.om,r.cu=0,r.ig=22;let $=t.climb*Math.min(t.climb<0?3+4*cn(25,60,n.agl):3,.9+.4*n.agl);Math.abs(t.climb)>.04?r.alt=null:(r.alt===null&&Math.abs(n.vh)<.6&&(r.alt=n.h),r.alt!==null&&($=ve(.9*(r.alt-n.h),-1.2,1.2))),$=Math.max($,-(.45+.45*n.agl)),r.ic=(n.sas.ic??n.coll)+7*($-n.vh)*e,r.ic=ve(r.ic,8,96),V=r.ic+10*($-n.vh)}return n.ground&&(r.ic=V),t.lever===null&&(r.lref=null),{sas:r,lon:D,lat:N,ped:st,coll:ve(V,0,100)}}function M2(n,t,e){if(n.stop)return n;let i=n.t+e,s=n.om/K.om0,r=Math.cos(n.psi),o=Math.sin(n.psi),a=Math.cos(n.th),l=Math.sin(n.th),h=Math.cos(n.ph),g=Math.sin(n.ph),u=[[a*r,g*l*r-h*o,h*l*r+g*o],[a*o,g*l*o+h*r,h*l*o-g*r],[-l,g*a,h*a]],d=(yt,Et,se)=>[u[0][0]*yt+u[1][0]*Et+u[2][0]*se,u[0][1]*yt+u[1][1]*Et+u[2][1]*se,u[0][2]*yt+u[1][2]*Et+u[2][2]*se],c=(yt,Et,se)=>[u[0][0]*yt+u[0][1]*Et+u[0][2]*se,u[1][0]*yt+u[1][1]*Et+u[1][2]*se,u[2][0]*yt+u[2][1]*Et+u[2][2]*se],f=Op(i,n.agl,t.wind),[x,m,p]=d(n.vn-f[0],n.ve-f[1],-n.vh),v=Math.hypot(x,m,p),y=ve(Math.hypot(x,m)/(60*gr),0,1.3),_=([yt,Et])=>Vi(yt,Et,y),b=W0(),S=yt=>(b-K.pedalN*(yt*K.pedalIn-K.pedalHover))*s*s,E=K.fin*x*Math.abs(x),M=n.mq??0,w=t.lon,R=t.lat,P=t.ped,C=t.coll,D=n.sas;if(t.assist){let yt=M-K.arm*(S(0)+E)+K.Izz*(_(K.Nv)*m),Et=b2(n,t,e,{tail:n.tail??0,fin:E,yaw:yt});({lon:w,lat:R,coll:C,sas:D}=Et),P=Et.ped}else D={...n.sas,uc:0,vc:0,iu:0,iv:0,psi:n.psi,hold:null,alt:null,ic:n.coll};if(!t.assist&&t.damp&&!n.ground){let yt=K.damp,Et=(se,fe,pn)=>ve(se*fe,-pn,pn);w+=Et(yt.q,n.q,yt.lon),R-=Et(yt.p,n.p,yt.lat),P-=Et(yt.r,n.r,yt.ped)}n.ground&&s<.9&&(C=0);let N=t.power?60:140;C=n.coll+ve(C-n.coll,-N*e,N*e);let B=(yt,Et,se)=>yt+(Et-yt)*(1-Math.exp(-e/se)),X=B(n.collL,C,K.lagCol),W=B(n.ped,P,K.lagPed),st=K.tiltIn*K.stickIn,V=B(n.tf,w*st-K.Mu*K.Iyy/K.mBeta*x,K.lagLon),$=B(n.tr,R*st+K.trimTr,K.lagLat),at=[V+K.attHover,$,-1],bt=Math.hypot(...at);at.forEach((yt,Et)=>{at[Et]=yt/bt});let ft=x*at[0]+m*at[1]+p*at[2],Bt=n.h-K.cgH+K.hubH,Ut=y2(n.om,X,n.lam,x-ft*at[0],m-ft*at[1],ft,Bt,n.vrs),tt=B(n.lam,Ut.want,Ut.tau),k=Ut.ring*cn(.1,.25,n.qe*n.om/K.engineMax),et=B(n.vrs,k,k>n.vrs?K.ringUp:K.ringDown),ot=n.start,xt=n.gov,Ct=0;if(t.power){ot=s>.96?Math.min(1,ot+e/1.5):ot,xt=ve(xt+(1-s)*6e4*e*(ot>0?1:0),-12e3,45e3);let yt=Math.min(K.engineMax/Math.max(n.om,8),13e4);Ct=ve(Ut.torque+(1-s)*42e4+xt,0,ot>0?Vi(K.startTorque,yt,ot):Math.min(K.startTorque,yt))}else ot=0,xt=0;let jt=B(n.qe,Ct,K.engineLag),Q=t.power?K.ngIdle+(1-K.ngIdle)*ve(jt*n.om/K.engineMax):0,dt=B(n.ng,Q,Q>n.ng?n.ng<K.ngIdle?K.ngStart:K.ngUp:t.power?K.ngUp:K.ngDown),pt=!t.power&&n.ground&&s<.5?5200:0,U=Math.max(0,n.om+(jt-Ut.torque-(n.om>0?pt+150:0))/(t.power?K.J:K.Jr)*e),Y=S(W),rt=yt=>-.5*ge.rho*yt*v,ct=Ut.thrust*at[0]+rt(K.flat)*x+K.mass*K.Xu*x*s,vt=Ut.thrust*at[1]+rt(K.side)*m+Y+E,Pt=Ut.thrust*at[2]+rt(K.top)*p,F=K.mRoll*$*(Ut.thrust/ge.weight)+K.Ixx*(_(K.Lp)*n.p+_(K.Lv)*m+K.Lq*n.q)*s+Y*K.finH,Kt=-K.mBeta*V*(Ut.thrust/ge.weight)+K.Iyy*(_(K.Mq)*n.q+K.Mp*n.p)*s+K.stabM*x*Math.abs(x),Gt=Ut.torque-K.arm*(Y+E)+K.Izz*(_(K.Nr)*n.r+_(K.Nv)*m);if(et>.01){let yt=et*K.shudder;F+=yt*K.Ixx*Math.sin(i*13.1),Kt+=yt*.6*K.Iyy*Math.sin(i*10.3+1),Pt+=yt*.5*K.mass*Math.sin(i*16.7+2)}let L=0,T=!1,G=0,q=1e4;K.wheels.forEach(([yt,Et],se)=>{let fe=K.cgH+K.strut,pn=c(yt,Et,fe),An=n.h-pn[2];q=Math.min(q,An),se<2&&(G+=ve(An/K.strut+1)/2);let ko=c(n.q*fe-n.r*Et,n.r*yt-n.p*fe,n.p*Et-n.q*yt),Qh=-n.vh+ko[2];if(An>=0)return;let Mr=-An,Ei=Np[se]*Mr+(Mr>.2?Np[se]*6*(Mr-.2):0)+v2[se]*Qh;if(Ei<=0)return;Ei=Math.min(Ei,ge.weight*4),T=!0,L+=Ei/ge.weight;let Zi=n.vn+ko[0],Ti=n.ve+ko[1],Ji=Ai=>-Ai*Ei/(Math.hypot(Zi,Ti)+.12),hi=Ji(K.grip)*Zi,$s=Ji(K.grip)*Ti,Sr=t.brk?0:cn(1,3,Math.abs(Zi*r+Ti*o));if(Sr){let Ai=Zi*r+Ti*o,wr=-Zi*o+Ti*r,Ri=Ji(Vi(K.grip,.16,Sr))*Ai,xs=Ji(se<2?K.grip:Vi(K.grip,K.roll,Sr))*wr;hi=Ri*r-xs*o,$s=Ri*o+xs*r}if(t.brk){let Ai=Zi*r+Ti*o,wr=-Zi*o+Ti*r,Ri=Ji(K.roll+(se<2?(K.grip-K.roll)*t.brk[Et>0?1:0]:0))*Ai,xs=Ji(se<2?K.grip:K.roll)*wr;hi=Ri*r-xs*o,$s=Ri*o+xs*r}let Jn=d(hi,$s,-Ei);ct+=Jn[0],vt+=Jn[1],Pt+=Jn[2],F+=Et*Jn[2]-fe*Jn[1],Kt+=fe*Jn[0]-yt*Jn[2],Gt+=yt*Jn[1]-Et*Jn[0]}),q=Math.max(0,q);let nt=c(ct/K.mass,vt/K.mass,Pt/K.mass),_t=n.vn+nt[0]*e,Mt=n.ve+nt[1]*e,lt=n.vh-(nt[2]+pr)*e,ut=n.p+(F+(K.Iyy-K.Izz)*n.q*n.r)/K.Ixx*e,Tt=n.q+(Kt+(K.Izz-K.Ixx)*n.p*n.r)/K.Iyy*e,Ft=n.r+(Gt+(K.Ixx-K.Iyy)*n.p*n.q)/K.Izz*e,wt=n.th+(h*Tt-g*Ft)*e,St=n.ph+(ut+l/a*(g*Tt+h*Ft))*e,kt=Ao(n.psi+(g*Tt+h*Ft)/a*e),Xt=T?1:0,ee=jt*n.om,H=jt/K.ratingQ*100,Rt=Math.max(0,n.land-e),ht="",At="";Xt&&!n.ground&&n.vh<-K.hardLanding&&(Rt=6),Math.abs(St)>70*Pe||Math.abs(wt)>55*Pe?At="Too steep. Flight paused.":Xt&&(Math.abs(St)>22*Pe||Math.abs(wt)>24*Pe)&&(At="Tipping over. Flight paused."),Rt?ht="Hard landing":!Xt&&s<K.lowNr?ht="Low rotor speed, lower the collective":et>.3?ht="Vortex ring: fly forward, or lower the collective":H>100.5&&(ht="Over torque, lower the collective");let Dt=Xt&&!n.ground?-n.vh:n.hit,gt=n.hits+(Xt&&!n.ground&&n.vh<-.12?1:0);return At?{...n,va:0,vn:0,ve:0,vh:0,p:0,q:0,r:0,warn:ht,stop:At,land:Rt}:{...n,t:i,n:n.n+_t*e,e:n.e+Mt*e,h:n.h+lt*e,vn:_t,ve:Mt,vh:lt,psi:kt,th:wt,ph:St,p:ut,q:Tt,r:Ft,vrs:et,om:U,qe:jt,ng:dt,hit:Dt,hits:gt,gov:xt,lam:tt,start:ot,coll:C,collL:X,tf:V,tr:$,ped:W,power:ee,torque:H,thrust:Ut.thrust,mq:Ut.torque,tail:Y,ground:Xt,light:ve(L),agl:q,ext:G,va:x,warn:ht,stop:At,land:Rt,sas:D,lon:w,lat:R,pdl:P}}function kp(n,t,e){let i=Math.max(1,Math.ceil(e*120-1e-6)),s=n;for(let r=0;r<i;r++)s=M2(s,t,e/i);return s}function zp(n){let t=n.om/K.om0,e=n.power/745.7,i=Math.cos(n.psi),s=Math.sin(n.psi),r=dd(t);return{...r,nr:t*100,coll:n.coll,pitch:ge.hoverPitch*n.coll/ge.hoverCollective,tip:n.om*ge.R,power:e,perEngine:e/2,torque:n.torque,thrust:n.thrust,lift:n.thrust/ge.weight,core:ge.core*n.ng,tailTip:r.tail/60*2*Math.PI*ge.Rt,height:n.ext*.5,stab:ve(1-(n.va-15)/16)*n.ext,agl:n.agl,climb:n.vh,air:Math.max(0,n.va),ground:Math.hypot(n.vn,n.ve),heading:(n.psi/Pe%360+360)%360,drift:[n.vn*i+n.ve*s,-n.vn*s+n.ve*i],warn:n.warn,stop:n.stop,onGround:!!n.ground,speed:Math.hypot(n.vn,n.ve,n.vh),bank:n.ph/Pe,hit:n.hit,hits:n.hits,vrs:n.vrs,lowNr:!n.ground&&t<K.lowNr&&!n.stop}}var Hp=(n,t=1)=>({k:Math.sqrt(ve(n.thrust/ge.weight,0,1.6))*(1-cn(.3,1.2,n.agl/(2*ge.R)))*(1-cn(7,20,Math.hypot(n.vn,n.ve)))*cn(.25,.7,n.thrust/ge.weight),t:n.t,v:[-n.vn,-n.ve],wind:Op(n.t,6,t)});function Vp(n){let t=Math.cos(n.th),e=Math.sin(n.th),i=Math.cos(n.ph),s=Math.sin(n.ph),r=Math.cos(n.psi),o=Math.sin(n.psi),a=K.cgH;return{x:-(n.n+(i*e*r+s*o)*a),y:n.h-i*t*a,z:-(n.e+(i*e*o-s*r)*a),yaw:-n.psi/Pe,pitch:-n.th/Pe,roll:n.ph/Pe}}var S2=Math.PI/180,X0=n=>Math.min(1,Math.max(0,n)),Gi={x:-62,z:-27,r:7},Ro={hover:{name:"Hover box",n:0,e:0,up:3.05,half:1.5,hold:30,from:{agl:8,n:-14,e:8}},land:{name:"Precision landing",n:-Gi.x,e:-Gi.z,r:Gi.r,from:{agl:20,n:-28,e:-13}}},Gp=n=>({kind:n,t:0,held:0,sum:0,hit:0,hits:0,rest:0,in:!1,done:!1,score:0,off:[0,0,0],text:""});function Wp(n,t,e){if(n.done)return n;let i=Ro[n.kind],s=[t.n-i.n,t.e-i.e,t.h-K.cgH-K.strut-(i.up??0)],r={...n,t:n.t+e,off:s};if(t.stop)return{...r,done:!0,score:0,text:"Flight paused, no score"};if(n.kind==="hover"){let o=Math.max(...s.map(Math.abs))/i.half;return r.in=o<=1&&!t.ground,r.held=r.in?n.held+e:0,r.sum=r.in?n.sum+o*e:0,r.held>=i.hold&&Object.assign(r,{done:!0,held:i.hold,score:Math.round(100*(1-r.sum/r.held)),text:`Held 30 s, ${(r.sum/r.held*i.half).toFixed(1)} m from the middle`}),r}if(t.hits>n.hits&&(r.hits=t.hits,r.hit=Math.max(n.hit,t.hit)),r.in=Math.hypot(s[0],s[1])<i.r,r.rest=t.ground&&t.light>.5&&Math.hypot(t.vn,t.ve)<.15?n.rest+e:0,r.rest>1&&r.hits){let o=Math.hypot(s[0],s[1]),a=Math.abs(Math.atan2(Math.sin(t.psi),Math.cos(t.psi)))/S2;Object.assign(r,{done:!0,score:Math.round(50*X0(1-o/i.r)+30*X0((K.hardLanding-r.hit)/(K.hardLanding-.4))+20*X0(1-a/30)),text:`${o.toFixed(1)} m off, ${r.hit.toFixed(1)} m/s, ${a.toFixed(0)}\xB0 from north`})}return r}var q0=n=>()=>(n=n*48271%2147483647)/2147483647;function Xp(){let t=new Uint8Array(262144),e=q0(91),i=l=>{let h=Float32Array.from({length:l*l},e),g=u=>u*u*(3-2*u);return(u,d)=>{let c=u/256*l,f=d/256*l,x=Math.floor(c),m=Math.floor(f),p=g(c-x),v=g(f-m),y=(_,b)=>h[(b+l)%l*l+(_+l)%l];return(y(x,m)*(1-p)+y(x+1,m)*p)*(1-v)+(y(x,m+1)*(1-p)+y(x+1,m+1)*p)*v}},s=[5,11,23,47,96,128,256].map(i),r=(l,h,g)=>{let u=0,d=0;return l.forEach((c,f)=>{c&&(u+=c*s[f](h,g),d+=c)}),u/d},o=(l,h)=>Math.max(0,Math.min(255,128+(l-.5)*h));for(let l=0;l<256;l++)for(let h=0;h<256;h++){let g=(l*256+h)*4;t[g]=o(r([0,0,0,1,2,2,3],h,l),420),t[g+1]=o(r([6,4,2,1,.5,0,0],h,l),430),t[g+2]=o(r([0,0,3,2,1,0,0],h,l),430),t[g+3]=255}let a=new Ni(t,256,256,yn);return a.wrapS=a.wrapT=Fn,a.generateMipmaps=!0,a.minFilter=Fi,a.magFilter=Je,a.anisotropy=8,a.needsUpdate=!0,a}var hs=n=>{let t=new zt(n);return`vec3(${[t.r,t.g,t.b].map(e=>e.toFixed(4)).join()})`},qp=`uniform sampler2D uTex; uniform vec4 uWash, uDisc; uniform float uTime, uTh;
  float cov(float d, float f){ return 1.0 - smoothstep(-0.5 * f, 0.5 * f, d); }
  vec3 land(vec2 p, float f){
    vec3 a = texture2D(uTex, p / 7.3).rgb, b = texture2D(uTex, p.yx / 53.0 + 0.37).rgb, c = texture2D(uTex, p / 611.0 + 0.11).rgb;
    float dry = smoothstep(0.47, 0.72, b.g * 0.5 + c.g * 0.5);
    vec3 g = mix(mix(${hs("#a0a78a")}, ${hs("#b1b298")}, c.b), ${hs("#c8bea5")}, dry * 0.8);
    float tile = floor(p.y / 4.0); g *= 1.0 + 0.035 * (mod(tile, 2.0) * 2.0 - 1.0) * (1.0 - dry) * (1.0 - smoothstep(1.0, 4.0, f)); // mown in strips
    g *= 1.0 + (a.r - 0.5) * 0.34 + (a.b - 0.5) * 0.16 + (b.b - 0.5) * 0.2;
    // wash: the grass flattens and the dust runs outwards in streaks
    vec2 q = p - uWash.xy; float r = length(q); float ring = uWash.z * smoothstep(3.0, 8.0, r) * (1.0 - smoothstep(13.0, 34.0, r));
    if (ring > 0.004) { float an = atan(q.y, q.x) * 0.15915; float s = textureLod(uTex, vec2(an * 5.0, r * 0.035 - uTime * 0.42), 1.5).g * 0.6 + textureLod(uTex, vec2(an * 9.0, r * 0.09 - uTime * 0.95), 1.0).b * 0.4; g = mix(g, g * (0.74 + 0.66 * s), ring); }
    // concrete: the apron with the pad, a strip to the north, the landing spot
    float ap = bx(p, vec2(0.0), vec2(17.0)); float st = bx(p, vec2(-460.0, 0.0), vec2(443.0, 6.0)); float sd = length(p - vec2(${Gi.x.toFixed(1)}, ${Gi.z.toFixed(1)}));
    float sp = sd - ${(Gi.r+2).toFixed(1)}; float con = min(min(ap, st), sp);
    float k = cov(con, f);
    if (k > 0.0) {
      vec2 cell = floor(p / 4.25 + 0.5); float h = fract(sin(dot(cell, vec2(12.9, 78.2))) * 43758.5); vec2 j = abs(fract(p / 4.25) - 0.5) * 4.25;
      vec3 s = ${hs("#c2c3bd")} * (0.96 + 0.07 * h) * (1.0 + (a.r - 0.5) * 0.1 + (b.g - 0.5) * 0.18);
      s *= 1.0 - 0.22 * (1.0 - smoothstep(0.02, 0.02 + f, min(j.x, j.y))) * (1.0 - smoothstep(0.1, 0.6, f));
      // white paint
      float rr = length(p); float d = min(abs(rr - 9.6) - 0.22, abs(rr - 4.6) - 0.09);
      d = min(d, min(min(bx(p, vec2(0.0, 1.5), vec2(2.3, 0.3)), bx(p, vec2(0.0, -1.5), vec2(2.3, 0.3))), bx(p, vec2(0.0), vec2(0.3, 1.5))));
      if (p.x < -18.0 && st < 0.0) { d = min(d, max(abs(p.y) - 0.15, abs(fract(p.x / 12.0) - 0.5) * 12.0 - 3.0)); d = min(d, abs(abs(p.y) - 5.4) - 0.1); d = min(d, max(abs(fract(p.x / 100.0 + 0.5) - 0.5) * 100.0 - 0.5, abs(p.y) - 4.6)); }
      vec2 o = p - vec2(${Gi.x.toFixed(1)}, ${Gi.z.toFixed(1)}); d = min(d, abs(sd - ${Gi.r.toFixed(1)}) - 0.2); d = min(d, abs(sd - 1.5) - 0.12); d = min(d, min(bx(o, vec2(-4.2, 0.0), vec2(1.3, 0.16)), max(abs(abs(o.y) - (o.x + 5.9) * 0.8) - 0.2, abs(o.x + 5.1) - 0.75)));
      g = mix(g, mix(s, ${hs("#f4f4f0")}, cov(d, f) * (0.82 + 0.18 * a.r)), k);
    }
    // the rotor's own shadow, blade by blade
    vec2 v = p - uDisc.xy; float rd = length(v);
    if (uDisc.w > 0.0 && rd < 7.4) { float sw = 0.0; for (int i = 0; i < 2; i++) { float t = uDisc.z + float(i) * 1.5707963; vec2 u = vec2(-sin(t), -cos(t)); sw = max(sw, cov(abs(dot(v, vec2(-u.y, u.x))) - 0.27, f + 0.05)); } g *= 1.0 - uDisc.w * (0.07 + 0.3 * sw) * cov(rd - 7.3, f + 0.1); }
    return g; }`;function w2(n){let t=[],e=[],i=[],s=new Jt,r=new zt,o=q0(17),a=1,l=(v,y,_,b,S,E=0,M=1,w=1,R=1)=>{let P=v.index?v.toNonIndexed():v.clone();s.compose(new O(y,_,b),new un().setFromAxisAngle(new O(0,1,0),E),new O(M,w,R)),P.applyMatrix4(s),r.set(S);let C=P.attributes.position.array;for(let D of C)t.push(D);for(let D of P.attributes.normal.array)e.push(D);for(let D=0;D<C.length;D+=3)i.push(r.r,r.g,r.b,a)},h=new Ke(1,1,1),g=new Vn(.5,.5,1,8),u=new oa(.5,1,8),d=new jr(.5,1),c=[0,1,2].map(()=>{let v=new jr(.5,1),y=v.attributes.position,_={};for(let b=0;b<y.count;b++){let S=[y.getX(b),y.getY(b),y.getZ(b)].map(w=>w.toFixed(3)).join(),E=_[S]??=.78+o()*.42,M=Math.hypot(y.getX(b),y.getY(b),y.getZ(b));v.attributes.normal.setXYZ(b,y.getX(b)/M,y.getY(b)/M,y.getZ(b)/M),y.setXYZ(b,y.getX(b)*E,y.getY(b)*E,y.getZ(b)*E)}return v}),f=(v,y,_,b,S,E,M,w)=>l(h,v,y+S/2,_,M,w,b,S,E);for(let v of[-1,1])for(let y of[-1,1])for(let[_,b]of[[0,0],[5.5,0],[0,5.5]]){let S=v*(16.2-_),E=y*(16.2-b);f(S,0,E,.36,.04,.36,"#33373a"),l(u,S,.4,E,"#d9571f",0,.3,.72,.3),l(g,S,.36,E,"#f0f0ec",0,.19,.12,.19)}let x=(v,y,_,b)=>{let S=Math.sin(_),E=Math.cos(_),M=(R,P)=>[v+R*E+P*S,y-R*S+P*E],w=(R,P,C,D,N,B,X,W)=>{let[st,V]=M(P,D);l(R,st,C,V,N,_,B,X,W)};for(let R of[-.1,.1])w(g,0,.47,R,"#5a5f55",.17,.86,.18),w(h,-.05,.05,R,"#2e302d",.28,.1,.11),w(g,-.02,1.12,R*2.7,"#5a5f55",.11,.62,.12),w(d,-.03,.79,R*2.7,"#a98b74",.1,.13,.09);w(g,0,1.14,0,b,.27,.6,.43),w(d,0,1.42,0,b,.28,.2,.5),w(d,-.01,1.6,0,"#a98b74",.2,.25,.18),w(d,.01,1.66,0,"#4b524a",.26,.22,.24)};x(-15,12.6,.4,"#d8d24a"),x(-16.2,-11.4,-.5,"#d8d24a"),x(-33,21.5,1.2,"#7c8076");{let _="#8a8f80";f(-37+1.1,.95,24,5.4,.2,2.3,"#4a4d48"),l(g,-37+1.1,2.05,24,_,0,2.1,1,2.1),l(new Vn(1.1,1.1,5.2,12).rotateZ(Math.PI/2),-37+1.2,2.2,24,_),f(-37-2.9,.75,24,1.9,2,2.35,"#7c8174"),f(-37-3.6,1.75,24,.6,.8,2.1,"#37403f");for(let b of[-2.7,1.2,2.9])for(let S of[-1,1])l(new Vn(.52,.52,.36,12).rotateX(Math.PI/2),-37+b,.52,24+S,"#2f3230")}{f(-92,0,62,34,7,22,"#b9beb6");for(let _=0;_<6;_++)f(-92,7+_*.42,62,34.6,.42,22.6-_*3.6,"#a3a9a1");for(let _=0;_<4;_++)f(-92-10.5+_*7,0,62-11.05,6.7,5.9,.2,_===1?"#555b57":"#8e958d");f(-60,0,60,5,11,5,"#c4c7c0"),f(-60,11,60,6.4,2.4,6.4,"#4b5553"),f(-60,13.4,60,7,.4,7,"#b9beb6")}for(let v=-30;v>-880;v-=20)for(let y of[-1,1])f(v,0,y*7,.16,.34,.16,"#e9e7df"),(v%100===-10||v%100===-90)&&f(v-(v%100===-10?90:10),0,y*9,.14,1.5,1.3,"#d9571f");for(let v=-420;v<=220;v+=8)for(let y of[104,-104])f(v,0,y,.12,1.7,.12,"#6c716a");for(let v of[104,-104])for(let y of[.6,1.1,1.6])f(-100,y,v,640,.035,.035,"#82877f");let m=(v,y,_=4)=>{if(Math.abs(y)<30&&v<40&&v>-930)return;let b=5+o()*8,S=b*(.5+o()*.32),E=["#6f765c","#7b8066","#666f58","#868468"][Math.floor(o()*4)];l(g,v,b*.12,y,"#5d564b",0,b*.034,b*.26,b*.034);let M=o()*6;a=0;for(let w=0;w<_;w++){let R=M+w*2.4,P=w/(_-1),C=S*.27*(1-P*.8),D=S*(.66-.2*P)*(.85+o()*.3);l(c[w%3],v+Math.cos(R)*C,b*(.36+.44*P),y+Math.sin(R)*C,E,o()*6,D,b*(.44-.08*P),D)}a=1};for(let v=0;v<120;v++){let y=v%2?1:-1;m(-700+v*8+o()*5,y*(128+o()*9))}for(let v=0;v<34;v++){let y=o()*6.283,_=190+o()*800,b=Math.cos(y)*_,S=Math.sin(y)*_;if(!(Math.abs(S)<60))for(let E=0;E<6;E++)m(b+(o()-.5)*44,S+(o()-.5)*44,3)}let p=new he;for(let[v,y,_]of[["position",t,3],["normal",e,3],["color",i,4]])p.setAttribute(v,new qt(y,_));return p}function $p({paper:n,sun:t,tex:e}){let i={uBg:{value:n.clone()},uFly:{value:0},uUp:{value:0},uTh:{value:0},uC:{value:new mt},uTex:{value:e}},s="float fog(float r){ return smoothstep(110.0 + uUp * 3.0, 1050.0 + uUp * 4.0, r); }",r="attribute vec4 color; varying vec3 c; varying float r; uniform vec2 uC; uniform float uFly, uUp, uTh; uniform vec3 uBg;",o=w2(),a=`vec3(${t.toArray().map(_=>_.toFixed(4)).join()})`,l=new Me(o,new Se({toneMapped:!1,uniforms:i,vertexShader:`${r} varying vec4 lf; void main(){ vec4 p = modelMatrix * vec4(position, 1.0); vec3 n = normalize(mat3(modelMatrix) * normal); c = color.rgb * (0.6 + 0.55 * max(0.0, dot(n, ${a})) + 0.1 * n.y); lf = vec4(p.xyz, 0.0); if (color.a < 0.5) { c = color.rgb * (0.5 + 0.62 * max(0.0, dot(n, ${a})) + 0.3 * n.y); lf.w = 1.0 + dot(n, normalize(cameraPosition - p.xyz)); } r = length(p.xz - uC); gl_Position = projectionMatrix * viewMatrix * p; }`,fragmentShader:`varying vec3 c; varying float r; varying vec4 lf; uniform vec3 uBg; uniform float uFly, uUp, uTh; uniform sampler2D uTex; ${s} void main(){ vec3 c0 = c;
      if (lf.w > 0.0) { vec2 q = vec2(lf.x + lf.y * 0.6, lf.z - lf.y * 0.8); float n = texture2D(uTex, q / 9.0).b * 0.6 + texture2D(uTex, q / 3.1).r * 0.4; if (lf.w - 1.0 < (n - 0.28) * 0.9 * (1.0 - smoothstep(120.0, 420.0, r))) discard; c0 *= 0.62 + 0.76 * n; }
      gl_FragColor = vec4(mix(uBg, mix(c0, uBg + dot(c0, vec3(0.04)), uTh), (1.0 - fog(r)) * uFly), 1.0); }`})),h=new Me(o,new Se({toneMapped:!1,uniforms:i,transparent:!0,depthWrite:!1,blending:lo,blendEquation:Ic,blendSrc:Ra,blendDst:Ra,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,side:Ye,vertexShader:`${r} void main(){ vec4 p = modelMatrix * vec4(position, 1.0); p.xz -= ${a}.xz / ${a}.y * p.y; p.y = 0.015; r = length(p.xz - uC); c = vec3(0.0); gl_Position = projectionMatrix * viewMatrix * p; }`,fragmentShader:`varying float r; uniform vec3 uBg; uniform float uFly, uUp, uTh; ${s} void main(){ gl_FragColor = vec4(mix(vec3(1.0), ${hs("#86897a")}, (1.0 - fog(r)) * uFly * (1.0 - uTh)), 1.0); }`})),g=new Me(new os(1500,24,10,0,6.2832,0,1.62),new Se({toneMapped:!1,uniforms:i,side:je,depthWrite:!1,vertexShader:"varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * viewMatrix * vec4(cameraPosition + position, 1.0); gl_Position = p; }",fragmentShader:`varying vec3 d; uniform vec3 uBg; uniform float uFly, uTh; uniform sampler2D uTex; void main(){ vec3 v = normalize(d); float h = max(v.y, 0.0);
      vec2 q = v.xz / (h + 0.16); float n = texture2D(uTex, q * 0.085).g * 0.62 + texture2D(uTex, q * 0.23 + 0.3).g * 0.26 + texture2D(uTex, q * 0.6).b * 0.12;
      vec3 s = mix(uBg, ${hs("#a9bccb")}, smoothstep(0.0, 0.55, h)); s = mix(s, ${hs("#f4f5f4")}, smoothstep(0.46, 0.74, n) * smoothstep(0.015, 0.22, h) * 0.85);
      gl_FragColor = vec4(mix(uBg, s, uFly * (1.0 - uTh)), 1.0); }`}));g.frustumCulled=!1,g.renderOrder=5;let u=new Cn;{let _=new Vn(.16,.42,3.2,10,5,!0).rotateZ(Math.PI/2).translate(1.7,0,0),b=[],S=new zt("#d9571f"),E=new zt("#f2f1ec"),M=_.attributes.position.count;for(let R=0;R<M;R++){let P=Math.floor((_.attributes.position.array[R*3]-.1)/3.2*4.99)%2?E:S;b.push(P.r,P.g,P.b)}_.setAttribute("color",new qt(b,3));let w=new Me(_,l.material.clone());w.material.uniforms=i,w.material.side=Ye,u.add(w),u.position.set(-19,6,19.5)}let d=new Me((()=>{let _=new Vn(.05,.07,6.2,8);return _.setAttribute("color",new qt(new Array(_.attributes.position.count*3).fill(.75),3)),_})(),l.material);d.position.set(-19,3.1,19.5);let c=1100,f=new Float32Array(c*4);{let _=q0(5);for(let b=0;b<f.length;b++)f[b]=_()}let x=new he;x.setAttribute("position",new qt(new Float32Array(c*3),3)),x.setAttribute("seed",new qt(f,4));let m=new ia(x,new Se({toneMapped:!1,transparent:!0,depthWrite:!1,uniforms:{uWash:{value:new Ae},uVel:{value:new mt},uTime:{value:0},uPx:{value:1},uTh:i.uTh},vertexShader:`attribute vec4 seed; uniform vec4 uWash; uniform vec2 uVel; uniform float uTime, uPx; varying float a;
      void main(){ float rate = 0.34 + 0.3 * seed.y; float l = fract(seed.x + uTime * rate); float o = 1.0 - pow(1.0 - l, 1.8);
        float rr = mix(6.0, 13.0 + 9.0 * seed.z, o); float an = seed.w * 6.2831853 + 0.3 * o; vec2 q = uWash.xy + vec2(cos(an), sin(an)) * rr - uVel * l / rate;
        float y = 0.12 + o * o * (0.3 + 3.4 * seed.y * seed.y) * (0.55 + 0.45 * uWash.z); float con = max(abs(q.x), abs(q.y));
        a = uWash.z * sin(3.14159 * min(1.0, l * 1.08)) * (0.3 + 0.35 * seed.z) * mix(0.35, 1.0, smoothstep(13.0, 18.0, con));
        vec4 p = viewMatrix * vec4(q.x, y, q.y, 1.0); gl_Position = projectionMatrix * p; gl_PointSize = min(220.0, mix(0.7, 3.4, o) * (0.6 + 0.8 * fract(seed.w * 7.0)) * uPx / max(1.0, -p.z)); if (a < 0.003) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`,fragmentShader:`varying float a; uniform float uTh; void main(){ vec2 q = gl_PointCoord * 2.0 - 1.0; float d = dot(q, q); if (d > 1.0) discard; gl_FragColor = vec4(mix(${hs("#dccfb2")}, vec3(0.05), uTh), a * (1.0 - d) * (1.0 - d)); }`}));m.frustumCulled=!1,m.renderOrder=7,l.frustumCulled=h.frustumCulled=!1,h.renderOrder=-1;let p=new Cn;p.add(g,l,h,u,d,m);let v=!0,y=c;return{root:p,dust:m,U:i,hide:[g,l,h,u,d,m],quality(_){y=Math.round(c*_),v=_>0,x.setDrawRange(0,y)},get dustOn(){return v},update({fly:_,f:b,th:S,bg:E,wash:M,px:w}){if(p.visible=_>.01,!p.visible)return;i.uFly.value=_,i.uUp.value=b.y,i.uTh.value=S,i.uBg.value.copy(E),i.uC.value.set(b.x,b.z);let R=m.material.uniforms;R.uWash.value.set(b.x,b.z,M.k*_,0),R.uVel.value.set(...M.v||[0,0]),R.uTime.value=M.t,R.uPx.value=w,m.visible=v&&M.k>.02;let P=M.wind||[-1.6,-.8];u.rotation.set(0,Math.atan2(P[1],-P[0]),0),u.children[0].rotation.z=-.95+Math.min(.8,Math.hypot(...P)*.3)}}}var Ws=O;function E2(){let n=document.createElement("canvas");n.width=1024,n.height=512;let t=n.getContext("2d"),e=Ph(7),i=256,s=t.createLinearGradient(0,0,0,i);for(let[a,l]of[[0,"#4a6484"],[.45,"#7d97b0"],[.8,"#b9c6cf"],[1,"#dde1e0"]])s.addColorStop(a,l);t.fillStyle=s,t.fillRect(0,0,1024,i);for(let a=0;a<34;a++){let l=e()*1024,h=i*(.12+.76*Math.sqrt(e())),g=(26+e()*90)*(.5+.7*(1-h/i)),u=g*.24;for(let d=0;d<26;d++){let c=l+(e()+e()-1)*g,f=h-e()*e()*u*1.7,x=u*(.35+e()*.6);for(let m of[-1024,0,1024]){let p=t.createRadialGradient(c+m,f,0,c+m,f,x);p.addColorStop(0,`rgba(250,250,247,${.16+.22*e()})`),p.addColorStop(1,"rgba(250,250,247,0)"),t.fillStyle=p,t.fillRect(c+m-x,f-x,2*x,2*x)}}}let r=t.createLinearGradient(0,i,0,512);r.addColorStop(0,"#8e8d84"),r.addColorStop(.3,"#6c6b63"),r.addColorStop(1,"#4b4a45"),t.fillStyle=r,t.fillRect(0,i,1024,256),t.fillStyle="#4c5347";for(let a=0;a<1024;a+=3){let l=4+5*Math.sin(a*.021)**2+e()*4;t.fillRect(a,i-l,3,l+1)}let o=new rs(n);return o.colorSpace=hn,o}var Vh=new zt("#f1f2f0"),T2=new zt("#0b0d0e");function Yp({canvas:n,texSize:t=4096,samples:e=4,low:i=!1}){qn.low=i;let s=new Sh({canvas:n,antialias:!1,powerPreference:"high-performance"});s.toneMapping=or,s.toneMappingExposure=1,s.debug.checkShaderErrors=!1,s.shadowMap.enabled=!0,s.shadowMap.autoUpdate=!1,s.shadowMap.type=as;let r=new ss;r.background=Vh.clone();let o=new vn(26,16/9,.3,160),a=new Fh(s,new Ve(4,4,{type:ln,samples:e,resolveDepthBuffer:!1}));a.addPass(new zh(r,o));let l=new To(r,o,4,4);l.output=To.OUTPUT.Default,l.blendIntensity=.9,l.updateGtaoMaterial({radius:.32,distanceExponent:1.5,thickness:.8,scale:1.1,samples:16,distanceFallOff:1,screenSpaceRadius:!1}),l.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:5,rings:2,samples:16});class h extends In{constructor(et){super(),this.needsSwap=!1,this.fn=et}render(){this.fn()}}let g=[],u=new h(()=>{g.length=0;let k=et=>{et.visible&&(et.visible=!1,g.push(et))};k(_),k(b),k(c.blur),k(c.leaders.o);for(let et of M.hide)k(et);for(let et of c.meshes)(et.userData.cls==="glass"||et.material.userData.u&&et.material.userData.u.uDis.value>.25)&&k(et)}),d=new h(()=>{for(let k of g)k.visible=!0});a.addPass(u),a.addPass(l),a.addPass(d),a.addPass(new kh);let c=null,f=new Ws(-.42,.8,.5).normalize(),x=()=>{let k=new ss;k.background=new zt("#cfd3d4");let et=(pt,U,Y,rt)=>{let ct=new Me(new Wn(pt,U),new Qn({color:new zt(1,1,1).multiplyScalar(rt),side:Ye}));ct.position.copy(Y),ct.lookAt(0,0,0),k.add(ct)};et(16,12,new Ws(-3,14,5),2.8),et(3,16,new Ws(-14,4,7),3.4),et(3,14,new Ws(12,5,-8),2.6),et(20,2,new Ws(0,3,16),1.6);let ot=new Me(new Yr(50,32),new Qn({color:"#a3a5a3"}));ot.rotation.x=-Math.PI/2,ot.position.y=-3,k.add(ot);let xt=new go(s);r.environment=xt.fromScene(k,.02).texture,r.environmentIntensity=.62;let Ct=new Me(new os(60,48,24),new Qn({map:E2(),side:je,toneMapped:!1})),jt=new ss;jt.add(Ct);let Q=new Me(new Yr(3.4,24),new Qn({color:new zt(9,8.6,8),toneMapped:!1}));Q.position.copy(f).multiplyScalar(50),Q.lookAt(0,0,0),jt.add(Q);let dt=xt.fromScene(jt,0,.1,100,{size:i?128:512}).texture;c?c.mats.sky(dt):Ja.tex=dt,xt.dispose()};x(),n.addEventListener("webglcontextrestored",x);let m=new ro("#fffaf4",3);m.castShadow=!0,m.shadow.mapSize.set(4096,4096),m.shadow.radius=2.4,m.shadow.bias=-4e-4,m.shadow.normalBias=.012,m.shadow.intensity=.62,r.add(m,m.target);let p=new ro("#eef4ff",.8);p.position.set(9,6,-10),r.add(p);let v=new wa("#f7fafc","#b9b8b0",.3);r.add(v);let y=new Se({toneMapped:!1,uniforms:{uBg:{value:Vh.clone()},uInk:{value:new zt("#b9beba")},uA:{value:1},uOff:{value:new mt},uC:{value:new mt},uFly:{value:0},uUp:{value:0},uTex:{value:Xp()},uWash:{value:new Ae},uDisc:{value:new Ae},uTime:{value:0},uTh:{value:0}},vertexShader:"varying vec3 w; void main(){ vec4 p = modelMatrix * vec4(position,1.0); w = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`uniform vec3 uBg, uInk; uniform float uA, uFly, uUp; uniform vec2 uOff, uC; varying vec3 w;
      float bx(vec2 p, vec2 c, vec2 h){ vec2 d = abs(p - c) - h; return max(d.x, d.y); }
      ${qp}
      float ln(float x, float k){ float d = abs(fract(x / k + 0.5) - 0.5) * k; float f = fwidth(x); return 1.0 - smoothstep(0.0, 1.0, (d - 0.006) / max(f * 1.2, 1e-4)); }
      void main(){ vec2 q = w.xz + uOff; float fw = max(fwidth(q.x), fwidth(q.y)); vec3 col = uBg;
        if (uFly < 1.0) { // the studio: a faint measuring grid
          float g = max(max(ln(q.x, 1.0), ln(q.y, 1.0)) * 0.18, max(ln(q.x, 5.0), ln(q.y, 5.0)) * 0.4);
          col = mix(uBg, uInk, g * uA * (1.0 - smoothstep(7.0, 17.0, length(w.xz - uC)))); }
        if (uFly > 0.0) { // the airfield, out to the horizon
          float r = length(w.xz - uC); vec3 g = land(w.xz, fw); g = mix(g, uBg + dot(g, vec3(0.035)), uTh);
          col = mix(col, mix(g, uBg, smoothstep(110.0 + uUp * 3.0, 1050.0 + uUp * 4.0, r)), uFly); }
        gl_FragColor = vec4(col, 1.0); }`}),_=new Me(new Wn(400,400),y);_.rotation.x=-Math.PI/2,r.add(_);let b=new Me(new Wn(60,60),new ya({color:"#2b2f31",opacity:.5,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8})),S={value:new O(1,0,0)};b.material.onBeforeCompile=k=>{k.uniforms.uSoft=S,k.fragmentShader=`uniform vec3 uSoft;
`+k.fragmentShader.replace("void main() {",`
      #if defined( USE_SHADOWMAP ) && defined( SHADOWMAP_TYPE_PCF ) && NUM_DIR_LIGHT_SHADOWS > 0
      float softMask() {
        vec3 c = vDirectionalShadowCoord[0].xyz / vDirectionalShadowCoord[0].w; c.z += directionalLightShadows[0].shadowBias;
        if (c.x < 0.0 || c.x > 1.0 || c.y < 0.0 || c.y > 1.0 || c.z > 1.0) return 1.0;
        float phi = interleavedGradientNoise(gl_FragCoord.xy) * PI2; float w = uSoft.z * uSoft.x; float any = 0.0, high = 0.0;
        for (int i = 0; i < 6; i++) { vec2 q = c.xy + vogelDiskSample(i, 6, phi) * w; any += 1.0 - texture(directionalShadowMap[0], vec3(q, c.z)); }
        if (any < 0.01) return 1.0; if (any > 5.99) return 1.0 - directionalLightShadows[0].shadowIntensity; // all lit, or all dark: most of the floor
        for (int i = 0; i < 3; i++) high += 1.0 - texture(directionalShadowMap[0], vec3(c.xy + vogelDiskSample(i, 3, phi) * w * 0.8, c.z - 1.1 * uSoft.y)); high *= 2.0;
        float r = w * mix(0.12, 1.0, clamp(high / any, 0.0, 1.0)); float s = 0.0;
        for (int i = 0; i < 9; i++) s += texture(directionalShadowMap[0], vec3(c.xy + vogelDiskSample(i, 9, phi) * r, c.z));
        return mix(1.0, s / 9.0, directionalLightShadows[0].shadowIntensity);
      }
      #else
      float softMask() { return getShadowMask(); }
      #endif
      void main() {`).replace("getShadowMask() );","(uSoft.z > 0.0 ? softMask() : getShadowMask()) );").replace("( 1.0 - getShadowMask() )","( 1.0 - (uSoft.z > 0.0 ? softMask() : getShadowMask()) )")},b.rotation.x=-Math.PI/2,b.receiveShadow=!0,r.add(b);let E=new er(new aa(new Ke(3,3,3)),new tr({color:"#1b1e1f",depthTest:!1,transparent:!0,toneMapped:!1}));E.visible=!1,E.renderOrder=20,r.add(E);let M=$p({paper:Vh,sun:f,tex:y.uniforms.uTex.value});r.add(M.root),c=Lp({texSize:t}),r.add(c.root);let w={w:1600,h:900},R=(k,et,ot)=>{w.w=k,w.h=et,s.setPixelRatio(ot),s.setSize(k,et,!1),a.setPixelRatio(ot),a.setSize(k,et),o.aspect=k/et,o.updateProjectionMatrix()},P=new zt,C=0,D=1,N=new Ta("#eef2f4",0);r.add(N);let B=new Ws,X=new un,W=new dn,st=new un().setFromAxisAngle(new Ws(0,1,0),Math.PI/2),V=(k,et)=>{c.pose(k);let ot=k.flight||{x:0,y:0,z:0},xt=et.follow??1,Ct=et.az*Math.PI/180,jt=et.el*Math.PI/180,Q=k.fly||0,dt=(Q?ot.yaw:0)*Math.PI/180,pt=et.t[0]-4.96,U=et.t[2];if(B.set(pt*Math.cos(dt)+U*Math.sin(dt)+ot.x*xt,et.t[1]+ot.y*xt,-pt*Math.sin(dt)+U*Math.cos(dt)+ot.z*xt),o.fov=et.fov??26,o.near=Q?.8:.3,o.far=Q?2600:160,o.position.set(B.x-Math.cos(Ct)*Math.cos(jt)*et.d,B.y+Math.sin(jt)*et.d,B.z+Math.sin(Ct)*Math.cos(jt)*et.d),et.floorClamp!==!1&&o.position.y<.12&&(o.position.y=.12),o.lookAt(B),et.eye){let L=et.eye;o.fov=L.fov,o.near=.1,c.root.updateMatrixWorld(!0),o.position.set(...L.p).applyMatrix4(c.root.matrixWorld),o.quaternion.setFromRotationMatrix(c.root.matrixWorld).multiply(st).multiply(X.setFromEuler(W.set(L.el*Math.PI/180,-L.az*Math.PI/180,0,"YXZ")))}o.setViewOffset(w.w,w.h,-(et.sx??0)*w.w,-(et.sy??0)*w.h,w.w,w.h),o.updateMatrixWorld();let Y=k.thermal||0;if(E.visible=!!k.box,k.box&&(E.position.set(...k.box.at),E.material.opacity=k.box.in?1:.45,E.material.color.set(Y>.5?"#f1f2f0":"#1b1e1f")),bt!==!!et.eye){bt=!!et.eye;for(let L of c.meshes)L.userData.cls==="glass"&&L.layers.set(bt?1:0)}P.copy(Vh).lerp(T2,Y),r.background.copy(P),y.uniforms.uBg.value.copy(P),y.uniforms.uInk.value.set("#b9beba").lerp(new zt("#22282a"),Y),b.material.opacity=(.5+.12*Q)*(1-Y)*(1-.6*(k.xray||0));let rt=8.5+5*(k.explode||0),ct=m.shadow.camera;ct.right!==rt&&(Object.assign(ct,{left:-rt,right:rt,top:rt,bottom:-rt,near:1,far:60}),ct.updateProjectionMatrix());let vt=Q?60+ot.y*1.4:60;if((Math.abs(ct.far-vt)>4||!Q&&ct.far!==60)&&(ct.far=vt,ct.updateProjectionMatrix()),y.uniforms.uFly.value=Q,y.uniforms.uUp.value=Q?ot.y:0,_.scale.setScalar(Q?13:1),y.uniforms.uC.value.set(Q?ot.x:0,Q?ot.z:0),_.position.set(Q?ot.x:0,0,Q?ot.z:0),b.position.set(Q?ot.x-ot.y*f.x/f.y:0,0,Q?ot.z-ot.y*f.z/f.y:0),!Q){let L=Math.min(ot.y,6)*.5+1;b.position.set(ot.x+1-L*f.x/f.y,0,ot.z-L*f.z/f.y)}b.scale.setScalar(Q?1:rt*1.5/30/Math.min(1,f.y*1.2)),m.shadow.radius=Q?1:2.4,S.value.set(1/(2*rt),1/(ct.far-ct.near),$&&Q<.5?.34:0);let Pt=k.wash||{k:0,t:0},F=y.uniforms,Kt=k.m.disc,Gt=ot.y+3.8;F.uTh.value=Y,F.uWash.value.set(ot.x,ot.z,Pt.k*Q,0),F.uTime.value=Pt.t,F.uDisc.value.set(ot.x-Gt*f.x/f.y,ot.z-Gt*f.z/f.y,(Kt?Kt.a:0)+dt,Kt?Q*(1-Y)*Math.min(1,k.m.nr/30+.6):0),M.update({fly:Q,f:ot,th:Y,bg:P,wash:Pt,px:w.h*s.getPixelRatio()/(2*Math.tan(o.fov*Math.PI/360))}),m.target.position.set(ot.x+1,Q?ot.y+1:Math.min(ot.y,6)*.5+1,ot.z),m.position.copy(m.target.position).addScaledVector(f,28),m.target.updateMatrixWorld(),l.blendIntensity=.9*(1-Math.min(1,(k.explode||0)*8)),l.enabled=j&&(k.explode||0)<.125&&Y<.5&&(k.xray||0)<.02&&!k.solo,s.shadowMap.needsUpdate=C++%D===0,a.render()},$=!0,j=!0,at=!1,bt=!1,ft=new Ws;return{warmLite:()=>S0(s,o,[{materials:[...new Set(c.meshes.map(k=>c.mats.lite(k.userData.full??k.userData.solid)))],target:a.renderTarget1,lights:r}]),renderer:s,scene:r,camera:o,composer:a,craft:c,sun:m,floor:_,shade:b,gtao:l,size:w,resize:R,frame:V,project:k=>(ft.copy(k).project(o),ft.z>1?null:[(ft.x*.5+.5)*w.w,(-ft.y*.5+.5)*w.h]),setQuality:({samples:k,ao:et,shadow:ot,every:xt,lite:Ct,detail:jt,shadeDetail:Q,dust:dt})=>{if(ot!==void 0&&($=ot>=2048),dt!==void 0&&M.quality(dt),Q!==void 0&&c.setShadowDetail(Q),xt!==void 0&&(D=xt),Ct!==void 0&&Ct!==at&&(at=Ct,c.setLite(Ct,!Ct),N.intensity=Ct?.95:0,s.setOpaqueSort(Ct?(pt,U)=>pt.groupOrder-U.groupOrder||pt.renderOrder-U.renderOrder||pt.z-U.z:null)),jt!==void 0&&c.setDetail(jt),k!==void 0)for(let pt of[a.renderTarget1,a.renderTarget2])pt.samples!==k&&(pt.samples=k,pt.dispose());et!==void 0&&(j=et),ot!==void 0&&m.shadow.mapSize.x!==ot&&(m.shadow.mapSize.set(ot,ot),m.shadow.map?.dispose(),m.shadow.map=null,C=0)},floorMat:y,ground:M}}var us=n=>Math.round(n).toLocaleString("en-US"),Co={hero:{t:[5.1,2.35,0],az:37,el:3,d:15.5,fov:34,label:"Front 3/4"},side:{t:[6.3,2.3,0],az:90,el:3,d:24,fov:30,label:"Side"},front:{t:[4.5,2.4,0],az:2,el:4,d:17,fov:34,label:"Front"},top:{t:[6,2,0],az:89,el:78,d:30,fov:34,label:"Top"},rear:{t:[6.5,2.3,0],az:146,el:10,d:20,fov:34,label:"Rear"}},Zp={...Co.hero,az:22},ds={head:{name:"Rotor head and radar",scale:20,work:["mast"],cam:{t:[4.96,4.22,0],az:52,el:22,d:8.1,fov:34,push:.1},notes:[["radar",[4.84,4.65,.35],"Longbow radar",()=>"fixed mast, 0 rpm"],["hubTop",[4.96,3.7,.1],"Rotor hub",n=>`${us(n.rotor)} rpm`],["swashFixed",[5.1,3.16,.36],"Swashplate",n=>`collective ${us(n.coll)}%`]]},engines:{name:"Engines",row:150,scale:1e3,work:["engine2","input"],cam:{t:[6.1,2.25,1],az:80,el:13,d:7.4,fov:34,push:.1},notes:[["ngbP",[5.05,2.45,1.1],"Nose gearbox",n=>`${us(n.engine)} in, ${us(n.input)} rpm out`],["engA",[5.75,2.45,1.1],"Compressor",n=>`core ${us(n.core)} rpm approx.`],["engC",[6.6,2.4,1.1],"Power turbine",n=>`${us(n.perEngine)} hp approx.`],["exhP",[7.3,2.55,1.1],"Exhaust ducts",()=>"cool the outflow"]]},drive:{name:"Drivetrain",row:170,scale:200,work:["input","gears","mast","tailshaft","finshaft","engine2"],cam:{t:[9.75,2,0],az:108,el:24,d:16.8,fov:34,push:.06},notes:[["mgb",[4.96,2.75,.35],"Main transmission",()=>`divides by ${ge.mainTransmission.toFixed(2)}`],["tshaft1",[9.4,1.66,0],"Tail drive shaft",n=>`${us(n.tailShaft)} rpm approx.`],["igb",[13,1.3,0],"Intermediate gearbox",()=>"turns the drive up the fin"],["ngbP",[5.05,2.4,1.1],"Nose gearbox",n=>`${us(n.input)} rpm out`]]},cockpit:{name:"Cockpit",row:150,scale:20,work:[],cam:{t:[2.6,2.1,.1],az:66,el:24,d:6.9,fov:34,push:.12},notes:[["seat_front",[2,1.95,0],"Gunner, front seat",()=>"armoured"],["seat_rear",[3.3,2.5,0],"Pilot, rear seat",()=>"sits higher"],["screenWall",[2.66,2.3,.1],"Blast screen",()=>"between the crew"]]},nose:{name:"Nose sensors",scale:20,work:[],cam:{t:[.55,1.78,.05],az:25,el:-1,d:5.9,fov:34,push:.1},notes:[["turret",[.1,1.65,.22],"Day and night sights",()=>"turn together"],["pnvs",[.3,2.1,0],"Pilot's night sensor",()=>"follows the helmet"],["gun",[1.5,.74,0],"Gun, outside shape only",()=>"follows the sights"]]},tail:{name:"Tail rotor",scale:20,work:["finshaft","tailshaft"],cam:{t:[13.9,2.5,.35],az:128,el:4,d:7.4,fov:34,push:.14},notes:[["tailMast",[14.03,3,.5],"Tail rotor",n=>`${us(n.tail)} rpm`],["tgb",[13.95,2.9,.05],"Tail gearbox",()=>"angled drive"],["finShaft",[13.45,2,0],"Fin shaft",()=>"from the gearbox below"]]},airframe:{name:"Airframe",row:210,scale:20,work:[],cam:{t:[6.8,1.9,0],az:66,el:20,d:17.5,fov:34,push:.03,fit:!0},notes:[["rackP",[2.6,1.5,1],"Electronics bay",()=>"avionics racks"],["fuelF",[4.2,1.6,.4],"Forward fuel cell",()=>"in the belly"],["framesBoom",[10.5,1.2,.25],"Tail boom",()=>"frames and stringers"],["wingTop",[5.2,1.8,1.8],"Stub wing",()=>"ribs inside"]]}},Jp=[[2.2,"sys","nose"],[7,"sys","head"],[11.8,"sys","engines"],[16.6,"sys","drive"],[21.6,"sys","tail"],[26.4,"sys","cockpit"],[31,"sys","airframe"],[35.8,"sys","airframe"],[37.6,"xray"],[42.2,"xray"],[43.4,"thermal"],[48.2,"thermal"],[49.6,"explode",1],[55.2,"explode",0],[57.6,"start"],[71,"s",1],[76,"fly"],[79.2,"power"],[89.8,"climb",1],[97.4,"climb",0],[103,"climb",-1],[112.6,"climb",0],[114,"fly"]],Kp=119;var jp="apache.flown",A2=["Start","Lift","Hover","Land"],Qp=`<div class="guide" id="guide" hidden><ol>${A2.map(n=>`<li>${n}</li>`).join("")}</ol><p id="g-txt" role="status"></p><button id="g-skip">Skip</button></div>`,R2={start:{keys:"Press E or Start engines",touch:"Tap Start engines",stick:"Press Start engines",pad:"Press A to start the engines"},lift:{keys:"Hold W to lift off",touch:"Pull the collective lever up",stick:"Push the throttle forward slowly",pad:"Push the left stick up to lift off"},hover:{keys:"Let go: it holds the hover. Try the arrow keys",touch:"Let go: it holds the hover. Try the cyclic stick",stick:"Hold the throttle still. Try small stick movements",pad:"Let go: it holds the hover. Try the right stick"},land:{keys:"Hold S to come down",touch:"Pull the collective lever down",stick:"Pull the throttle back slowly",pad:"Pull the left stick down to come down"}},C2=(n,t,e,i)=>n.ground?e>=3?4:t.power&&n.om>K.om0*.97?1:0:n.agl<2&&e<2?1:i>6?3:Math.max(2,Math.min(e,3));function tm({$:n,touring:t}){let e=!1;try{e=!!localStorage.getItem(jp)}catch{}let i=!1,s=-1,r=0,o=0,a=()=>{i=!1,e=!0,n("#guide").hidden=!0,delete document.body.dataset.step;try{localStorage.setItem(jp,"1")}catch{}};return n("#g-skip").addEventListener("click",h=>{a(),h.detail&&h.target.blur()}),{get on(){return i},get at(){return s},again(){e=!1,i=!1},step(h,g,u,{hide:d,kind:c}){let f=n("#guide");if(t()||e){i&&(i=!1,f.hidden=!0,delete document.body.dataset.step);return}if(i||(i=!0,s=-1,r=0,o=0),s>=4){if(o+=u,o>7){a();return}}else{let m=!h.ground&&Math.hypot(h.vn,h.ve)<3*gr*2&&Math.abs(h.vh)<.5;r=s===2?r+(m?u:0):0;let p=C2(h,g,s,r);p!==s&&(s=p,document.body.dataset.step=["power","lever","cyc","lever",""][p],[...f.querySelectorAll("li")].forEach((v,y)=>{v.className=y<p?"ok":y===p?"now":""}),n("#g-skip").textContent=p===4?"Close":"Skip")}let x=s>=4?g.power?`That was a whole flight. ${c==="keys"?"E stops":"Stop engines stops"} the rotor`:"That was a whole flight":s===0&&g.power?`The rotor comes up to speed: ${Math.round(h.om/K.om0*100)}%`:s===1&&h.ground&&h.coll>4&&c!=="stick"?`Keep going until it lifts off, near 60%: now ${Math.round(h.coll)}%`:R2[["start","lift","hover","land"][s]][c];f.hidden=!!d,d&&(delete document.body.dataset.step,s<4&&(s=-1)),n("#g-txt").textContent!==x&&(n("#g-txt").textContent=x)},leave(){i=!1,n("#guide").hidden=!0,delete document.body.dataset.step}}}var $0=(n,t=-1,e=1)=>Math.min(e,Math.max(t,n)),Sn={lat:{name:"Cyclic left, right",kind:"mid",dz:.03,curve:.4},lon:{name:"Cyclic forward, back",kind:"mid",dz:.03,curve:.4,neg:!0},coll:{name:"Collective",kind:"end",dz:.02,curve:.3},ped:{name:"Pedals",kind:"mid",dz:.05,curve:.2,calm:!0},brkL:{name:"Left wheel brake",kind:"end",dz:.06,curve:0},brkR:{name:"Right wheel brake",kind:"end",dz:.06,curve:0}},al={power:"Engines on or off",assist:"Assist, Damped or Raw",trim:"Trim the stick",reset:"Back to the pad",cam:"Chase or study camera",look:"Look around (hat)"},em={dz:.01,a:{lat:0,lon:1},b:{assist:3,reset:4,cam:2,trim:6},hat:9,trigger:[0,5]},Y0={a:{ped:2,brkR:0,brkL:1},b:{}},P2={"044f:0402":em,"044f:0403":{...em,b:{}},"044f:0404":{a:{coll:2},b:{power:14}},"044f:b679":Y0,"044f:b68f":Y0,"044f:b10a":{a:{lat:0,lon:1},alt:{ped:5,coll:6},b:{power:4,assist:2,cam:3,reset:5},hat:9,trigger:[0]},"044f:b687":{a:{coll:2},alt:{ped:5},b:{}}},I2=n=>/rudder|pedal/i.test(n.id)?Y0:/throttle|quadrant/i.test(n.id)?{a:{coll:2},b:{}}:{a:{lat:0,lon:1},alt:{ped:5,coll:6},b:{},hat:9,trigger:[0]},L2=n=>{let t=/vendor:\s*([0-9a-f]{4}).*?product:\s*([0-9a-f]{4})/i.exec(n)||/^([0-9a-f]{1,4})-([0-9a-f]{1,4})-/i.exec(n);return t?`${t[1].padStart(4,"0")}:${t[2].padStart(4,"0")}`.toLowerCase():n},D2=n=>n.replace(/\s*\((standard gamepad )?(vendor|xinput).*/i,"").replace(/^[0-9a-f]{1,4}-[0-9a-f]{1,4}-/i,"")||"Controller",N2=[[0,1],[1,1],[1,0],[1,-1],[0,-1],[-1,-1],[-1,0],[-1,1]],nm=n=>{let t=(n+1)*3.5;return n&&Math.abs(n)<1.02&&Math.abs(t-Math.round(t))<.06?N2[Math.round(t)]:null},Z0="apache-controls",Gh=()=>({v:1,bind:{},btn:{},tune:{},cal:{}}),U2=()=>{try{let n=JSON.parse(localStorage.getItem(Z0));return n&&n.v===1?{...Gh(),...n}:Gh()}catch{return Gh()}};function im(){let n=U2(),t=new Map,e={},i={},s=null,r=null,o={},a=()=>{try{localStorage.setItem(Z0,JSON.stringify(n))}catch{}},l=f=>({inv:!1,dz:(f==="lat"||f==="lon"?t.get(g.source(f)?.d)?.map.dz:0)||Sn[f].dz,curve:Sn[f].curve,...n.tune[f]}),h=()=>({lat:0,lon:0,ped:0,coll:null,brk:null,look:null,btn:{},moved:!1}),g={out:h(),devs:t,news:null,rev:0,get waiting(){return s},get calibrating(){return r},get any(){return t.size>0},tune:l,uses:f=>[n.bind,n.btn].some(x=>Object.values(x).some(m=>m&&m.d===f)),source(f){let x=n.bind[f];if(x!==void 0)return x&&t.has(x.d)?x:null;for(let m of["a","alt"])for(let[p,v]of t)if(!v.std&&v.map[m]?.[f]!==void 0&&v.map[m][f]<v.raw.length&&!u(p,v.map[m][f]))return{d:p,a:v.map[m][f]};return null},button(f){let x=n.btn[f];if(x!==void 0)return x&&t.has(x.d)?x:null;for(let[m,p]of t){if(p.std)continue;let v=f==="look"?p.map.hat:p.map.b[f];if(v!==void 0&&v<(f==="look"?p.raw:p.down).length&&!Object.values(n.btn).some(y=>y&&y.d===m&&y.i===v&&f==="look"==!!y.hat))return{d:m,i:v,hat:f==="look"}}return null},val:f=>e[f],set(f,x){n.tune[f]={...n.tune[f],...x},a(),g.rev++},defaults(){n=Gh(),s=r=null;for(let f in e)delete e[f];try{localStorage.removeItem(Z0)}catch{}g.rev++},listen(f,x){r=null,s={k:f,done:x,t:0,base:new Map}},stop(){s=r=null,g.rev++},calibrate(f){let x=g.source(f);return s=null,r=x?{k:f,...x,lo:9,hi:-9}:null,!!x},calibrated(){let f=r;if(r=null,!f||f.hi-f.lo<.5)return!1;let x=e[f.k]?.raw??0;return Sn[f.k].kind==="mid"&&(x-f.lo<.15*(f.hi-f.lo)||f.hi-x<.15*(f.hi-f.lo))?!1:(n.cal[`${f.d}/${f.a}`]=[f.lo,x,f.hi],delete e[f.k],a(),g.rev++,!0)},poll(f){let x=[];try{x=[...navigator.getGamepads?.()||[]]}catch{}let m=new Set;for(let v of x){if(!v||v.connected===!1||!v.axes?.length)continue;let y=v.id||"Gamepad",_=L2(y),b=_;for(let w=2;m.has(b);w++)b=`${_}#${w}`;m.add(b);let S=t.get(b);S||(S={d:b,name:D2(y),std:v.mapping==="standard",map:P2[_]||I2({id:y}),raw:[],live:[],down:[],awake:!1,age:0},t.set(b,S),g.news={t:`${S.name} connected`,age:0},g.rev++),S.pad=v,S.age+=f,S.raw=[...v.axes];let E=!S.awake&&S.raw.some(w=>w!==0);E&&(S.awake=!0,g.rev++),S.raw.forEach((w,R)=>{w!==0&&(S.live[R]=!0)});let M=[...v.buttons].map(w=>!!w.pressed);S.hit=E||S.age<.3?[]:M.map((w,R)=>w&&!S.down[R]),S.down=M}for(let[v,y]of t)m.has(v)||(t.delete(v),g.news={t:`${y.name} disconnected`,age:0,lever:y.map.a.coll!==void 0&&!y.std},g.rev++);g.news&&(g.news.age+=f)>5&&(g.news=null);let p=h();return t.size&&d(p,f),g.out=p,p}},u=(f,x)=>Object.values(n.bind).some(m=>m&&m.d===f&&m.a===x);function d(f,x){for(let p in Sn){let v=g.source(p);if(!v){delete e[p];continue}let y=t.get(v.d),_=e[p];if((!_||_.id!==`${v.d}/${v.a}`)&&(_=e[p]={id:`${v.d}/${v.a}`,t:0,q:[],v:null,armed:!1,out:0}),!y.live[v.a]){_.out=0,_.ok=!1;continue}let b=y.raw[v.a];if(_.t+=x,Sn[p].calm){for(_.q.push([_.t,b]);_.q.length>1&&_.q[0][0]<_.t-.12;)_.q.shift();let C=_.q.map(D=>D[1]).sort((D,N)=>D-N)[_.q.length>>1];_.lag=_.lag===void 0?C:_.lag+(C-_.lag)*(1-Math.exp(-x/.06)),b=_.lag}_.raw=b;let[S,E,M]=n.cal[_.id]||[-1,0,1],w=l(p),R=w.curve,P=C=>(1-R)*C+R*C*C*C;if(Sn[p].kind==="mid"){let C=$0(b>=E?(b-E)/(M-E):(b-E)/(E-S));Sn[p].neg&&(C=-C),w.inv&&(C=-C),_.from??=C,(Math.abs(C)<.15||Math.abs(C-_.from)>.25)&&(_.armed=!0),_.out=_.armed?P(Math.abs(C)<=w.dz?0:(C-Math.sign(C)*w.dz)/(1-w.dz)):0}else{let C=$0((M-b)/(M-S),0,1);w.inv&&(C=1-C),C=$0((C-w.dz)/(1-2*w.dz),0,1),_.armed=!0,_.out=p==="coll"?.5+.5*P(2*C-1):P(C)}_.ok=!0}if(s||r)for(let p in i)delete i[p];else{for(let p of["lat","lon","ped"])e[p]?.ok&&(f[p]=e[p].out);if(e.coll?.ok&&(f.coll=e.coll.out*100),e.brkL?.ok||e.brkR?.ok){let p=e.brkL?.ok?e.brkL.out:null,v=e.brkR?.ok?e.brkR.out:null;f.brk=[p??v,v??p]}f.centre=!!e.ped?.ok&&!e.ped.armed;for(let p in al){let v=g.button(p),y=v&&t.get(v.d);if(p==="look"){f.look=y&&y.awake?nm(y.raw[v.i]):null;continue}!y||!y.down[v.i]?delete i[p]:y.hit[v.i]?i[p]=1e-6:i[p]&&(i[p]+=x),i[p]&&(f.btn[p]=i[p])}}for(let p in e)e[p].ok&&Math.abs(e[p].out-(o[p]??(o[p]=e[p].out)))>(Sn[p].calm?.06:.012)&&(o[p]=e[p].out,f.moved=!0);if((f.look||Object.keys(f.btn).length)&&(f.moved=!0),r&&t.has(r.d)){let p=e[r.k]?.raw??t.get(r.d).raw[r.a];r.lo=Math.min(r.lo,p),r.hi=Math.max(r.hi,p)}s&&c(x)}function c(f){let x=s;if(x.t+=f,x.t>15){s=null,g.rev++,x.done("Nothing moved. Nothing was changed.");return}let m=(p,v)=>{for(let y in n[p])n[p][y]&&n[p][y].d===v.d&&n[p][y].a===v.a&&n[p][y].i===v.i&&!!n[p][y].hat==!!v.hat&&delete n[p][y];n[p][x.k]=v,s=null,delete e[x.k],a(),g.rev++,x.done("")};for(let[p,v]of t){let y=x.base.get(p)||x.base.set(p,[]).get(p);if(v.raw.forEach((b,S)=>{y[S]===void 0&&v.live[S]&&(y[S]=b)}),Sn[x.k]){let b=v.raw.findIndex((S,E)=>Math.abs(S)<1.02&&Math.abs(y[E])<1.02&&Math.abs(S-y[E])>.5);if(b>=0){m("bind",{d:p,a:b});return}continue}if(x.k==="look"){let b=v.raw.findIndex((S,E)=>nm(S)&&Math.abs(y[E])>1.02);if(b>=0){m("btn",{d:p,i:b,hat:!0});return}continue}let _=v.hit.findIndex(Boolean);if(!(_<0)){if(!v.std&&(v.map.trigger||[]).includes(_)){x.t=0,x.done("The trigger stays free. Press another button.");return}m("btn",{d:p,i:_});return}}}return g}var fn=(n,t=-1,e=1)=>Math.min(e,Math.max(t,n)),Si=n=>Math.round(n).toLocaleString("en-US"),sm={cyc:1,ped:1},F2={assist:[1,1],damp:[.8,.45],raw:[.65,.35]},O2={assist:[1,1],damp:[.9,.6],raw:[.8,.5]},rm=10,Wh={t:[7.2,2.6,0],az:160,el:13,d:29,fov:36,label:"Chase"},J0={...Wh,eye:[3.3,2.62,0],label:"Pilot"},om=`<div class="fdata"><dl>
  <div><dt>Rotor</dt><dd id="f-nr"></dd></div><div><dt>Torque</dt><dd id="f-tq"></dd><i class="meter"><i id="f-mtq"></i></i></div><div class="pw"><dt>Power</dt><dd id="f-pw"></dd></div>
  <div class="cv"><dt>Collective</dt><dd id="f-coll"></dd></div><div class="ihud"><dt>Height</dt><dd id="f-alt"></dd></div><div><dt>Climb</dt><dd id="f-vs"></dd></div>
  <div class="ihud"><dt>Airspeed</dt><dd id="f-air"></dd></div><div class="ihud"><dt>Heading</dt><dd id="f-hdg"></dd></div><div class="way"><dt>Pad</dt><dd><svg viewBox="-10 -10 20 20" aria-hidden="true"><path id="f-way" d="M0-8L6 7L0 3L-6 7Z"/></svg><span id="f-pad"></span></dd></div>
  <div class="drift"><dt>Drift</dt><dd id="f-drift"></dd><svg viewBox="-50 -50 100 100" aria-hidden="true"><circle r="46"/><circle r="23"/><path d="M0-46V46M-46 0H46"/><path class="nose" d="M0-13L7 10H-7Z"/><line id="f-dv" x1="0" y1="0" x2="0" y2="0"/><circle id="f-dp" r="4"/></svg></div></dl></div>`,am=`<div class="chal infly" role="group" aria-label="Challenges">${Object.entries(Ro).map(([n,t])=>`<button data-ch="${n}" aria-pressed="false">${t.name}<small></small></button>`).join("")}</div>
  <div class="frun" id="f-run" hidden><div><b id="r-big"></b><span id="r-txt" role="status"></span></div><svg viewBox="-50 -50 114 100" aria-hidden="true"><path d="M0-9L5 7H-5Z"/><rect id="r-box" x="-20" y="-20" width="40" height="40"/><circle id="r-dot" r="4.5"/><g id="r-up"><path class="ax" d="M58-40V40"/><rect x="53" y="-20" width="10" height="40"/><circle id="r-h" cx="58" r="4"/></g></svg><button id="r-x">Stop</button></div>`,lm=`<div class="fctl">
  <div class="fbtn"><button id="f-power" aria-pressed="false">Start engines</button><button id="f-assist" aria-pressed="true">Assist</button><button id="f-damp" aria-pressed="false">Damped</button><button id="f-raw" aria-pressed="false">Raw</button><button id="f-trim" aria-pressed="false">Trim</button><button id="f-thermal" aria-pressed="false">Thermal</button><button id="f-sound" aria-pressed="false">Sound</button><button id="f-reset">Back to the pad</button></div>
  <div class="lever" id="lever" role="group" aria-label="Collective lever"><u hidden></u><i></i><b></b><span>Collective</span></div>
  <div class="sticks"><div class="pad" id="cyc" role="group" aria-label="Cyclic stick"><u></u><b></b><span>Cyclic</span></div>
  <div class="ped" id="pedals" role="group" aria-label="Pedals"><u></u><b></b><span>Pedals</span></div></div></div>
  <div class="fmsg infly">${Qp}<div class="fwarn" id="f-warn" role="alert" hidden><b></b><button id="f-again">Back to the pad</button></div><div class="fnote" id="f-note" role="status" hidden></div></div>`,B2=["w","s","a","d","arrowup","arrowdown","arrowleft","arrowright"],xr=(n,t,e="")=>`<dt${e&&` class="${e}"`}>${n}</dt><dd${e&&` class="${e}"`}>${t}</dd>`,cm=`<div id="fkeys"><h2>Fly</h2><dl>${[["W, S","collective: hold for up, down"],["Shift","with W or S: slower, for fine changes"],["Arrows","cyclic: forward, back, left, right"],["A, D","pedals: turn left, right"],["E","engines on or off"],["Q","Assist, Damped or Raw"],["T","trim: this stick position becomes the middle"],["R","back to the pad"],["C","chase or study camera"],["V","pilot camera: drag or hat to look around"],["M","sound on or off"],["1, 2","challenges: hover box, precision landing"],["H","hide the panels"]].map(([n,t])=>xr(n,t,"desk")).join("")}
  ${xr("Lever, stick, pedals","drag and hold","touch")}${xr("Joystick","stick, throttle and pedals work at once")}${xr("Gamepad","left stick: collective, pedals. Right stick: cyclic. A: engines")}${xr("Assist","holds the hover when you let go")}${xr("Damped","your hands fly, it only takes the swing out")}${xr("Raw","no help at all")}</dl></div>
  <button id="su-open">Set up joystick, throttle, pedals</button><button id="g-again">Show the first flight again</button>`;function hm({$:n,onInput:t,camera:e,look:i,sound:s,touring:r}){let o=mr(),a=!1,l=ol(),h={},g={},u={lon:0,lat:0,ped:0,climb:0},d={climb:0},c=0,f={hw:0,key:0},x=im(),m=tm({$:n,touring:r}),p={lon:0,lat:0,on:!1,wait:!1},v=()=>Object.assign(p,{lon:0,lat:0,on:!1,wait:!1}),y=()=>{o.ground||(p.wait||Math.hypot(p.hand?.[0]||0,p.hand?.[1]||0)<.04?(p.on&&j("Trim is off"),v()):(Object.assign(p,{lon:l.lon,lat:l.lat,on:!0,wait:!0}),j("Trimmed. Let the stick go back to its middle")),xt())},_=["assist","damp","raw"],b=()=>l.assist?"assist":l.damp?"damp":"raw",S=U=>{U!==b()&&(l.assist=U==="assist",l.damp=U==="damp",l.coll=o.coll,xt())},E={on:!1,at:0,d:0,seen:!1},M=()=>{E.on=!1,E.seen=!1},w=.8,R={},P={power:"stop the engines",reset:"go back to the pad"},C={k:"",until:0},D=U=>!o.ground&&!o.stop&&(U==="reset"||U==="power"&&l.power)?w:0,N=U=>({power:Ct.power,assist:()=>S(_[(_.indexOf(b())+1)%3]),trim:y,reset:Ct.reset,cam:e})[U](),B=(U,Y)=>{let rt=R[U];if(!Y){rt&&!rt.done&&j(`Hold to ${P[U]}`),delete R[U];return}if(rt)return;let ct=D(U);R[U]={t:0,done:!ct},ct||N(U)},X=U=>{for(let Y in P){let rt=R[Y];rt&&!rt.done&&(rt.t+=U)>w&&(rt.done=!0,N(Y)),n(Y==="power"?"#f-power":"#f-reset").style.setProperty("--hold",rt&&!rt.done?Math.min(1,rt.t/w):0)}},W={},st={},V=()=>Object.assign(st,{on:!0,up:!1,hit:!1,t:0});V();let $=null,j=(U,Y=3)=>{$={t:U,until:o.t+Y}},at=null,bt="",ft="apache.best",Bt={};try{Bt=JSON.parse(localStorage.getItem(ft))||{}}catch{}let Ut={assist:"",damp:"Damped",raw:"Raw"},tt=U=>`${U}${Ut[b()]}`,k=()=>{for(let U of document.querySelectorAll("[data-ch]")){let Y=Bt[tt(U.dataset.ch)];U.lastElementChild.textContent=Y===void 0?"":`best ${Y}`,U.setAttribute("aria-pressed",String(!!at&&at.kind===U.dataset.ch))}n("#f-run").hidden=!at,document.body.classList.toggle("run",!!at)},et=U=>{if(!at||at.done||(_.indexOf(b())<_.indexOf(bt)&&(bt=b()),at=Wp(at,o,U),!at.done))return;let Y=`${at.kind}${Ut[bt]}`;if(!o.stop&&!(Bt[Y]>=at.score)){at.text+=Bt[Y]===void 0?"":", a new best",Bt[Y]=at.score;try{localStorage.setItem(ft,JSON.stringify(Bt))}catch{}}k()},ot=(U,Y)=>{let rt=n(U);rt.textContent!==Y&&(rt.textContent=Y)},xt=()=>{k(),n("#f-power").textContent=l.power?"Stop engines":"Start engines";for(let[U,Y]of[["#f-power",l.power],["#f-assist",l.assist],["#f-damp",!l.assist&&l.damp],["#f-raw",!l.assist&&!l.damp],["#f-trim",p.on]])n(U).setAttribute("aria-pressed",String(!!Y))},Ct={get on(){return a},get s(){return o},get c(){return l},tour:d,io:x,lv:E,park:st,guide:m,trim:p,enter(){o=mr(),Object.assign(l,ol()),d.climb=0;for(let U in u)u[U]=0;for(let U in h)delete h[U];for(let U in g)delete g[U];M(),V(),v(),a=!0,at=null,xt()},leave(){a=!1,at=null,k(),m.leave();for(let U of["#f-note","#f-warn"])n(U).hidden=!0},reset(){let U=l.power,Y={assist:l.assist,damp:l.damp};v(),o=U?mr({om:K.om0,start:1,qe:9e3,ng:K.ngIdle+.08}):mr(),at=null,Object.assign(l,ol({power:U,...Y})),M(),V(),xt()},put(U,Y={}){at=null,v(),o=Bp(U),Object.assign(l,ol({power:1,assist:l.assist,damp:l.damp,coll:o.coll}),Y),M(),V(),xt()},get run(){return at},get best(){return Bt},challenge(U){Ct.put(Ro[U].from),at=Gp(U),bt=b(),n("[data-tab=stick]").click(),xt()},box:()=>at&&at.kind==="hover"&&!at.done?{at:[0,K.cgH+K.strut+Ro.hover.up,0],in:at.in}:null,power(){l.power=l.power?0:1,xt()},assist(U){S(U?"assist":"raw")},mode:S,step(U){let Y=(Gt,L)=>(h[Gt]?1:0)-(h[L]?1:0),rt={climb:Y("w","s"),lon:Y("arrowup","arrowdown"),lat:Y("arrowright","arrowleft"),ped:Y("d","a")};for(let Gt in u)u[Gt]+=fn(rt[Gt]-u[Gt],-U*(rt[Gt]?2.2:4),U*(rt[Gt]?2.2:4));let ct=jt(),vt=Q(U,u.climb||ct.climb||d.climb||g.coll!==void 0),Pt=l.assist?"assist":l.damp?"damp":"raw",F=l.assist?1:sm.cyc;["lon","lat"].forEach((Gt,L)=>{l[Gt]=fn(((g[Gt]??0)+ct[Gt])*O2[Pt][L]+u[Gt]*F2[Pt][L]+vt[Gt]*F)}),l.ped=fn((g.ped??0)+u.ped*(l.assist?1:.6)+ct.ped+vt.ped*(l.assist?1:sm.ped)),p.hand=[l.lon,l.lat],p.on&&(o.ground?(v(),xt()):(p.wait&&Math.hypot(...p.hand)<.12&&(p.wait=!1),l.lon=fn(p.lon+(p.wait?0:l.lon)),l.lat=fn(p.lat+(p.wait?0:l.lat))));let Kt=u.climb*(h.shift?.3:1)+ct.climb+d.climb;return l.lever=E.on?vt.coll:null,E.on?(l.climb=0,l.coll=vt.coll):l.assist?l.climb=fn(Kt+(g.coll===void 0?0:(g.coll-o.coll)/12)):l.coll=fn(g.coll??l.coll+Kt*26*U,0,100),X(U),o=kp(o,l,U),et(U),m.step(o,l,U,{hide:!!at||!!o.stop,kind:f.hw>f.key?x.out.coll!==null?"stick":"pad":matchMedia("(pointer: coarse)").matches&&!document.body.classList.contains("hands")?"touch":"keys"}),o},wash:()=>Hp(o,l.wind),place:()=>Vp(o),read:()=>zp(o),draw(U){ot("#f-nr",`${Si(U.nr)}%`),ot("#f-tq",`${Si(U.torque)}% approx.`),ot("#f-pw",`${Si(U.power/10)==="0"?0:Si(Math.round(U.power/10)*10)} hp approx.`),ot("#f-coll",`${Si(U.coll)}%`),ot("#f-alt",`${Si(U.agl/.3048)} ft`),ot("#f-vs",`${Si(Math.round(U.climb*196.85/10)*10).replace("-0","0")} ft/min`),ot("#f-air",`${Si(U.air/gr)} kt`),ot("#f-hdg",`${String(Si(U.heading)%360).padStart(3,"0")}\xB0`),n("#f-mtq").style.width=`${fn(U.torque/100,0,1)*100}%`,n("#f-tq").classList.toggle("over",U.torque>100.5),n("#f-nr").classList.toggle("over",!!U.lowNr);let Y=Math.hypot(...U.drift),rt=Y<.02?0:46*Math.min(1,Math.sqrt(Y/15)),ct=Y?U.drift[1]/Y*rt:0,vt=Y?-U.drift[0]/Y*rt:0;n("#f-dv").setAttribute("x2",ct),n("#f-dv").setAttribute("y2",vt),n("#f-dp").setAttribute("cx",ct),n("#f-dp").setAttribute("cy",vt),ot("#f-drift",`${(Y/gr).toFixed(Y/gr<9.95?1:0)} kt`);let Pt=Math.hypot(o.n,o.e);ot("#f-pad",Pt<10?"here":Pt<995?`${Si(Pt/10)*10} m`:`${(Pt/1e3).toFixed(1)} km`);let F=n("#f-way");F.parentNode.style.display=Pt<10?"none":"",F.setAttribute("transform",`rotate(${((Math.atan2(-o.e,-o.n)-o.psi)*180/Math.PI).toFixed(0)})`),n("#lever").style.setProperty("--v",o.coll/100);let Gt=n("#cyc");Gt.style.setProperty("--x",l.lat),Gt.style.setProperty("--y",-l.lon),Gt.style.setProperty("--ax",fn(o.lat)),Gt.style.setProperty("--ay",-fn(o.lon));let L=n("#pedals");if(L.style.setProperty("--x",l.ped),L.style.setProperty("--ax",fn(o.pdl)),at){let q=at.kind==="hover",nt=Ro[at.kind],[_t,Mt,lt]=at.off,ut=Math.cos(o.psi),Tt=Math.sin(o.psi),Ft=Math.hypot(_t,Mt);ot("#r-big",at.done?`${at.score}`:q?`${at.held.toFixed(1)} s`:`${Ft.toFixed(Ft<9.95?1:0)} m`),ot("#r-txt",at.done?at.text:q?at.in?"Inside: hold it for 30 s":"Get the dot into the box":"Land on the spot, nose to the north"),ot("#r-x",at.done?"Again":"Stop");let wt=Ft>0?(q?Math.min(46,Ft/nt.half*20):46*Math.min(1,Math.sqrt(Ft/100)))/Ft:0,St=(_t*Tt-Mt*ut)*wt,kt=(_t*ut+Mt*Tt)*wt;n("#r-box").setAttribute("transform",`translate(${q?0:999})`),n("#r-dot").setAttribute("cx",q?-St:St),n("#r-dot").setAttribute("cy",q?-kt:kt),n("#r-up").style.display=q?"":"none",n("#r-h").setAttribute("cy",q?fn(-lt/nt.half,-2,2)*20:0),n("#f-run").classList.toggle("in",at.in),n("#f-run").classList.toggle("hov",q)}let T=U.stop||U.warn,G=n("#f-warn");G.hidden=!T,dt(),T&&(ot("#f-warn b",T),n("#f-again").hidden=!(U.stop||U.warn==="Hard landing"))},key(U,Y){let rt=/^Key[A-Z]$/.test(U.code)?U.code[3].toLowerCase():/^Digit\d$/.test(U.code)?U.code[5]:U.key.toLowerCase();if(rt==="shift")return h.shift=Y,!1;let ct=B2.includes(rt),vt={e:"power",r:"reset"}[rt];if(!Y)return ct&&(h[rt]=!1),vt&&B(vt,!1),ct;if(rt==="meta"&&Ct.release(),U.ctrlKey||U.metaKey||U.altKey)return!1;if((ct||vt)&&(f.key=o.t+.002),ct)return h[rt]=!0,U.preventDefault(),!0;if(U.repeat)return!!vt;if(vt)B(vt,!0);else if(rt==="q")N("assist");else if(rt==="t")y();else if(rt==="c")e();else if(rt==="v")e("pilot");else if(rt==="m")s();else if(rt==="1"||rt==="2")Ct.challenge(rt==="1"?"hover":"land");else return!1;return!0},release(){for(let U in h)delete h[U];for(let U in g)delete g[U];for(let U in R)delete R[U]}};function jt(){let U={lon:0,lat:0,ped:0,climb:0},Y=[...x.devs.values()].find(vt=>vt.std&&!x.uses(vt.d));if(!Y||x.waiting||x.calibrating)return U;let rt=vt=>{let Pt=Y.raw[vt]||0;return Math.abs(Pt)<.12?0:(Pt-Math.sign(Pt)*.12)/.88};Object.assign(U,{ped:rt(0),climb:-rt(1),lat:rt(2),lon:-rt(3)});let ct=Y.down[0]?1:0;return ct!==c&&B("power",!!ct),c=ct,(ct||U.ped||U.climb||U.lat||U.lon)&&(t(),f.hw=o.t+.001),U}function Q(U,Y){let rt=x.out;if(rt.moved&&(t(),f.hw=o.t+.001),rt.coll===null)M();else{let ct=rt.coll-o.coll;E.seen||Object.assign(E,{seen:!0,at:rt.coll,d:ct});let vt=o.ground&&o.om<K.om0*.9;Y||vt&&rt.coll>3?(E.on=!1,E.at=rt.coll):!E.on&&Math.abs(rt.coll-E.at)>1&&(Math.abs(ct)<3||Math.abs(E.d)<3||ct*E.d<0)&&(E.on=!0),vt&&rt.coll<=3&&(E.on=!0),E.d=ct}for(let ct of["power","assist","trim","reset","cam"]){let vt=!!rt.btn[ct];vt!==!!W[ct]&&(W[ct]=vt,B(ct,vt))}if(rt.look&&i(rt.look[0]*U,rt.look[1]*U),!rt.brk)V();else if(st.on){let ct=Math.max(...rt.brk);ct>.5&&st.up?st.hit=!0:ct<.1&&(st.up=!0,st.hit&&(st.on=!1))}else st.t=o.ground&&Math.hypot(o.vn,o.ve)<.3&&Math.min(...rt.brk)>.5?st.t+U:0,st.t>1.5&&V();return l.brk=st.on?null:rt.brk,rt}function dt(){let U=x.out,Y=U.coll!==null&&!E.on,rt=n("#lever u");rt.hidden=!Y,Y&&rt.style.setProperty("--h",U.coll/100),$&&o.t>$.until&&($=null);let ct=Y&&Math.abs(U.coll-o.coll)>3;(!ct||Math.abs(U.coll-(E.told??-99))>2)&&(E.told=ct?U.coll:null,E.since=o.t);let vt=o.ground&&!m.on?l.power?o.om>K.om0*.97&&o.coll<3&&U.coll===null?"Raise the collective to lift off":"":"Start the engines to fly":"",Pt=x.news?x.news.t+(x.news.lever&&!o.ground?". The collective stays where it is":""):$?$.t:!l.power&&!o.ground?l.assist&&!E.on?"Engines off. Assist glides and lands: you steer":"Engines off. Collective down, then flare near the ground":ct&&f.hw&&o.t-E.since<10?o.ground?"Pull the throttle back to take the collective":`Move the throttle to ${Si(o.coll)}% to take the collective`:U.centre?"Centre the pedals to use them":vt,F=n("#f-note");F.hidden=!Pt||!!o.stop,Pt&&ot("#f-note",Pt)}let pt=(U,Y,rt)=>{let ct=n(U),vt=null,Pt=F=>{let Kt=ct.getBoundingClientRect();Y(fn((F.clientX-Kt.left)/Kt.width*2-1),fn((F.clientY-Kt.top)/Kt.height*2-1),F)};ct.addEventListener("pointerdown",F=>{vt=F.pointerId;try{ct.setPointerCapture(vt)}catch{}ct.classList.add("held"),Pt(F),t()}),ct.addEventListener("pointermove",F=>{F.pointerId===vt&&(Pt(F),t())});for(let F of["pointerup","pointercancel","lostpointercapture"])ct.addEventListener(F,Kt=>{Kt.pointerId===vt&&(vt=null,ct.classList.remove("held"),rt())})};pt("#lever",(U,Y)=>{g.coll=fn((1-(Y*1.12+1)/2)*100,0,100)},()=>{delete g.coll}),pt("#cyc",(U,Y)=>{let rt=ct=>Math.abs(ct)<.08?0:fn(ct*1.15);g.lat=rt(U),g.lon=-rt(Y)},()=>{delete g.lat,delete g.lon}),pt("#pedals",U=>{g.ped=Math.abs(U)<.08?0:fn(U*1.12)},()=>{delete g.ped}),n(".fctl").addEventListener("click",U=>{U.detail&&U.target.closest("button")?.blur()});for(let[U,Y]of[["#f-power","power"],["#f-reset","reset"]]){let rt=n(U),ct=!1;rt.addEventListener("pointerdown",vt=>{if(ct=D(Y)>0,ct){try{rt.setPointerCapture(vt.pointerId)}catch{}B(Y,!0)}});for(let vt of["pointerup","pointercancel","lostpointercapture"])rt.addEventListener(vt,()=>{ct&&B(Y,!1)});rt.addEventListener("contextmenu",vt=>vt.preventDefault()),rt.addEventListener("click",vt=>{if(ct&&vt.detail){ct=!1;return}ct=!1,!D(Y)||C.k===Y&&o.t<C.until?(C.k="",N(Y)):(C={k:Y,until:o.t+4},j(`Press again to ${P[Y]}`,4))})}for(let U of _)n(`#f-${U}`).addEventListener("click",()=>S(U));n("#f-trim").addEventListener("click",y);for(let U of document.querySelectorAll("[data-ch]"))U.addEventListener("click",Y=>{Ct.challenge(U.dataset.ch),Y.detail&&U.blur()});return n("#r-x").addEventListener("click",U=>{at?.done?Ct.challenge(at.kind):(at=null,k()),U.detail&&U.target.blur()}),n("#f-again").addEventListener("click",()=>Ct.reset()),addEventListener("blur",()=>Ct.release()),Ct}var ll=n=>String(n).replace(/[&<>"]/g,t=>`&#${t.charCodeAt(0)};`),um=`<section id="setup" role="dialog" aria-labelledby="su-h" hidden><header><h2 id="su-h">Controls setup</h2><button id="su-close">Close</button></header>
 <p id="su-msg" role="status"></p><div id="su-body"></div><footer><button id="su-reset">Reset to defaults</button><span>Saved in this browser.</span></footer></section>`,K0="Press Bind, then move the control you want. Calibrate if a control does not reach its ends or its middle.";function dm({$:n,io:t,onInput:e,onOpen:i}){let s=n("#setup"),r=n("#su-body"),o=!1,a=-1,l=[],h=(m,p)=>{n("#su-msg").textContent=m,n("#su-msg").classList.toggle("hot",!!p)},g=(m,p)=>{let v=m&&t.devs.get(m.d);return v?`${v.name}, ${p?"hat":m.a!==void 0?`axis ${m.a}`:`button ${m.i+1}`}`:"Not bound"},u=(m,p)=>Object.keys(Sn).filter(v=>{let y=t.source(v);return y&&y.d===m&&y.a===p}).map(v=>Sn[v].name).join(", "),d=m=>m.raw.map((p,v)=>v).filter(p=>m.live[p]&&Math.abs(m.raw[p])<1.02);function c(){let m=t.waiting?.k,p=t.calibrating?.k,v=document.activeElement?.dataset?.f;r.innerHTML=`${[...t.devs].map(([y,_])=>`<div class="dev"><h3>${ll(_.name)}</h3>${d(_).map(b=>`<div class="ax"><span>Axis ${b}</span><i class="bar" data-d="${ll(y)}" data-a="${b}"><b></b></i><em>${u(y,b)}</em></div>`).join("")}${_.down.length?`<p class="btns" data-d="${ll(y)}"></p>`:""}</div>`).join("")||"<p>No device yet. Plug one in and press any of its buttons.</p>"}
     <h3>Controls</h3>${Object.entries(Sn).map(([y,_])=>{let b=t.source(y),S=t.tune(y);return`<div class="fn${m===y||p===y?" on":""}"><strong>${_.name}</strong><em>${ll(g(b))}</em><i class="bar${_.kind==="end"?" end":""}" data-k="${y}"><b></b></i>
      <div class="do"><button data-f="bind:${y}">${m===y?"Cancel":"Bind"}</button><button data-f="inv:${y}" aria-pressed="${S.inv}"${b?"":" disabled"}>Invert</button><button data-f="cal:${y}"${b?"":" disabled"}>${p===y?"Done":"Calibrate"}</button></div>
      <label>Dead zone <output>${Math.round(S.dz*100)}%</output><input type="range" min="0" max="0.3" step="0.01" value="${S.dz}" data-f="dz:${y}"${b?"":" disabled"}></label><label>Curve <output>${Math.round(S.curve*100)}%</output><input type="range" min="0" max="0.9" step="0.05" value="${S.curve}" data-f="curve:${y}"${b?"":" disabled"}></label></div>`}).join("")}
     <h3>Buttons</h3>${Object.entries(al).map(([y,_])=>`<div class="fn bt${m===y?" on":""}"><strong>${_}</strong><em>${ll(g(t.button(y),y==="look"))}</em><div class="do"><button data-f="bind:${y}">${m===y?"Cancel":"Bind"}</button></div></div>`).join("")}`,v&&r.querySelector(`[data-f="${v}"]`)?.focus({preventScroll:!0}),l=[...r.querySelectorAll(".bar")].map(y=>({e:y,b:y.firstChild,d:y.dataset.d,a:Number(y.dataset.a),k:y.dataset.k})),a=t.rev,c.seen=f()}let f=()=>[...t.devs.values()].map(m=>d(m).length).join();r.addEventListener("click",m=>{let p=m.target.closest("button")?.dataset.f;if(!p)return;let[v,y]=p.split(":"),_=Sn[y]?.name||al[y];v==="inv"?t.set(y,{inv:!t.tune(y).inv}):v==="bind"?t.waiting?.k===y?(t.stop(),h(K0)):(t.listen(y,b=>{h(b||`${_} is set.`)}),h(y==="look"?"Push the hat in any direction now.":al[y]?`Press the button for ${_} now.`:`Move the control for ${_} now, all the way.`,!0)):v==="cal"&&(t.calibrating?.k===y?h(t.calibrated()?`${_} is calibrated.`:"That was not a full movement. Nothing was changed."):t.calibrate(y)&&h(Sn[y].kind==="mid"?"Move it fully both ways, let go, then press Done.":"Move it fully both ways, then press Done.",!0)),c()}),r.addEventListener("input",m=>{let[p,v]=(m.target.dataset.f||"").split(":");v&&(m.target.previousElementSibling.textContent=`${Math.round(m.target.value*100)}%`,t.set(v,{[p]:Number(m.target.value)}),a=t.rev)});let x=m=>{m!==o&&(o=m,s.hidden=!m,m?(i(),h(K0),c(),n("#su-close").focus()):(t.stop(),n("#help").focus({preventScroll:!0})))};return n("#su-open").addEventListener("click",()=>x(!0)),n("#su-close").addEventListener("click",()=>x(!1)),n("#su-reset").addEventListener("click",()=>{t.defaults(),h("All controls are back to their defaults."),c()}),s.addEventListener("pointerdown",e),{get open(){return o},show:x,key(m){if(!o)return!1;if(m.key==="Tab"){let p=[...s.querySelectorAll("button, input")].filter(y=>!y.disabled),v=p.indexOf(document.activeElement);return(v<0||(m.shiftKey?v===0:v===p.length-1))&&(m.preventDefault(),p[m.shiftKey?p.length-1:0].focus()),!0}return m.key==="Escape"?(t.waiting||t.calibrating?(t.stop(),h(K0),c()):x(!1),!0):s.contains(m.target)&&!["e","q","r","c","h","w","a","s","d"].includes(m.key.toLowerCase())},draw(){(a!==t.rev||c.seen!==f())&&c();for(let m of l){let p=m.k?t.val(m.k)?.ok?t.val(m.k).out:0:t.devs.get(m.d)?.raw[m.a]??0;m.b.style.setProperty("--p",m.k&&Sn[m.k].kind==="end"?p:(p+1)/2)}for(let m of r.querySelectorAll(".btns")){let p=(t.devs.get(m.dataset.d)?.down||[]).flatMap((y,_)=>y?[_+1]:[]),v=p.length?`On: ${p.join(", ")}`:"";m.textContent!==v&&(m.textContent=v)}}}}var Fo=new URLSearchParams(location.search),k2=Number(Fo.get("idle")||25),Ue=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Lo=n=>{let t=Ue(n);return t*t*t*(t*(t*6-15)+10)},Xs=(n,t,e)=>n+(t-n)*e,fm=n=>((n+180)%360+360)%360-180,We=n=>Math.round(n).toLocaleString("en-US"),te=n=>document.querySelector(n),hl=Math.PI*2,Kh=te("#app");Kh.setAttribute("role","main");Kh.innerHTML=`<canvas id="gl" role="img" aria-label="3D model of an AH-64D Apache Longbow helicopter. The buttons and sliders on this page open it, run it and fly it."></canvas><svg id="notes"></svg><svg id="ih" style="display:none" aria-hidden="true"><path id="ih-hz"/><path id="ih-n" d="M-18 0H-8L-4 6L0 0L4 6L8 0H18"/><g id="ih-p"><circle r="6"/><path d="M-14 0H-6M6 0H14M0-6V-12"/></g><text id="ih-t"/><text id="ih-d"/><text id="ih-a"/><text id="ih-h"/></svg><div id="labels"></div>
<div id="ui">
 <div class="head"><h1>AH-64D Apache Longbow</h1><div class="rpm"><b id="rpm">0</b><span>rpm <br>main rotor</span></div><p class="scale" id="scale"></p></div>
 <div class="data"><dl>
  <dt>Engine 1</dt><dd id="d-e1"></dd><div class="meter"><i id="m-e1"></i></div>
  <dt>Engine 2</dt><dd id="d-e2"></dd><div class="meter"><i id="m-e2"></i></div>
  <dt>Collective</dt><dd id="d-coll"></dd><div class="meter"><i id="m-coll"></i></div>
  <dt>Blade pitch</dt><dd id="d-pitch"></dd><dt>Engine output</dt><dd id="d-eng"></dd><dt>Into transmission</dt><dd id="d-inp"></dd>
  <dt>Tail rotor</dt><dd id="d-tail"></dd><dt>Blade tip speed</dt><dd id="d-tip"></dd></dl></div>
 ${om}
 ${am}
 <div class="tour"><button id="fly" aria-pressed="false">Fly</button><button id="tour"></button></div>
 <div class="parts" role="group" aria-label="Subsystems">${Object.entries(ds).map(([n,t])=>`<button data-sys="${n}" aria-pressed="false">${t.name}</button>`).join("")}
  <div class="modes" hidden><button data-mode="open" aria-pressed="true">Open</button><button data-mode="ghost" aria-pressed="false">Isolate</button><button data-mode="hide" aria-pressed="false">Alone</button></div></div>
 <div class="views" role="group" aria-label="Camera views"><button data-view="chase" class="infly" aria-pressed="false">${Wh.label}</button><button data-view="pilot" class="infly" aria-pressed="false">${J0.label}</button>${Object.entries(Co).map(([n,t])=>`<button data-view="${n}" aria-pressed="false">${t.label}</button>`).join("")}</div>
 <div class="draw"><canvas id="draw"></canvas></div>
 <div class="ctl"><button id="start">Start-up</button>
  <label><span>Rotor, then collective <em id="v-s"></em></span><input id="s" type="range" min="0" max="1" step="0.001" value="1" aria-label="Rotor speed, then collective"></label>
  <label><span>Explode <em id="v-x"></em></span><input id="explode" type="range" min="0" max="1" step="0.001" value="0" aria-label="Explode"></label>
  <div class="tog"><button id="xray" aria-pressed="false">X-ray</button><button id="thermal" aria-pressed="false">Thermal</button></div></div>
 ${lm}
 <div class="tabs" role="group" aria-label="Panels"><button data-tab="stick" class="infly">Fly</button><button data-tab="parts">Parts</button><button data-tab="run">Run</button><button data-tab="view">Views</button><button data-tab="data">Data</button></div>
 <div class="foot"><span>Unofficial study model, not affiliated with any manufacturer or the US Army.</span></div>
 <button id="help" aria-expanded="false" aria-controls="keys">Controls</button>
 <div id="keys" tabindex="-1" hidden><h2>Controls</h2><dl>
  <dt class="desk">Drag</dt><dd class="desk">orbit</dd><dt class="desk">Scroll</dt><dd class="desk">zoom</dd><dt class="desk">H</dt><dd class="desk">hide the panels</dd><dt class="desk">Esc</dt><dd class="desk">close this</dd>
  <dt class="touch">Drag</dt><dd class="touch">orbit</dd><dt class="touch">Pinch</dt><dd class="touch">zoom</dd>
  <dt>Parts</dt><dd>open one, then show it alone</dd><dt>Views</dt><dd>move the camera</dd><dt class="desk">Sliders</dt><dd class="desk">rotor, then collective, or explode</dd><dt class="touch">Run</dt><dd class="touch">start-up, rotor, explode, x-ray</dd><dt>Fly</dt><dd>fly the aircraft yourself</dd></dl>${cm}
  <p class="more"><a href="https://github.com/SimSI2027/Apache-Teardown">Source and numbers</a><a href="app/licences.txt">Licences</a></p></div>
 ${um}
</div>
<div id="ring"></div><svg id="cur" viewBox="0 0 26 26"><path d="M4 2l17 10-8 1.6-4 7.4z" fill="#1b1e1c" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>`;var Zh=document.createElement("div");Zh.id="veil";document.body.append(Zh);var gs=te("#gl"),ci=document.getElementById("load")||document.createElement("div");ci.id="load";ci.setAttribute("role","status");ci.isConnected||(ci.innerHTML='<b>AH-64D Apache Longbow</b><div class="bar"><i></i></div><span></span>',document.body.append(ci));var dl=(n,t)=>{ci.querySelector("i").style.transform=`scaleX(${n})`,t&&(ci.querySelector("span").textContent=t)},Mm=()=>new Promise(n=>{let t=setTimeout(n,120);requestAnimationFrame(()=>setTimeout(()=>{clearTimeout(t),n()},0))});dl(.08,"Building the aircraft");await Mm();var td=matchMedia("(pointer: coarse)").matches||Math.min(innerWidth,innerHeight)<700,Sm=(()=>{try{let n=document.createElement("canvas").getContext("webgl2"),t=n?.getExtension("WEBGL_debug_renderer_info");return String(n?n.getParameter(t?t.UNMASKED_RENDERER_WEBGL:n.RENDERER):"")}catch{return""}})(),$h=/swiftshader|llvmpipe|softpipe|basic render|software/i.test(Sm),Xe;try{if(!Sm)throw new Error("no WebGL 2");Xe=Yp({canvas:gs,texSize:$h||Fo.get("tier")==="4"?1024:td?2048:4096,samples:$h?0:td?2:4,low:$h||Fo.get("tier")==="4"})}catch(n){console.warn(n),ci.classList.add("fail"),ci.setAttribute("role","alert"),ci.innerHTML='<b>AH-64D Apache Longbow</b><img src="media/hero.jpg" alt="The finished aircraft, seen from the front left"><span>This browser cannot show the 3D model, because WebGL 2 is missing or switched off. Update the browser, or turn on hardware acceleration in its settings, then reload this page. <a href="https://github.com/SimSI2027/Apache-Teardown/releases/latest">Watch the film instead</a></span>',Kh.inert=!0,window.SIM_FAIL=String(n.message||n),await new Promise(()=>{})}var qi=[{samples:4,ao:!0,shadow:4096,pr:2,every:1,shade:1,lite:!1,detail:0,shadeBig:0,dust:1},{samples:4,ao:!1,shadow:2048,pr:1.25,every:2,shade:1,lite:!1,detail:0,shadeBig:0,dust:1},{samples:2,ao:!1,shadow:1024,pr:1,every:2,shade:2,lite:!1,detail:.03,shadeBig:.12,dust:.45},{samples:0,ao:!1,shadow:1024,pr:.8,every:3,shade:3,lite:!0,detail:.07,shadeBig:.3,dust:0},{samples:0,ao:!1,shadow:512,pr:.5,every:4,shade:6,lite:!0,detail:.16,shadeBig:.6,dust:0}],Ln=Fo.has("tier")?Math.min(qi.length-1,Number(Fo.get("tier"))||0):$h?qi.length-1:td?1:0,wm=Fo.has("tier"),oe={w:0,h:0,lay:"wide"},vr=1,z2=(n,t)=>n<t?"tall":n<1180||t<600?"side":"wide",od=()=>{oe.w=innerWidth,oe.h=innerHeight,oe.lay=z2(oe.w,oe.h),document.body.dataset.lay=oe.lay,_r.at=-9,Xe.resize(oe.w,oe.h,Math.min(devicePixelRatio||1,(Math.min(oe.w,oe.h)<600?Math.max(1,qi[Ln].pr):qi[Ln].pr)*(Ln===qi.length-1?vr:1)))},_r={at:-9,l:0,r:1,t:0,b:1},pl=()=>{if(re-_r.at<.4&&_r.at>=0)return _r;_r.at=re;let n={l:8,r:oe.w-8,t:8,b:oe.h-8},t=o=>{let a=te(o),l=a&&a.getBoundingClientRect();return l&&l.width&&l.height?l:null},e=(o,a=12)=>{let l=t(o);l&&(n.l=Math.max(n.l,l.right+a))},i=(o,a=12)=>{let l=t(o);l&&(n.r=Math.min(n.r,l.left-a))},s=(o,a=8)=>{let l=t(o);l&&(n.t=Math.max(n.t,l.bottom+a))},r=(o,a=12)=>{let l=t(o);l&&(n.b=Math.min(n.b,l.top-a))};if(oe.lay==="wide"?(e(".head"),e(".data"),e(".fdata"),i(".parts"),i(".views"),i(".chal"),i(".frun"),i(".fctl"),s(".tour"),t(".draw")?.width>300&&r(".draw"),r(".ctl"),r(".foot",4)):oe.lay==="side"?(ye?(e(".fbtn"),i(".sticks"),i(".frun"),s(".fdata")):(s(".head",2),s(".tour")),i(".parts"),i(".views"),i(".data"),i(".ctl"),r(".foot",4)):(s(".head",2),s(".fdata"),s(".tour"),r(".tabs")),oe.lay==="tall"){let o=t(".frun");o&&o.top>oe.h*.4?r(".frun"):s(".frun")}if(ye){let o=t(".guide");o?n.t=Math.max(n.t,o.bottom+8):oe.lay!=="wide"&&(n.t+=38)}return n.r-n.l<oe.w*.3&&(n.l=oe.w*.1,n.r=oe.w*.9),n.b-n.t<oe.h*.13&&(n.t=oe.h*.2,n.b=oe.h*.6),document.body.style.setProperty("--fl",`${Math.round(n.l)}px`),document.body.style.setProperty("--fw",`${Math.round(n.r-n.l)}px`),Object.assign(_r,n)},Em=2.4,ps=(n,t,e,i)=>{let s=[n.az,n.el,n.fov,e,i,t.l,t.r,t.t,t.b,oe.w,oe.h].join();if(ps.key===s)return ps.got;let r=Xe.craft.hull(e),o=[n.t[0]+(i?e*.9:0),n.t[1]+e*Em,n.t[2]],a=oe.h/2/Math.tan(n.fov*Math.PI/360),l={d:0,sx:0,sy:0};for(let h=0;h<(i?12:1);h++){let g=(n.az+h*30)*Math.PI/180,u=(n.el+e*9)*Math.PI/180,[d,c,f,x]=[Math.cos(g),Math.sin(g),Math.cos(u),Math.sin(u)],m=r.map(y=>{let _=y.x-o[0],b=y.y-o[1],S=y.z-o[2];return[_*c+S*d,_*d*x+b*f-S*c*x,_*d*f-b*x-S*c*f]}),p=n.d,v;for(let y=0;y<9;y++){v=[1e9,-1e9,1e9,-1e9];for(let[_,b,S]of m){let E=a/Math.max(2,p+S);v=[Math.min(v[0],_*E),Math.max(v[1],_*E),Math.min(v[2],b*E),Math.max(v[3],b*E)]}p*=Math.max((v[1]-v[0])/(t.r-t.l),(v[3]-v[2])/(t.b-t.t)),p=Math.max(4,p)}p>l.d&&(l={d:p,sx:i?0:-(v[0]+v[1])/2/oe.w,sy:(v[2]+v[3])/2/oe.h})}return ps.key=s,ps.got=l,l},ad=async()=>{let n=Ln,t=qi[n];t.lite&&!pm&&(pm=!0,await Xe.warmLite().catch(()=>{}),Ln!==n)||(Xe.setQuality({samples:t.samples,ao:t.ao,shadow:t.shadow,every:t.shade,lite:t.lite,detail:t.detail,shadeDetail:t.shadeBig,dust:t.dust}),od())},pm=!1,H2=ad();addEventListener("resize",od);var re=0,Dn=1,$i=null,xe=null,Tm=-9,Oo="open",Nn="hero",Uo=-9,Tn={xray:0,thermal:0},fs=0,Bn=0,wn={xray:0,thermal:0,explode:0,fly:0,open:Object.fromEntries(Object.keys(ds).map(n=>[n,0]))},sn={az:0,el:0,k:1},Zn={rotor:1.43,tail:.5,tailShaft:0,input:0,engine:0,core:0},j0={az:0,el:0},yr=20,Do=!1,ed=0,ye=0,V2=n=>n==="chase"?Wh:n==="pilot"?J0:Co[n],Wi=(n,t)=>n.setAttribute("aria-pressed",String(!!t)),wi=()=>{document.querySelectorAll("[data-sys]").forEach(n=>Wi(n,n.dataset.sys===xe)),document.querySelectorAll("[data-mode]").forEach(n=>Wi(n,n.dataset.mode===Oo)),document.querySelectorAll("[data-view]").forEach(n=>Wi(n,!xe&&n.dataset.view===Nn)),document.querySelectorAll("button[data-tab]").forEach(n=>Wi(n,document.body.dataset.tab===n.dataset.tab)),te(".modes").hidden=!xe,Wi(te("#xray"),Tn.xray),Wi(te("#thermal"),Tn.thermal),Wi(te("#f-thermal"),Tn.thermal),Wi(te("#fly"),ye),te("#fly").textContent=ye?"Back to study":"Fly",te("#tour").hidden=!!ye&&!le.on,document.body.classList.toggle("fly",!!ye),document.body.classList.toggle("eye",!!ye&&!xe&&Nn==="pilot"),document.body.classList.toggle("night",!!Tn.thermal),_r.at=-9,W2()},En=null,Xi=!1,mm=0,G2=null,Am=()=>G2||=import("./sound-GUNL5XZJ.js"),Rm=async()=>{if(Xi=!Xi,Wi(te("#f-sound"),Xi),!En&&Xi){let n;try{n=new AudioContext,n.resume();let{makeSound:t}=await Am();En||=t(n)}catch{Xi=!1,Wi(te("#f-sound"),!1),te("#f-sound").textContent="No sound",te("#f-sound").disabled=!0;return}}Xi&&En.ctx.resume()};addEventListener("visibilitychange",()=>{En&&(document.hidden?En.ctx.suspend():Xi&&En.ctx.resume())});var ul=()=>Object.assign(sn,{az:0,el:0,k:1}),li={sys(n){xe===n?(xe=null,Nn="hero",Uo=re):(xe=n,Tm=re,Bn=0),Oo="open",ul(),wi()},mode(n){Oo=n,wi()},view(n){xe=null,Nn=n,Uo=re,ul(),wi()},xray(){Tn.xray^=1,Tn.xray&&(Tn.thermal=0,xe=null),wi()},thermal(){Tn.thermal^=1,Tn.thermal&&(Tn.xray=0,xe=null),wi()},explode(n){Bn=n,n>.02&&xe&&(xe=null,wi())},s(n){$i=null,Do=!1,Dn=n},fly(){if(ye){Cm();return}document.activeElement?.blur(),ye=1,ed=Ln,xe=null,Bn=0,Tn.xray=0,Do=!1,Nn="chase",Uo=re,ul(),document.body.dataset.tab="stick",Bo(!1),$i={from:Dn,to:0,t0:re,dur:Dn>.02?2.2:.05,then:()=>{Fe.enter(),ye=2}},wi()},power(){ye===2&&!Fe.c.power&&Fe.power()},climb(n){Fe.tour.climb=n},start(){Do=!0,Bn=0;let n=()=>$i={from:0,to:.55,t0:re,dur:9,then:()=>{Do=!1}};Dn>.02?$i={from:Dn,to:0,t0:re,dur:2.4,then:n}:n()}},Cm=(n=!1)=>{let t=()=>{!wm&&Ln!==ed&&(Ln=ed,ad(),Ie.age=Ie.slow=0),Fe.leave(),ye=0,wn.fly=0,Nn="hero",Uo=re,ul(),document.body.dataset.tab="parts";let e=Co.hero;Object.assign(nn,{az:e.az,el:e.el,...ps(e,pl(),0),fov:e.fov,vel:{}}),e.t.forEach((i,s)=>{nn.t[s]=i}),Dn=0,$i={from:0,to:1,t0:re,dur:2.5},wi()};if(n){t();return}Zh.classList.add("on"),setTimeout(()=>{ye&&t(),Zh.classList.remove("on")},260)},Pm=n=>{document.body.dataset.tab=n,wi()},gm=te("#notes"),br=[];function W2(){let n=xe?ds[xe].notes:[];br.src!==n&&(te("#labels").innerHTML="",gm.innerHTML="",br=n.map(([t,e,i,s])=>{let r=document.createElement("div");r.className="note",r.innerHTML=`${i}<small></small>`,te("#labels").append(r);let o=document.createElementNS("http://www.w3.org/2000/svg","line"),a=document.createElementNS("http://www.w3.org/2000/svg","circle");return a.setAttribute("r",2.5),gm.append(o,a),{node:t,p:e,f:s,el:r,l:o,c:a,w:0,h:0,side:0}}),br.src=n)}function X2(n,t){let e=pl(),i=e.r-e.l<560,s=e.l+4,r=e.r-4,o=e.t+4,a=e.b-4,l=[];for(let h of br){let g=Xe.craft.anchor(h.node,h.p),u=g&&Xe.project(g);h.on=!!u&&t>.01&&u[0]>e.l-6&&u[0]<e.r+6&&u[1]>e.t-6&&u[1]<e.b+6;for(let c of[h.el,h.l,h.c])c.style.opacity=h.on?t:0;if(!h.on)continue;let d=h.f(n);d!==h.txt&&(h.txt=d,h.el.lastChild.textContent=d,h.w=h.el.offsetWidth,h.h=h.el.offsetHeight),h.q=u,l.push(h)}if(!i&&l.length>1&&ds[xe]?.row){let h=l.sort((d,c)=>d.q[0]-c.q[0]),g=Math.max(o,Math.min(...h.map(d=>d.q[1]))-ds[xe].row),u=s;h.forEach((d,c)=>{let f=h.slice(c).reduce((x,m)=>x+m.w+14,0);d.x=Ue(d.q[0]-d.w/2,u,Math.max(u,r-f)),u=d.x+d.w+14});for(let d of h){d.el.style.transform=`translate(${d.x.toFixed(1)}px,${g.toFixed(1)}px)`;let c=Ue(d.q[0],d.x+8,d.x+d.w-8);for(let[f,x]of[["x1",c],["y1",g+d.h],["x2",d.q[0]],["y2",d.q[1]]])d.l.setAttribute(f,x);d.c.setAttribute("cx",d.q[0]),d.c.setAttribute("cy",d.q[1])}return}if(!br.sided&&l.length&&t>.01){let h=[...l].sort((g,u)=>g.q[0]-u.q[0]);h.forEach((g,u)=>{g.side=u<Math.round(h.length/2)?-1:1}),br.sided=!0}for(let h of l)h.side||(h.side=l.filter(g=>g.side<0).length<=l.filter(g=>g.side>0).length?-1:1);for(let h of[-1,1]){let g=l.filter(c=>c.side===h).sort((c,f)=>c.q[1]-f.q[1]),u=o,d=i?Math.min(...l.map(c=>c.q[1]))-24:1e9;g.forEach((c,f)=>{let x=g.slice(f).reduce((v,y)=>v+y.h+14,0);c.y=Ue(c.q[1]-c.h/2-46,u,Math.max(u,Math.min(a,d)-x)),u=c.y+c.h+14;let m=i?0:1;c.x=h<0?Math.max(s,m?Math.min(s+60,c.q[0]-c.w-60):s):Math.min(r,m?Math.max(r-60,c.q[0]+c.w+60):r)-c.w,c.el.style.transform=`translate(${c.x.toFixed(1)}px,${c.y.toFixed(1)}px)`;let p=h<0?c.x+c.w:c.x;c.l.setAttribute("x1",p),c.l.setAttribute("y1",c.y+c.h/2),c.l.setAttribute("x2",c.q[0]),c.l.setAttribute("y2",c.q[1]),c.c.setAttribute("cx",c.q[0]),c.c.setAttribute("cy",c.q[1])})}}var Po=te("#draw"),_e=Po.getContext("2d");function q2(n){let t=Po.getBoundingClientRect();if(t.width<20)return;let e=Math.min(2,devicePixelRatio||1),i=Math.round(t.width*e),s=Math.round(t.height*e);(Po.width!==i||Po.height!==s)&&(Po.width=i,Po.height=s);let r=Tn.thermal,o=r?"#eef0ee":"#1b1e1c",a=r?"#a3aaa5":"#5b615d",l=r?"#ff8a55":"#e2470f",h=t.width<360,g=Math.min(t.width/(h?250:520),t.height/176)*e;_e.setTransform(1,0,0,1,0,0),_e.clearRect(0,0,i,s),_e.setTransform(g,0,0,g,h?Math.max(0,(i-250*g)/2):0,0),_e.font="12px Inter, sans-serif",_e.textBaseline="middle";let u=Ue(n.nr/20),d=Ue(n.torque/100),c=h?.48:1,f=y=>y*c,x=(y,_,b,S,E,M=1)=>{_e.lineCap="butt",_e.strokeStyle=u>.02&&M?l:a,_e.lineWidth=2+4*d*M,_e.setLineDash([9,5]),_e.lineDashOffset=-(E*14/hl)%14,_e.beginPath(),_e.moveTo(f(y),_),_e.lineTo(f(b),S),_e.stroke(),_e.setLineDash([])},m=(y,_,b,S,E)=>{_e.strokeStyle=o,_e.lineWidth=1.4,_e.beginPath(),_e.arc(f(y),_,b,0,hl),_e.stroke(),_e.lineWidth=2,_e.beginPath();for(let M=0;M<E;M++){let w=S+M/E*hl;_e.moveTo(f(y),_),_e.lineTo(f(y)+Math.cos(w)*b,_+Math.sin(w)*b)}_e.stroke()},p=(y,_,b,S)=>{_e.fillStyle=r?"#1c211e":"#fff",_e.strokeStyle=o,_e.lineWidth=1.4,_e.beginPath(),_e.rect(f(y)-b*c/2,_-S/2,b*c,S),_e.fill(),_e.stroke()},v=(y,_,b,S=a,E="center")=>{h||(_e.fillStyle=S,_e.textAlign=E,_e.fillText(y,f(_),b))};x(62,34,130,34,Zn.engine),x(62,142,130,142,Zn.engine),x(130,34,178,74,Zn.input),x(130,142,178,102,Zn.input),x(200,88,392,88,Zn.tailShaft),x(392,88,470,60,Zn.tailShaft),p(36,34,56,26),p(36,142,56,26),p(130,34,24,24),p(130,142,24,24),p(392,88,22,22),m(186,88,h?24:34,Zn.rotor,4),m(472,58,h?16:24,Zn.tail,4),v("Engine 1",36,34,o),v("Engine 2",36,142,o),v(`${We(n.engine)}`,92,18),v(`${We(n.input)}`,172,34,a,"left"),v(`Main rotor ${We(n.rotor)}`,186,140,o,"left"),v(`Tail shaft ${We(n.tailShaft)} approx.`,300,70),v(`Tail rotor ${We(n.tail)}`,472,98,o),v(`${We(n.engine)} \xF7 ${ge.noseGearbox.toFixed(3)} \xF7 ${ge.mainTransmission.toFixed(2)} = ${We(n.rotor)} rpm`,186,162,a,"left")}var xm=te("#cur"),nd=te("#ring"),le={on:!1,t0:0,i:0,from:[innerWidth*.6,innerHeight*.6],pos:[innerWidth*.6,innerHeight*.6],drag:null},ms=-1e9,ld=!1,id={fly:"#fly",power:"#f-power",climb:"#lever"},$2=([,n,t])=>id[n]?te(id[n]):te(n==="sys"?`[data-sys=${t}]`:n==="explode"?"#explode":n==="s"?"#s":"#"+n),vm=([,n])=>n==="fly"?document.body.dataset.tab:id[n]?"stick":n==="sys"?"parts":"run",Xh=n=>{let t=$2(n).getBoundingClientRect();if(n[1]==="climb"){let e=te("#lever b").getBoundingClientRect();return[e.left+e.width*.6,e.top+e.height*.5]}if(n[1]==="explode"||n[1]==="s"){let e=n[1]==="s"?Dn:Bn;return[t.left+8+(t.width-16)*e,t.top+t.height/2]}return[t.left+Math.min(t.width*.6,120),t.top+t.height*.6]},jh=()=>{te("#tour").textContent=le.on?oe.lay!=="wide"?"Take over":"Auto tour: click anywhere to take over":No&&!ld?"Start tour":"Resume tour"},Y2=()=>{ye&&Cm(!0),xe=null,Oo="open",Tn.xray=Tn.thermal=0,Bn=0,Nn="hero",Uo=re,Do=!1,ul(),Dn<.999&&($i={from:Dn,to:1,t0:re,dur:2.5}),wi()},Jh=()=>{No=0,le.on=!0,le.t0=re,le.i=0,le.drag=null,le.from=[...le.pos],document.body.classList.remove("clean"),Y2(),jh()},Yi=()=>{ms=re,ld=!0,le.on&&(le.on=!1,Fe.tour.climb=0,le.drag=null,jh())},sd=()=>!te("#keys").hidden||fl.open||ye&&!le.on||qs.size>0||document.hidden||!!document.activeElement?.matches("input, select, textarea, #ui :focus-visible");function Z2(){let n=re-le.t0;n>Kp&&(Jh(),n=0);let t=Jp[le.i];if(t){if(oe.lay!=="wide"&&document.body.dataset.tab!==vm(t)&&n>t[0]-1.2&&Pm(vm(t)),n>t[0]-.85){let e=Xh(t),i=Lo((n-t[0]+.85)/.75);le.go||(le.go=[...le.pos]),le.pos=[Xs(le.go[0],e[0],i),Xs(le.go[1],e[1],i)]}if(n>=t[0]){let e=Xh(t);le.go=null,le.ring=re,le.rp=e,nd.style.translate=`${e[0]}px ${e[1]}px`,t[1]==="explode"||t[1]==="s"?le.drag={k:t[1],from:t[1]==="s"?Dn:Bn,to:t[2],t0:re,dur:1.8}:li[t[1]](t[2]),le.i++}}if(Fe.tour.climb&&ye===2&&!le.go&&(le.pos=Xh([0,"climb"])),le.drag){let e=le.drag,i=Xs(e.from,e.to,Lo((re-e.t0)/e.dur));li[e.k](i),le.pos=Xh([0,e.k]),re-e.t0>e.dur&&(le.drag=null)}}addEventListener("pointermove",n=>{n.isTrusted&&!le.on&&(ms=re),n.pointerType==="mouse"&&n.isTrusted&&document.body.classList.add("hands")},{passive:!0});for(let n of["#s","#explode"])te(n).addEventListener("pointerup",t=>setTimeout(()=>t.target.blur(),0));addEventListener("pointerdown",n=>{n.isTrusted&&n.target.id!=="tour"&&Yi()},!0);te("#tour").addEventListener("click",()=>{le.on?Yi():Jh()});Kh.addEventListener("click",n=>{let t=n.target.closest("button");t&&(ms=re,Yi(),t.dataset.sys?li.sys(t.dataset.sys):t.dataset.mode?li.mode(t.dataset.mode):t.dataset.view?li.view(t.dataset.view):t.dataset.tab?Pm(t.dataset.tab):["xray","thermal","start","fly"].includes(t.id)?li[t.id]():t.id==="f-thermal"?li.thermal():t.id==="f-sound"&&Rm())});te("#tour").addEventListener("click",n=>n.stopPropagation(),!0);te("#s").addEventListener("input",n=>{Yi(),li.s(Number(n.target.value))});te("#explode").addEventListener("input",n=>{Yi(),li.explode(Number(n.target.value))});var Bo=n=>{te("#keys").hidden=!n,te("#help").setAttribute("aria-expanded",n)};te("#help").addEventListener("click",()=>{Yi(),Bo(te("#keys").hidden)});gs.addEventListener("pointerdown",()=>Bo(!1));addEventListener("keydown",n=>{Yi(),!fl.key(n)&&(ye===2&&Fe.key(n,!0)||(n.key==="Escape"&&Bo(!1),!n.ctrlKey&&!n.metaKey&&!n.altKey&&n.key.toLowerCase()==="h"&&document.body.classList.toggle("clean")))});addEventListener("keyup",n=>{ye===2&&(Fe.key(n,!1),ms=re)});te("#g-again").addEventListener("click",()=>{Bo(!1),Fe.guide.again(),ye||li.fly()});var Fe=hm({$:te,onInput:()=>Yi(),sound:Rm,touring:()=>le.on,camera:n=>li.view(n?Nn===n?"chase":n:Nn==="chase"?"hero":"chase"),look:(n,t)=>{sn.az-=n*70,sn.el=Ue(sn.el+t*45*(Nn==="pilot"?-1:1),-40,80)}}),fl=dm({$:te,io:Fe.io,onInput:()=>Yi(),onOpen:()=>Bo(!1)}),qs=new Map,Yh=0;gs.addEventListener("pointerdown",n=>{qs.set(n.pointerId,[n.clientX,n.clientY]),gs.setPointerCapture(n.pointerId),gs.classList.add("drag")});gs.addEventListener("pointermove",n=>{let t=qs.get(n.pointerId);if(t&&(ms=re,qs.size===1&&(sn.az-=(n.clientX-t[0])*.28,sn.el=Ue(sn.el+(n.clientY-t[1])*.2,-40,80)),qs.set(n.pointerId,[n.clientX,n.clientY]),qs.size===2)){let[e,i]=[...qs.values()],s=Math.hypot(e[0]-i[0],e[1]-i[1]);Yh&&(sn.k=Ue(sn.k*(Yh/s),.4,2.4)),Yh=s}});for(let n of["pointerup","pointercancel"])gs.addEventListener(n,t=>{qs.delete(t.pointerId),Yh=0,gs.classList.remove("drag")});gs.addEventListener("wheel",n=>{n.preventDefault(),Yi(),sn.k=Ue(sn.k*Math.exp(n.deltaY*.0012),.4,2.4)},{passive:!1});var cl=matchMedia("(prefers-reduced-motion: reduce)"),Im=5.2,nn={t:[...Co.hero.t],az:37,el:3,d:15.5,fov:34,sx:0,sy:0,vel:{}},_m=(n,t,e,i,s)=>{let r=2/s,o=r*i,a=1/(1+o+.48*o*o+.235*o*o*o),l=n[t]-e,h=nn.vel,g=t+(n===nn?"":"t"),u=((h[g]||0)+r*l)*i;h[g]=((h[g]||0)-r*u)*a,n[t]=e+(l+u)*a},ym=new Map,bm=(n,t,e,i,s)=>{let r=`${t}`,o=n===wn?`v:${r}`:`o:${r}`,a=ym.get(o)||0,l=2/(s*.5),h=l*i,g=1/(1+h+.48*h*h+.235*h*h*h),u=n[t]-e,d=(a+l*u)*i;a=(a-l*d)*g,n[t]=e+(u+d)*g,Math.abs(n[t]-e)<8e-4&&Math.abs(a)<.004&&(n[t]=e,a=0),ym.set(o,a)},Ie={n:0,sum:0,slow:0,age:0,fps:0},J2=[45,40,32,26],K2=[46,46,46,26],rd=performance.now(),Q0=0,No=Im+.6,Yn=(n,t)=>{let e=te(n);e.textContent!==t&&(e.textContent=t)},j2=te("#ih"),Lm=Xe.camera.position.clone(),qh=(n,t,e)=>{let i=Math.hypot(n,t,e);return Xe.project(Lm.set(n/i,t/i,e/i).multiplyScalar(900).add(Xe.camera.position))},Q2=(n,t,e)=>{if(j2.style.display=t?"":"none",!t)return;let i=Fe.s,s=pl(),r=oe.lay==="wide",o=Math.min(160,(s.r-s.l)*.36,oe.h*.29),a=Ue(oe.w*(.5+e.sx),o+34,oe.w-o-34),l=Math.max(s.t+(r?78:14),oe.h*(.5+e.sy)-.281*oe.h/2/Math.tan(e.eye.fov*Math.PI/360)),h=Xe.camera.getWorldDirection(Lm).clone(),g=Math.atan2(h.z,h.x),u=qh(Math.cos(g-.16),0,Math.sin(g-.16)),d=qh(Math.cos(g+.16),0,Math.sin(g+.16));te("#ih-hz").setAttribute("d",u&&d?`M${u}L${d}`:"");let c=qh(-Math.cos(i.psi)*Math.cos(i.th),Math.sin(i.th),-Math.sin(i.psi)*Math.cos(i.th));te("#ih-n").setAttribute("transform",c?`translate(${c})`:"translate(-99)");let x=Math.hypot(i.vn,i.ve,i.vh)>2?qh(-i.vn,i.vh,-i.ve):null;te("#ih-p").setAttribute("transform",x?`translate(${x})`:"translate(-99)");let m={a:[a-o,l,`${We(n.air/.514444)} kt`],t:[a-o*.36,l,`${We(n.torque)}%`],d:[a+o*.3,l,`${String(We(n.heading)%360).padStart(3,"0")}\xB0`],h:[a+o,l,`${We(n.agl/.3048)} ft`]};for(let p in m){let v=te(`#ih-${p}`);v.setAttribute("x",m[p][0]),v.setAttribute("y",m[p][1]),v.textContent!==m[p][2]&&(v.textContent=m[p][2])}},tb=n=>{Yn("#rpm",We(n.rotor));let t=Do||ye===2&&Fe.c.power&&Fe.s.start<1&&Fe.s.ground;Yn("#scale",t?"Start-up, simulation pacing":`Rotor drawn at 1/${Math.round(yr)} speed`),t&&Yn("#scale",`Start-up, simulation pacing. Drawn at 1/${Math.round(yr)} speed`);let e=`${We(n.perEngine)} hp approx.`;Yn("#d-e1",e),Yn("#d-e2",e),Yn("#d-coll",`${We(n.coll)}%`),Yn("#d-pitch",`${n.pitch.toFixed(1)}\xB0 approx.`),Yn("#d-eng",`${We(n.engine)} rpm`),Yn("#d-inp",`${We(n.input)} rpm`),Yn("#d-tail",`${We(n.tail)} rpm`),Yn("#d-tip",`${We(n.tip)} m/s`);for(let i of["#m-e1","#m-e2"])te(i).style.width=`${Ue(n.torque/100)*100}%`;te("#m-coll").style.width=`${n.coll}%`,Yn("#v-s",Dn<=.55?`${We(n.nr)}% rpm`:`${We(n.coll)}%`),Yn("#v-x",`${We(Bn*100)}%`),(document.activeElement!==te("#s")||$i||le.on)&&(te("#s").value=Dn),te("#explode").value=Bn,ye&&Fe.draw(ye===2?n:{...n,agl:n.height,climb:0,air:0,heading:0,drift:[0,0]}),q2(n)},Io=n=>{let t=(n-rd)/1e3,e=Ue(t,0,.1);if(rd=n,re+=e,Q0++,document.hidden||t>3?Ie.sum=Ie.n=Ie.slow=0:(Ie.age+=t,Ie.sum+=t,Ie.n++),Ie.sum>=.5){if(Ie.fps=Ie.n/Ie.sum,!wm&&Ie.age>1.5&&Ln<qi.length-1&&(Ie.slow=Ie.fps<(ye?K2:J2)[Ln]?Ie.slow+1:0,Ie.slow>=(Ie.fps<15?2:3)&&(Ln=Math.min(qi.length-1,Ln+(Ie.fps<18?2:1)),ad(),Ie.age=Ie.slow=0)),Ln===qi.length-1&&Ie.age>1&&re>1){let P=vr;Ie.fps<25?vr=Math.max(.6,vr*.88):Ie.fps>38&&(vr=Math.min(1,vr*1.08)),Math.abs(vr-P)>.005&&od()}Ie.sum=Ie.n=0}if(No&&re>No&&(No=0,jh(),!ld&&!sd()&&!cl.matches?Jh():ms=re),le.on?Z2():sd()?ms=re:!No&&re-ms>k2&&!cl.matches&&Jh(),$i){let P=$i,C=Ue((re-P.t0)/P.dur);Dn=Xs(P.from,P.to,P.dur>5?C:Lo(C)),C>=1&&($i=null,P.then?.())}let i=Fe.io.poll(e);fl.open&&(fl.draw(),i.moved&&(ms=re)),ye===2&&Fe.step(e);let s=ye===2?Fe.read():fd(Dn);if(En&&re-mm>.03){mm=re;let P=Xi&&ye===2&&!s.stop;P?En.level=En.set(s):En.fade(0),!P&&En.live?(En.live=!1,setTimeout(()=>{En.live===!1&&!Xi&&En.ctx.suspend()},900)):En.live=P}let r=(P,C,D,N)=>{P[C]+=(D-P[C])*(1-Math.exp(-e/N)),Math.abs(P[C]-D)<.0015&&(P[C]=D)};r(wn,"xray",Tn.xray,.2),r(wn,"thermal",Tn.thermal,.25),bm(wn,"explode",Bn,e,.55);for(let P in wn.open)bm(wn.open,P,xe===P?1:0,e,xe===P?1.05:.6);fs=wn.explode;let o=ye?rm:xe?ds[xe].scale:pd.default;if(yr=Math.abs(Math.log(yr/o))<.004?o:yr*(o/yr)**(1-Math.exp(-e/.35)),!LIVE.still)for(let P in Zn)Zn[P]=(Zn[P]+s[P]/60*hl*e/yr)%(hl*1e3);ye&&(s.disc={a:Zn.rotor,f:ye===2?Fe.s.tf:0,r:ye===2?Fe.s.tr:0}),r(wn,"fly",ye?1:0,.35);let a=xe==="nose"?1:.25;r(j0,"az",a*26*Math.sin(re*.8),.4),r(j0,"el",a*9*Math.sin(re*.55+1),.4);let l=cl.matches?1:re/Im,h=1-Lo(l),g=l<1?Math.pow(1-l,2.2)*.6+h*.4:0,u=cl.matches?0:Ue(s.height/1.5),d={x:20*g,y:5*g+s.height+u*.05*Math.sin(re*1.1),z:-7*g,yaw:-16*g+u*.5*Math.sin(re*.5),pitch:9*g-11*Math.sin(Math.PI*Ue(l))**2*(l>.45?1:.2)*(l<1?1:0),roll:u*.6*Math.sin(re*.8)+12*Math.sin(Math.PI*Ue(l))*(l<1?1:0)},c=ye===2?Fe.place():null,f=xe?ds[xe].cam:Nn==="hero"&&oe.lay==="tall"?Zp:V2(Nn),x=re-(xe?Tm:Uo),m=Ue(1.5/(oe.w/oe.h),1,3.4),p=pl(),v=oe.h/2/Math.tan(f.fov*Math.PI/360),y={sx:((p.l+p.r)/2-oe.w/2)/oe.w,sy:((p.t+p.b)/2-oe.h/2)/oe.h},_;if(xe&&f.fit){let P={...p,t:p.t+44};_=ps(f,P,0,!1)}else if(xe)_={d:f.d*(oe.h/900)/Math.min(1.15,(p.r-p.l)/1010,(p.b-p.t)/620),sx:0,sy:0};else if(Nn==="chase"||Nn==="pilot"){let P=ps(f,p,0,!1);_={...P,d:Math.max(P.d*1.16,14.6*v/(.8*(p.r-p.l)))}}else{if(_=ps(f,p,0,!1),Bn>.02){let P=ps(f,p,1,!0);_={d:Xs(_.d,P.d*1.05,Bn),sx:Xs(_.sx,P.sx,Bn),sy:Xs(_.sy,P.sy,Bn)}}ye&&(_={..._,d:_.d*1.2})}let b={az:f.az+sn.az+(c?c.yaw:0)+(xe?0:fs*(cl.matches?0:13)*Math.max(0,re-(Io.ex||re))),el:Ue(f.el+sn.el+fs*9,-12,88),d:_.d*sn.k*(1-(f.push||0)*Lo(x/4)),fov:f.fov,sx:y.sx+_.sx,sy:y.sy+_.sy};fs>.02?Io.ex??=re:Io.ex&&(Io.ex=null,nn.az=f.az+fm(nn.az-f.az)),b.az=nn.az+fm(b.az-nn.az);let S=xe?.75:.9;for(let P of["az","el","d","fov","sx","sy"])_m(nn,P,b[P],e,S);for(let P=0;P<3;P++)_m(nn.t,P,f.t[P]+(P===1?fs*Em:P===0?fs*(xe?0:.9):0),e,S);let E=c?{...nn,t:[nn.t[0]+Ue(s.drift[0]*.1,-2,4),nn.t[1]-Ue(s.climb*.12,-.6,.6),nn.t[2]+Ue(s.drift[1]*.1,-2,2)]}:{...nn,t:[nn.t[0]-d.x*.86,nn.t[1]-(d.y-s.height)*.86,nn.t[2]-d.z*.86]};c&&Nn==="pilot"&&(sn.az=Ue(sn.az,-130,130),E.eye={p:f.eye,az:-sn.az,el:-sn.el-6,fov:Ue(62*sn.k*Xs(1,1.25,Ue(m-1)),28,88)});let M={};if(wn.xray>.02)for(let P of z0)M[P]=wn.xray;else if(xe)for(let P of ds[xe].work)M[P]=wn.open[xe];let w=xe&&Oo!=="open"?{sys:xe,hide:Oo==="hide"}:null;Xe.frame({m:s,ph:Zn,open:wn.open,explode:fs,cut:0,xray:wn.xray,thermal:wn.thermal,work:M,slew:j0,seat:!!E.eye,flight:c||d,solo:w,fly:wn.fly,wash:c?Fe.wash():null,box:c?Fe.box():null},E),Q2(s,!!E.eye,E),(Q0%qi[Ln].every===0||Q0<3)&&tb(s),br.length&&X2(s,Lo((x-1)/.5)),xm.style.opacity=le.on?1:0,xm.style.transform=`translate(${le.pos[0]}px,${le.pos[1]}px)`;let R=(re-(le.ring??-9))/.5;nd.style.opacity=R<1?1-R:0,nd.style.scale=String(.4+Math.min(1,R)*.8),window.SIM_SHOWN||(dl(1),ci.classList.add("gone"),setTimeout(()=>ci.remove(),700),window.SIM_SHOWN=!0,dispatchEvent(new Event("simframe")),setTimeout(Am,1500)),requestAnimationFrame(Io)};document.body.dataset.tab="parts";jh();wi();dl(.45,"Warming the shaders");await Mm();await H2;{let n=!1,t=lp(Xe.renderer,Xe.composer,Xe.scene,Xe.camera).catch(()=>{}).then(()=>{n=!0}),e=()=>Xe.renderer.info.programs||[];for(;!n;){let i=e(),s=i.filter(r=>r.isReady?.()??!0).length;dl(.45+.5*(i.length?s/i.length:0)),await Promise.race([t,new Promise(r=>setTimeout(r,60))])}dl(.97)}window.LIVE={still:!1,st:Xe,cam:nn,act:li,get T(){return re},get tier(){return Ln},get fps(){return Ie.fps},get tour(){return le.on},get s(){return Dn},get sys(){return xe},get step(){return le.i},get explode(){return fs},get flying(){return ye},get free(){return pl()},get lay(){return oe.lay},box(){let n=[1e9,1e9,-1e9,-1e9];for(let t of Xe.craft.hull(fs)){let e=Xe.project(t.applyMatrix4(Xe.craft.root.matrixWorld));e&&(n[0]=Math.min(n[0],e[0]),n[1]=Math.min(n[1],e[1]),n[2]=Math.max(n[2],e[0]),n[3]=Math.max(n[3],e[1]))}return n},get busy(){return sd()},pilot:Fe,setup:fl,get sound(){return En},get soundOn(){return Xi}};rd=performance.now();requestAnimationFrame(Io);
