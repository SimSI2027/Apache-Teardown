import{a as ce,b as af,c as lr,d as lf,e as Hl,f as Ye,g as cf,h as hf,i as Vr}from"./chunk-NBYQYDWZ.js";var Wf=0,yu=1,qf=2;var gs=1,i0=2,So=3,Hs=0,ln=1,nn=2,je=0,wo=1,_u=2,bu=3,Mu=4,Eo=5;var di=100,Xf=101,$f=102,s0=103,Yf=104,yr=200,$a=201,Zf=202,Jf=203,Su=204,wu=205,Ya=206,Kf=207,Za=208,jf=209,Qf=210,tp=211,ep=212,np=213,ip=214,yc=0,_c=1,bc=2,io=3,Mc=4,Sc=5,wc=6,Ec=7,r0=0,sp=1,rp=2,Ri=0,Ja=1,Ka=2,ja=3,Qa=4,tl=5,el=6,_r=7;var Eu=300,Vs=301,br=302,o0=303,a0=304,nl=306,Gn=1e3,Ui=1001,Tc=1002,Ze=1003,op=1004;var il=1005;var on=1006,l0=1007;var Hi=1008;var Tn=1009,Tu=1010,Au=1011,To=1012,c0=1013,Ci=1014,Pi=1015,gn=1016,h0=1017,u0=1018,Gs=1020,Ru=35902,Cu=35899,Pu=1021,Iu=1022,An=1023,Fi=1026,Vi=1027,Lu=1028,d0=1029,Ws=1030,f0=1031;var p0=1033,sl=33776,rl=33777,ol=33778,al=33779,m0=35840,g0=35841,x0=35842,v0=35843,y0=36196,_0=37492,b0=37496,M0=37488,S0=37489,ll=37490,w0=37491,E0=37808,T0=37809,A0=37810,R0=37811,C0=37812,P0=37813,I0=37814,L0=37815,D0=37816,N0=37817,U0=37818,F0=37819,O0=37820,B0=37821,k0=36492,z0=36494,H0=36495,V0=36283,G0=36284,cl=36285,W0=36286;var pa=2300,Ac=2301,gc=2302,lu=2303,cu=2400,hu=2401,uu=2402;var ap=3200,Du=3201;var Ao=0,lp=1,xs="",yn="srgb",ma="srgb-linear",ga="linear",Ae="srgb";var xc=7680;var cp=519,hp=512,up=513,dp=514,q0=515,fp=516,pp=517,X0=518,mp=519,gp=35044;var Nu="300 es",Ti=2e3,so=2001;function jg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Qg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function xa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xp(){let n=xa("canvas");return n.style.display="block",n}var uf={},ro=null;function Uu(...n){let t="THREE."+n.shift();ro?ro("log",t,...n):console.log(t,...n)}function vp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ne(...n){n=vp(n);let t="THREE."+n.shift();if(ro)ro("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function re(...n){n=vp(n);let t="THREE."+n.shift();if(ro)ro("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function pr(...n){let t=n.join(" ");t in uf||(uf[t]=!0,ne(...n))}function yp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var _p={[yc]:_c,[bc]:wc,[Mc]:Ec,[io]:Sc,[_c]:yc,[wc]:bc,[Ec]:Mc,[Sc]:io},Oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vc=Math.PI/180,Rc=180/Math.PI;function Ro(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function xe(n,t,e){return Math.max(t,Math.min(e,n))}function t1(n,t){return(n%t+t)%t}function Uh(n,t,e){return(1-e)*n+e*t}function ra(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Vn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var gt=class n{static{n.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],f=i[s+2],m=i[s+3],p=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(m!==_||l!==p||c!==d||f!==g){let u=l*p+c*d+f*g+m*_;u<0&&(p=-p,d=-d,g=-g,_=-_,u=-u);let h=1-a;if(u<.9995){let x=Math.acos(u),y=Math.sin(x);h=Math.sin(h*x)/y,a=Math.sin(a*x)/y,l=l*h+p*a,c=c*h+d*a,f=f*h+g*a,m=m*h+_*a}else{l=l*h+p*a,c=c*h+d*a,f=f*h+g*a,m=m*h+_*a;let x=1/Math.sqrt(l*l+c*c+f*f+m*m);l*=x,c*=x,f*=x,m*=x}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=m}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],f=i[s+3],m=r[o],p=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+f*m+l*d-c*p,t[e+1]=l*g+f*p+c*m-a*d,t[e+2]=c*g+f*d+a*p-l*m,t[e+3]=f*g-a*m-l*p-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),f=a(s/2),m=a(r/2),p=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*f*m+c*d*g,this._y=c*d*m-p*f*g,this._z=c*f*g+p*d*m,this._w=c*f*m-p*d*g;break;case"YXZ":this._x=p*f*m+c*d*g,this._y=c*d*m-p*f*g,this._z=c*f*g-p*d*m,this._w=c*f*m+p*d*g;break;case"ZXY":this._x=p*f*m-c*d*g,this._y=c*d*m+p*f*g,this._z=c*f*g+p*d*m,this._w=c*f*m-p*d*g;break;case"ZYX":this._x=p*f*m-c*d*g,this._y=c*d*m+p*f*g,this._z=c*f*g-p*d*m,this._w=c*f*m+p*d*g;break;case"YZX":this._x=p*f*m+c*d*g,this._y=c*d*m+p*f*g,this._z=c*f*g-p*d*m,this._w=c*f*m-p*d*g;break;case"XZY":this._x=p*f*m-c*d*g,this._y=c*d*m-p*f*g,this._z=c*f*g+p*d*m,this._w=c*f*m+p*d*g;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],m=e[10],p=i+a+m;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>m){let d=2*Math.sqrt(1+i-a-m);this._w=(f-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>m){let d=2*Math.sqrt(1+a-i-m);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+m-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=i*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-i*c,this._z=r*f+o*c+i*l-s*a,this._w=o*f-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class n{static{n.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(df.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(df.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),f=2*(a*e-r*s),m=2*(r*i-o*e);return this.x=e+l*c+o*m-a*f,this.y=i+l*f+a*c-r*m,this.z=s+l*m+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Fh.copy(this).projectOnVector(t),this.sub(Fh)}reflect(t){return this.sub(Fh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fh=new W,df=new an,le=class n{static{n.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=i,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],f=i[4],m=i[7],p=i[2],d=i[5],g=i[8],_=s[0],u=s[3],h=s[6],x=s[1],y=s[4],v=s[7],b=s[2],w=s[5],S=s[8];return r[0]=o*_+a*x+l*b,r[3]=o*u+a*y+l*w,r[6]=o*h+a*v+l*S,r[1]=c*_+f*x+m*b,r[4]=c*u+f*y+m*w,r[7]=c*h+f*v+m*S,r[2]=p*_+d*x+g*b,r[5]=p*u+d*y+g*w,r[8]=p*h+d*v+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-i*r*f+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],m=f*o-a*c,p=a*l-f*r,d=c*r-o*l,g=e*m+i*p+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=m*_,t[1]=(s*c-f*i)*_,t[2]=(a*i-s*o)*_,t[3]=p*_,t[4]=(f*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return pr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Oh.makeScale(t,e)),this}rotate(t){return pr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Oh.makeRotation(-t)),this}translate(t,e){return pr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Oh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Oh=new le,ff=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pf=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function e1(){let n={enabled:!0,workingColorSpace:ma,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ae&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ae&&(s.r=no(s.r),s.g=no(s.g),s.b=no(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xs?ga:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return pr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return pr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ma]:{primaries:t,whitePoint:i,transfer:ga,toXYZ:ff,fromXYZ:pf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:t,whitePoint:i,transfer:Ae,toXYZ:ff,fromXYZ:pf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),n}var ve=e1();function ds(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function no(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Gr,Cc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Gr===void 0&&(Gr=xa("canvas")),Gr.width=t.width,Gr.height=t.height;let s=Gr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Gr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ds(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ds(e[i]/255)*255):e[i]=ds(e[i]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},n1=0,oo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=Ro(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Bh(s[o].image)):r.push(Bh(s[o]))}else r=Bh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Bh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Cc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}var i1=0,kh=new W,Fn=class n extends Oi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ui,s=Ui,r=on,o=Hi,a=An,l=Tn,c=n.DEFAULT_ANISOTROPY,f=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=Ro(),this.name="",this.source=new oo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(kh).x}get height(){return this.source.getSize(kh).y}get depth(){return this.source.getSize(kh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gn:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case Tc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gn:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case Tc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=Eu;Fn.DEFAULT_ANISOTROPY=1;var Ce=class n{static{n.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],f=l[4],m=l[8],p=l[1],d=l[5],g=l[9],_=l[2],u=l[6],h=l[10];if(Math.abs(f-p)<.01&&Math.abs(m-_)<.01&&Math.abs(g-u)<.01){if(Math.abs(f+p)<.1&&Math.abs(m+_)<.1&&Math.abs(g+u)<.1&&Math.abs(c+d+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(d+1)/2,b=(h+1)/2,w=(f+p)/4,S=(m+_)/4,M=(g+u)/4;return y>v&&y>b?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=w/i,r=S/i):v>b?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=w/s,r=M/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=S/r,s=M/r),this.set(i,s,r,e),this}let x=Math.sqrt((u-g)*(u-g)+(m-_)*(m-_)+(p-f)*(p-f));return Math.abs(x)<.001&&(x=1),this.x=(u-g)/x,this.y=(m-_)/x,this.z=(p-f)/x,this.w=Math.acos((c+d+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pc=class extends Oi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},r=new Fn(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new oo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Je=class extends Pc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},va=class extends Fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ic=class extends Fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Bt=class n{static{n.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,f,m,p,d,g,_,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,f,m,p,d,g,_,u)}set(t,e,i,s,r,o,a,l,c,f,m,p,d,g,_,u){let h=this.elements;return h[0]=t,h[4]=e,h[8]=i,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=f,h[10]=m,h[14]=p,h[3]=d,h[7]=g,h[11]=_,h[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Wr.setFromMatrixColumn(t,0).length(),r=1/Wr.setFromMatrixColumn(t,1).length(),o=1/Wr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let p=o*f,d=o*m,g=a*f,_=a*m;e[0]=l*f,e[4]=-l*m,e[8]=c,e[1]=d+g*c,e[5]=p-_*c,e[9]=-a*l,e[2]=_-p*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*f,d=l*m,g=c*f,_=c*m;e[0]=p+_*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*m,e[5]=o*f,e[9]=-a,e[2]=d*a-g,e[6]=_+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*f,d=l*m,g=c*f,_=c*m;e[0]=p-_*a,e[4]=-o*m,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*f,e[9]=_-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*f,d=o*m,g=a*f,_=a*m;e[0]=l*f,e[4]=g*c-d,e[8]=p*c+_,e[1]=l*m,e[5]=_*c+p,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*f,e[4]=_-p*m,e[8]=g*m+d,e[1]=m,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=d*m+g,e[10]=p-_*m}else if(t.order==="XZY"){let p=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*f,e[4]=-m,e[8]=c*f,e[1]=p*m+_,e[5]=o*f,e[9]=d*m-g,e[2]=g*m-d,e[6]=a*f,e[10]=_*m+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(s1,t,r1)}lookAt(t,e,i){let s=this.elements;return $n.subVectors(t,e),$n.lengthSq()===0&&($n.z=1),$n.normalize(),Is.crossVectors(i,$n),Is.lengthSq()===0&&(Math.abs(i.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),Is.crossVectors(i,$n)),Is.normalize(),Vl.crossVectors($n,Is),s[0]=Is.x,s[4]=Vl.x,s[8]=$n.x,s[1]=Is.y,s[5]=Vl.y,s[9]=$n.y,s[2]=Is.z,s[6]=Vl.z,s[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],f=i[1],m=i[5],p=i[9],d=i[13],g=i[2],_=i[6],u=i[10],h=i[14],x=i[3],y=i[7],v=i[11],b=i[15],w=s[0],S=s[4],M=s[8],E=s[12],A=s[1],C=s[5],P=s[9],B=s[13],I=s[2],D=s[6],k=s[10],V=s[14],X=s[3],U=s[7],O=s[11],H=s[15];return r[0]=o*w+a*A+l*I+c*X,r[4]=o*S+a*C+l*D+c*U,r[8]=o*M+a*P+l*k+c*O,r[12]=o*E+a*B+l*V+c*H,r[1]=f*w+m*A+p*I+d*X,r[5]=f*S+m*C+p*D+d*U,r[9]=f*M+m*P+p*k+d*O,r[13]=f*E+m*B+p*V+d*H,r[2]=g*w+_*A+u*I+h*X,r[6]=g*S+_*C+u*D+h*U,r[10]=g*M+_*P+u*k+h*O,r[14]=g*E+_*B+u*V+h*H,r[3]=x*w+y*A+v*I+b*X,r[7]=x*S+y*C+v*D+b*U,r[11]=x*M+y*P+v*k+b*O,r[15]=x*E+y*B+v*V+b*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],m=t[6],p=t[10],d=t[14],g=t[3],_=t[7],u=t[11],h=t[15],x=l*d-c*p,y=a*d-c*m,v=a*p-l*m,b=o*d-c*f,w=o*p-l*f,S=o*m-a*f;return e*(_*x-u*y+h*v)-i*(g*x-u*b+h*w)+s*(g*y-_*b+h*S)-r*(g*v-_*w+u*S)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],f=t[10];return e*(o*f-a*c)-i*(r*f-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],m=t[9],p=t[10],d=t[11],g=t[12],_=t[13],u=t[14],h=t[15],x=e*a-i*o,y=e*l-s*o,v=e*c-r*o,b=i*l-s*a,w=i*c-r*a,S=s*c-r*l,M=f*_-m*g,E=f*u-p*g,A=f*h-d*g,C=m*u-p*_,P=m*h-d*_,B=p*h-d*u,I=x*B-y*P+v*C+b*A-w*E+S*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/I;return t[0]=(a*B-l*P+c*C)*D,t[1]=(s*P-i*B-r*C)*D,t[2]=(_*S-u*w+h*b)*D,t[3]=(p*w-m*S-d*b)*D,t[4]=(l*A-o*B-c*E)*D,t[5]=(e*B-s*A+r*E)*D,t[6]=(u*v-g*S-h*y)*D,t[7]=(f*S-p*v+d*y)*D,t[8]=(o*P-a*A+c*M)*D,t[9]=(i*A-e*P-r*M)*D,t[10]=(g*w-_*v+h*x)*D,t[11]=(m*v-f*w-d*x)*D,t[12]=(a*E-o*C-l*M)*D,t[13]=(e*C-i*E+s*M)*D,t[14]=(_*y-g*b-u*x)*D,t[15]=(f*b-m*y+p*x)*D,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+i,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,m=a+a,p=r*c,d=r*f,g=r*m,_=o*f,u=o*m,h=a*m,x=l*c,y=l*f,v=l*m,b=i.x,w=i.y,S=i.z;return s[0]=(1-(_+h))*b,s[1]=(d+v)*b,s[2]=(g-y)*b,s[3]=0,s[4]=(d-v)*w,s[5]=(1-(p+h))*w,s[6]=(u+x)*w,s[7]=0,s[8]=(g+y)*S,s[9]=(u-x)*S,s[10]=(1-(p+_))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Wr.set(s[0],s[1],s[2]).length(),a=Wr.set(s[4],s[5],s[6]).length(),l=Wr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Mi.copy(this);let c=1/o,f=1/a,m=1/l;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=f,Mi.elements[5]*=f,Mi.elements[6]*=f,Mi.elements[8]*=m,Mi.elements[9]*=m,Mi.elements[10]*=m,e.setFromRotationMatrix(Mi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Ti,l=!1){let c=this.elements,f=2*r/(e-t),m=2*r/(i-s),p=(e+t)/(e-t),d=(i+s)/(i-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===Ti)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===so)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=m,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ti,l=!1){let c=this.elements,f=2/(e-t),m=2/(i-s),p=-(e+t)/(e-t),d=-(i+s)/(i-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===Ti)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===so)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=m,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Wr=new W,Mi=new Bt,s1=new W(0,0,0),r1=new W(1,1,1),Is=new W,Vl=new W,$n=new W,mf=new Bt,gf=new an,_n=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],m=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-m,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xe(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return mf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gf.setFromEuler(this),this.setFromQuaternion(gf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var ya=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},o1=0,xf=new W,qr=new an,os=new Bt,Gl=new W,oa=new W,a1=new W,l1=new an,vf=new W(1,0,0),yf=new W(0,1,0),_f=new W(0,0,1),bf={type:"added"},c1={type:"removed"},Xr={type:"childadded",child:null},zh={type:"childremoved",child:null},mn=class n extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=Ro(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new W,e=new _n,i=new an,s=new W(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Bt},normalMatrix:{value:new le}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qr.setFromAxisAngle(t,e),this.quaternion.multiply(qr),this}rotateOnWorldAxis(t,e){return qr.setFromAxisAngle(t,e),this.quaternion.premultiply(qr),this}rotateX(t){return this.rotateOnAxis(vf,t)}rotateY(t){return this.rotateOnAxis(yf,t)}rotateZ(t){return this.rotateOnAxis(_f,t)}translateOnAxis(t,e){return xf.copy(t).applyQuaternion(this.quaternion),this.position.add(xf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vf,t)}translateY(t){return this.translateOnAxis(yf,t)}translateZ(t){return this.translateOnAxis(_f,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Gl.copy(t):Gl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(oa,Gl,this.up):os.lookAt(Gl,oa,this.up),this.quaternion.setFromRotationMatrix(os),s&&(os.extractRotation(s.matrixWorld),qr.setFromRotationMatrix(os),this.quaternion.premultiply(qr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bf),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(c1),zh.child=t,this.dispatchEvent(zh),zh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),os.multiply(t.parent.matrixWorld)),t.applyMatrix4(os),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bf),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,t,a1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,l1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),m=o(t.shapes),p=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),m.length>0&&(i.shapes=m),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};mn.DEFAULT_UP=new W(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},h1={type:"move"},ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let u=e.getJointPose(_,i),h=this._getHandJoint(c,_);u!==null&&(h.matrix.fromArray(u.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=u.radius),h.visible=u!==null}let f=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],p=f.position.distanceTo(m.position),d=.02,g=.005;c.inputState.pinching&&p>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(h1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Un;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},bp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ls={h:0,s:0,l:0},Wl={h:0,s:0,l:0};function Hh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ht=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=i,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ve.workingColorSpace){if(t=t1(t,1),e=xe(e,0,1),i=xe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Hh(o,r,t+1/3),this.g=Hh(o,r,t),this.b=Hh(o,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=yn){function i(r){r!==void 0&&parseFloat(r)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yn){let i=bp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}copyLinearToSRGB(t){return this.r=no(t.r),this.g=no(t.g),this.b=no(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yn){return ve.workingToColorSpace(wn.copy(this),t),Math.round(xe(wn.r*255,0,255))*65536+Math.round(xe(wn.g*255,0,255))*256+Math.round(xe(wn.b*255,0,255))}getHexString(t=yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(wn.copy(this),e);let i=wn.r,s=wn.g,r=wn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let m=o-a;switch(c=f<=.5?m/(o+a):m/(2-o-a),o){case i:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-i)/m+2;break;case r:l=(i-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=yn){ve.workingToColorSpace(wn.copy(this),t);let e=wn.r,i=wn.g,s=wn.b;return t!==yn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ls),this.setHSL(Ls.h+t,Ls.s+e,Ls.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ls),t.getHSL(Wl);let i=Uh(Ls.h,Wl.h,e),s=Uh(Ls.s,Wl.s,e),r=Uh(Ls.l,Wl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new Ht;Ht.NAMES=bp;var fs=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Si=new W,as=new W,Vh=new W,ls=new W,$r=new W,Yr=new W,Mf=new W,Gh=new W,Wh=new W,qh=new W,Xh=new Ce,$h=new Ce,Yh=new Ce,us=class n{constructor(t=new W,e=new W,i=new W){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Si.subVectors(t,e),s.cross(Si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Si.subVectors(s,e),as.subVectors(i,e),Vh.subVectors(t,e);let o=Si.dot(Si),a=Si.dot(as),l=Si.dot(Vh),c=as.dot(as),f=as.dot(Vh),m=o*c-a*a;if(m===0)return r.set(0,0,0),null;let p=1/m,d=(c*l-a*f)*p,g=(o*f-a*l)*p;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ls)===null?!1:ls.x>=0&&ls.y>=0&&ls.x+ls.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ls)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ls.x),l.addScaledVector(o,ls.y),l.addScaledVector(a,ls.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Xh.setScalar(0),$h.setScalar(0),Yh.setScalar(0),Xh.fromBufferAttribute(t,e),$h.fromBufferAttribute(t,i),Yh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Xh,r.x),o.addScaledVector($h,r.y),o.addScaledVector(Yh,r.z),o}static isFrontFacing(t,e,i,s){return Si.subVectors(i,e),as.subVectors(t,e),Si.cross(as).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Si.subVectors(this.c,this.b),as.subVectors(this.a,this.b),Si.cross(as).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;$r.subVectors(s,i),Yr.subVectors(r,i),Gh.subVectors(t,i);let l=$r.dot(Gh),c=Yr.dot(Gh);if(l<=0&&c<=0)return e.copy(i);Wh.subVectors(t,s);let f=$r.dot(Wh),m=Yr.dot(Wh);if(f>=0&&m<=f)return e.copy(s);let p=l*m-f*c;if(p<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(i).addScaledVector($r,o);qh.subVectors(t,r);let d=$r.dot(qh),g=Yr.dot(qh);if(g>=0&&d<=g)return e.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Yr,a);let u=f*g-d*m;if(u<=0&&m-f>=0&&d-g>=0)return Mf.subVectors(r,s),a=(m-f)/(m-f+(d-g)),e.copy(s).addScaledVector(Mf,a);let h=1/(u+_+p);return o=_*h,a=p*h,e.copy(i).addScaledVector($r,o).addScaledVector(Yr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zn=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(wi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(wi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=wi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,wi):wi.fromBufferAttribute(r,o),wi.applyMatrix4(t.matrixWorld),this.expandByPoint(wi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ql.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ql.copy(i.boundingBox)),ql.applyMatrix4(t.matrixWorld),this.union(ql)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wi),wi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(aa),Xl.subVectors(this.max,aa),Zr.subVectors(t.a,aa),Jr.subVectors(t.b,aa),Kr.subVectors(t.c,aa),Ds.subVectors(Jr,Zr),Ns.subVectors(Kr,Jr),cr.subVectors(Zr,Kr);let e=[0,-Ds.z,Ds.y,0,-Ns.z,Ns.y,0,-cr.z,cr.y,Ds.z,0,-Ds.x,Ns.z,0,-Ns.x,cr.z,0,-cr.x,-Ds.y,Ds.x,0,-Ns.y,Ns.x,0,-cr.y,cr.x,0];return!Zh(e,Zr,Jr,Kr,Xl)||(e=[1,0,0,0,1,0,0,0,1],!Zh(e,Zr,Jr,Kr,Xl))?!1:($l.crossVectors(Ds,Ns),e=[$l.x,$l.y,$l.z],Zh(e,Zr,Jr,Kr,Xl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(cs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},cs=[new W,new W,new W,new W,new W,new W,new W,new W],wi=new W,ql=new Zn,Zr=new W,Jr=new W,Kr=new W,Ds=new W,Ns=new W,cr=new W,aa=new W,Xl=new W,$l=new W,hr=new W;function Zh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){hr.fromArray(n,r);let a=s.x*Math.abs(hr.x)+s.y*Math.abs(hr.y)+s.z*Math.abs(hr.z),l=t.dot(hr),c=e.dot(hr),f=i.dot(hr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var en=new W,Yl=new gt,u1=0,pn=class extends Oi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:u1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=gp,this.updateRanges=[],this.gpuType=Pi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Yl.fromBufferAttribute(this,e),Yl.applyMatrix3(t),this.setXY(e,Yl.x,Yl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ra(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Vn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ra(e,this.array)),e}setX(t,e){return this.normalized&&(e=Vn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ra(e,this.array)),e}setY(t,e){return this.normalized&&(e=Vn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ra(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Vn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ra(e,this.array)),e}setW(t,e){return this.normalized&&(e=Vn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Vn(e,this.array),i=Vn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Vn(e,this.array),i=Vn(i,this.array),s=Vn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Vn(e,this.array),i=Vn(i,this.array),s=Vn(s,this.array),r=Vn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var _a=class extends pn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ba=class extends pn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Xt=class extends pn{constructor(t,e,i){super(new Float32Array(t),e,i)}},d1=new Zn,la=new W,Jh=new W,Fs=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):d1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;la.subVectors(t,this.center);let e=la.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(la,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(la.copy(t.center).add(Jh)),this.expandByPoint(la.copy(t.center).sub(Jh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},f1=0,hi=new Bt,Kh=new mn,jr=new W,Yn=new Zn,ca=new Zn,fn=new W,fe=class n extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:f1++}),this.uuid=Ro(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jg(t)?ba:_a)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new le().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return hi.makeRotationFromQuaternion(t),this.applyMatrix4(hi),this}rotateX(t){return hi.makeRotationX(t),this.applyMatrix4(hi),this}rotateY(t){return hi.makeRotationY(t),this.applyMatrix4(hi),this}rotateZ(t){return hi.makeRotationZ(t),this.applyMatrix4(hi),this}translate(t,e,i){return hi.makeTranslation(t,e,i),this.applyMatrix4(hi),this}scale(t,e,i){return hi.makeScale(t,e,i),this.applyMatrix4(hi),this}lookAt(t){return Kh.lookAt(t),Kh.updateMatrix(),this.applyMatrix4(Kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ca.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(Yn.min,ca.min),Yn.expandByPoint(fn),fn.addVectors(Yn.max,ca.max),Yn.expandByPoint(fn)):(Yn.expandByPoint(ca.min),Yn.expandByPoint(ca.max))}Yn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)fn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(fn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)fn.fromBufferAttribute(a,c),l&&(jr.fromBufferAttribute(t,c),fn.add(jr)),s=Math.max(s,i.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new pn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let M=0;M<i.count;M++)a[M]=new W,l[M]=new W;let c=new W,f=new W,m=new W,p=new gt,d=new gt,g=new gt,_=new W,u=new W;function h(M,E,A){c.fromBufferAttribute(i,M),f.fromBufferAttribute(i,E),m.fromBufferAttribute(i,A),p.fromBufferAttribute(r,M),d.fromBufferAttribute(r,E),g.fromBufferAttribute(r,A),f.sub(c),m.sub(c),d.sub(p),g.sub(p);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(_.copy(f).multiplyScalar(g.y).addScaledVector(m,-d.y).multiplyScalar(C),u.copy(m).multiplyScalar(d.x).addScaledVector(f,-g.x).multiplyScalar(C),a[M].add(_),a[E].add(_),a[A].add(_),l[M].add(u),l[E].add(u),l[A].add(u))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let M=0,E=x.length;M<E;++M){let A=x[M],C=A.start,P=A.count;for(let B=C,I=C+P;B<I;B+=3)h(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let y=new W,v=new W,b=new W,w=new W;function S(M){b.fromBufferAttribute(s,M),w.copy(b);let E=a[M];y.copy(E),y.sub(b.multiplyScalar(b.dot(E))).normalize(),v.crossVectors(w,E);let C=v.dot(l[M])<0?-1:1;o.setXYZW(M,y.x,y.y,y.z,C)}for(let M=0,E=x.length;M<E;++M){let A=x[M],C=A.start,P=A.count;for(let B=C,I=C+P;B<I;B+=3)S(t.getX(B+0)),S(t.getX(B+1)),S(t.getX(B+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new pn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,c=new W,f=new W,m=new W;if(t)for(let p=0,d=t.count;p<d;p+=3){let g=t.getX(p+0),_=t.getX(p+1),u=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,u),f.subVectors(o,r),m.subVectors(s,r),f.cross(m),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,u),a.add(f),l.add(f),c.add(f),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(u,c.x,c.y,c.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),f.subVectors(o,r),m.subVectors(s,r),f.cross(m),i.setXYZ(p+0,f.x,f.y,f.z),i.setXYZ(p+1,f.x,f.y,f.z),i.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)fn.fromBufferAttribute(t,e),fn.normalize(),t.setXYZ(e,fn.x,fn.y,fn.z)}toNonIndexed(){function t(a,l){let c=a.array,f=a.itemSize,m=a.normalized,p=new c.constructor(l.length*f),d=0,g=0;for(let _=0,u=l.length;_<u;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*f;for(let h=0;h<f;h++)p[g++]=c[d++]}return new pn(p,f,m)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,m=c.length;f<m;f++){let p=c[f],d=t(p,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let m=0,p=c.length;m<p;m++){let d=c[m];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],m=r[c];for(let p=0,d=m.length;p<d;p++)f.push(m[p].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var jh=new W,p1=new W,m1=new le,Ei=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=jh.subVectors(i,e).cross(p1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(jh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||m1.getNormalMatrix(t),s=this.coplanarPoint(jh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},g1=0,Jn=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=Ro(),this.name="",this.type="Material",this.blending=wo,this.side=Hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Su,this.blendDst=wu,this.blendEquation=di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xc,this.stencilZFail=xc,this.stencilZPass=xc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ei().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new gt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var hs=new W,Qh=new W,Zl=new W,Jl=new W,lo=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hs.copy(this.origin).addScaledVector(this.direction,e),hs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Qh.copy(t).add(e).multiplyScalar(.5),Zl.copy(e).sub(t).normalize(),Jl.copy(this.origin).sub(Qh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Zl),a=Jl.dot(this.direction),l=-Jl.dot(Zl),c=Jl.lengthSq(),f=Math.abs(1-o*o),m,p,d,g;if(f>0)if(m=o*l-a,p=o*a-l,g=r*f,m>=0)if(p>=-g)if(p<=g){let _=1/f;m*=_,p*=_,d=m*(m+o*p+2*a)+p*(o*m+p+2*l)+c}else p=r,m=Math.max(0,-(o*p+a)),d=-m*m+p*(p+2*l)+c;else p=-r,m=Math.max(0,-(o*p+a)),d=-m*m+p*(p+2*l)+c;else p<=-g?(m=Math.max(0,-(-o*r+a)),p=m>0?-r:Math.min(Math.max(-r,-l),r),d=-m*m+p*(p+2*l)+c):p<=g?(m=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+c):(m=Math.max(0,-(o*r+a)),p=m>0?r:Math.min(Math.max(-r,-l),r),d=-m*m+p*(p+2*l)+c);else p=o>0?-r:r,m=Math.max(0,-(o*p+a)),d=-m*m+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Qh).addScaledVector(Zl,p),d}intersectSphere(t,e){if(t.radius<0)return null;hs.subVectors(t.center,this.origin);let i=hs.dot(this.direction),s=hs.dot(hs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),f>=0?(r=(t.min.y-p.y)*f,o=(t.max.y-p.y)*f):(r=(t.max.y-p.y)*f,o=(t.min.y-p.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),m>=0?(a=(t.min.z-p.z)*m,l=(t.max.z-p.z)*m):(a=(t.max.z-p.z)*m,l=(t.min.z-p.z)*m),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,hs)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,m=t.x-o.x,p=t.y-o.y,d=t.z-o.z,g=e.x-o.x,_=e.y-o.y,u=e.z-o.z,h=i.x-o.x,x=i.y-o.y,y=i.z-o.z,v=Math.abs(l),b=Math.abs(c),w=Math.abs(f),S,M,E,A,C,P,B,I,D,k,V,X;if(v>=b&&v>=w?(E=l,P=m,D=g,X=h,l>=0?(S=c,M=f,A=p,C=d,B=_,I=u,k=x,V=y):(S=f,M=c,A=d,C=p,B=u,I=_,k=y,V=x)):b>=w?(E=c,P=p,D=_,X=x,c>=0?(S=f,M=l,A=d,C=m,B=u,I=g,k=y,V=h):(S=l,M=f,A=m,C=d,B=g,I=u,k=h,V=y)):(E=f,P=d,D=u,X=y,f>=0?(S=l,M=c,A=m,C=p,B=g,I=_,k=h,V=x):(S=c,M=l,A=p,C=m,B=_,I=g,k=x,V=h)),E===0)return null;let U=S/E,O=M/E,H=1/E,q=A-U*P,lt=C-O*P,yt=B-U*D,St=I-O*D,wt=k-U*X,j=V-O*X,F=wt*St-j*yt,it=q*j-lt*wt,dt=yt*lt-St*q;if(s){if(F<0||it<0||dt<0)return null}else if((F<0||it<0||dt<0)&&(F>0||it>0||dt>0))return null;let Mt=F+it+dt;if(Mt===0)return null;let xt=H*(F*P+it*D+dt*X);return(Mt>0?xt<0:xt>0)?null:this.at(xt/Mt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ui=class extends Jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=r0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Sf=new Bt,ur=new lo,Kl=new Fs,wf=new W,jl=new W,Ql=new W,tc=new W,tu=new W,ec=new W,Ef=new W,nc=new W,Ee=class extends mn{constructor(t=new fe,e=new ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ec.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=a[l],m=r[l];f!==0&&(tu.fromBufferAttribute(m,t),o?ec.addScaledVector(tu,f):ec.addScaledVector(tu.sub(e),f))}e.add(ec)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Kl.copy(i.boundingSphere),Kl.applyMatrix4(r),ur.copy(t.ray).recast(t.near),!(Kl.containsPoint(ur.origin)===!1&&(ur.intersectSphere(Kl,wf)===null||ur.origin.distanceToSquared(wf)>(t.far-t.near)**2))&&(Sf.copy(r).invert(),ur.copy(t.ray).applyMatrix4(Sf),!(i.boundingBox!==null&&ur.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ur)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,m=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){let u=p[g],h=o[u.materialIndex],x=Math.max(u.start,d.start),y=Math.min(a.count,Math.min(u.start+u.count,d.start+d.count));for(let v=x,b=y;v<b;v+=3){let w=a.getX(v),S=a.getX(v+1),M=a.getX(v+2);s=ic(this,h,t,i,c,f,m,w,S,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let u=g,h=_;u<h;u+=3){let x=a.getX(u),y=a.getX(u+1),v=a.getX(u+2);s=ic(this,o,t,i,c,f,m,x,y,v),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){let u=p[g],h=o[u.materialIndex],x=Math.max(u.start,d.start),y=Math.min(l.count,Math.min(u.start+u.count,d.start+d.count));for(let v=x,b=y;v<b;v+=3){let w=v,S=v+1,M=v+2;s=ic(this,h,t,i,c,f,m,w,S,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let u=g,h=_;u<h;u+=3){let x=u,y=u+1,v=u+2;s=ic(this,o,t,i,c,f,m,x,y,v),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}}};function x1(n,t,e,i,s,r,o,a){let l;if(t.side===ln?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Hs,a),l===null)return null;nc.copy(a),nc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(nc);return c<e.near||c>e.far?null:{distance:c,point:nc.clone(),object:n}}function ic(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,jl),n.getVertexPosition(l,Ql),n.getVertexPosition(c,tc);let f=x1(n,t,e,i,jl,Ql,tc,Ef);if(f){let m=new W;us.getBarycoord(Ef,jl,Ql,tc,m),s&&(f.uv=us.getInterpolatedAttribute(s,a,l,c,m,new gt)),r&&(f.uv1=us.getInterpolatedAttribute(r,a,l,c,m,new gt)),o&&(f.normal=us.getInterpolatedAttribute(o,a,l,c,m,new W),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new W,materialIndex:0};us.getNormal(jl,Ql,tc,p.normal),f.face=p,f.barycoord=m}return f}var Bi=class extends Fn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Ze,f=Ze,m,p){super(null,o,a,l,c,f,s,r,m,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dr=new Fs,v1=new gt(.5,.5),sc=new W,co=class{constructor(t=new Ei,e=new Ei,i=new Ei,s=new Ei,r=new Ei,o=new Ei){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ti,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],m=r[5],p=r[6],d=r[7],g=r[8],_=r[9],u=r[10],h=r[11],x=r[12],y=r[13],v=r[14],b=r[15];if(s[0].setComponents(c-o,d-f,h-g,b-x).normalize(),s[1].setComponents(c+o,d+f,h+g,b+x).normalize(),s[2].setComponents(c+a,d+m,h+_,b+y).normalize(),s[3].setComponents(c-a,d-m,h-_,b-y).normalize(),i)s[4].setComponents(l,p,u,v).normalize(),s[5].setComponents(c-l,d-p,h-u,b-v).normalize();else if(s[4].setComponents(c-l,d-p,h-u,b-v).normalize(),e===Ti)s[5].setComponents(c+l,d+p,h+u,b+v).normalize();else if(e===so)s[5].setComponents(l,p,u,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(t){dr.center.set(0,0,0);let e=v1.distanceTo(t.center);return dr.radius=.7071067811865476+e,dr.applyMatrix4(t.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(sc.x=s.normal.x>0?t.max.x:t.min.x,sc.y=s.normal.y>0?t.max.y:t.min.y,sc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var mr=class extends Jn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Lc=new W,Dc=new W,Tf=new Bt,ha=new lo,rc=new Fs,eu=new W,Af=new W,Nc=class extends mn{constructor(t=new fe,e=new mr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Lc.fromBufferAttribute(e,s-1),Dc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Lc.distanceTo(Dc);t.setAttribute("lineDistance",new Xt(i,1))}else ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),rc.copy(i.boundingSphere),rc.applyMatrix4(s),rc.radius+=r,t.ray.intersectsSphere(rc)===!1)return;Tf.copy(s).invert(),ha.copy(t.ray).applyMatrix4(Tf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,f=i.index,p=i.attributes.position;if(f!==null){let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=d,u=g-1;_<u;_+=c){let h=f.getX(_),x=f.getX(_+1),y=oc(this,t,ha,l,h,x,_);y&&e.push(y)}if(this.isLineLoop){let _=f.getX(g-1),u=f.getX(d),h=oc(this,t,ha,l,_,u,g-1);h&&e.push(h)}}else{let d=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let _=d,u=g-1;_<u;_+=c){let h=oc(this,t,ha,l,_,_+1,_);h&&e.push(h)}if(this.isLineLoop){let _=oc(this,t,ha,l,g-1,d,g-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function oc(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Lc.fromBufferAttribute(a,s),Dc.fromBufferAttribute(a,r),e.distanceSqToSegment(Lc,Dc,eu,Af)>i)return;eu.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(eu);if(!(c<t.near||c>t.far))return{distance:c,point:Af.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Rf=new W,Cf=new W,gr=class extends Nc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Rf.fromBufferAttribute(e,s),Cf.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Rf.distanceTo(Cf);t.setAttribute("lineDistance",new Xt(i,1))}else ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Uc=class extends Jn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Pf=new Bt,du=new lo,ac=new Fs,lc=new W,Ma=class extends mn{constructor(t=new fe,e=new Uc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ac.copy(i.boundingSphere),ac.applyMatrix4(s),ac.radius+=r,t.ray.intersectsSphere(ac)===!1)return;Pf.copy(s).invert(),du.copy(t.ray).applyMatrix4(Pf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,m=i.attributes.position;if(c!==null){let p=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=p,_=d;g<_;g++){let u=c.getX(g);lc.fromBufferAttribute(m,u),If(lc,u,l,s,t,e,this)}}else{let p=Math.max(0,o.start),d=Math.min(m.count,o.start+o.count);for(let g=p,_=d;g<_;g++)lc.fromBufferAttribute(m,g),If(lc,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function If(n,t,e,i,s,r,o){let a=du.distanceSqToPoint(n);if(a<e){let l=new W;du.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Sa=class extends Fn{constructor(t=[],e=Vs,i,s,r,o,a,l,c,f){super(t,e,i,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ps=class extends Fn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ki=class extends Fn{constructor(t,e,i=Ci,s,r,o,a=Ze,l=Ze,c,f=Fi,m=1){if(f!==Fi&&f!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:m};super(p,s,r,o,a,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new oo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Fc=class extends ki{constructor(t,e=Ci,i=Vs,s,r,o=Ze,a=Ze,l,c=Fi){let f={width:t,height:t,depth:1},m=[f,f,f,f,f,f];super(t,t,e,i,s,r,o,a,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},wa=class extends Fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ke=class n extends fe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],m=[],p=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(m,2));function g(_,u,h,x,y,v,b,w,S,M,E){let A=v/S,C=b/M,P=v/2,B=b/2,I=w/2,D=S+1,k=M+1,V=0,X=0,U=new W;for(let O=0;O<k;O++){let H=O*C-B;for(let q=0;q<D;q++){let lt=q*A-P;U[_]=lt*x,U[u]=H*y,U[h]=I,c.push(U.x,U.y,U.z),U[_]=0,U[u]=0,U[h]=w>0?1:-1,f.push(U.x,U.y,U.z),m.push(q/S),m.push(1-O/M),V+=1}}for(let O=0;O<M;O++)for(let H=0;H<S;H++){let q=p+H+D*O,lt=p+H+D*(O+1),yt=p+(H+1)+D*(O+1),St=p+(H+1)+D*O;l.push(q,lt,St),l.push(lt,yt,St),X+=6}a.addGroup(d,X,E),d+=X,p+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ho=class n extends fe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new W,f=new gt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let m=0,p=3;m<=e;m++,p+=3){let d=i+m/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[p]/t+1)/2,f.y=(o[p+1]/t+1)/2,l.push(f.x,f.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},On=class n extends fe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],m=[],p=[],d=[],g=0,_=[],u=i/2,h=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new Xt(m,3)),this.setAttribute("normal",new Xt(p,3)),this.setAttribute("uv",new Xt(d,2));function x(){let v=new W,b=new W,w=0,S=(e-t)/i;for(let M=0;M<=r;M++){let E=[],A=M/r,C=A*(e-t)+t;for(let P=0;P<=s;P++){let B=P/s,I=B*l+a,D=Math.sin(I),k=Math.cos(I);b.x=C*D,b.y=-A*i+u,b.z=C*k,m.push(b.x,b.y,b.z),v.set(D,S,k).normalize(),p.push(v.x,v.y,v.z),d.push(B,1-A),E.push(g++)}_.push(E)}for(let M=0;M<s;M++)for(let E=0;E<r;E++){let A=_[E][M],C=_[E+1][M],P=_[E+1][M+1],B=_[E][M+1];(t>0||E!==0)&&(f.push(A,C,B),w+=3),(e>0||E!==r-1)&&(f.push(C,P,B),w+=3)}c.addGroup(h,w,0),h+=w}function y(v){let b=g,w=new gt,S=new W,M=0,E=v===!0?t:e,A=v===!0?1:-1;for(let P=1;P<=s;P++)m.push(0,u*A,0),p.push(0,A,0),d.push(.5,.5),g++;let C=g;for(let P=0;P<=s;P++){let I=P/s*l+a,D=Math.cos(I),k=Math.sin(I);S.x=E*k,S.y=u*A,S.z=E*D,m.push(S.x,S.y,S.z),p.push(0,A,0),w.x=D*.5+.5,w.y=k*.5*A+.5,d.push(w.x,w.y),g++}for(let P=0;P<s;P++){let B=b+P,I=C+P;v===!0?f.push(I,I+1,B):f.push(I+1,I,B),M+=3}c.addGroup(h,M,v===!0?1:2),h+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ea=class n extends On{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Oc=class n extends fe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),f(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let y=new W,v=new W,b=new W;for(let w=0;w<e.length;w+=3)d(e[w+0],y),d(e[w+1],v),d(e[w+2],b),l(y,v,b,x)}function l(x,y,v,b){let w=b+1,S=[];for(let M=0;M<=w;M++){S[M]=[];let E=x.clone().lerp(v,M/w),A=y.clone().lerp(v,M/w),C=w-M;for(let P=0;P<=C;P++)P===0&&M===w?S[M][P]=E:S[M][P]=E.clone().lerp(A,P/C)}for(let M=0;M<w;M++)for(let E=0;E<2*(w-M)-1;E++){let A=Math.floor(E/2);E%2===0?(p(S[M][A+1]),p(S[M+1][A]),p(S[M][A])):(p(S[M][A+1]),p(S[M+1][A+1]),p(S[M+1][A]))}}function c(x){let y=new W;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(x),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function f(){let x=new W;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let v=u(x)/2/Math.PI+.5,b=h(x)/Math.PI+.5;o.push(v,1-b)}g(),m()}function m(){for(let x=0;x<o.length;x+=6){let y=o[x+0],v=o[x+2],b=o[x+4],w=Math.max(y,v,b),S=Math.min(y,v,b);w>.9&&S<.1&&(y<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),b<.2&&(o[x+4]+=1))}}function p(x){r.push(x.x,x.y,x.z)}function d(x,y){let v=x*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){let x=new W,y=new W,v=new W,b=new W,w=new gt,S=new gt,M=new gt;for(let E=0,A=0;E<r.length;E+=9,A+=6){x.set(r[E+0],r[E+1],r[E+2]),y.set(r[E+3],r[E+4],r[E+5]),v.set(r[E+6],r[E+7],r[E+8]),w.set(o[A+0],o[A+1]),S.set(o[A+2],o[A+3]),M.set(o[A+4],o[A+5]),b.copy(x).add(y).add(v).divideScalar(3);let C=u(b);_(w,A+0,x,C),_(S,A+2,y,C),_(M,A+4,v,C)}}function _(x,y,v,b){b<0&&x.x===1&&(o[y]=x.x-1),v.x===0&&v.z===0&&(o[y]=b/2/Math.PI+.5)}function u(x){return Math.atan2(x.z,-x.x)}function h(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var cc=new W,hc=new W,nu=new W,uc=new us,Ta=class extends fe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(vc*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],f=["a","b","c"],m=new Array(3),p={},d=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:_,b:u,c:h}=uc;if(_.fromBufferAttribute(a,c[0]),u.fromBufferAttribute(a,c[1]),h.fromBufferAttribute(a,c[2]),uc.getNormal(nu),m[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,m[1]=`${Math.round(u.x*s)},${Math.round(u.y*s)},${Math.round(u.z*s)}`,m[2]=`${Math.round(h.x*s)},${Math.round(h.y*s)},${Math.round(h.z*s)}`,!(m[0]===m[1]||m[1]===m[2]||m[2]===m[0]))for(let x=0;x<3;x++){let y=(x+1)%3,v=m[x],b=m[y],w=uc[f[x]],S=uc[f[y]],M=`${v}_${b}`,E=`${b}_${v}`;E in p&&p[E]?(nu.dot(p[E].normal)<=r&&(d.push(w.x,w.y,w.z),d.push(S.x,S.y,S.z)),p[E]=null):M in p||(p[M]={index0:c[x],index1:c[y],normal:nu.clone()})}}for(let g in p)if(p[g]){let{index0:_,index1:u}=p[g];cc.fromBufferAttribute(a,_),hc.fromBufferAttribute(a,u),d.push(cc.x,cc.y,cc.z),d.push(hc.x,hc.y,hc.z)}this.setAttribute("position",new Xt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ne("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let f=i[s],p=i[s+1]-f,d=(o-f)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new gt:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new W,s=[],r=[],o=[],a=new W,l=new Bt;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new W)}r[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),m=Math.abs(s[0].y),p=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),m<=c&&(c=m,i.set(0,1,0)),p<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(xe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(xe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},uo=class extends Kn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new gt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),m=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*f-d*m+this.aX,c=p*m+d*f+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Bc=class extends uo{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Fu(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,m){let p=(o-r)/c-(a-r)/(c+f)+(a-o)/f,d=(a-o)/f-(l-o)/(f+m)+(l-a)/m;p*=f,d*=f,s(o,a,p,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Lf=new W,Df=new W,iu=new Fu,su=new Fu,ru=new Fu,fo=class extends Kn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new W){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(Df.subVectors(s[0],s[1]).add(s[0]),c=Df);let m=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Lf.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Lf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(m),d),_=Math.pow(m.distanceToSquared(p),d),u=Math.pow(p.distanceToSquared(f),d);_<1e-4&&(_=1),g<1e-4&&(g=_),u<1e-4&&(u=_),iu.initNonuniformCatmullRom(c.x,m.x,p.x,f.x,g,_,u),su.initNonuniformCatmullRom(c.y,m.y,p.y,f.y,g,_,u),ru.initNonuniformCatmullRom(c.z,m.z,p.z,f.z,g,_,u)}else this.curveType==="catmullrom"&&(iu.initCatmullRom(c.x,m.x,p.x,f.x,this.tension),su.initCatmullRom(c.y,m.y,p.y,f.y,this.tension),ru.initCatmullRom(c.z,m.z,p.z,f.z,this.tension));return i.set(iu.calc(l),su.calc(l),ru.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Nf(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function y1(n,t){let e=1-n;return e*e*t}function _1(n,t){return 2*(1-n)*n*t}function b1(n,t){return n*n*t}function da(n,t,e,i){return y1(n,t)+_1(n,e)+b1(n,i)}function M1(n,t){let e=1-n;return e*e*e*t}function S1(n,t){let e=1-n;return 3*e*e*n*t}function w1(n,t){return 3*(1-n)*n*n*t}function E1(n,t){return n*n*n*t}function fa(n,t,e,i,s){return M1(n,t)+S1(n,e)+w1(n,i)+E1(n,s)}var Aa=class extends Kn{constructor(t=new gt,e=new gt,i=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new gt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(fa(t,s.x,r.x,o.x,a.x),fa(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},kc=class extends Kn{constructor(t=new W,e=new W,i=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new W){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(fa(t,s.x,r.x,o.x,a.x),fa(t,s.y,r.y,o.y,a.y),fa(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ra=class extends Kn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zc=class extends Kn{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ca=class extends Kn{constructor(t=new gt,e=new gt,i=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new gt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(da(t,s.x,r.x,o.x),da(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pa=class extends Kn{constructor(t=new W,e=new W,i=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new W){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(da(t,s.x,r.x,o.x),da(t,s.y,r.y,o.y),da(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ia=class extends Kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],m=s[o>s.length-3?s.length-1:o+2];return i.set(Nf(a,l.x,c.x,f.x,m.x),Nf(a,l.y,c.y,f.y,m.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},Hc=Object.freeze({__proto__:null,ArcCurve:Bc,CatmullRomCurve3:fo,CubicBezierCurve:Aa,CubicBezierCurve3:kc,EllipseCurve:uo,LineCurve:Ra,LineCurve3:zc,QuadraticBezierCurve:Ca,QuadraticBezierCurve3:Pa,SplineCurve:Ia}),Vc=class extends Kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(e.push(f),i=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Hc[s.type]().fromJSON(s))}return this}},xr=class extends Vc{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ra(this.currentPoint.clone(),new gt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ca(this.currentPoint.clone(),new gt(t,e),new gt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Aa(this.currentPoint.clone(),new gt(t,e),new gt(i,s),new gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ia(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new uo(t,e,i,s,r,o,a,l);if(this.curves.length>0){let m=c.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},zi=class extends xr{constructor(t){super(t),this.uuid=Ro(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new xr().fromJSON(s))}return this}};function T1(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Mp(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=I1(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let f=a,m=l;for(let p=e;p<s;p+=e){let d=n[p],g=n[p+1];d<a&&(a=d),g<l&&(l=g),d>f&&(f=d),g>m&&(m=g)}c=Math.max(f-a,m-l),c=c!==0?32767/c:0}return La(r,o,e,a,l,c,0),o}function Mp(n,t,e,i,s){let r;if(s===V1(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Uf(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Uf(o/i|0,n[o],n[o+1],r);return r&&po(r,r.next)&&(Na(r),r=r.next),r}function vr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(po(e,e.next)||He(e.prev,e,e.next)===0)){if(Na(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function La(n,t,e,i,s,r,o){if(!n)return;!o&&r&&F1(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?R1(n,i,s,r):A1(n)){t.push(l.i,n.i,c.i),Na(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=C1(vr(n),t),La(n,t,e,i,s,r,2)):o===2&&P1(n,t,e,i,s,r):La(vr(n),t,e,i,s,r,1);break}}}function A1(n){let t=n.prev,e=n,i=n.next;if(He(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,f=Math.min(s,r,o),m=Math.min(a,l,c),p=Math.max(s,r,o),d=Math.max(a,l,c),g=i.next;for(;g!==t;){if(g.x>=f&&g.x<=p&&g.y>=m&&g.y<=d&&ua(s,a,r,l,o,c,g.x,g.y)&&He(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function R1(n,t,e,i){let s=n.prev,r=n,o=n.next;if(He(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,f=s.y,m=r.y,p=o.y,d=Math.min(a,l,c),g=Math.min(f,m,p),_=Math.max(a,l,c),u=Math.max(f,m,p),h=fu(d,g,t,e,i),x=fu(_,u,t,e,i),y=n.prevZ,v=n.nextZ;for(;y&&y.z>=h&&v&&v.z<=x;){if(y.x>=d&&y.x<=_&&y.y>=g&&y.y<=u&&y!==s&&y!==o&&ua(a,f,l,m,c,p,y.x,y.y)&&He(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=d&&v.x<=_&&v.y>=g&&v.y<=u&&v!==s&&v!==o&&ua(a,f,l,m,c,p,v.x,v.y)&&He(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=h;){if(y.x>=d&&y.x<=_&&y.y>=g&&y.y<=u&&y!==s&&y!==o&&ua(a,f,l,m,c,p,y.x,y.y)&&He(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=x;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=u&&v!==s&&v!==o&&ua(a,f,l,m,c,p,v.x,v.y)&&He(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function C1(n,t){let e=n;do{let i=e.prev,s=e.next.next;!po(i,s)&&wp(i,e,e.next,s)&&Da(i,s)&&Da(s,i)&&(t.push(i.i,e.i,s.i),Na(e),Na(e.next),e=n=s),e=e.next}while(e!==n);return vr(e)}function P1(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&k1(o,a)){let l=Ep(o,a);o=vr(o,o.next),l=vr(l,l.next),La(o,t,e,i,s,r,0),La(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function I1(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Mp(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(B1(c))}s.sort(L1);for(let r=0;r<s.length;r++)e=D1(s[r],e);return e}function L1(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function D1(n,t){let e=N1(n,t);if(!e)return t;let i=Ep(e,n);return vr(i,i.next),vr(e,e.next)}function N1(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(po(n,e))return e;do{if(po(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let m=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=i&&m>r&&(r=m,o=e.x<e.next.x?e:e.next,m===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,f=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Sp(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let m=Math.abs(s-e.y)/(i-e.x);Da(e,n)&&(m<f||m===f&&(e.x>o.x||e.x===o.x&&U1(o,e)))&&(o=e,f=m)}e=e.next}while(e!==a);return o}function U1(n,t){return He(n.prev,n,t.prev)<0&&He(t.next,n,n.next)<0}function F1(n,t,e,i){let s=n;do s.z===0&&(s.z=fu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,O1(s)}function O1(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function fu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function B1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Sp(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function ua(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Sp(n,t,e,i,s,r,o,a)}function k1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!z1(n,t)&&(Da(n,t)&&Da(t,n)&&H1(n,t)&&(He(n.prev,n,t.prev)||He(n,t.prev,t))||po(n,t)&&He(n.prev,n,n.next)>0&&He(t.prev,t,t.next)>0)}function He(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function po(n,t){return n.x===t.x&&n.y===t.y}function wp(n,t,e,i){let s=fc(He(n,t,e)),r=fc(He(n,t,i)),o=fc(He(e,i,n)),a=fc(He(e,i,t));return!!(s!==r&&o!==a||s===0&&dc(n,e,t)||r===0&&dc(n,i,t)||o===0&&dc(e,n,i)||a===0&&dc(e,t,i))}function dc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function fc(n){return n>0?1:n<0?-1:0}function z1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&wp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Da(n,t){return He(n.prev,n,n.next)<0?He(n,t,n.next)>=0&&He(n,n.prev,t)>=0:He(n,t,n.prev)<0||He(n,n.next,t)<0}function H1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Ep(n,t){let e=pu(n.i,n.x,n.y),i=pu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Uf(n,t,e,i){let s=pu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Na(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function pu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function V1(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var mu=class{static triangulate(t,e,i=2){return T1(t,e,i)}},fr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Ff(t),Of(i,t);let o=t.length;e.forEach(Ff);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Of(i,e[l]);let a=mu.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ff(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Of(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ms=class n extends fe{constructor(t=new zi([new gt(.5,.5),new gt(-.5,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Xt(s,3)),this.setAttribute("uv",new Xt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,m=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,u=e.bevelSegments!==void 0?e.bevelSegments:3,h=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:G1,y,v=!1,b,w,S,M;if(h){y=h.getSpacedPoints(f),v=!0,p=!1;let K=h.isCatmullRomCurve3?h.closed:!1;b=h.computeFrenetFrames(f,K),w=new W,S=new W,M=new W}p||(u=0,d=0,g=0,_=0);let E=a.extractPoints(c),A=E.shape,C=E.holes;if(!fr.isClockWise(A)){A=A.reverse();for(let K=0,ht=C.length;K<ht;K++){let pt=C[K];fr.isClockWise(pt)&&(C[K]=pt.reverse())}}function B(K){let pt=10000000000000001e-36,z=K[0];for(let Q=1;Q<=K.length;Q++){let ot=Q%K.length,ct=K[ot],bt=ct.x-z.x,Lt=ct.y-z.y,G=bt*bt+Lt*Lt,te=Math.max(Math.abs(ct.x),Math.abs(ct.y),Math.abs(z.x),Math.abs(z.y)),Vt=pt*te*te;if(G<=Vt){K.splice(ot,1),Q--;continue}z=ct}}B(A),C.forEach(B);let I=C.length,D=A;for(let K=0;K<I;K++){let ht=C[K];A=A.concat(ht)}function k(K,ht,pt){return ht||re("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ht,pt)}let V=A.length;function X(K,ht,pt){let z,Q,ot,ct=K.x-ht.x,bt=K.y-ht.y,Lt=pt.x-K.x,G=pt.y-K.y,te=ct*ct+bt*bt,Vt=ct*G-bt*Lt;if(Math.abs(Vt)>Number.EPSILON){let N=Math.sqrt(te),R=Math.sqrt(Lt*Lt+G*G),Z=ht.x-bt/N,J=ht.y+ct/N,st=pt.x-G/R,vt=pt.y+Lt/R,_t=((st-Z)*G-(vt-J)*Lt)/(ct*G-bt*Lt);z=Z+ct*_t-K.x,Q=J+bt*_t-K.y;let at=z*z+Q*Q;if(at<=2)return new gt(z,Q);ot=Math.sqrt(at/2)}else{let N=!1;ct>Number.EPSILON?Lt>Number.EPSILON&&(N=!0):ct<-Number.EPSILON?Lt<-Number.EPSILON&&(N=!0):Math.sign(bt)===Math.sign(G)&&(N=!0),N?(z=-bt,Q=ct,ot=Math.sqrt(te)):(z=ct,Q=bt,ot=Math.sqrt(te/2))}return new gt(z/ot,Q/ot)}let U=[];for(let K=0,ht=D.length,pt=ht-1,z=K+1;K<ht;K++,pt++,z++)pt===ht&&(pt=0),z===ht&&(z=0),U[K]=X(D[K],D[pt],D[z]);let O=[],H,q=U.concat();for(let K=0,ht=I;K<ht;K++){let pt=C[K];H=[];for(let z=0,Q=pt.length,ot=Q-1,ct=z+1;z<Q;z++,ot++,ct++)ot===Q&&(ot=0),ct===Q&&(ct=0),H[z]=X(pt[z],pt[ot],pt[ct]);O.push(H),q=q.concat(H)}let lt;if(u===0)lt=fr.triangulateShape(D,C);else{let K=[],ht=[];for(let pt=0;pt<u;pt++){let z=pt/u,Q=d*Math.cos(z*Math.PI/2),ot=g*Math.sin(z*Math.PI/2)+_;for(let ct=0,bt=D.length;ct<bt;ct++){let Lt=k(D[ct],U[ct],ot);it(Lt.x,Lt.y,-Q),z===0&&K.push(Lt)}for(let ct=0,bt=I;ct<bt;ct++){let Lt=C[ct];H=O[ct];let G=[];for(let te=0,Vt=Lt.length;te<Vt;te++){let N=k(Lt[te],H[te],ot);it(N.x,N.y,-Q),z===0&&G.push(N)}z===0&&ht.push(G)}}lt=fr.triangulateShape(K,ht)}let yt=lt.length,St=g+_;for(let K=0;K<V;K++){let ht=p?k(A[K],q[K],St):A[K];v?(S.copy(b.normals[0]).multiplyScalar(ht.x),w.copy(b.binormals[0]).multiplyScalar(ht.y),M.copy(y[0]).add(S).add(w),it(M.x,M.y,M.z)):it(ht.x,ht.y,0)}for(let K=1;K<=f;K++)for(let ht=0;ht<V;ht++){let pt=p?k(A[ht],q[ht],St):A[ht];v?(S.copy(b.normals[K]).multiplyScalar(pt.x),w.copy(b.binormals[K]).multiplyScalar(pt.y),M.copy(y[K]).add(S).add(w),it(M.x,M.y,M.z)):it(pt.x,pt.y,m/f*K)}for(let K=u-1;K>=0;K--){let ht=K/u,pt=d*Math.cos(ht*Math.PI/2),z=g*Math.sin(ht*Math.PI/2)+_;for(let Q=0,ot=D.length;Q<ot;Q++){let ct=k(D[Q],U[Q],z);it(ct.x,ct.y,m+pt)}for(let Q=0,ot=C.length;Q<ot;Q++){let ct=C[Q];H=O[Q];for(let bt=0,Lt=ct.length;bt<Lt;bt++){let G=k(ct[bt],H[bt],z);v?it(G.x,G.y+y[f-1].y,y[f-1].x+pt):it(G.x,G.y,m+pt)}}}wt(),j();function wt(){let K=s.length/3;if(p){let ht=0,pt=V*ht;for(let z=0;z<yt;z++){let Q=lt[z];dt(Q[2]+pt,Q[1]+pt,Q[0]+pt)}ht=f+u*2,pt=V*ht;for(let z=0;z<yt;z++){let Q=lt[z];dt(Q[0]+pt,Q[1]+pt,Q[2]+pt)}}else{for(let ht=0;ht<yt;ht++){let pt=lt[ht];dt(pt[2],pt[1],pt[0])}for(let ht=0;ht<yt;ht++){let pt=lt[ht];dt(pt[0]+V*f,pt[1]+V*f,pt[2]+V*f)}}i.addGroup(K,s.length/3-K,0)}function j(){let K=s.length/3,ht=0;F(D,ht),ht+=D.length;for(let pt=0,z=C.length;pt<z;pt++){let Q=C[pt];F(Q,ht),ht+=Q.length}i.addGroup(K,s.length/3-K,1)}function F(K,ht){let pt=K.length;for(;--pt>=0;){let z=pt,Q=pt-1;Q<0&&(Q=K.length-1);for(let ot=0,ct=f+u*2;ot<ct;ot++){let bt=V*ot,Lt=V*(ot+1),G=ht+z+bt,te=ht+Q+bt,Vt=ht+Q+Lt,N=ht+z+Lt;Mt(G,te,Vt,N)}}}function it(K,ht,pt){l.push(K),l.push(ht),l.push(pt)}function dt(K,ht,pt){xt(K),xt(ht),xt(pt);let z=s.length/3,Q=x.generateTopUV(i,s,z-3,z-2,z-1);Wt(Q[0]),Wt(Q[1]),Wt(Q[2])}function Mt(K,ht,pt,z){xt(K),xt(ht),xt(z),xt(ht),xt(pt),xt(z);let Q=s.length/3,ot=x.generateSideWallUV(i,s,Q-6,Q-3,Q-2,Q-1);Wt(ot[0]),Wt(ot[1]),Wt(ot[3]),Wt(ot[1]),Wt(ot[2]),Wt(ot[3])}function xt(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function Wt(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return W1(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Hc[s.type]().fromJSON(s)),new n(i,t.options)}},G1={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],f=t[s*3+1];return[new gt(r,o),new gt(a,l),new gt(c,f)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],f=t[i*3+1],m=t[i*3+2],p=t[s*3],d=t[s*3+1],g=t[s*3+2],_=t[r*3],u=t[r*3+1],h=t[r*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new gt(o,1-l),new gt(c,1-m),new gt(p,1-g),new gt(_,1-h)]:[new gt(a,1-l),new gt(f,1-m),new gt(d,1-g),new gt(u,1-h)]}};function W1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var mo=class n extends Oc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ua=class n extends fe{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=xe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],f=1/e,m=new W,p=new gt,d=new W,g=new W,_=new W,u=0,h=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:u=t[x+1].x-t[x].x,h=t[x+1].y-t[x].y,d.x=h*1,d.y=-u,d.z=h*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:u=t[x+1].x-t[x].x,h=t[x+1].y-t[x].y,d.x=h*1,d.y=-u,d.z=h*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let x=0;x<=e;x++){let y=i+x*f*s,v=Math.sin(y),b=Math.cos(y);for(let w=0;w<=t.length-1;w++){m.x=t[w].x*v,m.y=t[w].y,m.z=t[w].x*b,o.push(m.x,m.y,m.z),p.x=x/e,p.y=w/(t.length-1),a.push(p.x,p.y);let S=l[3*w+0]*v,M=l[3*w+1],E=l[3*w+0]*b;c.push(S,M,E)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){let v=y+x*t.length,b=v,w=v+t.length,S=v+t.length+1,M=v+1;r.push(b,w,M),r.push(S,M,w)}this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("uv",new Xt(a,2)),this.setAttribute("normal",new Xt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var jn=class n extends fe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,f=l+1,m=t/a,p=e/l,d=[],g=[],_=[],u=[];for(let h=0;h<f;h++){let x=h*p-o;for(let y=0;y<c;y++){let v=y*m-r;g.push(v,-x,0),_.push(0,0,1),u.push(y/a),u.push(1-h/l)}}for(let h=0;h<l;h++)for(let x=0;x<a;x++){let y=x+c*h,v=x+c*(h+1),b=x+1+c*(h+1),w=x+1+c*h;d.push(y,v,w),d.push(v,b,w)}this.setIndex(d),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Fa=class n extends fe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],f=[],m=t,p=(e-t)/s,d=new W,g=new gt;for(let _=0;_<=s;_++){for(let u=0;u<=i;u++){let h=r+u/i*o;d.x=m*Math.cos(h),d.y=m*Math.sin(h),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,f.push(g.x,g.y)}m+=p}for(let _=0;_<s;_++){let u=_*(i+1);for(let h=0;h<i;h++){let x=h+u,y=x,v=x+i+1,b=x+i+2,w=x+1;a.push(y,v,w),a.push(v,b,w)}}this.setIndex(a),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ai=class n extends fe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,f=[],m=new W,p=new W,d=[],g=[],_=[],u=[];for(let h=0;h<=i;h++){let x=[],y=h/i,v=o+y*a,b=t*Math.cos(v),w=Math.sqrt(t*t-b*b),S=0;h===0&&o===0?S=.5/e:h===i&&l===Math.PI&&(S=-.5/e);for(let M=0;M<=e;M++){let E=M/e,A=s+E*r;m.x=-w*Math.cos(A),m.y=b,m.z=w*Math.sin(A),g.push(m.x,m.y,m.z),p.copy(m).normalize(),_.push(p.x,p.y,p.z),u.push(E+S,1-y),x.push(c++)}f.push(x)}for(let h=0;h<i;h++)for(let x=0;x<e;x++){let y=f[h][x+1],v=f[h][x],b=f[h+1][x],w=f[h+1][x+1];(h!==0||o>0)&&d.push(y,v,w),(h!==i-1||l<Math.PI)&&d.push(v,b,w)}this.setIndex(d),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Oa=class n extends fe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],f=[],m=[],p=new W,d=new W,g=new W;for(let _=0;_<=i;_++){let u=o+_/i*a;for(let h=0;h<=s;h++){let x=h/s*r;d.x=(t+e*Math.cos(u))*Math.cos(x),d.y=(t+e*Math.cos(u))*Math.sin(x),d.z=e*Math.sin(u),c.push(d.x,d.y,d.z),p.x=t*Math.cos(x),p.y=t*Math.sin(x),g.subVectors(d,p).normalize(),f.push(g.x,g.y,g.z),m.push(h/s),m.push(_/i)}}for(let _=1;_<=i;_++)for(let u=1;u<=s;u++){let h=(s+1)*_+u-1,x=(s+1)*(_-1)+u-1,y=(s+1)*(_-1)+u,v=(s+1)*_+u;l.push(h,x,v),l.push(x,y,v)}this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ba=class n extends fe{constructor(t=new Pa(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new W,l=new W,c=new gt,f=new W,m=[],p=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Xt(m,3)),this.setAttribute("normal",new Xt(p,3)),this.setAttribute("uv",new Xt(d,2));function _(){for(let y=0;y<e;y++)u(y);u(r===!1?e:0),x(),h()}function u(y){f=t.getPointAt(y/e,f);let v=o.normals[y],b=o.binormals[y];for(let w=0;w<=s;w++){let S=w/s*Math.PI*2,M=Math.sin(S),E=-Math.cos(S);l.x=E*v.x+M*b.x,l.y=E*v.y+M*b.y,l.z=E*v.z+M*b.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=f.x+i*l.x,a.y=f.y+i*l.y,a.z=f.z+i*l.z,m.push(a.x,a.y,a.z)}}function h(){for(let y=1;y<=e;y++)for(let v=1;v<=s;v++){let b=(s+1)*(y-1)+(v-1),w=(s+1)*y+(v-1),S=(s+1)*y+v,M=(s+1)*(y-1)+v;g.push(b,w,M),g.push(w,S,M)}}function x(){for(let y=0;y<=e;y++)for(let v=0;v<=s;v++)c.x=y/e,c.y=v/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Hc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ka=class extends Jn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ht(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Mr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Bf(s))s.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Bf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Rn(n){let t={};for(let e=0;e<n.length;e++){let i=Mr(n[e]);for(let s in i)t[s]=i[s]}return t}function Bf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function q1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ou(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var fi={clone:Mr,merge:Rn},X1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Te=class extends Jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=X1,this.fragmentShader=$1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mr(t.uniforms),this.uniformsGroups=q1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ht().setHex(s.value);break;case"v2":this.uniforms[i].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new W().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ce().fromArray(s.value);break;case"m3":this.uniforms[i].value=new le().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Bt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},go=class extends Te{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xo=class extends Jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vo=class extends xo{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new gt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var za=class extends Jn{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},yo=class extends Jn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=r0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},_o=class extends Jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ap,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gc=class extends Jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};var Ha=class extends mr{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Qr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ou(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Os=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wc=class extends Os{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cu,endingEnd:cu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case hu:r=t,a=2*e-i;break;case uu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case hu:o=t,l=2*i-e;break;case uu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this._offsetPrev,m=this._offsetNext,p=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),_=g*g,u=_*g,h=-p*u+2*p*_-p*g,x=(1+p)*u+(-1.5-2*p)*_+(-.5+p)*g+1,y=(-1-d)*u+(1.5+d)*_+.5*g,v=d*u-d*_;for(let b=0;b!==a;++b)r[b]=h*o[f+b]+x*o[c+b]+y*o[l+b]+v*o[m+b];return r}},qc=class extends Os{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=(i-e)/(s-e),m=1-f;for(let p=0;p!==a;++p)r[p]=o[c+p]*m+o[l+p]*f;return r}},Xc=class extends Os{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$c=class extends Os{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this.inTangents,m=this.outTangents;if(!f||!m){let g=(i-e)/(s-e),_=1-g;for(let u=0;u!==a;++u)r[u]=o[c+u]*_+o[l+u]*g;return r}let p=a*2,d=t-1;for(let g=0;g!==a;++g){let _=o[c+g],u=o[l+g],h=d*p+g*2,x=m[h],y=m[h+1],v=t*p+g*2,b=f[v],w=f[v+1],S=Z1(i,e,x,b,s);r[g]=Tp(S,_,y,w,u)}return r}};function Tp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Y1(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Z1(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Tp(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Y1(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Qn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qr(e,this.TimeBufferType),this.values=Qr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Qr(t.times,Array),values:Qr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ou(t.settings)&&(i.settings={inTangents:Qr(t.settings.inTangents,Array),outTangents:Qr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new $c(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case pa:e=this.InterpolantFactoryMethodDiscrete;break;case Ac:e=this.InterpolantFactoryMethodLinear;break;case gc:e=this.InterpolantFactoryMethodSmooth;break;case lu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ne("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pa;case this.InterpolantFactoryMethodLinear:return Ac;case this.InterpolantFactoryMethodSmooth:return gc;case this.InterpolantFactoryMethodBezier:return lu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;ou(this.settings)&&(kf(this.settings.inTangents,t),kf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){re("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){re("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Qg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){re("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===gc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(s)l=!0;else{let m=a*i,p=m-i,d=m+i;for(let g=0;g!==i;++g){let _=e[m+g];if(_!==e[p+g]||_!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let m=a*i,p=o*i;for(let d=0;d!==i;++d)e[p+d]=e[m+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,ou(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function kf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=Ac;var Bs=class extends Qn{constructor(t,e,i){super(t,e,i)}};Bs.prototype.ValueTypeName="bool";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=pa;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Yc=class extends Qn{constructor(t,e,i,s){super(t,e,i,s)}};Yc.prototype.ValueTypeName="color";var Zc=class extends Qn{constructor(t,e,i,s){super(t,e,i,s)}};Zc.prototype.ValueTypeName="number";var Jc=class extends Os{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let f=c+a;c!==f;c+=4)an.slerpFlat(r,0,o,c-a,o,c,l);return r}},Va=class extends Qn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Jc(this.times,this.values,this.getValueSize(),t)}};Va.prototype.ValueTypeName="quaternion";Va.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends Qn{constructor(t,e,i){super(t,e,i)}};ks.prototype.ValueTypeName="string";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=pa;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Kc=class extends Qn{constructor(t,e,i,s){super(t,e,i,s)}};Kc.prototype.ValueTypeName="vector";var jc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,m){return c.push(f,m),this},this.removeHandler=function(f){let m=c.indexOf(f);return m!==-1&&c.splice(m,2),this},this.getHandler=function(f){for(let m=0,p=c.length;m<p;m+=2){let d=c[m],g=c[m+1];if(d.global&&(d.lastIndex=0),d.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ap=new jc,Qc=class{constructor(t){this.manager=t!==void 0?t:Ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Qc.DEFAULT_MATERIAL_NAME="__DEFAULT";var bo=class extends mn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ga=class extends bo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},au=new Bt,zf=new W,Hf=new W,t0=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new co,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;zf.setFromMatrixPosition(t.matrixWorld),e.position.copy(zf),Hf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){au.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(au,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===so||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(au)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},pc=new W,mc=new an,Ni=new W,Wa=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(pc,mc,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pc,mc,Ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(pc,mc,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pc,mc,Ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Us=new W,Vf=new gt,Gf=new gt,En=class extends Wa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Rc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rc*2*Math.atan(Math.tan(vc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Us.x,Us.y).multiplyScalar(-t/Us.z),Us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Us.x,Us.y).multiplyScalar(-t/Us.z)}getViewSize(t,e){return this.getViewBounds(t,Vf,Gf),e.subVectors(Gf,Vf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var zs=class extends Wa{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gu=class extends t0{constructor(){super(new zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mo=class extends bo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new gu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},qa=class extends bo{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var to=-90,eo=1,e0=class extends mn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(to,eo,t,e);s.layers=this.layers,this.add(s);let r=new En(to,eo,t,e);r.layers=this.layers,this.add(r);let o=new En(to,eo,t,e);o.layers=this.layers,this.add(o);let a=new En(to,eo,t,e);a.layers=this.layers,this.add(a);let l=new En(to,eo,t,e);l.layers=this.layers,this.add(l);let c=new En(to,eo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===so)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,m=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let u=!1;t.isWebGLRenderer===!0?u=t.state.buffers.depth.getReversed():u=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(m,p,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},n0=class extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},Xa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=J1.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function J1(){this._document.hidden===!1&&this.reset()}var Bu="\\[\\]\\.:\\/",K1=new RegExp("["+Bu+"]","g"),ku="[^"+Bu+"]",j1="[^"+Bu.replace("\\.","")+"]",Q1=/((?:WC+[\/:])*)/.source.replace("WC",ku),tx=/(WCOD+)?/.source.replace("WCOD",j1),ex=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ku),nx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ku),ix=new RegExp("^"+Q1+tx+ex+nx+"$"),sx=["material","materials","bones","map"],xu=class{constructor(t,e,i){let s=i||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Be=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(K1,"")}static parseTrackName(t){let e=ix.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);sx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;re("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=xu;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var IM=new Float32Array(1);var vu=class n{static{n.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function zu(n,t,e,i){let s=rx(i);switch(e){case Pu:return n*t;case Lu:return n*t/s.components*s.byteLength;case d0:return n*t/s.components*s.byteLength;case Ws:return n*t*2/s.components*s.byteLength;case f0:return n*t*2/s.components*s.byteLength;case Iu:return n*t*3/s.components*s.byteLength;case An:return n*t*4/s.components*s.byteLength;case p0:return n*t*4/s.components*s.byteLength;case sl:case rl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ol:case al:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case g0:case v0:return Math.max(n,16)*Math.max(t,8)/4;case m0:case x0:return Math.max(n,8)*Math.max(t,8)/2;case y0:case _0:case M0:case S0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case b0:case ll:case w0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case E0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case T0:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case A0:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case R0:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case C0:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case P0:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case I0:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case L0:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case D0:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case N0:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case U0:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case F0:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case O0:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case B0:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case k0:case z0:case H0:return Math.ceil(n/4)*Math.ceil(t/4)*16;case V0:case G0:return Math.ceil(n/4)*Math.ceil(t/4)*8;case cl:case W0:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rx(n){switch(n){case Tn:case Tu:return{byteLength:1,components:1};case To:case Au:case gn:return{byteLength:2,components:1};case h0:case u0:return{byteLength:2,components:4};case Ci:case c0:case Pi:return{byteLength:4,components:1};case Ru:case Cu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Zp(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function ax(n){let t=new WeakMap;function e(a,l){let c=a.array,f=a.usage,m=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,f),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:m}}function i(a,l,c){let f=l.array,m=l.updateRanges;if(n.bindBuffer(c,a),m.length===0)n.bufferSubData(c,0,f);else{m.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<m.length;d++){let g=m[p],_=m[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,m[p]=_)}m.length=p+1;for(let d=0,g=m.length;d<g;d++){let _=m[d];n.bufferSubData(c,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var lx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cx=`#ifdef USE_ALPHAHASH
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
#endif`,hx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ux=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,px=`#ifdef USE_AOMAP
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
#endif`,mx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gx=`#ifdef USE_BATCHING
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
#endif`,xx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_x=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bx=`#ifdef USE_IRIDESCENCE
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
#endif`,Mx=`#ifdef USE_BUMPMAP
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
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ix=`#define PI 3.141592653589793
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
} // validated`,Lx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dx=`vec3 transformedNormal = objectNormal;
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
#endif`,Nx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ux=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ox=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bx="gl_FragColor = linearToOutputTexel( gl_FragColor );",kx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Vx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wx=`#ifdef USE_ENVMAP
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
#endif`,qx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$x=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zx=`#ifdef USE_GRADIENTMAP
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
}`,Jx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,tv=`#ifdef USE_ENVMAP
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
#endif`,ev=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rv=`PhysicalMaterial material;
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
#endif`,ov=`uniform sampler2D dfgLUT;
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
}`,av=`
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
#endif`,lv=`#if defined( RE_IndirectDiffuse )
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
#endif`,cv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hv=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,uv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vv=`#if defined( USE_POINTS_UV )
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
#endif`,yv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_v=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wv=`#ifdef USE_MORPHTARGETS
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
#endif`,Ev=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Av=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Iv=`#ifdef USE_NORMALMAP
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
#endif`,Lv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ov=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$v=`float getShadowMask() {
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
}`,Yv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zv=`#ifdef USE_SKINNING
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
#endif`,Jv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kv=`#ifdef USE_SKINNING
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
#endif`,jv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ty=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ey=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ny=`#ifdef USE_TRANSMISSION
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
#endif`,iy=`#ifdef USE_TRANSMISSION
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
#endif`,sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ay=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ly=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cy=`uniform sampler2D t2D;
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
}`,hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,py=`#include <common>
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
}`,my=`#if DEPTH_PACKING == 3200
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
}`,gy=`#define DISTANCE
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
}`,xy=`#define DISTANCE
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
}`,vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_y=`uniform float scale;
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
}`,by=`uniform vec3 diffuse;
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
}`,My=`#include <common>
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
}`,Sy=`uniform vec3 diffuse;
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
}`,wy=`#define LAMBERT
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
}`,Ey=`#define LAMBERT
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
}`,Ty=`#define MATCAP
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
}`,Ay=`#define MATCAP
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
}`,Ry=`#define NORMAL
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
}`,Cy=`#define NORMAL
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
}`,Py=`#define PHONG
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
}`,Iy=`#define PHONG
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
}`,Ly=`#define STANDARD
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
}`,Dy=`#define STANDARD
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
}`,Ny=`#define TOON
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
}`,Uy=`#define TOON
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
}`,Fy=`uniform float size;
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
}`,Oy=`uniform vec3 diffuse;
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
}`,By=`#include <common>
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
}`,ky=`uniform vec3 color;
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
}`,zy=`uniform float rotation;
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
}`,Hy=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:lx,alphahash_pars_fragment:cx,alphamap_fragment:hx,alphamap_pars_fragment:ux,alphatest_fragment:dx,alphatest_pars_fragment:fx,aomap_fragment:px,aomap_pars_fragment:mx,batching_pars_vertex:gx,batching_vertex:xx,begin_vertex:vx,beginnormal_vertex:yx,bsdfs:_x,iridescence_fragment:bx,bumpmap_pars_fragment:Mx,clipping_planes_fragment:Sx,clipping_planes_pars_fragment:wx,clipping_planes_pars_vertex:Ex,clipping_planes_vertex:Tx,color_fragment:Ax,color_pars_fragment:Rx,color_pars_vertex:Cx,color_vertex:Px,common:Ix,cube_uv_reflection_fragment:Lx,defaultnormal_vertex:Dx,displacementmap_pars_vertex:Nx,displacementmap_vertex:Ux,emissivemap_fragment:Fx,emissivemap_pars_fragment:Ox,colorspace_fragment:Bx,colorspace_pars_fragment:kx,envmap_fragment:zx,envmap_common_pars_fragment:Hx,envmap_pars_fragment:Vx,envmap_pars_vertex:Gx,envmap_physical_pars_fragment:tv,envmap_vertex:Wx,fog_vertex:qx,fog_pars_vertex:Xx,fog_fragment:$x,fog_pars_fragment:Yx,gradientmap_pars_fragment:Zx,lightmap_pars_fragment:Jx,lights_lambert_fragment:Kx,lights_lambert_pars_fragment:jx,lights_pars_begin:Qx,lights_toon_fragment:ev,lights_toon_pars_fragment:nv,lights_phong_fragment:iv,lights_phong_pars_fragment:sv,lights_physical_fragment:rv,lights_physical_pars_fragment:ov,lights_fragment_begin:av,lights_fragment_maps:lv,lights_fragment_end:cv,lightprobes_pars_fragment:hv,logdepthbuf_fragment:uv,logdepthbuf_pars_fragment:dv,logdepthbuf_pars_vertex:fv,logdepthbuf_vertex:pv,map_fragment:mv,map_pars_fragment:gv,map_particle_fragment:xv,map_particle_pars_fragment:vv,metalnessmap_fragment:yv,metalnessmap_pars_fragment:_v,morphinstance_vertex:bv,morphcolor_vertex:Mv,morphnormal_vertex:Sv,morphtarget_pars_vertex:wv,morphtarget_vertex:Ev,normal_fragment_begin:Tv,normal_fragment_maps:Av,normal_pars_fragment:Rv,normal_pars_vertex:Cv,normal_vertex:Pv,normalmap_pars_fragment:Iv,clearcoat_normal_fragment_begin:Lv,clearcoat_normal_fragment_maps:Dv,clearcoat_pars_fragment:Nv,iridescence_pars_fragment:Uv,opaque_fragment:Fv,packing:Ov,premultiplied_alpha_fragment:Bv,project_vertex:kv,dithering_fragment:zv,dithering_pars_fragment:Hv,roughnessmap_fragment:Vv,roughnessmap_pars_fragment:Gv,shadowmap_pars_fragment:Wv,shadowmap_pars_vertex:qv,shadowmap_vertex:Xv,shadowmask_pars_fragment:$v,skinbase_vertex:Yv,skinning_pars_vertex:Zv,skinning_vertex:Jv,skinnormal_vertex:Kv,specularmap_fragment:jv,specularmap_pars_fragment:Qv,tonemapping_fragment:ty,tonemapping_pars_fragment:ey,transmission_fragment:ny,transmission_pars_fragment:iy,uv_pars_fragment:sy,uv_pars_vertex:ry,uv_vertex:oy,worldpos_vertex:ay,background_vert:ly,background_frag:cy,backgroundCube_vert:hy,backgroundCube_frag:uy,cube_vert:dy,cube_frag:fy,depth_vert:py,depth_frag:my,distance_vert:gy,distance_frag:xy,equirect_vert:vy,equirect_frag:yy,linedashed_vert:_y,linedashed_frag:by,meshbasic_vert:My,meshbasic_frag:Sy,meshlambert_vert:wy,meshlambert_frag:Ey,meshmatcap_vert:Ty,meshmatcap_frag:Ay,meshnormal_vert:Ry,meshnormal_frag:Cy,meshphong_vert:Py,meshphong_frag:Iy,meshphysical_vert:Ly,meshphysical_frag:Dy,meshtoon_vert:Ny,meshtoon_frag:Uy,points_vert:Fy,points_frag:Oy,shadow_vert:By,shadow_frag:ky,sprite_vert:zy,sprite_frag:Hy},Dt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new W},probesMax:{value:new W},probesResolution:{value:new W}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Wi={basic:{uniforms:Rn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Rn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Rn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Rn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Rn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Rn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Rn([Dt.points,Dt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Rn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Rn([Dt.common,Dt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Rn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Rn([Dt.sprite,Dt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:Rn([Dt.common,Dt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:Rn([Dt.lights,Dt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Wi.physical={uniforms:Rn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var $0={r:0,b:0,g:0},Vy=new Bt,Jp=new le;Jp.set(-1,0,0,0,1,0,0,0,1);function Gy(n,t,e,i,s,r){let o=new Ht(0),a=s===!0?0:1,l,c,f=null,m=0,p=null;function d(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){let v=x.backgroundBlurriness>0;y=t.get(y,v)}return y}function g(x){let y=!1,v=d(x);v===null?u(o,a):v&&v.isColor&&(u(v,1),y=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(x,y){let v=d(y);v&&(v.isCubeTexture||v.mapping===nl)?(c===void 0&&(c=new Ee(new Ke(1,1,1),new Te({name:"BackgroundCubeMaterial",uniforms:Mr(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vy.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jp),c.material.toneMapped=ve.getTransfer(v.colorSpace)!==Ae,(f!==v||m!==v.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=v,m=v.version,p=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ee(new jn(2,2),new Te({name:"BackgroundMaterial",uniforms:Mr(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ve.getTransfer(v.colorSpace)!==Ae,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||m!==v.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,f=v,m=v.version,p=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function u(x,y){x.getRGB($0,Ou(n)),e.buffers.color.setClear($0.r,$0.g,$0.b,y,r)}function h(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),a=y,u(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,u(o,a)},render:g,addToRenderList:_,dispose:h}}function Wy(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(C,P,B,I,D){let k=!1,V=m(C,I,B,P);r!==V&&(r=V,c(r.object)),k=d(C,I,B,D),k&&g(C,I,B,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,v(C,P,B,I),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function f(C){return n.deleteVertexArray(C)}function m(C,P,B,I){let D=I.wireframe===!0,k=i[P.id];k===void 0&&(k={},i[P.id]=k);let V=C.isInstancedMesh===!0?C.id:0,X=k[V];X===void 0&&(X={},k[V]=X);let U=X[B.id];U===void 0&&(U={},X[B.id]=U);let O=U[D];return O===void 0&&(O=p(l()),U[D]=O),O}function p(C){let P=[],B=[],I=[];for(let D=0;D<e;D++)P[D]=0,B[D]=0,I[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:B,attributeDivisors:I,object:C,attributes:{},index:null}}function d(C,P,B,I){let D=r.attributes,k=P.attributes,V=0,X=B.getAttributes();for(let U in X)if(X[U].location>=0){let H=D[U],q=k[U];if(q===void 0&&(U==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),U==="instanceColor"&&C.instanceColor&&(q=C.instanceColor)),H===void 0||H.attribute!==q||q&&H.data!==q.data)return!0;V++}return r.attributesNum!==V||r.index!==I}function g(C,P,B,I){let D={},k=P.attributes,V=0,X=B.getAttributes();for(let U in X)if(X[U].location>=0){let H=k[U];H===void 0&&(U==="instanceMatrix"&&C.instanceMatrix&&(H=C.instanceMatrix),U==="instanceColor"&&C.instanceColor&&(H=C.instanceColor));let q={};q.attribute=H,H&&H.data&&(q.data=H.data),D[U]=q,V++}r.attributes=D,r.attributesNum=V,r.index=I}function _(){let C=r.newAttributes;for(let P=0,B=C.length;P<B;P++)C[P]=0}function u(C){h(C,0)}function h(C,P){let B=r.newAttributes,I=r.enabledAttributes,D=r.attributeDivisors;B[C]=1,I[C]===0&&(n.enableVertexAttribArray(C),I[C]=1),D[C]!==P&&(n.vertexAttribDivisor(C,P),D[C]=P)}function x(){let C=r.newAttributes,P=r.enabledAttributes;for(let B=0,I=P.length;B<I;B++)P[B]!==C[B]&&(n.disableVertexAttribArray(B),P[B]=0)}function y(C,P,B,I,D,k,V){V===!0?n.vertexAttribIPointer(C,P,B,D,k):n.vertexAttribPointer(C,P,B,I,D,k)}function v(C,P,B,I){_();let D=I.attributes,k=B.getAttributes(),V=P.defaultAttributeValues;for(let X in k){let U=k[X];if(U.location>=0){let O=D[X];if(O===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(O=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(O=C.instanceColor)),O!==void 0){let H=O.normalized,q=O.itemSize,lt=t.get(O);if(lt===void 0)continue;let yt=lt.buffer,St=lt.type,wt=lt.bytesPerElement,j=St===n.INT||St===n.UNSIGNED_INT||O.gpuType===c0;if(O.isInterleavedBufferAttribute){let F=O.data,it=F.stride,dt=O.offset;if(F.isInstancedInterleavedBuffer){for(let Mt=0;Mt<U.locationSize;Mt++)h(U.location+Mt,F.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let Mt=0;Mt<U.locationSize;Mt++)u(U.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,yt);for(let Mt=0;Mt<U.locationSize;Mt++)y(U.location+Mt,q/U.locationSize,St,H,it*wt,(dt+q/U.locationSize*Mt)*wt,j)}else{if(O.isInstancedBufferAttribute){for(let F=0;F<U.locationSize;F++)h(U.location+F,O.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let F=0;F<U.locationSize;F++)u(U.location+F);n.bindBuffer(n.ARRAY_BUFFER,yt);for(let F=0;F<U.locationSize;F++)y(U.location+F,q/U.locationSize,St,H,q*wt,q/U.locationSize*F*wt,j)}}else if(V!==void 0){let H=V[X];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(U.location,H);break;case 3:n.vertexAttrib3fv(U.location,H);break;case 4:n.vertexAttrib4fv(U.location,H);break;default:n.vertexAttrib1fv(U.location,H)}}}}x()}function b(){E();for(let C in i){let P=i[C];for(let B in P){let I=P[B];for(let D in I){let k=I[D];for(let V in k)f(k[V].object),delete k[V];delete I[D]}}delete i[C]}}function w(C){if(i[C.id]===void 0)return;let P=i[C.id];for(let B in P){let I=P[B];for(let D in I){let k=I[D];for(let V in k)f(k[V].object),delete k[V];delete I[D]}}delete i[C.id]}function S(C){for(let P in i){let B=i[P];for(let I in B){let D=B[I];if(D[C.id]===void 0)continue;let k=D[C.id];for(let V in k)f(k[V].object),delete k[V];delete D[C.id]}}}function M(C){for(let P in i){let B=i[P],I=C.isInstancedMesh===!0?C.id:0,D=B[I];if(D!==void 0){for(let k in D){let V=D[k];for(let X in V)f(V[X].object),delete V[X];delete D[k]}delete B[I],Object.keys(B).length===0&&delete i[P]}}}function E(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:S,initAttributes:_,enableAttribute:u,disableUnusedAttributes:x}}function qy(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,f){f!==0&&(n.drawArraysInstanced(i,l,c,f),e.update(c,i,f))}function a(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let p=0;for(let d=0;d<f;d++)p+=c[d];e.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Xy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==An&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let M=S===gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Tn&&S!==Pi&&!M&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(ne("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let m=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&p===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),u=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:u,maxAttributes:h,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:v,maxSamples:b,samples:w}}function $y(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Ei,a=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){let d=m.length!==0||p||i!==0||s;return s=p,i=m.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,p){e=f(m,p,0)},this.setState=function(m,p,d){let g=m.clippingPlanes,_=m.clipIntersection,u=m.clipShadows,h=n.get(m);if(!s||g===null||g.length===0||r&&!u)r?f(null):c();else{let x=r?0:i,y=x*4,v=h.clippingState||null;l.value=v,v=f(g,p,y,d);for(let b=0;b!==y;++b)v[b]=e[b];h.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(m,p,d,g){let _=m!==null?m.length:0,u=null;if(_!==0){if(u=l.value,g!==!0||u===null){let h=d+_*4,x=p.matrixWorldInverse;a.getNormalMatrix(x),(u===null||u.length<h)&&(u=new Float32Array(h));for(let y=0,v=d;y!==_;++y,v+=4)o.copy(m[y]).applyMatrix4(x,a),o.normal.toArray(u,v),u[v+3]=o.constant}l.value=u,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,u}}var Po=4,Yy=6,Zy=20,Jy=256,hl=new zs,Rp=new Ht,Hu=null,Vu=0,Gu=0,Wu=!1,Ky=new W,Sr=new W,Lo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Ky}=r;Hu=this._renderer.getRenderTarget(),Vu=this._renderer.getActiveCubeFace(),Gu=this._renderer.getActiveMipmapLevel(),Wu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ip(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Hu,Vu,Gu),this._renderer.xr.enabled=Wu,t.scissorTest=!1,Co(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Vs||t.mapping===br?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Hu=this._renderer.getRenderTarget(),Vu=this._renderer.getActiveCubeFace(),Gu=this._renderer.getActiveMipmapLevel(),Wu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:on,minFilter:on,generateMipmaps:!1,type:gn,format:An,colorSpace:ma,depthBuffer:!1},s=Cp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cp(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=jy(r)),this._blurMaterial=t_(r,t,e),this._ggxMaterial=Qy(r,t,e)}return s}_compileMaterial(t){let e=new Ee(new fe,t);this._renderer.compile(e,hl)}_sceneToCubeUV(t,e,i,s,r){let l=new En(90,1,e,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],m=this._renderer,p=m.autoClear,d=m.toneMapping;m.getClearColor(Rp),m.toneMapping=Ri,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(s),m.clearDepth(),m.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ee(new Ke,new ui({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,u=_.material,h=!1,x=t.background;x?x.isColor&&(u.color.copy(x),t.background=null,h=!0):(u.color.copy(Rp),h=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[y]));let b=this._cubeSize;Co(s,v*b,y>2?b:0,b,b),m.setRenderTarget(s),h&&m.render(_,l),m.render(t,l)}m.toneMapping=d,m.autoClear=p,t.background=x}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Vs||t.mapping===br;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ip()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Co(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,hl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,c=i/(this._lodMeshes.length-1),f=e/(this._lodMeshes.length-1),m=Math.sqrt(c*c-f*f),p=c*1.25,d=m*p,{_lodMax:g}=this,_=this._sizeLods[i],u=3*_*(i>g-Po?i-g+Po:0),h=4*(this._cubeSize-_);l.envMap.value=t.texture,l.roughness.value=d,l.mipInt.value=g-e,Co(r,u,h,3*_,2*_),s.setRenderTarget(r),s.render(a,hl),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-i,Co(t,u,h,3*_,2*_),s.setRenderTarget(t),s.render(a,hl)}_blur(t,e,i,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,i,o),this._blurPass(r,t,i,i,o)}_blurPass(t,e,i,s,r){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;let c=a.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let f=this._sizeLods[s],m=3*f*(s>this._lodMax-Po?s-this._lodMax+Po:0),p=4*(this._cubeSize-f);Co(e,m,p,3*f,2*f),o.setRenderTarget(e),o.render(l,hl)}};function jy(n){let t=[],e=[],i=n,s=n-Po+1+Yy;for(let r=0;r<s;r++){let o=Math.pow(2,i);t.push(o);let a=1/(o-2),l=-a,c=1+a,f=[l,l,c,l,c,c,l,l,c,c,l,c],m=6,p=6,d=3,g=new Float32Array(d*p*m),_=new Float32Array(d*p*m);for(let h=0;h<m;h++){let x=h%3*2/3-1,y=h>2?0:-1,v=[x,y,0,x+2/3,y,0,x+2/3,y+1,0,x,y,0,x+2/3,y+1,0,x,y+1,0];g.set(v,d*p*h);for(let b=0;b<p;b++){let w=f[b*2]*2-1,S=f[b*2+1]*2-1;h===0?Sr.set(1,S,w):h===1?Sr.set(-w,1,-S):h===2?Sr.set(-w,S,1):h===3?Sr.set(-1,S,-w):h===4?Sr.set(-w,-1,S):Sr.set(w,S,-1),Sr.toArray(_,(h*p+b)*d)}}let u=new fe;u.setAttribute("position",new pn(g,d)),u.setAttribute("outputDirection",new pn(_,d)),e.push(new Ee(u,null)),i>Po&&i--}return{lodMeshes:e,sizeLods:t}}function Cp(n,t,e){let i=new Je(n,t,e);return i.texture.mapping=nl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Co(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Qy(n,t,e){return new Te({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Jy,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:K0(),fragmentShader:`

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
		`,blending:je,depthTest:!1,depthWrite:!1})}function t_(n,t,e){return new Te({name:"SphericalGaussianBlur",defines:{SAMPLES:Zy,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:K0(),fragmentShader:`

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
		`,blending:je,depthTest:!1,depthWrite:!1})}function Pp(){return new Te({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:K0(),fragmentShader:`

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
		`,blending:je,depthTest:!1,depthWrite:!1})}function Ip(){return new Te({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:K0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:je,depthTest:!1,depthWrite:!1})}function K0(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Z0=class extends Je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Sa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ke(5,5,5),r=new Te({name:"CubemapFromEquirect",uniforms:Mr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:je});r.uniforms.tEquirect.value=e;let o=new Ee(s,r),a=e.minFilter;return e.minFilter===Hi&&(e.minFilter=on),new e0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}};function e_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(p,d=!1){return p==null?null:d?o(p):r(p)}function r(p){if(p&&p.isTexture){let d=p.mapping;if(d===o0||d===a0)if(t.has(p)){let g=t.get(p).texture;return a(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let _=new Z0(g.height);return _.fromEquirectangularTexture(n,p),t.set(p,_),p.addEventListener("dispose",c),a(_.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture){let d=p.mapping,g=d===o0||d===a0,_=d===Vs||d===br;if(g||_){let u=e.get(p),h=u!==void 0?u.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==h)return i===null&&(i=new Lo(n)),u=g?i.fromEquirectangular(p,u):i.fromCubemap(p,u),u.texture.pmremVersion=p.pmremVersion,e.set(p,u),u.texture;if(u!==void 0)return u.texture;{let x=p.image;return g&&x&&x.height>0||_&&x&&l(x)?(i===null&&(i=new Lo(n)),u=g?i.fromEquirectangular(p):i.fromCubemap(p),u.texture.pmremVersion=p.pmremVersion,e.set(p,u),p.addEventListener("dispose",f),u.texture):null}}}return p}function a(p,d){return d===o0?p.mapping=Vs:d===a0&&(p.mapping=br),p}function l(p){let d=0,g=6;for(let _=0;_<g;_++)p[_]!==void 0&&d++;return d===g}function c(p){let d=p.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(p){let d=p.target;d.removeEventListener("dispose",f);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function m(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:m}}function n_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&pr("WebGLRenderer: "+i+" extension not supported."),s}}}function i_(n,t,e,i){let s={},r=new WeakMap;function o(m){let p=m.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id];let d=r.get(p);d&&(t.remove(d),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(m,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(m){let p=m.attributes;for(let d in p)t.update(p[d],n.ARRAY_BUFFER)}function c(m){let p=[],d=m.index,g=m.attributes.position,_=0;if(g===void 0)return;if(d!==null){let x=d.array;_=d.version;for(let y=0,v=x.length;y<v;y+=3){let b=x[y+0],w=x[y+1],S=x[y+2];p.push(b,w,w,S,S,b)}}else{let x=g.array;_=g.version;for(let y=0,v=x.length/3-1;y<v;y+=3){let b=y+0,w=y+1,S=y+2;p.push(b,w,w,S,S,b)}}let u=new(g.count>=65535?ba:_a)(p,1);u.version=_;let h=r.get(m);h&&t.remove(h),r.set(m,u)}function f(m){let p=r.get(m);if(p){let d=m.index;d!==null&&p.version<d.version&&c(m)}else c(m);return r.get(m)}return{get:a,update:l,getWireframeAttribute:f}}function s_(n,t,e){let i;function s(m){i=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function l(m,p){n.drawElements(i,p,r,m*o),e.update(p,i,1)}function c(m,p,d){d!==0&&(n.drawElementsInstanced(i,p,r,m*o,d),e.update(p,i,d))}function f(m,p,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,m,0,d);let _=0;for(let u=0;u<d;u++)_+=p[u];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function r_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:re("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function o_(n,t,e){let i=new WeakMap,s=new Ce;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=f!==void 0?f.length:0,p=i.get(a);if(p===void 0||p.count!==m){let E=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",E)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let v=a.attributes.position.count*y,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*b*4*m),S=new va(w,v,b,m);S.type=Pi,S.needsUpdate=!0;let M=y*4;for(let A=0;A<m;A++){let C=u[A],P=h[A],B=x[A],I=v*b*4*A;for(let D=0;D<C.count;D++){let k=D*M;d===!0&&(s.fromBufferAttribute(C,D),w[I+k+0]=s.x,w[I+k+1]=s.y,w[I+k+2]=s.z,w[I+k+3]=0),g===!0&&(s.fromBufferAttribute(P,D),w[I+k+4]=s.x,w[I+k+5]=s.y,w[I+k+6]=s.z,w[I+k+7]=0),_===!0&&(s.fromBufferAttribute(B,D),w[I+k+8]=s.x,w[I+k+9]=s.y,w[I+k+10]=s.z,w[I+k+11]=B.itemSize===4?s.w:1)}}p={count:m,texture:S,size:new gt(v,b)},i.set(a,p),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function a_(n,t,e,i,s){let r=new WeakMap;function o(c){let f=s.render.frame,m=c.geometry,p=t.get(c,m);if(r.get(p)!==f&&(t.update(p),r.set(p,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return p}function a(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:a}}var l_={[Ja]:"LINEAR_TONE_MAPPING",[Ka]:"REINHARD_TONE_MAPPING",[ja]:"CINEON_TONE_MAPPING",[Qa]:"ACES_FILMIC_TONE_MAPPING",[el]:"AGX_TONE_MAPPING",[_r]:"NEUTRAL_TONE_MAPPING",[tl]:"CUSTOM_TONE_MAPPING"};function c_(n,t,e,i,s,r){let o=new Je(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new fe;c.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let f=new go({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new Ee(c,f),p=new zs(-1,1,1,-1,0,1),d=null,g=null,_=!1,u,h=null,x=[],y=!1;this.setSize=function(v,b){o.setSize(v,b),a!==null&&a.setSize(v,b),l!==null&&l.setSize(v,b);for(let w=0;w<x.length;w++){let S=x[w];S.setSize&&S.setSize(v,b)}},this.setEffects=function(v){x=v,y=x.length>0&&x[0].isRenderPass===!0;let b=o.width,w=o.height;x.length>0&&a===null&&(a=new Je(b,w,{type:gn,depthBuffer:!1,stencilBuffer:!1}),l=new Je(b,w,{type:gn,depthBuffer:!1,stencilBuffer:!1}));for(let S=0;S<x.length;S++){let M=x[S];M.setSize&&M.setSize(b,w)}},this.begin=function(v,b){if(_||v.toneMapping===Ri&&x.length===0)return!1;if(h=b,b!==null){let w=b.width,S=b.height;(o.width!==w||o.height!==S)&&this.setSize(w,S)}return y===!1&&v.setRenderTarget(o),u=v.toneMapping,v.toneMapping=Ri,!0},this.hasRenderPass=function(){return y},this.end=function(v,b){v.toneMapping=u,_=!0;let w=o,S=a;for(let M=0;M<x.length;M++){let E=x[M];E.enabled!==!1&&(E.render(v,S,w,b),E.needsSwap!==!1&&(w=S,S=S===a?l:a))}if(d!==v.outputColorSpace||g!==v.toneMapping){d=v.outputColorSpace,g=v.toneMapping,f.defines={},ve.getTransfer(d)===Ae&&(f.defines.SRGB_TRANSFER="");let M=l_[g];M&&(f.defines[M]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=w.texture,v.setRenderTarget(h),v.render(m,p),h=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),f.dispose()}}var Kp=new Fn,$u=new ki(1,1),jp=new va,Qp=new Ic,tm=new Sa,Lp=[],Dp=[],Np=new Float32Array(16),Up=new Float32Array(9),Fp=new Float32Array(4);function Do(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Lp[s];if(r===void 0&&(r=new Float32Array(s),Lp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function cn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function hn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function j0(n,t){let e=Dp[t];e===void 0&&(e=new Int32Array(t),Dp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function h_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function u_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2fv(this.addr,t),hn(e,t)}}function d_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;n.uniform3fv(this.addr,t),hn(e,t)}}function f_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4fv(this.addr,t),hn(e,t)}}function p_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,i))return;Fp.set(i),n.uniformMatrix2fv(this.addr,!1,Fp),hn(e,i)}}function m_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,i))return;Up.set(i),n.uniformMatrix3fv(this.addr,!1,Up),hn(e,i)}}function g_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,i))return;Np.set(i),n.uniformMatrix4fv(this.addr,!1,Np),hn(e,i)}}function x_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function v_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2iv(this.addr,t),hn(e,t)}}function y_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;n.uniform3iv(this.addr,t),hn(e,t)}}function __(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4iv(this.addr,t),hn(e,t)}}function b_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function M_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2uiv(this.addr,t),hn(e,t)}}function S_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;n.uniform3uiv(this.addr,t),hn(e,t)}}function w_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4uiv(this.addr,t),hn(e,t)}}function E_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?($u.compareFunction=e.isReversedDepthBuffer()?X0:q0,r=$u):r=Kp,e.setTexture2D(t||r,s)}function T_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Qp,s)}function A_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||tm,s)}function R_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||jp,s)}function C_(n){switch(n){case 5126:return h_;case 35664:return u_;case 35665:return d_;case 35666:return f_;case 35674:return p_;case 35675:return m_;case 35676:return g_;case 5124:case 35670:return x_;case 35667:case 35671:return v_;case 35668:case 35672:return y_;case 35669:case 35673:return __;case 5125:return b_;case 36294:return M_;case 36295:return S_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return E_;case 35679:case 36299:case 36307:return T_;case 35680:case 36300:case 36308:case 36293:return A_;case 36289:case 36303:case 36311:case 36292:return R_}}function P_(n,t){n.uniform1fv(this.addr,t)}function I_(n,t){let e=Do(t,this.size,2);n.uniform2fv(this.addr,e)}function L_(n,t){let e=Do(t,this.size,3);n.uniform3fv(this.addr,e)}function D_(n,t){let e=Do(t,this.size,4);n.uniform4fv(this.addr,e)}function N_(n,t){let e=Do(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function U_(n,t){let e=Do(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function F_(n,t){let e=Do(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function O_(n,t){n.uniform1iv(this.addr,t)}function B_(n,t){n.uniform2iv(this.addr,t)}function k_(n,t){n.uniform3iv(this.addr,t)}function z_(n,t){n.uniform4iv(this.addr,t)}function H_(n,t){n.uniform1uiv(this.addr,t)}function V_(n,t){n.uniform2uiv(this.addr,t)}function G_(n,t){n.uniform3uiv(this.addr,t)}function W_(n,t){n.uniform4uiv(this.addr,t)}function q_(n,t,e){let i=this.cache,s=t.length,r=j0(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=$u:o=Kp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function X_(n,t,e){let i=this.cache,s=t.length,r=j0(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Qp,r[o])}function $_(n,t,e){let i=this.cache,s=t.length,r=j0(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||tm,r[o])}function Y_(n,t,e){let i=this.cache,s=t.length,r=j0(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||jp,r[o])}function Z_(n){switch(n){case 5126:return P_;case 35664:return I_;case 35665:return L_;case 35666:return D_;case 35674:return N_;case 35675:return U_;case 35676:return F_;case 5124:case 35670:return O_;case 35667:case 35671:return B_;case 35668:case 35672:return k_;case 35669:case 35673:return z_;case 5125:return H_;case 36294:return V_;case 36295:return G_;case 36296:return W_;case 35678:case 36198:case 36298:case 36306:case 35682:return q_;case 35679:case 36299:case 36307:return X_;case 35680:case 36300:case 36308:case 36293:return $_;case 36289:case 36303:case 36311:case 36292:return Y_}}var Yu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=C_(e.type)}},Zu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Z_(e.type)}},Ju=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},qu=/(\w+)(\])?(\[|\.)?/g;function Op(n,t){n.seq.push(t),n.map[t.id]=t}function J_(n,t,e){let i=n.name,s=i.length;for(qu.lastIndex=0;;){let r=qu.exec(i),o=qu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Op(e,c===void 0?new Yu(a,n,t):new Zu(a,n,t));break}else{let m=e.map[a];m===void 0&&(m=new Ju(a),Op(e,m)),e=m}}}var Io=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);J_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Bp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var K_=37297,j_=0;function Q_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var kp=new le;function t2(n){ve._getMatrix(kp,ve.workingColorSpace,n);let t=`mat3( ${kp.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(n)){case ga:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function zp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Q_(n.getShaderSource(t),a)}else return r}function e2(n,t){let e=t2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var n2={[Ja]:"Linear",[Ka]:"Reinhard",[ja]:"Cineon",[Qa]:"ACESFilmic",[el]:"AgX",[_r]:"Neutral",[tl]:"Custom"};function i2(n,t){let e=n2[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Y0=new W;function s2(){ve.getLuminanceCoefficients(Y0);let n=Y0.x.toFixed(4),t=Y0.y.toFixed(4),e=Y0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function r2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dl).join(`
`)}function o2(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function a2(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function dl(n){return n!==""}function Hp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var l2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ku(n){return n.replace(l2,h2)}var c2=new Map;function h2(n,t){let e=pe[t];if(e===void 0){let i=c2.get(t);if(i!==void 0)e=pe[i],ne('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Ku(e)}var u2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gp(n){return n.replace(u2,d2)}function d2(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var f2={[gs]:"SHADOWMAP_TYPE_PCF",[So]:"SHADOWMAP_TYPE_VSM"};function p2(n){return f2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var m2={[Vs]:"ENVMAP_TYPE_CUBE",[br]:"ENVMAP_TYPE_CUBE",[nl]:"ENVMAP_TYPE_CUBE_UV"};function g2(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":m2[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var x2={[br]:"ENVMAP_MODE_REFRACTION"};function v2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":x2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var y2={[r0]:"ENVMAP_BLENDING_MULTIPLY",[sp]:"ENVMAP_BLENDING_MIX",[rp]:"ENVMAP_BLENDING_ADD"};function _2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":y2[n.combine]||"ENVMAP_BLENDING_NONE"}function b2(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function M2(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=p2(e),c=g2(e),f=v2(e),m=_2(e),p=b2(e),d=r2(e),g=o2(r),_=s.createProgram(),u,h,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(dl).join(`
`),u.length>0&&(u+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(dl).join(`
`),h.length>0&&(h+=`
`)):(u=[Wp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dl).join(`
`),h=[Wp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+m:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?pe.tonemapping_pars_fragment:"",e.toneMapping!==Ri?i2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,e2("linearToOutputTexel",e.outputColorSpace),s2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(dl).join(`
`)),o=Ku(o),o=Hp(o,e),o=Vp(o,e),a=Ku(a),a=Hp(a,e),a=Vp(a,e),o=Gp(o),a=Gp(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,u=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,h=["#define varying in",e.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let y=x+u+o,v=x+h+a,b=Bp(s,s.VERTEX_SHADER,y),w=Bp(s,s.FRAGMENT_SHADER,v);s.attachShader(_,b),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function S(C){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(_)||"",B=s.getShaderInfoLog(b)||"",I=s.getShaderInfoLog(w)||"",D=P.trim(),k=B.trim(),V=I.trim(),X=!0,U=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,b,w);else{let O=zp(s,b,"vertex"),H=zp(s,w,"fragment");re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+O+`
`+H)}else D!==""?ne("WebGLProgram: Program Info Log:",D):(k===""||V==="")&&(U=!1);U&&(C.diagnostics={runnable:X,programLog:D,vertexShader:{log:k,prefix:u},fragmentShader:{log:V,prefix:h}})}s.deleteShader(b),s.deleteShader(w),M=new Io(s,_),E=a2(s,_)}let M;this.getUniforms=function(){return M===void 0&&S(this),M};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(_,K_)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=j_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=w,this}var S2=0,ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Qu(t),e.set(t,i)),i}},Qu=class{constructor(t){this.id=S2++,this.code=t,this.usedTimes=0}};function w2(n){return n===Ws||n===ll||n===cl}function E2(n,t,e,i,s,r){let o=new ya,a=new ju,l=new Set,c=[],f=new Map,m=i.logarithmicDepthBuffer,p=i.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return l.add(M),M===0?"uv":`uv${M}`}function _(M,E,A,C,P,B){let I=C.fog,D=P.geometry,k=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?C.environment:null,V=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,X=t.get(M.envMap||k,V),U=X&&X.mapping===nl?X.image.height:null,O=d[M.type];M.precision!==null&&(p=i.getMaxPrecision(M.precision),p!==M.precision&&ne("WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let H=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,q=H!==void 0?H.length:0,lt=0;D.morphAttributes.position!==void 0&&(lt=1),D.morphAttributes.normal!==void 0&&(lt=2),D.morphAttributes.color!==void 0&&(lt=3);let yt,St,wt,j;if(O){let Pe=Wi[O];yt=Pe.vertexShader,St=Pe.fragmentShader}else{yt=M.vertexShader,St=M.fragmentShader;let Pe=a.getVertexShaderStage(M),Ot=a.getFragmentShaderStage(M);a.update(M,Pe,Ot),wt=Pe.id,j=Ot.id}let F=n.getRenderTarget(),it=n.state.buffers.depth.getReversed(),dt=P.isInstancedMesh===!0,Mt=P.isBatchedMesh===!0,xt=!!M.map,Wt=!!M.matcap,K=!!X,ht=!!M.aoMap,pt=!!M.lightMap,z=!!M.bumpMap&&M.wireframe===!1,Q=!!M.normalMap,ot=!!M.displacementMap,ct=!!M.emissiveMap,bt=!!M.metalnessMap,Lt=!!M.roughnessMap,G=M.anisotropy>0,te=M.clearcoat>0,Vt=M.dispersion>0,N=M.retroreflectivity>0,R=M.iridescence>0,Z=M.sheen>0,J=M.transmission>0,st=G&&!!M.anisotropyMap,vt=te&&!!M.clearcoatMap,_t=te&&!!M.clearcoatNormalMap,at=te&&!!M.clearcoatRoughnessMap,ut=R&&!!M.iridescenceMap,At=R&&!!M.iridescenceThicknessMap,zt=Z&&!!M.sheenColorMap,Tt=Z&&!!M.sheenRoughnessMap,Et=!!M.specularMap,Ft=!!M.specularColorMap,Kt=!!M.specularIntensityMap,ee=J&&!!M.transmissionMap,Y=J&&!!M.thicknessMap,Rt=!!M.gradientMap,ft=!!M.alphaMap,Ct=M.alphaTest>0,It=!!M.alphaHash,mt=!!M.extensions,$t=Ri;M.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&($t=n.toneMapping);let Yt={shaderID:O,shaderType:M.type,shaderName:M.name,vertexShader:yt,fragmentShader:St,defines:M.defines,customVertexShaderID:wt,customFragmentShaderID:j,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Mt,batchingColor:Mt&&P._colorsTexture!==null,instancing:dt,instancingColor:dt&&P.instanceColor!==null,instancingMorph:dt&&P.morphTexture!==null,outputColorSpace:F===null?n.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:xt,matcap:Wt,envMap:K,envMapMode:K&&X.mapping,envMapCubeUVHeight:U,aoMap:ht,lightMap:pt,bumpMap:z,normalMap:Q,displacementMap:ot,emissiveMap:ct,normalMapObjectSpace:Q&&M.normalMapType===lp,normalMapTangentSpace:Q&&M.normalMapType===Ao,packedNormalMap:Q&&M.normalMapType===Ao&&w2(M.normalMap.format),metalnessMap:bt,roughnessMap:Lt,anisotropy:G,anisotropyMap:st,clearcoat:te,clearcoatMap:vt,clearcoatNormalMap:_t,clearcoatRoughnessMap:at,dispersion:Vt,retroreflection:N,iridescence:R,iridescenceMap:ut,iridescenceThicknessMap:At,sheen:Z,sheenColorMap:zt,sheenRoughnessMap:Tt,specularMap:Et,specularColorMap:Ft,specularIntensityMap:Kt,transmission:J,transmissionMap:ee,thicknessMap:Y,gradientMap:Rt,opaque:M.transparent===!1&&M.blending===wo&&M.alphaToCoverage===!1,alphaMap:ft,alphaTest:Ct,alphaHash:It,combine:M.combine,mapUv:xt&&g(M.map.channel),aoMapUv:ht&&g(M.aoMap.channel),lightMapUv:pt&&g(M.lightMap.channel),bumpMapUv:z&&g(M.bumpMap.channel),normalMapUv:Q&&g(M.normalMap.channel),displacementMapUv:ot&&g(M.displacementMap.channel),emissiveMapUv:ct&&g(M.emissiveMap.channel),metalnessMapUv:bt&&g(M.metalnessMap.channel),roughnessMapUv:Lt&&g(M.roughnessMap.channel),anisotropyMapUv:st&&g(M.anisotropyMap.channel),clearcoatMapUv:vt&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:_t&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:At&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&g(M.sheenRoughnessMap.channel),specularMapUv:Et&&g(M.specularMap.channel),specularColorMapUv:Ft&&g(M.specularColorMap.channel),specularIntensityMapUv:Kt&&g(M.specularIntensityMap.channel),transmissionMapUv:ee&&g(M.transmissionMap.channel),thicknessMapUv:Y&&g(M.thicknessMap.channel),alphaMapUv:ft&&g(M.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Q||G),vertexNormals:!!D.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(xt||ft),fog:!!I,useFog:M.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||D.attributes.normal===void 0&&Q===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:it,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:lt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:B.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:$t,decodeVideoTexture:xt&&M.map.isVideoTexture===!0&&ve.getTransfer(M.map.colorSpace)===Ae,decodeVideoTextureEmissive:ct&&M.emissiveMap.isVideoTexture===!0&&ve.getTransfer(M.emissiveMap.colorSpace)===Ae,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===nn,flipSided:M.side===ln,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:mt&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&M.extensions.multiDraw===!0||Mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function u(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let A in M.defines)E.push(A),E.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(h(E,M),x(E,M),E.push(n.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function h(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numSunLights),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numSunLightShadows),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function x(M,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function y(M){let E=d[M.type],A;if(E){let C=Wi[E];A=fi.clone(C.uniforms)}else A=M.uniforms;return A}function v(M,E){let A=f.get(E);return A!==void 0?++A.usedTimes:(A=new M2(n,E,M,s),c.push(A),f.set(E,A)),A}function b(M){if(--M.usedTimes===0){let E=c.indexOf(M);c[E]=c[c.length-1],c.pop(),f.delete(M.cacheKey),M.destroy()}}function w(M){a.remove(M)}function S(){a.dispose()}return{getParameters:_,getProgramCacheKey:u,getUniforms:y,acquireProgram:v,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:S}}function T2(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function A2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function qp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Xp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(p){let d=0;return p.isInstancedMesh&&(d+=2),p.isSkinnedMesh&&(d+=1),d}function a(p,d,g,_,u,h){let x=n[t];return x===void 0?(x={id:p.id,object:p,geometry:d,material:g,materialVariant:o(p),groupOrder:_,renderOrder:p.renderOrder,z:u,group:h},n[t]=x):(x.id=p.id,x.object=p,x.geometry=d,x.material=g,x.materialVariant=o(p),x.groupOrder=_,x.renderOrder=p.renderOrder,x.z=u,x.group=h),t++,x}function l(p,d,g,_,u,h,x){x.reversedDepth===!0&&(u=-u);let y=a(p,d,g,_,u,h);g.transmission>0?i.push(y):g.transparent===!0?s.push(y):e.push(y)}function c(p,d,g,_,u,h){let x=a(p,d,g,_,u,h);g.transmission>0?i.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function f(p,d){e.length>1&&e.sort(p||A2),i.length>1&&i.sort(d||qp),s.length>1&&s.sort(d||qp)}function m(){for(let p=t,d=n.length;p<d;p++){let g=n[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:m,sort:f}}function R2(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Xp,n.set(i,[o])):s>=r.length?(o=new Xp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function C2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new Ht};break;case"SpotLight":e={position:new W,direction:new W,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new W,halfWidth:new W,halfHeight:new W};break}return n[t.id]=e,e}}}function P2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var I2=0;function L2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function D2(n){let t=new C2,e=P2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new W);let s=new W,r=new Bt,o=new Bt;function a(c){let f=0,m=0,p=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let d=0,g=0,_=0,u=0,h=0,x=0,y=0,v=0,b=0,w=0,S=0,M=0,E=0,A=0;c.sort(L2);for(let P=0,B=c.length;P<B;P++){let I=c[P],D=I.color,k=I.intensity,V=I.distance,X=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ws?X=I.shadow.map.texture:X=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)f+=D.r*k,m+=D.g*k,p+=D.b*k;else if(I.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(I.sh.coefficients[U],k);A++}else if(I.isSunLight){let U=t.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let O=I.shadow,H=e.get(I);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),i.sunShadow[g]=H,i.sunShadowMap[g]=X;let q=O.getViewportCount();for(let lt=0;lt<q;lt++)i.sunShadowMatrix[_+lt]=O.getMatrix(lt),i.sunShadowCascade[_+lt]=O._cascadeData[lt];_+=q,g++}i.sun[d]=U,d++}else if(I.isDirectionalLight){let U=t.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let O=I.shadow,H=e.get(I);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize=O.mapSize,i.directionalShadow[u]=H,i.directionalShadowMap[u]=X,i.directionalShadowMatrix[u]=I.shadow.matrix,b++}i.directional[u]=U,u++}else if(I.isSpotLight){let U=t.get(I);U.position.setFromMatrixPosition(I.matrixWorld),U.color.copy(D).multiplyScalar(k),U.distance=V,U.coneCos=Math.cos(I.angle),U.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),U.decay=I.decay,i.spot[x]=U;let O=I.shadow;if(I.map&&(i.spotLightMap[M]=I.map,M++,O.updateMatrices(I),I.castShadow&&E++),i.spotLightMatrix[x]=O.matrix,I.castShadow){let H=e.get(I);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize=O.mapSize,i.spotShadow[x]=H,i.spotShadowMap[x]=X,S++}x++}else if(I.isRectAreaLight){let U=t.get(I);U.color.copy(D).multiplyScalar(k),U.halfWidth.set(I.width*.5,0,0),U.halfHeight.set(0,I.height*.5,0),i.rectArea[y]=U,y++}else if(I.isPointLight){let U=t.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),U.distance=I.distance,U.decay=I.decay,I.castShadow){let O=I.shadow,H=e.get(I);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize=O.mapSize,H.shadowCameraNear=O.camera.near,H.shadowCameraFar=O.camera.far,i.pointShadow[h]=H,i.pointShadowMap[h]=X,i.pointShadowMatrix[h]=I.shadow.matrix,w++}i.point[h]=U,h++}else if(I.isHemisphereLight){let U=t.get(I);U.skyColor.copy(I.color).multiplyScalar(k),U.groundColor.copy(I.groundColor).multiplyScalar(k),i.hemi[v]=U,v++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Dt.LTC_FLOAT_1,i.rectAreaLTC2=Dt.LTC_FLOAT_2):(i.rectAreaLTC1=Dt.LTC_HALF_1,i.rectAreaLTC2=Dt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=m,i.ambient[2]=p;let C=i.hash;(C.sunLength!==d||C.directionalLength!==u||C.pointLength!==h||C.spotLength!==x||C.rectAreaLength!==y||C.hemiLength!==v||C.numSunShadows!==g||C.numDirectionalShadows!==b||C.numPointShadows!==w||C.numSpotShadows!==S||C.numSpotMaps!==M||C.numLightProbes!==A)&&(i.sun.length=d,i.directional.length=u,i.spot.length=x,i.rectArea.length=y,i.point.length=h,i.hemi.length=v,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=S,i.spotShadowMap.length=S,i.spotLightMatrix.length=S+M-E,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,C.sunLength=d,C.directionalLength=u,C.pointLength=h,C.spotLength=x,C.rectAreaLength=y,C.hemiLength=v,C.numSunShadows=g,C.numDirectionalShadows=b,C.numPointShadows=w,C.numSpotShadows=S,C.numSpotMaps=M,C.numLightProbes=A,i.version=I2++)}function l(c,f){let m=0,p=0,d=0,g=0,_=0,u=0,h=f.matrixWorldInverse;for(let x=0,y=c.length;x<y;x++){let v=c[x];if(v.isSunLight){let b=i.sun[m];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(h),m++}else if(v.isDirectionalLight){let b=i.directional[p];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(h),p++}else if(v.isSpotLight){let b=i.spot[g];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(h),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(h),g++}else if(v.isRectAreaLight){let b=i.rectArea[_];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(h),o.identity(),r.copy(v.matrixWorld),r.premultiply(h),o.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(h),d++}else if(v.isHemisphereLight){let b=i.hemi[u];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(h),u++}}}return{setup:a,setupView:l,state:i}}function $p(n){let t=new D2(n),e=[],i=[],s=[];function r(p){m.camera=p,e.length=0,i.length=0,s.length=0}function o(p){e.push(p)}function a(p){i.push(p)}function l(p){s.push(p)}function c(){t.setup(e)}function f(p){t.setupView(e,p)}let m={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:m,setupLights:c,setupLightsView:f,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function N2(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new $p(n),t.set(s,[a])):r>=o.length?(a=new $p(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var U2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F2=`uniform sampler2D shadow_pass;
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
}`,O2=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],B2=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Yp=new Bt,ul=new W,Xu=new W;function k2(n,t,e){let i=new co,s=new gt,r=new gt,o=new Ce,a=new _o,l=new Gc,c={},f=e.maxTextureSize,m={[Hs]:ln,[ln]:Hs,[nn]:nn},p=new Te({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:U2,fragmentShader:F2}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let g=new fe;g.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ee(g,p),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gs;let h=this.type;this.render=function(w,S,M){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||w.length===0)return;this.type===i0&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gs);let E=n.getRenderTarget(),A=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),P=n.state;P.setBlending(je),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let B=h!==this.type;B&&S.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(D=>D.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,D=w.length;I<D;I++){let k=w[I],V=k.shadow;if(V===void 0){ne("WebGLShadowMap:",k,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let X=V.getFrameExtents();s.multiply(X),r.copy(V.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/X.x),s.x=r.x*X.x,V.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/X.y),s.y=r.y*X.y,V.mapSize.y=r.y));let U=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=U,V.map===null||B===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===So){if(k.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Je(s.x,s.y,{format:Ws,type:gn,minFilter:on,magFilter:on,generateMipmaps:!1}),V.map.texture.name=k.name+".shadowMap",V.map.depthTexture=new ki(s.x,s.y,Pi),V.map.depthTexture.name=k.name+".shadowMapDepth",V.map.depthTexture.format=Fi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ze,V.map.depthTexture.magFilter=Ze}else k.isPointLight?(V.map=new Z0(s.x),V.map.depthTexture=new Fc(s.x,Ci)):(V.map=new Je(s.x,s.y),V.map.depthTexture=new ki(s.x,s.y,Ci)),V.map.depthTexture.name=k.name+".shadowMap",V.map.depthTexture.format=Fi,this.type===gs?(V.map.depthTexture.compareFunction=U?X0:q0,V.map.depthTexture.minFilter=on,V.map.depthTexture.magFilter=on):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ze,V.map.depthTexture.magFilter=Ze);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let O=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();k.isPointLight!==!0&&V.updateMatrices(k,M);for(let H=0;H<O;H++){let q=V.getCamera(H);if(k.isPointLight){let lt=V.camera,yt=V.matrix,St=k.distance||lt.far;St!==lt.far&&(lt.far=St,lt.updateProjectionMatrix()),ul.setFromMatrixPosition(k.matrixWorld),lt.position.copy(ul),Xu.copy(lt.position),Xu.add(O2[H]),lt.up.copy(B2[H]),lt.lookAt(Xu),lt.updateMatrixWorld(),yt.makeTranslation(-ul.x,-ul.y,-ul.z),Yp.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Yp,lt.coordinateSystem,lt.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,H),n.clear();else{H===0&&(n.setRenderTarget(V.map),n.clear());let lt=V.getViewport(H);o.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),P.viewport(o)}i=V.getFrustum(H),v(S,M,q,k,this.type)}V.isPointLightShadow!==!0&&this.type===So&&x(V,M),V.needsUpdate=!1}h=this.type,u.needsUpdate=!1,n.setRenderTarget(E,A,C)};function x(w,S){let M=t.update(_);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Je(s.x,s.y,{format:Ws,type:gn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),p.uniforms.shadow_pass.value=w.map.depthTexture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(S,null,M,p,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(S,null,M,d,_,null)}function y(w,S,M,E){let A=null,C=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)A=C;else if(A=M.isPointLight===!0?l:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let P=A.uuid,B=S.uuid,I=c[P];I===void 0&&(I={},c[P]=I);let D=I[B];D===void 0&&(D=A.clone(),I[B]=D,S.addEventListener("dispose",b)),A=D}if(A.visible=S.visible,A.wireframe=S.wireframe,E===So?A.side=S.shadowSide!==null?S.shadowSide:S.side:A.side=S.shadowSide!==null?S.shadowSide:m[S.side],A.alphaMap=S.alphaMap,A.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,A.map=S.map,A.clipShadows=S.clipShadows,A.clippingPlanes=S.clippingPlanes,A.clipIntersection=S.clipIntersection,A.displacementMap=S.displacementMap,A.displacementScale=S.displacementScale,A.displacementBias=S.displacementBias,A.wireframeLinewidth=S.wireframeLinewidth,A.linewidth=S.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let P=n.properties.get(A);P.light=M}return A}function v(w,S,M,E,A){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===So)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let B=t.update(w),I=w.material;if(Array.isArray(I)){let D=B.groups;for(let k=0,V=D.length;k<V;k++){let X=D[k],U=I[X.materialIndex];if(U&&U.visible){let O=y(w,U,E,A);w.onBeforeShadow(n,w,S,M,B,O,X),n.renderBufferDirect(M,null,B,O,w,X),w.onAfterShadow(n,w,S,M,B,O,X)}}}else if(I.visible){let D=y(w,I,E,A);w.onBeforeShadow(n,w,S,M,B,D,null),n.renderBufferDirect(M,null,B,D,w,null),w.onAfterShadow(n,w,S,M,B,D,null)}}let P=w.children;for(let B=0,I=P.length;B<I;B++)v(P[B],S,M,E,A)}function b(w){w.target.removeEventListener("dispose",b);for(let M in c){let E=c[M],A=w.target.uuid;A in E&&(E[A].dispose(),delete E[A])}}}function z2(n,t){function e(){let Y=!1,Rt=new Ce,ft=null,Ct=new Ce(0,0,0,0);return{setMask:function(It){ft!==It&&!Y&&(n.colorMask(It,It,It,It),ft=It)},setLocked:function(It){Y=It},setClear:function(It,mt,$t,Yt,Pe){Pe===!0&&(It*=Yt,mt*=Yt,$t*=Yt),Rt.set(It,mt,$t,Yt),Ct.equals(Rt)===!1&&(n.clearColor(It,mt,$t,Yt),Ct.copy(Rt))},reset:function(){Y=!1,ft=null,Ct.set(-1,0,0,0)}}}function i(){let Y=!1,Rt=!1,ft=null,Ct=null,It=null;return{setReversed:function(mt){if(Rt!==mt){let $t=t.get("EXT_clip_control");mt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),Rt=mt;let Yt=It;It=null,this.setClear(Yt)}},getReversed:function(){return Rt},setTest:function(mt){mt?F(n.DEPTH_TEST):it(n.DEPTH_TEST)},setMask:function(mt){ft!==mt&&!Y&&(n.depthMask(mt),ft=mt)},setFunc:function(mt){if(Rt&&(mt=_p[mt]),Ct!==mt){switch(mt){case yc:n.depthFunc(n.NEVER);break;case _c:n.depthFunc(n.ALWAYS);break;case bc:n.depthFunc(n.LESS);break;case io:n.depthFunc(n.LEQUAL);break;case Mc:n.depthFunc(n.EQUAL);break;case Sc:n.depthFunc(n.GEQUAL);break;case wc:n.depthFunc(n.GREATER);break;case Ec:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ct=mt}},setLocked:function(mt){Y=mt},setClear:function(mt){It!==mt&&(It=mt,Rt&&(mt=1-mt),n.clearDepth(mt))},reset:function(){Y=!1,ft=null,Ct=null,It=null,Rt=!1}}}function s(){let Y=!1,Rt=null,ft=null,Ct=null,It=null,mt=null,$t=null,Yt=null,Pe=null;return{setTest:function(Ot){Y||(Ot?F(n.STENCIL_TEST):it(n.STENCIL_TEST))},setMask:function(Ot){Rt!==Ot&&!Y&&(n.stencilMask(Ot),Rt=Ot)},setFunc:function(Ot,me,ge){(ft!==Ot||Ct!==me||It!==ge)&&(n.stencilFunc(Ot,me,ge),ft=Ot,Ct=me,It=ge)},setOp:function(Ot,me,ge){(mt!==Ot||$t!==me||Yt!==ge)&&(n.stencilOp(Ot,me,ge),mt=Ot,$t=me,Yt=ge)},setLocked:function(Ot){Y=Ot},setClear:function(Ot){Pe!==Ot&&(n.clearStencil(Ot),Pe=Ot)},reset:function(){Y=!1,Rt=null,ft=null,Ct=null,It=null,mt=null,$t=null,Yt=null,Pe=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,f={},m={},p={},d=new WeakMap,g=[],_=null,u=!1,h=null,x=null,y=null,v=null,b=null,w=null,S=null,M=new Ht(0,0,0),E=0,A=!1,C=null,P=null,B=null,I=null,D=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,X=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(U)[1]),V=X>=1):U.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),V=X>=2);let O=null,H={},q=n.getParameter(n.SCISSOR_BOX),lt=n.getParameter(n.VIEWPORT),yt=new Ce().fromArray(q),St=new Ce().fromArray(lt);function wt(Y,Rt,ft,Ct){let It=new Uint8Array(4),mt=n.createTexture();n.bindTexture(Y,mt),n.texParameteri(Y,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Y,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $t=0;$t<ft;$t++)Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?n.texImage3D(Rt,0,n.RGBA,1,1,Ct,0,n.RGBA,n.UNSIGNED_BYTE,It):n.texImage2D(Rt+$t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,It);return mt}let j={};j[n.TEXTURE_2D]=wt(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=wt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=wt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=wt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),F(n.DEPTH_TEST),o.setFunc(io),z(!1),Q(yu),F(n.CULL_FACE),ht(je);function F(Y){f[Y]!==!0&&(n.enable(Y),f[Y]=!0)}function it(Y){f[Y]!==!1&&(n.disable(Y),f[Y]=!1)}function dt(Y,Rt){return p[Y]!==Rt?(n.bindFramebuffer(Y,Rt),p[Y]=Rt,Y===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=Rt),Y===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=Rt),!0):!1}function Mt(Y,Rt){let ft=g,Ct=!1;if(Y){ft=d.get(Rt),ft===void 0&&(ft=[],d.set(Rt,ft));let It=Y.textures;if(ft.length!==It.length||ft[0]!==n.COLOR_ATTACHMENT0){for(let mt=0,$t=It.length;mt<$t;mt++)ft[mt]=n.COLOR_ATTACHMENT0+mt;ft.length=It.length,Ct=!0}}else ft[0]!==n.BACK&&(ft[0]=n.BACK,Ct=!0);Ct&&n.drawBuffers(ft)}function xt(Y){return _!==Y?(n.useProgram(Y),_=Y,!0):!1}let Wt={[di]:n.FUNC_ADD,[Xf]:n.FUNC_SUBTRACT,[$f]:n.FUNC_REVERSE_SUBTRACT};Wt[s0]=n.MIN,Wt[Yf]=n.MAX;let K={[yr]:n.ZERO,[$a]:n.ONE,[Zf]:n.SRC_COLOR,[Su]:n.SRC_ALPHA,[Qf]:n.SRC_ALPHA_SATURATE,[Za]:n.DST_COLOR,[Ya]:n.DST_ALPHA,[Jf]:n.ONE_MINUS_SRC_COLOR,[wu]:n.ONE_MINUS_SRC_ALPHA,[jf]:n.ONE_MINUS_DST_COLOR,[Kf]:n.ONE_MINUS_DST_ALPHA,[tp]:n.CONSTANT_COLOR,[ep]:n.ONE_MINUS_CONSTANT_COLOR,[np]:n.CONSTANT_ALPHA,[ip]:n.ONE_MINUS_CONSTANT_ALPHA};function ht(Y,Rt,ft,Ct,It,mt,$t,Yt,Pe,Ot){if(Y===je){u===!0&&(it(n.BLEND),u=!1);return}if(u===!1&&(F(n.BLEND),u=!0),Y!==Eo){if(Y!==h||Ot!==A){if((x!==di||b!==di)&&(n.blendEquation(n.FUNC_ADD),x=di,b=di),Ot)switch(Y){case wo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _u:n.blendFunc(n.ONE,n.ONE);break;case bu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:re("WebGLState: Invalid blending: ",Y);break}else switch(Y){case wo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _u:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case bu:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mu:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",Y);break}y=null,v=null,w=null,S=null,M.set(0,0,0),E=0,h=Y,A=Ot}return}It=It||Rt,mt=mt||ft,$t=$t||Ct,(Rt!==x||It!==b)&&(n.blendEquationSeparate(Wt[Rt],Wt[It]),x=Rt,b=It),(ft!==y||Ct!==v||mt!==w||$t!==S)&&(n.blendFuncSeparate(K[ft],K[Ct],K[mt],K[$t]),y=ft,v=Ct,w=mt,S=$t),(Yt.equals(M)===!1||Pe!==E)&&(n.blendColor(Yt.r,Yt.g,Yt.b,Pe),M.copy(Yt),E=Pe),h=Y,A=!1}function pt(Y,Rt){Y.side===nn?it(n.CULL_FACE):F(n.CULL_FACE);let ft=Y.side===ln;Rt&&(ft=!ft),z(ft),Y.blending===wo&&Y.transparent===!1?ht(je):ht(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Ct=Y.stencilWrite;a.setTest(Ct),Ct&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),ct(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?F(n.SAMPLE_ALPHA_TO_COVERAGE):it(n.SAMPLE_ALPHA_TO_COVERAGE)}function z(Y){C!==Y&&(Y?n.frontFace(n.CW):n.frontFace(n.CCW),C=Y)}function Q(Y){Y!==Wf?(F(n.CULL_FACE),Y!==P&&(Y===yu?n.cullFace(n.BACK):Y===qf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):it(n.CULL_FACE),P=Y}function ot(Y){Y!==B&&(V&&n.lineWidth(Y),B=Y)}function ct(Y,Rt,ft){Y?(F(n.POLYGON_OFFSET_FILL),(I!==Rt||D!==ft)&&(I=Rt,D=ft,o.getReversed()&&(Rt=-Rt),n.polygonOffset(Rt,ft))):it(n.POLYGON_OFFSET_FILL)}function bt(Y){Y?F(n.SCISSOR_TEST):it(n.SCISSOR_TEST)}function Lt(Y){Y===void 0&&(Y=n.TEXTURE0+k-1),O!==Y&&(n.activeTexture(Y),O=Y)}function G(Y,Rt,ft){ft===void 0&&(O===null?ft=n.TEXTURE0+k-1:ft=O);let Ct=H[ft];Ct===void 0&&(Ct={type:void 0,texture:void 0},H[ft]=Ct),(Ct.type!==Y||Ct.texture!==Rt)&&(O!==ft&&(n.activeTexture(ft),O=ft),n.bindTexture(Y,Rt||j[Y]),Ct.type=Y,Ct.texture=Rt)}function te(){let Y=H[O];Y!==void 0&&Y.type!==void 0&&(n.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function Vt(){try{n.compressedTexImage2D(...arguments)}catch(Y){re("WebGLState:",Y)}}function N(){try{n.compressedTexImage3D(...arguments)}catch(Y){re("WebGLState:",Y)}}function R(){try{n.texSubImage2D(...arguments)}catch(Y){re("WebGLState:",Y)}}function Z(){try{n.texSubImage3D(...arguments)}catch(Y){re("WebGLState:",Y)}}function J(){try{n.compressedTexSubImage2D(...arguments)}catch(Y){re("WebGLState:",Y)}}function st(){try{n.compressedTexSubImage3D(...arguments)}catch(Y){re("WebGLState:",Y)}}function vt(){try{n.texStorage2D(...arguments)}catch(Y){re("WebGLState:",Y)}}function _t(){try{n.texStorage3D(...arguments)}catch(Y){re("WebGLState:",Y)}}function at(){try{n.texImage2D(...arguments)}catch(Y){re("WebGLState:",Y)}}function ut(){try{n.texImage3D(...arguments)}catch(Y){re("WebGLState:",Y)}}function At(Y){return m[Y]!==void 0?m[Y]:n.getParameter(Y)}function zt(Y,Rt){m[Y]!==Rt&&(n.pixelStorei(Y,Rt),m[Y]=Rt)}function Tt(Y){yt.equals(Y)===!1&&(n.scissor(Y.x,Y.y,Y.z,Y.w),yt.copy(Y))}function Et(Y){St.equals(Y)===!1&&(n.viewport(Y.x,Y.y,Y.z,Y.w),St.copy(Y))}function Ft(Y,Rt){let ft=c.get(Rt);ft===void 0&&(ft=new WeakMap,c.set(Rt,ft));let Ct=ft.get(Y);Ct===void 0&&(Ct=n.getUniformBlockIndex(Rt,Y.name),ft.set(Y,Ct))}function Kt(Y,Rt){let Ct=c.get(Rt).get(Y);l.get(Rt)!==Ct&&(n.uniformBlockBinding(Rt,Ct,Y.__bindingPointIndex),l.set(Rt,Ct))}function ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},m={},O=null,H={},p={},d=new WeakMap,g=[],_=null,u=!1,h=null,x=null,y=null,v=null,b=null,w=null,S=null,M=new Ht(0,0,0),E=0,A=!1,C=null,P=null,B=null,I=null,D=null,yt.set(0,0,n.canvas.width,n.canvas.height),St.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:F,disable:it,bindFramebuffer:dt,drawBuffers:Mt,useProgram:xt,setBlending:ht,setMaterial:pt,setFlipSided:z,setCullFace:Q,setLineWidth:ot,setPolygonOffset:ct,setScissorTest:bt,activeTexture:Lt,bindTexture:G,unbindTexture:te,compressedTexImage2D:Vt,compressedTexImage3D:N,texImage2D:at,texImage3D:ut,pixelStorei:zt,getParameter:At,updateUBOMapping:Ft,uniformBlockBinding:Kt,texStorage2D:vt,texStorage3D:_t,texSubImage2D:R,texSubImage3D:Z,compressedTexSubImage2D:J,compressedTexSubImage3D:st,scissor:Tt,viewport:Et,reset:ee}}function H2(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,f=new WeakMap,m=new Set,p,d=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(N,R){return g?new OffscreenCanvas(N,R):xa("canvas")}function u(N,R,Z){let J=1,st=Vt(N);if((st.width>Z||st.height>Z)&&(J=Z/Math.max(st.width,st.height)),J<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let vt=Math.floor(J*st.width),_t=Math.floor(J*st.height);p===void 0&&(p=_(vt,_t));let at=R?_(vt,_t):p;return at.width=vt,at.height=_t,at.getContext("2d").drawImage(N,0,0,vt,_t),ne("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+vt+"x"+_t+")."),at}else return"data"in N&&ne("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),N;return N}function h(N){return N.generateMipmaps}function x(N){n.generateMipmap(N)}function y(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(N,R,Z,J,st,vt=!1){if(N!==null){if(n[N]!==void 0)return n[N];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let _t;J&&(_t=t.get("EXT_texture_norm16"),_t||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=R;if(R===n.RED&&(Z===n.FLOAT&&(at=n.R32F),Z===n.HALF_FLOAT&&(at=n.R16F),Z===n.UNSIGNED_BYTE&&(at=n.R8),Z===n.UNSIGNED_SHORT&&_t&&(at=_t.R16_EXT),Z===n.SHORT&&_t&&(at=_t.R16_SNORM_EXT)),R===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(at=n.R8UI),Z===n.UNSIGNED_SHORT&&(at=n.R16UI),Z===n.UNSIGNED_INT&&(at=n.R32UI),Z===n.BYTE&&(at=n.R8I),Z===n.SHORT&&(at=n.R16I),Z===n.INT&&(at=n.R32I)),R===n.RG&&(Z===n.FLOAT&&(at=n.RG32F),Z===n.HALF_FLOAT&&(at=n.RG16F),Z===n.UNSIGNED_BYTE&&(at=n.RG8),Z===n.UNSIGNED_SHORT&&_t&&(at=_t.RG16_EXT),Z===n.SHORT&&_t&&(at=_t.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(at=n.RG8UI),Z===n.UNSIGNED_SHORT&&(at=n.RG16UI),Z===n.UNSIGNED_INT&&(at=n.RG32UI),Z===n.BYTE&&(at=n.RG8I),Z===n.SHORT&&(at=n.RG16I),Z===n.INT&&(at=n.RG32I)),R===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(at=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(at=n.RGB16UI),Z===n.UNSIGNED_INT&&(at=n.RGB32UI),Z===n.BYTE&&(at=n.RGB8I),Z===n.SHORT&&(at=n.RGB16I),Z===n.INT&&(at=n.RGB32I)),R===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(at=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(at=n.RGBA16UI),Z===n.UNSIGNED_INT&&(at=n.RGBA32UI),Z===n.BYTE&&(at=n.RGBA8I),Z===n.SHORT&&(at=n.RGBA16I),Z===n.INT&&(at=n.RGBA32I)),R===n.RGB&&(Z===n.UNSIGNED_SHORT&&_t&&(at=_t.RGB16_EXT),Z===n.SHORT&&_t&&(at=_t.RGB16_SNORM_EXT),Z===n.UNSIGNED_INT_5_9_9_9_REV&&(at=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(at=n.R11F_G11F_B10F)),R===n.RGBA){let ut=vt?ga:ve.getTransfer(st);Z===n.FLOAT&&(at=n.RGBA32F),Z===n.HALF_FLOAT&&(at=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(at=ut===Ae?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT&&_t&&(at=_t.RGBA16_EXT),Z===n.SHORT&&_t&&(at=_t.RGBA16_SNORM_EXT),Z===n.UNSIGNED_SHORT_4_4_4_4&&(at=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(at=n.RGB5_A1)}return(at===n.R16F||at===n.R32F||at===n.RG16F||at===n.RG32F||at===n.RGBA16F||at===n.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function b(N,R){let Z;return N?R===null||R===Ci||R===Gs?Z=n.DEPTH24_STENCIL8:R===Pi?Z=n.DEPTH32F_STENCIL8:R===To&&(Z=n.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ci||R===Gs?Z=n.DEPTH_COMPONENT24:R===Pi?Z=n.DEPTH_COMPONENT32F:R===To&&(Z=n.DEPTH_COMPONENT16),Z}function w(N,R){return h(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ze&&N.minFilter!==on?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function S(N){let R=N.target;R.removeEventListener("dispose",S),E(R),R.isVideoTexture&&f.delete(R),R.isHTMLTexture&&m.delete(R)}function M(N){let R=N.target;R.removeEventListener("dispose",M),C(R)}function E(N){let R=i.get(N);if(R.__webglInit===void 0)return;let Z=N.source,J=d.get(Z);if(J){let st=J[R.__cacheKey];st.usedTimes--,st.usedTimes===0&&A(N),Object.keys(J).length===0&&d.delete(Z)}i.remove(N)}function A(N){let R=i.get(N);n.deleteTexture(R.__webglTexture);let Z=N.source,J=d.get(Z);delete J[R.__cacheKey],o.memory.textures--}function C(N){let R=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(R.__webglFramebuffer[J]))for(let st=0;st<R.__webglFramebuffer[J].length;st++)n.deleteFramebuffer(R.__webglFramebuffer[J][st]);else n.deleteFramebuffer(R.__webglFramebuffer[J]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[J])}else{if(Array.isArray(R.__webglFramebuffer))for(let J=0;J<R.__webglFramebuffer.length;J++)n.deleteFramebuffer(R.__webglFramebuffer[J]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let J=0;J<R.__webglColorRenderbuffer.length;J++)R.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[J]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Z=N.textures;for(let J=0,st=Z.length;J<st;J++){let vt=i.get(Z[J]);vt.__webglTexture&&(n.deleteTexture(vt.__webglTexture),o.memory.textures--),i.remove(Z[J])}i.remove(N)}let P=0;function B(){P=0}function I(){return P}function D(N){P=N}function k(){let N=P;return N>=s.maxTextures&&ne("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,N}function V(N){let R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function X(N,R){let Z=i.get(N);if(N.isVideoTexture&&G(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Z.__version!==N.version){let J=N.image;if(J===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{it(Z,N,R);return}}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+R)}function U(N,R){let Z=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){it(Z,N,R);return}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+R)}function O(N,R){let Z=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){it(Z,N,R);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+R)}function H(N,R){let Z=i.get(N);if(N.isCubeDepthTexture!==!0&&N.version>0&&Z.__version!==N.version){dt(Z,N,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+R)}let q={[Gn]:n.REPEAT,[Ui]:n.CLAMP_TO_EDGE,[Tc]:n.MIRRORED_REPEAT},lt={[Ze]:n.NEAREST,[op]:n.NEAREST_MIPMAP_NEAREST,[il]:n.NEAREST_MIPMAP_LINEAR,[on]:n.LINEAR,[l0]:n.LINEAR_MIPMAP_NEAREST,[Hi]:n.LINEAR_MIPMAP_LINEAR},yt={[hp]:n.NEVER,[mp]:n.ALWAYS,[up]:n.LESS,[q0]:n.LEQUAL,[dp]:n.EQUAL,[X0]:n.GEQUAL,[fp]:n.GREATER,[pp]:n.NOTEQUAL};function St(N,R){if(R.type===Pi&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===on||R.magFilter===l0||R.magFilter===il||R.magFilter===Hi||R.minFilter===on||R.minFilter===l0||R.minFilter===il||R.minFilter===Hi)&&ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,q[R.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,q[R.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,q[R.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,lt[R.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,lt[R.minFilter]),R.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,yt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Ze||R.minFilter!==il&&R.minFilter!==Hi||R.type===Pi&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function wt(N,R){let Z=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",S));let J=R.source,st=d.get(J);st===void 0&&(st={},d.set(J,st));let vt=V(R);if(vt!==N.__cacheKey){st[vt]===void 0&&(st[vt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),st[vt].usedTimes++;let _t=st[N.__cacheKey];_t!==void 0&&(st[N.__cacheKey].usedTimes--,_t.usedTimes===0&&A(R)),N.__cacheKey=vt,N.__webglTexture=st[vt].texture}return Z}function j(N,R,Z){return Math.floor(Math.floor(N/Z)/R)}function F(N,R,Z,J){let vt=N.updateRanges;if(vt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,Z,J,R.data);else{vt.sort((zt,Tt)=>zt.start-Tt.start);let _t=0;for(let zt=1;zt<vt.length;zt++){let Tt=vt[_t],Et=vt[zt],Ft=Tt.start+Tt.count,Kt=j(Et.start,R.width,4),ee=j(Tt.start,R.width,4);Et.start<=Ft+1&&Kt===ee&&j(Et.start+Et.count-1,R.width,4)===Kt?Tt.count=Math.max(Tt.count,Et.start+Et.count-Tt.start):(++_t,vt[_t]=Et)}vt.length=_t+1;let at=e.getParameter(n.UNPACK_ROW_LENGTH),ut=e.getParameter(n.UNPACK_SKIP_PIXELS),At=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let zt=0,Tt=vt.length;zt<Tt;zt++){let Et=vt[zt],Ft=Math.floor(Et.start/4),Kt=Math.ceil(Et.count/4),ee=Ft%R.width,Y=Math.floor(Ft/R.width),Rt=Kt,ft=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),e.pixelStorei(n.UNPACK_SKIP_ROWS,Y),e.texSubImage2D(n.TEXTURE_2D,0,ee,Y,Rt,ft,Z,J,R.data)}N.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,at),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(n.UNPACK_SKIP_ROWS,At)}}function it(N,R,Z){let J=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(J=n.TEXTURE_3D);let st=wt(N,R),vt=R.source;e.bindTexture(J,N.__webglTexture,n.TEXTURE0+Z);let _t=i.get(vt);if(vt.version!==_t.__version||st===!0){if(e.activeTexture(n.TEXTURE0+Z),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let ft=ve.getPrimaries(ve.workingColorSpace),Ct=R.colorSpace===xs?null:ve.getPrimaries(R.colorSpace),It=R.colorSpace===xs||ft===Ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let ut=u(R.image,!1,s.maxTextureSize);ut=te(R,ut);let At=r.convert(R.format,R.colorSpace),zt=r.convert(R.type),Tt=v(R.internalFormat,At,zt,R.normalized,R.colorSpace,R.isVideoTexture);St(J,R);let Et,Ft=R.mipmaps,Kt=R.isVideoTexture!==!0,ee=_t.__version===void 0||st===!0,Y=vt.dataReady,Rt=w(R,ut);if(R.isDepthTexture)Tt=b(R.format===Vi,R.type),ee&&(Kt?e.texStorage2D(n.TEXTURE_2D,1,Tt,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,Tt,ut.width,ut.height,0,At,zt,null));else if(R.isDataTexture)if(Ft.length>0){Kt&&ee&&e.texStorage2D(n.TEXTURE_2D,Rt,Tt,Ft[0].width,Ft[0].height);for(let ft=0,Ct=Ft.length;ft<Ct;ft++)Et=Ft[ft],Kt?Y&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Et.width,Et.height,At,zt,Et.data):e.texImage2D(n.TEXTURE_2D,ft,Tt,Et.width,Et.height,0,At,zt,Et.data);R.generateMipmaps=!1}else Kt?(ee&&e.texStorage2D(n.TEXTURE_2D,Rt,Tt,ut.width,ut.height),Y&&F(R,ut,At,zt)):e.texImage2D(n.TEXTURE_2D,0,Tt,ut.width,ut.height,0,At,zt,ut.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Kt&&ee&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,Tt,Ft[0].width,Ft[0].height,ut.depth);for(let ft=0,Ct=Ft.length;ft<Ct;ft++)if(Et=Ft[ft],R.format!==An)if(At!==null)if(Kt){if(Y)if(R.layerUpdates.size>0){let It=zu(Et.width,Et.height,R.format,R.type);for(let mt of R.layerUpdates){let $t=Et.data.subarray(mt*It/Et.data.BYTES_PER_ELEMENT,(mt+1)*It/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,mt,Et.width,Et.height,1,At,$t)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Et.width,Et.height,ut.depth,At,Et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,Tt,Et.width,Et.height,ut.depth,0,Et.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?Y&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Et.width,Et.height,ut.depth,At,zt,Et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,Tt,Et.width,Et.height,ut.depth,0,At,zt,Et.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Kt&&ee&&e.texStorage2D(n.TEXTURE_2D,Rt,Tt,Ft[0].width,Ft[0].height);for(let ft=0,Ct=Ft.length;ft<Ct;ft++)Et=Ft[ft],R.format!==An?At!==null?Kt?Y&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,Et.width,Et.height,At,Et.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,Tt,Et.width,Et.height,0,Et.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?Y&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Et.width,Et.height,At,zt,Et.data):e.texImage2D(n.TEXTURE_2D,ft,Tt,Et.width,Et.height,0,At,zt,Et.data)}else if(R.isDataArrayTexture)if(Kt){if(ee&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Rt,Tt,ut.width,ut.height,ut.depth),Y)if(R.layerUpdates.size>0){let ft=zu(ut.width,ut.height,R.format,R.type);for(let Ct of R.layerUpdates){let It=ut.data.subarray(Ct*ft/ut.data.BYTES_PER_ELEMENT,(Ct+1)*ft/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ct,ut.width,ut.height,1,At,zt,It)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,At,zt,ut.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Tt,ut.width,ut.height,ut.depth,0,At,zt,ut.data);else if(R.isData3DTexture)Kt?(ee&&e.texStorage3D(n.TEXTURE_3D,Rt,Tt,ut.width,ut.height,ut.depth),Y&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,At,zt,ut.data)):e.texImage3D(n.TEXTURE_3D,0,Tt,ut.width,ut.height,ut.depth,0,At,zt,ut.data);else if(R.isFramebufferTexture){if(ee)if(Kt)e.texStorage2D(n.TEXTURE_2D,Rt,Tt,ut.width,ut.height);else{let ft=ut.width,Ct=ut.height;for(let It=0;It<Rt;It++)e.texImage2D(n.TEXTURE_2D,It,Tt,ft,Ct,0,At,zt,null),ft>>=1,Ct>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in n){let ft=n.canvas;if(ft.hasAttribute("layoutsubtree")||ft.setAttribute("layoutsubtree","true"),ut.parentNode!==ft){ft.appendChild(ut),m.add(R),ft.onpaint=Ct=>{let It=Ct.changedElements;for(let mt of m)It.includes(mt.image)&&(mt.needsUpdate=!0)},ft.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ut);else{let It=n.RGBA,mt=n.RGBA,$t=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,It,mt,$t,ut)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ft.length>0){if(Kt&&ee){let ft=Vt(Ft[0]);e.texStorage2D(n.TEXTURE_2D,Rt,Tt,ft.width,ft.height)}for(let ft=0,Ct=Ft.length;ft<Ct;ft++)Et=Ft[ft],Kt?Y&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,At,zt,Et):e.texImage2D(n.TEXTURE_2D,ft,Tt,At,zt,Et);R.generateMipmaps=!1}else if(Kt){if(ee){let ft=Vt(ut);e.texStorage2D(n.TEXTURE_2D,Rt,Tt,ft.width,ft.height)}Y&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,At,zt,ut)}else e.texImage2D(n.TEXTURE_2D,0,Tt,At,zt,ut);h(R)&&x(J),_t.__version=vt.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function dt(N,R,Z){if(R.image.length!==6)return;let J=wt(N,R),st=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+Z);let vt=i.get(st);if(st.version!==vt.__version||J===!0){e.activeTexture(n.TEXTURE0+Z);let _t=ve.getPrimaries(ve.workingColorSpace),at=R.colorSpace===xs?null:ve.getPrimaries(R.colorSpace),ut=R.colorSpace===xs||_t===at?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let At=R.isCompressedTexture||R.image[0].isCompressedTexture,zt=R.image[0]&&R.image[0].isDataTexture,Tt=[];for(let mt=0;mt<6;mt++)!At&&!zt?Tt[mt]=u(R.image[mt],!0,s.maxCubemapSize):Tt[mt]=zt?R.image[mt].image:R.image[mt],Tt[mt]=te(R,Tt[mt]);let Et=Tt[0],Ft=r.convert(R.format,R.colorSpace),Kt=r.convert(R.type),ee=v(R.internalFormat,Ft,Kt,R.normalized,R.colorSpace),Y=R.isVideoTexture!==!0,Rt=vt.__version===void 0||J===!0,ft=st.dataReady,Ct=w(R,Et);St(n.TEXTURE_CUBE_MAP,R);let It;if(At){Y&&Rt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,ee,Et.width,Et.height);for(let mt=0;mt<6;mt++){It=Tt[mt].mipmaps;for(let $t=0;$t<It.length;$t++){let Yt=It[$t];R.format!==An?Ft!==null?Y?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,$t,0,0,Yt.width,Yt.height,Ft,Yt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,$t,ee,Yt.width,Yt.height,0,Yt.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,$t,0,0,Yt.width,Yt.height,Ft,Kt,Yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,$t,ee,Yt.width,Yt.height,0,Ft,Kt,Yt.data)}}}else{if(It=R.mipmaps,Y&&Rt){It.length>0&&Ct++;let mt=Vt(Tt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,ee,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(zt){Y?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,Tt[mt].width,Tt[mt].height,Ft,Kt,Tt[mt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ee,Tt[mt].width,Tt[mt].height,0,Ft,Kt,Tt[mt].data);for(let $t=0;$t<It.length;$t++){let Pe=It[$t].image[mt].image;Y?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,$t+1,0,0,Pe.width,Pe.height,Ft,Kt,Pe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,$t+1,ee,Pe.width,Pe.height,0,Ft,Kt,Pe.data)}}else{Y?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,Ft,Kt,Tt[mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ee,Ft,Kt,Tt[mt]);for(let $t=0;$t<It.length;$t++){let Yt=It[$t];Y?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,$t+1,0,0,Ft,Kt,Yt.image[mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,$t+1,ee,Ft,Kt,Yt.image[mt])}}}h(R)&&x(n.TEXTURE_CUBE_MAP),vt.__version=st.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function Mt(N,R,Z,J,st,vt){let _t=r.convert(Z.format,Z.colorSpace),at=r.convert(Z.type),ut=v(Z.internalFormat,_t,at,Z.normalized,Z.colorSpace),At=i.get(R),zt=i.get(Z);if(zt.__renderTarget=R,!At.__hasExternalTextures){let Tt=Math.max(1,R.width>>vt),Et=Math.max(1,R.height>>vt);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,vt,ut,Tt,Et,R.depth,0,_t,at,null):e.texImage2D(st,vt,ut,Tt,Et,0,_t,at,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),Lt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,st,zt.__webglTexture,0,bt(R)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,st,zt.__webglTexture,vt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(N,R,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,N),R.depthBuffer){let J=R.depthTexture,st=J&&J.isDepthTexture?J.type:null,vt=b(R.stencilBuffer,st),_t=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Lt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,bt(R),vt,R.width,R.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,bt(R),vt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,vt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,N)}else{let J=R.textures;for(let st=0;st<J.length;st++){let vt=J[st],_t=r.convert(vt.format,vt.colorSpace),at=r.convert(vt.type),ut=v(vt.internalFormat,_t,at,vt.normalized,vt.colorSpace);Lt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,bt(R),ut,R.width,R.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,bt(R),ut,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,ut,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Wt(N,R,Z){let J=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=i.get(R.depthTexture);if(st.__renderTarget=R,(!st.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),J){if(st.__webglInit===void 0&&(st.__webglInit=!0,R.depthTexture.addEventListener("dispose",S)),st.__webglTexture===void 0){st.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),St(n.TEXTURE_CUBE_MAP,R.depthTexture);let At=r.convert(R.depthTexture.format),zt=r.convert(R.depthTexture.type),Tt;R.depthTexture.format===Fi?Tt=n.DEPTH_COMPONENT24:R.depthTexture.format===Vi&&(Tt=n.DEPTH24_STENCIL8);for(let Et=0;Et<6;Et++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Tt,R.width,R.height,0,At,zt,null)}}else X(R.depthTexture,0);let vt=st.__webglTexture,_t=bt(R),at=J?n.TEXTURE_CUBE_MAP_POSITIVE_X+Z:n.TEXTURE_2D,ut=R.depthTexture.format===Vi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===Fi)Lt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,at,vt,0,_t):n.framebufferTexture2D(n.FRAMEBUFFER,ut,at,vt,0);else if(R.depthTexture.format===Vi)Lt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,at,vt,0,_t):n.framebufferTexture2D(n.FRAMEBUFFER,ut,at,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function K(N){let R=i.get(N),Z=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){let J=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),J){let st=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,J.removeEventListener("dispose",st)};J.addEventListener("dispose",st),R.__depthDisposeCallback=st}R.__boundDepthTexture=J}if(N.depthTexture&&!R.__autoAllocateDepthBuffer)if(Z)for(let J=0;J<6;J++)Wt(R.__webglFramebuffer[J],N,J);else{let J=N.texture.mipmaps;J&&J.length>0?Wt(R.__webglFramebuffer[0],N,0):Wt(R.__webglFramebuffer,N,0)}else if(Z){R.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[J]),R.__webglDepthbuffer[J]===void 0)R.__webglDepthbuffer[J]=n.createRenderbuffer(),xt(R.__webglDepthbuffer[J],N,!1);else{let st=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=R.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,vt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,vt)}}else{let J=N.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),xt(R.__webglDepthbuffer,N,!1);else{let st=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,vt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,vt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ht(N,R,Z){let J=i.get(N);R!==void 0&&Mt(J.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&K(N)}function pt(N){let R=N.texture,Z=i.get(N),J=i.get(R);N.addEventListener("dispose",M);let st=N.textures,vt=N.isWebGLCubeRenderTarget===!0,_t=st.length>1;if(_t||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=R.version,o.memory.textures++),vt){Z.__webglFramebuffer=[];for(let at=0;at<6;at++)if(R.mipmaps&&R.mipmaps.length>0){Z.__webglFramebuffer[at]=[];for(let ut=0;ut<R.mipmaps.length;ut++)Z.__webglFramebuffer[at][ut]=n.createFramebuffer()}else Z.__webglFramebuffer[at]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){Z.__webglFramebuffer=[];for(let at=0;at<R.mipmaps.length;at++)Z.__webglFramebuffer[at]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(_t)for(let at=0,ut=st.length;at<ut;at++){let At=i.get(st[at]);At.__webglTexture===void 0&&(At.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&Lt(N)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let at=0;at<st.length;at++){let ut=st[at];Z.__webglColorRenderbuffer[at]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[at]);let At=r.convert(ut.format,ut.colorSpace),zt=r.convert(ut.type),Tt=v(ut.internalFormat,At,zt,ut.normalized,ut.colorSpace,N.isXRRenderTarget===!0),Et=bt(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,Et,Tt,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,Z.__webglColorRenderbuffer[at])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),xt(Z.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(vt){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),St(n.TEXTURE_CUBE_MAP,R);for(let at=0;at<6;at++)if(R.mipmaps&&R.mipmaps.length>0)for(let ut=0;ut<R.mipmaps.length;ut++)Mt(Z.__webglFramebuffer[at][ut],N,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,ut);else Mt(Z.__webglFramebuffer[at],N,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);h(R)&&x(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let at=0,ut=st.length;at<ut;at++){let At=st[at],zt=i.get(At),Tt=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Tt=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Tt,zt.__webglTexture),St(Tt,At),Mt(Z.__webglFramebuffer,N,At,n.COLOR_ATTACHMENT0+at,Tt,0),h(At)&&x(Tt)}e.unbindTexture()}else{let at=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(at=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(at,J.__webglTexture),St(at,R),R.mipmaps&&R.mipmaps.length>0)for(let ut=0;ut<R.mipmaps.length;ut++)Mt(Z.__webglFramebuffer[ut],N,R,n.COLOR_ATTACHMENT0,at,ut);else Mt(Z.__webglFramebuffer,N,R,n.COLOR_ATTACHMENT0,at,0);h(R)&&x(at),e.unbindTexture()}N.depthBuffer&&K(N)}function z(N){let R=N.textures;for(let Z=0,J=R.length;Z<J;Z++){let st=R[Z];if(h(st)){let vt=y(N),_t=i.get(st).__webglTexture;e.bindTexture(vt,_t),x(vt),e.unbindTexture()}}}let Q=[],ot=[];function ct(N){if(N.samples>0){if(Lt(N)===!1){let R=N.textures,Z=N.width,J=N.height,st=n.COLOR_BUFFER_BIT,vt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=i.get(N),at=R.length>1;if(at)for(let At=0;At<R.length;At++)e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer);let ut=N.texture.mipmaps;ut&&ut.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let At=0;At<R.length;At++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),at){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_t.__webglColorRenderbuffer[At]);let zt=i.get(R[At]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,zt,0)}n.blitFramebuffer(0,0,Z,J,0,0,Z,J,st,n.NEAREST),l===!0&&(Q.length=0,ot.length=0,Q.push(n.COLOR_ATTACHMENT0+At),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&(Q.push(vt),ot.push(vt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ot)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),at)for(let At=0;At<R.length;At++){e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,_t.__webglColorRenderbuffer[At]);let zt=i.get(R[At]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,zt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let R=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function bt(N){return Math.min(s.maxSamples,N.samples)}function Lt(N){let R=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function G(N){let R=o.render.frame;f.get(N)!==R&&(f.set(N,R),N.update())}function te(N,R){let Z=N.colorSpace,J=N.format,st=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Z!==ma&&Z!==xs&&(ve.getTransfer(Z)===Ae?(J!==An||st!==Tn)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",Z)),R}function Vt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=B,this.getTextureUnits=I,this.setTextureUnits=D,this.setTexture2D=X,this.setTexture2DArray=U,this.setTexture3D=O,this.setTextureCube=H,this.rebindTextures=ht,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=K,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Lt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function V2(n,t){function e(i,s=xs){let r,o=ve.getTransfer(s);if(i===Tn)return n.UNSIGNED_BYTE;if(i===h0)return n.UNSIGNED_SHORT_4_4_4_4;if(i===u0)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ru)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Cu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Tu)return n.BYTE;if(i===Au)return n.SHORT;if(i===To)return n.UNSIGNED_SHORT;if(i===c0)return n.INT;if(i===Ci)return n.UNSIGNED_INT;if(i===Pi)return n.FLOAT;if(i===gn)return n.HALF_FLOAT;if(i===Pu)return n.ALPHA;if(i===Iu)return n.RGB;if(i===An)return n.RGBA;if(i===Fi)return n.DEPTH_COMPONENT;if(i===Vi)return n.DEPTH_STENCIL;if(i===Lu)return n.RED;if(i===d0)return n.RED_INTEGER;if(i===Ws)return n.RG;if(i===f0)return n.RG_INTEGER;if(i===p0)return n.RGBA_INTEGER;if(i===sl||i===rl||i===ol||i===al)if(o===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===sl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ol)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===sl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===rl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ol)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===al)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===m0||i===g0||i===x0||i===v0)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===m0)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===g0)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===x0)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===v0)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===y0||i===_0||i===b0||i===M0||i===S0||i===ll||i===w0)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===y0||i===_0)return o===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===b0)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===M0)return r.COMPRESSED_R11_EAC;if(i===S0)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ll)return r.COMPRESSED_RG11_EAC;if(i===w0)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===E0||i===T0||i===A0||i===R0||i===C0||i===P0||i===I0||i===L0||i===D0||i===N0||i===U0||i===F0||i===O0||i===B0)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===E0)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===T0)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===A0)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===R0)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===C0)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===P0)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===I0)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===L0)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===D0)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===N0)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===U0)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===F0)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===O0)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===B0)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===k0||i===z0||i===H0)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===k0)return o===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===z0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===H0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===V0||i===G0||i===cl||i===W0)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===V0)return r.COMPRESSED_RED_RGTC1_EXT;if(i===G0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===cl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===W0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var G2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W2=`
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

}`,td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new wa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Te({vertexShader:G2,fragmentShader:W2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new jn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ed=class extends Oi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,m=null,p=null,d=null,g=null,_=typeof XRWebGLBinding<"u",u=new td,h={},x=e.getContextAttributes(),y=null,v=null,b=[],w=[],S=new gt,M=null,E=null,A=new En;A.viewport=new Ce;let C=new En;C.viewport=new Ce;let P=[A,C],B=new n0,I=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let F=b[j];return F===void 0&&(F=new ao,b[j]=F),F.getTargetRaySpace()},this.getControllerGrip=function(j){let F=b[j];return F===void 0&&(F=new ao,b[j]=F),F.getGripSpace()},this.getHand=function(j){let F=b[j];return F===void 0&&(F=new ao,b[j]=F),F.getHandSpace()};function k(j){let F=w.indexOf(j.inputSource);if(F===-1)return;let it=b[F];it!==void 0&&(it.update(j.inputSource,j.frame,c||o),it.dispatchEvent({type:j.type,data:j.inputSource}))}function V(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",X);for(let j=0;j<b.length;j++){let F=w[j];F!==null&&(w[j]=null,b[j].disconnect(F))}I=null,D=null,u.reset();for(let j in h)delete h[j];if(t.setRenderTarget(y),d=null,p=null,m=null,s=null,v=null,wt.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(S.width,S.height,!1),E!==null){let j=E.camera;j.fov=E.fov,j.zoom=E.zoom,j.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return m===null&&_&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",V),s.addEventListener("inputsourceschange",X),x.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(S),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,dt=null,Mt=null;x.depth&&(Mt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=x.stencil?Vi:Fi,dt=x.stencil?Gs:Ci);let xt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};m=this.getBinding(),p=m.createProjectionLayer(xt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new Je(p.textureWidth,p.textureHeight,{format:An,type:Tn,depthTexture:new ki(p.textureWidth,p.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let it={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Je(d.framebufferWidth,d.framebufferHeight,{format:An,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),wt.setContext(s),wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function X(j){for(let F=0;F<j.removed.length;F++){let it=j.removed[F],dt=w.indexOf(it);dt>=0&&(w[dt]=null,b[dt].disconnect(it))}for(let F=0;F<j.added.length;F++){let it=j.added[F],dt=w.indexOf(it);if(dt===-1){for(let xt=0;xt<b.length;xt++)if(xt>=w.length){w.push(it),dt=xt;break}else if(w[xt]===null){w[xt]=it,dt=xt;break}if(dt===-1)break}let Mt=b[dt];Mt&&Mt.connect(it)}}let U=new W,O=new W;function H(j,F,it){U.setFromMatrixPosition(F.matrixWorld),O.setFromMatrixPosition(it.matrixWorld);let dt=U.distanceTo(O),Mt=F.projectionMatrix.elements,xt=it.projectionMatrix.elements,Wt=Mt[14]/(Mt[10]-1),K=Mt[14]/(Mt[10]+1),ht=(Mt[9]+1)/Mt[5],pt=(Mt[9]-1)/Mt[5],z=(Mt[8]-1)/Mt[0],Q=(xt[8]+1)/xt[0],ot=Wt*z,ct=Wt*Q,bt=dt/(-z+Q),Lt=bt*-z;if(F.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Lt),j.translateZ(bt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Mt[10]===-1)j.projectionMatrix.copy(F.projectionMatrix),j.projectionMatrixInverse.copy(F.projectionMatrixInverse);else{let G=Wt+bt,te=K+bt,Vt=ot-Lt,N=ct+(dt-Lt),R=ht*K/te*G,Z=pt*K/te*G;j.projectionMatrix.makePerspective(Vt,N,R,Z,G,te),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function q(j,F){F===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(F.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let F=j.near,it=j.far;u.texture!==null&&(u.depthNear>0&&(F=u.depthNear),u.depthFar>0&&(it=u.depthFar)),B.near=C.near=A.near=F,B.far=C.far=A.far=it,(I!==B.near||D!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),I=B.near,D=B.far),B.layers.mask=j.layers.mask|6,A.layers.mask=B.layers.mask&-5,C.layers.mask=B.layers.mask&-3;let dt=j.parent,Mt=B.cameras;q(B,dt);for(let xt=0;xt<Mt.length;xt++)q(Mt[xt],dt);Mt.length===2?H(B,A,C):B.projectionMatrix.copy(A.projectionMatrix),E===null&&j.isPerspectiveCamera&&(E={camera:j,fov:j.fov,zoom:j.zoom}),lt(j,B,dt)};function lt(j,F,it){it===null?j.matrix.copy(F.matrixWorld):(j.matrix.copy(it.matrixWorld),j.matrix.invert(),j.matrix.multiply(F.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(F.projectionMatrix),j.projectionMatrixInverse.copy(F.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Rc*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(j){l=j,p!==null&&(p.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(B)},this.getCameraTexture=function(j){return h[j]};let yt=null;function St(j,F){if(f=F.getViewerPose(c||o),g=F,f!==null){let it=f.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let dt=!1;it.length!==B.cameras.length&&(B.cameras.length=0,dt=!0);for(let K=0;K<it.length;K++){let ht=it[K],pt=null;if(d!==null)pt=d.getViewport(ht);else{let Q=m.getViewSubImage(p,ht);pt=Q.viewport,K===0&&(t.setRenderTargetTextures(v,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(v))}let z=P[K];z===void 0&&(z=new En,z.layers.enable(K),z.viewport=new Ce,P[K]=z),z.matrix.fromArray(ht.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(ht.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(pt.x,pt.y,pt.width,pt.height),K===0&&(B.matrix.copy(z.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),dt===!0&&B.cameras.push(z)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){m=i.getBinding();let K=m.getDepthInformation(it[0]);K&&K.isValid&&K.texture&&u.init(K,s.renderState)}if(Mt&&Mt.includes("camera-access")&&_){t.state.unbindTexture(),m=i.getBinding();for(let K=0;K<it.length;K++){let ht=it[K].camera;if(ht){let pt=h[ht];pt||(pt=new wa,h[ht]=pt);let z=m.getCameraImage(ht);pt.sourceTexture=z}}}}for(let it=0;it<b.length;it++){let dt=w[it],Mt=b[it];dt!==null&&Mt!==void 0&&Mt.update(dt,F,c||o)}yt&&yt(j,F),F.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:F}),g=null}let wt=new Zp;wt.setAnimationLoop(St),this.setAnimationLoop=function(j){yt=j},this.dispose=function(){}}},q2=new Bt,em=new le;em.set(-1,0,0,0,1,0,0,0,1);function X2(n,t){function e(u,h){u.matrixAutoUpdate===!0&&u.updateMatrix(),h.value.copy(u.matrix)}function i(u,h){h.color.getRGB(u.fogColor.value,Ou(n)),h.isFog?(u.fogNear.value=h.near,u.fogFar.value=h.far):h.isFogExp2&&(u.fogDensity.value=h.density)}function s(u,h,x,y,v){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(u,h):h.isMeshLambertMaterial?(r(u,h),h.envMap&&(u.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(u,h),m(u,h)):h.isMeshPhongMaterial?(r(u,h),f(u,h),h.envMap&&(u.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(u,h),p(u,h),h.isMeshPhysicalMaterial&&d(u,h,v)):h.isMeshMatcapMaterial?(r(u,h),g(u,h)):h.isMeshDepthMaterial?r(u,h):h.isMeshDistanceMaterial?(r(u,h),_(u,h)):h.isMeshNormalMaterial?r(u,h):h.isLineBasicMaterial?(o(u,h),h.isLineDashedMaterial&&a(u,h)):h.isPointsMaterial?l(u,h,x,y):h.isSpriteMaterial?c(u,h):h.isShadowMaterial?(u.color.value.copy(h.color),u.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(u,h){u.opacity.value=h.opacity,h.color&&u.diffuse.value.copy(h.color),h.emissive&&u.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(u.map.value=h.map,e(h.map,u.mapTransform)),h.alphaMap&&(u.alphaMap.value=h.alphaMap,e(h.alphaMap,u.alphaMapTransform)),h.bumpMap&&(u.bumpMap.value=h.bumpMap,e(h.bumpMap,u.bumpMapTransform),u.bumpScale.value=h.bumpScale,h.side===ln&&(u.bumpScale.value*=-1)),h.normalMap&&(u.normalMap.value=h.normalMap,e(h.normalMap,u.normalMapTransform),u.normalScale.value.copy(h.normalScale),h.side===ln&&u.normalScale.value.negate()),h.displacementMap&&(u.displacementMap.value=h.displacementMap,e(h.displacementMap,u.displacementMapTransform),u.displacementScale.value=h.displacementScale,u.displacementBias.value=h.displacementBias),h.emissiveMap&&(u.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,u.emissiveMapTransform)),h.specularMap&&(u.specularMap.value=h.specularMap,e(h.specularMap,u.specularMapTransform)),h.alphaTest>0&&(u.alphaTest.value=h.alphaTest);let x=t.get(h),y=x.envMap,v=x.envMapRotation;y&&(u.envMap.value=y,u.envMapRotation.value.setFromMatrix4(q2.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(em),u.reflectivity.value=h.reflectivity,u.ior.value=h.ior,u.refractionRatio.value=h.refractionRatio),h.lightMap&&(u.lightMap.value=h.lightMap,u.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,u.lightMapTransform)),h.aoMap&&(u.aoMap.value=h.aoMap,u.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,u.aoMapTransform))}function o(u,h){u.diffuse.value.copy(h.color),u.opacity.value=h.opacity,h.map&&(u.map.value=h.map,e(h.map,u.mapTransform))}function a(u,h){u.dashSize.value=h.dashSize,u.totalSize.value=h.dashSize+h.gapSize,u.scale.value=h.scale}function l(u,h,x,y){u.diffuse.value.copy(h.color),u.opacity.value=h.opacity,u.size.value=h.size*x,u.scale.value=y*.5,h.map&&(u.map.value=h.map,e(h.map,u.uvTransform)),h.alphaMap&&(u.alphaMap.value=h.alphaMap,e(h.alphaMap,u.alphaMapTransform)),h.alphaTest>0&&(u.alphaTest.value=h.alphaTest)}function c(u,h){u.diffuse.value.copy(h.color),u.opacity.value=h.opacity,u.rotation.value=h.rotation,h.map&&(u.map.value=h.map,e(h.map,u.mapTransform)),h.alphaMap&&(u.alphaMap.value=h.alphaMap,e(h.alphaMap,u.alphaMapTransform)),h.alphaTest>0&&(u.alphaTest.value=h.alphaTest)}function f(u,h){u.specular.value.copy(h.specular),u.shininess.value=Math.max(h.shininess,1e-4)}function m(u,h){h.gradientMap&&(u.gradientMap.value=h.gradientMap)}function p(u,h){u.metalness.value=h.metalness,h.metalnessMap&&(u.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,u.metalnessMapTransform)),u.roughness.value=h.roughness,h.roughnessMap&&(u.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,u.roughnessMapTransform)),h.envMap&&(u.envMapIntensity.value=h.envMapIntensity)}function d(u,h,x){u.ior.value=h.ior,h.sheen>0&&(u.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),u.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(u.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,u.sheenColorMapTransform)),h.sheenRoughnessMap&&(u.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,u.sheenRoughnessMapTransform))),h.clearcoat>0&&(u.clearcoat.value=h.clearcoat,u.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(u.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,u.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(u.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===ln&&u.clearcoatNormalScale.value.negate())),h.dispersion>0&&(u.dispersion.value=h.dispersion),h.retroreflectivity>0&&(u.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(u.iridescence.value=h.iridescence,u.iridescenceIOR.value=h.iridescenceIOR,u.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(u.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,u.iridescenceMapTransform)),h.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),h.transmission>0&&(u.transmission.value=h.transmission,u.transmissionSamplerMap.value=x.texture,u.transmissionSamplerSize.value.set(x.width,x.height),h.transmissionMap&&(u.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,u.transmissionMapTransform)),u.thickness.value=h.thickness,h.thicknessMap&&(u.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=h.attenuationDistance,u.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(u.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(u.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=h.specularIntensity,u.specularColor.value.copy(h.specularColor),h.specularColorMap&&(u.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,u.specularColorMapTransform)),h.specularIntensityMap&&(u.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,u.specularIntensityMapTransform))}function g(u,h){h.matcap&&(u.matcap.value=h.matcap)}function _(u,h){let x=t.get(h).light;u.referencePosition.value.setFromMatrixPosition(x.matrixWorld),u.nearDistance.value=x.shadow.camera.near,u.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $2(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,b){let w=b.program;i.uniformBlockBinding(v,w)}function c(v,b){let w=s[v.id];w===void 0&&(u(v),w=f(v),s[v.id]=w,v.addEventListener("dispose",x));let S=b.program;i.updateUBOMapping(v,S);let M=t.render.frame;r[v.id]!==M&&(p(v),r[v.id]=M)}function f(v){let b=m();v.__bindingPointIndex=b;let w=n.createBuffer(),S=v.__size,M=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,S,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,w),w}function m(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return re("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){let b=s[v.id],w=v.uniforms,S=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let M=0,E=w.length;M<E;M++){let A=w[M];if(Array.isArray(A))for(let C=0,P=A.length;C<P;C++)d(A[C],M,C,S);else d(A,M,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(v,b,w,S){if(_(v,b,w,S)===!0){let M=v.__offset,E=v.value;if(Array.isArray(E)){let A=0;for(let C=0;C<E.length;C++){let P=E[C],B=h(P);g(P,v.__data,A),typeof P!="number"&&typeof P!="boolean"&&!P.isMatrix3&&!ArrayBuffer.isView(P)&&(A+=B.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(E,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,v.__data)}}function g(v,b,w){typeof v=="number"||typeof v=="boolean"?b[0]=v:v.isMatrix3?(b[0]=v.elements[0],b[1]=v.elements[1],b[2]=v.elements[2],b[3]=0,b[4]=v.elements[3],b[5]=v.elements[4],b[6]=v.elements[5],b[7]=0,b[8]=v.elements[6],b[9]=v.elements[7],b[10]=v.elements[8],b[11]=0):ArrayBuffer.isView(v)?b.set(new v.constructor(v.buffer,v.byteOffset,b.length)):v.toArray(b,w)}function _(v,b,w,S){let M=v.value,E=b+"_"+w;if(S[E]===void 0)return typeof M=="number"||typeof M=="boolean"?S[E]=M:ArrayBuffer.isView(M)?S[E]=M.slice():S[E]=M.clone(),!0;{let A=S[E];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return S[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(A.equals(M)===!1)return A.copy(M),!0}}return!1}function u(v){let b=v.uniforms,w=0,S=16;for(let E=0,A=b.length;E<A;E++){let C=Array.isArray(b[E])?b[E]:[b[E]];for(let P=0,B=C.length;P<B;P++){let I=C[P],D=Array.isArray(I.value)?I.value:[I.value];for(let k=0,V=D.length;k<V;k++){let X=D[k],U=h(X),O=w%S,H=O%U.boundary,q=O+H;w+=H,q!==0&&S-q<U.storage&&(w+=S-q),I.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=w,w+=U.storage}}}let M=w%S;return M>0&&(w+=S-M),v.__size=w,v.__cache={},this}function h(v){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",v),b}function x(v){let b=v.target;b.removeEventListener("dispose",x);let w=o.indexOf(b.__bindingPointIndex);o.splice(w,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function y(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:y}}var Y2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function Z2(){return Gi===null&&(Gi=new Bi(Y2,16,16,Ws,gn),Gi.name="DFG_LUT",Gi.minFilter=on,Gi.magFilter=on,Gi.wrapS=Ui,Gi.wrapT=Ui,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var J0=class{constructor(t={}){let{canvas:e=xp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:p=!1,outputBufferType:d=Tn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let _=d,u=new Set([p0,f0,d0]),h=new Set([Tn,Ci,To,Gs,h0,u0]),x=new Uint32Array(4),y=new Int32Array(4),v=new W,b=null,w=null,S=[],M=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,C=!1,P=null,B=null,I=null,D=null;this._outputColorSpace=yn;let k=0,V=0,X=null,U=-1,O=null,H=new Ce,q=new Ce,lt=null,yt=new Ht(0),St=0,wt=e.width,j=e.height,F=1,it=null,dt=null,Mt=new Ce(0,0,wt,j),xt=new Ce(0,0,wt,j),Wt=!1,K=new co,ht=!1,pt=!1,z=new Bt,Q=new W,ot=new Ce,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bt=!1;function Lt(){return X===null?F:1}let G=i;function te(L,$){return e.getContext(L,$)}let Vt,N,R,Z,J,st,vt,_t,at,ut,At,zt,Tt,Et,Ft,Kt,ee,Y,Rt,ft,Ct,It,mt;try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",Pe,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",me,!1),G===null){let $="webgl2";if(G=te($,L),G===null)throw te($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(L){throw e.removeEventListener("webglcontextlost",Pe,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",me,!1),re("WebGLRenderer: "+L.message),L}function $t(){Vt=new n_(G),Vt.init(),Ct=new V2(G,Vt),N=new Xy(G,Vt,t,Ct),R=new z2(G,Vt),N.reversedDepthBuffer&&p&&R.buffers.depth.setReversed(!0),B=G.createFramebuffer(),I=G.createFramebuffer(),D=G.createFramebuffer(),Z=new r_(G),J=new T2,st=new H2(G,Vt,R,J,N,Ct,Z),vt=new e_(A),_t=new ax(G),It=new Wy(G,_t),at=new i_(G,_t,Z,It),ut=new a_(G,at,_t,It,Z),Y=new o_(G,N,st),Ft=new $y(J),At=new E2(A,vt,Vt,N,It,Ft),zt=new X2(A,J),Tt=new R2,Et=new N2(Vt),ee=new Gy(A,vt,R,ut,g,l),Kt=new k2(A,ut,N),mt=new $2(G,Z,N,R),Rt=new qy(G,Vt,Z),ft=new s_(G,Vt,Z),Z.programs=At.programs,A.capabilities=N,A.extensions=Vt,A.properties=J,A.renderLists=Tt,A.shadowMap=Kt,A.state=R,A.info=Z}_!==Tn&&(E=new c_(_,e.width,e.height,a,s,r));let Yt=new ed(A,G);this.xr=Yt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let L=Vt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Vt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(L){L!==void 0&&(F=L,this.setSize(wt,j,!1))},this.getSize=function(L){return L.set(wt,j)},this.setSize=function(L,$,rt=!0){if(Yt.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=L,j=$,e.width=Math.floor(L*F),e.height=Math.floor($*F),rt===!0&&(e.style.width=L+"px",e.style.height=$+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,L,$)},this.getDrawingBufferSize=function(L){return L.set(wt*F,j*F).floor()},this.setDrawingBufferSize=function(L,$,rt){wt=L,j=$,F=rt,e.width=Math.floor(L*rt),e.height=Math.floor($*rt),this.setViewport(0,0,L,$)},this.setEffects=function(L){if(_===Tn){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let $=0;$<L.length;$++)if(L[$].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(H)},this.getViewport=function(L){return L.copy(Mt)},this.setViewport=function(L,$,rt,tt){L.isVector4?Mt.set(L.x,L.y,L.z,L.w):Mt.set(L,$,rt,tt),R.viewport(H.copy(Mt).multiplyScalar(F).round())},this.getScissor=function(L){return L.copy(xt)},this.setScissor=function(L,$,rt,tt){L.isVector4?xt.set(L.x,L.y,L.z,L.w):xt.set(L,$,rt,tt),R.scissor(q.copy(xt).multiplyScalar(F).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(L){R.setScissorTest(Wt=L)},this.setOpaqueSort=function(L){it=L},this.setTransparentSort=function(L){dt=L},this.getClearColor=function(L){return L.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(L=!0,$=!0,rt=!0){let tt=0;if(L){let et=!1;if(X!==null){let Ut=X.texture.format;et=u.has(Ut)}if(et){let Ut=X.texture.type,qt=h.has(Ut),Nt=ee.getClearColor(),Zt=ee.getClearAlpha(),jt=Nt.r,de=Nt.g,ye=Nt.b;qt?(x[0]=jt,x[1]=de,x[2]=ye,x[3]=Zt,G.clearBufferuiv(G.COLOR,0,x)):(y[0]=jt,y[1]=de,y[2]=ye,y[3]=Zt,G.clearBufferiv(G.COLOR,0,y))}else tt|=G.COLOR_BUFFER_BIT}$&&(tt|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(tt|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&G.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),P=L},this.dispose=function(){e.removeEventListener("webglcontextlost",Pe,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",me,!1),ee.dispose(),Tt.dispose(),Et.dispose(),J.dispose(),vt.dispose(),ut.dispose(),It.dispose(),mt.dispose(),At.dispose(),Yt.dispose(),Yt.removeEventListener("sessionstart",rr),Yt.removeEventListener("sessionend",ss),Dn.stop()};function Pe(L){L.preventDefault(),Uu("WebGLRenderer: Context Lost."),C=!0}function Ot(){Uu("WebGLRenderer: Context Restored."),C=!1;let L=Z.autoReset,$=Kt.enabled,rt=Kt.autoUpdate,tt=Kt.needsUpdate,et=Kt.type;$t(),Z.autoReset=L,Kt.enabled=$,Kt.autoUpdate=rt,Kt.needsUpdate=tt,Kt.type=et}function me(L){re("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ge(L){let $=L.target;$.removeEventListener("dispose",ge),ns($)}function ns(L){Fr(L),J.remove(L)}function Fr(L){let $=J.get(L).programs;$!==void 0&&($.forEach(function(rt){At.releaseProgram(rt)}),L.isShaderMaterial&&At.releaseShaderCache(L))}this.renderBufferDirect=function(L,$,rt,tt,et,Ut){$===null&&($=ct);let qt=et.isMesh&&et.matrixWorld.determinantAffine()<0,Nt=ar(L,$,rt,tt,et);R.setMaterial(tt,qt);let Zt=rt.index,jt=1;if(tt.wireframe===!0){if(Zt=at.getWireframeAttribute(rt),Zt===void 0)return;jt=2}let de=rt.drawRange,ye=rt.attributes.position,Jt=de.start*jt,Re=(de.start+de.count)*jt;Ut!==null&&(Jt=Math.max(Jt,Ut.start*jt),Re=Math.min(Re,(Ut.start+Ut.count)*jt)),Zt!==null?(Jt=Math.max(Jt,0),Re=Math.min(Re,Zt.count)):ye!=null&&(Jt=Math.max(Jt,0),Re=Math.min(Re,ye.count));let tn=Re-Jt;if(tn<0||tn===1/0)return;It.setup(et,tt,Nt,rt,Zt);let Oe,Le=Rt;if(Zt!==null&&(Oe=_t.get(Zt),Le=ft,Le.setIndex(Oe)),et.isMesh)tt.wireframe===!0?(R.setLineWidth(tt.wireframeLinewidth*Lt()),Le.setMode(G.LINES)):Le.setMode(G.TRIANGLES);else if(et.isLine){let Mn=tt.linewidth;Mn===void 0&&(Mn=1),R.setLineWidth(Mn*Lt()),et.isLineSegments?Le.setMode(G.LINES):et.isLineLoop?Le.setMode(G.LINE_LOOP):Le.setMode(G.LINE_STRIP)}else et.isPoints?Le.setMode(G.POINTS):et.isSprite&&Le.setMode(G.TRIANGLES);if(et.isBatchedMesh)if(Vt.get("WEBGL_multi_draw"))Le.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let Mn=et._multiDrawStarts,Gt=et._multiDrawCounts,Nn=et._multiDrawCount,we=Zt?_t.get(Zt).bytesPerElement:1,ci=J.get(tt).currentProgram.getUniforms();for(let Di=0;Di<Nn;Di++)ci.setValue(G,"_gl_DrawID",Di),Le.render(Mn[Di]/we,Gt[Di])}else if(et.isInstancedMesh)Le.renderInstances(Jt,tn,et.count);else if(rt.isInstancedBufferGeometry){let Mn=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Gt=Math.min(rt.instanceCount,Mn);Le.renderInstances(Jt,tn,Gt)}else Le.render(Jt,tn)};function is(L,$,rt,tt){P!==null&&L.isNodeMaterial&&P.setObject(tt,L),ht===!0&&Ft.setState(L,rt,!1),L.transparent===!0&&L.side===nn&&L.forceSinglePass===!1?(L.side=ln,L.needsUpdate=!0,Hn(L,$,tt),L.side=Hs,L.needsUpdate=!0,Hn(L,$,tt),L.side=nn):Hn(L,$,tt)}this.compile=function(L,$,rt=null){rt===null&&(rt=L),P!==null&&P.renderStart(L,$,rt),w=Et.get(rt),w.init($),M.push(w),rt.traverseVisible(function(et){et.isLight&&et.layers.test($.layers)&&(w.pushLight(et),et.castShadow&&w.pushShadow(et))}),L!==rt&&L.traverseVisible(function(et){et.isLight&&et.layers.test($.layers)&&(w.pushLight(et),et.castShadow&&w.pushShadow(et))}),w.setupLights(),P!==null&&P.updateLights(w.state.lightsArray),pt=this.localClippingEnabled,ht=Ft.init(this.clippingPlanes,pt),ht===!0&&Ft.setGlobalState(this.clippingPlanes,$),P!==null&&Kt.render(w.state.shadowsArray,rt,$);let tt=new Set;return L.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let Ut=et.material;if(Ut)if(Array.isArray(Ut))for(let qt=0;qt<Ut.length;qt++){let Nt=Ut[qt];is(Nt,rt,$,et),tt.add(Nt)}else is(Ut,rt,$,et),tt.add(Ut)}),w=M.pop(),P!==null&&P.renderEnd(),tt},this.compileAsync=function(L,$,rt=null){let tt=this.compile(L,$,rt);return new Promise(et=>{function Ut(){if(tt.forEach(function(qt){let Zt=J.get(qt).currentProgram;(Zt===void 0||Zt.isReady())&&tt.delete(qt)}),tt.size===0){et(L);return}setTimeout(Ut,10)}Vt.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let sr=null;function zl(L){sr&&sr(L)}function rr(){Dn.stop()}function ss(){Dn.start()}let Dn=new Zp;Dn.setAnimationLoop(zl),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(L){sr=L,Yt.setAnimationLoop(L),L===null?Dn.stop():Dn.start()},Yt.addEventListener("sessionstart",rr),Yt.addEventListener("sessionend",ss),this.render=function(L,$){if($!==void 0&&$.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;P!==null&&P.renderStart(L,$);let rt=Yt.enabled===!0&&Yt.isPresenting===!0,tt=E!==null&&(X===null||rt)&&E.begin(A,X);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Yt.enabled===!0&&Yt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(Yt.cameraAutoUpdate===!0&&Yt.updateCamera($),$=Yt.getCamera()),L.isScene===!0&&L.onBeforeRender(A,L,$,X),w=Et.get(L,M.length),w.init($),w.state.textureUnits=st.getTextureUnits(),M.push(w),z.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),K.setFromProjectionMatrix(z,Ti,$.reversedDepth),pt=this.localClippingEnabled,ht=Ft.init(this.clippingPlanes,pt),b=Tt.get(L,S.length),b.init(),S.push(b),Yt.enabled===!0&&Yt.isPresenting===!0){let qt=A.xr.getDepthSensingMesh();qt!==null&&bi(qt,$,-1/0,A.sortObjects)}bi(L,$,0,A.sortObjects),b.finish(),P!==null&&P.updateLights(w.state.lightsArray),A.sortObjects===!0&&b.sort(it,dt),bt=Yt.enabled===!1||Yt.isPresenting===!1||Yt.hasDepthSensing()===!1,bt&&ee.addToRenderList(b,L),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ht===!0&&Ft.beginShadows();let et=w.state.shadowsArray;if(Kt.render(et,L,$),ht===!0&&Ft.endShadows(),(tt&&E.hasRenderPass())===!1){let qt=b.opaque,Nt=b.transmissive;if(w.setupLights(),$.isArrayCamera){let Zt=$.cameras;if(Nt.length>0)for(let jt=0,de=Zt.length;jt<de;jt++){let ye=Zt[jt];Or(qt,Nt,L,ye)}bt&&ee.render(L);for(let jt=0,de=Zt.length;jt<de;jt++){let ye=Zt[jt];rs(b,L,ye,ye.viewport)}}else Nt.length>0&&Or(qt,Nt,L,$),bt&&ee.render(L),rs(b,L,$)}X!==null&&V===0&&(st.updateMultisampleRenderTarget(X),st.updateRenderTargetMipmap(X)),tt&&E.end(A),L.isScene===!0&&L.onAfterRender(A,L,$),It.resetDefaultState(),U=-1,O=null,M.pop(),M.length>0?(w=M[M.length-1],st.setTextureUnits(w.state.textureUnits),ht===!0&&Ft.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,S.pop(),S.length>0?b=S[S.length-1]:b=null,P!==null&&P.renderEnd()};function bi(L,$,rt,tt){if(L.visible===!1)return;if(L.layers.test($.layers)){if(L.isGroup)rt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update($);else if(L.isLightProbeGrid)w.pushLightProbeGrid(L);else if(L.isLight)w.pushLight(L),L.castShadow&&w.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||L.intersectsFrustum(K)){tt&&ot.setFromMatrixPosition(L.matrixWorld).applyMatrix4(z);let qt=ut.update(L),Nt=L.material;Nt.visible&&b.push(L,qt,Nt,rt,ot.z,null,$)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||L.intersectsFrustum(K))){let qt=ut.update(L),Nt=L.material;if(tt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),ot.copy(L.boundingSphere.center)):(qt.boundingSphere===null&&qt.computeBoundingSphere(),ot.copy(qt.boundingSphere.center)),ot.applyMatrix4(L.matrixWorld).applyMatrix4(z)),Array.isArray(Nt)){let Zt=qt.groups;for(let jt=0,de=Zt.length;jt<de;jt++){let ye=Zt[jt],Jt=Nt[ye.materialIndex];Jt&&Jt.visible&&b.push(L,qt,Jt,rt,ot.z,ye,$)}}else Nt.visible&&b.push(L,qt,Nt,rt,ot.z,null,$)}}let Ut=L.children;for(let qt=0,Nt=Ut.length;qt<Nt;qt++)bi(Ut[qt],$,rt,tt)}function rs(L,$,rt,tt){let{opaque:et,transmissive:Ut,transparent:qt}=L;w.setupLightsView(rt),ht===!0&&Ft.setGlobalState(A.clippingPlanes,rt),tt&&R.viewport(H.copy(tt)),et.length>0&&Ts(et,$,rt),Ut.length>0&&Ts(Ut,$,rt),qt.length>0&&Ts(qt,$,rt),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function Or(L,$,rt,tt){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[tt.id]===void 0){let Jt=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[tt.id]=new Je(1,1,{generateMipmaps:!0,type:Jt?gn:Tn,minFilter:Hi,samples:Math.max(4,N.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let Ut=w.state.transmissionRenderTarget[tt.id],qt=tt.viewport||H;Ut.setSize(qt.z*A.transmissionResolutionScale,qt.w*A.transmissionResolutionScale);let Nt=A.getRenderTarget(),Zt=A.getActiveCubeFace(),jt=A.getActiveMipmapLevel();A.setRenderTarget(Ut),A.getClearColor(yt),St=A.getClearAlpha(),St<1&&A.setClearColor(16777215,.5),A.clear(),bt&&ee.render(rt);let de=A.toneMapping;A.toneMapping=Ri;let ye=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),w.setupLightsView(tt),ht===!0&&Ft.setGlobalState(A.clippingPlanes,tt),Ts(L,rt,tt),st.updateMultisampleRenderTarget(Ut),st.updateRenderTargetMipmap(Ut),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Re=0,tn=$.length;Re<tn;Re++){let Oe=$[Re],{object:Le,geometry:Mn,material:Gt,group:Nn}=Oe;if(Gt.side===nn&&Le.layers.test(tt.layers)){let we=Gt.side;Gt.side=ln,Gt.needsUpdate=!0,Br(Le,rt,tt,Mn,Gt,Nn),Gt.side=we,Gt.needsUpdate=!0,Jt=!0}}Jt===!0&&(st.updateMultisampleRenderTarget(Ut),st.updateRenderTargetMipmap(Ut))}A.setRenderTarget(Nt,Zt,jt),A.setClearColor(yt,St),ye!==void 0&&(tt.viewport=ye),A.toneMapping=de}function Ts(L,$,rt){let tt=$.isScene===!0?$.overrideMaterial:null;for(let et=0,Ut=L.length;et<Ut;et++){let qt=L[et],{object:Nt,geometry:Zt,group:jt}=qt,de=qt.material;de.allowOverride===!0&&tt!==null&&(de=tt),Nt.layers.test(rt.layers)&&Br(Nt,$,rt,Zt,de,jt)}}function Br(L,$,rt,tt,et,Ut){P!==null&&et.isNodeMaterial&&P.setObject(L,et),L.onBeforeRender(A,$,rt,tt,et,Ut),L.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),et.onBeforeRender(A,$,rt,tt,L,Ut),et.transparent===!0&&et.side===nn&&et.forceSinglePass===!1?(et.side=ln,et.needsUpdate=!0,A.renderBufferDirect(rt,$,tt,et,L,Ut),et.side=Hs,et.needsUpdate=!0,A.renderBufferDirect(rt,$,tt,et,L,Ut),et.side=nn):A.renderBufferDirect(rt,$,tt,et,L,Ut),L.onAfterRender(A,$,rt,tt,et,Ut)}function Hn(L,$,rt){$.isScene!==!0&&($=ct);let tt=J.get(L),et=w.state.lights,Ut=w.state.shadowsArray,qt=et.state.version,Nt=At.getParameters(L,et.state,Ut,$,rt,w.state.lightProbeGridArray),Zt=At.getProgramCacheKey(Nt),jt=tt.programs;tt.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?$.environment:null,tt.fog=$.fog;let de=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;tt.envMap=vt.get(L.envMap||tt.environment,de),tt.envMapRotation=tt.environment!==null&&L.envMap===null?$.environmentRotation:L.envMapRotation,jt===void 0&&(L.addEventListener("dispose",ge),jt=new Map,tt.programs=jt);let ye=jt.get(Zt);if(ye!==void 0){if(tt.currentProgram===ye&&tt.lightsStateVersion===qt)return kr(L,Nt),ye}else Nt.uniforms=At.getUniforms(L),P!==null&&L.isNodeMaterial&&P.build(L,rt,Nt),L.onBeforeCompile(Nt,A),ye=At.acquireProgram(Nt,Zt),jt.set(Zt,ye),tt.uniforms=Nt.uniforms;let Jt=tt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Jt.clippingPlanes=Ft.uniform),kr(L,Nt),tt.needsLights=Kg(L),tt.lightsStateVersion=qt,tt.needsLights&&(Jt.ambientLightColor.value=et.state.ambient,Jt.lightProbe.value=et.state.probe,Jt.sunLights.value=et.state.sun,Jt.sunLightShadows.value=et.state.sunShadow,Jt.directionalLights.value=et.state.directional,Jt.directionalLightShadows.value=et.state.directionalShadow,Jt.spotLights.value=et.state.spot,Jt.spotLightShadows.value=et.state.spotShadow,Jt.rectAreaLights.value=et.state.rectArea,Jt.ltc_1.value=et.state.rectAreaLTC1,Jt.ltc_2.value=et.state.rectAreaLTC2,Jt.pointLights.value=et.state.point,Jt.pointLightShadows.value=et.state.pointShadow,Jt.hemisphereLights.value=et.state.hemi,Jt.sunShadowMatrix.value=et.state.sunShadowMatrix,Jt.sunShadowCascade.value=et.state.sunShadowCascade,Jt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Jt.spotLightMatrix.value=et.state.spotLightMatrix,Jt.spotLightMap.value=et.state.spotLightMap,Jt.pointShadowMatrix.value=et.state.pointShadowMatrix),tt.lightProbeGrid=w.state.lightProbeGridArray.length>0,tt.currentProgram=ye,tt.uniformsList=null,ye}function As(L){if(L.uniformsList===null){let $=L.currentProgram.getUniforms();L.uniformsList=Io.seqWithValue($.seq,L.uniforms)}return L.uniformsList}function kr(L,$){let rt=J.get(L);rt.outputColorSpace=$.outputColorSpace,rt.batching=$.batching,rt.batchingColor=$.batchingColor,rt.instancing=$.instancing,rt.instancingColor=$.instancingColor,rt.instancingMorph=$.instancingMorph,rt.skinning=$.skinning,rt.morphTargets=$.morphTargets,rt.morphNormals=$.morphNormals,rt.morphColors=$.morphColors,rt.morphTargetsCount=$.morphTargetsCount,rt.numClippingPlanes=$.numClippingPlanes,rt.numIntersection=$.numClipIntersection,rt.vertexAlphas=$.vertexAlphas,rt.vertexTangents=$.vertexTangents,rt.toneMapping=$.toneMapping}function or(L,$){if(L.length===0)return null;if(L.length===1)return L[0].texture!==null?L[0]:null;v.setFromMatrixPosition($.matrixWorld);for(let rt=0,tt=L.length;rt<tt;rt++){let et=L[rt];if(et.texture!==null&&et.boundingBox.containsPoint(v))return et}return null}function ar(L,$,rt,tt,et){$.isScene!==!0&&($=ct),st.resetTextureUnits();let Ut=$.fog,qt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?$.environment:null,Nt=X===null?A.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:ve.workingColorSpace,Zt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,jt=vt.get(tt.envMap||qt,Zt),de=tt.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ye=!!rt.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Jt=!!rt.morphAttributes.position,Re=!!rt.morphAttributes.normal,tn=!!rt.morphAttributes.color,Oe=Ri;tt.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Oe=A.toneMapping);let Le=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Mn=Le!==void 0?Le.length:0,Gt=J.get(tt),Nn=w.state.lights;if(ht===!0&&(pt===!0||L!==O)){let Ue=L===O&&tt.id===U;Ft.setState(tt,L,Ue)}let we=!1;tt.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Nn.state.version||Gt.outputColorSpace!==Nt||et.isBatchedMesh&&Gt.batching===!1||!et.isBatchedMesh&&Gt.batching===!0||et.isBatchedMesh&&Gt.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Gt.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Gt.instancing===!1||!et.isInstancedMesh&&Gt.instancing===!0||et.isSkinnedMesh&&Gt.skinning===!1||!et.isSkinnedMesh&&Gt.skinning===!0||et.isInstancedMesh&&Gt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Gt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Gt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Gt.instancingMorph===!1&&et.morphTexture!==null||Gt.envMap!==jt||tt.fog===!0&&Gt.fog!==Ut||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==Ft.numPlanes||Gt.numIntersection!==Ft.numIntersection)||Gt.vertexAlphas!==de||Gt.vertexTangents!==ye||Gt.morphTargets!==Jt||Gt.morphNormals!==Re||Gt.morphColors!==tn||Gt.toneMapping!==Oe||Gt.morphTargetsCount!==Mn||!!Gt.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(we=!0):(we=!0,Gt.__version=tt.version);let ci=Gt.currentProgram;we===!0&&(ci=Hn(tt,$,et),P&&tt.isNodeMaterial&&P.onUpdateProgram(tt,ci,Gt));let Di=!1,Rs=!1,zr=!1,Ie=ci.getUniforms(),$e=Gt.uniforms;if(R.useProgram(ci.program)&&(Di=!0,Rs=!0,zr=!0),tt.id!==U&&(U=tt.id,Rs=!0),Gt.needsLights){let Ue=or(w.state.lightProbeGridArray,et);Gt.lightProbeGrid!==Ue&&(Gt.lightProbeGrid=Ue,Rs=!0)}if(Di||O!==L){R.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Ie.setValue(G,"projectionMatrix",L.projectionMatrix),Ie.setValue(G,"viewMatrix",L.matrixWorldInverse);let Ps=Ie.map.cameraPosition;Ps!==void 0&&Ps.setValue(G,Q.setFromMatrixPosition(L.matrixWorld)),N.logarithmicDepthBuffer&&Ie.setValue(G,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Ie.setValue(G,"isOrthographic",L.isOrthographicCamera===!0),O!==L&&(O=L,Rs=!0,zr=!0)}if(Gt.needsLights&&(Nn.state.sunShadowMap.length>0&&Ie.setValue(G,"sunShadowMap",Nn.state.sunShadowMap,st),Nn.state.directionalShadowMap.length>0&&Ie.setValue(G,"directionalShadowMap",Nn.state.directionalShadowMap,st),Nn.state.spotShadowMap.length>0&&Ie.setValue(G,"spotShadowMap",Nn.state.spotShadowMap,st),Nn.state.pointShadowMap.length>0&&Ie.setValue(G,"pointShadowMap",Nn.state.pointShadowMap,st)),et.isSkinnedMesh){Ie.setOptional(G,et,"bindMatrix"),Ie.setOptional(G,et,"bindMatrixInverse");let Ue=et.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),Ie.setValue(G,"boneTexture",Ue.boneTexture,st))}et.isBatchedMesh&&(Ie.setOptional(G,et,"batchingTexture"),Ie.setValue(G,"batchingTexture",et._matricesTexture,st),Ie.setOptional(G,et,"batchingIdTexture"),Ie.setValue(G,"batchingIdTexture",et._indirectTexture,st),Ie.setOptional(G,et,"batchingColorTexture"),et._colorsTexture!==null&&Ie.setValue(G,"batchingColorTexture",et._colorsTexture,st));let Cs=rt.morphAttributes;if((Cs.position!==void 0||Cs.normal!==void 0||Cs.color!==void 0)&&Y.update(et,rt,ci),(Rs||Gt.receiveShadow!==et.receiveShadow)&&(Gt.receiveShadow=et.receiveShadow,Ie.setValue(G,"receiveShadow",et.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&$.environment!==null&&($e.envMapIntensity.value=$.environmentIntensity),$e.dfgLUT!==void 0&&($e.dfgLUT.value=Z2()),Rs){if(Ie.setValue(G,"toneMappingExposure",A.toneMappingExposure),Gt.needsLights&&Jg($e,zr),Ut&&tt.fog===!0&&zt.refreshFogUniforms($e,Ut),zt.refreshMaterialUniforms($e,tt,F,j,w.state.transmissionRenderTarget[L.id]),Gt.needsLights&&Gt.lightProbeGrid){let Ue=Gt.lightProbeGrid;$e.probesSH.value=Ue.texture,$e.probesMin.value.copy(Ue.boundingBox.min),$e.probesMax.value.copy(Ue.boundingBox.max),$e.probesResolution.value.copy(Ue.resolution)}Io.upload(G,As(Gt),$e,st)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Io.upload(G,As(Gt),$e,st),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Ie.setValue(G,"center",et.center),Ie.setValue(G,"modelViewMatrix",et.modelViewMatrix),Ie.setValue(G,"normalMatrix",et.normalMatrix),Ie.setValue(G,"modelMatrix",et.matrixWorld),tt.uniformsGroups!==void 0){let Ue=tt.uniformsGroups;for(let Ps=0,Hr=Ue.length;Ps<Hr;Ps++){let of=Ue[Ps];mt.update(of,ci),mt.bind(of,ci)}}return ci}function Jg(L,$){L.ambientLightColor.needsUpdate=$,L.lightProbe.needsUpdate=$,L.sunLights.needsUpdate=$,L.sunLightShadows.needsUpdate=$,L.directionalLights.needsUpdate=$,L.directionalLightShadows.needsUpdate=$,L.pointLights.needsUpdate=$,L.pointLightShadows.needsUpdate=$,L.spotLights.needsUpdate=$,L.spotLightShadows.needsUpdate=$,L.rectAreaLights.needsUpdate=$,L.hemisphereLights.needsUpdate=$}function Kg(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(L,$,rt){let tt=J.get(L);tt.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),J.get(L.texture).__webglTexture=$,J.get(L.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:rt,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,$){let rt=J.get(L);rt.__webglFramebuffer=$,rt.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(L,$=0,rt=0){X=L,k=$,V=rt;let tt=null,et=!1,Ut=!1;if(L){let Nt=J.get(L);if(Nt.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(G.FRAMEBUFFER,Nt.__webglFramebuffer),H.copy(L.viewport),q.copy(L.scissor),lt=L.scissorTest,R.viewport(H),R.scissor(q),R.setScissorTest(lt),U=-1;return}else if(Nt.__webglFramebuffer===void 0)st.setupRenderTarget(L);else if(Nt.__hasExternalTextures)st.rebindTextures(L,J.get(L.texture).__webglTexture,J.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let de=L.depthTexture;if(Nt.__boundDepthTexture!==de){if(de!==null&&J.has(de)&&(L.width!==de.image.width||L.height!==de.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(L)}}let Zt=L.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Ut=!0);let jt=J.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(jt[$])?tt=jt[$][rt]:tt=jt[$],et=!0):L.samples>0&&st.useMultisampledRTT(L)===!1?tt=J.get(L).__webglMultisampledFramebuffer:Array.isArray(jt)?tt=jt[rt]:tt=jt,H.copy(L.viewport),q.copy(L.scissor),lt=L.scissorTest}else H.copy(Mt).multiplyScalar(F).floor(),q.copy(xt).multiplyScalar(F).floor(),lt=Wt;if(rt!==0&&(tt=B),R.bindFramebuffer(G.FRAMEBUFFER,tt)&&R.drawBuffers(L,tt),R.viewport(H),R.scissor(q),R.setScissorTest(lt),et){let Nt=J.get(L.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+$,Nt.__webglTexture,rt)}else if(Ut){let Nt=$;for(let Zt=0;Zt<L.textures.length;Zt++){let jt=J.get(L.textures[Zt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Zt,jt.__webglTexture,rt,Nt)}}else if(L!==null&&rt!==0){let Nt=J.get(L.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Nt.__webglTexture,rt)}U=-1};function rf(L){let $=J.get(L);return($.__readFormat!==L.format||$.__readType!==L.type)&&($.__readFormat=L.format,$.__readType=L.type,$.__formatReadable=N.textureFormatReadable(L.format),$.__typeReadable=N.textureTypeReadable(L.type)),$}this.readRenderTargetPixels=function(L,$,rt,tt,et,Ut,qt,Nt=0){if(!(L&&L.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Zt=J.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&qt!==void 0&&(Zt=Zt[qt]),Zt){R.bindFramebuffer(G.FRAMEBUFFER,Zt);try{let jt=L.textures[Nt],de=jt.format,ye=jt.type;L.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Nt);let Jt=rf(jt);if(Jt.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Jt.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=L.width-tt&&rt>=0&&rt<=L.height-et&&G.readPixels($,rt,tt,et,Ct.convert(de),Ct.convert(ye),Ut)}finally{let jt=X!==null?J.get(X).__webglFramebuffer:null;R.bindFramebuffer(G.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(L,$,rt,tt,et,Ut,qt,Nt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Zt=J.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&qt!==void 0&&(Zt=Zt[qt]),Zt)if($>=0&&$<=L.width-tt&&rt>=0&&rt<=L.height-et){R.bindFramebuffer(G.FRAMEBUFFER,Zt);let jt=L.textures[Nt],de=jt.format,ye=jt.type;L.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Nt);let Jt=rf(jt);if(Jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Re=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Re),G.bufferData(G.PIXEL_PACK_BUFFER,Ut.byteLength,G.STREAM_READ),G.readPixels($,rt,tt,et,Ct.convert(de),Ct.convert(ye),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let tn=X!==null?J.get(X).__webglFramebuffer:null;R.bindFramebuffer(G.FRAMEBUFFER,tn);let Oe=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await yp(G,Oe,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Re),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ut),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Re),G.deleteSync(Oe),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,$=null,rt=0){let tt=Math.pow(2,-rt),et=Math.floor(L.image.width*tt),Ut=Math.floor(L.image.height*tt),qt=$!==null?$.x:0,Nt=$!==null?$.y:0;st.setTexture2D(L,0),G.copyTexSubImage2D(G.TEXTURE_2D,rt,0,0,qt,Nt,et,Ut),R.unbindTexture()},this.copyTextureToTexture=function(L,$,rt=null,tt=null,et=0,Ut=0){let qt,Nt,Zt,jt,de,ye,Jt,Re,tn,Oe=L.isCompressedTexture?L.mipmaps[Ut]:L.image;if(rt!==null)qt=rt.max.x-rt.min.x,Nt=rt.max.y-rt.min.y,Zt=rt.isBox3?rt.max.z-rt.min.z:1,jt=rt.min.x,de=rt.min.y,ye=rt.isBox3?rt.min.z:0;else{let $e=Math.pow(2,-et);qt=Math.floor(Oe.width*$e),Nt=Math.floor(Oe.height*$e),L.isDataArrayTexture?Zt=Oe.depth:L.isData3DTexture?Zt=Math.floor(Oe.depth*$e):Zt=1,jt=0,de=0,ye=0}tt!==null?(Jt=tt.x,Re=tt.y,tn=tt.z):(Jt=0,Re=0,tn=0);let Le=Ct.convert($.format),Mn=Ct.convert($.type),Gt;$.isData3DTexture?(st.setTexture3D($,0),Gt=G.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(st.setTexture2DArray($,0),Gt=G.TEXTURE_2D_ARRAY):(st.setTexture2D($,0),Gt=G.TEXTURE_2D),R.activeTexture(G.TEXTURE0),R.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,$.flipY),R.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),R.pixelStorei(G.UNPACK_ALIGNMENT,$.unpackAlignment);let Nn=R.getParameter(G.UNPACK_ROW_LENGTH),we=R.getParameter(G.UNPACK_IMAGE_HEIGHT),ci=R.getParameter(G.UNPACK_SKIP_PIXELS),Di=R.getParameter(G.UNPACK_SKIP_ROWS),Rs=R.getParameter(G.UNPACK_SKIP_IMAGES);R.pixelStorei(G.UNPACK_ROW_LENGTH,Oe.width),R.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Oe.height),R.pixelStorei(G.UNPACK_SKIP_PIXELS,jt),R.pixelStorei(G.UNPACK_SKIP_ROWS,de),R.pixelStorei(G.UNPACK_SKIP_IMAGES,ye);let zr=L.isDataArrayTexture||L.isData3DTexture,Ie=$.isDataArrayTexture||$.isData3DTexture;if(L.isDepthTexture){let $e=J.get(L),Cs=J.get($),Ue=J.get($e.__renderTarget),Ps=J.get(Cs.__renderTarget);R.bindFramebuffer(G.READ_FRAMEBUFFER,Ue.__webglFramebuffer),R.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ps.__webglFramebuffer);for(let Hr=0;Hr<Zt;Hr++)zr&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,J.get(L).__webglTexture,et,ye+Hr),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,J.get($).__webglTexture,Ut,tn+Hr)),G.blitFramebuffer(jt,de,qt,Nt,Jt,Re,qt,Nt,G.DEPTH_BUFFER_BIT,G.NEAREST);R.bindFramebuffer(G.READ_FRAMEBUFFER,null),R.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(et!==0||L.isRenderTargetTexture||J.has(L)){let $e=J.get(L),Cs=J.get($);R.bindFramebuffer(G.READ_FRAMEBUFFER,I),R.bindFramebuffer(G.DRAW_FRAMEBUFFER,D);for(let Ue=0;Ue<Zt;Ue++)zr?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,$e.__webglTexture,et,ye+Ue):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,$e.__webglTexture,et),Ie?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Cs.__webglTexture,Ut,tn+Ue):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Cs.__webglTexture,Ut),et!==0?G.blitFramebuffer(jt,de,qt,Nt,Jt,Re,qt,Nt,G.COLOR_BUFFER_BIT,G.NEAREST):Ie?G.copyTexSubImage3D(Gt,Ut,Jt,Re,tn+Ue,jt,de,qt,Nt):G.copyTexSubImage2D(Gt,Ut,Jt,Re,jt,de,qt,Nt);R.bindFramebuffer(G.READ_FRAMEBUFFER,null),R.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Ie?L.isDataTexture||L.isData3DTexture?G.texSubImage3D(Gt,Ut,Jt,Re,tn,qt,Nt,Zt,Le,Mn,Oe.data):$.isCompressedArrayTexture?G.compressedTexSubImage3D(Gt,Ut,Jt,Re,tn,qt,Nt,Zt,Le,Oe.data):G.texSubImage3D(Gt,Ut,Jt,Re,tn,qt,Nt,Zt,Le,Mn,Oe):L.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ut,Jt,Re,qt,Nt,Le,Mn,Oe.data):L.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ut,Jt,Re,Oe.width,Oe.height,Le,Oe.data):G.texSubImage2D(G.TEXTURE_2D,Ut,Jt,Re,qt,Nt,Le,Mn,Oe);R.pixelStorei(G.UNPACK_ROW_LENGTH,Nn),R.pixelStorei(G.UNPACK_IMAGE_HEIGHT,we),R.pixelStorei(G.UNPACK_SKIP_PIXELS,ci),R.pixelStorei(G.UNPACK_SKIP_ROWS,Di),R.pixelStorei(G.UNPACK_SKIP_IMAGES,Rs),Ut===0&&$.generateMipmaps&&G.generateMipmap(Gt),R.unbindTexture()},this.initRenderTarget=function(L){J.get(L).__webglFramebuffer===void 0&&st.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?st.setTextureCube(L,0):L.isData3DTexture?st.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?st.setTexture2DArray(L,0):st.setTexture2D(L,0),R.unbindTexture()},this.resetState=function(){k=0,V=0,X=null,R.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var id=new fe;id.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3));id.setAttribute("uv",new Xt([0,2,0,0,2,0],2));var J2=new jn(1,1),nm=n=>Object.values(n).flatMap(t=>t?.isMaterial?[t]:Array.isArray(t)?t.filter(e=>e?.isMaterial):[]),nd=n=>n.isMeshNormalMaterial||n.isMeshDepthMaterial||n.isMeshDistanceMaterial;function sd(n,t,e){n.shadowMap.type===i0&&(n.shadowMap.type=gs);let i=n.getRenderTarget(),s=e.map(({scene:r,materials:o=[],target:a=null,lights:l=null,override:c=!1})=>{let f=r;if(!f){f=new fs;for(let m of o)f.add(new Ee(c||nd(m)?J2:id,m))}return n.setRenderTarget(a),n.compileAsync(f,t,l)});return n.setRenderTarget(i),Promise.all(s)}function im(n,t,e,i,s=[]){let r=t.renderTarget1,o=t.passes.filter(c=>c.enabled),a=t.renderToScreen?o[o.length-1]:null;for(let c of o.filter(f=>f.isOutputPass)){let f=c._fsQuad;c._fsQuad={render(){}},c.render(n,t.renderTarget2,t.renderTarget1),c._fsQuad=f}let l=o.filter(c=>c!==a).flatMap(nm);return sd(n,i,[{scene:e,target:r},{materials:l.filter(c=>!nd(c)),target:r},{materials:l.filter(nd),target:r,lights:e},{materials:a?nm(a):[],target:null},...s])}var fl=new W;function pi(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;fl.copy(t),fl[i]=0,fl.normalize();let c=.5*o/(o+a),f=1-fl.angleTo(n)/l;return Math.sign(fl[e])===1?f*c:a/(o+a)+c+c*(1-f)}var Q0=class n extends Ke{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new W,c=new W,f=new W(t,e,i).divideScalar(2).subScalar(r),m=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,g=m.length/6,_=new W,u=.5/o;for(let h=0,x=0;h<m.length;h+=3,x+=2)switch(l.fromArray(m,h),c.copy(l),c.x-=Math.sign(c.x)*u,c.y-=Math.sign(c.y)*u,c.z-=Math.sign(c.z)*u,c.normalize(),m[h+0]=f.x*Math.sign(l.x)+c.x*r,m[h+1]=f.y*Math.sign(l.y)+c.y*r,m[h+2]=f.z*Math.sign(l.z)+c.z*r,p[h+0]=c.x,p[h+1]=c.y,p[h+2]=c.z,Math.floor(h/g)){case 0:_.set(1,0,0),d[x+0]=pi(_,c,"z","y",r,i),d[x+1]=1-pi(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),d[x+0]=1-pi(_,c,"z","y",r,i),d[x+1]=1-pi(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),d[x+0]=1-pi(_,c,"x","z",r,t),d[x+1]=pi(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),d[x+0]=1-pi(_,c,"x","z",r,t),d[x+1]=1-pi(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),d[x+0]=1-pi(_,c,"x","y",r,t),d[x+1]=1-pi(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),d[x+0]=pi(_,c,"x","y",r,t),d[x+1]=1-pi(_,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var T=(n,t,e)=>new W(n,t,e),th=T(0,1,0),No=Bt,Uo=an,oe=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Pt=(n,t,e)=>n+(t-n)*e,K2=n=>{let t=oe(n);return t*t*t*(t*(t*6-15)+10)},qi=(n,t,e)=>K2((e-n)/(t-n)),qs=n=>t=>{if(t<=n[0][0])return n[0].slice(1);let e=n.length;if(t>=n[e-1][0])return n[e-1].slice(1);let i=0;for(;n[i+1][0]<t;)i++;let s=m=>n[oe(m,0,e-1)],[r,o,a,l]=[s(i-1),s(i),s(i+1),s(i+2)],c=a[0]-o[0],f=(t-o[0])/c;return o.slice(1).map((m,p)=>{let d=p+1,g=(a[d]-o[d])/c,_=o===r?g:(o[d]-r[d])/(o[0]-r[0]),u=l===a?g:(l[d]-a[d])/(l[0]-a[0]),h=(w,S)=>w*S<=0?0:2*w*S/(w+S),x=h(_,g)*c,y=h(g,u)*c,v=f*f,b=v*f;return(2*b-3*v+1)*o[d]+(b-2*v+f)*x+(3*v-2*b)*a[d]+(b-v)*y})};function j2(n,t,e=4){let i=[n[0]];for(let o=1;o<n.length-1;o++){let[a,l,c]=[n[o-1],n[o],n[o+1]],f=Math.hypot(a[0]-l[0],a[1]-l[1]),m=Math.hypot(c[0]-l[0],c[1]-l[1]),p=Math.min(Array.isArray(t)?t[o-1]:t,f*.49,m*.49);if(p<1e-4){i.push(l);continue}let d=[l[0]+(a[0]-l[0])/f*p,l[1]+(a[1]-l[1])/f*p],g=[l[0]+(c[0]-l[0])/m*p,l[1]+(c[1]-l[1])/m*p];for(let _=0;_<=e;_++){let u=_/e;i.push([0,1].map(h=>(1-u)*(1-u)*d[h]+2*u*(1-u)*l[h]+u*u*g[h]))}}i.push(n[n.length-1]);let s=[0];for(let o=1;o<i.length;o++)s.push(s[o-1]+Math.hypot(i[o][0]-i[o-1][0],i[o][1]-i[o-1][1]));let r=s[s.length-1];return o=>{let a=oe(o)*r,l=0;for(;l<s.length-2&&s[l+1]<a;)l++;let c=(a-s[l])/Math.max(1e-9,s[l+1]-s[l]);return[Pt(i[l][0],i[l+1][0],c),Pt(i[l][1],i[l+1][1],c)]}}function wr(n,t,e){let i=new Map;return(s,r)=>{let o=Math.round(s*2e3),a=i.get(o);a||i.set(o,a=j2(n(o/2e3),typeof t=="function"?t(s):t,e));let[l,c]=a(r);return T(s,c,l)}}var eh=(n,t,e)=>{let i=new fe;return i.setAttribute("position",new Xt(n,3)),t&&i.setAttribute("normal",new Xt(t,3)),i.setIndex(e),t||i.computeVertexNormals(),i},sm=n=>{let t=n.index?n.toNonIndexed():n;return t.computeVertexNormals(),t},rd={},rm=()=>rd,ei={low:!1},nh=class{constructor(t){this.name=t,this.items=new Map,this.side=1,this.bits=[],this.bit=null}one(t){let e=this.bit;return this.bit=e||this.newBit(),t(),this.bit=e,this}newBit(){let t={lo:[1e9,1e9,1e9],hi:[-1e9,-1e9,-1e9]};return this.bits.push(t),t}tag(t){return this.items=new Map([...this.items].map(([e,i])=>[`${e.split("|")[0]}|${t}`,i])),this}n(t,e=1){return rd[t]=(rd[t]||0)+e,this}add(t,e,i){let s=t;i&&(s=t.clone(),s.applyMatrix4(i)),s.attributes.normal||s.computeVertexNormals();let r=this.items.get(e);r||this.items.set(e,r={pos:[],nor:[],idx:[],own:[]});let o=r.pos.length/3,a=s.attributes.position.array;e==="screen"&&(r.uv??=[]).push(...s.attributes.uv.array);let l=s.attributes.normal.array,c=this.side;for(let h=0;h<a.length;h+=3)r.pos.push(a[h],a[h+1],a[h+2]*c),r.nor.push(l[h],l[h+1],l[h+2]*c);let f=this.bit||this.newBit();r.own.push([o,a.length/3,f]);for(let h=o*3;h<r.pos.length;h+=3)for(let x=0;x<3;x++){let y=r.pos[h+x];y<f.lo[x]&&(f.lo[x]=y),y>f.hi[x]&&(f.hi[x]=y)}let m=c<0!=(i?i.determinant()<0:!1),p=r.idx.length,d=[1e9,1e9,1e9],g=[-1e9,-1e9,-1e9];for(let h=0;h<a.length;h+=3)for(let x=0;x<3;x++)d[x]=Math.min(d[x],a[h+x]),g[x]=Math.max(g[x],a[h+x]);let _=s.index?s.index.array:null,u=_?_.length:a.length/3;for(let h=0;h<u;h+=3){let[x,y,v]=_?[_[h],_[h+1],_[h+2]]:[h,h+1,h+2];m?r.idx.push(o+x,o+v,o+y):r.idx.push(o+x,o+y,o+v)}return(r.pieces??=[]).push([Math.hypot(g[0]-d[0],g[1]-d[1],g[2]-d[2]),p,r.idx.length-p]),this}at(t,e,i,s=0,r=0,o=0){return new No().compose(T(t,e,i),new Uo().setFromEuler(new _n(s,r,o)),T(1,1,1))}box(t,e,i,s,r,o,a,l=0,c=0,f=0){return this.add(new Ke(e,i,s),t,this.at(r,o,a,l,c,f))}rbox(t,e,i,s,r,o,a,l,c=0,f=0,m=0){return this.add(ei.low&&(r<.04||Math.max(e,i,s)<.5)?new Ke(e,i,s):new Q0(e,i,s,ei.low||r<=.006?1:2,Math.min(r,e*.49,i*.49,s*.49)),t,this.at(o,a,l,c,f,m))}cyl(t,e,i,s,r=s,o=16,a=!1){if(ei.low&&Math.max(s,r)<.009)return this;let l=ei.low?Math.max(5,Math.round(o*.5)):o,c=i.clone().sub(e),f=new No().compose(e.clone().add(i).multiplyScalar(.5),new Uo().setFromUnitVectors(th,c.clone().normalize()),T(1,1,1));return this.add(new On(r,s,c.length(),l,1,a),t,f)}tube(t,e,i,s=0,r=6){let o=new fo(e.map(a=>a.isVector3?a:T(...a)),!1,"centripetal");return this.add(new Ba(o,ei.low?Math.max(3,Math.round((s||e.length*5)*.4)):s||e.length*5,i,ei.low?4:r,!1),t)}lathe(t,e,i,s,r=32){let o=ei.low?Math.max(8,Math.round(r*.5)):r,a=new Ua(e.map(([l,c])=>new gt(Math.max(c,1e-4),l)),o);return this.add(Q2(a,.6),t,new No().compose(i,new Uo().setFromUnitVectors(th,s.clone().normalize()),T(1,1,1)))}torus(t,e,i,s,r,o=32,a=8,l=Math.PI*2){let c=ei.low?Math.max(8,Math.round(o*.5)):o,f=ei.low?4:a;return this.add(new Oa(e,i,f,c,l),t,new No().compose(s,new Uo().setFromUnitVectors(T(0,0,1),r.clone().normalize()),T(1,1,1)))}ball(t,e,i,s,r,o=12){let a=ei.low?Math.max(5,Math.round(o*.5)):o;return this.add(new Ai(e,a,Math.ceil(a*.7)),t,this.at(i,s,r))}bolts(t,e,i,s,r,o=.008,a=.012,l=0){if(ei.low)return this;let c=new Uo().setFromUnitVectors(th,i.clone().normalize()),f=new On(o,o,a,6);return this.one(()=>{for(let m=0;m<r;m++){let p=l+m/r*Math.PI*2;this.add(f,t,new No().compose(T(Math.cos(p)*s,a/2,Math.sin(p)*s).applyQuaternion(c).add(e),c,T(1,1,1)))}})}gear(t,e,i,s,r,o,a=1,l=.3){let c=[],f=[],m=Math.min(.09*s,Math.PI*s/r),p=r*4,d=(g,_,u)=>{for(let h=0;h<p;h++){let x=h/p*Math.PI*2,y=u??(h%4<2?s+m*.5:s-m*.5);c.push(Math.cos(x)*y*_,g,Math.sin(x)*y*_)}};d(-o/2,1),d(o/2,a),d(o/2,1,s*l),d(-o/2,1,s*l);for(let g=0;g<4;g++)for(let _=0;_<p;_++){let[u,h,x,y]=[g*p+_,g*p+(_+1)%p,(g+1)%4*p+_,(g+1)%4*p+(_+1)%p];f.push(u,x,h,h,x,y)}return this.add(sm(eh(c,null,f)),t,new No().compose(e,new Uo().setFromUnitVectors(th,i.clone().normalize()),T(1,1,1)))}plate(t,e,i,s,r,o=0){let a=new zi(e.map(([f,m])=>new gt(f,m)));for(let f of i)a.holes.push(new xr(f.map(([m,p])=>new gt(m,p))));let l=new ms(a,{depth:s,bevelEnabled:o>0,bevelThickness:o,bevelSize:o,bevelOffset:-o,bevelSegments:1,curveSegments:6}),c=l.attributes.position;for(let f=0;f<c.count;f++)c.setZ(f,c.getZ(f)-s+r(c.getX(f),c.getY(f)));return l.computeVertexNormals(),this.add(l,t)}shell(...t){return this.one(()=>this.skin(...t))}skin(t,e,i,s,r,o,a,l,c,f,m=!1,p=e){let d=[],g=[];for(let x=0;x<=o;x++)for(let y=0;y<=c;y++){let v=Pt(s,r,x/o),b=Pt(a,l,y/c),w=i(v,b),S=i(v+.002,b).sub(i(v-.002,b)),M=i(v,Math.min(1,b+.002)).sub(i(v,Math.max(0,b-.002))),E=S.cross(M);E.lengthSq()<1e-16?E.copy(g[g.length-1]||T(0,1,0)):(E.normalize(),m&&E.negate()),d.push(w),g.push(E)}let u=c+1,h=(x,y)=>{let v=[],b=[],w=[];d.forEach((S,M)=>{let E=S.clone().addScaledVector(g[M],x);v.push(E.x,E.y,E.z),b.push(g[M].x*y,g[M].y*y,g[M].z*y)});for(let S=0;S<o;S++)for(let M=0;M<c;M++){let[E,A,C,P]=[S*u+M,S*u+M+1,(S+1)*u+M,(S+1)*u+M+1];y>0!==m?w.push(E,C,A,A,C,P):w.push(E,A,C,A,P,C)}return eh(v,b,w)};if(this.add(h(0,1),t),f>0){this.add(h(-f,-1),e);let x=v=>{let b=[],w=[];v.forEach(M=>{let E=d[M].clone().addScaledVector(g[M],-f);b.push(d[M].x,d[M].y,d[M].z,E.x,E.y,E.z)});for(let M=0;M<v.length-1;M++)w.push(2*M,2*M+1,2*M+2,2*M+1,2*M+3,2*M+2,2*M,2*M+2,2*M+1,2*M+1,2*M+2,2*M+3);let S=new fe;S.setAttribute("position",new Xt(b,3)),S.setIndex(w),this.add(sm(S),p)},y=(v,b)=>Array.from({length:v},(w,S)=>b(S));x(y(o+1,v=>v*u)),x(y(o+1,v=>v*u+c)),x(y(c+1,v=>v)),x(y(c+1,v=>o*u+v))}return this}frame(t,e,i,s,r,o,a,l=.008,c=.012,f=!0,m=T(1,0,0)){let p=[],d=[],g=e(i,.5*(s+r));g.z*=.1,g.y=(e(i,s).y+e(i,r).y)/2;for(let S=0;S<=o;S++){let M=Pt(s,r,S/o),E=e(i,M),C=e(i,Math.min(1,M+.004)).sub(e(i,Math.max(0,M-.004))).normalize().cross(m);C.dot(g.clone().sub(E))<0&&C.negate(),p.push(E.clone().addScaledVector(C,c)),d.push(E.clone().addScaledVector(C,c+a))}let _=[],u=(...S)=>{for(let M of S)_.push(M.x,M.y,M.z)},h=(S,M,E,A)=>{u(S,M,E),u(M,A,E)};for(let S=0;S<o;S++){let[M,E,A,C]=[p[S],p[S+1],d[S],d[S+1]];for(let B of[-1,1]){let I=m.clone().multiplyScalar(B*l/2),[D,k,V,X]=[M,E,A,C].map(U=>U.clone().add(I));if(f&&S%2===0){let U=D.clone().add(k).add(V).add(X).multiplyScalar(.25),O=k.clone().sub(D),H=V.clone().sub(D),q=Math.min(O.length(),H.length())*.3;O.normalize(),H.normalize();let lt=(wt,j)=>wt.clone().add(j).multiplyScalar(.5),yt=[lt(k,X),X,lt(X,V),V,lt(V,D),D,lt(D,k),k],St=yt.map((wt,j)=>{let F=j/8*Math.PI*2;return U.clone().addScaledVector(O,Math.cos(F)*q).addScaledVector(H,Math.sin(F)*q)});for(let wt=0;wt<8;wt++)h(yt[wt],yt[(wt+1)%8],St[wt],St[(wt+1)%8])}else h(D,k,V,X)}let P=m.clone().multiplyScalar(.018);h(A.clone().sub(P),C.clone().sub(P),A.clone().add(P),C.clone().add(P))}let x=_.length/3,y=new fe;y.setAttribute("position",new Xt(_,3)),y.computeVertexNormals();let v=Array.from(y.attributes.normal.array),b=Array.from({length:x},(S,M)=>M),w=b.map((S,M)=>x+(M%3===1?M+1:M%3===2?M-1:M));return this.add(eh([..._,..._],[...v,...v.map(S=>-S)],[...b,...w]),t)}stringer(t,e,i,s,r,o,a=.016,l=.02){let c=[];for(let f=0;f<=o;f++){let m=Pt(s,r,f/o),p=e(m,i),d=e(m+.01,i).sub(e(m-.01,i)).cross(e(m,Math.min(1,i+.01)).sub(e(m,Math.max(0,i-.01)))).normalize();d.dot(T(p.x,(e(m,0).y+e(m,1).y)/2,0).sub(p))<0&&d.negate(),c.push(p.addScaledVector(d,l))}return this.one(()=>{for(let f=0;f<o;f++)this.cyl(t,c[f],c[f+1],a*.7,a*.7,4,!0)})}};function Q2(n,t){let e=n.toNonIndexed(),i=e.attributes.position,s=e.attributes.normal,r=T(),o=T(),a=T(),l=T(),c=T();for(let f=0;f<i.count;f+=3)if(r.fromBufferAttribute(i,f),o.fromBufferAttribute(i,f+1),a.fromBufferAttribute(i,f+2),l.copy(o).sub(r).cross(a.clone().sub(r)),!(l.lengthSq()<1e-18)){l.normalize();for(let m=0;m<3;m++){if(c.fromBufferAttribute(s,f+m),c.dot(l)>Math.cos(t*.5))continue;let p=i.getX(f+m),d=i.getZ(f+m),g=Math.hypot(p,d),_=Math.sqrt(Math.max(0,1-l.y*l.y)),u=r.x+o.x+a.x,h=r.z+o.z+a.z,x=l.x*u+l.z*h<0?-1:1;g>.001?c.set(p/g*_*x,l.y,d/g*_*x):c.copy(l),s.setXYZ(f+m,c.x,c.y,c.z)}}return e}var Fo=.64;function tb(n){let t=n.bits;if(!t.length)return;let e=[1e9,1e9,1e9],i=[-1e9,-1e9,-1e9],s=0,r=null;for(let f of t){f.c=[0,1,2].map(m=>(f.lo[m]+f.hi[m])/2),f.r=Math.hypot(...[0,1,2].map(m=>f.hi[m]-f.lo[m])),f.r>s&&(s=f.r,r=f);for(let m=0;m<3;m++)e[m]=Math.min(e[m],f.lo[m]),i[m]=Math.max(i[m],f.hi[m])}let o=[0,1,2].map(f=>(e[f]+i[f])/2),a=Math.max(...[0,1,2].map(f=>i[f]-e[f])),l=[...n.items.keys()].some(f=>/^skin/.test(f))&&s>a*.55,c=Math.min(.55,.6/a);t.forEach((f,m)=>{let p;if(l)if(f===r||f.r>s*.6)p=[0,0,0];else{let g=Math.abs(o[2])>.12?[0,0,Math.sign(o[2])]:[0,o[1]>1.6?1:-1,0],_=.16+.2*oe(1-f.r/.4)+.05*(m*.618%1);p=g.map(u=>u*_)}else p=[0,1,2].map(g=>(f.c[g]-o[g])*c);let d=Math.hypot(...p);f.d=d>Fo?p.map(g=>g*Fo/d):p})}function om(n,t){tb(n);let e=new Un;e.name=n.name;for(let[i,s]of n.items){let r=s.pos.length/3>65535,o=(s.pieces||[]).slice().sort((p,d)=>d[0]-p[0]),a=[],l=[];for(let[p,d,g]of o){for(let _=d;_<d+g;_++)a.push(s.idx[_]);l.push([p,a.length])}let c=eh(s.pos,s.nor,new pn(r?new Uint32Array(a):new Uint16Array(a),1)),f=new Int8Array(s.pos.length/3*4);for(let[p,d,g]of s.own)for(let _=p;_<p+d;_++)for(let u=0;u<3;u++)f[_*4+u]=Math.round(g.d[u]/Fo*127);c.setAttribute("aOut",new pn(f,4,!0)),s.uv&&c.setAttribute("uv",new Xt(s.uv,2));let m=new Ee(c,t(i));m.userData.key=i,m.userData.lod=l,m.castShadow=m.receiveShadow=!0,e.add(m)}return e}var od=2.5,eb=[[/^turret[PS]/,[-.5,0,.35],[-.95,-.1,.6],.04],[/^optics/,[-.3,0,.1],[-1.35,0,.12],.2],[/^turretMid/,[-.6,0,0],[-.1,-.35,0],.22],[/^pnvs/,[0,.4,0],[-.9,.6,0],.02],[/^noseYoke/,[-.4,0,0],[-.4,.75,0],.1],[/^nose[PS]/,[0,0,.6],[-.5,.1,.9],.06],[/^noseBelly/,[0,-.5,0],[-.4,-.8,0],.04],[/^noseBay/,[-.2,.2,0],[-.25,.35,0],.3],[/^canopyTop/,[0,.8,0],[-.5,1.5,0],0],[/^canopyDoorF/,[0,.2,.8],[-.5,1,1.9],0],[/^canopyDoorR/,[0,.2,.8],[.25,1.15,1.9],.02],[/^canopyP/,[0,.1,.6],[-.2,.9,1],.05],[/^canopyS/,[0,.1,-.6],[-.2,.9,-1],.05],[/^seat_front/,[0,.8,0],[-.3,.75,0],.28],[/^seat_rear/,[0,.8,0],[0,.75,0],.3],[/^panel_front/,[0,.6,0],[-.75,.5,0],.22],[/^panel_rear/,[0,.6,0],[-.4,.3,0],.25],[/^screenWall/,[0,.5,0],[-.15,.05,0],.32],[/^sidewall/,[0,0,.3],[0,.3,.55],.2],[/^cockpitFront/,[0,.3,0],[-.45,.25,0],.25],[/^bulkhead/,[0,.35,0],[.1,.15,0],.35],[/^cheek[PS]/,[0,0,.7],[-.45,-1.65,1.9],0],[/^cheekAft/,[0,0,.7],[.35,-1.7,1.7],.02],[/^fittings/,[0,0,.9],[-.3,-1.3,2.2],0],[/^rack/,[0,0,.5],[-.15,-1.25,1.1],.14],[/^hull_tub/,[0,0,.5],[-.15,-.85,.6],.12],[/^hull_mid/,[0,0,.5],[0,-.95,.75],.12],[/^hull_aft/,[0,0,.5],[.35,-.95,.7],.1],[/^hull_boomA/,[0,0,.5],[.8,-.75,.6],.08],[/^hull_boomB/,[0,0,.5],[1.3,-.65,.5],.06],[/^belly_(tub|mid)/,[0,-.6,0],[0,-1.6,0],.06],[/^belly_aft/,[0,-.6,0],[.35,-1.5,0],.05],[/^belly_boomA/,[0,-.5,0],[.8,-1.15,0],.04],[/^belly_boomB/,[0,-.5,0],[1.3,-1,0],.03],[/^houseA/,[0,.25,.6],[0,1.35,1.15],.02],[/^houseB/,[0,.3,.6],[.5,1.35,1],.04],[/^spineA/,[0,.5,.15],[.85,1.05,.5],.04],[/^spineB/,[0,.5,.15],[1.35,.95,.45],.06],[/^houseBoot/,[0,.4,0],[0,1.15,0],.1],[/^roofFit/,[0,.5,0],[-.1,1.45,0],0],[/^frames(Fwd|Mid)/,[0,0,0],[0,0,0],.3],[/^framesBoom/,[.2,0,0],[.6,0,0],.15],[/^canopyRail/,[0,0,0],[0,.12,0],.3],[/^cowl/,[0,.5,.3],[.3,1.3,2.1],0],[/^nac/,[0,0,.4],[.1,0,.6],.16],[/^exh/,[.6,0,0],[1.1,0,1],.04],[/^ngbFair/,[-.5,0,0],[-1,.15,1.9],0],[/^ngb/,[-.5,0,.1],[-.35,.1,2.2],.18],[/^engA/,[0,0,.9],[-.55,.1,1.6],.22],[/^core/,[0,0,.9],[-.1,.45,1.6],.28],[/^engB/,[0,0,.9],[.1,.1,1.6],.24],[/^pturb/,[0,0,.9],[.5,.45,1.6],.28],[/^engC/,[0,0,.9],[.8,.1,1.6],.26],[/^input/,[0,0,.3],[0,.6,.75],.3],[/^mgbDoor/,[0,.2,.4],[0,.6,.9],.2],[/^mgb/,[0,.55,0],[0,.3,0],.3],[/^struts/,[0,.2,0],[0,.15,0],.38],[/^g(Combine|Pin|Planet|Carrier|Ring)/,[0,.55,0],[0,.3,0],.3],[/^swashFixed/,[0,.5,0],[0,.95,0],.16],[/^swash(Rod|Crank|Servo)/,[0,.45,0],[0,.72,0],.2],[/^swashTurn/,[0,.5,0],[0,1.2,0],.15],[/^mast/,[0,.5,0],[0,.85,0],.2],[/^link/,[0,.5,0],[0,1.45,0],.14],[/^(hub$|arm|damper|blade)/,[0,.6,0],[0,1.5,0],.1],[/^hubTop/,[0,.6,0],[0,1.8,0],.08],[/^derot/,[0,.7,0],[0,2,0],.06],[/^radar/,[0,.7,0],[0,2.55,0],.04],[/^radomeP/,[0,.7,0],[0,2.9,1.1],0],[/^radomeS/,[0,.7,0],[0,2.9,-1.1],0],[/^tshaft(\d)/,[0,.45,0],[0,.5,0],.28],[/^brake/,[0,.45,0],[.1,.45,0],.26],[/^igb/,[.1,.4,0],[1.05,.35,.3],.22],[/^finShaft/,[.2,0,.5],[1.3,.2,.55],.2],[/^tgbFair/,[0,0,.5],[1.1,.5,1.2],0],[/^tgb/,[0,0,.4],[1.5,.3,.5],.16],[/^tail(Mast|Crank|Rod)/,[0,0,.5],[1.5,.3,.7],.12],[/^tailRing/,[0,0,.55],[1.5,.3,.85],.11],[/^tailSwash/,[0,0,.6],[1.5,.3,1],.1],[/^tailLink/,[0,0,.65],[1.5,.3,1.1],.08],[/^tail(Blade|Fork)0/,[0,0,.7],[1.5,.3,1.3],.06],[/^tail(Blade|Fork)1/,[0,0,.8],[1.5,.3,1.7],.04],[/^finP/,[0,0,.5],[1.45,.2,.35],.05],[/^finS/,[0,0,-.5],[1.45,.2,-.4],.05],[/^fin$/,[.3,0,0],[1.15,.2,0],.18],[/^boomEnd/,[.4,0,0],[1.2,0,0],.12],[/^stabTop/,[.5,.2,0],[1.2,.15,.1],0],[/^stab(Hinge|Jack)/,[.4,-.05,0],[1.2,-.15,0],.08],[/^stab$/,[.5,0,0],[1.2,-.35,0],.04],[/^tailGear/,[0,-.3,0],[1.3,-.65,0],.08],[/^wingTop/,[0,.4,.4],[.15,0,1.7],0],[/^wingRibs/,[0,0,.8],[.15,-.1,1.2],.08],[/^wing/,[0,0,.8],[.15,-.5,1.2],.06],[/^store/,[0,-.45,0],[.15,-.95,1.9],0],[/^gear/,[0,-.45,.2],[.1,-1.1,1],.06],[/^gun/,[0,-.5,0],[-.7,-1.2,0],.04],[/^fuelF/,[0,-.7,0],[-.25,-.3,0],.3],[/^magazine/,[0,-.7,0],[0,-.35,0],.3],[/^fuelA/,[0,-.7,0],[.3,-.3,0],.3],[/^aftBay/,[0,0,.35],[.5,0,.1],.3],[/^apu/,[0,.5,-.1],[.3,.5,-.2],.28],[/^coolers/,[0,.5,.1],[.35,.45,.2],.26],[/^controls/,[0,.4,0],[-.4,.5,.2],.26]];function ad(n){if(n.follow)return ad(n.follow);let t=n.name&&eb.find(([o])=>o.test(n.name));if(!t)return{a:n.exv.clone().multiplyScalar(.5),b:n.exv.clone().multiplyScalar(.7),at:.1};let e=/S$/.test(n.name)&&!/^canopyS|^finS|^radomeS/.test(n.name)?-1:1,i=([o,a,l])=>T(o,a,l*e),s=/^tshaft(\d)/.exec(n.name),r=i(t[2]);return s&&(r.x+=.35*Number(s[1])),{a:i(t[1]),b:r,at:t[3]}}var ld=(n,t,e)=>{let i=(t-n.at)/.6;return e.copy(n.a).multiplyScalar(qi(0,.62,i)).addScaledVector(n.b,qi(.3,1,i))},am=(n,t)=>qi(.35,1,(t-n.at)/.6);function lm(n){let t=n.filter(a=>a.name&&!/^(g[A-Z]|blade|tailBlade|fittings|canopyRail|frames)/.test(a.name)&&a.path.a.length()+a.path.b.length()>.5&&!a.twin),e=new fe,i=new Float32Array(t.length*6),s=new Float32Array(t.length*2);e.setAttribute("position",new pn(i,3)),e.setAttribute("lineDistance",new pn(s,1));let r=new Ha({color:"#4c524e",dashSize:.07,gapSize:.05,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),o=new gr(e,r);return o.frustumCulled=!1,o.visible=!1,o.renderOrder=4,{o,update(a){o.visible=a>.02,o.visible&&(r.opacity=.75*qi(.05,.4,a),t.forEach((l,c)=>{let f=l.mid,m=l.off;i.set([f.x,f.y,f.z,f.x+m.x,f.y+m.y,f.z+m.z],c*6),s[c*2]=0,s[c*2+1]=m.length()}),e.attributes.position.needsUpdate=e.attributes.lineDistance.needsUpdate=!0)}}}var ih=n=>{let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}};var cd=(n,t,e)=>new Bt().makeTranslation(n,t,0).multiply(new Bt().makeRotationZ(e)).multiply(new Bt().makeTranslation(-n,-t,0)),um=n=>n>0?1:0,cm=n=>t=>cd(...Ye[n].pivot,Vr(Ye[n],t.gear.x[n]).turn),dm=Ye.map(n=>Vr(n,n.xs).lean),nb=n=>t=>cd(...Ye[n].top,Vr(Ye[n],t.gear.x[n]).lean-dm[n]),ib=n=>t=>{let e=Vr(Ye[n],t.gear.x[n]),i=Ye[n].lug;return new Bt().makeTranslation(e.lug[0]-i[0],e.lug[1]-i[1],0).multiply(cd(...i,e.lean-dm[n]))};function hm(n,t,e,i){let s=r=>[[r*i-.006,e],[r*i-.004,e-.008],[r*i+.004,e-.008],[r*i+.006,e]];n.lathe("tyre",[[-i/2+.006,e*.56],[-i/2-.002,e*.68],[-i/2,e*.8],[-i*.455,e*.9],[-i*.37,e*.965],[-i*.28,e*.996],...[-.18,-.06,.06,.18].flatMap(s),[i*.28,e*.996],[i*.37,e*.965],[i*.455,e*.9],[i/2,e*.8],[i/2+.002,e*.68],[i/2-.006,e*.56],[i*.36,e*.52]],t,T(0,0,1),56),n.lathe("strut",[[-i*.46,0],[-i*.46,e*.5],[-i*.5,e*.58],[-i*.42,e*.585],[i*.4,e*.56],[i*.47,e*.585],[i*.47,e*.54],[i*.36,e*.48],[i*.2,e*.4],[i*.22,e*.2],[i*.4,e*.17],[i*.42,0]],t,T(0,0,1),32),n.bolts("steel",T(t.x,t.y,t.z+i*.21),T(0,0,1),e*.31,8,.011,.014);for(let r=0;r<6;r++){let o=r*1.047+.3;n.cyl("dark",T(t.x+Math.cos(o)*e*.43,t.y+Math.sin(o)*e*.43,t.z+i*.27),T(t.x+Math.cos(o)*e*.43,t.y+Math.sin(o)*e*.43,t.z+i*.285),e*.05,e*.05,8)}n.cyl("brass",T(t.x+e*.47,t.y+.03,t.z+i*.4),T(t.x+e*.5,t.y+.035,t.z+i*.49),.005,.004,6)}function Oo(n,t,e,i,[s,r],[o,a],l=8){let c=i.clone().sub(e).normalize(),f=T(-c.y,c.x,0).normalize(),m=c.clone().cross(f).normalize(),p=(d,g)=>{let _=g*Math.PI*2,u=Math.cos(_),h=Math.sin(_);return e.clone().lerp(i,d).addScaledVector(f,Pt(s,o,d)*Math.sign(u)*Math.abs(u)**.45).addScaledVector(m,Pt(r,a,d)*Math.sign(h)*Math.abs(h)**.45)};n.one(()=>{n.skin(t,t,p,0,1,l,0,1,24,0,!0);for(let[d,g]of[[0,e],[1,i]])n.skin(t,t,(_,u)=>p(d,u).lerp(g,_),0,1,1,0,1,24,0,d===0)})}function fm(n){for(let t of[1,-1])n(`gear${t>0?"P":"S"}`,{local:cm(um(t)),ex:[0,-.35,.55*t]},e=>{e.side=t;let i=Ye[0],[s,r]=i.pivot,o=T(i.axle[0],i.axle[1],1.015),[a,l]=i.lug;hm(e,o,.325,.21);let c=(m,p=0,d=0)=>{let g=Math.atan2(o.y-r,o.x-s);return T(Pt(s,o.x,m)-Math.sin(g)*p,Pt(r,o.y,m)+Math.cos(g)*p,Pt(.7,.855,m)+d)};e.cyl("strut",T(s,r,.55),T(s,r,.79),.092,.092,24),e.bolts("steel",T(s,r,.79),T(0,0,1),.06,8,.009,.01),Oo(e,"strut",c(.02),c(.56),[.088,.058],[.074,.05]),Oo(e,"strut",c(.56),c(.97),[.074,.05],[.052,.04]);for(let m of[.2,.44])Oo(e,"strut",c(m),c(m+.025),[.095,.064],[.092,.062],1);for(let m of[.055,-.055]){let p=[c(.5,.05),c(.75,.04),T(a+.05,l+.005,0),T(a+.025,l+.045,0),T(a-.02,l+.045,0)].map(d=>[d.x,d.y]);e.plate("strut",p,[],.016,()=>.795+m+(m>0?.016:0),.003)}e.cyl("steel",T(a,l,.725),T(a,l,.872),.02,.02,14),e.bolts("steel",T(a,l,.868),T(0,0,1),0,1,.026,.014),e.cyl("strut",T(a,l,.725),T(a,l,.718),.03,.03,12),e.n("gear pins",1),e.cyl("strut",T(o.x-.02,o.y+.01,.79),T(o.x,o.y,.95),.06,.048,18),e.lathe("steel",[[0,.06],[0,.15],[.014,.15],[.014,.06]],T(o.x,o.y,.894),T(0,0,1),36),e.rbox("strut",.12,.12,.075,.018,o.x-.1,o.y+.085,.9,0,0,.6);for(let m of[-.03,.03])e.cyl("steel",T(o.x-.1+m,o.y+.085-m,.86),T(o.x-.1+m,o.y+.085-m,.848),.016,.016,10);e.n("brake calipers"),e.tube("strut",[[o.x-.04,o.y,.8],[o.x-.01,o.y-.005,.74],[o.x,o.y+.015,.7],[o.x+.02,o.y+.045,.69]],.018,12),e.torus("strut",.026,.009,T(o.x+.02,o.y-.03,.74),T(.2,0,1),16,6),Oo(e,"strut",c(.74,-.03,0),T(3.47,.21,.82),[.03,.02],[.016,.012],3),e.cyl("steel",c(.73,-.035,-.04),c(.73,-.035,.05),.015,.015,10),e.tube("strut",[[3.55,.59,.85],[3.6,.615,.96],[3.68,.62,1.09],[3.9,.62,1.11]],.014,16),e.tube("strut",[[3.56,.555,.85],[3.68,.58,.97],[3.79,.6,1.05]],.012,12);let f=(m,p,d)=>e.tube(d,[...[.14,.3,.46,.62,.78,.92].map(g=>{let _=c(g,m,-Pt(.066,.05,g));return[_.x,_.y,_.z]}),[o.x-.1,o.y+.085,.855]],p,24);f(.03,.01,"hose"),f(.005,.007,"line");for(let m of[.18,.36,.66]){let p=c(m,.018,-Pt(.066,.05,m));e.rbox("steel",.022,.062,.022,.004,p.x,p.y,p.z,0,0,-.73)}e.n("brake hoses",2),e.n("gear clips",3),e.n("steps")});n("tailGear",{local:cm(2),ex:[1.2,-.4,0]},t=>{let e=Ye[2],[i,s]=e.pivot,r=T(e.axle[0],e.axle[1],0),[o,a]=e.lug;hm(t,r,.195,.13);for(let l of[.1,-.1])Oo(t,"strut",T(r.x,r.y,l),T(14.3,.46,l*.8),[.028,.012],[.04,.014],4),t.cyl("steel",T(r.x,r.y,l),T(r.x,r.y,l*1.3),.026,.02,12);t.cyl("strut",T(r.x,r.y,.12),T(r.x,r.y,-.12),.02,.02,10),t.rbox("strut",.11,.05,.2,.015,14.29,.47,0,0,0,-.5),t.cyl("strut",T(14.29,.44,0),T(14.25,.58,0),.05,.045,16),t.torus("steel",.05,.008,T(14.275,.5,0),T(-.28,.96,0),18,6),Oo(t,"strut",T(i,s,0),T(14.24,.55,0),[.058,.07],[.045,.045]),t.cyl("strut",T(i,s,.1),T(i,s,-.1),.05,.05,16);for(let l of[.04,-.04])t.plate("strut",[[o-.07,a-.03],[o+.05,a-.05],[o+.03,a+.025],[o-.025,a+.03]],[],.012,()=>l+.006,.002);t.cyl("steel",T(o,a,.06),T(o,a,-.06),.013,.013,10),t.tube("hose",[[13.85,.66,.05],[14.02,.62,.07],[14.2,.56,.055]],.007,12),t.cyl("steel",T(14.33,.5,0),T(14.36,.56,0),.012,.012,8),t.rbox("strut",.14,.03,.1,.01,14.33,.478,0),t.cyl("strut",T(14.36,.48,0),T(14.345,.65,0),.042,.038,18);for(let l of[.53,.62])t.cyl("strut",T(14.357,l,0),T(14.355,l+.016,0),.049,.049,18);t.rbox("strut",.07,.06,.05,.008,14.36,.55,.055),t.cyl("steel",T(14.38,.55,.06),T(14.465,.5,.06),.009,.009,8),t.cyl("steel",T(14.345,.64,0),T(14.343,.69,0),.016,.012,10),t.tube("hose",[[14.35,.64,.035],[14.4,.68,.05],[14.41,.6,.05],[14.385,.555,.07]],.006,16),t.n("tail wheel lock"),t.n("strut links",2),t.n("gear pins",1)})}function pm(n){let t=(e,i,s,r,o,a,{r:l,from:c,end:f,mouth:m})=>{let p=Ye[i],d=T(p.top[0],p.top[1],o),g=T(p.lug[0],p.lug[1],a),_=h=>d.clone().lerp(g,h),u=g.clone().sub(d).normalize();n(`${e}`,{local:nb(i),ex:r},h=>{h.side=s,h.cyl("strut",_(c),_(f),l,l,24),h.lathe("strut",[[-.02,l],[-.02,l*1.16],[.03,l*1.2],[.036,l*1.02],[.05,l*.98],[.052,l*.7]],_(f),u,26);for(let y of m)h.torus("strut",l*1.01,l*.12,_(y),u,22,6);let x=_(Pt(c,f,.35));h.rbox("steel",.028,.034,.028,.005,x.x-l*1.05,x.y,x.z),h.cyl("brass",T(x.x-l*1.05-.012,x.y,x.z),T(x.x-l*1.05-.034,x.y+.006,x.z),.006,.005,8),h.n("strut valves")}),n(`${e}Rod`,{local:ib(i),ex:[r[0],r[1]-.1,r[2]]},h=>{h.side=s,h.cyl("steel",_(f-(i===2?.2:.12)),_(.955),l*.66,l*.66,22),h.lathe("strut",[[0,l*.66],[0,l*.8],[.03,l*.82],[.045,l*.5]],_(.93),u,18),h.torus("strut",l*.5,l*.2,g,T(0,0,1),20,8)})};for(let e of[1,-1])t(`gearStrut${e>0?"P":"S"}`,um(e),e,[.1,-.2,.75*e],.765,.795,{r:.052,from:.47,end:.8,mouth:[.52,.64,.72]});t("tailGearStrut",2,1,[1.1,.1,0],0,0,{r:.036,from:.08,end:.62,mouth:[.3,.5]})}function mm(n){let t=[["gearS",0],["gearP",1],["tailGear",2]].map(([e,i])=>{let r=n[e].g.children.find(a=>a.userData.key==="tyre").geometry.attributes.position,o=new Zn().setFromBufferAttribute(r);return{i,a:r,rest:r.array.slice(),z:(o.min.z+o.max.z)/2,w:(o.max.z-o.min.z)/2,d:0,u:[0,1,0]}});return(e,i=0,s=0,r=1)=>{for(let o of t){let a=Ye[o.i],l=Math.round((e.d[o.i]||0)*r*4e3)/4e3,c=i+Vr(a,e.x[o.i]).turn,f=[Math.sin(c),Math.cos(c)*Math.cos(s),-Math.cos(c)*Math.sin(s)];if(l===o.d&&(!l||Math.abs(f[0]-o.u[0])+Math.abs(f[2]-o.u[2])<.002))continue;o.d=l,o.u=f;let m=o.a.array,p=o.rest,d=-(a.r-l),g=a.r*.62;for(let _=0;_<m.length;_+=3){let u=p[_]-a.axle[0],h=p[_+1]-a.axle[1],x=p[_+2]-o.z,y=u*f[0]+h*f[1]+x*f[2];if(l&&y<d+g){let v=Math.min(1,1-(y-d)/g),b=1+.42*l*v*v/o.w;if(y<d){let w=d-y;u+=f[0]*w,h+=f[1]*w,x+=f[2]*w}x*=b}m[_]=u+a.axle[0],m[_+1]=h+a.axle[1],m[_+2]=x+o.z}o.a.needsUpdate=!0}}}var Er=Math.PI/180,Xs=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),sh=(n,t,e)=>n+(t-n)*e,pl=(n,t,e)=>{let i=Xs((e-n)/(t-n));return i*i*(3-2*i)},he={hinge:.3,horn:[.3,-.06,.285],foot:[.3,.285],star:-.4,droop:1.8*Er,sag:.48,I:5630/4};he.R=Math.hypot(...he.foot);he.ahead=Math.atan2(...he.foot);he.link=Math.hypot(he.horn[0]-he.foot[0],he.horn[1]-he.star,he.horn[2]-he.foot[1]);function sb(n){let t=n.rotor/60*2*Math.PI,e=1.5*he.I/ce.R,i=.7*ce.R*Math.max(0,n.lift)*ce.weight/4;return{cone:Math.max(-he.droop,(i-e*9.80665)/(he.I*t*t+1)),bend:-he.sag/(1+(t/5)**2)+.12*Xs(n.lift,0,1.5)*pl(10,30,t)}}var ud=(n,t)=>{let[e,i,s]=he.horn,r=Math.cos(n),o=Math.sin(n),a=Math.cos(t),l=Math.sin(t),c=e*o+i*r,f=s-he.hinge;return[e*r-i*o,c*a+f*l,he.hinge-c*l+f*a]};function rb(n,t,e,i=0){let s=ud(n,i),r=(s[0]-he.foot[0])**2+(s[2]-he.foot[1])**2,o=he.ahead,a=he.horn[0]/he.R;return{y:s[1]-Math.sqrt(he.link**2-r),P:a*(t*Math.sin(o)-e*Math.cos(o)),Q:a*(t*Math.cos(o)+e*Math.sin(o))}}function rh(n,t,e,i=0){let s=Math.hypot(n.P,n.Q),r=e*Math.sin(t),o=e*Math.cos(t);if(s<1e-9)return[r,n.y+i,o];let a=Math.atan(s),l=n.P/s,c=n.Q/s,f=r*l+o*c,m=Math.cos(a),p=Math.sin(a);return[r+l*(f*(m-1)-i*p),n.y+f*p+i*m,o+c*(f*(m-1)-i*p)]}function ob(n,t,e){let i=rh(n,t+he.ahead,he.R),s=Math.cos(t),r=Math.sin(t),o=[i[0]*s-i[2]*r,i[1],i[0]*r+i[2]*s],a=c=>{let f=ud(c,e);return Math.hypot(f[0]-o[0],f[1]-o[1],f[2]-o[2])-he.link},l=(n.y-he.star+i[1]-n.y)/he.horn[0];for(let c=0;c<6;c++){let f=a(l),m=(a(l+1e-4)-f)/1e-4;if(Math.abs(m)<1e-4||(l-=f/m,Math.abs(f)<1e-9))break}return{pitch:l,flap:e,foot:o,horn:ud(l,e)}}function xm(n,t){let e=sb(n),i=n.lean||{},s=pl(15,55,n.nr),r=(i.f||0)*s,o=(i.r||0)*s,a=rb((n.pitch||0)*Er,i.cf??r,i.cr??o,e.cone);return{...e,w:a,a:t,f:r,r:o,blades:[0,1,2,3].map(l=>{let c=t+l*Math.PI/2;return ob(a,c,e.cone+r*Math.sin(c)+o*Math.cos(c))})}}var ni={top:[.205,-.17],R:.42,a:.27,b:.24};function dd(n){let[t,e]=ni.top,i=n[0]-t,s=n[1]-e,r=Math.hypot(i,s),o=(ni.a**2-ni.b**2+r*r)/(2*r),a=Math.sqrt(Math.max(0,ni.a**2-o*o));return[t+(i*o-s*a)/r,e+(s*o+i*a)/r]}var ab=[27.9,-14.5],oh=n=>sh(...ab,(Xs(n,-1,1)+1)/2)*Er,Xi={horn:.12,rest:9*Er},vm=n=>Xi.horn*(Math.sin(n)-Math.sin(Xi.rest)),ah=n=>n.ped??-.2*Xs(n.lift),lb=(n,t)=>Math.abs(n)>=Math.abs(t)?n>0?"forward":"back":t>0?"right":"left";function ym(n,t,e){let i=lr(n),s=e.head||0,r=e.tail||0;if(s+r<.01)return i;let o=Math.max(0,t-.8)%9.5,a=Math.min(1,Math.max(0,t-.8)),l=6*Er*s*a*pl(0,.5,o)*(1-pl(4.5,5,o)),c=o/5*2*Math.PI,f=o>5?Math.sin((o-5)/4.5*Math.PI)**2:0,m=lr(n,Xs(i.coll+(i.coll>31?-1:1)*32*f*s,0,100)),p=l*Math.cos(c),d=l*Math.sin(c),g=l>=.5*Er?`, disc ${Math.round(l/Er)}\xB0 ${lb(p,d)}`:"";return{...m,height:i.height,held:i.lift,lean:{f:p,r:d,cf:p,cr:d},ped:-.2*Xs(i.lift)+.75*r*Math.sin(Math.max(0,t-.8)*1.1),stick:g}}var hd=[[0,[[30,25],[50,-2],[55,-5]]],[50,[[30,25],[58,8],[115,-5]]],[100,[[30,25],[50,27],[58,23],[165,-2]]]],gm=(n,t)=>{if(t<=n[0][0])return n[0][1];for(let e=1;e<n.length;e++)if(t<n[e][0])return sh(n[e-1][1],n[e][1],(t-n[e-1][0])/(n[e][0]-n[e-1][0]));return n.at(-1)[1]},Bo={auto:[-5,25],travel:[-10,35],rest:3,rate:8};function cb(n,t){let e=Xs(t,0,100),i=e<50?0:1;return Xs(sh(gm(hd[i][1],n),gm(hd[i+1][1],n),(e-hd[i][0])/50),...Bo.auto)}var lh=(n,t,e)=>sh(Bo.rest,cb(n,t),pl(.6,.85,e));var Ge=T(4.96,3.6,0),pd=.13,Qt=T(14.03,3,.7),Ve=T(0,1,0),fd=[.5,2.6,4.7].map(n=>Math.PI/2-n),_m=-.56;function bm(n,t,e,i,s,r,o){let a=l=>(c,f)=>{let m=oe(f),p=r(c),d=p.le-m*p.c,g=p.t*2.6*(.2969*Math.sqrt(m)-.126*m-.3516*m*m+.2843*m**3-.1*m**4)*(l?1:-.72),_=Math.cos(p.tw),u=Math.sin(p.tw),h=d-p.mid;return T(p.mid+h*_-g*u,h*u+g*_,c).applyMatrix4(o)};n.shell(t,t,a(!0),e,i,s,0,1,12,0,!0),n.shell(t,t,a(!1),e,i,s,0,1,12,0,!1);for(let[l,c]of[[e,!0],[i,!1]])n.shell(t,t,(f,m)=>a(!0)(l,f).lerp(a(!1)(l,f),m),0,1,10,0,1,1,0,c)}function Mm(n){let t=(S,M,E)=>n(S,{...M,dy:pd},E),e=[{k:"rotor",at:Ge,axis:Ve}];t("mast",{ex:[0,1.35,0]},S=>{S.lathe("head",[[0,.27],[.04,.27],[.08,.19],[.12,.155],[.34,.148]],T(4.96,2.9,0),Ve,32),S.bolts("steel",T(4.96,2.94,0),Ve,.245,16,.011,.014),S.lathe("steel",[[0,.142],[.16,.142],[.18,.15],[.2,.15],[.205,.12],[.26,.12]],T(4.96,3.19,0),Ve,40);for(let M of[3.4,3.425])S.torus("dark",.15,.014,T(4.96,M,0),Ve,36,8);S.lathe("hose",Array.from({length:13},(M,E)=>[E*.0065,E%2?.172:.153]),T(4.96,2.965,0),Ve,32);for(let M of fd)S.lathe("hose",Array.from({length:9},(E,A)=>[A*.011,(A%2?.034:.027)-A*8e-4]),T(4.96+Math.sin(M)*.372,2.885,Math.cos(M)*.372),Ve,18);S.n("rotor boots",4)}),t("derot",{ex:[0,2.35,0],open:{head:[0,.3,0]}},S=>{S.lathe("head",[[0,.125],[.17,.125],[.175,.16],[.34,.16],[.35,.19],[.41,.195],[.42,.13],[.6,.125]],T(4.96,3.72,0),Ve,36),S.bolts("steel",T(4.96,4.125,0),Ve,.175,20,.008,.01);for(let M=0;M<12;M++){let E=M/12*6.283;S.box("head",.012,.12,.02,4.96+Math.cos(E)*.165,3.97,Math.sin(E)*.165,0,-E,0)}S.rbox("box",.1,.13,.1,.015,4.85,4.25,.1),S.rbox("box",.11,.12,.11,.015,5.07,4.23,-.09),S.rbox("dark",.1,.1,.09,.01,5,4.24,.13);for(let M of[.4,1.7,2.9,4.2,5.4])S.tube("hose",[[4.96+Math.cos(M)*.15,4.1,Math.sin(M)*.15],[4.96+Math.cos(M)*.21,4.2,Math.sin(M)*.21],[4.96+Math.cos(M+.3)*.17,4.34,Math.sin(M+.3)*.17]],.012,12);S.cyl("head",T(4.96,4.28,0),T(4.96,4.345,0),.13,.24,24);for(let M of[1,-1])S.tube("hose",[[4.96,4.335,M*.4],[4.94,4.29,M*.36],[4.93,4.28,M*.26],[4.95,4.22,M*.21],[4.96,4.16,M*.17]],.013,18),S.cyl("antenna",T(4.96,4.35,M*.41),T(4.96,4.3,M*.41),.018,.018,8),S.tube("hose",[[4.9,4.14,M*.17],[4.88,4.16,M*.24],[4.9,4.2,M*.25],[4.92,4.22,M*.18]],.013,12)});let i=T(4.96,4.572,0),s=(S,M)=>{let E=(M-.5)*Math.PI,A=Math.cos(E),C=Math.sin(E),P=.47+.186*Math.sign(A)*Math.abs(A)**.8;return T(i.x+Math.cos(S)*P*oe(M*14),i.y-.228*Math.sign(C)*Math.abs(C)**.9,i.z+Math.sin(S)*P*oe(M*14)*1)};t("radomeP",{panel:!0,cut:"radome",ex:[-.1,3.75,.55],open:{head:[0,.42,0]}},S=>S.shell("skin2|radome","dark|radome",s,.02,Math.PI+.12,36,0,.86,26,.022,!1,"skin2|radome")),t("radomeS",{ex:[0,3.35,-.3],open:{head:[0,.42,0]}},S=>{S.shell("skin2","dark",s,Math.PI+.126,Math.PI*2+.014,34,0,.86,26,.022,!1,"skin2"),S.shell("skin2","dark",s,0,Math.PI*2,56,.862,1,6,.022,!1,"skin2");for(let M=0;M<40;M++){let E=M/40*6.283,A=s(E,.84);S.cyl("antenna",A,A.clone().add(T(Math.cos(E)*.004,-.003,Math.sin(E)*.004)),.008,.007,6)}}),t("radar",{ex:[0,3.05,0],open:{head:[0,.42,0]}},S=>{S.lathe("box",[[0,.1],[0,.36],[.02,.4],[.04,.4],[.05,.1],[.12,.1]],T(4.96,4.385,0),Ve,32),S.rbox("box",.06,.2,.98,.015,4.84,4.58,0,0,.5,.1);for(let M=0;M<11;M++)S.box("line",.008,.17,.012,4.805+(M-5)*.0405,4.585,(5-M)*.074+.02,0,.5,.1);S.rbox("dark",.26,.2,.3,.015,5.12,4.56,-.12),S.rbox("box",.22,.22,.22,.015,5.08,4.57,.2),S.rbox("armour",.16,.12,.2,.01,5.3,4.53,.08),S.tube("line",[[5.15,4.67,.2],[5.28,4.71,.16],[5.4,4.65,0],[5.36,4.49,-.08]],.035,20,10);for(let M of[-.2,0,.14])S.tube("wire",[[5,4.47,M],[5.02,4.43,M+.04],[4.96,4.39,M*.4]],.01,10);S.n("radar boxes",4),S.rbox("box",.2,.16,.24,.015,5.28,4.56,-.2),S.rbox("dark",.16,.18,.18,.012,5.1,4.56,-.4),S.rbox("box",.2,.15,.16,.012,5.2,4.54,.4),S.rbox("box",.5,.02,.8,.008,5.16,4.45,0);for(let M of[-.36,-.12,.12,.36])S.cyl("steel",T(5,4.44,M),T(4.88,4.56,M*.9),.012,.012,8),S.cyl("brass",T(5.19,4.5,M*.7),T(5.215,4.5,M*.7),.014,.012,8);S.tube("line",[[4.88,4.64,.36],[4.98,4.72,.36],[5.1,4.71,.3],[5.16,4.66,.22]],.022,18,8),S.tube("wire",[[5.2,4.47,.46],[5.05,4.46,.5],[4.9,4.47,.4],[4.86,4.5,.25]],.011,18)});let r=Ge.y,o=S=>T(Ge.x+S[0],r+S[1],Ge.z+S[2]),a=(S,M,E)=>T(Ge.x+Math.sin(S)*M,r+E,Ge.z+Math.cos(S)*M),l=S=>{let M=S.head.w,E=Math.hypot(M.P,M.Q),A=new Bt().makeTranslation(Ge.x,r+M.y,Ge.z);return E>1e-6&&A.multiply(new Bt().makeRotationAxis(T(-M.Q/E,0,M.P/E),Math.atan(E))),A.multiply(new Bt().makeTranslation(-Ge.x,-r-he.star,-Ge.z))},c=S=>{let M=E=>Cn(Ge,Ve,E);return M(-S.head.a).multiply(l(S)).multiply(M(S.head.a))};t("swashFixed",{ex:[0,1.55,0],local:l},S=>{S.lathe("head",[[0,.256],[0,.262],[.012,.272],[.024,.273],[.03,.284],[.065,.284],[.075,.262],[.075,.205],[.035,.22],[0,.256]],T(4.96,r-.545,0),Ve,44),S.bolts("steel",T(4.96,r-.545,0),T(0,-1,0),.264,16,.006,.01);for(let M of fd){let E=[[.26,-.1],[.4,-.052],[.425,0],[.4,.052],[.26,.1]],A=Math.sin(M),C=Math.cos(M);for(let P of[-.52,-.485]){let B=new zi(E.map(([D,k])=>new gt(D,k))),I=new ms(B,{depth:.014,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelOffset:-.003,bevelSegments:1});I.applyMatrix4(new Bt().makeBasis(T(A,0,C),T(C,0,-A),T(0,-1,0)).setPosition(4.96,r+P,0)),S.add(I,"head")}S.cyl("steel",a(M,.385,-.475),a(M,.385,-.545),.014,.014,8),S.n("actuator lugs")}}),t("swashTurn",{ex:[0,1.75,0],spins:e,local:c},S=>{S.lathe("head",[[0,.2],[0,.27],[.02,.285],[.06,.28],[.085,.25],[.125,.238],[.135,.226],[.135,.19],[0,.2]],T(4.96,r-.45,0),Ve,44),S.bolts("steel",T(4.96,r-.315,0),Ve,.208,20,.008,.01);let M=(E,A,C)=>{let P=Math.sin(E),B=Math.cos(E),I=T(P,0,B),D=T(B,0,-P),k=(X,U,O)=>a(E,X,O).addScaledVector(D,U),V=(X,U)=>{let O=U*Math.PI*2,H=Math.cos(O),q=Math.sin(O),lt=Pt(.22,A-.035,X);return k(lt,Pt(C,.03,X)*Math.sign(H)*Math.abs(H)**.4,-.41+Pt(.042,.024,X)*Math.sign(q)*Math.abs(q)**.4)};S.shell("head","head",V,0,1,6,0,1,24,0,!1);for(let X of[1,-1]){let U=k(.31,X*C*.5,-.385);S.rbox("head",.012,.016,.15,.004,U.x,U.y,U.z,0,E)}for(let X of[.032,-.032])S.cyl("head",k(A,X-.007,-.4),k(A,X+.007,-.4),.034,.034,16);S.rbox("head",.078,.05,.05,.01,...k(A-.045,0,-.405).toArray(),0,E),S.cyl("brass",k(A,-.056,-.4),k(A,.056,-.4),.012,.012,8);for(let X of[.048,-.048])S.cyl("brass",k(A,X-.006,-.4),k(A,X+.006,-.4),.019,.019,6);return I};for(let E=0;E<4;E++)M(E*Math.PI/2+he.ahead,he.R,.085);for(let E of[1,3]){let A=E*Math.PI/2+_m;S.cyl("head",a(A,.26,-.41),a(A,ni.R-.02,-.402),.034,.026,12),S.ball("head",.036,...a(A,ni.R,-.4).toArray(),14)}S.n("swashplate bolts",20)}),fd.forEach((S,M)=>{let E=[.45,-.98],A=.1,C=[.385,-.51],P=U=>[E[0]-A*Math.cos(U),E[1]+A*Math.sin(U)],B=Math.hypot(C[0]-P(0)[0],C[1]-P(0)[1]),I=U=>{let O=rh(U.head.w,S,.385,-.11),H=[Math.hypot(O[0],O[2]),O[1]],q=-1.2,lt=1.2;for(let yt=0;yt<24;yt++){let St=(q+lt)/2,wt=P(St);H[1]-wt[1]>Math.sqrt(Math.max(0,B*B-(H[0]-wt[0])**2))?q=St:lt=St}return{t:O,q:(q+lt)/2}},D=U=>[E[0]+.085*Math.cos(U),E[1]-.085*Math.sin(U)],k=([U,O])=>a(S,U,O),V=[.53,-1.36],X=T(Math.cos(S),0,-Math.sin(S));t(`swashRod${M}`,{ex:[0,1.3,0],local:U=>{let O=I(U);return $i(k(C),k(P(0)),o(O.t),k(P(O.q)))}},U=>{let O=k(C),H=k(P(0));U.cyl("steel",O,H,.015,.015,12);for(let q of[.44,.82])U.cyl("steel",O.clone().lerp(H,q-.02),O.clone().lerp(H,q+.02),.025,.025,6);for(let q of[O,H])U.torus("steel",.019,.009,q,X,16,8);U.n("control rods")}),t(`swashCrank${M}`,{ex:[0,1.2,0],inside:!0,local:U=>Cn(k(E),X,-I(U).q)},U=>{let O=k(E);for(let H of[.018,-.018]){let q=lt=>lt.clone().addScaledVector(X,H);U.cyl("gearbox",q(O),q(k(P(0))),.022,.015,10),U.cyl("gearbox",q(O),q(k(D(0))),.022,.015,10)}U.cyl("steel",O.clone().addScaledVector(X,.05),O.clone().addScaledVector(X,-.05),.016,.016,12);for(let H of[P(0),D(0)])U.cyl("steel",k(H).addScaledVector(X,.032),k(H).addScaledVector(X,-.032),.008,.008,8);U.n("bellcranks")}),t(`swashServo${M}`,{ex:[0,1.15,0],inside:!0,local:U=>$i(k(D(0)),k(V),k(D(I(U).q)),k(V))},U=>{let O=k(D(0)),H=k(V);U.cyl("steel",O,O.clone().lerp(H,.5),.012,.012,12),U.torus("steel",.016,.007,O,X,14,6)}),t(`swashServoBody${M}`,{ex:[0,1.1,0],inside:!0},U=>{let O=k(D(0)),H=k(V),q=O.clone().lerp(H,.36);U.cyl("gearbox",q,H,.042,.042,20),U.lathe("gearbox",[[-.01,.02],[0,.048],[.02,.048],[.025,.03]],q,H.clone().sub(q),18),U.rbox("gearbox",.09,.09,.09,.014,H.x,H.y,H.z,0,S),U.bolts("steel",H,H.clone().sub(q),.03,4,.006,.05);for(let lt of[.1,.75]){let yt=q.clone().lerp(H,lt).addScaledVector(X,.045);U.tube("steel",[yt,yt.clone().addScaledVector(X,.03).add(T(0,-.05,0)),yt.clone().addScaledVector(X,.02).add(T(0,-.22+lt*.1,0))],.006,8),U.ball("steel",.01,yt.x,yt.y,yt.z,8)}U.n("actuators"),U.n("servo lines",2)})}),t("hub",{ex:[0,1.95,0],spins:e},S=>{S.lathe("head",[[-.2,.13],[-.2,.24],[-.16,.27],[-.1,.25],[-.085,.33],[-.055,.34],[-.05,.2],[.05,.2],[.05,.145],[-.2,.13]],Ge,Ve,36),S.torus("steel",.2,.018,T(4.96,3.4,0),Ve,32,8)}),t("hubTop",{ex:[0,2.15,0],spins:e,open:{head:[0,.2,0]}},S=>{S.lathe("head",[[.05,.2],[.055,.34],[.085,.33],[.1,.22],[.15,.2],[.15,.14],[.05,.14]],Ge,Ve,36),S.bolts("steel",T(4.96,3.665,0),Ve,.28,12,.014,.02),S.n("hub bolts",12),S.bolts("brass",T(4.96,3.73,0),Ve,.17,12,.009,.012)});for(let S=0;S<4;S++){let M=S*Math.PI/2,E=new Bt().makeTranslation(Ge.x,Ge.y,Ge.z).multiply(new Bt().makeRotationY(M)),A=(U,O,H)=>T(U,O,H).applyMatrix4(E),C=T(0,0,1).applyAxisAngle(Ve,M),P=T(1,0,0).applyAxisAngle(Ve,M),B=A(0,0,.3),I=U=>Cn(B,P,-U.head.blades[S].flap),D=U=>I(U).multiply(Cn(Ge,C,U.head.blades[S].pitch)),k=U=>({rbox:(O,H,q,lt,yt,St,wt,j,...F)=>{let it=A(St,wt,j);U.rbox(O,H,q,lt,yt,it.x,it.y,it.z,0,M+(F[0]||0),0)},cyl:(O,H,q,...lt)=>U.cyl(O,A(...H),A(...q),...lt)}),V=(U,O=0)=>[C.x*U,O,C.z*U];t(`arm${S}`,{ex:[0,1.95,0],exl:V(.45),spins:e,local:D},U=>{let O=k(U);O.rbox("head",.24,.21,.3,.04,0,0,.42),O.rbox("head",.3,.19,.5,.045,0,0,.72),O.rbox("head",.32,.2,.18,.04,0,0,1);for(let q of[.098,.108])O.rbox(q>.1?"antenna":"steel",.1,.006,.56,.002,0,q,.64);for(let q of[1,-1]){for(let lt of[.6,.72,.84])O.rbox("head",.02,.15,.03,.006,q*.15,0,lt);O.cyl("steel",[q*.11,-.125,1],[q*.11,.125,1],.016,.016,12),O.cyl("head",[q*.11,.12,1],[q*.11,.135,1],.026,.024,10)}for(let q of[.46,.66,.9])O.cyl("steel",[0,.1,q],[0,.17,q],.006,.006,6);U.tube("wire",[A(.02,.17,.46),A(.04,.18,.56),A(.02,.165,.66),A(.05,.18,.78),A(.02,.165,.9),A(.1,.1,1.08),A(.1,.06,1.2)],.006,30);for(let q of[.36,.54])O.rbox("antenna",.018,.05,.018,.004,-.11,.11,q);U.n("strap packs"),O.cyl("steel",[0,-.1,1.02],[0,.1,1.02],.032,.032,14),O.rbox("head",.32,.12,.14,.02,0,0,1.13),U.n("lead-lag links");for(let q of[-.13,.13])O.cyl("steel",[q,-.075,1.14],[q,.085,1.14],.022,.022,12),O.cyl("head",[q,-.055,1.14],[q,.07,1.14],.04,.04,14);let H=he.horn;O.cyl("head",[.1,-.02,.46],[H[0]-.035,H[1]+.012,H[2]+.02],.044,.026,14),O.rbox("head",.05,.04,.075,.01,H[0]-.035,H[1]+.008,H[2]);for(let q of[.031,-.031])O.cyl("head",[H[0],H[1],H[2]+q-.006],[H[0],H[1],H[2]+q+.006],.03,.03,16);O.cyl("brass",[H[0],H[1],H[2]-.052],[H[0],H[1],H[2]+.052],.011,.011,8);for(let q of[.045,-.045])O.cyl("brass",[H[0],H[1],H[2]+q-.006],[H[0],H[1],H[2]+q+.006],.018,.018,6);O.rbox("head",.05,.05,.05,.01,0,-.1,.5),U.n("droop stops"),U.n("pitch horns"),U.tube("hose",[A(.05,.1,.3),A(.1,.14,.5),A(.06,.12,.8),A(.08,.06,1.05)],.007,16)}),t(`damper${S}`,{ex:[0,1.95,0],exl:V(.45,.16),spins:e,local:D,openl:{head:V(.1,.14)}},U=>{let O=k(U);for(let H of[1,-1]){O.rbox("head",.085,.16,.42,.025,H*.185,.01,.7),O.rbox("antenna",.014,.12,.34,.012,H*.226,.01,.7),O.rbox("head",.016,.06,.2,.008,H*.234,.01,.7);for(let q of[.46,.94])O.cyl("steel",[H*.175,.01,q-.05],[H*.175,.01,q+.05],.024,.024,10),O.cyl("brass",[H*.175,-.05,q+(q<.7?-.05:.05)],[H*.175,.07,q+(q<.7?-.05:.05)],.02,.02,10);for(let q of[.56,.84])for(let lt of[-.03,.05])O.cyl("steel",[H*.23,lt,q],[H*.246,lt,q],.008,.008,6);U.n("dampers")}});let X=[he.foot[0],he.star,he.foot[1]];if(t(`link${S}`,{ex:[0,1.85,0],exl:V(.2),spins:e,local:U=>{let O=U.head.blades[S];return $i(A(...X),A(...he.horn),A(...O.foot),A(...O.horn))}},U=>{let O=A(...he.horn),H=A(...X),q=yt=>H.clone().lerp(O,yt),lt=C.clone();U.cyl("steel",q(.04),q(.96),.013,.013,12),U.cyl("dark",q(.24),q(.76),.02,.02,16);for(let yt of[.25,.75])U.cyl("steel",q(yt-.025),q(yt+.025),.025,.025,6),U.cyl("steel",q(yt-.04),q(yt-.028),.021,.021,10);for(let yt of[.4,.52,.6])U.cyl("steel",q(yt),q(yt+.012),.0205,.0205,16,!0);for(let[yt,St]of[[H,T(Math.cos(M+he.ahead),0,-Math.sin(M+he.ahead))],[O,lt]])U.torus("steel",.02,.011,yt,St,20,8),U.cyl("dark",yt.clone().addScaledVector(St,-.024),yt.clone().addScaledVector(St,.024),.019,.019,14);U.n("pitch links"),U.n("link nuts",2)}),S%2){let U=M+_m,O=T(Math.cos(U),0,-Math.sin(U)),H=([St,wt])=>a(U,St,wt),q=[ni.R,he.star],lt=dd(q),yt=St=>{let wt=rh(St.head.w,St.head.a+U,ni.R),j=[Math.hypot(wt[0],wt[2]),wt[1]];return{f:j,e:dd(j)}};t(`linkArm${S}`,{ex:[0,1.85,0],exl:V(.3),spins:e,local:St=>$i(H(ni.top),H(lt),H(ni.top),H(yt(St).e))},St=>{St.cyl("head",H(ni.top),H(lt),.034,.028,18);for(let wt of[H(ni.top),H(lt)])St.cyl("head",wt.clone().addScaledVector(O,-.04),wt.clone().addScaledVector(O,.04),.038,.038,18);St.cyl("brass",H(lt).addScaledVector(O,-.052),H(lt).addScaledVector(O,.052),.018,.018,6),St.n("scissors")}),t(`linkLeg${S}`,{ex:[0,1.75,0],exl:V(.35),spins:e,local:St=>{let wt=yt(St);return $i(H(lt),H(q),H(wt.e),H(wt.f))}},St=>{let wt=H(lt).addScaledVector(O,.058),j=H(q).addScaledVector(O,.03);St.cyl("head",wt,j,.026,.02,14),St.cyl("head",wt.clone().addScaledVector(O,-.018),wt.clone().addScaledVector(O,.014),.036,.036,16),St.ball("head",.034,...j.toArray(),14),St.cyl("head",j.clone().addScaledVector(O,-.04),j.clone().addScaledVector(O,.045),.012,.012,8)})}t(`blade${S}`,{ex:[0,1.95,0],exl:V(1.35),spins:e,local:D,blade:!0},U=>{let O=q=>{let lt=oe((q-1.1)/.55),yt=lt*lt*(3-2*lt),St=Math.max(0,q-6.86)*Math.tan(20*Math.PI/180);return{c:Pt(.24,.533,yt)-Math.max(0,q-6.86)*.12,le:Pt(.12,.16,yt)-St,t:Pt(.1,.05,yt),tw:-(9*Math.PI)/180*(q/7.315-.75),mid:0}};bm(U,"blade|blades",1.1,7.315,64,O,E);let H=k(U);H.rbox("blade|blades",.24,.1,.3,.035,0,0,1.3);for(let q=0;q<8;q++){let lt=1.34+q*.045,yt=.02-q%2*.1,St=O(lt),wt=oe((St.le-yt)/St.c),j=St.t*2.6*(.2969*Math.sqrt(wt)-.126*wt-.3516*wt*wt+.2843*wt**3-.1*wt**4),F=lt<1.44?.05:yt*Math.sin(St.tw)+j*Math.cos(St.tw);H.cyl("steel|blades",[yt,F-.01,lt],[yt,F+.004,lt],.011,.01,8)}})}let f=T(0,0,1),m=.45,p={tail:[0,0,.42]},d=.24,g=[{k:"tail",at:Qt,axis:f,s:-1}],_=S=>new Bt().makeTranslation(0,0,-S.tailSlide);n("tailMast",{ex:[1.1,.2,1],open:p},S=>{S.lathe("head",[[-.06,.12],[0,.13],[.05,.13],[.07,.09],[.09,.078]],T(Qt.x,Qt.y,.2),f,28),S.cyl("steel",T(Qt.x,Qt.y,.26),T(Qt.x,Qt.y,.66),.058,.058,28),S.bolts("steel",T(Qt.x,Qt.y,.25),f,.11,10,.009,.012),S.lathe("hose",Array.from({length:11},(M,E)=>[E*.009,E%2?.084:.068]),T(Qt.x,Qt.y,.285),f,24),S.n("rotor boots");for(let M of[.045,-.045])S.rbox("head",.06,.014,.17,.005,Qt.x-.26,Qt.y+M,.292);S.rbox("head",.08,.13,.03,.01,Qt.x-.25,Qt.y,.21),S.cyl("head",T(Qt.x-.35,Qt.y,.12),T(Qt.x-.35,Qt.y,.27),.034,.034,16),S.torus("steel",.03,.008,T(Qt.x-.35,Qt.y,.27),f,18,6),S.n("tail servo")});let u=T(Qt.x-.26,Qt.y,.35),h=m-.02,x=S=>Cn(u,Ve,Math.asin(oe(S.tailSlide/.26,-1,1)));n("tailCrank",{ex:[1.1,.2,1.1],open:p,local:x},S=>{for(let M of[1,-1])S.tube("head",[[u.x,u.y+.015*M,u.z],[u.x+.09,u.y+.1*M,u.z],[u.x+.18,u.y+.137*M,h-.02],[Qt.x,u.y+.137*M,h]],.014,18,8),S.cyl("brass",T(Qt.x,u.y+.115*M,h),T(Qt.x,u.y+.16*M,h),.011,.011,8);S.cyl("head",T(u.x,u.y-.06,u.z),T(u.x,u.y+.06,u.z),.026,.026,16),S.cyl("brass",T(u.x,u.y-.072,u.z),T(u.x,u.y+.072,u.z),.011,.011,8),S.cyl("head",u,T(u.x-.09,u.y,u.z),.018,.014,10),S.n("bellcranks")});{let S=T(u.x-.09,u.y,u.z),M=T(Qt.x-.35,Qt.y,.14);n("tailRod",{ex:[1.1,.2,1.05],local:E=>$i(S,M,S.clone().applyMatrix4(x(E)),M)},E=>{E.cyl("steel",S,S.clone().lerp(M,.6),.013,.013,12),E.torus("steel",.017,.009,S,Ve,16,8),E.n("control rods")})}n("tailRing",{ex:[1.1,.2,1.2],open:p,local:_},S=>{S.lathe("head",[[-.05,.065],[-.05,.1],[-.035,.122],[.01,.122],[.016,.1],[.016,.065]],T(Qt.x,Qt.y,m),f,32),S.bolts("steel",T(Qt.x,Qt.y,m-.05),T(0,0,-1),.085,10,.006,.008),S.n("tail swashplate")});let y=S=>[Xi.horn*Math.cos(S),Xi.horn*Math.sin(S),d],v=[[0,.7],[55,.82]],b=(S,M)=>new Bt().makeTranslation(Qt.x,Qt.y,M).multiply(new Bt().makeRotationZ(-S)).multiply(new Bt().makeBasis(T(1,0,0),T(0,0,-1),T(0,1,0))),w=v.flatMap(([S,M],E)=>[0,180].map(A=>({i:E,s:A,z:M,a:(S+A)*Math.PI/180})));n("tailSwash",{ex:[1.1,.2,1.25],spins:g,open:p,local:_},S=>{S.lathe("head",[[0,.065],[0,.1],[.012,.112],[.045,.108],[.06,.08],[.06,.065]],T(Qt.x,Qt.y,m+.018),f,30);for(let M of w){let E=b(M.a,m+.045),A=(B,I,D)=>T(B,I,D).applyMatrix4(E),C=y(Xi.rest),P=Math.hypot(C[0],C[2]);S.cyl("head",A(C[0]*.3,0,C[2]*.3),A(C[0]*(1-.012/P),0,C[2]*(1-.012/P)),.022,.015,10);for(let B of[.016,-.016])S.cyl("head",A(C[0]+B-.005,0,C[2]),A(C[0]+B+.005,0,C[2]),.019,.019,12);S.cyl("brass",A(C[0]-.03,0,C[2]),A(C[0]+.03,0,C[2]),.008,.008,8)}S.n("spider")});for(let S of w){let M=b(S.a,S.z),E=D=>T(...D).applyMatrix4(M),A=T(Math.sin(S.a),Math.cos(S.a),0),C=`${S.i}${S.s?"b":"a"}`,P=T(Math.cos(S.a),-Math.sin(S.a),0),B=E(y(Xi.rest)),I=B.clone();I.z=m+.045,n(`tailLink${C}`,{ex:[1.1,.2,1.35+S.i*.2],spins:g,open:p,local:D=>{let k=I.clone();return k.z-=D.tailSlide,$i(B,I,E(y(D.tailPitch)),k)}},D=>{D.cyl("head",B,I,.008,.008,10);for(let k of[.25,.5,.75])D.cyl("head",B.clone().lerp(I,k-.05),B.clone().lerp(I,k+.05),.013,.013,12);for(let k of[B,I])D.torus("head",.011,.007,k,P,14,8);D.n("tail pitch links")}),n(`tailBlade${C}`,{ex:[1.1,.2,1.45+S.i*.35],spins:g,open:{tail:[0,0,.42]},blade:!0,local:D=>Cn(T(Qt.x,Qt.y,S.z),A,D.tailPitch-Xi.rest)},D=>{bm(D,"blade",.26,1.397,22,X=>{let U=oe((X-.26)/.16),O=Pt(.08,.253,U*U*(3-2*U))-Math.max(0,X-1.3)*.5;return{c:O,le:O*.42-Math.max(0,X-1.3)*.3,t:Pt(.05,.03,U),tw:Xi.rest,mid:0}},M);let k=(X,U,O)=>E([X,U,O]),V=y(Xi.rest);D.cyl("head",k(0,0,.1),k(0,0,.3),.04,.03,16),D.cyl("head",k(-.04,0,.2),k(.04,0,.2),.016,.016,8);for(let X of[.13,.27])D.torus("head",.036,.006,k(0,0,X),A,18,6);for(let[X,U]of[[.34,.0145],[.4,.0125],[.46,.0115]])D.cyl("head",k(.004,-U,X),k(.004,U,X),.01,.01,6);D.cyl("head",k(.02,.003,V[2]),k(V[0]-.02,V[1],V[2]),.02,.013,10);for(let X of[.014,-.014])D.cyl("head",k(V[0]+X-.004,V[1],V[2]),k(V[0]+X+.004,V[1],V[2]),.017,.017,12);D.cyl("head",k(V[0]-.027,V[1],V[2]),k(V[0]+.027,V[1],V[2]),.007,.007,8),D.n("tail straps")}),S.s||n(`tailFork${S.i}`,{ex:[1.1,.2,1.4+S.i*.35],spins:g,open:{tail:[0,0,.42]}},D=>{let k=(V,X,U)=>E([V,X,U]);D.cyl("head",T(Qt.x,Qt.y,S.z-.045),T(Qt.x,Qt.y,S.z+.045),.085,.085,24),D.bolts("steel",T(Qt.x,Qt.y,S.z+.045),f,.06,6,.009,.012);for(let V of[1,-1]){for(let X of[.034,-.034])D.rbox("head",.07,.07,.014,.005,...k(0,X,V*.1).toArray(),0,0,-S.a);D.cyl("steel",k(.045,0,V*.075),k(-.045,0,V*.075),.01,.01,8)}D.n("hub forks")})}}function Sm(n){let t=[0,1,2,3].flatMap(i=>n[`blade${i}`].g.children.map(s=>{let r=s.geometry.attributes.position,o=new Float32Array(r.count),a=new Float32Array(r.count);for(let l=0;l<r.count;l++)o[l]=r.getY(l),a[l]=oe((Math.hypot(r.getX(l)-Ge.x,r.getZ(l)-Ge.z)-1.3)/6)**2;return{a:r,y:o,q:a}})),e=0;return i=>{if(!(Math.abs(i-e)<.0015)){e=i;for(let{a:s,y:r,q:o}of t){for(let a=0;a<s.count;a++)s.setY(a,r[a]+i*o[a]);s.needsUpdate=!0}}}}var $i=(n,t,e,i)=>new Bt().makeTranslation(e.x,e.y,e.z).multiply(new Bt().makeRotationFromQuaternion(new an().setFromUnitVectors(t.clone().sub(n).normalize(),i.clone().sub(e).normalize()))).multiply(new Bt().makeTranslation(-n.x,-n.y,-n.z));function Cn(n,t,e){return new Bt().makeTranslation(n.x,n.y,n.z).multiply(new Bt().makeRotationAxis(t,e)).multiply(new Bt().makeTranslation(-n.x,-n.y,-n.z))}function ii(n,t,e,i=0){let s=n(t,e),r=n(t+.004,e).sub(n(t-.004,e)).normalize(),o=n(t,Math.min(1,e+.004)).sub(n(t,Math.max(0,e-.004))),a=r.clone().cross(o).normalize().negate();return{q:s.addScaledVector(a,i),du:r,n:a,dv:a.clone().cross(r)}}function ko(n,t,e,i,s,r,o,a,l=0){let c=ii(e,i,s,a*.4),f=Math.cos(l),m=Math.sin(l),p=c.du.clone().multiplyScalar(f).addScaledVector(c.dv,m),d=c.n.clone().cross(p);n.add(new Ke(r,o,a),t,new Bt().makeBasis(p,d,c.n).setPosition(c.q))}function hb(n,t,e,i,s,r,o,a,l=0){let c=ii(e,i,s),f=Math.cos(l),m=Math.sin(l),p=c.du.clone().multiplyScalar(f).addScaledVector(c.dv,m).multiplyScalar(r/2),d=c.n.clone().cross(p).normalize().multiplyScalar(o/2);n.add(new Ai(1,8,4,0,Math.PI*2,0,Math.PI/2),t,new Bt().makeBasis(d,c.n.clone().multiplyScalar(a),p.clone().negate()).setPosition(c.q))}function wm(n,t,e,i,s,r,o=.0075,a=.07){let l=Math.round((s-i)/a);for(let c=0;c<l;c++){let f=ii(e,i+c*a,r,o*.3).q,m=ii(e,i+(c+.86)*a,r,o*.3).q;n.cyl(t,f,m,o,o,6)}}function md(n,t,e,i,s){n.tube(t,i.map(([r,o,a])=>{let l=ii(e,r,o,a).q;return[l.x,l.y,l.z]}),s,i.length*6)}function Em(n,t,e,i,s){if(i==="boomA"){wm(n,t,e,8.2,10.85,.03);for(let r=8.45;r<10.8;r+=.42)ko(n,t,e,r,.075,.07,.022,.012);for(let r of[8.9,10.1])for(let o of[0,.24])ko(n,t,e,r+o,.45,.02,.2,.008)}if(i==="boomB"){wm(n,t,e,10.95,12.9,.03);for(let r=11.1;r<12.8;r+=.42)ko(n,t,e,r,.075,.07,.022,.012);if(md(n,t,e,[[13.12,.5,-.01],[13.13,.5,.045],[13.2,.5,.055],[13.36,.5,.055],[13.43,.5,.045],[13.44,.5,-.01]],.011),s>0){let r=ii(e,12.42,.42);n.lathe(t,[[-.02,.115],[.05,.11],[.062,.1],[.064,.075],[.056,.07],[.056,0]],r.q,r.n,30),n.bolts(t,r.q.clone().addScaledVector(r.n,.062),r.n,.088,12,.006,.006),n.n("boom drum")}}i==="aft"&&(md(n,t,e,[[7.62,.58,-.01],[7.64,.58,.05],[7.72,.58,.06],[7.82,.58,.05],[7.84,.58,-.01]],.011),n.n("tie-down rails"))}function Tm(n,t,e){let i=e==="boomB"?"antenna|boom":"antenna",s=(r,o,a,l)=>{let c=t(r,1).y;n.add(new On(o/2,o*.42,a,14,1).applyMatrix4(new Bt().makeScale(1,1,.12)),i,n.at(r,c-a/2+.01,0)),n.rbox(i,o*1.5,.012,.07,.005,r,c-.004,0),l&&n.rbox(i,l,.016,.03,.006,r+l*.35,c-a+.014,0),n.n("blade antennas")};if(e==="aft"&&s(6.55,.1,.24,.3),e==="boomB"){s(11.65,.09,.15),n.side=-1;let r=.78;n.tube("antenna",Array.from({length:9},(o,a)=>{let l=ii(t,10.95+a*.23,r,a%8?.075:.07).q;return[l.x,l.y,l.z]}),.011,40);for(let o of[10.97,11.45,11.93,12.4,12.77])n.cyl("antenna",ii(t,o,r,-.01).q,ii(t,o,r,.078).q,.012,.009,8);n.side=1,n.n("rail antenna")}}function gd(n,t,e){let i=(s,r)=>e(s,r);for(let s=0;s<12;s++)hb(n,t,i,1.62+s*.075,.42,.07,.016,.009,.8);for(let s=0;s<15;s++){let r=ii(i,1.45+s*.11,.155,.002).q,o=ii(i,1.45+(s+.82)*.11,.155,.002).q;n.cyl(t,r,o,.007,.007,6)}for(let s=0;s<5;s++)ko(n,t,i,1.62+s*.3,.215,.05,.02,.01);n.n("fin hinges")}function Am(n,t,e){for(let i of[5.62,6.2,6.72])for(let s=0;s<4;s++){let r=ii(e,i+s*.036,.135,.004).q,o=ii(e,i+s*.036+.03,.135,.004).q;n.cyl(t,r,o,s%2?.0125:.011,s%2?.0125:.011,8)}for(let i of[5.66,5.98,6.3,6.62,6.9])ko(n,t,e,i,.672,.05,.07,.012),ko(n,t,e,i,.655,.03,.02,.026);n.n("cowl hinges",3),n.n("cowl latches",5)}function Rm(n,t,e,i){let s=(r,o)=>Array.from({length:12},(a,l)=>{let c=r(.7,.06+l*.076),f=0,m=.6;for(let g=0;g<18;g++){let _=(f+m)/2;i(c.x,_).y>c.y?f=_:m=_}let p=Math.max(.6,i(c.x,f).z),d=r(p+.006,.06+l*.076);return[d.x,d.y+o,d.z]});for(let[r,o]of[[t,.002],[e,-.002]]){let a=s(r,o);n.tube("skin2",a,.013,36);for(let l=1;l<11;l++)n.cyl("steel",T(a[l][0],a[l][1],a[l][2]+.03),T(a[l][0],a[l][1]+(o>0?.004:-.004),a[l][2]+.03),.006,.005,6)}for(let[r,o]of[[1.61,1.35],[2.37,1.42]])for(let a of[4.84,5.4])for(let l of[1,-1])n.cyl("store",T(a,o+.012,r+l*.03),T(a,o-.028,r+l*.094),.013,.01,8),n.cyl("store",T(a,o-.03,r+l*.094),T(a,o-.054,r+l*.1),.007,.007,6),n.cyl("store",T(a,o-.054,r+l*.1),T(a,o-.061,r+l*.102),.02,.02,10);n.tube("store",[[5.43,1.52,2.4],[5.52,1.5,2.42],[5.57,1.43,2.43],[5.6,1.35,2.42]],.011,18),n.n("sway braces",8),n.n("wing root strip");for(let r of[1.35,1.85,2.3]){let o=t(r,1);n.cyl("antenna",o,T(o.x+.09,o.y-.004,o.z),.004,.0015,5)}}function xd(n,t,e){let i=n(13.81,e),s=Math.cos(t*Math.PI/2);return T(13.81+.17*Math.sin(t*Math.PI/2),.84+(i.y-.84)*s,i.z*s)}function Cm(n,t){n.rbox("skin2",.014,.16,.12,.004,14.054,.98,0);for(let e of[.92,1.04])for(let i of[.045,-.045])n.cyl("skin2",T(14.06,e,i),T(14.068,e,i),.009,.008,6);for(let e of[1,-1]){n.side=e;let i=`skin2${e>0?"|boom":""}`;for(let s of[.12,.62])for(let r=1;r<(s<.5?14:8);r++){let o=r/(s<.5?14:8),a=xd(t,s,o),l=T((a.x-13.81)/.0289,(a.y-.84)/.09,a.z/.06).normalize();n.cyl(i,a,a.clone().addScaledVector(l,.005),.009,.008,6)}md(n,i,t,[[13.58,.62,-.01],[13.585,.62,.04],[13.63,.62,.06],[13.675,.62,.04],[13.68,.62,-.01]],.01)}n.side=1,n.n("end plate"),n.n("lifting rings",2)}function Pm(n,t,e){let i=e.clone().sub(t).normalize(),s=t.clone().lerp(e,.7);n.lathe("antenna",[[-.03,.12],[0,.118],[.012,.11],[.02,.098],[.034,.094],[.04,.084],[.052,.08],[.052,.066]],s,i,30),n.n("strut cuffs")}var yd=qs([[1.24,1.76,.56,.57,1.12,.34],[1.8,1.81,.6,.62,1.05,.4],[2.72,1.88,.62,.64,.99,.42],[3.77,1.94,.62,.64,.94,.42],[4.8,1.92,.62,.64,.85,.41],[6.2,1.83,.62,.64,.72,.43],[7.4,1.72,.59,.61,.66,.4],[8.2,1.65,.54,.56,.66,.29],[9.14,1.56,.46,.49,.67,.24],[11.05,1.36,.37,.4,.65,.18],[12.63,1.17,.3,.32,.6,.14],[13.82,1.12,.25,.26,.54,.11]]),Fe=wr(n=>{let[t,e,i,s,r]=yd(n),o=t-s;return[[e,t],[i,t-.34*o],[i*.95,s+.4*o],[r,s],[0,s]]},n=>[.5,Pt(.22,.3,oe((n-5)/4)),Pt(.1,.24,oe((n-7.4)/2))]),ub=qs([[3.6,2.94,.42],[3.74,3.02,.48],[3.95,3.06,.52],[4.2,3.06,.54],[4.9,3,.54],[5.8,2.97,.48],[6.6,2.72,.44],[7.5,2.4,.41],[8.16,2.07,.32],[8.7,1.88,.22],[9.14,1.81,.17],[11.05,1.58,.13],[12.63,1.39,.12],[13,1.38,.12]]),ze=wr(n=>{let[t,e]=ub(n),[i,s]=yd(n),r=oe((n-8)/1.2);return[[0,t],[e,t-.01],[Pt(s,Pt(e,s,.25),r),Pt(i+.02,i+.05,r)],[s,i]]},n=>[Pt(.12,.05,oe((n-7)/2)),.12]),db=qs([[.5,1.99,.36,1.29],[.62,2.04,.46,1.25],[.8,2.075,.52,1.21],[1.26,2.13,.565,1.12]]),Ii=wr(n=>{let[t,e,i]=db(n);return[[0,t],[e*.72,t-.04],[e,t-.34],[e,1.5],[e*.6,i],[0,i]]},[.2,.2,.2,.16]),fb=qs([[.6,.4,1.24],[.7,.47,1.16],[.85,.53,1.09],[1.05,.56,1.04],[1.3,.56,1]]),Im=wr(n=>{let[t,e]=fb(n);return[[t,1.5],[t*1,e+.16],[t*.8,e],[0,e]]},[.1,.14]),pb=qs([[.72,.46,1.42,1.2],[.735,.55,1.45,1.14],[.77,.64,1.48,1.08],[.9,.78,1.52,1.01],[1.1,.9,1.53,.99],[1.4,.98,1.53,.99],[2.7,1.03,1.62,.95],[4,1.035,1.7,.83],[4.6,1.02,1.72,.805],[5.3,.84,1.66,.87],[5.95,.6,1.56,1.05]]),Wn=wr(n=>{let[t,e,i]=pb(n),s=Math.min(yd(Math.max(1.24,n))[2],.6)*(n<1.24?.86:1),r=oe((n-.72)/.25),o=Math.max(i,Fe(Math.max(n,1.3),.8).y-.004);return[[s-.06,e+.11*r],[t-.03*r,e],[t,e-.05*r],[t-.03*r,i+.035*r],[Pt(s-.06,s*.55,r),Pt(i,o,r)]]},[.02,.02,.05]),mi=(n,t)=>.578+.014*(n-1.24)-.17*(t-1.8),mb=qs([[5.3,1.04,.315,2.41,.31],[5.34,1.04,.335,2.4,.345],[5.45,1.035,.347,2.385,.372],[5.75,1.03,.352,2.37,.393],[6.9,1.03,.36,2.35,.41],[7.2,1.03,.363,2.33,.445],[7.68,1.02,.355,2.325,.437]]),vs=wr(n=>{let[t,e,i,s]=mb(n),r=[],o=26,a=Pt(1,.5,oe((n-5.32)/.25)),l=Pt(Pt(1,.86,oe((n-5.32)/.25)),.5,oe((n-6.75)/.3));for(let c=0;c<=o;c++){let f=Math.PI-c/o*Math.PI*2,m=Math.cos(f),p=Math.sin(f);r.push([t+e*Math.sign(m)*Math.abs(m)**(p>0?a:l),i+s*Math.sign(p)*Math.abs(p)**(p>0?a:l)])}return r},0),Dm=n=>{let t=(n-.6)/1.86;return{le:Pt(4.68,4.76,t),te:Pt(5.82,5.64,t),y:Pt(1.725,1.715,t),t:Pt(.172,.138,t)}},_d=n=>{let t=oe(n);return Math.pow(oe(Math.sin(Math.PI*Math.pow(t,.62))),.62)*Pt(1,.62,t)},Tr=(n,t)=>{let e=Dm(n);return T(Pt(e.le,e.te,t),e.y+e.t*_d(t),n)},xl=(n,t)=>{let e=Dm(n);return T(Pt(e.le,e.te,t),e.y-e.t*_d(t)*1.12,n)},gb=qs([[1.08,12.72,13.86],[1.4,12.82,14.03],[1.6,12.97,14.152],[2,13.2,14.397],[2.53,13.51,14.72],[3.4,14.02,15.04],[3.56,14.15,15],[3.64,14.27,14.9]]),qn=(n,t)=>{let[e,i]=gb(n),s=Pt(.145,.085,oe((n-1.08)/2.4))*oe((3.665-n)/.06)**.4,r=Math.sqrt(oe(1-(1-oe(t/.12))**2));return T(Pt(e,i,t),n,s*r*Pt(1,.62,oe((t-.3)/.7)))},xb=Math.PI/180,vb=T(0,0,1),ml=[14.075,.82],gl=[14.27,1.148],Yi=.07,$s=(n,t)=>Array.from({length:n},(e,i)=>t(i));function Nm(n){let e=(u,h,x,y)=>n(u,{panel:!0,...h},v=>{v.side=x,y(v)}),i=(u,h,x,y)=>{e(`${u}P`,{...x,cut:h,ex:x.ex},1,v=>y(v,`skin|${h}`,`bay|${h}`,`skin|${h}`,1)),e(`${u}S`,{...x,ex:[x.ex[0],x.ex[1],-x.ex[2]]},-1,v=>y(v,"skin","bay","skin",-1))},s=(u,h,x,y,v=.005)=>{for(let[b,w,S,M]of y){let E=(B,I)=>{let D=x(B,I),k=x(B+.004,I).sub(x(B-.004,I)).cross(x(B,Math.min(1,I+.004)).sub(x(B,Math.max(0,I-.004)))).normalize();return D.addScaledVector(k,-v)},A=Math.max(2,Math.round((w-b)/.12)),C=h.replace(/^skin2?/,B=>B==="skin"?"skin2":"skin");u.shell(u.alt?C:h,h,E,b,w,A,S,M,4,v,!0,h),u.alt=!u.alt;let P=[[.06,.1],[.94,.1],[.06,.9],[.94,.9],[.5,.1],[.5,.9],[.06,.5],[.94,.5]];for(let[B,I]of P){let D=E(Pt(b,w,B),Pt(S,M,I));if(x(b,S).distanceTo(x(b,M))<.1&&I===.5)continue;let V=x(Pt(b,w,B),Pt(S,M,I)),X=D.clone().sub(V).normalize();u.cyl(h.replace(/^skin2?/,"antenna"),D,D.clone().addScaledVector(X,.003),.0085,.007,8)}}},r={tub:[[1.4,1.75,.05,.16],[2.2,2.5,.04,.14]],mid:[[4.2,4.5,.06,.2],[4.7,5.2,.1,.34]],aft:[[5.7,6.3,.1,.36],[6.5,6.95,.1,.4],[7.1,7.55,.08,.34],[7.7,7.95,.3,.48],[5.8,6.1,.42,.56]],boomA:[[8.3,8.75,.12,.36],[9.1,9.5,.2,.42],[9.8,10.1,.3,.5],[10.3,10.7,.08,.26]],boomB:[[11.1,11.5,.14,.4],[11.8,12.1,.24,.46],[12.4,12.9,.1,.34],[13.2,13.5,.2,.5]],houseA:[[3.72,4.05,.42,.56],[4.15,4.45,.44,.62],[4.6,4.95,.42,.66],[5.02,5.3,.46,.6],[4.2,4.6,.7,.84]],houseB:[[5.7,6.2,.1,.24],[6.4,6.9,.12,.26],[7.2,7.7,.14,.4]],cheek:[[.98,1.3,.36,.62],[1.5,1.95,.3,.72],[2.02,2.3,.3,.5],[2.45,3,.3,.74],[3.1,3.5,.3,.52],[3.56,3.92,.34,.76],[1.5,2.2,.06,.2],[2.5,3.4,.06,.2]],cheekAft:[[4.12,4.5,.32,.5],[4.12,4.5,.54,.72],[4.7,5.3,.32,.68]],cowl:[[5.75,6.15,.2,.28],[6.3,6.85,.36,.56],[5.75,6.2,.38,.58]]};i("nose","nose",{ex:[-.75,.15,.75]},(u,h,x,y)=>{u.shell(h,x,Ii,.5,1.26,10,0,.62,16,.022,!0,h);for(let v of[.54,1.2])for(let b of[!0,!1])u.shell(h,h,(w,S)=>Ii(v,S*.62).lerp(T(v,1.64,0),w),0,1,1,0,1,16,0,b)}),n("noseBelly",{ex:[-.4,-.55,0]},u=>{for(let x of[1,-1]){u.side=x;let y="",v=x>0?"|nose":"";u.shell("skin","skin2",Ii,.5,.62,2,.62,1,10,.022,!0,"skin2"),u.shell(`skin${v}`,`bay${v}`,Ii,.62,1.26,7,.62,1,10,.022,!0,`skin2${v}`);for(let b of[.54,1.2])for(let w of[!0,!1])u.shell(`skin${y}`,`skin${y}`,(S,M)=>Ii(b,.62+M*.38).lerp(T(b,1.64,0),S),0,1,1,0,1,10,0,w)}u.side=1;let h=(x,y)=>{let v=Ii(x,y);return T(v.x,v.y+.035,v.z*.94)};for(let x of[!0,!1])u.shell("bay","bay",h,.63,1.25,7,.64,1,10,0,x);for(let x of[.72,.86,1,1.14])u.frame("rib",h,x,.64,.99,8,.02,.008,-.016);u.n("nose bay stiffeners",4),u.rbox("skin2",.08,.4,.2,.01,1,1.72,0);for(let x of[1,-1]){u.side=x;let y=x>0?"|nose":"";u.shell(`skin2${y}`,`skin2${y}`,Im,.6,1.3,12,0,1,20,.012,!0,`skin2${y}`);for(let v of[!0,!1])u.shell(`skin2${y}`,`skin2${y}`,(b,w)=>{let S=Im(.602,w);return T(S.x-.05*Math.sin(b*1.5),Pt(S.y,1.36,b),S.z*(1-b))},0,1,5,0,1,20,0,v)}u.side=1,u.shell("void","void",(x,y)=>Ii(.515,y).lerp(T(.515,1.64,0),x),0,1,1,0,1,30,0,!0),u.side=-1,u.shell("void","void",(x,y)=>Ii(.515,y).lerp(T(.515,1.64,0),x),0,1,1,0,1,30,0,!0),u.side=1,u.rbox("antenna",.16,.2,.3,.02,.56,1.42,0)});let o=[["tub","cheek",1.24,3.3,14,.8],["mid","mid",3.3,5.5,12,.85],["aft","boom",5.5,8.1,12,.8],["boomA","boom",8.1,10.9,12,.75],["boomB","boom",10.9,13.82,12,.75]];for(let[u,h,x,y,v,b]of o)i(`hull_${u}`,h,{ex:[x<5?-.1:(x-5)*.09,0,b]},(w,S,M,E)=>{w.shell(S,u==="tub"?M.replace("bay","cabin"):M,Fe,x,y,v,0,.66,16,.022,!0,E),s(w,S,Fe,r[u]),Em(w,S,Fe,u,w.side)}),n(`belly_${u}`,{ex:[x<5?0:(x-5)*.09,-.62,0]},w=>{for(let S of[1,-1]){w.side=S;let M=S>0&&x>=5.5?"|boom":"";w.shell(`skin2${M}`,`bay${M}`,Fe,x,y,v,.66,1,8,.022,!0,`${u==="boomB"?"skin2":"rim"}${M}`)}if(w.side=1,u==="boomA"&&yb(w),Tm(w,Fe,u),u==="boomB"){for(let S of[11.2,12.1])w.rbox("antenna|boom",.12,.1,.02,.008,S,.56,0);w.cyl("antenna|boom",T(10.95,.62,.08),T(11.1,.5,.08),.07,.09,12)}if(u==="aft"&&w.cyl("antenna",T(7.2,.68,0),T(7.25,.44,0),.045,.03,8),u==="tub")for(let S of[1.6,2])w.cyl("antenna",T(S,1.06,.25),T(S-.02,.93,.25),.03,.02,8)});i("houseA","mid",{ex:[0,.25,.95]},(u,h,x,y)=>{u.shell(h,x,ze,3.6,5.5,14,.36,1,14,.022,!0,y),u.shell(h,x,ze,3.6,4.6,8,0,.36,8,.022,!0,y),u.shell(h,x,ze,4.6,5.32,6,.22,.36,4,.022,!0,y);for(let v of[!0,!1])u.shell(h,h,(b,w)=>ze(3.62,w*.36).lerp(T(3.62,2.55,0),b),0,1,1,0,1,10,0,v);s(u,h,ze,r.houseA)}),i("houseB","mid",{ex:[.3,.45,.75]},(u,h,x,y)=>{h.includes("|")?u.shell(h,x,ze,5.5,8.1,16,0,1,20,.022,!0,y):(u.shell(h,x,ze,5.5,8.1,16,.3,1,14,.022,!0,y),u.shell("skin|mid","bay|mid",ze,5.5,8.1,16,0,.3,6,.022,!0,"skin|mid")),u.shell(h,x,ze,5.32,5.5,2,0,.36,8,.022,!0,y),s(u,h,ze,r.houseB)}),i("spineA","boom",{ex:[.45,.75,.3]},(u,h,x,y)=>{h.includes("|")?u.shell(h,x,ze,8.1,10.9,14,0,1,12,.022,!0,y):(u.shell(h,x,ze,8.1,10.9,14,.5,1,6,.022,!0,y),u.shell("skin|boom","bay|boom",ze,8.1,10.9,14,0,.5,6,.022,!0,"skin|boom"))}),i("spineB","boom",{ex:[.7,.75,.3]},(u,h,x,y)=>{h.includes("|")?u.shell(h,x,ze,10.9,12.96,10,0,1,12,.022,!0,y):(u.shell(h,x,ze,10.9,12.96,10,.5,1,6,.022,!0,y),u.shell("skin|boom","bay|boom",ze,10.9,12.96,10,0,.5,6,.022,!0,"skin|boom"))}),n("houseBoot",{panel:!0,cut:"mid",ex:[0,.25,.95]},u=>u.lathe("skin2|mid",[[-.03,.19],[-.03,.58],[0,.58],[.035,.52],[.082,.32],[.118,.215]],T(4.96,3,0),T(0,1,0),40)),n("roofFit",{ex:[.1,.95,0]},u=>{u.rbox("skin2",.46,.2,.42,.08,3.9,3.085,0);for(let h of[1,-1]){let x=h>0?"|mid":"";u.rbox(`skin2${x}`,.3,.17,.3,.035,4.06,3.045,h*.375),u.rbox(`dark${x}`,.02,.11,.21,.02,3.906,3.05,h*.375)}u.cyl("antenna",T(4.3,3.1,.3),T(4.33,3.38,.3),.022,.012,8),u.cyl("antenna",T(4.1,3.1,-.3),T(4.13,3.33,-.3),.022,.012,8);for(let h of[1,-1])u.rbox("skin2",.22,.15,.22,.02,5.3,3.02,h*.585),u.rbox("dark",.012,.09,.1,.01,5.186,3.02,h*.6);u.lathe("antenna",[[0,.13],[.05,.14],[.09,.12],[.12,.06],[.125,0]],T(5.95,2.95,0),T(0,1,0),24),u.cyl("antenna",T(9.6,1.74,0),T(9.64,2,0),.016,.01,6)}),n("canopyRail",{},u=>{for(let h of[1,-1])u.side=h,u.tube("skin2",Array.from({length:22},(x,y)=>{let v=Fe(1.3+y*.1,0);return[v.x,v.y+.004,v.z]}),.034,10)}),n("framesFwd",{ex:[0,-.12,0]},u=>{for(let h of[1,-1]){u.side=h;for(let x of[1.3,1.75,2.2,2.7,3.2,3.64])u.frame("rib",Fe,x,.24,.98,18,.075,.01,.022+.006);for(let x of[.66,.95,1.22])u.frame("rib",Ii,x,.08,.96,18,.05,.01,.022+.02);for(let x of[.26,.42,.6,.8])u.stringer("rib",Fe,x,1.28,3.6,8,.018,.022+.016)}}),n("framesMid",{inside:!0,under:["mid","boom"],ex:[0,0,0]},u=>{for(let h of[1,-1]){u.side=h;for(let x of[4.15,4.62,5.3,5.85,6.4,6.95,7.5,8.05])u.frame("rib",Fe,x,0,.98,20,.08,.012,.022+.006);for(let x of[3.95,4.5,5.42,5.95,6.5,7.05,7.6])u.frame("rib",ze,x,x>4.5&&x<5.4?.3:.02,.98,18,.06,.012,.022+.006);for(let x of[.02,.2,.4,.58,.78])u.stringer("rib",Fe,x,3.7,8.1,12,.02,.022+.016);for(let x of[.45,.72,.97])u.stringer("rib",ze,x,3.97,8.1,14,.02,.022+.016)}u.side=1,u.box("bay",3.9,.02,1.16,5.75,1.86,0);for(let h of[.36,-.36])u.rbox("rib",4.3,.12,.05,.01,5.7,1.92,h)}),n("framesBoom",{inside:!0,under:["boom"],ex:[.55,0,0]},u=>{let h=$s(13,x=>8.45+x*.44);for(let x of[1,-1]){u.side=x;for(let y of h)u.frame("rib",Fe,y,0,.98,18,.05,.01,.022+.004);for(let y of h.filter((v,b)=>b%2===0))u.frame("rib",ze,Math.min(y,12.8),.04,.96,8,.03,.01,.022+.004,!1);for(let y of[.02,.14,.27,.4,.54,.68,.84])u.stringer("rib",Fe,y,8.1,13.78,14,.016,.022+.01)}u.side=1,u.n("boom frames",13)}),i("cheek","cheek",{ex:[-.2,-.05,1.45],open:{airframe:[0,0,0]}},(u,h,x,y)=>{u.shell(h,h.includes("|")?x:"skin2",Wn,.722,2.35,22,0,1,40,.022,!0,y),u.shell(h,x,Wn,2.35,4,14,0,1,40,.022,!0,y),s(u,h,Wn,r.cheek);for(let v of[!0,!1])u.shell(h,h,(b,w)=>Wn(.724,w).lerp(T(.724,1.27,.495),b),0,1,1,0,1,24,0,v);for(let v of[1.4,1.7,2,2.3,2.6,2.9,3.2,3.5,3.8]){let b=Wn(v,.27);u.cyl(h.replace("skin","antenna"),b,b.clone().add(T(0,0,.008)),.016,.014,10)}}),n("cheekAftP",{panel:!0,cut:"cheek",ex:[.35,-.1,1.2]},u=>{u.shell("skin|cheek","bay|cheek",Wn,4,5.95,18,0,1,40,.022,!0,"skin|cheek"),s(u,"skin|cheek",Wn,r.cheekAft);for(let[h,x]of[[1.52,.1],[1.2,.14]])u.rbox("antenna|cheek",x,.1,.02,.004,4.32,h,1.016)}),n("cheekAftS",{ex:[.35,-.1,-1.2]},u=>{u.side=-1,u.shell("skin","bay",Wn,4,5.95,18,0,1,40,.022,!0,"skin"),s(u,"skin",Wn,r.cheekAft)});for(let u of[1,-1])n(`rack${u>0?"P":"S"}`,{inside:!0,ex:[-.15,-.05,.98*u],open:{airframe:[0,0,.22*u]}},h=>{h.side=u;for(let b of[1.05,1.4,1.9,2.36,2.85,3.35,3.95,4.5,5.1,5.6])h.frame("rib",Wn,b,.05,.95,30,.045,.01,.022+.012);for(let b of[.12,.3,.5,.72,.9])h.stringer("rib",Wn,b,1.06,5.6,18,.016,.022+.016);h.box("bay",.5,.012,.22,1.45,1.09,.73),h.box("bay",2.35,.012,.31,2.88,1.09,.775),h.box("bay",.9,.012,.28,4.48,1,.76),h.box("bay",.9,.01,.26,4.5,1.32,.74);for(let[b,w,S,M,E]of[[4.32,1.23,.5,.26,"box"],[4.8,1.22,.44,.24,"dark"],[4.3,1.5,.44,.24,"dark"],[4.8,1.5,.46,.25,"box"]]){h.rbox(E,S,M,.26,.012,b,w,.71);for(let A of[-.3,-.1,.1])h.cyl("brass",T(b+A*S,w-M*.2,.84),T(b+A*S,w-M*.2,.86),.016,.014,10);for(let A=0;A<4;A++)h.box("line",S*.4,.006,.006,b+S*.2,w+M*(.05+A*.09),.842);for(let A of[-.44,.44])h.cyl("steel",T(b+A*S,w+M*.5,.81),T(b+A*S,w+M*.5+.02,.81),.012,.012,6)}h.tube("wire",[[3.9,1.34,.95],[4.3,1.31,.93],[4.9,1.31,.9],[5.5,1.36,.72]],.013,20),h.tube("hose",[[3.9,1.05,.9],[4.6,1.04,.92],[5.3,1.1,.78],[5.6,1.3,.6]],.016,20),h.box("bay",2.4,.01,.3,2.8,1.3,.78);let x=[[1.16,1.23,.3,.2,.16,"dark"],[1.64,1.24,.36,.22,.26,"box"],[2.12,1.24,.34,.22,.28,"dark"],[2.6,1.23,.36,.2,.28,"box"],[3.1,1.24,.4,.22,.28,"box"],[3.64,1.24,.44,.22,.28,"dark"],[1.9,1.47,.3,.18,.26,"box"],[2.36,1.48,.4,.19,.26,"dark"],[2.94,1.48,.5,.2,.26,"box"],[3.6,1.5,.46,.22,.26,"box"]],y=b=>b<1.25?Pt(.76,.85,oe((b-1)/.25)):b<2?Pt(.85,.925,(b-1.25)/.75):.935;x.forEach(([b,w,S,M,E,A],C)=>{let P=Math.min(.8,y(b-S/2)-.02-E/2);h.rbox(A,S,M,E,.012,b,w,P);let B=P+E/2;for(let I of[-.3,0,.3])h.cyl(C%2?"steel":"brass",T(b+I*S,w-M*.22,B),T(b+I*S,w-M*.22,B+.022),.016,.014,10);for(let I of[-.42,.42])h.torus("line",.022,.004,T(b+I*S,w+M*.18,B+.008),T(0,0,1),10,5);if(C%2)for(let I=0;I<5;I++)h.box("line",S*.5,.006,.006,b,w+M*(.1+I*.07),B+.002)}),h.n("avionics boxes",10);let v=[[1.64,2.12],[2.12,2.6],[2.6,3.1],[3.1,3.64]];for(let[b,w]of v)h.tube("wire",[[b,1.11,y(b)],[(b+w)/2,1.055,y((b+w)/2)+.005],[w,1.11,y(w)]],.011,12);for(let[b,w]of[[1.9,2.36],[2.36,2.94],[2.94,3.6]])h.tube("wire",[[b,1.39,y(b)+.01],[(b+w)/2,1.335,y((b+w)/2)+.015],[w,1.39,y(w)+.01]],.01,12);h.tube("wire",[[1.25,1.28,.83],[2,1.315,.93],[3,1.32,.95],[3.9,1.34,.94]],.013,30),h.n("looms",8),h.tube("line",[[.95,1.2,.6],[1.3,1.17,.64],[2.4,1.15,.62],[3.8,1.14,.62]],.04,30,10),h.n("ducts"),h.cyl("antenna",T(.98,1.2,.76),T(.9,1.2,.81),.035,.03,12)});for(let u of[1,-1])n("",{ex:[.2,.2,.4*u]},h=>{h.side=u;let x=u>0?"|boom":"",y=(w,S,M,E=0)=>{let A=w(S,M);return T(A.x,A.y,A.z+E)};for(let w of[6.35,7]){let S=y(Fe,w,.5);h.tube(`antenna${x}`,[[w,S.y,S.z-.01],[w+.02,S.y,S.z+.05],[w+.2,S.y,S.z+.05],[w+.22,S.y,S.z-.01]],.012,12)}let v=y(Fe,12.1,.5);h.rbox(`skin2${x}`,.26,.2,.14,.02,v.x,v.y,v.z+.02,0,0,-.06),h.box(`dark${x}`,.2,.14,.01,v.x,v.y,v.z+.092,0,0,-.06);for(let[w,S]of[[8.6,.4],[10.2,.42],[13,.4]]){let M=y(Fe,w,S);h.cyl(`antenna${x}`,M,T(M.x,M.y,M.z+.018),.026,.02,12)}for(let[w,S]of[[4.2,.4],[4.2,.66],[5,.72]]){let M=y(ze,w,S);h.tube("antenna",[[w,M.y,M.z-.01],[w+.02,M.y,M.z+.06],[w+.19,M.y,M.z+.06],[w+.21,M.y,M.z-.01]],.013,12)}let b=y(ze,4.75,.45);h.cyl("antenna",b,T(b.x-.02,b.y,b.z+.1),.012,.01,8),h.cyl("lens2",T(b.x-.01,b.y-.14,b.z),T(b.x-.01,b.y-.14,b.z+.02),.035,.03,14)});for(let u of[1,-1])n(`fittings${u>0?"P":"S"}`,{ex:[.2,.1,1.1*u]},h=>{h.side=u;let x=u>0?"|boom":"",y=(b,w,S)=>b(w,S);{let b=Ye[0];Pm(h,T(b.top[0],b.top[1],.765),T(b.lug[0],b.lug[1],.795))}let v=y(Wn,1.14,.46);h.cyl("antenna",T(v.x,v.y,v.z-.004),T(v.x,v.y,v.z+.016),.05,.046,20),h.cyl("dark",T(v.x,v.y,v.z+.014),T(v.x,v.y,v.z+.026),.03,.026,16),h.bolts("antenna",T(v.x,v.y,v.z+.014),T(0,0,1),.04,6,.005,.005);for(let[b,w,S,M]of[[1.86,.52,.16,.06],[2.78,.2,.2,.05],[3.6,.6,.1,.1],[3.3,.24,.12,.04]]){let E=y(Wn,b,w);h.rbox("antenna",S,M,.012,.005,E.x,E.y,E.z+.003);for(let A=0;A<3;A++)h.box("dark",S*.84,M*.16,.004,E.x,E.y+(A-1)*M*.27,E.z+.011)}for(let[b,w]of[[1.45,.42],[2.1,.5],[2.6,.5],[3.1,.5],[3.75,.48]]){let S=y(Wn,b,w);h.rbox("antenna",.07,.016,.014,.004,S.x,S.y,S.z+.004),h.cyl("steel",T(S.x+.045,S.y,S.z),T(S.x+.045,S.y,S.z+.01),.007,.007,8)}for(let[b,w]of[[6.1,.36],[7.25,.4],[8.9,.34],[9.9,.36],[11,.4],[12.6,.36]]){let S=y(Fe,b,w);h.cyl(`antenna${x}`,T(S.x,S.y,S.z-.004),T(S.x,S.y,S.z+.006),.036,.034,18),h.cyl(`dark${x}`,T(S.x,S.y,S.z+.005),T(S.x,S.y,S.z+.009),.02,.02,14)}for(let[b,w]of[[6.5,.28],[7.6,.28],[9.3,.24],[10.5,.26],[11.7,.24]]){let S=y(Fe,b,w);h.rbox(`antenna${x}`,.1,.02,.016,.005,S.x,S.y,S.z+.004)}for(let[b,w]of[[3.9,.5],[4.5,.52],[5.15,.5]]){let S=y(ze,b,w);h.cyl("antenna",T(S.x,S.y,S.z-.004),T(S.x,S.y,S.z+.008),.024,.02,12)}});for(let u of[-1])n("",{ex:[-.3,-.4,.3*u]},h=>{h.side=u;let x=.11,y=T(1.5,.95,.617);h.lathe("antenna",[[0,.03],[.01,x*.8],[.06,x],[.14,x],[.22,x*.7],[.24,0]],y,T(1,0,0),26),h.cyl("lampW",T(y.x-.004,y.y,y.z),T(y.x+.02,y.y,y.z),x*.8,x*.8,26),h.torus("antenna",x*.82,.008,T(y.x-.004,y.y,y.z),T(1,0,0),26,8),h.rbox("strut",.12,.1,.06,.01,y.x+.12,1.02,.617)});for(let u of[1,-1]){let h=u>0?"|wing":"",x=u>0?"P":"S";n(`wingTop${x}`,{panel:u>0,cut:u>0?"wing":void 0,ex:[.1,.3,1.5*u]},y=>{y.side=u,y.shell(`skin${h}`,u>0?"bay|wing":"skin",Tr,.6,2.46,10,0,1,20,.012,!1,`skin${h}`)}),n(`wing${x}`,{ex:[.1,0,1.5*u]},y=>{y.side=u,y.shell("skin2","bay",xl,.6,2.46,10,0,1,20,.012,!0,"skin2"),y.add(_b(),"skin"),y.rbox("skin2",.62,.17,.22,.025,5.14,1.725,2.575),y.cyl(u>0?"lampR":"lampG",T(4.84,1.725,2.57),T(4.81,1.725,2.57),.04,.03,16);for(let[v,b]of[[1.61,1.35],[2.37,1.42]]){y.rbox("skin2",.6,1.65-b,.165,.05,5.12,(1.65+b)/2,v),y.rbox("antenna",.74,.05,.08,.02,5.12,b+.005,v);for(let w of[4.9,5.34])y.cyl("steel",T(w,b,v-.05),T(w,b,v+.05),.014,.014,8)}Rm(y,Tr,xl,Fe)}),n(`wingRibs${x}`,{under:u>0?["wing"]:["none"],ex:[.1,0,1.5*u]},y=>{y.side=u;for(let v of[.7,1,1.3,1.6,1.9,2.2,2.4])_(y,v);for(let v of[.2,.45,.7]){let b=Tr(.62,v),w=Tr(2.44,v);y.add(Lm(b,w,.1),"rib")}y.n("wing ribs",7),y.tube("wire",[[5,1.73,.62],[5.02,1.72,1.4],[5,1.7,2.4]],.012,16)}),n(`store${x}`,{ex:[.1,-.55,1.5*u],store:!0},y=>{y.side=u;let v=(b,w=0,S=0)=>T(b,1.17+w,2.37+S);y.lathe("store",[[.012,0],[.012,.192],[0,.196],[0,.205],[.03,.207],[.05,.2],[1.6,.2],[1.62,.196],[1.62,.186],[1.6,.184],[1.6,0]],v(4.5),T(1,0,0),40);for(let[b,w]of[[1,0],[6,.074],[12,.148]])for(let S=0;S<b;S++){let M=S/b*Math.PI*2+.26,E=w*(b===12?1-.03*(S%2):1);y.cyl("void",v(4.52,Math.sin(M)*E,Math.cos(M)*E),v(4.508,Math.sin(M)*E,Math.cos(M)*E),.031,.031,14),y.torus("store",.0325,.0028,v(4.507,Math.sin(M)*E,Math.cos(M)*E),T(1,0,0),16,5)}for(let b of[4.94,5.3,5.98])y.torus("store",.2,.005,v(b),T(1,0,0),40,6);for(let b of[4.96,5.28])y.rbox("antenna",.07,.04,.05,.008,b,1.385,2.37);y.rbox("antenna",.5,.05,.06,.01,5.12,1.38,2.37)})}for(let u of[1,-1]){let h=u>0?"|engine":"",x=u>0?"P":"S";n(`cowl${x}`,{panel:u>0,cut:u>0?"engine":void 0,ex:[.1,.75,1.9*u]},y=>{y.side=u,y.shell(`skin${h}`,`bay${h}`,vs,5.5,6.98,15,.12,.7,32,.016,!0,`skin${h}`),s(y,`skin${h}`,vs,r.cowl),Am(y,`skin${h}`,vs)}),n(`nac${x}`,{ex:[.1,.05,1.05*u]},y=>{y.side=u,y.shell("skin","dark",vs,5.3,5.5,7,0,1,44,.016,!0,"rim"),y.shell("skin","bay",vs,5.5,6.98,8,.7,1,14,.016,!0,"skin"),y.shell("skin","bay",vs,5.5,6.98,8,0,.12,6,.016,!0,"rim"),y.torus("skin",.29,.045,T(5.31,2.41,1.04),T(1,0,0),36,10),y.rbox(`skin2${h}`,1.5,.36,.3,.05,6.15,2.06,.67),y.rbox(`skin2${h}`,1.5,.4,.2,.04,6.2,2.4,.64),y.rbox(`skin2${h}`,1.6,.17,.44,.04,6.3,2.67,.66,0),y.rbox("rib",1.36,.6,.02,.008,6.2,2.36,.6);for(let b of[5.62,5.9,6.2,6.5,6.8])y.box("line",.016,.58,.02,b,2.36,.618);for(let b of[2.16,2.36,2.56])y.box("line",1.34,.012,.016,6.2,b,.616);for(let b of[2.12,2.62])y.rbox("rib",1.4,.05,.2,.012,6.2,b,.67),y.box("skin2",.02,.07,.22,5.488,b,.67);let v=(b,w,S)=>{let M=vs(b,w);return T(M.x,Pt(2.39,M.y,S),Pt(1.035,M.z,S))};for(let[b,w,S]of[[.03,"steel",.013],[.07,"hose",.011],[.95,"wire",.008],[.925,"wire",.008],[.89,"hose",.012]]){y.tube(w,$s(10,M=>v(5.58+M*.145,b+.006*Math.sin(M*1.3),.9)),S,44);for(let M of[5.66,6.02,6.55,6.8]){let E=v(M,b,.9);y.rbox("steel",.022,.034,.034,.006,E.x,E.y,E.z)}}for(let b=0;b<24;b++)for(let w of[.1,.86,.99]){let S=v(5.57+b*.06,w,.935),M=v(5.57+b*.06,w,.915);y.cyl("steel",S,M,.006,.005,5)}y.n("shroud lines",4),y.lathe("dark",[[5.4,.02],[5.36,.3]].reverse(),T(0,2.41,1.04),T(1,0,0),30),y.lathe("dark",[[5.4,.02],[5.36,.3]],T(0,2.41,1.04),T(1,0,0),30);for(let b of[5.75,6.3,6.85])y.torus("rib",.318,.012,T(b,2.39,1.035),T(1,0,0),36,6)}),n(`exh${x}`,{ex:[.95,.15,1.15*u],open:{engines:u>0?[.85,0,.15]:[0,0,0]}},y=>{y.side=u;let v=[[6.98,7.5,.1,.6,!0],[6.98,7.5,.6,1,!1],[6.98,7.5,0,.1,!1],[7.5,7.68,0,1,!1]];for(let[b,w,S,M,E]of v){let A=E?h:"";y.shell(`skin${A}`,`dark${A}`,vs,b,w,6,S,M,44*(M-S)|0,.03,!0,`dark${A}`)}for(let b of[!0,!1])y.shell("dark","dark",(w,S)=>vs(6.99,S).lerp(T(6.99,2.35,1.03),w),0,1,1,0,1,44,0,b);for(let[b,w]of[[2.56,1.16],[2.36,1.2],[2.15,1.16]])y.tube("hot",[[6.86,2.4+(b-2.36)*.4,1.04],[7.05,b-.01,1.05],[7.25,b,w-.04],[7.48,b,w]],.093,18,16),y.torus("steel",.097,.008,T(7.08,b-.008,1.06),T(1,0,.1),24,6),y.torus("steel",.097,.008,T(7.4,b,w-.008),T(1,0,.1),24,6);for(let[b,w]of[[2.43,.44],[2.265,.5],[2.1,.4]])y.rbox("hot",.5,.14,w,.03,7.36,b,1.02,0,.1,0),y.rbox("dark",.05,.09,w-.08,.01,7.6,b,1.04,0,.1,0);for(let b=0;b<6;b++)y.box(`dark${h}`,.05,.02,.4,7.12+b*.075,2.752-b*.002,1.03,0,0,.5);y.rbox("skin2",.24,.16,.13,.03,7.2,2.377,1.425),y.rbox("lampW",.1,.1,.02,.01,7.16,2.377,1.493),y.tube("antenna",[[7.3,2.68,1.24],[7.31,2.76,1.3],[7.33,2.765,1.42],[7.4,2.765,1.72]],.016,14),y.cyl("antenna",T(7.36,2.765,1.6),T(7.42,2.765,1.83),.034,.03,12),y.cyl("antenna",T(7.42,2.765,1.83),T(7.46,2.765,2),.013,.013,8),y.torus("antenna",.045,.009,T(7.46,2.765,1.98),T(.2,0,1),14,6),u<0&&(y.cyl("antenna",T(6.5,2.74,.93),T(6.5,2.79,.93),.03,.02,10),y.cyl("antenna",T(6.5,2.79,.93),T(6.5,2.92,.93),.008,.006,8))})}n("finP",{panel:!0,cut:"fin",ex:[1,.2,.85]},u=>{u.shell("skin|fin","bay|fin",qn,1.1,3.655,24,0,.8,22,.014,!0,"skin|fin"),gd(u,"skin|fin",qn)}),n("finS",{ex:[1,.2,-.75]},u=>{u.side=-1,u.shell("skin","bay",qn,1.1,3.655,24,0,.8,22,.014,!0,"skin2"),gd(u,"skin",qn)}),n("fin",{ex:[1,.2,0]},u=>{for(let x of[1,-1])u.side=x,u.shell("skin2","bay",qn,1.1,3.655,18,.8,1,4,.01,!0,"skin2");u.side=1;for(let x of[1,-1]){u.side=x;for(let y of[!0,!1])u.shell("skin2","skin2",(v,b)=>{let w=qn(3.65,b);return T(w.x,w.y,w.z*(1-v))},0,1,1,0,1,18,0,y)}u.side=1,u.shell("skin2","skin2",(x,y)=>{let v=qn(x,1);return v.z*=1-2*y,v},1.1,3.655,18,0,1,1,0,!0);for(let x=0;x<9;x++){let y=1.5+x*.25,v=$s(9,w=>qn(y,.06+w*.09)),b=[];for(let w=0;w<8;w++)b.push([v[w],v[w+1]]);for(let[w,S]of b)for(let M of[1,-1])u.cyl("rib",T(w.x,w.y,(w.z-.02)*M),T(S.x,S.y,(S.z-.02)*M),.009,.009,4,!0);u.add(vd(v,.02),"rib")}for(let x of[.3,.62])for(let y=0;y<12;y++){let v=qn(1.45+y*.175,x),b=qn(1.45+(y+1)*.175,x);u.add(Lm(T(v.x,v.y,0),T(b.x,b.y,0),v.z*1.7,!0),"rib")}let h=(x,y,v,b)=>u.tube(v,$s(18,w=>{let S=qn(1.35+w*.1,x+.006*Math.sin(w*1.7));return T(S.x,S.y,S.z-y)}),b,60);h(.47,.05,"wire",.011),h(.495,.052,"wire",.008),h(.53,.05,"hose",.01),h(.555,.05,"steel",.007);for(let x=0;x<9;x++){let y=1.5+x*.25;if(y>3)continue;let v=qn(y,.512);u.rbox("steel",.11,.014,.012,.003,v.x,v.y+.018,v.z-.036);for(let b=1;b<9;b++){let w=qn(y,.06+b*.085);u.cyl("steel",T(w.x,w.y+.006,w.z-.022),T(w.x,w.y+.006,w.z-.016),.005,.004,5)}}for(let[x,y]of[[.485,"brass"],[.54,"steel"]]){let v=qn(3.06,x);u.rbox(y,.07,.05,.035,.006,v.x,v.y,v.z-.045)}u.n("fin looms",4),u.n("fin clamps",6),u.n("fin ribs",9),u.cyl("antenna",T(14.5,3.62,0),T(14.56,4.9,0),.011,.004,6),u.rbox("antenna",.1,.06,.09,.02,14.98,3.48,0),u.ball("lampW",.03,15.02,3.48,0)}),n("boomEnd",{ex:[1.3,0,0]},u=>{for(let h of[1,-1]){u.side=h;let x=h>0?"|boom":"",y=(v,b)=>xd(Fe,v,b);u.shell(`skin2${x}`,`bay${x}`,y,0,1,9,0,1,18,.012,!0,`skin2${x}`);for(let v of[!1,!0])u.shell(`skin2${x}`,`skin2${x}`,(b,w)=>{let S=y(b,0);return T(S.x,S.y,S.z*(1-w))},0,1,9,0,1,1,0,v);for(let v of[!1,!0])u.shell(`skin${x}`,`skin${x}`,(b,w)=>{let S=Fe(12.9+b*.92,0);return T(S.x,S.y+.004,S.z*(1-w))},0,1,2,0,1,1,0,v)}for(let h of[1,-1]){u.side=h;let x=h>0?"|boom":"",y=ze(12.955,1).y;for(let v of[!1,!0])u.shell(`skin2${x}`,`skin2${x}`,(b,w)=>ze(12.955,w).lerp(T(12.955,y,0),b),0,1,1,0,1,12,0,v)}u.side=1,u.rbox("skin2",.3,.22,.16,.04,13.9,.98,0),Cm(u,Fe)});let a=.004,l=T(14.06,1.262-a,0),c=u=>Cn(l,vb,-u.stab*xb),f=.112,m=14.11,p=u=>Math.sqrt(oe(1-oe((Math.abs(u)-1.6)/.1035)**2)),d=u=>(h,x)=>{let y=Math.abs(h)/1.702,v=1-p(h),b=Pt(13.6,13.74,y)+.12*v,w=Pt(14.718,14.548,y)-.13*v;return T(Pt(b,w,x),1.255-a+(u?Pt(.104,.076,y):-Pt(.069,.05,y))*_d(x)*Math.max(.04,p(h)),h)},g=u=>(u-13.6)/1.118;n("stabTop",{local:c,panel:!0,cut:"fin",ex:[1.6,.55,.2]},u=>u.shell("skin|fin","bay|fin",d(!0),f+.03,1.6,8,.06,.92,12,.008,!1,"skin|fin")),n("stab",{local:c,ex:[1.55,-.15,0]},u=>{let h=(y,v,b,w,S,M)=>u.shell("skin","skin2",d(!0),y,v,b,w,S,M,.008,!1,"skin2");h(-1.6,-f,10,0,1,14),h(-1.702,-1.6,7,0,1,14),h(f,1.6,10,0,.06,2),h(f,1.6,10,.92,1,2),h(1.6,1.702,7,0,1,14),h(f,f+.03,1,.06,.92,12);for(let y of[.2,.4,.62,.84,1.08,1.32,1.5])u.add(vd($s(9,v=>d(!0)(y,.08+v*.1)),.016,$s(9,v=>d(!1)(y,.08+v*.1))),"rib");for(let y of[.25,.62]){let v=d(!1)(.16,y),b=d(!1)(1.6,y);u.cyl("rib",T(v.x,1.25-a,v.z),T(b.x,1.25-a,b.z),.014,.014,6)}u.n("tailplane ribs",7);for(let[y,v,b]of[[-1.702,-1.6,7],[-1.6,-f,10],[f,1.6,10],[1.6,1.702,7]])u.shell("skin2","skin2",d(!1),y,v,b,0,1,14,.008,!0,"skin2");u.shell("bay","bay",(y,v)=>d(!1)(y,v).add(T(0,.012,0)),.14,1.58,8,.1,.9,10,0,!1);for(let y of[f,-f])for(let v of[!0,!1])u.shell("skin2","skin2",(b,w)=>d(!0)(y,b).lerp(d(!1)(y,b),w),0,1,14,0,1,1,0,v);for(let y of[1.702,-1.702])for(let v of[!0,!1])u.shell("skin2","skin2",(b,w)=>d(!0)(y,b).lerp(d(!1)(y,b),w),0,1,14,0,1,1,0,v);let x=g(m);for(let y of[!0,!1])u.shell("skin2","skin2",d(y),-f,f,2,x,1,8,0,!y);for(let y of[!0,!1])u.shell("skin2","skin2",(v,b)=>d(!0)(v,x).lerp(d(!1)(v,x),b),-f,f,2,0,1,1,0,y);u.cyl("strut",T(l.x,l.y,f+.01),T(l.x,l.y,-f-.01),.026,.026,16);for(let y of[.075,-.075])u.rbox("strut",.09,.05,.02,.006,l.x+.035,l.y,y);for(let y of[1,-1])for(let v of[.7,.95,1.2]){let b=d(!0)(y*v,1);u.cyl("strut",T(b.x-.01,1.235-a,b.z),T(b.x+.085,1.232-a,b.z),.004,.0015,5)}for(let y of[.026,-.026])u.rbox("strut",.05,.07,.012,.004,gl[0],gl[1]+.02,Yi+y);u.cyl("strut",T(...gl,Yi+.038),T(...gl,Yi-.038),.01,.01,8),u.n("static wicks",6)}),n("stabHinge",{ex:[1.2,0,0]},u=>{for(let h of[.05,-.05])u.rbox("strut",.15,.062,.018,.006,l.x-.06,l.y,h),u.cyl("strut",T(l.x,l.y,h+.012),T(l.x,l.y,h-.012),.044,.044,18);for(let h of[.066,-.066])u.cyl("strut",T(l.x,l.y,h+.006),T(l.x,l.y,h-.006),.02,.02,6);u.n("hinge fittings",2);for(let h of[.026,-.026])u.rbox("strut",.07,.05,.012,.005,ml[0]-.018,ml[1],Yi+h);u.cyl("strut",T(...ml,Yi+.038),T(...ml,Yi-.038),.01,.01,8)});{let u=T(...ml,Yi),h=T(...gl,Yi),x=h.clone().sub(u).normalize(),y=v=>h.clone().applyMatrix4(c(v));n("stabJack",{ex:[1.25,-.1,0],local:v=>$i(u,h,u,y(v))},v=>{v.cyl("strut",u,u.clone().addScaledVector(x,.212),.024,.027,18),v.cyl("steel",u.clone().addScaledVector(x,.198),u.clone().addScaledVector(x,.214),.027,.027,18),v.torus("steel",.016,.01,u,T(0,0,1),16,8),v.tube("strut",[u.clone().addScaledVector(x,.05).add(T(0,0,.026)),T(u.x+.01,u.y+.02,Yi+.05),T(u.x-.04,u.y-.01,Yi+.02)],.006,12),v.n("tailplane actuator")}),n("stabJackRod",{ex:[1.3,-.05,0],local:v=>$i(h,u,y(v),u)},v=>{v.cyl("steel",h,h.clone().addScaledVector(x,-.222),.013,.013,12),v.torus("steel",.016,.01,h,T(0,0,1),16,8)})}fm(n);function _(u,h){u.add(vd($s(11,x=>Tr(h,.02+x*.096)),.012,$s(11,x=>xl(h,.02+x*.096))),"rib")}}function yb(n){let t=[[7.3,.682],[7.85,.517],[8.8,.507],[9.4,.672]],e=a=>{let l=0;for(;l<2&&t[l+1][0]<a;)l++;return Pt(t[l][1],t[l+1][1],oe((a-t[l][0])/(t[l+1][0]-t[l][0])))},i=-.43,s=.29,r=(a,l)=>T(a,e(a),Pt(s-.03,i+.03,l));n.shell("skin2","bay",r,7.3,9.4,18,0,1,4,.008,!0,"skin2");for(let[a,l]of[[s,"|boom"],[i,""]])n.shell(`skin2${l}`,`bay${l}`,(c,f)=>T(c,Pt(.74,e(c),f),f>.99?a+(a>0?-.03:.03):a),7.32,9.38,18,0,1,3,.006,a>0,`skin2${l}`);for(let[a,l]of[[7.95,.34],[8.35,.34],[8.76,.34]]){n.rbox("box",l,.05,.4,.012,a,.565,.02),n.rbox("dark",l,.06,.4,.01,a,.63,.02);for(let c of[-.12,0,.12])n.box("line",.02,.012,.38,a+c,.594,.02);for(let c of[-.1,.1])n.cyl("brass",T(a+c,.63,.22),T(a+c,.63,.245),.014,.012,8)}let o=a=>{let l=.5;for(;l<1&&Fe(a,l).y>.742;)l+=.005;return Math.abs(Fe(a,l).z)-.02};for(let[a,l]of[[s,"|boom"],[i,""]])for(let c of[!0,!1])n.shell(`skin2${l}`,`skin2${l}`,(f,m)=>T(f,.74,a>0?Pt(Math.min(o(f),a),a,m):Pt(Math.max(-o(f),a),a,m)),7.34,9.36,18,0,1,1,0,c);for(let a of[7.33,9.37])for(let l of[!0,!1])n.shell("skin2","skin2",(c,f)=>T(a,Pt(.742,e(a),c),Pt(i+.01,s-.01,f)),0,1,1,0,1,1,0,l);n.tube("wire",[[7.8,.63,.245],[8.15,.61,.262],[8.55,.61,.262],[8.95,.66,.2]],.01,20)}function vd(n,t,e){let i=[],s=e||n.map(c=>T(c.x,c.y,-c.z)),r=n.map((c,f)=>c.clone().lerp(s[f],t/Math.max(.05,c.distanceTo(s[f])))),o=s.map((c,f)=>c.clone().lerp(n[f],t/Math.max(.05,c.distanceTo(n[f])))),a=(c,f,m,p)=>{for(let d of[c,f,m,f,p,m,c,m,f,f,m,p])i.push(d.x,d.y,d.z)};for(let c=0;c<n.length-1;c++){let f=y=>[r[c].clone().lerp(o[c],y),r[c+1].clone().lerp(o[c+1],y)],[m,p]=f(0),[d,g]=f(.25),[_,u]=f(.75),[h,x]=f(1);a(m,p,d,g),a(_,u,h,x),c%2===0&&a(d,g,_,u)}let l=new fe;return l.setAttribute("position",new Xt(i,3)),l.computeVertexNormals(),l}function Lm(n,t,e,i=!1){let s=t.clone().sub(n),r=new Ke(i?e:.012,s.length(),i?.012:e),o=s.clone().normalize(),a=i?T(0,0,1):T(1,0,0).addScaledVector(o,-o.x).normalize(),l=a.clone().cross(o),c=n.clone().add(t).multiplyScalar(.5);return i||(c.y-=e/2),r.applyMatrix4(new Bt().makeBasis(a,o,l).setPosition(c)),r}function _b(){let n=[];for(let e=0;e<20;e++){let[i,s]=[Tr(2.46,e/20),Tr(2.46,(e+1)/20)],[r,o]=[xl(2.46,e/20),xl(2.46,(e+1)/20)];for(let a of[i,r,s,s,r,o])n.push(a.x,a.y,a.z)}let t=new fe;return t.setAttribute("position",new Xt(n,3)),t.computeVertexNormals(),t}var bd=T(0,0,1),si=(n,t,e,i,s,r,o)=>{let a=i.clone().sub(e),l=a.clone().normalize(),c=l.clone().cross(o).normalize(),f=c.clone().cross(l),m=new Ke(a.length(),r,s);m.applyMatrix4(new Bt().makeBasis(l,f,c).setPosition(e.clone().add(i).multiplyScalar(.5))),n.add(m,t)},bb="#58e39a";function Um(){let n=document.createElement("canvas");n.width=512,n.height=512;let t=n.getContext("2d"),e=new ps(n);e.colorSpace=yn;let i="",s=(o,a,l,c=22,f="left")=>{t.font=`600 ${c}px Inter, Arial, sans-serif`,t.textAlign=f,t.fillText(o,a,l)},r=(o,a)=>{t.save(),t.translate(o%2*256,o>1?256:0),t.beginPath(),t.rect(0,0,256,256),t.clip(),t.fillStyle="#030705",t.fillRect(0,0,256,256),t.strokeStyle=t.fillStyle=bb,t.lineWidth=3,a(),t.restore()};return{tex:e,draw(o,a={},l=!1){let c=(p,d)=>Math.round((p||0)/d),f=(-(a.yaw||0)%360+360)%360,m=l?[c(o.nr,.5),c(o.torque,1),c(f,1),c(a.pitch,.5),c(a.roll,.5),c(a.y,.3),c(o.core,100)].join():`far${c(o.nr,10)}`;m!==i&&(i=m,r(0,()=>{t.save(),t.translate(128,132),t.rotate(-(a.roll||0)*Math.PI/180);let p=(a.pitch||0)*4;t.beginPath(),t.moveTo(-84,p),t.lineTo(-22,p),t.moveTo(22,p),t.lineTo(84,p);for(let d of[-40,40])t.moveTo(-26,p+d),t.lineTo(26,p+d);t.stroke(),t.restore(),t.beginPath(),t.moveTo(116,138),t.lineTo(128,130),t.lineTo(140,138),t.stroke(),s(String(Math.round(f)).padStart(3,"0"),128,32,26,"center"),s(`${Math.round(o.torque||0)}%`,10,60),s(`${Math.max(0,Math.round((a.y||0)*3.281))}`,246,60,22,"right"),s("FLT",10,246,18),s("ENG",246,246,18,"right")}),r(1,()=>{[["TQ",o.torque/115],["TQ",o.torque/115],["NG",o.core/47e3],["NG",o.core/47e3],["NR",o.nr/115]].forEach(([p,d],g)=>{let _=22+g*46;t.strokeRect(_,40,24,160);let u=156*Math.min(1,Math.max(0,d||0));t.fillRect(_+3,198-u,18,u),s(p,_+12,226,18,"center")}),s(`${Math.round(o.nr)}`,128,28,24,"center")}),r(2,()=>{t.strokeRect(22,22,212,212),t.save(),t.translate(128,138),t.rotate(-f*Math.PI/180),t.lineWidth=2,t.beginPath(),t.arc(0,0,46,0,7),t.moveTo(84,0),t.arc(0,0,84,0,7);for(let[p,d,g,_]of[[-90,-20,10,-70],[10,-70,80,-30],[-60,60,40,30]])t.moveTo(p,d),t.lineTo(g,_);t.stroke(),s("N",0,-88,20,"center"),t.restore(),t.beginPath(),t.moveTo(128,122),t.lineTo(138,150),t.lineTo(118,150),t.closePath(),t.stroke()}),r(3,()=>{["ENG 1","ENG 2","HYD","FUEL","ELEC"].forEach((p,d)=>{s(p,20,50+d*40,22),s(d<2?o.nr>5?"RUN":"OFF":"OK",236,50+d*40,22,"right")})}),e.needsUpdate=!0)}}}function Fm(n){let t=[[1.31,1.84],[1.75,1.86],[2.66,2.2],[2.63,2.765],[1.74,2.4],[1.31,2.08]],e=[[2.79,2.08],[3.36,2.15],[3.78,2.74],[3.74,2.805],[2.76,2.805]],i=[[1.24,1.75],[2.2,1.84],[3.62,1.93],[3.96,1.93],[3.98,2.876],[2.72,2.87],[1.7,2.47],[1.23,2.12]],s=(m,p)=>{let d=m.reduce((g,_)=>[g[0]+_[0]/m.length,g[1]+_[1]/m.length],[0,0]);return m.map(([g,_])=>[g+(d[0]-g)*p,_+(d[1]-_)*p])},r=m=>(p,d)=>mi(p,d)+m,o=(m,p)=>{m.plate(p,i,[s(t,-.015),s(e,-.02)],.022,mi),m.plate(p.includes("|")?"cabin|sill":"cabin",s(i,.01),[s(t,.01),s(e,.01)],.012,r(-.024))},a=(m,p,d)=>{m.plate(d,s(p,-.07),[p],.022,r(.015),.003),m.plate("cabin",s(p,-.05),[s(p,.035)],.02,r(-.01)),m.plate("seal",s(p,-.004),[s(p,.016)],.006,r(.0165)),m.plate("glass",s(p,-.02),[],.006,r(-.002)),p.forEach(([g,_],u)=>{let[h,x]=p[(u+1)%p.length],y=Math.max(2,Math.round(Math.hypot(h-g,x-_)/.07)),v=s(p,-.038),b=v[(u+1)%p.length];for(let w=0;w<y;w++){let S=(w+.5)/y,M=Pt(v[u][0],b[0],S),E=Pt(v[u][1],b[1],S);m.cyl("antenna",T(M,E,mi(M,E)+.014),T(M,E,mi(M,E)+.018),.006,.005,6)}})},l=(m,p,d)=>{let g=mi(p,d)-.02;m.tube("cabin",[[p-.07,d,g],[p-.07,d-.01,g-.05],[p+.07,d+.03,g-.05],[p+.07,d+.04,g]],.009,18,8)};n("canopyP",{cut:"canopy",panel:!0,ex:[-.25,.55,1]},m=>{o(m,"skin|sill");for(let[p,d]of[[4.05,2.45],[4.05,2.1]])m.tube("antenna",[[p,d,.58],[p+.02,d,.66],[p+.16,d,.66],[p+.18,d,.58]],.012,12)});let c=(m,p)=>({sys:"cockpit",at:[m[0],m[1],mi(...m)],axis:T(p[0]-m[0],p[1]-m[1],mi(...p)-mi(...m)).normalize().toArray(),deg:-104});n("canopyDoorF",{ex:[-.45,.8,1.5],tilt:c([1.74,2.42],[2.64,2.79])},m=>{a(m,t,"skin"),l(m,2.1,1.97)}),n("canopyDoorR",{ex:[.05,.95,1.5],tilt:c([2.76,2.825],[3.74,2.825])},m=>{a(m,e,"skin"),l(m,3.05,2.12)}),n("canopyS",{ex:[-.25,.55,-1]},m=>{m.side=-1,o(m,"skin"),a(m,t,"skin"),a(m,e,"skin"),l(m,2.1,1.97),l(m,3.05,2.12)}),n("canopyTop",{ex:[-.35,1.05,0]},m=>{let p=[[1.25,2.12],[1.71,2.475],[2.72,2.872],[3.62,2.882]].map(([d,g])=>[d,g,mi(d,g)-.02]);for(let d=0;d<3;d++){let[g,_]=[p[d],p[d+1]],u=T(_[0]-g[0],_[1]-g[1],0),h=u.length();u.normalize();let x=T(-u.y,u.x,0),y=(v,b,w=0)=>T(g[0]+u.x*v,g[1]+u.y*v,b*Pt(g[2],_[2],v/h)).addScaledVector(x,w);m.shell("glass","glass",(v,b)=>y(v,b*2-1,.004),.02,h-.02,1,.03,.97,1,0,!0);for(let v of[1,-1]){si(m,"skin",y(-.012,v*.95,.012),y(h+.012,v*.95,.012),.062,.02,x),si(m,"cabin",y(0,v*.94,-.016),y(h,v*.94,-.016),.05,.034,x),si(m,"seal",y(.05,v*.875,.013),y(h-.05,v*.875,.013),.007,.008,x);for(let b=1;b<h/.06;b++)m.cyl("antenna",y(b*.06,v*.955,.02),y(b*.06,v*.955,.025),.0055,.005,6)}for(let[v,b]of[[.02,.06],[h-.02,.06]]){si(m,"skin",y(v,.98,.012),y(v,-.98,.012),b,.022,x),si(m,"cabin",y(v,.95,-.014),y(v,-.95,-.014),b*.8,.032,x);let w=v<.1?.036:-.036;si(m,"seal",y(v+w,.87,.013),y(v+w,-.87,.013),.007,.008,x);for(let S=-8;S<=8;S++)m.cyl("antenna",y(v,S*.11,.022),y(v,S*.11,.027),.0055,.005,6)}if(d<2){let v=y(0,d?.62:-.5,.05),b=y(.2,d?-.1:.16,.04);m.cyl("antenna",y(0,d?.62:-.5,0),v,.018,.014,12),m.tube("void",[v,v.clone().lerp(b,.5).addScaledVector(x,.018),b],.007,12,6),si(m,"void",y(.1,d?.42:-.42,.026),y(.16,d?-.62:.66,.026),.01,.018,x)}}m.plate("antenna",[[2.62,2.89],[2.95,2.9],[2.86,3.02]],[],.014,()=>.007)});let f=(m,p,d,g,_,u,h)=>{let x=new jn(_,_),y=x.attributes.uv;for(let v=0;v<4;v++)y.setXY(v,(h%2+y.getX(v))/2,((h>1?0:1)+y.getY(v))/2);x.rotateY(Math.PI/2),m.add(x,"screen",m.at(p,d,g,0,0,u))};for(let[m,p,d]of[["front",1.98,1.18],["rear",3.16,1.62]]){let g=m==="front";n(`seat_${m}`,{ex:[g?-.5:-.1,g?1.15:1.5,0],open:{cockpit:[0,g?.04:.06,0]}},_=>{_.rbox("armour",.035,.9,.5,.012,p+.335,d+.54,0,0,0,-.2),_.rbox("armour",.5,.035,.5,.012,p+.02,d+.1,0,0,0,-.08);for(let h of[1,-1]){_.plate("armour",[[p-.22,d+.1],[p+.26,d+.08],[p+.45,d+.98],[p+.3,d+.99],[p+.16,d+.86],[p+.1,d+.46],[p-.02,d+.32],[p-.2,d+.26]],[],.018,()=>h*.262+.009,.004);for(let[x,y]of[[-.12,.17],[.2,.2],[.26,.6],[.34,.9]])_.cyl("steel",T(p+x,d+y,h*.27),T(p+x,d+y,h*.277),.007,.006,8)}_.rbox("seat",.42,.08,.4,.035,p+.02,d+.165,0,0,0,-.08);for(let h=0;h<7;h++)_.rbox("seat",.075,.075,.38,.03,p+.2+h*.0165,d+.26+h*.081,0,0,0,-.2);_.rbox("seat",.1,.16,.24,.04,p+.345,d+.94,0,0,0,-.2);for(let h of[1,-1])_.rbox("seat",.13,.15,.05,.02,p+.3,d+.94,h*.14,0,h*.3,-.2);for(let h of[1,-1]){let x=(y,v=.045)=>{for(let b=0;b<y.length-1;b++)si(_,"strap",T(...y[b]),T(...y[b+1]),v,.006,T(-.9,.4,0))};x([[p+.27,d+.84,h*.08],[p+.2,d+.72,h*.09],[p+.12,d+.4,h*.05],[p+.05,d+.26,0]]),x([[p+.16,d+.24,h*.19],[p+.06,d+.262,h*.09],[p+.04,d+.26,0]]),_.cyl("steel",T(p+.22,d-.08,h*.18),T(p+.44,d+.82,h*.18),.014,.014,10),_.rbox("steel",.01,.03,.055,.003,p+.155,d+.56,h*.07,0,0,-.2)}_.lathe("steel",[[0,.032],[.01,.034],[.016,.028],[.016,0]],T(p+.045,d+.262,0),T(-.35,1,0),20),_.n("seat harnesses"),_.n("seat rails",2)}),n(`panel_${m}`,{ex:[g?-.75:-.35,g?.95:1.3,0]},_=>{let u=p-(g?.42:.5),h=d+(g?.46:.6),x=g?-.28:-.42,y=g?.31:.16,v=g?.215:.195,b=g?0:.055,w=Math.cos(x),S=Math.sin(x),M=(E,A,C=0)=>T(u+.062+C*w-E*S,h+C*S+E*w,A);_.rbox("cabin",.12,.36,.84,.03,u,h,0,0,0,x),_.shell("cabin","cabin",(E,A)=>{let C=(A*2-1)*.43,P=Math.abs(A*2-1);return T(u-.14+E*y,h+v-.05*P**4+.012*Math.sin(E*Math.PI)-E*.015,C)},0,1,8,0,1,24,.022,!1),_.tube("seat",Array.from({length:13},(E,A)=>{let C=A/6-1;return T(u-.135+y,h+v-.025-.05*Math.abs(C)**4,C*.425)}),.013,40,8);for(let E of[1,-1]){let A=M(b,E*.225,.008);_.rbox("dark",.026,.215,.215,.008,A.x,A.y,A.z,0,0,x);let C=M(b,E*.225,.0225);f(_,C.x,C.y,C.z,.15,x,g?E>0?2:3:E>0?1:0);for(let P=-2;P<=2;P++)for(let[B,I]of[[.092,P*.028],[-.092,P*.028],[P*.028,.092],[P*.028,-.092]]){let D=M(b+B,E*.225+I,.024);g?_.box("head",.008,.012,.014,D.x,D.y,D.z,0,0,x):_.rbox("head",.008,.012,.014,.002,D.x,D.y,D.z,0,0,x)}for(let P of[.092,-.092]){let B=M(b+P,E*.317,.02);_.cyl("box",B,M(b+P,E*.317,.034),.007,.006,12)}_.n("displays")}if(g){let E=M(.1,0,.1);_.rbox("cabin",.15,.13,.24,.03,E.x,E.y,0,0,0,-.12);for(let C of[1,-1])_.lathe("seat",[[0,.046],[.02,.05],[.03,.046],[.03,.036],[.01,.034]],T(E.x+.07,E.y-.008,C*.055),T(1,-.12,0),28),_.cyl("lens",T(E.x+.072,E.y-.008,C*.055),T(E.x+.084,E.y-.01,C*.055),.035,.033,24);let A=M(-.1,0,.07);_.rbox("cabin",.11,.25,.17,.02,A.x,A.y,0,0,0,-.16),f(_,A.x+.0565,A.y+.045,0,.1,-.16,2);for(let C=0;C<8;C++)_.rbox("line",.008,.009,.014,.002,A.x+.05,A.y-.045-(C>>2)*.03,(C%4-1.5)*.03,0,0,-.16);for(let C of[1,-1])_.tube("seat",[[A.x,A.y-.02,C*.09],[A.x+.07,A.y-.03,C*.125],[A.x+.08,A.y-.12,C*.125]],.018,16,10),_.cyl("line",T(A.x+.078,A.y+0,C*.125),T(A.x+.078,A.y-.012,C*.125),.008,.008,10)}else{for(let[E,A]of[[.115,.034],[.115,-.034],[.045,0],[-.03,0]]){let C=E===.045?.036:.028;_.lathe("head",[[0,C+.005],[.008,C+.004],[.008,C]],M(E,A,0),T(w,S,0),26),_.cyl("void",M(E,A,0),M(E,A,.004),C,C,24),si(_,"line",M(E,A,.006),M(E+C*.7,A+C*.3,.006),.003,.002,T(w,S,0));for(let P=0;P<11;P++){let B=(P/10-.5)*4.6,[I,D]=[Math.cos(B),Math.sin(B)],k=P%5?.82:.7;si(_,"line",M(E+I*C*k,A+D*C*k,.0046),M(E+I*C*.94,A+D*C*.94,.0046),.0016,6e-4,T(w,S,0))}}{let E=M(-.105,.225,.004);_.rbox("dark",.012,.085,.2,.004,E.x,E.y,E.z,0,0,x);for(let A=0;A<4;A++)for(let C=0;C<9;C++){let P=M(-.077-A*.018,.145+C*.02,.012);_.box("head",.006,.012,.014,P.x,P.y,P.z,0,0,x)}}{let E=M(-.105,-.225,.004);_.rbox("dark",.012,.085,.2,.004,E.x,E.y,E.z,0,0,x);for(let A=0;A<12;A++){let[C,P]=[-.085-(A>5)*.04,-.145-A%6*.032];_.cyl("box",M(C,P,.01),M(C+.006,P,.024),.0028,.0036,6);let B=M(C+.016,P,.0104);_.box("line",.001,.003,.016,B.x,B.y,B.z,0,0,x)}}for(let E of[1,-1])for(let[A,C]of[[.155,.112],[-.045,.112],[.155,.338],[-.045,.338],[-.14,.332],[-.14,.118],[.155,.075],[-.14,.04]])_.cyl("head",M(A,E*C,0),M(A,E*C,.0025),.005,.0045,8)}if(g)for(let E=0;E<12;E++){let A=M(.145,(E-5.5)*.064,0);_.cyl(E%4?"line":"brass",A,M(.145,(E-5.5)*.064,.02),.005,.004,8)}_.lathe("seat",[[0,.06],[.03,.05],[.06,.026],[.1,.018]],T(p-.2,d-.02,0),bd.clone().set(0,1,0),20),_.tube("cabin",[[p-.2,d+.04,0],[p-.22,d+.16,0],[p-.19,d+.3,0]],.014,14,10),_.rbox("seat",.045,.12,.045,.02,p-.185,d+.35,0,0,0,.2),_.cyl("line",T(p-.19,d+.41,.008),T(p-.193,d+.42,.008),.008,.007,10),_.tube("cabin",[[p+.1,d+.06,.34],[p-.14,d+.2,.34]],.016,8,10),_.rbox("seat",.13,.05,.05,.02,p-.2,d+.235,.34,0,0,-.5);for(let E of[1,-1]){_.rbox("head",.03,.12,.1,.01,p-.62,d+.1,E*.13,0,0,.4);for(let A=0;A<4;A++)_.box("line",.006,.005,.09,p-.604-A*.01,d+.075+A*.022,E*.13,0,0,.4);_.cyl("steel",T(p-.62,d+.04,E*.13),T(p-.5,d-.04,E*.13),.012,.012,8),_.n("pedals"),_.rbox("cabin",.72,.16,.13,.015,p,d+.18,E*.45),_.n("consoles");for(let A=0;A<6;A++){let C=p-.28+A*.108;_.rbox("dark",.1,.008,.116,.003,C,d+.262,E*.45);for(let P=0;P<6;P++)_.cyl((A+P)%5?"box":"brass",T(C-.03+P%3*.03,d+.266,E*.45-.026+(P>2)*.052),T(C-.03+P%3*.03,d+.276+A%2*.006,E*.45-.026+(P>2)*.052),A%2?.0045:.008,A%2?.003:.007,8)}_.tube("hose",[[u,h-.12,E*.3],[u+.04,d+.02,E*.42],[p+.4,d+0,E*.5]],.012,18),_.tube("cabin",[[u,h-.14,E*.22],[u+.06,d+0,E*.38],[p+.4,d-.01,E*.46]],.009,18)}_.n("sticks"),_.n("collectives"),_.n("conduits",4),_.box("cabin",1.02,.018,1.06,p+.02,d-.04,0)})}for(let m of[1,-1])n(`sidewall${m>0?"P":"S"}`,{ex:[-.2,.6,.7*m]},p=>{p.side=m;let d=m>0?"|cheek":"",g=(_,u,h=.045)=>T(_,u,mi(_,u)-h);for(let _ of[!0,!1])p.shell(`cabin${d}`,`cabin${d}`,(u,h)=>{let x=Fe(u,h);return x.z-=.115,x},1.36,3.62,16,.02,.42,6,0,_);for(let[_,u,h]of[[[1.62,1.83],[2.2,1.89],.018],[[2.2,1.89],[3.9,1.985],.018],[[2.71,1.95],[2.7,2.8],.02],[[3.9,1.98],[3.9,2.82],.02],[[1.7,2.42],[2.7,2.81],.014],[[2.7,2.82],[3.9,2.83],.016]])si(p,"cabin",g(..._),g(...u),h*2,h*1.7,bd);for(let[_,u,h,x]of[[2.95,2,.34,.12],[3.45,2.05,.3,.14],[1.55,1.84,.3,.1]]){let y=g(_,u,.1);p.rbox("cabin",h,x,.07,.008,y.x,y.y,y.z,0,0,.05);for(let v=0;v<8;v++)for(let b of[-1,1])p.cyl("box",T(_+(v-3.5)*h*.115,u+b*x*.26,y.z-.034),T(_+(v-3.5)*h*.115,u+b*x*.26,y.z-.044),.005,.004,6)}p.cyl("steel",g(3,2.76,.07),g(3.55,2.5,.07),.01,.01,10),p.cyl("cabin",g(3.55,2.5,.07),g(3.8,2.38,.07),.018,.018,12),p.tube("cabin",[g(1.62,1.79,.1),g(2.1,1.84,.07),g(3,1.91,.06),g(3.85,1.95,.06)],.011,30),p.tube("hose",[g(2.4,1.86,.08),g(3.1,1.88,.08),g(3.8,1.9,.08)],.014,20),p.n("breaker panels",3),p.n("hatch struts")});n("cockpitFront",{ex:[-.6,.5,0]},m=>{for(let p of[1,-1]){m.side=p;for(let d of[!0,!1])m.shell("cabin","cabin",(g,_)=>{let u=Ii(1.258,_);return T(1.262+g*.004,Pt(u.y-.012,1.5,g),u.z*.97*(1-g))},0,1,1,0,.8,16,0,d)}m.side=1,m.rbox("cabin",.2,.02,.96,.008,1.36,2.02,0,0,0,.1)}),n("screenWall",{ex:[-.3,1.2,0]},m=>{m.rbox("armour",.03,.7,.86,.01,2.62,1.72,0,0,0,-.12),m.shell("glass","glass",(p,d)=>T(2.66+p*.1,2.08+p*.66,(d*2-1)*.42),0,1,1,.01,.99,1,0);for(let p of[1,-1])si(m,"cabin",T(2.66,2.08,p*.42),T(2.76,2.74,p*.42),.022,.022,bd);si(m,"cabin",T(2.76,2.74,-.42),T(2.76,2.74,.42),.022,.022,T(0,1,0))}),n("bulkhead",{ex:[0,0,0]},m=>{let p=d=>(d>1.9?mi(3.66,d):.6)-.05;for(let d of[3.655,3.665])m.shell(d>3.66?"cabin":"bay","bay",(g,_)=>T(d,1+g*1.8,(_*2-1)*p(1+g*1.8)),0,1,12,0,1,1,0,d>3.66);for(let d of[-.3,0,.3])m.box("rib",.03,1.74,.03,3.685,1.88,d);for(let d of[1.3,1.7,2.1,2.5])m.box("rib",.03,.03,p(d)*2-.04,3.685,d,0);for(let d of[-.22,.22]){m.rbox("cabin",.05,.5,.36,.012,3.63,2.3,d);for(let g=0;g<4;g++)m.rbox("seat",.02,.1,.33,.01,3.602,2.12+g*.12,d)}})}var Mb="#ff5a1f",_l={uX:{value:0},uThermal:{value:0},uPower:{value:0},uNr:{value:0},uSkin:{value:null},uAccent:{value:new Ht(Mb)}},bl=_l,Md={skin:["#6c6a64",.72,0,"skin"],skin2:["#605e58",.74,0,"skin"],turret:["#54544e",.6,0,"gear"],void:["#131416",.85,0,"gear"],seal:["#a7a8a1",.6,0,"gear"],antenna:["#45443f",.66,0,"skin"],blade:["#4a4845",.62,0,"blade"],tyre:["#242423",.9,0,"gear"],strut:["#47453e",.55,.2,"gear"],store:["#605e57",.66,0,"store"],bay:["#767244",.68,0,"in"],rib:["#8c8757",.6,.05,"in"],rim:["#a39d6e",.6,0,"in"],box:["#5d605c",.55,.1,"in"],dark:["#23241f",.6,.1,"in"],gearbox:["#719c92",.5,.05,"in"],wire:["#8e7f3c",.6,0,"in"],steel:["#a3a39e",.46,.8,"in"],engine:["#6f6b64",.48,.75,"in"],hot:["#6a5e54",.5,.7,"in"],head:["#3d3c37",.52,.35,"in"],line:["#b7b9b4",.45,.6,"in"],hose:["#1f201e",.75,0,"in"],cabin:["#1e1f1f",.72,0,"in"],seat:["#262724",.88,0,"in"],strap:["#55564a",.85,0,"in"],armour:["#3a3c38",.6,.1,"in"],tank:["#33342f",.8,0,"in"],brass:["#857a58",.5,.55,"in"],screen:["#050807",.3,0,"in"]},vl=n=>n.split("|")[0],Ar={lens:["#565260",.05,.9],lens2:["#3d372b",.06,.9],mirror:["#b0a79d",.09,1],lampW:["#8d908a",.16,.1],lampR:["#5a120d",.14,.1],lampG:["#0e3d2a",.14,.1]},wd=n=>vl(n)==="glass"||Ar[vl(n)]?"glass":Md[vl(n)][3],Sb={engine:.55,hot:1,gearbox:.42,steel:.3,head:.12,tyre:.02};function wb(n,t=16){let e=n,i=n/2,s=document.createElement("canvas");s.width=e,s.height=i;let r=s.getContext("2d"),o=e/4.8,a=ih(41);r.fillStyle="rgb(160,128,128)",r.fillRect(0,0,e,i);for(let u=0;u<260;u++){let h=a()*e,x=a()*i,y=(.04+a()*.28)*o,v=a()<.6?132:184,b=.1+.12*a();for(let w of[-e,0,e])for(let S of[-i,0,i]){if(h+w+y<0||h+w-y>e||x+S+y<0||x+S-y>i)continue;let M=r.createRadialGradient(h+w,x+S,0,h+w,x+S,y);M.addColorStop(0,`rgba(${v},128,${v<150?100:150},${b})`),M.addColorStop(1,`rgba(${v},128,128,0)`),r.fillStyle=M,r.fillRect(h+w-y,x+S-y,2*y,2*y)}}for(let u=0;u<90;u++){let h=a()*e,x=a()*i,y=(.08+a()*.4)*o,v=r.createLinearGradient(0,x,0,x+y);v.addColorStop(0,`rgba(112,128,104,${.16+.2*a()})`),v.addColorStop(1,"rgba(112,128,128,0)"),r.fillStyle=v,r.fillRect(h,x,(.004+a()*.012)*o,y)}for(let u=0;u<620;u++){let h=a()*4.8*o,x=a()*2.4*o,y=(.02+a()*a()*.14)*o,v=a()<.62,b=r.createRadialGradient(h,x,0,h,x,y);b.addColorStop(0,v?`rgba(112,128,146,${.06+.16*a()})`:`rgba(192,128,116,${.06+.12*a()})`),b.addColorStop(1,v?"rgba(112,128,146,0)":"rgba(192,128,116,0)"),r.fillStyle=b,r.save(),r.translate(h,x),r.scale(1,.5+a()),r.translate(-h,-x),r.fillRect(h-y,x-y,2*y,2*y),r.restore()}for(let u=0;u<420;u++){let h=a()*e,x=(.1+a()*a()*.8)*o,y=a()*i-x*.3,v=a()<.65?"84,128,150":"212,128,112",b=r.createLinearGradient(0,y,0,y+x);b.addColorStop(0,`rgba(${v},0)`),b.addColorStop(.15,`rgba(${v},${.05+.15*a()})`),b.addColorStop(1,`rgba(${v},0)`),r.fillStyle=b,r.fillRect(h,y,(.003+a()*a()*.026)*o,x)}let l=(u,h,x,y)=>{r.strokeStyle="rgba(100,122,140,0.26)",r.lineWidth=.026*o,r.beginPath(),r.moveTo(u*o,h*o),r.lineTo(x*o,y*o),r.stroke();let v=Math.hypot(x-u,y-h);for(let b=0;b<v;b+=.05){let w=b/v,S=(u+(x-u)*w)*o,M=(h+(y-h)*w)*o,E=(.02+a()*.07)*o,A=a()*a()*.5,C=r.createRadialGradient(S,M,0,S,M,E);if(C.addColorStop(0,`rgba(70,126,150,${A})`),C.addColorStop(1,"rgba(70,126,150,0)"),r.fillStyle=C,r.fillRect(S-E,M-E,2*E,2*E),h===y&&a()<.3){let P=(.05+a()*.3)*o,B=r.createLinearGradient(0,M,0,M+P);B.addColorStop(0,`rgba(66,126,150,${.15+.3*a()})`),B.addColorStop(1,"rgba(66,126,150,0)"),r.fillStyle=B,r.fillRect(S,M,(.003+a()*.014)*o,P)}}r.strokeStyle="rgb(58,52,168)",r.lineWidth=Math.max(1.4,.0085*o),r.beginPath(),r.moveTo(u*o,h*o),r.lineTo(x*o,y*o),r.stroke()},c=(u,h,x=.0052)=>{r.fillStyle="rgb(84,92,150)",r.beginPath(),r.arc(u*o,h*o,x*o*1.5,0,7),r.fill(),r.fillStyle="rgb(168,176,120)",r.beginPath(),r.arc(u*o,h*o,x*o,0,7),r.fill()},f=[0,.62,1.02,1.74,2.3,2.96,3.5,4.22,4.8],m=[0,.46,.98,1.36,1.92,2.4];for(let u=0;u<8;u++)for(let h=0;h<5;h++){let x=a();r.fillStyle=x<.45?`rgba(118,128,140,${.12+.34*a()})`:`rgba(186,128,116,${.08+.26*a()})`,r.fillRect(f[u]*o,m[h]*o,(f[u+1]-f[u])*o,(m[h+1]-m[h])*o)}let p=[0,.62,1.02,1.74,2.3,2.96,3.5,4.22],d=[0,.46,.98,1.36,1.92];p.forEach((u,h)=>l(u,h%3===1?.46:0,u,h%3===2?1.36:2.4)),d.forEach((u,h)=>l(h%2?.62:0,u,h%2?4.22:4.8,u));for(let u of p)for(let h=.02;h<2.4;h+=.034)c(u+.018,h),c(u-.018,h);for(let u of d)for(let h=.02;h<4.8;h+=.034)c(h,u+.018);let g=[[.12,.1,.36,.26],[.72,.56,.22,.32],[1.16,.08,.42,.3],[1.86,.52,.32,.36],[2.42,1.04,.4,.24],[3.06,.1,.3,.28],[3.58,.56,.48,.34],[.14,1.46,.36,.36],[1.14,1.46,.44,.36],[3.04,1.44,.34,.4],[4.3,1.02,.38,.26],[2.04,2,.2,.3],[4.34,2,.34,.3]];for(let[u,h,x,y]of g){r.strokeStyle="rgb(54,44,170)",r.lineWidth=Math.max(1.4,.009*o),r.beginPath(),r.roundRect(u*o,h*o,x*o,y*o,.035*o),r.stroke(),r.fillStyle=`rgba(${a()<.5?148:172},132,128,0.45)`,r.fill();for(let[v,b]of[[.1,.12],[.9,.12],[.1,.88],[.9,.88],[.5,.12],[.5,.88]])c(u+x*v,h+y*b,.008)}for(let u=0;u<420;u++){let h=a()<.5?p[a()*p.length|0]+(a()-.5)*.03:a()*4.8,x=a()<.5?d[a()*d.length|0]+(a()-.5)*.03:a()*2.4;r.fillStyle=`rgba(196,122,110,${.25+.4*a()})`,r.fillRect(h*o,x*o,(.002+a()*.008)*o,(.002+a()*.005)*o)}for(let u=0;u<260;u++){let h=a()*e,x=a()*i,y=(a()-.5)*1.2,v=(.01+a()*a()*.07)*o;r.strokeStyle=`rgba(222,134,104,${.2+.4*a()})`,r.lineWidth=Math.max(.8,(.001+a()*.0025)*o),r.beginPath(),r.moveTo(h,x),r.lineTo(h+Math.cos(y)*v,x+Math.sin(y)*v),r.stroke()}let _=new ps(s);return _.wrapS=_.wrapT=Gn,_.anisotropy=t,_}var Eb=`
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
`,Tb=`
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
  diffuseColor.rgb *= mix(vec3(0.80, 0.79, 0.775), vec3(1.0), smoothstep(0.7, 1.75, vRest.y));`,Ab=`#include <normal_fragment_maps>
  { float h = tx.g * 0.0065; vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition);
    vec3 r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1) * faceDirection;
    vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
    float lim = 1.4 * abs(det) / max(length(g), 1e-12);
    normal = normalize(max(abs(det), 1e-12) * normal - g * min(1.0, lim)); }`,Rb=`#include <opaque_fragment>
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
  }`,Om=n=>`attribute vec4 aOut; uniform float uX;
`+n.replace("#include <project_vertex>",`transformed += aOut.xyz * uX;
#include <project_vertex>`),Sd=(n,t)=>(n.onBeforeCompile=e=>{t==="glass"&&(e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 normal = normalize(normal + 0.05 * vec3(sin(vViewPosition.x * 2.3 + vViewPosition.y), sin(vViewPosition.y * 2.9), 0.0));`).replace("#include <opaque_fragment>","float rf = dot(totalSpecular, vec3(0.3, 0.6, 0.1)); gl_FragColor = vec4((outgoingLight - totalSpecular) * diffuseColor.a + totalSpecular, mix(diffuseColor.a, 1.0, clamp(rf * 0.8, 0.0, 0.85)));").replace("#include <premultiplied_alpha_fragment>","")),e.uniforms.uX=_l.uX,e.vertexShader=Om(e.vertexShader),t!=="depth"&&(e.uniforms.uThermal=_l.uThermal,e.fragmentShader=`uniform float uThermal;
`+e.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.05 + 0.35 * dot(gl_FragColor.rgb, vec3(0.333))) * gl_FragColor.a, uThermal);`))},n.customProgramCacheKey=()=>`apart-${t}`,n),Bm=()=>Sd(new _o({depthPacking:Du}),"depth"),Cb=new Set(["input","engine2","gears","mast","tailshaft","finshaft"]),yl={tex:null};function km({texSize:n=4096}={}){let t=Um();_l.uSkin.value=wb(n,n<=1024?1:16);let e=new Map,i=(l,c,f,m,p=null)=>{let d=m.split("|")[1],g=!!d&&!Cb.has(d),_=d==="blades",u=f==="skin"||f==="store";return l.userData.u=p?p.userData.u:{uWork:{value:0},uDis:{value:0},uHeat:{value:Sb[c]||0}},l.onBeforeCompile=h=>{Object.assign(h.uniforms,_l,l.userData.u),h.vertexShader=`varying vec3 vRest; varying vec3 vRN;
`+Om(h.vertexShader).replace("#include <begin_vertex>",`#include <begin_vertex>
 vRest = position; vRN = normal;`);let x=(u?`#define SKIN
`:"")+(p?`#define LITE
`:"")+(g?`#define DISSOLVE
`:"")+(_?`#define WIPE
`:"")+Eb+h.fragmentShader;x=x.replace("#include <map_fragment>",`
        #ifdef DISSOLVE
        #ifdef WIPE
        // the rotor blades draw in from the tip to the hub
        if (uDis > 0.001 && distance(vRest.xz, vec2(4.96, 0.0)) > mix(7.5, 1.0, uDis)) discard;
        #else
        if (uDis > 0.001) { float n = vn(vRest * 9.0) * 0.6 + vn(vRest * 34.0) * 0.4; if (n < uDis * 1.04) discard; }
        #endif
        #endif
        ${u?Tb:p?"":"diffuseColor.rgb *= 0.9 + 0.2 * vn(vRest * 14.0);"}
        diffuseColor.rgb = mix(diffuseColor.rgb, uAccent, uWork * 0.97);`),u&&!p&&(x=x.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = clamp(roughnessFactor + (tx.b - 0.5) * 0.5, 0.46, 1.0);`),x=x.replace("#include <normal_fragment_maps>",Ab)),x=x.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += uAccent * uWork * 0.16; // enough to be seen in a dark bay, not enough to flatten the part`),h.fragmentShader=x.replace("#include <opaque_fragment>",Rb)},l.customProgramCacheKey=()=>`apache-${u?"skin":"plain"}${p?"-lite":""}${g?"-cut":""}${_?"-wipe":""}${c==="screen"?"-screen":""}`,l},s=l=>{let c=e.get(l);if(c)return c;let f=vl(l);if(f==="glass")c=new vo({color:"#22303c",roughness:.03,metalness:0,ior:1.6,transparent:!0,premultipliedAlpha:!0,opacity:.3,envMap:yl.tex,envMapIntensity:.62,depthWrite:!1});else if(Ar[f]){let[m,p,d]=Ar[f];c=new vo({color:m,roughness:p,metalness:d,clearcoat:f==="mirror"?0:1,clearcoatRoughness:.04,envMap:yl.tex,envMapIntensity:f==="mirror"?.95:.8})}else{let[m,p,d,g]=Md[f];c=i(new xo({color:m,roughness:p,metalness:d,envMapIntensity:.75}),f,g,l),f==="screen"&&(c.emissive.set("#ffffff"),c.emissiveMap=t.tex,c.emissiveIntensity=.9)}return(f==="glass"||Ar[f])&&Sd(c,f==="glass"?"glass":"optic"),c.name=l,e.set(l,c),c},r={},o=new Map;return{get:s,lite:l=>{let c=o.get(l);if(c)return c;let f=vl(l.name);return f==="glass"?c=new ui({color:"#59615f",transparent:!0,opacity:.3,side:nn,depthWrite:!1}):Ar[f]?c=new yo({color:{mirror:"#77736e",lens:"#1a2140",lens2:"#1b1d16"}[f]||Ar[f][0],emissive:"#04060f"}):c=i(new yo({color:l.color,emissive:l.emissive,emissiveMap:l.emissiveMap,emissiveIntensity:l.emissiveIntensity}),f,Md[f][3],l.name,l),(f==="glass"||Ar[f])&&Sd(c,f==="glass"?"glass-lite":"optic-lite"),c.name=l.name,o.set(l,c),c},screens:t,all:()=>[...e.values()],sky(l){yl.tex=l;for(let c of e.values())c.envMap&&(c.envMap=l)},set(l,c,f){let m=r[l]??=[...e.entries()].filter(([p])=>p.split("|")[1]===l).map(([,p])=>p);for(let p of m)p.userData.u&&(p.userData.u[c].value=f)}}}var zm=()=>new Te({transparent:!0,depthWrite:!1,side:nn,uniforms:{uA:{value:0},uF:{value:0},uCol:{value:new Ht("#3d4a52")}},vertexShader:"varying vec3 vN; varying vec3 vP; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalMatrix * normal; vP = -mv.xyz; gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform vec3 uCol; uniform float uA; uniform float uF; varying vec3 vN; varying vec3 vP; void main(){ float f = pow(clamp(1.0 - abs(dot(normalize(vN), normalize(vP))), 0.0, 1.0), 2.2); gl_FragColor = vec4(mix(uCol, vec3(0.115, 0.106, 0.092), uF), mix(0.018 + 0.34 * f, 0.6, uF) * mix(uA, 1.0, uF)); }"});var un=T(1,0,0),gi=T(0,1,0),zo=T(0,0,1),sn=T(4.96,0,0),Ho=2.4,ri=1.04,Ed=1+138/48,Pb=Ed*141/52,ch=[T(5.46,2.26,0),T(8.35,1.765,0),T(10.62,1.53,0),T(12.86,1.285,0)],ys=T(13,1.29,0);function Hm(n){for(let d of[1,-1]){let g=d>0?"P":"S",_=d>0?1:0,u=T(0,Ho,ri),h=(b,w=0,S=0)=>T(b,Ho+w,ri+S),x=(b,w,S,M={})=>n(`${b}${g}`,{inside:!0,ex:[w*.7+.1,.35,1.45*d],open:{engines:[w*_,0,.42*_]},...M},E=>{E.side=d,S(E)});x("engA",-.5,b=>{b.lathe("engine",[[5.5,.125],[5.5,.19],[5.52,.2],[5.6,.2],[5.68,.17],[5.7,.185],[5.715,.185],[5.73,.155],[5.86,.15],[5.865,.175],[5.885,.175],[5.89,.15],[6,.155],[6,.19],[6.02,.19],[6.02,.1]],u.clone().setX(0),un,44),b.lathe("engine",[[5.44,0],[5.45,.05],[5.5,.1],[5.62,.115]],u.clone().setX(0),un,28);for(let w=0;w<12;w++){let S=w/12*6.283;b.box("engine",.1,.07,.006,5.56,Ho+Math.cos(S)*.155,ri+Math.sin(S)*.155,S+.4,0,0)}for(let w of[5.715,5.885,6.02])b.bolts("steel",h(w),un,.172,24,.006,.01);b.rbox("engine",.34,.1,.26,.03,5.84,Ho+.225,ri),b.cyl("dark",h(5.72,.29,-.07),h(5.95,.29,-.07),.048,.048,16),b.cyl("engine",h(5.7,.3,.07),h(5.86,.3,.07),.055,.055,16),b.rbox("dark",.13,.1,.12,.015,5.97,Ho+.28,ri+.06),b.rbox("box",.2,.13,.05,.01,5.84,Ho-.02,ri+.2);for(let w of[-.06,0,.06])b.cyl("brass",h(5.84+w,-.06,.22),h(5.84+w,-.09,.235),.013,.013,8);b.n("separator"),b.n("engine sensors",4);for(let w=0;w<6;w++){let S=-.6+w*.62;b.tube(w%3===2?"wire":"line",[h(5.66,Math.cos(S)*.2,Math.sin(S)*.2),h(5.78,Math.cos(S+.2)*.2,Math.sin(S+.2)*.2),h(5.9,Math.cos(S+.1)*.19,Math.sin(S+.1)*.19),h(6,Math.cos(S)*.205,Math.sin(S)*.205)],.008,16)}b.n("engine tubes",4),b.n("engine harnesses",2)}),x("engB",.06,b=>{b.lathe("engine",[[6.03,.1],[6.03,.19],[6.05,.19],[6.06,.17],[6.1,.195],[6.2,.2],[6.25,.185],[6.26,.2],[6.28,.2],[6.28,.1]],u.clone().setX(0),un,44),b.lathe("hot",[[6.28,.1],[6.285,.175],[6.37,.165],[6.38,.185],[6.395,.185],[6.395,.1]],u.clone().setX(0),un,44);for(let w of[6.05,6.28])b.bolts("steel",h(w),un,.185,24,.006,.01);for(let w=0;w<12;w++){let S=w/12*6.283,M=(E,A)=>h(A,Math.cos(S)*E,Math.sin(S)*E);b.cyl("brass",M(.18,6.1),M(.222,6.09),.011,.009,8),b.tube("line",[M(.218,6.09),M(.236,6.12),M(.225,6.17)],.005,6,5)}b.torus("line",.226,.009,h(6.17),un,40,6),b.torus("wire",.214,.007,h(6.235),un,40,6),b.n("engine tubes",4),b.n("engine harnesses",2),b.n("engine sensors",2)}),x("engC",.56,b=>{b.lathe("hot",[[6.4,.1],[6.4,.185],[6.415,.185],[6.42,.17],[6.56,.185],[6.565,.205],[6.58,.205],[6.585,.19],[6.7,.2],[6.7,.21],[6.715,.21],[6.715,.19]],u.clone().setX(0),un,44),b.lathe("dark",[[6.69,.19],[6.6,.18],[6.55,.1],[6.72,.06],[6.8,0]],u.clone().setX(0),un,32);for(let w of[6.415,6.58,6.715])b.bolts("steel",h(w),un,.19,24,.006,.01);for(let w=0;w<3;w++){let S=w*2.1;b.tube("line",[h(6.36,Math.cos(S)*.21,Math.sin(S)*.21),h(6.48,Math.cos(S)*.215,Math.sin(S)*.215),h(6.6,Math.cos(S+.2)*.22,Math.sin(S+.2)*.22)],.007,10)}b.n("engine tubes",2),b.n("engine mounts",3)});let y=(b,w,S,M)=>x(b,S,M,{spins:[{k:w,at:u,axis:un,s:1,mirror:d}]});y("core","core",-.22,b=>{let w="|engine2";for(let S=0;S<5;S++)p(b,`steel${w}`,h(5.74+S*.05),.06,.135-S*.005,26,.02);b.lathe(`steel${w}`,[[5.96,.05],[5.99,.07],[6,.14],[6.01,.14],[6.015,.05]],u.clone().setX(0),un,30),b.cyl(`steel${w}`,h(5.68),h(6.36),.045,.045,18);for(let S of[6.31,6.36])p(b,`hot${w}`,h(S),.08,.15,30,.018)}),y("pturb","engine",.34,b=>{let w="|engine2";for(let S of[6.46,6.52])p(b,`hot${w}`,h(S),.08,.165,32,.02);b.cyl(`steel${w}`,h(5.56),h(6.5),.024,.024,14)}),n(`ngb${g}`,{inside:!0,ex:[-.75,.3,1.35*d],open:{engines:[-.85*_,0,.3*_]}},b=>{b.side=d;let w=T(5.1,2.43,ri);b.lathe("gearbox",[[-.13,0],[-.13,.07],[-.1,.12],[.02,.135],[.09,.13],[.1,.155],[.125,.155],[.13,.06]],w,un,30),b.lathe("gearbox",[[0,.1],[.12,.1],[.14,.125],[.16,.125],[.16,.05]],w,T(0,0,-1),26);for(let S=0;S<10;S++){let M=S/10*6.283;b.box("gearbox",.16,.03,.008,w.x-.04,w.y+Math.cos(M)*.135,w.z+Math.sin(M)*.135,M,0,0)}b.bolts("steel",w.clone().add(T(.125,0,0)),un,.142,14,.007,.01),b.tube("line",[[5.06,2.3,ri],[5.1,2.22,ri-.1],[5.12,2.24,ri-.3]],.01,12)});let v=d>0?"|engine":"";n(`ngbFair${g}`,{panel:d>0,cut:d>0?"engine":void 0,ex:[-1.25,.35,1.55*d]},b=>{b.side=d;let w=T(0,2.44,ri);b.lathe(`skin${v}`,[[5.24,.17],[5.22,.195],[5,.2],[4.93,.185],[4.895,.155],[4.9,.135],[4.95,.13]].reverse(),w,un,40),b.lathe(`dark${v}`,[[4.95,0],[4.95,.132]],w,un,24);for(let S=-3;S<=3;S++)b.box(`antenna${v}`,.012,.008,2*Math.sqrt(.0165-(S*.034)**2),4.942,2.44+S*.034,ri);b.lathe(`skin${v}`,[[.1,.125],[.46,.14]],T(5.1,2.44,ri),T(0,0,-1),24)}),n(`input${g}`,{ex:[0,.62,.75*d],spins:[{k:"input",at:T(5.08,2.43,0),axis:zo,s:-1}]},b=>{b.side=d,b.lathe("steel|input",[[.44,0],[.44,.085],[.455,.085],[.46,.05],[.78,.05],[.785,.085],[.8,.085],[.8,0]],T(5.08,2.43,0),zo,26);for(let w of[.48,.5,.74,.76])b.torus("steel|input",.066,.006,T(5.08,2.43,w),zo,24,5);b.box("dark",.006,.02,.24,5.08,2.48,.62)})}let t=d=>{let g=[[1.98,.2],[2.02,.31],[2.16,.35],[2.22,.41],[2.5,.42],[2.54,.36],[2.6,.335],[2.8,.33],[2.86,.3],[2.96,.2]],_=0;for(;_<g.length-2&&g[_+1][0]<d;)_++;return Pt(g[_][1],g[_+1][1],oe((d-g[_][0])/(g[_+1][0]-g[_][0])))},e=(d,g)=>{let _=Pt(2.97,1.98,g),u=t(_);return T(sn.x+Math.cos(d)*u,_,Math.sin(d)*u)},i=1.1,s=3;n("mgbDoor",{inside:!0,panel:!0,cut:"mgb",ex:[-.35,1,.7]},d=>{d.shell("gearbox|mgb","gearbox|mgb",e,i,s,22,.1,.78,22,.02,!1,"gearbox|mgb");for(let g=0;g<7;g++){let _=i+.14+g*.27;d.box("gearbox|mgb",.014,.26,.05,sn.x+Math.cos(_)*.345,2.7,Math.sin(_)*.345,0,-_+1.571)}}),n("mgb",{inside:!0,ex:[0,.9,0]},d=>{d.shell("gearbox","gearbox",e,s+.006,i+Math.PI*2-.006,52,0,1,34,.02,!1,"gearbox"),d.shell("gearbox","gearbox",e,i,s,22,0,.096,4,.02,!1,"gearbox"),d.shell("gearbox","gearbox",e,i,s,22,.784,1,8,.02,!1,"gearbox");for(let g=0;g<14;g++){let _=s+.15+g*.3;d.box("gearbox",.014,.26,.05,sn.x+Math.cos(_)*.345,2.7,Math.sin(_)*.345,0,-_+1.571)}d.bolts("steel",T(sn.x,2.535,0),gi,.39,28,.008,.012),d.bolts("steel",T(sn.x,2.87,0),gi,.27,20,.008,.012);for(let g of[1,-1])d.lathe("gearbox",[[0,.17],[.1,.14],[.11,.16],[.13,.16],[.13,.08]],T(5.06,2.43,g*.34),T(0,0,g),26),d.bolts("steel",T(5.06,2.43,g*.47),T(0,0,g),.145,12,.007,.01),d.cyl("dark",T(4.62,2.2,g*.2),T(4.36,2.2,g*.2),.085,.085,20),d.cyl("steel",T(4.4,2.2,g*.2),T(4.36,2.2,g*.2),.09,.09,20),d.n("generators"),d.cyl("line",T(4.66,2.44,g*.24),T(4.5,2.44,g*.24),.045,.045,14),d.rbox("gearbox",.1,.1,.1,.015,4.46,2.44,g*.24),d.n("hydraulic pumps"),d.cyl("dark",T(4.8,2.05,g*.4),T(4.8,1.92,g*.4),.04,.04,12),d.n("filters"),d.tube("line",[[4.6,2.5,g*.25],[4.4,2.62,g*.3],[4.25,2.4,g*.36],[4.3,2,g*.38]],.013,24),d.tube("line",[[4.82,2.06,g*.42],[4.7,2.1,g*.5],[5.2,2.08,g*.5],[5.42,2.2,g*.28]],.011,24),d.tube("hose",[[4.5,2.16,g*.28],[4.3,2.05,g*.42],[4.35,1.9,g*.45]],.016,14),d.tube("wire",[[4.4,2.28,g*.16],[4.3,2.5,g*.1],[4.5,2.75,g*.2],[4.72,2.8,g*.3]],.011,20),d.n("oil lines",4),d.n("transmission sensors",4);d.lathe("gearbox",[[0,.16],[.14,.12],[.15,.14],[.17,.14],[.17,.05]],T(5.26,2.295,0),T(.986,-.165,0),24),d.cyl("dark",T(4.95,2,0),T(4.95,1.9,0),.16,.13,18),d.n("sumps",2)}),n("struts",{inside:!0,ex:[0,.45,0]},d=>{for(let g=0;g<8;g++){let _=g/8*6.283+.39,u=T(sn.x+Math.cos(_)*.31,2.84,Math.sin(_)*.31),h=T(sn.x+Math.cos(_)*.66,1.89,oe(Math.sin(_)*.66,-.5,.5));d.cyl("steel",u,h,.02,.02,10),d.cyl("gearbox",h,h.clone().lerp(u,.08),.034,.026,10),d.n("support struts")}d.torus("gearbox",.31,.022,T(sn.x,2.85,0),gi,40,8)});let r=[0,.9,0],o=(d,g,_)=>n(d,{inside:!0,ex:r,open:{drive:[0,0,0]},spins:g},_),a=(d,g=1)=>({k:"rotor",at:sn,axis:gi,s:g*d});o("gCombine",[a(Ed)],d=>{d.gear("steel|gears",T(sn.x,2.36,0),gi,.29,94,.07,1,.5),d.gear("steel|gears",T(sn.x,2.68,0),gi,.094,48,.1,1,.5),d.cyl("steel|gears",T(sn.x,2.3,0),T(sn.x,2.72,0),.05,.05,16);for(let g=0;g<6;g++){let _=g*1.047;d.box("steel|gears",.13,.03,.03,sn.x+Math.cos(_)*.1,2.36,Math.sin(_)*.1,0,-_)}});for(let d of[1,-1]){let g=sn.x-.11,_=Math.sqrt((.29*(1+52/141))**2-.11**2)*d;Math.abs(_)<.5&&o(`gPin${d}`,[{k:"rotor",at:T(g,0,_*.92),axis:gi,s:-Pb}],u=>u.gear("steel|gears",T(g,2.36,_*.92),gi,.1,40,.075,1,.3))}let l=.094+.088;for(let d=0;d<6;d++){let g=d/6*Math.PI*2,_=T(sn.x+Math.cos(g)*l,0,Math.sin(g)*l);o(`gPlanet${d}`,[a(1),{k:"rotor",at:_,axis:gi,s:-((Ed-1)*48)/45}],u=>u.gear("steel|gears",T(_.x,2.68,_.z),gi,.088,45,.085,1,.35))}o("gCarrier",[a(1)],d=>{d.lathe("steel|gears",[[2.745,.06],[2.745,.25],[2.765,.25],[2.775,.11],[2.95,.1]],sn,gi,36),d.cyl("steel|mast",T(sn.x,2.78,0),T(sn.x,3.5,0),.09,.09,24)}),n("gRing",{inside:!0,ex:r},d=>{d.torus("steel",.281,.016,T(sn.x,2.68,0),gi,60,6)}),[[0,1],[1,2],[2,3]].forEach(([d,g],_)=>{let u=ch[d],h=ch[g],x=h.clone().sub(u).normalize(),y=u.distanceTo(h);n(`tshaft${_}`,{inside:!0,ex:[.25+_*.3,.55,0],spins:[{k:"tailShaft",at:u,axis:x}]},v=>{v.lathe("steel|tailshaft",[[.02,0],[.02,.075],[.035,.075],[.04,.05],[y-.04,.05],[y-.035,.075],[y-.02,.075],[y-.02,0]],u,x,20),v.box("dark",y*.9,.004,.016,(u.x+h.x)/2,(u.y+h.y)/2+.051,0,0,0,Math.atan2(x.y,x.x)),v.n("shaft couplings",2)}),n("",{inside:!0,under:["boom"],ex:[.25+_*.3,.35,0]},v=>{let b=_===0?u.clone().lerp(h,.52):h;for(let w of _===0?[b,h]:_===1?[u.clone().lerp(h,.5),h]:[u.clone().lerp(h,.5)])v.torus("gearbox",.085,.024,w,x,24,8),v.rbox("rib",.04,.16,.16,.01,w.x,w.y-.14,0),v.n("hanger bearings");_>0&&(v.lathe("line",[[0,.07],[.3,.07]],u.clone().addScaledVector(x,.4),x,18),v.n("antiflail sleeves"))})}),n("brake",{inside:!0,ex:[.2,.8,0],spins:[{k:"tailShaft",at:ch[0],axis:T(.986,-.165,0).normalize()}]},d=>d.lathe("steel|tailshaft",[[0,.06],[0,.15],[.012,.15],[.012,.06]],ch[0].clone().add(T(.02,0,0)),T(.986,-.165,0),36)),n("brakeCal",{inside:!0,ex:[.2,.8,0]},d=>{d.rbox("gearbox",.07,.07,.1,.012,5.49,2.385,.04),d.rbox("gearbox",.07,.07,.1,.012,5.46,2.14,.04),d.tube("line",[[5.49,2.42,.06],[5.4,2.6,.2],[5.3,2.62,.3]],.008,12),d.n("brake calipers",2)});let f=T(Qt.x-.06,2.9,.02),m=f.clone().sub(ys).normalize();n("igb",{inside:!0,ex:[.75,.45,0]},d=>{d.lathe("gearbox",[[-.13,.03],[-.13,.09],[-.1,.13],[.05,.135],[.07,.11],[.1,.1]],ys,un,26),d.lathe("gearbox",[[0,.11],[.12,.1],[.13,.12],[.15,.12],[.15,.04]],ys,m,24),d.bolts("steel",ys.clone().addScaledVector(m,.15),m,.105,10,.007,.01);for(let g=0;g<8;g++){let _=g/8*6.283;d.box("gearbox",.12,.03,.008,ys.x-.02,ys.y+Math.cos(_)*.14,Math.sin(_)*.14,_)}d.n("gearbox sensors",4)}),n("finShaft",{inside:!0,ex:[1,.45,.35],spins:[{k:"tailShaft",at:ys,axis:m}]},d=>{let g=ys.distanceTo(f);d.lathe("steel|finshaft",[[.16,0],[.16,.06],[.18,.06],[.185,.042],[g-.17,.042],[g-.16,.06],[g-.14,.06],[g-.14,0]],ys,m,18)}),n("tgb",{inside:!0,ex:[1.05,.2,.65],open:{tail:[0,0,.1]}},d=>{let g=T(Qt.x,3,.02);d.lathe("gearbox",[[-.1,.04],[-.1,.11],[-.07,.145],[.1,.15],[.12,.17],[.15,.17],[.16,.13],[.24,.12]],g,zo,30),d.lathe("gearbox",[[-.02,.1],[.11,.1],[.12,.115],[.15,.115],[.15,.04]],g.clone().addScaledVector(m,0),m.clone().negate(),22),d.bolts("steel",g.clone().add(T(0,0,.15)),zo,.15,14,.008,.01);for(let _=0;_<12;_++){let u=_/12*6.283;d.box("gearbox",.05,.01,.12,g.x+Math.cos(u)*.155,g.y+Math.sin(u)*.155,g.z+.03,0,0,u)}d.tube("line",[[g.x-.15,3.05,.1],[g.x-.25,2.9,.06],[g.x-.3,2.6,.04]],.009,12),d.tube("wire",[[g.x+.12,2.92,.1],[g.x+.16,2.7,.05],[g.x+.02,2.4,.04]],.01,12),d.n("gearbox sensors",4)}),n("tgbFair",{panel:!0,cut:"fin",ex:[.75,.4,.95]},d=>{d.lathe("skin|fin",[[.04,.27],[.2,.255],[.28,.2],[.3,.12]],T(Qt.x,3,0),zo,32),d.rbox("skin|fin",.4,.34,.16,.06,Qt.x-.14,3.1,.12,0,0,1.05)});function p(d,g,_,u,h,x,y){d.lathe(g,[[-y*.5,.02],[-y*.5,u],[y*.5,u],[y*.5,.02]],_,un,24);for(let v=0;v<x;v++){let b=v/x*Math.PI*2,w=(u+h)/2;d.box(g,y,h-u,.004,_.x,_.y+Math.cos(b)*w,_.z+Math.sin(b)*w,b,.5,0)}}}var Vo=T(1,0,0),Ys=T(0,1,0),Zs=T(0,0,1),hh=Math.PI/180,kt=T(.295,1.615,0),Td=.272,Js=(n,t,e,i,s,r=.006,o)=>{let a=new ms(new zi(e.map(([l,c])=>new gt(l,c))),{depth:s-2*r,bevelEnabled:r>0,bevelThickness:r,bevelSize:r,bevelOffset:-r,bevelSegments:3,curveSegments:10});if(a.rotateY(-Math.PI/2),a.translate(i+s-r,0,0),o){let l=a.attributes.position;for(let c=0;c<l.count;c++)l.setX(c,l.getX(c)+o(l.getZ(c),l.getY(c),l.getX(c)));a.computeVertexNormals()}n.add(a,t)},xi=(n,t,e,i,s)=>{let[r,o]=Array.isArray(s)?s:[s,s],a=[];for(let[l,c,f]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let m=0;m<=8;m++){let p=c>0?r:o,d=(f+m/8)*Math.PI/2;a.push([n+l*(e/2-p)+Math.cos(d)*p,t+c*(i/2-p)+Math.sin(d)*p])}return a},Ks=(n,t,e,i,s,r=5)=>{let o=e.length,a=e.reduce((d,g)=>[d[0]+g[0]/o,d[1]+g[1]/o],[0,0]),c=e.reduce((d,g,_)=>{let u=e[(_+1)%o];return d+g[0]*u[1]-g[1]*u[0]},0)>0?e:e.slice().reverse(),f=[i-s,a[1],a[0]],m=[];for(let d=1;d<=r;d++)for(let[g,_]of c){let u=d/r;f.push(i-s*(1-u*u),Pt(a[1],_,u),Pt(a[0],g,u))}for(let d=0;d<o;d++){let g=(d+1)%o;m.push(0,1+d,1+g);for(let _=0;_<r-1;_++){let u=1+_*o,h=u+o;m.push(u+d,h+d,h+g,u+d,h+g,u+g)}}let p=new fe;p.setAttribute("position",new Xt(f,3)),p.setIndex(m),p.computeVertexNormals(),n.add(p,t)},Ib=(n,t,e)=>(Math.abs(n)**e+Math.abs(t)**e)**(-1/e),Lb=n=>{if(n<.3)return[Pt(.084,.215,n/.3),Td];let t=(n-.3)/.7*Math.PI*.5*.985;return[.215+.152*Math.sin(t)**.72,Td*Math.cos(t)**.62]},Ml=(n,t,e=1)=>{let[i,s]=Lb(oe(n)),r=t*Math.PI*2,o=Math.cos(r),a=Math.sin(r),l=Ib(o,a,o>0?2.75:2.2)*s*e;return T(kt.x-o*l,kt.y+a*l*.93,i)},Db=new Bt().makeTranslation(-.055,0,0);function Vm(n){let t=i=>Cn(kt,Ys,i.slew.az*hh).multiply(Cn(kt,Zs,i.slew.el*hh)),e=i=>Cn(kt,Ys,i.slew.az*hh);for(let i of[1,-1])n(`turret${i>0?"P":"S"}`,{ex:[-1,-.1,.4*i],open:{nose:[-.06,0,.5*i]},local:t},s=>{s.side=i,s.shell("turret","void",Ml,0,1,26,0,1,72,.012,!1,"turret"),s.lathe("turret",[[0,.062],[.006,.058],[.008,0]],T(kt.x,kt.y,.364),Zs,28),s.bolts("antenna",T(kt.x,kt.y,.367),Zs,.045,6,.005,.005),((a,l)=>s.tube("void",Array.from({length:49},(c,f)=>Ml(a,f/48,1)),l,96,4))(.4,.0022);for(let a of[.14,.22,.78,.86])for(let l of[.33,.47]){let c=Ml(l,a),f=Ml(l,a,1.012);s.cyl("antenna",c,f,.006,.005,8)}let o=kt.x-Td;if(i>0){Js(s,"turret",xi(.178,kt.y+.012,.168,.338,[.083,.07]),o-.008,.06,.008),Ks(s,"void",xi(.178,kt.y+.012,.142,.312,[.07,.056]),o-.0085,5e-4,1);let a=[.178,kt.y+.094];Ks(s,"lens",(c=>xi(a[0],a[1],2*c,2*c,c))(.061),o-.0095,.016),s.torus("antenna",.063,.0036,T(o-.01,a[1],a[0]),Vo,40,8),Ks(s,"lens2",xi(.178,kt.y-.062,.124,.142,[.02,.05]),o-.0095,.01)}else{let a=[[.112,kt.y-.128],[.276,kt.y-.128],[.298,kt.y-.07],[.3,kt.y+.015],[.28,kt.y+.1],[.246,kt.y+.152],[.2,kt.y+.168],[.158,kt.y+.152],[.122,kt.y+.07],[.1,kt.y-.05]],l=c=>a.map(([f,m])=>[.2+(f-.2)*c,kt.y+.02+(m-kt.y-.02)*c]);Js(s,"turret",l(1.09),o-.008,.07,.009),Js(s,"void",l(1),o-.0095,.02,.002),Ks(s,"mirror",l(.965),o-.0105,.007),s.cyl("void",T(o+.03,kt.y-.178,.15),T(o-.004,kt.y-.178,.15),.034,.032,24),Ks(s,"lens",xi(.15,kt.y-.178,.05,.05,.025),o-.005,.008)}i>0&&s.tag("drum")}),n(`optics${i>0?"P":"S"}`,{inside:!0,ex:[-1.35,-.05,.15*i],open:{nose:[-.02,0,.1*i]},local:t},s=>{s.side=i;let r=.18,o=(a,l=0,c=0)=>T(kt.x+a,kt.y+l,r+c);s.lathe("dark",[[-.2,.082],[-.2,.094],[-.185,.094],[-.18,.084],[-.1,.08],[-.095,.086],[-.08,.086],[-.075,.074],[.02,.066],[.025,.072],[.04,.072],[.045,.058],[.1,.052],[.1,0]],o(0),Vo,40),Ks(s,"lens",xi(r,kt.y,.164,.164,.082),kt.x-.19,.018);for(let a of[-.13,-.05,.03])s.torus("steel",.079-(a+.13)*.16,.0022,o(a),Vo,40,6);s.bolts("steel",o(-.2),Vo.clone().negate(),.088,12,.003,.003);for(let a of[-1,1]){s.rbox("box",.15,.006,.1,.002,kt.x-.02,kt.y+a*.108,r);for(let l=0;l<5;l++)s.rbox(l%2?"dark":"line",.018,.01,.022,.002,kt.x-.08+l*.03,kt.y+a*.116,r+(l%3-1)*.024)}s.rbox("dark",.07,.11,.12,.008,kt.x+.135,kt.y,r);for(let a=0;a<7;a++)s.box("head",.05,.003,.124,kt.x+.135,kt.y-.045+a*.015,r);s.torus("head",.2,.009,T(kt.x,kt.y,.1),Zs,56,10),s.torus("steel",.2,.0035,T(kt.x,kt.y,.112),Zs,56,6),s.lathe("brass",[[0,.03],[0,.046],[.02,.046],[.02,.03]],T(kt.x,kt.y+.2,.09),Zs,26),s.bolts("steel",T(kt.x,kt.y,.11),Zs,.2,16,.004,.004);for(let[a,l]of[[.05,.02],[-.05,.02],[.02,.045]])s.tube("hose",[o(.16,a,l),o(.15,a*2.4,l*.4),o(.06,a*3.2,-.05)],.0045,18);s.n("gimbal rings"),s.n("sensor motors"),s.n("window frames"),s.n("sensor harnesses",2)});n("turretMid",{ex:[-.8,-.1,0],local:e},i=>{let s=(r,o)=>{let a=Ml(0,o,.9);return a.z=r,a};i.shell("antenna","antenna",s,-.076,.076,2,0,1,48,0,!1);for(let r of[1,-1])i.shell("void","void",(o,a)=>s(r*.076,a).lerp(T(kt.x,kt.y,r*.076),o),0,.999,1,0,1,48,0,r<0);i.rbox("turret",.09,.25,.15,.014,kt.x-.235,kt.y+.112,0),i.rbox("turret",.05,.05,.12,.01,kt.x-.235,kt.y-.235,0),i.bolts("antenna",T(kt.x-.278,kt.y+.19,0),Vo.clone().negate(),.045,4,.006,.006,Math.PI/4),i.tube("antenna",[[kt.x-.272,kt.y+.21,.004],[kt.x-.296,kt.y+.17,.004],[kt.x-.298,kt.y,.002],[kt.x-.285,kt.y-.17,-.006],[kt.x-.255,kt.y-.24,-.01]],.0075,30,8),i.lathe("turret",[[0,.2],[0,.288],[.006,.296],[.046,.296],[.054,.288],[.058,.2],[.1,.19],[.1,0]],T(kt.x+.03,1.862,0),Ys,56),i.bolts("antenna",T(kt.x+.03,1.918,0),Ys,.27,22,.005,.006),i.cyl("antenna",T(kt.x,1.375,0),T(kt.x,1.3,0),.12,.09,24)}),n("pnvs",{ex:[-.7,.5,0],open:{nose:[-.05,.3,0]},local:i=>Cn(T(.34,2.05,0),Ys,i.slew.az*1.25*hh).premultiply(Db)},i=>{i.lathe("turret",[[0,0],[0,.17],[.012,.186],[.03,.186],[.036,.165],[.05,.165]],T(.34,1.935,0),Ys,40);let s=(r,o,a)=>a<.3?Math.max(0,o-2.1)*.85+Math.max(0,2-o)*.4:0;Js(i,"turret",xi(-.052,2.085,.335,.215,.02),.172,.33,.01,s),Js(i,"turret",xi(.02,2.04,.4,.17,.03),.25,.28,.014,(r,o,a)=>a<.35?Math.max(0,Math.abs(r)-.12)*.5:0),i.lathe("antenna",[[0,.062],[.012,.062],[.016,.052],[.008,.05]],T(.176,2.075,-.012),Vo.clone().negate(),36),Js(i,"void",xi(-.012,2.075,.102,.102,.051),.166,.012,.001),Ks(i,"mirror",xi(-.012,2.075,.096,.096,.048),.165,.02),Js(i,"antenna",xi(-.132,2.078,.068,.126,.01),.164,.02,.004),Ks(i,"lens",xi(-.132,2.078,.05,.106,.006),.1635,.004);for(let[r,o]of[[-.2,2],[.095,2],[.095,2.12],[-.06,2]])i.cyl("antenna",T(.18,o,r),T(.168,o,r),.006,.006,8);i.bolts("antenna",T(.36,2.19,-.05),Ys,.1,6,.005,.005),i.tube("antenna",[[.5,2,.17],[.53,2.05,.2],[.56,2,.24],[.56,1.95,.26]],.009,14)}),n("noseYoke",{ex:[-.5,.1,0]},i=>{for(let s of[1,-1]){i.side=s,Js(i,"turret",[[.215,1.865],[.235,1.935],[.29,1.965],[.425,1.968],[.448,1.93],[.448,1.72],[.42,1.69],[.385,1.74],[.3,1.84]],.395,.2,.012,(o,a,l)=>-.2*oe((.43-o)/.2));for(let[o,a]of[[.41,1.93],[.425,1.78]])i.cyl("antenna",T(.4,a,o),T(.388,a,o),.008,.008,8);i.cyl("antenna",T(.47,1.88,.452),T(.47,1.76,.452),.01,.01,10),i.rbox("turret",.2,.15,.15,.035,1.07,1.745,.575,0,.16,0),i.lathe("antenna",[[0,.06],[.014,.06],[.022,.05],[.02,.034]],T(.985,1.745,.59),T(-1,0,.12),32),i.lathe("turret",[[.012,.036],[.02,.034],[.02,.022]],T(.985,1.745,.59),T(-1,0,.12),28),i.cyl("lens",T(.985,1.745,.59),T(.963,1.745,.5927),.023,.02,24),i.bolts("antenna",T(.978,1.745,.591),T(-1,0,.12),.055,8,.004,.005)}}),n("noseBay",{ex:[-.3,.1,0]},i=>{for(let[s,r,o,a,l,c,f]of[[.98,1.9,.22,.34,.16,.26,"box"],[.98,1.9,-.2,.34,.16,.26,"dark"],[.96,1.62,.26,.3,.26,.22,"dark"],[.96,1.62,-.24,.3,.26,.22,"box"],[1,1.36,.16,.34,.16,.36,"box"]]){i.rbox(f,a,l,c,.014,s,r,o);let m=o>0?1:-1,p=o+m*c/2;for(let d of[-.25,.05,.3])i.cyl("brass",T(s+d*a,r,p),T(s+d*a,r,p+m*.02),.014,.012,12),i.torus("steel",.015,.002,T(s+d*a,r,p+m*.012),Zs,16,5);for(let d=0;d<3;d++)i.box("line",a*.8,.004,.006,s,r+l*(.3+d*.06),p+m*.002);i.bolts("steel",T(s,r+l/2,o),Ys,Math.min(a,c)*.4,4,.005,.005,Math.PI/4)}i.n("nose boxes",5);for(let s of[.3,.335,.36])i.tube("wire",[[.74,1.52,s],[.84,1.72,s+.02],[1.05,1.74,s],[1.2,1.6,s]],.006,24);i.tube("hose",[[.74,1.42,.28],[.86,1.48,.34],[1.2,1.4,.36]],.014,20),i.box("bay",.02,.62,.84,1.235,1.66,0)})}var Gm=T(1,0,0),Wm=T(0,1,0),Nb=T(0,0,1),qm=Math.PI/180;function Xm(n){Vm(n),Fm(n);let t=T(2.42,.95,0);n("gun",{ex:[-.25,-.35,0],local:e=>Cn(t,Wm,e.slew.az*.6*qm).multiply(Cn(t,Nb,e.slew.el*.35*qm))},e=>{e.lathe("strut",[[0,.2],[.05,.22],[.1,.22]],T(2.42,.9,0),Wm,28);for(let r of[1,-1])e.rbox("strut",.14,.4,.035,.01,2.47,.72,r*.15,0,0,-.2),e.cyl("steel",T(2.5,.56,r*.12),T(2.5,.56,r*.18),.04,.04,14),e.cyl("strut",T(2.7,.9,r*.1),T(2.62,.56,r*.08),.018,.018,8);e.rbox("strut",.62,.13,.17,.02,2.52,.55,0,0,0,-.17),e.rbox("antenna",.3,.1,.2,.02,2.68,.5,.02,0,0,-.17);let i=T(2.3,.6,0),s=T(1.22,.89,0);e.cyl("antenna",i,s,.032,.026,14),e.cyl("antenna",s,T(1.1,.922,0),.04,.036,14);for(let r of[1,-1])e.cyl("strut",T(2.24,.555,r*.07),T(1.75,.7,r*.05),.012,.012,8);for(let r of[.2,.4])e.torus("strut",.05,.01,i.clone().lerp(s,r),Gm,16,6);e.tube("hose",[[2.5,.5,.14],[2.66,.6,.27],[2.74,.8,.24],[2.7,.98,.2]],.07,20,10),e.tube("antenna",[[2.62,.62,-.08],[2.78,.78,-.14],[2.72,.98,-.16]],.045,16,8);for(let r of[1,-1])e.rbox("strut",.34,.13,.06,.015,2.5,.5,r*.12,0,0,-.17),e.tube("strut",[[2.2,.5,r*.06],[2.3,.45,r*.15],[2.62,.42,r*.15],[2.82,.5,r*.1]],.014,18,6),e.rbox("antenna",.2,.14,.08,.02,2.36,.72,r*.2);e.rbox("strut",.26,.09,.2,.02,2.56,.465,0,0,0,-.17);for(let r of[1,-1])e.rbox("strut",.3,.16,.09,.025,2.6,.66,r*.13,0,0,-.17),e.cyl("antenna",T(2.46,.6,r*.14),T(2.7,.56,r*.14),.04,.04,16),e.rbox("strut",.05,.42,.05,.01,2.78,.8,r*.18,0,0,.1)}),n("fuelF",{inside:!0,ex:[0,-1,.35]},e=>{e.rbox("tank",.72,.74,1,.09,4.06,1.4,0);for(let i of[3.86,4.26])e.box("armour",.04,.755,1.015,i,1.4,0);e.cyl("steel",T(4.06,1.77,.3),T(4.06,1.81,.3),.07,.07,18),e.tube("hose",[[4.06,1.5,.5],[4.1,1.3,.57],[4.4,1.15,.56],[4.6,1.2,.5]],.018,16),e.n("fuel hoses",2)}),n("magazine",{inside:!0,ex:[0,-1.25,0]},e=>{e.rbox("box",.86,.66,.92,.02,4.98,1.4,0);for(let i=0;i<6;i++)e.box("line",.012,.6,.93,4.6+i*.15,1.4,0)}),n("fuelA",{inside:!0,ex:[.25,-1,.35]},e=>{e.rbox("tank",.98,.8,.98,.1,5.98,1.28,0);for(let i of[5.7,6.26])e.box("armour",.04,.7,.86,i,1.26,0);e.cyl("steel",T(5.98,1.67,-.2),T(5.98,1.71,-.2),.07,.07,18),e.tube("hose",[[5.6,1.5,.46],[5.45,1.6,.5],[5.4,1.8,.4]],.018,14),e.tube("hose",[[6.4,1.4,.48],[6.7,1.6,.5],[6.9,1.78,.4]],.018,14),e.n("fuel hoses",4)}),n("aftBay",{inside:!0,ex:[.4,-.2,.8]},e=>{for(let[i,s,r,o,a]of[[6.86,1.12,.34,.3,"box"],[7.26,1.12,.36,.28,"dark"],[7.68,1.1,.36,.26,"box"],[6.9,1.48,.4,.26,"dark"],[7.36,1.46,.42,.26,"box"],[7.82,1.42,.3,.22,"dark"]]){e.rbox(a,r,o,.4,.014,i,s,.22);for(let l of[-.25,.05,.3])e.cyl("brass",T(i+l*r,s-.05,.42),T(i+l*r,s-.05,.445),.015,.013,8);e.box("line",r*.6,.02,.01,i,s+.07,.424)}e.n("aft boxes",6),e.tube("wire",[[6.7,1.3,.44],[7.2,1.29,.47],[7.9,1.26,.42],[8.6,1.2,.36],[10.5,1.06,.28],[12.5,.97,.2]],.014,60),e.tube("wire",[[6.7,1.27,.45],[7.5,1.26,.46],[9,1.15,.34],[11.9,1,.2]],.011,50),e.tube("line",[[6.6,.9,.36],[8.5,.92,.3],[11,.9,.22],[12.6,.88,.18]],.011,50),e.tube("line",[[6.6,.86,.36],[8.5,.885,.31],[11,.87,.225],[12.6,.85,.185]],.009,50),e.tube("head",[[5.7,1.98,.22],[8.2,1.48,.2],[10.6,1.3,.17],[12.4,1.14,.12]],.011,40),e.n("aft looms",4),e.n("control rods",2),e.n("bellcranks",6);for(let[i,s]of[[6.6,1.78],[7.7,1.57],[8.8,1.43],[9.9,1.34],[11,1.26],[12.1,1.16]])e.rbox("rib",.02,.09,.07,.006,i,s-.04,.2)}),n("apu",{inside:!0,ex:[.3,.75,-.6]},e=>{e.lathe("engine",[[0,0],[0,.09],[.05,.13],[.16,.14],[.18,.11],[.36,.13],[.4,.15],[.5,.12],[.52,0]],T(6.25,2.2,-.2),Gm,30),e.rbox("gearbox",.16,.2,.2,.03,6.2,2.16,-.2),e.cyl("hot",T(6.78,2.2,-.2),T(7.1,2.35,-.3),.07,.08,16),e.cyl("steel",T(5.5,2.3,-.1),T(6.12,2.2,-.18),.018,.018,10),e.tube("line",[[6.3,2.34,-.2],[6.5,2.4,-.12],[6.7,2.34,-.2]],.009,12),e.n("APU")}),n("coolers",{inside:!0,ex:[.2,.75,.5]},e=>{for(let i of[1,-1]){e.rbox("dark",.28,.24,.1,.012,5.72,2.52,i*.33);for(let s=0;s<9;s++)e.box("line",.006,.2,.008,5.61+s*.027,2.52,i*.383);e.tube("line",[[5.6,2.42,i*.33],[5.45,2.36,i*.34],[5.25,2.44,i*.36]],.013,12)}e.rbox("box",.36,.18,.26,.015,6.95,2.12,.2),e.cyl("line",T(6.36,2,.28),T(6.72,2,.28),.07,.07,18),e.tube("wire",[[5.6,1.96,.42],[6.4,1.94,.44],[7.4,1.88,.4]],.013,20),e.tube("line",[[5.6,1.93,.46],[6.5,1.91,.47],[7.6,1.8,.42]],.009,20),e.n("cooler lines",4)}),n("controls",{inside:!0,ex:[-.35,.6,.35]},e=>{for(let i of[.1,.22,.34])e.cyl("steel",T(3.84,1.95,i),T(3.94,2.82,i),.011,.011,8),e.cyl("steel",T(3.95,2.82,i),T(4.5,2.86,i*.9),.011,.011,8),e.rbox("head",.1,.07,.016,.006,3.94,2.83,i),e.n("control rods",2);e.tube("dark",[[3.82,2.2,-.3],[3.95,2.6,-.34],[4.2,2.85,-.3]],.05,16,10),e.rbox("box",.28,.3,.2,.02,4.1,2.15,.42),e.tube("wire",[[4.1,2.32,.46],[4.2,2.6,.48],[4.6,2.72,.42]],.011,14)})}var Ym=n=>Math.min(1,Math.max(0,n)),$m=n=>{let t=Ym(n);return t*t*t*(t*(t*6-15)+10)},Sl=n=>n.gear||hf(Ym(1-(n.held??n.lift)/.93)),uh=n=>n.height*(1-Hl/1.5)+Sl(n).rise,Ad=.55,Rd=n=>uh(lr(n));function Cd(n,t){let e=[Math.min(n,Ad),Math.min(t,Ad)],i=[Rd(n),Rd(t)],s=2.3*Math.abs(e[1]-e[0]),r=i[0]===i[1]?0:Math.max(.3,1.1*Math.abs(i[1]-i[0])),o=s+r,a=c=>{let f=i[0]+(i[1]-i[0])*$m(c),m=Ad,p=1;for(let d=0;d<40;d++){let g=(m+p)/2;Rd(g)>=f?p=g:m=g}return p},l=c=>e[0]+(e[1]-e[0])*$m(c);return{dur:o,at:c=>c>=o?t:c<=0?n:t>n?c<s?l(c/s):a((c-s)/r):c<r?a(c/r):l((c-r)/s)}}var Pd={nose:["nose","airframe"],drum:["airframe"],cheek:["airframe"],canopy:[],mid:["drive","airframe"],boom:["drive","airframe"],engine:["engines","drive","airframe"],fin:["tail","drive","airframe"],wing:["airframe"],sill:["airframe"],blades:["drive"],mgb:["drive"],radome:["head","airframe"]},Id=["input","engine2","gears","mast","tailshaft","finshaft"],Ub={head:["arm","blade","damper","derot","hub","link","mast","radar","radome","swash"],engines:["eng","core","pturb","exh","cowl","nac","ngb"],drive:["mgb","struts","input","g","tshaft","igb","finShaft","tgb","brake","ngb","eng","core","pturb","mast","tailMast"],cockpit:["seat_","panel_","screenWall","canopy","bulkhead","cockpit","sidewall"],nose:["turret","optics","pnvs","nose","gun"],tail:["tail","tgb","finShaft","igb"],airframe:["frames","belly_","hull_","wing","stab","gear","fuel","rack","aftBay","magazine","fin","boomEnd","house","spine","cheek","bulkhead"]},Fb={drive:["gear","gun"],tail:["tailGear"]},wl=(n,t)=>!!t&&Ub[n].some(e=>t.startsWith(e))&&!(Fb[n]||[]).some(e=>t.startsWith(e)),Ob=T(4.96,1.9,0),Bb={fin:["steel","rib","wire","hose","brass"],noseBay:["steel","box","wire","brass","dark","hose","line"],noseBelly:["rib"],cheekS:["bay"],nacS:["hose","wire"]},kb=n=>n.userData.cls==="in"&&!!Bb[n.parent.name]?.includes(n.userData.key.split("|")[0]);function Zm(n={}){let t=km(n),e=new Un,i=[],s={},r=(I,D,k)=>{let V=new nh(I);k(V);let X=om(V,t.get);X.matrixAutoUpdate=!1,e.add(X);let U={name:I,g:X,ex:T(...D.ex||[0,0,0]),...D,exv:T(...D.ex||[0,0,0]),exl:T(...D.exl||[0,0,0]),rnd:i.length*.618%1};/^tshaft/.test(I)&&(U.under=["boom"]),/^(igb|finShaft)/.test(I)&&(U.under=["boom","fin"]),i.push(U),I&&(s[I]=U);let O=new Map;for(let H of[...X.children]){let q=H.userData.key.split("|")[1];q&&Pd[q]&&q!==D.cut&&(O.has(q)||O.set(q,[]),O.get(q).push(H))}for(let[H,q]of O){let lt=new Un;lt.name=X.name,lt.matrixAutoUpdate=!1,lt.add(...q),e.add(lt),i.push({...U,g:lt,cut:H,panel:!0,twin:!0})}return U};Nm(r),Mm(r),Hm(r),Xm(r),pm(r);let o=mm(s),a=Sm(s),l=new Ee(new Fa(1.2,7.3,96,1),new Te({transparent:!0,depthWrite:!1,side:nn,toneMapped:!1,uniforms:{uA:{value:0},uPh:{value:0},uCone:{value:0},uInk:{value:new Ht("#33373a")}},vertexShader:"uniform float uCone; varying vec2 q; void main(){ q = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(q, length(q) * uCone, 1.0); }",fragmentShader:`uniform float uA, uPh; uniform vec3 uInk; varying vec2 q;
      void main(){ float r = length(q); float a = atan(q.x, -q.y); float d = mod(uPh - a, 1.5707963); float e = smoothstep(1.2, 2.2, r) * (1.0 - smoothstep(7.05, 7.3, r));
        gl_FragColor = vec4(uInk, uA * e * (0.05 + 0.26 * exp(-d * 3.4))); }`}));l.matrixAutoUpdate=!1,l.renderOrder=6,l.frustumCulled=!1,e.add(l);let c=[],f=Bm();for(let I of i){I.path=ad(I),I.off=T();let D=new Zn().setFromObject(I.g);I.mid=D.isEmpty()?T():D.getCenter(T())}for(let I of i)for(let D of I.g.children){let k=D.userData.key.split("|")[0];D.userData.cls=I.store?"store":I.blade&&wd(D.userData.key)==="blade"?"blade":wd(D.userData.key),D.userData.solid=D.material,D.userData.drive=/^(gearbox|steel|engine|hot|brass)/.test(k)&&(wl("drive",I.name)||/^exh/.test(I.name)),D.userData.cls==="glass"&&(D.castShadow=!1,D.renderOrder=5),D.geometry.computeBoundingSphere(),D.geometry.boundingSphere.radius+=Fo,D.customDepthMaterial=f,c.push(D)}let m=t.all().filter(I=>/^(gearbox|engine|hot)$/.test(I.name)&&I.userData.u),p=zm(),d=lm(i);e.add(d.o);let g=new Bt,_=new Bt,u=T(),h={key:"false"},x=(I,D)=>Math.max(D.cut&&I!=="canopy"&&I!=="blades"?D.cut:0,...Pd[I].map(k=>D.open[k]||0)),y=I=>{(I.seat||I.open.cockpit>.02||!b)&&(t.screens.draw(I.m,I.flight,!0),b=!0);let D=oh(ah(I.m)),k={...I.m,slew:I.slew||{az:0,el:0},gear:Sl(I.m),head:xm(I.m,I.ph.rotor||0),tailPitch:D,tailSlide:vm(D),stab:I.m.stab??lh(0,I.m.coll,I.m.nr/100)};a(k.head.bend);let V=I.explode||0;o(k.gear,(I.flight?.pitch||0)*Math.PI/180,-(I.flight?.roll||0)*Math.PI/180,V>0||I.solo?0:1);for(let F of Object.keys(Pd)){let it=x(F,I)*(1-qi(.02,.2,V));t.set(F,"uDis",it),v[F]=it}for(let F of Id)t.set(F,"uWork",oe(Math.max(I.work?.[F]||0,I.work?.all||0))*oe(I.m.nr/20));let X=oe(I.xray||0)*.42*oe(I.m.nr/20);for(let F of m)F.userData.u.uWork.value=X;bl.uThermal.value=I.thermal||0,bl.uPower.value=oe(I.m.power/1970,0,1.2)*.85+oe(I.m.nr/100)*.15,bl.uNr.value=I.m.nr/100,bl.uX.value=Fo*qi(.4,1,V);let U=od*qi(0,.6,V),O=I.solo||null,H=!O&&V<.001&&!(I.xray>.02)&&!(I.cut>0)&&!Object.values(I.open).some(F=>F>0);for(let F of i){if(H&&F.inside){F.g.visible=!1;continue}if(F.under&&V<.001&&!(I.xray>.02)&&!O&&!F.under.some(xt=>v[xt]>.01)){F.g.visible=!1;continue}let it=V>0?am(F.path,V):0;if(V>0?(ld(F.path,V,u),u.y+=U,F.off.copy(u),F.off.y-=U):u.set(0,0,0),F.open)for(let xt in F.open){let Wt=I.open[xt]||0;if(Wt>0){let K=F.open[xt],ht=Wt*(1-it);u.x+=K[0]*ht,u.y+=K[1]*ht,u.z+=K[2]*ht}}if(g.makeTranslation(u.x,u.y+(F.dy||0),u.z),F.spins)for(let xt of F.spins){let Wt=(I.ph[xt.k]||0)*(xt.s??1)*(xt.mirror??1),K=xt.mirror===-1?T(xt.at.x,xt.at.y,-xt.at.z):xt.at;g.multiply(_.makeTranslation(K.x,K.y,K.z)).multiply(_.makeRotationAxis(xt.axis,Wt)).multiply(_.makeTranslation(-K.x,-K.y,-K.z))}if(u.copy(F.exl).multiplyScalar(it*1.5),F.openl)for(let xt in F.openl){let Wt=(I.open[xt]||0)*(1-it),K=F.openl[xt];u.x+=K[0]*Wt,u.y+=K[1]*Wt,u.z+=K[2]*Wt}if(u.lengthSq()>0&&g.multiply(_.makeTranslation(u.x,u.y,u.z)),F.tilt){let xt=(I.open[F.tilt.sys]||0)*(1-it);if(xt>0){let Wt=F.tilt.at;g.multiply(_.makeTranslation(...Wt)).multiply(_.makeRotationAxis(T(...F.tilt.axis),F.tilt.deg*xt*Math.PI/180)).multiply(_.makeTranslation(-Wt[0],-Wt[1],-Wt[2]))}}F.local&&g.multiply(F.local(k)),F.g.matrix.copy(g),F.g.matrixWorldNeedsUpdate=!0;let dt=F.cut&&v[F.cut]||0;F.g.visible=dt<.985&&!(O?.hide&&!wl(O.sys,F.name));let Mt=dt<.4;if(F.cast!==Mt){F.cast=Mt;for(let xt of F.g.children)xt.castShadow=Mt&&!xt.userData.noShadow&&!["glass","blade"].includes(xt.userData.cls)}}let q=O&&!O.hide?O.sys:"",lt=(I.xray||0)>.02||!!q,yt=`${lt}${q}${H}`;if(yt!==h.key){h.key=yt;for(let F of c){F.visible=!lt||(q?wl(q,F.parent.name):F.userData.drive)||F.userData.cls!=="in"||wl("head",F.parent.name),H&&kb(F)&&(F.visible=!1);let it=q?wl(q,F.parent.name):F.userData.drive;F.material=lt&&!it?p:F.userData.solid,F.renderOrder=lt&&!it?8:F.userData.cls==="glass"?5:0,F.receiveShadow=P}}p.uniforms.uA.value=Math.max(I.xray||0,q?.8:0),p.uniforms.uF.value=q?0:oe(1-(I.xray||0)*1.15)**1.5;let St=I.m.disc;l.visible=!!St&&V<.001&&I.m.nr>3,St&&(l.material.uniforms.uA.value=oe(I.m.nr/100)**1.4,l.material.uniforms.uPh.value=St.a%(Math.PI*2),l.material.uniforms.uCone.value=Math.tan(k.head.cone),l.matrix.makeTranslation(Ge.x,Ge.y+pd+.03,Ge.z).multiply(_.makeRotationFromEuler(new _n(-k.head.r,0,k.head.f))).multiply(_.makeRotationX(-Math.PI/2)),l.matrixWorldNeedsUpdate=!0),d.update(V),d.o.position.y=U;let wt=I.flight||{x:0,y:0,z:0,yaw:0,pitch:0,roll:0},j=Math.PI/180;e.matrixAutoUpdate=!1,e.matrix.makeTranslation(wt.x,wt.y,wt.z).multiply(_.makeRotationFromEuler(new _n(-(wt.roll||0)*j,(wt.yaw||0)*j,(wt.pitch||0)*j,"YZX"))).multiply(_.makeTranslation(-Ob.x,0,0)),e.matrixWorldNeedsUpdate=!0},v={},b=!1,w=c.reduce((I,D)=>I+(D.geometry.index?D.geometry.index.count:0)/3,0),S=[];for(let I of i){if(/^blade/.test(I.name))continue;let D=new Zn;for(let k of I.g.children)k.geometry.computeBoundingBox(),D.union(k.geometry.boundingBox);if(!D.isEmpty()){/^tailBlade/.test(I.name)&&(D.min.x=Qt.x-1.42,D.max.x=Qt.x+1.42,D.min.y=Qt.y-1.42,D.max.y=Qt.y+1.42);for(let k of[D.min.x,D.max.x])for(let V of[D.min.y,D.max.y])for(let X of[D.min.z,D.max.z])S.push([T(k,V,X),I])}}let M=(I=0)=>S.map(([D,k])=>{let V=ld(k.path,I,T()).add(D);return V.y+=od*qi(0,.6,I),V}),E=(I,D,k=T())=>{let V=s[I]||i.find(X=>X.name&&X.name.startsWith(I));return V?(e.updateMatrixWorld(),k.set(...D).applyMatrix4(V.g.matrixWorld)):null},A=I=>{for(let D of c){let k=D.userData.lod,V=0;for(let[X,U]of k){if(X<I)break;V=U}D.userData.drawN=I>0?V:1/0,D.geometry.setDrawRange(0,D.userData.drawN),D.userData.empty=I>0&&V===0}},C=I=>{for(let D of c){let k=D.userData.lod,V=0;for(let[X,U]of k){if(X<I)break;V=U}D.userData.noShadow=I>0&&V===0,D.userData.shadowN=I>0?V:0,D.onBeforeShadow=I>0?()=>{D.geometry.setDrawRange(0,V)}:()=>{},D.onAfterShadow=I>0?()=>{D.geometry.setDrawRange(0,D.userData.drawN??1/0)}:()=>{}}for(let D of i)D.cast=void 0},P=!0;return{root:e,blur:l,leaders:d,nodes:i,byName:s,meshes:c,mats:t,pose:y,anchor:E,hull:M,ghost:p,setDetail:A,setShadowDetail:C,setLite:(I,D=!0)=>{P=D;for(let k of c){k.userData.full??=k.userData.solid;let V=I?t.lite(k.userData.full):k.userData.full;k.userData.solid=V}h.key=""},stats:{tris:w,meshes:c.length,nodes:i.length,small:rm()}}}var Go={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Bn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},zb=new zs(-1,1,1,-1,0,1),Ld=class extends fe{constructor(){super(),this.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xt([0,2,0,0,2,0],2))}},Hb=new Ld,js=class{constructor(t){this._mesh=new Ee(Hb,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,zb)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var dh=class extends Bn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Te?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=fi.clone(t.uniforms),this.material=new Te({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new js(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var El=class extends Bn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},fh=class extends Bn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var ph=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new gt);this._width=i.width,this._height=i.height,e=new Je(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:gn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new dh(Go),this.copyPass.material.blending=je,this.timer=new Xa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}El!==void 0&&(o instanceof El?i=!0:o instanceof fh&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new gt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Tl={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new gt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Bt},cameraProjectionMatrixInverse:{value:new Bt},cameraWorldMatrix:{value:new Bt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new W(-1,-1,-1)},sceneBoxMax:{value:new W(1,1,1)}},vertexShader:`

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
		}`},Al={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},mh={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Jm(n=5){let t=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),e=Vb(t),i=e.length,s=new Uint8Array(i*4);for(let o=0;o<i;++o){let a=e[o],l=2*Math.PI*a/i,c=new W(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new Bi(s,t,t);return r.wrapS=Gn,r.wrapT=Gn,r.needsUpdate=!0,r}function Vb(n){let t=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),e=t*t,i=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),i[s*t+r]!==0){r-=2,s++;continue}else i[s*t+r]=o++;r++,s--}return i}var Rl={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Dd(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new gt},cameraProjectionMatrixInverse:{value:new Bt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Dd(n,t,e){let i=Gb(n,t,e),s="vec3[SAMPLES](";for(let r=0;r<n;r++){let o=i[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<n-1?",":")"}`}return s}function Gb(n,t,e){let i=[];for(let s=0;s<n;s++){let r=2*Math.PI*t*s/n,o=Math.pow(s/(n-1),e);i.push(new W(Math.cos(r),Math.sin(r),o))}return i}var gh=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let i,s,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,l=Math.floor(t+a),c=Math.floor(e+a),f=(3-Math.sqrt(3))/6,m=(l+c)*f,p=l-m,d=c-m,g=t-p,_=e-d,u,h;g>_?(u=1,h=0):(u=0,h=1);let x=g-u+f,y=_-h+f,v=g-1+2*f,b=_-1+2*f,w=l&255,S=c&255,M=this.perm[w+this.perm[S]]%12,E=this.perm[w+u+this.perm[S+h]]%12,A=this.perm[w+1+this.perm[S+1]]%12,C=.5-g*g-_*_;C<0?i=0:(C*=C,i=C*C*this._dot(this.grad3[M],g,_));let P=.5-x*x-y*y;P<0?s=0:(P*=P,s=P*P*this._dot(this.grad3[E],x,y));let B=.5-v*v-b*b;return B<0?r=0:(B*=B,r=B*B*this._dot(this.grad3[A],v,b)),70*(i+s+r)}noise3d(t,e,i){let s,r,o,a,c=(t+e+i)*.3333333333333333,f=Math.floor(t+c),m=Math.floor(e+c),p=Math.floor(i+c),d=1/6,g=(f+m+p)*d,_=f-g,u=m-g,h=p-g,x=t-_,y=e-u,v=i-h,b,w,S,M,E,A;x>=y?y>=v?(b=1,w=0,S=0,M=1,E=1,A=0):x>=v?(b=1,w=0,S=0,M=1,E=0,A=1):(b=0,w=0,S=1,M=1,E=0,A=1):y<v?(b=0,w=0,S=1,M=0,E=1,A=1):x<v?(b=0,w=1,S=0,M=0,E=1,A=1):(b=0,w=1,S=0,M=1,E=1,A=0);let C=x-b+d,P=y-w+d,B=v-S+d,I=x-M+2*d,D=y-E+2*d,k=v-A+2*d,V=x-1+3*d,X=y-1+3*d,U=v-1+3*d,O=f&255,H=m&255,q=p&255,lt=this.perm[O+this.perm[H+this.perm[q]]]%12,yt=this.perm[O+b+this.perm[H+w+this.perm[q+S]]]%12,St=this.perm[O+M+this.perm[H+E+this.perm[q+A]]]%12,wt=this.perm[O+1+this.perm[H+1+this.perm[q+1]]]%12,j=.6-x*x-y*y-v*v;j<0?s=0:(j*=j,s=j*j*this._dot3(this.grad3[lt],x,y,v));let F=.6-C*C-P*P-B*B;F<0?r=0:(F*=F,r=F*F*this._dot3(this.grad3[yt],C,P,B));let it=.6-I*I-D*D-k*k;it<0?o=0:(it*=it,o=it*it*this._dot3(this.grad3[St],I,D,k));let dt=.6-V*V-X*X-U*U;return dt<0?a=0:(dt*=dt,a=dt*dt*this._dot3(this.grad3[wt],V,X,U)),32*(s+r+o+a)}noise4d(t,e,i,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,f,m,p,d,g,_=(t+e+i+s)*l,u=Math.floor(t+_),h=Math.floor(e+_),x=Math.floor(i+_),y=Math.floor(s+_),v=(u+h+x+y)*c,b=u-v,w=h-v,S=x-v,M=y-v,E=t-b,A=e-w,C=i-S,P=s-M,B=E>A?32:0,I=E>C?16:0,D=A>C?8:0,k=E>P?4:0,V=A>P?2:0,X=C>P?1:0,U=B+I+D+k+V+X,O=o[U][0]>=3?1:0,H=o[U][1]>=3?1:0,q=o[U][2]>=3?1:0,lt=o[U][3]>=3?1:0,yt=o[U][0]>=2?1:0,St=o[U][1]>=2?1:0,wt=o[U][2]>=2?1:0,j=o[U][3]>=2?1:0,F=o[U][0]>=1?1:0,it=o[U][1]>=1?1:0,dt=o[U][2]>=1?1:0,Mt=o[U][3]>=1?1:0,xt=E-O+c,Wt=A-H+c,K=C-q+c,ht=P-lt+c,pt=E-yt+2*c,z=A-St+2*c,Q=C-wt+2*c,ot=P-j+2*c,ct=E-F+3*c,bt=A-it+3*c,Lt=C-dt+3*c,G=P-Mt+3*c,te=E-1+4*c,Vt=A-1+4*c,N=C-1+4*c,R=P-1+4*c,Z=u&255,J=h&255,st=x&255,vt=y&255,_t=a[Z+a[J+a[st+a[vt]]]]%32,at=a[Z+O+a[J+H+a[st+q+a[vt+lt]]]]%32,ut=a[Z+yt+a[J+St+a[st+wt+a[vt+j]]]]%32,At=a[Z+F+a[J+it+a[st+dt+a[vt+Mt]]]]%32,zt=a[Z+1+a[J+1+a[st+1+a[vt+1]]]]%32,Tt=.6-E*E-A*A-C*C-P*P;Tt<0?f=0:(Tt*=Tt,f=Tt*Tt*this._dot4(r[_t],E,A,C,P));let Et=.6-xt*xt-Wt*Wt-K*K-ht*ht;Et<0?m=0:(Et*=Et,m=Et*Et*this._dot4(r[at],xt,Wt,K,ht));let Ft=.6-pt*pt-z*z-Q*Q-ot*ot;Ft<0?p=0:(Ft*=Ft,p=Ft*Ft*this._dot4(r[ut],pt,z,Q,ot));let Kt=.6-ct*ct-bt*bt-Lt*Lt-G*G;Kt<0?d=0:(Kt*=Kt,d=Kt*Kt*this._dot4(r[At],ct,bt,Lt,G));let ee=.6-te*te-Vt*Vt-N*N-R*R;return ee<0?g=0:(ee*=ee,g=ee*ee*this._dot4(r[zt],te,Vt,N,R)),27*(f+m+p+d+g)}_dot(t,e,i){return t[0]*e+t[1]*i}_dot3(t,e,i,s){return t[0]*e+t[1]*i+t[2]*s}_dot4(t,e,i,s,r){return t[0]*e+t[1]*i+t[2]*s+t[3]*r}};var Wo=class n extends Bn{constructor(t,e,i=512,s=512,r,o,a){super(),this.width=i,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Jm(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Je(this.width,this.height,{type:gn,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Te({defines:Object.assign({},Tl.defines),uniforms:fi.clone(Tl.uniforms),vertexShader:Tl.vertexShader,fragmentShader:Tl.fragmentShader,blending:je,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new za,this.normalMaterial.blending=je,this.pdMaterial=new Te({defines:Object.assign({},Rl.defines),uniforms:fi.clone(Rl.uniforms),vertexShader:Rl.vertexShader,fragmentShader:Rl.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Te({defines:Object.assign({},Al.defines),uniforms:fi.clone(Al.uniforms),vertexShader:Al.vertexShader,fragmentShader:Al.fragmentShader,blending:je}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Te({uniforms:fi.clone(Go.uniforms),vertexShader:Go.vertexShader,fragmentShader:Go.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Za,blendDst:yr,blendEquation:di,blendSrcAlpha:Ya,blendDstAlpha:yr,blendEquationAlpha:di}),this.blendMaterial=new Te({uniforms:fi.clone(mh.uniforms),vertexShader:mh.vertexShader,fragmentShader:mh.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Eo,blendSrc:Za,blendDst:yr,blendEquation:di,blendSrcAlpha:Ya,blendDstAlpha:yr,blendEquationAlpha:di}),this._fsQuad=new js(null),this._originalClearColor=new Ht,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new ki,this.depthTexture.format=Vi,this.depthTexture.type=Gs,this.normalRenderTarget=new Je(this.width,this.height,{minFilter:Ze,magFilter:Ze,type:gn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let i=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Dd(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case n.OUTPUT.Off:break;case n.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=je,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=je,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=je,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=je,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case n.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=je,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,i,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_renderOverride(t,e,i,s,r){t.getClearColor(this._originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this._originalClearColor),t.setClearAlpha(o)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,e.push(i))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new gh,i=t*t*4,s=new Uint8Array(i);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=o,c=a;s[(o*t+a)*4]=(e.noise(l,c)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(l+t,c)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(l,c+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let r=new Bi(s,t,t,An,Tn);return r.wrapS=Gn,r.wrapT=Gn,r.needsUpdate=!0,r}};Wo.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Cl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var xh=class extends Bn{constructor(){super(),this.isOutputPass=!0,this.uniforms=fi.clone(Cl.uniforms),this.material=new go({name:Cl.name,uniforms:this.uniforms,vertexShader:Cl.vertexShader,fragmentShader:Cl.fragmentShader}),this._fsQuad=new js(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ve.getTransfer(this._outputColorSpace)===Ae&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ja?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ka?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ja?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Qa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===el?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===_r?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===tl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var vh=class extends Bn{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ht}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Xo=9.80665,De=Math.PI/180,Rr=1.35582,Cr=.3048,Qs=.514444,be=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Zi=(n,t,e)=>n+(t-n)*e,xn=(n,t,e)=>{let i=be((e-n)/(t-n));return i*i*(3-2*i)},qo=n=>Math.atan2(Math.sin(n),Math.cos(n)),Nd=289/60*2*Math.PI,Wb=Math.PI*ce.R*ce.R,Km=1970*745.7/Nd,nt={G:Xo,om0:Nd,mass:ce.weight/Xo,Ixx:6852*Rr,Iyy:37961*Rr,Izz:38260*Rr,J:5630+2*.062*Rr*(ce.engineOut/289)**2,tiltIn:1.483/32.174,stickIn:4.5,mBeta:.2353/(1.483/32.174)*37961*Rr,mRoll:.8341/(1.483/32.174)*6852*Rr,Lq:1.04,Mp:-.2272,lagLon:.0883,lagLat:.1206,lagPed:.0795,lagCol:.0611,Mq:[-.4192,-1.12],Lp:[-1.828,-3.68],Nr:[-.2702,-.482],Nv:[.003008/Cr,.0063/Cr],Lv:[-.004247/Cr,-.0097/Cr],Mu:8443e-7/Cr,Xu:-.02,pedalN:.4943*38260*Rr/9.07,pedalIn:2.7,pedalHover:-.54,arm:9.07,finH:1.4,fin:1.9,stabM:8.3,flat:33.8*Cr*Cr,side:14,top:12,attHover:5.5*De,engineMax:2*1800*745.7,engineLag:.45,startTorque:25500,cgH:1.6,strut:Hl,hubH:3.73,wheels:[[1.09,1.015],[1.09,-1.015],[-9.5,0]],Jr:5630,ringUp:1.2,ringDown:.8,shudder:3.4,swallow:.85,lowNr:.93,glide:36,auto:{A:6.4,B:5.9,C:12.4,U:12.9,P:22,DEC:5.7,H:8,F:5,FF:18.5,GP:9,GI:148,L:5.5,O:1.7,V:38,Z:1.27,FH:34.5,FW:5,NF:.86,KP:171,KI:34.5,KD:50,NG:1.04},ngIdle:.63,ngStart:1.9,ngUp:.5,ngDown:5.5,damp:{q:1.5,p:.6,r:1.1,lon:.2,lat:.1,ped:.1},trim:4,roll:.02,grip:.7,hardLanding:2.4,wind:1.8,gust:.9};nt.ratingQ=ce.ratingHp*745.7/Nd;nt.trimTr=-Ud()*nt.finH/nt.mRoll;function Ud(){return Km/nt.arm}var qb={x:Ye.map(n=>n.xs),d:Ye.map(n=>n.ds),f:Ye.map(n=>n.load/ce.weight),air:[0,0,0],n:[0,0,0],v:[0,0,0]},Xb={x:[0,0,0],d:[0,0,0],f:[0,0,0],air:[9,9,9],n:[0,0,0],v:[0,0,0]},$b=.06,jm=(n,t,e=1)=>{let i=(.35+.65*xn(0,12,t))*e,s=nt.gust*(.5*Math.sin(n*.43)+.3*Math.sin(n*.97+1.3)+.2*Math.sin(n*2.1+4)),r=.6+.35*Math.sin(n*.11);return[-(nt.wind+s)*Math.cos(r)*i,-(nt.wind+s)*Math.sin(r)*i]},Pr=(n={})=>({t:0,n:0,e:0,h:nt.cgH,vn:0,ve:0,vh:0,psi:0,th:0,ph:0,p:0,q:0,r:0,vrs:0,om:0,qe:0,ng:0,hit:0,hits:0,gov:0,lam:0,start:0,coll:0,collL:0,tf:-nt.attHover,tr:0,ped:0,cyc:[-nt.attHover,0],stab:Bo.rest,gear:qb,power:0,torque:0,thrust:0,ground:1,light:1,agl:0,ext:0,va:0,warn:"",stop:"",land:0,sas:{uc:0,vc:0,iu:0,iv:0,psi:0,ir:0,hold:null,alt:null},lon:0,lat:0,pdl:0,...n}),Qm=(n={})=>Pr({gear:Xb,om:nt.om0,start:1,qe:45e3,ng:.85,ground:0,light:0,h:nt.cgH+nt.strut+(n.agl??15),agl:15,coll:62,collL:62,lam:.057,th:nt.attHover,tf:0,ped:nt.pedalHover/nt.pedalIn,thrust:ce.weight,mq:Km,tail:Ud(),ph:-3*De,...n,sas:{...Pr().sas,ic:n.coll??62,psi:n.psi??0,...n.sas}}),Pl=(n={})=>({coll:0,lever:null,brk:null,climb:0,lon:0,lat:0,ped:0,power:0,assist:!0,damp:!1,wind:1,...n}),Yb=(n,t)=>{if(n>-.2||t>=.95)return{in:0,more:0};let e=1-(t/.95)**2,i=-.975+.525*e**.2,s=-.975-.525*e**1.5,r=-2+(s+1.5),o=Math.sqrt(1-(t/.95)**6),a=1-xn(0,1,(s-n)/(s-r));return{in:xn(0,1,(n+.2)/(i+.2))*a*o,more:Zi(.05,.75,be((i-n)/Math.max(.05,i-s)))*a*o}};function Zb(n,t,e,i,s,r,o,a){let l=Math.max(n*ce.R,25),c=ce.hoverPitch*De*t/ce.hoverCollective,f=Math.min(.45,Math.hypot(i,s)/l),m=be(r/l,-.25,.25),d=ce.sigmaA/6*(c*(1+1.5*f*f)-1.5*(e+m));d=be(d,-.003,.0135);let g=Math.sqrt(Math.abs(d)/2),_=Math.max(Math.hypot(f,e+m),.5*g,.001),u=(ce.R/(4*Math.max(o,2.5)))**2/(1+(f/Math.max(g,.01))**2),h=Yb(m/Math.max(g,.012),f/Math.max(g,.012)),x=d/(2*_)*(1-u)**2+a*(h.more*g+nt.swallow*Math.max(0,c-.8*ce.hoverPitch*De)),y=.212/(Math.max(_,.03)*Math.max(n,6)),v=ce.rho*Wb*(n*ce.R)**2,b=116e-6*(1+4.65*f*f)+1.475*d*e+d*m;return{thrust:v*d,torque:v*ce.R*b,want:x,tau:y,ring:h.in*(1-xn(.02,.06,u))}}function Jb(n,t,e,i){let s=nt.auto,r={...n.sas},o=Math.cos(n.psi),a=Math.sin(n.psi),l=n.vn*o+n.ve*a,c=-n.vn*a+n.ve*o,f=!n.ground,m=xn(9,17,l),p=Math.abs(t.lon)>.03||Math.abs(t.lat)>.03,d=(O,H,q)=>O+be(H-O,-q*e,q*e),g=t.lon*(t.lon>0?36:8),_=t.lat*8*(1-m);if(p||r.hold&&Math.hypot(r.hold[0]-n.n,r.hold[1]-n.e)>8?r.hold=null:(!f||!r.hold&&Math.hypot(r.uc,r.vc)<.1&&Math.hypot(l,c)<.8)&&(r.hold=[n.n,n.e]),r.uc=d(r.uc,g,g>r.uc?2:1.5),r.vc=d(r.vc,_,2.4),r.hold){let O=r.hold[0]-n.n,H=r.hold[1]-n.e;g=be(.55*(O*o+H*a),-1.5,1.5),_=be(.55*(-O*a+H*o),-1.5,1.5)}else g=r.uc,_=r.vc;f||(r.uc=r.vc=r.iu=r.iv=0);let u=g-l,h=_-c;f&&(Math.abs(u)<1.5&&(r.iu=be(r.iu+.22*u*e,-1.8,1.8)),Math.abs(h)<1.5&&(r.iv=be(r.iv+.22*h*e*(1-m),-1.2,1.2)),r.iv*=1-m*1.5*e);let x=!t.power&&f,y=n.h-nt.cgH-nt.strut;r.fh=x?Math.max(r.fh||0,s.FH*Math.max(1,-n.vh/s.V)):0;let v=x?xn(r.fh,r.fh-s.FW,y):0,b=x?Math.max(xn(s.A,s.B,y),v*xn(s.U+3,s.U-1,l)):0,w=-(i.tail+i.fin)/Math.max(n.thrust,ce.weight*.6),S=be(nt.attHover-(.85*u+r.iu)/Xo,-13*De,16*De);x&&(S=Zi(be(nt.attHover-3*De-.022*(nt.glide-l),-(14+7*xn(22,10,l))*De,12*De),s.P*De*xn(4,14,l)+4*De,v),S=Zi(S,s.L*De,b)-t.lon*12*De,r.hold=null,r.uc=l,r.iu=0);let M=t.lat*28*De*m,E=be(w+M+(.85*h*(1-m)+r.iv)/Xo,-31*De,31*De),A=1-xn(.12,.5,n.light),C=Zi(n.th-nt.attHover+.4*n.q,-(6.2*(S-n.th)-3.6*n.q)*(nt.Iyy/nt.mBeta),A),P=Zi(w-.5*n.ph-.25*n.p,(9*(E-n.ph)-3.4*n.p)*(nt.Ixx/nt.mRoll),A),B=be(C/(nt.tiltIn*nt.stickIn),-1,1),I=be((P-nt.trimTr)/(nt.tiltIn*nt.stickIn),-1,1),D=Xo*Math.tan(n.ph-w)/Math.max(l,9)*m*xn(2*De,5*De,Math.abs(n.ph-w)),k=f?t.ped*.52+D:0;r.psi=f?qo(r.psi+k*e):n.psi,Math.abs(qo(r.psi-n.psi))>.5&&(r.psi=qo(n.psi+.5*Math.sign(qo(r.psi-n.psi))));let V=3.2*qo(r.psi-n.psi)+3*(k-n.r),X=be((V*nt.Izz-i.yaw)/(nt.pedalN*nt.pedalIn*nt.arm)/Math.max(.4,(n.om/nt.om0)**2),-1,1),U=n.coll;if(t.lever!==null){Math.abs(t.lever-(r.lref??-99))>.8?(r.lref=t.lever,r.still=0,r.alt=null):r.still=(r.still??0)+e,!n.ground&&r.alt===null&&r.still>.6&&Math.abs(n.vh)<.4&&(r.alt=n.h,r.hi=0);let O=r.alt===null?0:r.alt-n.h;r.hi=r.alt===null?0:be((r.hi??0)+1.2*O*e,-nt.trim,nt.trim),U=t.lever+(n.ground?0:be(5*O+r.hi-(r.alt===null?1.5:6)*n.vh,-nt.trim,nt.trim)),r.ic=U}else if(n.ground){let O=n.gear.f[0]+n.gear.f[1]>.03;r.alt=null,U+=(t.climb>.05?t.climb*(n.light>.3?26:7.2):O?-22:be(-34*(.4+n.vh),-10,14))*e}else{if(x){let H=n.om/nt.om0,q=Math.max(0,-n.vh);r.ig=be((r.ig??22)+s.KI*(H-s.NG)*e,0,45);let lt=s.KD*((n.om-(r.om??n.om))/Math.max(e,.001))/nt.om0;r.om=n.om;let yt=it=>be(r.ig+s.KP*(H-it)+lt,0,80);(y<s.C||v>.9&&l<s.U||v>.5&&H<.9)&&(r.cu||(r.ci=Math.max(n.coll,s.FF),r.d0=q),r.cu=1);let St=Math.sqrt(.25+2*s.DEC*Math.max(0,y-s.O)),wt=Math.sqrt(.2+2*s.H*Math.max(0,y-s.F)),j=q-Math.min(St,r.d0+s.Z);r.cu&&(r.ci=be(r.ci+s.GI*j*e,0,100));let F=r.cu?r.ci/Math.max(.4,H)+s.GP*j:Zi(yt(s.NG),be(r.ig+20+12*(q-wt),0,yt(s.NF)),v);return{sas:r,lon:B,lat:I,ped:X,coll:be(F+t.climb*25,0,100)}}r.om=n.om,r.cu=0,r.ig=22;let O=t.climb*Math.min(t.climb<0?3+4*xn(25,60,n.agl):3,.9+.4*n.agl);Math.abs(t.climb)>.04?r.alt=null:(r.alt===null&&Math.abs(n.vh)<.6&&(r.alt=n.h),r.alt!==null&&(O=be(.9*(r.alt-n.h),-1.2,1.2))),O=Math.max(O,-(.45+.45*n.agl)),r.ic=(n.sas.ic??n.coll)+7*(O-n.vh)*e,r.ic=be(r.ic,8,96),U=r.ic+10*(O-n.vh)}return n.ground&&(r.ic=U),t.lever===null&&(r.lref=null),{sas:r,lon:B,lat:I,ped:X,coll:be(U,0,100)}}function Kb(n,t,e){if(n.stop)return n;let i=n.t+e,s=n.om/nt.om0,r=Math.cos(n.psi),o=Math.sin(n.psi),a=Math.cos(n.th),l=Math.sin(n.th),c=Math.cos(n.ph),f=Math.sin(n.ph),m=[[a*r,f*l*r-c*o,c*l*r+f*o],[a*o,f*l*o+c*r,c*l*o-f*r],[-l,f*a,c*a]],p=(Ot,me,ge)=>[m[0][0]*Ot+m[1][0]*me+m[2][0]*ge,m[0][1]*Ot+m[1][1]*me+m[2][1]*ge,m[0][2]*Ot+m[1][2]*me+m[2][2]*ge],d=(Ot,me,ge)=>[m[0][0]*Ot+m[0][1]*me+m[0][2]*ge,m[1][0]*Ot+m[1][1]*me+m[1][2]*ge,m[2][0]*Ot+m[2][1]*me+m[2][2]*ge],g=jm(i,n.agl,t.wind),[_,u,h]=p(n.vn-g[0],n.ve-g[1],-n.vh),x=Math.hypot(_,u,h),y=be(Math.hypot(_,u)/(60*Qs),0,1.3),v=([Ot,me])=>Zi(Ot,me,y),b=Ud(),w=Ot=>(b-nt.pedalN*(Ot*nt.pedalIn-nt.pedalHover))*s*s,S=nt.fin*_*Math.abs(_),M=n.mq??0,E=t.lon,A=t.lat,C=t.ped,P=t.coll,B=n.sas;if(t.assist){let Ot=M-nt.arm*(w(0)+S)+nt.Izz*(v(nt.Nv)*u),me=Jb(n,t,e,{tail:n.tail??0,fin:S,yaw:Ot});({lon:E,lat:A,coll:P,sas:B}=me),C=me.ped}else B={...n.sas,uc:0,vc:0,iu:0,iv:0,psi:n.psi,hold:null,alt:null,ic:n.coll};if(!t.assist&&t.damp&&!n.ground){let Ot=nt.damp,me=(ge,ns,Fr)=>be(ge*ns,-Fr,Fr);E+=me(Ot.q,n.q,Ot.lon),A-=me(Ot.p,n.p,Ot.lat),C-=me(Ot.r,n.r,Ot.ped)}n.gear.f[0]+n.gear.f[1]>.12&&s<.9&&(P=0);let I=t.power?60:140;P=n.coll+be(P-n.coll,-I*e,I*e);let D=lh(Math.max(0,_)/Qs,P,s),k=n.stab+be(D-n.stab,-Bo.rate*e,Bo.rate*e),V=(Ot,me,ge)=>Ot+(me-Ot)*(1-Math.exp(-e/ge)),X=V(n.collL,P,nt.lagCol),U=V(n.ped,C,nt.lagPed),O=nt.tiltIn*nt.stickIn,H=V(n.tf,E*O-nt.Mu*nt.Iyy/nt.mBeta*_,nt.lagLon),q=V(n.tr,A*O+nt.trimTr,nt.lagLat),yt=[H+nt.attHover,q,-1],St=Math.hypot(...yt);yt.forEach((Ot,me)=>{yt[me]=Ot/St});let wt=_*yt[0]+u*yt[1]+h*yt[2],j=n.h-nt.cgH+nt.hubH,F=Zb(n.om,X,n.lam,_-wt*yt[0],u-wt*yt[1],wt,j,n.vrs),it=V(n.lam,F.want,F.tau),dt=F.ring*xn(.1,.25,n.qe*n.om/nt.engineMax),Mt=V(n.vrs,dt,dt>n.vrs?nt.ringUp:nt.ringDown),xt=n.start,Wt=n.gov,K=0;if(t.power){xt=s>.96?Math.min(1,xt+e/1.5):xt,Wt=be(Wt+(1-s)*6e4*e*(xt>0?1:0),-12e3,45e3);let Ot=Math.min(nt.engineMax/Math.max(n.om,8),13e4);K=be(F.torque+(1-s)*42e4+Wt,0,xt>0?Zi(nt.startTorque,Ot,xt):Math.min(nt.startTorque,Ot))}else xt=0,Wt=0;let ht=V(n.qe,K,nt.engineLag),pt=t.power?nt.ngIdle+(1-nt.ngIdle)*be(ht*n.om/nt.engineMax):0,z=V(n.ng,pt,pt>n.ng?n.ng<nt.ngIdle?nt.ngStart:nt.ngUp:t.power?nt.ngUp:nt.ngDown),Q=!t.power&&n.ground&&s<.5?5200:0,ot=Math.max(0,n.om+(ht-F.torque-(n.om>0?Q+150:0))/(t.power?nt.J:nt.Jr)*e),ct=w(U),bt=Ot=>-.5*ce.rho*Ot*x,Lt=F.thrust*yt[0]+bt(nt.flat)*_+nt.mass*nt.Xu*_*s,G=F.thrust*yt[1]+bt(nt.side)*u+ct+S,te=F.thrust*yt[2]+bt(nt.top)*h,Vt=nt.mRoll*q*(F.thrust/ce.weight)+nt.Ixx*(v(nt.Lp)*n.p+v(nt.Lv)*u+nt.Lq*n.q)*s+ct*nt.finH,N=-nt.mBeta*H*(F.thrust/ce.weight)+nt.Iyy*(v(nt.Mq)*n.q+nt.Mp*n.p)*s+nt.stabM*_*Math.abs(_),R=F.torque-nt.arm*(ct+S)+nt.Izz*(v(nt.Nr)*n.r+v(nt.Nv)*u);if(Mt>.01){let Ot=Mt*nt.shudder;Vt+=Ot*nt.Ixx*Math.sin(i*13.1),N+=Ot*.6*nt.Iyy*Math.sin(i*10.3+1),te+=Ot*.5*nt.mass*Math.sin(i*16.7+2)}let Z=0,J=!1,st=0,vt=1e4,_t={x:[0,0,0],d:[0,0,0],f:[0,0,0],w:0,air:[...n.gear.air],n:[...n.gear.n],v:[...n.gear.v]};nt.wheels.forEach(([Ot,me],ge)=>{let ns=nt.cgH+nt.strut,Fr=d(Ot,me,ns),is=n.h-Fr[2];vt=Math.min(vt,is),ge<2&&(st+=be(is/nt.strut+1)/2),_t.air[ge]=Math.max(_t.air[ge],is);let sr=d(n.q*ns-n.r*me,n.r*Ot-n.p*ns,n.p*me-n.q*Ot),zl=-n.vh+sr[2];if(is>=0&&!n.gear.x[ge])return;let rr=cf(Ye[ge],Math.max(0,-is),is<0?zl:0,n.gear.x[ge],e),ss=Math.min(rr.f,ce.weight*4);if(_t.x[ge]=rr.x,_t.d[ge]=rr.d,_t.f[ge]=ss/ce.weight,_t.w=Math.max(_t.w,ss>0?Math.abs(rr.w):0),ss<=0)return;J=!0,Z+=ss/ce.weight,_t.air[ge]>$b&&(_t.n[ge]++,_t.v[ge]=Math.max(0,zl)),_t.air[ge]=0;let Dn=n.vn+sr[0],bi=n.ve+sr[1],rs=As=>-As*ss/(Math.hypot(Dn,bi)+.12),Or=rs(nt.grip)*Dn,Ts=rs(nt.grip)*bi,Br=t.brk?0:xn(1,3,Math.abs(Dn*r+bi*o));if(Br){let As=Dn*r+bi*o,kr=-Dn*o+bi*r,or=rs(Zi(nt.grip,.16,Br))*As,ar=rs(ge<2?nt.grip:Zi(nt.grip,nt.roll,Br))*kr;Or=or*r-ar*o,Ts=or*o+ar*r}if(t.brk){let As=Dn*r+bi*o,kr=-Dn*o+bi*r,or=rs(nt.roll+(ge<2?(nt.grip-nt.roll)*t.brk[me>0?1:0]:0))*As,ar=rs(ge<2?nt.grip:nt.roll)*kr;Or=or*r-ar*o,Ts=or*o+ar*r}let Hn=p(Or,Ts,-ss);Lt+=Hn[0],G+=Hn[1],te+=Hn[2],Vt+=me*Hn[2]-ns*Hn[1],N+=ns*Hn[0]-Ot*Hn[2],R+=Ot*Hn[1]-me*Hn[0]}),vt=Math.max(0,vt);let at=d(Lt/nt.mass,G/nt.mass,te/nt.mass),ut=n.vn+at[0]*e,At=n.ve+at[1]*e,zt=n.vh-(at[2]+Xo)*e,Tt=n.p+(Vt+(nt.Iyy-nt.Izz)*n.q*n.r)/nt.Ixx*e,Et=n.q+(N+(nt.Izz-nt.Ixx)*n.p*n.r)/nt.Iyy*e,Ft=n.r+(R+(nt.Ixx-nt.Iyy)*n.p*n.q)/nt.Izz*e,Kt=n.th+(c*Et-f*Ft)*e,ee=n.ph+(Tt+l/a*(f*Et+c*Ft))*e,Y=qo(n.psi+(f*Et+c*Ft)/a*e),Rt=J?1:0,ft=ht*n.om,Ct=ht/nt.ratingQ*100,It=Math.max(0,n.land-e),mt="",$t="";Rt&&!n.ground&&n.vh<-nt.hardLanding&&(It=6),Math.abs(ee)>70*De||Math.abs(Kt)>55*De?$t="Too steep. Flight paused.":Rt&&(Math.abs(ee)>22*De||Math.abs(Kt)>24*De)&&($t="Tipping over. Flight paused."),It?mt="Hard landing":!Rt&&s<nt.lowNr?mt="Low rotor speed, lower the collective":Mt>.3?mt="Vortex ring: fly forward, or lower the collective":Ct>100.5&&(mt="Over torque, lower the collective");let Yt=Rt&&!n.ground?-n.vh:n.hit,Pe=n.hits+(Rt&&!n.ground&&n.vh<-.12?1:0);return $t?{...n,va:0,vn:0,ve:0,vh:0,p:0,q:0,r:0,warn:mt,stop:$t,land:It}:{...n,t:i,n:n.n+ut*e,e:n.e+At*e,h:n.h+zt*e,vn:ut,ve:At,vh:zt,psi:Y,th:Kt,ph:ee,p:Tt,q:Et,r:Ft,vrs:Mt,om:ot,qe:ht,ng:z,hit:Yt,hits:Pe,gov:Wt,lam:it,start:xt,coll:P,collL:X,tf:H,tr:q,ped:U,cyc:[E*O,A*O+nt.trimTr],stab:k,power:ft,torque:Ct,thrust:F.thrust,mq:F.torque,tail:ct,ground:Rt,light:be(Z),gear:_t,agl:vt,ext:st,va:_,warn:mt,stop:$t,land:It,sas:B,lon:E,lat:A,pdl:C}}function tg(n,t,e){let i=Math.max(1,Math.ceil(e*120-1e-6)),s=n;for(let r=0;r<i;r++)s=Kb(s,t,e/i);return s}function eg(n){let t=n.om/nt.om0,e=n.power/745.7,i=Math.cos(n.psi),s=Math.sin(n.psi),r=af(t);return{...r,nr:t*100,coll:n.coll,pitch:ce.hoverPitch*n.coll/ce.hoverCollective,tip:n.om*ce.R,power:e,perEngine:e/2,torque:n.torque,thrust:n.thrust,lift:n.thrust/ce.weight,core:ce.core*n.ng,tailTip:r.tail/60*2*Math.PI*ce.Rt,gear:n.gear,wow:n.light*100,stab:n.stab,ped:n.ped,lean:{f:n.tf+nt.attHover,r:n.tr,cf:n.cyc[0]+nt.attHover,cr:n.cyc[1]},agl:n.agl,climb:n.vh,air:Math.max(0,n.va),ground:Math.hypot(n.vn,n.ve),heading:(n.psi/De%360+360)%360,drift:[n.vn*i+n.ve*s,-n.vn*s+n.ve*i],warn:n.warn,stop:n.stop,onGround:!!n.ground,speed:Math.hypot(n.vn,n.ve,n.vh),bank:n.ph/De,hit:n.hit,hits:n.hits,vrs:n.vrs,lowNr:!n.ground&&t<nt.lowNr&&!n.stop}}var ng=(n,t=1)=>({k:Math.sqrt(be(n.thrust/ce.weight,0,1.6))*(1-xn(.3,1.2,n.agl/(2*ce.R)))*(1-xn(7,20,Math.hypot(n.vn,n.ve)))*xn(.25,.7,n.thrust/ce.weight),t:n.t,v:[-n.vn,-n.ve],wind:jm(n.t,6,t)});function ig(n){let t=Math.cos(n.th),e=Math.sin(n.th),i=Math.cos(n.ph),s=Math.sin(n.ph),r=Math.cos(n.psi),o=Math.sin(n.psi),a=nt.cgH;return{x:-(n.n+(i*e*r+s*o)*a),y:n.h-i*t*a,z:-(n.e+(i*e*o-s*r)*a),yaw:-n.psi/De,pitch:-n.th/De,roll:n.ph/De}}var jb=Math.PI/180,Fd=n=>Math.min(1,Math.max(0,n)),Ji={x:-62,z:-27,r:7},$o={hover:{name:"Hover box",n:0,e:0,up:3.05,half:1.5,hold:30,from:{agl:8,n:-14,e:8}},land:{name:"Precision landing",n:-Ji.x,e:-Ji.z,r:Ji.r,from:{agl:20,n:-28,e:-13}}},sg=n=>({kind:n,t:0,held:0,sum:0,hit:0,hits:0,rest:0,in:!1,done:!1,score:0,off:[0,0,0],text:""});function rg(n,t,e){if(n.done)return n;let i=$o[n.kind],s=[t.n-i.n,t.e-i.e,t.h-nt.cgH-nt.strut-(i.up??0)],r={...n,t:n.t+e,off:s};if(t.stop)return{...r,done:!0,score:0,text:"Flight paused, no score"};if(n.kind==="hover"){let o=Math.max(...s.map(Math.abs))/i.half;return r.in=o<=1&&!t.ground,r.held=r.in?n.held+e:0,r.sum=r.in?n.sum+o*e:0,r.held>=i.hold&&Object.assign(r,{done:!0,held:i.hold,score:Math.round(100*(1-r.sum/r.held)),text:`Held 30 s, ${(r.sum/r.held*i.half).toFixed(1)} m from the middle`}),r}if(t.hits>n.hits&&(r.hits=t.hits,r.hit=Math.max(n.hit,t.hit)),r.in=Math.hypot(s[0],s[1])<i.r,r.rest=t.ground&&t.light>.5&&Math.hypot(t.vn,t.ve)<.15?n.rest+e:0,r.rest>1&&r.hits){let o=Math.hypot(s[0],s[1]),a=Math.abs(Math.atan2(Math.sin(t.psi),Math.cos(t.psi)))/jb;Object.assign(r,{done:!0,score:Math.round(50*Fd(1-o/i.r)+30*Fd((nt.hardLanding-r.hit)/(nt.hardLanding-.4))+20*Fd(1-a/30)),text:`${o.toFixed(1)} m off, ${r.hit.toFixed(1)} m/s, ${a.toFixed(0)}\xB0 from north`})}return r}var Od=n=>()=>(n=n*48271%2147483647)/2147483647;function og(){let t=new Uint8Array(262144),e=Od(91),i=l=>{let c=Float32Array.from({length:l*l},e),f=m=>m*m*(3-2*m);return(m,p)=>{let d=m/256*l,g=p/256*l,_=Math.floor(d),u=Math.floor(g),h=f(d-_),x=f(g-u),y=(v,b)=>c[(b+l)%l*l+(v+l)%l];return(y(_,u)*(1-h)+y(_+1,u)*h)*(1-x)+(y(_,u+1)*(1-h)+y(_+1,u+1)*h)*x}},s=[5,11,23,47,96,128,256].map(i),r=(l,c,f)=>{let m=0,p=0;return l.forEach((d,g)=>{d&&(m+=d*s[g](c,f),p+=d)}),m/p},o=(l,c)=>Math.max(0,Math.min(255,128+(l-.5)*c));for(let l=0;l<256;l++)for(let c=0;c<256;c++){let f=(l*256+c)*4;t[f]=o(r([0,0,0,1,2,2,3],c,l),420),t[f+1]=o(r([6,4,2,1,.5,0,0],c,l),430),t[f+2]=o(r([0,0,3,2,1,0,0],c,l),430),t[f+3]=255}let a=new Bi(t,256,256,An);return a.wrapS=a.wrapT=Gn,a.generateMipmaps=!0,a.minFilter=Hi,a.magFilter=on,a.anisotropy=8,a.needsUpdate=!0,a}var _s=n=>{let t=new Ht(n);return`vec3(${[t.r,t.g,t.b].map(e=>e.toFixed(4)).join()})`},ag=`uniform sampler2D uTex; uniform vec4 uWash, uDisc; uniform float uTime, uTh;
  float cov(float d, float f){ return 1.0 - smoothstep(-0.5 * f, 0.5 * f, d); }
  vec3 land(vec2 p, float f){
    vec3 a = texture2D(uTex, p / 7.3).rgb, b = texture2D(uTex, p.yx / 53.0 + 0.37).rgb, c = texture2D(uTex, p / 611.0 + 0.11).rgb;
    float dry = smoothstep(0.47, 0.72, b.g * 0.5 + c.g * 0.5);
    vec3 g = mix(mix(${_s("#a0a78a")}, ${_s("#b1b298")}, c.b), ${_s("#c8bea5")}, dry * 0.8);
    float tile = floor(p.y / 4.0); g *= 1.0 + 0.035 * (mod(tile, 2.0) * 2.0 - 1.0) * (1.0 - dry) * (1.0 - smoothstep(1.0, 4.0, f)); // mown in strips
    g *= 1.0 + (a.r - 0.5) * 0.34 + (a.b - 0.5) * 0.16 + (b.b - 0.5) * 0.2;
    // wash: the grass flattens and the dust runs outwards in streaks
    vec2 q = p - uWash.xy; float r = length(q); float ring = uWash.z * smoothstep(3.0, 8.0, r) * (1.0 - smoothstep(13.0, 34.0, r));
    if (ring > 0.004) { float an = atan(q.y, q.x) * 0.15915; float s = textureLod(uTex, vec2(an * 5.0, r * 0.035 - uTime * 0.42), 1.5).g * 0.6 + textureLod(uTex, vec2(an * 9.0, r * 0.09 - uTime * 0.95), 1.0).b * 0.4; g = mix(g, g * (0.74 + 0.66 * s), ring); }
    // concrete: the apron with the pad, a strip to the north, the landing spot
    float ap = bx(p, vec2(0.0), vec2(17.0)); float st = bx(p, vec2(-460.0, 0.0), vec2(443.0, 6.0)); float sd = length(p - vec2(${Ji.x.toFixed(1)}, ${Ji.z.toFixed(1)}));
    float sp = sd - ${(Ji.r+2).toFixed(1)}; float con = min(min(ap, st), sp);
    float k = cov(con, f);
    if (k > 0.0) {
      vec2 cell = floor(p / 4.25 + 0.5); float h = fract(sin(dot(cell, vec2(12.9, 78.2))) * 43758.5); vec2 j = abs(fract(p / 4.25) - 0.5) * 4.25;
      vec3 s = ${_s("#c2c3bd")} * (0.96 + 0.07 * h) * (1.0 + (a.r - 0.5) * 0.1 + (b.g - 0.5) * 0.18);
      s *= 1.0 - 0.22 * (1.0 - smoothstep(0.02, 0.02 + f, min(j.x, j.y))) * (1.0 - smoothstep(0.1, 0.6, f));
      // white paint
      float rr = length(p); float d = min(abs(rr - 9.6) - 0.22, abs(rr - 4.6) - 0.09);
      d = min(d, min(min(bx(p, vec2(0.0, 1.5), vec2(2.3, 0.3)), bx(p, vec2(0.0, -1.5), vec2(2.3, 0.3))), bx(p, vec2(0.0), vec2(0.3, 1.5))));
      if (p.x < -18.0 && st < 0.0) { d = min(d, max(abs(p.y) - 0.15, abs(fract(p.x / 12.0) - 0.5) * 12.0 - 3.0)); d = min(d, abs(abs(p.y) - 5.4) - 0.1); d = min(d, max(abs(fract(p.x / 100.0 + 0.5) - 0.5) * 100.0 - 0.5, abs(p.y) - 4.6)); }
      vec2 o = p - vec2(${Ji.x.toFixed(1)}, ${Ji.z.toFixed(1)}); d = min(d, abs(sd - ${Ji.r.toFixed(1)}) - 0.2); d = min(d, abs(sd - 1.5) - 0.12); d = min(d, min(bx(o, vec2(-4.2, 0.0), vec2(1.3, 0.16)), max(abs(abs(o.y) - (o.x + 5.9) * 0.8) - 0.2, abs(o.x + 5.1) - 0.75)));
      g = mix(g, mix(s, ${_s("#f4f4f0")}, cov(d, f) * (0.82 + 0.18 * a.r)), k);
    }
    // the rotor's own shadow, blade by blade
    vec2 v = p - uDisc.xy; float rd = length(v);
    if (uDisc.w > 0.0 && rd < 7.4) { float sw = 0.0; for (int i = 0; i < 2; i++) { float t = uDisc.z + float(i) * 1.5707963; vec2 u = vec2(-sin(t), -cos(t)); sw = max(sw, cov(abs(dot(v, vec2(-u.y, u.x))) - 0.27, f + 0.05)); } g *= 1.0 - uDisc.w * (0.07 + 0.3 * sw) * cov(rd - 7.3, f + 0.1); }
    return g; }`;function Qb(n){let t=[],e=[],i=[],s=new Bt,r=new Ht,o=Od(17),a=1,l=(x,y,v,b,w,S=0,M=1,E=1,A=1)=>{let C=x.index?x.toNonIndexed():x.clone();s.compose(new W(y,v,b),new an().setFromAxisAngle(new W(0,1,0),S),new W(M,E,A)),C.applyMatrix4(s),r.set(w);let P=C.attributes.position.array;for(let B of P)t.push(B);for(let B of C.attributes.normal.array)e.push(B);for(let B=0;B<P.length;B+=3)i.push(r.r,r.g,r.b,a)},c=new Ke(1,1,1),f=new On(.5,.5,1,8),m=new Ea(.5,1,8),p=new mo(.5,1),d=[0,1,2].map(()=>{let x=new mo(.5,1),y=x.attributes.position,v={};for(let b=0;b<y.count;b++){let w=[y.getX(b),y.getY(b),y.getZ(b)].map(E=>E.toFixed(3)).join(),S=v[w]??=.78+o()*.42,M=Math.hypot(y.getX(b),y.getY(b),y.getZ(b));x.attributes.normal.setXYZ(b,y.getX(b)/M,y.getY(b)/M,y.getZ(b)/M),y.setXYZ(b,y.getX(b)*S,y.getY(b)*S,y.getZ(b)*S)}return x}),g=(x,y,v,b,w,S,M,E)=>l(c,x,y+w/2,v,M,E,b,w,S);for(let x of[-1,1])for(let y of[-1,1])for(let[v,b]of[[0,0],[5.5,0],[0,5.5]]){let w=x*(16.2-v),S=y*(16.2-b);g(w,0,S,.36,.04,.36,"#33373a"),l(m,w,.4,S,"#d9571f",0,.3,.72,.3),l(f,w,.36,S,"#f0f0ec",0,.19,.12,.19)}let _=(x,y,v,b)=>{let w=Math.sin(v),S=Math.cos(v),M=(A,C)=>[x+A*S+C*w,y-A*w+C*S],E=(A,C,P,B,I,D,k,V)=>{let[X,U]=M(C,B);l(A,X,P,U,I,v,D,k,V)};for(let A of[-.1,.1])E(f,0,.47,A,"#5a5f55",.17,.86,.18),E(c,-.05,.05,A,"#2e302d",.28,.1,.11),E(f,-.02,1.12,A*2.7,"#5a5f55",.11,.62,.12),E(p,-.03,.79,A*2.7,"#a98b74",.1,.13,.09);E(f,0,1.14,0,b,.27,.6,.43),E(p,0,1.42,0,b,.28,.2,.5),E(p,-.01,1.6,0,"#a98b74",.2,.25,.18),E(p,.01,1.66,0,"#4b524a",.26,.22,.24)};_(-15,12.6,.4,"#d8d24a"),_(-16.2,-11.4,-.5,"#d8d24a"),_(-33,21.5,1.2,"#7c8076");{let v="#8a8f80";g(-37+1.1,.95,24,5.4,.2,2.3,"#4a4d48"),l(f,-37+1.1,2.05,24,v,0,2.1,1,2.1),l(new On(1.1,1.1,5.2,12).rotateZ(Math.PI/2),-37+1.2,2.2,24,v),g(-37-2.9,.75,24,1.9,2,2.35,"#7c8174"),g(-37-3.6,1.75,24,.6,.8,2.1,"#37403f");for(let b of[-2.7,1.2,2.9])for(let w of[-1,1])l(new On(.52,.52,.36,12).rotateX(Math.PI/2),-37+b,.52,24+w,"#2f3230")}{g(-92,0,62,34,7,22,"#b9beb6");for(let v=0;v<6;v++)g(-92,7+v*.42,62,34.6,.42,22.6-v*3.6,"#a3a9a1");for(let v=0;v<4;v++)g(-92-10.5+v*7,0,62-11.05,6.7,5.9,.2,v===1?"#555b57":"#8e958d");g(-60,0,60,5,11,5,"#c4c7c0"),g(-60,11,60,6.4,2.4,6.4,"#4b5553"),g(-60,13.4,60,7,.4,7,"#b9beb6")}for(let x=-30;x>-880;x-=20)for(let y of[-1,1])g(x,0,y*7,.16,.34,.16,"#e9e7df"),(x%100===-10||x%100===-90)&&g(x-(x%100===-10?90:10),0,y*9,.14,1.5,1.3,"#d9571f");for(let x=-420;x<=220;x+=8)for(let y of[104,-104])g(x,0,y,.12,1.7,.12,"#6c716a");for(let x of[104,-104])for(let y of[.6,1.1,1.6])g(-100,y,x,640,.035,.035,"#82877f");let u=(x,y,v=4)=>{if(Math.abs(y)<30&&x<40&&x>-930)return;let b=5+o()*8,w=b*(.5+o()*.32),S=["#6f765c","#7b8066","#666f58","#868468"][Math.floor(o()*4)];l(f,x,b*.12,y,"#5d564b",0,b*.034,b*.26,b*.034);let M=o()*6;a=0;for(let E=0;E<v;E++){let A=M+E*2.4,C=E/(v-1),P=w*.27*(1-C*.8),B=w*(.66-.2*C)*(.85+o()*.3);l(d[E%3],x+Math.cos(A)*P,b*(.36+.44*C),y+Math.sin(A)*P,S,o()*6,B,b*(.44-.08*C),B)}a=1};for(let x=0;x<120;x++){let y=x%2?1:-1;u(-700+x*8+o()*5,y*(128+o()*9))}for(let x=0;x<34;x++){let y=o()*6.283,v=190+o()*800,b=Math.cos(y)*v,w=Math.sin(y)*v;if(!(Math.abs(w)<60))for(let S=0;S<6;S++)u(b+(o()-.5)*44,w+(o()-.5)*44,3)}let h=new fe;for(let[x,y,v]of[["position",t,3],["normal",e,3],["color",i,4]])h.setAttribute(x,new Xt(y,v));return h}function lg({paper:n,sun:t,tex:e}){let i={uBg:{value:n.clone()},uFly:{value:0},uUp:{value:0},uTh:{value:0},uC:{value:new gt},uTex:{value:e}},s="float fog(float r){ return smoothstep(110.0 + uUp * 3.0, 1050.0 + uUp * 4.0, r); }",r="attribute vec4 color; varying vec3 c; varying float r; uniform vec2 uC; uniform float uFly, uUp, uTh; uniform vec3 uBg;",o=Qb(),a=`vec3(${t.toArray().map(v=>v.toFixed(4)).join()})`,l=new Ee(o,new Te({toneMapped:!1,uniforms:i,vertexShader:`${r} varying vec4 lf; void main(){ vec4 p = modelMatrix * vec4(position, 1.0); vec3 n = normalize(mat3(modelMatrix) * normal); c = color.rgb * (0.6 + 0.55 * max(0.0, dot(n, ${a})) + 0.1 * n.y); lf = vec4(p.xyz, 0.0); if (color.a < 0.5) { c = color.rgb * (0.5 + 0.62 * max(0.0, dot(n, ${a})) + 0.3 * n.y); lf.w = 1.0 + dot(n, normalize(cameraPosition - p.xyz)); } r = length(p.xz - uC); gl_Position = projectionMatrix * viewMatrix * p; }`,fragmentShader:`varying vec3 c; varying float r; varying vec4 lf; uniform vec3 uBg; uniform float uFly, uUp, uTh; uniform sampler2D uTex; ${s} void main(){ vec3 c0 = c;
      if (lf.w > 0.0) { vec2 q = vec2(lf.x + lf.y * 0.6, lf.z - lf.y * 0.8); float n = texture2D(uTex, q / 9.0).b * 0.6 + texture2D(uTex, q / 3.1).r * 0.4; if (lf.w - 1.0 < (n - 0.28) * 0.9 * (1.0 - smoothstep(120.0, 420.0, r))) discard; c0 *= 0.62 + 0.76 * n; }
      gl_FragColor = vec4(mix(uBg, mix(c0, uBg + dot(c0, vec3(0.04)), uTh), (1.0 - fog(r)) * uFly), 1.0); }`})),c=new Ee(o,new Te({toneMapped:!1,uniforms:i,transparent:!0,depthWrite:!1,blending:Eo,blendEquation:s0,blendSrc:$a,blendDst:$a,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,side:nn,vertexShader:`${r} void main(){ vec4 p = modelMatrix * vec4(position, 1.0); p.xz -= ${a}.xz / ${a}.y * p.y; p.y = 0.015; r = length(p.xz - uC); c = vec3(0.0); gl_Position = projectionMatrix * viewMatrix * p; }`,fragmentShader:`varying float r; uniform vec3 uBg; uniform float uFly, uUp, uTh; ${s} void main(){ gl_FragColor = vec4(mix(vec3(1.0), ${_s("#86897a")}, (1.0 - fog(r)) * uFly * (1.0 - uTh)), 1.0); }`})),f=new Ee(new Ai(1500,24,10,0,6.2832,0,1.62),new Te({toneMapped:!1,uniforms:i,side:ln,depthWrite:!1,vertexShader:"varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * viewMatrix * vec4(cameraPosition + position, 1.0); gl_Position = p; }",fragmentShader:`varying vec3 d; uniform vec3 uBg; uniform float uFly, uTh; uniform sampler2D uTex; void main(){ vec3 v = normalize(d); float h = max(v.y, 0.0);
      vec2 q = v.xz / (h + 0.16); float n = texture2D(uTex, q * 0.085).g * 0.62 + texture2D(uTex, q * 0.23 + 0.3).g * 0.26 + texture2D(uTex, q * 0.6).b * 0.12;
      vec3 s = mix(uBg, ${_s("#a9bccb")}, smoothstep(0.0, 0.55, h)); s = mix(s, ${_s("#f4f5f4")}, smoothstep(0.46, 0.74, n) * smoothstep(0.015, 0.22, h) * 0.85);
      gl_FragColor = vec4(mix(uBg, s, uFly * (1.0 - uTh)), 1.0); }`}));f.frustumCulled=!1,f.renderOrder=5;let m=new Un;{let v=new On(.16,.42,3.2,10,5,!0).rotateZ(Math.PI/2).translate(1.7,0,0),b=[],w=new Ht("#d9571f"),S=new Ht("#f2f1ec"),M=v.attributes.position.count;for(let A=0;A<M;A++){let C=Math.floor((v.attributes.position.array[A*3]-.1)/3.2*4.99)%2?S:w;b.push(C.r,C.g,C.b)}v.setAttribute("color",new Xt(b,3));let E=new Ee(v,l.material.clone());E.material.uniforms=i,E.material.side=nn,m.add(E),m.position.set(-19,6,19.5)}let p=new Ee((()=>{let v=new On(.05,.07,6.2,8);return v.setAttribute("color",new Xt(new Array(v.attributes.position.count*3).fill(.75),3)),v})(),l.material);p.position.set(-19,3.1,19.5);let d=1100,g=new Float32Array(d*4);{let v=Od(5);for(let b=0;b<g.length;b++)g[b]=v()}let _=new fe;_.setAttribute("position",new Xt(new Float32Array(d*3),3)),_.setAttribute("seed",new Xt(g,4));let u=new Ma(_,new Te({toneMapped:!1,transparent:!0,depthWrite:!1,uniforms:{uWash:{value:new Ce},uVel:{value:new gt},uTime:{value:0},uPx:{value:1},uTh:i.uTh},vertexShader:`attribute vec4 seed; uniform vec4 uWash; uniform vec2 uVel; uniform float uTime, uPx; varying float a;
      void main(){ float rate = 0.34 + 0.3 * seed.y; float l = fract(seed.x + uTime * rate); float o = 1.0 - pow(1.0 - l, 1.8);
        float rr = mix(6.0, 13.0 + 9.0 * seed.z, o); float an = seed.w * 6.2831853 + 0.3 * o; vec2 q = uWash.xy + vec2(cos(an), sin(an)) * rr - uVel * l / rate;
        float y = 0.12 + o * o * (0.3 + 3.4 * seed.y * seed.y) * (0.55 + 0.45 * uWash.z); float con = max(abs(q.x), abs(q.y));
        a = uWash.z * sin(3.14159 * min(1.0, l * 1.08)) * (0.3 + 0.35 * seed.z) * mix(0.35, 1.0, smoothstep(13.0, 18.0, con));
        vec4 p = viewMatrix * vec4(q.x, y, q.y, 1.0); gl_Position = projectionMatrix * p; gl_PointSize = min(220.0, mix(0.7, 3.4, o) * (0.6 + 0.8 * fract(seed.w * 7.0)) * uPx / max(1.0, -p.z)); if (a < 0.003) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`,fragmentShader:`varying float a; uniform float uTh; void main(){ vec2 q = gl_PointCoord * 2.0 - 1.0; float d = dot(q, q); if (d > 1.0) discard; gl_FragColor = vec4(mix(${_s("#dccfb2")}, vec3(0.05), uTh), a * (1.0 - d) * (1.0 - d)); }`}));u.frustumCulled=!1,u.renderOrder=7,l.frustumCulled=c.frustumCulled=!1,c.renderOrder=-1;let h=new Un;h.add(f,l,c,m,p,u);let x=!0,y=d;return{root:h,dust:u,U:i,hide:[f,l,c,m,p,u],quality(v){y=Math.round(d*v),x=v>0,_.setDrawRange(0,y)},get dustOn(){return x},update({fly:v,f:b,th:w,bg:S,wash:M,px:E}){if(h.visible=v>.01,!h.visible)return;i.uFly.value=v,i.uUp.value=b.y,i.uTh.value=w,i.uBg.value.copy(S),i.uC.value.set(b.x,b.z);let A=u.material.uniforms;A.uWash.value.set(b.x,b.z,M.k*v,0),A.uVel.value.set(...M.v||[0,0]),A.uTime.value=M.t,A.uPx.value=E,u.visible=x&&M.k>.02;let C=M.wind||[-1.6,-.8];m.rotation.set(0,Math.atan2(C[1],-C[0]),0),m.children[0].rotation.z=-.95+Math.min(.8,Math.hypot(...C)*.3)}}}var tr=W;function tM(){let n=document.createElement("canvas");n.width=1024,n.height=512;let t=n.getContext("2d"),e=ih(7),i=256,s=t.createLinearGradient(0,0,0,i);for(let[a,l]of[[0,"#4a6484"],[.45,"#7d97b0"],[.8,"#b9c6cf"],[1,"#dde1e0"]])s.addColorStop(a,l);t.fillStyle=s,t.fillRect(0,0,1024,i);for(let a=0;a<34;a++){let l=e()*1024,c=i*(.12+.76*Math.sqrt(e())),f=(26+e()*90)*(.5+.7*(1-c/i)),m=f*.24;for(let p=0;p<26;p++){let d=l+(e()+e()-1)*f,g=c-e()*e()*m*1.7,_=m*(.35+e()*.6);for(let u of[-1024,0,1024]){let h=t.createRadialGradient(d+u,g,0,d+u,g,_);h.addColorStop(0,`rgba(250,250,247,${.16+.22*e()})`),h.addColorStop(1,"rgba(250,250,247,0)"),t.fillStyle=h,t.fillRect(d+u-_,g-_,2*_,2*_)}}}let r=t.createLinearGradient(0,i,0,512);r.addColorStop(0,"#8e8d84"),r.addColorStop(.3,"#6c6b63"),r.addColorStop(1,"#4b4a45"),t.fillStyle=r,t.fillRect(0,i,1024,256),t.fillStyle="#4c5347";for(let a=0;a<1024;a+=3){let l=4+5*Math.sin(a*.021)**2+e()*4;t.fillRect(a,i-l,3,l+1)}let o=new ps(n);return o.colorSpace=yn,o}var _h=new Ht("#f1f2f0"),eM=new Ht("#0b0d0e");function cg({canvas:n,texSize:t=4096,samples:e=4,low:i=!1}){ei.low=i;let s=new J0({canvas:n,antialias:!1,powerPreference:"high-performance"});s.toneMapping=_r,s.toneMappingExposure=1,s.debug.checkShaderErrors=!1,s.shadowMap.enabled=!0,s.shadowMap.autoUpdate=!1,s.shadowMap.type=gs;let r=new fs;r.background=_h.clone();let o=new En(26,16/9,.3,160),a=new ph(s,new Je(4,4,{type:gn,samples:e,resolveDepthBuffer:!1}));a.addPass(new vh(r,o));let l=new Wo(r,o,4,4);l.output=Wo.OUTPUT.Default,l.blendIntensity=.9,l.updateGtaoMaterial({radius:.32,distanceExponent:1.5,thickness:.8,scale:1.1,samples:16,distanceFallOff:1,screenSpaceRadius:!1}),l.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:5,rings:2,samples:16});class c extends Bn{constructor(it){super(),this.needsSwap=!1,this.fn=it}render(){this.fn()}}let f=[],m=new c(()=>{f.length=0;let F=it=>{it.visible&&(it.visible=!1,f.push(it))};F(v),F(b),F(d.blur),F(d.leaders.o);for(let it of M.hide)F(it);for(let it of d.meshes)(it.userData.cls==="glass"||it.material.userData.u&&it.material.userData.u.uDis.value>.25)&&F(it)}),p=new c(()=>{for(let F of f)F.visible=!0});a.addPass(m),a.addPass(l),a.addPass(p),a.addPass(new xh);let d=null,g=new tr(-.42,.8,.5).normalize(),_=()=>{let F=new fs;F.background=new Ht("#cfd3d4");let it=(pt,z,Q,ot)=>{let ct=new Ee(new jn(pt,z),new ui({color:new Ht(1,1,1).multiplyScalar(ot),side:nn}));ct.position.copy(Q),ct.lookAt(0,0,0),F.add(ct)};it(16,12,new tr(-3,14,5),2.8),it(3,16,new tr(-14,4,7),3.4),it(3,14,new tr(12,5,-8),2.6),it(20,2,new tr(0,3,16),1.6);let dt=new Ee(new ho(50,32),new ui({color:"#a3a5a3"}));dt.rotation.x=-Math.PI/2,dt.position.y=-3,F.add(dt);let Mt=new Lo(s);r.environment=Mt.fromScene(F,.02).texture,r.environmentIntensity=.62;let xt=new Ee(new Ai(60,48,24),new ui({map:tM(),side:ln,toneMapped:!1})),Wt=new fs;Wt.add(xt);let K=new Ee(new ho(3.4,24),new ui({color:new Ht(9,8.6,8),toneMapped:!1}));K.position.copy(g).multiplyScalar(50),K.lookAt(0,0,0),Wt.add(K);let ht=Mt.fromScene(Wt,0,.1,100,{size:i?128:512}).texture;d?d.mats.sky(ht):yl.tex=ht,Mt.dispose()};_(),n.addEventListener("webglcontextrestored",_);let u=new Mo("#fffaf4",3);u.castShadow=!0,u.shadow.mapSize.set(4096,4096),u.shadow.radius=2.4,u.shadow.bias=-4e-4,u.shadow.normalBias=.012,u.shadow.intensity=.62,r.add(u,u.target);let h=new Mo("#eef4ff",.8);h.position.set(9,6,-10),r.add(h);let x=new Ga("#f7fafc","#b9b8b0",.3);r.add(x);let y=new Te({toneMapped:!1,uniforms:{uBg:{value:_h.clone()},uInk:{value:new Ht("#b9beba")},uA:{value:1},uOff:{value:new gt},uC:{value:new gt},uFly:{value:0},uUp:{value:0},uTex:{value:og()},uWash:{value:new Ce},uDisc:{value:new Ce},uTime:{value:0},uTh:{value:0}},vertexShader:"varying vec3 w; void main(){ vec4 p = modelMatrix * vec4(position,1.0); w = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`uniform vec3 uBg, uInk; uniform float uA, uFly, uUp; uniform vec2 uOff, uC; varying vec3 w;
      float bx(vec2 p, vec2 c, vec2 h){ vec2 d = abs(p - c) - h; return max(d.x, d.y); }
      ${ag}
      float ln(float x, float k){ float d = abs(fract(x / k + 0.5) - 0.5) * k; float f = fwidth(x); return 1.0 - smoothstep(0.0, 1.0, (d - 0.006) / max(f * 1.2, 1e-4)); }
      void main(){ vec2 q = w.xz + uOff; float fw = max(fwidth(q.x), fwidth(q.y)); vec3 col = uBg;
        if (uFly < 1.0) { // the studio: a faint measuring grid
          float g = max(max(ln(q.x, 1.0), ln(q.y, 1.0)) * 0.18, max(ln(q.x, 5.0), ln(q.y, 5.0)) * 0.4);
          col = mix(uBg, uInk, g * uA * (1.0 - smoothstep(7.0, 17.0, length(w.xz - uC)))); }
        if (uFly > 0.0) { // the airfield, out to the horizon
          float r = length(w.xz - uC); vec3 g = land(w.xz, fw); g = mix(g, uBg + dot(g, vec3(0.035)), uTh);
          col = mix(col, mix(g, uBg, smoothstep(110.0 + uUp * 3.0, 1050.0 + uUp * 4.0, r)), uFly); }
        gl_FragColor = vec4(col, 1.0); }`}),v=new Ee(new jn(400,400),y);v.rotation.x=-Math.PI/2,r.add(v);let b=new Ee(new jn(60,60),new ka({color:"#2b2f31",opacity:.5,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8})),w={value:new W(1,0,0)};b.material.onBeforeCompile=F=>{F.uniforms.uSoft=w,F.fragmentShader=`uniform vec3 uSoft;
`+F.fragmentShader.replace("void main() {",`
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
      void main() {`).replace("getShadowMask() );","(uSoft.z > 0.0 ? softMask() : getShadowMask()) );").replace("( 1.0 - getShadowMask() )","( 1.0 - (uSoft.z > 0.0 ? softMask() : getShadowMask()) )")},b.rotation.x=-Math.PI/2,b.receiveShadow=!0,r.add(b);let S=new gr(new Ta(new Ke(3,3,3)),new mr({color:"#1b1e1f",depthTest:!1,transparent:!0,toneMapped:!1}));S.visible=!1,S.renderOrder=20,r.add(S);let M=lg({paper:_h,sun:g,tex:y.uniforms.uTex.value});r.add(M.root),d=Zm({texSize:t}),r.add(d.root);let E={w:1600,h:900},A=(F,it,dt)=>{E.w=F,E.h=it,s.setPixelRatio(dt),s.setSize(F,it,!1),a.setPixelRatio(dt),a.setSize(F,it),o.aspect=F/it,o.updateProjectionMatrix()},C=new Ht,P=0,B=1,I=new qa("#eef2f4",0);r.add(I);let D=new tr,k=new an,V=new _n,X=new an().setFromAxisAngle(new tr(0,1,0),Math.PI/2),U=(F,it)=>{d.pose(F);let dt=F.flight||{x:0,y:0,z:0},Mt=it.follow??1,xt=it.az*Math.PI/180,Wt=it.el*Math.PI/180,K=F.fly||0,ht=(K?dt.yaw:0)*Math.PI/180,pt=it.t[0]-4.96,z=it.t[2];if(D.set(pt*Math.cos(ht)+z*Math.sin(ht)+dt.x*Mt,it.t[1]+dt.y*Mt,-pt*Math.sin(ht)+z*Math.cos(ht)+dt.z*Mt),o.fov=it.fov??26,o.near=K?.8:.3,o.far=K?2600:160,o.position.set(D.x-Math.cos(xt)*Math.cos(Wt)*it.d,D.y+Math.sin(Wt)*it.d,D.z+Math.sin(xt)*Math.cos(Wt)*it.d),it.floorClamp!==!1&&o.position.y<.12&&(o.position.y=.12),o.lookAt(D),it.eye){let N=it.eye;o.fov=N.fov,o.near=.1,d.root.updateMatrixWorld(!0),o.position.set(...N.p).applyMatrix4(d.root.matrixWorld),o.quaternion.setFromRotationMatrix(d.root.matrixWorld).multiply(X).multiply(k.setFromEuler(V.set(N.el*Math.PI/180,-N.az*Math.PI/180,0,"YXZ")))}o.setViewOffset(E.w,E.h,-(it.sx??0)*E.w,-(it.sy??0)*E.h,E.w,E.h),o.updateMatrixWorld();let Q=F.thermal||0;if(S.visible=!!F.box,F.box&&(S.position.set(...F.box.at),S.material.opacity=F.box.in?1:.45,S.material.color.set(Q>.5?"#f1f2f0":"#1b1e1f")),lt!==!!it.eye){lt=!!it.eye;for(let N of d.meshes)N.userData.cls==="glass"&&N.layers.set(lt?1:0)}C.copy(_h).lerp(eM,Q),r.background.copy(C),y.uniforms.uBg.value.copy(C),y.uniforms.uInk.value.set("#b9beba").lerp(new Ht("#22282a"),Q),b.material.opacity=(.5+.12*K)*(1-Q)*(1-.6*(F.xray||0));let ot=8.5+5*(F.explode||0),ct=u.shadow.camera;ct.right!==ot&&(Object.assign(ct,{left:-ot,right:ot,top:ot,bottom:-ot,near:1,far:60}),ct.updateProjectionMatrix());let bt=K?60+dt.y*1.4:60;if((Math.abs(ct.far-bt)>4||!K&&ct.far!==60)&&(ct.far=bt,ct.updateProjectionMatrix()),y.uniforms.uFly.value=K,y.uniforms.uUp.value=K?dt.y:0,v.scale.setScalar(K?13:1),y.uniforms.uC.value.set(K?dt.x:0,K?dt.z:0),v.position.set(K?dt.x:0,0,K?dt.z:0),b.position.set(K?dt.x-dt.y*g.x/g.y:0,0,K?dt.z-dt.y*g.z/g.y:0),!K){let N=Math.min(dt.y,6)*.5+1;b.position.set(dt.x+1-N*g.x/g.y,0,dt.z-N*g.z/g.y)}b.scale.setScalar(K?1:ot*1.5/30/Math.min(1,g.y*1.2)),u.shadow.radius=K?1:2.4,w.value.set(1/(2*ot),1/(ct.far-ct.near),O&&K<.5?.34:0);let Lt=F.wash||{k:0,t:0},G=y.uniforms,te=F.m.disc,Vt=dt.y+3.8;G.uTh.value=Q,G.uWash.value.set(dt.x,dt.z,Lt.k*K,0),G.uTime.value=Lt.t,G.uDisc.value.set(dt.x-Vt*g.x/g.y,dt.z-Vt*g.z/g.y,(te?te.a:0)+ht,te?K*(1-Q)*Math.min(1,F.m.nr/30+.6):0),M.update({fly:K,f:dt,th:Q,bg:C,wash:Lt,px:E.h*s.getPixelRatio()/(2*Math.tan(o.fov*Math.PI/360))}),u.target.position.set(dt.x+1,K?dt.y+1:Math.min(dt.y,6)*.5+1,dt.z),u.position.copy(u.target.position).addScaledVector(g,28),u.target.updateMatrixWorld(),l.blendIntensity=.9*(1-Math.min(1,(F.explode||0)*8)),l.enabled=H&&(F.explode||0)<.125&&Q<.5&&(F.xray||0)<.02&&!F.solo,s.shadowMap.needsUpdate=P++%B===0,a.render()},O=!0,H=!0,q=!1,lt=!1,yt=new tr;return{warmLite:()=>sd(s,o,[{materials:[...new Set(d.meshes.map(F=>d.mats.lite(F.userData.full??F.userData.solid)))],target:a.renderTarget1,lights:r}]),renderer:s,scene:r,camera:o,composer:a,craft:d,sun:u,floor:v,shade:b,gtao:l,size:E,resize:A,frame:U,project:F=>(yt.copy(F).project(o),yt.z>1?null:[(yt.x*.5+.5)*E.w,(-yt.y*.5+.5)*E.h]),setQuality:({samples:F,ao:it,shadow:dt,every:Mt,lite:xt,detail:Wt,shadeDetail:K,dust:ht})=>{if(dt!==void 0&&(O=dt>=2048),ht!==void 0&&M.quality(ht),K!==void 0&&d.setShadowDetail(K),Mt!==void 0&&(B=Mt),xt!==void 0&&xt!==q&&(q=xt,d.setLite(xt,!xt),I.intensity=xt?.95:0,s.setOpaqueSort(xt?(pt,z)=>pt.groupOrder-z.groupOrder||pt.renderOrder-z.renderOrder||pt.z-z.z:null)),Wt!==void 0&&d.setDetail(Wt),F!==void 0)for(let pt of[a.renderTarget1,a.renderTarget2])pt.samples!==F&&(pt.samples=F,pt.dispose());it!==void 0&&(H=it),dt!==void 0&&u.shadow.mapSize.x!==dt&&(u.shadow.mapSize.set(dt,dt),u.shadow.map?.dispose(),u.shadow.map=null,P=0)},floorMat:y,ground:M}}var Ki=n=>Math.round(n).toLocaleString("en-US"),Yo={hero:{t:[5.1,2.35,0],az:37,el:3,d:15.5,fov:34,label:"Front 3/4"},side:{t:[6.3,2.3,0],az:90,el:3,d:24,fov:30,label:"Side"},front:{t:[4.5,2.4,0],az:2,el:4,d:17,fov:34,label:"Front"},top:{t:[6,2,0],az:89,el:78,d:30,fov:34,label:"Top"},rear:{t:[6.5,2.3,0],az:146,el:10,d:20,fov:34,label:"Rear"}},hg={...Yo.hero,az:22},bs={head:{name:"Rotor head and radar",scale:20,work:["mast"],cam:{t:[4.96,4.2,0],az:58,el:22,d:7.4,fov:34,push:.06,sink:30},notes:[["radar",[4.84,4.65,.35],"Longbow radar",()=>"fixed mast, 0 rpm"],["hubTop",[4.96,3.7,.1],"Rotor hub",n=>`${Ki(n.rotor)} rpm`],["swashFixed",[5.1,3.16,.36],"Swashplate",n=>`collective ${Ki(n.coll)}%${n.stick||""}`]]},engines:{name:"Engines",row:150,scale:1e3,work:["engine2","input"],cam:{t:[6.1,2.25,1],az:80,el:13,d:7.4,fov:34,push:.1},notes:[["ngbP",[5.05,2.45,1.1],"Nose gearbox",n=>`${Ki(n.engine)} in, ${Ki(n.input)} rpm out`],["engA",[5.75,2.45,1.1],"Compressor",n=>`core ${Ki(n.core)} rpm approx.`],["engC",[6.6,2.4,1.1],"Power turbine",n=>`${Ki(n.perEngine)} hp approx.`],["exhP",[7.3,2.55,1.1],"Exhaust ducts",()=>"cool the outflow"]]},drive:{name:"Drivetrain",row:170,scale:200,work:["input","gears","mast","tailshaft","finshaft","engine2"],cam:{t:[9.75,2,0],az:108,el:24,d:16.8,fov:34,push:.06},notes:[["mgb",[4.96,2.75,.35],"Main transmission",()=>`divides by ${ce.mainTransmission.toFixed(2)}`],["tshaft1",[9.4,1.66,0],"Tail drive shaft",n=>`${Ki(n.tailShaft)} rpm approx.`],["igb",[13,1.3,0],"Intermediate gearbox",()=>"turns the drive up the fin"],["ngbP",[5.05,2.4,1.1],"Nose gearbox",n=>`${Ki(n.input)} rpm out`]]},cockpit:{name:"Cockpit",row:150,scale:20,work:[],cam:{t:[2.6,2.1,.1],az:66,el:24,d:6.9,fov:34,push:.12},notes:[["seat_front",[2,1.95,0],"Gunner, front seat",()=>"armoured"],["seat_rear",[3.3,2.5,0],"Pilot, rear seat",()=>"sits higher"],["screenWall",[2.66,2.3,.1],"Blast screen",()=>"between the crew"]]},nose:{name:"Nose sensors",scale:20,work:[],cam:{t:[.55,1.78,.05],az:25,el:-1,d:5.9,fov:34,push:.1},notes:[["turret",[.1,1.65,.22],"Day and night sights",()=>"turn together"],["pnvs",[.3,2.1,0],"Pilot's night sensor",()=>"follows the helmet"],["gun",[1.5,.74,0],"Gun, outside shape only",()=>"follows the sights"]]},tail:{name:"Tail rotor",scale:20,work:["finshaft","tailshaft"],cam:{t:[13.95,2.6,.45],az:122,el:5,d:6.4,fov:34,push:.14},notes:[["tailMast",[14.03,3,.5],"Tail rotor",n=>`${Ki(n.tail)} rpm`],["tailRing",[14.03,3.11,.44],"Pitch change",n=>`pedals: blades at ${Ki(oh(ah(n))*180/Math.PI)}\xB0`],["tgb",[13.95,2.9,.05],"Tail gearbox",()=>"angled drive"],["finShaft",[13.45,2,0],"Fin shaft",()=>"from the gearbox below"]]},airframe:{name:"Airframe",row:210,scale:20,work:[],cam:{t:[6.8,1.9,0],az:66,el:20,d:17.5,fov:34,push:.03,fit:!0},notes:[["rackP",[2.6,1.5,1],"Electronics bay",()=>"avionics racks"],["fuelF",[4.2,1.6,.4],"Forward fuel cell",()=>"in the belly"],["framesBoom",[10.5,1.2,.25],"Tail boom",()=>"frames and stringers"],["wingTop",[5.2,1.8,1.8],"Stub wing",()=>"ribs inside"]]}},ug=[[2.2,"sys","nose"],[7,"sys","head"],[11.8,"sys","engines"],[16.6,"sys","drive"],[21.6,"sys","tail"],[26.4,"sys","cockpit"],[31,"sys","airframe"],[35.8,"sys","airframe"],[37.6,"xray"],[42.2,"xray"],[43.4,"thermal"],[48.2,"thermal"],[49.6,"explode",1],[55.2,"explode",0],[57.6,"start"],[71,"s",1],[76,"fly"],[79.2,"power"],[89.8,"climb",1],[97.4,"climb",0],[103,"climb",-1],[112.6,"climb",0],[114,"fly"]],dg=119;var fg="apache.flown",nM=["Start","Lift","Hover","Land"],pg=`<div class="guide" id="guide" hidden><ol>${nM.map(n=>`<li>${n}</li>`).join("")}</ol><p id="g-txt" role="status"></p><button id="g-skip">Skip</button></div>`,iM={start:{keys:"Press E or Start engines",touch:"Tap Start engines",stick:"Press Start engines",pad:"Press A to start the engines"},lift:{keys:"Hold W to lift off",touch:"Pull the collective lever up",stick:"Push the throttle forward slowly",pad:"Push the left stick up to lift off"},hover:{keys:"Let go: it holds the hover. Try the arrow keys",touch:"Let go: it holds the hover. Try the cyclic stick",stick:"Hold the throttle still. Try small stick movements",pad:"Let go: it holds the hover. Try the right stick"},land:{keys:"Hold S to come down",touch:"Pull the collective lever down",stick:"Pull the throttle back slowly",pad:"Pull the left stick down to come down"}},sM=(n,t,e,i)=>n.ground?e>=3?4:t.power&&n.om>nt.om0*.97?1:0:n.agl<2&&e<2?1:i>6?3:Math.max(2,Math.min(e,3));function mg({$:n,touring:t}){let e=!1;try{e=!!localStorage.getItem(fg)}catch{}let i=!1,s=-1,r=0,o=0,a=()=>{i=!1,e=!0,n("#guide").hidden=!0,delete document.body.dataset.step;try{localStorage.setItem(fg,"1")}catch{}};return n("#g-skip").addEventListener("click",c=>{a(),c.detail&&c.target.blur()}),{get on(){return i},get at(){return s},again(){e=!1,i=!1},step(c,f,m,{hide:p,kind:d}){let g=n("#guide");if(t()||e){i&&(i=!1,g.hidden=!0,delete document.body.dataset.step);return}if(i||(i=!0,s=-1,r=0,o=0),s>=4){if(o+=m,o>7){a();return}}else{let u=!c.ground&&Math.hypot(c.vn,c.ve)<3*Qs*2&&Math.abs(c.vh)<.5;r=s===2?r+(u?m:0):0;let h=sM(c,f,s,r);h!==s&&(s=h,document.body.dataset.step=["power","lever","cyc","lever",""][h],[...g.querySelectorAll("li")].forEach((x,y)=>{x.className=y<h?"ok":y===h?"now":""}),n("#g-skip").textContent=h===4?"Close":"Skip")}let _=s>=4?f.power?`That was a whole flight. ${d==="keys"?"E stops":"Stop engines stops"} the rotor`:"That was a whole flight":s===0&&f.power?`The rotor comes up to speed: ${Math.round(c.om/nt.om0*100)}%`:s===1&&c.ground&&c.coll>4&&d!=="stick"?`Keep going until it lifts off, near 60%: now ${Math.round(c.coll)}%`:iM[["start","lift","hover","land"][s]][d];g.hidden=!!p,p&&(delete document.body.dataset.step,s<4&&(s=-1)),n("#g-txt").textContent!==_&&(n("#g-txt").textContent=_)},leave(){i=!1,n("#guide").hidden=!0,delete document.body.dataset.step}}}var Bd=(n,t=-1,e=1)=>Math.min(e,Math.max(t,n)),Pn={lat:{name:"Cyclic left, right",kind:"mid",dz:.03,curve:.4},lon:{name:"Cyclic forward, back",kind:"mid",dz:.03,curve:.4,neg:!0},coll:{name:"Collective",kind:"end",dz:.02,curve:.3},ped:{name:"Pedals",kind:"mid",dz:.05,curve:.2,calm:!0},brkL:{name:"Left wheel brake",kind:"end",dz:.06,curve:0},brkR:{name:"Right wheel brake",kind:"end",dz:.06,curve:0}},Il={power:"Engines on or off",assist:"Assist, Damped or Raw",trim:"Trim the stick",reset:"Back to the pad",cam:"Chase or study camera",look:"Look around (hat)"},gg={dz:.01,a:{lat:0,lon:1},b:{assist:3,reset:4,cam:2,trim:6},hat:9,trigger:[0,5]},kd={a:{ped:2,brkR:0,brkL:1},b:{}},rM={"044f:0402":gg,"044f:0403":{...gg,b:{}},"044f:0404":{a:{coll:2},b:{power:14}},"044f:b679":kd,"044f:b68f":kd,"044f:b10a":{a:{lat:0,lon:1},alt:{ped:5,coll:6},b:{power:4,assist:2,cam:3,reset:5},hat:9,trigger:[0]},"044f:b687":{a:{coll:2},alt:{ped:5},b:{}}},oM=n=>/rudder|pedal/i.test(n.id)?kd:/throttle|quadrant/i.test(n.id)?{a:{coll:2},b:{}}:{a:{lat:0,lon:1},alt:{ped:5,coll:6},b:{},hat:9,trigger:[0]},aM=n=>{let t=/vendor:\s*([0-9a-f]{4}).*?product:\s*([0-9a-f]{4})/i.exec(n)||/^([0-9a-f]{1,4})-([0-9a-f]{1,4})-/i.exec(n);return t?`${t[1].padStart(4,"0")}:${t[2].padStart(4,"0")}`.toLowerCase():n},lM=n=>n.replace(/\s*\((standard gamepad )?(vendor|xinput).*/i,"").replace(/^[0-9a-f]{1,4}-[0-9a-f]{1,4}-/i,"")||"Controller",cM=[[0,1],[1,1],[1,0],[1,-1],[0,-1],[-1,-1],[-1,0],[-1,1]],xg=n=>{let t=(n+1)*3.5;return n&&Math.abs(n)<1.02&&Math.abs(t-Math.round(t))<.06?cM[Math.round(t)]:null},zd="apache-controls",bh=()=>({v:1,bind:{},btn:{},tune:{},cal:{}}),hM=()=>{try{let n=JSON.parse(localStorage.getItem(zd));return n&&n.v===1?{...bh(),...n}:bh()}catch{return bh()}};function vg(){let n=hM(),t=new Map,e={},i={},s=null,r=null,o={},a=()=>{try{localStorage.setItem(zd,JSON.stringify(n))}catch{}},l=g=>({inv:!1,dz:(g==="lat"||g==="lon"?t.get(f.source(g)?.d)?.map.dz:0)||Pn[g].dz,curve:Pn[g].curve,...n.tune[g]}),c=()=>({lat:0,lon:0,ped:0,coll:null,brk:null,look:null,btn:{},moved:!1}),f={out:c(),devs:t,news:null,rev:0,get waiting(){return s},get calibrating(){return r},get any(){return t.size>0},tune:l,uses:g=>[n.bind,n.btn].some(_=>Object.values(_).some(u=>u&&u.d===g)),source(g){let _=n.bind[g];if(_!==void 0)return _&&t.has(_.d)?_:null;for(let u of["a","alt"])for(let[h,x]of t)if(!x.std&&x.map[u]?.[g]!==void 0&&x.map[u][g]<x.raw.length&&!m(h,x.map[u][g]))return{d:h,a:x.map[u][g]};return null},button(g){let _=n.btn[g];if(_!==void 0)return _&&t.has(_.d)?_:null;for(let[u,h]of t){if(h.std)continue;let x=g==="look"?h.map.hat:h.map.b[g];if(x!==void 0&&x<(g==="look"?h.raw:h.down).length&&!Object.values(n.btn).some(y=>y&&y.d===u&&y.i===x&&g==="look"==!!y.hat))return{d:u,i:x,hat:g==="look"}}return null},val:g=>e[g],set(g,_){n.tune[g]={...n.tune[g],..._},a(),f.rev++},defaults(){n=bh(),s=r=null;for(let g in e)delete e[g];try{localStorage.removeItem(zd)}catch{}f.rev++},listen(g,_){r=null,s={k:g,done:_,t:0,base:new Map}},stop(){s=r=null,f.rev++},calibrate(g){let _=f.source(g);return s=null,r=_?{k:g,..._,lo:9,hi:-9}:null,!!_},calibrated(){let g=r;if(r=null,!g||g.hi-g.lo<.5)return!1;let _=e[g.k]?.raw??0;return Pn[g.k].kind==="mid"&&(_-g.lo<.15*(g.hi-g.lo)||g.hi-_<.15*(g.hi-g.lo))?!1:(n.cal[`${g.d}/${g.a}`]=[g.lo,_,g.hi],delete e[g.k],a(),f.rev++,!0)},poll(g){let _=[];try{_=[...navigator.getGamepads?.()||[]]}catch{}let u=new Set;for(let x of _){if(!x||x.connected===!1||!x.axes?.length)continue;let y=x.id||"Gamepad",v=aM(y),b=v;for(let E=2;u.has(b);E++)b=`${v}#${E}`;u.add(b);let w=t.get(b);w||(w={d:b,name:lM(y),std:x.mapping==="standard",map:rM[v]||oM({id:y}),raw:[],live:[],down:[],awake:!1,age:0},t.set(b,w),f.news={t:`${w.name} connected`,age:0},f.rev++),w.pad=x,w.age+=g,w.raw=[...x.axes];let S=!w.awake&&w.raw.some(E=>E!==0);S&&(w.awake=!0,f.rev++),w.raw.forEach((E,A)=>{E!==0&&(w.live[A]=!0)});let M=[...x.buttons].map(E=>!!E.pressed);w.hit=S||w.age<.3?[]:M.map((E,A)=>E&&!w.down[A]),w.down=M}for(let[x,y]of t)u.has(x)||(t.delete(x),f.news={t:`${y.name} disconnected`,age:0,lever:y.map.a.coll!==void 0&&!y.std},f.rev++);f.news&&(f.news.age+=g)>5&&(f.news=null);let h=c();return t.size&&p(h,g),f.out=h,h}},m=(g,_)=>Object.values(n.bind).some(u=>u&&u.d===g&&u.a===_);function p(g,_){for(let h in Pn){let x=f.source(h);if(!x){delete e[h];continue}let y=t.get(x.d),v=e[h];if((!v||v.id!==`${x.d}/${x.a}`)&&(v=e[h]={id:`${x.d}/${x.a}`,t:0,q:[],v:null,armed:!1,out:0}),!y.live[x.a]){v.out=0,v.ok=!1;continue}let b=y.raw[x.a];if(v.t+=_,Pn[h].calm){for(v.q.push([v.t,b]);v.q.length>1&&v.q[0][0]<v.t-.12;)v.q.shift();let P=v.q.map(B=>B[1]).sort((B,I)=>B-I)[v.q.length>>1];v.lag=v.lag===void 0?P:v.lag+(P-v.lag)*(1-Math.exp(-_/.06)),b=v.lag}v.raw=b;let[w,S,M]=n.cal[v.id]||[-1,0,1],E=l(h),A=E.curve,C=P=>(1-A)*P+A*P*P*P;if(Pn[h].kind==="mid"){let P=Bd(b>=S?(b-S)/(M-S):(b-S)/(S-w));Pn[h].neg&&(P=-P),E.inv&&(P=-P),v.from??=P,(Math.abs(P)<.15||Math.abs(P-v.from)>.25)&&(v.armed=!0),v.out=v.armed?C(Math.abs(P)<=E.dz?0:(P-Math.sign(P)*E.dz)/(1-E.dz)):0}else{let P=Bd((M-b)/(M-w),0,1);E.inv&&(P=1-P),P=Bd((P-E.dz)/(1-2*E.dz),0,1),v.armed=!0,v.out=h==="coll"?.5+.5*C(2*P-1):C(P)}v.ok=!0}if(s||r)for(let h in i)delete i[h];else{for(let h of["lat","lon","ped"])e[h]?.ok&&(g[h]=e[h].out);if(e.coll?.ok&&(g.coll=e.coll.out*100),e.brkL?.ok||e.brkR?.ok){let h=e.brkL?.ok?e.brkL.out:null,x=e.brkR?.ok?e.brkR.out:null;g.brk=[h??x,x??h]}g.centre=!!e.ped?.ok&&!e.ped.armed;for(let h in Il){let x=f.button(h),y=x&&t.get(x.d);if(h==="look"){g.look=y&&y.awake?xg(y.raw[x.i]):null;continue}!y||!y.down[x.i]?delete i[h]:y.hit[x.i]?i[h]=1e-6:i[h]&&(i[h]+=_),i[h]&&(g.btn[h]=i[h])}}for(let h in e)e[h].ok&&Math.abs(e[h].out-(o[h]??(o[h]=e[h].out)))>(Pn[h].calm?.06:.012)&&(o[h]=e[h].out,g.moved=!0);if((g.look||Object.keys(g.btn).length)&&(g.moved=!0),r&&t.has(r.d)){let h=e[r.k]?.raw??t.get(r.d).raw[r.a];r.lo=Math.min(r.lo,h),r.hi=Math.max(r.hi,h)}s&&d(_)}function d(g){let _=s;if(_.t+=g,_.t>15){s=null,f.rev++,_.done("Nothing moved. Nothing was changed.");return}let u=(h,x)=>{for(let y in n[h])n[h][y]&&n[h][y].d===x.d&&n[h][y].a===x.a&&n[h][y].i===x.i&&!!n[h][y].hat==!!x.hat&&delete n[h][y];n[h][_.k]=x,s=null,delete e[_.k],a(),f.rev++,_.done("")};for(let[h,x]of t){let y=_.base.get(h)||_.base.set(h,[]).get(h);if(x.raw.forEach((b,w)=>{y[w]===void 0&&x.live[w]&&(y[w]=b)}),Pn[_.k]){let b=x.raw.findIndex((w,S)=>Math.abs(w)<1.02&&Math.abs(y[S])<1.02&&Math.abs(w-y[S])>.5);if(b>=0){u("bind",{d:h,a:b});return}continue}if(_.k==="look"){let b=x.raw.findIndex((w,S)=>xg(w)&&Math.abs(y[S])>1.02);if(b>=0){u("btn",{d:h,i:b,hat:!0});return}continue}let v=x.hit.findIndex(Boolean);if(!(v<0)){if(!x.std&&(x.map.trigger||[]).includes(v)){_.t=0,_.done("The trigger stays free. Press another button.");return}u("btn",{d:h,i:v});return}}}return f}var vn=(n,t=-1,e=1)=>Math.min(e,Math.max(t,n)),oi=n=>Math.round(n).toLocaleString("en-US"),yg={cyc:1,ped:1},uM={assist:[1,1],damp:[.8,.45],raw:[.65,.35]},dM={assist:[1,1],damp:[.9,.6],raw:[.8,.5]},_g=10,Mh={t:[7.2,2.6,0],az:160,el:13,d:29,fov:36,label:"Chase"},Hd={...Mh,eye:[3.3,2.62,0],label:"Pilot"},bg=`<div class="fdata"><dl>
  <div><dt>Rotor</dt><dd id="f-nr"></dd></div><div><dt>Torque</dt><dd id="f-tq"></dd><i class="meter"><i id="f-mtq"></i></i></div><div class="pw"><dt>Power</dt><dd id="f-pw"></dd></div>
  <div class="cv"><dt>Collective</dt><dd id="f-coll"></dd></div><div class="ihud"><dt>Height</dt><dd id="f-alt"></dd></div><div><dt>Climb</dt><dd id="f-vs"></dd></div>
  <div class="ihud"><dt>Airspeed</dt><dd id="f-air"></dd></div><div class="ihud"><dt>Heading</dt><dd id="f-hdg"></dd></div><div class="way"><dt>Pad</dt><dd><svg viewBox="-10 -10 20 20" aria-hidden="true"><path id="f-way" d="M0-8L6 7L0 3L-6 7Z"/></svg><span id="f-pad"></span></dd></div>
  <div class="drift"><dt>Drift</dt><dd id="f-drift"></dd><svg viewBox="-50 -50 100 100" aria-hidden="true"><circle r="46"/><circle r="23"/><path d="M0-46V46M-46 0H46"/><path class="nose" d="M0-13L7 10H-7Z"/><line id="f-dv" x1="0" y1="0" x2="0" y2="0"/><circle id="f-dp" r="4"/></svg></div>
  <div class="wow"><dt>On wheels</dt><dd id="f-wow"></dd><svg viewBox="0 0 150 60" aria-hidden="true">${["L","T","R"].map((n,t)=>`<rect x="${19+t*50}" y="1" width="12" height="36" rx="2"/><rect class="in" id="f-s${n}" x="${21.5+t*50}" y="3.5" width="7" height="0"/><text id="f-w${n}" x="${25+t*50}" y="54"></text>`).join("")}</svg></div></dl></div>`,Mg=`<div class="chal infly" role="group" aria-label="Challenges">${Object.entries($o).map(([n,t])=>`<button data-ch="${n}" aria-pressed="false">${t.name}<small></small></button>`).join("")}</div>
  <div class="frun" id="f-run" hidden><div><b id="r-big"></b><span id="r-txt" role="status"></span></div><svg viewBox="-50 -50 114 100" aria-hidden="true"><path d="M0-9L5 7H-5Z"/><rect id="r-box" x="-20" y="-20" width="40" height="40"/><circle id="r-dot" r="4.5"/><g id="r-up"><path class="ax" d="M58-40V40"/><rect x="53" y="-20" width="10" height="40"/><circle id="r-h" cx="58" r="4"/></g></svg><button id="r-x">Stop</button></div>`,Sg=`<div class="fctl">
  <div class="fbtn"><button id="f-power" aria-pressed="false">Start engines</button><button id="f-assist" aria-pressed="true">Assist</button><button id="f-damp" aria-pressed="false">Damped</button><button id="f-raw" aria-pressed="false">Raw</button><button id="f-trim" aria-pressed="false">Trim</button><button id="f-thermal" aria-pressed="false">Thermal</button><button id="f-sound" aria-pressed="false">Sound</button><button id="f-reset">Back to the pad</button></div>
  <div class="lever" id="lever" role="group" aria-label="Collective lever"><u hidden></u><i></i><b></b><span>Collective</span></div>
  <div class="sticks"><div class="pad" id="cyc" role="group" aria-label="Cyclic stick"><u></u><b></b><span>Cyclic</span></div>
  <div class="ped" id="pedals" role="group" aria-label="Pedals"><u></u><b></b><span>Pedals</span></div></div></div>
  <div class="fmsg infly">${pg}<div class="fwarn" id="f-warn" role="alert" hidden><b></b><button id="f-again">Back to the pad</button></div><div class="fnote" id="f-note" role="status" hidden></div></div>`,fM=["w","s","a","d","arrowup","arrowdown","arrowleft","arrowright"],Ir=(n,t,e="")=>`<dt${e&&` class="${e}"`}>${n}</dt><dd${e&&` class="${e}"`}>${t}</dd>`,wg=`<div id="fkeys"><h2>Fly</h2><dl>${[["W, S","collective: hold for up, down"],["Shift","with W or S: slower, for fine changes"],["Arrows","cyclic: forward, back, left, right"],["A, D","pedals: turn left, right"],["E","engines on or off"],["Q","Assist, Damped or Raw"],["T","trim: this stick position becomes the middle"],["R","back to the pad"],["C","chase or study camera"],["V","pilot camera: drag or hat to look around"],["M","sound on or off"],["1, 2","challenges: hover box, precision landing"],["H","hide the panels"]].map(([n,t])=>Ir(n,t,"desk")).join("")}
  ${Ir("Lever, stick, pedals","drag and hold","touch")}${Ir("Joystick","stick, throttle and pedals work at once")}${Ir("Gamepad","left stick: collective, pedals. Right stick: cyclic. A: engines")}${Ir("Assist","holds the hover when you let go")}${Ir("Damped","your hands fly, it only takes the swing out")}${Ir("Raw","no help at all")}</dl></div>
  <button id="su-open">Set up joystick, throttle, pedals</button><button id="g-again">Show the first flight again</button>`;function Eg({$:n,onInput:t,camera:e,look:i,sound:s,touring:r}){let o=Pr(),a=!1,l=Pl(),c={},f={},m={lon:0,lat:0,ped:0,climb:0},p={climb:0},d=0,g={hw:0,key:0},_=vg(),u=mg({$:n,touring:r}),h={lon:0,lat:0,on:!1,wait:!1},x=()=>Object.assign(h,{lon:0,lat:0,on:!1,wait:!1}),y=()=>{o.ground||(h.wait||Math.hypot(h.hand?.[0]||0,h.hand?.[1]||0)<.04?(h.on&&H("Trim is off"),x()):(Object.assign(h,{lon:l.lon,lat:l.lat,on:!0,wait:!0}),H("Trimmed. Let the stick go back to its middle")),Mt())},v=["assist","damp","raw"],b=()=>l.assist?"assist":l.damp?"damp":"raw",w=z=>{z!==b()&&(l.assist=z==="assist",l.damp=z==="damp",l.coll=o.coll,Mt())},S={on:!1,at:0,d:0,seen:!1},M=()=>{S.on=!1,S.seen=!1},E=.8,A={},C={power:"stop the engines",reset:"go back to the pad"},P={k:"",until:0},B=z=>!o.ground&&!o.stop&&(z==="reset"||z==="power"&&l.power)?E:0,I=z=>({power:xt.power,assist:()=>w(v[(v.indexOf(b())+1)%3]),trim:y,reset:xt.reset,cam:e})[z](),D=(z,Q)=>{let ot=A[z];if(!Q){ot&&!ot.done&&H(`Hold to ${C[z]}`),delete A[z];return}if(ot)return;let ct=B(z);A[z]={t:0,done:!ct},ct||I(z)},k=z=>{for(let Q in C){let ot=A[Q];ot&&!ot.done&&(ot.t+=z)>E&&(ot.done=!0,I(Q)),n(Q==="power"?"#f-power":"#f-reset").style.setProperty("--hold",ot&&!ot.done?Math.min(1,ot.t/E):0)}},V={},X={},U=()=>Object.assign(X,{on:!0,up:!1,hit:!1,t:0});U();let O=null,H=(z,Q=3)=>{O={t:z,until:o.t+Q}},q=null,lt="",yt="apache.best",St={};try{St=JSON.parse(localStorage.getItem(yt))||{}}catch{}let wt={assist:"",damp:"Damped",raw:"Raw"},j=z=>`${z}${wt[b()]}`,F=()=>{for(let z of document.querySelectorAll("[data-ch]")){let Q=St[j(z.dataset.ch)];z.lastElementChild.textContent=Q===void 0?"":`best ${Q}`,z.setAttribute("aria-pressed",String(!!q&&q.kind===z.dataset.ch))}n("#f-run").hidden=!q,document.body.classList.toggle("run",!!q)},it=z=>{if(!q||q.done||(v.indexOf(b())<v.indexOf(lt)&&(lt=b()),q=rg(q,o,z),!q.done))return;let Q=`${q.kind}${wt[lt]}`;if(!o.stop&&!(St[Q]>=q.score)){q.text+=St[Q]===void 0?"":", a new best",St[Q]=q.score;try{localStorage.setItem(yt,JSON.stringify(St))}catch{}}F()},dt=(z,Q)=>{let ot=n(z);ot.textContent!==Q&&(ot.textContent=Q)},Mt=()=>{F(),n("#f-power").textContent=l.power?"Stop engines":"Start engines";for(let[z,Q]of[["#f-power",l.power],["#f-assist",l.assist],["#f-damp",!l.assist&&l.damp],["#f-raw",!l.assist&&!l.damp],["#f-trim",h.on]])n(z).setAttribute("aria-pressed",String(!!Q))},xt={get on(){return a},get s(){return o},get c(){return l},tour:p,io:_,lv:S,park:X,guide:u,trim:h,enter(){o=Pr(),Object.assign(l,Pl()),p.climb=0;for(let z in m)m[z]=0;for(let z in c)delete c[z];for(let z in f)delete f[z];M(),U(),x(),a=!0,q=null,Mt()},leave(){a=!1,q=null,F(),u.leave();for(let z of["#f-note","#f-warn"])n(z).hidden=!0},reset(){let z=l.power,Q={assist:l.assist,damp:l.damp};x(),o=z?Pr({om:nt.om0,start:1,qe:9e3,ng:nt.ngIdle+.08}):Pr(),q=null,Object.assign(l,Pl({power:z,...Q})),M(),U(),Mt()},put(z,Q={}){q=null,x(),o=Qm(z),Object.assign(l,Pl({power:1,assist:l.assist,damp:l.damp,coll:o.coll}),Q),M(),U(),Mt()},get run(){return q},get best(){return St},challenge(z){xt.put($o[z].from),q=sg(z),lt=b(),n("[data-tab=stick]").click(),Mt()},box:()=>q&&q.kind==="hover"&&!q.done?{at:[0,nt.cgH+nt.strut+$o.hover.up,0],in:q.in}:null,power(){l.power=l.power?0:1,Mt()},assist(z){w(z?"assist":"raw")},mode:w,step(z){let Q=(Vt,N)=>(c[Vt]?1:0)-(c[N]?1:0),ot={climb:Q("w","s"),lon:Q("arrowup","arrowdown"),lat:Q("arrowright","arrowleft"),ped:Q("d","a")};for(let Vt in m)m[Vt]+=vn(ot[Vt]-m[Vt],-z*(ot[Vt]?2.2:4),z*(ot[Vt]?2.2:4));let ct=Wt(),bt=K(z,m.climb||ct.climb||p.climb||f.coll!==void 0),Lt=l.assist?"assist":l.damp?"damp":"raw",G=l.assist?1:yg.cyc;["lon","lat"].forEach((Vt,N)=>{l[Vt]=vn(((f[Vt]??0)+ct[Vt])*dM[Lt][N]+m[Vt]*uM[Lt][N]+bt[Vt]*G)}),l.ped=vn((f.ped??0)+m.ped*(l.assist?1:.6)+ct.ped+bt.ped*(l.assist?1:yg.ped)),h.hand=[l.lon,l.lat],h.on&&(o.ground?(x(),Mt()):(h.wait&&Math.hypot(...h.hand)<.12&&(h.wait=!1),l.lon=vn(h.lon+(h.wait?0:l.lon)),l.lat=vn(h.lat+(h.wait?0:l.lat))));let te=m.climb*(c.shift?.3:1)+ct.climb+p.climb;return l.lever=S.on?bt.coll:null,S.on?(l.climb=0,l.coll=bt.coll):l.assist?l.climb=vn(te+(f.coll===void 0?0:(f.coll-o.coll)/12)):l.coll=vn(f.coll??l.coll+te*26*z,0,100),k(z),o=tg(o,l,z),it(z),u.step(o,l,z,{hide:!!q||!!o.stop,kind:g.hw>g.key?_.out.coll!==null?"stick":"pad":matchMedia("(pointer: coarse)").matches&&!document.body.classList.contains("hands")?"touch":"keys"}),o},wash:()=>ng(o,l.wind),place:()=>ig(o),read:()=>eg(o),draw(z){dt("#f-nr",`${oi(z.nr)}%`),dt("#f-tq",`${oi(z.torque)}% approx.`),dt("#f-pw",`${oi(z.power/10)==="0"?0:oi(Math.round(z.power/10)*10)} hp approx.`),dt("#f-coll",`${oi(z.coll)}%`),dt("#f-alt",`${oi(z.agl/.3048)} ft`),dt("#f-vs",`${oi(Math.round(z.climb*196.85/10)*10).replace("-0","0")} ft/min`),dt("#f-air",`${oi(z.air/Qs)} kt`),dt("#f-hdg",`${String(oi(z.heading)%360).padStart(3,"0")}\xB0`),n("#f-mtq").style.width=`${vn(z.torque/100,0,1)*100}%`,n("#f-tq").classList.toggle("over",z.torque>100.5),n("#f-nr").classList.toggle("over",!!z.lowNr);let Q=Math.hypot(...z.drift),ot=Q<.02?0:46*Math.min(1,Math.sqrt(Q/15)),ct=Q?z.drift[1]/Q*ot:0,bt=Q?-z.drift[0]/Q*ot:0;n("#f-dv").setAttribute("x2",ct),n("#f-dv").setAttribute("y2",bt),n("#f-dp").setAttribute("cx",ct),n("#f-dp").setAttribute("cy",bt),dt("#f-drift",`${(Q/Qs).toFixed(Q/Qs<9.95?1:0)} kt`);let Lt=Math.hypot(o.n,o.e);dt("#f-pad",Lt<10?"here":Lt<995?`${oi(Lt/10)*10} m`:`${(Lt/1e3).toFixed(1)} km`);let G=n("#f-way");G.parentNode.style.display=Lt<10?"none":"",G.setAttribute("transform",`rotate(${((Math.atan2(-o.e,-o.n)-o.psi)*180/Math.PI).toFixed(0)})`),n(".fdata").classList.toggle("down",z.agl<.6),dt("#f-wow",`${oi(z.wow)}%`);for(let[J,st]of[["L",1],["T",2],["R",0]]){let vt=z.gear.x[st]/Ye[st].travel,_t=n(`#f-s${J}`);_t.setAttribute("height",(31*vn(vt)).toFixed(1)),_t.classList.toggle("over",vt>.9),dt(`#f-w${J}`,`${oi(z.gear.f[st]*100)}%`)}n("#lever").style.setProperty("--v",o.coll/100);let Vt=n("#cyc");Vt.style.setProperty("--x",l.lat),Vt.style.setProperty("--y",-l.lon),Vt.style.setProperty("--ax",vn(o.lat)),Vt.style.setProperty("--ay",-vn(o.lon));let N=n("#pedals");if(N.style.setProperty("--x",l.ped),N.style.setProperty("--ax",vn(o.pdl)),q){let J=q.kind==="hover",st=$o[q.kind],[vt,_t,at]=q.off,ut=Math.cos(o.psi),At=Math.sin(o.psi),zt=Math.hypot(vt,_t);dt("#r-big",q.done?`${q.score}`:J?`${q.held.toFixed(1)} s`:`${zt.toFixed(zt<9.95?1:0)} m`),dt("#r-txt",q.done?q.text:J?q.in?"Inside: hold it for 30 s":"Get the dot into the box":"Land on the spot, nose to the north"),dt("#r-x",q.done?"Again":"Stop");let Tt=zt>0?(J?Math.min(46,zt/st.half*20):46*Math.min(1,Math.sqrt(zt/100)))/zt:0,Et=(vt*At-_t*ut)*Tt,Ft=(vt*ut+_t*At)*Tt;n("#r-box").setAttribute("transform",`translate(${J?0:999})`),n("#r-dot").setAttribute("cx",J?-Et:Et),n("#r-dot").setAttribute("cy",J?-Ft:Ft),n("#r-up").style.display=J?"":"none",n("#r-h").setAttribute("cy",J?vn(-at/st.half,-2,2)*20:0),n("#f-run").classList.toggle("in",q.in),n("#f-run").classList.toggle("hov",J)}let R=z.stop||z.warn,Z=n("#f-warn");Z.hidden=!R,ht(),R&&(dt("#f-warn b",R),n("#f-again").hidden=!(z.stop||z.warn==="Hard landing"))},key(z,Q){let ot=/^Key[A-Z]$/.test(z.code)?z.code[3].toLowerCase():/^Digit\d$/.test(z.code)?z.code[5]:z.key.toLowerCase();if(ot==="shift")return c.shift=Q,!1;let ct=fM.includes(ot),bt={e:"power",r:"reset"}[ot];if(!Q)return ct&&(c[ot]=!1),bt&&D(bt,!1),ct;if(ot==="meta"&&xt.release(),z.ctrlKey||z.metaKey||z.altKey)return!1;if((ct||bt)&&(g.key=o.t+.002),ct)return c[ot]=!0,z.preventDefault(),!0;if(z.repeat)return!!bt;if(bt)D(bt,!0);else if(ot==="q")I("assist");else if(ot==="t")y();else if(ot==="c")e();else if(ot==="v")e("pilot");else if(ot==="m")s();else if(ot==="1"||ot==="2")xt.challenge(ot==="1"?"hover":"land");else return!1;return!0},release(){for(let z in c)delete c[z];for(let z in f)delete f[z];for(let z in A)delete A[z]}};function Wt(){let z={lon:0,lat:0,ped:0,climb:0},Q=[..._.devs.values()].find(bt=>bt.std&&!_.uses(bt.d));if(!Q||_.waiting||_.calibrating)return z;let ot=bt=>{let Lt=Q.raw[bt]||0;return Math.abs(Lt)<.12?0:(Lt-Math.sign(Lt)*.12)/.88};Object.assign(z,{ped:ot(0),climb:-ot(1),lat:ot(2),lon:-ot(3)});let ct=Q.down[0]?1:0;return ct!==d&&D("power",!!ct),d=ct,(ct||z.ped||z.climb||z.lat||z.lon)&&(t(),g.hw=o.t+.001),z}function K(z,Q){let ot=_.out;if(ot.moved&&(t(),g.hw=o.t+.001),ot.coll===null)M();else{let ct=ot.coll-o.coll;S.seen||Object.assign(S,{seen:!0,at:ot.coll,d:ct});let bt=o.ground&&o.om<nt.om0*.9;Q||bt&&ot.coll>3?(S.on=!1,S.at=ot.coll):!S.on&&Math.abs(ot.coll-S.at)>1&&(Math.abs(ct)<3||Math.abs(S.d)<3||ct*S.d<0)&&(S.on=!0),bt&&ot.coll<=3&&(S.on=!0),S.d=ct}for(let ct of["power","assist","trim","reset","cam"]){let bt=!!ot.btn[ct];bt!==!!V[ct]&&(V[ct]=bt,D(ct,bt))}if(ot.look&&i(ot.look[0]*z,ot.look[1]*z),!ot.brk)U();else if(X.on){let ct=Math.max(...ot.brk);ct>.5&&X.up?X.hit=!0:ct<.1&&(X.up=!0,X.hit&&(X.on=!1))}else X.t=o.ground&&Math.hypot(o.vn,o.ve)<.3&&Math.min(...ot.brk)>.5?X.t+z:0,X.t>1.5&&U();return l.brk=X.on?null:ot.brk,ot}function ht(){let z=_.out,Q=z.coll!==null&&!S.on,ot=n("#lever u");ot.hidden=!Q,Q&&ot.style.setProperty("--h",z.coll/100),O&&o.t>O.until&&(O=null);let ct=Q&&Math.abs(z.coll-o.coll)>3;(!ct||Math.abs(z.coll-(S.told??-99))>2)&&(S.told=ct?z.coll:null,S.since=o.t);let bt=o.ground&&!u.on?l.power?o.om>nt.om0*.97&&o.coll<3&&z.coll===null?"Raise the collective to lift off":"":"Start the engines to fly":"",Lt=_.news?_.news.t+(_.news.lever&&!o.ground?". The collective stays where it is":""):O?O.t:!l.power&&!o.ground?l.assist&&!S.on?"Engines off. Assist glides and lands: you steer":"Engines off. Collective down, then flare near the ground":ct&&g.hw&&o.t-S.since<10?o.ground?"Pull the throttle back to take the collective":`Move the throttle to ${oi(o.coll)}% to take the collective`:z.centre?"Centre the pedals to use them":bt,G=n("#f-note");G.hidden=!Lt||!!o.stop,Lt&&dt("#f-note",Lt)}let pt=(z,Q,ot)=>{let ct=n(z),bt=null,Lt=G=>{let te=ct.getBoundingClientRect();Q(vn((G.clientX-te.left)/te.width*2-1),vn((G.clientY-te.top)/te.height*2-1),G)};ct.addEventListener("pointerdown",G=>{bt=G.pointerId;try{ct.setPointerCapture(bt)}catch{}ct.classList.add("held"),Lt(G),t()}),ct.addEventListener("pointermove",G=>{G.pointerId===bt&&(Lt(G),t())});for(let G of["pointerup","pointercancel","lostpointercapture"])ct.addEventListener(G,te=>{te.pointerId===bt&&(bt=null,ct.classList.remove("held"),ot())})};pt("#lever",(z,Q)=>{f.coll=vn((1-(Q*1.12+1)/2)*100,0,100)},()=>{delete f.coll}),pt("#cyc",(z,Q)=>{let ot=ct=>Math.abs(ct)<.08?0:vn(ct*1.15);f.lat=ot(z),f.lon=-ot(Q)},()=>{delete f.lat,delete f.lon}),pt("#pedals",z=>{f.ped=Math.abs(z)<.08?0:vn(z*1.12)},()=>{delete f.ped}),n(".fctl").addEventListener("click",z=>{z.detail&&z.target.closest("button")?.blur()});for(let[z,Q]of[["#f-power","power"],["#f-reset","reset"]]){let ot=n(z),ct=!1;ot.addEventListener("pointerdown",bt=>{if(ct=B(Q)>0,ct){try{ot.setPointerCapture(bt.pointerId)}catch{}D(Q,!0)}});for(let bt of["pointerup","pointercancel","lostpointercapture"])ot.addEventListener(bt,()=>{ct&&D(Q,!1)});ot.addEventListener("contextmenu",bt=>bt.preventDefault()),ot.addEventListener("click",bt=>{if(ct&&bt.detail){ct=!1;return}ct=!1,!B(Q)||P.k===Q&&o.t<P.until?(P.k="",I(Q)):(P={k:Q,until:o.t+4},H(`Press again to ${C[Q]}`,4))})}for(let z of v)n(`#f-${z}`).addEventListener("click",()=>w(z));n("#f-trim").addEventListener("click",y);for(let z of document.querySelectorAll("[data-ch]"))z.addEventListener("click",Q=>{xt.challenge(z.dataset.ch),Q.detail&&z.blur()});return n("#r-x").addEventListener("click",z=>{q?.done?xt.challenge(q.kind):(q=null,F()),z.detail&&z.target.blur()}),n("#f-again").addEventListener("click",()=>xt.reset()),addEventListener("blur",()=>xt.release()),xt}var Ll=n=>String(n).replace(/[&<>"]/g,t=>`&#${t.charCodeAt(0)};`),Tg=`<section id="setup" role="dialog" aria-labelledby="su-h" hidden><header><h2 id="su-h">Controls setup</h2><button id="su-close">Close</button></header>
 <p id="su-msg" role="status"></p><div id="su-body"></div><footer><button id="su-reset">Reset to defaults</button><span>Saved in this browser.</span></footer></section>`,Vd="Press Bind, then move the control you want. Calibrate if a control does not reach its ends or its middle.";function Ag({$:n,io:t,onInput:e,onOpen:i}){let s=n("#setup"),r=n("#su-body"),o=!1,a=-1,l=[],c=(u,h)=>{n("#su-msg").textContent=u,n("#su-msg").classList.toggle("hot",!!h)},f=(u,h)=>{let x=u&&t.devs.get(u.d);return x?`${x.name}, ${h?"hat":u.a!==void 0?`axis ${u.a}`:`button ${u.i+1}`}`:"Not bound"},m=(u,h)=>Object.keys(Pn).filter(x=>{let y=t.source(x);return y&&y.d===u&&y.a===h}).map(x=>Pn[x].name).join(", "),p=u=>u.raw.map((h,x)=>x).filter(h=>u.live[h]&&Math.abs(u.raw[h])<1.02);function d(){let u=t.waiting?.k,h=t.calibrating?.k,x=document.activeElement?.dataset?.f;r.innerHTML=`${[...t.devs].map(([y,v])=>`<div class="dev"><h3>${Ll(v.name)}</h3>${p(v).map(b=>`<div class="ax"><span>Axis ${b}</span><i class="bar" data-d="${Ll(y)}" data-a="${b}"><b></b></i><em>${m(y,b)}</em></div>`).join("")}${v.down.length?`<p class="btns" data-d="${Ll(y)}"></p>`:""}</div>`).join("")||"<p>No device yet. Plug one in and press any of its buttons.</p>"}
     <h3>Controls</h3>${Object.entries(Pn).map(([y,v])=>{let b=t.source(y),w=t.tune(y);return`<div class="fn${u===y||h===y?" on":""}"><strong>${v.name}</strong><em>${Ll(f(b))}</em><i class="bar${v.kind==="end"?" end":""}" data-k="${y}"><b></b></i>
      <div class="do"><button data-f="bind:${y}">${u===y?"Cancel":"Bind"}</button><button data-f="inv:${y}" aria-pressed="${w.inv}"${b?"":" disabled"}>Invert</button><button data-f="cal:${y}"${b?"":" disabled"}>${h===y?"Done":"Calibrate"}</button></div>
      <label>Dead zone <output>${Math.round(w.dz*100)}%</output><input type="range" min="0" max="0.3" step="0.01" value="${w.dz}" data-f="dz:${y}"${b?"":" disabled"}></label><label>Curve <output>${Math.round(w.curve*100)}%</output><input type="range" min="0" max="0.9" step="0.05" value="${w.curve}" data-f="curve:${y}"${b?"":" disabled"}></label></div>`}).join("")}
     <h3>Buttons</h3>${Object.entries(Il).map(([y,v])=>`<div class="fn bt${u===y?" on":""}"><strong>${v}</strong><em>${Ll(f(t.button(y),y==="look"))}</em><div class="do"><button data-f="bind:${y}">${u===y?"Cancel":"Bind"}</button></div></div>`).join("")}`,x&&r.querySelector(`[data-f="${x}"]`)?.focus({preventScroll:!0}),l=[...r.querySelectorAll(".bar")].map(y=>({e:y,b:y.firstChild,d:y.dataset.d,a:Number(y.dataset.a),k:y.dataset.k})),a=t.rev,d.seen=g()}let g=()=>[...t.devs.values()].map(u=>p(u).length).join();r.addEventListener("click",u=>{let h=u.target.closest("button")?.dataset.f;if(!h)return;let[x,y]=h.split(":"),v=Pn[y]?.name||Il[y];x==="inv"?t.set(y,{inv:!t.tune(y).inv}):x==="bind"?t.waiting?.k===y?(t.stop(),c(Vd)):(t.listen(y,b=>{c(b||`${v} is set.`)}),c(y==="look"?"Push the hat in any direction now.":Il[y]?`Press the button for ${v} now.`:`Move the control for ${v} now, all the way.`,!0)):x==="cal"&&(t.calibrating?.k===y?c(t.calibrated()?`${v} is calibrated.`:"That was not a full movement. Nothing was changed."):t.calibrate(y)&&c(Pn[y].kind==="mid"?"Move it fully both ways, let go, then press Done.":"Move it fully both ways, then press Done.",!0)),d()}),r.addEventListener("input",u=>{let[h,x]=(u.target.dataset.f||"").split(":");x&&(u.target.previousElementSibling.textContent=`${Math.round(u.target.value*100)}%`,t.set(x,{[h]:Number(u.target.value)}),a=t.rev)});let _=u=>{u!==o&&(o=u,s.hidden=!u,u?(i(),c(Vd),d(),n("#su-close").focus()):(t.stop(),n("#help").focus({preventScroll:!0})))};return n("#su-open").addEventListener("click",()=>_(!0)),n("#su-close").addEventListener("click",()=>_(!1)),n("#su-reset").addEventListener("click",()=>{t.defaults(),c("All controls are back to their defaults."),d()}),s.addEventListener("pointerdown",e),{get open(){return o},show:_,key(u){if(!o)return!1;if(u.key==="Tab"){let h=[...s.querySelectorAll("button, input")].filter(y=>!y.disabled),x=h.indexOf(document.activeElement);return(x<0||(u.shiftKey?x===0:x===h.length-1))&&(u.preventDefault(),h[u.shiftKey?h.length-1:0].focus()),!0}return u.key==="Escape"?(t.waiting||t.calibrating?(t.stop(),c(Vd),d()):_(!1),!0):s.contains(u.target)&&!["e","q","r","c","h","w","a","s","d"].includes(u.key.toLowerCase())},draw(){(a!==t.rev||d.seen!==g())&&d();for(let u of l){let h=u.k?t.val(u.k)?.ok?t.val(u.k).out:0:t.devs.get(u.d)?.raw[u.a]??0;u.b.style.setProperty("--p",u.k&&Pn[u.k].kind==="end"?h:(h+1)/2)}for(let u of r.querySelectorAll(".btns")){let h=(t.devs.get(u.dataset.d)?.down||[]).flatMap((y,v)=>y?[v+1]:[]),x=h.length?`On: ${h.join(", ")}`:"";u.textContent!==x&&(u.textContent=x)}}}}var Rg=n=>Math.min(1,Math.max(0,n)),Gd=n=>{let t=Rg(n);return t*t*t*(t*(t*6-15)+10)};function Wd(n){let t=Rg(n/5.2),e=(1-t)**2.2*.6+(1-Gd(t))*.4,i=11*Math.sin(Math.PI*t)**2*(.2+.8*Gd((t-.2)/.45));return{far:e,x:20*e,y:5*e,z:-7*e,yaw:-16*e,pitch:9*e-i,roll:12*Math.sin(Math.PI*t)*(1-t**4)}}var Cg=n=>Gd((n-5.2+.4)/3),Pg=(n,t)=>Math.min(Math.max(0,n),.1,t*1.5);var na=new URLSearchParams(location.search),pM=Number(na.get("idle")||25),ke=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Nl=n=>{let t=ke(n);return t*t*t*(t*(t*6-15)+10)},Nr=(n,t,e)=>n+(t-n)*e,Ig=n=>((n+180)%360+360)%360-180,Qe=n=>Math.round(n).toLocaleString("en-US"),ie=n=>document.querySelector(n),Ul=Math.PI*2,Lh=ie("#app");Lh.setAttribute("role","main");Lh.innerHTML=`<canvas id="gl" role="img" aria-label="3D model of an AH-64D Apache Longbow helicopter. The buttons and sliders on this page open it, run it and fly it."></canvas><svg id="notes"></svg><svg id="ih" style="display:none" aria-hidden="true"><path id="ih-hz"/><path id="ih-n" d="M-18 0H-8L-4 6L0 0L4 6L8 0H18"/><g id="ih-p"><circle r="6"/><path d="M-14 0H-6M6 0H14M0-6V-12"/></g><text id="ih-t"/><text id="ih-d"/><text id="ih-a"/><text id="ih-h"/></svg><div id="labels"></div>
<div id="ui">
 <div class="head"><h1>AH-64D Apache Longbow</h1><div class="rpm"><b id="rpm">0</b><span>rpm <br>main rotor</span></div><p class="scale" id="scale"></p></div>
 <div class="data"><dl>
  <dt>Engine 1</dt><dd id="d-e1"></dd><div class="meter"><i id="m-e1"></i></div>
  <dt>Engine 2</dt><dd id="d-e2"></dd><div class="meter"><i id="m-e2"></i></div>
  <dt>Collective</dt><dd id="d-coll"></dd><div class="meter"><i id="m-coll"></i></div>
  <dt>Blade pitch</dt><dd id="d-pitch"></dd><dt>Engine output</dt><dd id="d-eng"></dd><dt>Into transmission</dt><dd id="d-inp"></dd>
  <dt>Tail rotor</dt><dd id="d-tail"></dd><dt>Blade tip speed</dt><dd id="d-tip"></dd></dl></div>
 ${bg}
 ${Mg}
 <div class="tour"><button id="fly" aria-pressed="false">Fly</button><button id="tour"></button></div>
 <div class="parts" role="group" aria-label="Subsystems">${Object.entries(bs).map(([n,t])=>`<button data-sys="${n}" aria-pressed="false">${t.name}</button>`).join("")}
  <div class="modes" hidden><button data-mode="open" aria-pressed="true">Open</button><button data-mode="ghost" aria-pressed="false">Isolate</button><button data-mode="hide" aria-pressed="false">Alone</button></div></div>
 <div class="views" role="group" aria-label="Camera views"><button data-view="chase" class="infly" aria-pressed="false">${Mh.label}</button><button data-view="pilot" class="infly" aria-pressed="false">${Hd.label}</button>${Object.entries(Yo).map(([n,t])=>`<button data-view="${n}" aria-pressed="false">${t.label}</button>`).join("")}</div>
 <div class="draw"><canvas id="draw"></canvas></div>
 <div class="ctl"><button id="start">Start-up</button>
  <label><span>Rotor, then collective <em id="v-s"></em></span><input id="s" type="range" min="0" max="1" step="0.001" value="1" aria-label="Rotor speed, then collective"></label>
  <label><span>Explode <em id="v-x"></em></span><input id="explode" type="range" min="0" max="1" step="0.001" value="0" aria-label="Explode"></label>
  <div class="tog"><button id="xray" aria-pressed="false">X-ray</button><button id="thermal" aria-pressed="false">Thermal</button></div></div>
 ${Sg}
 <div class="tabs" role="group" aria-label="Panels"><button data-tab="stick" class="infly">Fly</button><button data-tab="parts">Parts</button><button data-tab="run">Run</button><button data-tab="view">Views</button><button data-tab="data">Data</button></div>
 <div class="foot"><span>Unofficial study model, not affiliated with any manufacturer or the US Army.</span></div>
 <button id="help" aria-expanded="false" aria-controls="keys">Controls</button>
 <div id="keys" tabindex="-1" hidden><h2>Controls</h2><dl>
  <dt class="desk">Drag</dt><dd class="desk">orbit</dd><dt class="desk">Scroll</dt><dd class="desk">zoom</dd><dt class="desk">H</dt><dd class="desk">hide the panels</dd><dt class="desk">Esc</dt><dd class="desk">close this</dd>
  <dt class="touch">Drag</dt><dd class="touch">orbit</dd><dt class="touch">Pinch</dt><dd class="touch">zoom</dd>
  <dt>Parts</dt><dd>open one, then show it alone</dd><dt>Views</dt><dd>move the camera</dd><dt class="desk">Sliders</dt><dd class="desk">rotor, then collective, or explode</dd><dt class="touch">Run</dt><dd class="touch">start-up, rotor, explode, x-ray</dd><dt>Fly</dt><dd>fly the aircraft yourself</dd></dl>${wg}
  <p class="more"><a href="https://github.com/SimSI2027/Apache-Teardown">Source and numbers</a><a href="app/licences.txt">Licences</a></p></div>
 ${Tg}
</div>
<div id="ring"></div><svg id="cur" viewBox="0 0 26 26"><path d="M4 2l17 10-8 1.6-4 7.4z" fill="#1b1e1c" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>`;var Ch=document.createElement("div");Ch.id="veil";document.body.append(Ch);var Es=ie("#gl"),_i=document.getElementById("load")||document.createElement("div");_i.id="load";_i.setAttribute("role","status");_i.isConnected||(_i.innerHTML='<b>AH-64D Apache Longbow</b><div class="bar"><i></i></div><span></span>',document.body.append(_i));var Ol=(n,t)=>{_i.querySelector("i").style.transform=`scaleX(${n})`,t&&(_i.querySelector("span").textContent=t)},zg=()=>new Promise(n=>{let t=setTimeout(n,120);requestAnimationFrame(()=>setTimeout(()=>{clearTimeout(t),n()},0))});Ol(.08,"Building the aircraft");await zg();var $d=matchMedia("(pointer: coarse)").matches||Math.min(innerWidth,innerHeight)<700,Hg=(()=>{try{let n=document.createElement("canvas").getContext("webgl2"),t=n?.getExtension("WEBGL_debug_renderer_info");return String(n?n.getParameter(t?t.UNMASKED_RENDERER_WEBGL:n.RENDERER):"")}catch{return""}})(),Eh=/swiftshader|llvmpipe|softpipe|basic render|software/i.test(Hg),qe;try{if(!Hg)throw new Error("no WebGL 2");qe=cg({canvas:Es,texSize:Eh||na.get("tier")==="4"?1024:$d?2048:4096,samples:Eh?0:$d?2:4,low:Eh||na.get("tier")==="4"})}catch(n){console.warn(n),_i.classList.add("fail"),_i.setAttribute("role","alert"),_i.innerHTML='<b>AH-64D Apache Longbow</b><img src="media/hero.jpg" alt="The finished aircraft, seen from the front left"><span>This browser cannot show the 3D model, because WebGL 2 is missing or switched off. Update the browser, or turn on hardware acceleration in its settings, then reload this page. <a href="https://github.com/SimSI2027/Apache-Teardown/releases/latest">Watch the film instead</a></span>',Lh.inert=!0,window.SIM_FAIL=String(n.message||n),await new Promise(()=>{})}var yi=[{samples:4,ao:!0,shadow:4096,pr:2,every:1,shade:1,lite:!1,detail:0,shadeBig:0,dust:1},{samples:4,ao:!1,shadow:2048,pr:1.25,every:2,shade:1,lite:!1,detail:0,shadeBig:0,dust:1},{samples:2,ao:!1,shadow:1024,pr:1,every:2,shade:2,lite:!1,detail:.03,shadeBig:.12,dust:.45},{samples:0,ao:!1,shadow:1024,pr:.8,every:3,shade:3,lite:!0,detail:.07,shadeBig:.3,dust:0},{samples:0,ao:!1,shadow:512,pr:.5,every:4,shade:6,lite:!0,detail:.16,shadeBig:.6,dust:0}],rn=na.has("tier")?Math.min(yi.length-1,Number(na.get("tier"))||0):Eh?yi.length-1:$d?1:0,ef=na.has("tier"),ae={w:0,h:0,lay:"wide"},Lr=1,mM=(n,t)=>n<t?"tall":n<1180||t<600?"side":"wide",nf=()=>{ae.w=innerWidth,ae.h=innerHeight,ae.lay=mM(ae.w,ae.h),document.body.dataset.lay=ae.lay,nr.at=-9,qe.resize(ae.w,ae.h,Math.min(devicePixelRatio||1,(Math.min(ae.w,ae.h)<600?Math.max(1,yi[rn].pr):yi[rn].pr)*(rn===yi.length-1?Lr:1)))},nr={at:-9,l:0,r:1,t:0,b:1},kl=()=>{if(se-nr.at<.4&&nr.at>=0)return nr;nr.at=se;let n={l:8,r:ae.w-8,t:8,b:ae.h-8},t=o=>{let a=ie(o),l=a&&a.getBoundingClientRect();return l&&l.width&&l.height?l:null},e=(o,a=12)=>{let l=t(o);l&&(n.l=Math.max(n.l,l.right+a))},i=(o,a=12)=>{let l=t(o);l&&(n.r=Math.min(n.r,l.left-a))},s=(o,a=8)=>{let l=t(o);l&&(n.t=Math.max(n.t,l.bottom+a))},r=(o,a=12)=>{let l=t(o);l&&(n.b=Math.min(n.b,l.top-a))};if(ae.lay==="wide"?(e(".head"),e(".data"),e(".fdata"),i(".parts"),i(".views"),i(".chal"),i(".frun"),i(".fctl"),s(".tour"),t(".draw")?.width>300&&r(".draw"),r(".ctl"),r(".foot",4)):ae.lay==="side"?(Se?(e(".fbtn"),i(".sticks"),i(".frun"),s(".fdata")):(s(".head",2),s(".tour")),i(".parts"),i(".views"),i(".data"),i(".ctl"),r(".foot",4)):(s(".head",2),s(".fdata"),s(".tour"),r(".tabs")),ae.lay==="tall"){let o=t(".frun");o&&o.top>ae.h*.4?r(".frun"):s(".frun")}if(Se){let o=t(".guide");o?n.t=Math.max(n.t,o.bottom+8):ae.lay!=="wide"&&(n.t+=38)}return n.r-n.l<ae.w*.3&&(n.l=ae.w*.1,n.r=ae.w*.9),n.b-n.t<ae.h*.13&&(n.t=ae.h*.2,n.b=ae.h*.6),document.body.style.setProperty("--fl",`${Math.round(n.l)}px`),document.body.style.setProperty("--fw",`${Math.round(n.r-n.l)}px`),Object.assign(nr,n)},Vg=2.4,Ss=(n,t,e,i)=>{let s=[n.az,n.el,n.fov,e,i,t.l,t.r,t.t,t.b,ae.w,ae.h].join();if(Ss.key===s)return Ss.got;let r=qe.craft.hull(e),o=[n.t[0]+(i?e*.9:0),n.t[1]+e*Vg,n.t[2]],a=ae.h/2/Math.tan(n.fov*Math.PI/360),l={d:0,sx:0,sy:0};for(let c=0;c<(i?12:1);c++){let f=(n.az+c*30)*Math.PI/180,m=(n.el+e*9)*Math.PI/180,[p,d,g,_]=[Math.cos(f),Math.sin(f),Math.cos(m),Math.sin(m)],u=r.map(y=>{let v=y.x-o[0],b=y.y-o[1],w=y.z-o[2];return[v*d+w*p,v*p*_+b*g-w*d*_,v*p*g-b*_-w*d*g]}),h=n.d,x;for(let y=0;y<9;y++){x=[1e9,-1e9,1e9,-1e9];for(let[v,b,w]of u){let S=a/Math.max(2,h+w);x=[Math.min(x[0],v*S),Math.max(x[1],v*S),Math.min(x[2],b*S),Math.max(x[3],b*S)]}h*=Math.max((x[1]-x[0])/(t.r-t.l),(x[3]-x[2])/(t.b-t.t)),h=Math.max(4,h)}h>l.d&&(l={d:h,sx:i?0:-(x[0]+x[1])/2/ae.w,sy:(x[2]+x[3])/2/ae.h})}return Ss.key=s,Ss.got=l,l},Dh=async()=>{let n=rn,t=yi[n];t.lite&&!Lg&&(Lg=!0,await qe.warmLite().catch(()=>{}),rn!==n)||(qe.setQuality({samples:t.samples,ao:t.ao,shadow:t.shadow,every:t.shade,lite:t.lite,detail:t.detail,shadeDetail:t.shadeBig,dust:t.dust}),nf())},Lg=!1,gM=Dh();addEventListener("resize",nf);var se=0,zn=1,ts=null,Ph=(n,t,e,i=se)=>({...Cd(n,t),t0:i,then:e}),_e=null,Gg=-9,Th=0,ia="open",kn="hero",ta=-9,Ln={xray:0,thermal:0},Ms=0,Xn=0,bn={xray:0,thermal:0,explode:0,fly:0,open:Object.fromEntries(Object.keys(bs).map(n=>[n,0]))},dn={az:0,el:0,k:1},li={rotor:1.43,tail:.5,tailShaft:0,input:0,engine:0,core:0},qd={az:0,el:0},Dr=20,jo=!1,Yd=0,Se=0,xM=n=>n==="chase"?Mh:n==="pilot"?Hd:Yo[n],ji=(n,t)=>n.setAttribute("aria-pressed",String(!!t)),Li=()=>{document.querySelectorAll("[data-sys]").forEach(n=>ji(n,n.dataset.sys===_e)),document.querySelectorAll("[data-mode]").forEach(n=>ji(n,n.dataset.mode===ia)),document.querySelectorAll("[data-view]").forEach(n=>ji(n,!_e&&n.dataset.view===kn)),document.querySelectorAll("button[data-tab]").forEach(n=>ji(n,document.body.dataset.tab===n.dataset.tab)),ie(".modes").hidden=!_e,ji(ie("#xray"),Ln.xray),ji(ie("#thermal"),Ln.thermal),ji(ie("#f-thermal"),Ln.thermal),ji(ie("#fly"),Se),ie("#fly").textContent=Se?"Back to study":"Fly",ie("#tour").hidden=!!Se&&!ue.on,document.body.classList.toggle("fly",!!Se),document.body.classList.toggle("eye",!!Se&&!_e&&kn==="pilot"),document.body.classList.toggle("night",!!Ln.thermal),nr.at=-9,yM()},In=null,Qi=!1,Dg=0,vM=null,Wg=()=>vM||=import("./sound-WDFS46SQ.js"),qg=async()=>{if(Qi=!Qi,ji(ie("#f-sound"),Qi),!In&&Qi){let n;try{n=new AudioContext,n.resume();let{makeSound:t}=await Wg();In||=t(n)}catch{Qi=!1,ji(ie("#f-sound"),!1),ie("#f-sound").textContent="No sound",ie("#f-sound").disabled=!0;return}}Qi&&In.ctx.resume()};addEventListener("visibilitychange",()=>{In&&(document.hidden?In.ctx.suspend():Qi&&In.ctx.resume())});var Fl=()=>Object.assign(dn,{az:0,el:0,k:1}),vi={sys(n){_e===n?(_e=null,kn="hero",ta=se):(_e=n,Gg=se,Th=0,Xn=0),ia="open",Fl(),Li()},mode(n){ia=n,Li()},view(n){_e=null,kn=n,ta=se,Fl(),Li()},xray(){Ln.xray^=1,Ln.xray&&(Ln.thermal=0,_e=null),Li()},thermal(){Ln.thermal^=1,Ln.thermal&&(Ln.xray=0,_e=null),Li()},explode(n){Xn=n,n>.02&&_e&&(_e=null,Li())},s(n){ts=null,jo=!1,zn=n},fly(){if(Se){Xg();return}document.activeElement?.blur(),Se=1,Yd=rn,_e=null,Xn=0,Ln.xray=0,jo=!1,kn="chase",ta=se,Fl(),document.body.dataset.tab="stick",sa(!1),ts=Ph(zn,0,()=>{We.enter(),Se=2},Jo.matches?se:Math.max(se,5.2-.6)),Li()},power(){Se===2&&!We.c.power&&We.power()},climb(n){We.tour.climb=n},start(){jo=!0,Xn=0;let n=()=>ts={at:t=>.55*t/9,t0:se,dur:9,then:()=>{jo=!1}};zn>.02?ts=Ph(zn,0,n):n()}},Xg=(n=!1)=>{let t=()=>{!ef&&rn!==Yd&&(rn=Yd,Dh(),Ne.age=Ne.slow=0),We.leave(),Se=0,bn.fly=0,kn="hero",ta=se,Fl(),document.body.dataset.tab="parts";let e=Yo.hero;Object.assign(Xe,{az:e.az,el:e.el,...Ss(e,kl(),0),fov:e.fov,vel:{}}),e.t.forEach((i,s)=>{Xe.t[s]=i}),zn=0,ts=Ph(0,1),Li()};if(n){t();return}Ch.classList.add("on"),setTimeout(()=>{Se&&t(),Ch.classList.remove("on")},260)},$g=n=>{document.body.dataset.tab=n,Li()},Ng=ie("#notes"),Ur=[];function yM(){let n=_e?bs[_e].notes:[];Ur.src!==n&&(ie("#labels").innerHTML="",Ng.innerHTML="",Ur=n.map(([t,e,i,s])=>{let r=document.createElement("div");r.className="note",r.innerHTML=`${i}<small></small>`,ie("#labels").append(r);let o=document.createElementNS("http://www.w3.org/2000/svg","line"),a=document.createElementNS("http://www.w3.org/2000/svg","circle");return a.setAttribute("r",2.5),Ng.append(o,a),{node:t,p:e,f:s,el:r,l:o,c:a,w:0,h:0,side:0}}),Ur.src=n)}function _M(n,t){let e=kl(),i=e.r-e.l<560,s=e.l+4,r=e.r-4,o=e.t+4,a=e.b-4,l=[];for(let c of Ur){let f=qe.craft.anchor(c.node,c.p),m=f&&qe.project(f);c.on=!!m&&t>.01&&m[0]>e.l-6&&m[0]<e.r+6&&m[1]>e.t-6&&m[1]<e.b+6;for(let d of[c.el,c.l,c.c])d.style.opacity=c.on?t:0;if(!c.on)continue;let p=c.f(n);p!==c.txt&&(c.txt=p,c.el.lastChild.textContent=p,c.w=c.el.offsetWidth,c.h=c.el.offsetHeight),c.q=m,l.push(c)}if(!i&&l.length>1&&bs[_e]?.row){let c=l.sort((p,d)=>p.q[0]-d.q[0]),f=Math.max(o,Math.min(...c.map(p=>p.q[1]))-bs[_e].row),m=s;c.forEach((p,d)=>{let g=c.slice(d).reduce((_,u)=>_+u.w+14,0);p.x=ke(p.q[0]-p.w/2,m,Math.max(m,r-g)),m=p.x+p.w+14});for(let p of c){p.el.style.transform=`translate(${p.x.toFixed(1)}px,${f.toFixed(1)}px)`;let d=ke(p.q[0],p.x+8,p.x+p.w-8);for(let[g,_]of[["x1",d],["y1",f+p.h],["x2",p.q[0]],["y2",p.q[1]]])p.l.setAttribute(g,_);p.c.setAttribute("cx",p.q[0]),p.c.setAttribute("cy",p.q[1])}return}if(!Ur.sided&&l.length&&t>.01){let c=[...l].sort((f,m)=>f.q[0]-m.q[0]);c.forEach((f,m)=>{f.side=m<Math.round(c.length/2)?-1:1}),Ur.sided=!0}for(let c of l)c.side||(c.side=l.filter(f=>f.side<0).length<=l.filter(f=>f.side>0).length?-1:1);for(let c of[-1,1]){let f=l.filter(d=>d.side===c).sort((d,g)=>d.q[1]-g.q[1]),m=o,p=i?Math.min(...l.map(d=>d.q[1]))-24:1e9;f.forEach((d,g)=>{let _=f.slice(g).reduce((x,y)=>x+y.h+14,0);d.y=ke(d.q[1]-d.h/2-46,m,Math.max(m,Math.min(a,p)-_)),m=d.y+d.h+14;let u=i?0:1;d.x=c<0?Math.max(s,u?Math.min(s+60,d.q[0]-d.w-60):s):Math.min(r,u?Math.max(r-60,d.q[0]+d.w+60):r)-d.w,d.el.style.transform=`translate(${d.x.toFixed(1)}px,${d.y.toFixed(1)}px)`;let h=c<0?d.x+d.w:d.x;d.l.setAttribute("x1",h),d.l.setAttribute("y1",d.y+d.h/2),d.l.setAttribute("x2",d.q[0]),d.l.setAttribute("y2",d.q[1]),d.c.setAttribute("cx",d.q[0]),d.c.setAttribute("cy",d.q[1])})}}var Zo=ie("#draw"),Me=Zo.getContext("2d");function bM(n){let t=Zo.getBoundingClientRect();if(t.width<20)return;let e=Math.min(2,devicePixelRatio||1),i=Math.round(t.width*e),s=Math.round(t.height*e);(Zo.width!==i||Zo.height!==s)&&(Zo.width=i,Zo.height=s);let r=Ln.thermal,o=r?"#eef0ee":"#1b1e1c",a=r?"#a3aaa5":"#5b615d",l=r?"#ff8a55":"#e2470f",c=t.width<360,f=Math.min(t.width/(c?250:520),t.height/176)*e;Me.setTransform(1,0,0,1,0,0),Me.clearRect(0,0,i,s),Me.setTransform(f,0,0,f,c?Math.max(0,(i-250*f)/2):0,0),Me.font="12px Inter, sans-serif",Me.textBaseline="middle";let m=ke(n.nr/20),p=ke(n.torque/100),d=c?.48:1,g=y=>y*d,_=(y,v,b,w,S,M=1)=>{Me.lineCap="butt",Me.strokeStyle=m>.02&&M?l:a,Me.lineWidth=2+4*p*M,Me.setLineDash([9,5]),Me.lineDashOffset=-(S*14/Ul)%14,Me.beginPath(),Me.moveTo(g(y),v),Me.lineTo(g(b),w),Me.stroke(),Me.setLineDash([])},u=(y,v,b,w,S)=>{Me.strokeStyle=o,Me.lineWidth=1.4,Me.beginPath(),Me.arc(g(y),v,b,0,Ul),Me.stroke(),Me.lineWidth=2,Me.beginPath();for(let M=0;M<S;M++){let E=w+M/S*Ul;Me.moveTo(g(y),v),Me.lineTo(g(y)+Math.cos(E)*b,v+Math.sin(E)*b)}Me.stroke()},h=(y,v,b,w)=>{Me.fillStyle=r?"#1c211e":"#fff",Me.strokeStyle=o,Me.lineWidth=1.4,Me.beginPath(),Me.rect(g(y)-b*d/2,v-w/2,b*d,w),Me.fill(),Me.stroke()},x=(y,v,b,w=a,S="center")=>{c||(Me.fillStyle=w,Me.textAlign=S,Me.fillText(y,g(v),b))};_(62,34,130,34,li.engine),_(62,142,130,142,li.engine),_(130,34,178,74,li.input),_(130,142,178,102,li.input),_(200,88,392,88,li.tailShaft),_(392,88,470,60,li.tailShaft),h(36,34,56,26),h(36,142,56,26),h(130,34,24,24),h(130,142,24,24),h(392,88,22,22),u(186,88,c?24:34,li.rotor,4),u(472,58,c?16:24,li.tail,4),x("Engine 1",36,34,o),x("Engine 2",36,142,o),x(`${Qe(n.engine)}`,92,18),x(`${Qe(n.input)}`,172,34,a,"left"),x(`Main rotor ${Qe(n.rotor)}`,186,140,o,"left"),x(`Tail shaft ${Qe(n.tailShaft)} approx.`,300,70),x(`Tail rotor ${Qe(n.tail)}`,472,98,o),x(`${Qe(n.engine)} \xF7 ${ce.noseGearbox.toFixed(3)} \xF7 ${ce.mainTransmission.toFixed(2)} = ${Qe(n.rotor)} rpm`,186,162,a,"left")}var Ug=ie("#cur"),Zd=ie("#ring"),ue={on:!1,t0:0,i:0,from:[innerWidth*.6,innerHeight*.6],pos:[innerWidth*.6,innerHeight*.6],drag:null},ws=-1e9,sf=!1,Jd={fly:"#fly",power:"#f-power",climb:"#lever"},MM=([,n,t])=>Jd[n]?ie(Jd[n]):ie(n==="sys"?`[data-sys=${t}]`:n==="explode"?"#explode":n==="s"?"#s":"#"+n),Fg=([,n])=>n==="fly"?document.body.dataset.tab:Jd[n]?"stick":n==="sys"?"parts":"run",Sh=n=>{let t=MM(n).getBoundingClientRect();if(n[1]==="climb"){let e=ie("#lever b").getBoundingClientRect();return[e.left+e.width*.6,e.top+e.height*.5]}if(n[1]==="explode"||n[1]==="s"){let e=n[1]==="s"?zn:Xn;return[t.left+8+(t.width-16)*e,t.top+t.height/2]}return[t.left+Math.min(t.width*.6,120),t.top+t.height*.6]},Nh=()=>{ie("#tour").textContent=ue.on?ae.lay!=="wide"?"Take over":"Auto tour: click anywhere to take over":Qo&&!sf?"Start tour":"Resume tour"},SM=()=>{Se&&Xg(!0),_e=null,ia="open",Ln.xray=Ln.thermal=0,Xn=0,kn="hero",ta=se,jo=!1,Fl(),zn<.999&&(ts=Ph(zn,1)),Li()},Ih=()=>{Qo=0,ue.on=!0,ue.t0=se,ue.i=0,ue.drag=null,ue.from=[...ue.pos],document.body.classList.remove("clean"),SM(),Nh()},es=()=>{ws=se,sf=!0,ue.on&&(ue.on=!1,We.tour.climb=0,ue.drag=null,Nh())},Kd=()=>!ie("#keys").hidden||Bl.open||Se&&!ue.on||ir.size>0||document.hidden||!!document.activeElement?.matches("input, select, textarea, #ui :focus-visible");function wM(){let n=se-ue.t0;n>dg&&(Ih(),n=0);let t=ug[ue.i];if(t){if(ae.lay!=="wide"&&document.body.dataset.tab!==Fg(t)&&n>t[0]-1.2&&$g(Fg(t)),n>t[0]-.85){let e=Sh(t),i=Nl((n-t[0]+.85)/.75);ue.go||(ue.go=[...ue.pos]),ue.pos=[Nr(ue.go[0],e[0],i),Nr(ue.go[1],e[1],i)]}if(n>=t[0]){let e=Sh(t);if(ue.go=null,ue.ring=se,ue.rp=e,Zd.style.translate=`${e[0]}px ${e[1]}px`,t[1]==="explode"||t[1]==="s"){let i=Xn;ue.drag={k:t[1],t0:se,...t[1]==="s"?Cd(zn,t[2]):{dur:1.8,at:s=>Nr(i,t[2],Nl(s/1.8))}}}else vi[t[1]](t[2]);ue.i++}}if(We.tour.climb&&Se===2&&!ue.go&&(ue.pos=Sh([0,"climb"])),ue.drag){let e=ue.drag;vi[e.k](e.at(se-e.t0)),ue.pos=Sh([0,e.k]),se-e.t0>e.dur&&(ue.drag=null)}}addEventListener("pointermove",n=>{n.isTrusted&&!ue.on&&(ws=se),n.pointerType==="mouse"&&n.isTrusted&&document.body.classList.add("hands")},{passive:!0});for(let n of["#s","#explode"])ie(n).addEventListener("pointerup",t=>setTimeout(()=>t.target.blur(),0));addEventListener("pointerdown",n=>{n.isTrusted&&n.target.id!=="tour"&&es()},!0);ie("#tour").addEventListener("click",()=>{ue.on?es():Ih()});Lh.addEventListener("click",n=>{let t=n.target.closest("button");t&&(ws=se,es(),t.dataset.sys?vi.sys(t.dataset.sys):t.dataset.mode?vi.mode(t.dataset.mode):t.dataset.view?vi.view(t.dataset.view):t.dataset.tab?$g(t.dataset.tab):["xray","thermal","start","fly"].includes(t.id)?vi[t.id]():t.id==="f-thermal"?vi.thermal():t.id==="f-sound"&&qg())});ie("#tour").addEventListener("click",n=>n.stopPropagation(),!0);ie("#s").addEventListener("input",n=>{es(),vi.s(Number(n.target.value))});ie("#explode").addEventListener("input",n=>{es(),vi.explode(Number(n.target.value))});var sa=n=>{ie("#keys").hidden=!n,ie("#help").setAttribute("aria-expanded",n)};ie("#help").addEventListener("click",()=>{es(),sa(ie("#keys").hidden)});Es.addEventListener("pointerdown",()=>sa(!1));addEventListener("keydown",n=>{es(),!Bl.key(n)&&(Se===2&&We.key(n,!0)||(n.key==="Escape"&&sa(!1),!n.ctrlKey&&!n.metaKey&&!n.altKey&&n.key.toLowerCase()==="h"&&document.body.classList.toggle("clean")))});addEventListener("keyup",n=>{Se===2&&(We.key(n,!1),ws=se)});ie("#g-again").addEventListener("click",()=>{sa(!1),We.guide.again(),Se||vi.fly()});var We=Eg({$:ie,onInput:()=>es(),sound:qg,touring:()=>ue.on,camera:n=>vi.view(n?kn===n?"chase":n:kn==="chase"?"hero":"chase"),look:(n,t)=>{dn.az-=n*70,dn.el=ke(dn.el+t*45*(kn==="pilot"?-1:1),-40,80)}}),Bl=Ag({$:ie,io:We.io,onInput:()=>es(),onOpen:()=>sa(!1)}),ir=new Map,Ah=0;Es.addEventListener("pointerdown",n=>{ir.set(n.pointerId,[n.clientX,n.clientY]),Es.setPointerCapture(n.pointerId),Es.classList.add("drag")});Es.addEventListener("pointermove",n=>{let t=ir.get(n.pointerId);if(t&&(ws=se,ir.size===1&&(dn.az-=(n.clientX-t[0])*.28,dn.el=ke(dn.el+(n.clientY-t[1])*.2,-40,80)),ir.set(n.pointerId,[n.clientX,n.clientY]),ir.size===2)){let[e,i]=[...ir.values()],s=Math.hypot(e[0]-i[0],e[1]-i[1]);Ah&&(dn.k=ke(dn.k*(Ah/s),.4,2.4)),Ah=s}});for(let n of["pointerup","pointercancel"])Es.addEventListener(n,t=>{ir.delete(t.pointerId),Ah=0,Es.classList.remove("drag")});Es.addEventListener("wheel",n=>{n.preventDefault(),es(),dn.k=ke(dn.k*Math.exp(n.deltaY*.0012),.4,2.4)},{passive:!1});var Jo=matchMedia("(prefers-reduced-motion: reduce)"),Yg=()=>({t:[...Yo.hero.t],az:37,el:3,d:15.5,fov:34,sx:0,sy:0,vel:{}}),Xe=Yg(),er=!0,jd=[],Dl=[],Rh=1/60,EM=new Uint8Array(4),TM=()=>{let n=qe.renderer.getContext();qe.renderer.setRenderTarget(null),n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,EM)},Og=(n,t,e,i,s)=>{let r=2/s,o=r*i,a=1/(1+o+.48*o*o+.235*o*o*o),l=n[t]-e,c=Xe.vel,f=t+(n===Xe?"":"t"),m=((c[f]||0)+r*l)*i;c[f]=((c[f]||0)-r*m)*a,n[t]=e+(l+m)*a},Bg=new Map,kg=(n,t,e,i,s)=>{let r=`${t}`,o=n===bn?`v:${r}`:`o:${r}`,a=Bg.get(o)||0,l=2/(s*.5),c=l*i,f=1/(1+c+.48*c*c+.235*c*c*c),m=n[t]-e,p=(a+l*m)*i;a=(a-l*p)*f,n[t]=e+(m+p)*f,Math.abs(n[t]-e)<8e-4&&Math.abs(a)<.004&&(n[t]=e,a=0),Bg.set(o,a)},Ne={n:0,sum:0,slow:0,age:0,fps:0},Qd=[45,40,32,26],AM=[46,46,46,26],tf=performance.now(),Xd=0,Qo=5.2+.6,ai=(n,t)=>{let e=ie(n);e.textContent!==t&&(e.textContent=t)},RM=ie("#ih"),Zg=qe.camera.position.clone(),wh=(n,t,e)=>{let i=Math.hypot(n,t,e);return qe.project(Zg.set(n/i,t/i,e/i).multiplyScalar(900).add(qe.camera.position))},CM=(n,t,e)=>{if(RM.style.display=t?"":"none",!t)return;let i=We.s,s=kl(),r=ae.lay==="wide",o=Math.min(160,(s.r-s.l)*.36,ae.h*.29),a=ke(ae.w*(.5+e.sx),o+34,ae.w-o-34),l=Math.max(s.t+(r?78:14),ae.h*(.5+e.sy)-.281*ae.h/2/Math.tan(e.eye.fov*Math.PI/360)),c=qe.camera.getWorldDirection(Zg).clone(),f=Math.atan2(c.z,c.x),m=wh(Math.cos(f-.16),0,Math.sin(f-.16)),p=wh(Math.cos(f+.16),0,Math.sin(f+.16));ie("#ih-hz").setAttribute("d",m&&p?`M${m}L${p}`:"");let d=wh(-Math.cos(i.psi)*Math.cos(i.th),Math.sin(i.th),-Math.sin(i.psi)*Math.cos(i.th));ie("#ih-n").setAttribute("transform",d?`translate(${d})`:"translate(-99)");let _=Math.hypot(i.vn,i.ve,i.vh)>2?wh(-i.vn,i.vh,-i.ve):null;ie("#ih-p").setAttribute("transform",_?`translate(${_})`:"translate(-99)");let u={a:[a-o,l,`${Qe(n.air/.514444)} kt`],t:[a-o*.36,l,`${Qe(n.torque)}%`],d:[a+o*.3,l,`${String(Qe(n.heading)%360).padStart(3,"0")}\xB0`],h:[a+o,l,`${Qe(n.agl/.3048)} ft`]};for(let h in u){let x=ie(`#ih-${h}`);x.setAttribute("x",u[h][0]),x.setAttribute("y",u[h][1]),x.textContent!==u[h][2]&&(x.textContent=u[h][2])}},PM=n=>{ai("#rpm",Qe(n.rotor));let t=jo||Se===2&&We.c.power&&We.s.start<1&&We.s.ground;ai("#scale",t?"Start-up, simulation pacing":`Rotor drawn at 1/${Math.round(Dr)} speed`),t&&ai("#scale",`Start-up, simulation pacing. Drawn at 1/${Math.round(Dr)} speed`);let e=`${Qe(n.perEngine)} hp approx.`;ai("#d-e1",e),ai("#d-e2",e),ai("#d-coll",`${Qe(n.coll)}%`),ai("#d-pitch",`${n.pitch.toFixed(1)}\xB0 approx.`),ai("#d-eng",`${Qe(n.engine)} rpm`),ai("#d-inp",`${Qe(n.input)} rpm`),ai("#d-tail",`${Qe(n.tail)} rpm`),ai("#d-tip",`${Qe(n.tip)} m/s`);for(let i of["#m-e1","#m-e2"])ie(i).style.width=`${ke(n.torque/100)*100}%`;ie("#m-coll").style.width=`${n.coll}%`,ai("#v-s",zn<=.55?`${Qe(n.nr)}% rpm`:`${Qe(n.coll)}%`),ai("#v-x",`${Qe(Xn*100)}%`),(document.activeElement!==ie("#s")||ts||ue.on)&&(ie("#s").value=zn),ie("#explode").value=Xn,Se&&We.draw(Se===2?n:{...n,gear:Sl(n),wow:100*ke(1-n.lift/.93),agl:n.height,climb:0,air:0,heading:0,drift:[0,0]}),bM(n)},Ko=n=>{let t=(n-tf)/1e3;tf=n,Xd++;let e=se<5.2,i=er?0:e?Pg(t,Rh):ke(t,0,.1);if(se+=i,er?jd.push(t):e&&(Rh+=(ke(t,0,.1)-Rh)*.15),document.hidden||t>3||er?Ne.sum=Ne.n=Ne.slow=0:(Ne.age+=t,Ne.sum+=t,Ne.n++),Ne.sum>=.5){if(Ne.fps=Ne.n/Ne.sum,!ef&&Ne.age>1.5&&rn<yi.length-1&&!e&&(Ne.slow=Ne.fps<(Se?AM:Qd)[rn]?Ne.slow+1:0,Ne.slow>=(Ne.fps<15?2:3)&&(rn=Math.min(yi.length-1,rn+(Ne.fps<18?2:1)),Dh(),Ne.age=Ne.slow=0)),rn===yi.length-1&&Ne.age>1&&se>1){let P=Lr;Ne.fps<25?Lr=Math.max(.6,Lr*.88):Ne.fps>38&&(Lr=Math.min(1,Lr*1.08)),Math.abs(Lr-P)>.005&&nf()}Ne.sum=Ne.n=0}if(Qo&&se>Qo&&(Qo=0,Nh(),!sf&&!Kd()&&!Jo.matches?Ih():ws=se),ue.on?wM():Kd()?ws=se:!Qo&&se-ws>pM&&!Jo.matches&&Ih(),ts){let P=ts;zn=P.at(Math.min(se-P.t0,P.dur)),se-P.t0>=P.dur&&(ts=null,P.then?.())}let s=We.io.poll(i);Bl.open&&(Bl.draw(),s.moved&&(ws=se)),Se===2&&We.step(i),LIVE.still||(Th+=i);let r=Se===2?We.read():Se?lr(zn):ym(zn,Th,bn.open);if(In&&se-Dg>.03){Dg=se;let P=Qi&&Se===2&&!r.stop;P?In.level=In.set(r):In.fade(0),!P&&In.live?(In.live=!1,setTimeout(()=>{In.live===!1&&!Qi&&In.ctx.suspend()},900)):In.live=P}let o=(P,B,I,D)=>{P[B]+=(I-P[B])*(1-Math.exp(-i/D)),Math.abs(P[B]-I)<.0015&&(P[B]=I)};o(bn,"xray",Ln.xray,.2),o(bn,"thermal",Ln.thermal,.25),kg(bn,"explode",Xn,i,.55);for(let P in bn.open)kg(bn.open,P,_e===P?1:0,i,_e===P?1.05:.6);Ms=bn.explode;let a=Se?_g:_e?bs[_e].scale:lf.default;if(Dr=Math.abs(Math.log(Dr/a))<.004?a:Dr*(a/Dr)**(1-Math.exp(-i/.35)),!LIVE.still)for(let P in li)li[P]=(li[P]+r[P]/60*Ul*i/Dr)%(Ul*1e3);Se&&(r.disc={a:li.rotor}),o(bn,"fly",Se?1:0,.35);let l=_e==="nose"?1:.25;o(qd,"az",l*26*Math.sin(se*.8),.4),o(qd,"el",l*9*Math.sin(se*.55+1),.4);let c=Wd(Jo.matches||er?5.2:se),f=Jo.matches?0:ke(r.height/1.5)*Cg(se),m=Se===2?0:uh(r),p={x:c.x,y:c.y+m+f*.05*Math.sin(se*1.1),z:c.z,yaw:c.yaw+f*.5*Math.sin(se*.5),pitch:c.pitch,roll:c.roll+f*.6*Math.sin(se*.8)},d=Se===2?We.place():null,g=_e?bs[_e].cam:kn==="hero"&&ae.lay==="tall"?hg:xM(kn),_=se-(_e?Gg:ta),u=ke(1.5/(ae.w/ae.h),1,3.4),h=kl(),x=ae.h/2/Math.tan(g.fov*Math.PI/360),y={sx:((h.l+h.r)/2-ae.w/2)/ae.w,sy:((h.t+h.b)/2-ae.h/2)/ae.h},v;if(_e&&g.fit){let P={...h,t:h.t+44};v=Ss(g,P,0,!1)}else if(_e)v={d:g.d*(ae.h/900)/Math.min(1.15,(h.r-h.l)/1010,(h.b-h.t)/620),sx:0,sy:0};else if(kn==="chase"||kn==="pilot"){let P=Ss(g,h,0,!1);v={...P,d:Math.max(P.d*1.16,14.6*x/(.8*(h.r-h.l)))}}else{if(v=Ss(g,h,0,!1),Xn>.02){let P=Ss(g,h,1,!0);v={d:Nr(v.d,P.d*1.05,Xn),sx:Nr(v.sx,P.sx,Xn),sy:Nr(v.sy,P.sy,Xn)}}Se&&(v={...v,d:v.d*1.2})}let b={az:g.az+dn.az+(d?d.yaw:0)+(_e?0:Ms*(Jo.matches?0:13)*Math.max(0,se-(Ko.ex||se))),el:ke(g.el+dn.el+Ms*9-(g.sink||0)*Nl((Th-1.1)/2.2),-12,88),d:v.d*dn.k*(1-(g.push||0)*Nl(_/4)),fov:g.fov,sx:y.sx+v.sx,sy:y.sy+v.sy};Ms>.02?Ko.ex??=se:Ko.ex&&(Ko.ex=null,Xe.az=g.az+Ig(Xe.az-g.az)),b.az=Xe.az+Ig(b.az-Xe.az);let w=_e?.75:.9;er&&(Object.assign(Xe,b,{vel:{}}),g.t.forEach((P,B)=>{Xe.t[B]=P}));for(let P of["az","el","d","fov","sx","sy"])Og(Xe,P,b[P],i,w);for(let P=0;P<3;P++)Og(Xe.t,P,g.t[P]+(P===1?Ms*Vg:P===0?Ms*(_e?0:.9):0),i,w);let S=d?{...Xe,t:[Xe.t[0]+ke(r.drift[0]*.1,-2,4),Xe.t[1]-ke(r.climb*.12,-.6,.6),Xe.t[2]+ke(r.drift[1]*.1,-2,2)]}:{...Xe,t:[Xe.t[0]-p.x*.86,Xe.t[1]-(p.y-m)*.86,Xe.t[2]-p.z*.86]};d&&kn==="pilot"&&(dn.az=ke(dn.az,-130,130),S.eye={p:g.eye,az:-dn.az,el:-dn.el-6,fov:ke(62*dn.k*Nr(1,1.25,ke(u-1)),28,88)});let M={};if(bn.xray>.02)for(let P of Id)M[P]=bn.xray;else if(_e)for(let P of bs[_e].work)M[P]=bn.open[_e];let E=_e&&ia!=="open"?{sys:_e,hide:ia==="hide"}:null,A=performance.now();if(qe.frame({m:r,ph:li,open:bn.open,explode:Ms,cut:0,xray:bn.xray,thermal:bn.thermal,work:M,slew:qd,seat:!!S.eye,flight:d||p,solo:E,fly:bn.fly,wash:d?We.wash():null,box:d?We.box():null},S),er){let P=performance.now();TM(),Dl.push(Math.max(P-A,performance.now()-P)/1e3)}CM(r,!!S.eye,S),(Xd%yi[rn].every===0||Xd<3)&&PM(r),Ur.length&&_M(r,Nl((_-1)/.5)),Ug.style.opacity=ue.on?1:0,Ug.style.transform=`translate(${ue.pos[0]}px,${ue.pos[1]}px)`;let C=(se-(ue.ring??-9))/.5;Zd.style.opacity=C<1?1-C:0,Zd.style.scale=String(.4+Math.min(1,C)*.8),!window.SIM_SHOWN&&!er&&(Ol(1),_i.classList.add("gone"),setTimeout(()=>_i.remove(),700),window.SIM_SHOWN=!0,dispatchEvent(new Event("simframe"))),requestAnimationFrame(Ko)};document.body.dataset.tab="parts";Nh();Li();Ol(.45,"Warming the shaders");await zg();await gM;{let n=!1,t=im(qe.renderer,qe.composer,qe.scene,qe.camera).catch(()=>{}).then(()=>{n=!0}),e=()=>qe.renderer.info.programs||[];for(;!n;){let i=e(),s=i.filter(r=>r.isReady?.()??!0).length;Ol(.45+.5*(i.length?s/i.length:0)),await Promise.race([t,new Promise(r=>setTimeout(r,60))])}Ol(.95)}window.LIVE={still:!1,st:qe,cam:Xe,act:vi,get T(){return se},get intro(){return{t:Math.min(se,5.2),far:Wd(se).far,dur:5.2}},get tier(){return rn},get fps(){return Ne.fps},get tour(){return ue.on},get s(){return zn},get sys(){return _e},get step(){return ue.i},get explode(){return Ms},get flying(){return Se},get free(){return kl()},get lay(){return ae.lay},box(){let n=[1e9,1e9,-1e9,-1e9];for(let t of qe.craft.hull(Ms)){let e=qe.project(t.applyMatrix4(qe.craft.root.matrixWorld));e&&(n[0]=Math.min(n[0],e[0]),n[1]=Math.min(n[1],e[1]),n[2]=Math.max(n[2],e[0]),n[3]=Math.max(n[3],e[1]))}return n},get busy(){return Kd()},pilot:We,setup:Bl,get sound(){return In},get soundOn(){return Qi}};tf=performance.now();requestAnimationFrame(Ko);{let n=s=>new Promise(r=>setTimeout(r,s)),t=Promise.allSettled([Wg(),document.fonts?.ready]),e=s=>[...s].sort((r,o)=>r-o)[s.length>>1],i=async()=>{jd.length=Dl.length=0;let s=performance.now();for(;Dl.length<8&&!(Dl.length>5&&performance.now()-s>350);)await n(8);return Rh=ke(e(jd.slice(2)),1/250,.1),e(Dl.slice(2))};for(;;){let s=await i(),r=()=>!ef&&rn<yi.length-1&&1/s<Qd[rn];if(r()&&1/s>Qd[rn]*.77&&(s=Math.min(s,await i())),!r())break;rn=Math.min(yi.length-1,rn+(1/s<18?2:1)),await Dh()}await Promise.race([t,n(1500)]),Object.assign(Xe,Yg()),nr.at=-9,er=!1}
