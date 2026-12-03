import{a as fe,b as Vd,c as Hd,d as Gd}from"./chunk-5IIDW4I3.js";var wf=0,yu=1,Ef=2;var Ji=1,fc=2,Hr=3,ws=0,An=1,He=2,Ge=0,Gr=1,bu=2,Mu=3,Su=4,Wr=5;var Zn=100,Tf=101,Af=102,pc=103,Rf=104,Gs=200,pa=201,Cf=202,Pf=203,wu=204,Eu=205,ma=206,If=207,ga=208,Lf=209,Df=210,Nf=211,Uf=212,Ff=213,Of=214,Rl=0,Cl=1,Pl=2,wr=3,Il=4,Ll=5,Dl=6,Nl=7,mc=0,Bf=1,kf=2,ci=0,xa=1,va=2,_a=3,ya=4,ba=5,Ma=6,Ws=7;var Tu=300,Es=301,Xs=302,gc=303,xc=304,Sa=306,Ln=1e3,bi=1001,Ul=1002,ze=1003,zf=1004;var wa=1005;var Ye=1006,vc=1007;var Ri=1008;var fn=1009,Au=1010,Ru=1011,Xr=1012,_c=1013,hi=1014,ui=1015,nn=1016,yc=1017,bc=1018,Ts=1020,Cu=35902,Pu=35899,Iu=1021,Lu=1022,pn=1023,Mi=1026,Ci=1027,Du=1028,Mc=1029,As=1030,Sc=1031;var wc=1033,Ea=33776,Ta=33777,Aa=33778,Ra=33779,Ec=35840,Tc=35841,Ac=35842,Rc=35843,Cc=36196,Pc=37492,Ic=37496,Lc=37488,Dc=37489,Ca=37490,Nc=37491,Uc=37808,Fc=37809,Oc=37810,Bc=37811,kc=37812,zc=37813,Vc=37814,Hc=37815,Gc=37816,Wc=37817,Xc=37818,qc=37819,$c=37820,Yc=37821,Zc=36492,Jc=36494,Kc=36495,jc=36283,Qc=36284,Pa=36285,th=36286;var Lo=2300,Fl=2301,El=2302,cu=2303,hu=2400,uu=2401,du=2402;var Vf=3200;var qr=0,Hf=1,Ki="",On="srgb",Do="srgb-linear",No="linear",ye="srgb";var Tl=7680;var Gf=519,Wf=512,Xf=513,qf=514,eh=515,$f=516,Yf=517,nh=518,Zf=519,Jf=35044;var Nu="300 es",ai=2e3,Er=2001;function jp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Qp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Uo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Kf(){let n=Uo("canvas");return n.style.display="block",n}var Wd={},Tr=null;function Uu(...n){let t="THREE."+n.shift();Tr?Tr("log",t,...n):console.log(t,...n)}function jf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Kt(...n){n=jf(n);let t="THREE."+n.shift();if(Tr)Tr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Qt(...n){n=jf(n);let t="THREE."+n.shift();if(Tr)Tr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function zs(...n){let t=n.join(" ");t in Wd||(Wd[t]=!0,Kt(...n))}function Qf(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var t0={[Rl]:Cl,[Pl]:Dl,[Il]:Nl,[wr]:Ll,[Cl]:Rl,[Dl]:Pl,[Nl]:Il,[Ll]:wr},Si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Al=Math.PI/180,Ol=180/Math.PI;function $r(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function le(n,t,e){return Math.max(t,Math.min(e,n))}function tm(n,t){return(n%t+t)%t}function Fh(n,t,e){return(1-e)*n+e*t}function So(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Pn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var ut=class n{static{n.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},on=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let l=i[r+0],c=i[r+1],d=i[r+2],g=i[r+3],x=s[o+0],f=s[o+1],v=s[o+2],S=s[o+3];if(g!==S||l!==x||c!==f||d!==v){let u=l*x+c*f+d*v+g*S;u<0&&(x=-x,f=-f,v=-v,S=-S,u=-u);let h=1-a;if(u<.9995){let p=Math.acos(u),m=Math.sin(p);h=Math.sin(h*p)/m,a=Math.sin(a*p)/m,l=l*h+x*a,c=c*h+f*a,d=d*h+v*a,g=g*h+S*a}else{l=l*h+x*a,c=c*h+f*a,d=d*h+v*a,g=g*h+S*a;let p=1/Math.sqrt(l*l+c*c+d*d+g*g);l*=p,c*=p,d*=p,g*=p}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=g}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],d=i[r+3],g=s[o],x=s[o+1],f=s[o+2],v=s[o+3];return t[e]=a*v+d*g+l*f-c*x,t[e+1]=l*v+d*x+c*g-a*f,t[e+2]=c*v+d*f+a*x-l*g,t[e+3]=d*v-a*g-l*x-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),d=a(r/2),g=a(s/2),x=l(i/2),f=l(r/2),v=l(s/2);switch(o){case"XYZ":this._x=x*d*g+c*f*v,this._y=c*f*g-x*d*v,this._z=c*d*v+x*f*g,this._w=c*d*g-x*f*v;break;case"YXZ":this._x=x*d*g+c*f*v,this._y=c*f*g-x*d*v,this._z=c*d*v-x*f*g,this._w=c*d*g+x*f*v;break;case"ZXY":this._x=x*d*g-c*f*v,this._y=c*f*g+x*d*v,this._z=c*d*v+x*f*g,this._w=c*d*g-x*f*v;break;case"ZYX":this._x=x*d*g-c*f*v,this._y=c*f*g+x*d*v,this._z=c*d*v-x*f*g,this._w=c*d*g+x*f*v;break;case"YZX":this._x=x*d*g+c*f*v,this._y=c*f*g+x*d*v,this._z=c*d*v-x*f*g,this._w=c*d*g-x*f*v;break;case"XZY":this._x=x*d*g-c*f*v,this._y=c*f*g-x*d*v,this._z=c*d*v+x*f*g,this._w=c*d*g+x*f*v;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],d=e[6],g=e[10],x=i+a+g;if(x>0){let f=.5/Math.sqrt(x+1);this._w=.25/f,this._x=(d-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(i>a&&i>g){let f=2*Math.sqrt(1+i-a-g);this._w=(d-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>g){let f=2*Math.sqrt(1+a-i-g);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+d)/f}else{let f=2*Math.sqrt(1+g-i-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,d=e._w;return this._x=i*d+o*a+r*c-s*l,this._y=r*d+o*l+s*a-i*c,this._z=s*d+o*c+i*l-r*a,this._w=o*d-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{static{n.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),d=2*(a*e-s*r),g=2*(s*i-o*e);return this.x=e+l*c+o*g-a*d,this.y=i+l*d+a*c-s*g,this.z=r+l*g+s*d-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Oh.copy(this).projectOnVector(t),this.sub(Oh)}reflect(t){return this.sub(Oh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oh=new F,Xd=new on,te=class n{static{n.prototype.isMatrix3=!0}constructor(t,e,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c)}set(t,e,i,r,s,o,a,l,c){let d=this.elements;return d[0]=t,d[1]=r,d[2]=a,d[3]=e,d[4]=s,d[5]=l,d[6]=i,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],d=i[4],g=i[7],x=i[2],f=i[5],v=i[8],S=r[0],u=r[3],h=r[6],p=r[1],m=r[4],_=r[7],y=r[2],b=r[5],w=r[8];return s[0]=o*S+a*p+l*y,s[3]=o*u+a*m+l*b,s[6]=o*h+a*_+l*w,s[1]=c*S+d*p+g*y,s[4]=c*u+d*m+g*b,s[7]=c*h+d*_+g*w,s[2]=x*S+f*p+v*y,s[5]=x*u+f*m+v*b,s[8]=x*h+f*_+v*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8];return e*o*d-e*a*c-i*s*d+i*a*l+r*s*c-r*o*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],g=d*o-a*c,x=a*l-d*s,f=c*s-o*l,v=e*g+i*x+r*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/v;return t[0]=g*S,t[1]=(r*c-d*i)*S,t[2]=(a*i-r*o)*S,t[3]=x*S,t[4]=(d*e-r*l)*S,t[5]=(r*s-a*e)*S,t[6]=f*S,t[7]=(i*l-c*e)*S,t[8]=(o*e-i*s)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return zs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bh.makeScale(t,e)),this}rotate(t){return zs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bh.makeRotation(-t)),this}translate(t,e){return zs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Bh=new te,qd=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$d=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function em(){let n={enabled:!0,workingColorSpace:Do,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ye&&(r.r=Yi(r.r),r.g=Yi(r.g),r.b=Yi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(r.r=Sr(r.r),r.g=Sr(r.g),r.b=Sr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ki?No:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return zs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return zs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Do]:{primaries:t,whitePoint:i,transfer:No,toXYZ:qd,fromXYZ:$d,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:On},outputColorSpaceConfig:{drawingBufferColorSpace:On}},[On]:{primaries:t,whitePoint:i,transfer:ye,toXYZ:qd,fromXYZ:$d,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:On}}}),n}var he=em();function Yi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Sr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var hr,Bl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{hr===void 0&&(hr=Uo("canvas")),hr.width=t.width,hr.height=t.height;let r=hr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=hr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Uo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Yi(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Yi(e[i]/255)*255):e[i]=Yi(e[i]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},nm=0,Ar=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=$r(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(kh(r[o].image)):s.push(kh(r[o]))}else s=kh(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function kh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var im=0,zh=new F,Tn=class n extends Si{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=bi,r=bi,s=Ye,o=Ri,a=pn,l=fn,c=n.DEFAULT_ANISOTROPY,d=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=$r(),this.name="",this.source=new Ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(zh).x}get height(){return this.source.getSize(zh).y}get depth(){return this.source.getSize(zh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ln:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case Ul:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ln:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case Ul:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Tu;Tn.DEFAULT_ANISOTROPY=1;var we=class n{static{n.prototype.isVector4=!0}constructor(t=0,e=0,i=0,r=1){this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,l=t.elements,c=l[0],d=l[4],g=l[8],x=l[1],f=l[5],v=l[9],S=l[2],u=l[6],h=l[10];if(Math.abs(d-x)<.01&&Math.abs(g-S)<.01&&Math.abs(v-u)<.01){if(Math.abs(d+x)<.1&&Math.abs(g+S)<.1&&Math.abs(v+u)<.1&&Math.abs(c+f+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let m=(c+1)/2,_=(f+1)/2,y=(h+1)/2,b=(d+x)/4,w=(g+S)/4,M=(v+u)/4;return m>_&&m>y?m<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(m),r=b/i,s=w/i):_>y?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=b/r,s=M/r):y<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),i=w/s,r=M/s),this.set(i,r,s,e),this}let p=Math.sqrt((u-v)*(u-v)+(g-S)*(g-S)+(x-d)*(x-d));return Math.abs(p)<.001&&(p=1),this.x=(u-v)/p,this.y=(g-S)/p,this.z=(x-d)/p,this.w=Math.acos((c+f+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kl=class extends Si{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let r={width:t,height:e,depth:i.depth},s=new Tn(r),o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Ar(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ve=class extends kl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Fo=class extends Tn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=ze,this.minFilter=ze,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zl=class extends Tn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=ze,this.minFilter=ze,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Jt=class n{static{n.prototype.isMatrix4=!0}constructor(t,e,i,r,s,o,a,l,c,d,g,x,f,v,S,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c,d,g,x,f,v,S,u)}set(t,e,i,r,s,o,a,l,c,d,g,x,f,v,S,u){let h=this.elements;return h[0]=t,h[4]=e,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=d,h[10]=g,h[14]=x,h[3]=f,h[7]=v,h[11]=S,h[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,r=1/ur.setFromMatrixColumn(t,0).length(),s=1/ur.setFromMatrixColumn(t,1).length(),o=1/ur.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),d=Math.cos(s),g=Math.sin(s);if(t.order==="XYZ"){let x=o*d,f=o*g,v=a*d,S=a*g;e[0]=l*d,e[4]=-l*g,e[8]=c,e[1]=f+v*c,e[5]=x-S*c,e[9]=-a*l,e[2]=S-x*c,e[6]=v+f*c,e[10]=o*l}else if(t.order==="YXZ"){let x=l*d,f=l*g,v=c*d,S=c*g;e[0]=x+S*a,e[4]=v*a-f,e[8]=o*c,e[1]=o*g,e[5]=o*d,e[9]=-a,e[2]=f*a-v,e[6]=S+x*a,e[10]=o*l}else if(t.order==="ZXY"){let x=l*d,f=l*g,v=c*d,S=c*g;e[0]=x-S*a,e[4]=-o*g,e[8]=v+f*a,e[1]=f+v*a,e[5]=o*d,e[9]=S-x*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let x=o*d,f=o*g,v=a*d,S=a*g;e[0]=l*d,e[4]=v*c-f,e[8]=x*c+S,e[1]=l*g,e[5]=S*c+x,e[9]=f*c-v,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let x=o*l,f=o*c,v=a*l,S=a*c;e[0]=l*d,e[4]=S-x*g,e[8]=v*g+f,e[1]=g,e[5]=o*d,e[9]=-a*d,e[2]=-c*d,e[6]=f*g+v,e[10]=x-S*g}else if(t.order==="XZY"){let x=o*l,f=o*c,v=a*l,S=a*c;e[0]=l*d,e[4]=-g,e[8]=c*d,e[1]=x*g+S,e[5]=o*d,e[9]=f*g-v,e[2]=v*g-f,e[6]=a*d,e[10]=S*g+x}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sm,t,rm)}lookAt(t,e,i){let r=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),ds.crossVectors(i,Un),ds.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),ds.crossVectors(i,Un)),ds.normalize(),Ka.crossVectors(Un,ds),r[0]=ds.x,r[4]=Ka.x,r[8]=Un.x,r[1]=ds.y,r[5]=Ka.y,r[9]=Un.y,r[2]=ds.z,r[6]=Ka.z,r[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],d=i[1],g=i[5],x=i[9],f=i[13],v=i[2],S=i[6],u=i[10],h=i[14],p=i[3],m=i[7],_=i[11],y=i[15],b=r[0],w=r[4],M=r[8],E=r[12],C=r[1],I=r[5],P=r[9],U=r[13],N=r[2],B=r[6],q=r[10],Y=r[14],W=r[3],L=r[7],k=r[11],z=r[15];return s[0]=o*b+a*C+l*N+c*W,s[4]=o*w+a*I+l*B+c*L,s[8]=o*M+a*P+l*q+c*k,s[12]=o*E+a*U+l*Y+c*z,s[1]=d*b+g*C+x*N+f*W,s[5]=d*w+g*I+x*B+f*L,s[9]=d*M+g*P+x*q+f*k,s[13]=d*E+g*U+x*Y+f*z,s[2]=v*b+S*C+u*N+h*W,s[6]=v*w+S*I+u*B+h*L,s[10]=v*M+S*P+u*q+h*k,s[14]=v*E+S*U+u*Y+h*z,s[3]=p*b+m*C+_*N+y*W,s[7]=p*w+m*I+_*B+y*L,s[11]=p*M+m*P+_*q+y*k,s[15]=p*E+m*U+_*Y+y*z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],d=t[2],g=t[6],x=t[10],f=t[14],v=t[3],S=t[7],u=t[11],h=t[15],p=l*f-c*x,m=a*f-c*g,_=a*x-l*g,y=o*f-c*d,b=o*x-l*d,w=o*g-a*d;return e*(S*p-u*m+h*_)-i*(v*p-u*y+h*b)+r*(v*m-S*y+h*w)-s*(v*_-S*b+u*w)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[1],o=t[5],a=t[9],l=t[2],c=t[6],d=t[10];return e*(o*d-a*c)-i*(s*d-a*l)+r*(s*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],g=t[9],x=t[10],f=t[11],v=t[12],S=t[13],u=t[14],h=t[15],p=e*a-i*o,m=e*l-r*o,_=e*c-s*o,y=i*l-r*a,b=i*c-s*a,w=r*c-s*l,M=d*S-g*v,E=d*u-x*v,C=d*h-f*v,I=g*u-x*S,P=g*h-f*S,U=x*h-f*u,N=p*U-m*P+_*I+y*C-b*E+w*M;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/N;return t[0]=(a*U-l*P+c*I)*B,t[1]=(r*P-i*U-s*I)*B,t[2]=(S*w-u*b+h*y)*B,t[3]=(x*b-g*w-f*y)*B,t[4]=(l*C-o*U-c*E)*B,t[5]=(e*U-r*C+s*E)*B,t[6]=(u*_-v*w-h*m)*B,t[7]=(d*w-x*_+f*m)*B,t[8]=(o*P-a*C+c*M)*B,t[9]=(i*C-e*P-s*M)*B,t[10]=(v*b-S*_+h*p)*B,t[11]=(g*_-d*b-f*p)*B,t[12]=(a*E-o*I-l*M)*B,t[13]=(e*I-i*E+r*M)*B,t[14]=(S*m-v*y-u*p)*B,t[15]=(d*y-g*m+x*p)*B,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,d=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,d*a+i,d*l-r*o,0,c*l-r*a,d*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,d=o+o,g=a+a,x=s*c,f=s*d,v=s*g,S=o*d,u=o*g,h=a*g,p=l*c,m=l*d,_=l*g,y=i.x,b=i.y,w=i.z;return r[0]=(1-(S+h))*y,r[1]=(f+_)*y,r[2]=(v-m)*y,r[3]=0,r[4]=(f-_)*b,r[5]=(1-(x+h))*b,r[6]=(u+p)*b,r[7]=0,r[8]=(v+m)*w,r[9]=(u-p)*w,r[10]=(1-(x+S))*w,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let o=ur.set(r[0],r[1],r[2]).length(),a=ur.set(r[4],r[5],r[6]).length(),l=ur.set(r[8],r[9],r[10]).length();s<0&&(o=-o),ii.copy(this);let c=1/o,d=1/a,g=1/l;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=d,ii.elements[5]*=d,ii.elements[6]*=d,ii.elements[8]*=g,ii.elements[9]*=g,ii.elements[10]*=g,e.setFromRotationMatrix(ii),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,r,s,o,a=ai,l=!1){let c=this.elements,d=2*s/(e-t),g=2*s/(i-r),x=(e+t)/(e-t),f=(i+r)/(i-r),v,S;if(l)v=s/(o-s),S=o*s/(o-s);else if(a===ai)v=-(o+s)/(o-s),S=-2*o*s/(o-s);else if(a===Er)v=-o/(o-s),S=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=x,c[12]=0,c[1]=0,c[5]=g,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=ai,l=!1){let c=this.elements,d=2/(e-t),g=2/(i-r),x=-(e+t)/(e-t),f=-(i+r)/(i-r),v,S;if(l)v=1/(o-s),S=o/(o-s);else if(a===ai)v=-2/(o-s),S=-(o+s)/(o-s);else if(a===Er)v=-1/(o-s),S=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=0,c[12]=x,c[1]=0,c[5]=g,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=v,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ur=new F,ii=new Jt,sm=new F(0,0,0),rm=new F(1,1,1),ds=new F,Ka=new F,Un=new F,Yd=new Jt,Zd=new on,an=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],d=r[9],g=r[2],x=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(x,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-g,s),this._z=0);break;case"ZXY":this._x=Math.asin(le(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-g,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-le(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(x,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-g,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(x,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Yd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zd.setFromEuler(this),this.setFromQuaternion(Zd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var Oo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},om=0,Jd=new F,dr=new on,Hi=new Jt,ja=new F,wo=new F,am=new F,lm=new on,Kd=new F(1,0,0),jd=new F(0,1,0),Qd=new F(0,0,1),tf={type:"added"},cm={type:"removed"},fr={type:"childadded",child:null},Vh={type:"childremoved",child:null},en=class n extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=$r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new an,i=new on,r=new F(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Jt},normalMatrix:{value:new te}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.multiply(dr),this}rotateOnWorldAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.premultiply(dr),this}rotateX(t){return this.rotateOnAxis(Kd,t)}rotateY(t){return this.rotateOnAxis(jd,t)}rotateZ(t){return this.rotateOnAxis(Qd,t)}translateOnAxis(t,e){return Jd.copy(t).applyQuaternion(this.quaternion),this.position.add(Jd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kd,t)}translateY(t){return this.translateOnAxis(jd,t)}translateZ(t){return this.translateOnAxis(Qd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ja.copy(t):ja.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(wo,ja,this.up):Hi.lookAt(ja,wo,this.up),this.quaternion.setFromRotationMatrix(Hi),r&&(Hi.extractRotation(r.matrixWorld),dr.setFromRotationMatrix(Hi),this.quaternion.premultiply(dr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tf),fr.child=t,this.dispatchEvent(fr),fr.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cm),Vh.child=t,this.dispatchEvent(Vh),Vh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tf),fr.child=t,this.dispatchEvent(fr),fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,t,am),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,lm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*r,s[13]+=i-s[1]*e-s[5]*i-s[9]*r,s[14]+=r-s[2]*e-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let g=l[c];s(t.shapes,g)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),d=o(t.images),g=o(t.shapes),x=o(t.skeletons),f=o(t.animations),v=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),g.length>0&&(i.shapes=g),x.length>0&&(i.skeletons=x),f.length>0&&(i.animations=f),v.length>0&&(i.nodes=v)}return i.object=r,i;function o(a){let l=[];for(let c in a){let d=a[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};en.DEFAULT_UP=new F(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},hm={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new En,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new En,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new En,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let S of t.hand.values()){let u=e.getJointPose(S,i),h=this._getHandJoint(c,S);u!==null&&(h.matrix.fromArray(u.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=u.radius),h.visible=u!==null}let d=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],x=d.position.distanceTo(g.position),f=.02,v=.005;c.inputState.pinching&&x>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&x<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hm)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new En;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},e0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},Qa={h:0,s:0,l:0};function Hh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Nt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=On){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=he.workingColorSpace){if(t=tm(t,1),e=le(e,0,1),i=le(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Hh(o,s,t+1/3),this.g=Hh(o,s,t),this.b=Hh(o,s,t-1/3)}return he.colorSpaceToWorking(this,r),this}setStyle(t,e=On){function i(s){s!==void 0&&parseFloat(s)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=On){let i=e0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}copyLinearToSRGB(t){return this.r=Sr(t.r),this.g=Sr(t.g),this.b=Sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=On){return he.workingToColorSpace(un.copy(this),t),Math.round(le(un.r*255,0,255))*65536+Math.round(le(un.g*255,0,255))*256+Math.round(le(un.b*255,0,255))}getHexString(t=On){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(un.copy(this),e);let i=un.r,r=un.g,s=un.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,d=(a+o)/2;if(a===o)l=0,c=0;else{let g=o-a;switch(c=d<=.5?g/(o+a):g/(2-o-a),o){case i:l=(r-s)/g+(r<s?6:0);break;case r:l=(s-i)/g+2;break;case s:l=(i-r)/g+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=On){he.workingToColorSpace(un.copy(this),t);let e=un.r,i=un.g,r=un.b;return t!==On?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(fs),this.setHSL(fs.h+t,fs.s+e,fs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(fs),t.getHSL(Qa);let i=Fh(fs.h,Qa.h,e),r=Fh(fs.s,Qa.s,e),s=Fh(fs.l,Qa.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Nt;Nt.NAMES=e0;var xs=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},si=new F,Gi=new F,Gh=new F,Wi=new F,pr=new F,mr=new F,ef=new F,Wh=new F,Xh=new F,qh=new F,$h=new we,Yh=new we,Zh=new we,$i=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),si.subVectors(t,e),r.cross(si);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){si.subVectors(r,e),Gi.subVectors(i,e),Gh.subVectors(t,e);let o=si.dot(si),a=si.dot(Gi),l=si.dot(Gh),c=Gi.dot(Gi),d=Gi.dot(Gh),g=o*c-a*a;if(g===0)return s.set(0,0,0),null;let x=1/g,f=(c*l-a*d)*x,v=(o*d-a*l)*x;return s.set(1-f-v,v,f)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(t,e,i,r,s,o,a,l){return this.getBarycoord(t,e,i,r,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Wi.x),l.addScaledVector(o,Wi.y),l.addScaledVector(a,Wi.z),l)}static getInterpolatedAttribute(t,e,i,r,s,o){return $h.setScalar(0),Yh.setScalar(0),Zh.setScalar(0),$h.fromBufferAttribute(t,e),Yh.fromBufferAttribute(t,i),Zh.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector($h,s.x),o.addScaledVector(Yh,s.y),o.addScaledVector(Zh,s.z),o}static isFrontFacing(t,e,i,r){return si.subVectors(i,e),Gi.subVectors(t,e),si.cross(Gi).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),si.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;pr.subVectors(r,i),mr.subVectors(s,i),Wh.subVectors(t,i);let l=pr.dot(Wh),c=mr.dot(Wh);if(l<=0&&c<=0)return e.copy(i);Xh.subVectors(t,r);let d=pr.dot(Xh),g=mr.dot(Xh);if(d>=0&&g<=d)return e.copy(r);let x=l*g-d*c;if(x<=0&&l>=0&&d<=0)return o=l/(l-d),e.copy(i).addScaledVector(pr,o);qh.subVectors(t,s);let f=pr.dot(qh),v=mr.dot(qh);if(v>=0&&f<=v)return e.copy(s);let S=f*c-l*v;if(S<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(i).addScaledVector(mr,a);let u=d*v-f*g;if(u<=0&&g-d>=0&&f-v>=0)return ef.subVectors(s,r),a=(g-d)/(g-d+(f-v)),e.copy(r).addScaledVector(ef,a);let h=1/(u+S+x);return o=S*h,a=x*h,e.copy(i).addScaledVector(pr,o).addScaledVector(mr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vs=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ri):ri.fromBufferAttribute(s,o),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),tl.copy(i.boundingBox)),tl.applyMatrix4(t.matrixWorld),this.union(tl)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Eo),el.subVectors(this.max,Eo),gr.subVectors(t.a,Eo),xr.subVectors(t.b,Eo),vr.subVectors(t.c,Eo),ps.subVectors(xr,gr),ms.subVectors(vr,xr),Us.subVectors(gr,vr);let e=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Us.z,Us.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Us.z,0,-Us.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Us.y,Us.x,0];return!Jh(e,gr,xr,vr,el)||(e=[1,0,0,0,1,0,0,0,1],!Jh(e,gr,xr,vr,el))?!1:(nl.crossVectors(ps,ms),e=[nl.x,nl.y,nl.z],Jh(e,gr,xr,vr,el))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xi=[new F,new F,new F,new F,new F,new F,new F,new F],ri=new F,tl=new vs,gr=new F,xr=new F,vr=new F,ps=new F,ms=new F,Us=new F,Eo=new F,el=new F,nl=new F,Fs=new F;function Jh(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Fs.fromArray(n,s);let a=r.x*Math.abs(Fs.x)+r.y*Math.abs(Fs.y)+r.z*Math.abs(Fs.z),l=t.dot(Fs),c=e.dot(Fs),d=i.dot(Fs);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}var qe=new F,il=new ut,um=0,In=class extends Si{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:um++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Jf,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)il.fromBufferAttribute(this,e),il.applyMatrix3(t),this.setXY(e,il.x,il.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=So(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Pn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=So(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=So(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=So(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=So(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Pn(e,this.array),i=Pn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=Pn(e,this.array),i=Pn(i,this.array),r=Pn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=Pn(e,this.array),i=Pn(i,this.array),r=Pn(r,this.array),s=Pn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Bo=class extends In{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ko=class extends In{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Wt=class extends In{constructor(t,e,i){super(new Float32Array(t),e,i)}},dm=new vs,To=new F,Kh=new F,_s=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):dm.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;To.subVectors(t,this.center);let e=To.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(To,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(To.copy(t.center).add(Kh)),this.expandByPoint(To.copy(t.center).sub(Kh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fm=0,Yn=new Jt,jh=new en,_r=new F,Fn=new vs,Ao=new vs,tn=new F,me=class n extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=$r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jp(t)?ko:Bo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new te().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Yn.makeRotationFromQuaternion(t),this.applyMatrix4(Yn),this}rotateX(t){return Yn.makeRotationX(t),this.applyMatrix4(Yn),this}rotateY(t){return Yn.makeRotationY(t),this.applyMatrix4(Yn),this}rotateZ(t){return Yn.makeRotationZ(t),this.applyMatrix4(Yn),this}translate(t,e,i){return Yn.makeTranslation(t,e,i),this.applyMatrix4(Yn),this}scale(t,e,i){return Yn.makeScale(t,e,i),this.applyMatrix4(Yn),this}lookAt(t){return jh.lookAt(t),jh.updateMatrix(),this.applyMatrix4(jh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];Fn.setFromBufferAttribute(s),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Ao.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Fn.min,Ao.min),Fn.expandByPoint(tn),tn.addVectors(Fn.max,Ao.max),Fn.expandByPoint(tn)):(Fn.expandByPoint(Ao.min),Fn.expandByPoint(Ao.max))}Fn.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)tn.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(tn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)tn.fromBufferAttribute(a,c),l&&(_r.fromBufferAttribute(t,c),tn.add(_r)),r=Math.max(r,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new In(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let M=0;M<i.count;M++)a[M]=new F,l[M]=new F;let c=new F,d=new F,g=new F,x=new ut,f=new ut,v=new ut,S=new F,u=new F;function h(M,E,C){c.fromBufferAttribute(i,M),d.fromBufferAttribute(i,E),g.fromBufferAttribute(i,C),x.fromBufferAttribute(s,M),f.fromBufferAttribute(s,E),v.fromBufferAttribute(s,C),d.sub(c),g.sub(c),f.sub(x),v.sub(x);let I=1/(f.x*v.y-v.x*f.y);isFinite(I)&&(S.copy(d).multiplyScalar(v.y).addScaledVector(g,-f.y).multiplyScalar(I),u.copy(g).multiplyScalar(f.x).addScaledVector(d,-v.x).multiplyScalar(I),a[M].add(S),a[E].add(S),a[C].add(S),l[M].add(u),l[E].add(u),l[C].add(u))}let p=this.groups;p.length===0&&(p=[{start:0,count:t.count}]);for(let M=0,E=p.length;M<E;++M){let C=p[M],I=C.start,P=C.count;for(let U=I,N=I+P;U<N;U+=3)h(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let m=new F,_=new F,y=new F,b=new F;function w(M){y.fromBufferAttribute(r,M),b.copy(y);let E=a[M];m.copy(E),m.sub(y.multiplyScalar(y.dot(E))).normalize(),_.crossVectors(b,E);let I=_.dot(l[M])<0?-1:1;o.setXYZW(M,m.x,m.y,m.z,I)}for(let M=0,E=p.length;M<E;++M){let C=p[M],I=C.start,P=C.count;for(let U=I,N=I+P;U<N;U+=3)w(t.getX(U+0)),w(t.getX(U+1)),w(t.getX(U+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new In(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let x=0,f=i.count;x<f;x++)i.setXYZ(x,0,0,0);let r=new F,s=new F,o=new F,a=new F,l=new F,c=new F,d=new F,g=new F;if(t)for(let x=0,f=t.count;x<f;x+=3){let v=t.getX(x+0),S=t.getX(x+1),u=t.getX(x+2);r.fromBufferAttribute(e,v),s.fromBufferAttribute(e,S),o.fromBufferAttribute(e,u),d.subVectors(o,s),g.subVectors(r,s),d.cross(g),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,u),a.add(d),l.add(d),c.add(d),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(u,c.x,c.y,c.z)}else for(let x=0,f=e.count;x<f;x+=3)r.fromBufferAttribute(e,x+0),s.fromBufferAttribute(e,x+1),o.fromBufferAttribute(e,x+2),d.subVectors(o,s),g.subVectors(r,s),d.cross(g),i.setXYZ(x+0,d.x,d.y,d.z),i.setXYZ(x+1,d.x,d.y,d.z),i.setXYZ(x+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,l){let c=a.array,d=a.itemSize,g=a.normalized,x=new c.constructor(l.length*d),f=0,v=0;for(let S=0,u=l.length;S<u;S++){a.isInterleavedBufferAttribute?f=l[S]*a.data.stride+a.offset:f=l[S]*d;for(let h=0;h<d;h++)x[v++]=c[f++]}return new In(x,d,g)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,i);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let d=0,g=c.length;d<g;d++){let x=c[d],f=t(x,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let g=0,x=c.length;g<x;g++){let f=c[g];d.push(f.toJSON(t.data))}d.length>0&&(r[l]=d,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let c in r){let d=r[c];this.setAttribute(c,d.clone(e))}let s=t.morphAttributes;for(let c in s){let d=[],g=s[c];for(let x=0,f=g.length;x<f;x++)d.push(g[x].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,d=o.length;c<d;c++){let g=o[c];this.addGroup(g.start,g.count,g.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Qh=new F,pm=new F,mm=new te,oi=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=Qh.subVectors(i,e).cross(pm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let r=t.delta(Qh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(r,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||mm.getNormalMatrix(t),r=this.coplanarPoint(Qh).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},gm=0,Bn=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=$r(),this.name="",this.type="Material",this.blending=Gr,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wu,this.blendDst=Eu,this.blendEquation=Zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tl,this.stencilZFail=Tl,this.stencilZPass=Tl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new oi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ut().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var qi=new F,tu=new F,sl=new F,rl=new F,Cr=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qi.copy(this.origin).addScaledVector(this.direction,e),qi.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){tu.copy(t).add(e).multiplyScalar(.5),sl.copy(e).sub(t).normalize(),rl.copy(this.origin).sub(tu);let s=t.distanceTo(e)*.5,o=-this.direction.dot(sl),a=rl.dot(this.direction),l=-rl.dot(sl),c=rl.lengthSq(),d=Math.abs(1-o*o),g,x,f,v;if(d>0)if(g=o*l-a,x=o*a-l,v=s*d,g>=0)if(x>=-v)if(x<=v){let S=1/d;g*=S,x*=S,f=g*(g+o*x+2*a)+x*(o*g+x+2*l)+c}else x=s,g=Math.max(0,-(o*x+a)),f=-g*g+x*(x+2*l)+c;else x=-s,g=Math.max(0,-(o*x+a)),f=-g*g+x*(x+2*l)+c;else x<=-v?(g=Math.max(0,-(-o*s+a)),x=g>0?-s:Math.min(Math.max(-s,-l),s),f=-g*g+x*(x+2*l)+c):x<=v?(g=0,x=Math.min(Math.max(-s,-l),s),f=x*(x+2*l)+c):(g=Math.max(0,-(o*s+a)),x=g>0?s:Math.min(Math.max(-s,-l),s),f=-g*g+x*(x+2*l)+c);else x=o>0?-s:s,g=Math.max(0,-(o*x+a)),f=-g*g+x*(x+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,g),r&&r.copy(tu).addScaledVector(sl,x),f}intersectSphere(t,e){if(t.radius<0)return null;qi.subVectors(t.center,this.origin);let i=qi.dot(this.direction),r=qi.dot(qi)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,l,c=1/this.direction.x,d=1/this.direction.y,g=1/this.direction.z,x=this.origin;return c>=0?(i=(t.min.x-x.x)*c,r=(t.max.x-x.x)*c):(i=(t.max.x-x.x)*c,r=(t.min.x-x.x)*c),d>=0?(s=(t.min.y-x.y)*d,o=(t.max.y-x.y)*d):(s=(t.max.y-x.y)*d,o=(t.min.y-x.y)*d),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),g>=0?(a=(t.min.z-x.z)*g,l=(t.max.z-x.z)*g):(a=(t.max.z-x.z)*g,l=(t.min.z-x.z)*g),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,qi)!==null}intersectTriangle(t,e,i,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,d=a.z,g=t.x-o.x,x=t.y-o.y,f=t.z-o.z,v=e.x-o.x,S=e.y-o.y,u=e.z-o.z,h=i.x-o.x,p=i.y-o.y,m=i.z-o.z,_=Math.abs(l),y=Math.abs(c),b=Math.abs(d),w,M,E,C,I,P,U,N,B,q,Y,W;if(_>=y&&_>=b?(E=l,P=g,B=v,W=h,l>=0?(w=c,M=d,C=x,I=f,U=S,N=u,q=p,Y=m):(w=d,M=c,C=f,I=x,U=u,N=S,q=m,Y=p)):y>=b?(E=c,P=x,B=S,W=p,c>=0?(w=d,M=l,C=f,I=g,U=u,N=v,q=m,Y=h):(w=l,M=d,C=g,I=f,U=v,N=u,q=h,Y=m)):(E=d,P=f,B=u,W=m,d>=0?(w=l,M=c,C=g,I=x,U=v,N=S,q=h,Y=p):(w=c,M=l,C=x,I=g,U=S,N=v,q=p,Y=h)),E===0)return null;let L=w/E,k=M/E,z=1/E,Q=C-L*P,it=I-k*P,Tt=U-L*B,lt=N-k*B,ot=q-L*W,G=Y-k*W,tt=ot*lt-G*Tt,ht=Q*G-it*ot,At=Tt*it-lt*Q;if(r){if(tt<0||ht<0||At<0)return null}else if((tt<0||ht<0||At<0)&&(tt>0||ht>0||At>0))return null;let ft=tt+ht+At;if(ft===0)return null;let Lt=z*(tt*P+ht*B+At*W);return(ft>0?Lt<0:Lt>0)?null:this.at(Lt/ft,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wi=class extends Bn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},nf=new Jt,Os=new Cr,ol=new _s,sf=new F,al=new F,ll=new F,cl=new F,eu=new F,hl=new F,rf=new F,ul=new F,Se=class extends en{constructor(t=new me,e=new wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){hl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let d=a[l],g=s[l];d!==0&&(eu.fromBufferAttribute(g,t),o?hl.addScaledVector(eu,d):hl.addScaledVector(eu.sub(e),d))}e.add(hl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ol.copy(i.boundingSphere),ol.applyMatrix4(s),Os.copy(t.ray).recast(t.near),!(ol.containsPoint(Os.origin)===!1&&(Os.intersectSphere(ol,sf)===null||Os.origin.distanceToSquared(sf)>(t.far-t.near)**2))&&(nf.copy(s).invert(),Os.copy(t.ray).applyMatrix4(nf),!(i.boundingBox!==null&&Os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Os)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,g=s.attributes.normal,x=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,S=x.length;v<S;v++){let u=x[v],h=o[u.materialIndex],p=Math.max(u.start,f.start),m=Math.min(a.count,Math.min(u.start+u.count,f.start+f.count));for(let _=p,y=m;_<y;_+=3){let b=a.getX(_),w=a.getX(_+1),M=a.getX(_+2);r=dl(this,h,t,i,c,d,g,b,w,M),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=u.materialIndex,e.push(r))}}else{let v=Math.max(0,f.start),S=Math.min(a.count,f.start+f.count);for(let u=v,h=S;u<h;u+=3){let p=a.getX(u),m=a.getX(u+1),_=a.getX(u+2);r=dl(this,o,t,i,c,d,g,p,m,_),r&&(r.faceIndex=Math.floor(u/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,S=x.length;v<S;v++){let u=x[v],h=o[u.materialIndex],p=Math.max(u.start,f.start),m=Math.min(l.count,Math.min(u.start+u.count,f.start+f.count));for(let _=p,y=m;_<y;_+=3){let b=_,w=_+1,M=_+2;r=dl(this,h,t,i,c,d,g,b,w,M),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=u.materialIndex,e.push(r))}}else{let v=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let u=v,h=S;u<h;u+=3){let p=u,m=u+1,_=u+2;r=dl(this,o,t,i,c,d,g,p,m,_),r&&(r.faceIndex=Math.floor(u/3),e.push(r))}}}};function xm(n,t,e,i,r,s,o,a){let l;if(t.side===An?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===ws,a),l===null)return null;ul.copy(a),ul.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ul);return c<e.near||c>e.far?null:{distance:c,point:ul.clone(),object:n}}function dl(n,t,e,i,r,s,o,a,l,c){n.getVertexPosition(a,al),n.getVertexPosition(l,ll),n.getVertexPosition(c,cl);let d=xm(n,t,e,i,al,ll,cl,rf);if(d){let g=new F;$i.getBarycoord(rf,al,ll,cl,g),r&&(d.uv=$i.getInterpolatedAttribute(r,a,l,c,g,new ut)),s&&(d.uv1=$i.getInterpolatedAttribute(s,a,l,c,g,new ut)),o&&(d.normal=$i.getInterpolatedAttribute(o,a,l,c,g,new F),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let x={a,b:l,c,normal:new F,materialIndex:0};$i.getNormal(al,ll,cl,x.normal),d.face=x,d.barycoord=g}return d}var Ei=class extends Tn{constructor(t=null,e=1,i=1,r,s,o,a,l,c=ze,d=ze,g,x){super(null,o,a,l,c,d,r,s,g,x),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bs=new _s,vm=new ut(.5,.5),fl=new F,Pr=class{constructor(t=new oi,e=new oi,i=new oi,r=new oi,s=new oi,o=new oi){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ai,i=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],d=s[4],g=s[5],x=s[6],f=s[7],v=s[8],S=s[9],u=s[10],h=s[11],p=s[12],m=s[13],_=s[14],y=s[15];if(r[0].setComponents(c-o,f-d,h-v,y-p).normalize(),r[1].setComponents(c+o,f+d,h+v,y+p).normalize(),r[2].setComponents(c+a,f+g,h+S,y+m).normalize(),r[3].setComponents(c-a,f-g,h-S,y-m).normalize(),i)r[4].setComponents(l,x,u,_).normalize(),r[5].setComponents(c-l,f-x,h-u,y-_).normalize();else if(r[4].setComponents(c-l,f-x,h-u,y-_).normalize(),e===ai)r[5].setComponents(c+l,f+x,h+u,y+_).normalize();else if(e===Er)r[5].setComponents(l,x,u,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(t){Bs.center.set(0,0,0);let e=vm.distanceTo(t.center);return Bs.radius=.7071067811865476+e,Bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(fl.x=r.normal.x>0?t.max.x:t.min.x,fl.y=r.normal.y>0?t.max.y:t.min.y,fl.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(fl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ir=class extends Bn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Vl=new F,Hl=new F,of=new Jt,Ro=new Cr,pl=new _s,nu=new F,af=new F,Gl=class extends en{constructor(t=new me,e=new Ir){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let r=1,s=e.count;r<s;r++)Vl.fromBufferAttribute(e,r-1),Hl.fromBufferAttribute(e,r),i[r]=i[r-1],i[r]+=Vl.distanceTo(Hl);t.setAttribute("lineDistance",new Wt(i,1))}else Kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pl.copy(i.boundingSphere),pl.applyMatrix4(r),pl.radius+=s,t.ray.intersectsSphere(pl)===!1)return;of.copy(r).invert(),Ro.copy(t.ray).applyMatrix4(of);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=i.index,x=i.attributes.position;if(d!==null){let f=Math.max(0,o.start),v=Math.min(d.count,o.start+o.count);for(let S=f,u=v-1;S<u;S+=c){let h=d.getX(S),p=d.getX(S+1),m=ml(this,t,Ro,l,h,p,S);m&&e.push(m)}if(this.isLineLoop){let S=d.getX(v-1),u=d.getX(f),h=ml(this,t,Ro,l,S,u,v-1);h&&e.push(h)}}else{let f=Math.max(0,o.start),v=Math.min(x.count,o.start+o.count);for(let S=f,u=v-1;S<u;S+=c){let h=ml(this,t,Ro,l,S,S+1,S);h&&e.push(h)}if(this.isLineLoop){let S=ml(this,t,Ro,l,v-1,f,v-1);S&&e.push(S)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ml(n,t,e,i,r,s,o){let a=n.geometry.attributes.position;if(Vl.fromBufferAttribute(a,r),Hl.fromBufferAttribute(a,s),e.distanceSqToSegment(Vl,Hl,nu,af)>i)return;nu.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(nu);if(!(c<t.near||c>t.far))return{distance:c,point:af.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var lf=new F,cf=new F,zo=class extends Gl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let r=0,s=e.count;r<s;r+=2)lf.fromBufferAttribute(e,r),cf.fromBufferAttribute(e,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+lf.distanceTo(cf);t.setAttribute("lineDistance",new Wt(i,1))}else Kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Wl=class extends Bn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hf=new Jt,fu=new Cr,gl=new _s,xl=new F,Vo=class extends en{constructor(t=new me,e=new Wl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),gl.copy(i.boundingSphere),gl.applyMatrix4(r),gl.radius+=s,t.ray.intersectsSphere(gl)===!1)return;hf.copy(r).invert(),fu.copy(t.ray).applyMatrix4(hf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,g=i.attributes.position;if(c!==null){let x=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let v=x,S=f;v<S;v++){let u=c.getX(v);xl.fromBufferAttribute(g,u),uf(xl,u,l,r,t,e,this)}}else{let x=Math.max(0,o.start),f=Math.min(g.count,o.start+o.count);for(let v=x,S=f;v<S;v++)xl.fromBufferAttribute(g,v),uf(xl,v,l,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function uf(n,t,e,i,r,s,o){let a=fu.distanceSqToPoint(n);if(a<e){let l=new F;fu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ho=class extends Tn{constructor(t=[],e=Es,i,r,s,o,a,l,c,d){super(t,e,i,r,s,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Go=class extends Tn{constructor(t,e,i,r,s,o,a,l,c){super(t,e,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ti=class extends Tn{constructor(t,e,i=hi,r,s,o,a=ze,l=ze,c,d=Mi,g=1){if(d!==Mi&&d!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let x={width:t,height:e,depth:g};super(x,r,s,o,a,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Xl=class extends Ti{constructor(t,e=hi,i=Es,r,s,o=ze,a=ze,l,c=Mi){let d={width:t,height:t,depth:1},g=[d,d,d,d,d,d];super(t,t,e,i,r,s,o,a,l,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wo=class extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ln=class n extends me{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],d=[],g=[],x=0,f=0;v("z","y","x",-1,-1,i,e,t,o,s,0),v("z","y","x",1,-1,i,e,-t,o,s,1),v("x","z","y",1,1,t,i,e,r,o,2),v("x","z","y",1,-1,t,i,-e,r,o,3),v("x","y","z",1,-1,t,e,i,r,s,4),v("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(g,2));function v(S,u,h,p,m,_,y,b,w,M,E){let C=_/w,I=y/M,P=_/2,U=y/2,N=b/2,B=w+1,q=M+1,Y=0,W=0,L=new F;for(let k=0;k<q;k++){let z=k*I-U;for(let Q=0;Q<B;Q++){let it=Q*C-P;L[S]=it*p,L[u]=z*m,L[h]=N,c.push(L.x,L.y,L.z),L[S]=0,L[u]=0,L[h]=b>0?1:-1,d.push(L.x,L.y,L.z),g.push(Q/w),g.push(1-k/M),Y+=1}}for(let k=0;k<M;k++)for(let z=0;z<w;z++){let Q=x+z+B*k,it=x+z+B*(k+1),Tt=x+(z+1)+B*(k+1),lt=x+(z+1)+B*k;l.push(Q,it,lt),l.push(it,Tt,lt),W+=6}a.addGroup(f,W,E),f+=W,x+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Xo=class n extends me{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new F,d=new ut;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let g=0,x=3;g<=e;g++,x+=3){let f=i+g/e*r;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[x]/t+1)/2,d.y=(o[x+1]/t+1)/2,l.push(d.x,d.y)}for(let g=1;g<=e;g++)s.push(g,g+1,0);this.setIndex(s),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(a,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},kn=class n extends me{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let d=[],g=[],x=[],f=[],v=0,S=[],u=i/2,h=0;p(),o===!1&&(t>0&&m(!0),e>0&&m(!1)),this.setIndex(d),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(f,2));function p(){let _=new F,y=new F,b=0,w=(e-t)/i;for(let M=0;M<=s;M++){let E=[],C=M/s,I=C*(e-t)+t;for(let P=0;P<=r;P++){let U=P/r,N=U*l+a,B=Math.sin(N),q=Math.cos(N);y.x=I*B,y.y=-C*i+u,y.z=I*q,g.push(y.x,y.y,y.z),_.set(B,w,q).normalize(),x.push(_.x,_.y,_.z),f.push(U,1-C),E.push(v++)}S.push(E)}for(let M=0;M<r;M++)for(let E=0;E<s;E++){let C=S[E][M],I=S[E+1][M],P=S[E+1][M+1],U=S[E][M+1];(t>0||E!==0)&&(d.push(C,I,U),b+=3),(e>0||E!==s-1)&&(d.push(I,P,U),b+=3)}c.addGroup(h,b,0),h+=b}function m(_){let y=v,b=new ut,w=new F,M=0,E=_===!0?t:e,C=_===!0?1:-1;for(let P=1;P<=r;P++)g.push(0,u*C,0),x.push(0,C,0),f.push(.5,.5),v++;let I=v;for(let P=0;P<=r;P++){let N=P/r*l+a,B=Math.cos(N),q=Math.sin(N);w.x=E*q,w.y=u*C,w.z=E*B,g.push(w.x,w.y,w.z),x.push(0,C,0),b.x=B*.5+.5,b.y=q*.5*C+.5,f.push(b.x,b.y),v++}for(let P=0;P<r;P++){let U=y+P,N=I+P;_===!0?d.push(N,N+1,U):d.push(N+1,N,U),M+=3}c.addGroup(h,M,_===!0?1:2),h+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qo=class n extends kn{constructor(t=1,e=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ql=class n extends me{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let s=[],o=[];a(r),c(i),d(),this.setAttribute("position",new Wt(s,3)),this.setAttribute("normal",new Wt(s.slice(),3)),this.setAttribute("uv",new Wt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(p){let m=new F,_=new F,y=new F;for(let b=0;b<e.length;b+=3)f(e[b+0],m),f(e[b+1],_),f(e[b+2],y),l(m,_,y,p)}function l(p,m,_,y){let b=y+1,w=[];for(let M=0;M<=b;M++){w[M]=[];let E=p.clone().lerp(_,M/b),C=m.clone().lerp(_,M/b),I=b-M;for(let P=0;P<=I;P++)P===0&&M===b?w[M][P]=E:w[M][P]=E.clone().lerp(C,P/I)}for(let M=0;M<b;M++)for(let E=0;E<2*(b-M)-1;E++){let C=Math.floor(E/2);E%2===0?(x(w[M][C+1]),x(w[M+1][C]),x(w[M][C])):(x(w[M][C+1]),x(w[M+1][C+1]),x(w[M+1][C]))}}function c(p){let m=new F;for(let _=0;_<s.length;_+=3)m.x=s[_+0],m.y=s[_+1],m.z=s[_+2],m.normalize().multiplyScalar(p),s[_+0]=m.x,s[_+1]=m.y,s[_+2]=m.z}function d(){let p=new F;for(let m=0;m<s.length;m+=3){p.x=s[m+0],p.y=s[m+1],p.z=s[m+2];let _=u(p)/2/Math.PI+.5,y=h(p)/Math.PI+.5;o.push(_,1-y)}v(),g()}function g(){for(let p=0;p<o.length;p+=6){let m=o[p+0],_=o[p+2],y=o[p+4],b=Math.max(m,_,y),w=Math.min(m,_,y);b>.9&&w<.1&&(m<.2&&(o[p+0]+=1),_<.2&&(o[p+2]+=1),y<.2&&(o[p+4]+=1))}}function x(p){s.push(p.x,p.y,p.z)}function f(p,m){let _=p*3;m.x=t[_+0],m.y=t[_+1],m.z=t[_+2]}function v(){let p=new F,m=new F,_=new F,y=new F,b=new ut,w=new ut,M=new ut;for(let E=0,C=0;E<s.length;E+=9,C+=6){p.set(s[E+0],s[E+1],s[E+2]),m.set(s[E+3],s[E+4],s[E+5]),_.set(s[E+6],s[E+7],s[E+8]),b.set(o[C+0],o[C+1]),w.set(o[C+2],o[C+3]),M.set(o[C+4],o[C+5]),y.copy(p).add(m).add(_).divideScalar(3);let I=u(y);S(b,C+0,p,I),S(w,C+2,m,I),S(M,C+4,_,I)}}function S(p,m,_,y){y<0&&p.x===1&&(o[m]=p.x-1),_.x===0&&_.z===0&&(o[m]=y/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function h(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var vl=new F,_l=new F,iu=new F,yl=new $i,$o=class extends me{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let r=Math.pow(10,4),s=Math.cos(Al*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],d=["a","b","c"],g=new Array(3),x={},f=[];for(let v=0;v<l;v+=3){o?(c[0]=o.getX(v),c[1]=o.getX(v+1),c[2]=o.getX(v+2)):(c[0]=v,c[1]=v+1,c[2]=v+2);let{a:S,b:u,c:h}=yl;if(S.fromBufferAttribute(a,c[0]),u.fromBufferAttribute(a,c[1]),h.fromBufferAttribute(a,c[2]),yl.getNormal(iu),g[0]=`${Math.round(S.x*r)},${Math.round(S.y*r)},${Math.round(S.z*r)}`,g[1]=`${Math.round(u.x*r)},${Math.round(u.y*r)},${Math.round(u.z*r)}`,g[2]=`${Math.round(h.x*r)},${Math.round(h.y*r)},${Math.round(h.z*r)}`,!(g[0]===g[1]||g[1]===g[2]||g[2]===g[0]))for(let p=0;p<3;p++){let m=(p+1)%3,_=g[p],y=g[m],b=yl[d[p]],w=yl[d[m]],M=`${_}_${y}`,E=`${y}_${_}`;E in x&&x[E]?(iu.dot(x[E].normal)<=s&&(f.push(b.x,b.y,b.z),f.push(w.x,w.y,w.z)),x[E]=null):M in x||(x[M]={index0:c[p],index1:c[m],normal:iu.clone()})}}for(let v in x)if(x[v]){let{index0:S,index1:u}=x[v];vl.fromBufferAttribute(a,S),_l.fromBufferAttribute(a,u),f.push(vl.x,vl.y,vl.z),f.push(_l.x,_l.y,_l.z)}this.setAttribute("position",new Wt(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,s=i.length,o;e?o=e:o=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let d=i[r],x=i[r+1]-d,f=(o-d)/x;return(r+f)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=e||(o.isVector2?new ut:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new F,r=[],s=[],o=[],a=new F,l=new Jt;for(let f=0;f<=t;f++){let v=f/t;r[f]=this.getTangentAt(v,new F)}s[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,d=Math.abs(r[0].x),g=Math.abs(r[0].y),x=Math.abs(r[0].z);d<=c&&(c=d,i.set(1,0,0)),g<=c&&(c=g,i.set(0,1,0)),x<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let v=Math.acos(le(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,v))}o[f].crossVectors(r[f],s[f])}if(e===!0){let f=Math.acos(le(s[0].dot(s[t]),-1,1));f/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let v=1;v<=t;v++)s[v].applyMatrix4(l.makeRotationAxis(r[v],f*v)),o[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Lr=class extends zn{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ut){let i=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),g=Math.sin(this.aRotation),x=l-this.aX,f=c-this.aY;l=x*d-f*g+this.aX,c=x*g+f*d+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},$l=class extends Lr{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Fu(){let n=0,t=0,e=0,i=0;function r(s,o,a,l){n=s,t=a,e=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,d,g){let x=(o-s)/c-(a-s)/(c+d)+(a-o)/d,f=(a-o)/d-(l-o)/(d+g)+(l-a)/g;x*=d,f*=d,r(o,a,x,f)},calc:function(s){let o=s*s,a=o*s;return n+t*s+e*o+i*a}}}var df=new F,ff=new F,su=new Fu,ru=new Fu,ou=new Fu,Dr=class extends zn{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new F){let i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,d;this.closed||a>0?c=r[(a-1)%s]:(ff.subVectors(r[0],r[1]).add(r[0]),c=ff);let g=r[a%s],x=r[(a+1)%s];if(this.closed||a+2<s?d=r[(a+2)%s]:(df.subVectors(r[s-1],r[s-2]).add(r[s-1]),d=df),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(g),f),S=Math.pow(g.distanceToSquared(x),f),u=Math.pow(x.distanceToSquared(d),f);S<1e-4&&(S=1),v<1e-4&&(v=S),u<1e-4&&(u=S),su.initNonuniformCatmullRom(c.x,g.x,x.x,d.x,v,S,u),ru.initNonuniformCatmullRom(c.y,g.y,x.y,d.y,v,S,u),ou.initNonuniformCatmullRom(c.z,g.z,x.z,d.z,v,S,u)}else this.curveType==="catmullrom"&&(su.initCatmullRom(c.x,g.x,x.x,d.x,this.tension),ru.initCatmullRom(c.y,g.y,x.y,d.y,this.tension),ou.initCatmullRom(c.z,g.z,x.z,d.z,this.tension));return i.set(su.calc(l),ru.calc(l),ou.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new F().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function pf(n,t,e,i,r){let s=(i-t)*.5,o=(r-e)*.5,a=n*n,l=n*a;return(2*e-2*i+s+o)*l+(-3*e+3*i-2*s-o)*a+s*n+e}function _m(n,t){let e=1-n;return e*e*t}function ym(n,t){return 2*(1-n)*n*t}function bm(n,t){return n*n*t}function Po(n,t,e,i){return _m(n,t)+ym(n,e)+bm(n,i)}function Mm(n,t){let e=1-n;return e*e*e*t}function Sm(n,t){let e=1-n;return 3*e*e*n*t}function wm(n,t){return 3*(1-n)*n*n*t}function Em(n,t){return n*n*n*t}function Io(n,t,e,i,r){return Mm(n,t)+Sm(n,e)+wm(n,i)+Em(n,r)}var Yo=class extends zn{constructor(t=new ut,e=new ut,i=new ut,r=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new ut){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Io(t,r.x,s.x,o.x,a.x),Io(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yl=class extends zn{constructor(t=new F,e=new F,i=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new F){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Io(t,r.x,s.x,o.x,a.x),Io(t,r.y,s.y,o.y,a.y),Io(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zo=class extends zn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zl=class extends zn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jo=class extends zn{constructor(t=new ut,e=new ut,i=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ut){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(Po(t,r.x,s.x,o.x),Po(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ko=class extends zn{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(Po(t,r.x,s.x,o.x),Po(t,r.y,s.y,o.y),Po(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],d=r[o>r.length-2?r.length-1:o+1],g=r[o>r.length-3?r.length-1:o+2];return i.set(pf(a,l.x,c.x,d.x,g.x),pf(a,l.y,c.y,d.y,g.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new ut().fromArray(r))}return this}},Jl=Object.freeze({__proto__:null,ArcCurve:$l,CatmullRomCurve3:Dr,CubicBezierCurve:Yo,CubicBezierCurve3:Yl,EllipseCurve:Lr,LineCurve:Zo,LineCurve3:Zl,QuadraticBezierCurve:Jo,QuadraticBezierCurve3:Ko,SplineCurve:jo}),Kl=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let d=l[c];i&&i.equals(d)||(e.push(d),i=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new Jl[r.type]().fromJSON(r))}return this}},Vs=class extends Kl{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Zo(this.currentPoint.clone(),new ut(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let s=new Jo(this.currentPoint.clone(),new ut(t,e),new ut(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,o){let a=new Yo(this.currentPoint.clone(),new ut(t,e),new ut(i,r),new ut(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new jo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,r,s,o),this}absarc(t,e,i,r,s,o){return this.absellipse(t,e,i,i,r,s,o),this}ellipse(t,e,i,r,s,o,a,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+c,e+d,i,r,s,o,a,l),this}absellipse(t,e,i,r,s,o,a,l){let c=new Lr(t,e,i,r,s,o,a,l);if(this.curves.length>0){let g=c.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ai=class extends Vs{constructor(t){super(t),this.uuid=$r(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new Vs().fromJSON(r))}return this}};function Tm(n,t,e=2){let i=t&&t.length,r=i?t[0]*e:n.length,s=n0(n,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=Im(n,t,s,e)),n.length>80*e){a=n[0],l=n[1];let d=a,g=l;for(let x=e;x<r;x+=e){let f=n[x],v=n[x+1];f<a&&(a=f),v<l&&(l=v),f>d&&(d=f),v>g&&(g=v)}c=Math.max(d-a,g-l),c=c!==0?32767/c:0}return Qo(s,o,e,a,l,c,0),o}function n0(n,t,e,i,r){let s;if(r===Hm(n,t,e,i)>0)for(let o=t;o<e;o+=i)s=mf(o/i|0,n[o],n[o+1],s);else for(let o=e-i;o>=t;o-=i)s=mf(o/i|0,n[o],n[o+1],s);return s&&Nr(s,s.next)&&(ea(s),s=s.next),s}function Hs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Nr(e,e.next)||Oe(e.prev,e,e.next)===0)){if(ea(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Qo(n,t,e,i,r,s,o){if(!n)return;!o&&s&&Fm(n,i,r,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?Rm(n,i,r,s):Am(n)){t.push(l.i,n.i,c.i),ea(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Cm(Hs(n),t),Qo(n,t,e,i,r,s,2)):o===2&&Pm(n,t,e,i,r,s):Qo(Hs(n),t,e,i,r,s,1);break}}}function Am(n){let t=n.prev,e=n,i=n.next;if(Oe(t,e,i)>=0)return!1;let r=t.x,s=e.x,o=i.x,a=t.y,l=e.y,c=i.y,d=Math.min(r,s,o),g=Math.min(a,l,c),x=Math.max(r,s,o),f=Math.max(a,l,c),v=i.next;for(;v!==t;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=f&&Co(r,a,s,l,o,c,v.x,v.y)&&Oe(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Rm(n,t,e,i){let r=n.prev,s=n,o=n.next;if(Oe(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,d=r.y,g=s.y,x=o.y,f=Math.min(a,l,c),v=Math.min(d,g,x),S=Math.max(a,l,c),u=Math.max(d,g,x),h=pu(f,v,t,e,i),p=pu(S,u,t,e,i),m=n.prevZ,_=n.nextZ;for(;m&&m.z>=h&&_&&_.z<=p;){if(m.x>=f&&m.x<=S&&m.y>=v&&m.y<=u&&m!==r&&m!==o&&Co(a,d,l,g,c,x,m.x,m.y)&&Oe(m.prev,m,m.next)>=0||(m=m.prevZ,_.x>=f&&_.x<=S&&_.y>=v&&_.y<=u&&_!==r&&_!==o&&Co(a,d,l,g,c,x,_.x,_.y)&&Oe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;m&&m.z>=h;){if(m.x>=f&&m.x<=S&&m.y>=v&&m.y<=u&&m!==r&&m!==o&&Co(a,d,l,g,c,x,m.x,m.y)&&Oe(m.prev,m,m.next)>=0)return!1;m=m.prevZ}for(;_&&_.z<=p;){if(_.x>=f&&_.x<=S&&_.y>=v&&_.y<=u&&_!==r&&_!==o&&Co(a,d,l,g,c,x,_.x,_.y)&&Oe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Cm(n,t){let e=n;do{let i=e.prev,r=e.next.next;!Nr(i,r)&&s0(i,e,e.next,r)&&ta(i,r)&&ta(r,i)&&(t.push(i.i,e.i,r.i),ea(e),ea(e.next),e=n=r),e=e.next}while(e!==n);return Hs(e)}function Pm(n,t,e,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&km(o,a)){let l=r0(o,a);o=Hs(o,o.next),l=Hs(l,l.next),Qo(o,t,e,i,r,s,0),Qo(l,t,e,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Im(n,t,e,i){let r=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*i,l=s<o-1?t[s+1]*i:n.length,c=n0(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(Bm(c))}r.sort(Lm);for(let s=0;s<r.length;s++)e=Dm(r[s],e);return e}function Lm(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function Dm(n,t){let e=Nm(n,t);if(!e)return t;let i=r0(e,n);return Hs(i,i.next),Hs(e,e.next)}function Nm(n,t){let e=t,i=n.x,r=n.y,s=-1/0,o;if(Nr(n,e))return e;do{if(Nr(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let g=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=i&&g>s&&(s=g,o=e.x<e.next.x?e:e.next,g===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,d=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&i0(r<c?i:s,r,l,c,r<c?s:i,r,e.x,e.y)){let g=Math.abs(r-e.y)/(i-e.x);ta(e,n)&&(g<d||g===d&&(e.x>o.x||e.x===o.x&&Um(o,e)))&&(o=e,d=g)}e=e.next}while(e!==a);return o}function Um(n,t){return Oe(n.prev,n,t.prev)<0&&Oe(t.next,n,n.next)<0}function Fm(n,t,e,i){let r=n;do r.z===0&&(r.z=pu(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Om(r)}function Om(n){let t,e=1;do{let i=n,r;n=null;let s=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,e*=2}while(t>1);return n}function pu(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Bm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function i0(n,t,e,i,r,s,o,a){return(r-o)*(t-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(i-a)}function Co(n,t,e,i,r,s,o,a){return!(n===o&&t===a)&&i0(n,t,e,i,r,s,o,a)}function km(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!zm(n,t)&&(ta(n,t)&&ta(t,n)&&Vm(n,t)&&(Oe(n.prev,n,t.prev)||Oe(n,t.prev,t))||Nr(n,t)&&Oe(n.prev,n,n.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Nr(n,t){return n.x===t.x&&n.y===t.y}function s0(n,t,e,i){let r=Ml(Oe(n,t,e)),s=Ml(Oe(n,t,i)),o=Ml(Oe(e,i,n)),a=Ml(Oe(e,i,t));return!!(r!==s&&o!==a||r===0&&bl(n,e,t)||s===0&&bl(n,i,t)||o===0&&bl(e,n,i)||a===0&&bl(e,t,i))}function bl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ml(n){return n>0?1:n<0?-1:0}function zm(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&s0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ta(n,t){return Oe(n.prev,n,n.next)<0?Oe(n,t,n.next)>=0&&Oe(n,n.prev,t)>=0:Oe(n,t,n.prev)<0||Oe(n,n.next,t)<0}function Vm(n,t){let e=n,i=!1,r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function r0(n,t){let e=mu(n.i,n.x,n.y),i=mu(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function mf(n,t,e,i){let r=mu(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ea(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function mu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hm(n,t,e,i){let r=0;for(let s=t,o=e-i;s<e;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var gu=class{static triangulate(t,e,i=2){return Tm(t,e,i)}},ks=class n{static area(t){let e=t.length,i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],s=[];gf(t),xf(i,t);let o=t.length;e.forEach(gf);for(let l=0;l<e.length;l++)r.push(o),o+=e[l].length,xf(i,e[l]);let a=gu.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function gf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function xf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Zi=class n extends me{constructor(t=new Ai([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,r=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Wt(r,3)),this.setAttribute("uv",new Wt(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,g=e.depth!==void 0?e.depth:1,x=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:f-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,u=e.bevelSegments!==void 0?e.bevelSegments:3,h=e.extrudePath,p=e.UVGenerator!==void 0?e.UVGenerator:Gm,m,_=!1,y,b,w,M;if(h){m=h.getSpacedPoints(d),_=!0,x=!1;let st=h.isCatmullRomCurve3?h.closed:!1;y=h.computeFrenetFrames(d,st),b=new F,w=new F,M=new F}x||(u=0,f=0,v=0,S=0);let E=a.extractPoints(c),C=E.shape,I=E.holes;if(!ks.isClockWise(C)){C=C.reverse();for(let st=0,ct=I.length;st<ct;st++){let dt=I[st];ks.isClockWise(dt)&&(I[st]=dt.reverse())}}function U(st){let dt=10000000000000001e-36,pt=st[0];for(let xt=1;xt<=st.length;xt++){let Ft=xt%st.length,Ot=st[Ft],Xt=Ot.x-pt.x,Zt=Ot.y-pt.y,O=Xt*Xt+Zt*Zt,ce=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(pt.x),Math.abs(pt.y)),ne=dt*ce*ce;if(O<=ne){st.splice(Ft,1),xt--;continue}pt=Ot}}U(C),I.forEach(U);let N=I.length,B=C;for(let st=0;st<N;st++){let ct=I[st];C=C.concat(ct)}function q(st,ct,dt){return ct||Qt("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(ct,dt)}let Y=C.length;function W(st,ct,dt){let pt,xt,Ft,Ot=st.x-ct.x,Xt=st.y-ct.y,Zt=dt.x-st.x,O=dt.y-st.y,ce=Ot*Ot+Xt*Xt,ne=Ot*O-Xt*Zt;if(Math.abs(ne)>Number.EPSILON){let D=Math.sqrt(ce),T=Math.sqrt(Zt*Zt+O*O),X=ct.x-Xt/D,$=ct.y+Ot/D,et=dt.x-O/T,gt=dt.y+Zt/T,yt=((et-X)*O-(gt-$)*Zt)/(Ot*O-Xt*Zt);pt=X+Ot*yt-st.x,xt=$+Xt*yt-st.y;let nt=pt*pt+xt*xt;if(nt<=2)return new ut(pt,xt);Ft=Math.sqrt(nt/2)}else{let D=!1;Ot>Number.EPSILON?Zt>Number.EPSILON&&(D=!0):Ot<-Number.EPSILON?Zt<-Number.EPSILON&&(D=!0):Math.sign(Xt)===Math.sign(O)&&(D=!0),D?(pt=-Xt,xt=Ot,Ft=Math.sqrt(ce)):(pt=Ot,xt=Xt,Ft=Math.sqrt(ce/2))}return new ut(pt/Ft,xt/Ft)}let L=[];for(let st=0,ct=B.length,dt=ct-1,pt=st+1;st<ct;st++,dt++,pt++)dt===ct&&(dt=0),pt===ct&&(pt=0),L[st]=W(B[st],B[dt],B[pt]);let k=[],z,Q=L.concat();for(let st=0,ct=N;st<ct;st++){let dt=I[st];z=[];for(let pt=0,xt=dt.length,Ft=xt-1,Ot=pt+1;pt<xt;pt++,Ft++,Ot++)Ft===xt&&(Ft=0),Ot===xt&&(Ot=0),z[pt]=W(dt[pt],dt[Ft],dt[Ot]);k.push(z),Q=Q.concat(z)}let it;if(u===0)it=ks.triangulateShape(B,I);else{let st=[],ct=[];for(let dt=0;dt<u;dt++){let pt=dt/u,xt=f*Math.cos(pt*Math.PI/2),Ft=v*Math.sin(pt*Math.PI/2)+S;for(let Ot=0,Xt=B.length;Ot<Xt;Ot++){let Zt=q(B[Ot],L[Ot],Ft);ht(Zt.x,Zt.y,-xt),pt===0&&st.push(Zt)}for(let Ot=0,Xt=N;Ot<Xt;Ot++){let Zt=I[Ot];z=k[Ot];let O=[];for(let ce=0,ne=Zt.length;ce<ne;ce++){let D=q(Zt[ce],z[ce],Ft);ht(D.x,D.y,-xt),pt===0&&O.push(D)}pt===0&&ct.push(O)}}it=ks.triangulateShape(st,ct)}let Tt=it.length,lt=v+S;for(let st=0;st<Y;st++){let ct=x?q(C[st],Q[st],lt):C[st];_?(w.copy(y.normals[0]).multiplyScalar(ct.x),b.copy(y.binormals[0]).multiplyScalar(ct.y),M.copy(m[0]).add(w).add(b),ht(M.x,M.y,M.z)):ht(ct.x,ct.y,0)}for(let st=1;st<=d;st++)for(let ct=0;ct<Y;ct++){let dt=x?q(C[ct],Q[ct],lt):C[ct];_?(w.copy(y.normals[st]).multiplyScalar(dt.x),b.copy(y.binormals[st]).multiplyScalar(dt.y),M.copy(m[st]).add(w).add(b),ht(M.x,M.y,M.z)):ht(dt.x,dt.y,g/d*st)}for(let st=u-1;st>=0;st--){let ct=st/u,dt=f*Math.cos(ct*Math.PI/2),pt=v*Math.sin(ct*Math.PI/2)+S;for(let xt=0,Ft=B.length;xt<Ft;xt++){let Ot=q(B[xt],L[xt],pt);ht(Ot.x,Ot.y,g+dt)}for(let xt=0,Ft=I.length;xt<Ft;xt++){let Ot=I[xt];z=k[xt];for(let Xt=0,Zt=Ot.length;Xt<Zt;Xt++){let O=q(Ot[Xt],z[Xt],pt);_?ht(O.x,O.y+m[d-1].y,m[d-1].x+dt):ht(O.x,O.y,g+dt)}}}ot(),G();function ot(){let st=r.length/3;if(x){let ct=0,dt=Y*ct;for(let pt=0;pt<Tt;pt++){let xt=it[pt];At(xt[2]+dt,xt[1]+dt,xt[0]+dt)}ct=d+u*2,dt=Y*ct;for(let pt=0;pt<Tt;pt++){let xt=it[pt];At(xt[0]+dt,xt[1]+dt,xt[2]+dt)}}else{for(let ct=0;ct<Tt;ct++){let dt=it[ct];At(dt[2],dt[1],dt[0])}for(let ct=0;ct<Tt;ct++){let dt=it[ct];At(dt[0]+Y*d,dt[1]+Y*d,dt[2]+Y*d)}}i.addGroup(st,r.length/3-st,0)}function G(){let st=r.length/3,ct=0;tt(B,ct),ct+=B.length;for(let dt=0,pt=I.length;dt<pt;dt++){let xt=I[dt];tt(xt,ct),ct+=xt.length}i.addGroup(st,r.length/3-st,1)}function tt(st,ct){let dt=st.length;for(;--dt>=0;){let pt=dt,xt=dt-1;xt<0&&(xt=st.length-1);for(let Ft=0,Ot=d+u*2;Ft<Ot;Ft++){let Xt=Y*Ft,Zt=Y*(Ft+1),O=ct+pt+Xt,ce=ct+xt+Xt,ne=ct+xt+Zt,D=ct+pt+Zt;ft(O,ce,ne,D)}}}function ht(st,ct,dt){l.push(st),l.push(ct),l.push(dt)}function At(st,ct,dt){Lt(st),Lt(ct),Lt(dt);let pt=r.length/3,xt=p.generateTopUV(i,r,pt-3,pt-2,pt-1);Yt(xt[0]),Yt(xt[1]),Yt(xt[2])}function ft(st,ct,dt,pt){Lt(st),Lt(ct),Lt(pt),Lt(ct),Lt(dt),Lt(pt);let xt=r.length/3,Ft=p.generateSideWallUV(i,r,xt-6,xt-3,xt-2,xt-1);Yt(Ft[0]),Yt(Ft[1]),Yt(Ft[3]),Yt(Ft[1]),Yt(Ft[2]),Yt(Ft[3])}function Lt(st){r.push(l[st*3+0]),r.push(l[st*3+1]),r.push(l[st*3+2])}function Yt(st){s.push(st.x),s.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Wm(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];i.push(a)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Jl[r.type]().fromJSON(r)),new n(i,t.options)}},Gm={generateTopUV:function(n,t,e,i,r){let s=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[r*3],d=t[r*3+1];return[new ut(s,o),new ut(a,l),new ut(c,d)]},generateSideWallUV:function(n,t,e,i,r,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],d=t[i*3+1],g=t[i*3+2],x=t[r*3],f=t[r*3+1],v=t[r*3+2],S=t[s*3],u=t[s*3+1],h=t[s*3+2];return Math.abs(a-d)<Math.abs(o-c)?[new ut(o,1-l),new ut(c,1-g),new ut(x,1-v),new ut(S,1-h)]:[new ut(a,1-l),new ut(d,1-g),new ut(f,1-v),new ut(u,1-h)]}};function Wm(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ur=class n extends ql{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},na=class n extends me{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=le(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],d=1/e,g=new F,x=new ut,f=new F,v=new F,S=new F,u=0,h=0;for(let p=0;p<=t.length-1;p++)switch(p){case 0:u=t[p+1].x-t[p].x,h=t[p+1].y-t[p].y,f.x=h*1,f.y=-u,f.z=h*0,S.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(S.x,S.y,S.z);break;default:u=t[p+1].x-t[p].x,h=t[p+1].y-t[p].y,f.x=h*1,f.y=-u,f.z=h*0,v.copy(f),f.x+=S.x,f.y+=S.y,f.z+=S.z,f.normalize(),l.push(f.x,f.y,f.z),S.copy(v)}for(let p=0;p<=e;p++){let m=i+p*d*r,_=Math.sin(m),y=Math.cos(m);for(let b=0;b<=t.length-1;b++){g.x=t[b].x*_,g.y=t[b].y,g.z=t[b].x*y,o.push(g.x,g.y,g.z),x.x=p/e,x.y=b/(t.length-1),a.push(x.x,x.y);let w=l[3*b+0]*_,M=l[3*b+1],E=l[3*b+0]*y;c.push(w,M,E)}}for(let p=0;p<e;p++)for(let m=0;m<t.length-1;m++){let _=m+p*t.length,y=_,b=_+t.length,w=_+t.length+1,M=_+1;s.push(y,b,M),s.push(w,M,b)}this.setIndex(s),this.setAttribute("position",new Wt(o,3)),this.setAttribute("uv",new Wt(a,2)),this.setAttribute("normal",new Wt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var li=class n extends me{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(r),c=a+1,d=l+1,g=t/a,x=e/l,f=[],v=[],S=[],u=[];for(let h=0;h<d;h++){let p=h*x-o;for(let m=0;m<c;m++){let _=m*g-s;v.push(_,-p,0),S.push(0,0,1),u.push(m/a),u.push(1-h/l)}}for(let h=0;h<l;h++)for(let p=0;p<a;p++){let m=p+c*h,_=p+c*(h+1),y=p+1+c*(h+1),b=p+1+c*h;f.push(m,_,b),f.push(_,y,b)}this.setIndex(f),this.setAttribute("position",new Wt(v,3)),this.setAttribute("normal",new Wt(S,3)),this.setAttribute("uv",new Wt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ia=class n extends me{constructor(t=.5,e=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],c=[],d=[],g=t,x=(e-t)/r,f=new F,v=new ut;for(let S=0;S<=r;S++){for(let u=0;u<=i;u++){let h=s+u/i*o;f.x=g*Math.cos(h),f.y=g*Math.sin(h),l.push(f.x,f.y,f.z),c.push(0,0,1),v.x=(f.x/e+1)/2,v.y=(f.y/e+1)/2,d.push(v.x,v.y)}g+=x}for(let S=0;S<r;S++){let u=S*(i+1);for(let h=0;h<i;h++){let p=h+u,m=p,_=p+i+1,y=p+i+2,b=p+1;a.push(m,_,b),a.push(_,y,b)}}this.setIndex(a),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var sa=class n extends me{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,d=[],g=new F,x=new F,f=[],v=[],S=[],u=[];for(let h=0;h<=i;h++){let p=[],m=h/i,_=o+m*a,y=t*Math.cos(_),b=Math.sqrt(t*t-y*y),w=0;h===0&&o===0?w=.5/e:h===i&&l===Math.PI&&(w=-.5/e);for(let M=0;M<=e;M++){let E=M/e,C=r+E*s;g.x=-b*Math.cos(C),g.y=y,g.z=b*Math.sin(C),v.push(g.x,g.y,g.z),x.copy(g).normalize(),S.push(x.x,x.y,x.z),u.push(E+w,1-m),p.push(c++)}d.push(p)}for(let h=0;h<i;h++)for(let p=0;p<e;p++){let m=d[h][p+1],_=d[h][p],y=d[h+1][p],b=d[h+1][p+1];(h!==0||o>0)&&f.push(m,_,b),(h!==i-1||l<Math.PI)&&f.push(_,y,b)}this.setIndex(f),this.setAttribute("position",new Wt(v,3)),this.setAttribute("normal",new Wt(S,3)),this.setAttribute("uv",new Wt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ra=class n extends me{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],d=[],g=[],x=new F,f=new F,v=new F;for(let S=0;S<=i;S++){let u=o+S/i*a;for(let h=0;h<=r;h++){let p=h/r*s;f.x=(t+e*Math.cos(u))*Math.cos(p),f.y=(t+e*Math.cos(u))*Math.sin(p),f.z=e*Math.sin(u),c.push(f.x,f.y,f.z),x.x=t*Math.cos(p),x.y=t*Math.sin(p),v.subVectors(f,x).normalize(),d.push(v.x,v.y,v.z),g.push(h/r),g.push(S/i)}}for(let S=1;S<=i;S++)for(let u=1;u<=r;u++){let h=(r+1)*S+u-1,p=(r+1)*(S-1)+u-1,m=(r+1)*(S-1)+u,_=(r+1)*S+u;l.push(h,p,_),l.push(p,m,_)}this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var oa=class n extends me{constructor(t=new Ko(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:r,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new ut,d=new F,g=[],x=[],f=[],v=[];S(),this.setIndex(v),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(f,2));function S(){for(let m=0;m<e;m++)u(m);u(s===!1?e:0),p(),h()}function u(m){d=t.getPointAt(m/e,d);let _=o.normals[m],y=o.binormals[m];for(let b=0;b<=r;b++){let w=b/r*Math.PI*2,M=Math.sin(w),E=-Math.cos(w);l.x=E*_.x+M*y.x,l.y=E*_.y+M*y.y,l.z=E*_.z+M*y.z,l.normalize(),x.push(l.x,l.y,l.z),a.x=d.x+i*l.x,a.y=d.y+i*l.y,a.z=d.z+i*l.z,g.push(a.x,a.y,a.z)}}function h(){for(let m=1;m<=e;m++)for(let _=1;_<=r;_++){let y=(r+1)*(m-1)+(_-1),b=(r+1)*m+(_-1),w=(r+1)*m+_,M=(r+1)*(m-1)+_;v.push(y,b,M),v.push(b,w,M)}}function p(){for(let m=0;m<=e;m++)for(let _=0;_<=r;_++)c.x=m/e,c.y=_/r,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Jl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var aa=class extends Bn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Nt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function qs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];if(vf(r))r.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone();else if(Array.isArray(r))if(vf(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();t[e][i]=s}else t[e][i]=r.slice();else t[e][i]=r}}return t}function mn(n){let t={};for(let e=0;e<n.length;e++){let i=qs(n[e]);for(let r in i)t[r]=i[r]}return t}function vf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Xm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ou(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var Jn={clone:qs,merge:mn},qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$m=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,be=class extends Bn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qm,this.fragmentShader=$m,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=Xm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let r=t.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=e[r.value]||null;break;case"c":this.uniforms[i].value=new Nt().setHex(r.value);break;case"v2":this.uniforms[i].value=new ut().fromArray(r.value);break;case"v3":this.uniforms[i].value=new F().fromArray(r.value);break;case"v4":this.uniforms[i].value=new we().fromArray(r.value);break;case"m3":this.uniforms[i].value=new te().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Jt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Fr=class extends be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Or=class extends Bn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qr,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Br=class extends Or{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return le(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var la=class extends Bn{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qr,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},kr=class extends Bn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qr,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=mc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},jl=class extends Bn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ql=class extends Bn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function yr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function au(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ys=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tc=class extends ys{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hu,endingEnd:hu}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case uu:s=t,a=2*e-i;break;case du:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case uu:o=t,l=2*i-e;break;case du:o=1,l=i+r[1]-r[0];break;default:o=t-1,l=e}let c=(i-e)*.5,d=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=s*d,this._offsetNext=o*d}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,d=this._offsetPrev,g=this._offsetNext,x=this._weightPrev,f=this._weightNext,v=(i-e)/(r-e),S=v*v,u=S*v,h=-x*u+2*x*S-x*v,p=(1+x)*u+(-1.5-2*x)*S+(-.5+x)*v+1,m=(-1-f)*u+(1.5+f)*S+.5*v,_=f*u-f*S;for(let y=0;y!==a;++y)s[y]=h*o[d+y]+p*o[c+y]+m*o[l+y]+_*o[g+y];return s}},ec=class extends ys{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,d=(i-e)/(r-e),g=1-d;for(let x=0;x!==a;++x)s[x]=o[c+x]*g+o[l+x]*d;return s}},nc=class extends ys{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},ic=class extends ys{interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,d=this.inTangents,g=this.outTangents;if(!d||!g){let v=(i-e)/(r-e),S=1-v;for(let u=0;u!==a;++u)s[u]=o[c+u]*S+o[l+u]*v;return s}let x=a*2,f=t-1;for(let v=0;v!==a;++v){let S=o[c+v],u=o[l+v],h=f*x+v*2,p=g[h],m=g[h+1],_=t*x+v*2,y=d[_],b=d[_+1],w=Zm(i,e,p,y,r);s[v]=o0(w,S,m,b,u)}return s}};function o0(n,t,e,i,r){let s=1-n;return s*s*s*t+3*s*s*n*e+3*s*n*n*i+n*n*n*r}function Ym(n,t,e,i,r){let s=1-n;return 3*s*s*(e-t)+6*s*n*(i-e)+3*n*n*(r-i)}function Zm(n,t,e,i,r){let s=(n-t)/(r-t);for(let o=0;o<8;o++){let a=o0(s,t,e,i,r)-n;if(Math.abs(a)<1e-10)break;let l=Ym(s,t,e,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var Vn=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yr(e,this.TimeBufferType),this.values=yr(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:yr(t.times,Array),values:yr(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r),au(t.settings)&&(i.settings={inTangents:yr(t.settings.inTangents,Array),outTangents:yr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ic(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Lo:e=this.InterpolantFactoryMethodDiscrete;break;case Fl:e=this.InterpolantFactoryMethodLinear;break;case El:e=this.InterpolantFactoryMethodSmooth;break;case cu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Kt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lo;case this.InterpolantFactoryMethodLinear:return Fl;case this.InterpolantFactoryMethodSmooth:return El;case this.InterpolantFactoryMethodBezier:return cu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t;au(this.settings)&&(_f(this.settings.inTangents,t),_f(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Qt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Qt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&Qp(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){Qt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===El,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],d=t[a+1];if(c!==d&&(a!==1||c!==t[0]))if(r)l=!0;else{let g=a*i,x=g-i,f=g+i;for(let v=0;v!==i;++v){let S=e[g+v];if(S!==e[x+v]||S!==e[f+v]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let g=a*i,x=o*i;for(let f=0;f!==i;++f)e[x+f]=e[g+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,au(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function _f(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=Fl;var bs=class extends Vn{constructor(t,e,i){super(t,e,i)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Lo;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends Vn{constructor(t,e,i,r){super(t,e,i,r)}};sc.prototype.ValueTypeName="color";var rc=class extends Vn{constructor(t,e,i,r){super(t,e,i,r)}};rc.prototype.ValueTypeName="number";var oc=class extends ys{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(r-e),c=t*a;for(let d=c+a;c!==d;c+=4)on.slerpFlat(s,0,o,c-a,o,c,l);return s}},ca=class extends Vn{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new oc(this.times,this.values,this.getValueSize(),t)}};ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends Vn{constructor(t,e,i){super(t,e,i)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Lo;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var ac=class extends Vn{constructor(t,e,i,r){super(t,e,i,r)}};ac.prototype.ValueTypeName="vector";var lc=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(d){a++,s===!1&&r.onStart!==void 0&&r.onStart(d,o,a),s=!0},this.itemEnd=function(d){o++,r.onProgress!==void 0&&r.onProgress(d,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,g){return c.push(d,g),this},this.removeHandler=function(d){let g=c.indexOf(d);return g!==-1&&c.splice(g,2),this},this.getHandler=function(d){for(let g=0,x=c.length;g<x;g+=2){let f=c[g],v=c[g+1];if(f.global&&(f.lastIndex=0),f.test(d))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},a0=new lc,cc=class{constructor(t){this.manager=t!==void 0?t:a0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};cc.DEFAULT_MATERIAL_NAME="__DEFAULT";var zr=class extends en{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ha=class extends zr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},lu=new Jt,yf=new F,bf=new F,hc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;yf.setFromMatrixPosition(t.matrixWorld),e.position.copy(yf),bf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,r){lu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(lu,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;t.coordinateSystem===Er||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(lu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Sl=new F,wl=new on,yi=new F,ua=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Sl,wl,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sl,wl,yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Sl,wl,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sl,wl,yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},gs=new F,Mf=new ut,Sf=new ut,dn=class extends ua{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ol*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Al*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ol*2*Math.atan(Math.tan(Al*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gs.x,gs.y).multiplyScalar(-t/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gs.x,gs.y).multiplyScalar(-t/gs.z)}getViewSize(t,e){return this.getViewBounds(t,Mf,Sf),e.subVectors(Sf,Mf)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Al*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ss=class extends ua{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xu=class extends hc{constructor(){super(new Ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vr=class extends zr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new xu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},da=class extends zr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var br=-90,Mr=1,uc=class extends en{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new dn(br,Mr,t,e);r.layers=this.layers,this.add(r);let s=new dn(br,Mr,t,e);s.layers=this.layers,this.add(s);let o=new dn(br,Mr,t,e);o.layers=this.layers,this.add(o);let a=new dn(br,Mr,t,e);a.layers=this.layers,this.add(a);let l=new dn(br,Mr,t,e);l.layers=this.layers,this.add(l);let c=new dn(br,Mr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===ai)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Er)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,d]=this.children,g=t.getRenderTarget(),x=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let S=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let u=!1;t.isWebGLRenderer===!0?u=t.state.buffers.depth.getReversed():u=t.reversedDepthBuffer,t.setRenderTarget(i,0,r),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,r),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,r),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,r),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,r),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.generateMipmaps=S,t.setRenderTarget(i,5,r),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(g,x,f),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},dc=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},fa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Jm.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Jm(){this._document.hidden===!1&&this.reset()}var Bu="\\[\\]\\.:\\/",Km=new RegExp("["+Bu+"]","g"),ku="[^"+Bu+"]",jm="[^"+Bu.replace("\\.","")+"]",Qm=/((?:WC+[\/:])*)/.source.replace("WC",ku),tg=/(WCOD+)?/.source.replace("WCOD",jm),eg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ku),ng=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ku),ig=new RegExp("^"+Qm+tg+eg+ng+"$"),sg=["material","materials","bones","map"],vu=class{constructor(t,e,i){let r=i||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Le=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Km,"")}static parseTrackName(t){let e=ig.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);sg.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=vu;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eb=new Float32Array(1);var _u=class n{static{n.prototype.isMatrix2=!0}constructor(t,e,i,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=r,this}};function zu(n,t,e,i){let r=rg(i);switch(e){case Iu:return n*t;case Du:return n*t/r.components*r.byteLength;case Mc:return n*t/r.components*r.byteLength;case As:return n*t*2/r.components*r.byteLength;case Sc:return n*t*2/r.components*r.byteLength;case Lu:return n*t*3/r.components*r.byteLength;case pn:return n*t*4/r.components*r.byteLength;case wc:return n*t*4/r.components*r.byteLength;case Ea:case Ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Aa:case Ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Tc:case Rc:return Math.max(n,16)*Math.max(t,8)/4;case Ec:case Ac:return Math.max(n,8)*Math.max(t,8)/2;case Cc:case Pc:case Lc:case Dc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ic:case Ca:case Nc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case kc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case zc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Xc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case qc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case $c:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Yc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Zc:case Jc:case Kc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case jc:case Qc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Pa:case th:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rg(n){switch(n){case fn:case Au:return{byteLength:1,components:1};case Xr:case Ru:case nn:return{byteLength:2,components:1};case yc:case bc:return{byteLength:2,components:4};case hi:case _c:case ui:return{byteLength:4,components:1};case Cu:case Pu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function C0(){let n=null,t=!1,e=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),e(s,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function ag(n){let t=new WeakMap;function e(a,l){let c=a.array,d=a.usage,g=c.byteLength,x=n.createBuffer();n.bindBuffer(l,x),n.bufferData(l,c,d),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:x,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:g}}function i(a,l,c){let d=l.array,g=l.updateRanges;if(n.bindBuffer(c,a),g.length===0)n.bufferSubData(c,0,d);else{g.sort((f,v)=>f.start-v.start);let x=0;for(let f=1;f<g.length;f++){let v=g[x],S=g[f];S.start<=v.start+v.count+1?v.count=Math.max(v.count,S.start+S.count-v.start):(++x,g[x]=S)}g.length=x+1;for(let f=0,v=g.length;f<v;f++){let S=g[f];n.bufferSubData(c,S.start*d.BYTES_PER_ELEMENT,d,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var lg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cg=`#ifdef USE_ALPHAHASH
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
#endif`,hg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ug=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pg=`#ifdef USE_AOMAP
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
#endif`,mg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gg=`#ifdef USE_BATCHING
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
#endif`,xg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bg=`#ifdef USE_IRIDESCENCE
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
#endif`,Mg=`#ifdef USE_BUMPMAP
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ig=`#define PI 3.141592653589793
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
} // validated`,Lg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Og=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bg="gl_FragColor = linearToOutputTexel( gl_FragColor );",kg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$g=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zg=`#ifdef USE_GRADIENTMAP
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
}`,Jg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,t1=`#ifdef USE_ENVMAP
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
#endif`,e1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r1=`PhysicalMaterial material;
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
#endif`,o1=`uniform sampler2D dfgLUT;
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
}`,a1=`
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
#endif`,l1=`#if defined( RE_IndirectDiffuse )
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
#endif`,c1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h1=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,u1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v1=`#if defined( USE_POINTS_UV )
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
#endif`,_1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,S1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w1=`#ifdef USE_MORPHTARGETS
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
#endif`,E1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,A1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,I1=`#ifdef USE_NORMALMAP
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
#endif`,L1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,B1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,G1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$1=`float getShadowMask() {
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
}`,Y1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z1=`#ifdef USE_SKINNING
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
#endif`,J1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K1=`#ifdef USE_SKINNING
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
#endif`,j1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ex=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nx=`#ifdef USE_TRANSMISSION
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
#endif`,ix=`#ifdef USE_TRANSMISSION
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ax=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cx=`uniform sampler2D t2D;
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
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ux=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`#include <common>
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
}`,mx=`#if DEPTH_PACKING == 3200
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
}`,gx=`#define DISTANCE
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
}`,xx=`#define DISTANCE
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
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_x=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`uniform float scale;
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
}`,bx=`uniform vec3 diffuse;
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
}`,Mx=`#include <common>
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
}`,Sx=`uniform vec3 diffuse;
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
}`,wx=`#define LAMBERT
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
}`,Ex=`#define LAMBERT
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
}`,Tx=`#define MATCAP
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
}`,Ax=`#define MATCAP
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
}`,Rx=`#define NORMAL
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
}`,Cx=`#define NORMAL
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
}`,Px=`#define PHONG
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
}`,Ix=`#define PHONG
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
}`,Lx=`#define STANDARD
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
}`,Dx=`#define STANDARD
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
}`,Nx=`#define TOON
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
}`,Ux=`#define TOON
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
}`,Fx=`uniform float size;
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
}`,Ox=`uniform vec3 diffuse;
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
}`,Bx=`#include <common>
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
}`,kx=`uniform vec3 color;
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
}`,zx=`uniform float rotation;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:lg,alphahash_pars_fragment:cg,alphamap_fragment:hg,alphamap_pars_fragment:ug,alphatest_fragment:dg,alphatest_pars_fragment:fg,aomap_fragment:pg,aomap_pars_fragment:mg,batching_pars_vertex:gg,batching_vertex:xg,begin_vertex:vg,beginnormal_vertex:_g,bsdfs:yg,iridescence_fragment:bg,bumpmap_pars_fragment:Mg,clipping_planes_fragment:Sg,clipping_planes_pars_fragment:wg,clipping_planes_pars_vertex:Eg,clipping_planes_vertex:Tg,color_fragment:Ag,color_pars_fragment:Rg,color_pars_vertex:Cg,color_vertex:Pg,common:Ig,cube_uv_reflection_fragment:Lg,defaultnormal_vertex:Dg,displacementmap_pars_vertex:Ng,displacementmap_vertex:Ug,emissivemap_fragment:Fg,emissivemap_pars_fragment:Og,colorspace_fragment:Bg,colorspace_pars_fragment:kg,envmap_fragment:zg,envmap_common_pars_fragment:Vg,envmap_pars_fragment:Hg,envmap_pars_vertex:Gg,envmap_physical_pars_fragment:t1,envmap_vertex:Wg,fog_vertex:Xg,fog_pars_vertex:qg,fog_fragment:$g,fog_pars_fragment:Yg,gradientmap_pars_fragment:Zg,lightmap_pars_fragment:Jg,lights_lambert_fragment:Kg,lights_lambert_pars_fragment:jg,lights_pars_begin:Qg,lights_toon_fragment:e1,lights_toon_pars_fragment:n1,lights_phong_fragment:i1,lights_phong_pars_fragment:s1,lights_physical_fragment:r1,lights_physical_pars_fragment:o1,lights_fragment_begin:a1,lights_fragment_maps:l1,lights_fragment_end:c1,lightprobes_pars_fragment:h1,logdepthbuf_fragment:u1,logdepthbuf_pars_fragment:d1,logdepthbuf_pars_vertex:f1,logdepthbuf_vertex:p1,map_fragment:m1,map_pars_fragment:g1,map_particle_fragment:x1,map_particle_pars_fragment:v1,metalnessmap_fragment:_1,metalnessmap_pars_fragment:y1,morphinstance_vertex:b1,morphcolor_vertex:M1,morphnormal_vertex:S1,morphtarget_pars_vertex:w1,morphtarget_vertex:E1,normal_fragment_begin:T1,normal_fragment_maps:A1,normal_pars_fragment:R1,normal_pars_vertex:C1,normal_vertex:P1,normalmap_pars_fragment:I1,clearcoat_normal_fragment_begin:L1,clearcoat_normal_fragment_maps:D1,clearcoat_pars_fragment:N1,iridescence_pars_fragment:U1,opaque_fragment:F1,packing:O1,premultiplied_alpha_fragment:B1,project_vertex:k1,dithering_fragment:z1,dithering_pars_fragment:V1,roughnessmap_fragment:H1,roughnessmap_pars_fragment:G1,shadowmap_pars_fragment:W1,shadowmap_pars_vertex:X1,shadowmap_vertex:q1,shadowmask_pars_fragment:$1,skinbase_vertex:Y1,skinning_pars_vertex:Z1,skinning_vertex:J1,skinnormal_vertex:K1,specularmap_fragment:j1,specularmap_pars_fragment:Q1,tonemapping_fragment:tx,tonemapping_pars_fragment:ex,transmission_fragment:nx,transmission_pars_fragment:ix,uv_pars_fragment:sx,uv_pars_vertex:rx,uv_vertex:ox,worldpos_vertex:ax,background_vert:lx,background_frag:cx,backgroundCube_vert:hx,backgroundCube_frag:ux,cube_vert:dx,cube_frag:fx,depth_vert:px,depth_frag:mx,distance_vert:gx,distance_frag:xx,equirect_vert:vx,equirect_frag:_x,linedashed_vert:yx,linedashed_frag:bx,meshbasic_vert:Mx,meshbasic_frag:Sx,meshlambert_vert:wx,meshlambert_frag:Ex,meshmatcap_vert:Tx,meshmatcap_frag:Ax,meshnormal_vert:Rx,meshnormal_frag:Cx,meshphong_vert:Px,meshphong_frag:Ix,meshphysical_vert:Lx,meshphysical_frag:Dx,meshtoon_vert:Nx,meshtoon_frag:Ux,points_vert:Fx,points_frag:Ox,shadow_vert:Bx,shadow_frag:kx,sprite_vert:zx,sprite_frag:Vx},Rt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new F},probesMax:{value:new F},probesResolution:{value:new F}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Ii={basic:{uniforms:mn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:mn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:mn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:mn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:mn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:mn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:mn([Rt.points,Rt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:mn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:mn([Rt.common,Rt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:mn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:mn([Rt.sprite,Rt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:mn([Rt.common,Rt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:mn([Rt.lights,Rt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Ii.physical={uniforms:mn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var ih={r:0,b:0,g:0},Hx=new Jt,P0=new te;P0.set(-1,0,0,0,1,0,0,0,1);function Gx(n,t,e,i,r,s){let o=new Nt(0),a=r===!0?0:1,l,c,d=null,g=0,x=null;function f(p){let m=p.isScene===!0?p.background:null;if(m&&m.isTexture){let _=p.backgroundBlurriness>0;m=t.get(m,_)}return m}function v(p){let m=!1,_=f(p);_===null?u(o,a):_&&_.isColor&&(u(_,1),m=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(n.autoClear||m)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(p,m){let _=f(m);_&&(_.isCubeTexture||_.mapping===Sa)?(c===void 0&&(c=new Se(new ln(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:qs(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hx.makeRotationFromEuler(m.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(P0),c.material.toneMapped=he.getTransfer(_.colorSpace)!==ye,(d!==_||g!==_.version||x!==n.toneMapping)&&(c.material.needsUpdate=!0,d=_,g=_.version,x=n.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Se(new li(2,2),new be({name:"BackgroundMaterial",uniforms:qs(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=he.getTransfer(_.colorSpace)!==ye,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||g!==_.version||x!==n.toneMapping)&&(l.material.needsUpdate=!0,d=_,g=_.version,x=n.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function u(p,m){p.getRGB(ih,Ou(n)),e.buffers.color.setClear(ih.r,ih.g,ih.b,m,s)}function h(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(p,m=1){o.set(p),a=m,u(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(p){a=p,u(o,a)},render:v,addToRenderList:S,dispose:h}}function Wx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=x(null),s=r,o=!1;function a(I,P,U,N,B){let q=!1,Y=g(I,N,U,P);s!==Y&&(s=Y,c(s.object)),q=f(I,N,U,B),q&&v(I,N,U,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,_(I,P,U,N),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function d(I){return n.deleteVertexArray(I)}function g(I,P,U,N){let B=N.wireframe===!0,q=i[P.id];q===void 0&&(q={},i[P.id]=q);let Y=I.isInstancedMesh===!0?I.id:0,W=q[Y];W===void 0&&(W={},q[Y]=W);let L=W[U.id];L===void 0&&(L={},W[U.id]=L);let k=L[B];return k===void 0&&(k=x(l()),L[B]=k),k}function x(I){let P=[],U=[],N=[];for(let B=0;B<e;B++)P[B]=0,U[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:N,object:I,attributes:{},index:null}}function f(I,P,U,N){let B=s.attributes,q=P.attributes,Y=0,W=U.getAttributes();for(let L in W)if(W[L].location>=0){let z=B[L],Q=q[L];if(Q===void 0&&(L==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),L==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor)),z===void 0||z.attribute!==Q||Q&&z.data!==Q.data)return!0;Y++}return s.attributesNum!==Y||s.index!==N}function v(I,P,U,N){let B={},q=P.attributes,Y=0,W=U.getAttributes();for(let L in W)if(W[L].location>=0){let z=q[L];z===void 0&&(L==="instanceMatrix"&&I.instanceMatrix&&(z=I.instanceMatrix),L==="instanceColor"&&I.instanceColor&&(z=I.instanceColor));let Q={};Q.attribute=z,z&&z.data&&(Q.data=z.data),B[L]=Q,Y++}s.attributes=B,s.attributesNum=Y,s.index=N}function S(){let I=s.newAttributes;for(let P=0,U=I.length;P<U;P++)I[P]=0}function u(I){h(I,0)}function h(I,P){let U=s.newAttributes,N=s.enabledAttributes,B=s.attributeDivisors;U[I]=1,N[I]===0&&(n.enableVertexAttribArray(I),N[I]=1),B[I]!==P&&(n.vertexAttribDivisor(I,P),B[I]=P)}function p(){let I=s.newAttributes,P=s.enabledAttributes;for(let U=0,N=P.length;U<N;U++)P[U]!==I[U]&&(n.disableVertexAttribArray(U),P[U]=0)}function m(I,P,U,N,B,q,Y){Y===!0?n.vertexAttribIPointer(I,P,U,B,q):n.vertexAttribPointer(I,P,U,N,B,q)}function _(I,P,U,N){S();let B=N.attributes,q=U.getAttributes(),Y=P.defaultAttributeValues;for(let W in q){let L=q[W];if(L.location>=0){let k=B[W];if(k===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(k=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(k=I.instanceColor)),k!==void 0){let z=k.normalized,Q=k.itemSize,it=t.get(k);if(it===void 0)continue;let Tt=it.buffer,lt=it.type,ot=it.bytesPerElement,G=lt===n.INT||lt===n.UNSIGNED_INT||k.gpuType===_c;if(k.isInterleavedBufferAttribute){let tt=k.data,ht=tt.stride,At=k.offset;if(tt.isInstancedInterleavedBuffer){for(let ft=0;ft<L.locationSize;ft++)h(L.location+ft,tt.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ft=0;ft<L.locationSize;ft++)u(L.location+ft);n.bindBuffer(n.ARRAY_BUFFER,Tt);for(let ft=0;ft<L.locationSize;ft++)m(L.location+ft,Q/L.locationSize,lt,z,ht*ot,(At+Q/L.locationSize*ft)*ot,G)}else{if(k.isInstancedBufferAttribute){for(let tt=0;tt<L.locationSize;tt++)h(L.location+tt,k.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let tt=0;tt<L.locationSize;tt++)u(L.location+tt);n.bindBuffer(n.ARRAY_BUFFER,Tt);for(let tt=0;tt<L.locationSize;tt++)m(L.location+tt,Q/L.locationSize,lt,z,Q*ot,Q/L.locationSize*tt*ot,G)}}else if(Y!==void 0){let z=Y[W];if(z!==void 0)switch(z.length){case 2:n.vertexAttrib2fv(L.location,z);break;case 3:n.vertexAttrib3fv(L.location,z);break;case 4:n.vertexAttrib4fv(L.location,z);break;default:n.vertexAttrib1fv(L.location,z)}}}}p()}function y(){E();for(let I in i){let P=i[I];for(let U in P){let N=P[U];for(let B in N){let q=N[B];for(let Y in q)d(q[Y].object),delete q[Y];delete N[B]}}delete i[I]}}function b(I){if(i[I.id]===void 0)return;let P=i[I.id];for(let U in P){let N=P[U];for(let B in N){let q=N[B];for(let Y in q)d(q[Y].object),delete q[Y];delete N[B]}}delete i[I.id]}function w(I){for(let P in i){let U=i[P];for(let N in U){let B=U[N];if(B[I.id]===void 0)continue;let q=B[I.id];for(let Y in q)d(q[Y].object),delete q[Y];delete B[I.id]}}}function M(I){for(let P in i){let U=i[P],N=I.isInstancedMesh===!0?I.id:0,B=U[N];if(B!==void 0){for(let q in B){let Y=B[q];for(let W in Y)d(Y[W].object),delete Y[W];delete B[q]}delete U[N],Object.keys(U).length===0&&delete i[P]}}}function E(){C(),o=!0,s!==r&&(s=r,c(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:C,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:w,initAttributes:S,enableAttribute:u,disableUnusedAttributes:p}}function Xx(n,t,e){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),e.update(c,i,d))}function a(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let x=0;for(let f=0;f<d;f++)x+=c[f];e.update(x,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function qx(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==pn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let M=w===nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==fn&&w!==ui&&!M&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",d=l(c);d!==c&&(Kt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let g=e.logarithmicDepthBuffer===!0,x=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&x===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),u=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:g,reversedDepthBuffer:x,maxTextures:f,maxVertexTextures:v,maxTextureSize:S,maxCubemapSize:u,maxAttributes:h,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:_,maxSamples:y,samples:b}}function $x(n){let t=this,e=null,i=0,r=!1,s=!1,o=new oi,a=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,x){let f=g.length!==0||x||i!==0||r;return r=x,i=g.length,f},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(g,x){e=d(g,x,0)},this.setState=function(g,x,f){let v=g.clippingPlanes,S=g.clipIntersection,u=g.clipShadows,h=n.get(g);if(!r||v===null||v.length===0||s&&!u)s?d(null):c();else{let p=s?0:i,m=p*4,_=h.clippingState||null;l.value=_,_=d(v,x,m,f);for(let y=0;y!==m;++y)_[y]=e[y];h.clippingState=_,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=p}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(g,x,f,v){let S=g!==null?g.length:0,u=null;if(S!==0){if(u=l.value,v!==!0||u===null){let h=f+S*4,p=x.matrixWorldInverse;a.getNormalMatrix(p),(u===null||u.length<h)&&(u=new Float32Array(h));for(let m=0,_=f;m!==S;++m,_+=4)o.copy(g[m]).applyMatrix4(p,a),o.normal.toArray(u,_),u[_+3]=o.constant}l.value=u,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,u}}var Zr=4,Yx=6,Zx=20,Jx=256,Ia=new Ss,l0=new Nt,Vu=null,Hu=0,Gu=0,Wu=!1,Kx=new F,$s=new F,Kr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,r=100,s={}){let{size:o=256,position:a=Kx}=s;Vu=this._renderer.getRenderTarget(),Hu=this._renderer.getActiveCubeFace(),Gu=this._renderer.getActiveMipmapLevel(),Wu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=u0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=h0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Vu,Hu,Gu),this._renderer.xr.enabled=Wu,t.scissorTest=!1,Yr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Es||t.mapping===Xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vu=this._renderer.getRenderTarget(),Hu=this._renderer.getActiveCubeFace(),Gu=this._renderer.getActiveMipmapLevel(),Wu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ye,minFilter:Ye,generateMipmaps:!1,type:nn,format:pn,colorSpace:Do,depthBuffer:!1},r=c0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=c0(t,e,i);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=jx(s)),this._blurMaterial=tv(s,t,e),this._ggxMaterial=Qx(s,t,e)}return r}_compileMaterial(t){let e=new Se(new me,t);this._renderer.compile(e,Ia)}_sceneToCubeUV(t,e,i,r,s){let l=new dn(90,1,e,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],g=this._renderer,x=g.autoClear,f=g.toneMapping;g.getClearColor(l0),g.toneMapping=ci,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(r),g.clearDepth(),g.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Se(new ln,new wi({name:"PMREM.Background",side:An,depthWrite:!1,depthTest:!1})));let S=this._backgroundBox,u=S.material,h=!1,p=t.background;p?p.isColor&&(u.color.copy(p),t.background=null,h=!0):(u.color.copy(l0),h=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(l.up.set(0,c[m],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+d[m],s.y,s.z)):_===1?(l.up.set(0,0,c[m]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+d[m],s.z)):(l.up.set(0,c[m],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+d[m]));let y=this._cubeSize;Yr(r,_*y,m>2?y:0,y,y),g.setRenderTarget(r),h&&g.render(S,l),g.render(t,l)}g.toneMapping=f,g.autoClear=x,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===Es||t.mapping===Xs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=u0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=h0());let s=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;let a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;Yr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Ia)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=i}_applyGGXFilter(t,e,i){let r=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,c=i/(this._lodMeshes.length-1),d=e/(this._lodMeshes.length-1),g=Math.sqrt(c*c-d*d),x=c*1.25,f=g*x,{_lodMax:v}=this,S=this._sizeLods[i],u=3*S*(i>v-Zr?i-v+Zr:0),h=4*(this._cubeSize-S);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=v-e,Yr(s,u,h,3*S,2*S),r.setRenderTarget(s),r.render(a,Ia),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=v-i,Yr(t,u,h,3*S,2*S),r.setRenderTarget(t),r.render(a,Ia)}_blur(t,e,i,r){let s=this._pingPongRenderTarget,o=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(t,s,e,i,o),this._blurPass(s,t,i,i,o)}_blurPass(t,e,i,r,s){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[r];l.material=a;let c=a.uniforms;c.envMap.value=t.texture,c.sigma.value=s,c.mipInt.value=this._lodMax-i;let d=this._sizeLods[r],g=3*d*(r>this._lodMax-Zr?r-this._lodMax+Zr:0),x=4*(this._cubeSize-d);Yr(e,g,x,3*d,2*d),o.setRenderTarget(e),o.render(l,Ia)}};function jx(n){let t=[],e=[],i=n,r=n-Zr+1+Yx;for(let s=0;s<r;s++){let o=Math.pow(2,i);t.push(o);let a=1/(o-2),l=-a,c=1+a,d=[l,l,c,l,c,c,l,l,c,c,l,c],g=6,x=6,f=3,v=new Float32Array(f*x*g),S=new Float32Array(f*x*g);for(let h=0;h<g;h++){let p=h%3*2/3-1,m=h>2?0:-1,_=[p,m,0,p+2/3,m,0,p+2/3,m+1,0,p,m,0,p+2/3,m+1,0,p,m+1,0];v.set(_,f*x*h);for(let y=0;y<x;y++){let b=d[y*2]*2-1,w=d[y*2+1]*2-1;h===0?$s.set(1,w,b):h===1?$s.set(-b,1,-w):h===2?$s.set(-b,w,1):h===3?$s.set(-1,w,-b):h===4?$s.set(-b,-1,w):$s.set(b,w,-1),$s.toArray(S,(h*x+y)*f)}}let u=new me;u.setAttribute("position",new In(v,f)),u.setAttribute("outputDirection",new In(S,f)),e.push(new Se(u,null)),i>Zr&&i--}return{lodMeshes:e,sizeLods:t}}function c0(n,t,e){let i=new Ve(n,t,e);return i.texture.mapping=Sa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Yr(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function Qx(n,t,e){return new be({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Jx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ah(),fragmentShader:`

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
		`,blending:Ge,depthTest:!1,depthWrite:!1})}function tv(n,t,e){return new be({name:"SphericalGaussianBlur",defines:{SAMPLES:Zx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:ah(),fragmentShader:`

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
		`,blending:Ge,depthTest:!1,depthWrite:!1})}function h0(){return new be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ah(),fragmentShader:`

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
		`,blending:Ge,depthTest:!1,depthWrite:!1})}function u0(){return new be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ge,depthTest:!1,depthWrite:!1})}function ah(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var rh=class extends Ve{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Ho(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ln(5,5,5),s=new be({name:"CubemapFromEquirect",uniforms:qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:Ge});s.uniforms.tEquirect.value=e;let o=new Se(r,s),a=e.minFilter;return e.minFilter===Ri&&(e.minFilter=Ye),new uc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}};function ev(n){let t=new WeakMap,e=new WeakMap,i=null;function r(x,f=!1){return x==null?null:f?o(x):s(x)}function s(x){if(x&&x.isTexture){let f=x.mapping;if(f===gc||f===xc)if(t.has(x)){let v=t.get(x).texture;return a(v,x.mapping)}else{let v=x.image;if(v&&v.height>0){let S=new rh(v.height);return S.fromEquirectangularTexture(n,x),t.set(x,S),x.addEventListener("dispose",c),a(S.texture,x.mapping)}else return null}}return x}function o(x){if(x&&x.isTexture){let f=x.mapping,v=f===gc||f===xc,S=f===Es||f===Xs;if(v||S){let u=e.get(x),h=u!==void 0?u.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==h)return i===null&&(i=new Kr(n)),u=v?i.fromEquirectangular(x,u):i.fromCubemap(x,u),u.texture.pmremVersion=x.pmremVersion,e.set(x,u),u.texture;if(u!==void 0)return u.texture;{let p=x.image;return v&&p&&p.height>0||S&&p&&l(p)?(i===null&&(i=new Kr(n)),u=v?i.fromEquirectangular(x):i.fromCubemap(x),u.texture.pmremVersion=x.pmremVersion,e.set(x,u),x.addEventListener("dispose",d),u.texture):null}}}return x}function a(x,f){return f===gc?x.mapping=Es:f===xc&&(x.mapping=Xs),x}function l(x){let f=0,v=6;for(let S=0;S<v;S++)x[S]!==void 0&&f++;return f===v}function c(x){let f=x.target;f.removeEventListener("dispose",c);let v=t.get(f);v!==void 0&&(t.delete(f),v.dispose())}function d(x){let f=x.target;f.removeEventListener("dispose",d);let v=e.get(f);v!==void 0&&(e.delete(f),v.dispose())}function g(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:g}}function nv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r=n.getExtension(i);return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&zs("WebGLRenderer: "+i+" extension not supported."),r}}}function iv(n,t,e,i){let r={},s=new WeakMap;function o(g){let x=g.target;x.index!==null&&t.remove(x.index);for(let v in x.attributes)t.remove(x.attributes[v]);x.removeEventListener("dispose",o),delete r[x.id];let f=s.get(x);f&&(t.remove(f),s.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function a(g,x){return r[x.id]===!0||(x.addEventListener("dispose",o),r[x.id]=!0,e.memory.geometries++),x}function l(g){let x=g.attributes;for(let f in x)t.update(x[f],n.ARRAY_BUFFER)}function c(g){let x=[],f=g.index,v=g.attributes.position,S=0;if(v===void 0)return;if(f!==null){let p=f.array;S=f.version;for(let m=0,_=p.length;m<_;m+=3){let y=p[m+0],b=p[m+1],w=p[m+2];x.push(y,b,b,w,w,y)}}else{let p=v.array;S=v.version;for(let m=0,_=p.length/3-1;m<_;m+=3){let y=m+0,b=m+1,w=m+2;x.push(y,b,b,w,w,y)}}let u=new(v.count>=65535?ko:Bo)(x,1);u.version=S;let h=s.get(g);h&&t.remove(h),s.set(g,u)}function d(g){let x=s.get(g);if(x){let f=g.index;f!==null&&x.version<f.version&&c(g)}else c(g);return s.get(g)}return{get:a,update:l,getWireframeAttribute:d}}function sv(n,t,e){let i;function r(g){i=g}let s,o;function a(g){s=g.type,o=g.bytesPerElement}function l(g,x){n.drawElements(i,x,s,g*o),e.update(x,i,1)}function c(g,x,f){f!==0&&(n.drawElementsInstanced(i,x,s,g*o,f),e.update(x,i,f))}function d(g,x,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,x,0,s,g,0,f);let S=0;for(let u=0;u<f;u++)S+=x[u];e.update(S,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function rv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:Qt("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function ov(n,t,e){let i=new WeakMap,r=new we;function s(o,a,l){let c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,g=d!==void 0?d.length:0,x=i.get(a);if(x===void 0||x.count!==g){let E=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",E)};x!==void 0&&x.texture.dispose();let f=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],p=a.morphAttributes.color||[],m=0;f===!0&&(m=1),v===!0&&(m=2),S===!0&&(m=3);let _=a.attributes.position.count*m,y=1;_>t.maxTextureSize&&(y=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*y*4*g),w=new Fo(b,_,y,g);w.type=ui,w.needsUpdate=!0;let M=m*4;for(let C=0;C<g;C++){let I=u[C],P=h[C],U=p[C],N=_*y*4*C;for(let B=0;B<I.count;B++){let q=B*M;f===!0&&(r.fromBufferAttribute(I,B),b[N+q+0]=r.x,b[N+q+1]=r.y,b[N+q+2]=r.z,b[N+q+3]=0),v===!0&&(r.fromBufferAttribute(P,B),b[N+q+4]=r.x,b[N+q+5]=r.y,b[N+q+6]=r.z,b[N+q+7]=0),S===!0&&(r.fromBufferAttribute(U,B),b[N+q+8]=r.x,b[N+q+9]=r.y,b[N+q+10]=r.z,b[N+q+11]=U.itemSize===4?r.w:1)}}x={count:g,texture:w,size:new ut(_,y)},i.set(a,x),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let S=0;S<c.length;S++)f+=c[S];let v=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",x.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}return{update:s}}function av(n,t,e,i,r){let s=new WeakMap;function o(c){let d=r.render.frame,g=c.geometry,x=t.get(c,g);if(s.get(x)!==d&&(t.update(x),s.set(x,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==d&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,d))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==d&&(f.update(),s.set(f,d))}return x}function a(){s=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:o,dispose:a}}var lv={[xa]:"LINEAR_TONE_MAPPING",[va]:"REINHARD_TONE_MAPPING",[_a]:"CINEON_TONE_MAPPING",[ya]:"ACES_FILMIC_TONE_MAPPING",[Ma]:"AGX_TONE_MAPPING",[Ws]:"NEUTRAL_TONE_MAPPING",[ba]:"CUSTOM_TONE_MAPPING"};function cv(n,t,e,i,r,s){let o=new Ve(t,e,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new me;c.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Wt([0,2,0,0,2,0],2));let d=new Fr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new Se(c,d),x=new Ss(-1,1,1,-1,0,1),f=null,v=null,S=!1,u,h=null,p=[],m=!1;this.setSize=function(_,y){o.setSize(_,y),a!==null&&a.setSize(_,y),l!==null&&l.setSize(_,y);for(let b=0;b<p.length;b++){let w=p[b];w.setSize&&w.setSize(_,y)}},this.setEffects=function(_){p=_,m=p.length>0&&p[0].isRenderPass===!0;let y=o.width,b=o.height;p.length>0&&a===null&&(a=new Ve(y,b,{type:nn,depthBuffer:!1,stencilBuffer:!1}),l=new Ve(y,b,{type:nn,depthBuffer:!1,stencilBuffer:!1}));for(let w=0;w<p.length;w++){let M=p[w];M.setSize&&M.setSize(y,b)}},this.begin=function(_,y){if(S||_.toneMapping===ci&&p.length===0)return!1;if(h=y,y!==null){let b=y.width,w=y.height;(o.width!==b||o.height!==w)&&this.setSize(b,w)}return m===!1&&_.setRenderTarget(o),u=_.toneMapping,_.toneMapping=ci,!0},this.hasRenderPass=function(){return m},this.end=function(_,y){_.toneMapping=u,S=!0;let b=o,w=a;for(let M=0;M<p.length;M++){let E=p[M];E.enabled!==!1&&(E.render(_,w,b,y),E.needsSwap!==!1&&(b=w,w=w===a?l:a))}if(f!==_.outputColorSpace||v!==_.toneMapping){f=_.outputColorSpace,v=_.toneMapping,d.defines={},he.getTransfer(f)===ye&&(d.defines.SRGB_TRANSFER="");let M=lv[v];M&&(d.defines[M]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,_.setRenderTarget(h),_.render(g,x),h=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}var I0=new Tn,$u=new Ti(1,1),L0=new Fo,D0=new zl,N0=new Ho,d0=[],f0=[],p0=new Float32Array(16),m0=new Float32Array(9),g0=new Float32Array(4);function jr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=d0[r];if(s===void 0&&(s=new Float32Array(r),d0[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function Ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function lh(n,t){let e=f0[t];e===void 0&&(e=new Int32Array(t),f0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function hv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function uv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2fv(this.addr,t),Je(e,t)}}function dv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;n.uniform3fv(this.addr,t),Je(e,t)}}function fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4fv(this.addr,t),Je(e,t)}}function pv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;g0.set(i),n.uniformMatrix2fv(this.addr,!1,g0),Je(e,i)}}function mv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;m0.set(i),n.uniformMatrix3fv(this.addr,!1,m0),Je(e,i)}}function gv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;p0.set(i),n.uniformMatrix4fv(this.addr,!1,p0),Je(e,i)}}function xv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function vv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2iv(this.addr,t),Je(e,t)}}function _v(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3iv(this.addr,t),Je(e,t)}}function yv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4iv(this.addr,t),Je(e,t)}}function bv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Mv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2uiv(this.addr,t),Je(e,t)}}function Sv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3uiv(this.addr,t),Je(e,t)}}function wv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4uiv(this.addr,t),Je(e,t)}}function Ev(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?($u.compareFunction=e.isReversedDepthBuffer()?nh:eh,s=$u):s=I0,e.setTexture2D(t||s,r)}function Tv(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||D0,r)}function Av(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||N0,r)}function Rv(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||L0,r)}function Cv(n){switch(n){case 5126:return hv;case 35664:return uv;case 35665:return dv;case 35666:return fv;case 35674:return pv;case 35675:return mv;case 35676:return gv;case 5124:case 35670:return xv;case 35667:case 35671:return vv;case 35668:case 35672:return _v;case 35669:case 35673:return yv;case 5125:return bv;case 36294:return Mv;case 36295:return Sv;case 36296:return wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ev;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Rv}}function Pv(n,t){n.uniform1fv(this.addr,t)}function Iv(n,t){let e=jr(t,this.size,2);n.uniform2fv(this.addr,e)}function Lv(n,t){let e=jr(t,this.size,3);n.uniform3fv(this.addr,e)}function Dv(n,t){let e=jr(t,this.size,4);n.uniform4fv(this.addr,e)}function Nv(n,t){let e=jr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Uv(n,t){let e=jr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Fv(n,t){let e=jr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ov(n,t){n.uniform1iv(this.addr,t)}function Bv(n,t){n.uniform2iv(this.addr,t)}function kv(n,t){n.uniform3iv(this.addr,t)}function zv(n,t){n.uniform4iv(this.addr,t)}function Vv(n,t){n.uniform1uiv(this.addr,t)}function Hv(n,t){n.uniform2uiv(this.addr,t)}function Gv(n,t){n.uniform3uiv(this.addr,t)}function Wv(n,t){n.uniform4uiv(this.addr,t)}function Xv(n,t,e){let i=this.cache,r=t.length,s=lh(e,r);Ze(i,s)||(n.uniform1iv(this.addr,s),Je(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=$u:o=I0;for(let a=0;a!==r;++a)e.setTexture2D(t[a]||o,s[a])}function qv(n,t,e){let i=this.cache,r=t.length,s=lh(e,r);Ze(i,s)||(n.uniform1iv(this.addr,s),Je(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||D0,s[o])}function $v(n,t,e){let i=this.cache,r=t.length,s=lh(e,r);Ze(i,s)||(n.uniform1iv(this.addr,s),Je(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||N0,s[o])}function Yv(n,t,e){let i=this.cache,r=t.length,s=lh(e,r);Ze(i,s)||(n.uniform1iv(this.addr,s),Je(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||L0,s[o])}function Zv(n){switch(n){case 5126:return Pv;case 35664:return Iv;case 35665:return Lv;case 35666:return Dv;case 35674:return Nv;case 35675:return Uv;case 35676:return Fv;case 5124:case 35670:return Ov;case 35667:case 35671:return Bv;case 35668:case 35672:return kv;case 35669:case 35673:return zv;case 5125:return Vv;case 36294:return Hv;case 36295:return Gv;case 36296:return Wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return $v;case 36289:case 36303:case 36311:case 36292:return Yv}}var Yu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Cv(e.type)}},Zu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zv(e.type)}},Ju=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},Xu=/(\w+)(\])?(\[|\.)?/g;function x0(n,t){n.seq.push(t),n.map[t.id]=t}function Jv(n,t,e){let i=n.name,r=i.length;for(Xu.lastIndex=0;;){let s=Xu.exec(i),o=Xu.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){x0(e,c===void 0?new Yu(a,n,t):new Zu(a,n,t));break}else{let g=e.map[a];g===void 0&&(g=new Ju(a),x0(e,g)),e=g}}}var Jr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Jv(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function v0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Kv=37297,jv=0;function Qv(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var _0=new te;function t_(n){he._getMatrix(_0,he.workingColorSpace,n);let t=`mat3( ${_0.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(n)){case No:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function y0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Qv(n.getShaderSource(t),a)}else return s}function e_(n,t){let e=t_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var n_={[xa]:"Linear",[va]:"Reinhard",[_a]:"Cineon",[ya]:"ACESFilmic",[Ma]:"AgX",[Ws]:"Neutral",[ba]:"Custom"};function i_(n,t){let e=n_[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var sh=new F;function s_(){he.getLuminanceCoefficients(sh);let n=sh.x.toFixed(4),t=sh.y.toFixed(4),e=sh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function r_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function o_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function a_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Da(n){return n!==""}function b0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function M0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var l_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ku(n){return n.replace(l_,h_)}var c_=new Map;function h_(n,t){let e=ae[t];if(e===void 0){let i=c_.get(t);if(i!==void 0)e=ae[i],Kt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Ku(e)}var u_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function S0(n){return n.replace(u_,d_)}function d_(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function w0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var f_={[Ji]:"SHADOWMAP_TYPE_PCF",[Hr]:"SHADOWMAP_TYPE_VSM"};function p_(n){return f_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var m_={[Es]:"ENVMAP_TYPE_CUBE",[Xs]:"ENVMAP_TYPE_CUBE",[Sa]:"ENVMAP_TYPE_CUBE_UV"};function g_(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":m_[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var x_={[Xs]:"ENVMAP_MODE_REFRACTION"};function v_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":x_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var __={[mc]:"ENVMAP_BLENDING_MULTIPLY",[Bf]:"ENVMAP_BLENDING_MIX",[kf]:"ENVMAP_BLENDING_ADD"};function y_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":__[n.combine]||"ENVMAP_BLENDING_NONE"}function b_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function M_(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=p_(e),c=g_(e),d=v_(e),g=y_(e),x=b_(e),f=r_(e),v=o_(s),S=r.createProgram(),u,h,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Da).join(`
`),u.length>0&&(u+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Da).join(`
`),h.length>0&&(h+=`
`)):(u=[w0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),h=[w0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+g:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?ae.tonemapping_pars_fragment:"",e.toneMapping!==ci?i_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,e_("linearToOutputTexel",e.outputColorSpace),s_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Da).join(`
`)),o=Ku(o),o=b0(o,e),o=M0(o,e),a=Ku(a),a=b0(a,e),a=M0(a,e),o=S0(o),a=S0(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,u=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,h=["#define varying in",e.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let m=p+u+o,_=p+h+a,y=v0(r,r.VERTEX_SHADER,m),b=v0(r,r.FRAGMENT_SHADER,_);r.attachShader(S,y),r.attachShader(S,b),e.index0AttributeName!==void 0?r.bindAttribLocation(S,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function w(I){if(n.debug.checkShaderErrors){let P=r.getProgramInfoLog(S)||"",U=r.getShaderInfoLog(y)||"",N=r.getShaderInfoLog(b)||"",B=P.trim(),q=U.trim(),Y=N.trim(),W=!0,L=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,S,y,b);else{let k=y0(r,y,"vertex"),z=y0(r,b,"fragment");Qt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(S,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+B+`
`+k+`
`+z)}else B!==""?Kt("WebGLProgram: Program Info Log:",B):(q===""||Y==="")&&(L=!1);L&&(I.diagnostics={runnable:W,programLog:B,vertexShader:{log:q,prefix:u},fragmentShader:{log:Y,prefix:h}})}r.deleteShader(y),r.deleteShader(b),M=new Jr(r,S),E=a_(r,S)}let M;this.getUniforms=function(){return M===void 0&&w(this),M};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(S,Kv)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jv++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=y,this.fragmentShader=b,this}var S_=0,ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Qu(t),e.set(t,i)),i}},Qu=class{constructor(t){this.id=S_++,this.code=t,this.usedTimes=0}};function w_(n){return n===As||n===Ca||n===Pa}function E_(n,t,e,i,r,s){let o=new Oo,a=new ju,l=new Set,c=[],d=new Map,g=i.logarithmicDepthBuffer,x=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function S(M,E,C,I,P,U){let N=I.fog,B=P.geometry,q=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?I.environment:null,Y=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,W=t.get(M.envMap||q,Y),L=W&&W.mapping===Sa?W.image.height:null,k=f[M.type];M.precision!==null&&(x=i.getMaxPrecision(M.precision),x!==M.precision&&Kt("WebGLProgram.getParameters:",M.precision,"not supported, using",x,"instead."));let z=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Q=z!==void 0?z.length:0,it=0;B.morphAttributes.position!==void 0&&(it=1),B.morphAttributes.normal!==void 0&&(it=2),B.morphAttributes.color!==void 0&&(it=3);let Tt,lt,ot,G;if(k){let ie=Ii[k];Tt=ie.vertexShader,lt=ie.fragmentShader}else{Tt=M.vertexShader,lt=M.fragmentShader;let ie=a.getVertexShaderStage(M),pe=a.getFragmentShaderStage(M);a.update(M,ie,pe),ot=ie.id,G=pe.id}let tt=n.getRenderTarget(),ht=n.state.buffers.depth.getReversed(),At=P.isInstancedMesh===!0,ft=P.isBatchedMesh===!0,Lt=!!M.map,Yt=!!M.matcap,st=!!W,ct=!!M.aoMap,dt=!!M.lightMap,pt=!!M.bumpMap&&M.wireframe===!1,xt=!!M.normalMap,Ft=!!M.displacementMap,Ot=!!M.emissiveMap,Xt=!!M.metalnessMap,Zt=!!M.roughnessMap,O=M.anisotropy>0,ce=M.clearcoat>0,ne=M.dispersion>0,D=M.retroreflectivity>0,T=M.iridescence>0,X=M.sheen>0,$=M.transmission>0,et=O&&!!M.anisotropyMap,gt=ce&&!!M.clearcoatMap,yt=ce&&!!M.clearcoatNormalMap,nt=ce&&!!M.clearcoatRoughnessMap,at=T&&!!M.iridescenceMap,Mt=T&&!!M.iridescenceThicknessMap,zt=X&&!!M.sheenColorMap,bt=X&&!!M.sheenRoughnessMap,_t=!!M.specularMap,kt=!!M.specularColorMap,Vt=!!M.specularIntensityMap,jt=$&&!!M.transmissionMap,H=$&&!!M.thicknessMap,Et=!!M.gradientMap,rt=!!M.alphaMap,wt=M.alphaTest>0,Pt=!!M.alphaHash,mt=!!M.extensions,vt=ci;M.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(vt=n.toneMapping);let St={shaderID:k,shaderType:M.type,shaderName:M.name,vertexShader:Tt,fragmentShader:lt,defines:M.defines,customVertexShaderID:ot,customFragmentShaderID:G,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:x,batching:ft,batchingColor:ft&&P._colorsTexture!==null,instancing:At,instancingColor:At&&P.instanceColor!==null,instancingMorph:At&&P.morphTexture!==null,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Lt,matcap:Yt,envMap:st,envMapMode:st&&W.mapping,envMapCubeUVHeight:L,aoMap:ct,lightMap:dt,bumpMap:pt,normalMap:xt,displacementMap:Ft,emissiveMap:Ot,normalMapObjectSpace:xt&&M.normalMapType===Hf,normalMapTangentSpace:xt&&M.normalMapType===qr,packedNormalMap:xt&&M.normalMapType===qr&&w_(M.normalMap.format),metalnessMap:Xt,roughnessMap:Zt,anisotropy:O,anisotropyMap:et,clearcoat:ce,clearcoatMap:gt,clearcoatNormalMap:yt,clearcoatRoughnessMap:nt,dispersion:ne,retroreflection:D,iridescence:T,iridescenceMap:at,iridescenceThicknessMap:Mt,sheen:X,sheenColorMap:zt,sheenRoughnessMap:bt,specularMap:_t,specularColorMap:kt,specularIntensityMap:Vt,transmission:$,transmissionMap:jt,thicknessMap:H,gradientMap:Et,opaque:M.transparent===!1&&M.blending===Gr&&M.alphaToCoverage===!1,alphaMap:rt,alphaTest:wt,alphaHash:Pt,combine:M.combine,mapUv:Lt&&v(M.map.channel),aoMapUv:ct&&v(M.aoMap.channel),lightMapUv:dt&&v(M.lightMap.channel),bumpMapUv:pt&&v(M.bumpMap.channel),normalMapUv:xt&&v(M.normalMap.channel),displacementMapUv:Ft&&v(M.displacementMap.channel),emissiveMapUv:Ot&&v(M.emissiveMap.channel),metalnessMapUv:Xt&&v(M.metalnessMap.channel),roughnessMapUv:Zt&&v(M.roughnessMap.channel),anisotropyMapUv:et&&v(M.anisotropyMap.channel),clearcoatMapUv:gt&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:yt&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:at&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:bt&&v(M.sheenRoughnessMap.channel),specularMapUv:_t&&v(M.specularMap.channel),specularColorMapUv:kt&&v(M.specularColorMap.channel),specularIntensityMapUv:Vt&&v(M.specularIntensityMap.channel),transmissionMapUv:jt&&v(M.transmissionMap.channel),thicknessMapUv:H&&v(M.thicknessMap.channel),alphaMapUv:rt&&v(M.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(xt||O),vertexNormals:!!B.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!B.attributes.uv&&(Lt||rt),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||B.attributes.normal===void 0&&xt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:ht,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:it,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:U.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:vt,decodeVideoTexture:Lt&&M.map.isVideoTexture===!0&&he.getTransfer(M.map.colorSpace)===ye,decodeVideoTextureEmissive:Ot&&M.emissiveMap.isVideoTexture===!0&&he.getTransfer(M.emissiveMap.colorSpace)===ye,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===He,flipSided:M.side===An,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:mt&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&M.extensions.multiDraw===!0||ft)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return St.vertexUv1s=l.has(1),St.vertexUv2s=l.has(2),St.vertexUv3s=l.has(3),l.clear(),St}function u(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)E.push(C),E.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(h(E,M),p(E,M),E.push(n.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function h(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numSunLights),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numSunLightShadows),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function p(M,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function m(M){let E=f[M.type],C;if(E){let I=Ii[E];C=Jn.clone(I.uniforms)}else C=M.uniforms;return C}function _(M,E){let C=d.get(E);return C!==void 0?++C.usedTimes:(C=new M_(n,E,M,r),c.push(C),d.set(E,C)),C}function y(M){if(--M.usedTimes===0){let E=c.indexOf(M);c[E]=c[c.length-1],c.pop(),d.delete(M.cacheKey),M.destroy()}}function b(M){a.remove(M)}function w(){a.dispose()}return{getParameters:S,getProgramCacheKey:u,getUniforms:m,acquireProgram:_,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:w}}function T_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function A_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function E0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function T0(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(x){let f=0;return x.isInstancedMesh&&(f+=2),x.isSkinnedMesh&&(f+=1),f}function a(x,f,v,S,u,h){let p=n[t];return p===void 0?(p={id:x.id,object:x,geometry:f,material:v,materialVariant:o(x),groupOrder:S,renderOrder:x.renderOrder,z:u,group:h},n[t]=p):(p.id=x.id,p.object=x,p.geometry=f,p.material=v,p.materialVariant=o(x),p.groupOrder=S,p.renderOrder=x.renderOrder,p.z=u,p.group=h),t++,p}function l(x,f,v,S,u,h,p){p.reversedDepth===!0&&(u=-u);let m=a(x,f,v,S,u,h);v.transmission>0?i.push(m):v.transparent===!0?r.push(m):e.push(m)}function c(x,f,v,S,u,h){let p=a(x,f,v,S,u,h);v.transmission>0?i.unshift(p):v.transparent===!0?r.unshift(p):e.unshift(p)}function d(x,f){e.length>1&&e.sort(x||A_),i.length>1&&i.sort(f||E0),r.length>1&&r.sort(f||E0)}function g(){for(let x=t,f=n.length;x<f;x++){let v=n[x];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:g,sort:d}}function R_(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new T0,n.set(i,[o])):r>=s.length?(o=new T0,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function C_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Nt};break;case"SpotLight":e={position:new F,direction:new F,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function P_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var I_=0;function L_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function D_(n){let t=new C_,e=P_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let r=new F,s=new Jt,o=new Jt;function a(c){let d=0,g=0,x=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let f=0,v=0,S=0,u=0,h=0,p=0,m=0,_=0,y=0,b=0,w=0,M=0,E=0,C=0;c.sort(L_);for(let P=0,U=c.length;P<U;P++){let N=c[P],B=N.color,q=N.intensity,Y=N.distance,W=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===As?W=N.shadow.map.texture:W=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)d+=B.r*q,g+=B.g*q,x+=B.b*q;else if(N.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(N.sh.coefficients[L],q);C++}else if(N.isSunLight){let L=t.get(N);if(L.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let k=N.shadow,z=e.get(N);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[v]=z,i.sunShadowMap[v]=W;let Q=k.getViewportCount();for(let it=0;it<Q;it++)i.sunShadowMatrix[S+it]=k.getMatrix(it),i.sunShadowCascade[S+it]=k._cascadeData[it];S+=Q,v++}i.sun[f]=L,f++}else if(N.isDirectionalLight){let L=t.get(N);if(L.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let k=N.shadow,z=e.get(N);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,i.directionalShadow[u]=z,i.directionalShadowMap[u]=W,i.directionalShadowMatrix[u]=N.shadow.matrix,y++}i.directional[u]=L,u++}else if(N.isSpotLight){let L=t.get(N);L.position.setFromMatrixPosition(N.matrixWorld),L.color.copy(B).multiplyScalar(q),L.distance=Y,L.coneCos=Math.cos(N.angle),L.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),L.decay=N.decay,i.spot[p]=L;let k=N.shadow;if(N.map&&(i.spotLightMap[M]=N.map,M++,k.updateMatrices(N),N.castShadow&&E++),i.spotLightMatrix[p]=k.matrix,N.castShadow){let z=e.get(N);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,i.spotShadow[p]=z,i.spotShadowMap[p]=W,w++}p++}else if(N.isRectAreaLight){let L=t.get(N);L.color.copy(B).multiplyScalar(q),L.halfWidth.set(N.width*.5,0,0),L.halfHeight.set(0,N.height*.5,0),i.rectArea[m]=L,m++}else if(N.isPointLight){let L=t.get(N);if(L.color.copy(N.color).multiplyScalar(N.intensity),L.distance=N.distance,L.decay=N.decay,N.castShadow){let k=N.shadow,z=e.get(N);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,z.shadowCameraNear=k.camera.near,z.shadowCameraFar=k.camera.far,i.pointShadow[h]=z,i.pointShadowMap[h]=W,i.pointShadowMatrix[h]=N.shadow.matrix,b++}i.point[h]=L,h++}else if(N.isHemisphereLight){let L=t.get(N);L.skyColor.copy(N.color).multiplyScalar(q),L.groundColor.copy(N.groundColor).multiplyScalar(q),i.hemi[_]=L,_++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Rt.LTC_FLOAT_1,i.rectAreaLTC2=Rt.LTC_FLOAT_2):(i.rectAreaLTC1=Rt.LTC_HALF_1,i.rectAreaLTC2=Rt.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=g,i.ambient[2]=x;let I=i.hash;(I.sunLength!==f||I.directionalLength!==u||I.pointLength!==h||I.spotLength!==p||I.rectAreaLength!==m||I.hemiLength!==_||I.numSunShadows!==v||I.numDirectionalShadows!==y||I.numPointShadows!==b||I.numSpotShadows!==w||I.numSpotMaps!==M||I.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=u,i.spot.length=p,i.rectArea.length=m,i.point.length=h,i.hemi.length=_,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.directionalShadowMatrix.length=y,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=w,i.spotShadowMap.length=w,i.spotLightMatrix.length=w+M-E,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=C,I.sunLength=f,I.directionalLength=u,I.pointLength=h,I.spotLength=p,I.rectAreaLength=m,I.hemiLength=_,I.numSunShadows=v,I.numDirectionalShadows=y,I.numPointShadows=b,I.numSpotShadows=w,I.numSpotMaps=M,I.numLightProbes=C,i.version=I_++)}function l(c,d){let g=0,x=0,f=0,v=0,S=0,u=0,h=d.matrixWorldInverse;for(let p=0,m=c.length;p<m;p++){let _=c[p];if(_.isSunLight){let y=i.sun[g];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(h),g++}else if(_.isDirectionalLight){let y=i.directional[x];y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(h),x++}else if(_.isSpotLight){let y=i.spot[v];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(h),y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(h),v++}else if(_.isRectAreaLight){let y=i.rectArea[S];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(h),o.identity(),s.copy(_.matrixWorld),s.premultiply(h),o.extractRotation(s),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),S++}else if(_.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(h),f++}else if(_.isHemisphereLight){let y=i.hemi[u];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(h),u++}}}return{setup:a,setupView:l,state:i}}function A0(n){let t=new D_(n),e=[],i=[],r=[];function s(x){g.camera=x,e.length=0,i.length=0,r.length=0}function o(x){e.push(x)}function a(x){i.push(x)}function l(x){r.push(x)}function c(){t.setup(e)}function d(x){t.setupView(e,x)}let g={lightsArray:e,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:g,setupLights:c,setupLightsView:d,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function N_(n){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new A0(n),t.set(r,[a])):s>=o.length?(a=new A0(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var U_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F_=`uniform sampler2D shadow_pass;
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
}`,O_=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],B_=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],R0=new Jt,La=new F,qu=new F;function k_(n,t,e){let i=new Pr,r=new ut,s=new ut,o=new we,a=new jl,l=new Ql,c={},d=e.maxTextureSize,g={[ws]:An,[An]:ws,[He]:He},x=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:U_,fragmentShader:F_}),f=x.clone();f.defines.HORIZONTAL_PASS=1;let v=new me;v.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Se(v,x),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ji;let h=this.type;this.render=function(b,w,M){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||b.length===0)return;this.type===fc&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ji);let E=n.getRenderTarget(),C=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Ge),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let U=h!==this.type;U&&w.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(B=>B.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,B=b.length;N<B;N++){let q=b[N],Y=q.shadow;if(Y===void 0){Kt("WebGLShadowMap:",q,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);let W=Y.getFrameExtents();r.multiply(W),s.copy(Y.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/W.x),r.x=s.x*W.x,Y.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/W.y),r.y=s.y*W.y,Y.mapSize.y=s.y));let L=n.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=L,Y.map===null||U===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Hr){if(q.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Ve(r.x,r.y,{format:As,type:nn,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),Y.map.texture.name=q.name+".shadowMap",Y.map.depthTexture=new Ti(r.x,r.y,ui),Y.map.depthTexture.name=q.name+".shadowMapDepth",Y.map.depthTexture.format=Mi,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=ze,Y.map.depthTexture.magFilter=ze}else q.isPointLight?(Y.map=new rh(r.x),Y.map.depthTexture=new Xl(r.x,hi)):(Y.map=new Ve(r.x,r.y),Y.map.depthTexture=new Ti(r.x,r.y,hi)),Y.map.depthTexture.name=q.name+".shadowMap",Y.map.depthTexture.format=Mi,this.type===Ji?(Y.map.depthTexture.compareFunction=L?nh:eh,Y.map.depthTexture.minFilter=Ye,Y.map.depthTexture.magFilter=Ye):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=ze,Y.map.depthTexture.magFilter=ze);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==r.x||Y.map.height!==r.y)&&Y.map.setSize(r.x,r.y);let k=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();q.isPointLight!==!0&&Y.updateMatrices(q,M);for(let z=0;z<k;z++){let Q=Y.getCamera(z);if(q.isPointLight){let it=Y.camera,Tt=Y.matrix,lt=q.distance||it.far;lt!==it.far&&(it.far=lt,it.updateProjectionMatrix()),La.setFromMatrixPosition(q.matrixWorld),it.position.copy(La),qu.copy(it.position),qu.add(O_[z]),it.up.copy(B_[z]),it.lookAt(qu),it.updateMatrixWorld(),Tt.makeTranslation(-La.x,-La.y,-La.z),R0.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(R0,it.coordinateSystem,it.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)n.setRenderTarget(Y.map,z),n.clear();else{z===0&&(n.setRenderTarget(Y.map),n.clear());let it=Y.getViewport(z);o.set(s.x*it.x,s.y*it.y,s.x*it.z,s.y*it.w),P.viewport(o)}i=Y.getFrustum(z),_(w,M,Q,q,this.type)}Y.isPointLightShadow!==!0&&this.type===Hr&&p(Y,M),Y.needsUpdate=!1}h=this.type,u.needsUpdate=!1,n.setRenderTarget(E,C,I)};function p(b,w){let M=t.update(S);x.defines.VSM_SAMPLES!==b.blurSamples&&(x.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,x.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ve(r.x,r.y,{format:As,type:nn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),x.uniforms.shadow_pass.value=b.map.depthTexture,x.uniforms.resolution.value.set(b.map.width,b.map.height),x.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(w,null,M,x,S,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(w,null,M,f,S,null)}function m(b,w,M,E){let C=null,I=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)C=I;else if(C=M.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let P=C.uuid,U=w.uuid,N=c[P];N===void 0&&(N={},c[P]=N);let B=N[U];B===void 0&&(B=C.clone(),N[U]=B,w.addEventListener("dispose",y)),C=B}if(C.visible=w.visible,C.wireframe=w.wireframe,E===Hr?C.side=w.shadowSide!==null?w.shadowSide:w.side:C.side=w.shadowSide!==null?w.shadowSide:g[w.side],C.alphaMap=w.alphaMap,C.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,C.map=w.map,C.clipShadows=w.clipShadows,C.clippingPlanes=w.clippingPlanes,C.clipIntersection=w.clipIntersection,C.displacementMap=w.displacementMap,C.displacementScale=w.displacementScale,C.displacementBias=w.displacementBias,C.wireframeLinewidth=w.wireframeLinewidth,C.linewidth=w.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let P=n.properties.get(C);P.light=M}return C}function _(b,w,M,E,C){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===Hr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let U=t.update(b),N=b.material;if(Array.isArray(N)){let B=U.groups;for(let q=0,Y=B.length;q<Y;q++){let W=B[q],L=N[W.materialIndex];if(L&&L.visible){let k=m(b,L,E,C);b.onBeforeShadow(n,b,w,M,U,k,W),n.renderBufferDirect(M,null,U,k,b,W),b.onAfterShadow(n,b,w,M,U,k,W)}}}else if(N.visible){let B=m(b,N,E,C);b.onBeforeShadow(n,b,w,M,U,B,null),n.renderBufferDirect(M,null,U,B,b,null),b.onAfterShadow(n,b,w,M,U,B,null)}}let P=b.children;for(let U=0,N=P.length;U<N;U++)_(P[U],w,M,E,C)}function y(b){b.target.removeEventListener("dispose",y);for(let M in c){let E=c[M],C=b.target.uuid;C in E&&(E[C].dispose(),delete E[C])}}}function z_(n,t){function e(){let H=!1,Et=new we,rt=null,wt=new we(0,0,0,0);return{setMask:function(Pt){rt!==Pt&&!H&&(n.colorMask(Pt,Pt,Pt,Pt),rt=Pt)},setLocked:function(Pt){H=Pt},setClear:function(Pt,mt,vt,St,ie){ie===!0&&(Pt*=St,mt*=St,vt*=St),Et.set(Pt,mt,vt,St),wt.equals(Et)===!1&&(n.clearColor(Pt,mt,vt,St),wt.copy(Et))},reset:function(){H=!1,rt=null,wt.set(-1,0,0,0)}}}function i(){let H=!1,Et=!1,rt=null,wt=null,Pt=null;return{setReversed:function(mt){if(Et!==mt){let vt=t.get("EXT_clip_control");mt?vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.ZERO_TO_ONE_EXT):vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.NEGATIVE_ONE_TO_ONE_EXT),Et=mt;let St=Pt;Pt=null,this.setClear(St)}},getReversed:function(){return Et},setTest:function(mt){mt?tt(n.DEPTH_TEST):ht(n.DEPTH_TEST)},setMask:function(mt){rt!==mt&&!H&&(n.depthMask(mt),rt=mt)},setFunc:function(mt){if(Et&&(mt=t0[mt]),wt!==mt){switch(mt){case Rl:n.depthFunc(n.NEVER);break;case Cl:n.depthFunc(n.ALWAYS);break;case Pl:n.depthFunc(n.LESS);break;case wr:n.depthFunc(n.LEQUAL);break;case Il:n.depthFunc(n.EQUAL);break;case Ll:n.depthFunc(n.GEQUAL);break;case Dl:n.depthFunc(n.GREATER);break;case Nl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}wt=mt}},setLocked:function(mt){H=mt},setClear:function(mt){Pt!==mt&&(Pt=mt,Et&&(mt=1-mt),n.clearDepth(mt))},reset:function(){H=!1,rt=null,wt=null,Pt=null,Et=!1}}}function r(){let H=!1,Et=null,rt=null,wt=null,Pt=null,mt=null,vt=null,St=null,ie=null;return{setTest:function(pe){H||(pe?tt(n.STENCIL_TEST):ht(n.STENCIL_TEST))},setMask:function(pe){Et!==pe&&!H&&(n.stencilMask(pe),Et=pe)},setFunc:function(pe,Nn,Sn){(rt!==pe||wt!==Nn||Pt!==Sn)&&(n.stencilFunc(pe,Nn,Sn),rt=pe,wt=Nn,Pt=Sn)},setOp:function(pe,Nn,Sn){(mt!==pe||vt!==Nn||St!==Sn)&&(n.stencilOp(pe,Nn,Sn),mt=pe,vt=Nn,St=Sn)},setLocked:function(pe){H=pe},setClear:function(pe){ie!==pe&&(n.clearStencil(pe),ie=pe)},reset:function(){H=!1,Et=null,rt=null,wt=null,Pt=null,mt=null,vt=null,St=null,ie=null}}}let s=new e,o=new i,a=new r,l=new WeakMap,c=new WeakMap,d={},g={},x={},f=new WeakMap,v=[],S=null,u=!1,h=null,p=null,m=null,_=null,y=null,b=null,w=null,M=new Nt(0,0,0),E=0,C=!1,I=null,P=null,U=null,N=null,B=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,W=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(L)[1]),Y=W>=1):L.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),Y=W>=2);let k=null,z={},Q=n.getParameter(n.SCISSOR_BOX),it=n.getParameter(n.VIEWPORT),Tt=new we().fromArray(Q),lt=new we().fromArray(it);function ot(H,Et,rt,wt){let Pt=new Uint8Array(4),mt=n.createTexture();n.bindTexture(H,mt),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let vt=0;vt<rt;vt++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(Et,0,n.RGBA,1,1,wt,0,n.RGBA,n.UNSIGNED_BYTE,Pt):n.texImage2D(Et+vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Pt);return mt}let G={};G[n.TEXTURE_2D]=ot(n.TEXTURE_2D,n.TEXTURE_2D,1),G[n.TEXTURE_CUBE_MAP]=ot(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[n.TEXTURE_2D_ARRAY]=ot(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),G[n.TEXTURE_3D]=ot(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(n.DEPTH_TEST),o.setFunc(wr),pt(!1),xt(yu),tt(n.CULL_FACE),ct(Ge);function tt(H){d[H]!==!0&&(n.enable(H),d[H]=!0)}function ht(H){d[H]!==!1&&(n.disable(H),d[H]=!1)}function At(H,Et){return x[H]!==Et?(n.bindFramebuffer(H,Et),x[H]=Et,H===n.DRAW_FRAMEBUFFER&&(x[n.FRAMEBUFFER]=Et),H===n.FRAMEBUFFER&&(x[n.DRAW_FRAMEBUFFER]=Et),!0):!1}function ft(H,Et){let rt=v,wt=!1;if(H){rt=f.get(Et),rt===void 0&&(rt=[],f.set(Et,rt));let Pt=H.textures;if(rt.length!==Pt.length||rt[0]!==n.COLOR_ATTACHMENT0){for(let mt=0,vt=Pt.length;mt<vt;mt++)rt[mt]=n.COLOR_ATTACHMENT0+mt;rt.length=Pt.length,wt=!0}}else rt[0]!==n.BACK&&(rt[0]=n.BACK,wt=!0);wt&&n.drawBuffers(rt)}function Lt(H){return S!==H?(n.useProgram(H),S=H,!0):!1}let Yt={[Zn]:n.FUNC_ADD,[Tf]:n.FUNC_SUBTRACT,[Af]:n.FUNC_REVERSE_SUBTRACT};Yt[pc]=n.MIN,Yt[Rf]=n.MAX;let st={[Gs]:n.ZERO,[pa]:n.ONE,[Cf]:n.SRC_COLOR,[wu]:n.SRC_ALPHA,[Df]:n.SRC_ALPHA_SATURATE,[ga]:n.DST_COLOR,[ma]:n.DST_ALPHA,[Pf]:n.ONE_MINUS_SRC_COLOR,[Eu]:n.ONE_MINUS_SRC_ALPHA,[Lf]:n.ONE_MINUS_DST_COLOR,[If]:n.ONE_MINUS_DST_ALPHA,[Nf]:n.CONSTANT_COLOR,[Uf]:n.ONE_MINUS_CONSTANT_COLOR,[Ff]:n.CONSTANT_ALPHA,[Of]:n.ONE_MINUS_CONSTANT_ALPHA};function ct(H,Et,rt,wt,Pt,mt,vt,St,ie,pe){if(H===Ge){u===!0&&(ht(n.BLEND),u=!1);return}if(u===!1&&(tt(n.BLEND),u=!0),H!==Wr){if(H!==h||pe!==C){if((p!==Zn||y!==Zn)&&(n.blendEquation(n.FUNC_ADD),p=Zn,y=Zn),pe)switch(H){case Gr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bu:n.blendFunc(n.ONE,n.ONE);break;case Mu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Su:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qt("WebGLState: Invalid blending: ",H);break}else switch(H){case Gr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Mu:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Su:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",H);break}m=null,_=null,b=null,w=null,M.set(0,0,0),E=0,h=H,C=pe}return}Pt=Pt||Et,mt=mt||rt,vt=vt||wt,(Et!==p||Pt!==y)&&(n.blendEquationSeparate(Yt[Et],Yt[Pt]),p=Et,y=Pt),(rt!==m||wt!==_||mt!==b||vt!==w)&&(n.blendFuncSeparate(st[rt],st[wt],st[mt],st[vt]),m=rt,_=wt,b=mt,w=vt),(St.equals(M)===!1||ie!==E)&&(n.blendColor(St.r,St.g,St.b,ie),M.copy(St),E=ie),h=H,C=!1}function dt(H,Et){H.side===He?ht(n.CULL_FACE):tt(n.CULL_FACE);let rt=H.side===An;Et&&(rt=!rt),pt(rt),H.blending===Gr&&H.transparent===!1?ct(Ge):ct(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),s.setMask(H.colorWrite);let wt=H.stencilWrite;a.setTest(wt),wt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ot(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):ht(n.SAMPLE_ALPHA_TO_COVERAGE)}function pt(H){I!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),I=H)}function xt(H){H!==wf?(tt(n.CULL_FACE),H!==P&&(H===yu?n.cullFace(n.BACK):H===Ef?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ht(n.CULL_FACE),P=H}function Ft(H){H!==U&&(Y&&n.lineWidth(H),U=H)}function Ot(H,Et,rt){H?(tt(n.POLYGON_OFFSET_FILL),(N!==Et||B!==rt)&&(N=Et,B=rt,o.getReversed()&&(Et=-Et),n.polygonOffset(Et,rt))):ht(n.POLYGON_OFFSET_FILL)}function Xt(H){H?tt(n.SCISSOR_TEST):ht(n.SCISSOR_TEST)}function Zt(H){H===void 0&&(H=n.TEXTURE0+q-1),k!==H&&(n.activeTexture(H),k=H)}function O(H,Et,rt){rt===void 0&&(k===null?rt=n.TEXTURE0+q-1:rt=k);let wt=z[rt];wt===void 0&&(wt={type:void 0,texture:void 0},z[rt]=wt),(wt.type!==H||wt.texture!==Et)&&(k!==rt&&(n.activeTexture(rt),k=rt),n.bindTexture(H,Et||G[H]),wt.type=H,wt.texture=Et)}function ce(){let H=z[k];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function ne(){try{n.compressedTexImage2D(...arguments)}catch(H){Qt("WebGLState:",H)}}function D(){try{n.compressedTexImage3D(...arguments)}catch(H){Qt("WebGLState:",H)}}function T(){try{n.texSubImage2D(...arguments)}catch(H){Qt("WebGLState:",H)}}function X(){try{n.texSubImage3D(...arguments)}catch(H){Qt("WebGLState:",H)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(H){Qt("WebGLState:",H)}}function et(){try{n.compressedTexSubImage3D(...arguments)}catch(H){Qt("WebGLState:",H)}}function gt(){try{n.texStorage2D(...arguments)}catch(H){Qt("WebGLState:",H)}}function yt(){try{n.texStorage3D(...arguments)}catch(H){Qt("WebGLState:",H)}}function nt(){try{n.texImage2D(...arguments)}catch(H){Qt("WebGLState:",H)}}function at(){try{n.texImage3D(...arguments)}catch(H){Qt("WebGLState:",H)}}function Mt(H){return g[H]!==void 0?g[H]:n.getParameter(H)}function zt(H,Et){g[H]!==Et&&(n.pixelStorei(H,Et),g[H]=Et)}function bt(H){Tt.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),Tt.copy(H))}function _t(H){lt.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),lt.copy(H))}function kt(H,Et){let rt=c.get(Et);rt===void 0&&(rt=new WeakMap,c.set(Et,rt));let wt=rt.get(H);wt===void 0&&(wt=n.getUniformBlockIndex(Et,H.name),rt.set(H,wt))}function Vt(H,Et){let wt=c.get(Et).get(H);l.get(Et)!==wt&&(n.uniformBlockBinding(Et,wt,H.__bindingPointIndex),l.set(Et,wt))}function jt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},g={},k=null,z={},x={},f=new WeakMap,v=[],S=null,u=!1,h=null,p=null,m=null,_=null,y=null,b=null,w=null,M=new Nt(0,0,0),E=0,C=!1,I=null,P=null,U=null,N=null,B=null,Tt.set(0,0,n.canvas.width,n.canvas.height),lt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:tt,disable:ht,bindFramebuffer:At,drawBuffers:ft,useProgram:Lt,setBlending:ct,setMaterial:dt,setFlipSided:pt,setCullFace:xt,setLineWidth:Ft,setPolygonOffset:Ot,setScissorTest:Xt,activeTexture:Zt,bindTexture:O,unbindTexture:ce,compressedTexImage2D:ne,compressedTexImage3D:D,texImage2D:nt,texImage3D:at,pixelStorei:zt,getParameter:Mt,updateUBOMapping:kt,uniformBlockBinding:Vt,texStorage2D:gt,texStorage3D:yt,texSubImage2D:T,texSubImage3D:X,compressedTexSubImage2D:$,compressedTexSubImage3D:et,scissor:bt,viewport:_t,reset:jt}}function V_(n,t,e,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,d=new WeakMap,g=new Set,x,f=new WeakMap,v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(D,T){return v?new OffscreenCanvas(D,T):Uo("canvas")}function u(D,T,X){let $=1,et=ne(D);if((et.width>X||et.height>X)&&($=X/Math.max(et.width,et.height)),$<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let gt=Math.floor($*et.width),yt=Math.floor($*et.height);x===void 0&&(x=S(gt,yt));let nt=T?S(gt,yt):x;return nt.width=gt,nt.height=yt,nt.getContext("2d").drawImage(D,0,0,gt,yt),Kt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+gt+"x"+yt+")."),nt}else return"data"in D&&Kt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),D;return D}function h(D){return D.generateMipmaps}function p(D){n.generateMipmap(D)}function m(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(D,T,X,$,et,gt=!1){if(D!==null){if(n[D]!==void 0)return n[D];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let yt;$&&(yt=t.get("EXT_texture_norm16"),yt||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=T;if(T===n.RED&&(X===n.FLOAT&&(nt=n.R32F),X===n.HALF_FLOAT&&(nt=n.R16F),X===n.UNSIGNED_BYTE&&(nt=n.R8),X===n.UNSIGNED_SHORT&&yt&&(nt=yt.R16_EXT),X===n.SHORT&&yt&&(nt=yt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(nt=n.R8UI),X===n.UNSIGNED_SHORT&&(nt=n.R16UI),X===n.UNSIGNED_INT&&(nt=n.R32UI),X===n.BYTE&&(nt=n.R8I),X===n.SHORT&&(nt=n.R16I),X===n.INT&&(nt=n.R32I)),T===n.RG&&(X===n.FLOAT&&(nt=n.RG32F),X===n.HALF_FLOAT&&(nt=n.RG16F),X===n.UNSIGNED_BYTE&&(nt=n.RG8),X===n.UNSIGNED_SHORT&&yt&&(nt=yt.RG16_EXT),X===n.SHORT&&yt&&(nt=yt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(nt=n.RG8UI),X===n.UNSIGNED_SHORT&&(nt=n.RG16UI),X===n.UNSIGNED_INT&&(nt=n.RG32UI),X===n.BYTE&&(nt=n.RG8I),X===n.SHORT&&(nt=n.RG16I),X===n.INT&&(nt=n.RG32I)),T===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),X===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),X===n.UNSIGNED_INT&&(nt=n.RGB32UI),X===n.BYTE&&(nt=n.RGB8I),X===n.SHORT&&(nt=n.RGB16I),X===n.INT&&(nt=n.RGB32I)),T===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),X===n.UNSIGNED_INT&&(nt=n.RGBA32UI),X===n.BYTE&&(nt=n.RGBA8I),X===n.SHORT&&(nt=n.RGBA16I),X===n.INT&&(nt=n.RGBA32I)),T===n.RGB&&(X===n.UNSIGNED_SHORT&&yt&&(nt=yt.RGB16_EXT),X===n.SHORT&&yt&&(nt=yt.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(nt=n.R11F_G11F_B10F)),T===n.RGBA){let at=gt?No:he.getTransfer(et);X===n.FLOAT&&(nt=n.RGBA32F),X===n.HALF_FLOAT&&(nt=n.RGBA16F),X===n.UNSIGNED_BYTE&&(nt=at===ye?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&yt&&(nt=yt.RGBA16_EXT),X===n.SHORT&&yt&&(nt=yt.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function y(D,T){let X;return D?T===null||T===hi||T===Ts?X=n.DEPTH24_STENCIL8:T===ui?X=n.DEPTH32F_STENCIL8:T===Xr&&(X=n.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===hi||T===Ts?X=n.DEPTH_COMPONENT24:T===ui?X=n.DEPTH_COMPONENT32F:T===Xr&&(X=n.DEPTH_COMPONENT16),X}function b(D,T){return h(D)===!0||D.isFramebufferTexture&&D.minFilter!==ze&&D.minFilter!==Ye?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function w(D){let T=D.target;T.removeEventListener("dispose",w),E(T),T.isVideoTexture&&d.delete(T),T.isHTMLTexture&&g.delete(T)}function M(D){let T=D.target;T.removeEventListener("dispose",M),I(T)}function E(D){let T=i.get(D);if(T.__webglInit===void 0)return;let X=D.source,$=f.get(X);if($){let et=$[T.__cacheKey];et.usedTimes--,et.usedTimes===0&&C(D),Object.keys($).length===0&&f.delete(X)}i.remove(D)}function C(D){let T=i.get(D);n.deleteTexture(T.__webglTexture);let X=D.source,$=f.get(X);delete $[T.__cacheKey],o.memory.textures--}function I(D){let T=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(T.__webglFramebuffer[$]))for(let et=0;et<T.__webglFramebuffer[$].length;et++)n.deleteFramebuffer(T.__webglFramebuffer[$][et]);else n.deleteFramebuffer(T.__webglFramebuffer[$]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[$])}else{if(Array.isArray(T.__webglFramebuffer))for(let $=0;$<T.__webglFramebuffer.length;$++)n.deleteFramebuffer(T.__webglFramebuffer[$]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let $=0;$<T.__webglColorRenderbuffer.length;$++)T.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[$]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let X=D.textures;for(let $=0,et=X.length;$<et;$++){let gt=i.get(X[$]);gt.__webglTexture&&(n.deleteTexture(gt.__webglTexture),o.memory.textures--),i.remove(X[$])}i.remove(D)}let P=0;function U(){P=0}function N(){return P}function B(D){P=D}function q(){let D=P;return D>=r.maxTextures&&Kt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+r.maxTextures),P+=1,D}function Y(D){let T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function W(D,T){let X=i.get(D);if(D.isVideoTexture&&O(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&X.__version!==D.version){let $=D.image;if($===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(X,D,T);return}}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+T)}function L(D,T){let X=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){ht(X,D,T);return}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+T)}function k(D,T){let X=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){ht(X,D,T);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+T)}function z(D,T){let X=i.get(D);if(D.isCubeDepthTexture!==!0&&D.version>0&&X.__version!==D.version){At(X,D,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+T)}let Q={[Ln]:n.REPEAT,[bi]:n.CLAMP_TO_EDGE,[Ul]:n.MIRRORED_REPEAT},it={[ze]:n.NEAREST,[zf]:n.NEAREST_MIPMAP_NEAREST,[wa]:n.NEAREST_MIPMAP_LINEAR,[Ye]:n.LINEAR,[vc]:n.LINEAR_MIPMAP_NEAREST,[Ri]:n.LINEAR_MIPMAP_LINEAR},Tt={[Wf]:n.NEVER,[Zf]:n.ALWAYS,[Xf]:n.LESS,[eh]:n.LEQUAL,[qf]:n.EQUAL,[nh]:n.GEQUAL,[$f]:n.GREATER,[Yf]:n.NOTEQUAL};function lt(D,T){if(T.type===ui&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Ye||T.magFilter===vc||T.magFilter===wa||T.magFilter===Ri||T.minFilter===Ye||T.minFilter===vc||T.minFilter===wa||T.minFilter===Ri)&&Kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,Q[T.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Q[T.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Q[T.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,it[T.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,it[T.minFilter]),T.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,Tt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ze||T.minFilter!==wa&&T.minFilter!==Ri||T.type===ui&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ot(D,T){let X=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",w));let $=T.source,et=f.get($);et===void 0&&(et={},f.set($,et));let gt=Y(T);if(gt!==D.__cacheKey){et[gt]===void 0&&(et[gt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),et[gt].usedTimes++;let yt=et[D.__cacheKey];yt!==void 0&&(et[D.__cacheKey].usedTimes--,yt.usedTimes===0&&C(T)),D.__cacheKey=gt,D.__webglTexture=et[gt].texture}return X}function G(D,T,X){return Math.floor(Math.floor(D/X)/T)}function tt(D,T,X,$){let gt=D.updateRanges;if(gt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,X,$,T.data);else{gt.sort((zt,bt)=>zt.start-bt.start);let yt=0;for(let zt=1;zt<gt.length;zt++){let bt=gt[yt],_t=gt[zt],kt=bt.start+bt.count,Vt=G(_t.start,T.width,4),jt=G(bt.start,T.width,4);_t.start<=kt+1&&Vt===jt&&G(_t.start+_t.count-1,T.width,4)===Vt?bt.count=Math.max(bt.count,_t.start+_t.count-bt.start):(++yt,gt[yt]=_t)}gt.length=yt+1;let nt=e.getParameter(n.UNPACK_ROW_LENGTH),at=e.getParameter(n.UNPACK_SKIP_PIXELS),Mt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let zt=0,bt=gt.length;zt<bt;zt++){let _t=gt[zt],kt=Math.floor(_t.start/4),Vt=Math.ceil(_t.count/4),jt=kt%T.width,H=Math.floor(kt/T.width),Et=Vt,rt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,jt),e.pixelStorei(n.UNPACK_SKIP_ROWS,H),e.texSubImage2D(n.TEXTURE_2D,0,jt,H,Et,rt,X,$,T.data)}D.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,nt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,at),e.pixelStorei(n.UNPACK_SKIP_ROWS,Mt)}}function ht(D,T,X){let $=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&($=n.TEXTURE_3D);let et=ot(D,T),gt=T.source;e.bindTexture($,D.__webglTexture,n.TEXTURE0+X);let yt=i.get(gt);if(gt.version!==yt.__version||et===!0){if(e.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let rt=he.getPrimaries(he.workingColorSpace),wt=T.colorSpace===Ki?null:he.getPrimaries(T.colorSpace),Pt=T.colorSpace===Ki||rt===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let at=u(T.image,!1,r.maxTextureSize);at=ce(T,at);let Mt=s.convert(T.format,T.colorSpace),zt=s.convert(T.type),bt=_(T.internalFormat,Mt,zt,T.normalized,T.colorSpace,T.isVideoTexture);lt($,T);let _t,kt=T.mipmaps,Vt=T.isVideoTexture!==!0,jt=yt.__version===void 0||et===!0,H=gt.dataReady,Et=b(T,at);if(T.isDepthTexture)bt=y(T.format===Ci,T.type),jt&&(Vt?e.texStorage2D(n.TEXTURE_2D,1,bt,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,bt,at.width,at.height,0,Mt,zt,null));else if(T.isDataTexture)if(kt.length>0){Vt&&jt&&e.texStorage2D(n.TEXTURE_2D,Et,bt,kt[0].width,kt[0].height);for(let rt=0,wt=kt.length;rt<wt;rt++)_t=kt[rt],Vt?H&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,_t.width,_t.height,Mt,zt,_t.data):e.texImage2D(n.TEXTURE_2D,rt,bt,_t.width,_t.height,0,Mt,zt,_t.data);T.generateMipmaps=!1}else Vt?(jt&&e.texStorage2D(n.TEXTURE_2D,Et,bt,at.width,at.height),H&&tt(T,at,Mt,zt)):e.texImage2D(n.TEXTURE_2D,0,bt,at.width,at.height,0,Mt,zt,at.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Vt&&jt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,bt,kt[0].width,kt[0].height,at.depth);for(let rt=0,wt=kt.length;rt<wt;rt++)if(_t=kt[rt],T.format!==pn)if(Mt!==null)if(Vt){if(H)if(T.layerUpdates.size>0){let Pt=zu(_t.width,_t.height,T.format,T.type);for(let mt of T.layerUpdates){let vt=_t.data.subarray(mt*Pt/_t.data.BYTES_PER_ELEMENT,(mt+1)*Pt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,mt,_t.width,_t.height,1,Mt,vt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,_t.width,_t.height,at.depth,Mt,_t.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,rt,bt,_t.width,_t.height,at.depth,0,_t.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?H&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,_t.width,_t.height,at.depth,Mt,zt,_t.data):e.texImage3D(n.TEXTURE_2D_ARRAY,rt,bt,_t.width,_t.height,at.depth,0,Mt,zt,_t.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Vt&&jt&&e.texStorage2D(n.TEXTURE_2D,Et,bt,kt[0].width,kt[0].height);for(let rt=0,wt=kt.length;rt<wt;rt++)_t=kt[rt],T.format!==pn?Mt!==null?Vt?H&&e.compressedTexSubImage2D(n.TEXTURE_2D,rt,0,0,_t.width,_t.height,Mt,_t.data):e.compressedTexImage2D(n.TEXTURE_2D,rt,bt,_t.width,_t.height,0,_t.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?H&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,_t.width,_t.height,Mt,zt,_t.data):e.texImage2D(n.TEXTURE_2D,rt,bt,_t.width,_t.height,0,Mt,zt,_t.data)}else if(T.isDataArrayTexture)if(Vt){if(jt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,bt,at.width,at.height,at.depth),H)if(T.layerUpdates.size>0){let rt=zu(at.width,at.height,T.format,T.type);for(let wt of T.layerUpdates){let Pt=at.data.subarray(wt*rt/at.data.BYTES_PER_ELEMENT,(wt+1)*rt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,wt,at.width,at.height,1,Mt,zt,Pt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Mt,zt,at.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,bt,at.width,at.height,at.depth,0,Mt,zt,at.data);else if(T.isData3DTexture)Vt?(jt&&e.texStorage3D(n.TEXTURE_3D,Et,bt,at.width,at.height,at.depth),H&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Mt,zt,at.data)):e.texImage3D(n.TEXTURE_3D,0,bt,at.width,at.height,at.depth,0,Mt,zt,at.data);else if(T.isFramebufferTexture){if(jt)if(Vt)e.texStorage2D(n.TEXTURE_2D,Et,bt,at.width,at.height);else{let rt=at.width,wt=at.height;for(let Pt=0;Pt<Et;Pt++)e.texImage2D(n.TEXTURE_2D,Pt,bt,rt,wt,0,Mt,zt,null),rt>>=1,wt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){let rt=n.canvas;if(rt.hasAttribute("layoutsubtree")||rt.setAttribute("layoutsubtree","true"),at.parentNode!==rt){rt.appendChild(at),g.add(T),rt.onpaint=wt=>{let Pt=wt.changedElements;for(let mt of g)Pt.includes(mt.image)&&(mt.needsUpdate=!0)},rt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,at);else{let Pt=n.RGBA,mt=n.RGBA,vt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Pt,mt,vt,at)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(kt.length>0){if(Vt&&jt){let rt=ne(kt[0]);e.texStorage2D(n.TEXTURE_2D,Et,bt,rt.width,rt.height)}for(let rt=0,wt=kt.length;rt<wt;rt++)_t=kt[rt],Vt?H&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,Mt,zt,_t):e.texImage2D(n.TEXTURE_2D,rt,bt,Mt,zt,_t);T.generateMipmaps=!1}else if(Vt){if(jt){let rt=ne(at);e.texStorage2D(n.TEXTURE_2D,Et,bt,rt.width,rt.height)}H&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Mt,zt,at)}else e.texImage2D(n.TEXTURE_2D,0,bt,Mt,zt,at);h(T)&&p($),yt.__version=gt.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function At(D,T,X){if(T.image.length!==6)return;let $=ot(D,T),et=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+X);let gt=i.get(et);if(et.version!==gt.__version||$===!0){e.activeTexture(n.TEXTURE0+X);let yt=he.getPrimaries(he.workingColorSpace),nt=T.colorSpace===Ki?null:he.getPrimaries(T.colorSpace),at=T.colorSpace===Ki||yt===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let Mt=T.isCompressedTexture||T.image[0].isCompressedTexture,zt=T.image[0]&&T.image[0].isDataTexture,bt=[];for(let mt=0;mt<6;mt++)!Mt&&!zt?bt[mt]=u(T.image[mt],!0,r.maxCubemapSize):bt[mt]=zt?T.image[mt].image:T.image[mt],bt[mt]=ce(T,bt[mt]);let _t=bt[0],kt=s.convert(T.format,T.colorSpace),Vt=s.convert(T.type),jt=_(T.internalFormat,kt,Vt,T.normalized,T.colorSpace),H=T.isVideoTexture!==!0,Et=gt.__version===void 0||$===!0,rt=et.dataReady,wt=b(T,_t);lt(n.TEXTURE_CUBE_MAP,T);let Pt;if(Mt){H&&Et&&e.texStorage2D(n.TEXTURE_CUBE_MAP,wt,jt,_t.width,_t.height);for(let mt=0;mt<6;mt++){Pt=bt[mt].mipmaps;for(let vt=0;vt<Pt.length;vt++){let St=Pt[vt];T.format!==pn?kt!==null?H?rt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,vt,0,0,St.width,St.height,kt,St.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,vt,jt,St.width,St.height,0,St.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,vt,0,0,St.width,St.height,kt,Vt,St.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,vt,jt,St.width,St.height,0,kt,Vt,St.data)}}}else{if(Pt=T.mipmaps,H&&Et){Pt.length>0&&wt++;let mt=ne(bt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,wt,jt,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(zt){H?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,bt[mt].width,bt[mt].height,kt,Vt,bt[mt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,jt,bt[mt].width,bt[mt].height,0,kt,Vt,bt[mt].data);for(let vt=0;vt<Pt.length;vt++){let ie=Pt[vt].image[mt].image;H?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,vt+1,0,0,ie.width,ie.height,kt,Vt,ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,vt+1,jt,ie.width,ie.height,0,kt,Vt,ie.data)}}else{H?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,kt,Vt,bt[mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,jt,kt,Vt,bt[mt]);for(let vt=0;vt<Pt.length;vt++){let St=Pt[vt];H?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,vt+1,0,0,kt,Vt,St.image[mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,vt+1,jt,kt,Vt,St.image[mt])}}}h(T)&&p(n.TEXTURE_CUBE_MAP),gt.__version=et.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function ft(D,T,X,$,et,gt){let yt=s.convert(X.format,X.colorSpace),nt=s.convert(X.type),at=_(X.internalFormat,yt,nt,X.normalized,X.colorSpace),Mt=i.get(T),zt=i.get(X);if(zt.__renderTarget=T,!Mt.__hasExternalTextures){let bt=Math.max(1,T.width>>gt),_t=Math.max(1,T.height>>gt);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,gt,at,bt,_t,T.depth,0,yt,nt,null):e.texImage2D(et,gt,at,bt,_t,0,yt,nt,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),Zt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,et,zt.__webglTexture,0,Xt(T)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,et,zt.__webglTexture,gt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Lt(D,T,X){if(n.bindRenderbuffer(n.RENDERBUFFER,D),T.depthBuffer){let $=T.depthTexture,et=$&&$.isDepthTexture?$.type:null,gt=y(T.stencilBuffer,et),yt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Zt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xt(T),gt,T.width,T.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt(T),gt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,gt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,D)}else{let $=T.textures;for(let et=0;et<$.length;et++){let gt=$[et],yt=s.convert(gt.format,gt.colorSpace),nt=s.convert(gt.type),at=_(gt.internalFormat,yt,nt,gt.normalized,gt.colorSpace);Zt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xt(T),at,T.width,T.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt(T),at,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,at,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Yt(D,T,X){let $=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(T.depthTexture);if(et.__renderTarget=T,(!et.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),$){if(et.__webglInit===void 0&&(et.__webglInit=!0,T.depthTexture.addEventListener("dispose",w)),et.__webglTexture===void 0){et.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),lt(n.TEXTURE_CUBE_MAP,T.depthTexture);let Mt=s.convert(T.depthTexture.format),zt=s.convert(T.depthTexture.type),bt;T.depthTexture.format===Mi?bt=n.DEPTH_COMPONENT24:T.depthTexture.format===Ci&&(bt=n.DEPTH24_STENCIL8);for(let _t=0;_t<6;_t++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,bt,T.width,T.height,0,Mt,zt,null)}}else W(T.depthTexture,0);let gt=et.__webglTexture,yt=Xt(T),nt=$?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,at=T.depthTexture.format===Ci?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Mi)Zt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,nt,gt,0,yt):n.framebufferTexture2D(n.FRAMEBUFFER,at,nt,gt,0);else if(T.depthTexture.format===Ci)Zt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,nt,gt,0,yt):n.framebufferTexture2D(n.FRAMEBUFFER,at,nt,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(D){let T=i.get(D),X=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){let $=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),$){let et=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,$.removeEventListener("dispose",et)};$.addEventListener("dispose",et),T.__depthDisposeCallback=et}T.__boundDepthTexture=$}if(D.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let $=0;$<6;$++)Yt(T.__webglFramebuffer[$],D,$);else{let $=D.texture.mipmaps;$&&$.length>0?Yt(T.__webglFramebuffer[0],D,0):Yt(T.__webglFramebuffer,D,0)}else if(X){T.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[$]),T.__webglDepthbuffer[$]===void 0)T.__webglDepthbuffer[$]=n.createRenderbuffer(),Lt(T.__webglDepthbuffer[$],D,!1);else{let et=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=T.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,gt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,gt)}}else{let $=D.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Lt(T.__webglDepthbuffer,D,!1);else{let et=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,gt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,gt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(D,T,X){let $=i.get(D);T!==void 0&&ft($.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&st(D)}function dt(D){let T=D.texture,X=i.get(D),$=i.get(T);D.addEventListener("dispose",M);let et=D.textures,gt=D.isWebGLCubeRenderTarget===!0,yt=et.length>1;if(yt||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=T.version,o.memory.textures++),gt){X.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer[nt]=[];for(let at=0;at<T.mipmaps.length;at++)X.__webglFramebuffer[nt][at]=n.createFramebuffer()}else X.__webglFramebuffer[nt]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer=[];for(let nt=0;nt<T.mipmaps.length;nt++)X.__webglFramebuffer[nt]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(yt)for(let nt=0,at=et.length;nt<at;nt++){let Mt=i.get(et[nt]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&Zt(D)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let nt=0;nt<et.length;nt++){let at=et[nt];X.__webglColorRenderbuffer[nt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[nt]);let Mt=s.convert(at.format,at.colorSpace),zt=s.convert(at.type),bt=_(at.internalFormat,Mt,zt,at.normalized,at.colorSpace,D.isXRRenderTarget===!0),_t=Xt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,bt,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.RENDERBUFFER,X.__webglColorRenderbuffer[nt])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Lt(X.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(gt){e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),lt(n.TEXTURE_CUBE_MAP,T);for(let nt=0;nt<6;nt++)if(T.mipmaps&&T.mipmaps.length>0)for(let at=0;at<T.mipmaps.length;at++)ft(X.__webglFramebuffer[nt][at],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,at);else ft(X.__webglFramebuffer[nt],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);h(T)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let nt=0,at=et.length;nt<at;nt++){let Mt=et[nt],zt=i.get(Mt),bt=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(bt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(bt,zt.__webglTexture),lt(bt,Mt),ft(X.__webglFramebuffer,D,Mt,n.COLOR_ATTACHMENT0+nt,bt,0),h(Mt)&&p(bt)}e.unbindTexture()}else{let nt=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(nt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,$.__webglTexture),lt(nt,T),T.mipmaps&&T.mipmaps.length>0)for(let at=0;at<T.mipmaps.length;at++)ft(X.__webglFramebuffer[at],D,T,n.COLOR_ATTACHMENT0,nt,at);else ft(X.__webglFramebuffer,D,T,n.COLOR_ATTACHMENT0,nt,0);h(T)&&p(nt),e.unbindTexture()}D.depthBuffer&&st(D)}function pt(D){let T=D.textures;for(let X=0,$=T.length;X<$;X++){let et=T[X];if(h(et)){let gt=m(D),yt=i.get(et).__webglTexture;e.bindTexture(gt,yt),p(gt),e.unbindTexture()}}}let xt=[],Ft=[];function Ot(D){if(D.samples>0){if(Zt(D)===!1){let T=D.textures,X=D.width,$=D.height,et=n.COLOR_BUFFER_BIT,gt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=i.get(D),nt=T.length>1;if(nt)for(let Mt=0;Mt<T.length;Mt++)e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer);let at=D.texture.mipmaps;at&&at.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Mt=0;Mt<T.length;Mt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),nt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,yt.__webglColorRenderbuffer[Mt]);let zt=i.get(T[Mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,zt,0)}n.blitFramebuffer(0,0,X,$,0,0,X,$,et,n.NEAREST),l===!0&&(xt.length=0,Ft.length=0,xt.push(n.COLOR_ATTACHMENT0+Mt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&(xt.push(gt),Ft.push(gt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ft)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,xt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),nt)for(let Mt=0;Mt<T.length;Mt++){e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,yt.__webglColorRenderbuffer[Mt]);let zt=i.get(T[Mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,zt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let T=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Xt(D){return Math.min(r.maxSamples,D.samples)}function Zt(D){let T=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function O(D){let T=o.render.frame;d.get(D)!==T&&(d.set(D,T),D.update())}function ce(D,T){let X=D.colorSpace,$=D.format,et=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||X!==Do&&X!==Ki&&(he.getTransfer(X)===ye?($!==pn||et!==fn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",X)),T}function ne(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=U,this.getTextureUnits=N,this.setTextureUnits=B,this.setTexture2D=W,this.setTexture2DArray=L,this.setTexture3D=k,this.setTextureCube=z,this.rebindTextures=ct,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=pt,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=Zt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function H_(n,t){function e(i,r=Ki){let s,o=he.getTransfer(r);if(i===fn)return n.UNSIGNED_BYTE;if(i===yc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===bc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Cu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Pu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Au)return n.BYTE;if(i===Ru)return n.SHORT;if(i===Xr)return n.UNSIGNED_SHORT;if(i===_c)return n.INT;if(i===hi)return n.UNSIGNED_INT;if(i===ui)return n.FLOAT;if(i===nn)return n.HALF_FLOAT;if(i===Iu)return n.ALPHA;if(i===Lu)return n.RGB;if(i===pn)return n.RGBA;if(i===Mi)return n.DEPTH_COMPONENT;if(i===Ci)return n.DEPTH_STENCIL;if(i===Du)return n.RED;if(i===Mc)return n.RED_INTEGER;if(i===As)return n.RG;if(i===Sc)return n.RG_INTEGER;if(i===wc)return n.RGBA_INTEGER;if(i===Ea||i===Ta||i===Aa||i===Ra)if(o===ye)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ea)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ea)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ta)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Aa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ra)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ec||i===Tc||i===Ac||i===Rc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ec)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Tc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ac)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Rc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Cc||i===Pc||i===Ic||i===Lc||i===Dc||i===Ca||i===Nc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Cc||i===Pc)return o===ye?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ic)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Lc)return s.COMPRESSED_R11_EAC;if(i===Dc)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Ca)return s.COMPRESSED_RG11_EAC;if(i===Nc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Uc||i===Fc||i===Oc||i===Bc||i===kc||i===zc||i===Vc||i===Hc||i===Gc||i===Wc||i===Xc||i===qc||i===$c||i===Yc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Uc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Oc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Hc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$c)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zc||i===Jc||i===Kc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Zc)return o===ye?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jc||i===Qc||i===Pa||i===th)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===jc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Qc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===th)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ts?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var G_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W_=`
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

}`,td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Wo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new be({vertexShader:G_,fragmentShader:W_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new li(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ed=class extends Si{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,d=null,g=null,x=null,f=null,v=null,S=typeof XRWebGLBinding<"u",u=new td,h={},p=e.getContextAttributes(),m=null,_=null,y=[],b=[],w=new ut,M=null,E=null,C=new dn;C.viewport=new we;let I=new dn;I.viewport=new we;let P=[C,I],U=new dc,N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let tt=y[G];return tt===void 0&&(tt=new Rr,y[G]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(G){let tt=y[G];return tt===void 0&&(tt=new Rr,y[G]=tt),tt.getGripSpace()},this.getHand=function(G){let tt=y[G];return tt===void 0&&(tt=new Rr,y[G]=tt),tt.getHandSpace()};function q(G){let tt=b.indexOf(G.inputSource);if(tt===-1)return;let ht=y[tt];ht!==void 0&&(ht.update(G.inputSource,G.frame,c||o),ht.dispatchEvent({type:G.type,data:G.inputSource}))}function Y(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",W);for(let G=0;G<y.length;G++){let tt=b[G];tt!==null&&(b[G]=null,y[G].disconnect(tt))}N=null,B=null,u.reset();for(let G in h)delete h[G];if(t.setRenderTarget(m),f=null,x=null,g=null,r=null,_=null,ot.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(w.width,w.height,!1),E!==null){let G=E.camera;G.fov=E.fov,G.zoom=E.zoom,G.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,i.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,i.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return x!==null?x:f},this.getBinding=function(){return g===null&&S&&(g=new XRWebGLBinding(r,e)),g},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(m=t.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",W),p.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(w),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,At=null,ft=null;p.depth&&(ft=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=p.stencil?Ci:Mi,At=p.stencil?Ts:hi);let Lt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:s};g=this.getBinding(),x=g.createProjectionLayer(Lt),r.updateRenderState({layers:[x]}),t.setPixelRatio(1),t.setSize(x.textureWidth,x.textureHeight,!1),_=new Ve(x.textureWidth,x.textureHeight,{format:pn,type:fn,depthTexture:new Ti(x.textureWidth,x.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}else{let ht={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,e,ht),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Ve(f.framebufferWidth,f.framebufferHeight,{format:pn,type:fn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ot.setContext(r),ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function W(G){for(let tt=0;tt<G.removed.length;tt++){let ht=G.removed[tt],At=b.indexOf(ht);At>=0&&(b[At]=null,y[At].disconnect(ht))}for(let tt=0;tt<G.added.length;tt++){let ht=G.added[tt],At=b.indexOf(ht);if(At===-1){for(let Lt=0;Lt<y.length;Lt++)if(Lt>=b.length){b.push(ht),At=Lt;break}else if(b[Lt]===null){b[Lt]=ht,At=Lt;break}if(At===-1)break}let ft=y[At];ft&&ft.connect(ht)}}let L=new F,k=new F;function z(G,tt,ht){L.setFromMatrixPosition(tt.matrixWorld),k.setFromMatrixPosition(ht.matrixWorld);let At=L.distanceTo(k),ft=tt.projectionMatrix.elements,Lt=ht.projectionMatrix.elements,Yt=ft[14]/(ft[10]-1),st=ft[14]/(ft[10]+1),ct=(ft[9]+1)/ft[5],dt=(ft[9]-1)/ft[5],pt=(ft[8]-1)/ft[0],xt=(Lt[8]+1)/Lt[0],Ft=Yt*pt,Ot=Yt*xt,Xt=At/(-pt+xt),Zt=Xt*-pt;if(tt.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Zt),G.translateZ(Xt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),ft[10]===-1)G.projectionMatrix.copy(tt.projectionMatrix),G.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let O=Yt+Xt,ce=st+Xt,ne=Ft-Zt,D=Ot+(At-Zt),T=ct*st/ce*O,X=dt*st/ce*O;G.projectionMatrix.makePerspective(ne,D,T,X,O,ce),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function Q(G,tt){tt===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(tt.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let tt=G.near,ht=G.far;u.texture!==null&&(u.depthNear>0&&(tt=u.depthNear),u.depthFar>0&&(ht=u.depthFar)),U.near=I.near=C.near=tt,U.far=I.far=C.far=ht,(N!==U.near||B!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),N=U.near,B=U.far),U.layers.mask=G.layers.mask|6,C.layers.mask=U.layers.mask&-5,I.layers.mask=U.layers.mask&-3;let At=G.parent,ft=U.cameras;Q(U,At);for(let Lt=0;Lt<ft.length;Lt++)Q(ft[Lt],At);ft.length===2?z(U,C,I):U.projectionMatrix.copy(C.projectionMatrix),E===null&&G.isPerspectiveCamera&&(E={camera:G,fov:G.fov,zoom:G.zoom}),it(G,U,At)};function it(G,tt,ht){ht===null?G.matrix.copy(tt.matrixWorld):(G.matrix.copy(ht.matrixWorld),G.matrix.invert(),G.matrix.multiply(tt.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(tt.projectionMatrix),G.projectionMatrixInverse.copy(tt.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Ol*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(x===null&&f===null))return l},this.setFoveation=function(G){l=G,x!==null&&(x.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(U)},this.getCameraTexture=function(G){return h[G]};let Tt=null;function lt(G,tt){if(d=tt.getViewerPose(c||o),v=tt,d!==null){let ht=d.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let At=!1;ht.length!==U.cameras.length&&(U.cameras.length=0,At=!0);for(let st=0;st<ht.length;st++){let ct=ht[st],dt=null;if(f!==null)dt=f.getViewport(ct);else{let xt=g.getViewSubImage(x,ct);dt=xt.viewport,st===0&&(t.setRenderTargetTextures(_,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(_))}let pt=P[st];pt===void 0&&(pt=new dn,pt.layers.enable(st),pt.viewport=new we,P[st]=pt),pt.matrix.fromArray(ct.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(ct.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(dt.x,dt.y,dt.width,dt.height),st===0&&(U.matrix.copy(pt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),At===!0&&U.cameras.push(pt)}let ft=r.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){g=i.getBinding();let st=g.getDepthInformation(ht[0]);st&&st.isValid&&st.texture&&u.init(st,r.renderState)}if(ft&&ft.includes("camera-access")&&S){t.state.unbindTexture(),g=i.getBinding();for(let st=0;st<ht.length;st++){let ct=ht[st].camera;if(ct){let dt=h[ct];dt||(dt=new Wo,h[ct]=dt);let pt=g.getCameraImage(ct);dt.sourceTexture=pt}}}}for(let ht=0;ht<y.length;ht++){let At=b[ht],ft=y[ht];At!==null&&ft!==void 0&&ft.update(At,tt,c||o)}Tt&&Tt(G,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),v=null}let ot=new C0;ot.setAnimationLoop(lt),this.setAnimationLoop=function(G){Tt=G},this.dispose=function(){}}},X_=new Jt,U0=new te;U0.set(-1,0,0,0,1,0,0,0,1);function q_(n,t){function e(u,h){u.matrixAutoUpdate===!0&&u.updateMatrix(),h.value.copy(u.matrix)}function i(u,h){h.color.getRGB(u.fogColor.value,Ou(n)),h.isFog?(u.fogNear.value=h.near,u.fogFar.value=h.far):h.isFogExp2&&(u.fogDensity.value=h.density)}function r(u,h,p,m,_){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?s(u,h):h.isMeshLambertMaterial?(s(u,h),h.envMap&&(u.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(s(u,h),g(u,h)):h.isMeshPhongMaterial?(s(u,h),d(u,h),h.envMap&&(u.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(s(u,h),x(u,h),h.isMeshPhysicalMaterial&&f(u,h,_)):h.isMeshMatcapMaterial?(s(u,h),v(u,h)):h.isMeshDepthMaterial?s(u,h):h.isMeshDistanceMaterial?(s(u,h),S(u,h)):h.isMeshNormalMaterial?s(u,h):h.isLineBasicMaterial?(o(u,h),h.isLineDashedMaterial&&a(u,h)):h.isPointsMaterial?l(u,h,p,m):h.isSpriteMaterial?c(u,h):h.isShadowMaterial?(u.color.value.copy(h.color),u.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(u,h){u.opacity.value=h.opacity,h.color&&u.diffuse.value.copy(h.color),h.emissive&&u.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(u.map.value=h.map,e(h.map,u.mapTransform)),h.alphaMap&&(u.alphaMap.value=h.alphaMap,e(h.alphaMap,u.alphaMapTransform)),h.bumpMap&&(u.bumpMap.value=h.bumpMap,e(h.bumpMap,u.bumpMapTransform),u.bumpScale.value=h.bumpScale,h.side===An&&(u.bumpScale.value*=-1)),h.normalMap&&(u.normalMap.value=h.normalMap,e(h.normalMap,u.normalMapTransform),u.normalScale.value.copy(h.normalScale),h.side===An&&u.normalScale.value.negate()),h.displacementMap&&(u.displacementMap.value=h.displacementMap,e(h.displacementMap,u.displacementMapTransform),u.displacementScale.value=h.displacementScale,u.displacementBias.value=h.displacementBias),h.emissiveMap&&(u.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,u.emissiveMapTransform)),h.specularMap&&(u.specularMap.value=h.specularMap,e(h.specularMap,u.specularMapTransform)),h.alphaTest>0&&(u.alphaTest.value=h.alphaTest);let p=t.get(h),m=p.envMap,_=p.envMapRotation;m&&(u.envMap.value=m,u.envMapRotation.value.setFromMatrix4(X_.makeRotationFromEuler(_)).transpose(),m.isCubeTexture&&m.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(U0),u.reflectivity.value=h.reflectivity,u.ior.value=h.ior,u.refractionRatio.value=h.refractionRatio),h.lightMap&&(u.lightMap.value=h.lightMap,u.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,u.lightMapTransform)),h.aoMap&&(u.aoMap.value=h.aoMap,u.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,u.aoMapTransform))}function o(u,h){u.diffuse.value.copy(h.color),u.opacity.value=h.opacity,h.map&&(u.map.value=h.map,e(h.map,u.mapTransform))}function a(u,h){u.dashSize.value=h.dashSize,u.totalSize.value=h.dashSize+h.gapSize,u.scale.value=h.scale}function l(u,h,p,m){u.diffuse.value.copy(h.color),u.opacity.value=h.opacity,u.size.value=h.size*p,u.scale.value=m*.5,h.map&&(u.map.value=h.map,e(h.map,u.uvTransform)),h.alphaMap&&(u.alphaMap.value=h.alphaMap,e(h.alphaMap,u.alphaMapTransform)),h.alphaTest>0&&(u.alphaTest.value=h.alphaTest)}function c(u,h){u.diffuse.value.copy(h.color),u.opacity.value=h.opacity,u.rotation.value=h.rotation,h.map&&(u.map.value=h.map,e(h.map,u.mapTransform)),h.alphaMap&&(u.alphaMap.value=h.alphaMap,e(h.alphaMap,u.alphaMapTransform)),h.alphaTest>0&&(u.alphaTest.value=h.alphaTest)}function d(u,h){u.specular.value.copy(h.specular),u.shininess.value=Math.max(h.shininess,1e-4)}function g(u,h){h.gradientMap&&(u.gradientMap.value=h.gradientMap)}function x(u,h){u.metalness.value=h.metalness,h.metalnessMap&&(u.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,u.metalnessMapTransform)),u.roughness.value=h.roughness,h.roughnessMap&&(u.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,u.roughnessMapTransform)),h.envMap&&(u.envMapIntensity.value=h.envMapIntensity)}function f(u,h,p){u.ior.value=h.ior,h.sheen>0&&(u.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),u.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(u.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,u.sheenColorMapTransform)),h.sheenRoughnessMap&&(u.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,u.sheenRoughnessMapTransform))),h.clearcoat>0&&(u.clearcoat.value=h.clearcoat,u.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(u.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,u.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(u.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===An&&u.clearcoatNormalScale.value.negate())),h.dispersion>0&&(u.dispersion.value=h.dispersion),h.retroreflectivity>0&&(u.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(u.iridescence.value=h.iridescence,u.iridescenceIOR.value=h.iridescenceIOR,u.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(u.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,u.iridescenceMapTransform)),h.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),h.transmission>0&&(u.transmission.value=h.transmission,u.transmissionSamplerMap.value=p.texture,u.transmissionSamplerSize.value.set(p.width,p.height),h.transmissionMap&&(u.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,u.transmissionMapTransform)),u.thickness.value=h.thickness,h.thicknessMap&&(u.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=h.attenuationDistance,u.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(u.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(u.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=h.specularIntensity,u.specularColor.value.copy(h.specularColor),h.specularColorMap&&(u.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,u.specularColorMapTransform)),h.specularIntensityMap&&(u.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,u.specularIntensityMapTransform))}function v(u,h){h.matcap&&(u.matcap.value=h.matcap)}function S(u,h){let p=t.get(h).light;u.referencePosition.value.setFromMatrixPosition(p.matrixWorld),u.nearDistance.value=p.shadow.camera.near,u.farDistance.value=p.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function $_(n,t,e,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let b=y.program;i.uniformBlockBinding(_,b)}function c(_,y){let b=r[_.id];b===void 0&&(u(_),b=d(_),r[_.id]=b,_.addEventListener("dispose",p));let w=y.program;i.updateUBOMapping(_,w);let M=t.render.frame;s[_.id]!==M&&(x(_),s[_.id]=M)}function d(_){let y=g();_.__bindingPointIndex=y;let b=n.createBuffer(),w=_.__size,M=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,w,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,b),b}function g(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return Qt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(_){let y=r[_.id],b=_.uniforms,w=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,E=b.length;M<E;M++){let C=b[M];if(Array.isArray(C))for(let I=0,P=C.length;I<P;I++)f(C[I],M,I,w);else f(C,M,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,y,b,w){if(S(_,y,b,w)===!0){let M=_.__offset,E=_.value;if(Array.isArray(E)){let C=0;for(let I=0;I<E.length;I++){let P=E[I],U=h(P);v(P,_.__data,C),typeof P!="number"&&typeof P!="boolean"&&!P.isMatrix3&&!ArrayBuffer.isView(P)&&(C+=U.storage/Float32Array.BYTES_PER_ELEMENT)}}else v(E,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,_.__data)}}function v(_,y,b){typeof _=="number"||typeof _=="boolean"?y[0]=_:_.isMatrix3?(y[0]=_.elements[0],y[1]=_.elements[1],y[2]=_.elements[2],y[3]=0,y[4]=_.elements[3],y[5]=_.elements[4],y[6]=_.elements[5],y[7]=0,y[8]=_.elements[6],y[9]=_.elements[7],y[10]=_.elements[8],y[11]=0):ArrayBuffer.isView(_)?y.set(new _.constructor(_.buffer,_.byteOffset,y.length)):_.toArray(y,b)}function S(_,y,b,w){let M=_.value,E=y+"_"+b;if(w[E]===void 0)return typeof M=="number"||typeof M=="boolean"?w[E]=M:ArrayBuffer.isView(M)?w[E]=M.slice():w[E]=M.clone(),!0;{let C=w[E];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return w[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(C.equals(M)===!1)return C.copy(M),!0}}return!1}function u(_){let y=_.uniforms,b=0,w=16;for(let E=0,C=y.length;E<C;E++){let I=Array.isArray(y[E])?y[E]:[y[E]];for(let P=0,U=I.length;P<U;P++){let N=I[P],B=Array.isArray(N.value)?N.value:[N.value];for(let q=0,Y=B.length;q<Y;q++){let W=B[q],L=h(W),k=b%w,z=k%L.boundary,Q=k+z;b+=z,Q!==0&&w-Q<L.storage&&(b+=w-Q),N.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=b,b+=L.storage}}}let M=b%w;return M>0&&(b+=w-M),_.__size=b,_.__cache={},this}function h(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",_),y}function p(_){let y=_.target;y.removeEventListener("dispose",p);let b=o.indexOf(y.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function m(){for(let _ in r)n.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:l,update:c,dispose:m}}var Y_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function Z_(){return Pi===null&&(Pi=new Ei(Y_,16,16,As,nn),Pi.name="DFG_LUT",Pi.minFilter=Ye,Pi.magFilter=Ye,Pi.wrapS=bi,Pi.wrapT=bi,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var oh=class{constructor(t={}){let{canvas:e=Kf(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:x=!1,outputBufferType:f=fn}=t;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=o;let S=f,u=new Set([wc,Sc,Mc]),h=new Set([fn,hi,Xr,Ts,yc,bc]),p=new Uint32Array(4),m=new Int32Array(4),_=new F,y=null,b=null,w=[],M=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,P=null,U=null,N=null,B=null;this._outputColorSpace=On;let q=0,Y=0,W=null,L=-1,k=null,z=new we,Q=new we,it=null,Tt=new Nt(0),lt=0,ot=e.width,G=e.height,tt=1,ht=null,At=null,ft=new we(0,0,ot,G),Lt=new we(0,0,ot,G),Yt=!1,st=new Pr,ct=!1,dt=!1,pt=new Jt,xt=new F,Ft=new we,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function Zt(){return W===null?tt:1}let O=i;function ce(R,V){return e.getContext(R,V)}let ne,D,T,X,$,et,gt,yt,nt,at,Mt,zt,bt,_t,kt,Vt,jt,H,Et,rt,wt,Pt,mt;try{let R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",pe,!1),e.addEventListener("webglcontextcreationerror",Nn,!1),O===null){let V="webgl2";if(O=ce(V,R),O===null)throw ce(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}vt()}catch(R){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",pe,!1),e.removeEventListener("webglcontextcreationerror",Nn,!1),Qt("WebGLRenderer: "+R.message),R}function vt(){ne=new nv(O),ne.init(),wt=new H_(O,ne),D=new qx(O,ne,t,wt),T=new z_(O,ne),D.reversedDepthBuffer&&x&&T.buffers.depth.setReversed(!0),U=O.createFramebuffer(),N=O.createFramebuffer(),B=O.createFramebuffer(),X=new rv(O),$=new T_,et=new V_(O,ne,T,$,D,wt,X),gt=new ev(C),yt=new ag(O),Pt=new Wx(O,yt),nt=new iv(O,yt,X,Pt),at=new av(O,nt,yt,Pt,X),H=new ov(O,D,et),kt=new $x($),Mt=new E_(C,gt,ne,D,Pt,kt),zt=new q_(C,$),bt=new R_,_t=new N_(ne),jt=new Gx(C,gt,T,at,v,l),Vt=new k_(C,at,D),mt=new $_(O,X,D,T),Et=new Xx(O,ne,X),rt=new sv(O,ne,X),X.programs=Mt.programs,C.capabilities=D,C.extensions=ne,C.properties=$,C.renderLists=bt,C.shadowMap=Vt,C.state=T,C.info=X}S!==fn&&(E=new cv(S,e.width,e.height,a,r,s));let St=new ed(C,O);this.xr=St,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let R=ne.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ne.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(R){R!==void 0&&(tt=R,this.setSize(ot,G,!1))},this.getSize=function(R){return R.set(ot,G)},this.setSize=function(R,V,j=!0){if(St.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=R,G=V,e.width=Math.floor(R*tt),e.height=Math.floor(V*tt),j===!0&&(e.style.width=R+"px",e.style.height=V+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(ot*tt,G*tt).floor()},this.setDrawingBufferSize=function(R,V,j){ot=R,G=V,tt=j,e.width=Math.floor(R*j),e.height=Math.floor(V*j),this.setViewport(0,0,R,V)},this.setEffects=function(R){if(S===fn){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let V=0;V<R.length;V++)if(R[V].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(z)},this.getViewport=function(R){return R.copy(ft)},this.setViewport=function(R,V,j,Z){R.isVector4?ft.set(R.x,R.y,R.z,R.w):ft.set(R,V,j,Z),T.viewport(z.copy(ft).multiplyScalar(tt).round())},this.getScissor=function(R){return R.copy(Lt)},this.setScissor=function(R,V,j,Z){R.isVector4?Lt.set(R.x,R.y,R.z,R.w):Lt.set(R,V,j,Z),T.scissor(Q.copy(Lt).multiplyScalar(tt).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(R){T.setScissorTest(Yt=R)},this.setOpaqueSort=function(R){ht=R},this.setTransparentSort=function(R){At=R},this.getClearColor=function(R){return R.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor(...arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,j=!0){let Z=0;if(R){let J=!1;if(W!==null){let It=W.texture.format;J=u.has(It)}if(J){let It=W.texture.type,Bt=h.has(It),Ct=jt.getClearColor(),Ht=jt.getClearAlpha(),qt=Ct.r,oe=Ct.g,de=Ct.b;Bt?(p[0]=qt,p[1]=oe,p[2]=de,p[3]=Ht,O.clearBufferuiv(O.COLOR,0,p)):(m[0]=qt,m[1]=oe,m[2]=de,m[3]=Ht,O.clearBufferiv(O.COLOR,0,m))}else Z|=O.COLOR_BUFFER_BIT}V&&(Z|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Z|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&O.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),P=R},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",pe,!1),e.removeEventListener("webglcontextcreationerror",Nn,!1),jt.dispose(),bt.dispose(),_t.dispose(),$.dispose(),gt.dispose(),at.dispose(),Pt.dispose(),mt.dispose(),Mt.dispose(),St.dispose(),St.removeEventListener("sessionstart",gi),St.removeEventListener("sessionend",Vi),ni.stop()};function ie(R){R.preventDefault(),Uu("WebGLRenderer: Context Lost."),I=!0}function pe(){Uu("WebGLRenderer: Context Restored."),I=!1;let R=X.autoReset,V=Vt.enabled,j=Vt.autoUpdate,Z=Vt.needsUpdate,J=Vt.type;vt(),X.autoReset=R,Vt.enabled=V,Vt.autoUpdate=j,Vt.needsUpdate=Z,Vt.type=J}function Nn(R){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Sn(R){let V=R.target;V.removeEventListener("dispose",Sn),Mo(V)}function Mo(R){Uh(R),$.remove(R)}function Uh(R){let V=$.get(R).programs;V!==void 0&&(V.forEach(function(j){Mt.releaseProgram(j)}),R.isShaderMaterial&&Mt.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,j,Z,J,It){V===null&&(V=Ot);let Bt=J.isMesh&&J.matrixWorld.determinantAffine()<0,Ct=Zp(R,V,j,Z,J);T.setMaterial(Z,Bt);let Ht=j.index,qt=1;if(Z.wireframe===!0){if(Ht=nt.getWireframeAttribute(j),Ht===void 0)return;qt=2}let oe=j.drawRange,de=j.attributes.position,Gt=oe.start*qt,Me=(oe.start+oe.count)*qt;It!==null&&(Gt=Math.max(Gt,It.start*qt),Me=Math.min(Me,(It.start+It.count)*qt)),Ht!==null?(Gt=Math.max(Gt,0),Me=Math.min(Me,Ht.count)):de!=null&&(Gt=Math.max(Gt,0),Me=Math.min(Me,de.count));let Xe=Me-Gt;if(Xe<0||Xe===1/0)return;Pt.setup(J,Z,Ct,j,Ht);let Ie,Re=Et;if(Ht!==null&&(Ie=yt.get(Ht),Re=rt,Re.setIndex(Ie)),J.isMesh)Z.wireframe===!0?(T.setLineWidth(Z.wireframeLinewidth*Zt()),Re.setMode(O.LINES)):Re.setMode(O.TRIANGLES);else if(J.isLine){let cn=Z.linewidth;cn===void 0&&(cn=1),T.setLineWidth(cn*Zt()),J.isLineSegments?Re.setMode(O.LINES):J.isLineLoop?Re.setMode(O.LINE_LOOP):Re.setMode(O.LINE_STRIP)}else J.isPoints?Re.setMode(O.POINTS):J.isSprite&&Re.setMode(O.TRIANGLES);if(J.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))Re.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let cn=J._multiDrawStarts,Dt=J._multiDrawCounts,wn=J._multiDrawCount,_e=Ht?yt.get(Ht).bytesPerElement:1,$n=$.get(Z).currentProgram.getUniforms();for(let _i=0;_i<wn;_i++)$n.setValue(O,"_gl_DrawID",_i),Re.render(cn[_i]/_e,Dt[_i])}else if(J.isInstancedMesh)Re.renderInstances(Gt,Xe,J.count);else if(j.isInstancedBufferGeometry){let cn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Dt=Math.min(j.instanceCount,cn);Re.renderInstances(Gt,Xe,Dt)}else Re.render(Gt,Xe)};function rr(R,V,j,Z){P!==null&&R.isNodeMaterial&&P.setObject(Z,R),ct===!0&&kt.setState(R,j,!1),R.transparent===!0&&R.side===He&&R.forceSinglePass===!1?(R.side=An,R.needsUpdate=!0,vi(R,V,Z),R.side=ws,R.needsUpdate=!0,vi(R,V,Z),R.side=He):vi(R,V,Z)}this.compile=function(R,V,j=null){j===null&&(j=R),P!==null&&P.renderStart(R,V,j),b=_t.get(j),b.init(V),M.push(b),j.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(b.pushLight(J),J.castShadow&&b.pushShadow(J))}),R!==j&&R.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(b.pushLight(J),J.castShadow&&b.pushShadow(J))}),b.setupLights(),P!==null&&P.updateLights(b.state.lightsArray),dt=this.localClippingEnabled,ct=kt.init(this.clippingPlanes,dt),ct===!0&&kt.setGlobalState(this.clippingPlanes,V),P!==null&&Vt.render(b.state.shadowsArray,j,V);let Z=new Set;return R.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let It=J.material;if(It)if(Array.isArray(It))for(let Bt=0;Bt<It.length;Bt++){let Ct=It[Bt];rr(Ct,j,V,J),Z.add(Ct)}else rr(It,j,V,J),Z.add(It)}),b=M.pop(),P!==null&&P.renderEnd(),Z},this.compileAsync=function(R,V,j=null){let Z=this.compile(R,V,j);return new Promise(J=>{function It(){if(Z.forEach(function(Bt){let Ht=$.get(Bt).currentProgram;(Ht===void 0||Ht.isReady())&&Z.delete(Bt)}),Z.size===0){J(R);return}setTimeout(It,10)}ne.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let mi=null;function zi(R){mi&&mi(R)}function gi(){ni.stop()}function Vi(){ni.start()}let ni=new C0;ni.setAnimationLoop(zi),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(R){mi=R,St.setAnimationLoop(R),R===null?ni.stop():ni.start()},St.addEventListener("sessionstart",gi),St.addEventListener("sessionend",Vi),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;P!==null&&P.renderStart(R,V);let j=St.enabled===!0&&St.isPresenting===!0,Z=E!==null&&(W===null||j)&&E.begin(C,W);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(St.cameraAutoUpdate===!0&&St.updateCamera(V),V=St.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,V,W),b=_t.get(R,M.length),b.init(V),b.state.textureUnits=et.getTextureUnits(),M.push(b),pt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),st.setFromProjectionMatrix(pt,ai,V.reversedDepth),dt=this.localClippingEnabled,ct=kt.init(this.clippingPlanes,dt),y=bt.get(R,w.length),y.init(),w.push(y),St.enabled===!0&&St.isPresenting===!0){let Bt=C.xr.getDepthSensingMesh();Bt!==null&&Ns(Bt,V,-1/0,C.sortObjects)}Ns(R,V,0,C.sortObjects),y.finish(),P!==null&&P.updateLights(b.state.lightsArray),C.sortObjects===!0&&y.sort(ht,At),Xt=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,Xt&&jt.addToRenderList(y,R),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ct===!0&&kt.beginShadows();let J=b.state.shadowsArray;if(Vt.render(J,R,V),ct===!0&&kt.endShadows(),(Z&&E.hasRenderPass())===!1){let Bt=y.opaque,Ct=y.transmissive;if(b.setupLights(),V.isArrayCamera){let Ht=V.cameras;if(Ct.length>0)for(let qt=0,oe=Ht.length;qt<oe;qt++){let de=Ht[qt];qn(Bt,Ct,R,de)}Xt&&jt.render(R);for(let qt=0,oe=Ht.length;qt<oe;qt++){let de=Ht[qt];or(y,R,de,de.viewport)}}else Ct.length>0&&qn(Bt,Ct,R,V),Xt&&jt.render(R),or(y,R,V)}W!==null&&Y===0&&(et.updateMultisampleRenderTarget(W),et.updateRenderTargetMipmap(W)),Z&&E.end(C),R.isScene===!0&&R.onAfterRender(C,R,V),Pt.resetDefaultState(),L=-1,k=null,M.pop(),M.length>0?(b=M[M.length-1],et.setTextureUnits(b.state.textureUnits),ct===!0&&kt.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,w.pop(),w.length>0?y=w[w.length-1]:y=null,P!==null&&P.renderEnd()};function Ns(R,V,j,Z){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLightProbeGrid)b.pushLightProbeGrid(R);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||R.intersectsFrustum(st)){Z&&Ft.setFromMatrixPosition(R.matrixWorld).applyMatrix4(pt);let Bt=at.update(R),Ct=R.material;Ct.visible&&y.push(R,Bt,Ct,j,Ft.z,null,V)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||R.intersectsFrustum(st))){let Bt=at.update(R),Ct=R.material;if(Z&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ft.copy(R.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),Ft.copy(Bt.boundingSphere.center)),Ft.applyMatrix4(R.matrixWorld).applyMatrix4(pt)),Array.isArray(Ct)){let Ht=Bt.groups;for(let qt=0,oe=Ht.length;qt<oe;qt++){let de=Ht[qt],Gt=Ct[de.materialIndex];Gt&&Gt.visible&&y.push(R,Bt,Gt,j,Ft.z,de,V)}}else Ct.visible&&y.push(R,Bt,Ct,j,Ft.z,null,V)}}let It=R.children;for(let Bt=0,Ct=It.length;Bt<Ct;Bt++)Ns(It[Bt],V,j,Z)}function or(R,V,j,Z){let{opaque:J,transmissive:It,transparent:Bt}=R;b.setupLightsView(j),ct===!0&&kt.setGlobalState(C.clippingPlanes,j),Z&&T.viewport(z.copy(Z)),J.length>0&&xi(J,V,j),It.length>0&&xi(It,V,j),Bt.length>0&&xi(Bt,V,j),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function qn(R,V,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Z.id]===void 0){let Gt=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Z.id]=new Ve(1,1,{generateMipmaps:!0,type:Gt?nn:fn,minFilter:Ri,samples:Math.max(4,D.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let It=b.state.transmissionRenderTarget[Z.id],Bt=Z.viewport||z;It.setSize(Bt.z*C.transmissionResolutionScale,Bt.w*C.transmissionResolutionScale);let Ct=C.getRenderTarget(),Ht=C.getActiveCubeFace(),qt=C.getActiveMipmapLevel();C.setRenderTarget(It),C.getClearColor(Tt),lt=C.getClearAlpha(),lt<1&&C.setClearColor(16777215,.5),C.clear(),Xt&&jt.render(j);let oe=C.toneMapping;C.toneMapping=ci;let de=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),b.setupLightsView(Z),ct===!0&&kt.setGlobalState(C.clippingPlanes,Z),xi(R,j,Z),et.updateMultisampleRenderTarget(It),et.updateRenderTargetMipmap(It),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Me=0,Xe=V.length;Me<Xe;Me++){let Ie=V[Me],{object:Re,geometry:cn,material:Dt,group:wn}=Ie;if(Dt.side===He&&Re.layers.test(Z.layers)){let _e=Dt.side;Dt.side=An,Dt.needsUpdate=!0,ar(Re,j,Z,cn,Dt,wn),Dt.side=_e,Dt.needsUpdate=!0,Gt=!0}}Gt===!0&&(et.updateMultisampleRenderTarget(It),et.updateRenderTargetMipmap(It))}C.setRenderTarget(Ct,Ht,qt),C.setClearColor(Tt,lt),de!==void 0&&(Z.viewport=de),C.toneMapping=oe}function xi(R,V,j){let Z=V.isScene===!0?V.overrideMaterial:null;for(let J=0,It=R.length;J<It;J++){let Bt=R[J],{object:Ct,geometry:Ht,group:qt}=Bt,oe=Bt.material;oe.allowOverride===!0&&Z!==null&&(oe=Z),Ct.layers.test(j.layers)&&ar(Ct,V,j,Ht,oe,qt)}}function ar(R,V,j,Z,J,It){P!==null&&J.isNodeMaterial&&P.setObject(R,J),R.onBeforeRender(C,V,j,Z,J,It),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),J.onBeforeRender(C,V,j,Z,R,It),J.transparent===!0&&J.side===He&&J.forceSinglePass===!1?(J.side=An,J.needsUpdate=!0,C.renderBufferDirect(j,V,Z,J,R,It),J.side=ws,J.needsUpdate=!0,C.renderBufferDirect(j,V,Z,J,R,It),J.side=He):C.renderBufferDirect(j,V,Z,J,R,It),R.onAfterRender(C,V,j,Z,J,It)}function vi(R,V,j){V.isScene!==!0&&(V=Ot);let Z=$.get(R),J=b.state.lights,It=b.state.shadowsArray,Bt=J.state.version,Ct=Mt.getParameters(R,J.state,It,V,j,b.state.lightProbeGridArray),Ht=Mt.getProgramCacheKey(Ct),qt=Z.programs;Z.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?V.environment:null,Z.fog=V.fog;let oe=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Z.envMap=gt.get(R.envMap||Z.environment,oe),Z.envMapRotation=Z.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,qt===void 0&&(R.addEventListener("dispose",Sn),qt=new Map,Z.programs=qt);let de=qt.get(Ht);if(de!==void 0){if(Z.currentProgram===de&&Z.lightsStateVersion===Bt)return Bd(R,Ct),de}else Ct.uniforms=Mt.getUniforms(R),P!==null&&R.isNodeMaterial&&P.build(R,j,Ct),R.onBeforeCompile(Ct,C),de=Mt.acquireProgram(Ct,Ht),qt.set(Ht,de),Z.uniforms=Ct.uniforms;let Gt=Z.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Gt.clippingPlanes=kt.uniform),Bd(R,Ct),Z.needsLights=Kp(R),Z.lightsStateVersion=Bt,Z.needsLights&&(Gt.ambientLightColor.value=J.state.ambient,Gt.lightProbe.value=J.state.probe,Gt.sunLights.value=J.state.sun,Gt.sunLightShadows.value=J.state.sunShadow,Gt.directionalLights.value=J.state.directional,Gt.directionalLightShadows.value=J.state.directionalShadow,Gt.spotLights.value=J.state.spot,Gt.spotLightShadows.value=J.state.spotShadow,Gt.rectAreaLights.value=J.state.rectArea,Gt.ltc_1.value=J.state.rectAreaLTC1,Gt.ltc_2.value=J.state.rectAreaLTC2,Gt.pointLights.value=J.state.point,Gt.pointLightShadows.value=J.state.pointShadow,Gt.hemisphereLights.value=J.state.hemi,Gt.sunShadowMatrix.value=J.state.sunShadowMatrix,Gt.sunShadowCascade.value=J.state.sunShadowCascade,Gt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Gt.spotLightMatrix.value=J.state.spotLightMatrix,Gt.spotLightMap.value=J.state.spotLightMap,Gt.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.lightProbeGrid=b.state.lightProbeGridArray.length>0,Z.currentProgram=de,Z.uniformsList=null,de}function ls(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=Jr.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function Bd(R,V){let j=$.get(R);j.outputColorSpace=V.outputColorSpace,j.batching=V.batching,j.batchingColor=V.batchingColor,j.instancing=V.instancing,j.instancingColor=V.instancingColor,j.instancingMorph=V.instancingMorph,j.skinning=V.skinning,j.morphTargets=V.morphTargets,j.morphNormals=V.morphNormals,j.morphColors=V.morphColors,j.morphTargetsCount=V.morphTargetsCount,j.numClippingPlanes=V.numClippingPlanes,j.numIntersection=V.numClipIntersection,j.vertexAlphas=V.vertexAlphas,j.vertexTangents=V.vertexTangents,j.toneMapping=V.toneMapping}function Yp(R,V){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;_.setFromMatrixPosition(V.matrixWorld);for(let j=0,Z=R.length;j<Z;j++){let J=R[j];if(J.texture!==null&&J.boundingBox.containsPoint(_))return J}return null}function Zp(R,V,j,Z,J){V.isScene!==!0&&(V=Ot),et.resetTextureUnits();let It=V.fog,Bt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?V.environment:null,Ct=W===null?C.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:he.workingColorSpace,Ht=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,qt=gt.get(Z.envMap||Bt,Ht),oe=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,de=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Gt=!!j.morphAttributes.position,Me=!!j.morphAttributes.normal,Xe=!!j.morphAttributes.color,Ie=ci;Z.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ie=C.toneMapping);let Re=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,cn=Re!==void 0?Re.length:0,Dt=$.get(Z),wn=b.state.lights;if(ct===!0&&(dt===!0||R!==k)){let Pe=R===k&&Z.id===L;kt.setState(Z,R,Pe)}let _e=!1;Z.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==wn.state.version||Dt.outputColorSpace!==Ct||J.isBatchedMesh&&Dt.batching===!1||!J.isBatchedMesh&&Dt.batching===!0||J.isBatchedMesh&&Dt.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Dt.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Dt.instancing===!1||!J.isInstancedMesh&&Dt.instancing===!0||J.isSkinnedMesh&&Dt.skinning===!1||!J.isSkinnedMesh&&Dt.skinning===!0||J.isInstancedMesh&&Dt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Dt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Dt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Dt.instancingMorph===!1&&J.morphTexture!==null||Dt.envMap!==qt||Z.fog===!0&&Dt.fog!==It||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==kt.numPlanes||Dt.numIntersection!==kt.numIntersection)||Dt.vertexAlphas!==oe||Dt.vertexTangents!==de||Dt.morphTargets!==Gt||Dt.morphNormals!==Me||Dt.morphColors!==Xe||Dt.toneMapping!==Ie||Dt.morphTargetsCount!==cn||!!Dt.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(_e=!0):(_e=!0,Dt.__version=Z.version);let $n=Dt.currentProgram;_e===!0&&($n=vi(Z,V,J),P&&Z.isNodeMaterial&&P.onUpdateProgram(Z,$n,Dt));let _i=!1,cs=!1,lr=!1,Ee=$n.getUniforms(),ke=Dt.uniforms;if(T.useProgram($n.program)&&(_i=!0,cs=!0,lr=!0),Z.id!==L&&(L=Z.id,cs=!0),Dt.needsLights){let Pe=Yp(b.state.lightProbeGridArray,J);Dt.lightProbeGrid!==Pe&&(Dt.lightProbeGrid=Pe,cs=!0)}if(_i||k!==R){T.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ee.setValue(O,"projectionMatrix",R.projectionMatrix),Ee.setValue(O,"viewMatrix",R.matrixWorldInverse);let us=Ee.map.cameraPosition;us!==void 0&&us.setValue(O,xt.setFromMatrixPosition(R.matrixWorld)),D.logarithmicDepthBuffer&&Ee.setValue(O,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ee.setValue(O,"isOrthographic",R.isOrthographicCamera===!0),k!==R&&(k=R,cs=!0,lr=!0)}if(Dt.needsLights&&(wn.state.sunShadowMap.length>0&&Ee.setValue(O,"sunShadowMap",wn.state.sunShadowMap,et),wn.state.directionalShadowMap.length>0&&Ee.setValue(O,"directionalShadowMap",wn.state.directionalShadowMap,et),wn.state.spotShadowMap.length>0&&Ee.setValue(O,"spotShadowMap",wn.state.spotShadowMap,et),wn.state.pointShadowMap.length>0&&Ee.setValue(O,"pointShadowMap",wn.state.pointShadowMap,et)),J.isSkinnedMesh){Ee.setOptional(O,J,"bindMatrix"),Ee.setOptional(O,J,"bindMatrixInverse");let Pe=J.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),Ee.setValue(O,"boneTexture",Pe.boneTexture,et))}J.isBatchedMesh&&(Ee.setOptional(O,J,"batchingTexture"),Ee.setValue(O,"batchingTexture",J._matricesTexture,et),Ee.setOptional(O,J,"batchingIdTexture"),Ee.setValue(O,"batchingIdTexture",J._indirectTexture,et),Ee.setOptional(O,J,"batchingColorTexture"),J._colorsTexture!==null&&Ee.setValue(O,"batchingColorTexture",J._colorsTexture,et));let hs=j.morphAttributes;if((hs.position!==void 0||hs.normal!==void 0||hs.color!==void 0)&&H.update(J,j,$n),(cs||Dt.receiveShadow!==J.receiveShadow)&&(Dt.receiveShadow=J.receiveShadow,Ee.setValue(O,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&V.environment!==null&&(ke.envMapIntensity.value=V.environmentIntensity),ke.dfgLUT!==void 0&&(ke.dfgLUT.value=Z_()),cs){if(Ee.setValue(O,"toneMappingExposure",C.toneMappingExposure),Dt.needsLights&&Jp(ke,lr),It&&Z.fog===!0&&zt.refreshFogUniforms(ke,It),zt.refreshMaterialUniforms(ke,Z,tt,G,b.state.transmissionRenderTarget[R.id]),Dt.needsLights&&Dt.lightProbeGrid){let Pe=Dt.lightProbeGrid;ke.probesSH.value=Pe.texture,ke.probesMin.value.copy(Pe.boundingBox.min),ke.probesMax.value.copy(Pe.boundingBox.max),ke.probesResolution.value.copy(Pe.resolution)}Jr.upload(O,ls(Dt),ke,et)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Jr.upload(O,ls(Dt),ke,et),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ee.setValue(O,"center",J.center),Ee.setValue(O,"modelViewMatrix",J.modelViewMatrix),Ee.setValue(O,"normalMatrix",J.normalMatrix),Ee.setValue(O,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let Pe=Z.uniformsGroups;for(let us=0,cr=Pe.length;us<cr;us++){let zd=Pe[us];mt.update(zd,$n),mt.bind(zd,$n)}}return $n}function Jp(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.sunLights.needsUpdate=V,R.sunLightShadows.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function Kp(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(R,V,j){let Z=$.get(R);Z.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),$.get(R.texture).__webglTexture=V,$.get(R.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:j,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){let j=$.get(R);j.__webglFramebuffer=V,j.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,j=0){W=R,q=V,Y=j;let Z=null,J=!1,It=!1;if(R){let Ct=$.get(R);if(Ct.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(O.FRAMEBUFFER,Ct.__webglFramebuffer),z.copy(R.viewport),Q.copy(R.scissor),it=R.scissorTest,T.viewport(z),T.scissor(Q),T.setScissorTest(it),L=-1;return}else if(Ct.__webglFramebuffer===void 0)et.setupRenderTarget(R);else if(Ct.__hasExternalTextures)et.rebindTextures(R,$.get(R.texture).__webglTexture,$.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let oe=R.depthTexture;if(Ct.__boundDepthTexture!==oe){if(oe!==null&&$.has(oe)&&(R.width!==oe.image.width||R.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(R)}}let Ht=R.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(It=!0);let qt=$.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qt[V])?Z=qt[V][j]:Z=qt[V],J=!0):R.samples>0&&et.useMultisampledRTT(R)===!1?Z=$.get(R).__webglMultisampledFramebuffer:Array.isArray(qt)?Z=qt[j]:Z=qt,z.copy(R.viewport),Q.copy(R.scissor),it=R.scissorTest}else z.copy(ft).multiplyScalar(tt).floor(),Q.copy(Lt).multiplyScalar(tt).floor(),it=Yt;if(j!==0&&(Z=U),T.bindFramebuffer(O.FRAMEBUFFER,Z)&&T.drawBuffers(R,Z),T.viewport(z),T.scissor(Q),T.setScissorTest(it),J){let Ct=$.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ct.__webglTexture,j)}else if(It){let Ct=V;for(let Ht=0;Ht<R.textures.length;Ht++){let qt=$.get(R.textures[Ht]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ht,qt.__webglTexture,j,Ct)}}else if(R!==null&&j!==0){let Ct=$.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ct.__webglTexture,j)}L=-1};function kd(R){let V=$.get(R);return(V.__readFormat!==R.format||V.__readType!==R.type)&&(V.__readFormat=R.format,V.__readType=R.type,V.__formatReadable=D.textureFormatReadable(R.format),V.__typeReadable=D.textureTypeReadable(R.type)),V}this.readRenderTargetPixels=function(R,V,j,Z,J,It,Bt,Ct=0){if(!(R&&R.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=$.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Bt!==void 0&&(Ht=Ht[Bt]),Ht){T.bindFramebuffer(O.FRAMEBUFFER,Ht);try{let qt=R.textures[Ct],oe=qt.format,de=qt.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ct);let Gt=kd(qt);if(Gt.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Gt.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-Z&&j>=0&&j<=R.height-J&&O.readPixels(V,j,Z,J,wt.convert(oe),wt.convert(de),It)}finally{let qt=W!==null?$.get(W).__webglFramebuffer:null;T.bindFramebuffer(O.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(R,V,j,Z,J,It,Bt,Ct=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=$.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Bt!==void 0&&(Ht=Ht[Bt]),Ht)if(V>=0&&V<=R.width-Z&&j>=0&&j<=R.height-J){T.bindFramebuffer(O.FRAMEBUFFER,Ht);let qt=R.textures[Ct],oe=qt.format,de=qt.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ct);let Gt=kd(qt);if(Gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Me),O.bufferData(O.PIXEL_PACK_BUFFER,It.byteLength,O.STREAM_READ),O.readPixels(V,j,Z,J,wt.convert(oe),wt.convert(de),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Xe=W!==null?$.get(W).__webglFramebuffer:null;T.bindFramebuffer(O.FRAMEBUFFER,Xe);let Ie=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Qf(O,Ie,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Me),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,It),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Me),O.deleteSync(Ie),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,j=0){let Z=Math.pow(2,-j),J=Math.floor(R.image.width*Z),It=Math.floor(R.image.height*Z),Bt=V!==null?V.x:0,Ct=V!==null?V.y:0;et.setTexture2D(R,0),O.copyTexSubImage2D(O.TEXTURE_2D,j,0,0,Bt,Ct,J,It),T.unbindTexture()},this.copyTextureToTexture=function(R,V,j=null,Z=null,J=0,It=0){let Bt,Ct,Ht,qt,oe,de,Gt,Me,Xe,Ie=R.isCompressedTexture?R.mipmaps[It]:R.image;if(j!==null)Bt=j.max.x-j.min.x,Ct=j.max.y-j.min.y,Ht=j.isBox3?j.max.z-j.min.z:1,qt=j.min.x,oe=j.min.y,de=j.isBox3?j.min.z:0;else{let ke=Math.pow(2,-J);Bt=Math.floor(Ie.width*ke),Ct=Math.floor(Ie.height*ke),R.isDataArrayTexture?Ht=Ie.depth:R.isData3DTexture?Ht=Math.floor(Ie.depth*ke):Ht=1,qt=0,oe=0,de=0}Z!==null?(Gt=Z.x,Me=Z.y,Xe=Z.z):(Gt=0,Me=0,Xe=0);let Re=wt.convert(V.format),cn=wt.convert(V.type),Dt;V.isData3DTexture?(et.setTexture3D(V,0),Dt=O.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(et.setTexture2DArray(V,0),Dt=O.TEXTURE_2D_ARRAY):(et.setTexture2D(V,0),Dt=O.TEXTURE_2D),T.activeTexture(O.TEXTURE0),T.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,V.flipY),T.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),T.pixelStorei(O.UNPACK_ALIGNMENT,V.unpackAlignment);let wn=T.getParameter(O.UNPACK_ROW_LENGTH),_e=T.getParameter(O.UNPACK_IMAGE_HEIGHT),$n=T.getParameter(O.UNPACK_SKIP_PIXELS),_i=T.getParameter(O.UNPACK_SKIP_ROWS),cs=T.getParameter(O.UNPACK_SKIP_IMAGES);T.pixelStorei(O.UNPACK_ROW_LENGTH,Ie.width),T.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ie.height),T.pixelStorei(O.UNPACK_SKIP_PIXELS,qt),T.pixelStorei(O.UNPACK_SKIP_ROWS,oe),T.pixelStorei(O.UNPACK_SKIP_IMAGES,de);let lr=R.isDataArrayTexture||R.isData3DTexture,Ee=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){let ke=$.get(R),hs=$.get(V),Pe=$.get(ke.__renderTarget),us=$.get(hs.__renderTarget);T.bindFramebuffer(O.READ_FRAMEBUFFER,Pe.__webglFramebuffer),T.bindFramebuffer(O.DRAW_FRAMEBUFFER,us.__webglFramebuffer);for(let cr=0;cr<Ht;cr++)lr&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,$.get(R).__webglTexture,J,de+cr),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,$.get(V).__webglTexture,It,Xe+cr)),O.blitFramebuffer(qt,oe,Bt,Ct,Gt,Me,Bt,Ct,O.DEPTH_BUFFER_BIT,O.NEAREST);T.bindFramebuffer(O.READ_FRAMEBUFFER,null),T.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(J!==0||R.isRenderTargetTexture||$.has(R)){let ke=$.get(R),hs=$.get(V);T.bindFramebuffer(O.READ_FRAMEBUFFER,N),T.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let Pe=0;Pe<Ht;Pe++)lr?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ke.__webglTexture,J,de+Pe):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ke.__webglTexture,J),Ee?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,hs.__webglTexture,It,Xe+Pe):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,hs.__webglTexture,It),J!==0?O.blitFramebuffer(qt,oe,Bt,Ct,Gt,Me,Bt,Ct,O.COLOR_BUFFER_BIT,O.NEAREST):Ee?O.copyTexSubImage3D(Dt,It,Gt,Me,Xe+Pe,qt,oe,Bt,Ct):O.copyTexSubImage2D(Dt,It,Gt,Me,qt,oe,Bt,Ct);T.bindFramebuffer(O.READ_FRAMEBUFFER,null),T.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ee?R.isDataTexture||R.isData3DTexture?O.texSubImage3D(Dt,It,Gt,Me,Xe,Bt,Ct,Ht,Re,cn,Ie.data):V.isCompressedArrayTexture?O.compressedTexSubImage3D(Dt,It,Gt,Me,Xe,Bt,Ct,Ht,Re,Ie.data):O.texSubImage3D(Dt,It,Gt,Me,Xe,Bt,Ct,Ht,Re,cn,Ie):R.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,It,Gt,Me,Bt,Ct,Re,cn,Ie.data):R.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,It,Gt,Me,Ie.width,Ie.height,Re,Ie.data):O.texSubImage2D(O.TEXTURE_2D,It,Gt,Me,Bt,Ct,Re,cn,Ie);T.pixelStorei(O.UNPACK_ROW_LENGTH,wn),T.pixelStorei(O.UNPACK_IMAGE_HEIGHT,_e),T.pixelStorei(O.UNPACK_SKIP_PIXELS,$n),T.pixelStorei(O.UNPACK_SKIP_ROWS,_i),T.pixelStorei(O.UNPACK_SKIP_IMAGES,cs),It===0&&V.generateMipmaps&&O.generateMipmap(Dt),T.unbindTexture()},this.initRenderTarget=function(R){$.get(R).__webglFramebuffer===void 0&&et.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?et.setTextureCube(R,0):R.isData3DTexture?et.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?et.setTexture2DArray(R,0):et.setTexture2D(R,0),T.unbindTexture()},this.resetState=function(){q=0,Y=0,W=null,T.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var id=new me;id.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3));id.setAttribute("uv",new Wt([0,2,0,0,2,0],2));var J_=new li(1,1),F0=n=>Object.values(n).flatMap(t=>t?.isMaterial?[t]:Array.isArray(t)?t.filter(e=>e?.isMaterial):[]),nd=n=>n.isMeshNormalMaterial||n.isMeshDepthMaterial||n.isMeshDistanceMaterial;function sd(n,t,e){n.shadowMap.type===fc&&(n.shadowMap.type=Ji);let i=n.getRenderTarget(),r=e.map(({scene:s,materials:o=[],target:a=null,lights:l=null,override:c=!1})=>{let d=s;if(!d){d=new xs;for(let g of o)d.add(new Se(c||nd(g)?J_:id,g))}return n.setRenderTarget(a),n.compileAsync(d,t,l)});return n.setRenderTarget(i),Promise.all(r)}function O0(n,t,e,i,r=[]){let s=t.renderTarget1,o=t.passes.filter(c=>c.enabled),a=t.renderToScreen?o[o.length-1]:null;for(let c of o.filter(d=>d.isOutputPass)){let d=c._fsQuad;c._fsQuad={render(){}},c.render(n,t.renderTarget2,t.renderTarget1),c._fsQuad=d}let l=o.filter(c=>c!==a).flatMap(F0);return sd(n,i,[{scene:e,target:s},{materials:l.filter(c=>!nd(c)),target:s},{materials:l.filter(nd),target:s,lights:e},{materials:a?F0(a):[],target:null},...r])}var Na=new F;function Kn(n,t,e,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Na.copy(t),Na[i]=0,Na.normalize();let c=.5*o/(o+a),d=1-Na.angleTo(n)/l;return Math.sign(Na[e])===1?d*c:a/(o+a)+c+c*(1-d)}var ch=class n extends ln{constructor(t=1,e=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new F,c=new F,d=new F(t,e,i).divideScalar(2).subScalar(s),g=this.attributes.position.array,x=this.attributes.normal.array,f=this.attributes.uv.array,v=g.length/6,S=new F,u=.5/o;for(let h=0,p=0;h<g.length;h+=3,p+=2)switch(l.fromArray(g,h),c.copy(l),c.x-=Math.sign(c.x)*u,c.y-=Math.sign(c.y)*u,c.z-=Math.sign(c.z)*u,c.normalize(),g[h+0]=d.x*Math.sign(l.x)+c.x*s,g[h+1]=d.y*Math.sign(l.y)+c.y*s,g[h+2]=d.z*Math.sign(l.z)+c.z*s,x[h+0]=c.x,x[h+1]=c.y,x[h+2]=c.z,Math.floor(h/v)){case 0:S.set(1,0,0),f[p+0]=Kn(S,c,"z","y",s,i),f[p+1]=1-Kn(S,c,"y","z",s,e);break;case 1:S.set(-1,0,0),f[p+0]=1-Kn(S,c,"z","y",s,i),f[p+1]=1-Kn(S,c,"y","z",s,e);break;case 2:S.set(0,1,0),f[p+0]=1-Kn(S,c,"x","z",s,t),f[p+1]=Kn(S,c,"z","x",s,i);break;case 3:S.set(0,-1,0),f[p+0]=1-Kn(S,c,"x","z",s,t),f[p+1]=1-Kn(S,c,"z","x",s,i);break;case 4:S.set(0,0,1),f[p+0]=1-Kn(S,c,"x","y",s,t),f[p+1]=1-Kn(S,c,"y","x",s,e);break;case 5:S.set(0,0,-1),f[p+0]=Kn(S,c,"x","y",s,t),f[p+1]=1-Kn(S,c,"y","x",s,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var A=(n,t,e)=>new F(n,t,e),hh=A(0,1,0),Qr=Jt,to=on,ee=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),$t=(n,t,e)=>n+(t-n)*e,K_=n=>{let t=ee(n);return t*t*t*(t*(t*6-15)+10)},od=(n,t,e)=>K_((e-n)/(t-n)),Ys=n=>t=>{if(t<=n[0][0])return n[0].slice(1);let e=n.length;if(t>=n[e-1][0])return n[e-1].slice(1);let i=0;for(;n[i+1][0]<t;)i++;let r=g=>n[ee(g,0,e-1)],[s,o,a,l]=[r(i-1),r(i),r(i+1),r(i+2)],c=a[0]-o[0],d=(t-o[0])/c;return o.slice(1).map((g,x)=>{let f=x+1,v=(a[f]-o[f])/c,S=o===s?v:(o[f]-s[f])/(o[0]-s[0]),u=l===a?v:(l[f]-a[f])/(l[0]-a[0]),h=(b,w)=>b*w<=0?0:2*b*w/(b+w),p=h(S,v)*c,m=h(v,u)*c,_=d*d,y=_*d;return(2*y-3*_+1)*o[f]+(y-2*_+d)*p+(3*_-2*y)*a[f]+(y-_)*m})};function j_(n,t,e=4){let i=[n[0]];for(let o=1;o<n.length-1;o++){let[a,l,c]=[n[o-1],n[o],n[o+1]],d=Math.hypot(a[0]-l[0],a[1]-l[1]),g=Math.hypot(c[0]-l[0],c[1]-l[1]),x=Math.min(Array.isArray(t)?t[o-1]:t,d*.49,g*.49);if(x<1e-4){i.push(l);continue}let f=[l[0]+(a[0]-l[0])/d*x,l[1]+(a[1]-l[1])/d*x],v=[l[0]+(c[0]-l[0])/g*x,l[1]+(c[1]-l[1])/g*x];for(let S=0;S<=e;S++){let u=S/e;i.push([0,1].map(h=>(1-u)*(1-u)*f[h]+2*u*(1-u)*l[h]+u*u*v[h]))}}i.push(n[n.length-1]);let r=[0];for(let o=1;o<i.length;o++)r.push(r[o-1]+Math.hypot(i[o][0]-i[o-1][0],i[o][1]-i[o-1][1]));let s=r[r.length-1];return o=>{let a=ee(o)*s,l=0;for(;l<r.length-2&&r[l+1]<a;)l++;let c=(a-r[l])/Math.max(1e-9,r[l+1]-r[l]);return[$t(i[l][0],i[l+1][0],c),$t(i[l][1],i[l+1][1],c)]}}function eo(n,t,e){let i=new Map;return(r,s)=>{let o=Math.round(r*2e3),a=i.get(o);a||i.set(o,a=j_(n(o/2e3),typeof t=="function"?t(r):t,e));let[l,c]=a(s);return A(r,c,l)}}var uh=(n,t,e)=>{let i=new me;return i.setAttribute("position",new Wt(n,3)),t&&i.setAttribute("normal",new Wt(t,3)),i.setIndex(e),t||i.computeVertexNormals(),i},B0=n=>{let t=n.index?n.toNonIndexed():n;return t.computeVertexNormals(),t},rd={},k0=()=>rd,Hn={low:!1},dh=class{constructor(t){this.name=t,this.items=new Map,this.side=1}n(t,e=1){return rd[t]=(rd[t]||0)+e,this}add(t,e,i){let r=t;i&&(r=t.clone(),r.applyMatrix4(i)),r.attributes.normal||r.computeVertexNormals();let s=this.items.get(e);s||this.items.set(e,s={pos:[],nor:[],idx:[]});let o=s.pos.length/3,a=r.attributes.position.array,l=r.attributes.normal.array,c=this.side;for(let u=0;u<a.length;u+=3)s.pos.push(a[u],a[u+1],a[u+2]*c),s.nor.push(l[u],l[u+1],l[u+2]*c);let d=c<0!=(i?i.determinant()<0:!1),g=s.idx.length,x=[1e9,1e9,1e9],f=[-1e9,-1e9,-1e9];for(let u=0;u<a.length;u+=3)for(let h=0;h<3;h++)x[h]=Math.min(x[h],a[u+h]),f[h]=Math.max(f[h],a[u+h]);let v=r.index?r.index.array:null,S=v?v.length:a.length/3;for(let u=0;u<S;u+=3){let[h,p,m]=v?[v[u],v[u+1],v[u+2]]:[u,u+1,u+2];d?s.idx.push(o+h,o+m,o+p):s.idx.push(o+h,o+p,o+m)}return(s.pieces??=[]).push([Math.hypot(f[0]-x[0],f[1]-x[1],f[2]-x[2]),g,s.idx.length-g]),this}at(t,e,i,r=0,s=0,o=0){return new Qr().compose(A(t,e,i),new to().setFromEuler(new an(r,s,o)),A(1,1,1))}box(t,e,i,r,s,o,a,l=0,c=0,d=0){return this.add(new ln(e,i,r),t,this.at(s,o,a,l,c,d))}rbox(t,e,i,r,s,o,a,l,c=0,d=0,g=0){return this.add(Hn.low&&(s<.04||Math.max(e,i,r)<.5)?new ln(e,i,r):new ch(e,i,r,Hn.low?1:2,Math.min(s,e*.49,i*.49,r*.49)),t,this.at(o,a,l,c,d,g))}cyl(t,e,i,r,s=r,o=16,a=!1){if(Hn.low&&Math.max(r,s)<.009)return this;let l=Hn.low?Math.max(5,Math.round(o*.5)):o,c=i.clone().sub(e),d=new Qr().compose(e.clone().add(i).multiplyScalar(.5),new to().setFromUnitVectors(hh,c.clone().normalize()),A(1,1,1));return this.add(new kn(s,r,c.length(),l,1,a),t,d)}tube(t,e,i,r=0,s=6){let o=new Dr(e.map(a=>a.isVector3?a:A(...a)),!1,"centripetal");return this.add(new oa(o,Hn.low?Math.max(3,Math.round((r||e.length*5)*.4)):r||e.length*5,i,Hn.low?4:s,!1),t)}lathe(t,e,i,r,s=32){let o=Hn.low?Math.max(8,Math.round(s*.5)):s,a=new na(e.map(([l,c])=>new ut(Math.max(c,1e-4),l)),o);return this.add(Q_(a,.6),t,new Qr().compose(i,new to().setFromUnitVectors(hh,r.clone().normalize()),A(1,1,1)))}torus(t,e,i,r,s,o=32,a=8,l=Math.PI*2){let c=Hn.low?Math.max(8,Math.round(o*.5)):o,d=Hn.low?4:a;return this.add(new ra(e,i,d,c,l),t,new Qr().compose(r,new to().setFromUnitVectors(A(0,0,1),s.clone().normalize()),A(1,1,1)))}ball(t,e,i,r,s,o=12){let a=Hn.low?Math.max(5,Math.round(o*.5)):o;return this.add(new sa(e,a,Math.ceil(a*.7)),t,this.at(i,r,s))}bolts(t,e,i,r,s,o=.008,a=.012,l=0){if(Hn.low)return this;let c=new to().setFromUnitVectors(hh,i.clone().normalize()),d=new kn(o,o,a,6);for(let g=0;g<s;g++){let x=l+g/s*Math.PI*2;this.add(d,t,new Qr().compose(A(Math.cos(x)*r,a/2,Math.sin(x)*r).applyQuaternion(c).add(e),c,A(1,1,1)))}return this}gear(t,e,i,r,s,o,a=1,l=.3){let c=[],d=[],g=Math.min(.09*r,Math.PI*r/s),x=s*4,f=(v,S,u)=>{for(let h=0;h<x;h++){let p=h/x*Math.PI*2,m=u??(h%4<2?r+g*.5:r-g*.5);c.push(Math.cos(p)*m*S,v,Math.sin(p)*m*S)}};f(-o/2,1),f(o/2,a),f(o/2,1,r*l),f(-o/2,1,r*l);for(let v=0;v<4;v++)for(let S=0;S<x;S++){let[u,h,p,m]=[v*x+S,v*x+(S+1)%x,(v+1)%4*x+S,(v+1)%4*x+(S+1)%x];d.push(u,p,h,h,p,m)}return this.add(B0(uh(c,null,d)),t,new Qr().compose(e,new to().setFromUnitVectors(hh,i.clone().normalize()),A(1,1,1)))}plate(t,e,i,r,s,o=0){let a=new Ai(e.map(([d,g])=>new ut(d,g)));for(let d of i)a.holes.push(new Vs(d.map(([g,x])=>new ut(g,x))));let l=new Zi(a,{depth:r,bevelEnabled:o>0,bevelThickness:o,bevelSize:o,bevelOffset:-o,bevelSegments:1,curveSegments:6}),c=l.attributes.position;for(let d=0;d<c.count;d++)c.setZ(d,c.getZ(d)-r+s(c.getX(d),c.getY(d)));return l.computeVertexNormals(),this.add(l,t)}shell(t,e,i,r,s,o,a,l,c,d,g=!1,x=e){let f=[],v=[];for(let p=0;p<=o;p++)for(let m=0;m<=c;m++){let _=$t(r,s,p/o),y=$t(a,l,m/c),b=i(_,y),w=i(_+.002,y).sub(i(_-.002,y)),M=i(_,Math.min(1,y+.002)).sub(i(_,Math.max(0,y-.002))),E=w.cross(M);E.lengthSq()<1e-16?E.copy(v[v.length-1]||A(0,1,0)):(E.normalize(),g&&E.negate()),f.push(b),v.push(E)}let u=c+1,h=(p,m)=>{let _=[],y=[],b=[];f.forEach((w,M)=>{let E=w.clone().addScaledVector(v[M],p);_.push(E.x,E.y,E.z),y.push(v[M].x*m,v[M].y*m,v[M].z*m)});for(let w=0;w<o;w++)for(let M=0;M<c;M++){let[E,C,I,P]=[w*u+M,w*u+M+1,(w+1)*u+M,(w+1)*u+M+1];m>0!==g?b.push(E,I,C,C,I,P):b.push(E,C,I,C,P,I)}return uh(_,y,b)};if(this.add(h(0,1),t),d>0){this.add(h(-d,-1),e);let p=_=>{let y=[],b=[];_.forEach(M=>{let E=f[M].clone().addScaledVector(v[M],-d);y.push(f[M].x,f[M].y,f[M].z,E.x,E.y,E.z)});for(let M=0;M<_.length-1;M++)b.push(2*M,2*M+1,2*M+2,2*M+1,2*M+3,2*M+2,2*M,2*M+2,2*M+1,2*M+1,2*M+2,2*M+3);let w=new me;w.setAttribute("position",new Wt(y,3)),w.setIndex(b),this.add(B0(w),x)},m=(_,y)=>Array.from({length:_},(b,w)=>y(w));p(m(o+1,_=>_*u)),p(m(o+1,_=>_*u+c)),p(m(c+1,_=>_)),p(m(c+1,_=>o*u+_))}return this}frame(t,e,i,r,s,o,a,l=.008,c=.012,d=!0,g=A(1,0,0)){let x=[],f=[],v=e(i,.5*(r+s));v.z*=.1,v.y=(e(i,r).y+e(i,s).y)/2;for(let w=0;w<=o;w++){let M=$t(r,s,w/o),E=e(i,M),I=e(i,Math.min(1,M+.004)).sub(e(i,Math.max(0,M-.004))).normalize().cross(g);I.dot(v.clone().sub(E))<0&&I.negate(),x.push(E.clone().addScaledVector(I,c)),f.push(E.clone().addScaledVector(I,c+a))}let S=[],u=(...w)=>{for(let M of w)S.push(M.x,M.y,M.z)},h=(w,M,E,C)=>{u(w,M,E),u(M,C,E)};for(let w=0;w<o;w++){let[M,E,C,I]=[x[w],x[w+1],f[w],f[w+1]];for(let U of[-1,1]){let N=g.clone().multiplyScalar(U*l/2),[B,q,Y,W]=[M,E,C,I].map(L=>L.clone().add(N));if(d&&w%2===0){let L=B.clone().add(q).add(Y).add(W).multiplyScalar(.25),k=q.clone().sub(B),z=Y.clone().sub(B),Q=Math.min(k.length(),z.length())*.3;k.normalize(),z.normalize();let it=(ot,G)=>ot.clone().add(G).multiplyScalar(.5),Tt=[it(q,W),W,it(W,Y),Y,it(Y,B),B,it(B,q),q],lt=Tt.map((ot,G)=>{let tt=G/8*Math.PI*2;return L.clone().addScaledVector(k,Math.cos(tt)*Q).addScaledVector(z,Math.sin(tt)*Q)});for(let ot=0;ot<8;ot++)h(Tt[ot],Tt[(ot+1)%8],lt[ot],lt[(ot+1)%8])}else h(B,q,Y,W)}let P=g.clone().multiplyScalar(.018);h(C.clone().sub(P),I.clone().sub(P),C.clone().add(P),I.clone().add(P))}let p=S.length/3,m=new me;m.setAttribute("position",new Wt(S,3)),m.computeVertexNormals();let _=Array.from(m.attributes.normal.array),y=Array.from({length:p},(w,M)=>M),b=y.map((w,M)=>p+(M%3===1?M+1:M%3===2?M-1:M));return this.add(uh([...S,...S],[..._,..._.map(w=>-w)],[...y,...b]),t)}stringer(t,e,i,r,s,o,a=.016,l=.02){let c=[];for(let d=0;d<=o;d++){let g=$t(r,s,d/o),x=e(g,i),f=e(g+.01,i).sub(e(g-.01,i)).cross(e(g,Math.min(1,i+.01)).sub(e(g,Math.max(0,i-.01)))).normalize();f.dot(A(x.x,(e(g,0).y+e(g,1).y)/2,0).sub(x))<0&&f.negate(),c.push(x.addScaledVector(f,l))}for(let d=0;d<o;d++)this.cyl(t,c[d],c[d+1],a*.7,a*.7,4,!0);return this}};function Q_(n,t){let e=n.toNonIndexed(),i=e.attributes.position,r=e.attributes.normal,s=A(),o=A(),a=A(),l=A(),c=A();for(let d=0;d<i.count;d+=3)if(s.fromBufferAttribute(i,d),o.fromBufferAttribute(i,d+1),a.fromBufferAttribute(i,d+2),l.copy(o).sub(s).cross(a.clone().sub(s)),!(l.lengthSq()<1e-18)){l.normalize();for(let g=0;g<3;g++){if(c.fromBufferAttribute(r,d+g),c.dot(l)>Math.cos(t*.5))continue;let x=i.getX(d+g),f=i.getZ(d+g),v=Math.hypot(x,f),S=Math.sqrt(Math.max(0,1-l.y*l.y)),u=s.x+o.x+a.x,h=s.z+o.z+a.z,p=l.x*u+l.z*h<0?-1:1;v>.001?c.set(x/v*S*p,l.y,f/v*S*p):c.copy(l),r.setXYZ(d+g,c.x,c.y,c.z)}}return e}function z0(n,t){let e=new En;e.name=n.name;for(let[i,r]of n.items){let s=r.pos.length/3>65535,o=(r.pieces||[]).slice().sort((g,x)=>x[0]-g[0]),a=[],l=[];for(let[g,x,f]of o){for(let v=x;v<x+f;v++)a.push(r.idx[v]);l.push([g,a.length])}let c=uh(r.pos,r.nor,new In(s?new Uint32Array(a):new Uint16Array(a),1)),d=new Se(c,t(i));d.userData.key=i,d.userData.lod=l,d.castShadow=d.receiveShadow=!0,e.add(d)}return e}var V0=n=>{let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}};var ty="#ff5a1f",ad={uThermal:{value:0},uPower:{value:0},uNr:{value:0},uSkin:{value:null},uAccent:{value:new Nt(ty)}},ph=ad,ld={skin:["#6d6a62",.72,0,"skin"],skin2:["#615e57",.74,0,"skin"],turret:["#555550",.6,.05,"skin"],antenna:["#45443f",.66,0,"skin"],blade:["#4a4845",.62,0,"blade"],tyre:["#1c1d21",.9,0,"gear"],strut:["#47453e",.55,.2,"gear"],store:["#605e57",.66,0,"store"],bay:["#767244",.68,0,"in"],rib:["#8c8757",.6,.05,"in"],rim:["#a39d6e",.6,0,"in"],box:["#5d605c",.55,.1,"in"],dark:["#23241f",.6,.1,"in"],gearbox:["#719c92",.5,.05,"in"],wire:["#8e7f3c",.6,0,"in"],steel:["#a3a39e",.46,.8,"in"],engine:["#6f6b64",.48,.75,"in"],hot:["#6a5e54",.5,.7,"in"],head:["#3d3c37",.52,.35,"in"],line:["#b7b9b4",.45,.6,"in"],hose:["#1f201e",.75,0,"in"],seat:["#4b4d41",.85,0,"in"],armour:["#666c5f",.6,.1,"in"],tank:["#33342f",.8,0,"in"],brass:["#857a58",.5,.55,"in"],screen:["#0c1712",.4,0,"in"]},fh=n=>n.split("|")[0],cd=n=>["glass","lens"].includes(fh(n))?"glass":ld[fh(n)][3],ey={engine:.55,hot:1,gearbox:.42,steel:.3,head:.12,tyre:.02};function ny(n,t=16){let e=n,i=n/2,r=document.createElement("canvas");r.width=e,r.height=i;let s=r.getContext("2d"),o=e/4.8,a=V0(41);s.fillStyle="rgb(160,128,128)",s.fillRect(0,0,e,i);for(let u=0;u<260;u++){let h=a()*e,p=a()*i,m=(.04+a()*.28)*o,_=a()<.6?132:184,y=.1+.12*a();for(let b of[-e,0,e])for(let w of[-i,0,i]){if(h+b+m<0||h+b-m>e||p+w+m<0||p+w-m>i)continue;let M=s.createRadialGradient(h+b,p+w,0,h+b,p+w,m);M.addColorStop(0,`rgba(${_},128,${_<150?100:150},${y})`),M.addColorStop(1,`rgba(${_},128,128,0)`),s.fillStyle=M,s.fillRect(h+b-m,p+w-m,2*m,2*m)}}for(let u=0;u<90;u++){let h=a()*e,p=a()*i,m=(.08+a()*.4)*o,_=s.createLinearGradient(0,p,0,p+m);_.addColorStop(0,`rgba(112,128,104,${.16+.2*a()})`),_.addColorStop(1,"rgba(112,128,128,0)"),s.fillStyle=_,s.fillRect(h,p,(.004+a()*.012)*o,m)}for(let u=0;u<900;u++){let h=a()*4.8*o,p=a()*2.4*o,m=(.02+a()*a()*.14)*o,_=a()<.62,y=s.createRadialGradient(h,p,0,h,p,m);y.addColorStop(0,_?`rgba(92,128,150,${.12+.3*a()})`:`rgba(206,128,112,${.1+.22*a()})`),y.addColorStop(1,_?"rgba(92,128,150,0)":"rgba(206,128,112,0)"),s.fillStyle=y,s.save(),s.translate(h,p),s.scale(1,.5+a()),s.translate(-h,-p),s.fillRect(h-m,p-m,2*m,2*m),s.restore()}for(let u=0;u<1100;u++){let h=a()*e,p=(.1+a()*a()*.8)*o,m=a()*i-p*.3,_=a()<.65?"84,128,150":"212,128,112",y=s.createLinearGradient(0,m,0,m+p);y.addColorStop(0,`rgba(${_},0)`),y.addColorStop(.15,`rgba(${_},${.12+.34*a()})`),y.addColorStop(1,`rgba(${_},0)`),s.fillStyle=y,s.fillRect(h,m,(.003+a()*a()*.026)*o,p)}let l=(u,h,p,m)=>{s.strokeStyle="rgba(100,122,140,0.26)",s.lineWidth=.026*o,s.beginPath(),s.moveTo(u*o,h*o),s.lineTo(p*o,m*o),s.stroke();let _=Math.hypot(p-u,m-h);for(let y=0;y<_;y+=.05){let b=y/_,w=(u+(p-u)*b)*o,M=(h+(m-h)*b)*o,E=(.02+a()*.07)*o,C=a()*a()*.5,I=s.createRadialGradient(w,M,0,w,M,E);if(I.addColorStop(0,`rgba(70,126,150,${C})`),I.addColorStop(1,"rgba(70,126,150,0)"),s.fillStyle=I,s.fillRect(w-E,M-E,2*E,2*E),h===m&&a()<.3){let P=(.05+a()*.3)*o,U=s.createLinearGradient(0,M,0,M+P);U.addColorStop(0,`rgba(66,126,150,${.15+.3*a()})`),U.addColorStop(1,"rgba(66,126,150,0)"),s.fillStyle=U,s.fillRect(w,M,(.003+a()*.014)*o,P)}}s.strokeStyle="rgb(58,52,168)",s.lineWidth=Math.max(1.4,.0085*o),s.beginPath(),s.moveTo(u*o,h*o),s.lineTo(p*o,m*o),s.stroke()},c=(u,h,p=.0052)=>{s.fillStyle="rgb(84,92,150)",s.beginPath(),s.arc(u*o,h*o,p*o*1.5,0,7),s.fill(),s.fillStyle="rgb(168,176,120)",s.beginPath(),s.arc(u*o,h*o,p*o,0,7),s.fill()},d=[0,.62,1.02,1.74,2.3,2.96,3.5,4.22,4.8],g=[0,.46,.98,1.36,1.92,2.4];for(let u=0;u<8;u++)for(let h=0;h<5;h++){let p=a();s.fillStyle=p<.45?`rgba(118,128,140,${.12+.34*a()})`:`rgba(186,128,116,${.08+.26*a()})`,s.fillRect(d[u]*o,g[h]*o,(d[u+1]-d[u])*o,(g[h+1]-g[h])*o)}let x=[0,.62,1.02,1.74,2.3,2.96,3.5,4.22],f=[0,.46,.98,1.36,1.92];x.forEach((u,h)=>l(u,h%3===1?.46:0,u,h%3===2?1.36:2.4)),f.forEach((u,h)=>l(h%2?.62:0,u,h%2?4.22:4.8,u));for(let u of x)for(let h=.02;h<2.4;h+=.034)c(u+.018,h),c(u-.018,h);for(let u of f)for(let h=.02;h<4.8;h+=.034)c(h,u+.018);let v=[[.12,.1,.36,.26],[.72,.56,.22,.32],[1.16,.08,.42,.3],[1.86,.52,.32,.36],[2.42,1.04,.4,.24],[3.06,.1,.3,.28],[3.58,.56,.48,.34],[.14,1.46,.36,.36],[1.14,1.46,.44,.36],[3.04,1.44,.34,.4],[4.3,1.02,.38,.26],[2.04,2,.2,.3],[4.34,2,.34,.3]];for(let[u,h,p,m]of v){s.strokeStyle="rgb(54,44,170)",s.lineWidth=Math.max(1.4,.009*o),s.beginPath(),s.roundRect(u*o,h*o,p*o,m*o,.035*o),s.stroke(),s.fillStyle=`rgba(${a()<.5?148:172},132,128,0.45)`,s.fill();for(let[_,y]of[[.1,.12],[.9,.12],[.1,.88],[.9,.88],[.5,.12],[.5,.88]])c(u+p*_,h+m*y,.008)}for(let u=0;u<420;u++){let h=a()<.5?x[a()*x.length|0]+(a()-.5)*.03:a()*4.8,p=a()<.5?f[a()*f.length|0]+(a()-.5)*.03:a()*2.4;s.fillStyle=`rgba(196,122,110,${.25+.4*a()})`,s.fillRect(h*o,p*o,(.002+a()*.008)*o,(.002+a()*.005)*o)}for(let u=0;u<260;u++){let h=a()*e,p=a()*i,m=(a()-.5)*1.2,_=(.01+a()*a()*.07)*o;s.strokeStyle=`rgba(222,134,104,${.2+.4*a()})`,s.lineWidth=Math.max(.8,(.001+a()*.0025)*o),s.beginPath(),s.moveTo(h,p),s.lineTo(h+Math.cos(m)*_,p+Math.sin(m)*_),s.stroke()}let S=new Go(r);return S.wrapS=S.wrapT=Ln,S.anisotropy=t,S}var iy=`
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
`,sy=`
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
  diffuseColor.rgb *= mix(vec3(0.80, 0.79, 0.775), vec3(1.0), smoothstep(0.7, 1.75, vRest.y));`,ry=`#include <normal_fragment_maps>
  { float h = tx.g * 0.0065; vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition);
    vec3 r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1) * faceDirection;
    vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
    float lim = 1.4 * abs(det) / max(length(g), 1e-12);
    normal = normalize(max(abs(det), 1e-12) * normal - g * min(1.0, lim)); }`,oy=`#include <opaque_fragment>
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
  }`,ay=new Set(["input","engine2","gears","mast","tailshaft","finshaft"]);function H0({texSize:n=4096}={}){ad.uSkin.value=ny(n,n<=1024?1:16);let t=new Map,e=(a,l,c,d,g=null)=>{let x=d.split("|")[1],f=!!x&&!ay.has(x),v=x==="blades",S=c==="skin"||c==="store";return a.userData.u=g?g.userData.u:{uWork:{value:0},uDis:{value:0},uHeat:{value:ey[l]||0}},a.onBeforeCompile=u=>{Object.assign(u.uniforms,ad,a.userData.u),u.vertexShader=`varying vec3 vRest; varying vec3 vRN;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vRest = position; vRN = normal;`);let h=(S?`#define SKIN
`:"")+(g?`#define LITE
`:"")+(f?`#define DISSOLVE
`:"")+(v?`#define WIPE
`:"")+iy+u.fragmentShader;h=h.replace("#include <map_fragment>",`
        #ifdef DISSOLVE
        #ifdef WIPE
        // the rotor blades draw in from the tip to the hub
        if (uDis > 0.001 && distance(vRest.xz, vec2(4.96, 0.0)) > mix(7.5, 1.0, uDis)) discard;
        #else
        if (uDis > 0.001) { float n = vn(vRest * 9.0) * 0.6 + vn(vRest * 34.0) * 0.4; if (n < uDis * 1.04) discard; }
        #endif
        #endif
        ${S?sy:g?"":"diffuseColor.rgb *= 0.9 + 0.2 * vn(vRest * 14.0);"}
        diffuseColor.rgb = mix(diffuseColor.rgb, uAccent, uWork * 0.9);`),S&&!g&&(h=h.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = clamp(roughnessFactor + (tx.b - 0.5) * 0.5, 0.46, 1.0);`),h=h.replace("#include <normal_fragment_maps>",ry)),h=h.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += uAccent * uWork * 0.42;`),u.fragmentShader=h.replace("#include <opaque_fragment>",oy)},a.customProgramCacheKey=()=>`apache-${S?"skin":"plain"}${g?"-lite":""}${f?"-cut":""}${v?"-wipe":""}`,a},i=a=>{let l=t.get(a);if(l)return l;let c=fh(a);if(c==="glass")l=new Br({color:"#3a4042",roughness:.05,metalness:0,transparent:!0,opacity:.36,envMapIntensity:1.7,side:He,depthWrite:!1});else if(c==="lens")l=new Br({color:"#0d1226",roughness:.1,metalness:.1,clearcoat:1,clearcoatRoughness:.05,iridescence:.5,iridescenceIOR:1.6,envMapIntensity:1.3});else{let[d,g,x,f]=ld[c];l=e(new Or({color:d,roughness:g,metalness:x,envMapIntensity:.75}),c,f,a),c==="screen"&&(l.emissive.set("#2f9c62"),l.emissiveIntensity=.55)}return l.name=a,t.set(a,l),l},r={},s=new Map;return{get:i,lite:a=>{let l=s.get(a);if(l)return l;let c=fh(a.name);return c==="glass"?l=new wi({color:"#59615f",transparent:!0,opacity:.3,side:He,depthWrite:!1}):c==="lens"?l=new kr({color:"#0c1228",emissive:"#04060f"}):l=e(new kr({color:a.color,emissive:a.emissive,emissiveIntensity:a.emissiveIntensity}),c,ld[c][3],a.name,a),l.name=a.name,s.set(a,l),l},all:()=>[...t.values()],set(a,l,c){let d=r[a]??=[...t.entries()].filter(([g])=>g.split("|")[1]===a).map(([,g])=>g);for(let g of d)g.userData.u&&(g.userData.u[l].value=c)}}}var G0=()=>new be({transparent:!0,depthWrite:!1,side:He,uniforms:{uA:{value:0},uF:{value:0},uCol:{value:new Nt("#3d4a52")}},vertexShader:"varying vec3 vN; varying vec3 vP; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalMatrix * normal; vP = -mv.xyz; gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform vec3 uCol; uniform float uA; uniform float uF; varying vec3 vN; varying vec3 vP; void main(){ float f = pow(clamp(1.0 - abs(dot(normalize(vN), normalize(vP))), 0.0, 1.0), 2.2); gl_FragColor = vec4(mix(uCol, vec3(0.115, 0.106, 0.092), uF), mix(0.018 + 0.34 * f, 0.6, uF) * mix(uA, 1.0, uF)); }"});var ud=Ys([[1.24,1.76,.56,.57,1.12,.34],[1.8,1.81,.6,.62,1.05,.4],[2.72,1.88,.62,.64,.99,.42],[3.77,1.94,.62,.64,.94,.42],[4.8,1.92,.62,.64,.85,.41],[6.2,1.83,.62,.64,.72,.43],[7.4,1.72,.59,.61,.66,.4],[8.2,1.65,.54,.56,.66,.29],[9.14,1.56,.46,.49,.67,.24],[11.05,1.36,.37,.4,.65,.18],[12.63,1.17,.3,.32,.6,.14],[13.82,1.12,.25,.26,.54,.11]]),sn=eo(n=>{let[t,e,i,r,s]=ud(n),o=t-r;return[[e,t],[i,t-.34*o],[i*.95,r+.4*o],[s,r],[0,r]]},n=>[.5,$t(.22,.3,ee((n-5)/4)),$t(.1,.24,ee((n-7.4)/2))]),ly=Ys([[3.6,2.94,.42],[3.74,3.02,.48],[3.95,3.06,.52],[4.2,3.06,.54],[4.9,3,.54],[5.8,2.97,.48],[6.6,2.72,.44],[7.5,2.4,.41],[8.16,2.07,.32],[8.7,1.88,.22],[9.14,1.81,.17],[11.05,1.58,.13],[12.63,1.39,.12],[13,1.38,.12]]),Be=eo(n=>{let[t,e]=ly(n),[i,r]=ud(n),s=ee((n-8)/1.2);return[[0,t],[e,t-.01],[$t(r,$t(e,r,.25),s),$t(i+.02,i+.05,s)],[r,i]]},n=>[$t(.12,.05,ee((n-7)/2)),.12]),cy=Ys([[.5,1.99,.36,1.29],[.62,2.04,.46,1.25],[.8,2.075,.52,1.21],[1.26,2.13,.565,1.12]]),Zs=eo(n=>{let[t,e,i]=cy(n);return[[0,t],[e*.72,t-.04],[e,t-.34],[e,1.5],[e*.6,i],[0,i]]},[.2,.2,.2,.16]),hy=Ys([[.72,.56,1.47,1.14],[.78,.66,1.5,1.06],[.9,.78,1.52,1.01],[1.1,.9,1.53,.99],[1.4,.98,1.53,.99],[2.7,1.03,1.62,.95],[4,1.035,1.7,.83],[4.6,1.02,1.72,.805],[5.3,.84,1.66,.87],[5.95,.6,1.56,1.05]]),Dn=eo(n=>{let[t,e,i]=hy(n),r=Math.min(ud(Math.max(1.24,n))[2],.6)*(n<1.24?.86:1),s=ee((n-.72)/.25),o=Math.max(i,sn(Math.max(n,1.3),.8).y-.004);return[[r-.06,e+.11*s],[t-.03*s,e],[t,e-.05*s],[t-.03*s,i+.035*s],[$t(r-.06,r*.55,s),$t(i,o,s)]]},[.02,.02,.05]),Qi=(n,t)=>.578+.014*(n-1.24)-.17*(t-1.8),uy=Ys([[5.3,1.04,.315,2.41,.31],[5.34,1.04,.335,2.4,.345],[5.45,1.035,.347,2.385,.372],[5.75,1.03,.352,2.37,.393],[6.9,1.03,.36,2.35,.41],[7.2,1.03,.363,2.33,.445],[7.68,1.02,.355,2.325,.437]]),Rs=eo(n=>{let[t,e,i,r]=uy(n),s=[],o=26,a=$t(1,.5,ee((n-5.32)/.25)),l=$t($t(1,.86,ee((n-5.32)/.25)),.5,ee((n-6.75)/.3));for(let c=0;c<=o;c++){let d=Math.PI-c/o*Math.PI*2,g=Math.cos(d),x=Math.sin(d);s.push([t+e*Math.sign(g)*Math.abs(g)**(x>0?a:l),i+r*Math.sign(x)*Math.abs(x)**(x>0?a:l)])}return s},0),q0=n=>{let t=(n-.6)/1.86;return{le:$t(4.68,4.76,t),te:$t(5.82,5.64,t),y:$t(1.725,1.715,t),t:$t(.172,.138,t)}},dd=n=>{let t=ee(n);return Math.pow(ee(Math.sin(Math.PI*Math.pow(t,.62))),.62)*$t(1,.62,t)},io=(n,t)=>{let e=q0(n);return A($t(e.le,e.te,t),e.y+e.t*dd(t),n)},mh=(n,t)=>{let e=q0(n);return A($t(e.le,e.te,t),e.y-e.t*dd(t)*1.12,n)},dy=Ys([[1.08,12.72,13.86],[1.4,12.82,14.03],[2.53,13.5,14.72],[3.4,14.02,15.04],[3.56,14.15,15],[3.64,14.27,14.9]]),jn=(n,t)=>{let[e,i]=dy(n),r=$t(.145,.085,ee((n-1.08)/2.4))*ee((3.665-n)/.06)**.4,s=Math.sqrt(ee(1-(1-ee(t/.12))**2));return A($t(e,i,t),n,r*s*$t(1,.62,ee((t-.3)/.7)))},fy=Math.PI/180,hd=(n,t,e,i)=>new Jt().makeTranslation(t,e,0).multiply(new Jt().makeRotationZ(i*Math.min(1,Math.max(0,n.height/.5)))).multiply(new Jt().makeTranslation(-t,-e,0)),no=(n,t)=>Array.from({length:n},(e,i)=>t(i));function $0(n){let e=(u,h,p,m)=>n(u,{panel:!0,...h},_=>{_.side=p,m(_)}),i=(u,h,p,m)=>{e(`${u}P`,{...p,cut:h,ex:p.ex},1,_=>m(_,`skin|${h}`,`bay|${h}`,`skin|${h}`,1)),e(`${u}S`,{...p,ex:[p.ex[0],p.ex[1],-p.ex[2]]},-1,_=>m(_,"skin","bay","skin",-1))},r=(u,h,p,m,_=.005)=>{for(let[y,b,w,M]of m){let E=(U,N)=>{let B=p(U,N),q=p(U+.004,N).sub(p(U-.004,N)).cross(p(U,Math.min(1,N+.004)).sub(p(U,Math.max(0,N-.004)))).normalize();return B.addScaledVector(q,-_)},C=Math.max(2,Math.round((b-y)/.12)),I=h.replace(/^skin2?/,U=>U==="skin"?"skin2":"skin");u.shell(u.alt?I:h,h,E,y,b,C,w,M,4,_,!0,h),u.alt=!u.alt;let P=[[.06,.1],[.94,.1],[.06,.9],[.94,.9],[.5,.1],[.5,.9],[.06,.5],[.94,.5]];for(let[U,N]of P){let B=E($t(y,b,U),$t(w,M,N));if(p(y,w).distanceTo(p(y,M))<.1&&N===.5)continue;let Y=p($t(y,b,U),$t(w,M,N)),W=B.clone().sub(Y).normalize();u.cyl(h.replace(/^skin2?/,"antenna"),B,B.clone().addScaledVector(W,.003),.0085,.007,8)}}},s={tub:[[1.4,1.75,.05,.16],[2.2,2.5,.04,.14]],mid:[[4.2,4.5,.06,.2],[4.7,5.2,.1,.34]],aft:[[5.7,6.3,.1,.36],[6.5,6.95,.1,.4],[7.1,7.55,.08,.34],[7.7,7.95,.3,.48],[5.8,6.1,.42,.56]],boomA:[[8.3,8.75,.12,.36],[9.1,9.5,.2,.42],[9.8,10.1,.3,.5],[10.3,10.7,.08,.26]],boomB:[[11.1,11.5,.14,.4],[11.8,12.1,.24,.46],[12.4,12.9,.1,.34],[13.2,13.5,.2,.5]],houseA:[[3.72,4.05,.42,.56],[4.15,4.45,.44,.62],[4.6,4.95,.42,.66],[5.02,5.3,.46,.6],[4.2,4.6,.7,.84]],houseB:[[5.7,6.2,.1,.24],[6.4,6.9,.12,.26],[7.2,7.7,.14,.4]],cheek:[[.98,1.3,.36,.62],[1.5,1.95,.3,.72],[2.02,2.3,.3,.5],[2.45,3,.3,.74],[3.1,3.5,.3,.52],[3.56,3.92,.34,.76],[1.5,2.2,.06,.2],[2.5,3.4,.06,.2]],cheekAft:[[4.12,4.5,.32,.5],[4.12,4.5,.54,.72],[4.7,5.3,.32,.68]],cowl:[[5.75,6.15,.2,.28],[6.3,6.85,.36,.56],[5.75,6.2,.38,.58]]};i("nose","nose",{ex:[-.75,.15,.75]},(u,h,p,m)=>{u.shell(h,p,Zs,.5,1.26,10,0,.62,16,.022,!0,h);for(let _ of[.54,1.2])for(let y of[!0,!1])u.shell(h,h,(b,w)=>Zs(_,w*.62).lerp(A(_,1.64,0),b),0,1,1,0,1,16,0,y)}),n("noseBelly",{ex:[-.4,-.55,0]},u=>{for(let h of[1,-1]){u.side=h;let p=h>0?"|nose":"";u.shell(`skin${p}`,`bay${p}`,Zs,.5,1.26,8,.62,1,10,.022,!0,`skin2${p}`);for(let m of[.54,1.2])for(let _ of[!0,!1])u.shell(`skin${p}`,`skin${p}`,(y,b)=>Zs(m,.62+b*.38).lerp(A(m,1.64,0),y),0,1,1,0,1,10,0,_)}u.side=1,u.rbox("skin2",.08,.4,.2,.01,1,1.72,0),u.rbox("skin2",.5,.04,.8,.015,1.1,1.06,0),u.rbox("skin2",.03,.22,1.16,.012,.9,1.15,0,0,0,.12),u.rbox("skin2",.4,.03,.22,.01,1.1,1.07,.5),u.rbox("skin2",.4,.03,.22,.01,1.1,1.07,-.5);for(let h of[1,-1]){u.side=h;let p=new Zi(new Ai([[.15,1.875],[.29,1.95],[.43,1.955],[.45,1.68],[.385,1.75],[.17,1.85]].map(([m,_])=>new ut(m,_))),{depth:.2,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelOffset:-.012,bevelSegments:2});p.rotateY(-Math.PI/2),p.translate(.6,0,0),u.add(p,"skin2");for(let[m,_]of[[.3,1.91],[.41,1.91],[.42,1.74]])u.cyl("antenna",A(.39,_,m),A(.38,_,m),.01,.01,8)}u.side=1,u.shell("antenna","antenna",(h,p)=>Zs(.515,p).lerp(A(.515,1.64,0),h),0,1,1,0,1,30,0,!0),u.side=-1,u.shell("antenna","antenna",(h,p)=>Zs(.515,p).lerp(A(.515,1.64,0),h),0,1,1,0,1,30,0,!0),u.side=1,u.rbox("antenna",.16,.2,.3,.02,.56,1.42,0)});let o=[["tub","cheek",1.24,3.3,14,.8],["mid","mid",3.3,5.5,12,.85],["aft","boom",5.5,8.1,12,.8],["boomA","boom",8.1,10.9,12,.75],["boomB","boom",10.9,13.82,12,.75]];for(let[u,h,p,m,_,y]of o)i(`hull_${u}`,h,{ex:[p<5?-.1:(p-5)*.09,0,y]},(b,w,M,E)=>{b.shell(w,M,sn,p,m,_,0,.66,16,.022,!0,E),r(b,w,sn,s[u])}),n(`belly_${u}`,{ex:[p<5?0:(p-5)*.09,-.62,0]},b=>{for(let w of[1,-1]){b.side=w;let M=w>0&&p>=5.5?"|boom":"";b.shell(`skin2${M}`,`bay${M}`,sn,p,m,_,.66,1,8,.022,!0,`rim${M}`)}if(b.side=1,u==="boomA"&&py(b),u==="boomB"){for(let w of[11.2,12.1])b.rbox("antenna",.12,.1,.02,.008,w,.56,0);b.cyl("antenna",A(10.95,.62,.08),A(11.1,.5,.08),.07,.09,12)}if(u==="aft"&&b.cyl("antenna",A(7.2,.68,0),A(7.25,.44,0),.045,.03,8),u==="tub")for(let w of[1.6,2])b.cyl("antenna",A(w,1.06,.25),A(w-.02,.93,.25),.03,.02,8)});i("houseA","mid",{ex:[0,.25,.95]},(u,h,p,m)=>{u.shell(h,p,Be,3.6,5.5,14,.36,1,14,.022,!0,m),u.shell(h,p,Be,3.6,4.6,8,0,.36,8,.022,!0,m),u.shell(h,p,Be,4.6,5.32,6,.22,.36,4,.022,!0,m);for(let _ of[!0,!1])u.shell(h,h,(y,b)=>Be(3.62,b*.36).lerp(A(3.62,2.55,0),y),0,1,1,0,1,10,0,_);r(u,h,Be,s.houseA)}),i("houseB","mid",{ex:[.3,.45,.75]},(u,h,p,m)=>{h.includes("|")?u.shell(h,p,Be,5.5,8.1,16,0,1,20,.022,!0,m):(u.shell(h,p,Be,5.5,8.1,16,.3,1,14,.022,!0,m),u.shell("skin|mid","bay|mid",Be,5.5,8.1,16,0,.3,6,.022,!0,"skin|mid")),u.shell(h,p,Be,5.32,5.5,2,0,.36,8,.022,!0,m),r(u,h,Be,s.houseB)}),i("spineA","boom",{ex:[.45,.75,.3]},(u,h,p,m)=>{h.includes("|")?u.shell(h,p,Be,8.1,10.9,14,0,1,12,.022,!0,m):(u.shell(h,p,Be,8.1,10.9,14,.5,1,6,.022,!0,m),u.shell("skin|boom","bay|boom",Be,8.1,10.9,14,0,.5,6,.022,!0,"skin|boom"))}),i("spineB","boom",{ex:[.7,.75,.3]},(u,h,p,m)=>{h.includes("|")?u.shell(h,p,Be,10.9,12.96,10,0,1,12,.022,!0,m):(u.shell(h,p,Be,10.9,12.96,10,.5,1,6,.022,!0,m),u.shell("skin|boom","bay|boom",Be,10.9,12.96,10,0,.5,6,.022,!0,"skin|boom"))}),n("houseBoot",{panel:!0,cut:"mid",ex:[0,.25,.95]},u=>u.lathe("skin2|mid",[[-.03,.19],[-.03,.58],[0,.58],[.04,.52],[.1,.3],[.15,.205]],A(4.96,3,0),A(0,1,0),40)),n("roofFit",{ex:[.1,.95,0]},u=>{u.rbox("skin2",.46,.2,.42,.08,3.9,3.085,0);for(let h of[1,-1]){let p=h>0?"|mid":"";u.rbox(`skin2${p}`,.3,.17,.3,.035,4.06,3.045,h*.375),u.rbox(`dark${p}`,.02,.11,.21,.02,3.906,3.05,h*.375)}u.cyl("antenna",A(4.3,3.1,.3),A(4.33,3.38,.3),.022,.012,8),u.cyl("antenna",A(4.1,3.1,-.3),A(4.13,3.33,-.3),.022,.012,8);for(let h of[1,-1])u.rbox("skin2",.22,.15,.22,.02,5.3,3.02,h*.585),u.rbox("dark",.012,.09,.1,.01,5.186,3.02,h*.6);u.lathe("antenna",[[0,.13],[.05,.14],[.09,.12],[.12,.06],[.125,0]],A(5.95,2.95,0),A(0,1,0),24),u.cyl("antenna",A(9.6,1.74,0),A(9.64,2,0),.016,.01,6)}),n("canopyRail",{},u=>{for(let h of[1,-1])u.side=h,u.tube("skin2",Array.from({length:22},(p,m)=>{let _=sn(1.3+m*.1,0);return[_.x,_.y+.004,_.z]}),.034,10)}),n("framesFwd",{ex:[0,-.12,0]},u=>{for(let h of[1,-1]){u.side=h;for(let p of[1.3,1.75,2.2,2.7,3.2,3.64])u.frame("rib",sn,p,.24,.98,18,.075,.01,.022+.006);for(let p of[.66,.95,1.22])u.frame("rib",Zs,p,.08,.96,18,.05,.01,.022+.02);for(let p of[.26,.42,.6,.8])u.stringer("rib",sn,p,1.28,3.6,8,.018,.022+.016)}}),n("framesMid",{inside:!0,under:["mid","boom"],ex:[0,0,0]},u=>{for(let h of[1,-1]){u.side=h;for(let p of[4.15,4.62,5.3,5.85,6.4,6.95,7.5,8.05])u.frame("rib",sn,p,0,.98,20,.08,.012,.022+.006);for(let p of[3.95,4.5,5.42,5.95,6.5,7.05,7.6])u.frame("rib",Be,p,p>4.5&&p<5.4?.3:.02,.98,18,.06,.012,.022+.006);for(let p of[.02,.2,.4,.58,.78])u.stringer("rib",sn,p,3.7,8.1,12,.02,.022+.016);for(let p of[.45,.72,.97])u.stringer("rib",Be,p,3.97,8.1,14,.02,.022+.016)}u.side=1,u.box("bay",3.9,.02,1.16,5.75,1.86,0);for(let h of[.36,-.36])u.rbox("rib",4.3,.12,.05,.01,5.7,1.92,h)}),n("framesBoom",{inside:!0,under:["boom"],ex:[.55,0,0]},u=>{let h=no(13,p=>8.45+p*.44);for(let p of[1,-1]){u.side=p;for(let m of h)u.frame("rib",sn,m,0,.98,18,.05,.01,.022+.004);for(let m of h.filter((_,y)=>y%2===0))u.frame("rib",Be,Math.min(m,12.8),.04,.96,8,.03,.01,.022+.004,!1);for(let m of[.02,.14,.27,.4,.54,.68,.84])u.stringer("rib",sn,m,8.1,13.78,14,.016,.022+.01)}u.side=1,u.n("boom frames",13)});let a=[[1.31,1.84],[1.75,1.86],[2.66,2.2],[2.63,2.765],[1.74,2.4],[1.31,2.08]],l=[[2.79,2.08],[3.36,2.15],[3.78,2.74],[3.74,2.805],[2.76,2.805]],c=[[1.24,1.75],[2.2,1.84],[3.62,1.93],[3.96,1.93],[3.98,2.872],[2.7,2.865],[1.7,2.47],[1.23,2.12]],d=(u,h)=>{let p=u.reduce((m,_)=>[m[0]+_[0]/u.length,m[1]+_[1]/u.length],[0,0]);return u.map(([m,_])=>[m+(p[0]-m)*h,_+(p[1]-_)*h])},g=(u,h,p,m,_=h)=>{u.plate(_,c,[a,l],.022,Qi);for(let y of[a,l])u.plate(h,d(y,-.06),[y],.02,(b,w)=>Qi(b,w)+.014),u.plate(m,d(y,-.02),[],.006,(b,w)=>Qi(b,w)-.008),y.forEach(([b,w],M)=>{let[E,C]=y[(M+1)%y.length],I=Math.max(2,Math.round(Math.hypot(E-b,C-w)/.09)),P=d(y,-.035);for(let U=0;U<I;U++){let N=(U+.5)/I,B=$t(P[M][0],P[(M+1)%y.length][0],N),q=$t(P[M][1],P[(M+1)%y.length][1],N);u.cyl(p,A(B,q,Qi(B,q)+.012),A(B,q,Qi(B,q)+.018),.007,.006,6)}})};n("canopyP",{cut:"canopy",panel:!0,ex:[-.25,.55,1],open:{cockpit:[-.05,.72,.75]},tilt:{sys:"cockpit",at:[2.6,2.86,.4],axis:[1,0,0],deg:-38}},u=>{g(u,"skin","antenna","glass","skin|sill");for(let[h,p]of[[4.05,2.45],[4.05,2.1]])u.tube("antenna",[[h,p,.58],[h+.02,p,.66],[h+.16,p,.66],[h+.18,p,.58]],.012,12)}),n("canopyS",{ex:[-.25,.55,-1]},u=>{u.side=-1,g(u,"skin","antenna","glass")}),n("canopyTop",{ex:[-.35,1.05,0],open:{cockpit:[-.3,.55,0]}},u=>{let h=(_,y)=>Qi(_,y)-.02,p=[[1.25,2.12],[1.71,2.475],[2.7,2.85],[3.62,2.86]],m=(_,y,b)=>{let w=[y[0]-_[0],y[1]-_[1]],M=Math.hypot(...w),E=[w[0]/M,w[1]/M],C=(P,U,N)=>A(_[0]+E[0]*P-E[1]*N,_[1]+E[1]*P+E[0]*N,U*(h(_[0]+E[0]*P,_[1]+E[1]*P)-.05)),I=(P,U)=>C(P,U*2-1,0);u.shell("glass","glass",I,b,M-b,1,.01,.99,1,0,!0);for(let P of[1,-1])u.cyl("skin",C(-.01,P,.005),C(M+.01,P,.005),.034,.034,8);for(let P of[b,M-b])u.cyl("skin",C(P,1.06,0),C(P,-1.06,0),.028,.028,8);for(let P of[1,-1])for(let U=1;U<M/.09;U++)u.cyl("antenna",C(U*.09,P,.036),C(U*.09,P,.043),.007,.006,6)};m(p[0],p[1],.02),m(p[1],p[2],.02),m(p[2],p[3],.03),u.cyl("antenna",A(1.2,2.16,.1),A(1.46,2.36,.2),.01,.008,6),u.box("antenna",.012,.012,.42,1.4,2.31,.16,0,.1),u.plate("antenna",[[2.62,2.89],[2.95,2.9],[2.86,3.02]],[],.014,()=>.007)}),i("cheek","cheek",{ex:[-.2,-.05,1.45],open:{airframe:[0,0,0]}},(u,h,p,m)=>{u.shell(h,h.includes("|")?p:"skin2",Dn,.722,2.35,22,0,1,40,.022,!0,m),u.shell(h,p,Dn,2.35,4,14,0,1,40,.022,!0,m),r(u,h,Dn,s.cheek);for(let _ of[!0,!1])u.shell(h,h,(y,b)=>Dn(.724,b).lerp(A(.724,1.06,.1),y),0,1,1,0,1,24,0,_);for(let _ of[1.4,1.7,2,2.3,2.6,2.9,3.2,3.5,3.8]){let y=Dn(_,.27);u.cyl(h.replace("skin","antenna"),y,y.clone().add(A(0,0,.008)),.016,.014,10)}}),n("cheekAftP",{panel:!0,cut:"cheek",ex:[.35,-.1,1.2]},u=>{u.shell("skin|cheek","bay|cheek",Dn,4,5.95,18,0,1,40,.022,!0,"skin|cheek"),r(u,"skin|cheek",Dn,s.cheekAft);for(let[h,p]of[[1.52,.1],[1.2,.14]])u.rbox("antenna|cheek",p,.1,.02,.004,4.32,h,1.016)}),n("cheekAftS",{ex:[.35,-.1,-1.2]},u=>{u.side=-1,u.shell("skin","bay",Dn,4,5.95,18,0,1,40,.022,!0,"skin"),r(u,"skin",Dn,s.cheekAft)});for(let u of[1,-1])n(`rack${u>0?"P":"S"}`,{inside:!0,ex:[-.15,-.05,.98*u],open:{airframe:[0,0,.22*u]}},h=>{h.side=u;for(let y of[1.05,1.4,1.9,2.36,2.85,3.35,3.95,4.5,5.1,5.6])h.frame("rib",Dn,y,.05,.95,30,.045,.01,.022+.012);for(let y of[.12,.3,.5,.72,.9])h.stringer("rib",Dn,y,1.06,5.6,18,.016,.022+.016);h.box("bay",.5,.012,.22,1.45,1.09,.73),h.box("bay",2.35,.012,.31,2.88,1.09,.775),h.box("bay",.9,.012,.28,4.48,1,.76),h.box("bay",.9,.01,.26,4.5,1.32,.74);for(let[y,b,w,M,E]of[[4.32,1.23,.5,.26,"box"],[4.8,1.22,.44,.24,"dark"],[4.3,1.5,.44,.24,"dark"],[4.8,1.5,.46,.25,"box"]]){h.rbox(E,w,M,.26,.012,y,b,.71);for(let C of[-.3,-.1,.1])h.cyl("brass",A(y+C*w,b-M*.2,.84),A(y+C*w,b-M*.2,.86),.016,.014,10);for(let C=0;C<4;C++)h.box("line",w*.4,.006,.006,y+w*.2,b+M*(.05+C*.09),.842);for(let C of[-.44,.44])h.cyl("steel",A(y+C*w,b+M*.5,.81),A(y+C*w,b+M*.5+.02,.81),.012,.012,6)}h.tube("wire",[[3.9,1.34,.95],[4.3,1.31,.93],[4.9,1.31,.9],[5.5,1.36,.72]],.013,20),h.tube("hose",[[3.9,1.05,.9],[4.6,1.04,.92],[5.3,1.1,.78],[5.6,1.3,.6]],.016,20),h.box("bay",2.4,.01,.3,2.8,1.3,.78);let p=[[1.16,1.23,.3,.2,.16,"dark"],[1.64,1.24,.36,.22,.26,"box"],[2.12,1.24,.34,.22,.28,"dark"],[2.6,1.23,.36,.2,.28,"box"],[3.1,1.24,.4,.22,.28,"box"],[3.64,1.24,.44,.22,.28,"dark"],[1.9,1.47,.3,.18,.26,"box"],[2.36,1.48,.4,.19,.26,"dark"],[2.94,1.48,.5,.2,.26,"box"],[3.6,1.5,.46,.22,.26,"box"]],m=y=>y<1.25?$t(.76,.85,ee((y-1)/.25)):y<2?$t(.85,.925,(y-1.25)/.75):.935;p.forEach(([y,b,w,M,E,C],I)=>{let P=Math.min(.8,m(y-w/2)-.02-E/2);h.rbox(C,w,M,E,.012,y,b,P);let U=P+E/2;for(let N of[-.3,0,.3])h.cyl(I%2?"steel":"brass",A(y+N*w,b-M*.22,U),A(y+N*w,b-M*.22,U+.022),.016,.014,10);for(let N of[-.42,.42])h.torus("line",.022,.004,A(y+N*w,b+M*.18,U+.008),A(0,0,1),10,5);if(I%2)for(let N=0;N<5;N++)h.box("line",w*.5,.006,.006,y,b+M*(.1+N*.07),U+.002)}),h.n("avionics boxes",10);let _=[[1.64,2.12],[2.12,2.6],[2.6,3.1],[3.1,3.64]];for(let[y,b]of _)h.tube("wire",[[y,1.11,m(y)],[(y+b)/2,1.055,m((y+b)/2)+.005],[b,1.11,m(b)]],.011,12);for(let[y,b]of[[1.9,2.36],[2.36,2.94],[2.94,3.6]])h.tube("wire",[[y,1.39,m(y)+.01],[(y+b)/2,1.335,m((y+b)/2)+.015],[b,1.39,m(b)+.01]],.01,12);h.tube("wire",[[1.25,1.28,.83],[2,1.315,.93],[3,1.32,.95],[3.9,1.34,.94]],.013,30),h.n("looms",8),h.tube("line",[[.95,1.2,.6],[1.3,1.17,.64],[2.4,1.15,.62],[3.8,1.14,.62]],.04,30,10),h.n("ducts"),h.cyl("antenna",A(.98,1.2,.76),A(.9,1.2,.81),.035,.03,12)});n("lamps",{ex:[-.7,0,0]},u=>{for(let h of[1,-1])u.side=h,u.cyl("skin2",A(1.22,1.74,.54),A(.98,1.72,.6),.09,.075,14),u.cyl("lens",A(.98,1.72,.6),A(.965,1.72,.603),.05,.05,14)});for(let u of[1,-1])n("",{ex:[.2,.2,.4*u]},h=>{h.side=u;let p=(y,b,w,M=0)=>{let E=y(b,w);return A(E.x,E.y,E.z+M)};for(let y of[6.35,7]){let b=p(sn,y,.5);h.tube("antenna",[[y,b.y,b.z-.01],[y+.02,b.y,b.z+.05],[y+.2,b.y,b.z+.05],[y+.22,b.y,b.z-.01]],.012,12)}let m=p(sn,12.1,.5);h.rbox("skin2",.26,.2,.14,.02,m.x,m.y,m.z+.02,0,0,-.06),h.box("dark",.2,.14,.01,m.x,m.y,m.z+.092,0,0,-.06);for(let[y,b]of[[8.6,.4],[10.2,.42],[13,.4]]){let w=p(sn,y,b);h.cyl("antenna",w,A(w.x,w.y,w.z+.018),.026,.02,12)}for(let[y,b]of[[4.2,.4],[4.2,.66],[5,.72]]){let w=p(Be,y,b);h.tube("antenna",[[y,w.y,w.z-.01],[y+.02,w.y,w.z+.06],[y+.19,w.y,w.z+.06],[y+.21,w.y,w.z-.01]],.013,12)}let _=p(Be,4.75,.45);h.cyl("antenna",_,A(_.x-.02,_.y,_.z+.1),.012,.01,8),h.cyl("lens",A(_.x-.01,_.y-.14,_.z),A(_.x-.01,_.y-.14,_.z+.02),.035,.03,14)});for(let u of[1,-1])n(`fittings${u>0?"P":"S"}`,{ex:[.2,.1,1.1*u]},h=>{h.side=u;let p=(_,y,b)=>_(y,b),m=p(Dn,1.14,.46);h.cyl("antenna",A(m.x,m.y,m.z-.004),A(m.x,m.y,m.z+.016),.05,.046,20),h.cyl("dark",A(m.x,m.y,m.z+.014),A(m.x,m.y,m.z+.026),.03,.026,16),h.bolts("antenna",A(m.x,m.y,m.z+.014),A(0,0,1),.04,6,.005,.005);for(let[_,y,b,w]of[[1.86,.52,.16,.06],[2.78,.2,.2,.05],[3.6,.6,.1,.1],[3.3,.24,.12,.04]]){let M=p(Dn,_,y);h.rbox("antenna",b,w,.012,.005,M.x,M.y,M.z+.003);for(let E=0;E<3;E++)h.box("dark",b*.84,w*.16,.004,M.x,M.y+(E-1)*w*.27,M.z+.011)}for(let[_,y]of[[1.45,.42],[2.1,.5],[2.6,.5],[3.1,.5],[3.75,.48]]){let b=p(Dn,_,y);h.rbox("antenna",.07,.016,.014,.004,b.x,b.y,b.z+.004),h.cyl("steel",A(b.x+.045,b.y,b.z),A(b.x+.045,b.y,b.z+.01),.007,.007,8)}for(let[_,y]of[[6.1,.36],[7.25,.4],[8.9,.34],[9.9,.36],[11,.4],[12.6,.36]]){let b=p(sn,_,y);h.cyl("antenna",A(b.x,b.y,b.z-.004),A(b.x,b.y,b.z+.006),.036,.034,18),h.cyl("dark",A(b.x,b.y,b.z+.005),A(b.x,b.y,b.z+.009),.02,.02,14)}for(let[_,y]of[[6.5,.28],[7.6,.28],[9.3,.24],[10.5,.26],[11.7,.24]]){let b=p(sn,_,y);h.rbox("antenna",.1,.02,.016,.005,b.x,b.y,b.z+.004)}for(let[_,y]of[[3.9,.5],[4.5,.52],[5.15,.5]]){let b=p(Be,_,y);h.cyl("antenna",A(b.x,b.y,b.z-.004),A(b.x,b.y,b.z+.008),.024,.02,12)}});for(let u of[-1])n("",{ex:[-.3,-.4,.3*u]},h=>{h.side=u;let p=.11,m=A(1.5,.95,.617);h.lathe("antenna",[[0,.03],[.01,p*.8],[.06,p],[.14,p],[.22,p*.7],[.24,0]],m,A(1,0,0),26),h.cyl("line",A(m.x-.004,m.y,m.z),A(m.x+.02,m.y,m.z),p*.8,p*.8,26),h.rbox("strut",.12,.1,.06,.01,m.x+.12,1.02,.617)});for(let u of[1,-1]){let h=u>0?"|wing":"",p=u>0?"P":"S";n(`wingTop${p}`,{panel:u>0,cut:u>0?"wing":void 0,ex:[.1,.3,1.5*u]},m=>{m.side=u,m.shell(`skin${h}`,`bay${h}`,io,.6,2.46,10,0,1,20,.012,!1,`rim${h}`)}),n(`wing${p}`,{ex:[.1,0,1.5*u]},m=>{m.side=u,m.shell("skin2","bay",mh,.6,2.46,10,0,1,20,.012,!0,"rim"),m.add(my(),"skin"),m.rbox("skin2",.62,.17,.22,.025,5.14,1.725,2.575),m.cyl("lens",A(4.84,1.725,2.57),A(4.81,1.725,2.57),.04,.03,12);for(let[_,y]of[[1.61,1.35],[2.37,1.42]]){m.rbox("skin2",.6,1.65-y,.165,.05,5.12,(1.65+y)/2,_),m.rbox("antenna",.74,.05,.08,.02,5.12,y+.005,_);for(let b of[4.9,5.34])m.cyl("steel",A(b,y,_-.05),A(b,y,_+.05),.014,.014,8)}}),n(`wingRibs${p}`,{under:u>0?["wing"]:["none"],ex:[.1,0,1.5*u]},m=>{m.side=u;for(let _ of[.7,1,1.3,1.6,1.9,2.2,2.4])S(m,_);for(let _ of[.2,.45,.7]){let y=io(.62,_),b=io(2.44,_);m.add(X0(y,b,.1),"rib")}m.n("wing ribs",7),m.tube("wire",[[5,1.73,.62],[5.02,1.72,1.4],[5,1.7,2.4]],.012,16)}),n(`store${p}`,{ex:[.1,-.55,1.5*u],store:!0},m=>{m.side=u,m.lathe("store",[[0,0],[0,.15],[.02,.185],[.06,.2],[1.36,.2],[1.56,.15],[1.62,.1],[1.62,0]],A(4.5,1.17,2.37),A(1,0,0),28);for(let _ of[4.72,5.2,5.66])m.torus("store",.2,.006,A(_,1.17,2.37),A(1,0,0),28,6);m.rbox("antenna",.5,.05,.06,.01,5.12,1.38,2.37)})}for(let u of[1,-1]){let h=u>0?"|engine":"",p=u>0?"P":"S";n(`cowl${p}`,{panel:u>0,cut:u>0?"engine":void 0,ex:[.1,.75,1.9*u]},m=>{m.side=u,m.shell(`skin${h}`,`bay${h}`,Rs,5.5,6.98,15,.12,.7,32,.016,!0,`rim${h}`),r(m,`skin${h}`,Rs,s.cowl)}),n(`nac${p}`,{ex:[.1,.05,1.05*u]},m=>{m.side=u,m.shell("skin","bay",Rs,5.3,5.5,7,0,1,44,.016,!0,"rim"),m.shell("skin","bay",Rs,5.5,6.98,8,.7,1,14,.016,!0,"rim"),m.shell("skin","bay",Rs,5.5,6.98,8,0,.12,6,.016,!0,"rim"),m.torus("skin",.29,.045,A(5.31,2.41,1.04),A(1,0,0),36,10),m.rbox(`skin2${h}`,1.5,.36,.3,.05,6.15,2.06,.67),m.rbox(`skin2${h}`,1.5,.4,.2,.04,6.2,2.4,.64),m.rbox(`skin2${h}`,1.6,.17,.44,.04,6.3,2.67,.66,0),m.rbox("rib",1.36,.6,.02,.008,6.2,2.36,.6);for(let y of[5.62,5.9,6.2,6.5,6.8])m.box("line",.016,.58,.02,y,2.36,.618);for(let y of[2.16,2.36,2.56])m.box("line",1.34,.012,.016,6.2,y,.616);for(let y of[2.12,2.62])m.rbox("rib",1.4,.05,.2,.012,6.2,y,.67);let _=(y,b,w)=>{let M=Rs(y,b);return A(M.x,$t(2.39,M.y,w),$t(1.035,M.z,w))};for(let[y,b,w]of[[.03,"steel",.013],[.07,"hose",.011],[.95,"wire",.008],[.925,"wire",.008],[.89,"hose",.012]]){m.tube(b,no(10,M=>_(5.58+M*.145,y+.006*Math.sin(M*1.3),.9)),w,44);for(let M of[5.66,6.02,6.55,6.8]){let E=_(M,y,.9);m.rbox("steel",.022,.034,.034,.006,E.x,E.y,E.z)}}for(let y=0;y<24;y++)for(let b of[.1,.86,.99]){let w=_(5.57+y*.06,b,.935),M=_(5.57+y*.06,b,.915);m.cyl("steel",w,M,.006,.005,5)}m.n("shroud lines",4),m.lathe("dark",[[5.4,.02],[5.36,.3]].reverse(),A(0,2.41,1.04),A(1,0,0),30),m.lathe("dark",[[5.4,.02],[5.36,.3]],A(0,2.41,1.04),A(1,0,0),30);for(let y of[5.75,6.3,6.85])m.torus("rib",.318,.012,A(y,2.39,1.035),A(1,0,0),36,6)}),n(`exh${p}`,{ex:[.95,.15,1.15*u],open:{engines:u>0?[.85,0,.15]:[0,0,0]}},m=>{m.side=u;let _=[[6.98,7.5,.1,.6,!0],[6.98,7.5,.6,1,!1],[6.98,7.5,0,.1,!1],[7.5,7.68,0,1,!1]];for(let[y,b,w,M,E]of _){let C=E?h:"";m.shell(`skin${C}`,`dark${C}`,Rs,y,b,6,w,M,44*(M-w)|0,.03,!0,`dark${C}`)}for(let y of[!0,!1])m.shell("dark","dark",(b,w)=>Rs(6.99,w).lerp(A(6.99,2.35,1.03),b),0,1,1,0,1,44,0,y);for(let[y,b]of[[2.56,1.16],[2.36,1.2],[2.15,1.16]])m.tube("hot",[[6.86,2.4+(y-2.36)*.4,1.04],[7.05,y-.01,1.05],[7.25,y,b-.04],[7.48,y,b]],.093,18,16),m.torus("steel",.097,.008,A(7.08,y-.008,1.06),A(1,0,.1),24,6),m.torus("steel",.097,.008,A(7.4,y,b-.008),A(1,0,.1),24,6);for(let[y,b]of[[2.43,.44],[2.265,.5],[2.1,.4]])m.rbox("hot",.5,.14,b,.03,7.36,y,1.02,0,.1,0),m.rbox("dark",.05,.09,b-.08,.01,7.6,y,1.04,0,.1,0);for(let y=0;y<6;y++)m.box(`dark${h}`,.05,.02,.4,7.12+y*.075,2.752-y*.002,1.03,0,0,.5);m.rbox("skin2",.24,.16,.13,.03,7.2,2.377,1.425),m.rbox("lens",.1,.1,.02,.01,7.16,2.377,1.493),m.tube("antenna",[[7.3,2.68,1.24],[7.31,2.76,1.3],[7.33,2.765,1.42],[7.4,2.765,1.72]],.016,14),m.cyl("antenna",A(7.36,2.765,1.6),A(7.42,2.765,1.83),.034,.03,12),m.cyl("antenna",A(7.42,2.765,1.83),A(7.46,2.765,2),.013,.013,8),m.torus("antenna",.045,.009,A(7.46,2.765,1.98),A(.2,0,1),14,6),u<0&&(m.cyl("antenna",A(6.5,2.74,.93),A(6.5,2.79,.93),.03,.02,10),m.cyl("antenna",A(6.5,2.79,.93),A(6.5,2.92,.93),.008,.006,8))})}n("finP",{panel:!0,cut:"fin",ex:[1,.2,.85]},u=>u.shell("skin|fin","bay|fin",jn,1.1,3.655,24,0,.8,22,.014,!0,"skin|fin")),n("finS",{ex:[1,.2,-.75]},u=>{u.side=-1,u.shell("skin","bay",jn,1.1,3.655,24,0,.8,22,.014,!0,"skin2")}),n("fin",{ex:[1,.2,0]},u=>{for(let p of[1,-1])u.side=p,u.shell("skin2","bay",jn,1.1,3.655,18,.8,1,4,.01,!0,"skin2");u.side=1;for(let p of[1,-1]){u.side=p;for(let m of[!0,!1])u.shell("skin2","skin2",(_,y)=>{let b=jn(3.65,y);return A(b.x,b.y,b.z*(1-_))},0,1,1,0,1,18,0,m)}u.side=1,u.shell("skin2","skin2",(p,m)=>{let _=jn(p,1);return _.z*=1-2*m,_},1.1,3.655,18,0,1,1,0,!0);for(let p=0;p<9;p++){let m=1.5+p*.25,_=no(9,b=>jn(m,.06+b*.09)),y=[];for(let b=0;b<8;b++)y.push([_[b],_[b+1]]);for(let[b,w]of y)for(let M of[1,-1])u.cyl("rib",A(b.x,b.y,(b.z-.02)*M),A(w.x,w.y,(w.z-.02)*M),.009,.009,4,!0);u.add(W0(_,.02),"rib")}for(let p of[.3,.62])for(let m=0;m<12;m++){let _=jn(1.45+m*.175,p),y=jn(1.45+(m+1)*.175,p);u.add(X0(A(_.x,_.y,0),A(y.x,y.y,0),_.z*1.7,!0),"rib")}let h=(p,m,_,y)=>u.tube(_,no(18,b=>{let w=jn(1.35+b*.1,p+.006*Math.sin(b*1.7));return A(w.x,w.y,w.z-m)}),y,60);h(.47,.05,"wire",.011),h(.495,.052,"wire",.008),h(.53,.05,"hose",.01),h(.555,.05,"steel",.007);for(let p=0;p<9;p++){let m=1.5+p*.25;if(m>3)continue;let _=jn(m,.512);u.rbox("steel",.11,.014,.012,.003,_.x,_.y+.018,_.z-.036);for(let y=1;y<9;y++){let b=jn(m,.06+y*.085);u.cyl("steel",A(b.x,b.y+.006,b.z-.022),A(b.x,b.y+.006,b.z-.016),.005,.004,5)}}for(let[p,m]of[[.485,"brass"],[.54,"steel"]]){let _=jn(3.06,p);u.rbox(m,.07,.05,.035,.006,_.x,_.y,_.z-.045)}u.n("fin looms",4),u.n("fin clamps",6),u.n("fin ribs",9),u.cyl("antenna",A(14.5,3.62,0),A(14.56,4.9,0),.011,.004,6),u.rbox("antenna",.1,.06,.09,.02,14.98,3.48,0),u.ball("lens",.03,15.02,3.48,0)}),n("boomEnd",{ex:[1.3,0,0]},u=>{for(let h of[1,-1]){u.side=h;let p=h>0?"|boom":"",m=(_,y)=>sn(13.81,y).lerp(A(13.9+.1*Math.sin(Math.PI*y),.84,0),_*.999);for(let _ of[!1,!0])u.shell(`skin2${p}`,`bay${p}`,m,0,1,5,0,1,14,0,_);for(let _ of[!1,!0])u.shell(`skin${p}`,`skin${p}`,(y,b)=>{let w=sn(12.9+y*.92,0);return A(w.x,w.y+.004,w.z*(1-b))},0,1,2,0,1,1,0,_)}u.side=1,u.rbox("skin2",.3,.34,.2,.05,13.9,.95,0)});let x=u=>hd(u.stab===void 0?u:{height:u.stab*.5},14.06,1.245,-26*fy),f=u=>(h,p)=>{let m=Math.abs(h)/1.7,_=$t(13.66,13.78,m),y=$t(14.66,14.5,m);return A($t(_,y,p),1.235+(u?1:-1)*$t(.07,.05,m)*dd(p),h)};n("stabTop",{local:x,panel:!0,cut:"fin",ex:[1.6,.55,.2]},u=>u.shell("skin|fin","bay|fin",f(!0),.08,1.64,8,.06,.92,12,.008,!1,"skin|fin")),n("stab",{local:x,ex:[1.55,-.15,0]},u=>{u.shell("skin","skin2",f(!0),-1.7,.08,10,0,1,14,.008,!1,"skin2"),u.shell("skin","skin2",f(!0),.08,1.7,10,0,.06,2,.008,!1,"skin2"),u.shell("skin","skin2",f(!0),.08,1.7,10,.92,1,2,.008,!1,"skin2"),u.shell("skin","skin2",f(!0),1.64,1.7,1,.06,.92,10,.008,!1,"skin2");for(let h of[.12,.36,.6,.84,1.08,1.32,1.5]){let p=f(!1)(h,.08),m=f(!1)(h,.9);u.rbox("rib",m.x-p.x,.05,.012,.003,(p.x+m.x)/2,1.23,h)}for(let h of[.25,.62]){let p=f(!1)(.1,h),m=f(!1)(1.6,h);u.cyl("rib",A(p.x,1.25,p.z),A(m.x,1.25,m.z),.014,.014,6)}u.n("tailplane ribs",7),u.shell("skin2","skin2",f(!1),-1.7,1.7,12,0,1,14,.008,!0,"skin2"),u.shell("bay","bay",(h,p)=>f(!1)(h,p).add(A(0,.012,0)),.1,1.62,8,.1,.9,10,0,!1);for(let h of[1.7,-1.7])u.shell("skin2","skin2",(p,m)=>f(!0)(h,p).lerp(f(!1)(h,p),m),0,1,14,0,1,1,0,h<0);u.cyl("strut",A(14.2,1.3,.12),A(14.2,1.3,-.12),.04,.04,12)});for(let u of[1,-1])n(`gear${u>0?"P":"S"}`,{local:h=>hd(h,2.95,1.05,-.145),ex:[0,-.35,.55*u]},h=>{h.side=u;let p=A(3.82,.325,1.015);v(h,p,.325,.21),h.cyl("strut",A(2.95,1.05,.7),A(3.78,.38,.83),.075,.062,16),h.cyl("strut",A(3.78,.33,.78),A(3.82,.325,.95),.045,.045,12),h.rbox("strut",.2,.15,.09,.025,3.75,.36,.84,0,0,-.35),h.n("brake calipers"),h.tube("strut",[[3.78,.34,.8],[3.8,.33,.74],[3.8,.35,.7]],.018,10),h.tube("strut",[[3.5,.63,.82],[3.56,.66,.95],[3.66,.665,1.09],[3.9,.665,1.11]],.014,14),h.tube("strut",[[3.52,.6,.83],[3.66,.625,.96],[3.78,.62,1.05]],.012,12),h.cyl("strut",A(3.35,1.2,.69),A(3.6,.56,.8),.058,.058,14),h.cyl("steel",A(3.6,.56,.8),A(3.68,.42,.82),.038,.038,12);for(let m of[.1,.5,.9])h.torus("strut",.059,.01,A(3.35,1.2,.69).lerp(A(3.6,.56,.8),m),A(.25,-.64,.22),16,6);h.tube("hose",[[3,1,.56],[3.35,.76,.7],[3.7,.5,.82],[3.8,.4,.86]],.01,18),h.tube("line",[[3.02,1.06,.58],[3.4,.74,.71],[3.74,.46,.82]],.007,14),h.n("brake hoses",2),h.rbox("strut",.16,.03,.14,.01,3.2,.62,.72,0,0,-.5),h.cyl("strut",A(3.25,.82,.62),A(3.2,.62,.72),.018,.018,8),h.n("steps")});n("tailGear",{local:u=>hd(u,13.72,.66,-.17),ex:[1.2,-.4,0]},u=>{v(u,A(14.46,.195,0),.195,.13);for(let h of[.1,-.1])u.cyl("strut",A(14.44,.2,h),A(14.3,.56,h*.7),.024,.03,10);u.cyl("strut",A(14.42,.2,.1),A(14.42,.2,-.1),.022,.022,8),u.cyl("strut",A(14.3,.56,0),A(13.72,.66,0),.05,.06,12),u.cyl("strut",A(14.28,.6,0),A(13.82,1.08,0),.045,.045,12),u.cyl("steel",A(14.3,.57,0),A(14.1,.78,0),.032,.032,10),u.n("strut links",2)});function v(u,h,p,m){u.lathe("tyre",[[-m/2,p*.56],[-m/2,p*.8],[-m*.42,p*.93],[-m*.26,p],[m*.26,p],[m*.42,p*.93],[m/2,p*.8],[m/2,p*.58],[m*.36,p*.52]],h,A(0,0,1),44);for(let _ of[-.12,0,.12])u.torus("antenna",p*1.001,.004,A(h.x,h.y,h.z+_*m*1.4),A(0,0,1),44,5);u.lathe("strut",[[-m*.46,0],[-m*.46,p*.56],[m*.4,p*.56],[m*.36,p*.48],[m*.2,p*.4],[m*.22,p*.2],[m*.4,p*.17],[m*.42,0]],h,A(0,0,1),32),u.bolts("steel",A(h.x,h.y,h.z+m*.21),A(0,0,1),p*.31,8,.011,.014)}function S(u,h){u.add(W0(no(11,p=>io(h,.02+p*.096)),.012,no(11,p=>mh(h,.02+p*.096))),"rib")}}function py(n){let t=[[7.3,.69],[7.85,.525],[8.8,.515],[9.4,.68]],e=o=>{let a=0;for(;a<2&&t[a+1][0]<o;)a++;return $t(t[a][1],t[a+1][1],ee((o-t[a][0])/(t[a+1][0]-t[a][0])))},i=-.43,r=.29,s=(o,a)=>A(o,e(o),$t(r-.03,i+.03,a));n.shell("skin2","bay",s,7.3,9.4,18,0,1,4,.008,!1,"skin2");for(let[o,a]of[[r,"|boom"],[i,""]])n.shell(`skin2${a}`,`bay${a}`,(l,c)=>A(l,$t(.74,e(l),c),c>.99?o+(o>0?-.03:.03):o),7.32,9.38,18,0,1,3,.006,o>0,`skin2${a}`);for(let[o,a]of[[7.95,.34],[8.35,.34],[8.76,.34]]){n.rbox("box",a,.05,.4,.012,o,.565,.02),n.rbox("dark",a,.06,.4,.01,o,.63,.02);for(let l of[-.12,0,.12])n.box("line",.02,.012,.38,o+l,.594,.02);for(let l of[-.1,.1])n.cyl("brass",A(o+l,.63,.22),A(o+l,.63,.245),.014,.012,8)}n.tube("wire",[[7.8,.63,.245],[8.15,.61,.262],[8.55,.61,.262],[8.95,.66,.2]],.01,20)}function W0(n,t,e){let i=[],r=e||n.map(c=>A(c.x,c.y,-c.z)),s=n.map((c,d)=>c.clone().lerp(r[d],t/Math.max(.05,c.distanceTo(r[d])))),o=r.map((c,d)=>c.clone().lerp(n[d],t/Math.max(.05,c.distanceTo(n[d])))),a=(c,d,g,x)=>{for(let f of[c,d,g,d,x,g,c,g,d,d,g,x])i.push(f.x,f.y,f.z)};for(let c=0;c<n.length-1;c++){let d=m=>[s[c].clone().lerp(o[c],m),s[c+1].clone().lerp(o[c+1],m)],[g,x]=d(0),[f,v]=d(.25),[S,u]=d(.75),[h,p]=d(1);a(g,x,f,v),a(S,u,h,p),c%2===0&&a(f,v,S,u)}let l=new me;return l.setAttribute("position",new Wt(i,3)),l.computeVertexNormals(),l}function X0(n,t,e,i=!1){let r=t.clone().sub(n),s=new ln(i?e:.012,r.length(),i?.012:e),o=r.clone().normalize(),a=i?A(0,0,1):A(1,0,0).addScaledVector(o,-o.x).normalize(),l=a.clone().cross(o),c=n.clone().add(t).multiplyScalar(.5);return i||(c.y-=e/2),s.applyMatrix4(new Jt().makeBasis(a,o,l).setPosition(c)),s}function my(){let n=[];for(let e=0;e<20;e++){let[i,r]=[io(2.46,e/20),io(2.46,(e+1)/20)],[s,o]=[mh(2.46,e/20),mh(2.46,(e+1)/20)];for(let a of[i,s,r,r,s,o])n.push(a.x,a.y,a.z)}let t=new me;return t.setAttribute("position",new Wt(n,3)),t.computeVertexNormals(),t}var di=A(4.96,3.6,0),fd=.13,Te=A(14.03,3,.7),gn=A(0,1,0);function Y0(n,t,e,i,r,s,o){let a=l=>(c,d)=>{let g=ee(d),x=s(c),f=x.le-g*x.c,v=x.t*2.6*(.2969*Math.sqrt(g)-.126*g-.3516*g*g+.2843*g**3-.1*g**4)*(l?1:-.72),S=Math.cos(x.tw),u=Math.sin(x.tw),h=f-x.mid;return A(x.mid+h*S-v*u,h*u+v*S,c).applyMatrix4(o)};n.shell(t,t,a(!0),e,i,r,0,1,12,0,!0),n.shell(t,t,a(!1),e,i,r,0,1,12,0,!1);for(let[l,c]of[[e,!0],[i,!1]])n.shell(t,t,(d,g)=>a(!0)(l,d).lerp(a(!1)(l,d),g),0,1,10,0,1,1,0,c)}function Z0(n){let t=(l,c,d)=>n(l,{...c,dy:fd},d),e=[{k:"rotor",at:di,axis:gn}];t("mast",{ex:[0,1.35,0]},l=>{l.lathe("head",[[0,.27],[.04,.27],[.1,.2],[.3,.165],[.34,.165]],A(4.96,2.9,0),gn,32),l.bolts("steel",A(4.96,2.94,0),gn,.245,16,.011,.014),l.cyl("steel",A(4.96,3.2,0),A(4.96,3.46,0),.115,.115,32)}),t("derot",{ex:[0,2.35,0],open:{head:[0,.3,0]}},l=>{l.lathe("head",[[0,.125],[.17,.125],[.175,.16],[.34,.16],[.35,.19],[.41,.195],[.42,.13],[.6,.125]],A(4.96,3.72,0),gn,36),l.bolts("steel",A(4.96,4.125,0),gn,.175,20,.008,.01);for(let c=0;c<12;c++){let d=c/12*6.283;l.box("head",.012,.12,.02,4.96+Math.cos(d)*.165,3.97,Math.sin(d)*.165,0,-d,0)}l.rbox("box",.1,.13,.1,.015,4.85,4.25,.1),l.rbox("box",.11,.12,.11,.015,5.07,4.23,-.09),l.rbox("dark",.1,.1,.09,.01,5,4.24,.13);for(let c of[.4,1.7,2.9,4.2,5.4])l.tube("hose",[[4.96+Math.cos(c)*.15,4.1,Math.sin(c)*.15],[4.96+Math.cos(c)*.21,4.2,Math.sin(c)*.21],[4.96+Math.cos(c+.3)*.17,4.34,Math.sin(c+.3)*.17]],.012,12);l.cyl("head",A(4.96,4.28,0),A(4.96,4.345,0),.13,.24,24);for(let c of[1,-1])l.tube("hose",[[4.96,4.335,c*.4],[4.94,4.29,c*.36],[4.93,4.28,c*.26],[4.95,4.22,c*.21],[4.96,4.16,c*.17]],.013,18),l.cyl("antenna",A(4.96,4.35,c*.41),A(4.96,4.3,c*.41),.018,.018,8),l.tube("hose",[[4.9,4.14,c*.17],[4.88,4.16,c*.24],[4.9,4.2,c*.25],[4.92,4.22,c*.18]],.013,12)});let i=A(4.96,4.572,0),r=(l,c)=>{let d=(c-.5)*Math.PI,g=Math.cos(d),x=Math.sin(d),f=.47+.186*Math.sign(g)*Math.abs(g)**.8;return A(i.x+Math.cos(l)*f*ee(c*14),i.y-.228*Math.sign(x)*Math.abs(x)**.9,i.z+Math.sin(l)*f*ee(c*14)*1)};t("radomeP",{panel:!0,cut:"radome",ex:[-.1,3.75,.55],open:{head:[0,.42,0]}},l=>l.shell("skin2|radome","dark|radome",r,.02,Math.PI+.12,36,0,.86,26,.022,!1,"skin2|radome")),t("radomeS",{ex:[0,3.35,-.3],open:{head:[0,.42,0]}},l=>{l.shell("skin2","dark",r,Math.PI+.126,Math.PI*2+.014,34,0,.86,26,.022,!1,"skin2"),l.shell("skin2","dark",r,0,Math.PI*2,56,.862,1,6,.022,!1,"skin2");for(let c=0;c<40;c++){let d=c/40*6.283,g=r(d,.84);l.cyl("antenna",g,g.clone().add(A(Math.cos(d)*.004,-.003,Math.sin(d)*.004)),.008,.007,6)}}),t("radar",{ex:[0,3.05,0],open:{head:[0,.42,0]}},l=>{l.lathe("rib",[[0,.36],[.02,.4],[.04,.4],[.05,.1],[.12,.1]],A(4.96,4.385,0),gn,32),l.rbox("box",.06,.2,.98,.015,4.84,4.58,0,0,.5,.1);for(let c=0;c<11;c++)l.box("line",.008,.17,.012,4.805+(c-5)*.0405,4.585,(5-c)*.074+.02,0,.5,.1);l.rbox("dark",.26,.2,.3,.015,5.12,4.56,-.12),l.rbox("box",.22,.22,.22,.015,5.08,4.57,.2),l.rbox("armour",.16,.12,.2,.01,5.3,4.53,.08),l.tube("line",[[5.15,4.67,.2],[5.28,4.71,.16],[5.4,4.65,0],[5.36,4.49,-.08]],.035,20,10);for(let c of[-.2,0,.14])l.tube("wire",[[5,4.47,c],[5.02,4.43,c+.04],[4.96,4.39,c*.4]],.01,10);l.n("radar boxes",4),l.rbox("box",.2,.16,.24,.015,5.28,4.56,-.2),l.rbox("dark",.16,.18,.18,.012,5.1,4.56,-.4),l.rbox("box",.2,.15,.16,.012,5.2,4.54,.4),l.rbox("rib",.5,.02,.8,.008,5.16,4.45,0);for(let c of[-.36,-.12,.12,.36])l.cyl("steel",A(5,4.44,c),A(4.88,4.56,c*.9),.012,.012,8),l.cyl("brass",A(5.19,4.5,c*.7),A(5.215,4.5,c*.7),.014,.012,8);l.tube("line",[[4.88,4.64,.36],[4.98,4.72,.36],[5.1,4.71,.3],[5.16,4.66,.22]],.022,18,8),l.tube("wire",[[5.2,4.47,.46],[5.05,4.46,.5],[4.9,4.47,.4],[4.86,4.5,.25]],.011,18)});let s=l=>new Jt().makeTranslation(0,l.coll/63*.05-.02,0);t("swashFixed",{ex:[0,1.55,0],local:s},l=>{l.lathe("head",[[0,.2],[0,.285],[.02,.31],[.06,.31],[.08,.28],[.08,.2],[0,.2]],A(4.96,3.16,0),gn,40);for(let c of[.5,2.6,4.7])l.rbox("head",.1,.07,.07,.012,4.96+Math.cos(c)*.345,3.17,Math.sin(c)*.345,0,-c),l.n("actuator lugs")}),t("swashTurn",{ex:[0,1.75,0],spins:e,local:s},l=>{l.lathe("head",[[0,.2],[0,.31],[.015,.335],[.07,.335],[.1,.28],[.12,.2],[0,.2]],A(4.96,3.255,0),gn,40);for(let c=0;c<4;c++){let d=c*Math.PI/2+.62;l.rbox("head",.13,.05,.07,.012,4.96+Math.cos(d)*.36,3.28,Math.sin(d)*.36,0,-d)}l.bolts("steel",A(4.96,3.35,0),gn,.28,16,.009,.012)});for(let l of[.5,2.6,4.7])t("",{ex:[0,1.2,0]},c=>{let d=(g,x)=>A(4.96+Math.cos(l)*g,x,Math.sin(l)*g);c.cyl("steel",d(.36,3.16),d(.47,2.72),.018,.018,10),c.cyl("gearbox",d(.47,2.74),d(.52,2.3),.05,.05,14),c.rbox("gearbox",.12,.12,.1,.015,4.96+Math.cos(l)*.53,2.28,Math.sin(l)*.53,0,-l),c.tube("line",[d(.56,2.62),d(.62,2.5),d(.6,2.28)],.008,8),c.n("actuators"),c.n("control rods",2)});t("hub",{ex:[0,1.95,0],spins:e},l=>{l.lathe("head",[[-.2,.13],[-.2,.24],[-.16,.27],[-.1,.25],[-.085,.33],[-.055,.34],[-.05,.2],[.05,.2]],di,gn,36),l.torus("steel",.2,.018,A(4.96,3.4,0),gn,32,8)}),t("hubTop",{ex:[0,2.15,0],spins:e,open:{head:[0,.2,0]}},l=>{l.lathe("head",[[.05,.2],[.055,.34],[.085,.33],[.1,.22],[.15,.2],[.15,.14]],di,gn,36),l.bolts("steel",A(4.96,3.665,0),gn,.28,12,.014,.02),l.n("hub bolts",12),l.bolts("brass",A(4.96,3.73,0),gn,.17,12,.009,.012)});for(let l=0;l<4;l++){let c=l*Math.PI/2,d=new Jt().makeTranslation(di.x,di.y,di.z).multiply(new Jt().makeRotationY(c)),g=(m,_,y)=>A(m,_,y).applyMatrix4(d),x=A(0,0,1).applyAxisAngle(gn,c),f=A(1,0,0).applyAxisAngle(gn,c),v=g(0,0,.3),S=m=>{let _=$t(1.8,-3.4,ee(m.lift))*(1-.35*ee(m.nr/100)*(1-ee(m.lift))),y=m.disc?m.disc.a+c:0;return ts(v,f,_*Math.PI/180-(m.disc?m.disc.f*Math.sin(y)+m.disc.r*Math.cos(y):0))},u=m=>S(m).multiply(ts(di,x,-(m.pitch+1.5)*Math.PI/180)),h=m=>({rbox:(_,y,b,w,M,E,C,I,...P)=>{let U=g(E,C,I);m.rbox(_,y,b,w,M,U.x,U.y,U.z,0,c+(P[0]||0),0)},cyl:(_,y,b,...w)=>m.cyl(_,g(...y),g(...b),...w)}),p=(m,_=0)=>[x.x*m,_,x.z*m];t(`arm${l}`,{ex:[0,1.95,0],exl:p(.45),spins:e,local:u},m=>{let _=h(m);_.rbox("head",.24,.21,.3,.04,0,0,.42),_.rbox("head",.3,.19,.5,.045,0,0,.72),_.rbox("head",.32,.2,.18,.04,0,0,1);for(let y of[.098,.108])_.rbox(y>.1?"antenna":"steel",.1,.006,.56,.002,0,y,.64);for(let y of[1,-1]){for(let b of[.6,.72,.84])_.rbox("head",.02,.15,.03,.006,y*.15,0,b);_.cyl("steel",[y*.11,-.125,1],[y*.11,.125,1],.016,.016,12),_.cyl("head",[y*.11,.12,1],[y*.11,.135,1],.026,.024,10)}for(let y of[.46,.66,.9])_.cyl("steel",[0,.1,y],[0,.17,y],.006,.006,6);m.tube("wire",[g(.02,.17,.46),g(.04,.18,.56),g(.02,.165,.66),g(.05,.18,.78),g(.02,.165,.9),g(.1,.1,1.08),g(.1,.06,1.2)],.006,30);for(let y of[.36,.54])_.rbox("antenna",.018,.05,.018,.004,-.11,.11,y);m.n("strap packs"),_.cyl("steel",[0,-.1,1.02],[0,.1,1.02],.032,.032,14),_.rbox("head",.32,.12,.14,.02,0,0,1.13),m.n("lead-lag links");for(let y of[-.13,.13])_.cyl("steel",[y,-.075,1.14],[y,.085,1.14],.022,.022,12),_.cyl("head",[y,-.055,1.14],[y,.07,1.14],.04,.04,14);_.cyl("head",[.1,-.03,.4],[.3,-.06,.32],.036,.026,10),_.rbox("head",.05,.05,.05,.01,0,-.1,.5),m.n("droop stops"),m.tube("hose",[g(.05,.1,.3),g(.1,.14,.5),g(.06,.12,.8),g(.08,.06,1.05)],.007,16)}),t(`damper${l}`,{ex:[0,1.95,0],exl:p(.45,.16),spins:e,local:u,openl:{head:p(.1,.14)}},m=>{let _=h(m);for(let y of[1,-1]){_.rbox("head",.085,.16,.42,.025,y*.185,.01,.7),_.rbox("antenna",.014,.12,.34,.012,y*.226,.01,.7),_.rbox("head",.016,.06,.2,.008,y*.234,.01,.7);for(let b of[.46,.94])_.cyl("steel",[y*.175,.01,b-.05],[y*.175,.01,b+.05],.024,.024,10),_.cyl("brass",[y*.175,-.05,b+(b<.7?-.05:.05)],[y*.175,.07,b+(b<.7?-.05:.05)],.02,.02,10);for(let b of[.56,.84])for(let w of[-.03,.05])_.cyl("steel",[y*.23,w,b],[y*.246,w,b],.008,.008,6);m.n("dampers")}}),t(`link${l}`,{ex:[0,1.85,0],exl:p(.2),spins:e,local:s},m=>{let _=g(.3,-.06,.32),y=g(.24,-.31,.33);if(m.cyl("steel",_,y,.016,.016,10),m.cyl("brass",_.clone().lerp(y,.3),_.clone().lerp(y,.5),.024,.024,6),m.ball("head",.03,_.x,_.y,_.z),m.ball("head",.03,y.x,y.y,y.z),m.n("pitch links"),l%2===0){let b=g(-.2,-.16,.12),w=g(-.42,-.2,.1),M=g(-.32,-.32,.06);m.cyl("head",b,w,.026,.02,8),m.cyl("head",w,M,.02,.024,8),m.n("scissors")}}),t(`blade${l}`,{ex:[0,1.95,0],exl:p(1.35),spins:e,local:u,blade:!0},m=>{Y0(m,"blade|blades",1.1,7.315,64,y=>{let b=ee((y-1.1)/.55),w=b*b*(3-2*b),M=Math.max(0,y-6.86)*Math.tan(20*Math.PI/180);return{c:$t(.24,.533,w)-Math.max(0,y-6.86)*.12,le:$t(.12,.16,w)-M,t:$t(.1,.05,w),tw:-(9*Math.PI)/180*(y/7.315-.75),mid:0}},d);let _=h(m);_.rbox("blade|blades",.24,.1,.3,.035,0,0,1.3);for(let y=0;y<8;y++){let b=$t(.1,.05,ee((.24+y*.045)/.55))*.5;_.cyl("steel|blades",[.02-y%2*.1,-.01,1.34+y*.045],[.02-y%2*.1,b+.005,1.34+y*.045],.011,.011,8)}})}let o=A(0,0,1),a=[{k:"tail",at:Te,axis:o,s:-1}];n("tailMast",{ex:[1.1,.2,1],open:{tail:[0,0,.25]}},l=>{l.lathe("head",[[-.06,.12],[0,.13],[.05,.13],[.07,.09],[.34,.075]],A(Te.x,Te.y,.3),o,28),l.bolts("steel",A(Te.x,Te.y,.35),o,.11,10,.009,.012),l.cyl("head",A(Te.x-.16,3.12,.3),A(Te.x-.16,3.12,.52),.04,.04,12),l.cyl("steel",A(Te.x-.16,3.12,.52),A(Te.x-.16,3.12,.6),.016,.016,8),l.n("tail servo")}),n("tailSwash",{ex:[1.1,.2,1.25],spins:a,open:{tail:[0,0,.42]}},l=>{l.lathe("head",[[0,.07],[0,.15],[.03,.16],[.05,.15],[.05,.07]],A(Te.x,Te.y,.585),o,24);for(let c=0;c<4;c++){let d=c*1.571+.5;l.cyl("steel",A(Te.x+Math.cos(d)*.15,Te.y+Math.sin(d)*.15,.61),A(Te.x+Math.cos(d)*.17,Te.y+Math.sin(d)*.17,c%2?.8:.69),.01,.01,8)}l.n("tail pitch links",4),l.n("tail swashplate"),l.n("spider")}),[[0,.7,.62],[55,.82,1]].forEach(([l,c,d],g)=>{for(let x of[0,180])n(`tailBlade${g}${x?"b":"a"}`,{ex:[1.1,.2,1.45+g*.35],spins:a,open:{tail:[0,0,d]},blade:!0},f=>{let v=(l+x)*Math.PI/180,S=new Jt().makeTranslation(Te.x,Te.y,c).multiply(new Jt().makeRotationZ(-v)).multiply(new Jt().makeBasis(A(1,0,0),A(0,0,-1),A(0,1,0)));Y0(f,"blade",.26,1.397,22,h=>{let p=ee((h-.26)/.16),m=$t(.08,.253,p*p*(3-2*p))-Math.max(0,h-1.3)*.5;return{c:m,le:m*.42-Math.max(0,h-1.3)*.3,t:$t(.05,.03,p),tw:.16,mid:0}},S);let u=(h,p,m)=>A(h,p,m).applyMatrix4(S);f.cyl("head",u(0,0,0),u(0,0,.3),.04,.03,12),f.cyl("steel",u(-.04,0,.2),u(.04,0,.2),.016,.016,8);for(let h of[.34,.4,.46])f.cyl("steel",u(0,-.03,h),u(0,.03,h),.01,.01,6);x||(f.cyl("head",A(Te.x,Te.y,c-.045),A(Te.x,Te.y,c+.045),.085,.085,20),f.bolts("steel",A(Te.x,Te.y,c+.045),o,.06,6,.009,.012),f.n("hub forks")),f.n("tail straps")})})}function ts(n,t,e){return new Jt().makeTranslation(n.x,n.y,n.z).multiply(new Jt().makeRotationAxis(t,e)).multiply(new Jt().makeTranslation(-n.x,-n.y,-n.z))}var Ke=A(1,0,0),Qn=A(0,1,0),so=A(0,0,1),$e=A(4.96,0,0),ro=2.4,Gn=1.04,pd=1+138/48,gy=pd*141/52,gh=[A(5.46,2.26,0),A(8.35,1.765,0),A(10.62,1.53,0),A(12.86,1.285,0)],es=A(13,1.29,0);function J0(n){for(let f of[1,-1]){let v=f>0?"P":"S",S=f>0?1:0,u=A(0,ro,Gn),h=(y,b=0,w=0)=>A(y,ro+b,Gn+w),p=(y,b,w,M={})=>n(`${y}${v}`,{inside:!0,ex:[b*.7+.1,.35,1.45*f],open:{engines:[b*S,0,.42*S]},...M},E=>{E.side=f,w(E)});p("engA",-.5,y=>{y.lathe("engine",[[5.5,.125],[5.5,.19],[5.52,.2],[5.6,.2],[5.68,.17],[5.7,.185],[5.715,.185],[5.73,.155],[5.86,.15],[5.865,.175],[5.885,.175],[5.89,.15],[6,.155],[6,.19],[6.02,.19],[6.02,.1]],u.clone().setX(0),Ke,44),y.lathe("engine",[[5.44,0],[5.45,.05],[5.5,.1],[5.62,.115]],u.clone().setX(0),Ke,28);for(let b=0;b<12;b++){let w=b/12*6.283;y.box("engine",.1,.07,.006,5.56,ro+Math.cos(w)*.155,Gn+Math.sin(w)*.155,w+.4,0,0)}for(let b of[5.715,5.885,6.02])y.bolts("steel",h(b),Ke,.172,24,.006,.01);y.rbox("engine",.34,.1,.26,.03,5.84,ro+.225,Gn),y.cyl("dark",h(5.72,.29,-.07),h(5.95,.29,-.07),.048,.048,16),y.cyl("engine",h(5.7,.3,.07),h(5.86,.3,.07),.055,.055,16),y.rbox("dark",.13,.1,.12,.015,5.97,ro+.28,Gn+.06),y.rbox("box",.2,.13,.05,.01,5.84,ro-.02,Gn+.2);for(let b of[-.06,0,.06])y.cyl("brass",h(5.84+b,-.06,.22),h(5.84+b,-.09,.235),.013,.013,8);y.n("separator"),y.n("engine sensors",4);for(let b=0;b<6;b++){let w=-.6+b*.62;y.tube(b%3===2?"wire":"line",[h(5.66,Math.cos(w)*.2,Math.sin(w)*.2),h(5.78,Math.cos(w+.2)*.2,Math.sin(w+.2)*.2),h(5.9,Math.cos(w+.1)*.19,Math.sin(w+.1)*.19),h(6,Math.cos(w)*.205,Math.sin(w)*.205)],.008,16)}y.n("engine tubes",4),y.n("engine harnesses",2)}),p("engB",.06,y=>{y.lathe("engine",[[6.03,.1],[6.03,.19],[6.05,.19],[6.06,.17],[6.1,.195],[6.2,.2],[6.25,.185],[6.26,.2],[6.28,.2],[6.28,.1]],u.clone().setX(0),Ke,44),y.lathe("hot",[[6.28,.1],[6.285,.175],[6.37,.165],[6.38,.185],[6.395,.185],[6.395,.1]],u.clone().setX(0),Ke,44);for(let b of[6.05,6.28])y.bolts("steel",h(b),Ke,.185,24,.006,.01);for(let b=0;b<12;b++){let w=b/12*6.283,M=(E,C)=>h(C,Math.cos(w)*E,Math.sin(w)*E);y.cyl("brass",M(.18,6.1),M(.222,6.09),.011,.009,8),y.tube("line",[M(.218,6.09),M(.236,6.12),M(.225,6.17)],.005,6,5)}y.torus("line",.226,.009,h(6.17),Ke,40,6),y.torus("wire",.214,.007,h(6.235),Ke,40,6),y.n("engine tubes",4),y.n("engine harnesses",2),y.n("engine sensors",2)}),p("engC",.56,y=>{y.lathe("hot",[[6.4,.1],[6.4,.185],[6.415,.185],[6.42,.17],[6.56,.185],[6.565,.205],[6.58,.205],[6.585,.19],[6.7,.2],[6.7,.21],[6.715,.21],[6.715,.19]],u.clone().setX(0),Ke,44),y.lathe("dark",[[6.69,.19],[6.6,.18],[6.55,.1],[6.72,.06],[6.8,0]],u.clone().setX(0),Ke,32);for(let b of[6.415,6.58,6.715])y.bolts("steel",h(b),Ke,.19,24,.006,.01);for(let b=0;b<3;b++){let w=b*2.1;y.tube("line",[h(6.36,Math.cos(w)*.21,Math.sin(w)*.21),h(6.48,Math.cos(w)*.215,Math.sin(w)*.215),h(6.6,Math.cos(w+.2)*.22,Math.sin(w+.2)*.22)],.007,10)}y.n("engine tubes",2),y.n("engine mounts",3)});let m=(y,b,w,M)=>p(y,w,M,{spins:[{k:b,at:u,axis:Ke,s:1,mirror:f}]});m("core","core",-.22,y=>{let b="|engine2";for(let w=0;w<5;w++)x(y,`steel${b}`,h(5.74+w*.05),.06,.135-w*.005,26,.02);y.lathe(`steel${b}`,[[5.96,.05],[5.99,.07],[6,.14],[6.01,.14],[6.015,.05]],u.clone().setX(0),Ke,30),y.cyl(`steel${b}`,h(5.68),h(6.36),.045,.045,18);for(let w of[6.31,6.36])x(y,`hot${b}`,h(w),.08,.15,30,.018)}),m("pturb","engine",.34,y=>{let b="|engine2";for(let w of[6.46,6.52])x(y,`hot${b}`,h(w),.08,.165,32,.02);y.cyl(`steel${b}`,h(5.56),h(6.5),.024,.024,14)}),n(`ngb${v}`,{inside:!0,ex:[-.75,.3,1.35*f],open:{engines:[-.85*S,0,.3*S]}},y=>{y.side=f;let b=A(5.1,2.43,Gn);y.lathe("gearbox",[[-.13,0],[-.13,.07],[-.1,.12],[.02,.135],[.09,.13],[.1,.155],[.125,.155],[.13,.06]],b,Ke,30),y.lathe("gearbox",[[0,.1],[.12,.1],[.14,.125],[.16,.125],[.16,.05]],b,A(0,0,-1),26);for(let w=0;w<10;w++){let M=w/10*6.283;y.box("gearbox",.16,.03,.008,b.x-.04,b.y+Math.cos(M)*.135,b.z+Math.sin(M)*.135,M,0,0)}y.bolts("steel",b.clone().add(A(.125,0,0)),Ke,.142,14,.007,.01),y.tube("line",[[5.06,2.3,Gn],[5.1,2.22,Gn-.1],[5.12,2.24,Gn-.3]],.01,12)});let _=f>0?"|engine":"";n(`ngbFair${v}`,{panel:f>0,cut:f>0?"engine":void 0,ex:[-1.25,.35,1.55*f]},y=>{y.side=f;let b=A(0,2.44,Gn);y.lathe(`skin${_}`,[[5.24,.17],[5.22,.195],[5,.2],[4.93,.185],[4.895,.155],[4.9,.135],[4.95,.13]].reverse(),b,Ke,40),y.lathe(`dark${_}`,[[4.95,0],[4.95,.132]],b,Ke,24);for(let w=-3;w<=3;w++)y.box(`antenna${_}`,.012,.008,2*Math.sqrt(.0165-(w*.034)**2),4.942,2.44+w*.034,Gn);y.lathe(`skin${_}`,[[.1,.125],[.46,.14]],A(5.1,2.44,Gn),A(0,0,-1),24)}),n(`input${v}`,{ex:[0,.62,.75*f],spins:[{k:"input",at:A(5.08,2.43,0),axis:so,s:-1}]},y=>{y.side=f,y.lathe("steel|input",[[.44,0],[.44,.085],[.455,.085],[.46,.05],[.78,.05],[.785,.085],[.8,.085],[.8,0]],A(5.08,2.43,0),so,26);for(let b of[.48,.5,.74,.76])y.torus("steel|input",.066,.006,A(5.08,2.43,b),so,24,5);y.box("dark",.006,.02,.24,5.08,2.48,.62)})}let t=f=>{let v=[[1.98,.2],[2.02,.31],[2.16,.35],[2.22,.41],[2.5,.42],[2.54,.36],[2.6,.335],[2.8,.33],[2.86,.3],[2.96,.2]],S=0;for(;S<v.length-2&&v[S+1][0]<f;)S++;return $t(v[S][1],v[S+1][1],ee((f-v[S][0])/(v[S+1][0]-v[S][0])))},e=(f,v)=>{let S=$t(2.97,1.98,v),u=t(S);return A($e.x+Math.cos(f)*u,S,Math.sin(f)*u)},i=1.1,r=3;n("mgbDoor",{inside:!0,panel:!0,cut:"mgb",ex:[-.35,1,.7]},f=>{f.shell("gearbox|mgb","gearbox|mgb",e,i,r,22,.1,.78,22,.02,!1,"gearbox|mgb");for(let v=0;v<7;v++){let S=i+.14+v*.27;f.box("gearbox|mgb",.014,.26,.05,$e.x+Math.cos(S)*.345,2.7,Math.sin(S)*.345,0,-S+1.571)}}),n("mgb",{inside:!0,ex:[0,.9,0]},f=>{f.shell("gearbox","gearbox",e,r+.006,i+Math.PI*2-.006,52,0,1,34,.02,!1,"gearbox"),f.shell("gearbox","gearbox",e,i,r,22,0,.096,4,.02,!1,"gearbox"),f.shell("gearbox","gearbox",e,i,r,22,.784,1,8,.02,!1,"gearbox");for(let v=0;v<14;v++){let S=r+.15+v*.3;f.box("gearbox",.014,.26,.05,$e.x+Math.cos(S)*.345,2.7,Math.sin(S)*.345,0,-S+1.571)}f.bolts("steel",A($e.x,2.535,0),Qn,.39,28,.008,.012),f.bolts("steel",A($e.x,2.87,0),Qn,.27,20,.008,.012);for(let v of[1,-1])f.lathe("gearbox",[[0,.17],[.1,.14],[.11,.16],[.13,.16],[.13,.08]],A(5.06,2.43,v*.34),A(0,0,v),26),f.bolts("steel",A(5.06,2.43,v*.47),A(0,0,v),.145,12,.007,.01),f.cyl("dark",A(4.62,2.2,v*.2),A(4.36,2.2,v*.2),.085,.085,20),f.cyl("steel",A(4.4,2.2,v*.2),A(4.36,2.2,v*.2),.09,.09,20),f.n("generators"),f.cyl("line",A(4.66,2.44,v*.24),A(4.5,2.44,v*.24),.045,.045,14),f.rbox("gearbox",.1,.1,.1,.015,4.46,2.44,v*.24),f.n("hydraulic pumps"),f.cyl("dark",A(4.8,2.05,v*.4),A(4.8,1.92,v*.4),.04,.04,12),f.n("filters"),f.tube("line",[[4.6,2.5,v*.25],[4.4,2.62,v*.3],[4.25,2.4,v*.36],[4.3,2,v*.38]],.013,24),f.tube("line",[[4.82,2.06,v*.42],[4.7,2.1,v*.5],[5.2,2.08,v*.5],[5.42,2.2,v*.28]],.011,24),f.tube("hose",[[4.5,2.16,v*.28],[4.3,2.05,v*.42],[4.35,1.9,v*.45]],.016,14),f.tube("wire",[[4.4,2.28,v*.16],[4.3,2.5,v*.1],[4.5,2.75,v*.2],[4.72,2.8,v*.3]],.011,20),f.n("oil lines",4),f.n("transmission sensors",4);f.lathe("gearbox",[[0,.16],[.14,.12],[.15,.14],[.17,.14],[.17,.05]],A(5.26,2.295,0),A(.986,-.165,0),24),f.cyl("dark",A(4.95,2,0),A(4.95,1.9,0),.16,.13,18),f.n("sumps",2)}),n("struts",{inside:!0,ex:[0,.45,0]},f=>{for(let v=0;v<8;v++){let S=v/8*6.283+.39,u=A($e.x+Math.cos(S)*.31,2.84,Math.sin(S)*.31),h=A($e.x+Math.cos(S)*.66,1.89,ee(Math.sin(S)*.66,-.5,.5));f.cyl("steel",u,h,.02,.02,10),f.cyl("gearbox",h,h.clone().lerp(u,.08),.034,.026,10),f.n("support struts")}f.torus("gearbox",.31,.022,A($e.x,2.85,0),Qn,40,8)});let s=[0,.9,0],o=(f,v,S)=>n(f,{inside:!0,ex:s,open:{drive:[0,0,0]},spins:v},S),a=(f,v=1)=>({k:"rotor",at:$e,axis:Qn,s:v*f});o("gCombine",[a(pd)],f=>{f.gear("steel|gears",A($e.x,2.36,0),Qn,.29,94,.07,1,.5),f.gear("steel|gears",A($e.x,2.68,0),Qn,.094,48,.1,1,.5),f.cyl("steel|gears",A($e.x,2.3,0),A($e.x,2.72,0),.05,.05,16);for(let v=0;v<6;v++){let S=v*1.047;f.box("steel|gears",.13,.03,.03,$e.x+Math.cos(S)*.1,2.36,Math.sin(S)*.1,0,-S)}});for(let f of[1,-1]){let v=$e.x-.11,S=Math.sqrt((.29*(1+52/141))**2-.11**2)*f;Math.abs(S)<.5&&o(`gPin${f}`,[{k:"rotor",at:A(v,0,S*.92),axis:Qn,s:-gy}],u=>u.gear("steel|gears",A(v,2.36,S*.92),Qn,.1,40,.075,1,.3))}let l=.094+.088;for(let f=0;f<6;f++){let v=f/6*Math.PI*2,S=A($e.x+Math.cos(v)*l,0,Math.sin(v)*l);o(`gPlanet${f}`,[a(1),{k:"rotor",at:S,axis:Qn,s:-((pd-1)*48)/45}],u=>u.gear("steel|gears",A(S.x,2.68,S.z),Qn,.088,45,.085,1,.35))}o("gCarrier",[a(1)],f=>{f.lathe("steel|gears",[[2.745,.06],[2.745,.25],[2.765,.25],[2.775,.11],[2.95,.1]],$e,Qn,36),f.cyl("steel|mast",A($e.x,2.78,0),A($e.x,3.5,0),.09,.09,24)}),n("gRing",{inside:!0,ex:s},f=>{f.torus("steel",.281,.016,A($e.x,2.68,0),Qn,60,6)}),[[0,1],[1,2],[2,3]].forEach(([f,v],S)=>{let u=gh[f],h=gh[v],p=h.clone().sub(u).normalize(),m=u.distanceTo(h);n(`tshaft${S}`,{inside:!0,ex:[.25+S*.3,.55,0],spins:[{k:"tailShaft",at:u,axis:p}]},_=>{_.lathe("steel|tailshaft",[[.02,0],[.02,.075],[.035,.075],[.04,.05],[m-.04,.05],[m-.035,.075],[m-.02,.075],[m-.02,0]],u,p,20),_.box("dark",m*.9,.004,.016,(u.x+h.x)/2,(u.y+h.y)/2+.051,0,0,0,Math.atan2(p.y,p.x)),_.n("shaft couplings",2)}),n("",{inside:!0,under:["boom"],ex:[.25+S*.3,.35,0]},_=>{let y=S===0?u.clone().lerp(h,.52):h;for(let b of S===0?[y,h]:S===1?[u.clone().lerp(h,.5),h]:[u.clone().lerp(h,.5)])_.torus("gearbox",.085,.024,b,p,24,8),_.rbox("rib",.04,.16,.16,.01,b.x,b.y-.14,0),_.n("hanger bearings");S>0&&(_.lathe("line",[[0,.07],[.3,.07]],u.clone().addScaledVector(p,.4),p,18),_.n("antiflail sleeves"))})}),n("brake",{inside:!0,ex:[.2,.8,0],spins:[{k:"tailShaft",at:gh[0],axis:A(.986,-.165,0).normalize()}]},f=>f.lathe("steel|tailshaft",[[0,.06],[0,.15],[.012,.15],[.012,.06]],gh[0].clone().add(A(.02,0,0)),A(.986,-.165,0),36)),n("brakeCal",{inside:!0,ex:[.2,.8,0]},f=>{f.rbox("gearbox",.07,.07,.1,.012,5.49,2.385,.04),f.rbox("gearbox",.07,.07,.1,.012,5.46,2.14,.04),f.tube("line",[[5.49,2.42,.06],[5.4,2.6,.2],[5.3,2.62,.3]],.008,12),f.n("brake calipers",2)});let d=A(Te.x-.06,2.9,.02),g=d.clone().sub(es).normalize();n("igb",{inside:!0,ex:[.75,.45,0]},f=>{f.lathe("gearbox",[[-.13,.03],[-.13,.09],[-.1,.13],[.05,.135],[.07,.11],[.1,.1]],es,Ke,26),f.lathe("gearbox",[[0,.11],[.12,.1],[.13,.12],[.15,.12],[.15,.04]],es,g,24),f.bolts("steel",es.clone().addScaledVector(g,.15),g,.105,10,.007,.01);for(let v=0;v<8;v++){let S=v/8*6.283;f.box("gearbox",.12,.03,.008,es.x-.02,es.y+Math.cos(S)*.14,Math.sin(S)*.14,S)}f.n("gearbox sensors",4)}),n("finShaft",{inside:!0,ex:[1,.45,.35],spins:[{k:"tailShaft",at:es,axis:g}]},f=>{let v=es.distanceTo(d);f.lathe("steel|finshaft",[[.16,0],[.16,.06],[.18,.06],[.185,.042],[v-.17,.042],[v-.16,.06],[v-.14,.06],[v-.14,0]],es,g,18)}),n("tgb",{inside:!0,ex:[1.05,.2,.65],open:{tail:[0,0,.1]}},f=>{let v=A(Te.x,3,.02);f.lathe("gearbox",[[-.1,.04],[-.1,.11],[-.07,.145],[.1,.15],[.12,.17],[.15,.17],[.16,.13],[.24,.12]],v,so,30),f.lathe("gearbox",[[-.02,.1],[.11,.1],[.12,.115],[.15,.115],[.15,.04]],v.clone().addScaledVector(g,0),g.clone().negate(),22),f.bolts("steel",v.clone().add(A(0,0,.15)),so,.15,14,.008,.01);for(let S=0;S<12;S++){let u=S/12*6.283;f.box("gearbox",.05,.01,.12,v.x+Math.cos(u)*.155,v.y+Math.sin(u)*.155,v.z+.03,0,0,u)}f.tube("line",[[v.x-.15,3.05,.1],[v.x-.25,2.9,.06],[v.x-.3,2.6,.04]],.009,12),f.tube("wire",[[v.x+.12,2.92,.1],[v.x+.16,2.7,.05],[v.x+.02,2.4,.04]],.01,12),f.n("gearbox sensors",4)}),n("tgbFair",{panel:!0,cut:"fin",ex:[.75,.4,.95]},f=>{f.lathe("skin|fin",[[.04,.27],[.2,.255],[.28,.2],[.3,.12]],A(Te.x,3,0),so,32),f.rbox("skin|fin",.4,.34,.16,.06,Te.x-.14,3.1,.12,0,0,1.05)});function x(f,v,S,u,h,p,m){f.lathe(v,[[-m*.5,.02],[-m*.5,u],[m*.5,u],[m*.5,.02]],S,Ke,24);for(let _=0;_<p;_++){let y=_/p*Math.PI*2,b=(u+h)/2;f.box(v,m,h-u,.004,S.x,S.y+Math.cos(y)*b,S.z+Math.sin(y)*b,y,.5,0)}}}var md=A(1,0,0),Cs=A(0,1,0),Ua=A(0,0,1),Ut=A(.295,1.615,0),oo=Math.PI/180,ns=(n,t,e,i,r,s=.006)=>{let o=new Zi(new Ai(e.map(([a,l])=>new ut(a,l))),{depth:r-2*s,bevelEnabled:s>0,bevelThickness:s,bevelSize:s,bevelOffset:-s,bevelSegments:2,curveSegments:10});o.rotateY(-Math.PI/2),o.translate(i-s,0,0),n.add(o,t)},Fa=(n,t,e,i,r)=>{let s=[];for(let[o,a,l]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let c=0;c<=6;c++){let d=(l+c/6)*Math.PI/2;s.push([n+o*(e/2-r)+Math.cos(d)*r,t+a*(i/2-r)+Math.sin(d)*r])}return s};function K0(n){let t=s=>ts(Ut,Cs,s.slew.az*oo).multiply(ts(Ut,Ua,s.slew.el*oo)),e=s=>ts(Ut,Cs,s.slew.az*oo);for(let s of[1,-1])n(`turret${s>0?"P":"S"}`,{ex:[-1,-.1,.4*s],open:{nose:[-.2,0,.36*s]},local:t},o=>{o.side=s,o.lathe("turret",[[.055,0],[.055,.262],[.07,.27],[.2,.275],[.27,.262],[.325,.22],[.352,.15],[.36,0]],Ut,Ua,48),o.rbox("turret",.2,.36,.24,.07,Ut.x-.16,Ut.y,.19);let a=Ut.x-.255;s>0?(ns(o,"antenna",Fa(.2,Ut.y+.01,.15,.31,.074),a,.016),ns(o,"lens",Fa(.2,Ut.y+.086,.122,.13,.058),a-.012,.01,.003),ns(o,"lens",Fa(.2,Ut.y-.066,.122,.13,.058),a-.012,.01,.003)):(ns(o,"antenna",[[.1,Ut.y-.15],[.29,Ut.y-.15],[.31,Ut.y-.02],[.27,Ut.y+.12],[.22,Ut.y+.165],[.16,Ut.y+.165],[.11,Ut.y+.1],[.09,Ut.y-.02]],a,.016),ns(o,"lens",[[.112,Ut.y-.136],[.278,Ut.y-.136],[.296,Ut.y-.02],[.258,Ut.y+.112],[.214,Ut.y+.15],[.166,Ut.y+.15],[.122,Ut.y+.092],[.104,Ut.y-.02]],a-.012,.01,.003),o.cyl("lens",A(a-.005,Ut.y-.185,.14),A(a-.02,Ut.y-.185,.14),.018,.016,16)),o.bolts("antenna",A(Ut.x,Ut.y,.335),Ua,.12,8,.008,.02)}),n(`optics${s>0?"P":"S"}`,{inside:!0,ex:[-1.35,-.05,.15*s],open:{nose:[-.42,0,.08*s]},local:t},o=>{o.side=s;for(let[a,l]of[[-.18,.075],[-.1,.066],[-.02,.058],[.06,.05]])o.cyl("lens",A(Ut.x+a,Ut.y,.18),A(Ut.x+a+.014,Ut.y,.18),l,l,24),o.torus("steel",l+.006,.007,A(Ut.x+a+.007,Ut.y,.18),md,28,6);for(let a of[.6,2.2,3.8,5.4])o.cyl("steel",A(Ut.x-.2,Ut.y+Math.cos(a)*.08,.18+Math.sin(a)*.08),A(Ut.x+.1,Ut.y+Math.cos(a)*.06,.18+Math.sin(a)*.06),.006,.006,6);o.rbox("dark",.1,.13,.13,.01,Ut.x+.14,Ut.y,.18),o.torus("brass",.17,.012,A(Ut.x,Ut.y,.1),Ua,36,8),o.cyl("steel",A(Ut.x,Ut.y+.13,.1),A(Ut.x,Ut.y+.2,.1),.03,.03,14),o.tube("wire",[[Ut.x+.16,Ut.y+.04,.2],[Ut.x+.12,Ut.y+.14,.16],[Ut.x+.02,Ut.y+.2,.06]],.009,14),o.tube("wire",[[Ut.x+.16,Ut.y-.04,.2],[Ut.x+.1,Ut.y-.15,.14],[Ut.x,Ut.y-.18,.06]],.009,14),o.n("gimbal rings"),o.n("sensor motors"),o.n("window frames"),o.n("sensor harnesses",2)});n("turretMid",{ex:[-.8,-.1,0],local:e},s=>{s.rbox("turret",.3,.5,.1,.03,Ut.x-.11,Ut.y,0),s.rbox("antenna",.03,.3,.02,.008,Ut.x-.275,Ut.y+.02,0),s.lathe("turret",[[0,.3],[.02,.31],[.05,.31],[.06,.2],[.09,.2]],A(Ut.x+.02,1.855,0),Cs,36),s.cyl("turret",A(Ut.x,1.36,0),A(Ut.x,1.3,0),.1,.07,20)}),n("pnvs",{ex:[-.7,.5,0],open:{nose:[-.05,.3,0]},local:s=>ts(A(.34,2.05,0),Cs,s.slew.az*1.25*oo)},s=>{s.lathe("turret",[[0,.15],[.02,.165],[.05,.16]],A(.34,1.93,0),Cs,32),s.rbox("turret",.27,.075,.44,.02,.33,1.975,0),ns(s,"turret",[[-.21,1.97],[.21,1.97],[.2,2.1],[.15,2.185],[-.15,2.185],[-.2,2.1]],.46,.27,.012),ns(s,"antenna",Fa(.06,2.085,.12,.15,.056),.2,.014,.004),ns(s,"lens",Fa(.06,2.085,.096,.126,.046),.19,.01,.003),ns(s,"lens",[[-.14,2.03],[-.06,2.03],[-.05,2.14],[-.13,2.15]],.19,.008,.002);for(let[o,a]of[[-.17,2.01],[.17,2.01],[-.13,2.16],[.13,2.16]])s.cyl("antenna",A(.2,a,o),A(.184,a,o),.009,.009,8);s.bolts("antenna",A(.3,2.155,0),Cs,.1,4,.007,.008)}),n("noseBay",{ex:[-.3,.1,0]},s=>{for(let[o,a,l,c,d,g,x]of[[.98,1.9,.22,.34,.16,.26,"box"],[.98,1.9,-.2,.34,.16,.26,"dark"],[.96,1.62,.26,.3,.26,.22,"dark"],[.96,1.62,-.24,.3,.26,.22,"box"],[1,1.36,.16,.34,.16,.36,"box"]]){s.rbox(x,c,d,g,.014,o,a,l);for(let f of[-.25,.05,.3])s.cyl("brass",A(o+f*c,a,l+(l>0?1:-1)*g*.5),A(o+f*c,a,l+(l>0?1:-1)*(g*.5+.02)),.014,.012,8)}s.n("nose boxes",5);for(let o of[.3,.36])s.tube("wire",[[.74,1.52,o],[.84,1.72,o+.02],[1.05,1.74,o],[1.2,1.6,o]],.01,18);s.tube("hose",[[.74,1.42,.28],[.86,1.48,.34],[1.2,1.4,.36]],.02,16),s.box("bay",.02,.62,.84,1.235,1.66,0)});let i=A(2.42,.95,0);n("gun",{ex:[-.25,-.35,0],local:s=>ts(i,Cs,s.slew.az*.6*oo).multiply(ts(i,Ua,s.slew.el*.35*oo))},s=>{s.lathe("strut",[[0,.2],[.05,.22],[.1,.22]],A(2.42,.9,0),Cs,28);for(let l of[1,-1])s.rbox("strut",.14,.4,.035,.01,2.47,.72,l*.15,0,0,-.2),s.cyl("steel",A(2.5,.56,l*.12),A(2.5,.56,l*.18),.04,.04,14),s.cyl("strut",A(2.7,.9,l*.1),A(2.62,.56,l*.08),.018,.018,8);s.rbox("strut",.62,.13,.17,.02,2.52,.55,0,0,0,-.17),s.rbox("antenna",.3,.1,.2,.02,2.68,.5,.02,0,0,-.17);let o=A(2.3,.6,0),a=A(1.22,.89,0);s.cyl("antenna",o,a,.032,.026,14),s.cyl("antenna",a,A(1.1,.922,0),.04,.036,14);for(let l of[1,-1])s.cyl("strut",A(2.24,.555,l*.07),A(1.75,.7,l*.05),.012,.012,8);for(let l of[.2,.4])s.torus("strut",.05,.01,o.clone().lerp(a,l),md,16,6);s.tube("hose",[[2.5,.5,.14],[2.66,.6,.27],[2.74,.8,.24],[2.7,.98,.2]],.07,20,10),s.tube("antenna",[[2.62,.62,-.08],[2.78,.78,-.14],[2.72,.98,-.16]],.045,16,8);for(let l of[1,-1])s.rbox("strut",.34,.13,.06,.015,2.5,.5,l*.12,0,0,-.17),s.tube("strut",[[2.2,.5,l*.06],[2.3,.45,l*.15],[2.62,.42,l*.15],[2.82,.5,l*.1]],.014,18,6),s.rbox("antenna",.2,.14,.08,.02,2.36,.72,l*.2);s.rbox("strut",.26,.09,.2,.02,2.56,.465,0,0,0,-.17);for(let l of[1,-1])s.rbox("strut",.3,.16,.09,.025,2.6,.66,l*.13,0,0,-.17),s.cyl("antenna",A(2.46,.6,l*.14),A(2.7,.56,l*.14),.04,.04,16),s.rbox("strut",.05,.42,.05,.01,2.78,.8,l*.18,0,0,.1)});let r=[["front",1.98,1.18,1],["rear",3.16,1.62,1]];for(let[s,o,a]of r){let l=s==="front";n(`seat_${s}`,{ex:[l?-.5:-.1,l?1.15:1.5,0],open:{cockpit:[0,l?.12:.18,0]}},c=>{c.rbox("armour",.05,.86,.5,.02,o+.32,a+.52,0,0,0,-.2),c.rbox("armour",.5,.05,.5,.02,o+.02,a+.1,0,0,0,-.08);for(let d of[1,-1])c.plate("armour",[[o-.2,a+.1],[o+.26,a+.08],[o+.42,a+.92],[o+.28,a+.9],[o+.14,a+.42],[o-.18,a+.28]],[],.02,()=>d*.25+.01);c.rbox("seat",.42,.09,.4,.04,o+.02,a+.17,0,0,0,-.08),c.rbox("seat",.08,.62,.4,.04,o+.25,a+.5,0,0,0,-.2),c.rbox("seat",.1,.17,.26,.04,o+.35,a+.92,0,0,0,-.2);for(let d of[1,-1])c.tube("wire",[[o+.3,a+.86,d*.07],[o+.2,a+.7,d*.09],[o+.17,a+.4,d*.1],[o+.1,a+.23,d*.06]],.014,16,5),c.cyl("steel",A(o+.22,a-.08,d*.18),A(o+.42,a+.8,d*.18),.014,.014,8);c.rbox("steel",.03,.06,.06,.01,o+.06,a+.235,0),c.n("seat harnesses"),c.n("seat rails",2)}),n(`panel_${s}`,{ex:[l?-.75:-.35,l?.95:1.3,0]},c=>{let d=o-.42,g=a+.46;c.rbox("dark",.16,.34,.8,.03,d,g,0,0,0,-.28),c.rbox("antenna",.24,.03,.82,.012,d+.02,g+.185,0,0,0,-.1);for(let x of[1,-1]){c.rbox("antenna",.02,.2,.2,.01,d+.085,g+.01,x*.2,0,0,-.28),c.rbox("screen",.01,.15,.15,.004,d+.098,g+.013,x*.2,0,0,-.28),c.n("displays");for(let f=0;f<5;f++)c.box("line",.006,.01,.014,d+.07,g-.09,x*.2+(f-2)*.034,0,0,-.28)}l&&(c.rbox("dark",.16,.24,.15,.03,d+.1,g+.06,0),c.cyl("lens",A(d+.185,g+.12,0),A(d+.2,g+.12,0),.05,.05,18)),c.tube("dark",[[o-.2,a-.02,0],[o-.22,a+.16,0],[o-.19,a+.32,0]],.017,10,8),c.rbox("dark",.05,.1,.05,.018,o-.185,a+.36,0,0,0,.2),c.tube("dark",[[o+.1,a+.06,.34],[o-.14,a+.2,.34]],.016,6,8),c.rbox("dark",.1,.05,.05,.015,o-.18,a+.225,.34,0,0,-.5);for(let x of[1,-1]){c.rbox("steel",.03,.12,.1,.01,o-.62,a+.1,x*.13,0,0,.4),c.cyl("steel",A(o-.62,a+.04,x*.13),A(o-.5,a-.04,x*.13),.012,.012,6),c.n("pedals"),c.rbox("dark",.7,.16,.13,.015,o,a+.18,x*.45),c.n("consoles");for(let f=0;f<6;f++)c.box(f%2?"line":"box",.07,.012,.09,o-.25+f*.1,a+.264,x*.45)}for(let x of[1,-1])c.tube("wire",[[d,g-.14,x*.3],[d+.02,a,x*.44],[o+.3,a-.02,x*.5]],.01,14),c.tube("hose",[[d,g-.12,x*.22],[d+.06,a+.04,x*.38],[o+.4,a+.02,x*.52]],.013,14);c.n("sticks"),c.n("collectives"),c.n("conduits",4),c.box("bay",1.02,.018,1.06,o+.02,a-.04,0)})}for(let s of[1,-1])n(`sidewall${s>0?"P":"S"}`,{ex:[-.2,.6,.7*s]},o=>{o.side=s;let a=(l,c,d=.045)=>A(l,c,Qi(l,c)-d);for(let[l,c,d]of[[[1.62,1.83],[2.2,1.89],.018],[[2.2,1.89],[3.9,1.985],.018],[[2.71,1.95],[2.7,2.8],.02],[[3.9,1.98],[3.9,2.82],.02],[[1.7,2.42],[2.7,2.81],.014],[[2.7,2.82],[3.9,2.83],.016],[[2.2,1.89],[2.68,2.22],.012]])o.cyl("rib",a(...l),a(...c),d,d,8);for(let[l,c,d,g]of[[2.95,2,.34,.12],[3.45,2.05,.3,.14],[1.55,1.84,.3,.1]]){let x=a(l,c,.1);o.rbox("dark",d,g,.07,.008,x.x,x.y,x.z,0,0,.05);for(let f=0;f<6;f++)for(let v of[-1,1])o.cyl("line",A(l+(f-2.5)*d*.15,c+v*g*.2,x.z+.034),A(l+(f-2.5)*d*.15,c+v*g*.2,x.z+.046),.008,.007,6)}o.cyl("steel",a(3,2.76,.07),a(3.55,2.5,.07),.012,.012,8),o.cyl("dark",a(3.55,2.5,.07),a(3.8,2.38,.07),.018,.018,10),o.tube("wire",[a(1.62,1.79,.1),a(2.1,1.84,.07),a(3,1.91,.06),a(3.85,1.95,.06)],.012,30),o.tube("hose",[a(2.4,1.86,.08),a(3.1,1.88,.08),a(3.8,1.9,.08)],.014,20),o.n("breaker panels",3),o.n("hatch struts")});n("screenWall",{ex:[-.3,1.2,0]},s=>{s.rbox("armour",.03,.7,.86,.01,2.62,1.72,0,0,0,-.12),s.shell("glass","glass",(o,a)=>A(2.66+o*.1,2.08+o*.66,(a*2-1)*.42),0,1,1,.01,.99,1,0)}),n("bulkhead",{ex:[0,0,0]},s=>{let o=a=>(a>1.9?Qi(3.66,a):.6)-.05;for(let a of[3.655,3.665])s.shell("bay","bay",(l,c)=>A(a,1+l*1.8,(c*2-1)*o(1+l*1.8)),0,1,12,0,1,1,0,a>3.66);for(let a of[-.3,0,.3])s.box("rib",.03,1.74,.03,3.685,1.88,a);for(let a of[1.3,1.7,2.1,2.5])s.box("rib",.03,.03,o(a)*2-.04,3.685,a,0)}),n("fuelF",{inside:!0,ex:[0,-1,.35]},s=>{s.rbox("tank",.72,.74,1,.09,4.06,1.4,0);for(let o of[3.86,4.26])s.box("armour",.04,.755,1.015,o,1.4,0);s.cyl("steel",A(4.06,1.77,.3),A(4.06,1.81,.3),.07,.07,18),s.tube("hose",[[4.06,1.5,.5],[4.1,1.3,.57],[4.4,1.15,.56],[4.6,1.2,.5]],.018,16),s.n("fuel hoses",2)}),n("magazine",{inside:!0,ex:[0,-1.25,0]},s=>{s.rbox("box",.86,.66,.92,.02,4.98,1.4,0);for(let o=0;o<6;o++)s.box("line",.012,.6,.93,4.6+o*.15,1.4,0)}),n("fuelA",{inside:!0,ex:[.25,-1,.35]},s=>{s.rbox("tank",.98,.8,.98,.1,5.98,1.28,0);for(let o of[5.7,6.26])s.box("armour",.04,.7,.86,o,1.26,0);s.cyl("steel",A(5.98,1.67,-.2),A(5.98,1.71,-.2),.07,.07,18),s.tube("hose",[[5.6,1.5,.46],[5.45,1.6,.5],[5.4,1.8,.4]],.018,14),s.tube("hose",[[6.4,1.4,.48],[6.7,1.6,.5],[6.9,1.78,.4]],.018,14),s.n("fuel hoses",4)}),n("aftBay",{inside:!0,ex:[.4,-.2,.8]},s=>{for(let[o,a,l,c,d]of[[6.86,1.12,.34,.3,"box"],[7.26,1.12,.36,.28,"dark"],[7.68,1.1,.36,.26,"box"],[6.9,1.48,.4,.26,"dark"],[7.36,1.46,.42,.26,"box"],[7.82,1.42,.3,.22,"dark"]]){s.rbox(d,l,c,.4,.014,o,a,.22);for(let g of[-.25,.05,.3])s.cyl("brass",A(o+g*l,a-.05,.42),A(o+g*l,a-.05,.445),.015,.013,8);s.box("line",l*.6,.02,.01,o,a+.07,.424)}s.n("aft boxes",6),s.tube("wire",[[6.7,1.3,.44],[7.2,1.29,.47],[7.9,1.26,.42],[8.6,1.2,.36],[10.5,1.06,.28],[12.5,.97,.2]],.014,60),s.tube("wire",[[6.7,1.27,.45],[7.5,1.26,.46],[9,1.15,.34],[11.9,1,.2]],.011,50),s.tube("line",[[6.6,.9,.36],[8.5,.92,.3],[11,.9,.22],[12.6,.88,.18]],.011,50),s.tube("line",[[6.6,.86,.36],[8.5,.885,.31],[11,.87,.225],[12.6,.85,.185]],.009,50),s.tube("head",[[5.7,1.98,.22],[8.2,1.48,.2],[10.6,1.3,.17],[12.4,1.14,.12]],.011,40),s.n("aft looms",4),s.n("control rods",2),s.n("bellcranks",6);for(let[o,a]of[[6.6,1.78],[7.7,1.57],[8.8,1.43],[9.9,1.34],[11,1.26],[12.1,1.16]])s.rbox("rib",.02,.09,.07,.006,o,a-.04,.2)}),n("apu",{inside:!0,ex:[.3,.75,-.6]},s=>{s.lathe("engine",[[0,0],[0,.09],[.05,.13],[.16,.14],[.18,.11],[.36,.13],[.4,.15],[.5,.12],[.52,0]],A(6.25,2.2,-.2),md,30),s.rbox("gearbox",.16,.2,.2,.03,6.2,2.16,-.2),s.cyl("hot",A(6.78,2.2,-.2),A(7.1,2.35,-.3),.07,.08,16),s.cyl("steel",A(5.5,2.3,-.1),A(6.12,2.2,-.18),.018,.018,10),s.tube("line",[[6.3,2.34,-.2],[6.5,2.4,-.12],[6.7,2.34,-.2]],.009,12),s.n("APU")}),n("coolers",{inside:!0,ex:[.2,.75,.5]},s=>{for(let o of[1,-1]){s.rbox("dark",.28,.24,.1,.012,5.72,2.52,o*.33);for(let a=0;a<9;a++)s.box("line",.006,.2,.008,5.61+a*.027,2.52,o*.383);s.tube("line",[[5.6,2.42,o*.33],[5.45,2.36,o*.34],[5.25,2.44,o*.36]],.013,12)}s.rbox("box",.36,.18,.26,.015,6.95,2.12,.2),s.cyl("line",A(6.36,2,.28),A(6.72,2,.28),.07,.07,18),s.tube("wire",[[5.6,1.96,.42],[6.4,1.94,.44],[7.4,1.88,.4]],.013,20),s.tube("line",[[5.6,1.93,.46],[6.5,1.91,.47],[7.6,1.8,.42]],.009,20),s.n("cooler lines",4)}),n("controls",{inside:!0,ex:[-.35,.6,.35]},s=>{for(let o of[.1,.22,.34])s.cyl("steel",A(3.84,1.95,o),A(3.94,2.82,o),.011,.011,8),s.cyl("steel",A(3.95,2.82,o),A(4.5,2.86,o*.9),.011,.011,8),s.rbox("head",.1,.07,.016,.006,3.94,2.83,o),s.n("control rods",2);s.tube("dark",[[3.82,2.2,-.3],[3.95,2.6,-.34],[4.2,2.85,-.3]],.05,16,10),s.rbox("box",.28,.3,.2,.02,4.1,2.15,.42),s.tube("wire",[[4.1,2.32,.46],[4.2,2.6,.48],[4.6,2.72,.42]],.011,14)})}var gd={nose:["nose","airframe"],cheek:["airframe"],canopy:[],mid:["drive","airframe"],boom:["drive","airframe"],engine:["engines","drive","airframe"],fin:["tail","drive","airframe"],wing:["airframe"],sill:["airframe"],blades:["drive"],mgb:["drive"],radome:["head","airframe"]},xd=["input","engine2","gears","mast","tailshaft","finshaft"],xy={head:["arm","blade","damper","derot","hub","link","mast","radar","radome","swash"],engines:["eng","exh","cowl","nac","ngb"],drive:["mgb","struts","input","g","tshaft","igb","finShaft","tgb","brake","ngb","eng","mast","tailMast"],cockpit:["seat_","panel_","screenWall","canopy","bulkhead"],nose:["turret","optics","pnvs","nose","gun"],tail:["tail","tgb","finShaft","igb"],airframe:["frames","belly_","hull_","wing","stab","gear","fuel","rack","aftBay","magazine","fin","boomEnd","house","spine","cheek","bulkhead"]},vy={drive:["gear","gun"],tail:["tailGear"]},Oa=(n,t)=>!!t&&xy[n].some(e=>t.startsWith(e))&&!(vy[n]||[]).some(e=>t.startsWith(e)),_y=A(4.96,1.9,0);function j0(n={}){let t=H0(n),e=new En,i=[],r={},s=(w,M,E)=>{let C=new dh(w);E(C);let I=z0(C,t.get);I.matrixAutoUpdate=!1,e.add(I);let P={name:w,g:I,ex:A(...M.ex||[0,0,0]),...M,exv:A(...M.ex||[0,0,0]),exl:A(...M.exl||[0,0,0]),rnd:i.length*.618%1};/^tshaft/.test(w)&&(P.under=["boom"]),/^(igb|finShaft)/.test(w)&&(P.under=["boom","fin"]),i.push(P),w&&(r[w]=P);let U=new Map;for(let N of[...I.children]){let B=N.userData.key.split("|")[1];B&&gd[B]&&B!==M.cut&&(U.has(B)||U.set(B,[]),U.get(B).push(N))}for(let[N,B]of U){let q=new En;q.name=I.name,q.matrixAutoUpdate=!1,q.add(...B),e.add(q),i.push({...P,g:q,cut:N,panel:!0})}return P};$0(s),Z0(s),J0(s),K0(s);let o=new Se(new ia(1.2,7.3,96,1),new be({transparent:!0,depthWrite:!1,side:He,toneMapped:!1,uniforms:{uA:{value:0},uPh:{value:0},uCone:{value:0},uInk:{value:new Nt("#33373a")}},vertexShader:"uniform float uCone; varying vec2 q; void main(){ q = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(q, length(q) * uCone, 1.0); }",fragmentShader:`uniform float uA, uPh; uniform vec3 uInk; varying vec2 q;
      void main(){ float r = length(q); float a = atan(q.x, -q.y); float d = mod(uPh - a, 1.5707963); float e = smoothstep(1.2, 2.2, r) * (1.0 - smoothstep(7.05, 7.3, r));
        gl_FragColor = vec4(uInk, uA * e * (0.05 + 0.26 * exp(-d * 3.4))); }`}));o.matrixAutoUpdate=!1,o.renderOrder=6,o.frustumCulled=!1,e.add(o);let a=[];for(let w of i)for(let M of w.g.children){let E=M.userData.key.split("|")[0];M.userData.cls=w.store?"store":w.blade&&cd(M.userData.key)==="blade"?"blade":cd(M.userData.key),M.userData.solid=M.material,M.userData.drive=/^(gearbox|steel|engine|hot|brass)/.test(E)&&(Oa("drive",w.name)||/^exh/.test(w.name)),M.userData.cls==="glass"&&(M.castShadow=!1,M.renderOrder=5),M.geometry.computeBoundingSphere(),a.push(M)}let l=t.all().filter(w=>/^(gearbox|engine|hot)$/.test(w.name)&&w.userData.u),c=G0(),d=new Jt,g=new Jt,x=A(),f={key:"false"},v=(w,M)=>Math.max(M.cut&&w!=="canopy"&&w!=="blades"?M.cut:0,...gd[w].map(E=>M.open[E]||0)),S=w=>{let M={...w.m,slew:w.slew||{az:0,el:0}},E=w.explode||0;for(let W of Object.keys(gd)){let L=v(W,w)*(1-od(.02,.2,E));t.set(W,"uDis",L),u[W]=L}for(let W of xd)t.set(W,"uWork",ee(Math.max(w.work?.[W]||0,w.work?.all||0))*ee(w.m.nr/20));let C=ee(w.xray||0)*.42*ee(w.m.nr/20);for(let W of l)W.userData.u.uWork.value=C;ph.uThermal.value=w.thermal||0,ph.uPower.value=ee(w.m.power/1970,0,1.2)*.85+ee(w.m.nr/100)*.15,ph.uNr.value=w.m.nr/100;let I=w.solo||null,P=!I&&E<.001&&!(w.xray>.02)&&!(w.cut>0)&&!Object.values(w.open).some(W=>W>0);for(let W of i){if(P&&W.inside){W.g.visible=!1;continue}if(W.under&&E<.001&&!(w.xray>.02)&&!I&&!W.under.some(Q=>u[Q]>.01)){W.g.visible=!1;continue}let L=od(W.rnd*.18,.82+W.rnd*.18,E);if(x.copy(W.exv).multiplyScalar(L),W.open)for(let Q in W.open){let it=w.open[Q]||0;if(it>0){let Tt=W.open[Q],lt=it*(1-L);x.x+=Tt[0]*lt,x.y+=Tt[1]*lt,x.z+=Tt[2]*lt}}if(d.makeTranslation(x.x,x.y+(W.dy||0),x.z),W.spins)for(let Q of W.spins){let it=(w.ph[Q.k]||0)*(Q.s??1)*(Q.mirror??1),Tt=Q.mirror===-1?A(Q.at.x,Q.at.y,-Q.at.z):Q.at;d.multiply(g.makeTranslation(Tt.x,Tt.y,Tt.z)).multiply(g.makeRotationAxis(Q.axis,it)).multiply(g.makeTranslation(-Tt.x,-Tt.y,-Tt.z))}if(x.copy(W.exl).multiplyScalar(L),W.openl)for(let Q in W.openl){let it=(w.open[Q]||0)*(1-L),Tt=W.openl[Q];x.x+=Tt[0]*it,x.y+=Tt[1]*it,x.z+=Tt[2]*it}if(x.lengthSq()>0&&d.multiply(g.makeTranslation(x.x,x.y,x.z)),W.tilt){let Q=(w.open[W.tilt.sys]||0)*(1-L);if(Q>0){let it=W.tilt.at;d.multiply(g.makeTranslation(...it)).multiply(g.makeRotationAxis(A(...W.tilt.axis),W.tilt.deg*Q*Math.PI/180)).multiply(g.makeTranslation(-it[0],-it[1],-it[2]))}}W.local&&d.multiply(W.local(M)),W.g.matrix.copy(d),W.g.matrixWorldNeedsUpdate=!0;let k=W.cut&&u[W.cut]||0;W.g.visible=k<.985&&!(I?.hide&&!Oa(I.sys,W.name));let z=k<.4;if(W.cast!==z){W.cast=z;for(let Q of W.g.children)Q.castShadow=z&&!Q.userData.noShadow&&!["glass","blade"].includes(Q.userData.cls)}}let U=I&&!I.hide?I.sys:"",N=(w.xray||0)>.02||!!U;if(N+U!==f.key){f.key=N+U;for(let W of a){W.visible=!N||(U?Oa(U,W.parent.name):W.userData.drive)||W.userData.cls!=="in"||Oa("head",W.parent.name);let L=U?Oa(U,W.parent.name):W.userData.drive;W.material=N&&!L?c:W.userData.solid,W.renderOrder=N&&!L?8:W.userData.cls==="glass"?5:0,W.receiveShadow=y}}c.uniforms.uA.value=Math.max(w.xray||0,U?.8:0),c.uniforms.uF.value=U?0:ee(1-(w.xray||0)*1.15)**1.5;let B=w.m.disc;o.visible=!!B&&E<.001&&w.m.nr>3,B&&(o.material.uniforms.uA.value=ee(w.m.nr/100)**1.4,o.material.uniforms.uPh.value=B.a%(Math.PI*2),o.material.uniforms.uCone.value=Math.tan((3.4*ee(w.m.lift)-1.2*(1-ee(w.m.lift)))*Math.PI/180),o.matrix.makeTranslation(di.x,di.y+fd+.03,di.z).multiply(g.makeRotationFromEuler(new an(-B.r,0,B.f))).multiply(g.makeRotationX(-Math.PI/2)),o.matrixWorldNeedsUpdate=!0);let q=w.flight||{x:0,y:0,z:0,yaw:0,pitch:0,roll:0},Y=Math.PI/180;e.matrixAutoUpdate=!1,e.matrix.makeTranslation(q.x,q.y,q.z).multiply(g.makeRotationFromEuler(new an(-(q.roll||0)*Y,(q.yaw||0)*Y,(q.pitch||0)*Y,"YZX"))).multiply(g.makeTranslation(-_y.x,0,0)),e.matrixWorldNeedsUpdate=!0},u={},h=a.reduce((w,M)=>w+(M.geometry.index?M.geometry.index.count:0)/3,0),p=(w,M,E=A())=>{let C=r[w]||i.find(I=>I.name&&I.name.startsWith(w));return C?(e.updateMatrixWorld(),E.set(...M).applyMatrix4(C.g.matrixWorld)):null},m=w=>{for(let M of a){let E=M.userData.lod,C=0;for(let[I,P]of E){if(I<w)break;C=P}M.userData.drawN=w>0?C:1/0,M.geometry.setDrawRange(0,M.userData.drawN),M.userData.empty=w>0&&C===0}},_=w=>{for(let M of a){let E=M.userData.lod,C=0;for(let[I,P]of E){if(I<w)break;C=P}M.userData.noShadow=w>0&&C===0,M.userData.shadowN=w>0?C:0,M.onBeforeShadow=w>0?()=>{M.geometry.setDrawRange(0,C)}:()=>{},M.onAfterShadow=w>0?()=>{M.geometry.setDrawRange(0,M.userData.drawN??1/0)}:()=>{}}for(let M of i)M.cast=void 0},y=!0;return{root:e,blur:o,nodes:i,byName:r,meshes:a,mats:t,pose:S,anchor:p,ghost:c,setDetail:m,setShadowDetail:_,setLite:(w,M=!0)=>{y=M;for(let E of a){E.userData.full??=E.userData.solid;let C=w?t.lite(E.userData.full):E.userData.full;E.userData.solid=C}f.key=""},stats:{tris:h,meshes:a.length,nodes:i.length,small:k0()}}}var ao={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Rn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},yy=new Ss(-1,1,1,-1,0,1),vd=class extends me{constructor(){super(),this.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Wt([0,2,0,0,2,0],2))}},by=new vd,Ps=class{constructor(t){this._mesh=new Se(by,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,yy)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var xh=class extends Rn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof be?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Jn.clone(t.uniforms),this.material=new be({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ps(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ba=class extends Rn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let r=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},vh=class extends Rn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var _h=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new ut);this._width=i.width,this._height=i.height,e=new Ve(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:nn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xh(ao),this.copyPass.material.blending=Ge,this.timer=new fa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let r=0,s=this.passes.length;r<s;r++){let o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ba!==void 0&&(o instanceof Ba?i=!0:o instanceof vh&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ut);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ka={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ut},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Jt},cameraProjectionMatrixInverse:{value:new Jt},cameraWorldMatrix:{value:new Jt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new F(-1,-1,-1)},sceneBoxMax:{value:new F(1,1,1)}},vertexShader:`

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
		}`},za={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},yh={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Q0(n=5){let t=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),e=My(t),i=e.length,r=new Uint8Array(i*4);for(let o=0;o<i;++o){let a=e[o],l=2*Math.PI*a/i,c=new F(Math.cos(l),Math.sin(l),0).normalize();r[o*4]=(c.x*.5+.5)*255,r[o*4+1]=(c.y*.5+.5)*255,r[o*4+2]=127,r[o*4+3]=255}let s=new Ei(r,t,t);return s.wrapS=Ln,s.wrapT=Ln,s.needsUpdate=!0,s}function My(n){let t=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),e=t*t,i=Array(e).fill(0),r=Math.floor(t/2),s=t-1;for(let o=1;o<=e;){if(r===-1&&s===t?(s=t-2,r=0):(s===t&&(s=0),r<0&&(r=t-1)),i[r*t+s]!==0){s-=2,r++;continue}else i[r*t+s]=o++;s++,r--}return i}var Va={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:_d(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ut},cameraProjectionMatrixInverse:{value:new Jt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function _d(n,t,e){let i=Sy(n,t,e),r="vec3[SAMPLES](";for(let s=0;s<n;s++){let o=i[s];r+=`vec3(${o.x}, ${o.y}, ${o.z})${s<n-1?",":")"}`}return r}function Sy(n,t,e){let i=[];for(let r=0;r<n;r++){let s=2*Math.PI*t*r/n,o=Math.pow(r/(n-1),e);i.push(new F(Math.cos(s),Math.sin(s),o))}return i}var bh=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let i,r,s,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,l=Math.floor(t+a),c=Math.floor(e+a),d=(3-Math.sqrt(3))/6,g=(l+c)*d,x=l-g,f=c-g,v=t-x,S=e-f,u,h;v>S?(u=1,h=0):(u=0,h=1);let p=v-u+d,m=S-h+d,_=v-1+2*d,y=S-1+2*d,b=l&255,w=c&255,M=this.perm[b+this.perm[w]]%12,E=this.perm[b+u+this.perm[w+h]]%12,C=this.perm[b+1+this.perm[w+1]]%12,I=.5-v*v-S*S;I<0?i=0:(I*=I,i=I*I*this._dot(this.grad3[M],v,S));let P=.5-p*p-m*m;P<0?r=0:(P*=P,r=P*P*this._dot(this.grad3[E],p,m));let U=.5-_*_-y*y;return U<0?s=0:(U*=U,s=U*U*this._dot(this.grad3[C],_,y)),70*(i+r+s)}noise3d(t,e,i){let r,s,o,a,c=(t+e+i)*.3333333333333333,d=Math.floor(t+c),g=Math.floor(e+c),x=Math.floor(i+c),f=1/6,v=(d+g+x)*f,S=d-v,u=g-v,h=x-v,p=t-S,m=e-u,_=i-h,y,b,w,M,E,C;p>=m?m>=_?(y=1,b=0,w=0,M=1,E=1,C=0):p>=_?(y=1,b=0,w=0,M=1,E=0,C=1):(y=0,b=0,w=1,M=1,E=0,C=1):m<_?(y=0,b=0,w=1,M=0,E=1,C=1):p<_?(y=0,b=1,w=0,M=0,E=1,C=1):(y=0,b=1,w=0,M=1,E=1,C=0);let I=p-y+f,P=m-b+f,U=_-w+f,N=p-M+2*f,B=m-E+2*f,q=_-C+2*f,Y=p-1+3*f,W=m-1+3*f,L=_-1+3*f,k=d&255,z=g&255,Q=x&255,it=this.perm[k+this.perm[z+this.perm[Q]]]%12,Tt=this.perm[k+y+this.perm[z+b+this.perm[Q+w]]]%12,lt=this.perm[k+M+this.perm[z+E+this.perm[Q+C]]]%12,ot=this.perm[k+1+this.perm[z+1+this.perm[Q+1]]]%12,G=.6-p*p-m*m-_*_;G<0?r=0:(G*=G,r=G*G*this._dot3(this.grad3[it],p,m,_));let tt=.6-I*I-P*P-U*U;tt<0?s=0:(tt*=tt,s=tt*tt*this._dot3(this.grad3[Tt],I,P,U));let ht=.6-N*N-B*B-q*q;ht<0?o=0:(ht*=ht,o=ht*ht*this._dot3(this.grad3[lt],N,B,q));let At=.6-Y*Y-W*W-L*L;return At<0?a=0:(At*=At,a=At*At*this._dot3(this.grad3[ot],Y,W,L)),32*(r+s+o+a)}noise4d(t,e,i,r){let s=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,d,g,x,f,v,S=(t+e+i+r)*l,u=Math.floor(t+S),h=Math.floor(e+S),p=Math.floor(i+S),m=Math.floor(r+S),_=(u+h+p+m)*c,y=u-_,b=h-_,w=p-_,M=m-_,E=t-y,C=e-b,I=i-w,P=r-M,U=E>C?32:0,N=E>I?16:0,B=C>I?8:0,q=E>P?4:0,Y=C>P?2:0,W=I>P?1:0,L=U+N+B+q+Y+W,k=o[L][0]>=3?1:0,z=o[L][1]>=3?1:0,Q=o[L][2]>=3?1:0,it=o[L][3]>=3?1:0,Tt=o[L][0]>=2?1:0,lt=o[L][1]>=2?1:0,ot=o[L][2]>=2?1:0,G=o[L][3]>=2?1:0,tt=o[L][0]>=1?1:0,ht=o[L][1]>=1?1:0,At=o[L][2]>=1?1:0,ft=o[L][3]>=1?1:0,Lt=E-k+c,Yt=C-z+c,st=I-Q+c,ct=P-it+c,dt=E-Tt+2*c,pt=C-lt+2*c,xt=I-ot+2*c,Ft=P-G+2*c,Ot=E-tt+3*c,Xt=C-ht+3*c,Zt=I-At+3*c,O=P-ft+3*c,ce=E-1+4*c,ne=C-1+4*c,D=I-1+4*c,T=P-1+4*c,X=u&255,$=h&255,et=p&255,gt=m&255,yt=a[X+a[$+a[et+a[gt]]]]%32,nt=a[X+k+a[$+z+a[et+Q+a[gt+it]]]]%32,at=a[X+Tt+a[$+lt+a[et+ot+a[gt+G]]]]%32,Mt=a[X+tt+a[$+ht+a[et+At+a[gt+ft]]]]%32,zt=a[X+1+a[$+1+a[et+1+a[gt+1]]]]%32,bt=.6-E*E-C*C-I*I-P*P;bt<0?d=0:(bt*=bt,d=bt*bt*this._dot4(s[yt],E,C,I,P));let _t=.6-Lt*Lt-Yt*Yt-st*st-ct*ct;_t<0?g=0:(_t*=_t,g=_t*_t*this._dot4(s[nt],Lt,Yt,st,ct));let kt=.6-dt*dt-pt*pt-xt*xt-Ft*Ft;kt<0?x=0:(kt*=kt,x=kt*kt*this._dot4(s[at],dt,pt,xt,Ft));let Vt=.6-Ot*Ot-Xt*Xt-Zt*Zt-O*O;Vt<0?f=0:(Vt*=Vt,f=Vt*Vt*this._dot4(s[Mt],Ot,Xt,Zt,O));let jt=.6-ce*ce-ne*ne-D*D-T*T;return jt<0?v=0:(jt*=jt,v=jt*jt*this._dot4(s[zt],ce,ne,D,T)),27*(d+g+x+f+v)}_dot(t,e,i){return t[0]*e+t[1]*i}_dot3(t,e,i,r){return t[0]*e+t[1]*i+t[2]*r}_dot4(t,e,i,r,s){return t[0]*e+t[1]*i+t[2]*r+t[3]*s}};var lo=class n extends Rn{constructor(t,e,i=512,r=512,s,o,a){super(),this.width=i,this.height=r,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Q0(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Ve(this.width,this.height,{type:nn,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new be({defines:Object.assign({},ka.defines),uniforms:Jn.clone(ka.uniforms),vertexShader:ka.vertexShader,fragmentShader:ka.fragmentShader,blending:Ge,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new la,this.normalMaterial.blending=Ge,this.pdMaterial=new be({defines:Object.assign({},Va.defines),uniforms:Jn.clone(Va.uniforms),vertexShader:Va.vertexShader,fragmentShader:Va.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new be({defines:Object.assign({},za.defines),uniforms:Jn.clone(za.uniforms),vertexShader:za.vertexShader,fragmentShader:za.fragmentShader,blending:Ge}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new be({uniforms:Jn.clone(ao.uniforms),vertexShader:ao.vertexShader,fragmentShader:ao.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:ga,blendDst:Gs,blendEquation:Zn,blendSrcAlpha:ma,blendDstAlpha:Gs,blendEquationAlpha:Zn}),this.blendMaterial=new be({uniforms:Jn.clone(yh.uniforms),vertexShader:yh.vertexShader,fragmentShader:yh.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Wr,blendSrc:ga,blendDst:Gs,blendEquation:Zn,blendSrcAlpha:ma,blendDstAlpha:Gs,blendEquationAlpha:Zn}),this._fsQuad=new Ps(null),this._originalClearColor=new Nt,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new Ti,this.depthTexture.format=Ci,this.depthTexture.type=Ts,this.normalRenderTarget=new Ve(this.width,this.height,{minFilter:ze,magFilter:ze,type:nn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let i=this.normalTexture?1:0,r=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.defines.DEPTH_SWIZZLING=r,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.defines.DEPTH_SWIZZLING=r,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=_d(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case n.OUTPUT.Off:break;case n.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Ge,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Ge,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Ge,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Ge,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Ge,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,i,r,s){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,r!=null&&(t.setClearColor(r),t.setClearAlpha(s||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,i,r,s){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,r=e.clearColor||r,s=e.clearAlpha||s,r!=null&&(t.setClearColor(r),t.setClearAlpha(s||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,e.push(i))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new bh,i=t*t*4,r=new Uint8Array(i);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=o,c=a;r[(o*t+a)*4]=(e.noise(l,c)*.5+.5)*255,r[(o*t+a)*4+1]=(e.noise(l+t,c)*.5+.5)*255,r[(o*t+a)*4+2]=(e.noise(l,c+t)*.5+.5)*255,r[(o*t+a)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let s=new Ei(r,t,t,pn,fn);return s.wrapS=Ln,s.wrapT=Ln,s.needsUpdate=!0,s}};lo.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Ha={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Mh=class extends Rn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Jn.clone(Ha.uniforms),this.material=new Fr({name:Ha.name,uniforms:this.uniforms,vertexShader:Ha.vertexShader,fragmentShader:Ha.fragmentShader}),this._fsQuad=new Ps(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},he.getTransfer(this._outputColorSpace)===ye&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===xa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===va?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===_a?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ya?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ma?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ws?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ba&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Sh=class extends Rn{constructor(t,e,i=null,r=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Nt}render(t,e,i){let r=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=r}};var Ks=9.80665,Ce=Math.PI/180,co=1.35582,Js=.3048,yd=.514444,xe=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Li=(n,t,e)=>n+(t-n)*e,rn=(n,t,e)=>{let i=xe((e-n)/(t-n));return i*i*(3-2*i)},ho=n=>Math.atan2(Math.sin(n),Math.cos(n)),ep=289/60*2*Math.PI,wy=Math.PI*fe.R*fe.R,np=1970*745.7/ep,K={G:Ks,om0:ep,mass:fe.weight/Ks,Ixx:6852*co,Iyy:37961*co,Izz:38260*co,J:5630+2*.062*co*(fe.engineOut/289)**2,tiltIn:1.483/32.174,stickIn:4.5,mBeta:.2353/(1.483/32.174)*37961*co,lagLon:.0883,lagLat:.1206,lagPed:.0795,lagCol:.0611,Mq:[-.4192,-1.12],Lp:[-1.828,-3.68],Nr:[-.2702,-.482],Nv:[.003008/Js,.0063/Js],Lv:[-.004247/Js,-.0097/Js],Mu:8443e-7/Js,Xu:-.02,pedalN:.4943*38260*co/9.07,pedalIn:2.7,pedalHover:-.54,arm:9.07,finH:1.4,fin:1.9,stabM:8.3,flat:33.8*Js*Js,side:14,top:12,attHover:5.5*Ce,engineMax:2*1800*745.7,engineLag:.45,startTorque:25500,cgH:1.6,strut:.13,hubH:3.73,wheels:[[1.09,1.015],[1.09,-1.015],[-9.5,0]],Jr:5630,ringUp:1.2,ringDown:.8,shudder:3.4,swallow:.85,lowNr:.93,glide:36,auto:{A:6.4,B:5.9,C:12.4,U:12.9,P:22,DEC:5.7,H:8,F:5,FF:18.5,GP:9,GI:148,L:5.5,O:1.7,V:38,Z:1.27,FH:34.5,FW:5,NF:.86,KP:171,KI:34.5,KD:50,NG:1.04},ngIdle:.63,ngStart:1.9,ngUp:.5,ngDown:5.5,trim:4,roll:.02,grip:.7,hardLanding:2.4,wind:1.8,gust:.9};K.trimTr=-bd()*K.finH/K.mBeta;function bd(){return np/K.arm}var ip=K.wheels.map(([n])=>(n>0?9.5/10.59/2:1.09/10.59)*fe.weight),tp=ip.map(n=>n/K.strut),Ey=ip.map(n=>1.3*Math.sqrt(n/K.strut*(n/Ks))),sp=(n,t,e=1)=>{let i=(.35+.65*rn(0,12,t))*e,r=K.gust*(.5*Math.sin(n*.43)+.3*Math.sin(n*.97+1.3)+.2*Math.sin(n*2.1+4)),s=.6+.35*Math.sin(n*.11);return[-(K.wind+r)*Math.cos(s)*i,-(K.wind+r)*Math.sin(s)*i]},js=(n={})=>({t:0,n:0,e:0,h:K.cgH,vn:0,ve:0,vh:0,psi:0,th:0,ph:0,p:0,q:0,r:0,vrs:0,om:0,qe:0,ng:0,hit:0,hits:0,gov:0,lam:0,start:0,coll:0,collL:0,tf:-K.attHover,tr:0,ped:0,power:0,torque:0,thrust:0,ground:1,light:1,agl:0,ext:0,va:0,warn:"",stop:"",land:0,sas:{uc:0,vc:0,iu:0,iv:0,psi:0,ir:0,hold:null,alt:null},lon:0,lat:0,pdl:0,...n}),rp=(n={})=>js({om:K.om0,start:1,qe:45e3,ng:.85,ground:0,light:0,h:K.cgH+K.strut+(n.agl??15),agl:15,coll:62,collL:62,lam:.057,th:K.attHover,tf:0,ped:K.pedalHover/K.pedalIn,thrust:fe.weight,mq:np,tail:bd(),ph:-3*Ce,...n,sas:{...js().sas,ic:n.coll??62,psi:n.psi??0,...n.sas}}),Ga=(n={})=>({coll:0,lever:null,brk:null,climb:0,lon:0,lat:0,ped:0,power:0,assist:!0,wind:1,...n}),Ty=(n,t)=>{if(n>-.2||t>=.95)return{in:0,more:0};let e=1-(t/.95)**2,i=-.975+.525*e**.2,r=-.975-.525*e**1.5,s=-2+(r+1.5),o=Math.sqrt(1-(t/.95)**6),a=1-rn(0,1,(r-n)/(r-s));return{in:rn(0,1,(n+.2)/(i+.2))*a*o,more:Li(.05,.75,xe((i-n)/Math.max(.05,i-r)))*a*o}};function Ay(n,t,e,i,r,s,o,a){let l=Math.max(n*fe.R,25),c=fe.hoverPitch*Ce*t/fe.hoverCollective,d=Math.min(.45,Math.hypot(i,r)/l),g=xe(s/l,-.25,.25),f=fe.sigmaA/6*(c*(1+1.5*d*d)-1.5*(e+g));f=xe(f,-.003,.0135);let v=Math.sqrt(Math.abs(f)/2),S=Math.max(Math.hypot(d,e+g),.5*v,.001),u=(fe.R/(4*Math.max(o,2.5)))**2/(1+(d/Math.max(v,.01))**2),h=Ty(g/Math.max(v,.012),d/Math.max(v,.012)),p=f/(2*S)*(1-u)+a*(h.more*v+K.swallow*Math.max(0,c-.8*fe.hoverPitch*Ce)),m=.212/(Math.max(S,.03)*Math.max(n,6)),_=fe.rho*wy*(n*fe.R)**2,y=116e-6*(1+4.65*d*d)+1.475*f*e+f*g;return{thrust:_*f,torque:_*fe.R*y,want:p,tau:m,ring:h.in*(1-rn(.02,.06,u))}}function Ry(n,t,e,i){let r=K.auto,s={...n.sas},o=Math.cos(n.psi),a=Math.sin(n.psi),l=n.vn*o+n.ve*a,c=-n.vn*a+n.ve*o,d=!n.ground,g=rn(9,17,l),x=Math.abs(t.lon)>.03||Math.abs(t.lat)>.03,f=(k,z,Q)=>k+xe(z-k,-Q*e,Q*e),v=t.lon*(t.lon>0?36:8),S=t.lat*8*(1-g);if(x||s.hold&&Math.hypot(s.hold[0]-n.n,s.hold[1]-n.e)>8?s.hold=null:(!d||!s.hold&&Math.hypot(s.uc,s.vc)<.1&&Math.hypot(l,c)<.8)&&(s.hold=[n.n,n.e]),s.uc=f(s.uc,v,v>s.uc?2:1.5),s.vc=f(s.vc,S,2.4),s.hold){let k=s.hold[0]-n.n,z=s.hold[1]-n.e;v=xe(.55*(k*o+z*a),-1.5,1.5),S=xe(.55*(-k*a+z*o),-1.5,1.5)}else v=s.uc,S=s.vc;d||(s.uc=s.vc=s.iu=s.iv=0);let u=v-l,h=S-c;d&&(Math.abs(u)<1.5&&(s.iu=xe(s.iu+.22*u*e,-1.8,1.8)),Math.abs(h)<1.5&&(s.iv=xe(s.iv+.22*h*e*(1-g),-1.2,1.2)),s.iv*=1-g*1.5*e);let p=!t.power&&d,m=n.h-K.cgH-K.strut;s.fh=p?Math.max(s.fh||0,r.FH*Math.max(1,-n.vh/r.V)):0;let _=p?rn(s.fh,s.fh-r.FW,m):0,y=p?Math.max(rn(r.A,r.B,m),_*rn(r.U+3,r.U-1,l)):0,b=-(i.tail+i.fin)/Math.max(n.thrust,fe.weight*.6),w=xe(K.attHover-(.85*u+s.iu)/Ks,-13*Ce,16*Ce);p&&(w=Li(xe(K.attHover-3*Ce-.022*(K.glide-l),-(14+7*rn(22,10,l))*Ce,12*Ce),r.P*Ce*rn(4,14,l)+4*Ce,_),w=Li(w,r.L*Ce,y)-t.lon*12*Ce,s.hold=null,s.uc=l,s.iu=0);let M=t.lat*28*Ce*g,E=xe(b+M+(.85*h*(1-g)+s.iv)/Ks,-31*Ce,31*Ce),C=1-rn(.12,.5,n.light),I=Li(n.th-K.attHover+.4*n.q,-(6.2*(w-n.th)-3.6*n.q)*(K.Iyy/K.mBeta),C),P=Li(b-.5*n.ph-.25*n.p,(9*(E-n.ph)-3.4*n.p)*(K.Ixx/K.mBeta),C),U=xe(I/(K.tiltIn*K.stickIn),-1,1),N=xe((P-K.trimTr)/(K.tiltIn*K.stickIn),-1,1),B=Ks*Math.tan(n.ph-b)/Math.max(l,9)*g*rn(2*Ce,5*Ce,Math.abs(n.ph-b)),q=d?t.ped*.52+B:0;s.psi=d?ho(s.psi+q*e):n.psi,Math.abs(ho(s.psi-n.psi))>.5&&(s.psi=ho(n.psi+.5*Math.sign(ho(s.psi-n.psi))));let Y=3.2*ho(s.psi-n.psi)+3*(q-n.r),W=xe((Y*K.Izz-i.yaw)/(K.pedalN*K.pedalIn*K.arm)/Math.max(.4,(n.om/K.om0)**2),-1,1),L=n.coll;if(t.lever!==null){Math.abs(t.lever-(s.lref??-99))>.8?(s.lref=t.lever,s.still=0,s.alt=null):s.still=(s.still??0)+e,!n.ground&&s.alt===null&&s.still>.6&&Math.abs(n.vh)<.4&&(s.alt=n.h,s.hi=0);let k=s.alt===null?0:s.alt-n.h;s.hi=s.alt===null?0:xe((s.hi??0)+1.2*k*e,-K.trim,K.trim),L=t.lever+(n.ground?0:xe(5*k+s.hi-(s.alt===null?1.5:6)*n.vh,-K.trim,K.trim)),s.ic=L}else if(n.ground)s.alt=null,L+=(t.climb>.05?16*t.climb*(n.light>.3?1:.45):-22)*e;else{if(p){let z=n.om/K.om0,Q=Math.max(0,-n.vh);s.ig=xe((s.ig??22)+r.KI*(z-r.NG)*e,0,45);let it=r.KD*((n.om-(s.om??n.om))/Math.max(e,.001))/K.om0;s.om=n.om;let Tt=ht=>xe(s.ig+r.KP*(z-ht)+it,0,80);(m<r.C||_>.9&&l<r.U||_>.5&&z<.9)&&(s.cu||(s.ci=Math.max(n.coll,r.FF),s.d0=Q),s.cu=1);let lt=Math.sqrt(.25+2*r.DEC*Math.max(0,m-r.O)),ot=Math.sqrt(.2+2*r.H*Math.max(0,m-r.F)),G=Q-Math.min(lt,s.d0+r.Z);s.cu&&(s.ci=xe(s.ci+r.GI*G*e,0,100));let tt=s.cu?s.ci/Math.max(.4,z)+r.GP*G:Li(Tt(r.NG),xe(s.ig+20+12*(Q-ot),0,Tt(r.NF)),_);return{sas:s,lon:U,lat:N,ped:W,coll:xe(tt+t.climb*25,0,100)}}s.om=n.om,s.cu=0,s.ig=22;let k=t.climb*Math.min(t.climb<0?3+4*rn(25,60,n.agl):3,.9+.4*n.agl);Math.abs(t.climb)>.04?s.alt=null:(s.alt===null&&Math.abs(n.vh)<.6&&(s.alt=n.h),s.alt!==null&&(k=xe(.9*(s.alt-n.h),-1.2,1.2))),k=Math.max(k,-(.45+.45*n.agl)),s.ic=(n.sas.ic??n.coll)+7*(k-n.vh)*e,s.ic=xe(s.ic,8,96),L=s.ic+10*(k-n.vh)}return n.ground&&(s.ic=L),t.lever===null&&(s.lref=null),{sas:s,lon:U,lat:N,ped:W,coll:xe(L,0,100)}}function Cy(n,t,e){if(n.stop)return n;let i=n.t+e,r=n.om/K.om0,s=Math.cos(n.psi),o=Math.sin(n.psi),a=Math.cos(n.th),l=Math.sin(n.th),c=Math.cos(n.ph),d=Math.sin(n.ph),g=[[a*s,d*l*s-c*o,c*l*s+d*o],[a*o,d*l*o+c*s,c*l*o-d*s],[-l,d*a,c*a]],x=(vt,St,ie)=>[g[0][0]*vt+g[1][0]*St+g[2][0]*ie,g[0][1]*vt+g[1][1]*St+g[2][1]*ie,g[0][2]*vt+g[1][2]*St+g[2][2]*ie],f=(vt,St,ie)=>[g[0][0]*vt+g[0][1]*St+g[0][2]*ie,g[1][0]*vt+g[1][1]*St+g[1][2]*ie,g[2][0]*vt+g[2][1]*St+g[2][2]*ie],v=sp(i,n.agl,t.wind),[S,u,h]=x(n.vn-v[0],n.ve-v[1],-n.vh),p=Math.hypot(S,u,h),m=xe(Math.hypot(S,u)/(60*yd),0,1.3),_=([vt,St])=>Li(vt,St,m),y=bd(),b=vt=>(y-K.pedalN*(vt*K.pedalIn-K.pedalHover))*r*r,w=K.fin*S*Math.abs(S),M=n.mq??0,E=t.lon,C=t.lat,I=t.ped,P=t.coll,U=n.sas;if(t.assist){let vt=M-K.arm*(b(0)+w)+K.Izz*(_(K.Nv)*u),St=Ry(n,t,e,{tail:n.tail??0,fin:w,yaw:vt});({lon:E,lat:C,coll:P,sas:U}=St),I=St.ped}else U={...n.sas,uc:0,vc:0,iu:0,iv:0,psi:n.psi,hold:null,alt:null,ic:n.coll};n.ground&&r<.9&&(P=0);let N=t.power?60:140;P=n.coll+xe(P-n.coll,-N*e,N*e);let B=(vt,St,ie)=>vt+(St-vt)*(1-Math.exp(-e/ie)),q=B(n.collL,P,K.lagCol),Y=B(n.ped,I,K.lagPed),W=K.tiltIn*K.stickIn,L=B(n.tf,E*W-K.Mu*K.Iyy/K.mBeta*S,K.lagLon),k=B(n.tr,C*W+K.trimTr,K.lagLat),Q=[L+K.attHover,k,-1],it=Math.hypot(...Q);Q.forEach((vt,St)=>{Q[St]=vt/it});let Tt=S*Q[0]+u*Q[1]+h*Q[2],lt=n.h-K.cgH+K.hubH,ot=Ay(n.om,q,n.lam,S-Tt*Q[0],u-Tt*Q[1],Tt,lt,n.vrs),G=B(n.lam,ot.want,ot.tau),tt=ot.ring*rn(.1,.25,n.qe*n.om/K.engineMax),ht=B(n.vrs,tt,tt>n.vrs?K.ringUp:K.ringDown),At=n.start,ft=n.gov,Lt=0;if(t.power){At=r>.96?Math.min(1,At+e/1.5):At,ft=xe(ft+(1-r)*6e4*e*(At>0?1:0),-12e3,45e3);let vt=Math.min(K.engineMax/Math.max(n.om,8),13e4);Lt=xe(ot.torque+(1-r)*42e4+ft,0,At>0?Li(K.startTorque,vt,At):Math.min(K.startTorque,vt))}else At=0,ft=0;let Yt=B(n.qe,Lt,K.engineLag),st=t.power?K.ngIdle+(1-K.ngIdle)*xe(Yt*n.om/K.engineMax):0,ct=B(n.ng,st,st>n.ng?n.ng<K.ngIdle?K.ngStart:K.ngUp:t.power?K.ngUp:K.ngDown),dt=!t.power&&n.ground&&r<.5?5200:0,pt=Math.max(0,n.om+(Yt-ot.torque-(n.om>0?dt+150:0))/(t.power?K.J:K.Jr)*e),xt=b(Y),Ft=vt=>-.5*fe.rho*vt*p,Ot=ot.thrust*Q[0]+Ft(K.flat)*S+K.mass*K.Xu*S*r,Xt=ot.thrust*Q[1]+Ft(K.side)*u+xt+w,Zt=ot.thrust*Q[2]+Ft(K.top)*h,O=K.mBeta*k*(ot.thrust/fe.weight)+K.Ixx*(_(K.Lp)*n.p+_(K.Lv)*u)*r+xt*K.finH,ce=-K.mBeta*L*(ot.thrust/fe.weight)+K.Iyy*_(K.Mq)*n.q*r+K.stabM*S*Math.abs(S),ne=ot.torque-K.arm*(xt+w)+K.Izz*(_(K.Nr)*n.r+_(K.Nv)*u);if(ht>.01){let vt=ht*K.shudder;O+=vt*K.Ixx*Math.sin(i*13.1),ce+=vt*.6*K.Iyy*Math.sin(i*10.3+1),Zt+=vt*.5*K.mass*Math.sin(i*16.7+2)}let D=0,T=!1,X=0,$=1e4;K.wheels.forEach(([vt,St],ie)=>{let pe=K.cgH+K.strut,Nn=f(vt,St,pe),Sn=n.h-Nn[2];$=Math.min($,Sn),ie<2&&(X+=xe(Sn/K.strut+1)/2);let Mo=f(n.q*pe-n.r*St,n.r*vt-n.p*pe,n.p*St-n.q*vt),Uh=-n.vh+Mo[2];if(Sn>=0)return;let rr=-Sn,mi=tp[ie]*rr+(rr>.2?tp[ie]*6*(rr-.2):0)+Ey[ie]*Uh;if(mi<=0)return;mi=Math.min(mi,fe.weight*4),T=!0,D+=mi/fe.weight;let zi=n.vn+Mo[0],gi=n.ve+Mo[1],Vi=xi=>-xi*mi/(Math.hypot(zi,gi)+.12),ni=Vi(K.grip)*zi,Ns=Vi(K.grip)*gi,or=t.brk?0:rn(1,3,Math.abs(zi*s+gi*o));if(or){let xi=zi*s+gi*o,ar=-zi*o+gi*s,vi=Vi(Li(K.grip,.16,or))*xi,ls=Vi(ie<2?K.grip:Li(K.grip,K.roll,or))*ar;ni=vi*s-ls*o,Ns=vi*o+ls*s}if(t.brk){let xi=zi*s+gi*o,ar=-zi*o+gi*s,vi=Vi(K.roll+(ie<2?(K.grip-K.roll)*t.brk[St>0?1:0]:0))*xi,ls=Vi(ie<2?K.grip:K.roll)*ar;ni=vi*s-ls*o,Ns=vi*o+ls*s}let qn=x(ni,Ns,-mi);Ot+=qn[0],Xt+=qn[1],Zt+=qn[2],O+=St*qn[2]-pe*qn[1],ce+=pe*qn[0]-vt*qn[2],ne+=vt*qn[1]-St*qn[0]}),$=Math.max(0,$);let et=f(Ot/K.mass,Xt/K.mass,Zt/K.mass),gt=n.vn+et[0]*e,yt=n.ve+et[1]*e,nt=n.vh-(et[2]+Ks)*e,at=n.p+(O+(K.Iyy-K.Izz)*n.q*n.r)/K.Ixx*e,Mt=n.q+(ce+(K.Izz-K.Ixx)*n.p*n.r)/K.Iyy*e,zt=n.r+(ne+(K.Ixx-K.Iyy)*n.p*n.q)/K.Izz*e,bt=n.th+(c*Mt-d*zt)*e,_t=n.ph+(at+l/a*(d*Mt+c*zt))*e,kt=ho(n.psi+(d*Mt+c*zt)/a*e),Vt=T?1:0,jt=Yt*n.om,H=jt/745.7/fe.ratingHp*100,Et=Math.max(0,n.land-e),rt="",wt="";Vt&&!n.ground&&n.vh<-K.hardLanding&&(Et=6),Math.abs(_t)>70*Ce||Math.abs(bt)>55*Ce?wt="Too steep. Flight paused.":Vt&&(Math.abs(_t)>22*Ce||Math.abs(bt)>24*Ce)&&(wt="Tipping over. Flight paused."),Et?rt="Hard landing":!Vt&&r<K.lowNr?rt="Low rotor speed, lower the collective":ht>.3?rt="Vortex ring: fly forward, or lower the collective":H>100.5&&(rt="Over torque, lower the collective");let Pt=Vt&&!n.ground?-n.vh:n.hit,mt=n.hits+(Vt&&!n.ground&&n.vh<-.12?1:0);return wt?{...n,va:0,vn:0,ve:0,vh:0,p:0,q:0,r:0,warn:rt,stop:wt,land:Et}:{...n,t:i,n:n.n+gt*e,e:n.e+yt*e,h:n.h+nt*e,vn:gt,ve:yt,vh:nt,psi:kt,th:bt,ph:_t,p:at,q:Mt,r:zt,vrs:ht,om:pt,qe:Yt,ng:ct,hit:Pt,hits:mt,gov:ft,lam:G,start:At,coll:P,collL:q,tf:L,tr:k,ped:Y,power:jt,torque:H,thrust:ot.thrust,mq:ot.torque,tail:xt,ground:Vt,light:xe(D),agl:$,ext:X,va:S,warn:rt,stop:wt,land:Et,sas:U,lon:E,lat:C,pdl:I}}function op(n,t,e){let i=Math.max(1,Math.ceil(e*120-1e-6)),r=n;for(let s=0;s<i;s++)r=Cy(r,t,e/i);return r}function ap(n){let t=n.om/K.om0,e=n.power/745.7,i=Math.cos(n.psi),r=Math.sin(n.psi),s=Vd(t);return{...s,nr:t*100,coll:n.coll,pitch:fe.hoverPitch*n.coll/fe.hoverCollective,tip:n.om*fe.R,power:e,perEngine:e/2,torque:n.torque,thrust:n.thrust,lift:n.thrust/fe.weight,core:fe.core*n.ng,tailTip:s.tail/60*2*Math.PI*fe.Rt,height:n.ext*.5,stab:xe(1-(n.va-15)/16)*n.ext,agl:n.agl,climb:n.vh,air:Math.max(0,n.va),ground:Math.hypot(n.vn,n.ve),heading:(n.psi/Ce%360+360)%360,drift:[n.vn*i+n.ve*r,-n.vn*r+n.ve*i],warn:n.warn,stop:n.stop,onGround:!!n.ground,speed:Math.hypot(n.vn,n.ve,n.vh),bank:n.ph/Ce,hit:n.hit,hits:n.hits,vrs:n.vrs,lowNr:!n.ground&&t<K.lowNr&&!n.stop}}var lp=(n,t=1)=>({k:Math.sqrt(xe(n.thrust/fe.weight,0,1.6))*(1-rn(.3,1.2,n.agl/(2*fe.R)))*(1-rn(7,20,Math.hypot(n.vn,n.ve)))*rn(.25,.7,n.thrust/fe.weight),t:n.t,v:[-n.vn,-n.ve],wind:sp(n.t,6,t)});function cp(n){let t=Math.cos(n.th),e=Math.sin(n.th),i=Math.cos(n.ph),r=Math.sin(n.ph),s=Math.cos(n.psi),o=Math.sin(n.psi),a=K.cgH;return{x:-(n.n+(i*e*s+r*o)*a),y:n.h-i*t*a,z:-(n.e+(i*e*o-r*s)*a),yaw:-n.psi/Ce,pitch:-n.th/Ce,roll:n.ph/Ce}}var Py=Math.PI/180,Md=n=>Math.min(1,Math.max(0,n)),Di={x:-62,z:-27,r:7},uo={hover:{name:"Hover box",n:0,e:0,up:3.05,half:1.5,hold:30,from:{agl:8,n:-14,e:8}},land:{name:"Precision landing",n:-Di.x,e:-Di.z,r:Di.r,from:{agl:20,n:-28,e:-13}}},hp=n=>({kind:n,t:0,held:0,sum:0,hit:0,hits:0,rest:0,in:!1,done:!1,score:0,off:[0,0,0],text:""});function up(n,t,e){if(n.done)return n;let i=uo[n.kind],r=[t.n-i.n,t.e-i.e,t.h-K.cgH-K.strut-(i.up??0)],s={...n,t:n.t+e,off:r};if(t.stop)return{...s,done:!0,score:0,text:"Flight paused, no score"};if(n.kind==="hover"){let o=Math.max(...r.map(Math.abs))/i.half;return s.in=o<=1&&!t.ground,s.held=s.in?n.held+e:0,s.sum=s.in?n.sum+o*e:0,s.held>=i.hold&&Object.assign(s,{done:!0,held:i.hold,score:Math.round(100*(1-s.sum/s.held)),text:`Held 30 s, ${(s.sum/s.held*i.half).toFixed(1)} m from the middle`}),s}if(t.hits>n.hits&&(s.hits=t.hits,s.hit=Math.max(n.hit,t.hit)),s.in=Math.hypot(r[0],r[1])<i.r,s.rest=t.ground&&t.light>.5&&Math.hypot(t.vn,t.ve)<.15?n.rest+e:0,s.rest>1&&s.hits){let o=Math.hypot(r[0],r[1]),a=Math.abs(Math.atan2(Math.sin(t.psi),Math.cos(t.psi)))/Py;Object.assign(s,{done:!0,score:Math.round(50*Md(1-o/i.r)+30*Md((K.hardLanding-s.hit)/(K.hardLanding-.4))+20*Md(1-a/30)),text:`${o.toFixed(1)} m off, ${s.hit.toFixed(1)} m/s, ${a.toFixed(0)}\xB0 from north`})}return s}var Sd=n=>()=>(n=n*48271%2147483647)/2147483647;function dp(){let t=new Uint8Array(262144),e=Sd(91),i=l=>{let c=Float32Array.from({length:l*l},e),d=g=>g*g*(3-2*g);return(g,x)=>{let f=g/256*l,v=x/256*l,S=Math.floor(f),u=Math.floor(v),h=d(f-S),p=d(v-u),m=(_,y)=>c[(y+l)%l*l+(_+l)%l];return(m(S,u)*(1-h)+m(S+1,u)*h)*(1-p)+(m(S,u+1)*(1-h)+m(S+1,u+1)*h)*p}},r=[5,11,23,47,96,128,256].map(i),s=(l,c,d)=>{let g=0,x=0;return l.forEach((f,v)=>{f&&(g+=f*r[v](c,d),x+=f)}),g/x},o=(l,c)=>Math.max(0,Math.min(255,128+(l-.5)*c));for(let l=0;l<256;l++)for(let c=0;c<256;c++){let d=(l*256+c)*4;t[d]=o(s([0,0,0,1,2,2,3],c,l),420),t[d+1]=o(s([6,4,2,1,.5,0,0],c,l),430),t[d+2]=o(s([0,0,3,2,1,0,0],c,l),430),t[d+3]=255}let a=new Ei(t,256,256,pn);return a.wrapS=a.wrapT=Ln,a.generateMipmaps=!0,a.minFilter=Ri,a.magFilter=Ye,a.anisotropy=8,a.needsUpdate=!0,a}var Qs=n=>{let t=new Nt(n);return`vec3(${[t.r,t.g,t.b].map(e=>e.toFixed(4)).join()})`},fp=`uniform sampler2D uTex; uniform vec4 uWash, uDisc; uniform float uTime, uTh;
  float cov(float d, float f){ return 1.0 - smoothstep(-0.5 * f, 0.5 * f, d); }
  vec3 land(vec2 p, float f){
    vec3 a = texture2D(uTex, p / 7.3).rgb, b = texture2D(uTex, p.yx / 53.0 + 0.37).rgb, c = texture2D(uTex, p / 611.0 + 0.11).rgb;
    float dry = smoothstep(0.47, 0.72, b.g * 0.5 + c.g * 0.5);
    vec3 g = mix(mix(${Qs("#a0a78a")}, ${Qs("#b1b298")}, c.b), ${Qs("#c8bea5")}, dry * 0.8);
    float tile = floor(p.y / 4.0); g *= 1.0 + 0.035 * (mod(tile, 2.0) * 2.0 - 1.0) * (1.0 - dry) * (1.0 - smoothstep(1.0, 4.0, f)); // mown in strips
    g *= 1.0 + (a.r - 0.5) * 0.34 + (a.b - 0.5) * 0.16 + (b.b - 0.5) * 0.2;
    // wash: the grass flattens and the dust runs outwards in streaks
    vec2 q = p - uWash.xy; float r = length(q); float ring = uWash.z * smoothstep(3.0, 8.0, r) * (1.0 - smoothstep(13.0, 34.0, r));
    if (ring > 0.004) { float an = atan(q.y, q.x) * 0.15915; float s = textureLod(uTex, vec2(an * 5.0, r * 0.035 - uTime * 0.42), 1.5).g * 0.6 + textureLod(uTex, vec2(an * 9.0, r * 0.09 - uTime * 0.95), 1.0).b * 0.4; g = mix(g, g * (0.74 + 0.66 * s), ring); }
    // concrete: the apron with the pad, a strip to the north, the landing spot
    float ap = bx(p, vec2(0.0), vec2(17.0)); float st = bx(p, vec2(-460.0, 0.0), vec2(443.0, 6.0)); float sd = length(p - vec2(${Di.x.toFixed(1)}, ${Di.z.toFixed(1)}));
    float sp = sd - ${(Di.r+2).toFixed(1)}; float con = min(min(ap, st), sp);
    float k = cov(con, f);
    if (k > 0.0) {
      vec2 cell = floor(p / 4.25 + 0.5); float h = fract(sin(dot(cell, vec2(12.9, 78.2))) * 43758.5); vec2 j = abs(fract(p / 4.25) - 0.5) * 4.25;
      vec3 s = ${Qs("#c2c3bd")} * (0.96 + 0.07 * h) * (1.0 + (a.r - 0.5) * 0.1 + (b.g - 0.5) * 0.18);
      s *= 1.0 - 0.22 * (1.0 - smoothstep(0.02, 0.02 + f, min(j.x, j.y))) * (1.0 - smoothstep(0.1, 0.6, f));
      // white paint
      float rr = length(p); float d = min(abs(rr - 9.6) - 0.22, abs(rr - 4.6) - 0.09);
      d = min(d, min(min(bx(p, vec2(0.0, 1.5), vec2(2.3, 0.3)), bx(p, vec2(0.0, -1.5), vec2(2.3, 0.3))), bx(p, vec2(0.0), vec2(0.3, 1.5))));
      if (p.x < -18.0 && st < 0.0) { d = min(d, max(abs(p.y) - 0.15, abs(fract(p.x / 12.0) - 0.5) * 12.0 - 3.0)); d = min(d, abs(abs(p.y) - 5.4) - 0.1); d = min(d, max(abs(fract(p.x / 100.0 + 0.5) - 0.5) * 100.0 - 0.5, abs(p.y) - 4.6)); }
      vec2 o = p - vec2(${Di.x.toFixed(1)}, ${Di.z.toFixed(1)}); d = min(d, abs(sd - ${Di.r.toFixed(1)}) - 0.2); d = min(d, abs(sd - 1.5) - 0.12); d = min(d, min(bx(o, vec2(-4.2, 0.0), vec2(1.3, 0.16)), max(abs(abs(o.y) - (o.x + 5.9) * 0.8) - 0.2, abs(o.x + 5.1) - 0.75)));
      g = mix(g, mix(s, ${Qs("#f4f4f0")}, cov(d, f) * (0.82 + 0.18 * a.r)), k);
    }
    // the rotor's own shadow, blade by blade
    vec2 v = p - uDisc.xy; float rd = length(v);
    if (uDisc.w > 0.0 && rd < 7.4) { float sw = 0.0; for (int i = 0; i < 2; i++) { float t = uDisc.z + float(i) * 1.5707963; vec2 u = vec2(-sin(t), -cos(t)); sw = max(sw, cov(abs(dot(v, vec2(-u.y, u.x))) - 0.27, f + 0.05)); } g *= 1.0 - uDisc.w * (0.07 + 0.3 * sw) * cov(rd - 7.3, f + 0.1); }
    return g; }`;function Iy(n){let t=[],e=[],i=[],r=new Jt,s=new Nt,o=Sd(17),a=(h,p,m,_,y,b=0,w=1,M=1,E=1)=>{let C=h.index?h.toNonIndexed():h.clone();r.compose(new F(p,m,_),new on().setFromAxisAngle(new F(0,1,0),b),new F(w,M,E)),C.applyMatrix4(r),s.set(y);let I=C.attributes.position.array;for(let P of I)t.push(P);for(let P of C.attributes.normal.array)e.push(P);for(let P=0;P<I.length;P+=3)i.push(s.r,s.g,s.b)},l=new ln(1,1,1),c=new kn(.5,.5,1,8),d=new qo(.5,1,8),g=new Ur(.5,1),x=[0,1,2].map(()=>{let h=new Ur(.5,1),p=h.attributes.position,m={};for(let _=0;_<p.count;_++){let y=[p.getX(_),p.getY(_),p.getZ(_)].map(M=>M.toFixed(3)).join(),b=m[y]??=.78+o()*.42,w=Math.hypot(p.getX(_),p.getY(_),p.getZ(_));h.attributes.normal.setXYZ(_,p.getX(_)/w,p.getY(_)/w,p.getZ(_)/w),p.setXYZ(_,p.getX(_)*b,p.getY(_)*b,p.getZ(_)*b)}return h}),f=(h,p,m,_,y,b,w,M)=>a(l,h,p+y/2,m,w,M,_,y,b);for(let h of[-1,1])for(let p of[-1,1])for(let[m,_]of[[0,0],[5.5,0],[0,5.5]]){let y=h*(16.2-m),b=p*(16.2-_);f(y,0,b,.36,.04,.36,"#33373a"),a(d,y,.4,b,"#d9571f",0,.3,.72,.3),a(c,y,.36,b,"#f0f0ec",0,.19,.12,.19)}let v=(h,p,m,_)=>{let y=Math.sin(m),b=Math.cos(m);for(let w of[-.1,.1])f(h+w*y,0,p+w*b,.16,.84,.16,"#4a4f4a",m);f(h,.84,p,.26,.62,.42,_,m);for(let w of[-.27,.27])f(h+w*y,.8,p+w*b,.12,.62,.12,"#5d6159",m);a(g,h,1.63,p,"#3c4440",0,.25,.3,.25)};v(-15,12.6,.4,"#d8d24a"),v(-16.2,-11.4,-.5,"#d8d24a"),v(-33,21.5,1.2,"#7c8076");{let m="#8a8f80";f(-37+1.1,.95,24,5.4,.2,2.3,"#4a4d48"),a(c,-37+1.1,2.05,24,m,0,2.1,1,2.1),a(new kn(1.1,1.1,5.2,12).rotateZ(Math.PI/2),-37+1.2,2.2,24,m),f(-37-2.9,.75,24,1.9,2,2.35,"#7c8174"),f(-37-3.6,1.75,24,.6,.8,2.1,"#37403f");for(let _ of[-2.7,1.2,2.9])for(let y of[-1,1])a(new kn(.52,.52,.36,12).rotateX(Math.PI/2),-37+_,.52,24+y,"#2f3230")}{f(-92,0,62,34,7,22,"#b9beb6");for(let m=0;m<6;m++)f(-92,7+m*.42,62,34.6,.42,22.6-m*3.6,"#a3a9a1");for(let m=0;m<4;m++)f(-92-10.5+m*7,0,62-11.05,6.7,5.9,.2,m===1?"#555b57":"#8e958d");f(-60,0,60,5,11,5,"#c4c7c0"),f(-60,11,60,6.4,2.4,6.4,"#4b5553"),f(-60,13.4,60,7,.4,7,"#b9beb6")}for(let h=-30;h>-880;h-=20)for(let p of[-1,1])f(h,0,p*7,.16,.34,.16,"#e9e7df"),(h%100===-10||h%100===-90)&&f(h-(h%100===-10?90:10),0,p*9,.14,1.5,1.3,"#d9571f");for(let h=-420;h<=220;h+=8)for(let p of[104,-104])f(h,0,p,.12,1.7,.12,"#6c716a");for(let h of[104,-104])for(let p of[.6,1.1,1.6])f(-100,p,h,640,.035,.035,"#82877f");let S=(h,p)=>{if(Math.abs(p)<30&&h<40&&h>-930)return;let m=5+o()*8,_=m*(.5+o()*.3),y=["#858a76","#8c8f7c","#7a8070","#949584"][Math.floor(o()*4)];a(c,h,m*.1,p,"#6b655a",0,m*.06,m*.2,m*.06);for(let b=0;b<3;b++){let w=b*2.1+o()*2;a(x[b],h+Math.cos(w)*_*.24,m*(.4+.15*b),p+Math.sin(w)*_*.24,y,o()*6,_*(.95-.17*b),m*.6,_*(.9-.15*b))}};for(let h=0;h<120;h++){let p=h%2?1:-1;S(-700+h*8+o()*5,p*(128+o()*9))}for(let h=0;h<34;h++){let p=o()*6.283,m=190+o()*800,_=Math.cos(p)*m,y=Math.sin(p)*m;if(!(Math.abs(y)<60))for(let b=0;b<6;b++)S(_+(o()-.5)*44,y+(o()-.5)*44)}let u=new me;for(let[h,p]of[["position",t],["normal",e],["color",i]])u.setAttribute(h,new Wt(p,3));return u}function pp({paper:n,sun:t}){let e={uBg:{value:n.clone()},uFly:{value:0},uUp:{value:0},uTh:{value:0},uC:{value:new ut}},i="float fog(float r){ return smoothstep(110.0 + uUp * 3.0, 1050.0 + uUp * 4.0, r); }",r="attribute vec3 color; varying vec3 c; varying float r; uniform vec2 uC; uniform float uFly, uUp, uTh; uniform vec3 uBg;",s=Iy(),o=`vec3(${t.toArray().map(p=>p.toFixed(4)).join()})`,a=new Se(s,new be({toneMapped:!1,uniforms:e,vertexShader:`${r} void main(){ vec4 p = modelMatrix * vec4(position, 1.0); vec3 n = normalize(mat3(modelMatrix) * normal); c = color * (0.6 + 0.55 * max(0.0, dot(n, ${o})) + 0.1 * n.y); r = length(p.xz - uC); gl_Position = projectionMatrix * viewMatrix * p; }`,fragmentShader:`varying vec3 c; varying float r; uniform vec3 uBg; uniform float uFly, uUp, uTh; ${i} void main(){ gl_FragColor = vec4(mix(uBg, mix(c, uBg + dot(c, vec3(0.04)), uTh), (1.0 - fog(r)) * uFly), 1.0); }`})),l=new Se(s,new be({toneMapped:!1,uniforms:e,transparent:!0,depthWrite:!1,blending:Wr,blendEquation:pc,blendSrc:pa,blendDst:pa,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,side:He,vertexShader:`${r} void main(){ vec4 p = modelMatrix * vec4(position, 1.0); p.xz -= ${o}.xz / ${o}.y * p.y; p.y = 0.015; r = length(p.xz - uC); c = vec3(0.0); gl_Position = projectionMatrix * viewMatrix * p; }`,fragmentShader:`varying float r; uniform vec3 uBg; uniform float uFly, uUp, uTh; ${i} void main(){ gl_FragColor = vec4(mix(vec3(1.0), ${Qs("#86897a")}, (1.0 - fog(r)) * uFly * (1.0 - uTh)), 1.0); }`})),c=new En;{let p=new kn(.16,.42,3.2,10,5,!0).rotateZ(Math.PI/2).translate(1.7,0,0),m=[],_=new Nt("#d9571f"),y=new Nt("#f2f1ec"),b=p.attributes.position.count;for(let M=0;M<b;M++){let E=Math.floor((p.attributes.position.array[M*3]-.1)/3.2*4.99)%2?y:_;m.push(E.r,E.g,E.b)}p.setAttribute("color",new Wt(m,3));let w=new Se(p,a.material.clone());w.material.uniforms=e,w.material.side=He,c.add(w),c.position.set(-19,6,19.5)}let d=new Se((()=>{let p=new kn(.05,.07,6.2,8);return p.setAttribute("color",new Wt(new Array(p.attributes.position.count*3).fill(.75),3)),p})(),a.material);d.position.set(-19,3.1,19.5);let g=1100,x=new Float32Array(g*4);{let p=Sd(5);for(let m=0;m<x.length;m++)x[m]=p()}let f=new me;f.setAttribute("position",new Wt(new Float32Array(g*3),3)),f.setAttribute("seed",new Wt(x,4));let v=new Vo(f,new be({toneMapped:!1,transparent:!0,depthWrite:!1,uniforms:{uWash:{value:new we},uVel:{value:new ut},uTime:{value:0},uPx:{value:1},uTh:e.uTh},vertexShader:`attribute vec4 seed; uniform vec4 uWash; uniform vec2 uVel; uniform float uTime, uPx; varying float a;
      void main(){ float rate = 0.34 + 0.3 * seed.y; float l = fract(seed.x + uTime * rate); float o = 1.0 - pow(1.0 - l, 1.8);
        float rr = mix(6.0, 13.0 + 9.0 * seed.z, o); float an = seed.w * 6.2831853 + 0.3 * o; vec2 q = uWash.xy + vec2(cos(an), sin(an)) * rr - uVel * l / rate;
        float y = 0.12 + o * o * (0.3 + 3.4 * seed.y * seed.y) * (0.55 + 0.45 * uWash.z); float con = max(abs(q.x), abs(q.y));
        a = uWash.z * sin(3.14159 * min(1.0, l * 1.08)) * (0.3 + 0.35 * seed.z) * mix(0.35, 1.0, smoothstep(13.0, 18.0, con));
        vec4 p = viewMatrix * vec4(q.x, y, q.y, 1.0); gl_Position = projectionMatrix * p; gl_PointSize = min(220.0, mix(0.7, 3.4, o) * (0.6 + 0.8 * fract(seed.w * 7.0)) * uPx / max(1.0, -p.z)); if (a < 0.003) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`,fragmentShader:`varying float a; uniform float uTh; void main(){ vec2 q = gl_PointCoord * 2.0 - 1.0; float d = dot(q, q); if (d > 1.0) discard; gl_FragColor = vec4(mix(${Qs("#dccfb2")}, vec3(0.05), uTh), a * (1.0 - d) * (1.0 - d)); }`}));v.frustumCulled=!1,v.renderOrder=7,a.frustumCulled=l.frustumCulled=!1,l.renderOrder=-1;let S=new En;S.add(a,l,c,d,v);let u=!0,h=g;return{root:S,dust:v,U:e,hide:[a,l,c,d,v],quality(p){h=Math.round(g*p),u=p>0,f.setDrawRange(0,h)},get dustOn(){return u},update({fly:p,f:m,th:_,bg:y,wash:b,px:w}){if(S.visible=p>.01,!S.visible)return;e.uFly.value=p,e.uUp.value=m.y,e.uTh.value=_,e.uBg.value.copy(y),e.uC.value.set(m.x,m.z);let M=v.material.uniforms;M.uWash.value.set(m.x,m.z,b.k*p,0),M.uVel.value.set(...b.v||[0,0]),M.uTime.value=b.t,M.uPx.value=w,v.visible=u&&b.k>.02;let E=b.wind||[-1.6,-.8];c.rotation.set(0,Math.atan2(E[1],-E[0]),0),c.children[0].rotation.z=-.95+Math.min(.8,Math.hypot(...E)*.3)}}}var Is=F,Eh=new Nt("#f1f2f0"),Ly=new Nt("#0b0d0e");function mp({canvas:n,texSize:t=4096,samples:e=4,low:i=!1}){Hn.low=i;let r=new oh({canvas:n,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});r.toneMapping=Ws,r.toneMappingExposure=1,r.debug.checkShaderErrors=!1,r.shadowMap.enabled=!0,r.shadowMap.autoUpdate=!1,r.shadowMap.type=Ji;let s=new xs;s.background=Eh.clone();let o=new dn(26,16/9,.3,160),a=new _h(r,new Ve(4,4,{type:nn,samples:e}));a.addPass(new Sh(s,o));let l=new lo(s,o,4,4);l.output=lo.OUTPUT.Default,l.blendIntensity=.9,l.updateGtaoMaterial({radius:.32,distanceExponent:1.5,thickness:.8,scale:1.1,samples:16,distanceFallOff:1,screenSpaceRadius:!1}),l.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:5,rings:2,samples:16});class c extends Rn{constructor(ot){super(),this.needsSwap=!1,this.fn=ot}render(){this.fn()}}let d=[],g=new c(()=>{d.length=0;let lt=ot=>{ot.visible&&(ot.visible=!1,d.push(ot))};lt(p),lt(m),lt(b.blur);for(let ot of y.hide)lt(ot);for(let ot of b.meshes)(ot.userData.cls==="glass"||ot.material.userData.u&&ot.material.userData.u.uDis.value>.25)&&lt(ot)}),x=new c(()=>{for(let lt of d)lt.visible=!0});a.addPass(g),a.addPass(l),a.addPass(x),a.addPass(new Mh);{let lt=new xs;lt.background=new Nt("#cfd3d4");let ot=(ht,At,ft,Lt)=>{let Yt=new Se(new li(ht,At),new wi({color:new Nt(1,1,1).multiplyScalar(Lt),side:He}));Yt.position.copy(ft),Yt.lookAt(0,0,0),lt.add(Yt)};ot(16,12,new Is(-3,14,5),2.8),ot(3,16,new Is(-14,4,7),3.4),ot(3,14,new Is(12,5,-8),2.6),ot(20,2,new Is(0,3,16),1.6);let G=new Se(new Xo(50,32),new wi({color:"#a3a5a3"}));G.rotation.x=-Math.PI/2,G.position.y=-3,lt.add(G);let tt=new Kr(r);s.environment=tt.fromScene(lt,.02).texture,s.environmentIntensity=.62,tt.dispose()}let f=new Is(-.42,.8,.5).normalize(),v=new Vr("#fffaf4",3);v.castShadow=!0,v.shadow.mapSize.set(4096,4096),v.shadow.radius=2.4,v.shadow.bias=-4e-4,v.shadow.normalBias=.012,v.shadow.intensity=.62,s.add(v,v.target);let S=new Vr("#eef4ff",.8);S.position.set(9,6,-10),s.add(S);let u=new ha("#f7fafc","#b9b8b0",.3);s.add(u);let h=new be({toneMapped:!1,uniforms:{uBg:{value:Eh.clone()},uInk:{value:new Nt("#b9beba")},uA:{value:1},uOff:{value:new ut},uC:{value:new ut},uFly:{value:0},uUp:{value:0},uTex:{value:dp()},uWash:{value:new we},uDisc:{value:new we},uTime:{value:0},uTh:{value:0}},vertexShader:"varying vec3 w; void main(){ vec4 p = modelMatrix * vec4(position,1.0); w = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`uniform vec3 uBg, uInk; uniform float uA, uFly, uUp; uniform vec2 uOff, uC; varying vec3 w;
      float bx(vec2 p, vec2 c, vec2 h){ vec2 d = abs(p - c) - h; return max(d.x, d.y); }
      ${fp}
      float ln(float x, float k){ float d = abs(fract(x / k + 0.5) - 0.5) * k; float f = fwidth(x); return 1.0 - smoothstep(0.0, 1.0, (d - 0.006) / max(f * 1.2, 1e-4)); }
      void main(){ vec2 q = w.xz + uOff; float fw = max(fwidth(q.x), fwidth(q.y)); vec3 col = uBg;
        if (uFly < 1.0) { // the studio: a faint measuring grid
          float g = max(max(ln(q.x, 1.0), ln(q.y, 1.0)) * 0.18, max(ln(q.x, 5.0), ln(q.y, 5.0)) * 0.4);
          col = mix(uBg, uInk, g * uA * (1.0 - smoothstep(7.0, 17.0, length(w.xz - uC)))); }
        if (uFly > 0.0) { // the airfield, out to the horizon
          float r = length(w.xz - uC); vec3 g = land(w.xz, fw); g = mix(g, uBg + dot(g, vec3(0.035)), uTh);
          col = mix(col, mix(g, uBg, smoothstep(110.0 + uUp * 3.0, 1050.0 + uUp * 4.0, r)), uFly); }
        gl_FragColor = vec4(col, 1.0); }`}),p=new Se(new li(400,400),h);p.rotation.x=-Math.PI/2,s.add(p);let m=new Se(new li(60,60),new aa({color:"#2b2f31",opacity:.5,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}));m.rotation.x=-Math.PI/2,m.receiveShadow=!0,s.add(m);let _=new zo(new $o(new ln(3,3,3)),new Ir({color:"#1b1e1f",depthTest:!1,transparent:!0,toneMapped:!1}));_.visible=!1,_.renderOrder=20,s.add(_);let y=pp({paper:Eh,sun:f});s.add(y.root);let b=j0({texSize:t});s.add(b.root);let w={w:1600,h:900},M=(lt,ot,G)=>{w.w=lt,w.h=ot,r.setPixelRatio(G),r.setSize(lt,ot,!1),a.setPixelRatio(G),a.setSize(lt,ot),o.aspect=lt/ot,o.updateProjectionMatrix()},E=new Nt,C=0,I=1,P=new da("#eef2f4",0);s.add(P);let U=new Is,N=new on,B=new an,q=new on().setFromAxisAngle(new Is(0,1,0),Math.PI/2),Y=(lt,ot)=>{b.pose(lt);let G=lt.flight||{x:0,y:0,z:0},tt=ot.follow??1,ht=ot.az*Math.PI/180,At=ot.el*Math.PI/180,ft=lt.fly||0,Lt=(ft?G.yaw:0)*Math.PI/180,Yt=ot.t[0]-4.96,st=ot.t[2];if(U.set(Yt*Math.cos(Lt)+st*Math.sin(Lt)+G.x*tt,ot.t[1]+G.y*tt,-Yt*Math.sin(Lt)+st*Math.cos(Lt)+G.z*tt),o.fov=ot.fov??26,o.near=ft?.8:.3,o.far=ft?2600:160,o.position.set(U.x-Math.cos(ht)*Math.cos(At)*ot.d,U.y+Math.sin(At)*ot.d,U.z+Math.sin(ht)*Math.cos(At)*ot.d),ot.floorClamp!==!1&&o.position.y<.12&&(o.position.y=.12),o.lookAt(U),ot.eye){let O=ot.eye;o.fov=O.fov,o.near=.1,b.root.updateMatrixWorld(!0),o.position.set(...O.p).applyMatrix4(b.root.matrixWorld),o.quaternion.setFromRotationMatrix(b.root.matrixWorld).multiply(q).multiply(N.setFromEuler(B.set(O.el*Math.PI/180,-O.az*Math.PI/180,0,"YXZ")))}o.setViewOffset(w.w,w.h,-(ot.sx??0)*w.w,-(ot.sy??0)*w.h,w.w,w.h),o.updateMatrixWorld();let ct=lt.thermal||0;if(_.visible=!!lt.box,lt.box&&(_.position.set(...lt.box.at),_.material.opacity=lt.box.in?1:.45,_.material.color.set(ct>.5?"#f1f2f0":"#1b1e1f")),k!==!!ot.eye){k=!!ot.eye;for(let O of b.meshes)O.userData.cls==="glass"&&O.layers.set(k?1:0)}E.copy(Eh).lerp(Ly,ct),s.background.copy(E),h.uniforms.uBg.value.copy(E),h.uniforms.uInk.value.set("#b9beba").lerp(new Nt("#22282a"),ct),m.material.opacity=(.5+.12*ft)*(1-ct)*(1-.6*(lt.xray||0));let dt=8.5+4*(lt.explode||0),pt=v.shadow.camera;pt.right!==dt&&(Object.assign(pt,{left:-dt,right:dt,top:dt,bottom:-dt,near:1,far:60}),pt.updateProjectionMatrix());let xt=ft?60+G.y*1.4:60;(Math.abs(pt.far-xt)>4||!ft&&pt.far!==60)&&(pt.far=xt,pt.updateProjectionMatrix()),h.uniforms.uFly.value=ft,h.uniforms.uUp.value=ft?G.y:0,p.scale.setScalar(ft?13:1),h.uniforms.uC.value.set(ft?G.x:0,ft?G.z:0),p.position.set(ft?G.x:0,0,ft?G.z:0),m.position.set(ft?G.x-G.y*f.x/f.y:0,0,ft?G.z-G.y*f.z/f.y:0),v.shadow.radius=ft?1:2.4;let Ft=lt.wash||{k:0,t:0},Ot=h.uniforms,Xt=lt.m.disc,Zt=G.y+3.8;Ot.uTh.value=ct,Ot.uWash.value.set(G.x,G.z,Ft.k*ft,0),Ot.uTime.value=Ft.t,Ot.uDisc.value.set(G.x-Zt*f.x/f.y,G.z-Zt*f.z/f.y,(Xt?Xt.a:0)+Lt,Xt?ft*(1-ct)*Math.min(1,lt.m.nr/30+.6):0),y.update({fly:ft,f:G,th:ct,bg:E,wash:Ft,px:w.h*r.getPixelRatio()/(2*Math.tan(o.fov*Math.PI/360))}),v.target.position.set(G.x+1,ft?G.y+1:Math.min(G.y,6)*.5+1,G.z),v.position.copy(v.target.position).addScaledVector(f,28),v.target.updateMatrixWorld(),l.enabled=W&&ct<.5&&(lt.xray||0)<.02&&!lt.solo,r.shadowMap.needsUpdate=C++%I===0,a.render()},W=!0,L=!1,k=!1,z=new Is;return{warmLite:()=>sd(r,o,[{materials:[...new Set(b.meshes.map(lt=>b.mats.lite(lt.userData.full??lt.userData.solid)))],target:a.renderTarget1,lights:s}]),renderer:r,scene:s,camera:o,composer:a,craft:b,sun:v,floor:p,shade:m,gtao:l,size:w,resize:M,frame:Y,project:lt=>(z.copy(lt).project(o),z.z>1?null:[(z.x*.5+.5)*w.w,(-z.y*.5+.5)*w.h]),setQuality:({samples:lt,ao:ot,shadow:G,every:tt,lite:ht,detail:At,shadeDetail:ft,dust:Lt})=>{if(Lt!==void 0&&y.quality(Lt),ft!==void 0&&b.setShadowDetail(ft),tt!==void 0&&(I=tt),ht!==void 0&&ht!==L&&(L=ht,b.setLite(ht,!ht),P.intensity=ht?.95:0,r.setOpaqueSort(ht?(Yt,st)=>Yt.groupOrder-st.groupOrder||Yt.renderOrder-st.renderOrder||Yt.z-st.z:null)),At!==void 0&&b.setDetail(At),lt!==void 0)for(let Yt of[a.renderTarget1,a.renderTarget2])Yt.samples!==lt&&(Yt.samples=lt,Yt.dispose());ot!==void 0&&(W=ot),G!==void 0&&v.shadow.mapSize.x!==G&&(v.shadow.mapSize.set(G,G),v.shadow.map?.dispose(),v.shadow.map=null)},floorMat:h,ground:y}}var is=n=>Math.round(n).toLocaleString("en-US"),Wa={hero:{t:[5.1,2.35,0],az:37,el:3,d:15.5,fov:34,label:"Front 3/4"},side:{t:[6.3,2.3,0],az:90,el:3,d:24,fov:30,label:"Side"},front:{t:[4.5,2.4,0],az:2,el:4,d:17,fov:34,label:"Front"},top:{t:[6,2,0],az:89,el:78,d:30,fov:34,label:"Top"},rear:{t:[6.5,2.3,0],az:146,el:10,d:20,fov:34,label:"Rear"}},ss={head:{name:"Rotor head and radar",scale:20,work:["mast"],cam:{t:[4.96,3.95,0],az:52,el:22,d:7.6,fov:34,push:.1},notes:[["radar",[4.84,4.65,.35],"Longbow radar",()=>"fixed mast, 0 rpm"],["hubTop",[4.96,3.7,.1],"Rotor hub",n=>`${is(n.rotor)} rpm`],["swashFixed",[5.1,3.16,.36],"Swashplate",n=>`collective ${is(n.coll)}%`]]},engines:{name:"Engines",row:150,scale:1e3,work:["engine2","input"],cam:{t:[6.1,2.25,1],az:80,el:13,d:7.4,fov:34,push:.1},notes:[["ngbP",[5.05,2.45,1.1],"Nose gearbox",n=>`${is(n.engine)} in, ${is(n.input)} rpm out`],["engA",[5.75,2.45,1.1],"Compressor",n=>`core ${is(n.core)} rpm approx.`],["engC",[6.6,2.4,1.1],"Power turbine",n=>`${is(n.perEngine)} hp approx.`],["exhP",[7.3,2.55,1.1],"Exhaust ducts",()=>"cool the outflow"]]},drive:{name:"Drivetrain",row:170,scale:200,work:["input","gears","mast","tailshaft","finshaft","engine2"],cam:{t:[6.9,2.15,0],az:112,el:27,d:11.5,fov:34,push:.1},notes:[["mgb",[4.96,2.75,.35],"Main transmission",()=>`divides by ${fe.mainTransmission.toFixed(2)}`],["tshaft1",[9.4,1.66,0],"Tail drive shaft",n=>`${is(n.tailShaft)} rpm approx.`],["igb",[13,1.3,0],"Intermediate gearbox",()=>"turns the drive up the fin"],["ngbP",[5.05,2.4,1.1],"Nose gearbox",n=>`${is(n.input)} rpm out`]]},cockpit:{name:"Cockpit",row:150,scale:20,work:[],cam:{t:[2.7,2.05,.1],az:60,el:22,d:7.6,fov:34,push:.12},notes:[["seat_front",[2,1.95,0],"Gunner, front seat",()=>"armoured"],["seat_rear",[3.3,2.5,0],"Pilot, rear seat",()=>"sits higher"],["screenWall",[2.66,2.3,.1],"Blast screen",()=>"between the crew"]]},nose:{name:"Nose sensors",scale:20,work:[],cam:{t:[.75,1.6,0],az:24,el:-3,d:4.6,fov:34,push:.14},notes:[["turret",[.1,1.65,.22],"Day and night sights",()=>"turn together"],["pnvs",[.3,2.1,0],"Pilot's night sensor",()=>"follows the helmet"],["gun",[1.5,.74,0],"Gun, outside shape only",()=>"follows the sights"]]},tail:{name:"Tail rotor",scale:20,work:["finshaft","tailshaft"],cam:{t:[13.9,2.5,.35],az:128,el:4,d:7.4,fov:34,push:.14},notes:[["tailMast",[14.03,3,.5],"Tail rotor",n=>`${is(n.tail)} rpm`],["tgb",[13.95,2.9,.05],"Tail gearbox",()=>"angled drive"],["finShaft",[13.45,2,0],"Fin shaft",()=>"from the gearbox below"]]},airframe:{name:"Airframe",row:210,scale:20,work:[],cam:{t:[6.8,1.9,0],az:66,el:20,d:17.5,fov:34,push:.08},notes:[["rackP",[2.6,1.5,1],"Electronics bay",()=>"avionics racks"],["fuelF",[4.2,1.6,.4],"Forward fuel cell",()=>"in the belly"],["framesBoom",[10.5,1.2,.25],"Tail boom",()=>"frames and stringers"],["wingTop",[5.2,1.8,1.8],"Stub wing",()=>"ribs inside"]]}},gp=[[2.2,"sys","nose"],[7,"sys","head"],[11.8,"sys","engines"],[16.6,"sys","drive"],[21.6,"sys","tail"],[26.4,"sys","cockpit"],[31,"sys","airframe"],[35.8,"sys","airframe"],[37.6,"xray"],[42.2,"xray"],[43.4,"thermal"],[48.2,"thermal"],[49.6,"explode",1],[55.2,"explode",0],[57.6,"start"],[71,"s",1],[76,"fly"],[79.2,"power"],[89.8,"climb",1],[97.4,"climb",0],[103,"climb",-1],[112.6,"climb",0],[114,"fly"]],xp=119;var wd=(n,t=-1,e=1)=>Math.min(e,Math.max(t,n)),xn={lat:{name:"Cyclic left, right",kind:"mid",dz:.03,curve:.4},lon:{name:"Cyclic forward, back",kind:"mid",dz:.03,curve:.4,neg:!0},coll:{name:"Collective",kind:"end",dz:.02,curve:.3},ped:{name:"Pedals",kind:"mid",dz:.05,curve:.2,calm:!0},brkL:{name:"Left wheel brake",kind:"end",dz:.06,curve:0},brkR:{name:"Right wheel brake",kind:"end",dz:.06,curve:0}},Xa={power:"Engines on or off",assist:"Assist or Raw",reset:"Back to the pad",cam:"Chase or study camera",look:"Look around (hat)"},vp={dz:.01,a:{lat:0,lon:1},b:{assist:3,reset:4,cam:2},hat:9,trigger:[0,5]},Ed={a:{ped:2,brkR:0,brkL:1},b:{}},Dy={"044f:0402":vp,"044f:0403":{...vp,b:{}},"044f:0404":{a:{coll:2},b:{power:14}},"044f:b679":Ed,"044f:b68f":Ed,"044f:b10a":{a:{lat:0,lon:1},alt:{ped:5,coll:6},b:{power:4,assist:2,cam:3,reset:5},hat:9,trigger:[0]},"044f:b687":{a:{coll:2},alt:{ped:5},b:{}}},Ny=n=>/rudder|pedal/i.test(n.id)?Ed:/throttle|quadrant/i.test(n.id)?{a:{coll:2},b:{}}:{a:{lat:0,lon:1},alt:{ped:5,coll:6},b:{},hat:9,trigger:[0]},Uy=n=>{let t=/vendor:\s*([0-9a-f]{4}).*?product:\s*([0-9a-f]{4})/i.exec(n)||/^([0-9a-f]{1,4})-([0-9a-f]{1,4})-/i.exec(n);return t?`${t[1].padStart(4,"0")}:${t[2].padStart(4,"0")}`.toLowerCase():n},Fy=n=>n.replace(/\s*\((standard gamepad )?(vendor|xinput).*/i,"").replace(/^[0-9a-f]{1,4}-[0-9a-f]{1,4}-/i,"")||"Controller",Oy=[[0,1],[1,1],[1,0],[1,-1],[0,-1],[-1,-1],[-1,0],[-1,1]],_p=n=>{let t=(n+1)*3.5;return n&&Math.abs(n)<1.02&&Math.abs(t-Math.round(t))<.06?Oy[Math.round(t)]:null},Td="apache-controls",Th=()=>({v:1,bind:{},btn:{},tune:{},cal:{}}),By=()=>{try{let n=JSON.parse(localStorage.getItem(Td));return n&&n.v===1?{...Th(),...n}:Th()}catch{return Th()}};function yp(){let n=By(),t=new Map,e={},i={},r=null,s=null,o={},a=()=>{try{localStorage.setItem(Td,JSON.stringify(n))}catch{}},l=v=>({inv:!1,dz:(v==="lat"||v==="lon"?t.get(d.source(v)?.d)?.map.dz:0)||xn[v].dz,curve:xn[v].curve,...n.tune[v]}),c=()=>({lat:0,lon:0,ped:0,coll:null,brk:null,look:null,btn:{},moved:!1}),d={out:c(),devs:t,news:null,rev:0,get waiting(){return r},get calibrating(){return s},get any(){return t.size>0},tune:l,uses:v=>[n.bind,n.btn].some(S=>Object.values(S).some(u=>u&&u.d===v)),source(v){let S=n.bind[v];if(S!==void 0)return S&&t.has(S.d)?S:null;for(let u of["a","alt"])for(let[h,p]of t)if(!p.std&&p.map[u]?.[v]!==void 0&&p.map[u][v]<p.raw.length&&!g(h,p.map[u][v]))return{d:h,a:p.map[u][v]};return null},button(v){let S=n.btn[v];if(S!==void 0)return S&&t.has(S.d)?S:null;for(let[u,h]of t){if(h.std)continue;let p=v==="look"?h.map.hat:h.map.b[v];if(p!==void 0&&p<(v==="look"?h.raw:h.down).length&&!Object.values(n.btn).some(m=>m&&m.d===u&&m.i===p&&v==="look"==!!m.hat))return{d:u,i:p,hat:v==="look"}}return null},val:v=>e[v],set(v,S){n.tune[v]={...n.tune[v],...S},a(),d.rev++},defaults(){n=Th(),r=s=null;for(let v in e)delete e[v];try{localStorage.removeItem(Td)}catch{}d.rev++},listen(v,S){s=null,r={k:v,done:S,t:0,base:new Map}},stop(){r=s=null,d.rev++},calibrate(v){let S=d.source(v);return r=null,s=S?{k:v,...S,lo:9,hi:-9}:null,!!S},calibrated(){let v=s;if(s=null,!v||v.hi-v.lo<.5)return!1;let S=e[v.k]?.raw??0;return xn[v.k].kind==="mid"&&(S-v.lo<.15*(v.hi-v.lo)||v.hi-S<.15*(v.hi-v.lo))?!1:(n.cal[`${v.d}/${v.a}`]=[v.lo,S,v.hi],delete e[v.k],a(),d.rev++,!0)},poll(v){let S=[];try{S=[...navigator.getGamepads?.()||[]]}catch{}let u=new Set;for(let p of S){if(!p||p.connected===!1||!p.axes?.length)continue;let m=p.id||"Gamepad",_=Uy(m),y=_;for(let E=2;u.has(y);E++)y=`${_}#${E}`;u.add(y);let b=t.get(y);b||(b={d:y,name:Fy(m),std:p.mapping==="standard",map:Dy[_]||Ny({id:m}),raw:[],live:[],down:[],awake:!1,age:0},t.set(y,b),d.news={t:`${b.name} connected`,age:0},d.rev++),b.pad=p,b.age+=v,b.raw=[...p.axes];let w=!b.awake&&b.raw.some(E=>E!==0);w&&(b.awake=!0,d.rev++),b.raw.forEach((E,C)=>{E!==0&&(b.live[C]=!0)});let M=[...p.buttons].map(E=>!!E.pressed);b.hit=w||b.age<.3?[]:M.map((E,C)=>E&&!b.down[C]),b.down=M}for(let[p,m]of t)u.has(p)||(t.delete(p),d.news={t:`${m.name} disconnected`,age:0,lever:m.map.a.coll!==void 0&&!m.std},d.rev++);d.news&&(d.news.age+=v)>5&&(d.news=null);let h=c();return t.size&&x(h,v),d.out=h,h}},g=(v,S)=>Object.values(n.bind).some(u=>u&&u.d===v&&u.a===S);function x(v,S){for(let h in xn){let p=d.source(h);if(!p){delete e[h];continue}let m=t.get(p.d),_=e[h];if((!_||_.id!==`${p.d}/${p.a}`)&&(_=e[h]={id:`${p.d}/${p.a}`,t:0,q:[],v:null,armed:!1,out:0}),!m.live[p.a]){_.out=0,_.ok=!1;continue}let y=m.raw[p.a];if(_.t+=S,xn[h].calm){for(_.q.push([_.t,y]);_.q.length>1&&_.q[0][0]<_.t-.12;)_.q.shift();let P=_.q.map(U=>U[1]).sort((U,N)=>U-N)[_.q.length>>1];_.lag=_.lag===void 0?P:_.lag+(P-_.lag)*(1-Math.exp(-S/.06)),y=_.lag}_.raw=y;let[b,w,M]=n.cal[_.id]||[-1,0,1],E=l(h),C=E.curve,I=P=>(1-C)*P+C*P*P*P;if(xn[h].kind==="mid"){let P=wd(y>=w?(y-w)/(M-w):(y-w)/(w-b));xn[h].neg&&(P=-P),E.inv&&(P=-P),_.from??=P,(Math.abs(P)<.15||Math.abs(P-_.from)>.25)&&(_.armed=!0),_.out=_.armed?I(Math.abs(P)<=E.dz?0:(P-Math.sign(P)*E.dz)/(1-E.dz)):0}else{let P=wd((M-y)/(M-b),0,1);E.inv&&(P=1-P),P=wd((P-E.dz)/(1-2*E.dz),0,1),_.armed=!0,_.out=h==="coll"?.5+.5*I(2*P-1):I(P)}_.ok=!0}if(r||s)for(let h in i)delete i[h];else{for(let h of["lat","lon","ped"])e[h]?.ok&&(v[h]=e[h].out);if(e.coll?.ok&&(v.coll=e.coll.out*100),e.brkL?.ok||e.brkR?.ok){let h=e.brkL?.ok?e.brkL.out:null,p=e.brkR?.ok?e.brkR.out:null;v.brk=[h??p,p??h]}v.centre=!!e.ped?.ok&&!e.ped.armed;for(let h in Xa){let p=d.button(h),m=p&&t.get(p.d);if(h==="look"){v.look=m&&m.awake?_p(m.raw[p.i]):null;continue}!m||!m.down[p.i]?delete i[h]:m.hit[p.i]?i[h]=1e-6:i[h]&&(i[h]+=S),i[h]&&(v.btn[h]=i[h])}}for(let h in e)e[h].ok&&Math.abs(e[h].out-(o[h]??(o[h]=e[h].out)))>(xn[h].calm?.06:.012)&&(o[h]=e[h].out,v.moved=!0);if((v.look||Object.keys(v.btn).length)&&(v.moved=!0),s&&t.has(s.d)){let h=e[s.k]?.raw??t.get(s.d).raw[s.a];s.lo=Math.min(s.lo,h),s.hi=Math.max(s.hi,h)}r&&f(S)}function f(v){let S=r;if(S.t+=v,S.t>15){r=null,d.rev++,S.done("Nothing moved. Nothing was changed.");return}let u=(h,p)=>{for(let m in n[h])n[h][m]&&n[h][m].d===p.d&&n[h][m].a===p.a&&n[h][m].i===p.i&&!!n[h][m].hat==!!p.hat&&delete n[h][m];n[h][S.k]=p,r=null,delete e[S.k],a(),d.rev++,S.done("")};for(let[h,p]of t){let m=S.base.get(h)||S.base.set(h,[]).get(h);if(p.raw.forEach((y,b)=>{m[b]===void 0&&p.live[b]&&(m[b]=y)}),xn[S.k]){let y=p.raw.findIndex((b,w)=>Math.abs(b)<1.02&&Math.abs(m[w])<1.02&&Math.abs(b-m[w])>.5);if(y>=0){u("bind",{d:h,a:y});return}continue}if(S.k==="look"){let y=p.raw.findIndex((b,w)=>_p(b)&&Math.abs(m[w])>1.02);if(y>=0){u("btn",{d:h,i:y,hat:!0});return}continue}let _=p.hit.findIndex(Boolean);if(!(_<0)){if(!p.std&&(p.map.trigger||[]).includes(_)){S.t=0,S.done("The trigger stays free. Press another button.");return}u("btn",{d:h,i:_});return}}}return d}var vn=(n,t=-1,e=1)=>Math.min(e,Math.max(t,n)),Ls=n=>Math.round(n).toLocaleString("en-US"),Ad={cyc:1,ped:1},bp=10,Ah={t:[7.2,2.6,0],az:160,el:13,d:29,fov:36,label:"Chase"},Rd={...Ah,eye:[3.12,2.56,0],label:"Pilot"},Mp=`<div class="fdata"><dl>
  <div><dt>Rotor</dt><dd id="f-nr"></dd></div><div><dt>Torque</dt><dd id="f-tq"></dd><i class="meter"><i id="f-mtq"></i></i></div>
  <div><dt>Collective</dt><dd id="f-coll"></dd></div><div><dt>Height</dt><dd id="f-alt"></dd></div><div><dt>Climb</dt><dd id="f-vs"></dd></div>
  <div><dt>Airspeed</dt><dd id="f-air"></dd></div><div><dt>Heading</dt><dd id="f-hdg"></dd></div>
  <div class="drift"><dt>Drift</dt><dd id="f-drift"></dd><svg viewBox="-50 -50 100 100" aria-hidden="true"><circle r="46"/><circle r="23"/><path d="M0-46V46M-46 0H46"/><path class="nose" d="M0-13L7 10H-7Z"/><line id="f-dv" x1="0" y1="0" x2="0" y2="0"/><circle id="f-dp" r="4"/></svg></div></dl></div>`,Sp=`<div class="chal infly" role="group" aria-label="Challenges">${Object.entries(uo).map(([n,t])=>`<button data-ch="${n}" aria-pressed="false">${t.name}<small></small></button>`).join("")}</div>
  <div class="frun" id="f-run" hidden><div><b id="r-big"></b><span id="r-txt" role="status"></span></div><svg viewBox="-50 -50 114 100" aria-hidden="true"><path d="M0-9L5 7H-5Z"/><rect id="r-box" x="-20" y="-20" width="40" height="40"/><circle id="r-dot" r="4.5"/><g id="r-up"><path class="ax" d="M58-40V40"/><rect x="53" y="-20" width="10" height="40"/><circle id="r-h" cx="58" r="4"/></g></svg><button id="r-x">Stop</button></div>`,wp=`<div class="fctl">
  <div class="fbtn"><button id="f-power" aria-pressed="false">Start engines</button><button id="f-assist" aria-pressed="true">Assist</button><button id="f-raw" aria-pressed="false">Raw</button><button id="f-thermal" aria-pressed="false">Thermal</button><button id="f-sound" aria-pressed="false">Sound</button><button id="f-reset">Back to the pad</button></div>
  <div class="lever" id="lever" role="group" aria-label="Collective lever"><u hidden></u><i></i><b></b><span>Collective</span></div>
  <div class="sticks"><div class="pad" id="cyc" role="group" aria-label="Cyclic stick"><u></u><b></b><span>Cyclic</span></div>
  <div class="ped" id="pedals" role="group" aria-label="Pedals"><u></u><b></b><span>Pedals</span></div></div></div>
  <div class="fnote" id="f-note" role="status" hidden></div>
  <div class="fwarn" id="f-warn" role="alert" hidden><b></b><button id="f-again">Back to the pad</button></div>`,fo=(n,t,e="")=>`<dt${e&&` class="${e}"`}>${n}</dt><dd${e&&` class="${e}"`}>${t}</dd>`,Ep=`<div id="fkeys"><h2>Fly</h2><dl>${[["W, S","collective: hold for up, down"],["Shift","with W or S: slower, for fine changes"],["Arrows","cyclic: forward, back, left, right"],["A, D","pedals: turn left, right"],["E","engines on or off"],["Q","Assist or Raw"],["R","back to the pad"],["C","chase or study camera"],["V","pilot camera: drag or hat to look around"],["M","sound on or off"],["1, 2","challenges: hover box, precision landing"],["H","hide the panels"]].map(([n,t])=>fo(n,t,"desk")).join("")}
  ${fo("Lever, stick, pedals","drag and hold","touch")}${fo("Joystick","stick, throttle and pedals work at once")}${fo("Gamepad","left stick: collective, pedals. Right stick: cyclic. A: engines")}${fo("Assist","holds the hover when you let go")}${fo("Raw","no help at all")}</dl></div>
  <button id="su-open">Set up joystick, throttle, pedals</button>`;function Tp({$:n,onInput:t,camera:e,look:i,sound:r}){let s=js(),o=!1,a=Ga(),l={},c={},d={lon:0,lat:0,ped:0,climb:0},g={climb:0},x=0,f=yp(),v={on:!1,at:0,d:0,seen:!1},S=()=>{v.on=!1,v.seen=!1},u={},h={},p=()=>Object.assign(h,{on:!0,up:!1,hit:!1,t:0});p();let m=null,_=L=>{m={t:L,until:s.t+3}},y=null,b=!1,w="apache.best",M={};try{M=JSON.parse(localStorage.getItem(w))||{}}catch{}let E=L=>`${L}${a.assist?"":"Raw"}`,C=()=>{for(let L of document.querySelectorAll("[data-ch]")){let k=M[E(L.dataset.ch)];L.lastElementChild.textContent=k===void 0?"":`best ${k}`,L.setAttribute("aria-pressed",String(!!y&&y.kind===L.dataset.ch))}n("#f-run").hidden=!y,document.body.classList.toggle("run",!!y)},I=L=>{if(!y||y.done||(b||=!a.assist,y=up(y,s,L),!y.done))return;let k=`${y.kind}${b?"Raw":""}`;if(!s.stop&&!(M[k]>=y.score)){y.text+=M[k]===void 0?"":", a new best",M[k]=y.score;try{localStorage.setItem(w,JSON.stringify(M))}catch{}}C()},P=(L,k)=>{let z=n(L);z.textContent!==k&&(z.textContent=k)},U=()=>{C(),n("#f-power").textContent=a.power?"Stop engines":"Start engines";for(let[L,k]of[["#f-power",a.power],["#f-assist",a.assist],["#f-raw",!a.assist]])n(L).setAttribute("aria-pressed",String(!!k))},N={get on(){return o},get s(){return s},get c(){return a},tour:g,io:f,lv:v,park:h,enter(){s=js(),Object.assign(a,Ga()),g.climb=0;for(let L in d)d[L]=0;for(let L in l)delete l[L];for(let L in c)delete c[L];S(),p(),o=!0,y=null,U()},leave(){o=!1,y=null,C();for(let L of["#f-note","#f-warn"])n(L).hidden=!0},reset(){let L=a.power,k=a.assist;s=L?js({om:K.om0,start:1,qe:9e3,ng:K.ngIdle+.08}):js(),y=null,Object.assign(a,Ga({power:L,assist:k})),S(),p(),U()},put(L,k={}){y=null,s=rp(L),Object.assign(a,Ga({power:1,assist:a.assist,coll:s.coll}),k),S(),p(),U()},get run(){return y},get best(){return M},challenge(L){N.put(uo[L].from),y=hp(L),b=!1,n("[data-tab=stick]").click(),U()},box:()=>y&&y.kind==="hover"&&!y.done?{at:[0,K.cgH+K.strut+uo.hover.up,0],in:y.in}:null,power(){a.power=a.power?0:1,U()},assist(L){a.assist!==L&&(a.assist=L,a.coll=s.coll,U())},step(L){let k=(ot,G)=>(l[ot]?1:0)-(l[G]?1:0),z={climb:k("w","s"),lon:k("arrowup","arrowdown"),lat:k("arrowright","arrowleft"),ped:k("d","a")};for(let ot in d)d[ot]+=vn(z[ot]-d[ot],-L*(z[ot]?2.2:4),L*(z[ot]?2.2:4));let Q=B(),it=q(L,d.climb||Q.climb||g.climb||c.coll!==void 0),Tt=a.assist?1:.35;a.lon=vn((c.lon??0)*(a.assist?1:.5)+d.lon*Tt+Q.lon*(a.assist?1:.5)+it.lon*(a.assist?1:Ad.cyc)),a.lat=vn((c.lat??0)*(a.assist?1:.5)+d.lat*Tt+Q.lat*(a.assist?1:.5)+it.lat*(a.assist?1:Ad.cyc)),a.ped=vn((c.ped??0)+d.ped*(a.assist?1:.6)+Q.ped+it.ped*(a.assist?1:Ad.ped));let lt=d.climb*(l.shift?.3:1)+Q.climb+g.climb;return a.lever=v.on?it.coll:null,v.on?(a.climb=0,a.coll=it.coll):a.assist?a.climb=vn(lt+(c.coll===void 0?0:(c.coll-s.coll)/12)):a.coll=vn(c.coll??a.coll+lt*26*L,0,100),s=op(s,a,L),I(L),s},wash:()=>lp(s,a.wind),place:()=>cp(s),read:()=>ap(s),draw(L){P("#f-nr",`${Ls(L.nr)}%`),P("#f-tq",`${Ls(L.torque)}% approx.`),P("#f-coll",`${Ls(L.coll)}%`),P("#f-alt",`${Ls(L.agl/.3048)} ft`),P("#f-vs",`${Ls(Math.round(L.climb*196.85/10)*10).replace("-0","0")} ft/min`),P("#f-air",`${Ls(L.air/yd)} kt`),P("#f-hdg",`${String(Ls(L.heading)%360).padStart(3,"0")}\xB0`),n("#f-mtq").style.width=`${vn(L.torque/100,0,1)*100}%`,n("#f-tq").classList.toggle("over",L.torque>100.5),n("#f-nr").classList.toggle("over",!!L.lowNr);let k=Math.hypot(...L.drift),z=k<.02?0:46*Math.min(1,Math.sqrt(k/15)),Q=k?L.drift[1]/k*z:0,it=k?-L.drift[0]/k*z:0;n("#f-dv").setAttribute("x2",Q),n("#f-dv").setAttribute("y2",it),n("#f-dp").setAttribute("cx",Q),n("#f-dp").setAttribute("cy",it),P("#f-drift",`${k.toFixed(k<9.95?1:0)} m/s`),n("#lever").style.setProperty("--v",s.coll/100);let lt=n("#cyc");lt.style.setProperty("--x",a.lat),lt.style.setProperty("--y",-a.lon),lt.style.setProperty("--ax",vn(s.lat)),lt.style.setProperty("--ay",-vn(s.lon));let ot=n("#pedals");if(ot.style.setProperty("--x",a.ped),ot.style.setProperty("--ax",vn(s.pdl)),y){let ht=y.kind==="hover",At=uo[y.kind],[ft,Lt,Yt]=y.off,st=Math.cos(s.psi),ct=Math.sin(s.psi),dt=Math.hypot(ft,Lt);P("#r-big",y.done?`${y.score}`:ht?`${y.held.toFixed(1)} s`:`${dt.toFixed(dt<9.95?1:0)} m`),P("#r-txt",y.done?y.text:ht?y.in?"Inside: hold it for 30 s":"Get the dot into the box":"Land on the spot, nose to the north"),P("#r-x",y.done?"Again":"Stop");let pt=dt>0?(ht?Math.min(46,dt/At.half*20):46*Math.min(1,Math.sqrt(dt/100)))/dt:0,xt=(ft*ct-Lt*st)*pt,Ft=(ft*st+Lt*ct)*pt;n("#r-box").setAttribute("transform",`translate(${ht?0:999})`),n("#r-dot").setAttribute("cx",ht?-xt:xt),n("#r-dot").setAttribute("cy",ht?-Ft:Ft),n("#r-up").style.display=ht?"":"none",n("#r-h").setAttribute("cy",ht?vn(-Yt/At.half,-2,2)*20:0),n("#f-run").classList.toggle("in",y.in),n("#f-run").classList.toggle("hov",ht)}let G=L.stop||L.warn,tt=n("#f-warn");tt.hidden=!G,Y(),G&&(P("#f-warn b",G),n("#f-again").hidden=!(L.stop||L.warn==="Hard landing"))},key(L,k){let z=L.key.toLowerCase();if(L.ctrlKey||L.metaKey||L.altKey)return!1;if(z==="shift")return l.shift=k,!1;if(["w","s","a","d","arrowup","arrowdown","arrowleft","arrowright"].includes(z))return l[z]=k,L.preventDefault(),!0;if(!k||L.repeat)return!1;if(z==="e")N.power();else if(z==="q")N.assist(!a.assist);else if(z==="r")N.reset();else if(z==="c")e();else if(z==="v")e("pilot");else if(z==="m")r();else if(z==="1"||z==="2")N.challenge(z==="1"?"hover":"land");else return!1;return!0},release(){for(let L in l)delete l[L];for(let L in c)delete c[L]}};function B(){let L={lon:0,lat:0,ped:0,climb:0},k=[...f.devs.values()].find(it=>it.std&&!f.uses(it.d));if(!k||f.waiting||f.calibrating)return L;let z=it=>{let Tt=k.raw[it]||0;return Math.abs(Tt)<.12?0:(Tt-Math.sign(Tt)*.12)/.88};Object.assign(L,{ped:z(0),climb:-z(1),lat:z(2),lon:-z(3)});let Q=k.down[0]?1:0;return Q&&!x&&N.power(),x=Q,(Q||L.ped||L.climb||L.lat||L.lon)&&t(),L}function q(L,k){let z=f.out;if(z.moved&&t(),z.coll===null)S();else{let it=z.coll-s.coll;v.seen||Object.assign(v,{seen:!0,at:z.coll,d:it});let Tt=s.ground&&s.om<K.om0*.9;k||Tt&&z.coll>3?(v.on=!1,v.at=z.coll):!v.on&&Math.abs(z.coll-v.at)>1&&(Math.abs(it)<3||Math.abs(v.d)<3||it*v.d<0)&&(v.on=!0),Tt&&z.coll<=3&&(v.on=!0),v.d=it}let Q=!s.ground;for(let it of["power","assist","reset","cam"]){let Tt=z.btn[it],lt=Q&&(it==="reset"||it==="power"&&a.power)?.8:0;Tt?u[it]||(u[it]=Tt>lt,u[it]&&{power:N.power,assist:()=>N.assist(!a.assist),reset:N.reset,cam:e}[it]()):(u[it]===!1&&_(it==="reset"?"Hold the button to go back to the pad":"Hold the button to stop the engines"),delete u[it])}if(z.look&&i(z.look[0]*L,z.look[1]*L),!z.brk)p();else if(h.on){let it=Math.max(...z.brk);it>.5&&h.up?h.hit=!0:it<.1&&(h.up=!0,h.hit&&(h.on=!1))}else h.t=s.ground&&Math.hypot(s.vn,s.ve)<.3&&Math.min(...z.brk)>.5?h.t+L:0,h.t>1.5&&p();return a.brk=h.on?null:z.brk,z}function Y(){let L=f.out,k=L.coll!==null&&!v.on,z=n("#lever u");z.hidden=!k,k&&z.style.setProperty("--h",L.coll/100),m&&s.t>m.until&&(m=null);let Q=f.news?f.news.t+(f.news.lever&&!s.ground?". The collective stays where it is":""):m?m.t:k&&Math.abs(L.coll-s.coll)>3?s.ground?"Pull the throttle back to take the collective":`Move the throttle to ${Ls(s.coll)}% to take the collective`:L.centre?"Centre the pedals to use them":!a.power&&!s.ground?a.assist&&!v.on?"Engines off. Assist glides and lands: you steer":"Engines off. Collective down, then flare near the ground":"",it=n("#f-note");it.hidden=!Q||!!s.stop,Q&&P("#f-note",Q)}let W=(L,k,z)=>{let Q=n(L),it=null,Tt=lt=>{let ot=Q.getBoundingClientRect();k(vn((lt.clientX-ot.left)/ot.width*2-1),vn((lt.clientY-ot.top)/ot.height*2-1),lt)};Q.addEventListener("pointerdown",lt=>{it=lt.pointerId;try{Q.setPointerCapture(it)}catch{}Q.classList.add("held"),Tt(lt),t()}),Q.addEventListener("pointermove",lt=>{lt.pointerId===it&&(Tt(lt),t())});for(let lt of["pointerup","pointercancel","lostpointercapture"])Q.addEventListener(lt,ot=>{ot.pointerId===it&&(it=null,Q.classList.remove("held"),z())})};W("#lever",(L,k)=>{c.coll=vn((1-(k*1.12+1)/2)*100,0,100)},()=>{delete c.coll}),W("#cyc",(L,k)=>{let z=Q=>Math.abs(Q)<.08?0:vn(Q*1.15);c.lat=z(L),c.lon=-z(k)},()=>{delete c.lat,delete c.lon}),W("#pedals",L=>{c.ped=Math.abs(L)<.08?0:vn(L*1.12)},()=>{delete c.ped}),n(".fctl").addEventListener("click",L=>{L.detail&&L.target.closest("button")?.blur()}),n("#f-power").addEventListener("click",()=>N.power()),n("#f-assist").addEventListener("click",()=>N.assist(!0)),n("#f-raw").addEventListener("click",()=>N.assist(!1));for(let L of document.querySelectorAll("[data-ch]"))L.addEventListener("click",k=>{N.challenge(L.dataset.ch),k.detail&&L.blur()});n("#r-x").addEventListener("click",L=>{y?.done?N.challenge(y.kind):(y=null,C()),L.detail&&L.target.blur()});for(let L of["#f-reset","#f-again"])n(L).addEventListener("click",()=>N.reset());return addEventListener("blur",()=>N.release()),N}var qa=n=>String(n).replace(/[&<>"]/g,t=>`&#${t.charCodeAt(0)};`),Ap=`<section id="setup" role="dialog" aria-labelledby="su-h" hidden><header><h2 id="su-h">Controls setup</h2><button id="su-close">Close</button></header>
 <p id="su-msg" role="status"></p><div id="su-body"></div><footer><button id="su-reset">Reset to defaults</button><span>Saved in this browser.</span></footer></section>`,Cd="Press Bind, then move the control you want. Calibrate if a control does not reach its ends or its middle.";function Rp({$:n,io:t,onInput:e,onOpen:i}){let r=n("#setup"),s=n("#su-body"),o=!1,a=-1,l=[],c=(u,h)=>{n("#su-msg").textContent=u,n("#su-msg").classList.toggle("hot",!!h)},d=(u,h)=>{let p=u&&t.devs.get(u.d);return p?`${p.name}, ${h?"hat":u.a!==void 0?`axis ${u.a}`:`button ${u.i+1}`}`:"Not bound"},g=(u,h)=>Object.keys(xn).filter(p=>{let m=t.source(p);return m&&m.d===u&&m.a===h}).map(p=>xn[p].name).join(", "),x=u=>u.raw.map((h,p)=>p).filter(h=>u.live[h]&&Math.abs(u.raw[h])<1.02);function f(){let u=t.waiting?.k,h=t.calibrating?.k,p=document.activeElement?.dataset?.f;s.innerHTML=`${[...t.devs].map(([m,_])=>`<div class="dev"><h3>${qa(_.name)}</h3>${x(_).map(y=>`<div class="ax"><span>Axis ${y}</span><i class="bar" data-d="${qa(m)}" data-a="${y}"><b></b></i><em>${g(m,y)}</em></div>`).join("")}${_.down.length?`<p class="btns" data-d="${qa(m)}"></p>`:""}</div>`).join("")||"<p>No device yet. Plug one in and press any of its buttons.</p>"}
     <h3>Controls</h3>${Object.entries(xn).map(([m,_])=>{let y=t.source(m),b=t.tune(m);return`<div class="fn${u===m||h===m?" on":""}"><strong>${_.name}</strong><em>${qa(d(y))}</em><i class="bar${_.kind==="end"?" end":""}" data-k="${m}"><b></b></i>
      <div class="do"><button data-f="bind:${m}">${u===m?"Cancel":"Bind"}</button><button data-f="inv:${m}" aria-pressed="${b.inv}"${y?"":" disabled"}>Invert</button><button data-f="cal:${m}"${y?"":" disabled"}>${h===m?"Done":"Calibrate"}</button></div>
      <label>Dead zone <output>${Math.round(b.dz*100)}%</output><input type="range" min="0" max="0.3" step="0.01" value="${b.dz}" data-f="dz:${m}"${y?"":" disabled"}></label><label>Curve <output>${Math.round(b.curve*100)}%</output><input type="range" min="0" max="0.9" step="0.05" value="${b.curve}" data-f="curve:${m}"${y?"":" disabled"}></label></div>`}).join("")}
     <h3>Buttons</h3>${Object.entries(Xa).map(([m,_])=>`<div class="fn bt${u===m?" on":""}"><strong>${_}</strong><em>${qa(d(t.button(m),m==="look"))}</em><div class="do"><button data-f="bind:${m}">${u===m?"Cancel":"Bind"}</button></div></div>`).join("")}`,p&&s.querySelector(`[data-f="${p}"]`)?.focus({preventScroll:!0}),l=[...s.querySelectorAll(".bar")].map(m=>({e:m,b:m.firstChild,d:m.dataset.d,a:Number(m.dataset.a),k:m.dataset.k})),a=t.rev,f.seen=v()}let v=()=>[...t.devs.values()].map(u=>x(u).length).join();s.addEventListener("click",u=>{let h=u.target.closest("button")?.dataset.f;if(!h)return;let[p,m]=h.split(":"),_=xn[m]?.name||Xa[m];p==="inv"?t.set(m,{inv:!t.tune(m).inv}):p==="bind"?t.waiting?.k===m?(t.stop(),c(Cd)):(t.listen(m,y=>{c(y||`${_} is set.`)}),c(m==="look"?"Push the hat in any direction now.":Xa[m]?`Press the button for ${_} now.`:`Move the control for ${_} now, all the way.`,!0)):p==="cal"&&(t.calibrating?.k===m?c(t.calibrated()?`${_} is calibrated.`:"That was not a full movement. Nothing was changed."):t.calibrate(m)&&c(xn[m].kind==="mid"?"Move it fully both ways, let go, then press Done.":"Move it fully both ways, then press Done.",!0)),f()}),s.addEventListener("input",u=>{let[h,p]=(u.target.dataset.f||"").split(":");p&&(u.target.previousElementSibling.textContent=`${Math.round(u.target.value*100)}%`,t.set(p,{[h]:Number(u.target.value)}),a=t.rev)});let S=u=>{u!==o&&(o=u,r.hidden=!u,u?(i(),c(Cd),f(),n("#su-close").focus()):(t.stop(),n("#help").focus({preventScroll:!0})))};return n("#su-open").addEventListener("click",()=>S(!0)),n("#su-close").addEventListener("click",()=>S(!1)),n("#su-reset").addEventListener("click",()=>{t.defaults(),c("All controls are back to their defaults."),f()}),r.addEventListener("pointerdown",e),{get open(){return o},show:S,key(u){return o?u.key==="Escape"?(t.waiting||t.calibrating?(t.stop(),c(Cd),f()):S(!1),!0):r.contains(u.target)&&!["e","q","r","c","h","w","a","s","d"].includes(u.key.toLowerCase()):!1},draw(){(a!==t.rev||f.seen!==v())&&f();for(let u of l){let h=u.k?t.val(u.k)?.ok?t.val(u.k).out:0:t.devs.get(u.d)?.raw[u.a]??0;u.b.style.setProperty("--p",u.k&&xn[u.k].kind==="end"?h:(h+1)/2)}for(let u of s.querySelectorAll(".btns")){let h=(t.devs.get(u.dataset.d)?.down||[]).flatMap((m,_)=>m?[_+1]:[]),p=h.length?`On: ${h.join(", ")}`:"";u.textContent!==p&&(u.textContent=p)}}}}var yo=new URLSearchParams(location.search),ky=Number(yo.get("idle")||25),Ne=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),go=n=>{let t=Ne(n);return t*t*t*(t*(t*6-15)+10)},ir=(n,t,e)=>n+(t-n)*e,Cp=n=>((n+180)%360+360)%360-180,We=n=>Math.round(n).toLocaleString("en-US"),se=n=>document.querySelector(n),$a=Math.PI*2,Bp=se("#app");Bp.innerHTML=`<canvas id="gl"></canvas><svg id="notes"></svg><svg id="ih" style="display:none" aria-hidden="true"><path id="ih-hz"/><path id="ih-n" d="M-18 0H-8L-4 6L0 0L4 6L8 0H18"/><g id="ih-p"><circle r="6"/><path d="M-14 0H-6M6 0H14M0-6V-12"/></g><text id="ih-t"/><text id="ih-d"/><text id="ih-a"/><text id="ih-h"/></svg><div id="labels"></div>
<div id="ui">
 <div class="head"><h1>AH-64D Apache Longbow</h1><div class="rpm"><b id="rpm">0</b><span>rpm<br>main rotor</span></div><p class="scale" id="scale"></p></div>
 <div class="data"><dl>
  <dt>Engine 1</dt><dd id="d-e1"></dd><div class="meter"><i id="m-e1"></i></div>
  <dt>Engine 2</dt><dd id="d-e2"></dd><div class="meter"><i id="m-e2"></i></div>
  <dt>Collective</dt><dd id="d-coll"></dd><div class="meter"><i id="m-coll"></i></div>
  <dt>Blade pitch</dt><dd id="d-pitch"></dd><dt>Engine output</dt><dd id="d-eng"></dd><dt>Into transmission</dt><dd id="d-inp"></dd>
  <dt>Tail rotor</dt><dd id="d-tail"></dd><dt>Blade tip speed</dt><dd id="d-tip"></dd></dl></div>
 ${Mp}
 ${Sp}
 <div class="tour"><button id="fly" aria-pressed="false">Fly</button><button id="tour"></button></div>
 <div class="parts" role="group" aria-label="Subsystems">${Object.entries(ss).map(([n,t])=>`<button data-sys="${n}" aria-pressed="false">${t.name}</button>`).join("")}
  <div class="modes" hidden><button data-mode="open" aria-pressed="true">Open</button><button data-mode="ghost" aria-pressed="false">Isolate</button><button data-mode="hide" aria-pressed="false">Alone</button></div></div>
 <div class="views" role="group" aria-label="Camera views"><button data-view="chase" class="infly" aria-pressed="false">${Ah.label}</button><button data-view="pilot" class="infly" aria-pressed="false">${Rd.label}</button>${Object.entries(Wa).map(([n,t])=>`<button data-view="${n}" aria-pressed="false">${t.label}</button>`).join("")}</div>
 <div class="draw"><canvas id="draw"></canvas></div>
 <div class="ctl"><button id="start">Start-up</button>
  <label><span>Rotor, then collective <em id="v-s"></em></span><input id="s" type="range" min="0" max="1" step="0.001" value="1" aria-label="Rotor speed, then collective"></label>
  <label><span>Explode <em id="v-x"></em></span><input id="explode" type="range" min="0" max="1" step="0.001" value="0" aria-label="Explode"></label>
  <div class="tog"><button id="xray" aria-pressed="false">X-ray</button><button id="thermal" aria-pressed="false">Thermal</button></div></div>
 ${wp}
 <div class="tabs" role="group" aria-label="Panels"><button data-tab="stick" class="infly">Fly</button><button data-tab="parts">Parts</button><button data-tab="run">Run</button><button data-tab="view">Views</button><button data-tab="data">Data</button></div>
 <div class="foot"><span>Unofficial study model, not affiliated with any manufacturer or the US Army.</span></div>
 <button id="help" aria-expanded="false" aria-controls="keys">Controls</button>
 <div id="keys" hidden><h2>Controls</h2><dl>
  <dt class="desk">Drag</dt><dd class="desk">orbit</dd><dt class="desk">Scroll</dt><dd class="desk">zoom</dd><dt class="desk">H</dt><dd class="desk">hide the panels</dd><dt class="desk">Esc</dt><dd class="desk">close this</dd>
  <dt class="touch">Drag</dt><dd class="touch">orbit</dd><dt class="touch">Pinch</dt><dd class="touch">zoom</dd>
  <dt>Parts</dt><dd>open one, then show it alone</dd><dt>Views</dt><dd>move the camera</dd><dt class="desk">Sliders</dt><dd class="desk">rotor, then collective, or explode</dd><dt class="touch">Run</dt><dd class="touch">start-up, rotor, explode, x-ray</dd><dt>Fly</dt><dd>fly the aircraft yourself</dd></dl>${Ep}</div>
 ${Ap}
</div>
<div id="ring"></div><svg id="cur" viewBox="0 0 26 26"><path d="M4 2l17 10-8 1.6-4 7.4z" fill="#1b1e1c" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>`;var Lh=document.createElement("div");Lh.id="veil";document.body.append(Lh);var os=se("#gl"),as=document.getElementById("load")||document.createElement("div");as.id="load";as.setAttribute("role","status");as.isConnected||(as.innerHTML='<b>AH-64D Apache Longbow</b><div class="bar"><i></i></div><span></span>',document.body.append(as));var Za=(n,t)=>{as.querySelector("i").style.transform=`scaleX(${n})`,t&&(as.querySelector("span").textContent=t)},kp=()=>new Promise(n=>{let t=setTimeout(n,120);requestAnimationFrame(()=>setTimeout(()=>{clearTimeout(t),n()},0))});Za(.08,"Building the aircraft");await kp();var Ld=matchMedia("(pointer: coarse)").matches||Math.min(innerWidth,innerHeight)<700,zy=(()=>{try{let n=document.createElement("canvas").getContext("webgl2"),t=n?.getExtension("WEBGL_debug_renderer_info");return String(n?n.getParameter(t?t.UNMASKED_RENDERER_WEBGL:n.RENDERER):"")}catch{return""}})(),Ph=/swiftshader|llvmpipe|softpipe|basic render|software/i.test(zy),Mn=mp({canvas:os,texSize:Ph||yo.get("tier")==="4"?1024:Ld?2048:4096,samples:Ph?0:Ld?2:4,low:Ph||yo.get("tier")==="4"}),Fi=[{samples:4,ao:!0,shadow:4096,pr:2,every:1,shade:1,lite:!1,detail:0,shadeBig:0,dust:1},{samples:4,ao:!1,shadow:2048,pr:1.25,every:2,shade:1,lite:!1,detail:0,shadeBig:0,dust:1},{samples:2,ao:!1,shadow:1024,pr:1,every:2,shade:2,lite:!1,detail:.03,shadeBig:.12,dust:.45},{samples:0,ao:!1,shadow:1024,pr:.8,every:3,shade:3,lite:!0,detail:.07,shadeBig:.3,dust:0},{samples:0,ao:!1,shadow:512,pr:.5,every:4,shade:6,lite:!0,detail:.16,shadeBig:.6,dust:0}],ti=yo.has("tier")?Math.min(Fi.length-1,Number(yo.get("tier"))||0):Ph?Fi.length-1:Ld?1:0,Vy=yo.has("tier"),Fe={w:0,h:0,phone:!1},tr=1,Fd=()=>{Fe.w=innerWidth,Fe.h=innerHeight,Fe.phone=innerWidth<=760,Mn.resize(Fe.w,Fe.h,Math.min(devicePixelRatio||1,(Fe.phone?Math.max(1,Fi[ti].pr):Fi[ti].pr)*(ti===Fi.length-1?tr:1)))},zp=async()=>{let n=ti,t=Fi[n];t.lite&&!Pp&&(Pp=!0,await Mn.warmLite().catch(()=>{}),ti!==n)||(Mn.setQuality({samples:t.samples,ao:t.ao,shadow:t.shadow,every:t.shade,lite:t.lite,detail:t.detail,shadeDetail:t.shadeBig,dust:t.dust}),Fd())},Pp=!1,Hy=zp();addEventListener("resize",Fd);var re=0,Cn=1,Oi=null,ge=null,Vp=-9,bo="open",ei="hero",_o=-9,bn={xray:0,thermal:0},rs=0,Bi=0,_n={xray:0,thermal:0,explode:0,fly:0,open:Object.fromEntries(Object.keys(ss).map(n=>[n,0]))},Qe={az:0,el:0,k:1},Xn={rotor:1.43,tail:.5,tailShaft:0,input:0,engine:0,core:0},Pd={az:0,el:0},er=20,xo=!1,Ae=0,Gy=n=>n==="chase"?Ah:n==="pilot"?Rd:Wa[n],Ni=(n,t)=>n.setAttribute("aria-pressed",String(!!t)),fi=()=>{document.querySelectorAll("[data-sys]").forEach(n=>Ni(n,n.dataset.sys===ge)),document.querySelectorAll("[data-mode]").forEach(n=>Ni(n,n.dataset.mode===bo)),document.querySelectorAll("[data-view]").forEach(n=>Ni(n,!ge&&n.dataset.view===ei)),document.querySelectorAll("button[data-tab]").forEach(n=>Ni(n,document.body.dataset.tab===n.dataset.tab)),se(".modes").hidden=!ge,Ni(se("#xray"),bn.xray),Ni(se("#thermal"),bn.thermal),Ni(se("#f-thermal"),bn.thermal),Ni(se("#fly"),Ae),se("#fly").textContent=Ae?"Back to study":"Fly",document.body.classList.toggle("fly",!!Ae),document.body.classList.toggle("night",!!bn.thermal),Xy()},yn=null,Ui=!1,Ip=0,Wy=null,Hp=()=>Wy||=import("./sound-GUNL5XZJ.js"),Gp=async()=>{if(Ui=!Ui,Ni(se("#f-sound"),Ui),!yn&&Ui){let n;try{n=new AudioContext;let{makeSound:t}=await Hp();yn||=t(n)}catch{Ui=!1,Ni(se("#f-sound"),!1);return}}Ui&&yn.ctx.resume()};addEventListener("visibilitychange",()=>{yn&&(document.hidden?yn.ctx.suspend():Ui&&yn.ctx.resume())});var Ya=()=>Object.assign(Qe,{az:0,el:0,k:1}),pi={sys(n){ge===n?(ge=null,ei="hero",_o=re):(ge=n,Vp=re,Bi=0),bo="open",Ya(),fi()},mode(n){bo=n,fi()},view(n){ge=null,ei=n,_o=re,Ya(),fi()},xray(){bn.xray^=1,bn.xray&&(bn.thermal=0,ge=null),fi()},thermal(){bn.thermal^=1,bn.thermal&&(bn.xray=0,ge=null),fi()},explode(n){Bi=n,n>.02&&ge&&(ge=null,fi())},s(n){Oi=null,xo=!1,Cn=n},fly(){if(Ae){Wp();return}document.activeElement?.blur(),Ae=1,ge=null,Bi=0,bn.xray=0,xo=!1,ei="chase",_o=re,Ya(),document.body.dataset.tab="stick",Ja(!1),Oi={from:Cn,to:0,t0:re,dur:Cn>.02?2.2:.05,then:()=>{Ue.enter(),Ae=2}},fi()},power(){Ae===2&&!Ue.c.power&&Ue.power()},climb(n){Ue.tour.climb=n},start(){xo=!0,Bi=0;let n=()=>Oi={from:0,to:.55,t0:re,dur:9,then:()=>{xo=!1}};Cn>.02?Oi={from:Cn,to:0,t0:re,dur:2.4,then:n}:n()}},Wp=(n=!1)=>{let t=()=>{Ue.leave(),Ae=0,_n.fly=0,ei="hero",_o=re,Ya(),document.body.dataset.tab="parts";let e=Wa.hero;Object.assign(je,{az:e.az,el:e.el,d:e.d*(Fe.phone?1.6:1),fov:e.fov,vel:{}}),e.t.forEach((i,r)=>{je.t[r]=i}),Cn=0,Oi={from:0,to:1,t0:re,dur:2.5},fi()};if(n){t();return}Lh.classList.add("on"),setTimeout(()=>{Ae&&t(),Lh.classList.remove("on")},260)},Xp=n=>{document.body.dataset.tab=n,fi()},Lp=se("#notes"),sr=[];function Xy(){let n=ge?ss[ge].notes:[];sr.src!==n&&(se("#labels").innerHTML="",Lp.innerHTML="",sr=n.map(([t,e,i,r])=>{let s=document.createElement("div");s.className="note",s.innerHTML=`${i}<small></small>`,se("#labels").append(s);let o=document.createElementNS("http://www.w3.org/2000/svg","line"),a=document.createElementNS("http://www.w3.org/2000/svg","circle");return a.setAttribute("r",2.5),Lp.append(o,a),{node:t,p:e,f:r,el:s,l:o,c:a,w:0,h:0,side:0}}),sr.src=n)}function qy(n,t){let e=Fe.phone,i=e?10:330,r=e?Fe.w-10:Fe.w-250,s=e?120:110,o=Fe.h-(e?270:250),a=[];for(let l of sr){let c=Mn.craft.anchor(l.node,l.p),d=c&&Mn.project(c);l.on=!!d&&t>.01&&d[0]>4&&d[0]<Fe.w-4&&d[1]>40&&d[1]<Fe.h-60;for(let x of[l.el,l.l,l.c])x.style.opacity=l.on?t:0;if(!l.on)continue;let g=l.f(n);g!==l.txt&&(l.txt=g,l.el.lastChild.textContent=g,l.w=l.el.offsetWidth,l.h=l.el.offsetHeight),l.q=d,a.push(l)}if(!e&&a.length>1&&ss[ge]?.row){let l=a.sort((g,x)=>g.q[0]-x.q[0]),c=Math.max(s-30,Math.min(...l.map(g=>g.q[1]))-ss[ge].row),d=i;l.forEach((g,x)=>{let f=l.slice(x).reduce((v,S)=>v+S.w+14,0);g.x=Ne(g.q[0]-g.w/2,d,Math.max(d,r-f)),d=g.x+g.w+14});for(let g of l){g.el.style.transform=`translate(${g.x.toFixed(1)}px,${c.toFixed(1)}px)`;let x=Ne(g.q[0],g.x+8,g.x+g.w-8);for(let[f,v]of[["x1",x],["y1",c+g.h],["x2",g.q[0]],["y2",g.q[1]]])g.l.setAttribute(f,v);g.c.setAttribute("cx",g.q[0]),g.c.setAttribute("cy",g.q[1])}return}if(!sr.sided&&a.length&&t>.01){let l=[...a].sort((c,d)=>c.q[0]-d.q[0]);l.forEach((c,d)=>{c.side=d<Math.round(l.length/2)?-1:1}),sr.sided=!0}for(let l of a)l.side||(l.side=a.filter(c=>c.side<0).length<=a.filter(c=>c.side>0).length?-1:1);for(let l of[-1,1]){let c=a.filter(x=>x.side===l).sort((x,f)=>x.q[1]-f.q[1]),d=s,g=e?Math.min(...a.map(x=>x.q[1]))-24:1e9;c.forEach((x,f)=>{let v=c.slice(f).reduce((h,p)=>h+p.h+14,0);x.y=Ne(x.q[1]-x.h/2-46,d,Math.max(d,Math.min(o,g)-v)),d=x.y+x.h+14;let S=e?0:1;x.x=l<0?Math.max(i,S?Math.min(i+60,x.q[0]-x.w-60):i):Math.min(r,S?Math.max(r-60,x.q[0]+x.w+60):r)-x.w,x.el.style.transform=`translate(${x.x.toFixed(1)}px,${x.y.toFixed(1)}px)`;let u=l<0?x.x+x.w:x.x;x.l.setAttribute("x1",u),x.l.setAttribute("y1",x.y+x.h/2),x.l.setAttribute("x2",x.q[0]),x.l.setAttribute("y2",x.q[1]),x.c.setAttribute("cx",x.q[0]),x.c.setAttribute("cy",x.q[1])})}}var po=se("#draw"),ve=po.getContext("2d");function $y(n){let t=po.getBoundingClientRect();if(t.width<20)return;let e=Math.min(2,devicePixelRatio||1),i=Math.round(t.width*e),r=Math.round(t.height*e);(po.width!==i||po.height!==r)&&(po.width=i,po.height=r);let s=bn.thermal,o=s?"#eef0ee":"#1b1e1c",a=s?"#a3aaa5":"#5b615d",l=s?"#ff8a55":"#ff5a1f",c=t.width<360,d=Math.min(t.width/(c?250:520),t.height/176)*e;ve.setTransform(d,0,0,d,0,0),ve.clearRect(0,0,i/d,r/d),ve.font="12px Inter, sans-serif",ve.textBaseline="middle";let g=Ne(n.nr/20),x=Ne(n.torque/100),f=c?.48:1,v=m=>m*f,S=(m,_,y,b,w,M=1)=>{ve.lineCap="butt",ve.strokeStyle=g>.02&&M?l:a,ve.lineWidth=2+4*x*M,ve.setLineDash([9,5]),ve.lineDashOffset=-(w*14/$a)%14,ve.beginPath(),ve.moveTo(v(m),_),ve.lineTo(v(y),b),ve.stroke(),ve.setLineDash([])},u=(m,_,y,b,w)=>{ve.strokeStyle=o,ve.lineWidth=1.4,ve.beginPath(),ve.arc(v(m),_,y,0,$a),ve.stroke(),ve.lineWidth=2,ve.beginPath();for(let M=0;M<w;M++){let E=b+M/w*$a;ve.moveTo(v(m),_),ve.lineTo(v(m)+Math.cos(E)*y,_+Math.sin(E)*y)}ve.stroke()},h=(m,_,y,b)=>{ve.fillStyle=s?"#1c211e":"#fff",ve.strokeStyle=o,ve.lineWidth=1.4,ve.beginPath(),ve.rect(v(m)-y*f/2,_-b/2,y*f,b),ve.fill(),ve.stroke()},p=(m,_,y,b=a,w="center")=>{c||(ve.fillStyle=b,ve.textAlign=w,ve.fillText(m,v(_),y))};S(62,34,130,34,Xn.engine),S(62,142,130,142,Xn.engine),S(130,34,178,74,Xn.input),S(130,142,178,102,Xn.input),S(200,88,392,88,Xn.tailShaft),S(392,88,470,60,Xn.tailShaft),h(36,34,56,26),h(36,142,56,26),h(130,34,24,24),h(130,142,24,24),h(392,88,22,22),u(186,88,c?24:34,Xn.rotor,4),u(472,58,c?16:24,Xn.tail,4),p("Engine 1",36,34,o),p("Engine 2",36,142,o),p(`${We(n.engine)}`,92,18),p(`${We(n.input)}`,172,34,a,"left"),p(`Main rotor ${We(n.rotor)}`,186,140,o,"left"),p(`Tail shaft ${We(n.tailShaft)} approx.`,300,70),p(`Tail rotor ${We(n.tail)}`,472,98,o),p(`${We(n.engine)} \xF7 ${fe.noseGearbox.toFixed(3)} \xF7 ${fe.mainTransmission.toFixed(2)} = ${We(n.rotor)} rpm`,186,162,a,"left")}var Dp=se("#cur"),Dd=se("#ring"),ue={on:!1,t0:0,i:0,from:[innerWidth*.6,innerHeight*.6],pos:[innerWidth*.6,innerHeight*.6],drag:null},Ds=0,Nd={fly:"#fly",power:"#f-power",climb:"#lever"},Yy=([,n,t])=>Nd[n]?se(Nd[n]):se(n==="sys"?`[data-sys=${t}]`:n==="explode"?"#explode":n==="s"?"#s":"#"+n),Np=([,n])=>n==="fly"?document.body.dataset.tab:Nd[n]?"stick":n==="sys"?"parts":"run",Rh=n=>{let t=Yy(n).getBoundingClientRect();if(n[1]==="climb"){let e=se("#lever b").getBoundingClientRect();return[e.left+e.width*.6,e.top+e.height*.5]}if(n[1]==="explode"||n[1]==="s"){let e=n[1]==="s"?Cn:Bi;return[t.left+8+(t.width-16)*e,t.top+t.height/2]}return[t.left+Math.min(t.width*.6,120),t.top+t.height*.6]},Od=()=>{se("#tour").textContent=ue.on?Fe.phone?"Take over":"Auto tour: click anywhere to take over":vo&&!Ds?"Start tour":"Resume tour"},Zy=()=>{Ae&&Wp(!0),ge=null,bo="open",bn.xray=bn.thermal=0,Bi=0,ei="hero",_o=re,xo=!1,Ya(),Cn<.999&&(Oi={from:Cn,to:1,t0:re,dur:2.5}),fi()},Dh=()=>{vo=0,ue.on=!0,ue.t0=re,ue.i=0,ue.drag=null,ue.from=[...ue.pos],document.body.classList.remove("clean"),Zy(),Od()},ki=()=>{Ds=re,ue.on&&(ue.on=!1,Ue.tour.climb=0,ue.drag=null,Od())};function Jy(){let n=re-ue.t0;n>xp&&(Dh(),n=0);let t=gp[ue.i];if(t){if(Fe.phone&&document.body.dataset.tab!==Np(t)&&n>t[0]-1.2&&Xp(Np(t)),n>t[0]-.85){let e=Rh(t),i=go((n-t[0]+.85)/.75);ue.go||(ue.go=[...ue.pos]),ue.pos=[ir(ue.go[0],e[0],i),ir(ue.go[1],e[1],i)]}if(n>=t[0]){let e=Rh(t);ue.go=null,ue.ring=re,ue.rp=e,Dd.style.translate=`${e[0]}px ${e[1]}px`,t[1]==="explode"||t[1]==="s"?ue.drag={k:t[1],from:t[1]==="s"?Cn:Bi,to:t[2],t0:re,dur:1.8}:pi[t[1]](t[2]),ue.i++}}if(Ue.tour.climb&&Ae===2&&!ue.go&&(ue.pos=Rh([0,"climb"])),ue.drag){let e=ue.drag,i=ir(e.from,e.to,go((re-e.t0)/e.dur));pi[e.k](i),ue.pos=Rh([0,e.k]),re-e.t0>e.dur&&(ue.drag=null)}}addEventListener("pointerdown",n=>{n.isTrusted&&n.target.id!=="tour"&&ki()},!0);se("#tour").addEventListener("click",()=>{ue.on?ki():Dh()});Bp.addEventListener("click",n=>{let t=n.target.closest("button");t&&(Ds=re,ki(),t.dataset.sys?pi.sys(t.dataset.sys):t.dataset.mode?pi.mode(t.dataset.mode):t.dataset.view?pi.view(t.dataset.view):t.dataset.tab?Xp(t.dataset.tab):["xray","thermal","start","fly"].includes(t.id)?pi[t.id]():t.id==="f-thermal"?pi.thermal():t.id==="f-sound"&&Gp())});se("#tour").addEventListener("click",n=>n.stopPropagation(),!0);se("#s").addEventListener("input",n=>{ki(),pi.s(Number(n.target.value))});se("#explode").addEventListener("input",n=>{ki(),pi.explode(Number(n.target.value))});var Ja=n=>{se("#keys").hidden=!n,se("#help").setAttribute("aria-expanded",n)};se("#help").addEventListener("click",()=>{ki(),Ja(se("#keys").hidden)});os.addEventListener("pointerdown",()=>Ja(!1));addEventListener("keydown",n=>{ki(),!Nh.key(n)&&(Ae===2&&Ue.key(n,!0)||(n.key==="Escape"&&Ja(!1),!n.ctrlKey&&!n.metaKey&&!n.altKey&&n.key.toLowerCase()==="h"&&document.body.classList.toggle("clean")))});addEventListener("keyup",n=>{Ae===2&&(Ue.key(n,!1),Ds=re)});var Ue=Tp({$:se,onInput:()=>ki(),sound:Gp,camera:n=>pi.view(n?ei===n?"chase":n:ei==="chase"?"hero":"chase"),look:(n,t)=>{Qe.az-=n*70,Qe.el=Ne(Qe.el+t*45*(ei==="pilot"?-1:1),-40,80)}}),Nh=Rp({$:se,io:Ue.io,onInput:()=>ki(),onOpen:()=>Ja(!1)}),nr=new Map,Ih=0;os.addEventListener("pointerdown",n=>{nr.set(n.pointerId,[n.clientX,n.clientY]),os.setPointerCapture(n.pointerId),os.classList.add("drag")});os.addEventListener("pointermove",n=>{let t=nr.get(n.pointerId);if(t&&(Ds=re,nr.size===1&&(Qe.az-=(n.clientX-t[0])*.28,Qe.el=Ne(Qe.el+(n.clientY-t[1])*.2,-40,80)),nr.set(n.pointerId,[n.clientX,n.clientY]),nr.size===2)){let[e,i]=[...nr.values()],r=Math.hypot(e[0]-i[0],e[1]-i[1]);Ih&&(Qe.k=Ne(Qe.k*(Ih/r),.4,2.4)),Ih=r}});for(let n of["pointerup","pointercancel"])os.addEventListener(n,t=>{nr.delete(t.pointerId),Ih=0,os.classList.remove("drag")});os.addEventListener("wheel",n=>{n.preventDefault(),ki(),Qe.k=Ne(Qe.k*Math.exp(n.deltaY*.0012),.4,2.4)},{passive:!1});var qp=5.2,je={t:[...Wa.hero.t],az:37,el:3,d:15.5,fov:34,vel:{}},Up=(n,t,e,i,r)=>{let s=2/r,o=s*i,a=1/(1+o+.48*o*o+.235*o*o*o),l=n[t]-e,c=je.vel,d=t+(n===je?"":"t"),g=((c[d]||0)+s*l)*i;c[d]=((c[d]||0)-s*g)*a,n[t]=e+(l+g)*a},Fp=new Map,Op=(n,t,e,i,r)=>{let s=`${t}`,o=n===_n?`v:${s}`:`o:${s}`,a=Fp.get(o)||0,l=2/(r*.5),c=l*i,d=1/(1+c+.48*c*c+.235*c*c*c),g=n[t]-e,x=(a+l*g)*i;a=(a-l*x)*d,n[t]=e+(g+x)*d,Math.abs(n[t]-e)<8e-4&&Math.abs(a)<.004&&(n[t]=e,a=0),Fp.set(o,a)},De={n:0,sum:0,slow:0,age:0,fps:0},Ky=[45,40,32,26],Ud=performance.now(),Id=0,vo=qp+.6,Wn=(n,t)=>{let e=se(n);e.textContent!==t&&(e.textContent=t)},jy=se("#ih"),$p=Mn.camera.position.clone(),Ch=(n,t,e)=>{let i=Math.hypot(n,t,e);return Mn.project($p.set(n/i,t/i,e/i).multiplyScalar(900).add(Mn.camera.position))},Qy=(n,t)=>{if(jy.style.display=t?"":"none",!t)return;let e=Ue.s,i=Fe.w/2,r=Fe.h*(Fe.phone?.4:.36),s=Fe.phone?96:160,o=Mn.camera.getWorldDirection($p).clone(),a=Math.atan2(o.z,o.x),l=Ch(Math.cos(a-.16),0,Math.sin(a-.16)),c=Ch(Math.cos(a+.16),0,Math.sin(a+.16));se("#ih-hz").setAttribute("d",l&&c?`M${l}L${c}`:"");let d=Ch(-Math.cos(e.psi)*Math.cos(e.th),Math.sin(e.th),-Math.sin(e.psi)*Math.cos(e.th));se("#ih-n").setAttribute("transform",d?`translate(${d})`:"translate(-99)");let x=Math.hypot(e.vn,e.ve,e.vh)>2?Ch(-e.vn,e.vh,-e.ve):null;se("#ih-p").setAttribute("transform",x?`translate(${x})`:"translate(-99)");let f={a:[i-s,r,`${We(n.air/.514444)} kt`],h:[i+s,r,`${We(n.agl/.3048)} ft`],t:[i-s,r-90,`${We(n.torque)}%`],d:[i,r-90,`${String(We(n.heading)%360).padStart(3,"0")}\xB0`]};for(let v in f){let S=se(`#ih-${v}`);S.setAttribute("x",f[v][0]),S.setAttribute("y",f[v][1]),S.textContent!==f[v][2]&&(S.textContent=f[v][2])}},tb=n=>{Wn("#rpm",We(n.rotor));let t=xo||Ae===2&&Ue.c.power&&Ue.s.start<1&&Ue.s.ground;Wn("#scale",t?"Start-up, simulation pacing":`Rotor drawn at 1/${Math.round(er)} speed`),t&&Wn("#scale",`Start-up, simulation pacing. Drawn at 1/${Math.round(er)} speed`);let e=`${We(n.perEngine)} hp approx.`;Wn("#d-e1",e),Wn("#d-e2",e),Wn("#d-coll",`${We(n.coll)}%`),Wn("#d-pitch",`${n.pitch.toFixed(1)}\xB0 approx.`),Wn("#d-eng",`${We(n.engine)} rpm`),Wn("#d-inp",`${We(n.input)} rpm`),Wn("#d-tail",`${We(n.tail)} rpm`),Wn("#d-tip",`${We(n.tip)} m/s`);for(let i of["#m-e1","#m-e2"])se(i).style.width=`${Ne(n.torque/100)*100}%`;se("#m-coll").style.width=`${n.coll}%`,Wn("#v-s",Cn<=.55?`${We(n.nr)}% rpm`:`${We(n.coll)}%`),Wn("#v-x",`${We(Bi*100)}%`),(document.activeElement!==se("#s")||Oi||ue.on)&&(se("#s").value=Cn),se("#explode").value=Bi,Ae&&Ue.draw(Ae===2?n:{...n,agl:n.height,climb:0,air:0,heading:0,drift:[0,0]}),$y(n)},mo=n=>{let t=(n-Ud)/1e3,e=Ne(t,0,.1);if(Ud=n,re+=e,Id++,document.hidden||t>3?De.sum=De.n=De.slow=0:(De.age+=t,De.sum+=t,De.n++),De.sum>=.5){if(De.fps=De.n/De.sum,!Vy&&De.age>1.5&&ti<Fi.length-1&&(De.slow=De.fps<Ky[ti]?De.slow+1:0,De.slow>=(De.fps<15?2:3)&&(ti=Math.min(Fi.length-1,ti+(De.fps<18?2:1)),zp(),De.age=De.slow=0)),ti===Fi.length-1&&De.age>1&&re>1){let M=tr;De.fps<25?tr=Math.max(.6,tr*.88):De.fps>38&&(tr=Math.min(1,tr*1.08)),Math.abs(tr-M)>.005&&Fd()}De.sum=De.n=0}if(vo&&re>vo&&(vo=0,Ds||Dh()),ue.on?Jy():!vo&&re-Ds>ky*(Ae&&Ue.c.power?3:1)&&Dh(),Oi){let M=Oi,E=Ne((re-M.t0)/M.dur);Cn=ir(M.from,M.to,M.dur>5?E:go(E)),E>=1&&(Oi=null,M.then?.())}let i=Ue.io.poll(e);Nh.open&&(Nh.draw(),i.moved&&(Ds=re)),Ae===2&&Ue.step(e);let r=Ae===2?Ue.read():Hd(Cn);if(yn&&re-Ip>.03){Ip=re;let M=Ui&&Ae===2&&!r.stop;M?yn.level=yn.set(r):yn.fade(0),!M&&yn.live?(yn.live=!1,setTimeout(()=>{yn.live===!1&&!Ui&&yn.ctx.suspend()},900)):yn.live=M}let s=(M,E,C,I)=>{M[E]+=(C-M[E])*(1-Math.exp(-e/I)),Math.abs(M[E]-C)<.0015&&(M[E]=C)};s(_n,"xray",bn.xray,.2),s(_n,"thermal",bn.thermal,.25),Op(_n,"explode",Bi,e,.55);for(let M in _n.open)Op(_n.open,M,ge===M?1:0,e,ge===M?1.05:.6);rs=_n.explode;let o=Ae?bp:ge?ss[ge].scale:Gd.default;if(er=Math.abs(Math.log(er/o))<.004?o:er*(o/er)**(1-Math.exp(-e/.35)),!LIVE.still)for(let M in Xn)Xn[M]=(Xn[M]+r[M]/60*$a*e/er)%($a*1e3);Ae&&(r.disc={a:Xn.rotor,f:Ae===2?Ue.s.tf:0,r:Ae===2?Ue.s.tr:0}),s(_n,"fly",Ae?1:0,.35);let a=ge==="nose"?1:.25;s(Pd,"az",a*26*Math.sin(re*.8),.4),s(Pd,"el",a*9*Math.sin(re*.55+1),.4);let l=re/qp,c=1-go(l),d=l<1?Math.pow(1-l,2.2)*.6+c*.4:0,g=Ne(r.height/1.5),x={x:46*d,y:9*d+r.height+g*.05*Math.sin(re*1.1),z:-15*d,yaw:-16*d+g*.5*Math.sin(re*.5),pitch:9*d-11*Math.sin(Math.PI*Ne(l))**2*(l>.45?1:.2)*(l<1?1:0),roll:g*.6*Math.sin(re*.8)+12*Math.sin(Math.PI*Ne(l))*(l<1?1:0)},f=Ae===2?Ue.place():null,v=ge?ss[ge].cam:Gy(ei),S=re-(ge?Vp:_o),u=Ne(1.5/(Fe.w/Fe.h),1,3.4),h=1+rs*1.05,p={az:v.az+Qe.az+(f?f.yaw:0)+(ge?0:rs*13*Math.max(0,re-(mo.ex||re))),el:Ne(v.el+Qe.el+rs*9,-12,88),d:v.d*Qe.k*h*(1-(v.push||0)*go(S/4))*(ge?ir(1,u,.62):u*(ei==="chase"?ir(1,.66,Ne(u-1)):Ae?1:.82)),fov:v.fov};rs>.02?mo.ex??=re:mo.ex&&(mo.ex=null,je.az=v.az+Cp(je.az-v.az)),p.az=je.az+Cp(p.az-je.az);let m=ge?.75:.9;for(let M of["az","el","d","fov"])Up(je,M,p[M],e,m);for(let M=0;M<3;M++)Up(je.t,M,v.t[M]+(M===1?rs*.9:M===0?rs*(ge?0:1.2):0),e,m);let _=f?{...je,t:[je.t[0]+Ne(r.drift[0]*.1,-2,4),je.t[1]-Ne(r.climb*.12,-.6,.6),je.t[2]+Ne(r.drift[1]*.1,-2,2)],sx:.01,sy:Fe.phone?-.1:-.075}:{...je,t:[je.t[0]-x.x*.86,je.t[1]-(x.y-r.height)*.86,je.t[2]-x.z*.86],sx:Fe.phone?0:.02,sy:Fe.phone?ge?-.02:-.08:-.055};f&&ei==="pilot"&&(Qe.az=Ne(Qe.az,-130,130),_.eye={p:v.eye,az:-Qe.az,el:-Qe.el-4,fov:Ne(62*Qe.k*ir(1,1.25,Ne(u-1)),28,88)});let y={};if(_n.xray>.02)for(let M of xd)y[M]=_n.xray;else if(ge)for(let M of ss[ge].work)y[M]=_n.open[ge];let b=ge&&bo!=="open"?{sys:ge,hide:bo==="hide"}:null;Mn.frame({m:r,ph:Xn,open:_n.open,explode:rs,cut:0,xray:_n.xray,thermal:_n.thermal,work:y,slew:Pd,flight:f||x,solo:b,fly:_n.fly,wash:f?Ue.wash():null,box:f?Ue.box():null},_),Qy(r,!!_.eye),(Id%Fi[ti].every===0||Id<3)&&tb(r),sr.length&&qy(r,go((S-1)/.5)),Dp.style.opacity=ue.on?1:0,Dp.style.transform=`translate(${ue.pos[0]}px,${ue.pos[1]}px)`;let w=(re-(ue.ring??-9))/.5;Dd.style.opacity=w<1?1-w:0,Dd.style.scale=String(.4+Math.min(1,w)*.8),window.SIM_SHOWN||(Za(1),as.classList.add("gone"),setTimeout(()=>as.remove(),700),window.SIM_SHOWN=!0,dispatchEvent(new Event("simframe")),setTimeout(Hp,1500)),requestAnimationFrame(mo)};document.body.dataset.tab="parts";Od();fi();Za(.45,"Warming the shaders");await kp();await Hy;{let n=!1,t=O0(Mn.renderer,Mn.composer,Mn.scene,Mn.camera).catch(()=>{}).then(()=>{n=!0}),e=()=>Mn.renderer.info.programs||[];for(;!n;){let i=e(),r=i.filter(s=>s.isReady?.()??!0).length;Za(.45+.5*(i.length?r/i.length:0)),await Promise.race([t,new Promise(s=>setTimeout(s,60))])}Za(.97)}window.LIVE={still:!1,st:Mn,cam:je,act:pi,get T(){return re},get tier(){return ti},get fps(){return De.fps},get tour(){return ue.on},get s(){return Cn},get sys(){return ge},get step(){return ue.i},get explode(){return rs},get flying(){return Ae},pilot:Ue,setup:Nh,get sound(){return yn},get soundOn(){return Ui}};Ud=performance.now();requestAnimationFrame(mo);
