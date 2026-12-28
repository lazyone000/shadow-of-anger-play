(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,te=33777,M=33778,N=33779,P=35840,F=35841,I=35842,ne=35843,re=36196,ie=37492,ae=37496,oe=37488,L=37489,R=37490,se=37491,ce=37808,le=37809,ue=37810,de=37811,fe=37812,pe=37813,me=37814,he=37815,ge=37816,_e=37817,ve=37818,ye=37819,be=37820,xe=37821,Se=36492,Ce=36494,we=36495,Te=36283,Ee=36284,De=36285,Oe=36286,ke=2300,Ae=2301,z=2302,je=2303,Me=2400,Ne=2401,B=2402,Pe=3200,Fe=`srgb`,V=`srgb-linear`,Ie=`linear`,Le=`srgb`,Re=7680,ze=35044,Be=35048,Ve=2e3;function He(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ue(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function We(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ge(){let e=We(`canvas`);return e.style.display=`block`,e}var Ke={};function qe(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Je(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=Je(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Ye(...e){e=Je(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Xe(...e){let t=e.join(` `);t in Ke||(Ke[t]=!0,H(...e))}function Ze(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Qe={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},$e=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},et=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),tt=1234567,nt=Math.PI/180,rt=180/Math.PI;function it(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(et[e&255]+et[e>>8&255]+et[e>>16&255]+et[e>>24&255]+`-`+et[t&255]+et[t>>8&255]+`-`+et[t>>16&15|64]+et[t>>24&255]+`-`+et[n&63|128]+et[n>>8&255]+`-`+et[n>>16&255]+et[n>>24&255]+et[r&255]+et[r>>8&255]+et[r>>16&255]+et[r>>24&255]).toLowerCase()}function at(e,t,n){return Math.max(t,Math.min(n,e))}function ot(e,t){return(e%t+t)%t}function st(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function ct(e,t,n){return e===t?0:(n-e)/(t-e)}function lt(e,t,n){return(1-n)*e+n*t}function ut(e,t,n,r){return lt(e,t,1-Math.exp(-n*r))}function dt(e,t=1){return t-Math.abs(ot(e,t*2)-t)}function ft(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function pt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function mt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function ht(e,t){return e+Math.random()*(t-e)}function gt(e){return e*(.5-Math.random())}function _t(e){e!==void 0&&(tt=e);let t=tt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vt(e){return e*nt}function yt(e){return e*rt}function bt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function xt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function St(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Ct(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:H(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function wt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tt(e,t){if(t.constructor===Float32Array)return e;let n=wt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Et(e,t){if(t.constructor===Float32Array)return e;let n=wt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Dt={DEG2RAD:nt,RAD2DEG:rt,generateUUID:it,clamp:at,euclideanModulo:ot,mapLinear:st,inverseLerp:ct,lerp:lt,damp:ut,pingpong:dt,smoothstep:ft,smootherstep:pt,randInt:mt,randFloat:ht,randFloatSpread:gt,seededRandom:_t,degToRad:vt,radToDeg:yt,isPowerOfTwo:bt,ceilPowerOfTwo:xt,floorPowerOfTwo:St,setQuaternionFromProperEuler:Ct,normalize:Et,denormalize:Tt},Ot=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return At.copy(this).projectOnVector(e),this.sub(At)}reflect(e){return this.sub(At.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},At=new U,jt=new kt,Mt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Xe(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Nt.makeScale(e,t)),this}rotate(e){return Xe(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Nt.makeRotation(-e)),this}translate(e,t){return Xe(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Nt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nt=new Mt,Pt=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ft=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function It(){let e={enabled:!0,workingColorSpace:V,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Rt(e.r),e.g=Rt(e.g),e.b=Rt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=zt(e.r),e.g=zt(e.g),e.b=zt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ie:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[V]:{primaries:t,whitePoint:r,transfer:Ie,toXYZ:Pt,fromXYZ:Ft,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:r,transfer:Le,toXYZ:Pt,fromXYZ:Ft,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),e}var Lt=It();function Rt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function zt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Bt,Vt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bt===void 0&&(Bt=We(`canvas`)),Bt.width=e.width,Bt.height=e.height;let t=Bt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Bt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=We(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Rt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Rt(t[e]/255)*255):t[e]=Rt(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ht=0,Ut=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ht++}),this.uuid=it(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Wt(r[t].image)):e.push(Wt(r[t]))}else e=Wt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Wt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Vt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var Gt=0,Kt=new U,qt=class r extends $e{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gt++}),this.uuid=it(),this.name=``,this.source=new Ut(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kt).x}get height(){return this.source.getSize(Kt).y}get depth(){return this.source.getSize(Kt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null,qt.DEFAULT_MAPPING=300,qt.DEFAULT_ANISOTROPY=1;var Jt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yt=class extends $e{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new qt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ut(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Xt=class extends Yt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Zt=class extends qt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Qt=class extends qt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},$t=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/en.setFromMatrixColumn(e,0).length(),i=1/en.setFromMatrixColumn(e,1).length(),a=1/en.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nn,e,rn)}lookAt(e,t,n){let r=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),an.crossVectors(n,sn),an.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),an.crossVectors(n,sn)),an.normalize(),on.crossVectors(sn,an),r[0]=an.x,r[4]=on.x,r[8]=sn.x,r[1]=an.y,r[5]=on.y,r[9]=sn.y,r[2]=an.z,r[6]=on.z,r[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],te=r[3],M=r[7],N=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*N,i[12]=a*w+o*O+s*j+c*P,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*N,i[13]=l*w+u*O+d*j+f*P,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*N,i[14]=p*w+m*O+h*j+g*P,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*N,i[15]=_*w+v*O+y*j+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=en.set(r[0],r[1],r[2]).length(),o=en.set(r[4],r[5],r[6]).length(),s=en.set(r[8],r[9],r[10]).length();i<0&&(a=-a),tn.copy(this);let c=1/a,l=1/o,u=1/s;return tn.elements[0]*=c,tn.elements[1]*=c,tn.elements[2]*=c,tn.elements[4]*=l,tn.elements[5]*=l,tn.elements[6]*=l,tn.elements[8]*=u,tn.elements[9]*=u,tn.elements[10]*=u,t.setFromRotationMatrix(tn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ve,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ve,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},en=new U,tn=new $t,nn=new U(0,0,0),rn=new U(1,1,1),an=new U,on=new U,sn=new U,cn=new $t,ln=new kt,un=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-at(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(at(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(at(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ln.setFromEuler(this),this.setFromQuaternion(ln,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER=`XYZ`;var dn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},fn=0,pn=new U,mn=new kt,hn=new $t,gn=new U,_n=new U,vn=new U,yn=new kt,bn=new U(1,0,0),xn=new U(0,1,0),Sn=new U(0,0,1),Cn={type:`added`},wn={type:`removed`},Tn={type:`childadded`,child:null},En={type:`childremoved`,child:null},Dn=class e extends $e{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fn++}),this.uuid=it(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new un,r=new kt,i=new U(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $t},normalMatrix:{value:new Mt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mn.setFromAxisAngle(e,t),this.quaternion.multiply(mn),this}rotateOnWorldAxis(e,t){return mn.setFromAxisAngle(e,t),this.quaternion.premultiply(mn),this}rotateX(e){return this.rotateOnAxis(bn,e)}rotateY(e){return this.rotateOnAxis(xn,e)}rotateZ(e){return this.rotateOnAxis(Sn,e)}translateOnAxis(e,t){return pn.copy(e).applyQuaternion(this.quaternion),this.position.add(pn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bn,e)}translateY(e){return this.translateOnAxis(xn,e)}translateZ(e){return this.translateOnAxis(Sn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gn.copy(e):gn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),_n.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hn.lookAt(_n,gn,this.up):hn.lookAt(gn,_n,this.up),this.quaternion.setFromRotationMatrix(hn),r&&(hn.extractRotation(r.matrixWorld),mn.setFromRotationMatrix(hn),this.quaternion.premultiply(mn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(Ye(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cn),Tn.child=e,this.dispatchEvent(Tn),Tn.child=null):Ye(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wn),En.child=e,this.dispatchEvent(En),En.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cn),Tn.child=e,this.dispatchEvent(Tn),Tn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_n,e,vn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_n,yn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Dn.DEFAULT_UP=new U(0,1,0),Dn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=class extends Dn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},kn={type:`move`},An=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new On;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},jn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Mn={h:0,s:0,l:0},Nn={h:0,s:0,l:0};function Pn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Fn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Fe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Lt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Lt.workingColorSpace){if(e=ot(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Pn(i,r,e+1/3),this.g=Pn(i,r,e),this.b=Pn(i,r,e-1/3)}return Lt.colorSpaceToWorking(this,r),this}setStyle(e,t=Fe){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Fe){let n=jn[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rt(e.r),this.g=Rt(e.g),this.b=Rt(e.b),this}copyLinearToSRGB(e){return this.r=zt(e.r),this.g=zt(e.g),this.b=zt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Fe){return Lt.workingToColorSpace(In.copy(this),e),Math.round(at(In.r*255,0,255))*65536+Math.round(at(In.g*255,0,255))*256+Math.round(at(In.b*255,0,255))}getHexString(e=Fe){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.workingToColorSpace(In.copy(this),t);let n=In.r,r=In.g,i=In.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Lt.workingColorSpace){return Lt.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=Fe){Lt.workingToColorSpace(In.copy(this),e);let t=In.r,n=In.g,r=In.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Mn),this.setHSL(Mn.h+e,Mn.s+t,Mn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mn),e.getHSL(Nn);let n=lt(Mn.h,Nn.h,t),r=lt(Mn.s,Nn.s,t),i=lt(Mn.l,Nn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new Fn;Fn.NAMES=jn;var Ln=class extends Dn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Rn=new U,zn=new U,Bn=new U,Vn=new U,Hn=new U,Un=new U,Wn=new U,Gn=new U,Kn=new U,qn=new U,Jn=new Jt,Yn=new Jt,Xn=new Jt,Zn=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Rn.subVectors(e,t),r.cross(Rn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Rn.subVectors(r,t),zn.subVectors(n,t),Bn.subVectors(e,t);let a=Rn.dot(Rn),o=Rn.dot(zn),s=Rn.dot(Bn),c=zn.dot(zn),l=zn.dot(Bn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Vn)!==null&&Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Vn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Vn.x),s.addScaledVector(a,Vn.y),s.addScaledVector(o,Vn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Jn.setScalar(0),Yn.setScalar(0),Xn.setScalar(0),Jn.fromBufferAttribute(e,t),Yn.fromBufferAttribute(e,n),Xn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Jn,i.x),a.addScaledVector(Yn,i.y),a.addScaledVector(Xn,i.z),a}static isFrontFacing(e,t,n,r){return Rn.subVectors(n,t),zn.subVectors(e,t),Rn.cross(zn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),Rn.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Hn.subVectors(r,n),Un.subVectors(i,n),Gn.subVectors(e,n);let s=Hn.dot(Gn),c=Un.dot(Gn);if(s<=0&&c<=0)return t.copy(n);Kn.subVectors(e,r);let l=Hn.dot(Kn),u=Un.dot(Kn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Hn,a);qn.subVectors(e,i);let f=Hn.dot(qn),p=Un.dot(qn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Un,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Wn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Wn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Hn,a).addScaledVector(Un,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(er.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(er.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=er.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,er):er.fromBufferAttribute(r,t),er.applyMatrix4(e.matrixWorld),this.expandByPoint(er);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),tr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),tr.copy(e.boundingBox)),tr.applyMatrix4(e.matrixWorld),this.union(tr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,er),er.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cr),lr.subVectors(this.max,cr),nr.subVectors(e.a,cr),rr.subVectors(e.b,cr),ir.subVectors(e.c,cr),ar.subVectors(rr,nr),or.subVectors(ir,rr),sr.subVectors(nr,ir);let t=[0,-ar.z,ar.y,0,-or.z,or.y,0,-sr.z,sr.y,ar.z,0,-ar.x,or.z,0,-or.x,sr.z,0,-sr.x,-ar.y,ar.x,0,-or.y,or.x,0,-sr.y,sr.x,0];return!fr(t,nr,rr,ir,lr)||(t=[1,0,0,0,1,0,0,0,1],!fr(t,nr,rr,ir,lr))?!1:(ur.crossVectors(ar,or),t=[ur.x,ur.y,ur.z],fr(t,nr,rr,ir,lr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,er).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(er).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$n=[new U,new U,new U,new U,new U,new U,new U,new U],er=new U,tr=new Qn,nr=new U,rr=new U,ir=new U,ar=new U,or=new U,sr=new U,cr=new U,lr=new U,ur=new U,dr=new U;function fr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){dr.fromArray(e,a);let o=i.x*Math.abs(dr.x)+i.y*Math.abs(dr.y)+i.z*Math.abs(dr.z),s=t.dot(dr),c=n.dot(dr),l=r.dot(dr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var pr=new U,mr=new Ot,hr=0,gr=class extends $e{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ze,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:wt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.applyMatrix3(e),this.setXY(t,mr.x,mr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyMatrix3(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyMatrix4(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyNormalMatrix(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.transformDirection(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Tt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Et(e,this.array):Math.round(e*t)}},_r=class extends gr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},vr=class extends gr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},W=class extends gr{constructor(e,t,n){super(new Float32Array(e),t,n)}},yr=new Qn,br=new U,xr=new U,Sr=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?yr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;br.subVectors(e,this.center);let t=br.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(br,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(br.copy(e.center).add(xr)),this.expandByPoint(br.copy(e.center).sub(xr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Cr=0,wr=new $t,Tr=new Dn,Er=new U,Dr=new Qn,Or=new Qn,kr=new U,Ar=class e extends $e{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cr++}),this.uuid=it(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(He(e)?vr:_r)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Mt().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wr.makeRotationFromQuaternion(e),this.applyMatrix4(wr),this}rotateX(e){return wr.makeRotationX(e),this.applyMatrix4(wr),this}rotateY(e){return wr.makeRotationY(e),this.applyMatrix4(wr),this}rotateZ(e){return wr.makeRotationZ(e),this.applyMatrix4(wr),this}translate(e,t,n){return wr.makeTranslation(e,t,n),this.applyMatrix4(wr),this}scale(e,t,n){return wr.makeScale(e,t,n),this.applyMatrix4(wr),this}lookAt(e){return Tr.lookAt(e),Tr.updateMatrix(),this.applyMatrix4(Tr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new W(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Ye(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Dr.setFromBufferAttribute(n),this.morphTargetsRelative?(kr.addVectors(this.boundingBox.min,Dr.min),this.boundingBox.expandByPoint(kr),kr.addVectors(this.boundingBox.max,Dr.max),this.boundingBox.expandByPoint(kr)):(this.boundingBox.expandByPoint(Dr.min),this.boundingBox.expandByPoint(Dr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Ye(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(Dr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Or.setFromBufferAttribute(n),this.morphTargetsRelative?(kr.addVectors(Dr.min,Or.min),Dr.expandByPoint(kr),kr.addVectors(Dr.max,Or.max),Dr.expandByPoint(kr)):(Dr.expandByPoint(Or.min),Dr.expandByPoint(Or.max))}Dr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)kr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(kr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)kr.fromBufferAttribute(a,t),o&&(Er.fromBufferAttribute(e,t),kr.add(Er)),r=Math.max(r,n.distanceToSquared(kr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ye(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new gr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new Ot,p=new Ot,m=new Ot,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new gr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kr.fromBufferAttribute(e,t),kr.normalize(),e.setXYZ(t,kr.x,kr.y,kr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new gr(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},jr=new U,Mr=new U,Nr=new Mt,Pr=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=jr.subVectors(n,t).cross(Mr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(jr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Nr.getNormalMatrix(e),r=this.coplanarPoint(jr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Fr=0,Ir=class extends $e{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fr++}),this.uuid=it(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fn(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Re,this.stencilZFail=Re,this.stencilZPass=Re,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Pr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new Ot().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ot().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Lr=new U,Rr=new U,zr=new U,Br=new U,Vr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Lr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Lr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Lr.copy(this.origin).addScaledVector(this.direction,t),Lr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Rr.copy(e).add(t).multiplyScalar(.5),zr.copy(t).sub(e).normalize(),Br.copy(this.origin).sub(Rr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(zr),o=Br.dot(this.direction),s=-Br.dot(zr),c=Br.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Rr).addScaledVector(zr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Lr.subVectors(e.center,this.origin);let n=Lr.dot(this.direction),r=Lr.dot(Lr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Lr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let M=S/w,N=C/w,P=1/w,F=T-M*D,I=E-N*D,ne=O-M*A,re=k-N*A,ie=ee-M*te,ae=j-N*te,oe=ie*re-ae*ne,L=F*ae-I*ie,R=ne*I-re*F;if(r){if(oe<0||L<0||R<0)return null}else if((oe<0||L<0||R<0)&&(oe>0||L>0||R>0))return null;let se=oe+L+R;if(se===0)return null;let ce=P*(oe*D+L*A+R*te);return(se>0?ce<0:ce>0)?null:this.at(ce/se,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hr=class extends Ir{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Fn(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ur=new $t,Wr=new Vr,Gr=new Sr,Kr=new U,qr=new U,Jr=new U,Yr=new U,Xr=new U,Zr=new U,Qr=new U,$r=new U,G=class extends Dn{constructor(e=new Ar,t=new Hr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Zr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Xr.fromBufferAttribute(s,e),a?Zr.addScaledVector(Xr,r):Zr.addScaledVector(Xr.sub(t),r))}t.add(Zr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(i),Wr.copy(e.ray).recast(e.near),Gr.containsPoint(Wr.origin)===!1&&(Wr.intersectSphere(Gr,Kr)===null||Wr.origin.distanceToSquared(Kr)>(e.far-e.near)**2)||(Ur.copy(i).invert(),Wr.copy(e.ray).applyMatrix4(Ur),(n.boundingBox===null||Wr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Wr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=ti(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=ti(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=ti(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=ti(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ei(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;$r.copy(s),$r.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo($r);return l<n.near||l>n.far?null:{distance:l,point:$r.clone(),object:e}}function ti(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,qr),e.getVertexPosition(c,Jr),e.getVertexPosition(l,Yr);let u=ei(e,t,n,r,qr,Jr,Yr,Qr);if(u){let e=new U;Zn.getBarycoord(Qr,qr,Jr,Yr,e),i&&(u.uv=Zn.getInterpolatedAttribute(i,s,c,l,e,new Ot)),a&&(u.uv1=Zn.getInterpolatedAttribute(a,s,c,l,e,new Ot)),o&&(u.normal=Zn.getInterpolatedAttribute(o,s,c,l,e,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new U,materialIndex:0};Zn.getNormal(qr,Jr,Yr,t.normal),u.face=t,u.barycoord=e}return u}var ni=class extends qt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ri=class extends gr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ii=new $t,ai=new $t,oi=[],si=new Qn,ci=new $t,li=new G,ui=new Sr,di=class extends G{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ri(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ci)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ii),si.copy(e.boundingBox).applyMatrix4(ii),this.boundingBox.union(si)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ii),ui.copy(e.boundingSphere).applyMatrix4(ii),this.boundingSphere.union(ui)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(li.geometry=this.geometry,li.material=this.material,li.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ui.copy(this.boundingSphere),ui.applyMatrix4(n),e.ray.intersectsSphere(ui)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ii),ai.multiplyMatrices(n,ii),li.matrixWorld=ai,li.raycast(e,oi);for(let e=0,n=oi.length;e<n;e++){let n=oi[e];n.instanceId=i,n.object=this,t.push(n)}oi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ri(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ni(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fi=new Sr,pi=new Ot(.5,.5),mi=new U,hi=class{constructor(e=new Pr,t=new Pr,n=new Pr,r=new Pr,i=new Pr,a=new Pr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ve,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(e){return fi.center.set(0,0,0),fi.radius=.7071067811865476+pi.distanceTo(e.center),fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(mi.x=r.normal.x>0?e.max.x:e.min.x,mi.y=r.normal.y>0?e.max.y:e.min.y,mi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(mi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gi=new $t,_i=class e{constructor(){this.coordinateSystem=Ve,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];gi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new hi),n[e].setFromProjectionMatrix(gi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new hi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},vi=class extends Ir{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Fn(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},yi=new U,bi=new U,xi=new $t,Si=new Vr,Ci=new Sr,wi=new U,Ti=new U,Ei=class extends Dn{constructor(e=new Ar,t=new vi){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)yi.fromBufferAttribute(t,e-1),bi.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=yi.distanceTo(bi);e.setAttribute(`lineDistance`,new W(n,1))}else H(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ci.copy(n.boundingSphere),Ci.applyMatrix4(r),Ci.radius+=i,e.ray.intersectsSphere(Ci)===!1)return;xi.copy(r).invert(),Si.copy(e.ray).applyMatrix4(xi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Di(this,e,Si,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Di(this,e,Si,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Di(this,e,Si,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Di(this,e,Si,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Di(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(yi.fromBufferAttribute(s,i),bi.fromBufferAttribute(s,a),n.distanceSqToSegment(yi,bi,wi,Ti)>r)return;wi.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(wi);if(!(c<t.near||c>t.far))return{distance:c,point:Ti.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Oi=new U,ki=new U,Ai=class extends Ei{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Oi.fromBufferAttribute(t,e),ki.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Oi.distanceTo(ki);e.setAttribute(`lineDistance`,new W(n,1))}else H(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},ji=class extends Ir{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Fn(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mi=new $t,Ni=new Vr,Pi=new Sr,Fi=new U,Ii=class extends Dn{constructor(e=new Ar,t=new ji){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pi.copy(n.boundingSphere),Pi.applyMatrix4(r),Pi.radius+=i,e.ray.intersectsSphere(Pi)===!1)return;Mi.copy(r).invert(),Ni.copy(e.ray).applyMatrix4(Mi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Fi.fromBufferAttribute(l,n),Li(Fi,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Fi.fromBufferAttribute(l,a),Li(Fi,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Li(e,t,n,r,i,a,o){let s=Ni.distanceSqToPoint(e);if(s<n){let n=new U;Ni.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ri=class extends qt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zi=class extends qt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bi=class extends qt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ut(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Vi=class extends Bi{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Hi=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ui=class e extends Ar{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new W(c,3)),this.setAttribute(`normal`,new W(l,3)),this.setAttribute(`uv`,new W(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Wi=class e extends Ar{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new Ot;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new W(a,3)),this.setAttribute(`normal`,new W(o,3)),this.setAttribute(`uv`,new W(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Gi=class e extends Ar{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new W(u,3)),this.setAttribute(`normal`,new W(d,3)),this.setAttribute(`uv`,new W(f,2));function _(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new Ot,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ki=class e extends Ar{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new W(i,3)),this.setAttribute(`normal`,new W(i.slice(),3)),this.setAttribute(`uv`,new W(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new U,t=new U,n=new U,r=new U,o=new Ot,s=new Ot,c=new Ot;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},qi=class e extends Ki{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ji=class e extends Ar{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Yi=class e extends Ar{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new Ot;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new W(s,3)),this.setAttribute(`normal`,new W(c,3)),this.setAttribute(`uv`,new W(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Xi=class e extends Ar{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new W(c,3)),this.setAttribute(`normal`,new W(l,3)),this.setAttribute(`uv`,new W(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Zi(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if($i(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if($i(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Qi(e){let t={};for(let n=0;n<e.length;n++){let r=Zi(e[n]);for(let e in r)t[e]=r[e]}return t}function $i(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ea(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ta(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Lt.workingColorSpace}var na={clone:Zi,merge:Qi},ra=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ia=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,aa=class extends Ir{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ra,this.fragmentShader=ia,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zi(e.uniforms),this.uniformsGroups=ea(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Fn().setHex(r.value);break;case`v2`:this.uniforms[n].value=new Ot().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Jt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Mt().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new $t().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},oa=class extends aa{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},sa=class extends Ir{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Fn(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ca=class extends Ir{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Pe,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},la=class extends Ir{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ua(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function da(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var fa=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},pa=class extends fa{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Me,endingEnd:Me}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ne:i=e,o=2*t-n;break;case B:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ne:a=e,s=2*n-t;break;case B:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ma=class extends fa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ha=class extends fa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ga=class extends fa{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ya(n,t,g,y,r);i[p]=_a(x,o,_,b,m)}return i}};function _a(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function va(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ya(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=_a(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=va(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ba=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ua(t,this.TimeBufferType),this.values=ua(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ua(e.times,Array),values:ua(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),da(e.settings)&&(n.settings={inTangents:ua(e.settings.inTangents,Array),outTangents:ua(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ga(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ke:t=this.InterpolantFactoryMethodDiscrete;break;case Ae:t=this.InterpolantFactoryMethodLinear;break;case z:t=this.InterpolantFactoryMethodSmooth;break;case je:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ke;case this.InterpolantFactoryMethodLinear:return Ae;case this.InterpolantFactoryMethodSmooth:return z;case this.InterpolantFactoryMethodBezier:return je}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;da(this.settings)&&(xa(this.settings.inTangents,e),xa(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;da(this.settings)&&(Sa(this.settings.inTangents,e),Sa(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(Ye(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){Ye(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){Ye(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ue(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){Ye(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===z,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,da(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function xa(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Sa(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ba.prototype.ValueTypeName=``,ba.prototype.TimeBufferType=Float32Array,ba.prototype.ValueBufferType=Float32Array,ba.prototype.DefaultInterpolation=Ae;var Ca=class extends ba{constructor(e,t,n){super(e,t,n)}};Ca.prototype.ValueTypeName=`bool`,Ca.prototype.ValueBufferType=Array,Ca.prototype.DefaultInterpolation=ke,Ca.prototype.InterpolantFactoryMethodLinear=void 0,Ca.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends ba{constructor(e,t,n,r){super(e,t,n,r)}};wa.prototype.ValueTypeName=`color`;var Ta=class extends ba{constructor(e,t,n,r){super(e,t,n,r)}};Ta.prototype.ValueTypeName=`number`;var Ea=class extends fa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)kt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Da=class extends ba{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ea(this.times,this.values,this.getValueSize(),e)}};Da.prototype.ValueTypeName=`quaternion`,Da.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends ba{constructor(e,t,n){super(e,t,n)}};Oa.prototype.ValueTypeName=`string`,Oa.prototype.ValueBufferType=Array,Oa.prototype.DefaultInterpolation=ke,Oa.prototype.InterpolantFactoryMethodLinear=void 0,Oa.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends ba{constructor(e,t,n,r){super(e,t,n,r)}};ka.prototype.ValueTypeName=`vector`;var Aa=class extends Dn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Fn(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ja=new $t,Ma=new U,Na=new U,Pa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hi,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ma.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ma),Na.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Na),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ja.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ja,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ja)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fa=new U,Ia=new kt,La=new U,Ra=class extends Dn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Ve,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fa,Ia,La),La.x===1&&La.y===1&&La.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Ia,La.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Fa,Ia,La),La.x===1&&La.y===1&&La.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Ia,La.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},za=new U,Ba=new Ot,Va=new Ot,Ha=class extends Ra{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rt*2*Math.atan(Math.tan(nt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){za.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(za.x,za.y).multiplyScalar(-e/za.z),za.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(za.x,za.y).multiplyScalar(-e/za.z)}getViewSize(e,t){return this.getViewBounds(e,Ba,Va),t.subVectors(Va,Ba)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ua=class extends Pa{constructor(){super(new Ha(90,1,.5,500)),this.isPointLightShadow=!0}},Wa=class extends Aa{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Ua}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ga=class extends Ra{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ka=class extends Pa{constructor(){super(new Ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qa=class extends Aa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.shadow=new Ka}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ja=class extends Aa{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},Ya=-90,Xa=1,Za=class extends Dn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ha(Ya,Xa,e,t);r.layers=this.layers,this.add(r);let i=new Ha(Ya,Xa,e,t);i.layers=this.layers,this.add(i);let a=new Ha(Ya,Xa,e,t);a.layers=this.layers,this.add(a);let o=new Ha(Ya,Xa,e,t);o.layers=this.layers,this.add(o);let s=new Ha(Ya,Xa,e,t);s.layers=this.layers,this.add(s);let c=new Ha(Ya,Xa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Qa=class extends Ha{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},$a=`\\[\\]\\.:\\/`,eo=RegExp(`[\\[\\]\\.:\\/]`,`g`),to=`[^\\[\\]\\.:\\/]`,no=`[^`+$a.replace(`\\.`,``)+`]`,ro=`((?:WC+[\\/:])*)`.replace(`WC`,to),io=`(WCOD+)?`.replace(`WCOD`,no),ao=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,to),oo=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,to),so=RegExp(`^`+ro+io+ao+oo+`$`),co=[`material`,`materials`,`bones`,`map`],lo=class{constructor(e,t,n){let r=n||uo.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},uo=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(eo,``)}static parseTrackName(e){let t=so.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);co.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){Ye(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){Ye(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){Ye(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){Ye(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){Ye(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){Ye(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){Ye(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){Ye(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){Ye(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){Ye(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};uo.Composite=lo,uo.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},uo.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},uo.prototype.GetterByBindingType=[uo.prototype._getValue_direct,uo.prototype._getValue_array,uo.prototype._getValue_arrayElement,uo.prototype._getValue_toArray],uo.prototype.SetterByBindingTypeAndVersioning=[[uo.prototype._setValue_direct,uo.prototype._setValue_direct_setNeedsUpdate,uo.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[uo.prototype._setValue_array,uo.prototype._setValue_array_setNeedsUpdate,uo.prototype._setValue_array_setMatrixWorldNeedsUpdate],[uo.prototype._setValue_arrayElement,uo.prototype._setValue_arrayElement_setNeedsUpdate,uo.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[uo.prototype._setValue_fromArray,uo.prototype._setValue_fromArray_setNeedsUpdate,uo.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function fo(e,t,n,r){let i=po(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case j:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case F:case ne:return Math.max(e,16)*Math.max(t,8)/4;case P:case I:return Math.max(e,8)*Math.max(t,8)/2;case re:case ie:case oe:case L:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ae:case R:case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case le:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ue:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case de:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case pe:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ge:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case be:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case xe:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Se:case Ce:case we:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Te:case Ee:return Math.ceil(e/4)*Math.ceil(t/4)*8;case De:case Oe:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function po(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function mo(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ho(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var go={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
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
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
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
				#ifdef ENVMAP_TYPE_PMREM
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
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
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
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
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
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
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
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`},K={common:{diffuse:{value:new Fn(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fn(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Fn(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new Fn(0xffffff)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},_o={basic:{uniforms:Qi([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:go.meshbasic_vert,fragmentShader:go.meshbasic_frag},lambert:{uniforms:Qi([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new Fn(0)},envMapIntensity:{value:1}}]),vertexShader:go.meshlambert_vert,fragmentShader:go.meshlambert_frag},phong:{uniforms:Qi([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new Fn(0)},specular:{value:new Fn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:go.meshphong_vert,fragmentShader:go.meshphong_frag},standard:{uniforms:Qi([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new Fn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:go.meshphysical_vert,fragmentShader:go.meshphysical_frag},toon:{uniforms:Qi([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new Fn(0)}}]),vertexShader:go.meshtoon_vert,fragmentShader:go.meshtoon_frag},matcap:{uniforms:Qi([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:go.meshmatcap_vert,fragmentShader:go.meshmatcap_frag},points:{uniforms:Qi([K.points,K.fog]),vertexShader:go.points_vert,fragmentShader:go.points_frag},dashed:{uniforms:Qi([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:go.linedashed_vert,fragmentShader:go.linedashed_frag},depth:{uniforms:Qi([K.common,K.displacementmap]),vertexShader:go.depth_vert,fragmentShader:go.depth_frag},normal:{uniforms:Qi([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:go.meshnormal_vert,fragmentShader:go.meshnormal_frag},sprite:{uniforms:Qi([K.sprite,K.fog]),vertexShader:go.sprite_vert,fragmentShader:go.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:go.background_vert,fragmentShader:go.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:go.backgroundCube_vert,fragmentShader:go.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:go.cube_vert,fragmentShader:go.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:go.equirect_vert,fragmentShader:go.equirect_frag},distance:{uniforms:Qi([K.common,K.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:go.distance_vert,fragmentShader:go.distance_frag},shadow:{uniforms:Qi([K.lights,K.fog,{color:{value:new Fn(0)},opacity:{value:1}}]),vertexShader:go.shadow_vert,fragmentShader:go.shadow_frag}};_o.physical={uniforms:Qi([_o.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new Fn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new Fn(0)},specularColor:{value:new Fn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:go.meshphysical_vert,fragmentShader:go.meshphysical_frag};var vo={r:0,b:0,g:0},yo=new $t,bo=new Mt;bo.set(-1,0,0,0,1,0,0,0,1);function xo(e,t,n,r,i,a){let o=new Fn(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new G(new Ui(1,1,1),new aa({name:`BackgroundCubeMaterial`,uniforms:Zi(_o.backgroundCube.uniforms),vertexShader:_o.backgroundCube.vertexShader,fragmentShader:_o.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(yo.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(bo),l.material.toneMapped=Lt.getTransfer(i.colorSpace)!==Le,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new G(new Ji(2,2),new aa({name:`BackgroundMaterial`,uniforms:Zi(_o.background.uniforms),vertexShader:_o.background.vertexShader,fragmentShader:_o.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Lt.getTransfer(i.colorSpace)!==Le,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(vo,ta(e)),n.buffers.color.setClear(vo.r,vo.g,vo.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function So(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Co(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function wo(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(H(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function To(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Pr,s=new Mt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Eo=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ri(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ui(5,5,5),i=new aa({name:`CubemapFromEquirect`,uniforms:Zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new G(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new Za(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Do=256,Oo=3,ko=20,Ao=256,jo=16,Mo=3,No=new U,Po=new Fn,Fo=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Za(1,10,null),this._boxMesh=new G(new Ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=No}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Po));let h=new Za(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ho(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Do,St(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Do:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Io(e,!1,!1),n=Math.log2(e)-Oo;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Io(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ho()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vo()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ro(),this._integrationMaterial=zo());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/jo);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Mo)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ao*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Bo());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Io(e,t,n){return new Eo(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:V,depthBuffer:n})}function Lo(e,t,n){return new aa({name:e,uniforms:t,vertexShader:go.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Ro(){return Lo(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ao}u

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
	`)}function zo(){return Lo(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jo}},`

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
	`)}function Bo(){return Lo(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ko}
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
	`)}function Vo(){return Lo(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Ho(){return Lo(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Uo(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Eo(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Fo(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Fo(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Wo(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Xe(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Go(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?vr:_r)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Ko(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function qo(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Ye(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Jo(e,t,n){let r=new WeakMap,i=new Jt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new Zt(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new Ot(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Yo(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Xo={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Zo(e,t,n,r,i,a){let o=new Xt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Ar;u.setAttribute(`position`,new W([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new W([0,2,0,0,2,0],2));let d=new oa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new G(u,d),p=new Ga(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Xt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new Xt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Bi(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Lt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Xo[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Qo=new qt,$o=new Bi(1,1),es=new Vi(1),ts=new Zt,ns=new Qt,rs=new Ri,is=[],as=[],os=new Float32Array(16),ss=new Float32Array(9),cs=new Float32Array(4);function ls(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=is[i];if(a===void 0&&(a=new Float32Array(i),is[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function us(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ds(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function fs(e,t){let n=as[t];n===void 0&&(n=new Int32Array(t),as[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ps(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ms(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(us(n,t))return;e.uniform2fv(this.addr,t),ds(n,t)}}function hs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(us(n,t))return;e.uniform3fv(this.addr,t),ds(n,t)}}function gs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(us(n,t))return;e.uniform4fv(this.addr,t),ds(n,t)}}function _s(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(us(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ds(n,t)}else{if(us(n,r))return;cs.set(r),e.uniformMatrix2fv(this.addr,!1,cs),ds(n,r)}}function vs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(us(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ds(n,t)}else{if(us(n,r))return;ss.set(r),e.uniformMatrix3fv(this.addr,!1,ss),ds(n,r)}}function ys(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(us(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ds(n,t)}else{if(us(n,r))return;os.set(r),e.uniformMatrix4fv(this.addr,!1,os),ds(n,r)}}function bs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function xs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(us(n,t))return;e.uniform2iv(this.addr,t),ds(n,t)}}function Ss(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(us(n,t))return;e.uniform3iv(this.addr,t),ds(n,t)}}function Cs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(us(n,t))return;e.uniform4iv(this.addr,t),ds(n,t)}}function ws(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Ts(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(us(n,t))return;e.uniform2uiv(this.addr,t),ds(n,t)}}function Es(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(us(n,t))return;e.uniform3uiv(this.addr,t),ds(n,t)}}function Ds(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(us(n,t))return;e.uniform4uiv(this.addr,t),ds(n,t)}}function Os(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ks(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Os($o):Qo,n.setTexture2D(t||a,i)}function As(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ns,i)}function js(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Os(es):rs,n.setTextureCube(t||a,i)}function Ms(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ts,i)}function Ns(e){switch(e){case 5126:return ps;case 35664:return ms;case 35665:return hs;case 35666:return gs;case 35674:return _s;case 35675:return vs;case 35676:return ys;case 5124:case 35670:return bs;case 35667:case 35671:return xs;case 35668:case 35672:return Ss;case 35669:case 35673:return Cs;case 5125:return ws;case 36294:return Ts;case 36295:return Es;case 36296:return Ds;case 35678:case 36198:case 36298:case 36306:case 35682:return ks;case 35679:case 36299:case 36307:return As;case 35680:case 36300:case 36308:case 36293:return js;case 36289:case 36303:case 36311:case 36292:return Ms}}function Ps(e,t){e.uniform1fv(this.addr,t)}function Fs(e,t){let n=ls(t,this.size,2);e.uniform2fv(this.addr,n)}function Is(e,t){let n=ls(t,this.size,3);e.uniform3fv(this.addr,n)}function Ls(e,t){let n=ls(t,this.size,4);e.uniform4fv(this.addr,n)}function Rs(e,t){let n=ls(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function zs(e,t){let n=ls(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Bs(e,t){let n=ls(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Vs(e,t){e.uniform1iv(this.addr,t)}function Hs(e,t){e.uniform2iv(this.addr,t)}function Us(e,t){e.uniform3iv(this.addr,t)}function Ws(e,t){e.uniform4iv(this.addr,t)}function Gs(e,t){e.uniform1uiv(this.addr,t)}function Ks(e,t){e.uniform2uiv(this.addr,t)}function qs(e,t){e.uniform3uiv(this.addr,t)}function Js(e,t){e.uniform4uiv(this.addr,t)}function Ys(e,t,n){let r=this.cache,i=t.length,a=fs(n,i);us(r,a)||(e.uniform1iv(this.addr,a),ds(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Os($o):Qo;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Xs(e,t,n){let r=this.cache,i=t.length,a=fs(n,i);us(r,a)||(e.uniform1iv(this.addr,a),ds(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ns,a[e])}function Zs(e,t,n){let r=this.cache,i=t.length,a=fs(n,i);us(r,a)||(e.uniform1iv(this.addr,a),ds(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Os(es):rs;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Qs(e,t,n){let r=this.cache,i=t.length,a=fs(n,i);us(r,a)||(e.uniform1iv(this.addr,a),ds(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ts,a[e])}function $s(e){switch(e){case 5126:return Ps;case 35664:return Fs;case 35665:return Is;case 35666:return Ls;case 35674:return Rs;case 35675:return zs;case 35676:return Bs;case 5124:case 35670:return Vs;case 35667:case 35671:return Hs;case 35668:case 35672:return Us;case 35669:case 35673:return Ws;case 5125:return Gs;case 36294:return Ks;case 36295:return qs;case 36296:return Js;case 35678:case 36198:case 36298:case 36306:case 35682:return Ys;case 35679:case 36299:case 36307:return Xs;case 35680:case 36300:case 36308:case 36293:return Zs;case 36289:case 36303:case 36311:case 36292:return Qs}}var ec=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ns(t.type)}},tc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$s(t.type)}},nc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},rc=/(\w+)(\])?(\[|\.)?/g;function ic(e,t){e.seq.push(t),e.map[t.id]=t}function ac(e,t,n){let r=e.name,i=r.length;for(rc.lastIndex=0;;){let a=rc.exec(r),o=rc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ic(n,l===void 0?new ec(s,e,t):new tc(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new nc(s),ic(n,e)),n=e}}}var oc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ac(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function sc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var cc=37297,lc=0;function uc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var dc=new Mt;function fc(e){Lt._getMatrix(dc,Lt.workingColorSpace,e);let t=`mat3( ${dc.elements.map(e=>e.toFixed(4))} )`;switch(Lt.getTransfer(e)){case Ie:return[t,`LinearTransferOETF`];case Le:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function pc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+uc(e.getShaderSource(t),r)}return i}function mc(e,t){let n=fc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var hc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function gc(e,t){let n=hc[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var _c=new U;function vc(){return Lt.getLuminanceCoefficients(_c),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${_c.x.toFixed(4)}, ${_c.y.toFixed(4)}, ${_c.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function yc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Sc).join(`
`)}function bc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function xc(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Sc(e){return e!==``}function Cc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Tc=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ec(e){return e.replace(Tc,Dc)}function Dc(e,t){let n=go[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Ec(n)}var Oc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kc(e){return e.replace(Oc,Ac)}function Ac(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function jc(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Mc={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Nc(e){return Mc[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Pc={302:`ENVMAP_MODE_REFRACTION`};function Fc(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Pc[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Ic={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Lc(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Ic[e.combine]||`ENVMAP_BLENDING_NONE`}function Rc(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Nc(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Fc(n),d=Lc(n),f=yc(n),p=bc(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Sc).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Sc).join(`
`),g.length>0&&(g+=`
`)):(h=[jc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Sc).join(`
`),g=[jc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:go.tonemapping_pars_fragment,n.toneMapping===0?``:gc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,go.colorspace_pars_fragment,mc(`linearToOutputTexel`,n.outputColorSpace),vc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Sc).join(`
`)),o=Ec(o),o=Cc(o,n),o=wc(o,n),s=Ec(s),s=Cc(s,n),s=wc(s,n),o=kc(o),s=kc(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=sc(i,i.VERTEX_SHADER,v),x=sc(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=pc(i,b,`vertex`),n=pc(i,x,`fragment`);Ye(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new oc(i,m),w=xc(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,cc)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=lc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var zc=0,Bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vc(e),t.set(e,n)),n}},Vc=class{constructor(e){this.id=zc++,this.code=e,this.usedTimes=0}};function Hc(e){return e===1030||e===37490||e===36285}function Uc(e,t,n,r,i,a){let o=new dn,s=new Bc,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=_o[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,M=!!i.map,N=!!i.matcap,P=!!b,F=P&&b.isPMREMTexture===!0,I=!!i.aoMap,ne=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,L=!!i.metalnessMap,R=!!i.roughnessMap,se=i.anisotropy>0,ce=i.clearcoat>0,le=i.diffuseRoughness>0,ue=i.dispersion>0,de=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,he=se&&!!i.anisotropyMap,ge=ce&&!!i.clearcoatMap,_e=ce&&!!i.clearcoatNormalMap,ve=ce&&!!i.clearcoatRoughnessMap,ye=le&&!!i.diffuseRoughnessMap,be=fe&&!!i.iridescenceMap,xe=fe&&!!i.iridescenceThicknessMap,Se=pe&&!!i.sheenColorMap,Ce=pe&&!!i.sheenRoughnessMap,we=!!i.specularMap,Te=!!i.specularColorMap,Ee=!!i.specularIntensityMap,De=me&&!!i.transmissionMap,Oe=me&&!!i.thicknessMap,ke=!!i.gradientMap,Ae=!!i.alphaMap,z=i.alphaTest>0,je=!!i.alphaHash,Me=!!i.extensions,Ne=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ne=e.toneMapping);let B=F?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Pe={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Lt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:N,envMap:P,envMapMode:P&&b.mapping,envMapPMREM:F,envMapMaxLod:F?B.length-1:null,envMapSize:F?B[0].width:null,aoMap:I,lightMap:ne,bumpMap:re,normalMap:ie,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&Hc(i.normalMap.format),metalnessMap:L,roughnessMap:R,anisotropy:se,anisotropyMap:he,clearcoat:ce,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,diffuseRoughness:le,diffuseRoughnessMap:ye,dispersion:ue,retroreflection:de,iridescence:fe,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:pe,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:me,transmissionMap:De,thicknessMap:Oe,gradientMap:ke,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ae,alphaTest:z,alphaHash:je,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:I&&p(i.aoMap.channel),lightMapUv:ne&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:ie&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:L&&p(i.metalnessMap.channel),roughnessMapUv:R&&p(i.roughnessMap.channel),anisotropyMapUv:he&&p(i.anisotropyMap.channel),clearcoatMapUv:ge&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:be&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&p(i.sheenRoughnessMap.channel),specularMapUv:we&&p(i.specularMap.channel),specularColorMapUv:Te&&p(i.specularColorMap.channel),specularIntensityMapUv:Ee&&p(i.specularIntensityMap.channel),transmissionMapUv:De&&p(i.transmissionMap.channel),thicknessMapUv:Oe&&p(i.thicknessMap.channel),alphaMapUv:Ae&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ie||se),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||Ae),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ne,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&Lt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Me&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Me&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=_o[t];n=na.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Rc(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Wc(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Gc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Kc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function qc(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Gc),r.length>1&&r.sort(t||Kc),i.length>1&&i.sort(t||Kc)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Jc(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new qc,e.set(t,[i])):n>=r.length?(i=new qc,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Yc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new Fn};break;case`SpotLight`:n={position:new U,direction:new U,color:new Fn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new Fn,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new Fn,groundColor:new Fn};break;case`RectAreaLight`:n={color:new Fn,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function Xc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Zc=0;function Qc(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function $c(e){let t=new Yc,n=Xc(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new $t,o=new $t;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Qc);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Zc++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function el(e){let t=new $c(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function tl(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new el(e),t.set(n,[a])):r>=i.length?(a=new el(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var nl=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rl=`uniform sampler2D shadow_pass;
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
}`,il=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],al=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],ol=new $t,sl=new U,cl=new U;function ll(e,t,n){let i=new hi,a=new Ot,s=new Ot,c=new Jt,l=new ca,u=new la,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new aa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:nl,fragmentShader:rl}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new Ar;y.setAttribute(`position`,new gr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new G(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){H(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Xt(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Bi(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new Eo(a.x),p.map.depthTexture=new Vi(a.x,m)):(p.map=new Xt(a.x,a.y),p.map.depthTexture=new Bi(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),sl.setFromMatrixPosition(d.matrixWorld),e.position.copy(sl),cl.copy(e.position),cl.add(il[t]),e.up.copy(al[t]),e.lookAt(cl),e.updateMatrixWorld(),n.makeTranslation(-sl.x,-sl.y,-sl.z),ol.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(ol,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Xt(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ul(e,t){function n(){let t=!1,n=new Jt,r=null,i=new Jt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?L(e.DEPTH_TEST):R(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Qe[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?L(e.STENCIL_TEST):R(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Fn(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,M=0,N=e.getParameter(e.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),te=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(N)[1]),te=M>=1);let P=null,F={},I=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new Jt().fromArray(I),ie=new Jt().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),L(e.DEPTH_TEST),o.setFunc(3),me(!1),he(1),L(e.CULL_FACE),fe(0);function L(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function R(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function se(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ce(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function le(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(R(e.BLEND),g=!1);else if(g===!1&&(L(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ye(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Ye(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Ye(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Ye(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ue[n],ue[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function pe(t,n){t.side===2?R(e.CULL_FACE):L(e.CULL_FACE);let r=t.side===1;n&&(r=!r),me(r),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?L(e.SAMPLE_ALPHA_TO_COVERAGE):R(e.SAMPLE_ALPHA_TO_COVERAGE)}function me(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function he(t){t===0?R(e.CULL_FACE):(L(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ge(t){t!==k&&(te&&e.lineWidth(t),k=t)}function _e(t,n,r){t?(L(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):R(e.POLYGON_OFFSET_FILL)}function ve(t){t?L(e.SCISSOR_TEST):R(e.SCISSOR_TEST)}function ye(t){t===void 0&&(t=e.TEXTURE0+j-1),P!==t&&(e.activeTexture(t),P=t)}function be(t,n,r){r===void 0&&(r=P===null?e.TEXTURE0+j-1:P);let i=F[r];i===void 0&&(i={type:void 0,texture:void 0},F[r]=i),(i.type!==t||i.texture!==n)&&(P!==r&&(e.activeTexture(r),P=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)}function xe(){let t=F[P];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Se(){try{e.compressedTexImage2D(...arguments)}catch(e){Ye(`WebGLState:`,e)}}function Ce(){try{e.compressedTexImage3D(...arguments)}catch(e){Ye(`WebGLState:`,e)}}function we(){try{e.texSubImage2D(...arguments)}catch(e){Ye(`WebGLState:`,e)}}function Te(){try{e.texSubImage3D(...arguments)}catch(e){Ye(`WebGLState:`,e)}}function Ee(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Ye(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Ye(`WebGLState:`,e)}}function Oe(){try{e.texStorage2D(...arguments)}catch(e){Ye(`WebGLState:`,e)}}function ke(){try{e.texStorage3D(...arguments)}catch(e){Ye(`WebGLState:`,e)}}function Ae(){try{e.texImage2D(...arguments)}catch(e){Ye(`WebGLState:`,e)}}function z(){try{e.texImage3D(...arguments)}catch(e){Ye(`WebGLState:`,e)}}function je(t){return d[t]===void 0?e.getParameter(t):d[t]}function Me(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ne(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))}function B(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))}function Pe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Fe(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function V(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,F={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Fn(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:L,disable:R,bindFramebuffer:se,drawBuffers:ce,useProgram:le,setBlending:fe,setMaterial:pe,setFlipSided:me,setCullFace:he,setLineWidth:ge,setPolygonOffset:_e,setScissorTest:ve,activeTexture:ye,bindTexture:be,unbindTexture:xe,compressedTexImage2D:Se,compressedTexImage3D:Ce,texImage2D:Ae,texImage3D:z,pixelStorei:Me,getParameter:je,updateUBOMapping:Pe,uniformBlockBinding:Fe,texStorage2D:Oe,texStorage3D:ke,texSubImage2D:we,texSubImage3D:Te,compressedTexSubImage2D:Ee,compressedTexSubImage3D:De,scissor:Ne,viewport:B,reset:V}}function dl(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new Ot,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):We(`canvas`)}function O(e,t,n){let r=1,i=De(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?Ie:Lt.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function N(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function P(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function F(e){ne(e.target)}function I(e){re(e.target)}function ne(e){e.removeEventListener(`dispose`,F),P(e),ie(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function re(e){e.removeEventListener(`dispose`,I),P(e),oe(e)}function ie(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ae(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ae(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function oe(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ne(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let L=0;function R(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function se(e,t){let n=f.get(e);if(e.isVideoTexture&&Te(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ge(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function ce(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?_e(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let le={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},ue={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},de={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function fe(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&H(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,le[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,le[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,le[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,ue[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,ue[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,de[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function pe(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,F),N(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=R(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ae(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=me(r.start,t.width,4),c=me(n.start,t.width,4);r.start<=o+1&&s===c&&me(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function ge(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=pe(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=Lt.getPrimaries(Lt.workingColorSpace),n=t.colorSpace===``?null:Lt.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=Ee(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=j(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);fe(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=M(t,e);if(t.isDepthTexture)u=te(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&he(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=fo(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=fo(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=De(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=De(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function _e(e,t,n){if(t.image.length!==6)return;let r=pe(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=Lt.getPrimaries(Lt.workingColorSpace),o=t.colorSpace===``?null:Lt.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=Ee(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=M(t,h);fe(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=te(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=De(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ve(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),we(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Ce(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function ye(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;we(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ce(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ce(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);we(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ce(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ce(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function be(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?ce(t.depthTexture,0):se(t.depthTexture,0);let o=i.__webglTexture,s=Ce(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)we(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)we(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function xe(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)be(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?be(t.__webglFramebuffer[0],e,0):be(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),ye(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),ye(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let Se=[];function Ce(e){return Math.min(p.maxSamples,e.samples)}function we(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Te(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Ee(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Lt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Ye(`WebGLTextures: Unsupported texture color space:`,n)),t}function De(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=L;return e>=p.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),L+=1,e},this.resetTextureUnits=function(){L=0},this.getTextureUnits=function(){return L},this.setTextureUnits=function(e){L=e},this.setTexture2D=se,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ge(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ge(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=ce,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&ve(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&xe(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,I),N(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&we(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Ce(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),ye(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),fe(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)ve(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else ve(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),fe(o,r),ve(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),fe(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)ve(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else ve(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&xe(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(we(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Se.length=0,Se.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Se.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Se))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=we,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):ne(t))}C.clear(),b.clear()}}function fl(e,t){function n(n,r=``){let i,a=Lt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var pl=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ml=`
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

}`,hl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Hi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new aa({vertexShader:pl,fragmentShader:ml,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new Ji(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gl=class extends $e{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new hl,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new Ot,k=null,A=null,ee=new Ha;ee.viewport=new Jt;let j=new Ha;j.viewport=new Jt;let te=[ee,j],M=new Qa,N=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new An,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new An,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new An,C[e]=t),t.getHandSpace()};function F(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function I(){r.removeEventListener(`select`,F),r.removeEventListener(`selectstart`,F),r.removeEventListener(`selectend`,F),r.removeEventListener(`squeeze`,F),r.removeEventListener(`squeezestart`,F),r.removeEventListener(`squeezeend`,F),r.removeEventListener(`end`,I),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}N=null,P=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,L.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,F),r.addEventListener(`selectstart`,F),r.addEventListener(`selectend`,F),r.addEventListener(`squeeze`,F),r.addEventListener(`squeezestart`,F),r.addEventListener(`squeezeend`,F),r.addEventListener(`end`,I),r.addEventListener(`inputsourceschange`,ne),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Xt(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Bi(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Xt(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),L.setContext(r),L.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=ee.near=t,M.far=j.far=ee.far=n,(N!==M.near||P!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),N=M.near,P=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;re(M,i);for(let e=0;e<a.length;e++)re(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,M,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=rt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ae=null;function oe(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new Ha,o.layers.enable(n),o.viewport=new Jt,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Hi,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let L=new mo;L.setAnimationLoop(oe),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},_l=new $t,vl=new Mt;vl.set(-1,0,0,0,1,0,0,0,1);function yl(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,ta(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(_l.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(vl),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function bl(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var xl=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Sl=null;function Cl(){return Sl===null&&(Sl=new ni(xl,16,16,k,g),Sl.name=`DFG_LUT`,Sl.minFilter=o,Sl.magFilter=o,Sl.wrapS=t,Sl.wrapT=t,Sl.generateMipmaps=!1,Sl.needsUpdate=!0),Sl}var wl=class{constructor(e={}){let{canvas:t=Ge(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,j=null,te=[],M=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,F=!1,I=null,ne=null,re=null,ie=null;this._outputColorSpace=Fe;let ae=0,oe=0,L=null,R=-1,se=null,ce=new Jt,le=new Jt,ue=null,de=new Fn(0),fe=0,pe=t.width,me=t.height,he=1,ge=null,_e=null,ve=new Jt(0,0,pe,me),ye=new Jt(0,0,pe,me),be=!1,xe=new hi,Se=new _i,Ce=!1,we=!1,Te=new $t,Ee=new U,De=new Jt,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function Ae(){return L===null?he:1}let z=n;function je(e,n){return t.getContext(e,n)}let Me,Ne,B,Pe,V,Ie,Le,Re,ze,Be,He,Ue,We,Ke,Je,Xe,Qe,$e,et,tt,nt,rt,it;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,st,!1),t.addEventListener(`webglcontextrestored`,ct,!1),t.addEventListener(`webglcontextcreationerror`,lt,!1),z===null){let t=`webgl2`;if(z=je(t,e),z===null)throw je(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}at()}catch(e){throw t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,lt,!1),Ye(`WebGLRenderer: `+e.message),e}function at(){Me=new Wo(z),Me.init(),nt=new fl(z,Me),Ne=new wo(z,Me,e,nt),B=new ul(z,Me),Ne.reversedDepthBuffer&&h&&B.buffers.depth.setReversed(!0),ne=z.createFramebuffer(),re=z.createFramebuffer(),ie=z.createFramebuffer(),Pe=new qo(z),V=new Wc,Ie=new dl(z,Me,B,V,Ne,nt,Pe),Le=new Uo(P),Re=new ho(z),rt=new So(z,Re),ze=new Go(z,Re,Pe,rt),Be=new Yo(z,ze,Re,rt,Pe),$e=new Jo(z,Ne,Ie),Je=new To(V),He=new Uc(P,Le,Me,Ne,rt,Je),Ue=new yl(P,V),We=new Jc,Ke=new tl(Me),Qe=new xo(P,Le,B,Be,x,s),Xe=new ll(P,Be,Ne),it=new bl(z,Pe,Ne,B),et=new Co(z,Me,Pe),tt=new Ko(z,Me,Pe),Pe.programs=He.programs,P.capabilities=Ne,P.extensions=Me,P.properties=V,P.renderLists=We,P.shadowMap=Xe,P.state=B,P.info=Pe}S!==1009&&(N=new Zo(S,t.width,t.height,o,r,i));let ot=new gl(P,z);this.xr=ot,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=Me.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Me.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(e){e!==void 0&&(he=e,this.setSize(pe,me,!1))},this.getSize=function(e){return e.set(pe,me)},this.setSize=function(e,n,r=!0){ot.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(pe=e,me=n,t.width=Math.floor(e*he),t.height=Math.floor(n*he),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(pe*he,me*he).floor()},this.setDrawingBufferSize=function(e,n,r){pe=e,me=n,he=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)Ye(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}N.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ce)},this.getViewport=function(e){return e.copy(ve)},this.setViewport=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),B.viewport(ce.copy(ve).multiplyScalar(Ae()).round())},this.getScissor=function(e){return e.copy(ye)},this.setScissor=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),B.scissor(le.copy(ye).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(e){B.setScissorTest(be=e)},this.setOpaqueSort=function(e){ge=e},this.setTransparentSort=function(e){_e=e},this.getClearColor=function(e){return e.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(L!==null){let t=L.texture.format;e=C.has(t)}if(e){let e=L.texture.type,t=w.has(e),n=Qe.getClearColor(),r=Qe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,z.clearBufferuiv(z.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,z.clearBufferiv(z.COLOR,0,E))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),I=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,lt,!1),Qe.dispose(),We.dispose(),Ke.dispose(),Ie.dispose(),V.dispose(),Le.dispose(),Be.dispose(),ze.dispose(),rt.dispose(),it.dispose(),He.dispose(),ot.dispose(),ot.removeEventListener(`sessionstart`,gt),ot.removeEventListener(`sessionend`,_t),vt.stop()};function st(e){e.preventDefault(),qe(`WebGLRenderer: Context Lost.`),F=!0}function ct(){qe(`WebGLRenderer: Context Restored.`),F=!1;let e=Pe.autoReset,t=Xe.enabled,n=Xe.autoUpdate,r=Xe.needsUpdate,i=Xe.type;at(),Pe.autoReset=e,Xe.enabled=t,Xe.autoUpdate=n,Xe.needsUpdate=r,Xe.type=i}function lt(e){Ye(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ut(e){let t=e.target;t.removeEventListener(`dispose`,ut),dt(t)}function dt(e){ft(e),V.remove(e)}function ft(e){let t=V.get(e).programs;t!==void 0&&(t.forEach(function(e){He.releaseProgram(e)}),e.isShaderMaterial&&He.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Oe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=kt(e,t,n,r,i);B.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=ze.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rt.setup(i,r,s,n,c);let h,g=et;if(c!==null&&(h=Re.get(c),g=tt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*Ae()),g.setMode(z.LINES)):g.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*Ae()),i.isLineSegments?g.setMode(z.LINES):i.isLineLoop?g.setMode(z.LINE_LOOP):g.setMode(z.LINE_STRIP)}else i.isPoints?g.setMode(z.POINTS):i.isSprite&&g.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(Me.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Re.get(c).bytesPerElement:1,o=V.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pt(e,t,n,r){I!==null&&e.isNodeMaterial&&I.setObject(r,e),Ce===!0&&Je.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tt(e,t,r),e.side=0,e.needsUpdate=!0,Tt(e,t,r),e.side=2):Tt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),I!==null&&I.renderStart(e,t,n),j=Ke.get(n),j.init(t),M.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),I!==null&&I.updateLights(j.state.lightsArray),we=this.localClippingEnabled,Ce=Je.init(this.clippingPlanes,we),Ce===!0&&Je.setGlobalState(this.clippingPlanes,t),I!==null&&Xe.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pt(o,n,t,e),r.add(o)}else pt(i,n,t,e),r.add(i)}}),j=M.pop(),I!==null&&I.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=V.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Me.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mt=null;function ht(e){mt&&mt(e)}function gt(){vt.stop()}function _t(){vt.start()}let vt=new mo;vt.setAnimationLoop(ht),typeof self<`u`&&vt.setContext(self),this.setAnimationLoop=function(e){mt=e,ot.setAnimationLoop(e),e===null?vt.stop():vt.start()},ot.addEventListener(`sessionstart`,gt),ot.addEventListener(`sessionend`,_t),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Ye(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(F===!0)return;I!==null&&I.renderStart(e,t);let n=ot.enabled===!0&&ot.isPresenting===!0,r=N!==null&&(L===null||n)&&N.begin(P,L);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(t),t=ot.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,L),j=Ke.get(e,M.length),j.init(t),j.state.textureUnits=Ie.getTextureUnits(),M.push(j),Te.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Se.setFromArrayCamera(t):xe.setFromProjectionMatrix(Te,Ve,t.reversedDepth),we=this.localClippingEnabled,Ce=Je.init(this.clippingPlanes,we),k=We.get(e,te.length),k.init(),te.push(k),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&yt(e,t,-1/0,P.sortObjects)}yt(e,t,0,P.sortObjects),k.finish(),I!==null&&I.updateLights(j.state.lightsArray),P.sortObjects===!0&&k.sort(ge,_e),ke=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,ke&&Qe.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&Je.beginShadows();let i=j.state.shadowsArray;if(Xe.render(i,e,t),Ce===!0&&Je.endShadows(),(r&&N.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)xt(n,r,e,i[t]);ke&&Qe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bt(k,e,n,n.viewport)}}else r.length>0&&xt(n,r,e,t),ke&&Qe.render(e),bt(k,e,t)}L!==null&&oe===0&&(Ie.updateMultisampleRenderTarget(L),Ie.updateRenderTargetMipmap(L)),r&&N.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),rt.resetDefaultState(),R=-1,se=null,M.pop(),M.length>0?(j=M[M.length-1],Ie.setTextureUnits(j.state.textureUnits),Ce===!0&&Je.setGlobalState(P.clippingPlanes,j.state.camera)):j=null,te.pop(),k=te.length>0?te[te.length-1]:null,I!==null&&I.renderEnd()};function yt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&De.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Te);let i=Be.update(e),a=e.material;a.visible&&k.push(e,i,a,n,De.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Be.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),De.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),De.copy(e.boundingSphere.center)),De.applyMatrix4(e.matrixWorld).applyMatrix4(Te)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,De.z,s,t)}}else a.visible&&k.push(e,i,a,n,De.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yt(i[e],t,n,r)}function bt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),Ce===!0&&Je.setGlobalState(P.clippingPlanes,n),r&&B.viewport(ce.copy(r)),i.length>0&&St(i,t,n),a.length>0&&St(a,t,n),o.length>0&&St(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function xt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=Me.has(`EXT_color_buffer_half_float`)||Me.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new Xt(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Ne.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Lt.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||ce;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),u=P.getActiveCubeFace(),d=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(de),fe=P.getClearAlpha(),fe<1&&P.setClearColor(0xffffff,.5),P.clear(),ke&&Qe.render(n);let f=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),Ce===!0&&Je.setGlobalState(P.clippingPlanes,r),St(e,n,r),Ie.updateMultisampleRenderTarget(a),Ie.updateRenderTargetMipmap(a),Me.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Ct(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ie.updateMultisampleRenderTarget(a),Ie.updateRenderTargetMipmap(a))}P.setRenderTarget(s,u,d),P.setClearColor(de,fe),p!==void 0&&(r.viewport=p),P.toneMapping=f}function St(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Ct(o,t,n,s,l,c)}}function Ct(e,t,n,r,i,a){I!==null&&i.isNodeMaterial&&I.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function wt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tt(e,t,n){t.isScene!==!0&&(t=Oe);let r=V.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=He.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=He.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Le.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ut),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ot(e,s),d}else s.uniforms=He.getUniforms(e),I!==null&&e.isNodeMaterial&&I.build(e,n,s),e.onBeforeCompile(s,P),d=He.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Je.uniform),Ot(e,s),r.needsLights=jt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wt(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Et(e,t,n,r,i){let a=V.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Dt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=oc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ot(e,t){let n=V.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function kt(e,t,n,r,i){t.isScene!==!0&&(t=Oe),Ie.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=L===null?P.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Lt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Le.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(h=P.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=V.get(r),y=j.state.lights;if(Ce===!0&&(we===!0||e!==se)){let t=e===se&&r.id===R;Je.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Je.numPlanes||v.numIntersection!==Je.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===wt(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Et(r,t,i,s,h):Tt(r,t,i),I&&r.isNodeMaterial&&I.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(B.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==R&&(R=r.id,w=!0),C||se!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(z,`projectionMatrix`,e.projectionMatrix),E.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(z,Ee.setFromMatrixPosition(e.matrixWorld)),Ne.logarithmicDepthBuffer&&E.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),se!==e&&(se=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(z,`sunShadowMap`,y.state.sunShadowMap,Ie),y.state.directionalShadowMap.length>0&&E.setValue(z,`directionalShadowMap`,y.state.directionalShadowMap,Ie),y.state.spotShadowMap.length>0&&E.setValue(z,`spotShadowMap`,y.state.spotShadowMap,Ie),y.state.pointShadowMap.length>0&&E.setValue(z,`pointShadowMap`,y.state.pointShadowMap,Ie)),i.isSkinnedMesh){E.setOptional(z,i,`bindMatrix`),E.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(z,`boneTexture`,e.boneTexture,Ie))}i.isBatchedMesh&&(E.setOptional(z,i,`batchingTexture`),E.setValue(z,`batchingTexture`,i._matricesTexture,Ie),E.setOptional(z,i,`batchingIdTexture`),E.setValue(z,`batchingIdTexture`,i._indirectTexture,Ie),E.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(z,`batchingColorTexture`,i._colorsTexture,Ie));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&$e.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Cl()),w){if(E.setValue(z,`toneMappingExposure`,P.toneMappingExposure),v.needsLights&&At(O,T),a&&r.fog===!0&&Ue.refreshFogUniforms(O,a),Ue.refreshMaterialUniforms(O,r,he,me,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}oc.upload(z,Dt(v),O,Ie)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(oc.upload(z,Dt(v),O,Ie),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(z,`center`,i.center),E.setValue(z,`modelViewMatrix`,i.modelViewMatrix),E.setValue(z,`normalMatrix`,i.normalMatrix),E.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];it.update(n,S),it.bind(n,S)}}return S}function At(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function jt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(e,t,n){let r=V.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),V.get(e.texture).__webglTexture=t,V.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=V.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){L=e,ae=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=V.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),ce.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest,B.viewport(ce),B.scissor(le),B.setScissorTest(ue),R=-1;return}if(o.__webglFramebuffer===void 0)Ie.setupRenderTarget(e);else if(o.__hasExternalTextures)Ie.rebindTextures(e,V.get(e.texture).__webglTexture,V.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&V.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ie.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=V.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ie.useMultisampledRTT(e)===!1?V.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ce.copy(e.viewport),le.copy(e.scissor),ue=e.scissorTest}else ce.copy(ve).multiplyScalar(he).floor(),le.copy(ye).multiplyScalar(he).floor(),ue=be;if(n!==0&&(r=ne),B.bindFramebuffer(z.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(ce),B.scissor(le),B.setScissorTest(ue),i){let r=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=V.get(e.textures[t]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}R=-1};function Mt(e){let t=V.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ne.textureFormatReadable(e.format),t.__typeReadable=Ne.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Ye(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){B.bindFramebuffer(z.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let u=Mt(o);if(u.__formatReadable===!1){Ye(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Ye(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,nt.convert(c),nt.convert(l),a)}finally{let e=L===null?null:V.get(L).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){B.bindFramebuffer(z.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let d=Mt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,f),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,nt.convert(l),nt.convert(u),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let p=L===null?null:V.get(L).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,p);let m=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Ze(z,m,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,f),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(f),z.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ie.setTexture2D(e,0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=nt.convert(t.format),_=nt.convert(t.type),v;t.isData3DTexture?(Ie.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ie.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(Ie.setTexture2D(t,0),v=z.TEXTURE_2D),B.activeTexture(z.TEXTURE0),B.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(z.UNPACK_ROW_LENGTH),b=B.getParameter(z.UNPACK_IMAGE_HEIGHT),x=B.getParameter(z.UNPACK_SKIP_PIXELS),S=B.getParameter(z.UNPACK_SKIP_ROWS),C=B.getParameter(z.UNPACK_SKIP_IMAGES);B.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(z.UNPACK_SKIP_PIXELS,l),B.pixelStorei(z.UNPACK_SKIP_ROWS,u),B.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=V.get(e),r=V.get(t),h=V.get(n.__renderTarget),g=V.get(r.__renderTarget);B.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.DEPTH_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||V.has(e)){let n=V.get(e),r=V.get(t);B.bindFramebuffer(z.READ_FRAMEBUFFER,re),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,ie);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.COLOR_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(z.UNPACK_ROW_LENGTH,y),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(z.UNPACK_SKIP_PIXELS,x),B.pixelStorei(z.UNPACK_SKIP_ROWS,S),B.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&z.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){V.get(e).__webglFramebuffer===void 0&&Ie.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ie.setTextureCube(e,0):e.isData3DTexture?Ie.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ie.setTexture2DArray(e,0):Ie.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){ae=0,oe=0,L=null,B.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ve}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Lt._getUnpackColorSpace()}},Tl=6144;new Uint8Array(8160).fill(1),Array.from({length:8},(e,t)=>7*(8-t)+28);var El=12;-El,-El,-El,-El,Tl/(2*Math.PI)/64+1;var q={};function Dl(e){return Promise.all(e.map(e=>new Promise((t,n)=>{let r=new Image;r.onload=()=>{q[e]=r,t()},r.onerror=n,r.src=`./assets/${e}.png`})))}function Ol(t,n=!1){let i=new qt(t);return i.magFilter=r,i.minFilter=o,i.generateMipmaps=!1,i.colorSpace=Fe,n&&(i.wrapS=i.wrapT=e),i.needsUpdate=!0,i}new U(0,1,0),new U(0,-1,0);var kl=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,Al=`
uniform sampler2D map; uniform vec4 rect; uniform vec2 texel; uniform vec3 light; uniform float outline; uniform float alpha; uniform float redGlow;
varying vec2 vUv;
void main(){
  vec2 uv = rect.xy + vUv * rect.zw;
  vec4 c = texture2D(map, uv);
  if (c.a < 0.5) {
    vec2 lo = rect.xy + texel * 0.5, hi = rect.xy + rect.zw - texel * 0.5;
    float n = texture2D(map, clamp(uv + vec2(texel.x, 0.), lo, hi)).a + texture2D(map, clamp(uv - vec2(texel.x, 0.), lo, hi)).a
            + texture2D(map, clamp(uv + vec2(0., texel.y), lo, hi)).a + texture2D(map, clamp(uv - vec2(0., texel.y), lo, hi)).a;
    if (n < 0.5 || outline <= 0.) discard;
    gl_FragColor = vec4(vec3(0.9, 0.85, 0.75) * outline, 1.0) * alpha;   // contorno (premoltiplicato)
    return;
  }
  float red = step(0.3, c.r) * step(c.g * 1.7, c.r) * step(c.b * 1.7, c.r);
  vec3 col = c.rgb * light + c.rgb * red * redGlow;
  gl_FragColor = vec4(col * alpha, alpha);
}`,jl=class{mesh;mat;tex;def;constructor(e,t,n={}){this.def=e;let r=e.img.width,i=e.img.height,a=e.px/64,o=new Ji(e.cw*a,e.ch*a);o.translate((e.cw/2-e.ax)*a,(e.ay-e.ch/2)*a,0),this.tex=Ol(e.img),this.tex.repeat.set(e.cw/r,e.ch/i),this.mat=new aa({uniforms:{map:{value:this.tex},rect:{value:new Jt(0,0,e.cw/r,e.ch/i)},texel:{value:new Ot(1/r,1/i)},light:{value:new Fn(1,1,1)},outline:{value:n.outline??.16},alpha:{value:1},redGlow:{value:n.redGlow??0}},vertexShader:kl,fragmentShader:Al,transparent:!0,depthWrite:!0,side:2,blending:5,blendSrc:201,blendDst:205}),this.mesh=new G(o,this.mat),this.mesh.castShadow=!1,t.add(this.mesh)}frame(e,t){let n=this.def,r=n.img.width,i=n.img.height,a=t*n.cw/r,o=1-(e+1)*n.ch/i;this.mat.uniforms.rect.value.x=a,this.mat.uniforms.rect.value.y=o,this.tex.offset.set(a,o)}place(e,t,n){this.mesh.position.copy(e),this.mesh.rotation.y=t,this.mesh.scale.x=n?-1:1}setLight(e){this.mat.uniforms.light.value.copy(e)}set alpha(e){this.mat.uniforms.alpha.value=e,this.mesh.visible=e>.01}},Ml=[],Nl={exitOpen:!1},Pl=2.1,Fl=[],Il=[],Ll,Rl=.7,zl=6.7,Bl=[],J=1;function Vl(e){J=e;let t=Bl[e];for(let[e,n]of[[Ml,t.grid],[Fl,t.torches],[Il,t.enemies]])e.splice(0,e.length,...n)}var Hl=(e,t)=>Math.floor(t)*22+Math.floor(e),Ul=(e,t)=>Bl[J].wood.get(Hl(e,t))??10,Wl=(e,t,n)=>{let r=Math.max(0,Ul(e,t)-n);return Bl[J].wood.set(Hl(e,t),r),r},Gl=(e,t)=>Bl[J].doors.has(Hl(e,t))||Ul(e,t)<=0,Kl=(e,t)=>{Bl[J].doors.set(Hl(e,t),2)},ql={from:1,f:1,lo:17,len:8,open:3,steps:3},Jl=zl/(ql.len*ql.steps),Yl={from:1,f:0,u:9.5,w:.72,d:.46},Xl={from:2,f:3,u:17,len:5,d0:1,d1:3,steps:3,rise:2.1},Zl={from:0,f:0,u:5.5,d:2.5,r:.6},Ql={from:1,x0:10,x1:16,z0:2,z1:5,deck:.95,pole:1.4,bar:.075,speed:1.7},$l={x:0,v:0},eu=Ql.x0+Ql.pole+Ql.bar,tu=Ql.x1-Ql.pole-Ql.bar;$l.x=tu;var nu=e=>J===Ql.from&&e>=Ql.z0&&e<=Ql.z1,ru=()=>[$l.x<eu+.01?Ql.x0:$l.x-Ql.deck,$l.x>tu-.01?Ql.x1:$l.x+Ql.deck],iu=e=>{let[t,n]=ru();e.x=Math.max(t+.02,Math.min(n-.02,e.x))},au=(e,t)=>{if(!nu(t))return!1;let[n,r]=ru();return e>=n&&e<=r},ou=e=>e===`S`||e===`R`,su=(e,t,n)=>{let r=t,i=17+n;for(let t=0;t<e;t++)[r,i]=[i,22-r];return[r,i]},cu=(e,t,n)=>{for(let r=0;r<e;r++)[t,n]=[22-n,t];return[t,n-5-12]};function lu(e,t,n){let r=t,i=17+n;for(let t=0;t<e;t++)[r,i]=[i,21-r];return[r,i]}var uu=(e,t,n,r)=>{let[i,a]=lu(e,t,n);Ml[a][i]=r},du=(e,t,n)=>{let[r,i]=lu(e,t,n);return{x:r+.5,z:i+.5,face:e}},fu=(e,t,n,r)=>{for(let n=0;n<5;n++)uu(e,t,n,`#`);uu(e,t,n,r)},pu=()=>{Ml.length=0,Fl.length=0,Il.length=0;for(let e=0;e<22;e++)Ml.push(Array.from({length:22},(t,n)=>n>=5&&n<17&&e>=5&&e<17?`T`:`.`))},mu=()=>{Bl.push({grid:[...Ml],torches:[...Fl],enemies:[...Il],doors:new Map,wood:new Map})},hu=e=>{for(let[t,n,r,i]of e)Il.push({...du(t,n,r),sheet:i})},gu=e=>e.forEach((e,t)=>{for(let n of e)Fl.push(du(t,n,0))}),_u=(e,t,n)=>{fu(e,t,n,`D`),Fl.push({...du(e,t+1,n-1),face:(e+1)%4})},vu=e=>{for(let t=0;t<e;t++)uu(ql.f,ql.lo-ql.len+t,0,`S`)};function yu(){Bl.length=0,pu(),fu(1,6,2,`G`);for(let e of[11,12])for(let t of[2,3])uu(1,e,t,`P`);gu([[7,12],[5,14],[5,13],[6,15]]),_u(3,12,2),hu([[0,14,2,`z_donna`],[1,14,1,`z_uomo`],[3,6,2,`z_uomo`]]),mu(),pu(),Ll=du(0,7,2),fu(1,8,2,`G`);for(let e=0;e<5;e++)for(let t=6;t<12;t++)uu(2,t,e,`V`);for(let e of[15,16])for(let t of[1,2])uu(2,e,t,`P`);fu(3,13,2,`#`),vu(ql.len),gu([[6,11],[6,16],[5,14],[6,11]]),_u(0,13,2),hu([[0,16,2,`z_uomo`],[1,5,2,`z_donna`],[2,4,2,`z_uomo`],[3,3,3,`z_donna`]]),mu(),pu(),vu(ql.open),fu(2,10,2,`G`);for(let e of[8,9])for(let t of[1,2])uu(3,e,t,`P`);fu(Xl.f,Xl.u-1,2,`X`);for(let e=Xl.u;e<Xl.u+Xl.len;e++)for(let t=0;t<5;t++)uu(Xl.f,e,t,t<Xl.d0||t>Xl.d1?`#`:`R`);gu([[6,13],[7,14],[6,13],[6,14]]),_u(0,9,2),hu([[2,4,2,`z_uomo`],[0,5,2,`z_donna`],[2,14,2,`z_donna`],[3,4,3,`z_uomo`]]),mu(),Vl(1)}var Y=(e,t)=>Ml[Math.floor(t)]?.[Math.floor(e)]??` `,bu=e=>e===`T`?99:e===`#`?6:e===`P`?1:e===`V`||e===` `?-99:0,xu=(e,t)=>Math.max(0,Math.min(ql.len,ql.lo-cu(ql.f,e,t)[0])),Su=(e,t)=>Math.max(0,Math.min(Xl.len,cu(Xl.f,e,t)[0]-Xl.u)),Cu=()=>J>ql.from?-6.7:0,wu=(e,t)=>{let n=Y(e,t);return n===`S`?Cu()+Jl*Math.min(ql.len*ql.steps,Math.floor(xu(e,t)*ql.steps+1e-6)+1):n===`R`?Xl.rise/(Xl.len*Xl.steps)*Math.min(Xl.len*Xl.steps,Math.floor(Su(e,t)*Xl.steps+1e-6)+1):n===`V`&&au(e,t)?0:bu(n)},Tu=(e,t)=>Y(e,t)===`S`?Cu()+Math.min(zl,xu(e,t)/ql.len*zl+Jl/2):Y(e,t)===`R`?Su(e,t)/Xl.len*Xl.rise+.07:Y(e,t)===`V`&&nu(t)&&Math.abs(e-$l.x)<=Ql.pole+Ql.bar+.001?0:bu(Y(e,t)),Eu=(e,t)=>Y(e,t)===`V`?Tu(e,t):wu(e,t),Du=(e,t)=>`#T`.includes(Y(e,t-1))||`#T`.includes(Y(e,t+1)),Ou=(e,t,n)=>{let r=Y(e,t);return r===`V`?!1:`DGX`.includes(r)?n>=Pl:wu(e,t)>n},ku=[[0,4.7],[1,3.6],[2,2.95],[3,2.6],[3.5,1.75],[4.2,1.15],[5,.75]],Au=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},ju=(e,t)=>Math.max(5-e,e-5-12,5-t,t-5-12);function Mu(e,t){let n=Math.max(0,Math.min(5,ju(e,t))),r=1;for(;r<ku.length-1&&ku[r][0]<n;)r++;let[i,a]=ku[r-1],[o,s]=ku[r],c=a+(s-a)*(n-i)/(o-i),l=n===5-e||n===e-5-12?Math.floor(t):Math.floor(e)+40,u=(Au(Math.floor(n*3.3),l)-.5)*.5,d=(Au(Math.round(e*9),Math.round(t*9))-.5)*.16;return Math.max(n>1.95&&n<3.05?2.42:.5,c+u+d)+(J===Xl.from?Su(e,t)/Xl.len*Xl.rise*+(e<5&&t>17):0)}var Nu=1.6;function Pu(e,t,n,r,i=Nu,a=1){let o=Math.hypot(n-e,r-t);for(let s=.08;s<o;s+=.08){let c=s/o,l=e+(n-e)*c,u=t+(r-t)*c,d=i+(a-i)*c,f=Y(l,u);if((f===`#`||f===`T`)&&d<bu(f)||`DGX`.includes(f)&&d>=2.1||ou(f)&&d<Tu(l,u)-.4||f===`D`&&d<2.1&&!Gl(l,u)&&Math.abs((Du(l,u)?l-Math.floor(l):u-Math.floor(u))-.5)<.08)return!1}return!0}var Fu=Math.sqrt(.8)/2,Iu=3.6*Fu,Lu=3*Fu,Ru=[],zu=()=>[...Fl.filter(e=>!e.off&&!e.gone).map(e=>({t:e,r:Iu})),...Ru.map(e=>({t:e,r:Lu}))].map(({t:e,r:t})=>({x:e.x,y:Nu,z:e.z,r:t,depth:n=>t-Math.hypot(n.x-e.x,Math.max(0,n.y-Nu),n.z-e.z),sees:t=>Pu(e.x,e.z,t.x+t.nx*.05,t.z+t.nz*.05,Nu,t.y)})),Bu=(e,t,n=0)=>Fl.some(r=>!r.off&&!r.gone&&Math.hypot(e-r.x,t-r.z,Math.max(0,n-Nu))<=Iu&&Pu(r.x,r.z,e,t,Nu,n))||Ru.some(r=>Math.hypot(e-r.x,t-r.z,Math.max(0,n-Nu))<=Lu&&Pu(r.x,r.z,e,t,Nu,n)),Vu=e=>({x:e.x,y:e.y,z:e.z,nx:e.nx,ny:e.ny,nz:e.nz}),Hu=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z),Uu=(e,t)=>e.hole?0:Hu(e,t),Wu=(e,t)=>e.nx===t.nx&&e.ny===t.ny&&e.nz===t.nz,Gu=.012,Ku=wu,qu=-50,Ju=e=>Y(e.x-e.nx*.05,e.z-e.nz*.05)===`T`?-1.3:-.65,Yu=(e,t,...n)=>{let r=n.some(ou)?ql.steps:1,i=Math.floor(e*r);return(t>0?i:i+1)/r},Xu=e=>`PSR.`.includes(e),Zu=(e,t)=>`DGX`.includes(Y(e,t)),Qu=(e,t,n,r,i=0)=>{let a=Y(n,r);return(a!==`X`||Nl.exitOpen)&&!(a===`D`&&i>.28&&!Gl(n,r))?!1:Du(n,r)?(e-Math.floor(n)-.5)*(n-Math.floor(n)-.5)<=0:(t-Math.floor(r)-.5)*(r-Math.floor(r)-.5)<=0},$u=e=>{e.nx=0,e.ny=1,e.nz=0},ed=(e,t,n)=>{e.nx=t===`x`?n:0,e.ny=0,e.nz=t===`z`?n:0};function td(e,t,n,r){if(!n||!e.ny)return;let i=Math.sign(n),a=e[t]+n,o=t===`x`?a:e.x,s=t===`z`?a:e.z;if(Qu(e.x,e.z,o,s))return;let c=Ku(o,s);if(Math.abs(c-e.y)<.01){e[t]=a;return}let l=Yu(a,i,Y(e.x,e.z),Y(o,s));if(c>e.y){if(Zu(e.x,e.z)){e[t]=l-i*Gu;return}if(r){let r=t===`x`?`z`:`x`,i=e[r]-Math.floor(e[r]);for(let a of[-1,1]){let c=a<0?i:1-i;if(c<.35&&Zu(t===`x`?o:o+a*(c+.01),t===`z`?s:s+a*(c+.01))){e[r]+=a*Math.min(c+Gu,Math.abs(n));return}}}let a=t===`x`?l-i*Gu:e.x,c=t===`z`?l-i*Gu:e.z;if(e.y+.05>nd(a,c,t===`x`?-i:0,t===`z`?-i:0)){e[t]=l-i*Gu;return}e[t]=l-i*Gu,e.y+=Math.min(Math.abs(n),.1),ed(e,t,-i)}else{if(c<qu&&(e.y<.01||Y(o,s)===` `))return;e[t]=l+i*Gu,e.y-=Math.min(Math.abs(n),.1),ed(e,t,i)}}function nd(e,t,n,r){let i=e-n*.05,a=t-r*.05,o=Y(i,a),s=n?0:.13,c=n?.13:0,l=o===`T`?5.7:Xu(o)?Ku(i,a):Math.min(Mu(i,a),Mu(i+s,a+c),Mu(i-s,a-c))-.3;return`DGX`.includes(Y(e,t))?Math.min(l,Pl-.15):l}function rd(e,t,n){let r=e.x-e.nx*.05,i=e.z-e.nz*.05,a=nd(e.x,e.z,e.nx,e.nz),o=Ku(e.x,e.z),s=e.y+n;if(Zu(r,i)&&(s=Math.max(s,Pl+.001)),s>=a){if(!Xu(Y(r,i)))s=Math.max(.001,a);else{e.x-=e.nx*2*Gu,e.z-=e.nz*2*Gu,e.y=a,$u(e);return}}let c=Y(e.x,e.z)===`V`&&(o<qu||e.y<-.001);if(s<=(c?Ju(e):o<qu?0:o)){if(c)s=Ju(e);else if(o<qu)s=.001;else{e.x+=e.nx*Gu,e.z+=e.nz*Gu,e.y=o,$u(e);return}}if(e.y=s,!t)return;let l=e.nx?`z`:`x`,u=Math.sign(t),d=e[l]+t,f=l===`x`?d:e.x,p=l===`z`?d:e.z;if(Qu(e.x,e.z,f,p,s)||Y(f,p)===` `||Y(f-e.nx*.05,p-e.nz*.05)===` `)return;let m=Yu(d,u,Y(e.x,e.z),Y(f,p),Y(r,i),Y(f-e.nx*.05,p-e.nz*.05));if(Ou(f,p,s)){let t=m-u*Gu;if(s>nd(l===`x`?t:e.x,l===`z`?t:e.z,l===`x`?-u:0,l===`z`?-u:0))return;e[l]=m-u*Gu,ed(e,l,-u)}else Ou(f-e.nx*.05,p-e.nz*.05,s)?(e[l]=d,Xu(Y(e.x-e.nx*.05,e.z-e.nz*.05))||(e.y=Math.min(s,Math.max(.001,nd(e.x,e.z,e.nx,e.nz))))):(e.x-=e.nx*2*Gu,e.z-=e.nz*2*Gu,e[l]=m+u*Gu,ed(e,l,u))}function id(e,t,n,r,i,a,o,s=!1){let c=+!e,l=+!!e;if(s||e*Math.sin(o)+t*Math.cos(o)<=.1)return[n*c+r*l,-(n*e+r*t)];let u=c*Math.cos(o)-l*Math.sin(o),d=c*Math.sin(o)+l*Math.cos(o),f=Math.abs(u)>.2?i/u:0,p=(-a+f*d*Math.sqrt(1/3))/Math.sqrt(2/3),m=Math.max(1,Math.hypot(f,p));return[f/m,p/m]}function ad(e,t,n,r,i,a,o){let s=Math.max(1,Math.ceil(o/.04)),c=o/s;for(let o=0;o<s;o++){if(e.ny){let r=Vu(e);td(e,`x`,t*c,!0),Wu(e,r)&&td(e,`z`,n*c,!0);continue}let o=ou(Y(e.x,e.z))&&ou(Y(e.x-e.nx*.05,e.z-e.nz*.05)),[s,l]=id(e.nx,e.nz,t,n,r,i,a,o);rd(e,s*c,l*c)}}function od(e,t,n,r,i){if(!e.ny)rd(e,e.nx?r:t,n-(t*e.nx+r*e.nz));else if(td(e,`x`,t,!1),td(e,`z`,r,!1),!(!e.ny||Math.abs(i)<.03))for(let[t,n]of[[`x`,1],[`x`,-1],[`z`,1],[`z`,-1]]){let r=Ku(e.x+(t===`x`?n*.05:0),e.z+(t===`z`?n*.05:0));if((i>0?r>e.y+.01:r<e.y-.01)&&(td(e,t,n*.055,!1),!e.ny))return}}var sd=e=>e.ny?Math.abs(Ku(e.x,e.z)-e.y)<.01:e.y>=(Y(e.x,e.z)===`V`?Ju(e):Ku(e.x,e.z)<qu?0:Ku(e.x,e.z))&&!Ou(e.x,e.z,e.y)&&Ou(e.x-e.nx*.05,e.z-e.nz*.05,e.y)&&e.y<=nd(e.x,e.z,e.nx,e.nz)+.01;function cd(e){for(let t=.1;t<3.2;t+=.05){let n=e.x-e.nx*t,r=e.z-e.nz*t,i=Y(n,r);if(i===` `||i===`T`)return null;if(Ou(n,r,e.y))continue;if(i===`R`||Y(e.x,e.z)===`R`)return null;let a={x:n,y:e.y,z:r,nx:-e.nx,ny:0,nz:-e.nz};return e.nx?a.x=(e.nx>0?Math.floor(n)+1:Math.floor(n))-e.nx*Gu:a.z=(e.nz>0?Math.floor(r)+1:Math.floor(r))-e.nz*Gu,a.y=Math.min(a.y,nd(a.x,a.z,a.nx,a.nz)),a.y>.02&&sd(a)?a:null}return null}function ld(e,t,n){let r=e[0]*n.nx+e[1]*n.ny+e[2]*n.nz,i=Math.abs(r)*(r<0?1:-1);return[e[0]-r*n.nx+t.nx*i,e[1]-r*n.ny+t.ny*i,e[2]-r*n.nz+t.nz*i]}function ud(e){let t=e[e.length-1],n=e.length-2;for(;n>0&&Hu(e[n],t)<.7;)n--;let r=e[n],i=[t.x-r.x,t.y-r.y,t.z-r.z];for(;n<e.length-1&&Wu(e[n],t);)n++;r=n<e.length-1?e[n]:t;let a=ld(i,r,t),o=Math.hypot(...a)||1;return a.map(e=>e/o)}function dd(e,t,n,r=od){let i=e[e.length-1],a=Vu(i);return r(i,t[0]*n,t[1]*n,t[2]*n,0),Hu(i,a)<n*.25?null:(pd(e,1,a),Wu(i,a)?t:ld(t,a,i))}var fd=e=>{let t=0;for(let n=1;n<e.length;n++)t+=Uu(e[n-1],e[n]);return t};function pd(e,t,n){let r=t?e.length-1:0,i=e[r],a=e[t?r-1:1];(!Wu(i,n)||Hu(i,a)>.16)&&e.splice(t?r:1,0,n)}function md(e,t,n){for(;n>0&&e.length>1;){let r=t?e.length-1:0,i=e[r],a=e[t?r-1:1],o=t?Uu(a,i):Uu(i,a);if(o>n&&Wu(i,a)){let e=n/o;i.x+=(a.x-i.x)*e,i.y+=(a.y-i.y)*e,i.z+=(a.z-i.z)*e;return}e.splice(r,1),n-=o}e.length===1&&e.push(Vu(e[0]))}function hd(e,t,n,r,i=sd){for(let a=0;a<t;a++)for(let t=1;t<e.length-1;t++){let a=e[t-1],o=e[t+1],s=e[t];if(!s.hole){for(let e of[`x`,`y`,`z`]){if(e===`x`&&s.nx||e===`y`&&s.ny||e===`z`&&s.nz)continue;let t=s[e];s[e]+=((a[e]+o[e])/2-t)*n,i(s)||(s[e]=t)}r?.(s)}}for(let t=e.length-2;t>0;t--){let n=e[t-1],r=e[t+1],i=e[t];!i.hole&&Hu(n,r)<.2&&(Wu(n,r)||Wu(n,i)||Wu(i,r))&&e.splice(t,1)}}var gd=.09;function _d(e,t,n,r,i=!1){let a=ou(Y(e,t))?.4:.15,o=e=>Math.max(r,Math.min(22-r,e));e=o(e),t=o(t);for(let o=0;o<3;o++)for(let o=Math.floor(t)-1;o<=Math.floor(t)+1;o++)for(let s=Math.floor(e)-1;s<=Math.floor(e)+1;s++){let c=Y(s+.5,o+.5),l=s,u=s+1,d=o,f=o+1;if(c===`D`||c===`G`||c===`X`&&!Nl.exitOpen){if(n>2||c===`D`&&Gl(s,o))continue;Du(s,o)?(l=s+.5-gd,u=s+.5+gd):(d=o+.5-gd,f=o+.5+gd)}else if(!ou(c)&&bu(c)<=n+a)continue;let p=Math.max(l,Math.min(u,e)),m=Math.max(d,Math.min(f,t)),h=e-p,g=t-m,_=Math.hypot(h,g);if(_>=r||ou(c)&&!i&&Tu(Math.max(s+.001,Math.min(s+.999,p)),Math.max(o+.001,Math.min(o+.999,m)))<=n+.4)continue;if(_>1e-5){e=p+h/_*r,t=m+g/_*r;continue}let v=[e-l,u-e,t-d,f-t],y=v.indexOf(Math.min(...v));y===0?e=l-r:y===1?e=u+r:t=y===2?d-r:f+r}return[o(e),o(t)]}var vd=.4,yd=.68,bd=Math.PI*4/3;function xd(e,t,n,r,i){if(r||!(t[0]&&t[1]))return n;let a=0,o=e.length-1;for(;a<o&&!i(e[a]);)a++;for(;o>a&&!i(e[o]);)o--;let s=fd(e.slice(0,a+1)),c=fd(e.slice(o));return Math.abs(s-c)<.15?n:s<c?0:1}var Sd=e=>e.flat?.35:yd,Cd=14,wd=wu,Td=e=>e.r+(e.box?.14:.16),Ed=e=>.75*(e.box?8*vd:2*Math.PI*(e.r+.13)),Dd=e=>e.r+.7;function Od(e,t){if(!(!e.ny||Math.abs(e.y)>.1))for(let n of t){if(n.cool>0||n.y<-.1)continue;let t=e.x-n.x,r=e.z-n.z,i=Math.hypot(t,r),a=Td(n);if(i>=a||i<1e-4)continue;let o=n.x+t/i*a,s=n.z+r/i*a;wd(o,s)===0&&(e.x=o,e.z=s)}}function kd(e,t,n){let r=e.x-t.x,i=e.z-t.z,a=Math.hypot(r,i);if(!e.ny||!t.ny||(Od(e,n),a<1e-4||(e.x-t.x)*r+(e.z-t.z)*i>a*a*.5))return;let o=n.find(t=>t.cool<=0&&Math.abs(Math.hypot(e.x-t.x,e.z-t.z)-Td(t))<.05);if(!o)return;let s=Math.hypot(e.x-o.x,e.z-o.z),c=-(e.z-o.z)/s,l=(e.x-o.x)/s,u=(r*c+i*l)/a,d=t=>wd(e.x+c*t*a,e.z+l*t*a)===0,f=Math.abs(u)>.02?Math.sign(u):d(1)?1:-1;d(f)&&(e.x+=c*f*a*.8,e.z+=l*f*a*.8,Od(e,n))}function Ad(e,t){for(let n=e.length-1;n>0;n--){let r=e[n-1],i=e[n];if(!r.ny||!i.ny||r.y!==i.y||Hu(r,i)<.3)continue;let a={...Vu(r),x:(r.x+i.x)/2,z:(r.z+i.z)/2};wd(a.x,a.z)===r.y&&t.some(e=>Math.hypot(a.x-e.x,a.z-e.z)<e.r+1)&&e.splice(n,0,a)}}function jd(e,t){let n=0,r=e=>{let n=Math.hypot(e.x-t.x,e.z-t.z);return Math.abs(e.y)<.6&&n<t.r+.42&&n>.12};for(let i=1;i<e.length;i++){let a=e[i-1],o=e[i];if(!r(a)||!r(o))continue;let s=Math.atan2(o.z-t.z,o.x-t.x)-Math.atan2(a.z-t.z,a.x-t.x);n+=Math.atan2(Math.sin(s),Math.cos(s))}return n}function Md(e,t,n){t===0&&e.reverse();let r=e.findIndex(e=>Math.abs(e.y)<.6&&Math.hypot(e.x-n.x,e.z-n.z)<n.r+.35);r<0&&(r=e.length-1),e.length=Math.max(1,r+1),e.push({x:n.x,y:0,z:n.z,nx:0,ny:1,nz:0}),t===0&&e.reverse()}function Nd(e,t){let n=e=>e.ny>0&&Math.abs(e.y)<.1&&Math.hypot(e.x-t.x,e.z-t.z)<t.r+1,r=0;for(;r<e.length&&!n(e[r]);)r++;let i=e.length-1;for(;i>r&&!n(e[i]);)i--;if(i-r<2)return;let a=e[r],o=e[i],s=Math.ceil(Hu(a,o)/.1);for(let e=1;e<s;e++)if(wd(a.x+(o.x-a.x)*e/s,a.z+(o.z-a.z)*e/s)!==0)return;e.splice(r+1,i-r-1)}function Pd(e,t,n){if(Eu(n.x,n.z)!==0)return;let r=e[t?e.length-1:0],i=Vu(r);for(r.x=n.x,r.z=n.z;e.length>2&&!e[t?e.length-2:1].hole&&Hu(r,e[t?e.length-2:1])<.25;)e.splice(t?e.length-2:1,1);Hu(r,e[t?e.length-2:1])>.3&&Hu(r,i)>.02&&e.splice(t?e.length-1:1,0,i)}function Fd(e,t,n){for(let r=1;r<e.length;r++){let i=e[t?e.length-1-r:r],a=i.x-n.x,o=i.z-n.z,s=Math.hypot(a,o);if(s>.4||r===e.length-1)return s>.05?[a/s,o/s]:[0,0]}return[0,0]}var Id=.75;function Ld(e,t,n,r,i){let a=t?e:[...e].reverse(),o=a[0];if(n<1||!o.ny||Math.abs(o.y)>.1)return null;let s=i.filter(e=>e.y>-.1&&Math.hypot(e.x-o.x,e.z-o.z)<Id);if(!s.length)return null;let c=a.find(e=>Math.hypot(e.x-o.x,e.z-o.z)>.9)??a[a.length-1],l=Math.hypot(o.x-c.x,o.z-c.z);return l<.3?null:{hits:s,dx:(o.x-c.x)/l,dz:(o.z-c.z)/l,power:Math.min(1,(n-1)/Math.max(.5,r-1))}}function Rd(e,t,n,r,i,a){for(let o of i){if(o===a||n>=o.y+Sd(o)-.2||o.y>n+1.7||o.y<-.3||o.flat&&!a?.box)continue;let i=Math.max(o.x-vd,Math.min(o.x+vd,e)),s=Math.max(o.z-vd,Math.min(o.z+vd,t)),c=e-i,l=t-s,u=Math.hypot(c,l);u>=r||(u>1e-5?(e=i+c/u*r,t=s+l/u*r):Math.abs(e-o.x)>Math.abs(t-o.z)?e=o.x+Math.sign(e-o.x||1)*(vd+r):t=o.z+Math.sign(t-o.z||1)*(vd+r))}return[Math.max(r,Math.min(22-r,e)),Math.max(r,Math.min(22-r,t))]}var zd=(e,t,n,r)=>r.reduce((r,i)=>n>=i.y+(i.flat?-.05:.48000000000000004)&&Math.abs(e-i.x)<.52&&Math.abs(t-i.z)<.52?Math.max(r,i.y+(i.flat?.18:yd)):r,Tu(e,t));function Bd(e,t,n,r){let i=e.x,a=e.z,o=Eu(e.x,e.z);if(e.y>Math.max(0,o)+.01)e.top=Math.max(e.top??e.y,e.y),e.vy-=Cd*r,e.y+=e.vy*r,o>=0&&e.y<=o&&(e.y=o,e.vy=0,e.fell=e.top-o,e.top=void 0);else if(e.y<0||o<0)e.vy-=Cd*r,e.y+=e.vy*r;else if(!t){let t=Math.exp(-4*r);e.vx*=t,e.vz*=t}if(e.sunk)return 0;let s=Math.max(1,Math.ceil(Math.hypot(e.vx,e.vz)*r/.1));for(let t=0;t<s&&((e.vx||e.vz||e.y<0)&&([e.x,e.z]=_d(e.x+e.vx*r/s,e.z+e.vz*r/s,e.y,e.r,!0)),[e.x,e.z]=Rd(e.x,e.z,e.y,e.r,n,e),!(e.y>=0&&Eu(e.x,e.z)<0));t++);return r>0?Math.hypot(e.x-i,e.z-a)/r:0}var Vd=.3,Hd=[[0,1],[1,0],[0,-1],[-1,0]].map(([e,t])=>({nx:e,nz:t,plane:e+t>0?17:5})),Ud=(e,t)=>t%2?e.z:e.x,Wd=(e,t,n)=>{t%2?e.z=n:e.x=n},Gd=(e,t)=>{let n=Hd[t];return e.nx===n.nx&&e.nz===n.nz&&Math.abs((t%2?e.x:e.z)-n.plane)<.06},Kd=(e,t)=>Math.hypot(Ud(e,t.f)-t.x,e.y-t.y),qd=(e,t)=>Gd(e,t.f)&&Kd(e,t)<Vd*1.7;function Jd(e,t){for(let n of t)if(Gd(e,n.f)){let t=Kd(e,n);t<Vd&&t>1e-4&&(Wd(e,n.f,n.x+(Ud(e,n.f)-n.x)/t*Vd),e.y=n.y+(e.y-n.y)/t*Vd)}}function Yd(e,t,n){let r=n.find(n=>Gd(e,n.f)&&Gd(t,n.f));if(!r)return;let i=r.f,a=Ud(e,i)-Ud(t,i),o=e.y-t.y,s=Math.hypot(a,o);if(Jd(e,n),s<1e-4||(Ud(e,i)-Ud(t,i))*a+(e.y-t.y)*o>s*s*.5)return;let c=n.find(t=>t.f===i&&Math.abs(Kd(e,t)-Vd)<.05);if(!c)return;let l=-(e.y-c.y)/Vd,u=(Ud(e,i)-c.x)/Vd,d=a*l+o*u>=0?1:-1;Wd(e,i,Ud(e,i)+l*d*s*.8),e.y+=u*d*s*.8,Jd(e,n)}function Xd(e,t){let n=0,r=e=>Math.atan2(e.y-t.y,Ud(e,t.f)-t.x);for(let i=1;i<e.length;i++)if(qd(e[i-1],t)&&qd(e[i],t)){let t=r(e[i])-r(e[i-1]);n+=Math.atan2(Math.sin(t),Math.cos(t))}return n}function Zd(e,t){for(let n=e.length-1;n>0;n--){let r=e[n-1],i=e[n];if(r.ny||i.ny||r.nx!==i.nx||r.nz!==i.nz||Hu(r,i)<.3)continue;let a={...Vu(r),x:(r.x+i.x)/2,y:(r.y+i.y)/2,z:(r.z+i.z)/2};t.some(e=>Gd(a,e.f)&&Kd(a,e)<1.3)&&e.splice(n,0,a)}}function Qd(e,t,n,r,i){for(let a of t){let t=Xd(e,a);if(Math.abs(t)<bd)continue;let o=xd(e,n,r,i,e=>Gd(e,a.f)&&Kd(e,a)<.6),{nx:s,nz:c,plane:l}=Hd[a.f],u=l+(s+c)*.012,d={i:a.i,end:o,t:0,free:0,spin:o?Math.sign(t):-Math.sign(t)};$d(e,d,a),o||e.reverse();let f=e[e.length-1],p=Math.atan2(f.y-a.y,Ud(f,a.f)-a.x);for(let t=0;t<=9;t++){let n=p+d.spin*t*.52,r=a.x+Math.cos(n)*Vd;e.push({x:s?u:r,y:a.y+Math.sin(n)*Vd,z:s?r:u,nx:s,ny:0,nz:c})}return o||e.reverse(),d}return null}function $d(e,t,n){t.end||e.reverse();let r=e.findIndex(e=>Gd(e,n.f)&&Kd(e,n)<.6);r>=0&&(e.length=Math.max(1,r)),e.length===1&&e.push(Vu(e[0])),t.end||e.reverse()}function ef(e,t,n,r){let i=t.end?[...e].reverse():e;for(let e of i){if(!Gd(e,n.f)||Kd(e,n)>.42)break;e.x+=r}}function tf(e,t,n){let{nx:r,nz:i,plane:a}=Hd[n.f],o=e=>[Ud(e,n.f)-n.x,(e.ny?e.y-((n.f%2?e.x:e.z)-a)*(r+i):e.y)-n.y],s=t?[...e].reverse():e,c=o(s.find(e=>Math.hypot(...o(e))>.7)??s[s.length-1]),l=Math.hypot(c[0],c[1])||1;return[c[0]/l,c[1]/l]}var nf={z_donna:{cone:120,see:3,hear:2,speed:2,alarm:!0,wait:!0,relight:!0},z_uomo:{cone:20,see:5,hear:4,speed:4,torch:!0}},rf=.6,af=1,of=.55,sf=.5,cf=()=>({mode:`patrol`,ang:Math.random()*6.28,path:[],plan:0,rest:Math.random()*1.5,base:0,roam:!0,last:null,mem:0,sure:!1,lamp:null,work:0,caller:null,home:null,stuck:0,halt:0,torch:0,pick:0}),lf=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),[uf,df]=[Math.floor(su(Zl.f,Zl.u,Zl.d)[0]),Math.floor(su(Zl.f,Zl.u,Zl.d)[1])];function ff(e,t){let n=new Uint8Array(484);for(let e=0;e<22;e++)for(let t=0;t<22;t++){let r=Y(t,e);n[e*22+t]=+(r===`.`||r===`D`)}for(let t of e)if(!t.flat&&t.y>-.3)for(let e=Math.floor(t.z)-1;e<=t.z+1;e++)for(let r=Math.floor(t.x)-1;r<=t.x+1;r++)r>=0&&e>=0&&r<22&&e<22&&Math.abs(r+.5-t.x)<.72&&Math.abs(e+.5-t.z)<.72&&(n[e*22+r]=0);return t&&pf()&&(n[df*22+uf]=0),n}var pf=()=>!1,mf=e=>{pf=e};function hf(e,t){let n=Math.floor(e.z)*22+Math.floor(e.x),r=new Float32Array(484).fill(1/0),i=new Int16Array(484).fill(-1),a=[n];r[n]=0;for(let e=0;e<a.length;e++){let n=a[e],o=n%22,s=(n-o)/22;for(let e=-1;e<=1;e++)for(let c=-1;c<=1;c++){let l=o+c,u=s+e;if(!c&&!e||l<0||u<0||l>=22||u>=22||!t[u*22+l]||c&&e&&!(t[s*22+l]&&t[u*22+o]))continue;let d=r[n]+(c&&e?1.414:1);d<r[u*22+l]-.001&&(r[u*22+l]=d,i[u*22+l]=n,a.push(u*22+l))}}return{d:r,prev:i}}var gf=(e,t,n)=>{let r=Math.hypot(n.x-t.x,n.z-t.z),i=Math.ceil(r/.12);for(let r=1;r<=i;r++){let a=t.x+(n.x-t.x)*r/i,o=t.z+(n.z-t.z)*r/i;for(let[t,n]of[[.32,.32],[-.32,.32],[.32,-.32],[-.32,-.32]])if(!e[Math.floor(o+n)*22+Math.floor(a+t)])return!1}return!0};function _f(e,t,n,r=!1){let i=ff(n,r),{d:a,prev:o}=hf(e,i),s=Math.floor(t.z)*22+Math.floor(t.x),c=a[s]<1/0;if(!c){let e=1/0;for(let n=0;n<484;n++)if(a[n]<1/0){let r=Math.hypot(n%22+.5-t.x,Math.floor(n/22)+.5-t.z);r<e&&(e=r,s=n)}}let l=[];for(let e=s;e>=0&&o[e]>=0;e=o[e])l.unshift({x:e%22+.5,z:Math.floor(e/22)+.5});if(c){let e={x:t.x,z:t.z};if(!l.length)return[e];gf(i,l[l.length-1],e)&&l.push(e)}let u=[],d=e;for(let e=0;e<l.length;){let t=l.length-1;for(;t>e&&!gf(i,d,l[t]);)t--;u.push(d=l[t]),e=t+1}return u}function vf(e,t){let{d:n}=hf(e,ff(t,!0)),r=e.mind.home,i=[],a=[];for(let e=0;e<484;e++)n[e]>=1&&n[e]<=14&&Y(e%22,Math.floor(e/22))!==`D`&&(a.push(e),n[e]>=3&&(!r||Math.hypot(e%22+.5-r.x,Math.floor(e/22)+.5-r.z)<5)&&i.push(e));let o=i.length?i:a;if(!o.length)return[];let s=o[Math.floor(Math.random()*o.length)];return _f(e,{x:s%22+.5,z:Math.floor(s/22)+.5},t,!0)}function yf(e,t,n){let{d:r}=hf(e,ff(t,!1)),i=null,a=1/0;for(let e of Fl){let t=r[Math.floor(e.z)*22+Math.floor(e.x)];n(e)&&t<a&&(a=t,i=e)}return i}function bf(e,t,n,r){let i=nf[e.sheet],a=Math.hypot(t-e.x,n-e.z);return a<=i.see&&(a<.3||Math.abs(lf(e.mind.ang,Math.atan2(n-e.z,t-e.x)))<=i.cone*Math.PI/360)&&(Pu(e.x,e.z,t,n,e.y+1.5,r)||Pu(e.x,e.z,t,n,e.y+1.5,e.y+1))}var xf=(e,t,n=4)=>{for(let r=.1;r<n;r+=.1){let n=e.x+Math.cos(t)*r,i=e.z+Math.sin(t)*r;if(n<0||i<0||n>=22||i>=22||!Pu(e.x,e.z,n,i,1.5,1.5))return r}return n},Sf=.9;function Cf(e,t){let n=t=>Math.min(...[-1,-.5,0,.5,1].map(n=>xf(e,t+n*Sf)));if(n(t)>=2)return t;let r=Array.from({length:24},(e,r)=>{let i=r*Math.PI/12;return{b:i,r:n(i),t:Math.abs(lf(t,i))}}),i=Math.min(2,Math.max(...r.map(e=>e.r))-.1);return r.filter(e=>e.r>=i).sort((e,t)=>e.t-t.t)[0].b}var wf=e=>!e.off&&!e.gone,Tf=e=>e.mind.mode===`chase`||e.mind.mode===`wait`;function Ef(e){let t=e.mind;Object.assign(t,{mode:`patrol`,path:[],plan:0,rest:1.2,base:t.ang,roam:!1,last:null,sure:!1,lamp:null,caller:null,home:nf[e.sheet].torch?{x:e.x,z:e.z}:null})}function Df(e,t,n){let r=e.mind;(r.mode===`patrol`||r.mode===`light`)&&Object.assign(r,{mode:`patrol`,path:[],lamp:null,rest:2,roam:!1,base:Math.atan2(n-e.z,t-e.x)})}function Of(e,t,n){let r=e.mind;return r.torch===1&&(Object.assign(r,{torch:2,mode:`fetch`,lamp:null,path:[],last:{x:t,z:n}}),!0)}function kf(e,t){let n=Math.hypot(t.x-e.x,t.z-e.z),r=nf[e.sheet].hear,i=t.pts.some(t=>bf(e,t.x,t.z,t.y)),a=n<=r||t.pts.some(t=>Math.hypot(t.x-e.x,t.z-e.z)<=r),o=i&&t.seen,s=o||t.human&&(t.noisy&&n<=r||n<.6);return{prey:t,gap:n,cone:i,near:a,sees:o,sensed:s,rank:s?0:i||a?1:2}}function Af(e,t,n,r,i,a){let o=e.mind,s=nf[e.sheet];if(o.plan-=i,o.halt-=i,e.mire&&(o.mode===`fetch`||o.mode===`light`)&&Ef(e),o.pick>0){o.pick-=i,e.walk=e.wx=e.wz=0;return}let{prey:c,gap:l,cone:u,near:d,sees:f,sensed:p}=r.map(t=>kf(e,t)).sort((e,t)=>e.rank-t.rank||e.gap-t.gap)[0]??{prey:null,gap:1/0,cone:!1,near:!1,sees:!1,sensed:!1};if(p){if(f&&s.alarm){Tf(e)||a(c);for(let n of t)n!==e&&(n.mind.caller=e)}if(o.last={x:c.x,z:c.z},o.mem=af,o.home=null,o.sure=!f&&l>=.6&&c.human,o.mode!==`fetch`){let t=!e.mire&&s.torch&&o.torch!==1?yf(e,n,wf):null;t?(o.mode=`fetch`,o.lamp=t,o.path=[]):(Tf(e)||(o.plan=0),o.mode=`chase`)}}else o.mode===`chase`?s.wait&&!o.sure&&(u||d)?o.mode=`wait`:!o.sure&&(o.mem-=i)<=0&&Ef(e):o.mode===`wait`&&!u&&!d&&Ef(e);if(o.caller&&!(t.includes(o.caller)&&Tf(o.caller))&&(o.mode===`rally`&&Ef(e),o.caller=null),o.caller&&(o.mode===`patrol`||o.mode===`light`)&&(o.mode=`rally`,o.plan=0),s.relight&&!e.mire&&o.mode===`patrol`){let t=Fl.find(t=>t.off&&!t.gone&&bf(e,t.x,t.z,1.5));t&&yf(e,n,e=>e===t)&&(o.mode=`light`,o.lamp=t,o.path=[],o.plan=0)}let m=null,h=.1,g=(t,r,i=.1)=>{h=i,o.plan<=0&&(o.plan=r,o.path=_f(e,t,n)),Math.hypot(t.x-e.x,t.z-e.z)<i&&(o.path=[]),m=Math.atan2(t.z-e.z,t.x-e.x)};if(o.mode===`patrol`){if(o.path.length===1){let t=o.path[0];Math.hypot(t.x-e.x,t.z-e.z)<1.2&&xf(e,Math.atan2(t.z-e.z,t.x-e.x),1.6)<1.6&&(o.path=[])}o.path.length?(o.base=o.ang,o.roam=!0):(o.roam&&(o.roam=!1,o.base=Cf(e,o.base)),o.rest-=i,m=o.base+Math.sin(o.rest*2.6)*Sf,o.rest<=0&&(o.path=vf(e,n),o.rest=1.6+Math.random()))}else if(o.mode===`chase`)g(o.last,.3,c&&!c.human&&!o.sure?.9:.35),o.sure&&!o.path.length&&(o.sure=!1,o.mem=af);else if(o.mode===`wait`)o.path=[],m=Math.atan2(o.last.z-e.z,o.last.x-e.x);else if(o.mode===`rally`){let n=o.caller,r=t.indexOf(e)*2.4;g({x:n.x+Math.cos(r)*1.1,z:n.z+Math.sin(r)*1.1},.5,.35),o.path.length||(m=Math.atan2(n.mind.last.z-e.z,n.mind.last.x-e.x))}else{let t=o.mode===`fetch`?wf:e=>!!e.off&&!e.gone;if(o.lamp&&t(o.lamp)||(o.lamp=o.mode===`fetch`?yf(e,n,wf):null,o.work=0,o.plan=0),!o.lamp)o.mode===`fetch`?(o.mode=`chase`,o.mem=af):Ef(e);else{let t=o.lamp;g(t,1,.3),Math.hypot(t.x-e.x,t.z-e.z)<.4?(o.path=[],m=Math.PI/2-t.face*Math.PI/2+Math.PI,o.work+=i,o.work>.55&&(o.work=0,o.lamp=null,o.plan=0,o.mode===`light`?(t.off=!1,Ef(e),o.roam=!0):(o.torch===2?t.off=!0:(t.gone=!0,o.pick=sf),o.torch=1,o.mode=`chase`,o.sure=!0))):o.work=0}}e.mire&&(o.path=[],o.roam=!1,o.stuck=0);let _=e.x,v=e.z,y=o.path[0],b=m??o.ang,x=0;if(y){let t=y.x-e.x,n=y.z-e.z,r=Math.hypot(t,n);if(r<(o.path.length>1?.1:h))o.path.shift();else{b=Math.atan2(n,t);let a=t/r,c=n/r;for(let t of[0,.35,.75]){let n=e.x+a*t,r=e.z+c*t;if(Y(n,r)===`D`){Gl(n,r)||(o.halt=.3),Kl(n,r);break}}if(x=o.halt>0?0:Math.min(r,s.speed*rf*i*Math.max(.1,Math.cos(lf(o.ang,b)))),x>0){let[t,n]=_d(e.x+a*x,e.z+c*x,0,e.r,!0),r=wu(t,n);(r===0||r>0&&r<=e.y+.01)&&(e.x=t,e.z=n)}}}let S=Math.hypot(e.x-_,e.z-v);if(o.stuck=x>0&&S<x*.3?o.stuck+i:0,o.stuck>.7&&(o.stuck=0,o.path=[],o.plan=0),!e.mire)for(let n of t){let t=e.x-n.x,r=e.z-n.z,a=Math.hypot(t,r);if(n===e||a>.6||n.y<0)continue;let o=(.6-a)*Math.min(.5,i*5),s=a>.01?0:1,[c,l]=_d(e.x+(s||t/a)*o,e.z+(s?0:r/a)*o,0,e.r,!0);wu(c,l)===wu(e.x,e.z)&&(e.x=c,e.z=l)}let C=e.mire?1.5:7;o.ang+=Math.max(-1,Math.min(1,lf(o.ang,b)/(i*C||1)))*i*C,e.fx=Math.cos(o.ang),e.fz=Math.sin(o.ang),e.wx=i?(e.x-_)/i:0,e.wz=i?(e.z-v)/i:0,e.walk=S>.2*i?e.walk+S*6.2:0}var jf=.075;function Mf(e){let t=document.createElement(`canvas`);t.width=16,t.height=72;let n=t.getContext(`2d`),r=7,i=()=>(r=r*16807%0x7fffffff)/0x7fffffff,a=[.34,.42,.55,.8,1.25,.95,.62,.44];for(let e=0;e<72;e++)for(let t=0;t<16;t++){let r=i()<.5*Math.max(0,1-e/12),o=a[t%8]*(.93+.14*i());n.fillStyle=r?`rgb(${120*o},${74*o},${52*o})`:`rgb(${150*o},${172*o},${204*o})`,n.fillRect(t,e,1,1)}for(let e=0;e<7;e++)n.fillStyle=e%2?`#c8d8ee`:`#30343e`,n.fillRect(Math.floor(i()*16),14+Math.floor(i()*50),1,2+Math.floor(i()*3));return{iron:new sa({map:Ol(t,!0),emissive:921620,roughness:.3,metalness:.6}),rim:new sa({color:4866104,emissive:789001,roughness:.8,metalness:.3}),rod:new Gi(jf,jf,e+.2,10).rotateX(-Math.PI/2),collar:new Gi(jf*1.9,jf*2.3,.14,8).rotateX(Math.PI/2)}}var Nf=3,Pf=6.2,Ff=2.5,If=.2,Lf=(e,t,n,r)=>{let[i,a]=su(t,n,Ff);return{k:r,fl:e,f:t,x:i,z:a,y:3.7,hp:Nf,hpMax:Nf,squeeze:!1,tight:0,hit:0,wet:!1}},Rf=[[0,2,9],[1,2,13.5],[0,1,13.45],[2,3,12]].map(([e,t,n],r)=>Lf(e,t,n,r)),zf=Rf[0];function Bf(){for(let e of Rf)Object.assign(e,{hp:Nf,squeeze:!1,tight:0,hit:0,wet:Math.random()<If});Rf.some(e=>e.wet)||(Rf[Math.floor(Math.random()*Rf.length)].wet=!0)}var Vf=.007,Hf=86*Vf/2,Uf=Pf/2/Vf,Wf=Pf/2-88*Vf,Gf=Hf*.72,Kf=e=>[-1,1].map((t,n)=>({i:2+e.k*2+n,f:e.f,x:Ud(e,e.f)+t*Wf,y:e.y,pipe:e.k})),qf=e=>[Math.PI,-Math.PI/2,0,Math.PI/2][e];function Jf(e,t,n,r,i=0,a=1,o=1,s=1){let c=t.clone().sub(e).normalize(),l=n.clone().addScaledVector(c,-n.dot(c)).normalize(),u=c.clone().cross(l),d=[],f=[],p=[],m=[],h=[];(u.y>.1||Math.abs(u.y)<=.1&&u.x<0)&&u.negate();for(let n=0;n<=20;n++)for(let c of[0,1]){let g=n/20*Math.PI*2,_=l.clone().multiplyScalar(Math.cos(g)).addScaledVector(u,Math.sin(g)),v=(c?t:e).clone().addScaledVector(_,r),y=c?s:o;if(d.push(v.x,v.y,v.z),f.push(_.x,_.y,_.z),p.push(c?a:i,.5-.5*Math.sin(g)),m.push(y,y,y),n<20&&!c){let e=n*2;h.push(e,e+1,e+2,e+1,e+3,e+2)}}let g=new Ar;return g.setAttribute(`position`,new W(d,3)),g.setAttribute(`normal`,new W(f,3)),g.setAttribute(`uv`,new W(p,2)),g.setAttribute(`color`,new W(m,3)),g.setIndex(h),g}var Yf=new U(0,.6,-1),Xf=(e,t,n,r)=>{let i=document.createElement(`canvas`);return i.width=n,i.height=r,i.getContext(`2d`).drawImage(q.tubo,e,t,n,r,0,0,n,r),Ol(i,!0)},Zf=(e,t={})=>new sa({map:e,color:0xffe2c4,emissive:0x9a7a5c,emissiveMap:e,roughness:.85,metalness:.1,vertexColors:!0,side:2,alphaTest:.5,...t}),Qf=14,$f={uSpot:{value:Array.from({length:Qf},()=>new Jt)},uSpots:{value:0}};function ep(e,t,n){let r=new U;e.updateMatrixWorld(),t.length>Qf&&t.sort((e,t)=>Math.hypot(e.x-n.x,e.z-n.z)-Math.hypot(t.x-n.x,t.z-n.z)),$f.uSpots.value=Math.min(Qf,t.length),t.slice(0,Qf).forEach((t,n)=>{r.set(t.x,t.y,t.z).applyMatrix4(e.matrixWorldInverse),$f.uSpot.value[n].set(r.x,r.y,-r.z,t.r)})}var tp=(e,t=!1)=>(e.transparent=!0,e.forceSinglePass=!0,e.customProgramCacheKey=()=>`veil`+t,e.onBeforeCompile=e=>{Object.assign(e.uniforms,$f),e.fragmentShader=`uniform vec4 uSpot[${Qf}]; uniform int uSpots;
`+e.fragmentShader.replace(`#include <alphatest_fragment>`,`#include <alphatest_fragment>
  ${t?``:`if (vNormal.z < 0.0) discard;`}
  float veil = 1.0;
  for (int i = 0; i < ${Qf}; i++) { if (i >= uSpots) break; vec4 s = uSpot[i]; if (vViewPosition.z > s.z - 0.25) continue; vec2 d = -vViewPosition.xy - s.xy; if (s.w < 0.0) d.y *= 0.6; veil = min(veil, smoothstep(abs(s.w), abs(s.w) * 2.6, length(d))); }
  diffuseColor.a = mix(0.16, 1.0, veil);`)},e),np=()=>Zf(Xf(0,163,180,86));function rp(e,t,n,r){let i=new Hr({color:7321855}),a=new Ui(.045,.13,.045),o=new On;e.add(o);let s=t.flatMap((e,t)=>Array.from({length:9},(n,r)=>{let s=new G(a,i);return o.add(s),{d:s,o:e,ph:r/9+t*.37}})),c=new Hr({color:3111128,transparent:!0,opacity:.42,depthWrite:!1}),l=t.map(e=>{let t=new G(new Wi(r,18).rotateX(-Math.PI/2),c);return t.position.set(e[0],n+.015,e[2]),t.scale.z=.75,o.add(t),t});return(e,t)=>{if(o.visible=e,e){for(let{d:e,o:r,ph:i}of s){let a=r[1]-n,o=Math.sqrt(a/7)+.12,s=(t*.9+i)%1*o,c=r[1]-7*s*s;e.visible=c>n,e.position.set(r[0]+Math.sin(i*40)*.06,c,r[2]+Math.cos(i*40)*.06)}l.forEach((e,n)=>{let r=1+.05*Math.sin(t*3+n);e.scale.set(r,1,.75*r)})}}}function ip(e,t){let n=new On,r=np(),i=new U;n.rotation.y=qf(t.f),e.add(n);for(let e of[1,-1])n.add(new G(Jf(i,new U(e*.56,0,0),Yf,yd/2,96/180,1),r));let a=rp(n,[[-.5,-.1,-.1],[.5,-.1,.05]],-yd/2,.42);return n.mats=[r],n.tick=e=>a(t.wet,e),n}function ap(e,t){let{y:n}=t,r=new On;r.position.set(t.x,0,t.z),r.rotation.y=qf(t.f),e.add(r);let i=(e,t=n,r=0)=>new U(e,t,r),a=Yf,o=tp(Zf(Xf(20,27,170,86))),s=tp(Zf(Xf(20,18,35,101))),c=tp(np(),!0),l=tp(new sa({color:1840658,roughness:1,side:2}),!0),u=new sa({color:4866104,emissive:789001,roughness:.8,metalness:.3}),d=(e,t,n)=>{let r=new G(t,n);return r.renderOrder=3,e.add(r),r},f=(e,t,n,r=a,i=s,o=35*Vf,c=Hf*101/86,u=Hf*.9)=>{let f=t.clone().addScaledVector(n,-o/2),p=t.clone().addScaledVector(n,o/2);d(e,Jf(f,p,r,c),i);for(let t of[f,p]){let r=d(e,new Yi(u,c,20),l);r.position.copy(t),r.quaternion.setFromUnitVectors(new U(0,0,1),n)}},p=new U(1,0,0),m=new U(0,1,0),h=new On,g=new On,_=new On;r.add(h),h.add(g,_);for(let e of[1,-1]){let t=t=>0-e*(Uf-t)*Vf,r=t(0);d(g,Jf(i(r),i(0),a,Hf,-20/170,2.4873949579831933),o);for(let e=207;e<422.85714285714283;e+=170)f(g,i(t(e)),p);d(_,Jf(i(r),i(t(180)),a,Hf,0,1),c),f(h,i(t(37)),p);let l=.36,u=new Xi(l,Hf,16,8,Math.PI/2),v=u.attributes.uv;for(let e=0;e<v.count;e++)v.setXY(e,.3+v.getX(e)*.4,1-Math.abs(2*(v.getY(e)%1)-1)*.9);let y=d(h,u,tp(Zf(o.map,{vertexColors:!1})));y.position.set(r,n+l,0),y.rotation.z=e>0?Math.PI:-Math.PI/2;let b=r-e*l,x=new U(0,0,-1);d(h,Jf(i(b,n+l),i(b,zl-.05),x,Hf,.3,1.8,1,0),tp(Zf(o.map,{emissiveMap:null,emissive:0,color:0xffd8b0}))),f(h,i(b,n+l+.1),m,x,s,.16);let S=t(88),C=new U(0,0,1),w=new U(0,.8,-.6);d(h,Jf(i(S,n,.18059999999999998),i(S,n,2.6),w,Gf,.25,3.1678338001867417),o),f(h,i(S,n,2.45),C,w,s,.1,Gf*1.32,Gf*.9),f(h,i(S,n,.371),C,w,s,.13,Gf*1.22,Gf*.9),f(h,i(S),p,a,o,Gf*2.5,Hf*1.1)}let v=Array.from({length:16},(e,t)=>{let n=d(r,new Ui(.05+t%3*.03,.05,.07),u);return n.visible=!1,{m:n,v:new U}}),y=rp(r,[-1,1].map(e=>[e*277.85714285714283*Vf,n-Hf*.6,0]),0,.38),b=e=>{for(let t of v.slice(0,e))t.m.visible=!0,t.m.position.set(0+(Math.random()-.5)*2.6,n,0+(Math.random()-.5)*.5),t.v.set((Math.random()-.5)*3,Math.random()*2.5,(Math.random()-.5)*3)},x=t.hp;return(e,n)=>{let r=t.hp>0;t.hp<x&&n>=0&&b(r?6:16),x=t.hp,g.visible=r,_.visible=!r,n=Math.max(0,n);let i=(t.squeeze?.02+.03*t.tight:0)+Math.max(0,t.hit)*.25;h.position.set(0,Math.sin(e*47)*i,Math.sin(e*39)*i),y(!r&&t.wet,e);for(let e of v)e.m.visible&&(e.v.y-=14*n,e.m.position.addScaledVector(e.v,n),e.m.rotation.x+=n*9,e.m.rotation.z+=n*7,e.m.position.y<0&&(e.m.visible=!1))}}function op(e,t,n,r,i,a=1,o=1){let s=document.createElement(`canvas`);s.width=r,s.height=i,s.getContext(`2d`).drawImage(e,t,n,r,i,0,0,r,i);let c=Ol(s,!0);return c.repeat.set(a,o),c}var sp=(e,t=0xffffff)=>new sa({map:e,color:t,roughness:1,metalness:0});function cp(e,t,n,r){let i={p:[],uv:[]},a={p:[],uv:[]},o=(i,a)=>r??Math.max(n+.01,Mu(e+i/9,t+a/9)),s=(e,t,n)=>{for(let r of[0,1,2,0,2,3])e.p.push(t[r][0]-.5,t[r][1],t[r][2]-.5),e.uv.push(...n[r])};for(let e=0;e<9;e++)for(let t=0;t<9;t++){let r=[[e,t+1],[e+1,t+1],[e+1,t],[e,t]];s(a,r.map(([e,t])=>[e/9,o(e,t),t/9]),r.map(([e,t])=>[e/9,1-t/9])),n>1&&s(i,[...r].reverse().map(([e,t])=>[e/9,n,t/9]),r.map(([e,t])=>[e/9,t/9]))}for(let[r,a]of[[1,0],[-1,0],[0,1],[0,-1]])if(!(n<=1&&Ou(e+r+.5,t+a+.5,.2)&&!`PR`.includes(Y(e+r,t+a))))for(let e=0;e<9;e++){let t=e=>a>0?[e,9]:a<0?[9-e,0]:r>0?[9,9-e]:[0,e],[c,l]=t(e),[u,d]=t(e+1),f=o(c,l),p=o(u,d);s(i,[[c/9,n,l/9],[u/9,n,d/9],[u/9,p,d/9],[c/9,f,l/9]],[[e/9,n/2],[(e+1)/9,n/2],[(e+1)/9,p/2],[e/9,f/2]])}let c=e=>{let t=new Ar;return t.setAttribute(`position`,new W(e.p,3)),t.setAttribute(`uv`,new W(e.uv,2)),t.computeVertexNormals(),t};return{side:c(i),top:c(a)}}function lp(e){let t=document.createElement(`canvas`);t.width=t.height=e*64;let n=t.getContext(`2d`);n.imageSmoothingEnabled=!1;let r=(e,t,n)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7+(J-1)*19.3)*43758.5453;return r-Math.floor(r)},i=(e,t)=>{let n=t*e.reduce((e,t)=>e+t,0),r=0;for(;r<e.length-1&&(n-=e[r])>0;)r++;return r},a=[5,2,3,2,2,1.5],o=[3,2,3,4,3,3,1.5,1,.5,.7];for(let t=0;t<e;t++)for(let s=0;s<e;s++){let e=i(a,r(s,t,1));n.drawImage(q.slabs,e*128+s%2*64,t%2*64,64,64,s*64,t*64,64,64);let c=r(s,t,2)-.5;n.fillStyle=c>0?`rgba(255,235,205,${c*.16})`:`rgba(0,0,0,${-c*.4})`,n.fillRect(s*64,t*64,64,64),r(s,t,3)>.42||(n.save(),n.translate((s+.5)*64,(t+.5)*64),n.rotate(Math.floor(r(s,t,4)*4)*Math.PI/2),r(s,t,5)>.5&&n.scale(-1,1),n.drawImage(q.slabs,i(o,r(s,t,6))*64,128,64,64,-32,-32,64,64),n.restore())}return t}function up(e){let t=lp(22),n=t.getContext(`2d`);if(J===Yl.from){let[e,t]=su(Yl.f,Yl.u-Yl.w/2,0),[r,i]=su(Yl.f,Yl.u+Yl.w/2,Yl.d);n.fillStyle=`#020203`,n.fillRect(Math.min(e,r)*64,Math.min(t,i)*64,Math.abs(r-e)*64,Math.abs(i-t)*64)}let r=[],i=[];for(let[t,n,a]of e)for(let[e,o]of[[0,0],[0,1],[1,1],[0,0],[1,1],[1,0]]){let s=t-.5+e,c=a-.5+o;r.push(s,n+.35,c),i.push(s/22,1-c/22)}let a=new Ar;return a.setAttribute(`position`,new W(r,3)),a.setAttribute(`uv`,new W(i,2)),a.computeVertexNormals(),new G(a,sp(Ol(t),9736847))}var dp=()=>({p:[],uv:[]}),fp=(e,t,n)=>{for(let r of[0,1,2,0,2,3])e.p.push(...t[r]),e.uv.push(...n[r])},pp=(e,t)=>{let n=new Ar;return n.setAttribute(`position`,new W(e.p,3)),n.setAttribute(`uv`,new W(e.uv,2)),n.computeVertexNormals(),new G(n,t)},mp=(e,t)=>{let n=Math.sin(e*91.7+t*47.3)*43758.5;return n-Math.floor(n)};function hp(e,t){let{f:n,lo:r,len:i,steps:a}=ql,o=i*a,s=t?-zl:0,c=t?-2.7:0,l=dp(),u=dp(),d=(e,t,r)=>{let[i,a]=su(n,e,t);return[i,r,a]};for(let e=0;e<o;e++){let t=r-e/a,n=r-(e+1)/a,i=s+(e+1)*Jl,o=i-Jl;i<c||(fp(l,[d(n,1,i),d(t,1,i),d(t,0,i),d(n,0,i)],[[n/2,0],[t/2,0],[t/2,.5],[n/2,.5]]),fp(u,[d(t,1,o),d(t,0,o),d(t,0,i),d(t,1,i)],[[0,0],[1,0],[1,.14],[0,.14]]),fp(u,[d(n,1,c),d(t,1,c),d(t,1,i),d(n,1,i)],[[n,c/2],[t,c/2],[t,i/2],[n,i/2]]))}let f=r-i,p=s+zl;fp(u,[d(f,0,c),d(f,1,c),d(f,1,p),d(f,0,p)],[[0,0],[1,0],[1,(p-c)/2],[0,(p-c)/2]]);let m=sp(op(q.slabs,0,0,128,128),0xa8a49e),h=sp(op(q.walls,0,0,85,170),0xb8aea2);m.side=h.side=2,e.add(pp(l,m),pp(u,h))}function gp(e,t){let n=new sa({color:0x9aa0b2,roughness:.5,metalness:.4}),{f:r,u:i,w:a,d:o}=Yl,s=(i,a,o,s)=>{let[c,l]=su(r,i,a),u=new G(r%2?new Ui(s,.05,o):new Ui(o,.05,s),n);u.position.set(c,t+.02,l),e.add(u)};s(i,o,a+.08,.07),s(i,.03,a+.08,.06);for(let e of[-1,1])s(i+e*a/2,o/2,.07,o);for(let e=1;e<5;e++)s(i-a/2+a*e/5,o/2,.045,o)}function _p(e){let{f:t,u:n,len:r,steps:i,d0:a,d1:o,rise:s}=Xl,c=r*i,l=s/c,u=a,d=o+1,f=dp(),p=dp(),m=dp(),h=dp(),g=(e,n,r)=>{let[i,a]=su(t,e,n);return[i,r,a]};for(let e=0;e<c;e++){let t=n+e/i,r=t+1/i,a=(e+1)*l;fp(f,[g(t,d,a),g(r,d,a),g(r,u,a),g(t,u,a)],[[t/2,0],[r/2,0],[r/2,(d-u)/2],[t/2,(d-u)/2]]),fp(p,[g(t,u,a-l),g(t,d,a-l),g(t,d,a),g(t,u,a)],[[0,0],[d-u,0],[d-u,.08],[0,.08]])}let _=n+r,v=(e,t)=>{let n=e/18,r=Math.abs((t+.5)/28-.5)*2;return e>=0&&e<18&&t>=0&&t<28&&r<.98-.5*n*n-.3*mp(Math.floor(e/2),t<14?3:8)},y=(e,t)=>{let n=-1+t/4,r=n>u-.01&&n<d+.01;return s+(e<=0?0:r?(mp(e,t)-.5)*.05:(mp(e,t)-.3)*.35)},b=(e,t,n=y(e,t))=>g(_+e/4,-1+t/4,n);for(let e=0;e<18;e++)for(let t=0;t<28;t++)if(v(e,t)){let n=(n,r)=>[(e+n)/4/2,(t+r)/4/2];fp(m,[b(e,t+1),b(e+1,t+1),b(e+1,t),b(e,t)],[n(0,1),n(1,1),n(1,0),n(0,0)]);for(let[n,r,i,a]of[[1,0,[1,0],[1,1]],[-1,0,[0,1],[0,0]],[0,1,[1,1],[0,1]],[0,-1,[0,0],[1,0]]]){if(v(e+n,t+r))continue;let o=t/4+e/4,c=-1.5-2.5*mp(e+3,t);fp(h,[b(e+i[0],t+i[1],c),b(e+a[0],t+a[1],c),b(e+a[0],t+a[1]),b(e+i[0],t+i[1])],[[o,c/2],[o+.25,c/2],[o+.25,s/2],[o,s/2]])}}let x=op(q.slabs,0,0,128,128),S=op(q.walls,0,0,85,170),C=sp(x,0xa8a49e),w=sp(S,0xb8aea2),T=new Hr({map:op(q.walls,208,60,85,85),color:9414348}),E=new Hr({map:S,color:3819622});for(let e of[C,w,T,E])e.side=2;e.add(pp(f,C),pp(p,w),pp(m,T),pp(h,E));let D=new Ar,O=[g(n,u,.2),g(n,d,.2),g(_,d,s+.18),g(n,u,.2),g(_,d,s+.18),g(_,u,s+.18)];D.setAttribute(`position`,new W(O.flat(),3)),D.setAttribute(`color`,new W([0,0,1,0,1,1].flatMap(e=>[.02*e,.035*e,.08*e]),3)),e.add(new G(D,new Hr({vertexColors:!0,transparent:!0,blending:2,depthWrite:!1,side:2})))}function vp(e){let[t,n]=su(Zl.f,Zl.u,Zl.d),r=Zl.r*2+.1,i=document.createElement(`canvas`);i.width=i.height=32;let a=i.getContext(`2d`);a.fillStyle=`#565a66`,a.fillRect(0,0,32,32),a.fillStyle=`#3c3f49`;for(let e=0;e<90;e++)a.fillRect(mp(e,1)*32|0,mp(e,2)*32|0,2,1);a.strokeStyle=`#24262d`,a.lineWidth=2,a.strokeRect(1,1,30,30),a.strokeRect(6,6,20,20),a.fillStyle=`#8b909e`;for(let e of[3,27])for(let t of[3,27])a.fillRect(e,t,2,2);let o=new G(new Ui(r+.24,.06,r+.24),sp(op(q.walls,208,60,85,85),9076856));o.position.set(t,.03,n);let s=new G(new Ui(r,.14,r),sp(Ol(i))),c=new G(new Ji(.42,.42).rotateX(-Math.PI/2).rotateY(Math.PI/4),new Hr({color:0xd83a30}));return c.position.y=.072,s.add(c),s.position.set(t,.06,n),e.add(o,s),(e,t)=>{s.position.y+=((e?0:.06)-s.position.y)*(t<0?1:Math.min(1,t*12)),c.material.color.set(e?4906624:0xd83a30)}}function yp(e){let{x0:t,x1:n,z0:r,z1:i,deck:a,pole:o}=Ql,s=i-r,{iron:c,rim:l,rod:u,collar:d}=Mf(s),f=new On;e.add(f);for(let e of[-1,1]){let t=new G(u,c);t.rotation.y=Math.PI,t.position.set(e*o,-jf,i-s/2+.1),f.add(t);let n=new G(d,l);n.position.set(e*o,-jf,i-.06),f.add(n)}let p=new Gi(.045,.045,o*2,8).rotateZ(Math.PI/2);for(let e of[r+.35,i-.55]){let t=new G(p,c);t.position.set(0,-.16,e),f.add(t)}let m=document.createElement(`canvas`);m.width=80,m.height=192;let h=m.getContext(`2d`);for(let e=0;e<9;e++){let t=Math.round(e*192/9),n=Math.round((e+1)*192/9)-t,r=.8+.3*mp(e,4);h.fillStyle=`rgb(${104*r},${74*r},${48*r})`,h.fillRect(0,t,80,n);for(let r=0;r<14;r++)h.fillStyle=mp(e,r+20)>.5?`rgba(20,12,8,.35)`:`rgba(190,150,105,.16)`,h.fillRect(mp(e,r)*70|0,t+1+(mp(r,e)*(n-3)|0),6+mp(r,e+9)*22|0,1);h.fillStyle=`#1a110a`,h.fillRect(0,t+n-2,80,2),h.fillStyle=`#8b909e`;for(let e of[5,73])h.fillRect(e,t+(n>>1)-1,2,2)}let g=sp(Ol(m)),_=sp(Ol(m),9076856);f.add(Object.assign(new G(new Ui(a*2,.12,s-.04),[_,_,g,_,_,_])).translateY(-.06).translateZ(r+s/2));let v=new G(new Ji(n-t,.2).rotateY(Math.PI),new Hr({color:131587}));v.position.set((t+n)/2,-jf,i-.006),e.add(v);for(let r of[-1,1]){let a=new G(new Ui(n-t,.045,.05),l);a.position.set((t+n)/2,-jf+r*.12,i-.02),e.add(a)}return()=>{f.position.x=$l.x}}function bp(e,t){let n=dp(),r=dp(),i=zl;zl-Rl;for(let e=0;e<4;e++){let a=(t,n,r)=>{let[i,a]=su(e,5+t/5,n);return[i,r,a]},o=n=>{let r=5+(n+.5)/5;return t===ql.from&&e===ql.f&&r>ql.lo-ql.len&&r<ql.lo-ql.len+ql.open},s=n=>t===Yl.from-1&&e===Yl.f&&Math.abs(5+(n+.5)/5-Yl.u)<Yl.w/2+.12,c=(n,r)=>n<0||n>=60?.3:s(n)?.05:[.75,.55,.3][r]*(.35+1.1*mp(Math.floor((n+r*1.3)/2.5),e*7+r+t*31)),l=Rl/3;for(let e=-1;e<=60;e++)if(!o(e))for(let t=0;t<3;t++){let o=c(e,t),s=i-t*l,u=s-l,d=e/5,f=(e+1)/5,p=1-t/3;fp(n,[a(e,o,u),a(e+1,o,u),a(e+1,o,s),a(e,o,s)],[[d,p-.33],[f,p-.33],[f,p],[d,p]]),fp(r,[a(e,o,s),a(e+1,o,s),a(e+1,0,s),a(e,0,s)],[[d,0],[f,0],[f,o],[d,o]]),fp(r,[a(e,0,u),a(e+1,0,u),a(e+1,o,u),a(e,o,u)],[[d,0],[f,0],[f,o],[d,o]]);for(let t of[e,e+1])fp(r,[a(t,0,u),a(t,o,u),a(t,o,s),a(t,0,s)],[[0,0],[o,0],[o,.23],[0,.23]])}}let a=op(q.walls,208,60,85,85),o=sp(op(q.floors,0,18,85,78),0xf0e6d8),s=sp(a,0xffffff);o.emissive.set(4866104),o.emissiveMap=o.map,s.emissive.set(9075304),s.emissiveMap=a,o.side=s.side=2,e.add(pp(n,o),pp(r,s)),t===Yl.from-1&&gp(e,zl-.06)}function xp(e){let t=new Hr({visible:!1}),n=sp(op(q.floors,0,18,85,78)),r=[n,n,t,sp(op(q.walls,208,0,85,85),5591114),n,n],i=new Ui(1,.7,1),a=new Dn,o=[];for(let e=0;e<22;e++)for(let t=0;t<22;t++){let n=Ml[e][t];n!==`T`&&n!==`V`&&!(n===`S`&&J>ql.from)&&o.push([t+.5,-.35,e+.5])}let s=new di(i,r,o.length);s.frustumCulled=!1,o.forEach((e,t)=>{a.position.set(...e),a.updateMatrix(),s.setMatrixAt(t,a.matrix)}),e.add(s),e.add(up(o)),(J===ql.from||J===ql.from+1)&&hp(e,J>ql.from),J===Yl.from&&gp(e,0),J===Xl.from&&_p(e);let c=Rf.filter(e=>e.fl===J).map(t=>ap(e,t)),l=J===Ql.from?yp(e):null,u=J===Zl.from?vp(e):null;if(J<Bl.length-1)bp(e,J);else{let t=new G(new Ui(12.7,.4,12.7),sp(op(q.floors,0,18,832,78,1.2,1)));t.position.set(11,6.2,11),e.add(t)}let d=[],f=[],p=op(q.walls,0,0,85,170),m=op(q.walls,208,60,85,85),h=op(q.walls,416,0,85,85);for(let t=0;t<22;t++)for(let n=0;n<22;n++){let r=Ml[t][n];if(!`#PDGX`.includes(r))continue;let i=new On;i.position.set(n+.5,0,t+.5),e.add(i);let a=[],o=(e,t=0xffffff)=>{let n=sp(e,t);return a.push(n),n},s=(e,t,n,r,a,o=0,s=0)=>{let c=new G(new Ui(e,t,n),a);return c.position.set(o,r,s),i.add(c),c},c=Du(n,t),l=(e,t,n,r)=>s(c?.14:e,t,c?e:.14,n,r),u=.4,g=(e,r,a,o)=>{let s=cp(n,t,e,r);i.add(new G(s.side,a)),o&&i.add(new G(s.top,o))};if(r===`#`||`DGX`.includes(r)){let e=o(m,0xffffff);if(e.emissive.set(9075304),e.emissiveMap=m,g(r===`#`?u:Pl,void 0,o(p,0xf0e6d8),e),r===`#`){let e=sp(p,0xf0e6d8),t=sp(m,0xffffff);e.emissive.set(1315086),t.emissive.set(6970960),t.emissiveMap=m,g(0,u,e,t)}}if(r===`P`){let e=o(p,0xc09a78),t=o(h,0xc09a78);s(1,1,1,.5,[e,e,t,t,e,e])}if(r===`D`){let e=l(1,Pl-.28,.28+(Pl-.28)/2,o(Ol(q.door))),r=new On,a=c?`z`:`x`;r.position[a]=-.5,e.position[a]=.5,r.add(e),i.add(r),f.push({key:t*22+n,pivot:r,k:0,hp:10,shake:0})}let _=new On;if(i.add(_),r===`G`||r===`X`){let e=i.children.length,t=new sa({color:r===`G`?9278374:0xa02a24,roughness:.5,metalness:.6});a.push(t);for(let e=0;e<6;e++){let n=-.42+e*.168;s(.06,Pl,.06,Pl/2,t,c?0:n,c?n:0)}l(1,.08,.7,t),l(1,.08,Pl-.04,t);for(let t of i.children.slice(e))_.add(t)}for(let e of a)e.transparent=!0;d.push({x:n+.5,z:t+.5,c:r,h:r===`P`?1:Mu(n+.5,t+.5),obj:_,mats:a})}{let t=.26,n={p:[],uv:[]},r={p:[],uv:[]},i=(e,t)=>{let n=Math.sin(e*91.7+t*47.3)*43758.5;return n-Math.floor(n)};for(let e=0;e<4;e++){let a=(t,n,r)=>{let i=t/4,a=22+n;return e===0?[i,r,a]:e===1?[a,r,22-i]:e===2?[22-i,r,-n]:[-n,r,i]},o=(t,n)=>.3+(i(Math.floor(t/3),e)-.5)*.16+(i(t,e+9+(n?5:0))-.5)*.12,s=(e,t,n)=>{for(let r of[0,1,2,0,2,3])e.p.push(...t[r]),e.uv.push(...n[r])};for(let i=-1;i<=88;i++){if(J===Xl.from&&e===(Xl.f+1)%4&&i>=(5-Xl.d1-1)*4&&i<(5-Xl.d0)*4)continue;let c=i/4,l=(i+1)/4,u=o(i,t),d=o(i+1,t),f=o(i,0),p=o(i+1,0);s(n,[a(i,t,-.7),a(i+1,t,-.7),a(i+1,t,d),a(i,t,u)],[[c,0],[l,0],[l,.5],[c,.5]]),s(n,[a(i+1,0,-.7),a(i,0,-.7),a(i,0,f),a(i+1,0,p)],[[l,0],[c,0],[c,.5],[l,.5]]),s(r,[a(i,t,u),a(i+1,t,d),a(i+1,0,p),a(i,0,f)],[[c,0],[l,0],[l,.3],[c,.3]])}}let a=sp(p,0xf0e6d8),o=sp(m,0xffffff);a.emissive.set(1315086),o.emissive.set(6970960),o.emissiveMap=m;for(let[t,i]of[[n,a],[r,o]]){let n=new Ar;n.setAttribute(`position`,new W(t.p,3)),n.setAttribute(`uv`,new W(t.uv,2)),n.computeVertexNormals(),e.add(new G(n,i))}}let g=[];return Fl.forEach((t,n)=>{let r=[[0,1],[1,0],[0,-1],[-1,0]][t.face],i=Ol(q.torce);i.repeat.set(1/11,1);let a=new G(new Ji(.75,1.125),new Hr({map:i,transparent:!0,alphaTest:.1}));a.position.set(t.x-r[0]*.47,1.5,t.z-r[1]*.47),a.rotation.y=t.face*Math.PI/2,e.add(a),g.push({tex:i,ph:n*1.7})}),{blocks:d,flames:g,plate:u,doors:f,ride:l,tubes:c}}function Sp(e){let t=36+2*zl,n=new G(new Ui(12,t,12),sp(op(q.walls,0,0,624,208,12/7.3,t/2.4),0xb8b0a8));e.add(n);let r=Bl.map((t,n)=>{Vl(n);let r=new On;e.add(r);let i=new Pr(new U(0,-1,0),50),a=xp(r);return r.traverse(e=>{let t=e.material;for(let e of Array.isArray(t)?t:t?[t]:[])e.clippingPlanes=[i]}),{...a,group:r,plane:i,k:+(n===1)}});Vl(1);let i=Array.from({length:8},()=>{let t=new Wa(0xff9c58,14,7.5*Fu,1.3);return e.add(t),t}),a=()=>{n.position.set(11,10+(1-J)*zl,11),r.forEach((e,t)=>e.group.position.y=(t-J)*zl)};return a(),{show(e){n.visible=e;for(let t of r)t.group.visible=e;for(let t of i)t.visible=e},get blocks(){return r[J].blocks},exit:r[Xl.from].blocks.filter(e=>e.c===`X`),plate:r[Zl.from].plate,place:a,update(e,t,n){r.forEach((e,n)=>{e.k=t<0?+(n===J):Math.max(0,Math.min(1,e.k+(n===J?t/.4:-t/.12))),e.group.visible=n===J||e.k>0,e.plane.constant=e.k===1?50:(n-J)*zl-Rl+e.k*(zl+Rl+.5),n<J&&(e.plane.constant=50)}),r[Ql.from].ride();for(let n of r[J].tubes)n(e,t);r[J].flames.forEach((t,n)=>{let r=Fl[n];t.tex.offset.x=(r.gone?10:r.off?9:1+Math.floor(e*11+t.ph*3)%8)/11});let a=[...Ru.map((e,t)=>[e.x,e.y+1.5,e.z,11,t+20]),...Fl.flatMap((e,t)=>{let n=[[0,1],[1,0],[0,-1],[-1,0]][e.face];return e.off||e.gone?[]:[[e.x-n[0]*.1,1.6,e.z-n[1]*.1,14,t]]})];a.length>i.length&&a.sort((e,t)=>Math.hypot(e[0]-n.x,e[2]-n.z)-Math.hypot(t[0]-n.x,t[2]-n.z)),i.forEach((t,n)=>{let r=a[n];if(!r){t.intensity=0;return}t.position.set(r[0],r[1],r[2]);let i=r[4]*1.7;t.intensity=r[3]*Fu**1.3*(1+.06*Math.sin(e*13+i)+.04*Math.sin(e*7.7+i*2))});for(let n of r[J].doors){let r=+!!Bl[J].doors.has(n.key);n.k=t<0?r:n.k+(r-n.k)*Math.min(1,t*9),n.pivot.rotation.y=-n.k*1.75;let i=Bl[J].wood.get(n.key)??10;i<n.hp&&t>=0&&(n.shake=.25),n.hp=i,n.shake=Math.max(0,n.shake-Math.max(0,t)),n.pivot.visible=i>0,n.pivot.rotation.y+=Math.sin(e*70)*.22*n.shake}}}}var Cp=30,wp=48,Tp=12,Ep=Tp*522,Dp=[.009,.05,.015],Op=[.003,.018,.006],kp=[8e-4,.002,.007],Ap=[.005,.014,.045],jp=[0,0,0];function Mp(e){let t=new gr(new Float32Array(Ep*3),3),n=new gr(new Float32Array(Ep*3),3),r=new Ar;r.setAttribute(`position`,t),r.setAttribute(`color`,n);let i=new G(r,new Hr({vertexColors:!0,transparent:!0,blending:2,depthWrite:!1,side:2}));i.frustumCulled=!1,e.add(i);let a=0,o=(e,r,i,o)=>{t.setXYZ(a,Math.max(0,Math.min(22,e)),r,Math.max(0,Math.min(22,i))),n.setXYZ(a++,...o)},s=(e,t,n,r)=>{let i=r=>Pu(e.x,e.z,e.x+t*r,e.z+n*r,e.y+1.5,e.y+1);if(i(r))return r;let a=0,o=r;for(let e=0;e<6;e++){let e=(a+o)/2;i(e)?a=e:o=e}return a};return(e,c)=>{if(a=0,i.visible=c,c){for(let t of e.slice(0,Tp)){let e=nf[t.sheet],n=t.y+.04,r=e.cone*Math.PI/360,i=null;for(let a=0;a<=Cp;a++){let c=t.mind.ang-r+2*r*a/Cp,l=Math.cos(c),u=Math.sin(c),d=s(t,l,u,e.see),f=[t.x+l*d,t.z+u*d,d/e.see];if(i){o(t.x,n,t.z,Dp);for(let[e,t,r]of[i,f])o(e,n,t,Dp.map((e,t)=>e+(Op[t]-e)*r))}i=f}for(let r=0;r<wp;r++){let i=r/wp*Math.PI*2,a=(r+1)/wp*Math.PI*2,s=e.hear,c=s-.16,l=(e,r,i)=>o(t.x+Math.cos(e)*r,n,t.z+Math.sin(e)*r,i);l(i,0,jp),l(i,c,kp),l(a,c,kp),l(i,c,kp),l(i,s,Ap),l(a,s,Ap),l(i,c,kp),l(a,s,Ap),l(a,c,kp)}}r.setDrawRange(0,a),t.needsUpdate=n.needsUpdate=!0}}}var Np=`NO HOPE.BUIO.DIE.OMBRA.SILENZIO.NESSUNO.DORMI.TORNA.SOGNO.SOTTO.NON GUARDARE.FREDDO.ASCOLTA.RESTA.HUSH.ROT.WAKE UP.BELOW.NOT ALONE.MIRROR.AGAIN.AGAIN.DENTRO.MUORI.TACI.MAI.PIÙ GIÙ.CHI SEI`.split(`.`),Pp={w:1024,h:512,scale:1.25},Fp=null,Ip=()=>Fp??=Lp();function Lp(){let t=document.createElement(`canvas`);t.width=Pp.w,t.height=Pp.h;let n=t.getContext(`2d`);n.fillStyle=`#fff`,n.textBaseline=`top`;let r=7,i=()=>(r=r*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<Pp.h;e+=13){n.font=`bold ${10+Math.floor(i()*3)}px monospace`;let t=-Math.floor(i()*60);for(;t<Pp.w;){let r=Np[Math.floor(i()*Np.length)];n.globalAlpha=.55+i()*.45,n.fillText(r,t,e),n.fillText(r,t+Pp.w,e),n.fillText(r,t-Pp.w,e),t+=n.measureText(r).width+3+Math.floor(i()*5)}}let a=new zi(t);return a.wrapS=a.wrapT=e,a.minFilter=c,a.magFilter=o,a}var Rp=`
#define MAXB 48
#define MAXT 32
uniform vec3 uB[MAXB]; uniform int uNB; uniform vec3 uT[MAXT]; uniform int uNT;
uniform vec4 uBox; uniform vec2 uC; uniform float uTime, uRefl, uOn, uFY, uCL;
uniform sampler2D uWords; uniform vec3 uWT;
float wd(float d){ return mod(d + ${Tl/2}.0, ${Tl}.0) - ${Tl/2}.0; }
vec4 shadeAt(float s, float y){
  float sx = wd(s - uBox.x);
  if (sx < 0.0 || sx > uBox.z || y < uBox.y || y > uBox.w) return vec4(-1.0);
  float f = 0.0;
  for (int i = 0; i < MAXB; i++) { if (i >= uNB) break; vec3 b = uB[i]; float dx = wd(s - b.x), dy = y - b.y; f += b.z * b.z / (dx*dx + dy*dy + 1.0); }
  float mx = 0.0;
  for (int k = 0; k < MAXT - 1; k++) { if (k >= uNT - 1) break;
    vec3 A = uT[k], C = uT[k+1]; vec2 sg = vec2(wd(C.x - A.x), C.y - A.y); float L2 = max(dot(sg, sg), 1.0);
    vec2 w = vec2(wd(s - A.x), y - A.y); float u = clamp(dot(w, sg) / L2, 0.0, 1.0); vec2 e = w - sg * u; float r = mix(A.z, C.z, u);
    mx = max(mx, r*r / (dot(e, e) + 1.0)); }
  f += mx;
  if (f < 0.7) return vec4(-1.0);
  float a = smoothstep(0.7, 1.6, f);
  // parole: increspature in cerchi attorno al centro, più forti e più storte quando ti muovi
  vec2 d = vec2(wd(s - uC.x), y - uC.y); float dd = length(d) + 0.01;
  float rp = sin(dd * 0.16 - uTime * 7.0) * (2.5 + 4.0 * uRefl);
  float sw = (0.35 + 0.9 * uRefl) * sin(uTime * 1.3) * exp(-dd / 90.0);          // vortice: le righe si torcono
  vec2 q = d + d / dd * rp; q = vec2(q.x * cos(sw) - q.y * sin(sw), q.x * sin(sw) + q.y * cos(sw));
  vec2 wuv = q / uWT.z; wuv.y += sin(wuv.x * 0.08 + uTime * 3.0) * (1.0 + 2.0 * uRefl);
  float m = texture2D(uWords, wuv / uWT.xy).a * a * smoothstep(0.03, 0.45, uRefl);   // le parole appaiono solo mentre ti muovi
  vec3 col = vec3(0.9, 0.08, 0.1) * m * 1.1;
  float cd = length(d);
  col += vec3(1.0, 0.25, 0.2) * (smoothstep(22.0, 0.0, cd) * 0.18 + smoothstep(5.0, 3.0, cd) * 2.0);   // il punto rosso: sei tu
  return vec4(col, a * 0.94);   // premoltiplicato: la superficie sotto perde luce, le parole si aggiungono
}`;Rp+``,Rp+``,Rp+``,Rp+``;var zp=.14,Bp=.04;function Vp(e,t,n){let r=e=>Math.max(...t.map(t=>e.depth(t)));return e.map(e=>({d:e,k:r(e)})).filter(e=>e.k>-n).sort((e,t)=>t.k-e.k).slice(0,4).map(e=>e.d)}var Hp=(e,t)=>t.map(t=>{let n=t.depth(e);return n>-.14&&t.sees(e)?n+zp:0});function Up(e,t,n,r,i,a){for(let o=0;o<2;o++)n.forEach((n,s)=>{let c=n.depth(e)-r[s]+i*Math.max(.3,1-r[s]*5);if(c<=0||r[s]>50)return;let l=e.nx?[0,0,1]:[1,0,0],u=e.ny?[0,0,1]:[0,1,0],d=(t,r)=>n.depth({...Vu(e),x:e.x+t[0]*r,y:e.y+t[1]*r,z:e.z+t[2]*r}),f=d(l,-.04)-d(l,Bp),p=d(u,-.04)-d(u,Bp),m=Math.hypot(f,p);if(m<1e-6)return;f/=m,p/=m;let h=[e.x-t[0],e.y-t[1],e.z-t[2]].reduce((e,t,n)=>e+t*(u[n]*f-l[n]*p),0),g=o?0:Math.sign(h)*c*a,_=f*c-p*g,v=p*c+f*g;e.x+=l[0]*_+u[0]*v,e.y+=l[1]*_+u[1]*v,e.z+=l[2]*_+u[2]*v})}var Wp=(e,t)=>.2*Dt.smoothstep(e,.7,1.1)+.8*Math.max(0,Math.min(1,(e-1)/Math.max(.5,t-1))),Gp=3,Kp=68,qp=.34,Jp=32,Yp=`varying vec3 vP, vN, vW; 
#ifdef RAD
uniform float uAxis;
#endif
void main(){ vP = position; vN = normal; vec3 p = position;
#ifdef RAD
  float f = -uAxis / RAD, s = p.x - uAxis, k = max(1e-4, clamp(1. - p.z / FLAT, 0., 1.) / RAD);   // il silo: la carta (vedi chart in silo.ts) si incurva solo qui
  float u = sin(k * s) / k, w = RAD - p.z - (1. - cos(k * s)) / k; p = vec3(w * sin(f) - u * cos(f), p.y, w * cos(f) + u * sin(f));
#endif
  vW = p; gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.0); }`,Xp=`
uniform vec4 uB[${Kp}], uO[${Kp}], uL[4], uS[${Jp}]; uniform vec4 uT[${Gp}], uTN[${Gp}], uTO[${Gp}]; uniform vec3 uTD[${Gp}]; uniform int uN; uniform vec3 uC, uC2; uniform float uTime, uRefl, uGhost, uHole, uWater; uniform vec3 uH;
uniform sampler2D uWords; uniform vec3 uWT;
varying vec3 vP, vN, vW;
vec2 flat2(vec3 p){ return vN.y > 0.5 ? p.xz : abs(vN.x) > 0.5 ? vec2(p.z, -p.y) : vec2(p.x, -p.y); }
void main(){
  // il bordo respira: onde lente e fitte che non si fermano mai
  vec3 p = vP + 0.022 * (sin(vP.yzx*9.0 + uTime*vec3(1.9,2.3,1.6)) + sin(vP.zxy*15.0 - uTime*vec3(2.6,2.1,3.0)) * 0.6) * (1.0 - abs(vN));
  // le cupole di luce: quanto questo punto è dentro ognuna. Il taglio non ondeggia: il confine è un arco esatto
  vec4 dome;
  for (int j = 0; j < 4; j++) { vec3 q = vW - uL[j].xyz;
#ifndef RAD
    q.y = max(0.0, q.y);
#endif
    dome[j] = uL[j].w - length(q); }
  float f = 0.0, rimL = 0.0;
  for (int i = 0; i < ${Kp}; i++) { vec3 d = p - uB[i].xyz; float w = max(0.0, 1.0 - dot(d,d) / (uB[i].w*uB[i].w)); if (w <= 0.0) continue;
    vec4 o = dome - uO[i]; float cut = max(max(o.x, o.y), max(o.z, o.w)); w *= w * (1.0 - smoothstep(-0.02, 0.0, cut)); f += w; rimL += w * smoothstep(-0.07, -0.03, cut); }
  // il filo: un pezzo d'ombra minimo lungo tutta la corda, che la luce non taglia e che non si sgrana mai
  float sd = 9.0;
  for (int i = 1; i < ${Jp}; i++) { if (i >= uN) break; if (uS[i].w < 0.5) continue; vec3 s = uS[i].xyz - uS[i-1].xyz, o = p - uS[i-1].xyz; sd = min(sd, length(o - s * clamp(dot(o, s) / max(1e-5, dot(s, s)), 0.0, 1.0))); }
  f += 1.6 * (1.0 - smoothstep(0.06, 0.14, sd));
  // le punte di freccia: da goccia tonda a cuspide con le alette all'indietro; oltre uno spigolo si piegano con la superficie
  for (int j = 0; j < ${Gp}; j++) { float k = uT[j].w; if (k < 0.01) continue; vec3 N = uTN[j].xyz, q = p - uT[j].xyz; float h = dot(q, N), nn = dot(vN, N);
    if (nn < -0.5 || (nn > 0.5 && abs(h) > 0.3)) continue; if (nn <= 0.5) q -= (N + vN) * h;
    float x = dot(q, uTD[j]), y = abs(dot(q, cross(N, uTD[j]))), s = 0.7 + 0.45 * k, L = 0.66 * s, W = 0.56 * s, B = 0.36 * s; if (abs(x) > 2.5 || y > 1.0) continue;
    float e1 = (x * W + (y - W) * (L + B) + B * W) / length(vec2(W, L + B)), e2 = (-x - 0.04 - (B - 0.04) * y / W) * 0.85, g = max(0.06 - abs(e1 - e2), 0.0) / 0.06;
    float t = mix(length(vec2(x, y)) - 0.28, max(e1, e2) + g * g * 0.015, smoothstep(0.0, 0.7, k));
    if (uTN[j].w > 0.0) t = min(t, length(vec2(x - clamp(x, -uTN[j].w, 0.0), y)) - 0.1 * s);
    vec4 o = dome - uTO[j]; f += 3.0 * smoothstep(0.07, -0.05, t) * smoothstep(0.0, 0.25, k) * (1.0 - smoothstep(-0.02, 0.0, max(max(o.x, o.y), max(o.z, o.w)))); }
  float hd = min(distance(vP, uC2), distance(vP, uH)); f += uHole * 3.0 * smoothstep(0.42, 0.3, hd);   // il buco resta aperto anche se il liquido è altrove
  if (f < 0.12) discard;
  float a = smoothstep(0.35, 1.5, f), halo = smoothstep(0.12, 0.6, f) * (1.0 - a);
  vec3 C = distance(vP,uC) < distance(vP,uC2) ? uC : uC2;
  float dd = distance(vP, C) * 64.0 + 0.01; vec2 d = flat2(vP - C) * 64.0;
  vec2 q = d + d/dd * sin(dd*0.16 - uTime*7.0) * (2.5 + 4.0*uRefl);
  float sw = (0.35 + 0.9*uRefl) * sin(uTime*1.3) * exp(-dd/90.0);
  q = vec2(q.x*cos(sw) - q.y*sin(sw), q.x*sin(sw) + q.y*cos(sw));
  vec2 wuv = q / uWT.z; wuv.y += sin(wuv.x*0.08 + uTime*3.0) * (1.0 + 2.0*uRefl);
  float m = texture2D(uWords, wuv / uWT.xy).a * a * smoothstep(0.03, 0.45, uRefl);
  vec3 col = mix(vec3(0.9, 0.08, 0.1), vec3(0.08, 0.42, 1.0), uWater) * m * 1.1 + vec3(0.12, 0.07, 0.2) * halo;
  col += vec3(1.0, 0.25, 0.2) * (smoothstep(22.0, 0.0, dd)*0.18 + smoothstep(5.0, 3.0, dd)*2.0) * a;
  col = mix(col, vec3(0.34, 0.18, 0.6), 0.75 * a * smoothstep(0.3, 0.9, rimL / f));   // il filo viola dove preme contro la luce
  // il punto bloccato è un buco: nero pieno, con l'orlo che ribolle
  float rim = 0.33 + 0.02*sin(uTime*5.0 + vP.x*14.0 + vP.y*11.0 + vP.z*17.0), h = uHole * a;
  col = mix(col, vec3(0.0), h * (1.0 - smoothstep(rim - 0.05, rim, hd)));
  col += h * vec3(0.55, 0.22, 0.95) * smoothstep(0.05, 0.0, abs(hd - rim));
  gl_FragColor = vec4(col, max(a*0.94, halo*0.45)) * uGhost;
}`,Zp=`
uniform sampler2D map, uWords; uniform vec4 rect; uniform vec2 texel, uSize; uniform vec3 uWT; uniform float uTime, uFade;
varying vec2 vUv;
float on(vec2 uv){ vec2 k = (uv - rect.xy) / rect.zw; return k.x < 0.0 || k.y < 0.0 || k.x > 1.0 || k.y > 1.0 ? 0.0 : step(0.5, texture2D(map, uv).a); }
void main(){
  vec2 w = texel * vec2(sin(vUv.y*70.0 + uTime*5.0) + 0.6*sin(vUv.y*131.0 - uTime*7.0), 0.6*sin(vUv.x*80.0 + uTime*4.0)), uv = rect.xy + vUv*rect.zw + w * (0.8 + 9.0*uFade);
  float a = on(uv), lo = 1.0, hi = 0.0;
  for (int i = 0; i < 8; i++) { float t = float(i) * 0.7854, k = on(uv + texel * 1.6 * vec2(cos(t), sin(t))); lo = min(lo, k); hi = max(hi, k); }
  if (hi < 0.5) discard;
  vec2 p = vec2(vUv.x, -vUv.y) * uSize * 64.0; p += 2.5 * sin(p.yx*0.11 + uTime*vec2(5.0, 6.0)) + uTime * vec2(9.0, -13.0);
  float m = texture2D(uWords, p / uWT.z / uWT.xy).a * a, rim = a * (1.0 - lo);
  vec3 col = vec3(0.9, 0.08, 0.1) * m * 1.1 * (1.0 - rim) + vec3(0.80, 0.66, 1.0) * rim + vec3(0.2, 0.1, 0.34) * (1.0 - a);
  gl_FragColor = vec4(col, max(a * 0.96, 0.45)) * (1.0 - uFade);
}`;function Qp(e,t){let n=new jl(e,t),r={uTime:{value:0},uFade:{value:0},uSize:{value:new Ot(e.cw*e.px/64,e.ch*e.px/64)},uWords:{value:Ip()},uWT:{value:new U(Pp.w,Pp.h,Pp.scale)}};return Object.assign(n.mat.uniforms,r),n.mat.fragmentShader=Zp,n.mesh.visible=!1,{actor:n,u:r}}function $p(e){let t={uTime:{value:0},uOpen:{value:0},uPull:{value:0},uLen:{value:2.2}},n=.3,r=new G(new Ji(2.6,zl+n).translate(0,(zl+n)/2,0),new aa({uniforms:t,vertexShader:Yp,transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205,fragmentShader:`uniform float uTime, uOpen, uPull, uLen; varying vec3 vP;
    float body(vec2 p){   // p.y: distanza dal soffitto verso il basso
      vec2 q = p / vec2(0.95 * uOpen + 0.001, 0.19); float d = dot(q, q) < 1.0 ? 1.0 : 0.0;
      for (int i = 0; i < 6; i++) {
        float f = float(i), x = (f - 2.5) * 0.27 + 0.05 * sin(f * 5.1), side = 1.0 - abs(f - 2.4) / 3.6, T = 6.5 + 1.7 * fract(f * 0.618);
        float c = fract(uTime / T + f * 0.381), len = uLen * (0.12 + 0.88 * side * (0.78 + 0.22 * sin(f * 7.3))) * uOpen;
        float g = c < 0.62 ? smoothstep(0.0, 0.62, c) : 1.0 - 0.8 * smoothstep(0.62, 1.0, c);   // cola piano, poi rientra
        float l = len * mix(0.2, 1.0, g), k = p.y / l;
        float w = mix(0.17, 0.028, pow(clamp(k, 0.0, 1.0), 0.55)) + 0.035 * smoothstep(0.85, 0.96, k) * g;   // la punta si gonfia prima di staccarsi
        if (p.y > 0.0 && k < 1.0 && abs(p.x - x - 0.012 * sin(p.y * 6.0 + uTime * 0.9 + f)) < w) d = 1.0;
        float t = (c - 0.62) * T, y = len + 0.1 + 0.25 * t + 1.6 * t * t; vec2 b = (p - vec2(x, y)) / vec2(0.055, 0.06 + 0.07 * min(1.0, t));   // la goccia cade
        if (t > 0.0 && uOpen > 0.99 && dot(b, b) < 1.0) d = 1.0;
      }
      if (uPull > 0.0 && p.y > 0.0 && p.y < uPull && abs(p.x - 0.03 * sin(p.y * 3.0 - uTime * 2.0)) < 0.075 + 0.12 * pow(abs(p.y / uPull * 2.0 - 1.0), 4.0)) d = 1.0;
      return d;
    }
    void main(){
      const float PX = 0.036; vec2 p = (floor(vec2(vP.x, ${zl.toFixed(2)} - vP.y) / PX) + 0.5) * PX;   // a scatti di pixel, come i personaggi
      if (body(p) > 0.5) { gl_FragColor = vec4(0.008, 0.005, 0.014, 1.0); return; }
      float r = max(max(body(p + vec2(PX, 0.0)), body(p - vec2(PX, 0.0))), max(body(p + vec2(0.0, PX)), body(p - vec2(0.0, PX))));
      if (r < 0.5) discard; gl_FragColor = vec4(0.34, 0.18, 0.6, 1.0) * 0.8;   // bordo viola, come l'ombra a terra
    }`}));r.renderOrder=6,r.visible=!1,r.frustumCulled=!1,e.add(r);let i=0;return(e,n,a,o,s)=>{if(e&&!r.visible&&(i=a),r.visible=!!e,!e)return;let c=Math.min(1,(a-i)/1.2);r.position.set(e.x,e.y,e.z),r.rotation.y=n,t.uTime.value=a,t.uOpen.value=1-(1-c)**3,t.uPull.value=o,t.uLen.value=s}}var em=(e,t)=>e.flat?.5:e.box?(vd+.03)/Math.max(Math.abs(Math.cos(t)),Math.abs(Math.sin(t))):.43,tm=e=>e.box?Sd(e)+(e.flat?.08:0):1.45,nm=.47,rm=24,im=5;function am(){let e=[],t=[],n=[],r=(r,i,a,o)=>{for(let[n,s]of[[0,0],[1,0],[1,1],[0,1]])e.push(...r.map((e,t)=>e+i[t]*n+a[t]*s+o[t]*.012)),t.push(...o);n.push(...r.map((e,t)=>e+i[t]/2+a[t]/2))};for(let e=0;e<22;e++)for(let t=0;t<22;t++){let n=bu(Y(t,e));if(!(n<0||ou(Y(t,e)))){n<5&&r([t,n,e],[1,0,0],[0,0,1],[0,1,0]);for(let[i,a]of[[1,0],[-1,0],[0,1],[0,-1]]){let o=[-2,-1,0,1,2.1,3,4,5,6];for(let s=Y(t+i,e+a)===`V`&&n!==6?0:2;s<8;s++){let n=o[s],c=o[s+1]-n,l=n+c/2;!Ou(t+.5,e+.5,l)||!ou(Y(t+i,e+a))&&Ou(t+i+.5,e+a+.5,l)||r([t+ +(i>0),n,e+ +(a>0)],i?[0,0,1]:[1,0,0],[0,c,0],[i,0,a])}}}}if(J===ql.from||J===ql.from+1){let{f:e,lo:t,len:n,steps:i,open:a}=ql,o=n*i,s=J>ql.from,c=s?-zl:0,l=(t,n)=>{let r=su(e,0,0),i=su(e,t,n);return[i[0]-r[0],0,i[1]-r[1]]},u=(t,n,r)=>{let[i,a]=su(e,t,n);return[i,r,a]};for(let e=s?o-a*i:0;e<o;e++){let n=t-(e+1)/i,a=c+(e+1)*Jl,o=1/i;if(r(u(n,0,a),l(o,0),l(0,1),[0,1,0]),r(u(n+o,0,a-Jl),l(0,1),[0,Jl,0],l(1,0)),s)r(u(n,1,a),l(o,0),[0,-a,0],l(0,-1));else for(let e=0;e<a;e++)r(u(n,1,e),l(o,0),[0,Math.min(1,a-e),0],l(0,1))}if(s){let e=t-n+a;for(let t=0;t<2.6;t+=1.3)r(u(e,0,-t),l(0,1),[0,-1.3,0],l(-1,0))}}if(J===Xl.from){let{f:e,u:t,len:n,steps:i,d0:a,d1:o,rise:s}=Xl,c=n*i,l=s/c,u=su(e,0,0),d=su(e,1,0),f=su(e,0,1),p=[d[0]-u[0],0,d[1]-u[1]],m=[f[0]-u[0],0,f[1]-u[1]];for(let n=0;n<c;n++)for(let s=a;s<=o;s++){let[a,o]=su(e,t+n/i,s);r([a,(n+1)*l,o],p.map(e=>e/i),m,[0,1,0]),r([a,n*l,o],m,[0,l,0],p.map(e=>-e))}}let i=J===Ql.from?n.length/3:-1;if(i>=0)for(let e=Ql.z0;e<Ql.z1;e++)for(let t=0;t<2;t++)r([-1,0,e],[2,0,0],[0,0,1],[0,1,0]);let a=new Ar;a.setAttribute(`position`,new W(e,3)),a.setAttribute(`normal`,new W(t,3));let o=new gr(new Uint16Array(n.length*2),1);return o.setUsage(Be),a.setIndex(o),{g:a,mid:n,index:o,deck:i,at:0}}function om(e,t,n){let r=n?[{...n.skin,deck:-1,at:0}]:Bl.map((e,t)=>(Vl(t),am())),i=n?.drift??od;n||Vl(ql.from);let{g:a,mid:o,index:s}=r[n?0:J],c={uB:{value:Array.from({length:Kp},()=>new Jt)},uO:{value:Array.from({length:Kp},()=>new Jt)},uN:{value:0},uS:{value:Array.from({length:Jp},()=>new Jt)},uL:{value:Array.from({length:4},()=>new Jt)},uC:{value:new U},uC2:{value:new U},uT:{value:Array.from({length:Gp},()=>new Jt)},uTN:{value:Array.from({length:Gp},()=>new Jt)},uTO:{value:Array.from({length:Gp},()=>new Jt)},uTD:{value:Array.from({length:Gp},()=>new U)},uAxis:{value:0},uTime:{value:0},uRefl:{value:0},uHole:{value:0},uWater:{value:0},uH:{value:new U},uWords:{value:Ip()},uWT:{value:new U(Pp.w,Pp.h,Pp.scale)}},l=$p(e),u=[[3,1],[6,.4]].map(([t,r])=>{let i=new G(a,new aa({uniforms:{...c,uGhost:{value:r}},vertexShader:Yp,fragmentShader:Xp,defines:n?.radius?{RAD:n.radius.toFixed(5),FLAT:n.flat.toFixed(5)}:{},transparent:!0,depthWrite:!1,side:2,depthFunc:t,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,blending:5,blendSrc:201,blendDst:205}));return i.frustumCulled=!1,i.renderOrder=5,e.add(i),i}),d=new Ar,f=new gr(new Float32Array(450),3),p=new gr(new Float32Array(450),3),m=[];for(let e=0;e<im;e++)for(let t=0;t<rm;t++){let n=e*25+t,r=n+rm+1;m.push(n,n+1,r+1,n,r+1,r)}d.setAttribute(`position`,f),d.setAttribute(`normal`,p),d.setIndex(m);let h=new G(d,u[0].material);h.frustumCulled=!1,h.renderOrder=6,h.visible=!1,e.add(h);let g=Array.from({length:Kp},(e,t)=>({x:0,y:0,z:0,nx:0,ny:1,nz:0,vx:0,vy:0,vz:0,q:(t+.5)/Kp,k:74-50*Math.sqrt(t*.755%1),r:Math.sqrt(t*.755%1),a:t*2.4,w:.25+.5*(t*.37%1),u:0,size:1,arm:0,coil:!1,own:[],free:[0,0,0]})),_=1,v=1,y=1;function b(e){let t=g.filter(e=>!e.coil),n={x:0,y:0,z:0,nx:0,ny:1,nz:0},r=0,i=t.map(t=>e?[t.x,t.y,t.z]:t.free),a=t.map(t=>(.75*qp*(e?_:y)*t.size)**2);return t.forEach((o,s)=>{let c=Math.sqrt(a[s]),l=+!!o.ny;n.nx=o.nx,n.ny=o.ny,n.nz=o.nz;for(let u=0;u<7;u++){let d=u*2.4+s,f=c*Math.sqrt((u+.5)/7),p=Math.cos(d)*f,m=Math.sin(d)*f;n.x=i[s][0]+(o.nx?0:p),n.y=i[s][1]+(l?0:m),n.z=i[s][2]+(l?m:o.nx?p:0);let h=e?x.map(e=>e.depth(n)):[],g=e=>h.every((t,n)=>t<e[n]);if(!g(o.own))continue;let _=0;for(let r=0;r<t.length;r++){let o=i[r][0]-n.x,s=i[r][1]-n.y,c=i[r][2]-n.z;o*o+s*s+c*c<=a[r]&&(!e||g(t[r].own))&&_++}r+=a[s]/7/Math.max(1,_)}}),r}let x=[],S=0,C=!1,w=Array.from({length:Gp},()=>({e:{x:0,y:0,z:0,nx:0,ny:1,nz:0},d:[1,0,0],k:0,stem:0})),T=!1,E=[0,0,0],D=[0,0,0];function O(e,t,n,r,a,o,s,c){let l=fd(e),u=Math.min(1,l/Math.max(.1,n)),d=Math.min(1,l/.7),f=[0];for(let t=1;t<e.length;t++)f.push(f[t-1]+Uu(e[t-1],e[t]));let p=d*(.22+.43*u),m=.56*_*Math.sqrt(1-p),h=Hp(e[0],x),v=Hp(e[e.length-1],x),b=g.map(n=>{let i=!!c&&n.q>.53,o=c?n.q/.53:n.q;if(n.coil&&!i&&(Math.abs(wu(n.x,n.z))<.01?Object.assign(n,{y:0,nx:0,ny:1,nz:0}):Object.assign(n,Vu(e[Math.round(n.u*(e.length-1))])),n.vx=n.vy=n.vz=0),n.coil=i,i){n.own=x.map(()=>99);let e=c.b,t=(n.q-1+nm)/nm,i=c.spin*t*Math.PI*3.4+r*.5,a=e.box?1:1-.16*c.tight+(.03+.05*c.tight)*Math.sin(r*(4+8*c.tight)+t*4),o=em(e,i)*a;return n.u=c.end,n.arm=1,n.size=e.box?.95:.92-.14*t,[e.x+Math.cos(i)*o,e.y+.1+t*(tm(e)-.3),e.z+Math.sin(i)*o]}let s=0;if(o>1-p){let e=(o-1+p)/p;s=1.35-Math.sqrt(1.8225-1.7*e)}let g=t?1-s:s,b=(6+7*n.w)/Math.max(.5,l)*a;n.u+=Math.max(-b,Math.min(b,g-n.u));let C=n.u,T=t?1-C:C,E=1;for(;E<e.length-1&&f[E]<C*l;)E++;let D=e[E-1],O=e[E],k=f[E]-f[E-1],A=k>1e-5?Math.max(0,Math.min(1,(C*l-f[E-1])/k)):0,ee=A<.5?D:O,j=[D.x+(O.x-D.x)*A,D.y+(O.y-D.y)*A,D.z+(O.z-D.z)*A],te=ee.ny?[1,0,0]:[+!ee.nx,0,+!!ee.nx],M=ee.ny?[0,0,1]:[0,1,0],N=n.a+r*n.w*.45+.6*Math.sin(r*.7+n.a*1.7),P=1+.3*Math.sin(3*N-r*.8)+.22*Math.sin(5*N+r*1.3)+.14*Math.sin(2*N+r*1.9+n.q*9),F=Math.max(0,1-T*l/(.9*_)),I=T<.01?m:m*.55*F*F+.07*_*(1-T),ne=Math.max(w[0].k*(1-C*l/.9),w[1].k*(1-(1-C)*l/.9),0),re=I*n.r*P*(1-.65*Math.min(1,ne*1.4)),ie=Math.cos(N)*re,ae=Math.sin(N)*re;n.arm=Math.min(1,T*l/.5),n.size=1-T*.3*d-.1*u;let oe={x:j[0]+te[0]*ie+M[0]*ae,y:j[1]+te[1]*ie+M[1]*ae,z:j[2]+te[2]*ie+M[2]*ae,nx:ee.nx,ny:ee.ny,nz:ee.nz};return n.own=x.map((e,t)=>e.depth(n)>-.5&&!e.sees(n)?99:Math.max(S,h[t]-.45*C*l,v[t]-.45*(1-C)*l)),n.free=j.map((e,t)=>e+(te[t]*ie+M[t]*ae)*y/_),Up(oe,j,x,n.own,(.06+.12*n.arm)*_,.6*(1-n.arm)),[oe.x,oe.y,oe.z]}),C=g.map((e,t)=>{let n=e.k+(150-e.k)*e.arm;return[(b[t][0]-e.x)*n,(b[t][1]-e.y)*n,(b[t][2]-e.z)*n]});for(let[t,n]of[[e[0],o],[e[e.length-1],s]])g.forEach((e,r)=>{let i=1-Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)/(.55*_);i<=0||e.arm>.5||(C[r][0]+=(n[0]-e.vx)*7*i,C[r][1]+=(n[1]-e.vy)*7*i,C[r][2]+=(n[2]-e.vz)*7*i)});for(let e=0;e<Kp;e++)for(let t=e+1;t<Kp;t++){let n=g[e],r=g[t],i=(r.x-n.x)/_,a=(r.y-n.y)/_,o=(r.z-n.z)/_,s=i*i+a*a+o*o;if(s>.1||s<1e-8)continue;let c=Math.sqrt(s),l=1-c/.3162,u=(c<.15?-30*(1-c/.15):1.1*l*(1-Math.max(n.arm,r.arm)))/c*_,d=5*l,f=i*u+(r.vx-n.vx)*d,p=a*u+(r.vy-n.vy)*d,m=o*u+(r.vz-n.vz)*d;C[e][0]+=f,C[e][1]+=p,C[e][2]+=m,C[t][0]-=f,C[t][1]-=p,C[t][2]-=m}g.forEach((t,n)=>{let r=Math.exp(-(4.8+9*t.arm)*a);t.vx=(t.vx+C[n][0]*a)*r,t.vy=(t.vy+C[n][1]*a)*r,t.vz=(t.vz+C[n][2]*a)*r;let o=t.x,s=t.y,c=t.z,l=e=>Math.max(-.2,Math.min(.2,e*a));t.coil?(t.x+=l(t.vx),t.y+=l(t.vy),t.z+=l(t.vz)):(i(t,l(t.vx),l(t.vy),l(t.vz),b[n][1]-t.y),t.vx=(t.x-o)/a,t.vz=(t.z-c)/a,t.vy=(t.y-s)/a,Math.hypot(b[n][0]-t.x,b[n][1]-t.y,b[n][2]-t.z)>(1.6-.8*t.arm)*_&&Object.assign(t,Vu(e[Math.round(t.u*(e.length-1))]),{vx:0,vy:0,vz:0}))})}return{drops:g,arrows:w,get swell(){return v},cover:b,coil(e){C=e},drink(e,t){let n=c.uWater;n.value+=(+!!e-n.value)*Math.min(1,t*5)},grow(e,t){y+=(e-y)*Math.min(1,t*9),_=y*v},hole(e,t,n,r,i,a=0,o=2.2){c.uHole.value=+!!e;let s=t??{x:0,y:-999,z:0};c.uH.value.set(s.x,s.y,s.z),l(n,r,i,a,o)},move(){({g:a,mid:o,index:s}=r[n?0:J]);for(let e of u)e.geometry=a;T=!1},wear(e){a.dispose(),{g:a,mid:o,index:s}=e;for(let e of u)e.geometry=a;T=!1},ferry(){let e=r[n?0:J],t=$l.x-e.at;if(e.deck<0||!t)return;e.at=$l.x;let i=e.g.getAttribute(`position`),[a,o]=ru(),s=i.count/4;for(let t=e.deck;t<s;t++){let n=(t-e.deck)%2,r=n?(a+o)/2:a,s=n?o:(a+o)/2;e.mid[t*3]=(r+s)/2,[r,s,s,r].forEach((e,n)=>i.setX(t*4+n,e))}if(i.needsUpdate=!0,Math.abs(t)<.5)for(let e of g)e.ny&&Math.abs(e.y)<.01&&Y(e.x,e.z)===`V`&&(e.x+=t,iu(e))},turn(e,t,n){c.uAxis.value=e;for(let e of g)e.ny&&n(e),t(e);for(let e of w)if(e.e.ny){let t={vx:e.d[0],vz:e.d[2]};n(t),e.d=[t.vx,0,t.vz]}for(let e of[E,D]){let n={x:e[0],y:e[1],z:e[2]};t(n),e[0]=n.x,e[2]=n.z}},update(e,n,r,i,l,d,m,k,A=[]){for(let t of u)t.visible=e;if(h.visible=e&&!!k,!e){T=!1;for(let e of w)e.k=0;return}if(!T){T=!0;for(let e of g)Object.assign(e,Vu(n[0]),{vx:0,vy:0,vz:0,u:0,coil:!1});for(let e of[E,D])[e[0],e[1],e[2]]=[n[0].x,n[0].y,n[0].z]}let ee=(e,t)=>{let n=[t.x-e[0],t.y-e[1],t.z-e[2]].map(e=>m?Math.max(-6,Math.min(6,e/m)):0);return[e[0],e[1],e[2]]=[t.x,t.y,t.z],n},j=ee(E,n[0]),te=ee(D,n[n.length-1]);x=Vp(t(),n,1.6*_);let M=C||!!k||[n[0],n[n.length-1]].some(e=>x.some(t=>t.depth(e)>0&&t.sees(e)));S=Math.max(0,Math.min(4,S+(M?9:-9)*m)),w.forEach((e,t)=>{let r=A[t],i=e.e;if(e.k+=((r?.k??0)-e.k)*Math.min(1,m*(r?12:9)),e.k<.01&&!r&&(e.k=0),r){e.stem=r.stem??0,e.e=Vu(r.e);let t=e.k>.05&&i.nx===r.e.nx&&i.ny===r.e.ny&&i.nz===r.e.nz?Math.min(1,m*14):1,n=e.d.map((e,n)=>e+(r.d[n]-e)*t),a=Math.hypot(...n);e.d=a>.2?n.map(e=>e/a):r.d}else t<2&&(e.e={...Vu(t?n[n.length-1]:n[0])});Math.abs(e.d[0]*e.e.nx+e.d[1]*e.e.ny+e.d[2]*e.e.nz)>.5&&(e.k=0);let a=Hp(e.e,x);c.uT.value[t].set(e.e.x,e.e.y,e.e.z,e.k),c.uTN.value[t].set(e.e.nx,e.e.ny,e.e.nz,e.stem),c.uTD.value[t].set(e.d[0],e.d[1],e.d[2]),c.uTO.value[t].fromArray([0,1,2,3].map(t=>x[t]?x[t].depth(e.e)>-.5&&!x[t].sees(e.e)?99:Math.max(S,a[t]):0))});let N=Math.ceil(m/.009);for(let e=0;e<N;e++)O(n,r,i,l-m+m*(e+1)/N,m/N,j,te,k);if(k){let e=k.b;for(let t=0;t<=im;t++)for(let n=0;n<=rm;n++){let r=n/rm*Math.PI*2+Math.PI/4,i=Math.cos(r),a=Math.sin(r),o=t*25+n,s=em(e,r)+.02,c=Math.abs(i)>Math.abs(a);f.setXYZ(o,e.x+i*s,e.y+.01+t/im*tm(e),e.z+a*s),p.setXYZ(o,c?Math.sign(i):0,0,c?0:Math.sign(a))}f.needsUpdate=p.needsUpdate=!0}if(m){let e=x.length&&g.some(e=>!e.coil&&x.some((t,n)=>t.depth(e)>e.own[n]-qp*_))?Math.max(1,Math.min(2.2,v*Math.sqrt(b(!1)*(1+.13*Math.min(1,fd(n)/2))/Math.max(.05,b(!0))))):1;v+=(e-v)*Math.min(1,m*5),_=y*v}g.forEach((e,t)=>c.uB.value[t].set(e.x,e.y,e.z,qp*(e.coil?1:_)*e.size*(.88+.16*Math.sin(l*2.1*e.w+e.a*5)))),g.forEach((e,t)=>c.uO.value[t].fromArray([0,1,2,3].map(t=>e.own[t]??0))),c.uL.value.forEach((e,t)=>{let n=x[t];n?e.set(n.x,n.y,n.z,n.r):e.set(0,0,0,-99)});let P=fd(n),F=c.uS.value;if(c.uN.value=P>.25?Jp:0,P>.25){let e=Hp(n[0],x),t=Hp(n[n.length-1],x),r=1,i=0,a=Uu(n[0],n[1]),o=0,s=0,c=0;for(let l=0;l<Jp;l++){let u=l/31*P;for(;r<n.length-1&&i+a<u;)i+=a,r++,a=Uu(n[r-1],n[r]);let d=n[r-1],f=n[r],p=a>1e-5?Math.max(0,Math.min(1,(u-i)/a)):1,m=p<.5?d:f,h={x:d.x+(f.x-d.x)*p,y:d.y+(f.y-d.y)*p,z:d.z+(f.z-d.z)*p,nx:m.nx,ny:m.ny,nz:m.nz},g=l&&Math.hypot(h.x-o,h.y-s,h.z-c)<1.5*P/31+.05?1:0;o=h.x,s=h.y,c=h.z,Up(h,[h.x,h.y,h.z],x,x.map((n,r)=>n.depth(h)>-.5&&!n.sees(h)?99:Math.max(S,e[r]-.45*u,t[r]-.45*(P-u))),.15*_,0),F[l].set(h.x,h.y,h.z,g)}}let I=0,ne=s.array,re=.55+qp*_+.06,ie=[...g,n[0],n[n.length-1],...c.uN.value?F:[],...c.uHole.value?[c.uH.value]:[]],ae=[0,1,2].map(()=>1e9),oe=ae.map(()=>-1e9);for(let e of ie)[e.x,e.y,e.z].forEach((e,t)=>{ae[t]=Math.min(ae[t],e-3.5),oe[t]=Math.max(oe[t],e+3.5)});for(let e=0;e<o.length/3;e++){let t=o[e*3],r=o[e*3+1],i=o[e*3+2];if(t<ae[0]||t>oe[0]||i<ae[2]||i>oe[2]||r<ae[1]||r>oe[1])continue;let a=e=>Math.abs(e.x-t)<re&&Math.abs(e.y-r)<re&&Math.abs(e.z-i)<re;if(g.some(a)||w.some(e=>e.k>.01&&Math.hypot(e.e.x-t,e.e.y-r,e.e.z-i)<1.6+e.stem)||c.uN.value&&F.some(a)||c.uHole.value&&(a(c.uH.value)||a(n[n.length-1])))for(let t of[0,1,2,0,2,3])ne[I++]=e*4+t}s.needsUpdate=!0,a.setDrawRange(0,I);let L=n[0],R=n[n.length-1];c.uC.value.set(L.x,L.y,L.z),c.uC2.value.set(R.x,R.y,R.z),c.uTime.value=l,c.uRefl.value=d}}}var sm={gap:.4,dive:2,seek:5,fight:3,boss:3,speed:6},cm=.32,lm=.3,um=.32,dm=-1.9,fm=.94;function pm(){let e=0,t=-9,n=[];return{queue:n,clear(){e=0,n.length=0},live:()=>e>0&&performance.now()/1e3-t<=sm.gap,press(n){let r=performance.now()/1e3,i=r-t<=sm.gap;if(n===`melee`)return e=i?e+1:1,t=r,!1;let a=i&&e>=2;return e=0,a},next(e){return!n.length||e!==null&&(n[0]===`melee`||e<.2)?null:n.shift()}}}function mm({t:e,from:t,at:n,out:r}){let i=(e,t,n)=>({x:e.x+(t.x-e.x)*n,z:e.z+(t.z-e.z)*n});if(e<cm){let r=e/cm;return{...i(t,n,Math.min(1,r/.6)),y:2.8*r-4.7*r*r,show:!0}}if(e<.62)return{...i(n,r,(e-cm)/lm),y:dm,show:!1};let a=Math.min(1,(e-cm-lm)/um);return{...r,y:dm*(1-a)*(1-a),show:!0}}var hm=e=>e.t>=cm,gm=e=>[{key:`in`,...e.at,y:0,r:e.t<.62?e.r:0},{key:`out`,...e.out,y:0,r:e.t>cm*.8&&e.t<.86?.5:0}];function _m(e,t,n,r,i){let a=Math.atan2(-n,-t);for(let t of[0,.4,-.4,.8,-.8,1.3,-1.3,1.9,-1.9,2.5,-2.5,Math.PI]){let n=e.x+Math.cos(a+t)*r,o=e.z+Math.sin(a+t)*r;if(i(n,o))return{x:n,z:o}}return null}function vm(e){let t=new Ji(2,2).rotateX(-Math.PI/2),n=new Map,r=()=>{let n=new aa({uniforms:{uTime:{value:0},uR:{value:0}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,blending:5,blendSrc:201,blendDst:205,vertexShader:`varying vec2 v; void main(){ v = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform float uTime, uR; varying vec2 v;
        void main(){ float a = atan(v.y, v.x), d = length(v), r = uR * (0.94 + 0.05 * sin(a * 3.0 + uTime * 2.1) + 0.035 * sin(a * 7.0 - uTime * 3.3));
          float in_ = smoothstep(r, r - 0.04, d), rim = smoothstep(0.07, 0.0, abs(d - r + 0.02)), sw = smoothstep(0.75, 1.0, sin(a * 2.0 + d * 16.0 - uTime * 4.0)) * smoothstep(r, r * 0.4, d) * smoothstep(0.02, 0.2, d);
          vec3 c = vec3(0.45, 0.2, 0.8) * rim * 0.8 + vec3(0.8, 0.07, 0.09) * sw * 0.6 * in_; float k = max(in_ * 0.96, rim * 0.5); if (k < 0.02) discard; gl_FragColor = vec4(c, k); }`}),r=new G(t,n);return r.renderOrder=4,r.userData.free=!0,e.add(r),{m:r,mat:n,r:0}};return{clear(){for(let e of n.values())e.m.removeFromParent(),e.mat.dispose();n.clear()},update(e,t,i){for(let t of e)!n.has(t.key)&&t.r&&n.set(t.key,r()),n.get(t.key)?.m.position.set(t.x,t.y+.02,t.z);for(let[r,a]of n)a.r+=((e.find(e=>e.key===r)?.r??0)-a.r)*Math.min(1,i*13),a.mat.uniforms.uTime.value=t,a.mat.uniforms.uR.value=a.r,a.r<.03&&!e.some(e=>e.key===r&&e.r)&&(a.m.removeFromParent(),a.mat.dispose(),n.delete(r))}}}var ym={rise:.26,snap:.44,shut:.58,sink:1.3,end:1.62,foe:10,spider:50},bm=160,xm=149,Sm=1.5,Cm=.28,wm=34,Tm=e=>1-(1-Math.max(0,Math.min(1,e)))**3,Em=e=>e<ym.rise?Tm(e/ym.rise)*1.12:e<ym.snap?1.12-.12*Tm((e-ym.rise)/(ym.snap-ym.rise)):e<ym.sink?1:1-Math.min(1,(e-ym.sink)/(ym.end-ym.sink))**2,Dm=(e,t=1)=>Math.max(0,Em(Math.max(0,e-.05)))*1.35*t,Om=e=>1-.7*Math.max(0,Math.min(1,(e-ym.snap)/(ym.shut-ym.snap))),km=e=>e<ym.shut||e>ym.shut+.3?0:Math.sin((e-ym.shut)*75)*.09*(1-(e-ym.shut)/.3);function Am(e){let t=q.fauci.width/bm,n=bm*Sm/64,r=new jl({img:q.fauci,cw:bm,ch:bm,ax:bm/2,ay:xm,px:Sm},e,{outline:0,redGlow:1.1}),i={value:0};r.mat.uniforms.uCut=i,r.mat.fragmentShader=r.mat.fragmentShader.replace(`void main(){`,`uniform float uCut; void main(){
  float side = (vUv.x - .5) / .46; if (vUv.y < uCut - .075 * sqrt(max(0., 1. - side * side)) + .006 * sin(vUv.x * 60.)) discard;`),r.mesh.renderOrder=7,r.mesh.frustumCulled=!1,r.mesh.visible=!1;let a=new Ar,o=new gr(new Float32Array(102),3),s=new Float32Array(102),c=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};for(let e=0;e<wm;e++)s.set(e%2?[.62,.05,.07]:e%4?[.03,.02,.05]:[.24,.12,.42],e*3);a.setAttribute(`position`,o),a.setAttribute(`color`,new gr(s,3));let l=new Ii(a,new ji({size:3*Math.min(2,devicePixelRatio||1),sizeAttenuation:!1,vertexColors:!0,depthTest:!1,transparent:!0}));l.renderOrder=9,l.frustumCulled=!1,l.visible=!1,e.add(l);let u=new U;return{draw(e,a,s,d,f,p,m=1){if(r.mesh.visible=l.visible=!!e,!e)return;let h=(1-Em(d))*n*.95,g=d<(m<0?ym.snap+.05:ym.shut)?m:1.6,_=d<ym.snap?0:d<ym.shut?Math.min(jm,1+Math.floor((d-ym.snap)/(ym.shut-ym.snap)*jm)):jm+Math.floor((d-ym.shut)*12)%Math.max(1,t-jm);r.frame(0,Math.min(t-1,_)),u.copy(e).addScaledVector(a,g),u.y-=(h+Cm)*f,r.place(u,s,!1),r.mesh.scale.set(f,f*1.1,f),r.setLight(p),i.value=11/bm+(h+Cm)/n/1.1+.03;for(let t=0;t<wm;t++){let n=d-(t%2?ym.shut:.03),r=(t%2?1.2:0)*f,i=c(t,1)*6.3,a=(.6+1.6*c(t,2))*f,s=r+(2.5+2.5*c(t,3))*n*Math.sqrt(f)-7*n*n;n<0||s<0?o.setXYZ(t,0,-999,0):o.setXYZ(t,e.x+Math.cos(i)*a*(.3+n),e.y+s,e.z+Math.sin(i)*a*(.3+n))}o.needsUpdate=!0}}}var jm=4,Mm={hp:100,half:50,legs:3,down:10,move:[10,5],walk:[3.2,4.4],hunt:[2.7,3.4],cone:20,see:4,webs:3,memory:1,stun:4,guard:6,body:1.1,foot:.5,reach:3.1,wind:.6,rest:1.3,blow:.85},Nm=[[-1.5,1.5],[-2.1,0],[-1.5,-1.6],[1.5,1.5],[2.1,0],[1.5,-1.6]],Pm=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),Fm=(e,t)=>e+Math.random()*(t-e);function Im(e,t){let n={x:0,y:0,z:.9,ang:0,floor:0,mode:`sit`,hp:Mm.hp,phase:0,timer:0,vy:0,down:0,flash:0,held:0,stun:0,guard:0,mud:0,deep:0,legs:Nm.map(([e,t])=>({x:0,y:0,ox:e,oy:t,t:1,fx:0,fy:0,tx:0,ty:0,up:!1})),cones:[0,1,2,3].map(e=>({a:e*Math.PI/2+.7,to:0,t:0})),goal:{x:0,y:0},last:null,mem:0,lamp:null,cool:0,webs:[],lift:0,eaten:!1,blow:null,still:!1,feet:()=>n.legs.map(e=>oh(r,e)),centre:()=>n.mode===`down`||n.mode===`dead`?{x:n.x,y:n.floor?n.y:-n.z}:oh(r,n),front:()=>{let e=e=>{let t=oh(r,{x:n.x-Math.sin(n.ang)*e,y:Math.min(-.01,n.y+Math.cos(n.ang)*e)});return Zm(t.x,0,-t.y)},t=e(0),i=e(.5);return[i.x-t.x,i.z-t.z]},planted:d,hurtLeg:g,touched:_,daze:v,mire:y,hit:b,reset:f,update:O,draw:xe},r=0,i=e=>ah(r,e),a=()=>n.y<0;function o(e){let t=Ym(e,r);if(Math.abs(t)<1e-4)return;let i=r;r=Jm(e);let a=(e,t,n)=>{let a=ah(r,oh(i,{x:e[t],y:e[n]}));e[t]=a.x,e[n]=a.y};if(n.y<0){n.ang+=t/Wm;for(let e of n.cones)e.a+=t/Wm,e.to+=t/Wm}a(n,`x`,`y`);for(let e of n.legs)a(e,`x`,`y`),a(e,`fx`,`fy`),a(e,`tx`,`ty`)}let s=()=>{let e=oh(r,n);return e.y>-7&&Math.abs(Ym(e.x,r))>.02&&o(e.x),-e.y},c=e=>e.y<1.3&&e.z>(a()?.6:3)?{x:e.x,y:-e.z}:{x:e.x,y:e.y},l=e=>(e.y>=0&&a()&&s()>8&&o(e.x),i(e)),u=(e,t=0)=>{let r=Math.cos(n.ang),i=Math.sin(n.ang);return{x:n.x+e.ox*r-(e.oy+t)*i,y:Math.min(20.7,n.y+e.ox*i+(e.oy+t)*r)}};function d(e){let t=n.legs[e];return!t.up&&t.t>=1&&n.blow?.leg!==e&&`sit walk hunt lamp`.includes(n.mode)}function f(e,t){r=Jm(e),Object.assign(n,{x:Jm(e),y:t,z:.9,ang:0,mode:`sit`,hp:Mm.hp,phase:0,timer:Mm.move[0],down:0,last:null,lamp:null,blow:null,cool:1,held:0,stun:0,guard:0,mud:0,deep:0,mem:0,flash:0,lift:0,eaten:!1}),n.webs.length=0;for(let e of n.legs)e.up=!1,e.t=1,Object.assign(e,u(e))}function p(e){for((n.mode===`sit`||n.mode===`down`)&&n.webs.push({p:[oh(r,n)],old:0}),n.mode=e;n.webs.filter(e=>!e.old).length>Mm.webs;)n.webs.find(e=>!e.old).old=.001}function m(){n.mode=`sit`,n.timer=Mm.move[n.phase],n.last=null,n.lamp=null}function h(){let e=a(),t=oh(r,n);if(Math.random()<(e?.5:.4))for(let t=0;t<40;t++){n.goal=e?{x:Fm(0,2*Math.PI*Wm),y:Fm(3.5,Wm)-Wm-2.5}:{x:Jm(n.x+Fm(-4,4)),y:-Fm(5,16)};let t=i(n.goal),r=Math.hypot(t.x-n.x,t.y-n.y);if(!e||r>5&&r<15)break}else for(let r=0;r<40;r++){let r=Jm(t.x+(e?Fm(-5,5):(Math.random()<.5?-1:1)*Fm(5,13))),i=Fm(2.6,e?9:17.8);if(!qm.some(e=>Xm(e,r,1)&&Math.abs(e.y-i)<1.9)){n.goal={x:r,y:i};break}}p(`walk`)}function g(e,i){let o=n.legs[e];if(o.up)return;o.up=!0,n.flash=.25;let s=n.legs.filter(e=>e.up).length;if(s<Mm.legs)return t(`Zampa ${i}: ${s} su ${Mm.legs}`);if(n.blow=null,n.last=null,n.stun=0,a()){let e=oh(r,n);return Object.assign(n,{x:e.x,y:.6,z:-e.y,floor:0,mode:`down`,down:Mm.down}),t(`È a terra: colpiscilo!`)}let c=qm.filter(e=>e.y<n.y-.3&&Xm(e,n.x,.8)).sort((e,t)=>t.y-e.y)[0]??qm[0];n.floor=c.y,n.goal.x=c.len>20?n.x:Jm(c.x0+Math.max(1.4,Math.min(c.len-1.4,Ym(n.x,c.x0)))),n.mode=`fall`,n.vy=0,t(`Il ragno cade!`)}function _(e){if(!`sit walk hunt lamp`.includes(n.mode))return!1;let t=i(c(e));return Math.hypot(t.x-n.x,t.y-n.y)<Mm.body||n.legs.some(e=>!e.up&&Math.hypot(t.x-e.x,t.y-e.y)<Mm.foot)}function v(e=Mm.stun,r=`Ragno stordito!`){return n.stun>0?!1:n.guard>0?(t(`Il ragno resiste: si è appena ripreso`),!1):(m(),n.blow=null,n.stun=e,n.flash=.2,r&&t(r),!0)}function y(e){return n.mode===`down`?(n.mud=e,n.down=Math.max(n.down,e),!0):!`sit walk hunt lamp`.includes(n.mode)||!a()||!v(e,`Ragno sprofondato!`)?!1:(n.mud=e,!0)}function b(e){if(n.mode===`down`){if(n.hp=Math.max(0,n.hp-e),n.flash=.15,n.hp)!n.phase&&n.hp<=Mm.half&&(n.phase=1,t(`Il ragno è furioso: scintille a ogni passo`));else{n.mode=`dead`;for(let e of n.webs)e.old||=.001;t(`Il ragno è morto: divoralo con l'ombra`)}}}let x=e=>Math.max(0,e-3),S=e=>{let t=i(c(e)),r=t.x-n.x,o=t.y-n.y;return{a:r,b:o,d:Math.hypot(r,o,a()||t.y<0?0:x(e.z))}},C=(e,t)=>t.d<=Mm.see&&Math.abs(Pm(e.a,Math.atan2(t.b,t.a)))<=Mm.cone*Math.PI/360,w=(e,t,n)=>e.y<0?t.y<(n?.95:.1)&&$m(e.x,-e.y,t.x,t.z)<(n?.42:.36):Math.abs(Ym(e.x,t.x))>.5?!1:n?t.z<.62&&[-.6,0,.6].some(n=>Math.hypot(Ym(e.x,t.x),e.y-t.y-n)<.42):t.z<.3&&Math.hypot(Ym(e.x,t.x),e.y-t.y)<.36,T=e=>n.webs.some(t=>!t.old&&e.pts.some(n=>t.p.some(t=>w(t,n,e.human))));function E(e,t,i,o){let c=e.x-n.x,l=e.y-n.y,u=Math.hypot(c,l);if(u<=i)return!0;let d=Math.min(u-i+.001,t*o),f=n.y>=1.7&&e.y>0?1.7:-99;n.x+=c/u*d,n.y=Math.max(f,Math.min(19,n.y+l/u*d)),n.ang+=Pm(n.ang,Math.atan2(-c,l))*Math.min(1,o*4),s(),a()||(n.x=Jm(n.x));let p=n.webs[n.webs.length-1],m=p?.p[p.p.length-1],h=oh(r,n);return p&&!p.old&&(m.y<0||h.y<0?$m(h.x,Math.max(0,-h.y),m.x,Math.max(0,-m.y))+Math.abs(Math.max(0,h.y)-Math.max(0,m.y)):Math.hypot(Ym(h.x,m.x),h.y-m.y))>.35&&(p.p.push(h),p.p.length>90&&(p.p.shift(),p.cut=(p.cut??0)+1)),!1}function D(e,t,r,a){let o=c({x:e,y:t,z:r}),s=i(o),l=-1,d=99;n.legs.forEach((e,t)=>{let n=u(e),r=Math.hypot(n.x-s.x,n.y-s.y);!e.up&&e.t>=1&&r<d&&(d=r,l=t)}),l>=0&&(n.blow={leg:l,x:e,y:t,z:r,t:0,lamp:a,to:o})}function O(e,a,o){n.flash-=e,n.cool-=e,n.mud-=e;for(let t of n.webs)t.old&&(t.old+=e);if(n.webs=n.webs.filter(e=>e.old<.8),n.mode===`fall`)n.vy-=14*e,n.y+=n.vy*e,n.x=Jm(n.x+Ym(n.goal.x,n.x)*Math.min(1,e*5)),n.z+=(1.5-n.z)*Math.min(1,e*5),n.ang+=Pm(n.ang,0)*Math.min(1,e*5),n.y<=n.floor+.6&&(n.y=n.floor+.6,n.mode=`down`,n.down=Mm.down,t(`È a terra: colpiscilo!`));else if(n.mode===`down`&&(n.down-=e)<=0){r=n.x,n.mode=`sit`,n.floor?n.y=Math.max(1.7,n.y):(n.y=-n.z,n.z=.5);for(let e of n.legs)e.up=!1,e.t=1,Object.assign(e,u(e));h(),t(`Il ragno si rialza`)}if(n.mode===`fall`||n.mode===`down`||n.mode===`dead`)return;if(n.z+=(.9-n.z)*Math.min(1,e*3),s(),n.guard-=e,n.stun>0){for(let t of n.legs)!t.up&&t.t<1&&(t.t=Math.min(1,t.t+e/.2),t.x=t.fx+Ym(t.tx,t.fx)*t.t,t.y=t.fy+(t.ty-t.fy)*t.t);if((n.stun-=e)>0)return;n.stun=0,n.guard=Mm.guard,n.timer=.6,n.cool=.5,t(`Il ragno si riprende`)}if(n.still)return;let d=null,f=99;for(let t of n.cones){(t.t-=e)<=0&&(t.t=Fm(1.2,3),t.to=t.a+Fm(-1.9,1.9));let n=null;for(let e of a)if(e.seen)for(let r of e.pts){let i=S(r);C(t,i)&&(n??=r,i.d<f&&(f=i.d,d={t:e,q:r}))}if(n){let e=S(n);t.to=t.a+Pm(t.a,Math.atan2(e.b,e.a)),t.t=.4}let r=t.to-t.a;t.a+=Math.sign(r)*Math.min(Math.abs(r),(n?3:1.1)*e)}let g=d?null:a.find(T);if(d||g){let e=d?.q??g.pts[0];n.mode!==`hunt`&&(t(d?`Il ragno ti ha visto!`:`La tela vibra: il ragno ti sente!`),p(`hunt`)),n.last={x:e.x,y:e.y,z:e.z},n.mem=Mm.memory}if(n.blow){let r=n.blow;if((r.t+=e)>=Mm.wind){if(dh(r.x,r.y,r.z),r.lamp)r.lamp.off=!1,t(`Il ragno riaccende la torcia`);else for(let e of a)e.human&&e.pts.some(e=>Math.hypot($m(e.x,e.z,r.x,r.z),e.y-r.y)<Mm.blow)&&e.hit();let e=n.legs[r.leg],o=i(r.to);Object.assign(e,{fx:o.x,fy:o.y,t:0,tx:u(e).x,ty:u(e).y}),n.blow=null,n.cool=Mm.rest}}n.held=o?n.held+e:0;let _=o&&n.held<5||!!n.blow;if(n.mode===`hunt`){let t=n.last,r=l(c(t)),i=S(t),a=Math.hypot(i.a,i.b),o=!!(d||g);_||E(r,Mm.hunt[n.phase],2,e),o&&i.d<Mm.reach&&n.cool<=0&&!n.blow&&D(t.x,t.y,t.z,null),!o&&!n.blow&&a<2.3&&(n.mem-=e)<=0&&m()}else if(n.mode===`lamp`){let t=n.lamp;t.off?!_&&E(l(t),Mm.walk[n.phase],2.4,e)&&n.cool<=0&&D(t.x,t.y,.15,t):m()}else{let t=ch.find(e=>e.off&&n.cones.some(t=>C(t,S({x:e.x,y:e.y,z:.1}))));t?(n.lamp=t,p(`lamp`)):n.mode===`sit`?(n.timer-=e)<=0&&!_&&h():!_&&E(l(n.goal),Mm.walk[n.phase],.05,e)&&m()}n.legs.forEach((t,i)=>{if(t.up||n.blow?.leg===i)return;if(t.t<1){if(t.t=Math.min(1,t.t+e/.2),t.x=t.fx+Ym(t.tx,t.fx)*t.t,t.y=t.fy+(t.ty-t.fy)*t.t,t.t===1&&n.phase&&n.mode!==`sit`){let e=oh(r,t);e.y<0?dh(e.x,.1,-e.y):dh(e.x,e.y)}return}let a=u(t);if(Math.hypot(Ym(a.x,t.x),a.y-t.y)<.75||n.legs.filter(e=>e.t<1).length>=3)return;let o=u(t,n.mode===`sit`?0:.5);Object.assign(t,{fx:t.x,fy:t.y,tx:o.x,ty:o.y,t:0})})}let k=new On;e.add(k);let A=(e,t,n,r)=>{let i=Ol(e);i.repeat.set(1/t,1/n);let a=new sa({map:i,emissiveMap:i,emissive:0xffffff,roughness:1,metalness:0,side:2,alphaTest:.5}),o=new G(r,a);return o.frustumCulled=!1,o.userData.boss=!0,k.add(o),{m:o,mat:a,frame(e,r){i.offset.set(r/t,1-(e+1)/n)}}},ee=128/52,j=A(q.ragno,9,4,new Ji(ee,ee)),te=A(q.ragno,9,4,new Ji(ee*1.3,ee*1.3).translate(-.05,ee*.56,0)),M=new Ji(1,1).translate(0,.5,0),N=Nm.map(()=>[0,1].map(e=>{let t=A(q.ragno_zampa,2,1,M);return t.frame(0,e),t})),P=new U,F=new U,I=new U,ne=new U,re=new U,ie=new U,ae=new $t,oe=(e,t,n,r,i,a)=>{ne.subVectors(t,n);let o=ne.length()||.001;ne.divideScalar(o),re.crossVectors(ne,i).normalize(),ie.crossVectors(re,ne),e.quaternion.setFromRotationMatrix(ae.makeBasis(re,ne,ie)),e.position.copy(n).addScaledVector(ne,-a),e.scale.set(r,o+a*2,1)},L=(e,t)=>{n.flash>0?e.emissive.setRGB(2.4,1.6,1.5):t?e.emissive.setRGB(1.1,.22,.16):n.phase&&n.mode!==`dead`?e.emissive.setRGB(.62,.34,.32):e.emissive.setRGB(.42,.4,.44)},R=0,se=0,ce=(t,n)=>{let r=new gr(new Float32Array(t*3),3),i=new gr(new Float32Array(t*(n?4:3)),n?4:3),a=new gr(new Float32Array(t*2),2),o=new Ar;o.setAttribute(`position`,r),o.setAttribute(`color`,i),o.setAttribute(`uv`,a);let s=new G(o,new Hr({vertexColors:!0,map:n??null,transparent:!0,blending:n?1:2,depthWrite:!1,side:2}));return s.frustumCulled=!1,s.userData.free=!0,e.add(s),{m:s,g:o,pos:r,col:i,uv:a}},le=Array.from({length:6},(t,n)=>{let r=new G(new qi(.11),new Hr({color:n%2?0xffe08a:0xc9a4ff}));return r.visible=!1,r.userData.free=!0,e.add(r),r}),ue=ce(720),de=ce(144),fe=ce(2700,Ol(q.tela,!0)),pe=(e,t,n)=>{if(e.y>=0)return Zm(e.x,e.y,t,n);let[i,a]=rh(r,r+Ym(e.x,r),-e.y);return n.set(i,t,a)},me=new U,he=new U,ge=new U,_e=new U,ve=new U,ye=new U,be=new U;function xe(e,t,i,o,s,c){let l=n.mode===`down`||n.mode===`dead`,d=Math.cos(n.ang),f=Math.sin(n.ang),p=n.stun>0,m=l?0:p?(n.mud>0?0:-.22)+Math.sin(e*9)*.02:Math.sin(e*2)*.05,h=n.mode===`fall`||l,g=h?0:Math.min(1,Math.max(0,(1.3-n.y)/2.6)),_=g*g*(3-2*g),v=eh(h||!a()?n.x:r);he.set(v.tx,0,v.tz),_e.set(-v.dx*(1-_),_,-v.dz*(1-_)).normalize(),ge.crossVectors(_e,he),n.deep+=(+(n.mud>0&&n.mode!==`dead`)-n.deep)*Math.min(1,t*9),h?Zm(n.x,n.y,n.z,me):pe(n,0,me).addScaledVector(_e,n.z*(1+.4*Math.sin(_*Math.PI))),me.y-=.55*n.deep,be.copy(_e).lerp(o,.7*_).normalize(),ye.copy(he).multiplyScalar(-f).addScaledVector(ge,d),ye.addScaledVector(be,-ye.dot(be)).normalize(),ve.crossVectors(ye,be);let y=(e,t,n,r)=>r.copy(me).addScaledVector(_e,m).addScaledVector(ve,e).addScaledVector(ye,t).addScaledVector(be,n);R+=t*(p?0:n.mode===`sit`?6:12),se=n.mode===`dead`?se+t:0,j.m.visible=!l,te.m.visible=l&&!n.eaten;for(let e of N)for(let t of e)t.m.visible=!n.eaten;y(0,-.25,0,j.m.position),j.m.quaternion.setFromRotationMatrix(ae.makeBasis(ve,ye,be)),n.blow?j.frame(1,Math.min(8,Math.floor(n.blow.t/Mm.wind*9))):j.frame(0,Math.floor(R)%8),l&&(Zm(n.x,n.floor+n.lift-.45*n.deep,n.z,te.m.position),te.m.rotation.y=s,n.mode===`dead`?te.frame(3,Math.min(8,Math.floor(se*8))):te.frame(2,Math.floor(e*7)%8)),L(j.mat,!1),L(te.mat,!1);let b=Math.min(1,se*1.4);n.legs.forEach((t,r)=>{let i=Math.sign(t.ox),a=t.up&&!l;if(y(i*.53,.1+t.oy*.16,.05,P),l){let a=1-.45*b,o=n.floor+n.lift-.45*n.deep,c=Math.cos(s),l=Math.sin(s),u=(e,t,r,i)=>{Zm(n.x,o+r,n.z,e),e.x+=t*c+i*l,e.z+=-t*l+i*c},d=Math.max(-1.4,Math.min(1.45,-t.oy*.9*a));u(P,i*.35,.6-.25*b,-.12),u(F,t.ox*1.05*a,.05,d),u(I,t.ox*(.62+.12*b),1.3-.55*b+.06*Math.sin(e*5+r*2)*(1-b),d*.6)}else if(n.blow?.leg===r){let e=n.blow,r=e.t/Mm.wind,i=r<.75?0:(r-.75)/.25,a=.4+.6*i;pe(u(t),0,I),Zm(e.x,e.y,e.z,F),F.lerp(I,1-a).addScaledVector(_e,(1-i)*2.2),F.y+=(1-i)*.7,I.copy(P).lerp(F,.5),I.y+=.9}else t.up||n.mode===`fall`?(y(t.ox*.75,t.oy*.7,1.5+.12*Math.sin(e*9+r),F),y(t.ox*.55,t.oy*.5,.9,I)):(pe(t,t.t<1?Math.sin(t.t*Math.PI)*.5:0,F),F.y-=.55*n.deep,I.copy(P).lerp(F,.5).addScaledVector(_e,t.t<1?1.5:1.15),I.y+=.5*(1-_));oe(N[r][0].m,P,I,.5*i,o,.08),oe(N[r][1].m,I,F,.5*i,o,.05);for(let e of N[r])L(e.mat,a)}),le.forEach((t,n)=>{if(t.visible=p,!p)return;let r=e*4+n*Math.PI*2/le.length;y(Math.cos(r)*.85,.25+Math.sin(r)*.85,.95+.12*Math.sin(e*7+n),t.position),t.rotation.set(e*3+n,e*5,0),t.scale.setScalar(.7+.3*Math.sin(e*11+n*2))});let x=0,S=new U,C=!l&&!p&&n.mode!==`fall`;if(ue.m.visible=i&&C,i&&C)for(let e of n.cones)for(let t=0;t<6;t++)for(let r=0;r<5;r++){let i=Mm.cone*Math.PI/360,a=(t,r)=>{let a=e.a-i+2*i*t/6,o=Mm.see*r/5,s=n.y+Math.sin(a)*o;pe({x:n.x+Math.cos(a)*o,y:s},.05,S),s>.5&&c.distanceToPoint(S)<0&&pe(n,.05,S);let l=1-.65*r/5;ue.pos.setXYZ(x,S.x,S.y,S.z),ue.col.setXYZ(x++,.012*l,.075*l,.022*l)};a(t,r),a(t+1,r),a(t+1,r+1),a(t,r),a(t+1,r+1),a(t,r+1)}if(ue.g.setDrawRange(0,x),ue.pos.needsUpdate=ue.col.needsUpdate=!0,x=0,n.blow)for(let e=0;e<24;e++){let t=n.blow,r=Mm.blow,i=t.z<.4,a=(e,n)=>{let r=e/24*Math.PI*2,a=Math.cos(r)*n,o=Math.sin(r)*n;i?Zm(t.x+a,t.y+o,.06,S):(Zm(t.x,Math.max(.05,t.y-.75),t.z,S),S.x+=a,S.z+=o),de.pos.setXYZ(x,S.x,S.y,S.z),de.col.setXYZ(x++,.9,.12,.06)};a(e,r),a(e+1,r),a(e+1,r-.09),a(e,r),a(e+1,r-.09),a(e,r-.09)}de.g.setDrawRange(0,x),de.pos.needsUpdate=de.col.needsUpdate=!0,x=0;for(let e of n.webs.slice(-5)){let t=e.p.map(e=>Zm(e.x,e.y<0?.035:e.y,e.y<0?-e.y:.035)),n=t.map((n,r)=>{if(P.subVectors(t[Math.min(t.length-1,r+1)],t[Math.max(0,r-1)]),e.p[r].y<0)_e.set(0,1,0);else{let t=eh(e.p[r].x);_e.set(-t.dx,0,-t.dz)}return new U().crossVectors(_e,P).setLength(.46)}),r=.75*(1-Math.min(1,e.old/.8));for(let i=1;i<t.length;i++)if(!(e.p[i].y>.5&&c.distanceToPoint(t[i])<0))for(let[a,o,s]of[[i-1,0,1],[i,1,1],[i,1,0],[i-1,0,1],[i,1,0],[i-1,0,0]])S.copy(t[a]).addScaledVector(n[a],s?1:-1),fe.pos.setXYZ(x,S.x,S.y,S.z),fe.col.setXYZW(x,1,1,1,r),fe.uv.setXY(x++,(i+o+(e.cut??0))*.123,s)}fe.g.setDrawRange(0,x),fe.pos.needsUpdate=fe.col.needsUpdate=fe.uv.needsUpdate=!0}return n}var Lm=new Set,Rm=e=>Lm.has(e),zm=e=>{Lm.add(e)},Bm=()=>Lm.clear(),Vm=`
uniform vec2 uS; uniform float uTime, uK; uniform sampler2D uWords; uniform vec3 uWT; varying vec2 v;
float seg(vec2 p, vec2 b){ return length(p - b * clamp(dot(p, b) / dot(b, b), -1.0, 1.0)); }
void main(){
  vec2 p = v * uS, b = uS * 0.5 - 0.2; float an = atan(p.y, p.x);
  float w = 0.012 * sin(p.x * 11.0 + uTime * 2.3) + 0.01 * sin(p.y * 13.0 - uTime * 2.9) + 0.008 * sin(an * 7.0 + uTime * 1.7);
  float e1 = seg(p, b), e2 = seg(p, vec2(b.x, -b.y)), k = 0.09, h = max(k - abs(e1 - e2), 0.0) / k, d = min(e1, e2) - h * h * k * 0.25 - 0.14 * uK - w + 0.16 * (1.0 - uK);
  float a = smoothstep(0.012, -0.02, d), halo = smoothstep(0.13, 0.0, d) * (1.0 - a), rim = smoothstep(0.03, 0.0, abs(d + 0.008)); if (a + halo < 0.01) discard;
  // le parole scorrono lungo i due bracci
  vec2 u = normalize(e1 < e2 ? b : vec2(b.x, -b.y)); vec2 q = vec2(dot(p, u) - uTime * 0.35, dot(p, vec2(-u.y, u.x))) * 64.0;
  float m = texture2D(uWords, q / uWT.z / uWT.xy).a * a;
  gl_FragColor = vec4(vec3(1.0, 0.09, 0.11) * m * 1.25 + vec3(0.42, 0.2, 0.75) * rim * 0.7 + vec3(0.3, 0.03, 0.06) * halo, max(a * 0.95, halo * 0.5)) * smoothstep(0.0, 0.25, uK);
}`;function Hm(e,t){let n={uS:{value:new Ot(e,t)},uTime:{value:0},uK:{value:1},uWords:{value:Ip()},uWT:{value:new U(Pp.w,Pp.h,Pp.scale)}},r=new G(new Ji(e,t),new aa({uniforms:n,vertexShader:`varying vec2 v; void main(){ v = uv - 0.5; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:Vm,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,blending:5,blendSrc:201,blendDst:205}));return r.renderOrder=4,{mesh:r,tick(e,t,i){n.uTime.value=t,n.uK.value=Math.max(0,Math.min(1,n.uK.value+(e?3:-1.1)*i)),r.visible=n.uK.value>0}}}function Um(){let e=new On,t=new G(new Ji(2.2,2.2),new aa({transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 v; void main(){ v = uv - 0.5; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec2 v; void main(){ float d = max(0.0, 1.0 - length(v) * 2.0); gl_FragColor = vec4(vec3(0.75, 0.16, 0.14) * d * d, 1.0); }`})),n=new G(new Ji(.8,.8*q.c_tessera.height/q.c_tessera.width),new Hr({map:Ol(q.c_tessera),transparent:!0,alphaTest:.4,side:2}));return n.renderOrder=6,t.renderOrder=5,e.add(t,n),{mesh:e,place(t,r,i,a,o){e.position.set(t,r+.75+.09*Math.sin(o*2.4),i),e.rotation.y=a,n.rotation.y=.55*Math.sin(o*1.7)}}}var Wm=96/(2*Math.PI),Gm=3.6*Fu,Km=1.7*Fu,qm=[{x0:0,len:96,y:0},...Array.from({length:32},(e,t)=>({x0:(t%16*8+(t>15?48:0))%96,len:7,y:t%16+1}))],Jm=e=>(e%96+96)%96,Ym=(e,t)=>Jm(e-t+48)-48,Xm=(e,t,n=0)=>e.len===96||Jm(t-e.x0+n)<e.len+2*n,Zm=(e,t,n,r=new U)=>{let i=-e/Wm,a=Wm-n;return r.set(a*Math.sin(i),t,a*Math.cos(i))},Qm=(e,t)=>({x:Jm(-Math.atan2(e,t)*Wm),z:Wm-Math.hypot(e,t)}),$m=(e,t,n,r)=>{let i=Wm-t,a=Wm-r;return Math.sqrt(Math.max(0,i*i+a*a-2*i*a*Math.cos(Ym(e,n)/Wm)))},eh=e=>{let t=-e/Wm,n=Math.sin(t),r=Math.cos(t);return{dx:n,dz:r,tx:-r,tz:n}},th=5,nh=e=>Math.max(1e-4,Math.min(1,Math.max(0,1-e/th))/Wm);function rh(e,t,n){let r=nh(n),i=t-e,a=Math.sin(r*i)/r,o=Wm-n-(1-Math.cos(r*i))/r,s=eh(e);return[o*s.dx+a*s.tx,o*s.dz+a*s.tz]}function ih(e,t,n){let r=eh(e),i=t*r.tx+n*r.tz,a=Wm-t*r.dx-n*r.dz,o=a,s=i;for(let e=0;e<8;e++){let e=nh(o);s=Math.asin(Math.max(-1,Math.min(1,i*e)))/e,o=a-(1-Math.cos(e*s))/e}return{x:e+s,z:o}}var ah=(e,t)=>{if(t.y>=0)return{x:e+Ym(t.x,e),y:t.y};let n=Zm(t.x,0,-t.y),r=ih(e,n.x,n.z);return{x:r.x,y:Math.min(-.001,-r.z)}},oh=(e,t)=>{if(t.y>=0)return{x:Jm(t.x),y:t.y};let[n,r]=rh(e,e+Ym(t.x,e),-t.y),i=Qm(n,r);return{x:i.x,y:Math.min(-.001,-i.z)}},sh=e=>-e/Wm+Math.PI,ch=Array.from({length:12},(e,t)=>{let n=t%6*3;return{x:Jm(8*n+3.5+(t>5?48:0)),y:n+2.9,off:!1}}),lh=[],uh=(e,t,n)=>ch.some(r=>!r.off&&Math.hypot($m(e,n,r.x,0),t-r.y)<Gm)||lh.some(r=>Math.hypot($m(e,n,r.x,r.z),t-r.y)<Km),dh=(e,t,n=.1)=>{lh.push({x:e,y:t,z:n,t:0}),lh.length>24&&lh.shift()},fh=.012,ph=20.4,mh=(e,t)=>Object.assign(e,{y:t,z:0,nx:0,ny:0,nz:1});function hh(e,t,n){e.x+=t,e.y=Math.min(ph,e.y+n),n<0&&e.y<fh&&Object.assign(e,{y:0,z:fh,nx:0,ny:1,nz:0})}function gh(e,t,n){e.x+=t,e.z+n<=0?mh(e,Math.max(fh*2,-n)):e.z+=n}function _h(e,t,n,r,i){if(!e.ny)return hh(e,t,n-r);gh(e,t,r),e.ny&&i>.03&&e.z<.08&&mh(e,.05)}var vh=e=>e.ny?e.z>=0:e.y>=0&&e.y<=ph;function yh(){let e=[],t=[],n=[],r=(r,i)=>{for(let n of r)e.push(...n),t.push(...i);n.push(...[0,1,2].map(e=>(r[0][e]+r[2][e])/2))};for(let e=-10;e<106;e++){for(let t=0;t<21;t++)r([[e,t,fh],[e+1,t,fh],[e+1,t+1,fh],[e,t+1,fh]],[0,0,1]);for(let t=0;t<2*Wm;t++)r([[e,fh,t],[e+1,fh,t],[e+1,fh,t+1],[e,fh,t+1]],[0,1,0])}let i=new Ar;i.setAttribute(`position`,new W(e,3)),i.setAttribute(`normal`,new W(t,3));let a=new gr(new Uint16Array(n.length*2),1);return a.setUsage(Be),i.setIndex(a),{g:i,mid:n,index:a}}var bh=.3;function xh(){let e=new On,t=(e,t)=>{let n=new Ar;return n.setAttribute(`position`,new W(e,3)),n.setAttribute(`uv`,new W(t,2)),n.computeVertexNormals(),n},n=(e,n,r,i)=>{let a=[],o=[];for(let t=0;t<n;t++){let[n,s]=r(e+t),[c,l]=r(e+t+1),u=i(t);for(let[e,t]of[[n,0],[c,1],[l,2],[n,0],[l,2],[s,3]])a.push(...Zm(e[0],e[1],e[2]).toArray()),o.push(...u[t])}return t(a,o)},r=new sa({map:Ol(q.walls,!0),color:0xc8c0b8,roughness:1,metalness:0,side:2}),i=14/96;for(let t=0;t*3<21;t++)e.add(new G(n(0,96,e=>[[e,t*3,0],[e,t*3+3,0]],e=>[[e*i,t],[(e+1)*i,t],[(e+1)*i,t+1],[e*i,t+1]].map(([e,n])=>[e+t%3/3,n])),r));let{iron:a,rim:o,rod:s,collar:c}=Mf(3),l=[];for(let t of qm)if(t.y){let n=a.clone(),r=o.clone();l.push({p:t,mats:[n,r],o:1});let i=Math.round(t.len/.7),u=new di(s,n,i),d=new di(c,r,i),f=new Dn;for(let e=0;e<i;e++){let n=t.x0+(e+.5)*t.len/i;f.rotation.set(0,sh(n),0),Zm(n,t.y-jf,1.4,f.position),f.updateMatrix(),u.setMatrixAt(e,f.matrix),Zm(n,t.y-jf,.06,f.position),f.updateMatrix(),d.setMatrixAt(e,f.matrix)}e.add(u,d)}let u=2*Wm/32,d=new Wi(Wm,96).rotateX(-Math.PI/2),f=d.getAttribute(`uv`);for(let e=0;e<f.count;e++)f.setXY(e,f.getX(e)*u,f.getY(e)*u);let p=new G(d,new sa({map:Ol(lp(32),!0),color:9736847,roughness:1,metalness:0}));p.userData.floor=!0,e.add(p);let m=new G(new Ji(1.4,2.1),new sa({map:Ol(q.door),color:0xd0c0b0,roughness:1,metalness:0,transparent:!0,alphaTest:.1}));Zm(Sh,1.05,.05,m.position),m.rotation.y=sh(Sh),e.add(m);let h=m.clone();Zm(Ch,1.05,.05,h.position),h.rotation.y=sh(Ch),e.add(h);let g=ch.map((t,n)=>{let r=Ol(q.torce);r.repeat.set(1/11,1);let i=new G(new Ji(.75,1.125),new Hr({map:r,transparent:!0,alphaTest:.1}));return Zm(t.x,t.y,.1,i.position),i.rotation.y=sh(t.x),e.add(i),{tex:r,ph:n*1.7}}),_=Array.from({length:8},()=>{let t=new Wa(0xff9c58,14,7.5*Fu,1.3);return e.add(t),t}),v=new gr(new Float32Array(864),3),y=new Ar().setAttribute(`position`,v),b=new Ii(y,new ji({color:0xffc860,size:4,sizeAttenuation:!1,transparent:!0,blending:2,depthWrite:!1}));b.frustumCulled=!1,b.userData.free=!0,e.add(b);let x=new gr(new Float32Array(432),3),S=new gr(new Float32Array(288),2),C=new gr(new Float32Array(576),4),w=new Ar().setAttribute(`position`,x).setAttribute(`uv`,S).setAttribute(`color`,C),T=new G(w,new Hr({map:Ol(q.scintille),vertexColors:!0,transparent:!0,depthWrite:!1,side:2}));return T.frustumCulled=!1,T.userData.free=!0,T.renderOrder=7,e.add(T),{G:e,draw(e,t,n,r,i,a){for(let e of l){let r=e.p.y-t.y,i=r>.5&&t.z+1.41*(r-1.8)<3&&Xm(e.p,t.x,1.2)?.16:1;e.o+=(i-e.o)*Math.min(1,n*8),e.o>.98&&(e.o=1);for(let t of e.mats)t.opacity=e.o,t.transparent=e.o<1,t.depthWrite=e.o===1}ch.forEach((t,n)=>{g[n].tex.offset.x=(t.off?9:1+Math.floor(e*11+g[n].ph*3)%8)/11});let o=[...ch.filter(e=>!e.off).map((e,t)=>({x:e.x,y:e.y+.1,z:.5,k:14,ph:t})),...lh.map(e=>({x:e.x,y:e.y,z:e.z+.4,k:12*(1-e.t),ph:e.x}))].map(e=>({...e,d:Math.hypot($m(e.x,e.z,t.x,t.z),e.y-t.y)})).sort((e,t)=>e.d-t.d);_.forEach((t,n)=>{let r=o[n];r?(Zm(r.x,r.y,r.z,t.position),t.intensity=r.k*Fu**1.3*(1+.06*Math.sin(e*13+r.ph*1.7)+.04*Math.sin(e*7.7+r.ph*3.4))):t.intensity=0});let s=0,c=new U;for(let e of lh)for(let t=0;t<12;t++){let n=t*2.4+e.x*7,r=1.6*e.t*(.5+t%5/5);e.t>.55+t%4*.15||(Zm(e.x+Math.cos(n)*r,e.y+Math.sin(n)*r+.6*e.t-2.4*e.t*e.t,e.z+.05+r*.6,c),e.y>.6&&a.distanceToPoint(c)<0||(c.y=Math.max(.03,c.y),v.setXYZ(s++,c.x,c.y,c.z)))}y.setDrawRange(0,s),v.needsUpdate=!0,s=0;for(let e of lh){let t=Math.min(6,Math.floor(e.t*9)),n=e.x*5+e.y*3,o=.8,l=Math.cos(n)*o,u=Math.sin(n)*o,d=1-Math.max(0,e.t-.7)/.3;if(Zm(e.x,e.y,e.z+.22,c),!(e.y>.6&&a.distanceToPoint(c)<0))for(let[e,n]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let a=e*l-n*u,o=e*u+n*l;x.setXYZ(s,c.x+r.x*a+i.x*o,c.y+r.y*a+i.y*o,c.z+r.z*a+i.z*o),S.setXY(s,(t+(e+1)/2)/7,(n+1)/2),C.setXYZW(s++,1,1,1,d)}}w.setDrawRange(0,s),x.needsUpdate=S.needsUpdate=C.needsUpdate=!0}}}var Sh=43.5,Ch=91.5,wh=`ospedale-est`;function Th({scene:e,camera:t,renderer:n,CFG:r,hero:i,melt:a,lure:o,maw:s,pools:c,say:l,senses:u}){let d=()=>[...ch.filter(e=>!e.off).map(e=>({...e,z:0,r:Gm})),...lh.map(e=>({...e,r:Km}))].map(e=>{let t=Zm(e.x,e.y,e.z);return{x:t.x,y:t.y,z:t.z,r:e.r,sees:()=>!0,depth:t=>{let n=xe(t);return e.r-Math.hypot($m(n.x,n.z,e.x,e.z),n.y-e.y)}}}),f=xh(),p=om(e,d,{skin:yh(),drift:_h,radius:Wm,flat:th}),m=Im(f.G,l);f.G.visible=!1,e.add(f.G);let h=new Pr,g=new Pr;f.G.traverse(e=>{let t=e.material;t&&!e.userData.floor&&!e.userData.free&&(t.clippingPlanes=[e.userData.boss?g:h])});let _,v=null,y=null,b=null,x=[!1,!1],S=null,C=Um();C.mesh.visible=!1,e.add(C.mesh);let w=[[Sh,`torre`],[Ch,`citta`]].map(([t,n])=>{let r=Hm(1.5,2.1);return Zm(t,1.05,.09,r.mesh.position),r.mesh.rotation.y=sh(t),r.mesh.visible=!1,e.add(r.mesh),{x:t,to:n,s:r}}),T=null,E=null,D=!1,O=null,k=null,A=!1,ee=0,j=0,te=0,M=``,N=0,P=0,F={a:0,x:0,y:0,z:0},I=0,ne=0,re=0,ie=null,ae={x:0,y:0,z:0};function oe(e,t=null){E=null;for(let e of w)e.s.tick(!t,0,9);t?m.hp>0&&(D=!0,m.reset(36,8),Object.assign(m,{hp:0,mode:`dead`,x:0,y:0,z:9,floor:0})):(T=null,D=!1);let n=t===`citta`?Ch:Sh;if(R=null,L.clear(),c.clear(),_=e,Object.assign(_,{x:Jm(n),y:0,z:t?1.4:2.5,fx:t?-eh(n).dx:eh(n).tx,fz:t?-eh(n).dz:eh(n).tz,vx:0,vy:0,vz:0,liquid:!1,act:null}),v=y=b=S=k=O=null,x=[!1,!1],M=``,N=0,lh.length=0,!t){for(let e of ch)e.off=!1;m.reset(36,8)}ne=re=I=F.a=_.x,ie=null;let r=Zm(_.x,0,_.z);Object.assign(F,{x:r.x,y:_.y,z:r.z}),f.G.visible=!0,p.move(),l(t?`Il silo`:`Il silo del ragno: tre zampe e cade`)}let L=pm(),R=null,se=()=>{let e=m.centre(),t=Zm(e.x,0,m.mode===`down`?m.z:-e.y);return{x:t.x,z:t.z}},ce=()=>m.mode===`down`?m.floor<.1:m.mode!==`dead`&&m.mode!==`fall`&&m.y<0,le=(e,t)=>{let n=Zm(e,0,t),r=se();return{dx:r.x-n.x,dz:r.z-n.z,d:Math.hypot(r.x-n.x,r.z-n.z)}},ue=1.1,de=()=>{if(!ce()||Math.abs(_.y)>.05||_.vy)return!1;let e=le(_.x,_.z);return e.d<=sm.dive+ue&&(e.d<.9||(e.dx*_.fx+e.dz*_.fz)/e.d>.3)},fe=e=>ce()&&e.y<.5&&le(e.x,e.z).d<=sm.seek+ue;function pe(){let e=se(),t=Zm(_.x,0,_.z),n={x:t.x,z:t.z},r=(e,t)=>{let n=Qm(e,t);return n.z>.45&&!we(n.x,0,n.z)},i=n.x-e.x,a=n.z-e.z;m.mode!==`down`&&([i,a]=m.front());let o=m.mire(sm.boss+.3);R={t:0,from:n,at:e,out:_m(e,i,a,1.9,r)??n,r:o?1.5:.62,done:!o},_.act=null,_.vx=_.vz=_.vy=0,_.moving=!1}function me(e){let t=R;t.t+=e;let n=mm(t);if(Object.assign(_,Qm(n.x,n.z)),_.y=n.y,_.z<7&&(ne=_.x),hm(t)&&(t.done=!0),t.t<.94)return;_.y=0,_.inv=Math.max(_.inv,.3);let r=t.at.x-t.out.x,i=t.at.z-t.out.z,a=Math.hypot(r,i)||1;_.fx=r/a,_.fz=i/a,_.right=rt(_)[0]>0,R=null}function he(e,t){let n=e.fight,i=fe(e),a=m.mode===`down`?1.2:1.7;n.limit-=t,n.cd-=t;let o=!1;if(i){let i=le(e.x,e.z);if(e.fx=i.dx/(i.d||1),e.fz=i.dz/(i.d||1),i.d>a+.05){let r=Math.min(i.d-a,sm.speed*t),s=Zm(e.x,0,e.z),c=Qm(s.x+e.fx*r,s.z+e.fz*r);we(c.x,e.y,c.z)||(e.x=c.x,e.z=Math.max(.32,c.z)),n.walk+=t*18,o=!0}else n.cd<=0&&(n.cd=r.meleeCd,m.hit(2))}o||(n.left-=t),e.col=n.cd>0?10+[0,3,5,5,5,1][Math.min(5,Math.floor((1-n.cd/r.meleeCd)*6))]:o?1+Math.floor(n.walk)%8:0,(n.left<=0||n.limit<=0)&&(e.gone=.001)}function ge(){O=R=null,c.clear(),s.draw(null,Ze,0,0,1,Xe),f.G.visible=C.mesh.visible=!1;for(let e of w)e.s.mesh.visible=!1;p.update(!1,[],0,1,P,0,0,null)}function _e(e,t){_.z<7&&(ne=_.x);let n=Math.hypot(e,t)>.15,r=Math.atan2(t,e);Math.abs(Ym(ne,re))<.5*Wm||!n||ie!==null&&Math.cos(r-ie)<.75?(re=ne,ie=null):ie??=r}let ve=e=>{let t=eh(re);return[t.tx*e.x-t.dx*e.z,t.tz*e.x-t.dz*e.z]},ye=(e,t,n,r)=>{let i=eh(e),a=eh(t),o=i.tx*n-i.dx*r,s=i.tz*n-i.dz*r;return[o*a.tx+s*a.tz,-o*a.dx-s*a.dz]},be=(e,t,n,r)=>{let i=eh(e),a=eh(t),o=i.tx*n+i.tz*r,s=i.dx*n+i.dz*r;return[o*a.tx+s*a.dx,o*a.tz+s*a.dz]},xe=e=>{if(!e.ny)return{...e,x:Jm(e.x)};let[t,n]=rh(I,e.x,e.z);return{...e,...Qm(t,n)}};function Se(e){let t=I;I=Jm(e);let n=e=>{if(e.ny??(e.y<fh&&e.z>fh/2)){let[n,r]=rh(t,e.x,e.z);Object.assign(e,ih(I,n,r))}else e.x=I+Ym(e.x,I)};for(let e of new Set([..._.chain,...k?.c??[],...v?[v.e]:[]]))n(e);b&&_.chain[_.chain.length-1].ny&&([b.t[0],b.t[2]]=ye(t,I,b.t[0],b.t[2]));for(let e of[_.va,_.vb])[e[0],e[1]]=ye(t,I,e[0],e[1]);p.turn(I,n,e=>{[e.vx,e.vz]=ye(t,I,e.vx,e.vz)})}let Ce=(e,t,n)=>qm.reduce((r,i)=>i.y<=t+.25&&i.y>r&&n<3.1&&Xm(i,e,.12)?i.y:r,0),we=(e,t,n)=>n<3.2&&qm.some(n=>n.y>t+.25&&n.y<t+1.5&&Xm(n,e,.25));function Te(e,t){_.res=Math.min(_.max,_.res+r.resRecharge*t);let n=Ce(_.x,_.y,_.z),i=_.y>n+.01||_.vy>0,a=1-Math.exp(-(i?r.airCtl:e.mag>.15?r.accel:r.brake)*t),o=e.mag>.15?r.speed:0,s=ve(e);_.vx+=(s[0]*o-_.vx)*a,_.vz+=(s[1]*o-_.vz)*a;let c=Zm(_.x,0,_.z),l=Qm(c.x+_.vx*t,c.z+_.vz*t),u=we(_.x,_.y,_.z);l.z=Math.max(.32,l.z);let d=[l,{x:l.x,z:_.z},{x:_.x,z:l.z}].find(e=>u||!we(e.x,_.y,e.z));d&&(ie===null&&_.z<7&&([_.vx,_.vz]=be(_.x,d.x,_.vx,_.vz)),_.x=d.x,_.z=d.z);let f=t>0?c.distanceTo(Zm(_.x,0,_.z))/t:0;_.moving=f>.35,_.walk+=t*11*f/r.speed;let p=Ce(_.x,_.y,_.z);_.vy-=r.gravity*t,_.y+=_.vy*t,_.vy<=0&&_.y<=p&&(_.y=p,_.vy=0),_.lit=uh(_.x,_.y+.8,_.z)}function Ee(){if(!_.liquid)return;if(O){_.res=Math.max(1,_.res);return}let e=xe(_.chain[_.anchor?_.chain.length-1:0]);v=y=b=k=null,Object.assign(_,{liquid:!1,x:e.x,y:e.y,z:Math.max(.35,e.z),vx:0,vy:0,vz:0,act:{k:`out`,t:0,d:r.transDur}})}let De=()=>m.feet().map((e,t)=>({i:t,...ah(I,e),ok:m.planted(t)})).filter(e=>e.ok),Oe=e=>e.ny?-e.z:e.y,ke=(e,t,n)=>{e.x=t,e.ny?e.z=-n:e.y=n},Ae=(e,t)=>Math.hypot(e.x-t.x,Oe(e)-t.y),z=(e,t)=>t>=0?{x:e,y:Math.max(.02,t),z:0,nx:0,ny:0,nz:1}:{x:e,y:0,z:Math.max(.02,-t),nx:0,ny:1,nz:0},je=(e,t)=>{for(let n of t){if(!!e.ny!=n.y<0)continue;let t=e.x-n.x,r=Oe(e)-n.y,i=Math.hypot(t,r),a=n.y+r/i*bh;i<bh&&i>1e-4&&(e.ny?a<-.02:a>.02)&&ke(e,n.x+t/i*bh,a)}};function Me(e,t,n){if(!Wu(e,t))return;let r=e.x-t.x,i=Oe(e)-Oe(t),a=Math.hypot(r,i);if(je(e,n),a<1e-4||(e.x-t.x)*r+(Oe(e)-Oe(t))*i>a*a*.5)return;let o=n.find(t=>Math.abs(Ae(e,t)-bh)<.05);if(!o)return;let s=-(Oe(e)-o.y)/bh,c=(e.x-o.x)/bh,l=r*s+i*c>=0?1:-1,u=Oe(e)+c*l*a*.8;(e.ny?u<-.01:u>.01)&&ke(e,e.x+s*l*a*.8,u),je(e,n)}function Ne(e,t){let n=0,r=e=>Ae(e,t)<bh*1.7;for(let i=1;i<e.length;i++)if(r(e[i-1])&&r(e[i])){let r=Math.atan2(Oe(e[i])-t.y,e[i].x-t.x)-Math.atan2(Oe(e[i-1])-t.y,e[i-1].x-t.x);n+=Math.atan2(Math.sin(r),Math.cos(r))}return n}function B(e,t){for(let n=e.length-1;n>0;n--){let r=e[n-1],i=e[n];if(!Wu(r,i)||Hu(r,i)<.3)continue;let a={...Vu(r),x:(r.x+i.x)/2,y:(r.y+i.y)/2,z:(r.z+i.z)/2};t.some(e=>Ae(a,e)<1.3)&&e.splice(n,0,a)}}function Pe(e,t,n){t.end===0&&e.reverse();let r=e.findIndex(e=>Ae(e,n)<.6);r<0&&(r=e.length-1),e.length=Math.max(1,r);let i=e[e.length-1],a=Math.atan2(Oe(i)-n.y,i.x-n.x);for(let r=0;r<=9;r++){let i=a+t.spin*r*.52;e.push(z(n.x+Math.cos(i)*bh,n.y+Math.sin(i)*bh))}t.end===0&&e.reverse()}let Fe=1,V=0;function Ie(){let e=_.chain,t=[null,null,null];if(!_.liquid||O)return t;let n=(n,r)=>{let i=n?e:[...e].reverse();r>.01&&i.length>1&&(t[n]={e:i[i.length-1],d:ud(i),k:r})};if(b){let n=Math.max(.35,b.power)*(b.load?1:Math.min(1,.3+1.4*b.left/b.all));return t[1]={e:e[e.length-1],d:b.t,k:n},t}if(e.length<2)return t;let r=fd(e),i=Wp(r,Fe);if(y)return n(+!y.end,i*V),t;if(!x[0]||!x[1]||r<.7)return t;let a=t=>r>=1&&m.touched(xe(e[t?e.length-1:0]));return a(1)?n(1,i):a(0)?n(0,i):v||n(1,i),t}function Le(e,t){y=null,m.hurtLeg(e,t)}function Re(e){for(let t of ch)!t.off&&Math.hypot(Ym(e.x,t.x),(e.y-t.y)*.8,e.z)<.7&&(t.off=!0,l(`Torcia spenta`))}function ze(){if(!_.liquid||v||y)return;let e=_.chain,t=e[e.length-1];if(k&&P-k.t<1.1){let n=0;k.c.forEach((e,r)=>{Hu(e,t)<Hu(k.c[n],t)&&(n=r)}),Hu(k.c[n],t)<.5&&e.push(...k.c.slice(n+1).map(Vu))}let n=Vu(e[e.length-1]);_.lit&&l(`In luce: il punto si blocca, ma niente buco`),v={e:n,open:!_.lit},k=b=null,_.anchor=1}function Be(e,t,n,i){v&&e.rh&&n.mag>.15&&(v=null),e.rh&&n.mag>.15&&(A=!0),x[1]&&!e.rh&&!v&&!y&&(A||!k||P-k.t>1)&&(k={c:_.chain.map(Vu),t:P},A=!1),v&&(_.anchor=1);let a=_.chain,o=[e.lh,e.rh||!!v],s=De(),c=y?[]:s,u=e=>je(e,c),d=0;for(let e of c)d=Math.max(d,Math.abs(Ne(a,e)));let f=r.stretchMax*_.res/r.resMax+r.reach*(y?1:Math.min(1,d/bd));p.coil(d>1.8||!!y),Fe=f,V=0,o[0]!==o[1]&&(_.anchor=+!o[0]);for(let e of[0,1]){let s=e?_.vb:_.va,l=e?n:t;if([l.x,l.z].forEach((t,n)=>s[n]+=((o[e]&&!(v&&e)?t:0)-s[n])*Math.min(1,i*10)),v&&e||y?.end===e||!(o[e]||e===_.anchor))continue;let d=a[e?a.length-1:0],p=Vu(d),m=r.liquidSpeed*i,h=Math.max(1,Math.ceil(m/.04));if(Math.hypot(s[0],s[1])>.02){for(let e=0;e<h;e++)d.ny?gh(d,s[0]*m/h,s[1]*m/h):hh(d,s[0]*m/h,-s[1]*m/h);e!==_.anchor&&fd(a)>.5&&Me(d,p,c),pd(a,e,p)}B(a,c),fd(a)>f*.9&&hd(a,8,.6,u,vh);let g=fd(a)-f;g>0&&md(a,e,g)}let h=+!_.anchor;if(!(x[h]&&!o[h]&&o[1-h]&&!y&&fd(a)>=1&&m.touched(xe(a[h?0:a.length-1]))&&m.daze())&&x[h]&&!o[h]&&o[1-h]&&!y&&h===0&&e.rh){let e=fd(a);e>=1&&(b={t:ud(a),left:0,all:0,power:Math.min(1,(e-1)/Math.max(.5,f-1)),load:!0})}if(o[h]&&(b=null),x=o,b?.load)md(a,0,r.snapSpeed*i),fd(a)<.45&&(b.load=!1,b.left=b.all=r.dashMin+(r.dashMax-r.dashMin)*b.power);else if(b){let e=r.dashSpeed*(.35+.65*b.left/b.all)*i;for(b.left-=e;e>1e-6&&b;e-=.05){let t=dd(a,b.t,Math.min(e,.05),_h),n=a[a.length-1];Re(n),!t||m.touched(xe(n))&&m.daze()?b=null:b.t=t}b&&b.left<=0&&(b=null);let t=fd(a)-1.1;t>0&&md(a,0,t)}else!(o[0]&&o[1])&&y?.end!==h&&md(a,h,Math.max(3,fd(a)*3.2)*i);if(y||hd(a,2,.12,u,vh),y){let e=y;if(e.t+=i,e.free=o[e.end]?0:e.free+i,!m.planted(e.leg)||e.free>.25||e.t>6)e.t>6&&l(`La zampa ti sfugge`),y=null;else{let r=ah(I,m.feet()[e.leg]),o=ah(I,m.centre()),s=a[e.end?0:a.length-1],c=e.end?t:n,l=r.x-o.x,u=r.y-o.y,d=s.x-r.x,p=Oe(s)-r.y,h=(l*d+u*p)/(Math.hypot(l,u)*Math.hypot(d,p)||1);V=c.mag>.3?Math.max(0,Math.min(1,h/.4)):0,e.pull=fd(a)>f-.15&&c.mag>.5&&h>.2?e.pull+i:0,e.pull>.3&&Le(e.leg,`strappata`)}}else if(!b&&!v)for(let e of s){let t=Ne(a,e);if(Math.abs(t)<bd)continue;let n=xd(a,o,h,!!v,t=>Ae(t,e)<.6);y={leg:e.i,end:n,pull:0,t:0,free:0,spin:n?Math.sign(t):-Math.sign(t)},Pe(a,y,e),l(`Presa! Tira lontano dal ragno`);break}if(v?.open){for(let e of s)if(!!v.e.ny==e.y<0&&Ae(v.e,e)<.5){Le(e.i,`nel buco`);break}}let g=a[0],S=a[a.length-1];{let e=xe(g),t=xe(S),n=Zm(e.x,0,e.z).add(Zm(t.x,0,t.z)).multiplyScalar(.5);Object.assign(_,Qm(n.x,n.z)),_.y=(g.y+S.y)/2,!g.ny&&!S.ny&&(_.z=0)}if(_.z<7&&Math.abs(Ym(_.x,I))>.05&&Se(_.x),_.moving=Math.hypot(_.va[0],_.va[1])>.15||Math.hypot(_.vb[0],_.vb[1])>.15,_.water)for(let e of[g,S]){let t=ch.find(t=>!t.off&&Math.hypot(Ym(e.x,t.x),(e.y-t.y)*.8,e.z)<.45);t&&_.water&&(t.off=!0,_.water=!1,l(`L'acqua spegne la fiamma`))}_.lit=[g,S].map(xe).some(e=>uh(e.x,e.y,e.z+.05));let C=(_.lit?r.resDrain:0)+(y?r.grabCost:0);C&&(_.res=Math.max(0,_.res-C*i))===0&&Ee()}let Ve=()=>_.liquid&&!O&&!v?.open&&m.mode===`dead`&&!m.eaten&&N>1.2&&[_.chain[0],_.chain[_.chain.length-1],...We(4)].map(xe).some(e=>Zm(e.x,e.y,e.z).distanceTo(Zm(m.x,m.floor,m.z))<1.8);function He(){if(!Ve()){_.liquid&&!O&&!v?.open&&l(m.mode===`dead`?`Avvicinati al ragno`:`Niente da mangiare`);return}let e=ah(I,m.centre()),t=z(e.x,e.y),n=_.chain,r=Hu(n[0],t)<=Hu(n[n.length-1],t)?0:1;v=y=b=k=null,x=[!1,!1],r?n.push(t):n.unshift(t),_.anchor=r,O={t:0,end:r,bit:!1}}function Ue(e){let t=O;t.t+=e,m.lift=t.bit?0:Dm(t.t,1.2),!t.bit&&t.t>=ym.shut&&(t.bit=m.eaten=!0,_.max+=ym.spider,_.res+=ym.spider,l(`Divorato: resistenza totale ${_.max}`)),t.t>=ym.end&&(O=null,N=0)}let We=e=>_.act?.k===`in`?[]:p.drops.filter((t,n)=>n%e===0),Ge=()=>_.moving||!!y||!!b;function Ke(e){if(O)return;if(e===`floor`)return He();if(e===`human`)return Ee();if(e===`pin`)return ze();if(_.liquid||R)return;let t=L.press(e);t&&e===`shadow`&&de()||t&&e===`decoy`&&fe(_)?L.queue.push(e===`shadow`?`dive`:`fight`):e===`melee`&&_.act?.k===`melee`?L.queue.length||L.queue.push(e):(L.queue.length=0,Je(e))}function qe(){let e=L.next(_.act?.k===`melee`?_.act.t:null);e&&(e===`dive`?de()?pe():Je(`shadow`):e===`fight`?Je(`decoy`,fe(_)):Je(e))}function Je(e,t=!1){let n=_.vy===0&&_.y===Ce(_.x,_.y,_.z);if(e===`jump`&&n&&(_.vy=r.jumpVel),e===`shadow`){if(_.res<5)return l(`Resistenza troppo bassa`);if(!n)return l(`Trasformati stando a terra`);ae={x:_.x,y:_.y,z:_.z},Se(_.x);let e=_.y>.01?mh({x:I,y:0,z:0,nx:0,ny:0,nz:1},_.y+.35):{x:I,y:0,z:_.z,nx:0,ny:1,nz:0};Object.assign(_,{liquid:!0,chain:[e,Vu(e)],va:[0,0,0,0],vb:[0,0,0,0],anchor:0,act:{k:`in`,t:0,d:r.transDur}}),x=[!1,!1],b=null}if(e===`decoy`){if(_.res<r.decoyCost)return l(`Resistenza troppo bassa`);_.res-=r.decoyCost,S={x:Jm(_.x),y:_.y,z:_.z,vy:0,hp:r.decoyRes,hpMax:r.decoyRes,fx:_.fx,fz:_.fz,row:ee,col:j,gone:0,fight:t?{left:sm.fight,cd:0,limit:sm.fight*2,walk:0}:void 0},t&&l(`L'esca attacca!`)}if(e===`melee`){_.act={k:`melee`,t:0,d:r.meleeCd};let e=Zm(_.x,0,_.z),t=Zm(m.x,0,m.z),n=t.x-e.x,i=t.z-e.z,a=Math.hypot(n,i);m.mode===`down`&&Math.abs(m.floor-_.y)<.8&&a<2.1&&(a<.9||(n*_.fx+i*_.fz)/a>.2)&&m.hit(2)}}let H=(e,t)=>{let n=Math.min(1,Math.hypot(e,t)),r=t*Math.sqrt(3),i=Math.hypot(e,r)||1;return{x:e/i*n,z:r/i*n,mag:n}};function Ye(e,t){P+=e,_.inv-=e,_.act&&(_.act.t+=e)>=_.act.d&&(_.act=null),!_.liquid&&!R&&qe();let n=H(t.mx,t.my),i=H(t.ax,t.ay);if(R)for(let e of[n,i])e.x=e.z=e.mag=0;let a=_.liquid&&i.mag>n.mag?i:n;if(_e(a.x,a.z),n.mag>.15&&([_.fx,_.fz]=ve(n).map(e=>e/n.mag),Math.abs(n.x)>.15*n.mag&&(_.right=n.x>0)),O&&Ue(e),O){t={mx:0,my:0,ax:0,ay:0,lh:!O.end,rh:!!O.end};for(let e of[n,i])e.x=e.z=e.mag=0}if(_.liquid){for(let e of[n,i])[e.x,e.z]=ye(re,I,e.x,e.z);Be(t,n,i,e)}else R?me(e):Te(n,e);for(let t of lh)t.t+=e;for(;lh[0]?.t>1;)lh.shift();if(S){let t=S;if(t.gone)(t.gone+=e)>.4&&(S=null);else{t.fight&&he(t,e),t.vy-=r.gravity*e,t.y+=t.vy*e;let n=Ce(t.x,t.y,t.z);t.y<=n&&(t.y=n,t.vy=0),uh(t.x,t.y+.8,t.z)&&(t.hp-=r.resDrain*e),t.hp<=0&&(t.gone=.001)}}let o=_.liquid?[_.chain[0],_.chain[_.chain.length-1],...We(6)].map(xe):[{x:_.x,y:_.y+.8,z:_.z}];if(m.update(e,[{pts:o,seen:!R&&(!_.liquid||Ge()),human:!_.liquid&&!R,hit(){_.liquid||R||_.inv>0||(_.hp--,_.inv=1.2)}},...S&&!S.gone?[{pts:[{x:S.x,y:S.y+.8,z:S.z}],seen:!0,human:!0,hit(){S.hp-=5,S.hp<=0&&(S.gone=.001)}}]:[]],!!y),_.hp<=0)M=`SEI STATO SCONFITTO`;else if(m.mode===`dead`){if(N+=e,!T&&!D&&!Rm(`ospedale-est`)&&N>1){let e=[[0,1.9],[2,.3],[-2,.3]].map(([e,t])=>({x:Jm(m.x+e),y:0,z:Math.max(.8,Math.min(Wm-.5,m.z+t))})),t=e=>$m(e.x,e.z,_.x,_.z);T=e.sort((e,n)=>t(n)-t(e))[0],T.y=Ce(T.x,m.floor+.1,T.z),l(`Il ragno lascia una tessera, e le porte si aprono`)}if(T&&!Rm(`ospedale-est`)&&N>2){let e=Zm(T.x,T.y,T.z);(_.liquid?[_.chain[0],_.chain[_.chain.length-1]].map(xe):[_]).some(t=>Zm(t.x,t.y,t.z).distanceTo(e)<.9)&&(zm(wh),l(`Tessera: ${wh.replace(`-`,`, `)}`))}if(!_.liquid&&!R&&_.y<.1&&_.z<.5&&n.mag>.15)for(let e of w){let t=eh(e.x),r=ve(n);Math.abs(Ym(_.x,e.x))<.6&&r[0]*t.dx+r[1]*t.dz>.4*n.mag&&(E=e.to)}}}let Xe=new Fn,Ze=new U(0,1,0),Qe=new U,$e=new U,et=new U,tt=new U,nt=(e,t,n)=>{let r=Math.atan2(e,t)/(Math.PI/4);return Math.abs(((r-n+4)%8+8)%8-4)<.62?n:(Math.round(r)+8)%8},rt=e=>{let t=eh(F.a);return[e.fx*t.tx+e.fz*t.tz,-e.fx*t.dx-e.fz*t.dz]};function it(l){let d=Ym(ne,F.a)*Math.min(1,l*6),y=2.4*Wm*l;F.a=Jm(F.a+Math.max(-y,Math.min(y,d)));let b=Zm(_.x,0,Math.max(1,_.z));F.x+=(b.x-F.x)*Math.min(1,l*6),F.z+=(b.z-F.z)*Math.min(1,l*6),F.y+=(Math.max(0,_.y)-F.y)*Math.min(1,l*5);let x=-F.a/Wm,E=Qe.set(Math.sin(x),0,Math.cos(x)).clone(),D=Math.atan(Math.SQRT1_2),k=new U(F.x,F.y+1.6,F.z);t.position.copy(k).addScaledVector(E,-Math.cos(D)*40).addScaledVector(Ze,Math.sin(D)*40),t.lookAt(k),O&&(t.position.y+=km(O.t)),h.normal.copy(E),h.constant=-1.5,g.normal.copy(E),g.constant=m.mode===`down`||m.mode===`dead`||m.y<1.5?99:-1.5,t.updateMatrixWorld(),t.matrixWorld.extractBasis($e,et,tt),f.draw(P,_,l,$e,et,h),m.draw(P,l,u(),tt,sh(F.a),h);let A=_.act,M=A?.k===`in`||A?.k===`out`,N=_.inv>0&&(_.inv*20|0)%2?.45:1,I=A?Math.min(.999,A.t/A.d):0;i.alpha=_.liquid||M||R&&!mm(R).show?0:N,a.alpha=M?N:0;{let e=rt(_);ee=nt(e[0],e[1],ee)}M?a.frame(3,A.k===`in`?Math.floor(I*9):8-Math.floor(I*9)):i.frame(ee,j=A?.k===`melee`?10+[0,3,5,5,5,1][Math.floor(I*6)]:R||_.vy!==0?3:_.moving?1+Math.floor(_.walk)%8:0);for(let e of[i,a]){let t=A?.k===`in`?ae:_;e.place(Zm(t.x,t.y+.09,t.z+.13),sh(F.a),e===a&&!_.right),e.mesh.scale.y=1.15,(_.lit?Xe.setRGB(1.5,1.25,1.05):Xe.setRGB(.75,.72,.9)).multiplyScalar(e===i?2.3:1),e.setLight(Xe)}{let e=R?gm(R):[],t=se();if(m.mud>0&&ce()){let n=e.find(e=>e.key===`in`);n?n.r=.95:e.push({key:`in`,x:t.x,y:0,z:t.z,r:.95})}c.update(e,P,l)}s.draw(O&&Zm(m.x,m.floor,m.z),tt,sh(F.a),O?.t??0,1.5,_.lit?Xe.setRGB(2.4,2.1,1.9):Xe.setRGB(1.9,1.8,2),-.35);for(let{s:e}of w)e.tick(m.mode!==`dead`,P,l),h.distanceToPoint(e.mesh.position)<0&&(e.mesh.visible=!1);if(C.mesh.visible=!!T&&!Rm(`ospedale-est`)){let e=Zm(T.x,T.y,T.z);C.place(e.x,e.y,e.z,sh(F.a),P)}if(o.actor.mesh.visible=!!S,S){let e=rt(S);S.row=nt(e[0],e[1],S.row),o.actor.frame(S.row,S.col),o.actor.place(Zm(S.x,S.y+.09,S.z+.13),sh(F.a),!1),o.actor.mesh.scale.y=1.15,o.u.uTime.value=P,o.u.uFade.value=Math.min(1,S.gone/.4)}te+=((_.liquid?Ge():_.moving)?1-te:-te)*Math.min(1,l*6),p.drink(_.water,l),p.grow(_.max/r.resMax*(O?1.7:1),l),p.hole(!!v?.open,void 0,void 0,0,P),p.update(_.liquid,_.chain,_.anchor,r.stretchMax*_.res/r.resMax,P,te,l,null,Ie()),n.render(e,t)}let at=(e,n,r)=>{let i=Zm(e,n,r).project(t);return{x:(i.x+1)/2,y:(1-i.y)/2}};return{prey:Ve,get meal(){return O},get dive(){return R},combo:L,core:se,local:e=>ah(I,e),enter:oe,exit:ge,update:Ye,render:it,action:Ke,boss:m,sparks:lh,lamps:ch,isLit:uh,get P(){return _},get over(){return M},get leaving(){return E},get prize(){return T},get pin(){return v},get grab(){return y},get dash(){return b},get decoy(){return S},get drops(){return p.drops},bars:()=>[...S&&!S.gone&&S.hp<S.hpMax?[{...at(S.x,S.y+2.35,S.z),k:S.hp/S.hpMax}]:[]]}}var Eh=[[[-26,98],[-24,98],[-23,95],[-22,93],[-23,94],[-25,97],[-27,98],[-28,96],[-27,92]],[[-7,92],[-6,92],[-5,90],[-5,88],[-6,89],[-8,91],[-8,91],[-10,90],[-11,87]],[[17,95],[19,94],[19,92],[19,91],[18,94],[19,96],[20,95],[21,92],[21,90]],[[-10,107],[-11,106],[-13,105],[-13,102],[-14,101],[-13,102],[-11,103],[-10,105],[-7,103]],[[21,105],[21,103],[22,101],[22,99],[21,100],[19,102],[19,103],[19,102],[19,100]],[[5,106],[7,105],[9,102],[11,102],[10,104],[9,105],[7,105],[5,103],[3,101]],[[-22,102],[-21,101],[-20,99],[-19,98],[-20,100],[-22,102],[-23,103],[-24,100],[-24,98]],[[-32,100],[-30,100],[-31,96],[-32,94],[-32,94],[-34,96],[-35,97],[-35,94],[-35,91]],[null,[13,95],[35,88],[45,38],[18,5],[12,-1],[23,4],[28,24],[28,38]],[null,[-14,95],[-35,88],[-46,38],[-20,5],[-13,-1],[-24,4],[-29,24],[-29,38]],[null,null,null,null,[-5,106],[-5,106],[-5,106],[-6,107],[-6,107]],[null,null,null,null,[3,106],[3,106],[5,106],[5,107],[5,107]]],Dh={mx:0,my:0,ax:0,ay:0,lh:!1,rh:!1},Oh=1,kh=1,Ah=!1,jh=!0;try{Oh=+(localStorage.getItem(`zoom`)||1)||1,kh=+(localStorage.getItem(`light`)||1)||1,Ah=localStorage.getItem(`sensi`)===`1`,jh=localStorage.getItem(`scritte`)!==`0`}catch{}var Mh={w:0,h:0,rot:!1},Nh=e=>document.getElementById(e),Ph=Nh(`game`),Fh=Nh(`hud`),Ih=Fh.getContext(`2d`),Lh=null,Rh=null,zh=``,Bh=0,Vh=null,Hh=e=>{zh=e,Bh=1.8},Uh=e=>Mh.rot?[e.clientY,innerWidth-e.clientX]:[e.clientX,e.clientY],Wh;function Gh(e){let t=()=>{Mh.rot=innerHeight>innerWidth,Mh.w=Mh.rot?innerHeight:innerWidth,Mh.h=Mh.rot?innerWidth:innerHeight,Object.assign(Ph.style,{width:Mh.w+`px`,height:Mh.h+`px`,transform:Mh.rot?`translateX(${innerWidth}px) rotate(90deg)`:`none`});let t=Math.min(2,devicePixelRatio||1);Fh.width=Mh.w*t,Fh.height=Mh.h*t,Ih.setTransform(t,0,0,t,0,0),Lh=Rh=null,e.resize()};addEventListener(`resize`,t),t();let n=t=>{Xh[t]=performance.now(),e.action(t)};Fh.addEventListener(`pointerdown`,t=>{t.preventDefault(),Fh.setPointerCapture?.(t.pointerId);let[r,a]=Uh(t);if(Vh?.over)return e.restart();let o={id:t.pointerId,x:r,y:a,dx:0,dy:0,fx:0,fy:0,t:performance.now(),far:!1};if(r<Mh.w/2)Lh??=o;else if(Vh?.liquid)Rh??=o,clearTimeout(i);else{let e=cg().find(e=>Math.hypot(r-e.x,a-e.y)<e.r*1.15);e&&n(e.id)}}),Fh.addEventListener(`pointermove`,e=>{let[t,n]=Uh(e);for(let r of[Lh,Rh]){if(!r||r.id!==e.pointerId)continue;let i=45*tg(),a=t-r.x,o=n-r.y,s=Math.hypot(a,o),c=s>i?i/s:1;r.dx=a*c/i,r.dy=o*c/i;let l=s>i*1.7?1.7/s:1/i;r.fx=a*l,r.fy=o*l,s>i*qh&&(r.far=!0)}});let r=0,i=0,a=0,o=t=>{if(Lh?.id===t.pointerId){let t=performance.now(),n=!Lh.far&&t-Lh.t<220;Lh=null,n&&a&&t-a<450?(a=0,e.action(`floor`)):a=n?t:0}if(Rh?.id===t.pointerId){let t=performance.now(),n=!Rh.far&&t-Rh.t<220;Rh=null,n&&r&&t-r<450?(r=0,e.action(`pin`)):n?(r=t,i=window.setTimeout(()=>{r=0,e.action(`human`)},280)):r=0}};Fh.addEventListener(`pointerup`,o),Fh.addEventListener(`pointercancel`,o);let s=()=>{Lh=Rh=null};for(let e of[`touchend`,`touchcancel`])addEventListener(e,e=>{e.touches.length||s()});addEventListener(`blur`,()=>{s(),Kh.clear()});let c={j:`decoy`,k:`jump`,l:`shadow`,i:`melee`,o:`pin`,u:`floor`};addEventListener(`keydown`,e=>{let t=e.key.toLowerCase();Kh.add(t),!e.repeat&&c[t]&&n(t===`l`&&Vh?.liquid?`human`:c[t])}),addEventListener(`keyup`,e=>Kh.delete(e.key.toLowerCase()));let l=(e,t)=>{try{localStorage.setItem(e,t)}catch{}},u=(e,t,n)=>Math.round(Math.min(n,Math.max(t,e))*10)/10,d=()=>{Nh(`gl`).style.filter=kh===1?``:`brightness(${kh})`};Wh={zoom:t=>{Oh=u(Oh+t,.5,2),l(`zoom`,String(Oh)),e.resize()},light:e=>{kh=u(kh+e,.5,2.5),l(`light`,String(kh)),d()},senses:()=>{Ah=!Ah,l(`sensi`,Ah?`1`:`0`)},notes:()=>{jh=!jh,l(`scritte`,jh?`1`:`0`)},release:()=>{s(),Kh.clear()}},Nh(`gear`).onclick=e.menu,d()}var Kh=new Set,qh=.35,Jh=e=>{let t=e?Math.hypot(e.dx,e.dy):0;if(!e||t<qh)return[0,0];let n=(.16+.84*(t-qh)/.65)/t;return[e.dx*n,e.dy*n]};function Yh(){let e=e=>+!!Kh.has(e),t=Jh(Lh),n=Jh(Rh);return Dh.mx=t[0]+e(`d`)-e(`a`),Dh.my=t[1]+e(`s`)-e(`w`),Dh.ax=n[0]+e(`arrowright`)-e(`arrowleft`),Dh.ay=n[1]+e(`arrowdown`)-e(`arrowup`),Dh.lh=!!Lh||!!(e(`w`)||e(`a`)||e(`s`)||e(`d`)),Dh.rh=!!(Rh&&(Rh.far||performance.now()-Rh.t>220))||!!(e(`arrowup`)||e(`arrowdown`)||e(`arrowleft`)||e(`arrowright`)),Dh}var Xh={},Zh=e=>(performance.now()-(Xh[e]??-1e9))/1e3,Qh=[null,null],$h=()=>[Lh,Rh].map((e,t)=>{let n=tg(),r=!!e&&e!==Qh[t],i=e?.x??eg[t]?.x,a=e?.y??eg[t]?.y;return Qh[t]=e,e?eg[t]={x:e.x,y:e.y,t:performance.now()}:eg[t]&&performance.now()-eg[t].t>260&&(eg[t]=null),{x:i??(t?Mh.w-100*n:90*n),y:a??Mh.h-(t?100:90)*n,fx:(e?.fx??0)*45,fy:(e?.fy??0)*45,held:!!e,fresh:r,push:!!e&&Math.hypot(e.dx,e.dy)>qh}}),eg=[null,null],tg=()=>Math.min(1.6,Math.max(.8,Math.min(Mh.w,Mh.h)/390)),ng={melee:`COLPO`,shadow:`OMBRA`,decoy:`ESCA`,jump:`SALTO`},rg=[`melee`,`shadow`,`decoy`,`jump`],ig=[...rg];try{let e=(localStorage.getItem(`tasti`)??``).split(`,`);rg.every(t=>e.includes(t))&&e.length===4&&(ig=e)}catch{}var ag=()=>{try{localStorage.setItem(`tasti`,ig.join())}catch{}};function og(e){let t=rg[(rg.indexOf(ig[e])+1)%4],n=ig.indexOf(t);ig[n]=ig[e],ig[e]=t,ag()}function sg(){ig=[...rg],ag()}function cg(){let e=tg(),t=Mh.w-100*e,n=Mh.h-100*e,r=58*e,i=30*e;return[{id:ig[1],dots:2,x:t,y:n-r,r:i},{id:ig[3],dots:4,x:t,y:n+r,r:i},{id:ig[0],dots:1,x:t-r,y:n,r:i},{id:ig[2],dots:3,x:t+r,y:n,r:i}]}var lg=``,ug={n:0,sum:0,worst:0,work:0};function dg(e,t,n){if(!(e<=0)){if(e>1e3)return void Object.assign(ug,{n:0,sum:0,worst:0,work:0});ug.n++,ug.sum+=e,ug.work+=t,ug.worst=Math.max(ug.worst,e),ug.sum<500||(lg=`${Math.round(1e3*ug.n/ug.sum)} fps · peggiore ${Math.round(ug.worst)} ms · calcolo ${(ug.work/ug.n).toFixed(1)} ms · ${n.width}x${n.height}`,Object.assign(ug,{n:0,sum:0,worst:0,work:0}))}}function fg(e,t,n=!1){Vh=e;let r=tg(),i=Mh.w,a=Mh.h;if(Ih.clearRect(0,0,i,a),n)return;let o=(e,t,n,r,i)=>{Ih.beginPath(),Ih.arc(e,t,n,0,7),Ih.fillStyle=r,Ih.fill(),i&&(Ih.strokeStyle=i,Ih.lineWidth=2,Ih.stroke())};for(let t of e.bars){let e=Math.round(t.x*i-17),n=Math.round(t.y*a);Ih.fillStyle=`rgba(10,6,8,.8)`,Ih.fillRect(e,n,34,5),Ih.fillStyle=`#d63a3a`,Ih.fillRect(e+1,n+1,32*Math.max(0,t.k),3)}if(Ih.textAlign=`center`,Ih.textBaseline=`middle`,Ih.font=`bold ${12*r}px monospace`,Ih.fillStyle=`#e8dfd0`,Ih.textAlign=`left`,Ih.font=`bold 13px monospace`,jh&&Ih.fillText(`${e.liquid?`OMBRA`:`UMANO`} ${Math.ceil(e.res)}/${e.resMax}${e.lit&&e.liquid?`  in luce`:``}`,12,46),jh&&e.liquid&&Ih.fillText(e.prey?`doppio tocco a sinistra: mangia`:e.pinned||`tocco a destra: umano · doppio tocco a destra: blocca il punto`,12,64),Ih.textAlign=`center`,e.boss){let t=Math.min(260,i-460),n=i/2-t/2;Ih.fillStyle=`rgba(10,6,8,.8)`,Ih.fillRect(n-2,14,t+4,14),Ih.fillStyle=`#b8283a`,Ih.fillRect(n,16,t*e.boss.k,10),Ih.fillStyle=`#e8dfd0`,Ih.fillRect(n+t/2-1,14,2,14);for(let t=0;t<3;t++)o(i/2+(t-1)*18,40,5,t<e.boss.legs?`#e0503c`:`rgba(232,223,208,.15)`,`rgba(232,223,208,.6)`);jh&&e.boss.stun>0&&Ih.fillText(`stordito ${Math.ceil(e.boss.stun)}`,i/2,58),jh&&e.boss.down>0&&Ih.fillText(`a terra ${Math.ceil(e.boss.down)}`,i/2,58)}Bh>0&&(Bh-=t,jh&&Ih.fillText(zh,i/2,80)),jh&&Ih.fillText(lg,i/2,a-12),e.over&&(Ih.fillStyle=`rgba(0,0,0,.75)`,Ih.fillRect(0,a/2-50,i,100),Ih.fillStyle=`#e8dfd0`,Ih.font=`bold 20px monospace`,Ih.fillText(e.over,i/2,a/2-12),Ih.fillText(`tocca per ricominciare`,i/2,a/2+18))}var pg=`uniform float uSize; varying vec2 v; void main(){ v = position.xy * uSize; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,mg=`
uniform vec2 uC, uF, uD[4]; uniform int uN; uniform float uR, uTip, uTime, uRefl, uGain, uDot, uShow; uniform sampler2D uWords; uniform vec3 uWT; varying vec2 v;
void main(){
  // misure in punti dello schermo, y verso il basso: C il cuore della pozza, F il punto di comando
  vec2 p = v / max(uShow, 0.05), e = uF - uC; float L = length(e), an = atan(p.y - uC.y, p.x - uC.x);
  float w = uR * (0.036 * sin(an * 3.0 + uTime * 2.1) + 0.026 * sin(an * 5.0 - uTime * 2.7) + 0.016 * sin(an * 8.0 + uTime * 3.9)) * (1.0 + 0.7 * uRefl);
  float d = length(p - uC) - uR * (1.0 - min(0.3, L / uR * 0.2)) - w;
  if (L > 0.5) { float h = clamp(dot(p - uC, e) / (L * L), 0.0, 1.0), t = length(p - uC - e * h) - mix(uR * 0.66, uTip, pow(h, 0.75)) - w * 0.35, k = max(9.0 - abs(d - t), 0.0) / 9.0; d = min(d, t) - k * k * 2.25; }
  float a = smoothstep(0.8, -1.4, d), halo = smoothstep(8.0, 0.0, d) * (1.0 - a), rim = smoothstep(2.4, 0.0, abs(d + 0.8)); if (a + halo < 0.01) discard;
  // le parole rosse dell'ombra: cerchi e vortice attorno al punto di comando
  vec2 g = (p - uF) * 1.5; float dd = length(g) + 0.01; vec2 q = g + g / dd * sin(dd * 0.16 - uTime * 7.0) * (2.5 + 4.0 * uRefl);
  float sw = (0.35 + 0.9 * uRefl) * sin(uTime * 1.3) * exp(-dd / 90.0); q = vec2(q.x * cos(sw) - q.y * sin(sw), q.x * sin(sw) + q.y * cos(sw));
  vec2 uv = q / uWT.z; uv.y += sin(uv.x * 0.08 + uTime * 3.0) * (1.0 + 2.0 * uRefl);
  float m = texture2D(uWords, vec2(uv.x, -uv.y) / uWT.xy).a * a * smoothstep(0.03, 0.45, uRefl);
  vec3 c = vec3(0.95, 0.09, 0.11) * m * 1.15 + vec3(0.4, 0.22, 0.72) * rim * 0.75 + vec3(0.16, 0.09, 0.28) * halo;
  for (int i = 0; i < 4; i++) { if (i >= uN) break; float r = length(p - uD[i]); c = mix(c, vec3(1.0, 0.3, 0.24), smoothstep(uDot + 0.8, uDot - 0.8, r) * a) + vec3(1.0, 0.16, 0.13) * exp(-r * r / (uDot * uDot * 5.0)) * 0.42 * a; }
  gl_FragColor = vec4(c * uGain * 0.8, max(a * 0.3, halo * 0.15)) * smoothstep(0.05, 0.5, uShow);
}`,hg={x:27,y:22,full:160,max:320,R:12,r:3.6},gg=`uniform vec4 uBox; varying vec2 v; void main(){ v = uBox.xy + position.xy * uBox.zw; gl_Position = projectionMatrix * modelViewMatrix * vec4(v, 0.0, 1.0); }`,_g=`
uniform float uRes, uHp, uTime, uRefl, uGain, uLow, uHit; uniform sampler2D uWords; uniform vec3 uWT; varying vec2 v;
float bar(vec2 p, float l){ return length(p - vec2(clamp(p.x, 0.0, max(l, 0.0)), 0.0)); }
void main(){
  float w = (sin(v.x * 0.10 + v.y * 0.16 + uTime * 2.1) * 1.0 + sin(v.x * 0.23 - v.y * 0.2 - uTime * 2.7) * 0.7) * (1.0 + 0.7 * uRefl);
  float R = ${hg.R}.0 * smoothstep(0.0, 14.0, uRes), d = R < 0.5 ? 99.0 : bar(v, uRes) - R - w * min(1.0, R / 8.0);
  float a = smoothstep(0.8, -1.4, d), halo = smoothstep(7.0, 0.0, d) * (1.0 - a), rim = smoothstep(2.2, 0.0, abs(d + 0.8));
  float r = ${hg.r} * (1.0 + 0.5 * uHit) * smoothstep(0.0, 6.0, uHp), h = r < 0.3 ? 99.0 : bar(v, uHp) - r - w * 0.22, core = smoothstep(0.8, -0.8, h), glow = h > 90.0 ? 0.0 : exp(-max(h, 0.0) * max(h, 0.0) / 14.0);
  if (a + halo + core + glow < 0.01) discard;
  vec2 q = v * 1.5; q.x += uTime * 26.0; q.y += sin(q.x * 0.07 + uTime * 5.0) * 3.5; vec2 uv = q / uWT.z;
  float m = texture2D(uWords, vec2(uv.x, -uv.y) / uWT.xy).a * a * smoothstep(0.03, 0.45, uRefl) * smoothstep(1.0, 3.5, h);   // le scritte lasciano libera la vita
  vec3 c = vec3(0.95, 0.09, 0.11) * m * 1.1 + mix(vec3(0.4, 0.22, 0.72) * 0.75, vec3(0.96, 0.92, 1.0), uLow) * rim + mix(vec3(0.16, 0.09, 0.28), vec3(0.4, 0.34, 0.5), uLow) * halo;
  c = mix(c + vec3(1.0, 0.16, 0.13) * glow * 0.36, mix(vec3(1.0, 0.3, 0.24), vec3(1.0, 0.92, 0.88), uHit), core);
  gl_FragColor = vec4(c * uGain, max(max(a * 0.86, halo * 0.4), max(core, glow * 0.45)));
}`,vg=[[[0,0]],[[-7,0],[7,0]],[[0,-7.5],[-7.5,5.5],[7.5,5.5]],[[-6.5,-6.5],[6.5,-6.5],[-6.5,6.5],[6.5,6.5]]];function yg(e){let t=new Ln,n=new Ga(0,1,0,1,-1,1),r=new Ji(2,2),i=(e,n,i,a)=>{let o={uSize:{value:e},uC:{value:new Ot},uF:{value:new Ot},uD:{value:[0,1,2,3].map(e=>new Ot(...i[e]??[0,0]))},uN:{value:i.length},uR:{value:n},uTip:{value:14},uTime:{value:0},uRefl:{value:0},uGain:{value:1},uDot:{value:a},uShow:{value:0},uWords:{value:Ip()},uWT:{value:new U(Pp.w,Pp.h,Pp.scale)}},s=new G(r,new aa({uniforms:o,vertexShader:pg,fragmentShader:mg,transparent:!0,depthTest:!1,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205}));return s.frustumCulled=!1,t.add(s),{m:s,u:o,size:e,refl:0,show:0,f:[0,0,0,0],c:[0,0,0,0]}},a=[0,1].map(()=>i(112,42,[[0,0]],5)),o=cg().map(e=>i(48,29,vg[e.dots-1],2.9)),s={uBox:{value:new Jt(hg.max/2,0,hg.max/2+34,26)},uRes:{value:0},uHp:{value:0},uTime:{value:0},uRefl:{value:0},uGain:{value:1},uLow:{value:0},uHit:{value:0},uWords:{value:Ip()},uWT:{value:new U(Pp.w,Pp.h,Pp.scale)}},c=new G(r,new aa({uniforms:s,vertexShader:gg,fragmentShader:_g,transparent:!0,depthTest:!1,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205}));c.frustumCulled=!1,c.position.set(hg.x,hg.y,0),t.add(c);let l=[0,0,0,0],u={hp:1,res:0},d=0,f=(e,t,n,r,i,a)=>{for(let o=Math.ceil(a/.008),s=a/(o||1);o>0;o--)e[2]+=((t-e[0])*r-e[2]*i)*s,e[3]+=((n-e[1])*r-e[3]*i)*s,e[0]+=e[2]*s,e[1]+=e[3]*s},p=(e,t,n,r,i,a,o,s)=>{let c=tg();e.show+=(+!!r-e.show)*Math.min(1,s*14),e.refl+=(i-e.refl)*Math.min(1,s*(i>e.refl?30:a?24:7)),e.m.visible=e.show>.04,e.m.position.set(t,n,0),e.m.scale.set(e.size*c,e.size*c,1),e.u.uShow.value=e.show,e.u.uRefl.value=e.refl,e.u.uTime.value=o,e.u.uGain.value=1/kh};return{pools:a,keys:o,bar:s,draw(r,i,m,h,g,_=`all`,v=[]){if(_===`none`)return;let y=c.visible=_===`all`;y||(h=.016),h&&(d=g.res<u.res-1e-4?.25:d-h,g.hp<u.hp&&(s.uHit.value=1),u={hp:g.hp,res:g.res},f(l,Math.min(hg.max,hg.full*g.resMax/100)*g.res/g.resMax,hg.full*Math.max(0,g.hp),170,17,h),s.uHit.value*=Math.exp(-h*5),s.uRefl.value+=(+(d>0)-s.uRefl.value)*Math.min(1,h*(d>0?16:7))),s.uRes.value=l[0],s.uHp.value=l[1],s.uTime.value=m,s.uGain.value=1/kh,s.uLow.value=+(g.res<=30&&m%.5<.25),$h().forEach((e,t)=>{let n=a[t],i=Math.hypot(e.fx,e.fy),o=y&&(!t||r);e.fresh&&(n.f.fill(0),n.c.fill(0)),e.held?(n.f[0]=e.fx,n.f[1]=e.fy,n.f[2]=n.f[3]=0):f(n.f,0,0,320,17,h),f(n.c,n.f[0]*.2,n.f[1]*.2,150,13,h),p(n,e.x,e.y,o,e.held&&i>0&&e.push?1:0,!1,m,h),n.u.uF.value.set(n.f[0],n.f[1]),n.u.uC.value.set(n.c[0],n.c[1]),n.u.uD.value[0].set(n.f[0],n.f[1])}),cg().forEach((e,t)=>{let n=Zh(e.id)<.2,a=y?n||e.id===`melee`&&i:v[e.dots-1]>.3;p(o[t],e.x,e.y,!r||!y,+!!a,!0,m,h),o[t].u.uR.value=29*(1+.07*o[t].refl)}),n.right=Mh.w,n.bottom=Mh.h,n.updateProjectionMatrix();let b=e.autoClear;e.autoClear=!1,e.render(t,n),e.autoClear=b}}}var bg={A:[`0602204246`,`0444`],B:[`003041423303`,`334445360600`],C:[`4130100105163645`],D:[`06002042442606`],E:[`40000646`,`0333`],F:[`400006`,`0333`],G:[`41301001051636454323`],H:[`0006`,`4046`,`0343`],I:[`0006`],J:[`4045361605`],K:[`0006`,`400346`],L:[`000646`],M:[`0600234046`],N:[`06004640`],O:[`103041453616050110`],P:[`06003041423303`],Q:[`103041453616050110`,`2446`],R:[`06003041423303`,`2346`],S:[`413010010213334445361605`],T:[`0040`,`2026`],U:[`000516364540`],V:[`002640`],W:[`0016233640`],X:[`0046`,`4006`],Y:[`002340`,`2326`],Z:[`00400646`],0:[`103041453616050110`,`3214`],1:[`011016`],2:[`01103041420646`],3:[`0110304142334445361605`,`1333`],4:[`36300444`],5:[`4000023243453606`],6:[`30100105163645443303`],7:[`004016`],8:[`103041423344453616050413020110`,`1333`],9:[`16364541301001021343`],"+":[`0343`,`2125`],"-":[`0343`],"=":[`0242`,`0444`],"%":[`4006`,`0101`,`4545`],":":[`0202`,`0505`],"/":[`3006`],"≡":[`0141`,`0343`,`0545`],"<":[`300336`],">":[`003306`]},xg={À:`A`,Ì:`I`,Ù:`U`,È:`E`,Ò:`O`},Sg=e=>e===` `?2.2:Math.max(0,...(bg[xg[e]??e]??[]).flatMap(e=>[...e].filter((e,t)=>t%2==0).map(Number))),Cg=1.75,wg=(e,t)=>([...e].reduce((e,t)=>e+Sg(t)+Cg,0)-Cg)*t/6;function Tg(e,t,n,r,i){let a=i/6,o=n-wg(t,i)/2,s=r-i/2;for(let n of t){for(let t of bg[xg[n]??n]??[])for(let n=0;n<t.length;n+=2){let r=o+ +t[n]*a,i=s+ +t[n+1]*a;n?e.lineTo(r+(t.length===4&&t[0]===t[2]&&t[1]===t[3]?.01:0),i):e.moveTo(r,i)}if(xg[n]){let t=o+Sg(n)*a/2;e.moveTo(t-.9*a,s-2.1*a),e.lineTo(t+.5*a,s-1.3*a)}o+=(Sg(n)+Cg)*a}}var Eg=[{title:`MUOVERSI`,pic:`muoversi`,text:e=>[`La levetta sinistra ti fa camminare: appoggia il dito nella metà sinistra dello schermo e trascina.`,`Salti con il ${e(`jump`)}.`,`In alto a sinistra la linea rossa è la vita, l'ombra attorno è la resistenza.`]},{title:`COLPIRE`,pic:`colpire`,text:e=>[`Tira pugni con il ${e(`melee`)}, nella direzione in cui guardi.`,`Un nemico sano cade al terzo pugno.`,`I nemici ti vedono davanti a loro e sentono i rumori vicini: arrivare alle spalle conviene.`]},{title:`DIVENTARE OMBRA`,pic:`ombra`,text:e=>[`A terra, il ${e(`shadow`)} ti scioglie in una pozza d'ombra.`,`Hai due punti rossi: la levetta sinistra muove uno, la destra l'altro. Così ti allunghi, giri gli spigoli e sali sui muri.`,`Un tocco nella metà destra ti fa tornare umano.`]},{title:`LUCE E RESISTENZA`,pic:`luce`,text:()=>[`La luce delle torce consuma la resistenza dell'ombra, e in luce non puoi strangolare né aprire buchi.`,`Con meno resistenza l'ombra si allunga di meno. Se finisce, torni umano.`,`Si ricarica da sola quando sei umano.`]},{title:`FIONDA`,pic:`fionda`,text:()=>[`Allunga l'ombra tenendo entrambe le levette, poi lascia la sinistra: vieni scagliato verso il punto destro. La freccia indica dove andrai.`,`Se un punto è sotto un nemico e lasci l'altro, è il nemico a essere scagliato.`,`La fionda spegne le torce che colpisce.`]},{title:`STRANGOLARE`,pic:`strangolare`,text:()=>[`Gira attorno a un nemico con un punto finché l'ombra lo avvolge: è preso, e puoi trascinarlo.`,`Tira i due punti in direzioni opposte, al massimo, per stringere.`,`Tenere e stringere consumano resistenza.`]},{title:`BUCHI`,pic:`buco`,text:()=>[`Doppio tocco a destra: il punto destro si blocca e, al buio, si apre un buco nel pavimento o nella parete.`,`Chi ci sta sopra cade al piano di sotto.`,`Doppio tocco a sinistra: passi tu al piano di sotto, o risali.`]},{title:`MANGIARE`,pic:`mangiare`,text:()=>[`Porta l'ombra sotto un cadavere e fai doppio tocco a sinistra: lo divori.`,`Ogni cadavere aumenta di 10 la resistenza totale.`,`L'ombra diventa più grande e si allunga di più.`]},{title:`ESCA`,pic:`esca`,text:e=>[`Il ${e(`decoy`)} lascia un'esca con la tua forma e costa 10 di resistenza.`,`I nemici che la vedono la attaccano al posto tuo.`,`In luce si consuma, come l'ombra.`]},{title:`COMBO`,pic:`combo`,text:e=>[`Premi ogni tasto entro 0,4 secondi dal precedente: finché il tasto del pugno mostra le parole rosse sei in tempo.`,`Due pugni e ${e(`shadow`)}: ti tuffi sotto un nemico vicino, lo sprofondi nel pavimento ed esci alle sue spalle.`,`Due pugni e ${e(`decoy`)}: l'esca va a combattere per te.`]}],Dg=`uniform vec2 uExt; varying vec2 v; void main(){ v = position.xy * uExt; gl_Position = projectionMatrix * modelViewMatrix * vec4(v, 0.0, 1.0); }`,Og=`
uniform vec2 uExt; uniform float uHalf, uR, uTime, uRefl, uGain, uShow, uSeed, uFill; uniform sampler2D uWords, uText; uniform vec3 uWT; varying vec2 v;
void main(){
  float t = uTime + uSeed, w = (sin(v.x * 0.07 + v.y * 0.12 + t * 2.1) * 1.4 + sin(v.x * 0.16 - v.y * 0.15 - t * 2.7) * 0.9) * (1.0 + 0.7 * uRefl), h = uHalf * uShow;
  float d = uR < 1.0 ? 99.0 : length(v - vec2(clamp(v.x, -h, h), 0.0)) - uR * min(1.0, uShow * 2.0) * (1.0 + 0.05 * uRefl) - w;
  float a = smoothstep(0.8, -1.4, d), halo = smoothstep(9.0, 0.0, d) * (1.0 - a), rim = smoothstep(2.4, 0.0, abs(d + 0.8));
  vec2 tx = texture2D(uText, vec2(v.x / uExt.x, -v.y / uExt.y) * 0.5 + 0.5).rg * smoothstep(0.35, 1.0, uShow); float core = tx.r, glow = tx.g;
  if (a + halo + core + glow < 0.01) discard;
  vec2 q = v * 1.3; q.x += t * 26.0; q.y += sin(q.x * 0.07 + t * 5.0) * 3.5; vec2 uv = q / uWT.z;
  float m = texture2D(uWords, vec2(uv.x, -uv.y) / uWT.xy).a * a * smoothstep(0.03, 0.45, uRefl) * (1.0 - smoothstep(0.25, 0.7, glow));
  vec3 c = vec3(0.95, 0.09, 0.11) * m * 1.1 + vec3(0.4, 0.22, 0.72) * 0.75 * rim + vec3(0.16, 0.09, 0.28) * halo;
  c = mix(c + vec3(1.0, 0.16, 0.13) * glow * 0.42, mix(vec3(1.0, 0.3, 0.24), vec3(1.0, 0.8, 0.74), uRefl * 0.6), core);
  gl_FragColor = vec4(c * uGain, max(max(a * uFill, halo * 0.4 * uFill / 0.86), max(core, glow * 0.45)));
}`;function kg(e,t){let n=document.getElementById(`title`),r=document.getElementById(`lesson`),i=document.getElementById(`lpic`),a=document.getElementById(`ltext`),s=new Ln,c=new Ga(0,1,0,1,-1,1),l=new Ji(2,2),u=new G(l,new Hr({color:`#050406`,transparent:!0,opacity:.6,depthTest:!1,depthWrite:!1,side:2}));u.renderOrder=-1,s.add(u);let d=`home`,f=`home`,p=0,m=!1,h=!1,g=[],_=0,v=0,y=null,b=0,x=(e,t)=>{let n=tg(),r=!!e.act,i=r?e.h*.5+13.5*n:0,a=r?Math.max((e.w??0)/2-i,wg(e.t,e.h)/2+2*n,0):0,c=Math.max(a+i,wg(e.t,e.h)/2)+Math.max(16,e.h*1.3),u=Math.max(i,e.h)+Math.max(16,e.h*1.1),d=Math.min(2,devicePixelRatio||1),f=document.createElement(`canvas`);f.width=Math.ceil(c*2*d),f.height=Math.ceil(u*2*d);let p=f.getContext(`2d`);p.fillStyle=`#000`,p.fillRect(0,0,f.width,f.height),p.lineCap=p.lineJoin=`round`,p.globalCompositeOperation=`lighter`;let h=f.width*2,g=()=>{p.beginPath(),Tg(p,e.t,0,0,e.h),p.stroke()};p.lineWidth=e.h*.2,p.save(),p.setTransform(d,0,0,d,f.width/2-h,f.height/2),p.shadowColor=`#0f0`,p.shadowOffsetX=h,p.shadowBlur=e.h*.55*d,p.strokeStyle=`#0f0`,g(),g(),p.restore(),p.setTransform(d,0,0,d,f.width/2,f.height/2),p.strokeStyle=`#f00`,g();let _=new zi(f);_.generateMipmaps=!1,_.minFilter=o;let v={uExt:{value:new Ot(c,u)},uHalf:{value:a},uR:{value:i},uTime:{value:0},uRefl:{value:0},uGain:{value:1},uShow:{value:0},uSeed:{value:e.y*.13+e.x*.05},uFill:{value:m?.86:.3},uWords:{value:Ip()},uText:{value:_},uWT:{value:new U(Pp.w,Pp.h,Pp.scale)}},y=new G(l,new aa({uniforms:v,vertexShader:Dg,fragmentShader:Og,transparent:!0,depthTest:!1,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205}));return y.frustumCulled=!1,y.position.set(e.x,e.y,0),s.add(y),{...e,m:y,u:v,r:i,half:a,refl:0,born:t}},S=()=>{for(let e of g)e.m.removeFromParent(),e.u.uText.value.dispose(),e.m.material.dispose();g=[]},C=e=>{d=e,p=0,w(!0)};function w(e=!1){if(!m){S(),_=Mh.w,v=Mh.h,g=[x({t:`≡`,x:_-38,y:34,h:15,w:52,act:()=>{}},0)];return}let t=tg(),n=_=Mh.w,o=v=Mh.h,s=performance.now()/1e3,c=e=>o*e/390,l=[],y=g.map(e=>e.refl),b=e=>e?`SÌ`:`NO`;if(d===`home`&&(l.push({t:`SHADOW OF ANGER`,x:n/2,y:c(86),h:Math.min(40*t,40*t*(n-60)/wg(`SHADOW OF ANGER`,40*t))}),[[h?`CONTINUA`:`GIOCA`,E],[`TUTORIAL`,()=>C(`tutorial`)],[`OPZIONI`,()=>C(`opzioni`)]].forEach(([e,r],i)=>l.push({t:e,x:n/2,y:c(184+i*66),h:18*t,w:230*t,act:r}))),d===`opzioni`||d===`pausa`){l.push({t:d===`pausa`?`PAUSA`:`OPZIONI`,x:n/2,y:c(36),h:20*t});let e=(e,r,i,a,o)=>l.push({t:e,x:n/2-120*t,y:r,h:14*t},{t:`-`,x:n/2+30*t,y:r,h:14*t,w:56*t,act:a,again:!0},{t:i,x:n/2+104*t,y:r,h:14*t},{t:`+`,x:n/2+178*t,y:r,h:14*t,w:56*t,act:o,again:!0});e(`ZOOM`,c(90),Math.round(Oh*100)+`%`,()=>Wh.zoom(-.1),()=>Wh.zoom(.1)),e(`LUMINOSITÀ`,c(144),Math.round(kh*100)+`%`,()=>Wh.light(-.1),()=>Wh.light(.1)),l.push({t:`VISTA E UDITO NEMICI: ${b(Ah)}`,x:n/2,y:c(200),h:14*t,w:420*t,act:Wh.senses,again:!0},{t:`SCRITTE DIAGNOSTICHE: ${b(jh)}`,x:n/2,y:c(256),h:14*t,w:420*t,act:Wh.notes,again:!0});let r=()=>{f=d,C(`tasti`)};d===`pausa`?l.push({t:`TASTI`,x:n/2-212*t,y:c(330),h:14*t,w:130*t,act:r},{t:`MENU INIZIALE`,x:n/2-22*t,y:c(330),h:14*t,w:230*t,act:()=>C(`home`)},{t:`CONTINUA`,x:n/2+188*t,y:c(330),h:14*t,w:170*t,act:E}):l.push({t:`TASTI`,x:n/2-108*t,y:c(330),h:16*t,w:200*t,act:r},{t:`INDIETRO`,x:n/2+108*t,y:c(330),h:16*t,w:200*t,act:()=>C(`home`)})}if(d===`tasti`){let e=Math.max(215*t,(n-180*t)/2);l.push({t:`TASTI`,x:e,y:c(30),h:20*t},{t:`TOCCA PER CAMBIARE`,x:e,y:c(62),h:9*t}),ig.forEach((n,r)=>l.push({t:`${r+1} = ${ng[n]}`,x:e,y:c(106+r*54),h:15*t,w:260*t,act:()=>og(r),again:!0})),l.push({t:`RIPRISTINA`,x:e-100*t,y:c(340),h:14*t,w:190*t,act:sg,again:!0},{t:`INDIETRO`,x:e+100*t,y:c(340),h:14*t,w:190*t,act:()=>C(f)})}if(r.hidden=d!==`tutorial`,d===`tutorial`){let e=Eg[p],o=e=>()=>{p+=e,w(!0)},s=c(350);l.push({t:e.title,x:n/2,y:c(32),h:20*t},{t:`MENU`,x:n/2-190*t,y:s,h:14*t,w:130*t,act:()=>C(`home`)},{t:`${p+1}/${Eg.length}`,x:n/2+40*t,y:s,h:14*t}),p&&l.push({t:`<`,x:n/2-55*t,y:s,h:14*t,w:90*t,act:o(-1)}),l.push(p<Eg.length-1?{t:`>`,x:n/2+135*t,y:s,h:14*t,w:90*t,act:o(1)}:{t:h?`CONTINUA`:`GIOCA`,x:n/2+175*t,y:s,h:14*t,w:170*t,act:E}),Object.assign(r.style,{top:c(58)+`px`,height:c(256)+`px`,fontSize:15*t+`px`}),i.src=`tutorial/${e.pic}.webp`,i.alt=e.title.toLowerCase(),a.replaceChildren(...e.text(e=>`tasto ${ig.indexOf(e)+1} (${ng[e]})`).map(e=>{let t=document.createElement(`p`);return t.textContent=e,t}))}S();let T=0;g=l.map(t=>x(t,e?s+(t.act?T++*.06:0):0)),e||g.forEach((e,t)=>e.refl=y[t]??0),u.material.opacity=d===`home`?.55:d===`pausa`?.5:.8}function T(e=`home`){Wh.release(),m=!0,n.hidden=!1,document.getElementById(`gear`).hidden=!0,d=e,p=0,w(!0),t(!0)}function E(){m=!1,h=!0,b=0,y=null,n.hidden=!0,document.getElementById(`gear`).hidden=!1,w(),t(!1)}let D=e=>{let[t,n]=Uh(e);return g.find(e=>e.act&&Math.abs(t-e.x)<e.half+e.r+4&&Math.abs(n-e.y)<e.r+4)??null};n.addEventListener(`pointerdown`,e=>{if(e.preventDefault(),y||b)return;n.setPointerCapture?.(e.pointerId);let t=D(e);if(!t&&d===`tasti`){let[n,r]=Uh(e),i=cg().find(e=>Math.hypot(n-e.x,r-e.y)<e.r*1.15);i&&(t=g.find(e=>e.t.startsWith(`${i.dots} =`))??null)}y={id:e.pointerId,it:t}});let O=(e,t)=>{if(y?.id!==e.pointerId)return;let n=y.it;if(y=null,n&&t&&(D(e)===n||d===`tasti`)){if(n.again)return n.refl=1,n.act(),w();n.refl=1,b=performance.now()+170,setTimeout(()=>{b&&m&&(b=0,n.act())},170)}};return n.addEventListener(`pointerup`,e=>O(e,!0)),n.addEventListener(`pointercancel`,e=>O(e,!1)),{show:T,close:E,get open(){return m},get page(){return d},get items(){return g},turn(e){p=e,w()},get held(){return d===`tasti`?g.filter(e=>/ = /.test(e.t)).map(e=>e.refl):[]},draw(t,n){(Mh.w!==_||Mh.h!==v)&&w();let r=performance.now()/1e3;for(let e of g){let i=y?.it===e||!!b&&e.refl>.9;e.refl+=(+!!i-e.refl)*Math.min(1,n*(i?30:5));let a=Math.max(0,Math.min(1,(r-e.born)/.38));e.u.uShow.value=1-(1-a)**3,e.u.uRefl.value=e.refl,e.u.uTime.value=t,e.u.uGain.value=1/kh}u.visible=m,u.position.set(Mh.w/2,Mh.h/2,0),u.scale.set(Mh.w/2,Mh.h/2,1),c.right=Mh.w,c.bottom=Mh.h,c.updateProjectionMatrix();let i=e.autoClear;e.autoClear=!1,e.render(s,c),e.autoClear=i}}}var Ag=(e,t)=>({w:e,d:t,h:new Float32Array(e*t),own:new Int16Array(e*t),posts:[]}),jg=Ag(1,1),Mg=e=>{jg=e},Ng=(e,t)=>e<0||t<0||e>=jg.w||t>=jg.d,Pg=(e,t)=>Ng(e,t)?0:jg.h[Math.floor(t)*jg.w+Math.floor(e)],Fg=(e,t)=>Ng(e,t)?0:jg.own[Math.floor(t)*jg.w+Math.floor(e)],Ig=.012,Lg=(e,t)=>{e.y=t,e.nx=0,e.ny=1,e.nz=0},Rg=(e,t,n)=>{e.nx=t===`x`?n:0,e.ny=0,e.nz=t===`z`?n:0};function zg(e,t,n){if(!n||!e.ny)return;let r=Math.sign(n),i=e[t]+n,a=t===`x`?i:e.x,o=t===`z`?i:e.z;if(Ng(a,o))return;let s=Pg(a,o);if(Math.abs(s-e.y)<.01){e[t]=i;return}let c=r>0?Math.floor(i):Math.floor(i)+1,l=Math.min(Math.abs(n),.1,Math.abs(s-e.y)/2);s>e.y?(e[t]=c-r*Ig,e.y+=l,Rg(e,t,-r)):(e[t]=c+r*Ig,e.y-=l,Rg(e,t,r))}function Bg(e,t,n){let r=Pg(e.x-e.nx*.05,e.z-e.nz*.05),i=Pg(e.x,e.z),a=e.y+n;if(a>=r)return e.x-=e.nx*2*Ig,e.z-=e.nz*2*Ig,Lg(e,r);if(a<=i)return e.x+=e.nx*Ig,e.z+=e.nz*Ig,Lg(e,i);if(e.y=a,!t)return;let o=e.nx?`z`:`x`,s=Math.sign(t),c=e[o]+t,l=o===`x`?c:e.x,u=o===`z`?c:e.z;if(Ng(l,u))return;let d=s>0?Math.floor(c):Math.floor(c)+1;Pg(l,u)>a?(e[o]=d-s*Ig,Rg(e,o,-s)):Pg(l-e.nx*.05,u-e.nz*.05)<=a?(e.x-=e.nx*2*Ig,e.z-=e.nz*2*Ig,e[o]=d+s*Ig,Rg(e,o,s)):e[o]=c}function Vg(e,t,n,r,i,a,o){let s=Math.max(1,Math.ceil(o/.04)),c=o/s;for(let o=0;o<s;o++){if(e.ny){let r=Vu(e);zg(e,`x`,t*c),Wu(e,r)&&zg(e,`z`,n*c);continue}let[o,s]=id(e.nx,e.nz,t,n,r,i,a);Bg(e,o*c,s*c)}}function Hg(e,t,n,r,i){if(!e.ny)return Bg(e,e.nx?r:t,n-(t*e.nx+r*e.nz));if(zg(e,`x`,t),zg(e,`z`,r),!(!e.ny||Math.abs(i)<.03))for(let[t,n]of[[`x`,1],[`x`,-1],[`z`,1],[`z`,-1]]){let r=e.x+(t===`x`?n*.05:0),a=e.z+(t===`z`?n*.05:0),o=Pg(r,a);if(!Ng(r,a)&&(i>0?o>e.y+.01:o<e.y-.01)&&(zg(e,t,n*.055),!e.ny))return}}var Ug=e=>!Ng(e.x,e.z)&&(e.ny?Math.abs(Pg(e.x,e.z)-e.y)<.01:e.y>=Pg(e.x,e.z)&&e.y<=Pg(e.x-e.nx*.05,e.z-e.nz*.05));function Wg(e,t,n,r){let i=()=>{e=Math.max(r,Math.min(jg.w-r,e)),t=Math.max(r,Math.min(jg.d-r,t))};i();for(let a=0;a<3;a++){for(let i=Math.floor(t)-1;i<=Math.floor(t)+1;i++)for(let a=Math.floor(e)-1;a<=Math.floor(e)+1;a++){if(Pg(a+.5,i+.5)<=n+.15)continue;let o=Math.max(a,Math.min(a+1,e)),s=Math.max(i,Math.min(i+1,t)),c=e-o,l=t-s,u=Math.hypot(c,l);if(u>=r)continue;if(u>1e-5){e=o+c/u*r,t=s+l/u*r;continue}let d=[e-a,a+1-e,t-i,i+1-t],f=d.indexOf(Math.min(...d));f===0?e=a-r:f===1?e=a+1+r:t=f===2?i-r:i+1+r}if(n<2.5)for(let n of jg.posts){let i=e-n.x,a=t-n.z,o=Math.hypot(i,a),s=r+n.r;o<s&&o>1e-5&&(e=n.x+i/o*s,t=n.z+a/o*s)}i()}return[e,t]}function Gg(e){let t=[],n=[],r=[],i=(e,i,a,o)=>{for(let[r,s]of[[0,0],[1,0],[1,1],[0,1]])t.push(...e.map((e,t)=>e+i[t]*r+a[t]*s+o[t]*Ig)),n.push(...o);r.push(...e.map((e,t)=>e+(i[t]+a[t])/2))},a=(t,n)=>t<0||n<0||t>=e.w||n>=e.d?1e9:e.h[n*e.w+t];for(let t=0;t<e.d;t++)for(let n=0;n<e.w;n++){let e=a(n,t);i([n,e,t],[1,0,0],[0,0,1],[0,1,0]);for(let[r,o]of[[1,0],[-1,0],[0,1],[0,-1]]){let s=a(n+r,t+o);for(let a=s;a<e-.001;a+=1)i([n+ +(r>0),a,t+ +(o>0)],r?[0,0,1]:[1,0,0],[0,Math.min(1,e-a),0],[r,0,o])}}let o=new Ar;o.setAttribute(`position`,new W(t,3)),o.setAttribute(`normal`,new W(n,3));let s=new gr(new Uint16Array(r.length*2),1);return s.setUsage(Be),o.setIndex(s),{g:o,mid:r,index:s}}var Kg=64,qg=12,Jg=6,Yg=18,Xg=3,Zg={},Qg={},$g=(e,t,n)=>e[t]??=n(),e_=e=>$g(Qg,e,()=>Ol(q[e],!0)),t_=e=>$g(Zg,e,()=>{let t=q[e],n=document.createElement(`canvas`);n.width=t.width,n.height=t.height;let r=n.getContext(`2d`);r.drawImage(t,0,0);let i=r.getImageData(0,0,n.width,n.height);for(let e=0;e<i.data.length;e+=4){let[t,,n]=i.data.slice(e,e+3);t>125&&t-n>62||(i.data[e]=i.data[e+1]=i.data[e+2]=0)}return r.putImageData(i,0,0),Ol(n,!0)}),n_=class{G=new On;doors=[];lamps=[];items=[];solids=[{mats:[],o:1}];tall=0;map;bufs=[{}];constructor(e,t){this.map=Ag(e,t)}quad(e,t,n,r){let i=this.bufs[e][t]??={p:[],uv:[]},[a,o,s,c]=r,l=[[a,o],[s,o],[s,c],[a,c]];for(let e of[0,1,2,0,2,3])i.p.push(...n[e]),i.uv.push(...l[e])}box(e,t,n,r,i,a,o,s,c=`c_tet`){let l=this.solids.push({mats:[],o:1})-1,u=i+a,d=this.map;this.bufs.push({}),this.tall=Math.max(this.tall,u);for(let i=t;i<t+r;i++)for(let t=e;t<e+n;t++)d.h[i*d.w+t]=u,d.own[i*d.w+t]=l;this.face(l,e,t+r,n,i,u,0,o),this.face(l,e+n,t+r,r,i,u,1,s),this.quad(l,c,[[e,u,t+r],[e+n,u,t+r],[e+n,u,t],[e,u,t]],[e/4,-(t+r)/4,(e+n)/4,-t/4]);let f=.14,p=(e,t,n,r)=>this.quad(l,`rim`,[[e,u+.004,r],[n,u+.004,r],[n,u+.004,t],[e,u+.004,t]],[0,0,1,1]);return p(e,t,e+n,t+f),p(e,t+r-f,e+n,t+r),p(e,t,e+f,t+r),p(e+n-f,t,e+n,t+r),l}face(e,t,n,r,i,a,o,s){let{mw:c=4,mh:l=Xg}=s;for(let u=0;i+u*l<a-.001;u++)for(let d=0;d*c<r-.001;d++){let f=d*c,p=Math.min(r,f+c),m=i+u*l,h=Math.min(a,m+l),g=s.at(d,u),_=typeof g==`string`?g:g.k,v=typeof g==`string`?0:g.u,y=v+(p-f)/c*(typeof g==`string`?1:g.uw??1),b=(e,r)=>o?[t,r,n-e]:[t+e,r,n];this.quad(e,_,[b(f,m),b(p,m),b(p,h),b(f,h)],[v,0,y,(h-m)/l])}}door(e,t,n,r,i,a,o,s=!0,c=null){this.doors.push({name:e,x:t,y:n,z:r,nx:+(i===`e`),ny:+(i===`up`),nz:+(i===`s`),w:a,h:o,card:s,to:c})}add(e){return this.G.add(e),e}flat(e,t,n,r,i){let a=new G(new Ji(r,i).rotateX(-Math.PI/2),new sa({map:Ol(e),roughness:1,metalness:0}));return a.position.set(t+r/2,0,n+i/2),this.add(a)}street(e,t,n,r){let i=3.7,a=.75,o=new sa({color:4868693,roughness:.8}),s=new On,c=(e,t,n,r,i)=>{let a=new G(new Gi(e*.8,e,t,8),o);return a.position.set(n,r,i),s.add(a),a};c(.13,.5,0,.25,0),c(.065,i,0,i/2,0),c(.045,a,n*a/2,3.64,r*a/2).rotation.set(r?Math.PI/2:0,0,n?Math.PI/2:0);let l=new G(new Ui(.42,.12,.42),o),u=new G(new Ui(.3,.07,.3),new Hr({color:0xffdc96}));l.position.set(n*a,i,r*a),u.position.set(n*a,3.6100000000000003,r*a),s.add(l,u),s.position.set(e,0,t);let d=new G(new Gi(.16,2.45*.92,3.5500000000000003,40,1,!0),new aa({transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`varying float h; varying vec3 n; void main(){ h = uv.y; vec4 q = modelViewMatrix * vec4(position, 1.0); n = normalMatrix * normal; gl_Position = projectionMatrix * q; }`,fragmentShader:`varying float h; varying vec3 n; void main(){ float k = pow(abs(normalize(n).z), 1.6); gl_FragColor = vec4(vec3(1.0, 0.72, 0.38) * k * (0.02 + 0.2 * h * h), 1.0); }`}));d.position.set(n*a,1.7950000000000002,r*a),d.renderOrder=6,s.add(d),this.add(s),this.map.posts.push({x:e,z:t,r:.13}),this.lamps.push({x:e+n*a,y:.9,z:t+r*a,r:2.6,lx:e+n*a,ly:2.7,lz:t+r*a,power:30,off:!1,lit:[u,d]})}done(){return this.bufs.forEach((e,t)=>{for(let[n,r]of Object.entries(e)){let e=new Ar;e.setAttribute(`position`,new W(r.p,3)),e.setAttribute(`uv`,new W(r.uv,2)),e.computeVertexNormals();let[i,a]=n.split(`|`),o=i.startsWith(`c_osp`)||i.startsWith(`c_con`),s=n===`rim`?new sa({color:7828604,roughness:1}):new sa({map:e_(i),color:a?6974076:0xffffff,roughness:1,metalness:0,...o?{emissive:0xffffff,emissiveMap:t_(i),emissiveIntensity:a?.55:1.1}:{}});this.solids[t].mats.push(s),this.G.add(new G(e,s))}}),{map:this.map,G:this.G,doors:this.doors,lamps:this.lamps,items:this.items,solids:this.solids,tall:this.tall}}},r_=e=>({at:()=>e}),i_=(e,t)=>({at:(n,r)=>r===0&&n===t?e+`_porta`:e}),a_=e=>({mw:2,mh:2.4,at:()=>({k:e+`_porta`,u:.27,uw:.47})}),o_=e=>({mw:2,mh:2.4,at:()=>({k:e+`_porta`,u:.03,uw:.24})}),s_={mw:3,mh:3,at:(e,t)=>({k:`walls`,u:(e*2+t)%3?0:1/3,uw:1/3})},c_={mw:1,mh:1,at:()=>`c_ac`},l_=(e,t)=>{let n=document.createElement(`canvas`);n.width=e*Kg,n.height=t*Kg;let r=n.getContext(`2d`);return r.imageSmoothingEnabled=!1,r.scale(Kg,Kg),{c:n,g:r}};function u_(e,t,n,r,i,a,o=!0){e.save(),e.beginPath(),e.rect(n,r,i,a),e.clip();for(let s=Math.floor(r/4);s*4<r+a;s++)for(let r=Math.floor(n/4);r*4<n+i;r++){let n=o&&r%2?-1:1,i=o&&s%2?-1:1;e.save(),e.translate(r*4+2,s*4+2),e.scale(n,i),e.drawImage(q[t],-2,-2,4,4),e.restore()}e.restore()}var d_=(e,t,n,r)=>{e.fillStyle=`rgba(8,8,22,${r})`,e.fillRect(0,0,t,n)};function f_(e){let{c:t,g:n}=l_(qg,qg);return u_(n,`c_mar`,0,0,qg,qg,!1),d_(n,qg,qg,.34),e?.(n),t}var p_=(e,t,n,r,i)=>{e.fillStyle=`#5d5f6b`,e.fillRect(t,n,r,i),e.fillStyle=`rgba(0,0,0,.45)`,r<i?e.fillRect(t<1?t+r:t-.06,n,.06,i):e.fillRect(t,n<1?n+i:n-.06,r,.06)},m_=(e,t,n,r,i,a)=>{e.fillStyle=a;for(let a=0;a<r-.001;a+=1/16)for(let r=0;r<i-.001;r+=1/16){let i=Math.sin((t+a)*91.7+(n+r)*47.3)*43758.5;i-Math.floor(i)>.2&&e.fillRect(t+a,n+r,1/16,1/16)}};function h_(e,t){let{c:n,g:r}=l_(e?Jg:qg,e?qg:Jg);u_(r,`c_asf`,0,0,qg,qg);let i=.16,a=(t,n,i,a,o)=>{let s=e?[t,n,i,a]:[n,t,a,i];o?m_(r,s[0],s[1],s[2],s[3],o):p_(r,s[0],s[1],s[2],s[3])};for(let e=2.25;e<9.8;e+=1.75)a(Jg/2-.07,e,.14,.9,`rgba(176,172,160,.5)`);return t.forEach((e,t)=>{if(e)for(let e=0;e<6;e++)a(.45+e*.9,t?10.25:.35,.5,1.4,`rgba(188,184,172,.6)`)}),a(0,0,i,qg),a(5.84,0,i,qg),n}var g_={ospedale(e,t,n){e.flat(f_(e=>{e.drawImage(q.c_tombino,10.5,3.5,1,1)}),t,n,qg,qg),e.box(t+2,n+2,8,8,0,6,r_(`c_osp`),i_(`c_osp`,0)),e.box(t+4,n+3,2,2,6,2.4,o_(`c_osp`),a_(`c_osp`)),e.box(t+7,n+7,1,1,6,1,c_,c_),e.box(t+3,n+8,1,1,6,1,c_,c_),e.door(`ospedale-est`,t+10,0,n+8,`e`,1.5,2.05,!0,[`ospedale-est`,`uscita`]),e.door(`ospedale-tetto`,t+6,6,n+4,`e`,1.4,2),e.door(`ospedale-fogne`,t+11,0,n+4,`up`,1.15,1.15),e.street(t+11.5,n+1.4,1,0),e.street(t+5,n+11.5,0,1)},condominio(e,t,n){e.flat(f_(),t,n,qg,qg),e.box(t+4,n+2,4,8,0,12,i_(`c_con`,0),r_(`c_con`)),e.box(t+8,n+3,2,4,0,3,{at:()=>({k:`c_con`,u:.5,uw:.5}),mw:2,mh:3},r_(`c_con`)),e.box(t+5,n+4,2,2,12,2.4,o_(`c_con`),a_(`c_con`)),e.box(t+5,n+8,1,1,12,1,c_,c_),e.door(`condominio-sud`,t+6,0,n+10,`s`,1.3,2.05),e.door(`condominio-tetto`,t+7,12,n+5,`e`,1.3,2),e.street(t+.5,n+4,-1,0),e.street(t+10.5,n+11.5,0,1)},silo(e,t,n){e.flat(f_(e=>{e.drawImage(lp(8),2,2,8,8),e.fillStyle=`rgba(8,8,22,.42)`,e.fillRect(2,2,8,8)}),t,n,qg,qg),e.box(t+3,n+3,6,6,0,4.5,s_,s_),e.door(`silo`,t+9,0,n+6,`e`,1.4,2.1,!1,[`silo`,`uscita`]);let r=new G(new Ji(1.4,2.1),new sa({map:Ol(q.door),color:0xd0c0b0,roughness:1}));r.position.set(t+9.02,1.05,n+6),r.rotation.y=Math.PI/2,e.add(r),e.street(t+11.5,n+2,1,0)},basket(e,t,n){e.flat(f_(e=>{u_(e,`c_cam`,2,2,8,8),e.fillStyle=`rgba(8,8,22,.25)`,e.fillRect(2,2,8,8);let t=`rgba(214,206,186,.72)`,n=.08;for(let[r,i,a,o]of[[2.3,2.3,7.4,n],[2.3,9.6,7.4,n],[2.3,2.3,n,7.4],[9.62,2.3,n,7.4],[4.8,2.3,n,3.2],[7.12,2.3,n,3.2],[4.8,5.5,2.4,n]])m_(e,r,i,a,o,t);let r=(r,i,a,o,s)=>{for(let c=o;c<s;c+=.5/a/16)m_(e,Math.round((r+Math.cos(c)*a)*16)/16,Math.round((i+Math.sin(c)*a)*16)/16,n,n,t)};r(6,5.5,1.2,0,Math.PI),r(6,3.2,3.2,.05,Math.PI-.05),r(6,9.6,1.2,Math.PI,2*Math.PI)}),t,n,qg,qg);let r=new sa({color:5920096,roughness:.8}),i=new sa({color:0xb8401e,roughness:.7}),a=(r,i,a,o,s,c=0)=>{let l=new G(r,i);return l.position.set(t+a,o,n+s),l.rotation.x=c,e.add(l),l};a(new Gi(.08,.1,3.2,8),r,6,1.6,2.55),a(new Gi(.05,.05,.6,6),r,6,3.1,2.8,Math.PI/2),a(new Ui(1.9,1.15,.06),r,6,3.1,3.06),a(new Ji(1.9,1.15),new sa({map:Ol(q.c_tabellone),color:0xc8c4d0,roughness:1}),6,3.1,3.1),a(new Xi(.27,.03,6,18),i,6,2.78,3.4,Math.PI/2);let o=new vi({color:9407110}),s=[];for(let e=0;e<10;e++)for(let t of[1,-1]){let n=e*Math.PI/5,r=n+t*Math.PI/5;s.push(Math.cos(n)*.27,0,Math.sin(n)*.27,Math.cos(r)*.17,-.42,Math.sin(r)*.17)}let c=new Ai(new Ar().setAttribute(`position`,new W(s,3)),o);c.position.set(t+6,2.77,n+3.4),e.add(c),e.map.posts.push({x:t+6,z:n+2.55,r:.12}),e.street(t+.5,n+1.4,-1,0),e.street(t+10.6,n+10.4,-1,0)}},__=[[`ospedale`,`condominio`],[`silo`,`basket`]];function v_(){let e=__[0].length,t=__.length,n=e*Yg-Jg,r=t*Yg-Jg,i=new n_(n,r);__.forEach((n,r)=>n.forEach((n,a)=>{g_[n](i,a*Yg,r*Yg);let o=a<e-1,s=r<t-1;if(o&&i.flat(h_(!0,[r>0,s]),a*Yg+qg,r*Yg,Jg,qg),s&&i.flat(h_(!1,[a>0,o]),a*Yg,r*Yg+qg,qg,Jg),o&&s){let{c:e,g:t}=l_(Jg,Jg);u_(t,`c_asf`,0,0,Jg,Jg),i.flat(e,a*Yg+qg,r*Yg+qg,Jg,Jg)}}));let a=e=>{let t=Math.sin(e*127.1)*43758.5;return t-Math.floor(t)};for(let e of[0,1])for(let t=0,o=0;o<(e?r:n);t++){let s=e?r:n,c=Math.min(4*(1+Math.floor(a(t+e*50)*2)),s-o),l=15+3*Math.floor(a(t*3+7+e*31)*4),u=a(t*7+e*13)>.5?`c_osp|1`:`c_con|1`;i.face(0,e?0:o,e?o+c:0,c,0,l,e,r_(u)),o+=c}y_(i,n,r);let o=new qa(9215200,.75);return o.position.set(6,20,14),i.add(o),i.add(o.target),i.done()}function y_(e,t,n){let r=new aa({uniforms:{map:{value:Ol(q.walls,!0)}},vertexShader:`varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform sampler2D map; varying vec2 v; void main(){ gl_FragColor = vec4(texture2D(map, vec2(fract(v.x) / 3.0, v.y)).rgb * 0.42 * smoothstep(0.0, 1.0, v.y), 1.0); }`});for(let[i,a,o,s]of[[t,t/2,n,0],[n,t,n/2,Math.PI/2]]){let t=new Ji(i,3),n=t.getAttribute(`uv`);for(let e=0;e<4;e++)n.setX(e,n.getX(e)*i/3);let c=new G(t,r);c.position.set(a,-1.5,o),c.rotation.y=s,e.add(c)}}function b_(){let e=new n_(11,9),t={at:()=>({k:`c_osp_porta`,u:0,uw:.3}),mw:2,mh:3},{c:n,g:r}=l_(11,9);r.drawImage(lp(11),0,0,11,11),d_(r,11,9,.2),e.flat(n,0,0,11,9),e.box(0,0,11,1,0,3,t,t),e.box(0,1,1,8,0,3,t,{at:e=>e===2?{k:`c_osp_porta`,u:.255,uw:.5}:{k:`c_osp_porta`,u:0,uw:.3},mw:2,mh:3}),y_(e,11,9),e.door(`uscita`,1,0,4,`e`,1.5,2.05,!1,[`citta`,`ospedale-est`]);let i=new G(new Ui(1.1,.1,.12),new Hr({color:0xe8f4e0}));return i.position.set(7,2.45,1.08),e.add(i),e.lamps.push({x:7,y:1.6,z:1,r:2.4,lx:7,ly:2.2,lz:1.8,power:18,off:!1,lit:[i]}),e.done()}var x_={citta:{title:`Superficie`,keep:!0,images:[`c_osp`,`c_osp_porta`,`c_con`,`c_con_porta`,`c_asf`,`c_mar`,`c_tet`,`c_cam`,`c_tombino`,`c_ac`,`c_tabellone`,`c_tessera`],build:v_},"ospedale-est":{title:`Ospedale, ala est`,images:[`c_osp_porta`,`c_tessera`],build:b_}},S_=Math.PI/4,C_=Math.atan(Math.SQRT1_2),w_=Math.sin(S_),T_=Math.cos(S_),E_=new U(w_*Math.cos(C_),Math.sin(C_),T_*Math.cos(C_)),D_=e=>e.replace(`-`,`, `),O_=document.createElement(`div`);O_.style.cssText=`position:fixed;inset:0;background:#050406;opacity:0;pointer-events:none;transition:opacity .28s;z-index:3`,document.body.append(O_);var k_=e=>new Promise(t=>setTimeout(t,e));function A_({scene:e,camera:t,renderer:n,CFG:r,hero:i,melt:a,lure:o,say:s,toSilo:c}){let l,u=null,d=``,f=null,p=0,m=!1,h=null,g=0,_=0,v=0,y=null,b=null,x=[!1,!1],S=null,C=!1,w=1,T={x:0,y:0,z:0},E=null,D=``,O=pm(),k=new U,A={},ee=new Fn,j=Array.from({length:6},()=>{let t=new Wa(0xffb060,0,6.2,1.2);return t.visible=!1,e.add(t),t}),te=[],M=[],N=(e,t,n)=>!!u?.lamps.some(r=>!r.off&&Math.hypot(e-r.x,t-r.y,n-r.z)<r.r),P=()=>(u?.lamps??[]).filter(e=>!e.off).map(e=>({x:e.x,y:e.y,z:e.z,r:e.r,sees:()=>!0,depth:t=>e.r-Math.hypot(t.x-e.x,Math.max(0,t.y-e.y),t.z-e.z)})),F=e=>e.card&&!Rm(e.name);function I(){if(u){e.remove(u.G);for(let{s:t}of te)e.remove(t.mesh),t.mesh.material.dispose(),t.mesh.geometry.dispose();for(let{c:t}of M)e.remove(t.mesh);te=[],M=[],x_[d].keep||u.G.traverse(e=>{let t=e;t.geometry?.dispose(),t.material?.dispose?.()}),u=null}}async function ne(t,n){if(m)return;if(m=!0,O_.style.opacity=`1`,await k_(300),t===`silo`){ie(),c(),m=!1,O_.style.opacity=`0`;return}await Dl(x_[t].images.filter(e=>!q[e])),I(),d=t,u=A[t]??=x_[t].build(),x_[t].keep||delete A[t],e.add(u.G),Mg(u.map);let r=Gg(u.map);f?f.wear(r):f=om(e,P,{skin:r,drift:Hg});for(let e of j)e.visible=!0;te=u.doors.filter(e=>e.card).map(t=>{let n=Hm(t.w,t.h),r=.035;return n.mesh.position.set(t.x+t.nx*r,t.y+(t.ny?r:t.h/2),t.z+t.nz*r),t.ny?n.mesh.rotation.set(-Math.PI/2,0,0):t.nx&&(n.mesh.rotation.y=Math.PI/2),F(t)||n.tick(!1,0,9),e.add(n.mesh),{d:t,s:n}}),D&&t===`citta`&&(u.items=u.items.filter(e=>e.name!==D),u.items.push({name:D,x:14.5,y:0,z:26.5}),D=``),M=u.items.filter(e=>!Rm(e.name)).map(t=>{let n=Um();return e.add(n.mesh),{...t,c:n}});let i=u.doors.find(e=>e.name===n);Object.assign(l,{x:i.x+i.nx*.9,y:i.y,z:i.z+i.nz*.9,fx:i.nx,fz:i.nz,vx:0,vy:0,vz:0,liquid:!1,act:null,moving:!1}),y=b=S=E=null,x=[!1,!1],O.clear(),h=`new`,k.set(l.x,l.y,l.z),s(x_[t].title),m=!1,O_.style.opacity=`0`}function re(e,t=`citta`,n=`silo`){l=e,ne(t,n)}function ie(){I(),f?.update(!1,[],0,1,p,0,0,null);for(let e of j)e.visible=!1;o.actor.mesh.visible=!1}function ae(e,t){l.res=Math.min(l.max,l.res+r.resRecharge*t);let n=l.y>Pg(l.x,l.z)+.01||l.vy>0,i=1-Math.exp(-(n?r.airCtl:e.mag>.15?r.accel:r.brake)*t),a=e.mag>.15?r.speed:0;l.vx+=(e.x*a-l.vx)*i,l.vz+=(e.z*a-l.vz)*i;let o=l.x,c=l.z;[l.x,l.z]=Wg(l.x+l.vx*t,l.z+l.vz*t,l.y,r.body);let d=t>0?Math.hypot(l.x-o,l.z-c)/t:0;l.moving=d>.35,l.walk+=t*11*d/r.speed;let f=Pg(l.x,l.z);l.vy-=r.gravity*t,l.y+=l.vy*t,l.vy<=0&&l.y<=f&&(l.y=f,l.vy=0),l.lit=N(l.x,l.y+.8,l.z);for(let t of u.doors){if(Math.abs(l.y-t.y)>.3)continue;let n=l.x-t.x,i=l.z-t.z,a=n*t.nx+i*t.nz,o=Math.abs(n*t.nz)+Math.abs(i*t.nx);if(!(t.ny?Math.hypot(n,i)>.35:a<0||a>r.body+.12||o>t.w/2-.1||e.mag<.15||e.x*t.nx+e.z*t.nz>-.4*e.mag)){F(t)?s(`Chiusa: serve la tessera "${D_(t.name)}"`):t.to?ne(...t.to):s(`Non ancora costruito`);return}}}function oe(){if(!l.liquid)return;let e=l.chain[l.anchor?l.chain.length-1:0],[t,n]=Wg(e.x+e.nx*.32,e.z+e.nz*.32,e.y,r.body);y=b=S=null,Object.assign(l,{liquid:!1,x:t,y:e.y,z:n,vx:0,vy:0,vz:0,act:{k:`out`,t:0,d:r.transDur}})}function L(){let e=l.chain,t=[null,null,null];if(!l.liquid)return t;if(b)return t[1]={e:e[e.length-1],d:b.t,k:Math.max(.35,b.power)*(b.load?1:Math.min(1,.3+1.4*b.left/b.all))},t;let n=fd(e),r=Wp(n,w);return e.length>1&&x[0]&&x[1]&&n>=.7&&!y&&r>.01&&(t[1]={e:e[e.length-1],d:ud(e),k:r}),t}function R(){if(!l.liquid||y)return;let e=l.chain,t=e[e.length-1];if(S&&p-S.t<1.1){let n=0;S.c.forEach((e,r)=>{Hu(e,t)<Hu(S.c[n],t)&&(n=r)}),Hu(S.c[n],t)<.5&&e.push(...S.c.slice(n+1).map(Vu))}y=Vu(e[e.length-1]),S=b=null,l.anchor=1}function se(e,t,n,i){y&&e.rh&&n.mag>.15&&(y=null),e.rh&&n.mag>.15&&(C=!0),x[1]&&!e.rh&&!y&&(C||!S||p-S.t>1)&&(S={c:l.chain.map(Vu),t:p},C=!1);let a=l.chain,o=[e.lh,e.rh||!!y],s=w=r.stretchMax*l.res/r.resMax;o[0]!==o[1]&&(l.anchor=+!o[0]),y&&(l.anchor=1);for(let c of[0,1]){let u=c?l.vb:l.va,d=c?n:t,f=c?[e.ax,e.ay]:[e.mx,e.my];if([d.x,d.z,...f].forEach((e,t)=>u[t]+=((o[c]&&!(y&&c)?e:0)-u[t])*Math.min(1,i*10)),y&&c||!(o[c]||c===l.anchor))continue;let p=a[c?a.length-1:0],m=Vu(p);Math.hypot(u[0],u[1])>.02&&(Vg(p,u[0],u[1],u[2],u[3],S_,r.liquidSpeed*i),pd(a,c,m)),fd(a)>s*.9&&hd(a,8,.6,void 0,Ug);let h=fd(a)-s;h>0&&md(a,c,h)}let c=+!l.anchor;if(x[c]&&!o[c]&&o[1-c]&&c===0&&e.rh){let e=fd(a);e>=1&&(b={t:ud(a),left:0,all:0,power:Math.min(1,(e-1)/Math.max(.5,s-1)),load:!0})}if(o[c]&&(b=null),x=o,b?.load)md(a,0,r.snapSpeed*i),fd(a)<.45&&(b.load=!1,b.left=b.all=r.dashMin+(r.dashMax-r.dashMin)*b.power);else if(b){let e=r.dashSpeed*(.35+.65*b.left/b.all)*i;for(b.left-=e;e>1e-6&&b;e-=.05){let t=dd(a,b.t,Math.min(e,.05),Hg);ce(a[a.length-1]),t?b.t=t:b=null}b&&b.left<=0&&(b=null);let t=fd(a)-1.1;t>0&&md(a,0,t)}else o[0]&&o[1]||md(a,c,Math.max(3,fd(a)*3.2)*i);hd(a,2,.12,void 0,Ug);let u=a[0],d=a[a.length-1];l.x=(u.x+d.x)/2,l.y=(u.y+d.y)/2,l.z=(u.z+d.z)/2,l.moving=Math.hypot(l.va[0],l.va[1])>.15||Math.hypot(l.vb[0],l.vb[1])>.15,l.lit=[u,d].some(e=>N(e.x,e.y,e.z)),l.lit&&(l.res=Math.max(0,l.res-r.resDrain*i))===0&&oe()}function ce(e){if(e.y<2.5)for(let t of u.lamps){let n=u.map.posts.find(e=>Math.hypot(e.x-t.x,e.z-t.z)<1);if(!t.off&&n&&Math.hypot(e.x-n.x,e.z-n.z)<.4){t.off=!0;for(let e of t.lit)e.visible=!1;s(`Lampione spento`)}}}function le(e){if(!m&&u){if(e===`floor`)l.liquid&&s(`Niente da mangiare`);else{if(e===`human`)return oe();if(e===`pin`)return R();l.liquid||(O.press(e),e===`melee`&&l.act?.k===`melee`?O.queue.length||O.queue.push(e):(O.queue.length=0,ue(e)))}}}function ue(e){let t=Pg(l.x,l.z),n=l.vy===0&&l.y===t;if(e===`jump`&&n&&(l.vy=r.jumpVel),e===`melee`&&(l.act={k:`melee`,t:0,d:r.meleeCd}),e===`shadow`){if(l.res<5)return s(`Resistenza troppo bassa`);if(!n)return s(`Trasformati stando a terra`);T={x:l.x,y:l.y,z:l.z};let e={x:l.x,y:t,z:l.z,nx:0,ny:1,nz:0};Object.assign(l,{liquid:!0,chain:[e,Vu(e)],va:[0,0,0,0],vb:[0,0,0,0],anchor:0,act:{k:`in`,t:0,d:r.transDur}}),x=[!1,!1],b=null}if(e===`decoy`){if(l.res<r.decoyCost)return s(`Resistenza troppo bassa`);l.res-=r.decoyCost,E={x:l.x,y:l.y,z:l.z,vy:0,hp:r.decoyRes,hpMax:r.decoyRes,fx:l.fx,fz:l.fz,row:_,col:v,gone:0}}}let de=(e,t)=>{let n=Math.min(1,Math.hypot(e,t)),r=t*Math.sqrt(3),i=e*T_+r*w_,a=-e*w_+r*T_,o=Math.hypot(i,a)||1;return{x:i/o*n,z:a/o*n,mag:n}};function fe(t,n){if(p+=t,m||!u)return;if(l.inv-=t,l.act&&(l.act.t+=t)>=l.act.d&&(l.act=null),!l.liquid){let e=O.next(l.act?.k===`melee`?l.act.t:null);e&&ue(e)}let i=de(n.mx,n.my),a=de(n.ax,n.ay);if(h){h===`new`&&(h={x:i.x,z:i.z});let e=Math.hypot(h.x,h.z);i.mag>.15&&e>.15&&(i.x*h.x+i.z*h.z)/(i.mag*e)>.6?i.x=i.z=i.mag=0:h=null}if(i.mag>.15){l.fx=i.x/i.mag,l.fz=i.z/i.mag;let e=l.fx*T_-l.fz*w_;Math.abs(e)>.15&&(l.right=e>0)}if(l.liquid?se(n,i,a,t):ae(i,t),m)return;if(E){let e=E;if(e.gone)(e.gone+=t)>.4&&(E=null);else{e.vy-=r.gravity*t,e.y+=e.vy*t;let n=Pg(e.x,e.z);e.y<=n&&(e.y=n,e.vy=0),N(e.x,e.y+.8,e.z)&&(e.hp-=r.resDrain*t),e.hp<=0&&(e.gone=.001)}}let o=l.liquid?[l.chain[0],l.chain[l.chain.length-1]]:[l];M=M.filter(t=>!o.some(e=>Math.hypot(e.x-t.x,e.z-t.z)<.75&&Math.abs(e.y-t.y)<1)||(zm(t.name),e.remove(t.c.mesh),u.items=u.items.filter(e=>e.name!==t.name),s(`Tessera: ${D_(t.name)}`),!1))}let pe=(e,t,n)=>{let r=Math.atan2(e*T_-t*w_,e*w_+t*T_)/(Math.PI/4);return Math.abs(((r-n+4)%8+8)%8-4)<.62?n:(Math.round(r)+8)%8};function me(e,t,n,r){if(!(Pg(e,n)>t))for(let i=.3;t+i*.7071<u.tall;i+=.4){let a=e+w_*i,o=n+T_*i;if(Ng(a,o))return;Pg(a,o)>t+i*.7071&&r.add(Fg(a,o))}}function he(s){if(!u){n.render(e,t);return}k.lerp(new U(l.x,l.y,l.z),Math.min(1,s*8));let c=k.clone();c.y+=.8,t.position.copy(c).addScaledVector(E_,40),t.lookAt(c),t.updateMatrixWorld();let d=new Set;for(let e of l.liquid?[l.chain[0],l.chain[l.chain.length-1]]:[l,{...l,y:l.y+1.5}])for(let t of[-.45,0,.45])me(e.x+t*T_,e.y+.1,e.z-t*w_,d);u.solids.forEach((e,t)=>{let n=d.has(t)?.2:1;e.o+=(n-e.o)*Math.min(1,s*9),e.o>.985&&(e.o=1);for(let t of e.mats)t.transparent!==e.o<1&&(t.transparent=e.o<1,t.needsUpdate=!0),t.opacity=e.o,t.depthWrite=e.o===1});let m=u.lamps.filter(e=>!e.off).sort((e,t)=>Math.hypot(e.x-l.x,e.z-l.z)-Math.hypot(t.x-l.x,t.z-l.z));j.forEach((e,t)=>{let n=m[t];e.intensity=n?n.power:0,n&&e.position.set(n.lx,n.ly,n.lz)});for(let{d:e,s:t}of te)t.tick(F(e),p,s);for(let e of M)e.c.place(e.x,e.y,e.z,S_,p);let h=l.act,y=h?.k===`in`||h?.k===`out`,x=h?Math.min(.999,h.t/h.d):0;i.alpha=l.liquid||y?0:1,a.alpha=+!!y,_=pe(l.fx,l.fz,_),y?a.frame(3,h.k===`in`?Math.floor(x*9):8-Math.floor(x*9)):i.frame(_,v=h?.k===`melee`?10+[0,3,5,5,5,1][Math.floor(x*6)]:l.vy===0?l.moving?1+Math.floor(l.walk)%8:0:3);let S=e=>new U(e.x,e.y,e.z).addScaledVector(E_,.16);for(let e of[i,a])e.place(S(h?.k===`in`?T:l),S_,e===a&&!l.right),e.mesh.scale.y=1.15,(l.lit?ee.setRGB(1.5,1.25,1.05):ee.setRGB(.75,.72,.9)).multiplyScalar(e===i?2.3:1),e.setLight(ee);o.actor.mesh.visible=!!E,E&&(E.row=pe(E.fx,E.fz,E.row),o.actor.frame(E.row,E.col),o.actor.place(S(E),S_,!1),o.actor.mesh.scale.y=1.15,o.u.uTime.value=p,o.u.uFade.value=Math.min(1,E.gone/.4)),g+=(l.moving||l.liquid&&b?1-g:-g)*Math.min(1,s*6);let C=f;C.drink(l.water,s),C.grow(l.max/r.resMax,s),C.coil(!1),C.hole(!1,void 0,void 0,S_,p),C.update(l.liquid,l.chain,l.anchor,r.stretchMax*l.res/r.resMax,p,g,s,null,L()),n.render(e,t)}return{enter:re,exit:ie,update:fe,render:he,action:le,combo:O,bars:()=>{if(!E||E.gone||E.hp>=E.hpMax)return[];let e=new U(E.x,E.y+2.35,E.z).project(t);return[{x:(e.x+1)/2,y:(1-e.y)/2,k:E.hp/E.hpMax}]},over:``,meal:null,prey:()=>!1,go:ne,isLit:N,high:Pg,set gift(e){D=e},get busy(){return m},get place(){return u},get name(){return d},get P(){return l},get pin(){return y&&{open:!1}},get dash(){return b},get drops(){return f?.drops},get cards(){return M}}}var X={hpMax:5,foeHp:6,speed:3.2,body:.3,accel:13,brake:17,airCtl:5,liquidSpeed:3.2,jumpVel:6,gravity:14,resMax:100,resDrain:5,resRecharge:5,stretchMax:4,grabCost:5,crushCost:10,crushEvery:1.4,reach:1.5,liftSpeed:2.2,fallMin:1,fallFoe:1,crushFoe:2,fallBox:1.5,snapSpeed:24,throwMin:1.5,throwMax:4,dashMin:1.5,dashMax:5,dashSpeed:15,decoyCost:10,decoyRes:10,decoyHit:5,flow:7,meleeCd:.45,meleeRange:1.2,transDur:.4};yu();var j_=new wl({canvas:document.getElementById(`gl`),antialias:!1});j_.setPixelRatio(Math.min(2,devicePixelRatio||1)),j_.localClippingEnabled=!0;var M_=new Ln;M_.background=new Fn(328710),M_.add(new Ja(9078448,1.3));var N_=new Ga(-1,1,1,-1,.1,200),P_=()=>{if(!Mh.w)return;j_.setSize(Mh.w,Mh.h);let e=11/Oh,t=e*Mh.w/Mh.h;Object.assign(N_,{left:-t/2,right:t/2,top:e/2,bottom:-e/2}),N_.updateProjectionMatrix()},Z,F_=[],I_=[],Q=null,L_=null,R_=[!1,!1],z_=null,B_=pm(),V_=null,H_,U_=[],W_=null,G_=0,K_=[{x:0,z:0},{x:0,z:0}],$=null,q_=null,J_=!1,Y_=null,X_=``,Z_=!1,Q_=0,$_=0,e1=Math.PI/4,t1=!1;mf(()=>J===Zl.from);var n1=new U,r1=0;function i1(){return{x:Ll.x,z:Ll.z,y:0,vy:0,fx:1,fz:0,right:!0,hp:X.hpMax,res:X.resMax,max:X.resMax,liquid:!1,lit:!1,water:!1,inv:0,vx:0,vz:0,walk:0,moving:!1,safe:{x:Ll.x,z:Ll.z},chain:[],va:[0,0,0,0],vb:[0,0,0,0],anchor:0,act:null}}var a1=null,o1=0,s1=(e=!1)=>[...Rf.filter(t=>t.fl===J&&(e||t.hp>0)).flatMap(Kf),...J===Ql.from?[0,1].map(e=>({i:e,f:2,x:$l.x+(e?1:-1)*Ql.pole,y:-Ql.bar})).filter(t=>e||(t.i?tu-$l.x:$l.x-eu)>.35):[]],c1=e=>s1(!0).find(t=>t.i===e.i),l1=1,u1=0,d1=null,f1=(e,t)=>{let n=Math.max(0,Math.min(1,(Math.min(e,t)-.15)/.35));return Z.lit?0:n*n*(3-2*n)};function p1(){let e=Z.chain,t=[null,null,null];if(!Z.liquid||Y_||e.length<2&&!W_)return t;let n=(n,r)=>{let i=n?e:[...e].reverse();r>.01&&i.length>1&&(t[n]={e:i[i.length-1],d:ud(i),k:r})};if(W_&&!L_)return t[1]={e:e[e.length-1],d:W_.t,k:Math.max(.35,W_.power)*Math.min(1,.3+1.4*W_.left/W_.all)},t;if(L_)return n(W_?1:Z.anchor,.2+.8*L_.power),t;let r=fd(e),i=Wp(r,l1);if(Q||a1){let e=(Q??a1).end;if(!d1||u1*i<.01)return t;n(+!e,i*u1);let r=[Vu(d1.e),Vu(d1.e)],a=d1.r+.2+.45*i*u1,o=d1.d;for(let e=0;e<a&&o;e+=.1){let t=dd(r,o,Math.min(.1,a-e));if(!t)break;o=t}return t[2]={e:r[r.length-1],d:o,k:i*u1,stem:a},t}if(!R_[0]||!R_[1]||r<.7)return t;let a=t=>!!Ld(e,+!t,r,l1,[...F_,...I_]);return a(1)?n(1,i):a(0)?n(0,i):!$&&!j1()&&n(1,i),t}function m1(e,t,n,r,i){let a=a1,o=c1(a),s=fd(e),c=s-r;if(a.free>0&&t[a.end]||!t[0]&&!t[1])return S1();if(a.t+=i,a.free=t[a.end]?0:a.free+i,o.pipe!==void 0)return h1(Rf[o.pipe],o,e,t,n,c,i);let l=t[a.end]?n[a.end].x:0;if(c>0||!t[a.end]&&s>1){let t=a.end?[...e].reverse():e,n=t.find(e=>Math.hypot(e.x-o.x,e.y-o.y,e.z-Ql.z1)>.7)??t[t.length-1];l+=Math.sign(n.x-o.x)*Math.min(1,Math.abs(n.x-o.x)*2)}let u=$l.x;if($l.v+=(Math.max(-1,Math.min(1,l))*Ql.speed-$l.v)*Math.min(1,i*9),y1(i),ef(e,a,o,$l.x-u),a.free>2)return S1();$l.x!==u&&($l.x===eu||$l.x===tu)&&(Hh(`La piattaforma tocca la sponda`),S1())}function h1(e,t,n,r,i,a,o){let s=a1,{nx:c,nz:l}=Hd[t.f],[u,d]=tf(n,s.end,t),f=Yh(),p=e.squeeze?.35:.5,m=e=>{let a=n[e?n.length-1:0],o=i[e],[s,p]=a.ny?[Ud(o,t.f),-(o.x*c+o.z*l)]:id(a.nx,a.nz,o.x,o.z,e?f.ax:f.mx,e?f.ay:f.my,e1),m=Math.hypot(s,p);return r[e]&&o.mag>.5&&m>.1?(s*u+p*d)/m:0},h=t.f%2,g=m(+!s.end);u1=f1(-m(s.end),g);let _=Hd[t.f].plane+(c+l)*.01;d1={e:{x:h?_:t.x,y:t.y,z:h?t.x:_,nx:c,ny:0,nz:l},d:h?[0,-d,-u]:[-u,-d,0],r:.3};let v=a>-(e.squeeze?.3:.08)&&-m(s.end)>p&&m(+!s.end)>p;if(e.squeeze=v&&!Z.lit,v&&Z.lit&&Hh(`In luce non puoi stritolare`),e.tight+=(+!!e.squeeze-e.tight)*Math.min(1,o*6),s.free>2)return S1();if(!(!e.squeeze||(s.bite=(s.bite??0)+o)<=X.crushEvery)){if(s.bite=0,e.hp--,e.hit=.15,e.hp>0)return Hh(`Il tubo cede…`);S1(),I_.push(g1(e)),Hh(`Il tubo si spezza${e.wet?` e perde acqua`:``}${e===zf?`: ora dal vuoto si atterra qui`:``}`)}}function g1(e){let t=ip(M_,e);return{x:e.x,y:e.y-.4,z:e.z,vx:0,vy:0,vz:0,r:.4,box:!0,cool:0,pull:1.7,hp:20,hpMax:20,hit:0,hx:e.x,hz:e.z,mesh:t,tube:{piece:t,of:e,fresh:!0}}}var _1=(e,t=U_[J])=>{for(let n of[...t.enemies])n.y>-.1&&n.y<e.y+.8&&Math.hypot(n.x-e.x,n.z-e.z)<.8&&(X1(n,n.hp,t),Hh(`Schiacciato!`))},v1=()=>J===zf.fl+1&&zf.hp<=0;function y1(e){let t=Math.max(eu,Math.min(tu,$l.x+$l.v*e)),n=t-$l.x;if((t===eu||t===tu)&&($l.v=0),!n)return;let r=e=>e.y>-.05&&e.y<2.5&&Math.abs(e.vy)<.01&&Y(e.x,e.z)===`V`&&Eu(e.x,e.z)===0,i=[...U_[Ql.from].enemies,...U_[Ql.from].crates,...z_?.fl===Ql.from?[z_]:[],...Z.liquid||J!==Ql.from?[]:[Z]].filter(r),a=J===Ql.from&&Z.liquid?new Set([...Z.chain,...$?[$.e]:[],...q_?.c??[]].filter(e=>e.ny&&Math.abs(e.y)<.01&&Y(e.x,e.z)===`V`)):[];$l.x=t;for(let e of i)e.x+=n;for(let e of a)e.x+=n,iu(e)}var b1=Tu,x1=()=>zd(Z.x,Z.z,Z.y,I_),S1=(e=1.2)=>{if(a1){Z.liquid&&$d(Z.chain,a1,c1(a1)),a1=null;for(let e of Rf)e.squeeze=!1;o1=.8}Q&&=(Q.b.cool=.8,Q.b.spent=!0,Z.liquid&&Nd(Z.chain,Q.b),Q.b.box||(Q.b.stun=e),null)},C1=()=>U_.forEach((e,t)=>{for(let n of e.enemies)n.actor.mesh.visible=t===J;for(let n of e.crates)n.mesh.visible=t===J});function w1(e){for(let e of[...F_,...I_])(e.sunk||e.y<-.1&&v1())&&H1(e);Vl(J+e),{enemies:F_,crates:I_}=U_[J],C1(),Z.y-=e*zl,n1.y-=e*zl,M0.place(),N0.move()}function T1(e,t,n,r){let i=(X.throwMin+(X.throwMax-X.throwMin)*r)*4;for(let r of e)r.mire||(r.vx=t*i,r.vz=n*i),r.cool=.8,r.hit=.12,r.box||(r.stun=1.2,Of(r,Z.x,Z.z)&&Hh(`Torcia spenta`))}function E1(e){for(let t of Fl){let n=t.x-nv[t.face][0]*.5,r=t.z-nv[t.face][1]*.5;!t.off&&!t.gone&&Math.hypot(e.x-n,(e.y-1.5)*.8,e.z-r)<.7&&(t.off=!0,Hh(`Torcia spenta`))}}function D1(e,t){S1(),L_=W_=null,$=q_=null,w1(e),t&&(Z.chain=[t,Vu(t)],Z.x=t.x,Z.y=t.y,Z.z=t.z);let[n,r]=cu(ql.f,Z.x,Z.z),[i,a]=Y(Z.x,Z.z)===`S`&&r<1.2&&n>0?su(ql.f,e>0?ql.lo-ql.len-.5:ql.lo+.5,.5):[Z.x+(t?.nx??0)*.5,Z.z+(t?.nz??0)*.5];Z.safe={x:i,z:a},Hh([`Piano di sotto`,`Piano di partenza`,`Piano di sopra`][J])}var O1=(e,t)=>{let[n,r]=cu(Yl.f,e,t);return J===Yl.from&&Math.abs(n-Yl.u)<Yl.w/2+.1&&r>0&&r<Yl.d+.1};function k1(e){let t=su(Yl.f,0,1),n=su(Yl.f,0,0),[r,i]=su(Yl.f,Yl.u,.012);return{x:r,y:e,z:i,nx:Math.round(t[0]-n[0]),ny:0,nz:Math.round(t[1]-n[1])}}function A1(e){let[t,n]=cu(Yl.f,e.x,e.z),r=su(Yl.f,0,1),i=su(Yl.f,0,0),a=Math.round(r[0]-i[0]),o=Math.round(r[1]-i[1]),s=J===Yl.from&&e.ny&&Math.abs(e.y)<.01&&Math.abs(t-Yl.u)<Yl.w/2&&n>0&&n<Yl.d;if(!s&&G_===1&&(G_=0),!G_&&s){G_=2;let[e,t]=su(Yl.f,Yl.u,.012);return D1(-1,{x:e,y:zl-2.1,z:t,nx:a,ny:0,nz:o}),!0}if(!G_&&J===Yl.from-1&&!e.ny&&n<.1&&n>0&&Math.abs(t-Yl.u)<.9&&e.y>5.35){G_=2;let[e,t]=su(Yl.f,Yl.u,Yl.d+.3);return D1(1,{x:e,y:0,z:t,nx:0,ny:1,nz:0}),!0}let c=J===ql.from&&e.y>6.7-.6,l=J===ql.from+1&&e.y<-1.2;if(!(c||l)||Y(e.x,e.z)!==`S`)return!1;Vl(J+(c?1:-1));let u=wu(e.x,e.z);return Vl(J+(c?-1:1)),D1(c?1:-1,{x:e.x,y:u,z:e.z,nx:0,ny:1,nz:0}),!0}var j1=()=>Z.chain.some(e=>e.hole),M1=()=>j1()?$.far:$.e,N1=()=>!!$&&!!$.e.ny&&J<$.fl;function P1(e,t){let n=Vu($.e);t&&n.ny&&(n.y=zl),Z.chain=t?[...e,{...$.far,hole:!0},n]:[...e,n]}function F1(){if(!Z.liquid||$||Q?.end===1||a1?.end===1)return;let e=Z.chain,t=e[e.length-1];if(q_&&Q_-q_.t<1.1&&q_.fl===J){let n=0;q_.c.forEach((e,r)=>{Hu(e,t)<Hu(q_.c[n],t)&&(n=r)}),Hu(q_.c[n],t)<.5&&e.push(...q_.c.slice(n+1).map(Vu))}let n=Vu(e[e.length-1]),r=null;if(Z.lit)Hh(`In luce: il punto si blocca, ma niente buco`);else if(!n.ny)r=cd(n);else if(J>0&&Y(n.x,n.z)===`.`){Vl(J-1);let e=wu(n.x,n.z);Vl(J+1),e>=0&&e<4&&(r={x:n.x,y:e,z:n.z,nx:0,ny:1,nz:0})}if($={e:n,fl:J,far:r,armed:!1,spare:new Set},r&&n.ny)for(let e of[...F_,...I_])e!==Q?.b&&Math.abs(e.y)<.1&&Math.hypot(e.x-n.x,e.z-n.z)<.8&&G1(e);q_=L_=W_=null,Z.anchor=1}function I1(){Q?.lift&&S1();let e=Z.chain.findIndex(e=>e.hole);e>=0&&(Z.chain.length=e+1,delete Z.chain[e].hole,Z.chain.length===1&&Z.chain.push(Vu(Z.chain[0]))),$=null}function L1(){if(!Z.liquid||!$?.far||!$.e.ny)return;S1(),L_=W_=null;let e=!j1();w1(e?-1:1),$.armed=!1,P1([Vu(e?$.far:$.e)],e),N0.move()}function R1(){if(!Z.liquid||Y_||$?.far)return null;let e=null,t=1.05,n=[...Z.chain,...X0(2)];for(let r of I_){if(!(r.tube?.of.wet||r.dead&&r.dead.t>=.7)||r.sunk||r.y<-.01||Math.abs(wu(r.x,r.z)-r.y)>.05)continue;let i=Q?.b===r?0:Math.min(...n.map(e=>Math.abs(e.y-r.y)<.4?Math.hypot(e.x-r.x,e.z-r.z):9));i<t&&(t=i,e=r)}return e}function z1(){let e=R1();if(!e){Z.liquid&&!Y_&&!$?.far&&Hh(`Niente da mangiare sotto l'ombra`);return}let t=Z.chain,n=Q?.b===e?Q.end:Hu(t[0],e)<=Hu(t[t.length-1],e)?0:1;S1(),$&&I1();let r={x:e.x,y:e.y,z:e.z,nx:0,ny:1,nz:0};n?Z.chain.push(r):Z.chain.unshift(r),L_=W_=q_=null,R_=[!1,!1],Z.anchor=n,e.vx=e.vz=0,Y_={t:0,end:n,bit:!1,b:e}}function B1(e){let t=Y_;t.t+=e,!t.bit&&t.t>=ym.shut&&(t.bit=!0,t.b.mesh.removeFromParent(),I_.splice(I_.indexOf(t.b),1),t.b.tube?(Z.water=!0,Hh(`Acqua: la prossima fiamma che tocchi si spegne`)):(Z.max+=ym.foe,Z.res+=ym.foe,Hh(`Divorato: resistenza totale ${Z.max}`))),t.t>=ym.end&&(Y_=null)}function V1(){let e=Hu(Z.chain[0],M1()),t=!j1();$.far&&!$.e.ny&&(e>.5&&($.armed=!0),!$.armed||e>.28||($.armed=!1,P1([Vu(t?$.far:$.e)],t),N0.move()))}function H1(e){let t=U_[J],n=U_[J-1];e.sunk=!1,e.vx=e.vy=e.vz=0,Vl(J-1),e.y=Math.max(0,wu(e.x,e.z)),Vl(J+1),U1(e,t,n),e.tube&&_1(e,n),e.fell=zl-e.y,W1(e,n)}function U1(e,t,n){if(e.box){let r=e;t.crates.splice(t.crates.indexOf(r),1),n.crates.push(r),r.hx=e.x,r.hz=e.z,r.mesh.visible=n===U_[J]}else{let r=e;t.enemies.splice(t.enemies.indexOf(r),1),n.enemies.push(r),Ef(r),r.hx=e.x,r.hz=e.z,r.actor.mesh.visible=n===U_[J]}}function W1(e,t=U_[J]){let n=e.fell??0;e.fell=void 0,n<X.fallMin||(e.box?e0(e,Math.max(1,Math.round(n*X.fallBox)),t):(e.stun=Math.max(e.stun,1.5),X1(e,Math.max(2,2*Math.round(n*X.fallFoe/2)),t)))}var G1=e=>{e.sunk=!0,e.y=-.02,e.vx=e.vz=0,e.vy=-1};function K1(e,t,n){if(e.sunk)$?.e.ny&&J===$.fl&&(e.x+=($.e.x-e.x)*.25,e.z+=($.e.z-e.z)*.25),e.y<-1.6&&H1(e);else{if(e.y<-1.6&&v1())return H1(e);if(!(!$?.far||e.y>.1||e.y<0)){if($.e.ny){if(J!==$.fl)return;let t=Math.hypot(e.x-$.e.x,e.z-$.e.z);t>.8&&$.spare.delete(e),t<.38&&!$.spare.has(e)&&G1(e)}else for(let[r,i]of[[$.e,$.far],[$.far,$.e]])if(r.y<1.1&&q1(e,r,.1)&&-(t*r.nx+n*r.nz)>.4){e.x=i.x+i.nx*(e.r+.03),e.z=i.z+i.nz*(e.r+.03);return}}}}var q1=(e,t,n,r=.4)=>{let i=(e.x-t.x)*t.nx+(e.z-t.z)*t.nz,a=t.nx?e.z-t.z:e.x-t.x;return i>0&&i<e.r+n&&Math.abs(a)<r},J1=(e,t)=>{let n={x:e.x,y:0,z:e.z,nx:0,ny:1,nz:0};return t.ny?[n]:[n,{...Vu(t),x:t.nx?t.x:e.x,z:t.nx?e.z:t.z,y:.02}]};function Y1(e,t,n,r,i,a,o){let s=e.b,c=M1(),l=j1();if(!t)return e.lift?(S1(),!0):!1;if(N1()){if(!e.lift){if(Math.hypot(s.x-c.x,s.z-c.z)>.4||i>-.5)return!1;e.lift={nx:0,nz:0}}let t=Math.min(1,o*8);if(s.vx=s.vz=s.vy=0,s.x+=(c.x-s.x)*t,s.z+=(c.z-s.z)*t,s.y=Math.max(c.y,s.y+(Math.abs(i)>.15?-i:0)*X.liftSpeed*o),s.y===c.y&&i>.3)e.lift=null,P1(J1(s,c),!0);else if(s.y>6){U1(s,U_[J],U_[J+1]),w1(1),e.lift=null,s.y=0,$.spare.add(s);for(let e=0;e<12;e++){let t=e*Math.PI/6+e1,n=$.e.x+Math.sin(t)*.72,r=$.e.z+Math.cos(t)*.72,[i,a]=_d(n,r,0,s.r,!0);if(wu(n,r)===0&&Math.hypot(i-n,a-r)<.05||e===11){s.x=i,s.z=a;break}}P1(J1(s,$.e),!1),N0.move()}return!0}if(c.ny){let t=Math.hypot(s.x-c.x,s.z-c.z);return t>.8&&$.spare.delete(s),!$.far||t>.35||$.spare.has(s)?!1:(U1(s,U_[J],U_[J-1]),w1(-1),s.y=zl-.9,s.vx=s.vz=s.vy=0,e.lift={nx:0,nz:0},$.armed=!1,P1([Vu($.far)],!0),N0.move(),!0)}let[,u]=id(c.nx,c.nz,n.x,n.z,r,i,e1),d=c.y-.5,f=a>.05&&u>-.2?Math.max(u,.6):u,p=()=>{let t=l?$.e:$.far;s.x=t.x+t.nx*(s.r+.03),s.z=t.z+t.nz*(s.r+.03),s.vx=s.vz=0,e.into=0,$.armed=!1,e.lift&&={nx:t.nx,nz:t.nz},P1(e.lift?[{...Vu(t),y:Math.min(t.y,s.y+.4)}]:J1(s,t),!l),N0.move()};if(!e.lift){if(!q1(s,c,.2,1.6)||f<.4)return!1;if(d<.2)return!$.far||!q1(s,c,.2)?!1:(p(),!0);e.lift={nx:c.nx,nz:c.nz},e.into=0}let m=c.nx?`z`:`x`,h=(Math.abs(f)>.15?f:0)*X.liftSpeed*o,g=d-s.y;if(s.vx=s.vz=s.vy=0,e.strain=0,h>0&&(s[m]+=(c[m]-s[m])*Math.min(1,h/Math.max(.01,g))),c.nx?s.x=c.x+c.nx*(s.r+.03):s.z=c.z+c.nz*(s.r+.03),s.y=Math.max(0,Math.min(d,s.y+h)),s.y===0&&h<0)return e.lift=null,P1(J1(s,c),l),!0;let _={...Vu(c),y:Math.min(c.y,s.y+.4)};return _[m]=s[m],P1([_],l),e.into=s.y>=d-.02&&u>.4?(e.into??0)+o:0,e.into>.4&&$.far&&p(),!0}function X1(e,t,n=U_[J],r=Z){e.hp-=t,e.hit=.15,n===U_[J]&&Df(e,r.x,r.z),e.hp<=0&&$1(e,n)}var Z1=7,Q1={z_uomo:{cw:144,ch:144,ax:72,ay:113,px:1.5},z_donna:{cw:144,ch:144,ax:72,ay:119,px:1.27}};function $1(e,t,n=!1){if(Q?.b===e&&S1(),e.actor.mesh.removeFromParent(),ev(e),t.enemies.splice(t.enemies.indexOf(e),1),n)return;let r=new jl({img:q[e.sheet+`_morte`],...Q1[e.sheet]},M_);r.mesh.visible=t===U_[J];let i={x:e.x,y:e.y,z:e.z,vx:e.vx,vy:e.vy,vz:e.vz,r:.4,box:!0,flat:!0,cool:Math.max(0,e.cool),spent:e.spent,sunk:e.sunk,top:e.top,pull:1.7,hp:20,hpMax:20,hit:0,hx:e.x,hz:e.z,mesh:r.mesh,dead:{actor:r,fx:e.fx,fz:e.fz,dir:e.dir,t:0}};$?.spare.has(e)&&$.spare.add(i),t.crates.push(i)}function e0(e,t,{crates:n}=U_[J]){e.hp-=t,e.hit=.15,e.hp>0||(Q?.b===e&&S1(),e.mesh.removeFromParent(),n.splice(n.indexOf(e),1),Hh(e.flat?`Cadavere distrutto`:`Pezzo di tubo distrutto`))}function t0(){if(!Z.liquid)return;if(Y_){Z.res=Math.max(1,Z.res);return}let e=Z.chain[Z.anchor&&!j1()?Z.chain.length-1:0];if(a1&&S1(),$=q_=null,Z.liquid=!1,Z.y=e.y,Z.vy=Z.vx=Z.vz=0,[Z.x,Z.z]=_d(e.x+e.nx*X.body,e.z+e.nz*X.body,e.y,X.body),Q){let e=Q.b,t=Math.atan2(Z.z-e.z,Z.x-e.x),n=e.r+X.body+.25;if(Math.hypot(Z.x-e.x,Z.z-e.z)<n)for(let r of[0,.8,-.8,1.6,-1.6,2.4,-2.4,3.14]){let i=e.x+Math.cos(t+r)*n,a=e.z+Math.sin(t+r)*n,[o,s]=_d(i,a,0,X.body);if(b1(i,a)===0&&Math.hypot(o-i,s-a)<.05){Z.x=i,Z.z=a;break}}S1(),Z.inv=Math.max(Z.inv,.8)}[Z.x,Z.z]=Rd(Z.x,Z.z,Z.y,X.body,I_),Z.act={k:`out`,t:0,d:X.transDur}}function n0(e=!1){if(Z.res<X.decoyCost)return Hh(`Resistenza troppo bassa`);Z.res-=X.decoyCost,z_={x:Z.x,y:Z.y,z:Z.z,vy:0,fl:J,hp:X.decoyRes,hpMax:X.decoyRes,cool:0,fx:Z.fx,fz:Z.fz,row:R0,col:z0,gone:0,fight:e?{left:sm.fight,cd:0,limit:sm.fight*2,walk:0}:void 0},e&&Hh(`L'esca attacca!`)}var r0=(e,t)=>t.filter(t=>t.y>-.05&&Math.abs(t.y-e.y)<.6&&Math.hypot(t.x-e.x,t.z-e.z)<sm.seek&&Pu(e.x,e.z,t.x,t.z)).sort((t,n)=>Math.hypot(t.x-e.x,t.z-e.z)-Math.hypot(n.x-e.x,n.z-e.z))[0];function i0(e,t,n){let r=z_,i=r.fight,a=r0(r,e);i.limit-=n,i.cd-=n;let o=!1;if(a){let e=a.x-r.x,s=a.z-r.z,c=Math.hypot(e,s)||1;if(r.fx=e/c,r.fz=s/c,c>.9){let e=Math.min(c-.85,sm.speed*n);[r.x,r.z]=_d(r.x+r.fx*e,r.z+r.fz*e,r.y,X.body),[r.x,r.z]=Rd(r.x,r.z,r.y,X.body,t),i.walk+=n*18,o=!0}else i.cd<=0&&(i.cd=X.meleeCd,a0(a,r.fx,r.fz,r,U_[r.fl]))}o||(i.left-=n),r.col=i.cd>0?10+[0,3,5,5,5,1][Math.min(5,Math.floor((1-i.cd/X.meleeCd)*6))]:o?1+Math.floor(i.walk)%8:0,(i.left<=0||i.limit<=0)&&(r.gone=.001)}function a0(e,t,n,r,i=U_[J]){let[a,o]=_d(e.x+t*.6,e.z+n*.6,0,X.body,!0);!e.mire&&b1(a,o)===0&&(e.x=a,e.z=o),X1(e,2,i,r)}function o0(){return Math.abs(Z.y)>.05||Z.vy!==0?null:F_.filter(e=>{let t=e.x-Z.x,n=e.z-Z.z,r=Math.hypot(t,n);return e.y>=0&&e.y<.05&&r<=sm.dive&&(r<.4||(t*Z.fx+n*Z.fz)/r>.3)&&Eu(e.x,e.z)===0&&Pu(Z.x,Z.z,e.x,e.z)}).sort((e,t)=>Math.hypot(e.x-Z.x,e.z-Z.z)-Math.hypot(t.x-Z.x,t.z-Z.z))[0]??null}function s0(e){let t={x:e.x,z:e.z},n=Math.hypot(e.fx,e.fz)||1;V_={t:0,from:{x:Z.x,z:Z.z},at:t,out:_m(t,e.fx/n,e.fz/n,.85,(n,r)=>{let[i,a]=_d(n,r,0,X.body),[o,s]=Rd(n,r,0,X.body,I_);return Eu(n,r)===0&&Math.hypot(i-n,a-r)<.05&&Math.hypot(o-n,s-r)<.05&&Pu(t.x,t.z,n,r)&&!F_.some(t=>t!==e&&Math.hypot(t.x-n,t.z-r)<.5)})??{x:Z.x,z:Z.z},r:.62,done:!1,e},e.stun=Math.max(e.stun,fm+.15),e.vx=e.vz=0,Z.act=null,Z.vx=Z.vz=Z.vy=0,Z.moving=!1}function c0(e){let t=V_,n=t.e;t.t+=e;let r=mm(t);if(Z.x=r.x,Z.y=r.y,Z.z=r.z,!t.done&&hm(t)&&(t.done=!0,F_.includes(n)&&(n.mire||Hh(`Sprofondato!`),n.mire=!0,n.vx=n.vz=0)),t.t<.94)return;Z.y=0,Z.inv=Math.max(Z.inv,.3);let i=t.at.x-Z.x,a=t.at.z-Z.z,o=Math.hypot(i,a);o>.1&&(Z.fx=i/o,Z.fz=a/o,g0(Z.fx,Z.fz)),V_=null}function l0(e,t,n){let r=z_;if(r.gone||r.fight&&(i0(e,t,n),r.gone))return;let i=zd(r.x,r.z,r.y,t);r.cool-=n,r.vy-=X.gravity*n,r.y+=r.vy*n,r.y<=i&&r.y>i-.5&&(r.y=i,r.vy=0),Bu(r.x,r.z,r.y)&&(r.hp-=X.resDrain*n);for(let t of e)r.cool>0||t.stun>0||t.y<0||t.y>.05||Q?.b===t||Math.hypot(r.x-t.x,r.z-t.z)>=.6||r.y>=.8||!Pu(t.x,t.z,r.x,r.z)||!u0(t,r)||(r.hp-=X.decoyHit,r.cool=1.2,t.atk=.5,t.fx=r.x-t.x,t.fz=r.z-t.z,t.mind.ang=Math.atan2(t.fz,t.fx));r.y<-1.6&&v1()&&(r.fl=zf.fl,r.y+=zl),(r.hp<=0||r.y<-5)&&(r.gone=.001)}var u0=(e,t)=>!e.mire||(t.x-e.x)*e.fx+(t.z-e.z)*e.fz>.35*Math.hypot(t.x-e.x,t.z-e.z)*Math.hypot(e.fx,e.fz),d0=e=>z_&&!z_.gone&&z_.fl===e?[{bait:!0,x:z_.x,z:z_.z,human:!0,seen:!0,noisy:!0,pts:[{x:z_.x,y:z_.y+1,z:z_.z}]}]:[],f0=()=>Ml.flatMap((e,t)=>e.flatMap((e,n)=>e===`D`?[[n+.5,t+.5]]:[]));function p0(e){if(X_||Z_)return;if(D0)return D0.action(e);if(Y_||V_)return;if(e===`human`)return t0();if(e===`pin`)return F1();if(e===`floor`)return $?.far&&$.e.ny?L1():z1();if(Z.liquid)return;let t=B_.press(e);t&&e===`shadow`&&o0()||t&&e===`decoy`&&r0(Z,F_)?B_.queue.push(e===`shadow`?`dive`:`fight`):e===`melee`&&Z.act?.k===`melee`?B_.queue.length||B_.queue.push(e):(B_.queue.length=0,h0(e))}function m0(){let e=B_.next(Z.act?.k===`melee`?Z.act.t:null);if(e){if(e===`dive`){let e=o0();e?s0(e):h0(`shadow`)}else e===`fight`?n0(!!r0(Z,F_)):h0(e)}}function h0(e){if(e===`shadow`){if(Z.res<5)return Hh(`Resistenza troppo bassa`);if(Z.y!==x1())return Hh(`Trasformati stando a terra`);let e=O1(Z.x,Z.z)&&Z.y<.01?k1(.35):Y(Z.x,Z.z)===`V`&&Math.abs(Z.x-$l.x)>Ql.deck?{x:Z.x,y:.35,z:Ql.z1-.012,nx:0,ny:0,nz:-1}:{x:Z.x,y:wu(Z.x,Z.z),z:Z.z,nx:0,ny:1,nz:0};Z.liquid=!0,Z.chain=[e,Vu(e)],Z.va=[0,0,0,0],Z.vb=[0,0,0,0],Z.anchor=0,a1=L_=W_=null,R_=[!1,!1],Z.act={k:`in`,t:0,d:X.transDur}}if(e===`jump`&&Z.vy===0&&Z.y===x1()&&(Z.vy=X.jumpVel),e===`decoy`&&n0(),e===`melee`){Z.act={k:`melee`,t:0,d:X.meleeCd};let e=[...I_];for(let e of[...F_]){let t=e.x-Z.x,n=e.z-Z.z,r=Math.hypot(t,n);r<X.meleeRange&&(r<.4||(t*Z.fx+n*Z.fz)/r>.2)&&a0(e,Z.fx,Z.fz,Z)}for(let t of e){let e=t.x-Z.x,n=t.z-Z.z,r=Math.hypot(e,n);r<X.meleeRange&&Z.y<.68&&(e*Z.fx+n*Z.fz)/r>.5&&e0(t,2)}for(let[e,t]of f0()){let n=e-Z.x,r=t-Z.z,i=Math.hypot(n,r);i<X.meleeRange&&Z.y<1&&(n*Z.fx+r*Z.fz)/i>.5&&!Gl(e,t)&&!Wl(e,t,2)&&Hh(`Porta distrutta`)}}}var g0=(e,t)=>{let n=e*Math.cos(e1)-t*Math.sin(e1);Math.abs(n)>.15&&(Z.right=n>0)},_0=(e,t,n)=>{let r=Math.atan2(e*Math.cos(e1)-t*Math.sin(e1),e*Math.sin(e1)+t*Math.cos(e1))/(Math.PI/4);return Math.abs(((r-n+4)%8+8)%8-4)<.62?n:(Math.round(r)+8)%8},v0=location.hash===`#silo`,y0=!v0&&location.hash!==`#torre`,b0=y0,x0=null;function S0(){let e=Yh();if(!x0)return e;x0===`new`&&(x0={x:e.mx,y:e.my});let t=Math.hypot(e.mx,e.my),n=Math.hypot(x0.x,x0.y);return t>.15&&n>.15&&(e.mx*x0.x+e.my*x0.y)/(t*n)>.6?{...e,mx:0,my:0}:(x0=null,e)}var C0=!1,w0=X.resMax,T0,E0,D0=null;function O0(){S1(),Y_=null,L_=W_=$=q_=null,z_=V_=null,B_.clear(),H_.clear(),X_=``,M0.show(!1),N0.update(!1,[],0,1,Q_,0,0,null),P0([],!1);for(let e of U_){for(let t of e.enemies)t.actor.mesh.visible=!1,t.held&&(t.held.mesh.visible=t.held.actor.mesh.visible=!1);for(let t of e.crates)t.mesh.visible=!1}}function k0(){T0.exit(),D0=null,x0=`new`,M0.show(!0),Vl(Xl.from),{enemies:F_,crates:I_}=U_[J],C1(),M0.place(),Nl.exitOpen=!0,M0.exit.forEach(e=>e.obj.visible=!1);let[e,t]=su(Xl.f,Xl.u+Xl.len-1.1,(Xl.d0+Xl.d1+1)/2),[n,r]=su(Xl.f,Xl.u+Xl.len-2.1,(Xl.d0+Xl.d1+1)/2);Object.assign(Z,{x:e,z:t,y:Tu(e,t),fx:n-e,fz:r-t,vx:0,vy:0,vz:0,liquid:!1,act:null,safe:{x:e,z:t}}),R_=[!1,!1],G_=0,$_=Xl.f,e1=Xl.f*Math.PI/2+Math.PI/4,n1.set(e,Z.y,t),N0.move(),N0.ferry(),M0.update(Q_,-1,Z),Hh(`La torre`)}function A0(){D0===T0?T0.exit():O0(),D0=E0,E0.enter(Z)}function j0(e=Z.max,t=Z.water){if(x0=`new`,b0)return O0(),D0=T0,T0.enter(Z,`torre`);O0(),w0=e,C0=t,D0=T0,Z=i1(),Z.max=Z.res=e,Z.water=t,T0.enter(Z)}var M0,N0,P0,F0,I0,L0,R0=0,z0=0,B0;function V0(){return{enemies:Il.map(e=>({x:e.x,z:e.z,y:0,vx:0,vy:0,vz:0,r:X.body,box:!1,cool:0,stun:0,pull:1.9,hpMax:X.foeHp,hx:e.x,hz:e.z,hp:X.foeHp,hit:0,walk:0,fx:0,fz:1,wx:0,wz:0,dir:0,atk:0,sheet:e.sheet,mind:cf(),actor:new jl({img:q[e.sheet+`8`],...e.sheet===`z_uomo`?{cw:112,ch:112,ax:56,ay:97,px:1.5}:{cw:124,ch:124,ax:62,ay:109,px:1.27}},M_)})),crates:[]}}function H0(){if(D0===T0&&(Z.hp<=0||v0))return j0(w0,C0);D0&&(D0.exit(),D0=null,M0.show(!0)),Bm(),b0=y0;for(let e of U_){for(let t of e.enemies)t.actor.mesh.removeFromParent(),ev(t);for(let t of e.crates)t.mesh.removeFromParent()}Q=a1=L_=W_=$=q_=Y_=null,$l.x=tu,$l.v=0;for(let e of Bl){e.doors.clear(),e.wood.clear();for(let t of e.torches)t.off=t.gone=!1}R_=[!1,!1],U_=Bl.map((e,t)=>(Vl(t),V0())),Vl(1),{enemies:F_,crates:I_}=U_[J],G_=0,U_.forEach((e,t)=>{for(let n of e.enemies)n.actor.mesh.visible=t===J;for(let n of e.crates)n.mesh.visible=t===J}),Bf(),Z=i1(),z_=V_=null,B_.clear(),H_.clear(),Nl.exitOpen=!1,X_=``,$_=Ll.face,e1=Math.PI/4,n1.set(Z.x,0,Z.z),M0.exit.forEach(e=>e.obj.visible=!0),M0.plate(!1,-1),M0.place(),N0.move(),N0.ferry(),M0.update(Q_,-1,Z),y0&&E0&&U0()}function U0(){E0.gift=`ospedale-est`,A0()}function W0(e){Y_&&B1(e);let t=Y_?{mx:0,my:0,ax:0,ay:0,lh:!Y_.end,rh:!!Y_.end}:S0(),n=(e,t)=>{let n=Math.min(1,Math.hypot(e,t)),r=Math.cos(e1),i=Math.sin(e1),a=t*Math.sqrt(3),o=e*r+a*i,s=-e*i+a*r,c=Math.hypot(o,s)||1;return{x:o/c*n,z:s/c*n,mag:n}},r=n(t.mx,t.my),i=n(t.ax,t.ay);if(V_)for(let e of[r,i])e.x=e.z=e.mag=0;if(r.mag>.15&&(Z.fx=r.x/r.mag,Z.fz=r.z/r.mag,g0(Z.fx,Z.fz)),Z.inv-=e,Z.act&&(Z.act.t+=e)>=Z.act.d&&(Z.act=null),!Z.liquid&&!V_&&m0(),G_===2){let e=[r,i].map((e,t)=>e.mag>.15&&e.x*K_[t].x+e.z*K_[t].z>.6*e.mag*Math.hypot(K_[t].x,K_[t].z)&&Math.hypot(K_[t].x,K_[t].z)>.15);!e[0]&&!e[1]?G_=1:[r,i].forEach((n,r)=>{e[r]&&(n.x=n.z=n.mag=0,r?t.ax=t.ay=0:t.mx=t.my=0)})}else K_=[{x:r.x,z:r.z},{x:i.x,z:i.z}];if(Z.liquid){$&&t.rh&&i.mag>.15&&I1(),t.rh&&i.mag>.15&&(J_=!0),R_[1]&&!t.rh&&!$&&!Q&&!a1&&(J_||!q_||Q_-q_.t>1)&&(q_={c:Z.chain.map(Vu),t:Q_,fl:J},J_=!1),($?[0]:[0,Z.chain.length-1]).some(e=>A1(Z.chain[e]))&&(R_=[t.lh,t.rh]),$&&(Z.anchor=1,i.x=i.z=i.mag=0,t.ax=t.ay=0);let n=Z.chain,a=[t.lh,t.rh||!!$],o=Q?[]:[...F_,...I_],s=s1(),c=e=>{Od(e,o),Jd(e,s)},l=0,u=null;for(let e of o)if(e.cool<=0){let t=Math.abs(jd(n,e));if(e.spent&&t<2.6&&(e.spent=!1),e.spent)continue;t>l&&(l=t,u=e)}for(let e of s)l=Math.max(l,Math.abs(Xd(n,e)));let d=X.reach+($?1.2:0),f=X.stretchMax*Z.res/X.resMax+d*(Q||a1?1:Math.min(1,l/bd)),p=Q?Math.max(Dd(Q.b),f-Ed(Q.b)):f;l1=p,u1=0;let m=X.stretchMax*Z.res/X.resMax,h=u?Math.max(Dd(u),m+d-Ed(u)):m,g=Q||a1||!u||j1()?1/0:m+(Math.min(m,h)-m)*Math.max(0,Math.min(1,(l-3.25)/.8));N0.coil(l>1.8),a[0]!==a[1]&&(Z.anchor=+!a[0]);for(let l of[0,1]){let d=l?Z.vb:Z.va,f=l?i:r,m=l?t.ax:t.mx,h=l?t.ay:t.my;if([f.x,f.z,m,h].forEach((t,n)=>d[n]+=((a[l]?t:0)-d[n])*Math.min(1,e*10)),!($&&l)&&Q?.end!==l&&a1?.end!==l&&(a[l]||l===Z.anchor)){let t=n[l?n.length-1:0],r=Vu(t);Math.hypot(d[0],d[1])>.02&&(ad(t,d[0],d[1],d[2],d[3],e1,X.liquidSpeed*e),l!==Z.anchor&&fd(n)>.7&&(kd(t,r,o),a1||Yd(t,r,s)),pd(n,l,r)),Ad(n,o),Zd(n,s),fd(n)>p*.9&&hd(n,8,.6,c);let i=fd(n)-p-(Q||a1?.25:0);i>0&&md(n,l,i);let a=n[0],f=n[n.length-1],m=l?f:a,h=Math.hypot(a.x-f.x,a.y-f.y,a.z-f.z)-g;h>0&&(l===Z.anchor||Math.hypot(m.x-u.x,m.z-u.z)>u.r+1)&&md(n,l,Math.min(h,(X.liquidSpeed+4)*e))}}let _=+!Z.anchor;if(R_[_]&&!a[_]&&a[1-_]&&!Q&&!a1){let e=fd(n);if(L_=Ld(n,_,e,p,[...F_,...I_]),!L_&&_===0&&t.rh&&!j1()&&e>=1){let t=ud(n);L_={hits:[],dx:0,dz:0,power:Math.min(1,(e-1)/Math.max(.5,p-1))},W_={t,left:0,all:0,power:L_.power}}}if(a[_]&&(L_=null,W_&&=null),R_=a,L_)md(n,_,X.snapSpeed*e),fd(n)<.45&&(T1(L_.hits,L_.dx,L_.dz,L_.power),W_?($&&I1(),W_.left=W_.all=X.dashMin+(X.dashMax-X.dashMin)*W_.power):E1(n[n.length-1]),L_=null);else if(W_){let t=X.dashSpeed*(.35+.65*W_.left/W_.all)*e;for(W_.left-=t;t>1e-6&&W_;t-=.05){let e=dd(n,W_.t,Math.min(t,.05)),r=n[n.length-1];if(E1(r),!e){W_=null;break}W_.t=e;let i=Math.hypot(e[0],e[2]),a=r.ny?[...F_,...I_].filter(e=>e.cool<=0&&Math.abs(e.y-r.y)<.5&&Math.hypot(e.x-r.x,e.z-r.z)<e.r+.2):[];a.length&&i>.1&&(T1(a,e[0]/i,e[2]/i,W_.power),W_=null)}W_&&W_.left<=0&&(W_=null);let r=fd(n)-1.1;r>0&&md(n,0,r)}else if(!(a[0]&&a[1])&&Q?.end!==_&&a1?.end!==_){let t=Math.max(3,fd(n)*3.2)*e,r=N1()&&j1();md(n,_,r?Math.min(t,fd(n)-.001):t),r&&n[0].hole&&n.unshift(Vu(n[0]))}if(hd(n,2,.12,c),$&&!Q&&!a1&&!L_&&a[0]&&r.mag>.15&&(V1(),n=Z.chain),(o1-=e)<=0&&!Q&&!a1&&!L_&&!W_&&(a1=Qd(n,s,a,_,!!$))&&Hh(a1.i>1?`Presa! Tira i due punti in direzioni opposte`:`Presa! Trascina la piattaforma`),a1)m1(n,a,[r,i],p,e);else if(Q)Z0(n,a,[r,i],[t.mx,t.my],p,e),n=Z.chain;else if(!L_)for(let e of o){let t=jd(n,e);if(e.cool>0||e.spent||e.y<0||Math.abs(t)<bd)continue;let r=xd(n,a,_,!!$,t=>Math.abs(t.y)<.6&&Math.hypot(t.x-e.x,t.z-e.z)<e.r+.35);Q={b:e,end:r,t:0,bite:0,strain:0,free:0,squeeze:!1,tight:0,spin:r?Math.sign(t):-Math.sign(t)},e.vx=e.vz=0,Md(n,r,e),Hh(`Preso!`);break}let v=n[0],y=j1()?v:n[n.length-1];if(Z.x=(v.x+y.x)/2,Z.z=(v.z+y.z)/2,Z.y=(v.y+y.y)/2,Z.moving=Math.hypot(Z.va[0],Z.va[1])>.15||Math.hypot(Z.vb[0],Z.vb[1])>.15,Z.water)for(let e of[v,y])K0(e);Z.lit=[v,y].some(e=>Bu(e.x+e.nx*.05,e.z+e.nz*.05,e.y));let b=(Z.lit?X.resDrain:0)+(Rf.some(e=>e.squeeze)?X.crushCost:0)+(Q?Q.squeeze?X.crushCost:Q.b.box?0:X.grabCost:0);b&&(Z.res=Math.max(0,Z.res-b*e))===0&&t0()}else if(V_)c0(e);else{Z.res=Math.min(Z.max,Z.res+X.resRecharge*e);let t=Z.y>x1()+.01||Z.vy>0?X.airCtl:r.mag>.15?X.accel:X.brake,n=1-Math.exp(-t*e),i=r.mag>.15?X.speed:0;Z.vx+=(r.x*i-Z.vx)*n,Z.vz+=(r.z*i-Z.vz)*n;let a=Z.x,o=Z.z;[Z.x,Z.z]=_d(Z.x+Z.vx*e,Z.z+Z.vz*e,Z.y,X.body),[Z.x,Z.z]=Rd(Z.x,Z.z,Z.y,X.body,I_);let s=e>0?Math.hypot(Z.x-a,Z.z-o)/e:0;Z.moving=s>.35,Z.walk+=e*11*s/X.speed,Z.lit=Bu(Z.x,Z.z,Z.y);let c=x1(),l=Z.vy===0&&ou(Y(Z.x,Z.z))&&Z.y-c<.25;Z.vy-=X.gravity*e,Z.y+=Z.vy*e,(Z.y<=c||l)&&(Z.y>c-.5||ou(Y(Z.x,Z.z)))&&(Z.y=c,Z.vy=0),Z.y===0&&Y(Z.x,Z.z)===`.`&&(Z.safe={x:Math.floor(Z.x)+.5,z:Math.floor(Z.z)+.5}),Y(Z.x,Z.z)===`S`&&(J===ql.from?Z.y>6.7-.6:Z.y<-1.2)&&D1(J===ql.from?1:-1),Z.y<-1.6&&v1()&&D1(-1),Z.y<-5&&(Z.hp--,Z.x=Z.safe.x,Z.z=Z.safe.z,Z.y=0,Z.vy=0,Z.inv=1)}let[a,o]=su(Zl.f,Zl.u,Zl.d),s=e=>e.y<.3&&e.y>-.02&&Math.max(Math.abs(e.x-a),Math.abs(e.z-o))<Zl.r,c=[...U_[Zl.from].crates,...U_[Zl.from].enemies].some(s)||J===Zl.from&&!Z.liquid&&s(Z);if(b0?Nl.exitOpen||(Nl.exitOpen=!0,M0.exit.forEach(e=>e.obj.visible=!1)):c!==Nl.exitOpen&&(Nl.exitOpen=c,Hh(c?`In alto, l'uscita si apre`:`L'uscita si richiude`),M0.exit.forEach(e=>e.obj.visible=!c)),M0.plate(c,e),!Z.liquid&&Y(Z.x,Z.z)===`R`&&Su(Z.x,Z.z)>Xl.len-.5)return j0();if(!a1||a1.i>1){let t=$l.x-eu,n=tu-$l.x,r=t>0&&t<.45?-.7:n>0&&n<.45?.7:0;$l.v+=(r-$l.v)*(1-Math.exp(-8*e)),!r&&Math.abs($l.v)<.02&&($l.v=0),$l.v&&y1(e)}for(let t of[...I_])t.cool-=e,t.hit-=e,t.dead&&(t.dead.t+=e),Q?.b!==t&&(Bd(t,!1,I_,e),t.tube&&t.vy<-2&&t.y<1.6&&t.y>-.1&&_1(t),t.fell&&(t.tube?.fresh&&(t.fell=void 0,t.tube.fresh=!1),W1(t)),K1(t,t.vx,t.vz)),t.y<-7&&Object.assign(t,{x:t.hx,z:t.hz,y:0,vx:0,vy:0,vz:0,hp:t.hpMax});let l=[q0(),...d0(J)];for(let t of[...F_]){if(t.hit-=e,t.atk-=e,t.cool-=e,t.stun-=e,t.mire&&(t.sunk||t.y<-.05)&&(t.mire=!1),t.mire&&(t.vx=t.vz=0),Q?.b===t){t.walk=0;continue}if(Bd(t,!1,I_,e),t.fell&&(W1(t),t.hp<=0)||(K1(t,t.vx+(t.walk?t.wx:0),t.vz+(t.walk?t.wz:0)),!F_.includes(t)))continue;if(t.y<-7){$1(t,U_[J],!0);continue}if(t.y<0||t.y>.05&&wu(t.x,t.z)<t.y-.05||t.stun>0){t.walk=0;continue}t1?t.walk=0:Af(t,F_,I_,l,e,e=>Hh(e.bait?`Ha visto l'esca: chiama gli altri!`:`Ti ha visto: chiama gli altri!`));let n=Math.hypot(Z.x-t.x,Z.z-t.z);!Z.liquid&&!V_&&n<.6&&Z.y<.8&&Z.inv<=0&&Pu(t.x,t.z,Z.x,Z.z)&&u0(t,Z)&&(Z.hp--,Z.inv=1.2,t.atk=.5,t.fx=Z.x-t.x,t.fz=Z.z-t.z,t.mind.ang=Math.atan2(t.fz,t.fx))}z_?.fl===J&&l0(F_,I_,e),z_?.gone&&(z_.gone+=e)>.4&&(z_=null),Y0(e),J0(F_),Z.hp<=0&&(X_=`SEI STATO SCONFITTO`)}var G0=()=>Z.moving||!!Q||!!a1||!!W_||!!L_;function K0(e){if(!Z.water)return;let t=Fl.find(t=>!t.off&&!t.gone&&Math.hypot(e.x-t.x+nv[t.face][0]*.5,(e.y-1.5)*.8,e.z-t.z+nv[t.face][1]*.5)<.45);if(t)t.off=!0;else if(!F_.some(t=>t.mind.torch===1&&Math.abs(t.y-e.y)<.6&&Math.hypot(t.x-e.x,t.z-e.z)<.4&&Of(t,Z.x,Z.z)))return;Z.water=!1,Hh(`L'acqua spegne la fiamma`)}function q0(){if(V_)return{x:Z.x,z:Z.z,human:!1,pts:[{x:Z.x,y:.1,z:Z.z}],seen:!1,noisy:!1};let e=!Z.liquid,t=Z.chain,n=t.findIndex(e=>e.hole),r=n<0?t.length-1:n,i=e?[{x:Z.x,y:Z.y+1,z:Z.z}]:[t[0],t[r],...X0(6)].map(e=>({x:e.x+e.nx*.1,y:e.y+.1,z:e.z+e.nz*.1}));return{x:Z.x,z:Z.z,human:e,pts:i,seen:e||G0(),noisy:e&&(Z.moving||Z.vy!==0||Z.act?.k===`melee`)}}var J0=e=>Ru.splice(0,Ru.length,...e.filter(e=>e.mind.torch===1&&e.y>-1));function Y0(e){let t=J,n=!1;for(let t of Rf)t.hit-=e;Bl.forEach((r,i)=>{let a=U_[i];if(i!==t&&!t1){Vl(i);for(let t of[...a.enemies])t.stun-=e,t.hit-=e,t.cool-=e,Bd(t,!1,a.crates,e),t.fell=void 0,t.y<-1.6&&v1()?(H1(t),n=!0):t.y<-7?$1(t,a,!0):t.stun>0||t.y<0||t.y>.05&&wu(t.x,t.z)<t.y-.05?t.walk=0:Af(t,a.enemies,a.crates,d0(i),e,()=>{});z_?.fl===i&&(J0(a.enemies),l0(a.enemies,a.crates,e))}for(let[n,o]of r.doors){let s=n%22+.5,c=Math.floor(n/22)+.5,l=[...a.enemies,...a.crates,...i===t&&!Z.liquid?[Z]:[]].some(e=>Math.max(Math.abs(e.x-s),Math.abs(e.z-c))<.8);o-e>0||l?r.doors.set(n,l?Math.max(o-e,.5):o-e):r.doors.delete(n)}}),J!==t&&Vl(t),n&&C1()}var X0=e=>Z.act?.k===`in`?[]:N0.drops.filter((t,n)=>n%e===0&&!t.coil);function Z0(e,t,n,r,i,a){let o=Q,s=o.b,c=fd(e),l=c-i,u=s.mire?0:s.pull,d=n[o.end],f=n[1-o.end];if(o.free>0&&t[o.end]||!t[0]&&!t[1])return S1();if(o.t+=a,o.free=t[o.end]?0:o.free+a,$&&!s.mire&&Y1(o,t[0],d,r[0],r[1],l,a))return;let p=t[o.end]?d.x:0,m=t[o.end]?d.z:0,[h,g]=Fd(e,o.end,s),_=o.squeeze?.35:.5;u1=t[0]&&t[1]&&d.mag>.3&&f.mag>.3?f1(-(d.x*h+d.z*g)/d.mag,(f.x*h+f.z*g)/f.mag):0,d1={e:{x:s.x,y:s.y,z:s.z,nx:0,ny:1,nz:0},d:[-h,0,-g],r:s.r};let v=t[0]&&t[1]&&d.mag>.5&&f.mag>.5&&c>i-(o.squeeze?.3:.08)&&-(d.x*h+d.z*g)/d.mag>_&&(f.x*h+f.z*g)/f.mag>_;o.squeeze=v&&!Z.lit,v&&Z.lit&&Hh(`In luce non puoi stritolare`),o.tight+=(+!!o.squeeze-o.tight)*Math.min(1,a*6),v?p=m=0:(l>0||!t[o.end]&&c>s.r+.6)&&(p+=h,m+=g);let y=Math.max(1,Math.hypot(p,m)),b=Math.min(1,a*9);s.vx+=(p/y*u-s.vx)*b,s.vz+=(m/y*u-s.vz)*b;let x=Bd(s,!0,I_,a);if(Pd(e,o.end,s),o.strain=!o.squeeze&&l>.2&&Math.hypot(p,m)>.6&&x<.3?o.strain+a:0,b1(s.x,s.z)<0)return S1(9);if(o.strain>.8)return Hh(`La presa si spezza`),S1();if(o.free>.25&&c<s.r+.7||o.free>2)return S1();o.squeeze&&(o.bite+=a)>X.crushEvery&&(o.bite=0,s.box?e0(s,1):X1(s,X.crushFoe))}function Q0(e){let t=e.mind,n=t.pick>0;return!n&&(t.torch||t.mode!==`fetch`||t.work<=0)?null:[10+(e.dir<4?0:1),n?Math.min(8,4+Math.floor((1-t.pick/sf)*5)):Math.min(3,Math.floor(t.work/of*4))]}function $0(e){let t=!!e.mind.torch||!!Q0(e);if(e.actor.mesh.visible=!t,!t)return e.held&&(e.held.mesh.visible=e.held.actor.mesh.visible=!1),e.actor;if(!e.held){let t=Ol(q.torcia_mano),n=new Ji(.8,.45);t.repeat.set(.1,.375),t.offset.y=.625,n.translate(.06875,.17,0),e.held={actor:new jl({img:q.z_uomo_torcia,cw:158,ch:158,ax:79,ay:120,px:1.5},M_),tex:t,mesh:new G(n,new Hr({map:t,transparent:!0,alphaTest:.1}))},M_.add(e.held.mesh)}return e.held.actor.mesh.visible=!0,e.held.actor}var ev=e=>{e.held?.actor.mesh.removeFromParent(),e.held?.mesh.removeFromParent()};function tv(e,t,n,r){let{mesh:i,tex:a}=e.held,o=Eh[n][r],s=1.5/64;if(!(i.visible=!!o&&e.mind.torch===1))return;let c=Math.sin(e1),l=Math.cos(e1),u=o[0]*s;i.position.set(t.x+u*l+.03*c,t.y+o[1]*s*1.15,t.z-u*c+.03*l),i.rotation.y=e1,a.offset.x=(1+Math.floor(Q_*11+e.hx)%8)/10}var nv=[[0,1],[1,0],[0,-1],[-1,0]];function rv(e){let t=Z.x,n=Z.z,r=e=>(t-11)*nv[e][0]+(n-11)*nv[e][1];if(Y(t,n)===`R`)$_=Xl.f;else for(let e=0;e<4;e++)r(e)>r($_)+1.5&&($_=e);let i=$_*Math.PI/2+Math.PI/4;i+=2*Math.PI*Math.round((e1-i)/(2*Math.PI)),e1+=(i-e1)*Math.min(1,e*4),n1.lerp(new U(t,(ou(Y(t,n))?Z.y:Math.max(0,Z.y)*(Z.liquid?.9:.5))+.8,n),Math.min(1,e*8));let a=Math.atan(Math.SQRT1_2),o=Math.sin(e1),s=Math.cos(e1);N_.position.set(n1.x+o*Math.cos(a)*40,n1.y+Math.sin(a)*40,n1.z+s*Math.cos(a)*40),N_.lookAt(n1),Y_&&(N_.position.y+=km(Y_.t));let c=e=>({x:e.x,y:e.y+1,z:e.z,r:-.62});ep(N_,[...Z.liquid?[Z.chain[0],Z.chain[Z.chain.length-1]].map(e=>({x:e.x,y:e.y,z:e.z,r:.45})):[c(Z)],...F_.map(c),...z_?.fl===J?[c(z_)]:[],...Fl.filter(e=>!e.off&&!e.gone).map(e=>({x:e.x-nv[e.face][0]*.47,y:1.65,z:e.z-nv[e.face][1]*.47,r:.55}))],n1);for(let r of M0.blocks){let i=r.x-t,a=r.z-n,c=i*o+a*s,l=Math.abs(i*s-a*o),u=r.c!==`P`&&Z.y<1.5&&c>.4&&l<1.3&&r.h>.72*(c-.6)?.3:1;for(let t of r.mats)t.opacity+=(u-t.opacity)*Math.min(1,e*9),t.opacity>.985&&(t.opacity=1),t.depthWrite=t.opacity===1}M0.update(Q_,e,Z);let l=(e,t,n)=>Bu(e,t)?n.setRGB(1.5,1.25,1.05):n.setRGB(.75,.72,.9),u=new Fn,d=Z.act,f=d?.k===`in`||d?.k===`out`,p=Z.inv>0&&(Z.inv*20|0)%2?.45:1;if(F0.alpha=Z.liquid||f||V_&&!mm(V_).show?0:p,I0.alpha=f?p:0,R0=_0(Z.fx,Z.fz,R0),d){let e=Math.min(.999,d.t/d.d),t=Math.floor(e*9);z0=0,d.k===`melee`?F0.frame(R0,z0=10+[0,3,5,5,5,1][Math.floor(e*6)]):I0.frame(3,d.k===`in`?t:8-t)}else F0.frame(R0,z0=V_||Z.y!==x1()?3:Z.moving?1+Math.floor(Z.walk)%8:0);let m=.16,h=(e,t,n)=>new U(e+o*Math.cos(a)*m,t+Math.sin(a)*m,n+s*Math.cos(a)*m),g=new U(o*Math.cos(a),Math.sin(a),s*Math.cos(a));for(let e of[F0,I0])e.place(d?.k===`in`?h(Z.chain[0].x,Z.chain[0].y,Z.chain[0].z):h(Z.x,Z.y,Z.z),e1,e===I0&&!Z.right),e.mesh.scale.y=1.15,(Z.lit?u.setRGB(1.5,1.25,1.05):u.setRGB(.75,.72,.9)).multiplyScalar(e===F0?2.3:1),e.setLight(u);for(let t of F_){t.atk<=0&&(t.dir=_0(t.fx,t.fz,t.dir));let n=t.atk>0?[t.fx*s-t.fz*o>0?8:9,1+Math.min(7,Math.floor((.5-t.atk)/.5*8))]:Q0(t)??[t.dir,t.walk?1+Math.floor(t.walk)%8:0],r=$0(t);r.frame(n[0],n[1]);let i=Q?.b===t?Math.sin(Q_*38)*(.012+.035*Q.tight):0;t.deep=(t.deep??0)+(+!!t.mire-(t.deep??0))*Math.min(1,e*9);let a=h(t.x+i*s,t.y-.5*t.deep,t.z-i*o);r.place(a,e1,!1),r.mesh.scale.y=1.15,r.setLight(t.hit>0?u.setRGB(3,3,3):l(t.x,t.z,u)),t.held&&r===t.held.actor&&tv(t,a,n[0],n[1])}let _=F_.filter(e=>e.mire&&e.y>-.05).map(e=>({key:e,x:e.x,y:e.y,z:e.z,r:.46}));V_&&_.push(...gm(V_)),H_.update(_,Q_,e),U_.forEach((e,t)=>{if(t!==J)for(let t of e.enemies)t.held&&(t.held.mesh.visible=t.held.actor.mesh.visible=!1)});let v=z_&&z_.fl===J;L0.actor.mesh.visible=!!v,z_&&v&&(z_.row=_0(z_.fx,z_.fz,z_.row),L0.actor.frame(z_.row,z_.col),L0.actor.place(h(z_.x,z_.y,z_.z),e1,!1),L0.actor.mesh.scale.y=1.15,L0.u.uTime.value=Q_,L0.u.uFade.value=Math.min(1,z_.gone/.4));for(let e of I_){let t=Q?.b===e?Q.tight:0,n=Math.sin(Q_*45)*.015*t;if(e.dead){let t=e.dead;t.dir=_0(t.fx,t.fz,t.dir),t.actor.frame(t.dir,Math.min(6,Math.floor(t.t/.7*Z1)));let r=Y_?.b===e?Dm(Y_.t):0,i=h(e.x+n,e.y+r,e.z-n);r&&i.addScaledVector(g,1.3),t.actor.mesh.renderOrder=r?8:0,t.actor.place(i,e1,!1);let a=r?Om(Y_.t):1;t.actor.mesh.scale.set(a,1.15*a,1),t.actor.setLight(e.hit>0&&t.t>.3?u.setRGB(3,3,3):l(e.x,e.z,u));continue}let r=Y_?.b===e?Dm(Y_.t):0,i=r?Om(Y_.t):1;e.mesh.position.set(e.x+n,e.y+yd/2+r,e.z-n),r&&e.mesh.position.addScaledVector(g,1.3),e.mesh.scale.set(i*(1-.05*t),i*(1+.03*t),i*(1-.05*t)),e.tube.piece.tick(Q_),e.mesh.traverse(e=>e.renderOrder=r?8:0);for(let t of e.tube.piece.mats)t.emissive.set(e.hit>0?0xffffff:0x9a7a5c)}let y=Y_&&Z.chain[Y_.end?Z.chain.length-1:0];B0.draw(y?new U(y.x,y.y,y.z):null,g,e1,Y_?.t??0,1,Z.lit?u.setRGB(2.4,2.1,1.9):u.setRGB(1.9,1.8,2)),P0(F_.filter(e=>e.y>-.1&&e.stun<=0&&Q?.b!==e),Ah),r1+=((Z.liquid?G0():Z.moving)?1-r1:-r1)*Math.min(1,e*6),N0.ferry();let b=N1()&&j1();N0.hole(!!$?.far,$?.far&&!$.e.ny?$.far:void 0,b?{...$.far,y:0}:void 0,e1,Q_,b&&Q?.lift?Math.max(0,zl-Q.b.y-.5):0,Math.min(5,Math.max(2.2,zl-N_.top*1.2+1.7))),N0.drink(Z.water,e),N0.grow(Z.max/X.resMax*(Y_?1.45:1),e),N0.update(Z.liquid,Z.chain,Z.anchor,X.stretchMax*Z.res/X.resMax,Q_,r1,Z_||X_?0:e,Q,p1()),j_.render(M_,N_)}async function iv(){await Dl([`hero`,`walls`,`floors`,`slabs`,`torce`,`torcia_mano`,`z_uomo_torcia`,`ragno`,`ragno_zampa`,`tela`,`scintille`,`door`,`hero8`,`z_uomo8`,`z_donna8`,`z_uomo_morte`,`z_donna_morte`,`fauci`,`tubo`,`c_tessera`]),M0=Sp(M_),N0=om(M_,zu),P0=Mp(M_);let e={img:q.hero8,cw:112,ch:112,ax:56,ay:97,px:1.5};L0=Qp(e,M_),F0=new jl(e,M_,{outline:.2,redGlow:.9}),I0=new jl({img:q.hero,cw:160,ch:176,ax:73,ay:171,px:.75},M_,{outline:.2,redGlow:.9}),B0=Am(M_),H_=vm(M_),H0(),E0=A_({scene:M_,camera:N_,renderer:j_,CFG:X,hero:F0,melt:I0,lure:L0,say:Hh,toSilo:()=>{D0=T0,x0=`new`,T0.enter(Z,`citta`)}}),T0=Th({scene:M_,camera:N_,renderer:j_,CFG:X,hero:F0,melt:I0,lure:L0,maw:B0,pools:H_,say:Hh,senses:()=>Ah}),Gh({action:p0,restart:H0,resize:P_,menu:()=>n.open?n.close():n.show(`pausa`)});let t=yg(j_),n=kg(j_,e=>Z_=e),r=performance.now(),i=e=>{requestAnimationFrame(i);let a=performance.now(),o=e-r,s=Math.max(0,Math.min(.033,(e-r)/1e3));r=e,!Z_&&!X_&&(Q_+=s,D0?(D0.update(s,S0()),X_=D0.over,D0===T0&&(T0.boss.mode===`dead`&&(b0=!0),T0.leaving&&(T0.leaving===`torre`?k0():A0()))):W0(s)),D0?D0.render(Z_||X_?0:s):rv(s),n.draw(e/1e3,s),t.draw(Z.liquid,(D0?D0.combo:B_).live(),e/1e3,Z_?0:s,{hp:Z.hp/X.hpMax,res:Z.res,resMax:Z.max},n.open?n.page===`tasti`?`keys`:`none`:`all`,n.held),fg({hp:Z.hp,hpMax:X.hpMax,res:Z.res,resMax:Z.max,liquid:Z.liquid,lit:Z.lit,over:X_,prey:D0?D0.prey():!!R1(),boss:D0===T0&&T0.boss.hp>0?{k:T0.boss.hp/Mm.hp,legs:T0.boss.legs.filter(e=>e.up).length,down:T0.boss.mode===`down`?T0.boss.down:0,stun:T0.boss.stun}:void 0,pinned:D0?D0.pin?`bloccato${D0.pin.open?` · buco aperto`:``} · levetta destra: sblocca`:``:$?`bloccato${$.far?` · buco aperto`:``} · levetta destra: ${j1()?`passa`:`sblocca`}${$.far&&$.e.ny?` · doppio tocco a sinistra: ${j1()?`risali`:`scendi`}`:``}`:``,bars:X_?[]:D0?D0.bars():[...Rf.filter(e=>e.fl===J&&e.hp>0&&(e.hp<e.hpMax||a1&&c1(a1)?.pipe===e.k)).map(e=>({...e,flat:!0,box:!1})),...z_&&!z_.gone&&z_.fl===J&&z_.hp<z_.hpMax?[{...z_,flat:!1,box:!1}]:[],...[...F_,...I_].filter(e=>e.y>-.5&&(e.hp<e.hpMax||Q?.b===e)),...f0().map(([e,t])=>({x:e,y:0,z:t,hp:Ul(e,t),hpMax:10,flat:!1,box:!1})).filter(e=>e.hp>0&&e.hp<e.hpMax)].map(e=>{let t=new U(e.x,e.y+(e.flat?.75:e.box?1.1:2.35),e.z).project(N_);return{x:(t.x+1)/2,y:(1-t.y)/2,k:e.hp/e.hpMax}})},s,n.open),dg(o,performance.now()-a,j_.domElement)};requestAnimationFrame(i),v0&&j0(),y0&&U0(),n.show(),window.__g={combo:B_,pads:t,title:n,get dive(){return V_},get lure(){return z_},pipes:Rf,toFloor:w1,piece(e,t,n=1){let r=g1(Rf[n]);return Object.assign(r,{x:e,z:t,y:0,hx:e,hz:t}),r.tube.fresh=!1,I_.push(r),r},domes:zu,get shade(){return N0},get meal(){return Y_},overDrain:O1,raft:$l,get hook(){return a1},poleWinding:Xd,get silo(){return T0},get city(){return E0},get arena(){return D0===T0},enterSilo:j0,get calm(){return t1},set calm(e){t1=e},inCone:bf,KINDS:nf,floors:Bl,brands:Ru,get P(){return Z},get floor(){return J},get decoy(){return z_},get enemies(){return F_},get crates(){return I_},get grab(){return Q},get pin(){return $},get dash(){return W_},get people(){return U_},get through(){return j1()},winding:jd,get over(){return X_},get exitOpen(){return Nl.exitOpen},get dir(){return R0},get face(){return $_},grid:Ml,torches:Fl,collide:_d,get drops(){return N0.drops},get yaw(){return e1},action:p0,input:Yh}}iv();