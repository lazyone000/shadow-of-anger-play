(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,j=1033,M=33776,N=33777,P=33778,F=33779,I=35840,L=35841,ee=35842,te=35843,ne=36196,R=37492,re=37496,z=37488,B=37489,ie=37490,ae=37491,oe=37808,se=37809,ce=37810,le=37811,ue=37812,de=37813,fe=37814,pe=37815,me=37816,he=37817,ge=37818,_e=37819,ve=37820,ye=37821,be=36492,xe=36494,Se=36495,Ce=36283,we=36284,Te=36285,Ee=36286,De=2300,Oe=2301,V=2302,ke=2303,Ae=2400,je=2401,H=2402,Me=3200,Ne=`srgb`,Pe=`srgb-linear`,Fe=`linear`,Ie=`srgb`,Le=7680,Re=35044,ze=35048,Be=2e3;function Ve(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function He(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ue(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function We(){let e=Ue(`canvas`);return e.style.display=`block`,e}var Ge={};function Ke(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function qe(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function Je(...e){e=qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Ye(...e){e=qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Xe(...e){let t=e.join(` `);t in Ge||(Ge[t]=!0,Je(...e))}function Ze(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Qe={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},$e=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},et=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),tt=1234567,nt=Math.PI/180,rt=180/Math.PI;function it(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(et[e&255]+et[e>>8&255]+et[e>>16&255]+et[e>>24&255]+`-`+et[t&255]+et[t>>8&255]+`-`+et[t>>16&15|64]+et[t>>24&255]+`-`+et[n&63|128]+et[n>>8&255]+`-`+et[n>>16&255]+et[n>>24&255]+et[r&255]+et[r>>8&255]+et[r>>16&255]+et[r>>24&255]).toLowerCase()}function at(e,t,n){return Math.max(t,Math.min(n,e))}function ot(e,t){return(e%t+t)%t}function st(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function ct(e,t,n){return e===t?0:(n-e)/(t-e)}function lt(e,t,n){return(1-n)*e+n*t}function ut(e,t,n,r){return lt(e,t,1-Math.exp(-n*r))}function dt(e,t=1){return t-Math.abs(ot(e,t*2)-t)}function ft(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function pt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function mt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function ht(e,t){return e+Math.random()*(t-e)}function gt(e){return e*(.5-Math.random())}function _t(e){e!==void 0&&(tt=e);let t=tt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vt(e){return e*nt}function yt(e){return e*rt}function bt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function xt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function St(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Ct(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:Je(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function wt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tt(e,t){if(t.constructor===Float32Array)return e;let n=wt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Et(e,t){if(t.constructor===Float32Array)return e;let n=wt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Dt={DEG2RAD:nt,RAD2DEG:rt,generateUUID:it,clamp:at,euclideanModulo:ot,mapLinear:st,inverseLerp:ct,lerp:lt,damp:ut,pingpong:dt,smoothstep:ft,smootherstep:pt,randInt:mt,randFloat:ht,randFloatSpread:gt,seededRandom:_t,degToRad:vt,radToDeg:yt,isPowerOfTwo:bt,ceilPowerOfTwo:xt,floorPowerOfTwo:St,setQuaternionFromProperEuler:Ct,normalize:Et,denormalize:Tt},Ot=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:Je(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return At.copy(this).projectOnVector(e),this.sub(At)}reflect(e){return this.sub(At.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},At=new U,jt=new kt,Mt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Xe(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Nt.makeScale(e,t)),this}rotate(e){return Xe(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Nt.makeRotation(-e)),this}translate(e,t){return Xe(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Nt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nt=new Mt,Pt=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ft=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function It(){let e={enabled:!0,workingColorSpace:Pe,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Rt(e.r),e.g=Rt(e.g),e.b=Rt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=zt(e.r),e.g=zt(e.g),e.b=zt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Fe:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Pe]:{primaries:t,whitePoint:r,transfer:Fe,toXYZ:Pt,fromXYZ:Ft,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:r,transfer:Ie,toXYZ:Pt,fromXYZ:Ft,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),e}var Lt=It();function Rt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function zt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Bt,Vt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bt===void 0&&(Bt=Ue(`canvas`)),Bt.width=e.width,Bt.height=e.height;let t=Bt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Bt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ue(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Rt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Rt(t[e]/255)*255):t[e]=Rt(t[e]);return{data:t,width:e.width,height:e.height}}return Je(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ht=0,Ut=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ht++}),this.uuid=it(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Wt(r[t].image)):e.push(Wt(r[t]))}else e=Wt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Wt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Vt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Je(`Texture: Unable to serialize Texture.`),{})}var Gt=0,Kt=new U,qt=class r extends $e{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gt++}),this.uuid=it(),this.name=``,this.source=new Ut(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kt).x}get height(){return this.source.getSize(Kt).y}get depth(){return this.source.getSize(Kt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Je(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null,qt.DEFAULT_MAPPING=300,qt.DEFAULT_ANISOTROPY=1;var Jt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yt=class extends $e{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new qt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ut(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Xt=class extends Yt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Zt=class extends qt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Qt=class extends qt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},$t=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/en.setFromMatrixColumn(e,0).length(),i=1/en.setFromMatrixColumn(e,1).length(),a=1/en.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nn,e,rn)}lookAt(e,t,n){let r=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),an.crossVectors(n,sn),an.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),an.crossVectors(n,sn)),an.normalize(),on.crossVectors(sn,an),r[0]=an.x,r[4]=on.x,r[8]=sn.x,r[1]=an.y,r[5]=on.y,r[9]=sn.y,r[2]=an.z,r[6]=on.z,r[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=en.set(r[0],r[1],r[2]).length(),o=en.set(r[4],r[5],r[6]).length(),s=en.set(r[8],r[9],r[10]).length();i<0&&(a=-a),tn.copy(this);let c=1/a,l=1/o,u=1/s;return tn.elements[0]*=c,tn.elements[1]*=c,tn.elements[2]*=c,tn.elements[4]*=l,tn.elements[5]*=l,tn.elements[6]*=l,tn.elements[8]*=u,tn.elements[9]*=u,tn.elements[10]*=u,t.setFromRotationMatrix(tn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Be,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Be,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},en=new U,tn=new $t,nn=new U(0,0,0),rn=new U(1,1,1),an=new U,on=new U,sn=new U,cn=new $t,ln=new kt,un=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-at(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(at(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(at(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:Je(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ln.setFromEuler(this),this.setFromQuaternion(ln,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER=`XYZ`;var dn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},fn=0,pn=new U,mn=new kt,hn=new $t,gn=new U,_n=new U,vn=new U,yn=new kt,bn=new U(1,0,0),xn=new U(0,1,0),Sn=new U(0,0,1),Cn={type:`added`},wn={type:`removed`},Tn={type:`childadded`,child:null},En={type:`childremoved`,child:null},Dn=class e extends $e{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fn++}),this.uuid=it(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new un,r=new kt,i=new U(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $t},normalMatrix:{value:new Mt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mn.setFromAxisAngle(e,t),this.quaternion.multiply(mn),this}rotateOnWorldAxis(e,t){return mn.setFromAxisAngle(e,t),this.quaternion.premultiply(mn),this}rotateX(e){return this.rotateOnAxis(bn,e)}rotateY(e){return this.rotateOnAxis(xn,e)}rotateZ(e){return this.rotateOnAxis(Sn,e)}translateOnAxis(e,t){return pn.copy(e).applyQuaternion(this.quaternion),this.position.add(pn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bn,e)}translateY(e){return this.translateOnAxis(xn,e)}translateZ(e){return this.translateOnAxis(Sn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gn.copy(e):gn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),_n.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hn.lookAt(_n,gn,this.up):hn.lookAt(gn,_n,this.up),this.quaternion.setFromRotationMatrix(hn),r&&(hn.extractRotation(r.matrixWorld),mn.setFromRotationMatrix(hn),this.quaternion.premultiply(mn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(Ye(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cn),Tn.child=e,this.dispatchEvent(Tn),Tn.child=null):Ye(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wn),En.child=e,this.dispatchEvent(En),En.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cn),Tn.child=e,this.dispatchEvent(Tn),Tn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_n,e,vn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_n,yn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Dn.DEFAULT_UP=new U(0,1,0),Dn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=class extends Dn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},kn={type:`move`},An=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new On;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},jn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Mn={h:0,s:0,l:0},Nn={h:0,s:0,l:0};function Pn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Fn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ne){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Lt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Lt.workingColorSpace){if(e=ot(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Pn(i,r,e+1/3),this.g=Pn(i,r,e),this.b=Pn(i,r,e-1/3)}return Lt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ne){function n(t){t!==void 0&&parseFloat(t)<1&&Je(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:Je(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);Je(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ne){let n=jn[e.toLowerCase()];return n===void 0?Je(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rt(e.r),this.g=Rt(e.g),this.b=Rt(e.b),this}copyLinearToSRGB(e){return this.r=zt(e.r),this.g=zt(e.g),this.b=zt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ne){return Lt.workingToColorSpace(In.copy(this),e),Math.round(at(In.r*255,0,255))*65536+Math.round(at(In.g*255,0,255))*256+Math.round(at(In.b*255,0,255))}getHexString(e=Ne){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.workingToColorSpace(In.copy(this),t);let n=In.r,r=In.g,i=In.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Lt.workingColorSpace){return Lt.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=Ne){Lt.workingToColorSpace(In.copy(this),e);let t=In.r,n=In.g,r=In.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Mn),this.setHSL(Mn.h+e,Mn.s+t,Mn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mn),e.getHSL(Nn);let n=lt(Mn.h,Nn.h,t),r=lt(Mn.s,Nn.s,t),i=lt(Mn.l,Nn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new Fn;Fn.NAMES=jn;var Ln=class extends Dn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Rn=new U,zn=new U,Bn=new U,Vn=new U,Hn=new U,Un=new U,Wn=new U,Gn=new U,Kn=new U,qn=new U,Jn=new Jt,Yn=new Jt,Xn=new Jt,Zn=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Rn.subVectors(e,t),r.cross(Rn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Rn.subVectors(r,t),zn.subVectors(n,t),Bn.subVectors(e,t);let a=Rn.dot(Rn),o=Rn.dot(zn),s=Rn.dot(Bn),c=zn.dot(zn),l=zn.dot(Bn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Vn)!==null&&Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Vn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Vn.x),s.addScaledVector(a,Vn.y),s.addScaledVector(o,Vn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Jn.setScalar(0),Yn.setScalar(0),Xn.setScalar(0),Jn.fromBufferAttribute(e,t),Yn.fromBufferAttribute(e,n),Xn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Jn,i.x),a.addScaledVector(Yn,i.y),a.addScaledVector(Xn,i.z),a}static isFrontFacing(e,t,n,r){return Rn.subVectors(n,t),zn.subVectors(e,t),Rn.cross(zn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),Rn.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Hn.subVectors(r,n),Un.subVectors(i,n),Gn.subVectors(e,n);let s=Hn.dot(Gn),c=Un.dot(Gn);if(s<=0&&c<=0)return t.copy(n);Kn.subVectors(e,r);let l=Hn.dot(Kn),u=Un.dot(Kn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Hn,a);qn.subVectors(e,i);let f=Hn.dot(qn),p=Un.dot(qn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Un,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Wn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Wn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Hn,a).addScaledVector(Un,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(er.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(er.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=er.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,er):er.fromBufferAttribute(r,t),er.applyMatrix4(e.matrixWorld),this.expandByPoint(er);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),tr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),tr.copy(e.boundingBox)),tr.applyMatrix4(e.matrixWorld),this.union(tr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,er),er.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cr),lr.subVectors(this.max,cr),nr.subVectors(e.a,cr),rr.subVectors(e.b,cr),ir.subVectors(e.c,cr),ar.subVectors(rr,nr),or.subVectors(ir,rr),sr.subVectors(nr,ir);let t=[0,-ar.z,ar.y,0,-or.z,or.y,0,-sr.z,sr.y,ar.z,0,-ar.x,or.z,0,-or.x,sr.z,0,-sr.x,-ar.y,ar.x,0,-or.y,or.x,0,-sr.y,sr.x,0];return!fr(t,nr,rr,ir,lr)||(t=[1,0,0,0,1,0,0,0,1],!fr(t,nr,rr,ir,lr))?!1:(ur.crossVectors(ar,or),t=[ur.x,ur.y,ur.z],fr(t,nr,rr,ir,lr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,er).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(er).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$n=[new U,new U,new U,new U,new U,new U,new U,new U],er=new U,tr=new Qn,nr=new U,rr=new U,ir=new U,ar=new U,or=new U,sr=new U,cr=new U,lr=new U,ur=new U,dr=new U;function fr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){dr.fromArray(e,a);let o=i.x*Math.abs(dr.x)+i.y*Math.abs(dr.y)+i.z*Math.abs(dr.z),s=t.dot(dr),c=n.dot(dr),l=r.dot(dr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var pr=new U,mr=new Ot,hr=0,gr=class extends $e{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Re,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:wt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.applyMatrix3(e),this.setXY(t,mr.x,mr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyMatrix3(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyMatrix4(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyNormalMatrix(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.transformDirection(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Tt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Et(e,this.array):Math.round(e*t)}},_r=class extends gr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},vr=class extends gr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},W=class extends gr{constructor(e,t,n){super(new Float32Array(e),t,n)}},yr=new Qn,br=new U,xr=new U,Sr=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?yr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;br.subVectors(e,this.center);let t=br.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(br,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(br.copy(e.center).add(xr)),this.expandByPoint(br.copy(e.center).sub(xr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Cr=0,wr=new $t,Tr=new Dn,Er=new U,Dr=new Qn,Or=new Qn,kr=new U,Ar=class e extends $e{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cr++}),this.uuid=it(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ve(e)?vr:_r)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Mt().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wr.makeRotationFromQuaternion(e),this.applyMatrix4(wr),this}rotateX(e){return wr.makeRotationX(e),this.applyMatrix4(wr),this}rotateY(e){return wr.makeRotationY(e),this.applyMatrix4(wr),this}rotateZ(e){return wr.makeRotationZ(e),this.applyMatrix4(wr),this}translate(e,t,n){return wr.makeTranslation(e,t,n),this.applyMatrix4(wr),this}scale(e,t,n){return wr.makeScale(e,t,n),this.applyMatrix4(wr),this}lookAt(e){return Tr.lookAt(e),Tr.updateMatrix(),this.applyMatrix4(Tr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new W(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&Je(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Ye(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Dr.setFromBufferAttribute(n),this.morphTargetsRelative?(kr.addVectors(this.boundingBox.min,Dr.min),this.boundingBox.expandByPoint(kr),kr.addVectors(this.boundingBox.max,Dr.max),this.boundingBox.expandByPoint(kr)):(this.boundingBox.expandByPoint(Dr.min),this.boundingBox.expandByPoint(Dr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Ye(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(Dr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Or.setFromBufferAttribute(n),this.morphTargetsRelative?(kr.addVectors(Dr.min,Or.min),Dr.expandByPoint(kr),kr.addVectors(Dr.max,Or.max),Dr.expandByPoint(kr)):(Dr.expandByPoint(Or.min),Dr.expandByPoint(Or.max))}Dr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)kr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(kr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)kr.fromBufferAttribute(a,t),o&&(Er.fromBufferAttribute(e,t),kr.add(Er)),r=Math.max(r,n.distanceToSquared(kr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ye(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new gr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new Ot,p=new Ot,m=new Ot,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new gr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kr.fromBufferAttribute(e,t),kr.normalize(),e.setXYZ(t,kr.x,kr.y,kr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new gr(a,r,i)}if(this.index===null)return Je(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},jr=new U,Mr=new U,Nr=new Mt,Pr=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=jr.subVectors(n,t).cross(Mr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(jr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Nr.getNormalMatrix(e),r=this.coplanarPoint(jr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Fr=0,Ir=class extends $e{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fr++}),this.uuid=it(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fn(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Le,this.stencilZFail=Le,this.stencilZPass=Le,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Je(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Pr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new Ot().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ot().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Lr=new U,Rr=new U,zr=new U,Br=new U,Vr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Lr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Lr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Lr.copy(this.origin).addScaledVector(this.direction,t),Lr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Rr.copy(e).add(t).multiplyScalar(.5),zr.copy(t).sub(e).normalize(),Br.copy(this.origin).sub(Rr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(zr),o=Br.dot(this.direction),s=-Br.dot(zr),c=Br.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Rr).addScaledVector(zr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Lr.subVectors(e.center,this.origin);let n=Lr.dot(this.direction),r=Lr.dot(Lr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Lr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,ee=E-F*D,te=O-P*A,ne=k-F*A,R=j-P*N,re=M-F*N,z=R*ne-re*te,B=L*re-ee*R,ie=te*ee-ne*L;if(r){if(z<0||B<0||ie<0)return null}else if((z<0||B<0||ie<0)&&(z>0||B>0||ie>0))return null;let ae=z+B+ie;if(ae===0)return null;let oe=I*(z*D+B*A+ie*N);return(ae>0?oe<0:oe>0)?null:this.at(oe/ae,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hr=class extends Ir{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Fn(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ur=new $t,Wr=new Vr,Gr=new Sr,Kr=new U,qr=new U,Jr=new U,Yr=new U,Xr=new U,Zr=new U,Qr=new U,$r=new U,G=class extends Dn{constructor(e=new Ar,t=new Hr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Zr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Xr.fromBufferAttribute(s,e),a?Zr.addScaledVector(Xr,r):Zr.addScaledVector(Xr.sub(t),r))}t.add(Zr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(i),Wr.copy(e.ray).recast(e.near),Gr.containsPoint(Wr.origin)===!1&&(Wr.intersectSphere(Gr,Kr)===null||Wr.origin.distanceToSquared(Kr)>(e.far-e.near)**2)||(Ur.copy(i).invert(),Wr.copy(e.ray).applyMatrix4(Ur),(n.boundingBox===null||Wr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Wr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=ti(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=ti(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=ti(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=ti(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ei(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;$r.copy(s),$r.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo($r);return l<n.near||l>n.far?null:{distance:l,point:$r.clone(),object:e}}function ti(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,qr),e.getVertexPosition(c,Jr),e.getVertexPosition(l,Yr);let u=ei(e,t,n,r,qr,Jr,Yr,Qr);if(u){let e=new U;Zn.getBarycoord(Qr,qr,Jr,Yr,e),i&&(u.uv=Zn.getInterpolatedAttribute(i,s,c,l,e,new Ot)),a&&(u.uv1=Zn.getInterpolatedAttribute(a,s,c,l,e,new Ot)),o&&(u.normal=Zn.getInterpolatedAttribute(o,s,c,l,e,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new U,materialIndex:0};Zn.getNormal(qr,Jr,Yr,t.normal),u.face=t,u.barycoord=e}return u}var ni=class extends qt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ri=class extends gr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ii=new $t,ai=new $t,oi=[],si=new Qn,ci=new $t,li=new G,ui=new Sr,di=class extends G{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ri(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ci)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ii),si.copy(e.boundingBox).applyMatrix4(ii),this.boundingBox.union(si)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ii),ui.copy(e.boundingSphere).applyMatrix4(ii),this.boundingSphere.union(ui)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(li.geometry=this.geometry,li.material=this.material,li.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ui.copy(this.boundingSphere),ui.applyMatrix4(n),e.ray.intersectsSphere(ui)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ii),ai.multiplyMatrices(n,ii),li.matrixWorld=ai,li.raycast(e,oi);for(let e=0,n=oi.length;e<n;e++){let n=oi[e];n.instanceId=i,n.object=this,t.push(n)}oi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ri(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ni(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fi=new Sr,pi=new Ot(.5,.5),mi=new U,hi=class{constructor(e=new Pr,t=new Pr,n=new Pr,r=new Pr,i=new Pr,a=new Pr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Be,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(e){return fi.center.set(0,0,0),fi.radius=.7071067811865476+pi.distanceTo(e.center),fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(mi.x=r.normal.x>0?e.max.x:e.min.x,mi.y=r.normal.y>0?e.max.y:e.min.y,mi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(mi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gi=new $t,_i=class e{constructor(){this.coordinateSystem=Be,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];gi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new hi),n[e].setFromProjectionMatrix(gi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new hi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},vi=class extends Ir{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Fn(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},yi=new U,bi=new U,xi=new $t,Si=new Vr,Ci=new Sr,wi=new U,Ti=new U,Ei=class extends Dn{constructor(e=new Ar,t=new vi){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)yi.fromBufferAttribute(t,e-1),bi.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=yi.distanceTo(bi);e.setAttribute(`lineDistance`,new W(n,1))}else Je(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ci.copy(n.boundingSphere),Ci.applyMatrix4(r),Ci.radius+=i,e.ray.intersectsSphere(Ci)===!1)return;xi.copy(r).invert(),Si.copy(e.ray).applyMatrix4(xi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Di(this,e,Si,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Di(this,e,Si,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Di(this,e,Si,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Di(this,e,Si,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Di(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(yi.fromBufferAttribute(s,i),bi.fromBufferAttribute(s,a),n.distanceSqToSegment(yi,bi,wi,Ti)>r)return;wi.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(wi);if(!(c<t.near||c>t.far))return{distance:c,point:Ti.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Oi=new U,ki=new U,Ai=class extends Ei{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Oi.fromBufferAttribute(t,e),ki.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Oi.distanceTo(ki);e.setAttribute(`lineDistance`,new W(n,1))}else Je(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},ji=class extends Ir{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Fn(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mi=new $t,Ni=new Vr,Pi=new Sr,Fi=new U,Ii=class extends Dn{constructor(e=new Ar,t=new ji){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pi.copy(n.boundingSphere),Pi.applyMatrix4(r),Pi.radius+=i,e.ray.intersectsSphere(Pi)===!1)return;Mi.copy(r).invert(),Ni.copy(e.ray).applyMatrix4(Mi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Fi.fromBufferAttribute(l,n),Li(Fi,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Fi.fromBufferAttribute(l,a),Li(Fi,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Li(e,t,n,r,i,a,o){let s=Ni.distanceSqToPoint(e);if(s<n){let n=new U;Ni.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ri=class extends qt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zi=class extends qt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bi=class extends qt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ut(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Vi=class extends Bi{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Hi=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ui=class e extends Ar{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new W(c,3)),this.setAttribute(`normal`,new W(l,3)),this.setAttribute(`uv`,new W(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Wi=class e extends Ar{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new Ot;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new W(a,3)),this.setAttribute(`normal`,new W(o,3)),this.setAttribute(`uv`,new W(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Gi=class e extends Ar{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new W(u,3)),this.setAttribute(`normal`,new W(d,3)),this.setAttribute(`uv`,new W(f,2));function _(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new Ot,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ki=class e extends Ar{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new W(i,3)),this.setAttribute(`normal`,new W(i.slice(),3)),this.setAttribute(`uv`,new W(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new U,t=new U,n=new U,r=new U,o=new Ot,s=new Ot,c=new Ot;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},qi=class e extends Ar{constructor(e=[new Ot(0,-.5),new Ot(.5,0),new Ot(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=at(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new U,d=new Ot,f=new U,p=new U,m=new U,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new W(a,3)),this.setAttribute(`uv`,new W(o,2)),this.setAttribute(`normal`,new W(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Ji=class e extends Ki{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Yi=class e extends Ar{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Xi=class e extends Ar{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new Ot;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new W(s,3)),this.setAttribute(`normal`,new W(c,3)),this.setAttribute(`uv`,new W(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Zi=class e extends Ar{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new W(c,3)),this.setAttribute(`normal`,new W(l,3)),this.setAttribute(`uv`,new W(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Qi(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ea(i))i.isRenderTargetTexture?(Je(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ea(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function $i(e){let t={};for(let n=0;n<e.length;n++){let r=Qi(e[n]);for(let e in r)t[e]=r[e]}return t}function ea(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ta(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function na(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Lt.workingColorSpace}var ra={clone:Qi,merge:$i},ia=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,aa=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oa=class extends Ir{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ia,this.fragmentShader=aa,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qi(e.uniforms),this.uniformsGroups=ta(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Fn().setHex(r.value);break;case`v2`:this.uniforms[n].value=new Ot().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Jt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Mt().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new $t().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},sa=class extends oa{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ca=class extends Ir{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Fn(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},la=class extends Ir{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new Fn(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ua=class extends Ir{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Me,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},da=class extends Ir{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fa(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function pa(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ma=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ha=class extends ma{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ae,endingEnd:Ae}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case je:i=e,o=2*t-n;break;case H:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case je:a=e,s=2*n-t;break;case H:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ga=class extends ma{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},_a=class extends ma{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},va=class extends ma{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=xa(n,t,g,y,r);i[p]=ya(x,o,_,b,m)}return i}};function ya(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ba(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function xa(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ya(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ba(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Sa=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=fa(t,this.TimeBufferType),this.values=fa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fa(e.times,Array),values:fa(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),pa(e.settings)&&(n.settings={inTangents:fa(e.settings.inTangents,Array),outTangents:fa(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new va(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case De:t=this.InterpolantFactoryMethodDiscrete;break;case Oe:t=this.InterpolantFactoryMethodLinear;break;case V:t=this.InterpolantFactoryMethodSmooth;break;case ke:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return Je(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return De;case this.InterpolantFactoryMethodLinear:return Oe;case this.InterpolantFactoryMethodSmooth:return V;case this.InterpolantFactoryMethodBezier:return ke}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;pa(this.settings)&&(Ca(this.settings.inTangents,e),Ca(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;pa(this.settings)&&(wa(this.settings.inTangents,e),wa(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(Ye(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){Ye(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){Ye(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&He(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){Ye(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===V,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,pa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ca(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function wa(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Sa.prototype.ValueTypeName=``,Sa.prototype.TimeBufferType=Float32Array,Sa.prototype.ValueBufferType=Float32Array,Sa.prototype.DefaultInterpolation=Oe;var Ta=class extends Sa{constructor(e,t,n){super(e,t,n)}};Ta.prototype.ValueTypeName=`bool`,Ta.prototype.ValueBufferType=Array,Ta.prototype.DefaultInterpolation=De,Ta.prototype.InterpolantFactoryMethodLinear=void 0,Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends Sa{constructor(e,t,n,r){super(e,t,n,r)}};Ea.prototype.ValueTypeName=`color`;var Da=class extends Sa{constructor(e,t,n,r){super(e,t,n,r)}};Da.prototype.ValueTypeName=`number`;var Oa=class extends ma{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)kt.slerpFlat(i,0,a,c-o,a,c,s);return i}},ka=class extends Sa{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Oa(this.times,this.values,this.getValueSize(),e)}};ka.prototype.ValueTypeName=`quaternion`,ka.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends Sa{constructor(e,t,n){super(e,t,n)}};Aa.prototype.ValueTypeName=`string`,Aa.prototype.ValueBufferType=Array,Aa.prototype.DefaultInterpolation=De,Aa.prototype.InterpolantFactoryMethodLinear=void 0,Aa.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends Sa{constructor(e,t,n,r){super(e,t,n,r)}};ja.prototype.ValueTypeName=`vector`;var Ma=class extends Dn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Fn(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Na=class extends Ma{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fn(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Pa=new $t,Fa=new U,Ia=new U,La=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hi,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Fa.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fa),Ia.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ia),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Pa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Pa,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Pa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ra=new U,za=new kt,Ba=new U,Va=class extends Dn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Be,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ra,za,Ba),Ba.x===1&&Ba.y===1&&Ba.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,za,Ba.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ra,za,Ba),Ba.x===1&&Ba.y===1&&Ba.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,za,Ba.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ha=new U,Ua=new Ot,Wa=new Ot,Ga=class extends Va{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rt*2*Math.atan(Math.tan(nt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ha.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ha.x,Ha.y).multiplyScalar(-e/Ha.z),Ha.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ha.x,Ha.y).multiplyScalar(-e/Ha.z)}getViewSize(e,t){return this.getViewBounds(e,Ua,Wa),t.subVectors(Wa,Ua)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ka=class extends La{constructor(){super(new Ga(90,1,.5,500)),this.isPointLightShadow=!0}},qa=class extends Ma{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Ka}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ja=class extends Va{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ya=class extends La{constructor(){super(new Ja(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xa=class extends Ma{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.shadow=new Ya}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Za=class extends Ma{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},Qa=-90,$a=1,eo=class extends Dn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ga(Qa,$a,e,t);r.layers=this.layers,this.add(r);let i=new Ga(Qa,$a,e,t);i.layers=this.layers,this.add(i);let a=new Ga(Qa,$a,e,t);a.layers=this.layers,this.add(a);let o=new Ga(Qa,$a,e,t);o.layers=this.layers,this.add(o);let s=new Ga(Qa,$a,e,t);s.layers=this.layers,this.add(s);let c=new Ga(Qa,$a,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},to=class extends Ga{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},no=`\\[\\]\\.:\\/`,ro=RegExp(`[\\[\\]\\.:\\/]`,`g`),io=`[^\\[\\]\\.:\\/]`,ao=`[^`+no.replace(`\\.`,``)+`]`,oo=`((?:WC+[\\/:])*)`.replace(`WC`,io),so=`(WCOD+)?`.replace(`WCOD`,ao),co=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,io),lo=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,io),uo=RegExp(`^`+oo+so+co+lo+`$`),fo=[`material`,`materials`,`bones`,`map`],po=class{constructor(e,t,n){let r=n||mo.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mo=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ro,``)}static parseTrackName(e){let t=uo.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);fo.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Je(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){Ye(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){Ye(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){Ye(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){Ye(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){Ye(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){Ye(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){Ye(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){Ye(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){Ye(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){Ye(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mo.Composite=po,mo.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},mo.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},mo.prototype.GetterByBindingType=[mo.prototype._getValue_direct,mo.prototype._getValue_array,mo.prototype._getValue_arrayElement,mo.prototype._getValue_toArray],mo.prototype.SetterByBindingTypeAndVersioning=[[mo.prototype._setValue_direct,mo.prototype._setValue_direct_setNeedsUpdate,mo.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mo.prototype._setValue_array,mo.prototype._setValue_array_setNeedsUpdate,mo.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mo.prototype._setValue_arrayElement,mo.prototype._setValue_arrayElement_setNeedsUpdate,mo.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mo.prototype._setValue_fromArray,mo.prototype._setValue_fromArray_setNeedsUpdate,mo.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function ho(e,t,n,r){let i=go(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case j:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case L:case te:return Math.max(e,16)*Math.max(t,8)/4;case I:case ee:return Math.max(e,8)*Math.max(t,8)/2;case ne:case R:case z:case B:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case re:case ie:case ae:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case se:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ce:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case le:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ue:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case de:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case pe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case me:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ve:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ye:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case be:case xe:case Se:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ce:case we:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Te:case Ee:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function go(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?Je(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function _o(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function vo(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var yo={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},K={common:{diffuse:{value:new Fn(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fn(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Fn(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new Fn(0xffffff)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},bo={basic:{uniforms:$i([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:yo.meshbasic_vert,fragmentShader:yo.meshbasic_frag},lambert:{uniforms:$i([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new Fn(0)},envMapIntensity:{value:1}}]),vertexShader:yo.meshlambert_vert,fragmentShader:yo.meshlambert_frag},phong:{uniforms:$i([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new Fn(0)},specular:{value:new Fn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yo.meshphong_vert,fragmentShader:yo.meshphong_frag},standard:{uniforms:$i([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new Fn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yo.meshphysical_vert,fragmentShader:yo.meshphysical_frag},toon:{uniforms:$i([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new Fn(0)}}]),vertexShader:yo.meshtoon_vert,fragmentShader:yo.meshtoon_frag},matcap:{uniforms:$i([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:yo.meshmatcap_vert,fragmentShader:yo.meshmatcap_frag},points:{uniforms:$i([K.points,K.fog]),vertexShader:yo.points_vert,fragmentShader:yo.points_frag},dashed:{uniforms:$i([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yo.linedashed_vert,fragmentShader:yo.linedashed_frag},depth:{uniforms:$i([K.common,K.displacementmap]),vertexShader:yo.depth_vert,fragmentShader:yo.depth_frag},normal:{uniforms:$i([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:yo.meshnormal_vert,fragmentShader:yo.meshnormal_frag},sprite:{uniforms:$i([K.sprite,K.fog]),vertexShader:yo.sprite_vert,fragmentShader:yo.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yo.background_vert,fragmentShader:yo.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:yo.backgroundCube_vert,fragmentShader:yo.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yo.cube_vert,fragmentShader:yo.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yo.equirect_vert,fragmentShader:yo.equirect_frag},distance:{uniforms:$i([K.common,K.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yo.distance_vert,fragmentShader:yo.distance_frag},shadow:{uniforms:$i([K.lights,K.fog,{color:{value:new Fn(0)},opacity:{value:1}}]),vertexShader:yo.shadow_vert,fragmentShader:yo.shadow_frag}};bo.physical={uniforms:$i([bo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new Fn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new Fn(0)},specularColor:{value:new Fn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:yo.meshphysical_vert,fragmentShader:yo.meshphysical_frag};var xo={r:0,b:0,g:0},So=new $t,Co=new Mt;Co.set(-1,0,0,0,1,0,0,0,1);function wo(e,t,n,r,i,a){let o=new Fn(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new G(new Ui(1,1,1),new oa({name:`BackgroundCubeMaterial`,uniforms:Qi(bo.backgroundCube.uniforms),vertexShader:bo.backgroundCube.vertexShader,fragmentShader:bo.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(So.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Co),l.material.toneMapped=Lt.getTransfer(i.colorSpace)!==Ie,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new G(new Yi(2,2),new oa({name:`BackgroundMaterial`,uniforms:Qi(bo.background.uniforms),vertexShader:bo.background.vertexShader,fragmentShader:bo.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Lt.getTransfer(i.colorSpace)!==Ie,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(xo,na(e)),n.buffers.color.setClear(xo.r,xo.g,xo.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function To(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Eo(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Do(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(Je(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&Je(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&Je(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Oo(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Pr,s=new Mt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ko=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ri(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ui(5,5,5),i=new oa({name:`CubemapFromEquirect`,uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new G(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new eo(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Ao=256,jo=3,Mo=20,No=256,Po=16,Fo=3,Io=new U,Lo=new Fn,Ro=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new eo(1,10,null),this._boxMesh=new G(new Ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Io}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Lo));let h=new eo(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Go(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ao,St(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Ao:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=zo(e,!1,!1),n=Math.log2(e)-jo;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zo(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Go()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wo()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Vo(),this._integrationMaterial=Ho());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Po);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Fo)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(No*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Uo());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function zo(e,t,n){return new ko(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:Pe,depthBuffer:n})}function Bo(e,t,n){return new oa({name:e,uniforms:t,vertexShader:yo.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Vo(){return Bo(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${No}u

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
	`)}function Ho(){return Bo(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Po}},`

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
	`)}function Uo(){return Bo(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Mo}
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
	`)}function Wo(){return Bo(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Go(){return Bo(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ko(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ko(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Ro(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Ro(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function qo(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Xe(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Jo(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?vr:_r)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Yo(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Xo(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Ye(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Zo(e,t,n){let r=new WeakMap,i=new Jt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new Zt(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new Ot(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Qo(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var $o={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function es(e,t,n,r,i,a){let o=new Xt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Ar;u.setAttribute(`position`,new W([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new W([0,2,0,0,2,0],2));let d=new sa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new G(u,d),p=new Ja(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Xt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new Xt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Bi(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Lt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=$o[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var ts=new qt,ns=new Bi(1,1),rs=new Vi(1),is=new Zt,as=new Qt,os=new Ri,ss=[],cs=[],ls=new Float32Array(16),us=new Float32Array(9),ds=new Float32Array(4);function fs(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ss[i];if(a===void 0&&(a=new Float32Array(i),ss[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ps(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ms(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function hs(e,t){let n=cs[t];n===void 0&&(n=new Int32Array(t),cs[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function gs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function _s(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ps(n,t))return;e.uniform2fv(this.addr,t),ms(n,t)}}function vs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ps(n,t))return;e.uniform3fv(this.addr,t),ms(n,t)}}function ys(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ps(n,t))return;e.uniform4fv(this.addr,t),ms(n,t)}}function bs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ps(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ms(n,t)}else{if(ps(n,r))return;ds.set(r),e.uniformMatrix2fv(this.addr,!1,ds),ms(n,r)}}function xs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ps(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ms(n,t)}else{if(ps(n,r))return;us.set(r),e.uniformMatrix3fv(this.addr,!1,us),ms(n,r)}}function Ss(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ps(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ms(n,t)}else{if(ps(n,r))return;ls.set(r),e.uniformMatrix4fv(this.addr,!1,ls),ms(n,r)}}function Cs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ws(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ps(n,t))return;e.uniform2iv(this.addr,t),ms(n,t)}}function Ts(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ps(n,t))return;e.uniform3iv(this.addr,t),ms(n,t)}}function Es(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ps(n,t))return;e.uniform4iv(this.addr,t),ms(n,t)}}function Ds(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Os(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ps(n,t))return;e.uniform2uiv(this.addr,t),ms(n,t)}}function ks(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ps(n,t))return;e.uniform3uiv(this.addr,t),ms(n,t)}}function As(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ps(n,t))return;e.uniform4uiv(this.addr,t),ms(n,t)}}function js(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Ms(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?js(ns):ts,n.setTexture2D(t||a,i)}function Ns(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||as,i)}function Ps(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?js(rs):os,n.setTextureCube(t||a,i)}function Fs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||is,i)}function Is(e){switch(e){case 5126:return gs;case 35664:return _s;case 35665:return vs;case 35666:return ys;case 35674:return bs;case 35675:return xs;case 35676:return Ss;case 5124:case 35670:return Cs;case 35667:case 35671:return ws;case 35668:case 35672:return Ts;case 35669:case 35673:return Es;case 5125:return Ds;case 36294:return Os;case 36295:return ks;case 36296:return As;case 35678:case 36198:case 36298:case 36306:case 35682:return Ms;case 35679:case 36299:case 36307:return Ns;case 35680:case 36300:case 36308:case 36293:return Ps;case 36289:case 36303:case 36311:case 36292:return Fs}}function Ls(e,t){e.uniform1fv(this.addr,t)}function Rs(e,t){let n=fs(t,this.size,2);e.uniform2fv(this.addr,n)}function zs(e,t){let n=fs(t,this.size,3);e.uniform3fv(this.addr,n)}function Bs(e,t){let n=fs(t,this.size,4);e.uniform4fv(this.addr,n)}function Vs(e,t){let n=fs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Hs(e,t){let n=fs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Us(e,t){let n=fs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ws(e,t){e.uniform1iv(this.addr,t)}function Gs(e,t){e.uniform2iv(this.addr,t)}function Ks(e,t){e.uniform3iv(this.addr,t)}function qs(e,t){e.uniform4iv(this.addr,t)}function Js(e,t){e.uniform1uiv(this.addr,t)}function Ys(e,t){e.uniform2uiv(this.addr,t)}function Xs(e,t){e.uniform3uiv(this.addr,t)}function Zs(e,t){e.uniform4uiv(this.addr,t)}function Qs(e,t,n){let r=this.cache,i=t.length,a=hs(n,i);ps(r,a)||(e.uniform1iv(this.addr,a),ms(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?js(ns):ts;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function $s(e,t,n){let r=this.cache,i=t.length,a=hs(n,i);ps(r,a)||(e.uniform1iv(this.addr,a),ms(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||as,a[e])}function ec(e,t,n){let r=this.cache,i=t.length,a=hs(n,i);ps(r,a)||(e.uniform1iv(this.addr,a),ms(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?js(rs):os;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function tc(e,t,n){let r=this.cache,i=t.length,a=hs(n,i);ps(r,a)||(e.uniform1iv(this.addr,a),ms(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||is,a[e])}function nc(e){switch(e){case 5126:return Ls;case 35664:return Rs;case 35665:return zs;case 35666:return Bs;case 35674:return Vs;case 35675:return Hs;case 35676:return Us;case 5124:case 35670:return Ws;case 35667:case 35671:return Gs;case 35668:case 35672:return Ks;case 35669:case 35673:return qs;case 5125:return Js;case 36294:return Ys;case 36295:return Xs;case 36296:return Zs;case 35678:case 36198:case 36298:case 36306:case 35682:return Qs;case 35679:case 36299:case 36307:return $s;case 35680:case 36300:case 36308:case 36293:return ec;case 36289:case 36303:case 36311:case 36292:return tc}}var rc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Is(t.type)}},ic=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nc(t.type)}},ac=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},oc=/(\w+)(\])?(\[|\.)?/g;function sc(e,t){e.seq.push(t),e.map[t.id]=t}function cc(e,t,n){let r=e.name,i=r.length;for(oc.lastIndex=0;;){let a=oc.exec(r),o=oc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){sc(n,l===void 0?new rc(s,e,t):new ic(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ac(s),sc(n,e)),n=e}}}var lc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);cc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function uc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var dc=37297,fc=0;function pc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var mc=new Mt;function hc(e){Lt._getMatrix(mc,Lt.workingColorSpace,e);let t=`mat3( ${mc.elements.map(e=>e.toFixed(4))} )`;switch(Lt.getTransfer(e)){case Fe:return[t,`LinearTransferOETF`];case Ie:return[t,`sRGBTransferOETF`];default:return Je(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function gc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+pc(e.getShaderSource(t),r)}return i}function _c(e,t){let n=hc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var vc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function yc(e,t){let n=vc[t];return n===void 0?(Je(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var bc=new U;function xc(){return Lt.getLuminanceCoefficients(bc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${bc.x.toFixed(4)}, ${bc.y.toFixed(4)}, ${bc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Sc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Tc).join(`
`)}function Cc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function wc(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Tc(e){return e!==``}function Ec(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Dc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Oc=/^[ \t]*#include +<([\w\d./]+)>/gm;function kc(e){return e.replace(Oc,Ac)}function Ac(e,t){let n=yo[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return kc(n)}var jc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mc(e){return e.replace(jc,Nc)}function Nc(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Pc(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Fc={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Ic(e){return Fc[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Lc={302:`ENVMAP_MODE_REFRACTION`};function Rc(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Lc[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var zc={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Bc(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:zc[e.combine]||`ENVMAP_BLENDING_NONE`}function Vc(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Ic(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Rc(n),d=Bc(n),f=Sc(n),p=Cc(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Tc).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Tc).join(`
`),g.length>0&&(g+=`
`)):(h=[Pc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Tc).join(`
`),g=[Pc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:yo.tonemapping_pars_fragment,n.toneMapping===0?``:yc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,yo.colorspace_pars_fragment,_c(`linearToOutputTexel`,n.outputColorSpace),xc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Tc).join(`
`)),o=kc(o),o=Ec(o,n),o=Dc(o,n),s=kc(s),s=Ec(s,n),s=Dc(s,n),o=Mc(o),s=Mc(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=uc(i,i.VERTEX_SHADER,v),x=uc(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=gc(i,b,`vertex`),n=gc(i,x,`fragment`);Ye(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Je(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new lc(i,m),w=wc(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,dc)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=fc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Hc=0,Uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wc(e),t.set(e,n)),n}},Wc=class{constructor(e){this.id=Hc++,this.code=e,this.usedTimes=0}};function Gc(e){return e===1030||e===37490||e===36285}function Kc(e,t,n,r,i,a){let o=new dn,s=new Uc,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&Je(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=bo[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!b,L=I&&b.isPMREMTexture===!0,ee=!!i.aoMap,te=!!i.lightMap,ne=!!i.bumpMap&&i.wireframe===!1,R=!!i.normalMap,re=!!i.displacementMap,z=!!i.emissiveMap,B=!!i.metalnessMap,ie=!!i.roughnessMap,ae=i.anisotropy>0,oe=i.clearcoat>0,se=i.diffuseRoughness>0,ce=i.dispersion>0,le=i.retroreflectivity>0,ue=i.iridescence>0,de=i.sheen>0,fe=i.transmission>0,pe=ae&&!!i.anisotropyMap,me=oe&&!!i.clearcoatMap,he=oe&&!!i.clearcoatNormalMap,ge=oe&&!!i.clearcoatRoughnessMap,_e=se&&!!i.diffuseRoughnessMap,ve=ue&&!!i.iridescenceMap,ye=ue&&!!i.iridescenceThicknessMap,be=de&&!!i.sheenColorMap,xe=de&&!!i.sheenRoughnessMap,Se=!!i.specularMap,Ce=!!i.specularColorMap,we=!!i.specularIntensityMap,Te=fe&&!!i.transmissionMap,Ee=fe&&!!i.thicknessMap,De=!!i.gradientMap,Oe=!!i.alphaMap,V=i.alphaTest>0,ke=!!i.alphaHash,Ae=!!i.extensions,je=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(je=e.toneMapping);let H=L?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Me={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Lt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&b.mapping,envMapPMREM:L,envMapMaxLod:L?H.length-1:null,envMapSize:L?H[0].width:null,aoMap:ee,lightMap:te,bumpMap:ne,normalMap:R,displacementMap:re,emissiveMap:z,normalMapObjectSpace:R&&i.normalMapType===1,normalMapTangentSpace:R&&i.normalMapType===0,packedNormalMap:R&&i.normalMapType===0&&Gc(i.normalMap.format),metalnessMap:B,roughnessMap:ie,anisotropy:ae,anisotropyMap:pe,clearcoat:oe,clearcoatMap:me,clearcoatNormalMap:he,clearcoatRoughnessMap:ge,diffuseRoughness:se,diffuseRoughnessMap:_e,dispersion:ce,retroreflection:le,iridescence:ue,iridescenceMap:ve,iridescenceThicknessMap:ye,sheen:de,sheenColorMap:be,sheenRoughnessMap:xe,specularMap:Se,specularColorMap:Ce,specularIntensityMap:we,transmission:fe,transmissionMap:Te,thicknessMap:Ee,gradientMap:De,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Oe,alphaTest:V,alphaHash:ke,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ee&&p(i.aoMap.channel),lightMapUv:te&&p(i.lightMap.channel),bumpMapUv:ne&&p(i.bumpMap.channel),normalMapUv:R&&p(i.normalMap.channel),displacementMapUv:re&&p(i.displacementMap.channel),emissiveMapUv:z&&p(i.emissiveMap.channel),metalnessMapUv:B&&p(i.metalnessMap.channel),roughnessMapUv:ie&&p(i.roughnessMap.channel),anisotropyMapUv:pe&&p(i.anisotropyMap.channel),clearcoatMapUv:me&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:he&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ve&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:xe&&p(i.sheenRoughnessMap.channel),specularMapUv:Se&&p(i.specularMap.channel),specularColorMapUv:Ce&&p(i.specularColorMap.channel),specularIntensityMapUv:we&&p(i.specularIntensityMap.channel),transmissionMapUv:Te&&p(i.transmissionMap.channel),thicknessMapUv:Ee&&p(i.thicknessMap.channel),alphaMapUv:Oe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(R||ae),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||Oe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&R===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:je,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Lt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:z&&i.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ae&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ae&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=bo[t];n=ra.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Vc(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function qc(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Jc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Yc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Xc(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Jc),r.length>1&&r.sort(t||Yc),i.length>1&&i.sort(t||Yc)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Zc(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Xc,e.set(t,[i])):n>=r.length?(i=new Xc,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Qc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new Fn};break;case`SpotLight`:n={position:new U,direction:new U,color:new Fn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new Fn,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new Fn,groundColor:new Fn};break;case`RectAreaLight`:n={color:new Fn,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function $c(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var el=0;function tl(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function nl(e){let t=new Qc,n=$c(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new $t,o=new $t;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(tl);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=el++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function rl(e){let t=new nl(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function il(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new rl(e),t.set(n,[a])):r>=i.length?(a=new rl(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var al=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ol=`uniform sampler2D shadow_pass;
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
}`,sl=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],cl=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],ll=new $t,ul=new U,dl=new U;function fl(e,t,n){let i=new hi,a=new Ot,s=new Ot,c=new Jt,l=new ua,u=new da,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new oa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:al,fragmentShader:ol}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new Ar;y.setAttribute(`position`,new gr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new G(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(Je(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){Je(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){Je(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Xt(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Bi(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new ko(a.x),p.map.depthTexture=new Vi(a.x,m)):(p.map=new Xt(a.x,a.y),p.map.depthTexture=new Bi(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ul.setFromMatrixPosition(d.matrixWorld),e.position.copy(ul),dl.copy(e.position),dl.add(sl[t]),e.up.copy(cl[t]),e.lookAt(dl),e.updateMatrixWorld(),n.makeTranslation(-ul.x,-ul.y,-ul.z),ll.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(ll,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Xt(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function pl(e,t){function n(){let t=!1,n=new Jt,r=null,i=new Jt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?B(e.DEPTH_TEST):ie(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Qe[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?B(e.STENCIL_TEST):ie(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Fn(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let I=null,L={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new Jt().fromArray(ee),R=new Jt().fromArray(te);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let z={};z[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),z[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),z[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),B(e.DEPTH_TEST),o.setFunc(3),fe(!1),pe(1),B(e.CULL_FACE),ue(0);function B(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ie(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ae(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function oe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function se(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ie(e.BLEND),g=!1);else if(g===!1&&(B(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ye(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Ye(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Ye(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Ye(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ce[n],ce[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function de(t,n){t.side===2?ie(e.CULL_FACE):B(e.CULL_FACE);let r=t.side===1;n&&(r=!r),fe(r),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?B(e.SAMPLE_ALPHA_TO_COVERAGE):ie(e.SAMPLE_ALPHA_TO_COVERAGE)}function fe(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function pe(t){t===0?ie(e.CULL_FACE):(B(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function me(t){t!==k&&(N&&e.lineWidth(t),k=t)}function he(t,n,r){t?(B(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ie(e.POLYGON_OFFSET_FILL)}function ge(t){t?B(e.SCISSOR_TEST):ie(e.SCISSOR_TEST)}function _e(t){t===void 0&&(t=e.TEXTURE0+M-1),I!==t&&(e.activeTexture(t),I=t)}function ve(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+M-1:I);let i=L[r];i===void 0&&(i={type:void 0,texture:void 0},L[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||z[t]),i.type=t,i.texture=n)}function ye(){let t=L[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function be(){try{e.compressedTexImage2D(...arguments)}catch(e){Ye(`WebGLState:`,e)}}function xe(){try{e.compressedTexImage3D(...arguments)}catch(e){Ye(`WebGLState:`,e)}}function Se(){try{e.texSubImage2D(...arguments)}catch(e){Ye(`WebGLState:`,e)}}function Ce(){try{e.texSubImage3D(...arguments)}catch(e){Ye(`WebGLState:`,e)}}function we(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Ye(`WebGLState:`,e)}}function Te(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Ye(`WebGLState:`,e)}}function Ee(){try{e.texStorage2D(...arguments)}catch(e){Ye(`WebGLState:`,e)}}function De(){try{e.texStorage3D(...arguments)}catch(e){Ye(`WebGLState:`,e)}}function Oe(){try{e.texImage2D(...arguments)}catch(e){Ye(`WebGLState:`,e)}}function V(){try{e.texImage3D(...arguments)}catch(e){Ye(`WebGLState:`,e)}}function ke(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ae(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function je(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))}function H(t){R.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),R.copy(t))}function Me(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ne(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Pe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,L={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Fn(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ne.set(0,0,e.canvas.width,e.canvas.height),R.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:B,disable:ie,bindFramebuffer:ae,drawBuffers:oe,useProgram:se,setBlending:ue,setMaterial:de,setFlipSided:fe,setCullFace:pe,setLineWidth:me,setPolygonOffset:he,setScissorTest:ge,activeTexture:_e,bindTexture:ve,unbindTexture:ye,compressedTexImage2D:be,compressedTexImage3D:xe,texImage2D:Oe,texImage3D:V,pixelStorei:Ae,getParameter:ke,updateUBOMapping:Me,uniformBlockBinding:Ne,texStorage2D:Ee,texStorage3D:De,texSubImage2D:Se,texSubImage3D:Ce,compressedTexSubImage2D:we,compressedTexSubImage3D:Te,scissor:je,viewport:H,reset:Pe}}function ml(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new Ot,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):Ue(`canvas`)}function O(e,t,n){let r=1,i=Te(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Je(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Je(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function j(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function M(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];Je(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||Je(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?Fe:Lt.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function N(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,Je(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function P(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function F(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function I(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function L(e){te(e.target)}function ee(e){ne(e.target)}function te(e){e.removeEventListener(`dispose`,L),I(e),R(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ne(e){e.removeEventListener(`dispose`,ee),I(e),z(e)}function R(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&re(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function re(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function z(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&te(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let B=0;function ie(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ae(e,t){let n=f.get(e);if(e.isVideoTexture&&Ce(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)Je(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)Je(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function oe(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?he(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let se={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},ce={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},le={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function ue(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&Je(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,se[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,se[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,se[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,ce[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,ce[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,le[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function de(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,L),F(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=ie(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&re(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function fe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=fe(r.start,t.width,4),c=fe(n.start,t.width,4);r.start<=o+1&&s===c&&fe(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function me(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=de(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=Lt.getPrimaries(Lt.workingColorSpace),n=t.colorSpace===``?null:Lt.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=we(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=M(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);ue(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=P(t,e);if(t.isDepthTexture)u=N(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&pe(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=ho(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else Je(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?Je(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=ho(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=Te(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=Te(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function he(e,t,n){if(t.image.length!==6)return;let r=de(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=Lt.getPrimaries(Lt.workingColorSpace),o=t.colorSpace===``?null:Lt.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=we(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=M(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=P(t,h);ue(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=N(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?Je(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=Te(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ge(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=M(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),Se(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,xe(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function _e(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=N(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;Se(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,xe(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,xe(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=M(i.internalFormat,a,o,i.normalized,i.colorSpace);Se(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,xe(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,xe(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function ve(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?oe(t.depthTexture,0):ae(t.depthTexture,0);let o=i.__webglTexture,s=xe(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)Se(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)Se(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ye(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)ve(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?ve(t.__webglFramebuffer[0],e,0):ve(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),_e(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),_e(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let be=[];function xe(e){return Math.min(p.maxSamples,e.samples)}function Se(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Ce(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function we(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Lt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Je(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Ye(`WebGLTextures: Unsupported texture color space:`,n)),t}function Te(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=B;return e>=p.maxTextures&&Je(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),B+=1,e},this.resetTextureUnits=function(){B=0},this.getTextureUnits=function(){return B},this.setTextureUnits=function(e){B=e},this.setTexture2D=ae,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?me(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?me(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=oe,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&ge(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&ye(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,ee),F(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&Se(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=M(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=xe(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),_e(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),ue(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)ge(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else ge(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),ue(o,r),ge(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),ue(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)ge(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else ge(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&ye(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=j(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(Se(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(be.length=0,be.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&be.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,be))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Se,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ne(t):te(t))}C.clear(),b.clear()}}function hl(e,t){function n(n,r=``){let i,a=Lt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var gl=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_l=`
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

}`,vl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Hi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new oa({vertexShader:gl,fragmentShader:_l,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new Yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yl=class extends $e{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new vl,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new Ot,k=null,A=null,j=new Ga;j.viewport=new Jt;let M=new Ga;M.viewport=new Jt;let N=[j,M],P=new to,F=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new An,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new An,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new An,C[e]=t),t.getHandSpace()};function L(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,L),r.removeEventListener(`selectstart`,L),r.removeEventListener(`selectend`,L),r.removeEventListener(`squeeze`,L),r.removeEventListener(`squeezestart`,L),r.removeEventListener(`squeezeend`,L),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}F=null,I=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,B.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&Je(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&Je(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,L),r.addEventListener(`selectstart`,L),r.addEventListener(`selectend`,L),r.addEventListener(`squeeze`,L),r.addEventListener(`squeezestart`,L),r.addEventListener(`squeezeend`,L),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,te),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Xt(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Bi(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Xt(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),B.setContext(r),B.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(F!==P.near||I!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,I=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;ne(P,i);for(let e=0;e<a.length;e++)ne(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),R(e,P,i)};function R(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=rt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let re=null;function z(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new Ga,o.layers.enable(n),o.viewport=new Jt,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Hi,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let B=new _o;B.setAnimationLoop(z),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},bl=new $t,xl=new Mt;xl.set(-1,0,0,0,1,0,0,0,1);function Sl(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,na(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(bl.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(xl),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Cl(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?Je(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):Je(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var wl=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Tl=null;function El(){return Tl===null&&(Tl=new ni(wl,16,16,k,g),Tl.name=`DFG_LUT`,Tl.minFilter=o,Tl.magFilter=o,Tl.wrapS=t,Tl.wrapT=t,Tl.generateMipmaps=!1,Tl.needsUpdate=!0),Tl}var Dl=class{constructor(e={}){let{canvas:t=We(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([j,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,M=null,N=[],P=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,L=!1,ee=null,te=null,ne=null,R=null;this._outputColorSpace=Ne;let re=0,z=0,B=null,ie=-1,ae=null,oe=new Jt,se=new Jt,ce=null,le=new Fn(0),ue=0,de=t.width,fe=t.height,pe=1,me=null,he=null,ge=new Jt(0,0,de,fe),_e=new Jt(0,0,de,fe),ve=!1,ye=new hi,be=new _i,xe=!1,Se=!1,Ce=new $t,we=new U,Te=new Jt,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function Oe(){return B===null?pe:1}let V=n;function ke(e,n){return t.getContext(e,n)}let Ae,je,H,Me,Pe,Fe,Ie,Le,Re,ze,Ve,He,Ue,Ge,qe,Xe,Qe,$e,et,tt,nt,rt,it;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,st,!1),t.addEventListener(`webglcontextrestored`,ct,!1),t.addEventListener(`webglcontextcreationerror`,lt,!1),V===null){let t=`webgl2`;if(V=ke(t,e),V===null)throw ke(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}at()}catch(e){throw t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,lt,!1),Ye(`WebGLRenderer: `+e.message),e}function at(){Ae=new qo(V),Ae.init(),nt=new hl(V,Ae),je=new Do(V,Ae,e,nt),H=new pl(V,Ae),je.reversedDepthBuffer&&h&&H.buffers.depth.setReversed(!0),te=V.createFramebuffer(),ne=V.createFramebuffer(),R=V.createFramebuffer(),Me=new Xo(V),Pe=new qc,Fe=new ml(V,Ae,H,Pe,je,nt,Me),Ie=new Ko(I),Le=new vo(V),rt=new To(V,Le),Re=new Jo(V,Le,Me,rt),ze=new Qo(V,Re,Le,rt,Me),$e=new Zo(V,je,Fe),qe=new Oo(Pe),Ve=new Kc(I,Ie,Ae,je,rt,qe),He=new Sl(I,Pe),Ue=new Zc,Ge=new il(Ae),Qe=new wo(I,Ie,H,ze,x,s),Xe=new fl(I,ze,je),it=new Cl(V,Me,je,H),et=new Eo(V,Ae,Me),tt=new Yo(V,Ae,Me),Me.programs=Ve.programs,I.capabilities=je,I.extensions=Ae,I.properties=Pe,I.renderLists=Ue,I.shadowMap=Xe,I.state=H,I.info=Me}S!==1009&&(F=new es(S,t.width,t.height,o,r,i));let ot=new yl(I,V);this.xr=ot,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let e=Ae.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ae.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(e){e!==void 0&&(pe=e,this.setSize(de,fe,!1))},this.getSize=function(e){return e.set(de,fe)},this.setSize=function(e,n,r=!0){ot.isPresenting?Je(`WebGLRenderer: Can't change size while VR device is presenting.`):(de=e,fe=n,t.width=Math.floor(e*pe),t.height=Math.floor(n*pe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(de*pe,fe*pe).floor()},this.setDrawingBufferSize=function(e,n,r){de=e,fe=n,pe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)Ye(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Je(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}F.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(oe)},this.getViewport=function(e){return e.copy(ge)},this.setViewport=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),H.viewport(oe.copy(ge).multiplyScalar(Oe()).round())},this.getScissor=function(e){return e.copy(_e)},this.setScissor=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),H.scissor(se.copy(_e).multiplyScalar(Oe()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(e){H.setScissorTest(ve=e)},this.setOpaqueSort=function(e){me=e},this.setTransparentSort=function(e){he=e},this.getClearColor=function(e){return e.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(B!==null){let t=B.texture.format;e=C.has(t)}if(e){let e=B.texture.type,t=w.has(e),n=Qe.getClearColor(),r=Qe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,V.clearBufferuiv(V.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,V.clearBufferiv(V.COLOR,0,E))}else r|=V.COLOR_BUFFER_BIT}t&&(r|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&V.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ee=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,lt,!1),Qe.dispose(),Ue.dispose(),Ge.dispose(),Fe.dispose(),Pe.dispose(),Ie.dispose(),ze.dispose(),Re.dispose(),rt.dispose(),it.dispose(),Ve.dispose(),ot.dispose(),ot.removeEventListener(`sessionstart`,gt),ot.removeEventListener(`sessionend`,_t),vt.stop()};function st(e){e.preventDefault(),Ke(`WebGLRenderer: Context Lost.`),L=!0}function ct(){Ke(`WebGLRenderer: Context Restored.`),L=!1;let e=Me.autoReset,t=Xe.enabled,n=Xe.autoUpdate,r=Xe.needsUpdate,i=Xe.type;at(),Me.autoReset=e,Xe.enabled=t,Xe.autoUpdate=n,Xe.needsUpdate=r,Xe.type=i}function lt(e){Ye(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ut(e){let t=e.target;t.removeEventListener(`dispose`,ut),dt(t)}function dt(e){ft(e),Pe.remove(e)}function ft(e){let t=Pe.get(e).programs;t!==void 0&&(t.forEach(function(e){Ve.releaseProgram(e)}),e.isShaderMaterial&&Ve.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ee);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=kt(e,t,n,r,i);H.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Re.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rt.setup(i,r,s,n,c);let h,g=et;if(c!==null&&(h=Le.get(c),g=tt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(H.setLineWidth(r.wireframeLinewidth*Oe()),g.setMode(V.LINES)):g.setMode(V.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),H.setLineWidth(e*Oe()),i.isLineSegments?g.setMode(V.LINES):i.isLineLoop?g.setMode(V.LINE_LOOP):g.setMode(V.LINE_STRIP)}else i.isPoints?g.setMode(V.POINTS):i.isSprite&&g.setMode(V.TRIANGLES);if(i.isBatchedMesh){if(Ae.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Le.get(c).bytesPerElement:1,o=Pe.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(V,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pt(e,t,n,r){ee!==null&&e.isNodeMaterial&&ee.setObject(r,e),xe===!0&&qe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tt(e,t,r),e.side=0,e.needsUpdate=!0,Tt(e,t,r),e.side=2):Tt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ee!==null&&ee.renderStart(e,t,n),M=Ge.get(n),M.init(t),P.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),ee!==null&&ee.updateLights(M.state.lightsArray),Se=this.localClippingEnabled,xe=qe.init(this.clippingPlanes,Se),xe===!0&&qe.setGlobalState(this.clippingPlanes,t),ee!==null&&Xe.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pt(o,n,t,e),r.add(o)}else pt(i,n,t,e),r.add(i)}}),M=P.pop(),ee!==null&&ee.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Pe.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ae.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mt=null;function ht(e){mt&&mt(e)}function gt(){vt.stop()}function _t(){vt.start()}let vt=new _o;vt.setAnimationLoop(ht),typeof self<`u`&&vt.setContext(self),this.setAnimationLoop=function(e){mt=e,ot.setAnimationLoop(e),e===null?vt.stop():vt.start()},ot.addEventListener(`sessionstart`,gt),ot.addEventListener(`sessionend`,_t),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Ye(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(L===!0)return;ee!==null&&ee.renderStart(e,t);let n=ot.enabled===!0&&ot.isPresenting===!0,r=F!==null&&(B===null||n)&&F.begin(I,B);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(t),t=ot.getCamera()),e.isScene===!0&&e.onBeforeRender(I,e,t,B),M=Ge.get(e,P.length),M.init(t),M.state.textureUnits=Fe.getTextureUnits(),P.push(M),Ce.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?be.setFromArrayCamera(t):ye.setFromProjectionMatrix(Ce,Be,t.reversedDepth),Se=this.localClippingEnabled,xe=qe.init(this.clippingPlanes,Se),k=Ue.get(e,N.length),k.init(),N.push(k),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let e=I.xr.getDepthSensingMesh();e!==null&&yt(e,t,-1/0,I.sortObjects)}yt(e,t,0,I.sortObjects),k.finish(),ee!==null&&ee.updateLights(M.state.lightsArray),I.sortObjects===!0&&k.sort(me,he),De=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,De&&Qe.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),xe===!0&&qe.beginShadows();let i=M.state.shadowsArray;if(Xe.render(i,e,t),xe===!0&&qe.endShadows(),(r&&F.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)xt(n,r,e,i[t]);De&&Qe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bt(k,e,n,n.viewport)}}else r.length>0&&xt(n,r,e,t),De&&Qe.render(e),bt(k,e,t)}B!==null&&z===0&&(Fe.updateMultisampleRenderTarget(B),Fe.updateRenderTargetMipmap(B)),r&&F.end(I),e.isScene===!0&&e.onAfterRender(I,e,t),rt.resetDefaultState(),ie=-1,ae=null,P.pop(),P.length>0?(M=P[P.length-1],Fe.setTextureUnits(M.state.textureUnits),xe===!0&&qe.setGlobalState(I.clippingPlanes,M.state.camera)):M=null,N.pop(),k=N.length>0?N[N.length-1]:null,ee!==null&&ee.renderEnd()};function yt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?be:ye;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Te.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ce);let i=ze.update(e),a=e.material;a.visible&&k.push(e,i,a,n,Te.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?be:ye;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ze.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Te.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Te.copy(e.boundingSphere.center)),Te.applyMatrix4(e.matrixWorld).applyMatrix4(Ce)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,Te.z,s,t)}}else a.visible&&k.push(e,i,a,n,Te.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yt(i[e],t,n,r)}function bt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),xe===!0&&qe.setGlobalState(I.clippingPlanes,n),r&&H.viewport(oe.copy(r)),i.length>0&&St(i,t,n),a.length>0&&St(a,t,n),o.length>0&&St(o,t,n),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function xt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=Ae.has(`EXT_color_buffer_half_float`)||Ae.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new Xt(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,je.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Lt.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||oe;a.setSize(o.z*I.transmissionResolutionScale,o.w*I.transmissionResolutionScale);let s=I.getRenderTarget(),u=I.getActiveCubeFace(),d=I.getActiveMipmapLevel();I.setRenderTarget(a),I.getClearColor(le),ue=I.getClearAlpha(),ue<1&&I.setClearColor(0xffffff,.5),I.clear(),De&&Qe.render(n);let f=I.toneMapping;I.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),xe===!0&&qe.setGlobalState(I.clippingPlanes,r),St(e,n,r),Fe.updateMultisampleRenderTarget(a),Fe.updateRenderTargetMipmap(a),Ae.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Ct(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Fe.updateMultisampleRenderTarget(a),Fe.updateRenderTargetMipmap(a))}I.setRenderTarget(s,u,d),I.setClearColor(le,ue),p!==void 0&&(r.viewport=p),I.toneMapping=f}function St(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Ct(o,t,n,s,l,c)}}function Ct(e,t,n,r,i,a){ee!==null&&i.isNodeMaterial&&ee.setObject(e,i),e.onBeforeRender(I,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(I,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=2):I.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(I,t,n,r,i,a)}function wt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tt(e,t,n){t.isScene!==!0&&(t=Ee);let r=Pe.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=Ve.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=Ve.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ie.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ut),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ot(e,s),d}else s.uniforms=Ve.getUniforms(e),ee!==null&&e.isNodeMaterial&&ee.build(e,n,s),e.onBeforeCompile(s,I),d=Ve.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=qe.uniform),Ot(e,s),r.needsLights=jt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wt(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Et(e,t,n,r,i){let a=Pe.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Dt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=lc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ot(e,t){let n=Pe.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function kt(e,t,n,r,i){t.isScene!==!0&&(t=Ee),Fe.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=B===null?I.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Lt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ie.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(h=I.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Pe.get(r),y=M.state.lights;if(xe===!0&&(Se===!0||e!==ae)){let t=e===ae&&r.id===ie;qe.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==qe.numPlanes||v.numIntersection!==qe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===wt(M.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Et(r,t,i,s,h):Tt(r,t,i),ee&&r.isNodeMaterial&&ee.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(H.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==ie&&(ie=r.id,w=!0),C||ae!==e){H.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(V,`projectionMatrix`,e.projectionMatrix),E.setValue(V,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(V,we.setFromMatrixPosition(e.matrixWorld)),je.logarithmicDepthBuffer&&E.setValue(V,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(V,`isOrthographic`,e.isOrthographicCamera===!0),ae!==e&&(ae=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(V,`sunShadowMap`,y.state.sunShadowMap,Fe),y.state.directionalShadowMap.length>0&&E.setValue(V,`directionalShadowMap`,y.state.directionalShadowMap,Fe),y.state.spotShadowMap.length>0&&E.setValue(V,`spotShadowMap`,y.state.spotShadowMap,Fe),y.state.pointShadowMap.length>0&&E.setValue(V,`pointShadowMap`,y.state.pointShadowMap,Fe)),i.isSkinnedMesh){E.setOptional(V,i,`bindMatrix`),E.setOptional(V,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(V,`boneTexture`,e.boneTexture,Fe))}i.isBatchedMesh&&(E.setOptional(V,i,`batchingTexture`),E.setValue(V,`batchingTexture`,i._matricesTexture,Fe),E.setOptional(V,i,`batchingIdTexture`),E.setValue(V,`batchingIdTexture`,i._indirectTexture,Fe),E.setOptional(V,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(V,`batchingColorTexture`,i._colorsTexture,Fe));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&$e.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(V,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=El()),w){if(E.setValue(V,`toneMappingExposure`,I.toneMappingExposure),v.needsLights&&At(O,T),a&&r.fog===!0&&He.refreshFogUniforms(O,a),He.refreshMaterialUniforms(O,r,pe,fe,M.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}lc.upload(V,Dt(v),O,Fe)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(lc.upload(V,Dt(v),O,Fe),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(V,`center`,i.center),E.setValue(V,`modelViewMatrix`,i.modelViewMatrix),E.setValue(V,`normalMatrix`,i.normalMatrix),E.setValue(V,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];it.update(n,S),it.bind(n,S)}}return S}function At(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function jt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(e,t,n){let r=Pe.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Pe.get(e.texture).__webglTexture=t,Pe.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Pe.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){B=e,re=t,z=n;let r=null,i=!1,a=!1;if(e){let o=Pe.get(e);if(o.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(V.FRAMEBUFFER,o.__webglFramebuffer),oe.copy(e.viewport),se.copy(e.scissor),ce=e.scissorTest,H.viewport(oe),H.scissor(se),H.setScissorTest(ce),ie=-1;return}if(o.__webglFramebuffer===void 0)Fe.setupRenderTarget(e);else if(o.__hasExternalTextures)Fe.rebindTextures(e,Pe.get(e.texture).__webglTexture,Pe.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Pe.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Fe.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Pe.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Fe.useMultisampledRTT(e)===!1?Pe.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,oe.copy(e.viewport),se.copy(e.scissor),ce=e.scissorTest}else oe.copy(ge).multiplyScalar(pe).floor(),se.copy(_e).multiplyScalar(pe).floor(),ce=ve;if(n!==0&&(r=te),H.bindFramebuffer(V.FRAMEBUFFER,r)&&H.drawBuffers(e,r),H.viewport(oe),H.scissor(se),H.setScissorTest(ce),i){let r=Pe.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Pe.get(e.textures[t]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Pe.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,t.__webglTexture,n)}ie=-1};function Mt(e){let t=Pe.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=je.textureFormatReadable(e.format),t.__typeReadable=je.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Ye(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Pe.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){H.bindFramebuffer(V.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let u=Mt(o);if(u.__formatReadable===!1){Ye(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Ye(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&V.readPixels(t,n,r,i,nt.convert(c),nt.convert(l),a)}finally{let e=B===null?null:Pe.get(B).__webglFramebuffer;H.bindFramebuffer(V.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Pe.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){H.bindFramebuffer(V.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let d=Mt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,f),V.bufferData(V.PIXEL_PACK_BUFFER,a.byteLength,V.STREAM_READ),V.readPixels(t,n,r,i,nt.convert(l),nt.convert(u),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let p=B===null?null:Pe.get(B).__webglFramebuffer;H.bindFramebuffer(V.FRAMEBUFFER,p);let m=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Ze(V,m,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,f),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,a),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(f),V.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Fe.setTexture2D(e,0),V.copyTexSubImage2D(V.TEXTURE_2D,n,0,0,o,s,i,a),H.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=nt.convert(t.format),_=nt.convert(t.type),v;t.isData3DTexture?(Fe.setTexture3D(t,0),v=V.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Fe.setTexture2DArray(t,0),v=V.TEXTURE_2D_ARRAY):(Fe.setTexture2D(t,0),v=V.TEXTURE_2D),H.activeTexture(V.TEXTURE0),H.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,t.flipY),H.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),H.pixelStorei(V.UNPACK_ALIGNMENT,t.unpackAlignment);let y=H.getParameter(V.UNPACK_ROW_LENGTH),b=H.getParameter(V.UNPACK_IMAGE_HEIGHT),x=H.getParameter(V.UNPACK_SKIP_PIXELS),S=H.getParameter(V.UNPACK_SKIP_ROWS),C=H.getParameter(V.UNPACK_SKIP_IMAGES);H.pixelStorei(V.UNPACK_ROW_LENGTH,h.width),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,h.height),H.pixelStorei(V.UNPACK_SKIP_PIXELS,l),H.pixelStorei(V.UNPACK_SKIP_ROWS,u),H.pixelStorei(V.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Pe.get(e),r=Pe.get(t),h=Pe.get(n.__renderTarget),g=Pe.get(r.__renderTarget);H.bindFramebuffer(V.READ_FRAMEBUFFER,h.__webglFramebuffer),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Pe.get(e).__webglTexture,i,d+n),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Pe.get(t).__webglTexture,a,m+n)),V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.DEPTH_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Pe.has(e)){let n=Pe.get(e),r=Pe.get(t);H.bindFramebuffer(V.READ_FRAMEBUFFER,ne),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,R);for(let e=0;e<c;e++)w?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,n.__webglTexture,i),T?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,r.__webglTexture,a),i===0?T?V.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):V.copyTexSubImage2D(v,a,f,p,l,u,o,s):V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.COLOR_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?V.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h);H.pixelStorei(V.UNPACK_ROW_LENGTH,y),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,b),H.pixelStorei(V.UNPACK_SKIP_PIXELS,x),H.pixelStorei(V.UNPACK_SKIP_ROWS,S),H.pixelStorei(V.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&V.generateMipmap(v),H.unbindTexture()},this.initRenderTarget=function(e){Pe.get(e).__webglFramebuffer===void 0&&Fe.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Fe.setTextureCube(e,0):e.isData3DTexture?Fe.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Fe.setTexture2DArray(e,0):Fe.setTexture2D(e,0),H.unbindTexture()},this.resetState=function(){re=0,z=0,B=null,H.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Be}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Lt._getUnpackColorSpace()}},Ol={pages:[1924,1888,1852,1940,824],poses:JSON.parse(`{"fermo":[[[281,1447,88,234,-44,0,0],[1621,488,88,236,-44,0,0],[1659,246,90,237,-45,0,0],[853,2,91,239,-45,0,0],[757,2,92,239,-46,0,0],[98,246,90,238,-45,0,0],[1433,488,90,236,-45,0,0],[373,1447,88,234,-44,0,0]],[[1416,969,85,235,-45,-1,0],[275,729,86,236,-45,-1,0],[1897,488,87,236,-45,-1,0],[1939,246,88,237,-45,-1,0],[379,246,88,238,-45,-1,0],[471,246,88,238,-45,-1,0],[2,488,87,237,-45,-1,0],[365,729,86,236,-45,-1,0]],[[593,1685,74,234,-49,-1,0],[1834,969,74,235,-49,-1,0],[1676,969,75,235,-49,-1,0],[965,729,75,236,-49,-1,0],[725,729,76,236,-49,-1,0],[805,729,76,236,-49,-1,0],[885,729,76,236,-49,-1,0],[1755,969,75,235,-49,-1,0]],[[429,1685,80,234,-45,1,0],[174,1685,81,234,-45,1,0],[1734,1447,82,234,-45,1,0],[1820,1447,82,234,-45,1,0],[1560,1447,83,234,-45,1,0],[1906,1447,82,234,-45,1,0],[259,1685,81,234,-45,1,0],[344,1685,81,234,-45,1,0]],[[1932,712,87,232,-44,2,1],[2,948,87,232,-44,2,1],[94,239,87,233,-44,2,1],[1109,1447,87,234,-44,2,0],[1200,1447,87,234,-44,2,0],[1291,1447,87,234,-44,2,0],[185,239,87,233,-44,2,1],[93,948,87,232,-44,2,1]],[[542,239,82,233,-36,2,1],[455,239,83,233,-37,2,1],[1382,1447,85,234,-39,2,0],[1055,969,87,235,-42,2,0],[685,969,89,235,-44,2,0],[871,969,88,235,-43,2,0],[1471,1447,85,234,-40,2,0],[367,239,84,233,-38,2,1]],[[671,1685,74,234,-25,-1,0],[749,1685,74,234,-25,-1,0],[1912,969,74,235,-25,-1,0],[1044,729,74,236,-25,-1,0],[1965,2,74,237,-25,-1,0],[93,488,74,237,-25,-1,0],[1122,729,74,236,-25,-1,0],[2,1208,74,235,-25,-1,0]],[[455,729,86,236,-41,-1,0],[2,729,87,236,-42,-1,0],[1713,488,88,236,-43,-1,0],[1753,246,89,237,-44,-1,0],[192,246,90,238,-45,-1,0],[1846,246,89,237,-44,-1,0],[1805,488,88,236,-43,-1,0],[93,729,87,236,-42,-1,0]]],"passo":[[[1656,712,88,232,-43,2,1],[907,712,90,232,-45,0,1],[396,1419,90,231,-45,3,1],[2,2,90,230,-45,6,2],[1865,2,88,233,-45,1,1],[1001,712,90,232,-46,0,1],[1808,1654,91,230,-45,5,1],[193,469,89,229,-44,6,2],[1748,712,88,232,-43,1,1],[1095,712,90,232,-44,0,1],[96,2,90,230,-45,5,2],[1377,712,89,232,-45,3,1],[1470,712,89,232,-45,0,1],[490,1419,90,231,-45,2,1],[190,2,90,230,-45,6,2]],[[713,712,93,232,-46,3,1],[560,2,101,233,-49,0,1],[1549,729,102,235,-51,-4,0],[396,969,93,235,-46,-2,0],[1146,969,86,235,-45,1,0],[1189,712,90,232,-45,4,1],[932,934,112,227,-45,5,2],[842,1654,112,230,-53,1,1],[1611,1654,95,230,-48,3,1],[556,2,85,230,-45,6,2]],[[827,1685,74,234,-49,-1,0],[940,1208,98,234,-49,-1,0],[698,476,113,232,-52,-1,1],[741,1184,111,231,-60,-1,1],[1843,1184,101,231,-63,1,1],[1858,702,74,228,-49,5,2],[1041,1419,83,231,-49,2,1],[1073,1654,108,230,-53,1,1],[2,1419,101,231,-54,-1,1],[1283,712,90,232,-54,-1,1]],[[1408,1654,99,230,-45,3,1],[1903,1654,91,230,-48,3,1],[989,948,79,232,-44,2,1],[1505,969,83,235,-45,0,0],[1391,2,92,233,-45,1,1],[1289,2,98,233,-48,0,1],[677,1419,88,231,-44,3,1],[1084,2,79,230,-44,5,2],[639,948,84,232,-44,3,1]],[[645,2,85,230,-42,1,2],[284,2,87,230,-44,2,2],[184,948,87,232,-44,2,1],[276,239,87,233,-44,2,1],[727,948,84,232,-43,1,1],[734,2,85,230,-44,1,2],[375,2,87,230,-44,2,2],[1598,702,87,228,-44,6,2],[275,948,87,232,-44,3,1]],[[1677,2,90,233,-46,-1,1],[769,1419,88,231,-43,3,1],[468,469,83,229,-37,6,2],[466,2,86,230,-40,5,2],[1710,1654,94,230,-48,4,1],[1372,236,108,229,-62,4,2],[954,702,106,228,-60,3,2],[1391,702,103,228,-56,3,2],[1498,702,96,228,-50,4,2],[861,1419,87,231,-41,3,1],[2,1685,82,234,-36,1,0],[1236,969,86,235,-41,0,0],[778,969,89,235,-44,-1,0],[1544,1208,94,234,-48,-1,0],[106,712,99,232,-50,-1,1],[1951,239,95,232,-48,-1,1]],[[905,1685,74,234,-25,-1,0],[1740,1208,92,234,-44,-1,0],[578,476,116,232,-67,-1,1],[725,1165,131,226,-68,2,2],[628,1395,117,225,-55,4,2],[1384,1395,90,225,-41,6,2],[1777,702,77,228,-29,5,2],[378,469,86,229,-37,4,2],[814,934,114,227,-64,4,2],[566,934,125,227,-63,1,2],[252,1654,115,230,-54,-1,1],[1563,712,89,232,-39,-1,1]],[[545,729,86,236,-41,-1,0],[1310,1184,103,231,-58,2,1],[206,1419,91,231,-46,1,1],[903,948,82,232,-38,2,1],[301,1419,91,231,-46,3,1],[1186,2,99,233,-49,-1,1],[286,246,89,238,-46,-4,0],[614,712,95,232,-50,2,1],[1417,1184,103,231,-57,1,1],[815,948,84,232,-39,1,1],[1840,712,88,232,-44,3,1],[770,2,100,233,-50,-1,1],[2,969,95,235,-48,-3,0]]],"corsa":[[[834,452,96,216,-48,8,3],[1068,673,106,207,-54,22,3],[1230,2,94,221,-46,8,3],[520,673,107,210,-54,15,3],[1283,673,95,207,-48,24,3],[934,452,96,216,-48,8,3],[1382,673,103,206,-52,24,3],[1328,2,94,221,-46,8,3],[272,673,106,211,-53,13,3],[214,890,98,200,-49,31,3]],[[1087,1395,99,225,-52,5,2],[967,1624,120,223,-68,10,2],[2,228,158,220,-86,15,3],[1167,2,152,229,-87,4,2],[829,2,141,221,-68,9,3],[666,228,117,219,-57,14,3],[994,1165,116,226,-62,9,2],[612,1208,111,234,-60,-1,0]],[[151,2,143,222,-88,16,3],[1090,228,174,218,-96,16,3],[1416,452,104,214,-65,14,3],[899,228,103,219,-54,14,3],[445,2,140,222,-83,16,3],[211,1624,166,223,-93,11,2],[787,228,108,219,-66,9,3],[1779,1624,99,223,-50,10,2]],[[498,452,113,216,-66,17,3],[382,673,134,210,-72,23,3],[732,452,98,216,-62,15,3],[292,452,99,217,-49,8,3],[1351,1165,108,226,-57,7,2],[1489,673,115,205,-64,30,3],[1701,452,103,213,-54,20,3],[182,673,86,212,-46,13,3]],[[1808,452,96,213,-50,16,3],[1190,1395,93,225,-47,6,2],[465,1447,88,234,-43,3,0],[2,890,90,203,-44,30,3],[1908,452,95,213,-47,16,3],[1287,1395,93,225,-48,6,2],[1957,2,88,233,-47,4,1],[1915,673,91,204,-47,29,3]],[[1432,228,121,218,-53,19,3],[615,452,113,216,-50,17,3],[1557,228,101,218,-54,12,3],[2,1624,102,224,-52,7,2],[785,236,119,229,-58,8,2],[726,673,156,208,-81,28,3],[525,228,137,219,-69,13,3],[719,2,106,222,-54,8,3],[1297,1654,107,230,-56,3,1],[1327,729,111,235,-53,2,0]],[[727,1208,105,234,-47,-1,0],[1137,246,103,237,-49,-1,0],[225,488,118,236,-50,3,0],[381,1624,155,223,-73,16,2],[494,702,114,228,-47,7,2],[978,1395,105,225,-50,8,2],[1936,702,109,227,-47,11,2],[2,2,145,222,-66,17,3],[157,476,150,232,-71,4,1]],[[1874,1395,110,224,-56,10,2],[1233,1165,114,226,-55,12,2],[1064,702,106,228,-51,-1,2],[108,1624,99,224,-55,9,2],[540,1624,143,223,-79,15,2],[1377,934,100,227,-47,1,2]]],"pugno":[[[557,1447,88,234,-44,0,0],[1091,1624,115,223,-54,-5,2],[1210,1624,111,223,-54,-5,2],[1325,1624,110,223,-54,-5,2],[1439,1624,110,223,-54,-5,2],[1553,1624,110,223,-54,-5,2]],[[608,1654,113,230,-76,-1,1],[1842,1165,167,225,-79,0,2],[2,1395,164,225,-79,0,2],[170,1395,164,225,-79,0,2],[2,1165,143,226,-75,0,2],[1084,1184,109,231,-59,-1,1]],[[1836,1208,90,234,-50,-1,0],[1513,2,172,220,-82,1,3],[1689,2,172,220,-82,1,3],[1865,2,172,220,-82,1,3],[1882,1624,156,222,-81,1,2],[1740,1395,130,224,-76,1,2]],[[999,2,81,230,-48,1,2],[1773,2,142,229,-55,2,2],[2,236,135,229,-52,3,2],[132,1184,124,231,-46,3,1],[856,1184,110,231,-42,3,1],[1346,1208,95,234,-42,1,0]],[[1901,236,92,229,-37,2,2],[1463,1165,99,226,-51,3,2],[1481,934,99,227,-53,3,2],[1803,236,94,229,-54,2,2],[823,2,85,230,-47,2,2],[366,948,87,232,-44,2,1]],[[589,2,126,222,-54,4,3],[298,2,143,222,-72,4,3],[298,2,143,222,-72,4,3],[687,1624,138,223,-69,4,2],[1114,1165,115,226,-53,3,2],[1948,1184,95,231,-44,2,1]],[[958,1654,111,230,-58,-1,1],[2,452,168,217,-83,1,3],[1662,228,169,217,-85,1,3],[1835,228,169,217,-85,1,3],[1268,228,160,218,-79,1,3],[974,2,125,221,-61,1,3]],[[383,1184,117,231,-44,-1,1],[1128,1419,161,230,-88,-1,1],[1293,1419,161,230,-88,-1,1],[1458,1419,161,230,-88,-1,1],[1452,948,152,231,-79,-1,1],[504,1184,117,231,-44,-1,1]]],"montante":[[[316,890,98,200,-48,-1,3],[2,2,107,240,-58,-1,0],[2,2,107,240,-58,-1,0],[646,2,107,239,-58,-1,0],[1552,2,102,238,-53,-1,0],[1455,246,98,237,-49,-1,0]],[[1178,673,101,207,-50,-1,3],[1658,2,102,238,-26,-1,0],[1557,246,98,237,-28,-1,0],[1527,488,90,236,-34,-1,0],[493,969,92,235,-40,-1,0],[101,969,95,235,-44,-1,0]],[[88,673,90,212,-58,-1,3],[329,2,98,240,-32,-1,0],[1866,2,95,238,-38,-1,0],[200,969,94,235,-44,-1,0],[649,1447,88,234,-54,-1,0],[983,1685,74,234,-49,-1,0]],[[631,673,91,210,-49,2,3],[803,488,104,236,-50,1,0],[1018,488,102,236,-48,1,0],[1758,729,98,235,-44,1,0],[1655,729,99,235,-43,1,0],[1930,1208,90,234,-45,1,0]],[[1612,890,100,188,-48,2,3],[874,2,100,233,-50,5,1],[1631,1184,102,231,-52,6,1],[1174,702,105,228,-54,6,2],[1737,1184,102,231,-51,2,1],[810,712,93,232,-46,2,1]],[[96,890,114,202,-52,2,3],[348,2,102,233,-64,2,1],[454,2,102,233,-63,2,1],[1771,2,90,233,-48,2,1],[969,239,78,233,-33,2,1],[628,239,82,233,-36,2,1]],[[164,228,95,220,-46,-1,3],[431,2,98,240,-57,-1,0],[431,2,98,240,-57,-1,0],[836,1208,100,234,-55,-1,0],[1642,1208,94,234,-47,-1,0],[1061,1685,74,234,-25,-1,0]],[[395,452,99,217,-48,-1,3],[911,488,103,236,-53,-1,0],[1244,246,103,237,-53,-1,0],[1124,488,102,236,-52,-1,0],[1913,476,102,232,-50,-1,1],[1913,476,102,232,-50,-1,1]]],"calcio":[[[2,1447,89,234,-54,0,0],[1919,2,127,229,-63,0,2],[141,236,126,229,-63,0,2],[401,236,125,229,-63,0,2],[725,1654,113,230,-62,0,1],[514,712,96,232,-60,0,1],[1487,2,91,233,-56,0,1],[95,1447,89,234,-52,0,0]],[[1442,729,103,235,-48,-1,0],[1072,948,186,231,-64,-1,1],[1262,948,186,231,-64,-1,1],[1774,239,173,232,-61,-1,1],[1372,1685,152,233,-58,-1,0],[365,1208,121,234,-55,-1,0],[1042,1208,98,234,-51,-1,0],[963,969,88,235,-48,-1,0]],[[128,702,121,228,-58,8,2],[639,469,183,228,-63,8,2],[826,469,182,228,-63,8,2],[1012,469,182,228,-63,8,2],[1198,469,157,228,-59,8,2],[375,702,115,228,-56,8,2],[1584,934,97,227,-53,8,2],[1139,1685,74,234,-50,0,0]],[[695,934,115,227,-58,8,2],[338,1395,155,225,-70,8,2],[1685,934,150,226,-67,8,2],[296,1165,142,226,-62,8,2],[429,934,133,227,-58,8,2],[728,702,109,228,-55,8,2],[1704,236,95,229,-51,8,2],[1689,702,84,228,-48,8,2]],[[658,236,123,229,-68,2,2],[1839,934,147,226,-74,2,2],[442,1165,142,226,-73,2,2],[290,934,135,227,-72,2,2],[1653,469,127,228,-69,2,2],[130,1654,118,230,-64,2,1],[1045,476,106,232,-57,2,1],[413,712,97,232,-51,2,1]],[[490,1654,114,230,-32,2,1],[149,1165,143,226,-87,3,2],[2,934,141,227,-87,3,2],[147,934,139,227,-87,3,2],[1511,469,138,228,-88,3,2],[908,236,113,229,-64,3,2],[584,1419,89,231,-41,3,1],[714,239,82,233,-36,2,1]],[[815,476,113,232,-54,-1,1],[1051,239,177,232,-114,-1,1],[1232,239,177,232,-114,-1,1],[1413,239,177,232,-114,-1,1],[1594,239,176,232,-115,-1,1],[2,476,151,232,-92,-1,1],[1933,1685,107,233,-51,-1,0],[1582,2,91,233,-38,-1,1]],[[1283,702,104,228,-53,4,2],[1359,469,148,228,-89,4,2],[1359,469,148,228,-89,4,2],[1359,469,148,228,-89,4,2],[253,702,118,228,-67,4,2],[98,469,91,229,-48,4,2],[286,469,88,229,-44,4,2],[635,729,86,236,-41,-1,0]]],"salto":[[[1105,890,120,195,-60,44,3],[1356,1459,114,158,-57,81,3],[810,1626,112,154,-56,85,3],[926,1626,112,154,-56,85,3],[864,1395,110,225,-55,14,2],[1023,1097,142,179,-71,0,3],[2,1097,126,182,-63,0,3]],[[371,1654,115,230,-55,12,1],[1524,1626,109,151,-49,85,3],[1357,1786,108,146,-50,90,3],[2,1283,119,172,-54,69,3],[588,1165,133,226,-62,16,2],[931,1283,139,166,-70,-1,3],[512,890,101,199,-47,-1,3]],[[113,2,106,240,-52,0,0],[1536,1097,106,175,-54,65,3],[425,1459,112,161,-55,79,3],[1716,890,112,185,-54,54,3],[223,2,102,240,-50,-1,0],[288,1283,104,171,-47,-1,3],[819,1097,102,180,-48,-1,3]],[[1144,1208,97,234,-49,3,0],[114,1459,107,163,-54,70,3],[867,1459,107,160,-54,75,3],[1074,1283,107,166,-54,73,3],[174,452,114,217,-51,16,3],[1740,1097,133,173,-67,1,3],[599,1097,108,180,-51,1,3]],[[363,1097,114,180,-57,55,3],[550,1626,128,154,-64,82,3],[1855,1626,142,149,-71,84,3],[125,1283,159,171,-80,66,3],[349,228,172,219,-86,2,3],[1630,1283,156,164,-78,2,3],[1815,673,96,204,-48,2,3]],[[749,1395,111,225,-60,11,2],[1185,1283,111,165,-57,71,3],[1413,1626,107,152,-52,85,3],[481,1097,114,180,-60,55,3],[1222,452,113,215,-62,16,3],[248,1097,111,181,-60,2,3],[711,890,102,198,-54,2,3]],[[1524,1184,103,231,-55,10,1],[1790,1283,108,164,-57,75,3],[2,1459,108,163,-57,77,3],[1425,1097,107,175,-57,67,3],[1155,476,106,232,-58,7,1],[1832,890,98,183,-47,-1,3],[1608,673,100,205,-52,-1,3]],[[1877,1097,110,173,-63,58,3],[1935,1459,110,156,-62,75,3],[610,1283,110,168,-62,71,3],[497,1395,127,225,-75,15,2],[497,1395,127,225,-75,15,2],[1169,1097,136,178,-72,-1,3],[957,673,107,207,-60,-1,3]]],"capriola":[[[1594,1786,92,144,-46,57,3],[995,402,94,111,-47,86,4],[1666,402,95,105,-47,77,4],[122,1786,96,149,-48,54,3],[925,1097,94,180,-47,58,3],[1783,1786,98,142,-49,77,3],[164,521,112,93,-56,93,4],[1536,402,126,106,-63,83,4]],[[250,2,119,137,-46,81,4],[454,278,146,119,-67,94,4],[604,278,137,119,-64,80,4],[1235,1786,118,146,-50,74,3],[373,2,119,137,-65,80,4],[1382,278,146,118,-71,85,4],[745,278,137,119,-65,99,4],[1112,1786,119,146,-60,78,3]],[[988,1786,120,146,-50,77,3],[1609,144,158,121,-81,91,4],[2,278,146,120,-68,77,4],[1231,1459,121,158,-54,70,3],[863,1786,121,146,-68,69,3],[1446,144,159,121,-75,80,4],[1771,144,146,121,-76,94,4],[978,1459,121,159,-65,63,3]],[[360,1786,124,148,-54,69,3],[589,402,161,111,-79,91,4],[1142,144,148,124,-73,70,4],[541,1459,111,161,-51,58,3],[488,1786,124,148,-72,65,3],[1262,402,161,110,-84,80,4],[1294,144,148,124,-77,88,4],[752,1459,111,160,-62,63,3]],[[1690,1786,89,144,-45,71,3],[849,521,91,82,-46,93,4],[1885,1786,90,141,-46,61,3],[1712,1459,90,157,-45,70,3],[414,144,86,125,-43,89,4],[1429,521,92,79,-46,107,4],[321,402,95,114,-48,93,4],[1530,1283,96,165,-48,49,3]],[[740,1786,119,147,-72,75,3],[2,402,155,115,-84,95,4],[152,278,147,119,-74,74,4],[2,1626,114,156,-62,61,3],[616,1786,120,147,-45,72,3],[161,402,156,114,-69,84,4],[303,278,147,119,-71,101,4],[120,1626,114,156,-50,77,3]],[[1170,1626,118,152,-73,70,3],[826,144,154,124,-82,87,4],[1069,278,153,118,-80,75,4],[1042,1626,124,153,-69,66,3],[1292,1626,117,152,-50,68,3],[984,144,154,124,-78,79,4],[1226,278,152,118,-78,97,4],[682,1626,124,154,-61,70,3]],[[1300,1283,111,165,-72,61,3],[504,144,157,124,-83,85,4],[1093,402,165,110,-92,76,4],[1584,1459,124,157,-75,65,3],[1415,1283,111,165,-53,56,3],[665,144,157,124,-88,73,4],[420,402,165,111,-87,95,4],[1103,1459,124,158,-63,59,3]]],"colpito":[[[223,1208,138,234,-67,0,0],[80,1208,139,234,-71,0,0],[311,476,133,232,-64,0,1],[2,702,122,228,-60,0,2],[665,2,101,233,-51,-1,1],[741,1447,88,234,-44,0,0]],[[948,2,146,238,-84,-1,0],[1671,1685,130,233,-80,-1,0],[260,1184,119,231,-83,-1,1],[1197,1184,109,231,-74,-1,1],[209,712,98,232,-60,-1,1],[188,1447,89,234,-51,-1,0]],[[490,1208,118,234,-76,0,0],[241,2,103,233,-81,0,1],[978,2,100,233,-85,1,1],[1082,2,100,233,-81,1,1],[1445,1208,95,234,-68,-1,0],[88,1685,82,234,-56,-1,0]],[[829,1624,134,223,-75,8,2],[860,1165,130,226,-66,6,2],[1915,469,126,228,-56,3,2],[1025,236,112,229,-48,1,2],[311,712,98,232,-46,1,1],[1647,1447,83,234,-45,1,0]],[[271,236,126,229,-78,2,2],[1625,2,144,229,-81,2,2],[1475,2,146,229,-70,2,2],[1784,469,127,228,-57,2,2],[1257,236,111,229,-51,2,2],[107,1419,95,231,-47,2,1]],[[1623,1419,127,230,-59,5,1],[1103,2,123,221,-51,5,3],[1667,1624,108,223,-34,5,2],[1566,1165,98,226,-31,2,2],[2,469,92,229,-32,2,2],[952,1419,85,231,-32,2,1]],[[1048,934,109,227,-52,-1,2],[612,702,112,228,-58,-1,2],[1185,1654,108,230,-56,-1,1],[2,712,100,232,-52,-1,1],[2,239,88,233,-41,-1,1],[513,1685,76,234,-28,-1,0]],[[1323,2,148,229,-71,-1,2],[1528,1685,139,233,-63,-1,0],[1200,729,123,235,-50,-1,0],[692,488,107,236,-39,-1,0],[1860,729,98,235,-38,-1,0],[589,969,92,235,-40,-1,0]]],"morte":[[[1511,1654,96,230,-48,-1,1],[132,1097,112,181,-56,3,3],[2,1786,116,149,-58,-1,3],[799,2,87,135,-43,-1,4],[280,521,104,92,-52,-4,4],[1249,700,133,52,-67,-4,4],[1110,700,135,55,-69,-5,4],[1386,700,132,52,-66,-4,4]],[[890,2,147,134,-76,1,4],[1041,2,132,134,-77,1,4],[1177,2,132,134,-77,1,4],[1845,2,138,131,-77,1,4],[1765,402,201,101,-95,-3,4],[130,700,244,65,-125,-3,4],[626,700,238,64,-119,-3,4],[868,700,238,64,-119,-3,4]],[[1614,452,83,214,-49,-1,3],[711,1097,104,180,-61,-1,3],[2,2,124,138,-70,2,4],[1313,2,129,134,-70,2,4],[1446,2,142,133,-72,1,4],[886,278,179,118,-80,1,4],[1211,521,214,79,-105,1,4],[674,622,238,71,-119,1,4]],[[1656,1395,80,225,-44,3,2],[817,890,95,198,-44,2,3],[833,1283,94,167,-36,2,3],[225,1459,97,162,-39,2,3],[530,521,170,84,-76,5,4],[1603,622,182,68,-84,5,4],[2,770,193,49,-93,2,4],[1665,700,200,50,-100,1,4]],[[1478,1395,89,225,-45,5,2],[1034,452,92,216,-47,6,3],[916,890,95,198,-48,6,3],[452,1626,94,156,-48,3,3],[893,402,98,111,-51,3,4],[944,521,109,81,-57,3,4],[1737,521,113,76,-59,3,4],[1854,521,116,71,-60,3,4]],[[656,1459,92,161,-41,2,3],[130,2,116,138,-65,2,4],[1592,2,122,133,-71,2,4],[280,144,130,127,-79,2,4],[916,622,230,71,-116,1,4],[2,622,223,74,-112,2,4],[444,622,226,72,-114,2,4],[444,622,226,72,-114,2,4]],[[1760,1165,78,226,-31,-1,2],[1524,452,86,214,-40,-1,3],[1646,1097,90,174,-41,-1,3],[1637,1626,113,150,-59,1,3],[638,2,157,135,-79,0,4],[1532,278,205,117,-99,-2,4],[1366,622,233,68,-113,-1,4],[378,700,244,65,-122,-2,4]],[[1712,673,99,205,-49,2,3],[1474,1459,106,158,-45,1,3],[347,1626,101,156,-40,1,3],[238,1626,105,156,-44,1,3],[2,144,148,130,-76,3,4],[1525,521,208,76,-105,-1,4],[229,622,211,74,-105,-1,4],[1150,622,212,71,-106,-1,4]]],"sciogli":[[[833,1447,88,234,-44,0,0],[925,1447,88,234,-44,0,0],[1017,1447,88,234,-44,0,0],[1668,1165,88,226,-44,3,2],[1130,452,88,216,-44,2,3],[617,890,90,199,-45,2,3],[500,1283,106,170,-53,1,3],[154,144,122,130,-61,0,4],[388,521,138,91,-69,-1,4]],[[1962,729,84,235,-44,-1,0],[1592,969,80,235,-40,-1,0],[184,729,87,236,-40,-2,0],[2,673,82,213,-41,3,3],[1406,890,107,191,-54,0,3],[1806,1459,125,156,-63,-1,3],[754,402,135,111,-67,-2,4],[1522,700,139,51,-69,-2,4],[862,770,103,22,-51,1,4]],[[1988,488,49,234,-24,-1,0],[1990,969,49,234,-24,-1,0],[1992,1447,49,229,-24,2,0],[1997,236,49,218,-24,7,2],[886,673,67,208,-33,5,3],[1517,890,91,189,-45,3,3],[1902,1283,116,163,-58,1,3],[496,2,138,136,-69,-1,4],[2,521,158,97,-79,-2,4]],[[555,469,80,229,-45,3,2],[1006,228,80,219,-45,5,3],[1015,890,86,198,-45,5,3],[396,1283,100,171,-50,5,3],[1469,1786,121,144,-60,3,3],[1903,278,138,115,-69,2,4],[1057,521,150,80,-75,1,4],[1869,700,150,48,-75,1,4],[585,770,137,27,-68,2,4]],[[457,948,87,232,-44,2,1],[548,948,87,232,-44,2,1],[1571,1395,81,225,-41,4,2],[1339,452,73,215,-37,3,3],[1229,890,88,194,-44,3,3],[724,1283,105,168,-53,2,3],[1718,2,123,132,-62,1,4],[704,521,141,83,-71,0,4],[199,770,122,36,-61,1,4]],[[800,239,82,233,-36,2,1],[912,2,83,230,-36,2,2],[263,228,82,220,-36,3,3],[1321,890,81,194,-40,2,3],[326,1459,95,162,-48,2,3],[1921,144,110,116,-55,1,4],[2,700,124,66,-62,0,4],[726,770,132,27,-66,0,4],[445,770,136,28,-68,0,4]],[[1217,1685,74,234,-25,-1,0],[1295,1685,73,234,-25,-1,0],[171,488,50,237,-22,-1,0],[1998,948,37,224,-19,5,1],[1990,934,52,206,-26,3,2],[1934,890,82,183,-41,1,3],[1754,1626,97,150,-49,-1,3],[1427,402,105,107,-53,-1,4],[1941,622,99,61,-50,-1,4]],[[1326,969,86,235,-41,-1,0],[886,239,79,233,-41,-1,1],[1426,2,83,221,-42,0,3],[418,890,90,200,-45,2,3],[1309,1097,112,177,-56,1,3],[222,1786,134,148,-67,0,3],[1741,278,158,115,-79,-2,4],[1789,622,148,67,-74,-1,4],[325,770,116,32,-58,1,4]]],"appeso":[[[448,476,126,232,-63,4,1],[1608,948,126,231,-64,7,1],[1738,948,126,231,-64,7,1],[1868,948,126,231,-64,7,1],[2,1184,126,231,-63,7,1],[1868,948,126,231,-64,7,1],[1738,948,126,231,-64,7,1],[1608,948,126,231,-64,7,1]],[[911,246,109,237,-56,2,0],[466,488,109,236,-56,3,0],[579,488,109,236,-56,3,0],[1024,246,109,237,-56,2,0],[1330,2,109,238,-56,1,0],[533,2,109,239,-56,0,0],[1330,2,109,238,-56,1,0],[1024,246,109,237,-56,2,0],[579,488,109,236,-56,3,0],[466,488,109,236,-56,3,0]],[[932,476,109,232,-58,6,1],[625,1184,112,231,-61,8,1],[970,1184,110,231,-59,8,1],[130,2,107,233,-56,6,1],[1230,488,102,236,-51,3,0],[1351,246,100,237,-49,1,0],[1230,488,102,236,-51,3,0],[130,2,107,233,-56,6,1],[970,1184,110,231,-59,8,1],[625,1184,112,231,-61,8,1]],[[1265,476,104,232,-50,3,1],[1373,476,104,232,-50,3,1],[1481,476,104,232,-50,3,1],[1589,476,104,232,-50,3,1],[1697,476,104,232,-50,3,1],[1805,476,104,232,-50,3,1],[1697,476,104,232,-50,3,1],[1589,476,104,232,-50,3,1],[1481,476,104,232,-50,3,1],[1373,476,104,232,-50,3,1]],[[530,236,124,229,-62,5,2],[1805,1685,124,233,-62,4,0],[1754,1419,124,230,-62,4,1],[1882,1419,124,230,-62,4,1],[2,1654,124,230,-62,6,1],[2,2,124,233,-62,4,1],[2,1654,124,230,-62,6,1],[1882,1419,124,230,-62,4,1],[1754,1419,124,230,-62,4,1],[1805,1685,124,233,-62,4,0]],[[1161,934,104,227,-54,4,2],[1269,934,104,227,-53,4,2],[841,702,109,228,-54,4,2],[1141,236,112,229,-54,4,2],[1484,236,108,229,-54,5,2],[1596,236,104,229,-54,6,2],[1484,236,108,229,-54,5,2],[1141,236,112,229,-54,4,2],[841,702,109,228,-54,4,2],[1269,934,104,227,-53,4,2]],[[1443,2,105,238,-53,-1,0],[1764,2,98,238,-46,-1,0],[2,246,92,238,-40,-1,0],[1336,488,93,236,-41,1,0],[1245,1208,97,234,-41,3,0],[298,969,94,235,-41,2,0],[1245,1208,97,234,-41,3,0],[1336,488,93,236,-41,1,0],[2,246,92,238,-40,-1,0],[1764,2,98,238,-46,-1,0]],[[1098,2,112,238,-55,0,0],[1214,2,112,238,-55,0,0],[563,246,112,237,-55,1,0],[679,246,112,237,-55,1,0],[347,488,115,236,-58,2,0],[795,246,112,237,-55,1,0],[347,488,115,236,-58,2,0],[679,246,112,237,-55,1,0],[563,246,112,237,-55,1,0],[1214,2,112,238,-55,0,0]]]}`)},kl=6144,Al=`NO HOPE.BUIO.DIE.OMBRA.SILENZIO.NESSUNO.DORMI.TORNA.SOGNO.SOTTO.NON GUARDARE.FREDDO.ASCOLTA.RESTA.HUSH.ROT.WAKE UP.BELOW.NOT ALONE.MIRROR.AGAIN.AGAIN.DENTRO.MUORI.TACI.MAI.PIÙ GIÙ.CHI SEI`.split(`.`),jl={w:1024,h:512,scale:1.25},Ml=null,Nl=()=>Ml??=Pl();function Pl(){let t=document.createElement(`canvas`);t.width=jl.w,t.height=jl.h;let n=t.getContext(`2d`);n.fillStyle=`#fff`,n.textBaseline=`top`;let r=7,i=()=>(r=r*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<jl.h;e+=13){n.font=`bold ${10+Math.floor(i()*3)}px monospace`;let t=-Math.floor(i()*60);for(;t<jl.w;){let r=Al[Math.floor(i()*Al.length)];n.globalAlpha=.55+i()*.45,n.fillText(r,t,e),n.fillText(r,t+jl.w,e),n.fillText(r,t-jl.w,e),t+=n.measureText(r).width+3+Math.floor(i()*5)}}let a=new zi(t);return a.wrapS=a.wrapT=e,a.minFilter=c,a.magFilter=o,a}var Fl=`
#define MAXB 48
#define MAXT 32
uniform vec3 uB[MAXB]; uniform int uNB; uniform vec3 uT[MAXT]; uniform int uNT;
uniform vec4 uBox; uniform vec2 uC; uniform float uTime, uRefl, uOn, uFY, uCL;
uniform sampler2D uWords; uniform vec3 uWT;
float wd(float d){ return mod(d + ${kl/2}.0, ${kl}.0) - ${kl/2}.0; }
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
}`;Fl+``,Fl+``,Fl+``,Fl+``;var Il=9,Ll=1.32,Rl=.48,zl=.5,Bl=1.5,Vl=3.5,Hl=.2,Ul=2.25,Wl=[!1,!1,!1,!0,!0,!0,!1,!1],Gl=e=>Hl*(1-.82*e*e),Kl=e=>zl-2*zl*e;function ql(e,t,n){let r=e*Rl,i=Ll/Math.sin(Rl),a=.045*Math.abs(Math.sin((e*.5+.5)*Il*Math.PI)),o=i+(n?Gl(t)+a:-a*.5);return[Math.sin(r)*o,Vl-i+Math.cos(r)*o,Kl(t)]}function Jl(){let e=[],t=[],n=[],r=[],i=(i,a,o)=>{let s=e.length/3;i.forEach((r,i)=>{e.push(...r),t.push(...a[i]),n.push(o)}),r.push(s,s+1,s+2,s,s+2,s+3)};for(let e of[!1,!0])for(let t=0;t<54;t++)for(let n=0;n<6;n++){let r=t/54*2-1,a=(t+1)/54*2-1,o=n/6,s=(n+1)/6;i([ql(r,o,e),ql(a,o,e),ql(a,s,e),ql(r,s,e)],[[r,o],[a,o],[a,s],[r,s]],+!e)}for(let e=0;e<54;e++){let t=e/54*2-1,n=(e+1)/54*2-1;for(let e of[0,1])i([ql(t,e,!1),ql(n,e,!1),ql(n,e,!0),ql(t,e,!0)],[[t,0],[n,0],[n,1],[t,1]],e?3:2)}for(let e of[-1,1])for(let t=0;t<6;t++){let n=t/6,r=(t+1)/6,a=t=>{let n=ql(e,t,!1);return[n[0]-e*.02,n[1]-.3*(1-.75*t),n[2]]};i([a(n),a(r),ql(e,r,!0),ql(e,n,!0)],[[n,0],[r,0],[r,1],[n,1]],4)}let a=(e,t,n)=>{for(let[r,a]of[[n,0],[0,n]])i([[e[0]-r,e[1],e[2]-a],[e[0]+r,e[1],e[2]+a],[t[0]+r,t[1],t[2]+a],[t[0]-r,t[1],t[2]-a]],[[0,0],[1,0],[1,1],[0,1]],5)},o=.27,s=.17;for(let e of[-1,1])for(let t of[-1,1]){let n=[e*o,Ul,t*s];a([e*.17,Bl,t*.04],n,.02);for(let r=0;r<=2;r++){let i=ql(e*(1-r*4/Il),t>0?.06:.72,!1);a(n,r?i:[i[0],i[1]-.2,i[2]],.013)}}i([[-.27,Ul,-.17],[o,Ul,-.17],[o,Ul,s],[-.27,Ul,s]],[[0,0],[1,0],[1,1],[0,1]],6);let c=new Ar;return c.setAttribute(`position`,new W(e,3)),c.setAttribute(`uv`,new W(t,2)),c.setAttribute(`kind`,new W(n,1)),c.setIndex(r),c}function Yl(e){let t={uTime:{value:0},uK:{value:0},uWords:{value:Nl()},uWT:{value:new U(jl.w,jl.h,jl.scale)}},n=new G(Jl(),new oa({uniforms:t,transparent:!0,side:2,vertexShader:`uniform float uTime, uK; attribute float kind; varying vec2 v; varying float k, hi;
    void main(){ v = uv; k = kind; vec3 p = position; float h = clamp((p.y - ${Bl.toFixed(2)}) / ${2 .toFixed(2)}, 0.0, 1.2); hi = h;
      p.y += 0.018 * h * sin(uTime * 7.0 + p.x * 5.0 + p.z * 4.0);                                   // la gelatina trema nell'aria
      p.xz *= mix(1.0, uK * uK, min(h * 2.0, 1.0)); p.y = ${Bl.toFixed(2)} + (p.y - ${Bl.toFixed(2)}) * uK;   // si gonfia uscendo dallo zaino
      vec4 q = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * q;
      gl_Position.z += projectionMatrix[2][2] * 1.7; }`,fragmentShader:`uniform float uTime, uK; uniform sampler2D uWords; uniform vec3 uWT; varying vec2 v; varying float k, hi;
    const vec3 INK = vec3(0.014, 0.010, 0.022), RED = vec3(0.85, 0.07, 0.09), VIO = vec3(0.55, 0.28, 0.95);
    float words(vec2 q){ return texture2D(uWords, (q * 64.0 + 3.0 * sin(q.yx * 5.0 + uTime * vec2(2.0, 2.6)) + uTime * vec2(4.0, -5.0)) / uWT.z / uWT.xy).a; }
    float rim(float d, float w){ return 1.0 - smoothstep(w * 0.6, w, d); }
    void main(){
      vec3 c = INK; float g = (v.x * 0.5 + 0.5) * ${Il}.0, rib = abs(fract(g + 0.5) - 0.5) / ${Il}.0 * ${(2*Ll).toFixed(2)};   // distanza dalla cucitura, in caselle
      if (k < 1.5) {                                                                                  // sopra e sotto
        float e = min((1.0 - abs(v.x)) * ${Ll.toFixed(2)}, min(v.y, 1.0 - v.y) * ${(2*zl).toFixed(2)}), top = 1.0 - step(0.5, k);
        c += RED * words(vec2(v.x * 1.5, v.y)) * (0.45 + 0.35 * top) * smoothstep(0.02, 0.05, rib) + VIO * 0.42 * rim(rib, 0.024) + VIO * 0.10 * top * smoothstep(0.5, 0.0, abs(fract(g) - 0.35)) * smoothstep(0.6, 0.1, v.y);
        c = mix(c, VIO, rim(e, 0.036));
      } else if (k < 2.5) {                                                                           // bocche dei cassoni
        float e = min(rib, min(v.y, 1.0 - v.y) * ${Hl.toFixed(2)}); c = mix(vec3(0.004, 0.002, 0.008) + RED * 0.22 * v.y * v.y, VIO, rim(e, 0.028));
      } else if (k < 3.5) c = VIO * 0.8;                                                              // coda
      else if (k < 4.5) { float e = min(min(v.x, 1.0 - v.x) * ${(2*zl).toFixed(2)}, min(v.y, 1.0 - v.y) * 0.45); c += RED * 0.5 * words(v); c = mix(c, VIO, rim(e, 0.034)); }
      else if (k < 5.5) c = mix(vec3(0.05, 0.03, 0.085), VIO * 0.5, step(0.5, v.x) * 0.8);             // funi
      else c = mix(INK, VIO * 0.7, rim(min(min(v.x, 1.0 - v.x) * 0.54, min(v.y, 1.0 - v.y) * 0.34), 0.03));
      gl_FragColor = vec4(c, 1.0);
    }`}));n.visible=!1,n.frustumCulled=!1,e.add(n);let r=0;return(e,i)=>{let a=i*Math.PI/4,o=n.visible;if(n.visible=e>.02,!n.visible)return;let s=performance.now()/1e3%1e3;r=o?r+Math.atan2(Math.sin(a-r),Math.cos(a-r))*.18:a,t.uK.value=e,t.uTime.value=s,n.rotation.set(0,r,.045*Math.sin(s*1.7)*e,`ZYX`),n.position.z=Wl[i]?.04:-.04}}var Xl=Ol.pages.map((e,t)=>`eroe${t}`),Zl=2048,Ql=.0082,$l=.00945,eu=2,tu=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,nu=`
uniform sampler2D map; uniform vec4 rect; uniform vec2 texel; uniform vec3 light; uniform float alpha, uDrip, uTime; uniform vec2 uBox;
varying vec2 vUv;
/** la figura c'è in questo punto? q: caselle dall'angolo in basso del ritaglio */
float solid(vec2 q){ vec2 k = q / uBox; return k.x < 0.0 || k.y < 0.0 || k.x > 1.0 || k.y > 1.0 ? 0.0 : step(0.5, texture2D(map, rect.xy + k * rect.zw).a); }
/** gelatina che cola: fili e gocce sotto i bordi bassi della figura, a colonne sfasate tra loro */
float ooze(vec2 q){
  float d = 0.0;
  for (int i = 0; i < 2; i++) {
    float w = i == 0 ? 0.085 : 0.125, n = floor(q.x / w + 0.37 * float(i)), r = fract(sin(n * 12.99 + float(i) * 4.1) * 43758.5), x = (n + 0.5 - 0.37 * float(i)) * w;
    float T = 0.75 + 0.5 * r, c = fract(uTime / T + r * 7.0), len = uDrip * (0.10 + 0.26 * r) * (c < 0.6 ? smoothstep(0.0, 0.6, c) : 1.0 - 0.7 * smoothstep(0.6, 0.8, c)), a = abs(q.x - x);
    for (int j = 1; j < 7; j++) { float f = float(j) / 6.0; if (a < mix(0.030, 0.013, f) && solid(vec2(x, q.y + len * f)) > 0.5) d = 1.0; }
    float t = max(0.0, c - 0.6) * T, off = uDrip * (0.10 + 0.26 * r) + 0.3 * t + 2.2 * t * t, h = 0.034 * sqrt(max(0.0, 1.0 - a * a / 0.0005));   // la goccia si stacca e cade
    if (c > 0.6 && uDrip > 0.5 && h > 0.0 && solid(vec2(x, q.y + off + h)) > 0.5 && solid(vec2(x, q.y + off - h)) < 0.5) d = 1.0;
  }
  return d;
}
void main(){
  vec2 q = vUv * uBox; float leg = 0.0;
  if (uDrip > 0.01) {
    leg = smoothstep(0.05, -0.05, q.y - uDrip * (0.72 + 0.05 * sin(q.x * 17.0 + uTime * 4.0) + 0.03 * sin(q.x * 41.0 - uTime * 6.0)));   // il nero sale dai piedi alle cosce
    float s = solid(q);
    if (s < 0.5 && q.y < 0.7) {
      vec2 e = vec2(0.016, 0.0); if (ooze(q) > 0.5) { gl_FragColor = vec4(0.02, 0.012, 0.034, 1.0) * alpha; return; }
      if (max(max(ooze(q + e.xy), ooze(q - e.xy)), max(ooze(q + e.yx), ooze(q - e.yx))) > 0.5 || leg > 0.5 && max(max(solid(q + e.xy), solid(q - e.xy)), max(solid(q + e.yx), solid(q - e.yx))) > 0.5) { gl_FragColor = vec4(0.45, 0.24, 0.80, 1.0) * 0.9 * alpha; return; }   // orlo viola, come l'ombra
    }
    if (vUv.y < 0.0) discard;
  }
  vec2 p = (rect.xy + vUv * rect.zw) / texel, dx = dFdx(p), dy = dFdy(p), w = max(abs(dx) + abs(dy), 1e-4);
  vec4 c;
  if (max(w.x, w.y) < 1.0) { vec2 f = fract(p); c = texture2D(map, (floor(p) + clamp(f / w, 0.0, 0.5) + clamp((f - 1.0) / w + 0.5, 0.0, 0.5)) * texel); }   // ingrandito: nitido
  else c = 0.25 * (texture2D(map, (p + 0.25 * dx + 0.25 * dy) * texel) + texture2D(map, (p - 0.25 * dx + 0.25 * dy) * texel) + texture2D(map, (p + 0.25 * dx - 0.25 * dy) * texel) + texture2D(map, (p - 0.25 * dx - 0.25 * dy) * texel));   // rimpicciolito: media, senza pixel che ballano
  if (c.a < 0.06) discard;
  float red = smoothstep(0.12, 0.3, c.r - 1.6 * max(c.g, c.b)), l = dot(c.rgb, vec3(0.333));
  vec3 col = c.rgb * light * (1.0 + 0.8 * smoothstep(0.16, 0.42, l) * (1.0 - smoothstep(0.42, 0.6, l))) + c.rgb * red * vec3(0.75, 0.25, 0.25);   // riflessi sui bordi di cuoio e metallo; il rosso brilla da solo
  col = mix(col, vec3(0.016, 0.010, 0.028) * c.a + c.rgb * red * 1.6 + vec3(0.30, 0.16, 0.52) * 0.5 * smoothstep(0.2, 0.42, l), leg);   // le gambe diventano gelatina: resta qualche riflesso
  gl_FragColor = vec4(col, c.a) * alpha;
}`,ru=class e{mesh;mat;maps;sail=()=>{};size=new Ot(1,1);constructor(t,n,r=nu){this.maps=n instanceof e?n.maps:n.map(e=>{let t=new qt(e);return t.magFilter=t.minFilter=o,t.generateMipmaps=!1,t.premultiplyAlpha=!0,t.colorSpace=``,t.needsUpdate=!0,t}),this.mat=new oa({uniforms:{map:{value:this.maps[0]},rect:{value:new Jt},texel:{value:new Ot},light:{value:new Fn(1,1,1)},alpha:{value:1},uDrip:{value:0},uTime:{value:0},uBox:{value:new Ot(1,1)}},vertexShader:tu,fragmentShader:r,transparent:!0,side:2,blending:5,blendSrc:201,blendDst:205}),this.mesh=new G(new Yi(1,1),this.mat),this.mesh.frustumCulled=!1,t.add(this.mesh),n instanceof e||(this.sail=Yl(this.mesh))}drip=0;show([e,t],n){let r=Ol.poses[e][n],[i,a,o,s,c,l,u]=r[Math.min(r.length-1,Math.max(0,Math.floor(t*r.length+1e-6)))],d=Ol.pages[u],f=this.mat.uniforms;f.map.value=this.maps[u],f.texel.value.set(1/Zl,1/d),f.rect.value.set((i-eu)/Zl,1-(a+s+eu)/d,(o+4)/Zl,(s+4)/d);let p=(c-eu)*Ql,m=(c+o+eu)*Ql,h=(l-eu)*$l,g=(l+s+eu)*$l,_=this.drip>.01?.95:0,v=this.mesh.geometry.attributes.uv,y=this.mesh.geometry.attributes.position;y.setXYZ(0,p,g,0),y.setXYZ(1,m,g,0),y.setXYZ(2,p,h-_,0),y.setXYZ(3,m,h-_,0),y.needsUpdate=!0,this.size.set(m-p,g-h);for(let e of[2,3])v.setY(e,-_/(g-h));v.needsUpdate=!0,f.uDrip.value=this.drip,f.uTime.value=performance.now()/1e3%1e3,f.uBox.value.copy(this.size)}place(e,t){this.mesh.position.copy(e),this.mesh.rotation.y=t}lit(e){this.mat.uniforms.light.value.setRGB(...e?[1.85,1.6,1.35]:[1.2,1.16,1.42])}set alpha(e){this.mat.uniforms.alpha.value=e,this.mesh.visible=e>.01}},iu=[{pose:`pugno`,d:.4,push:.6},{pose:`montante`,d:.45,push:.6},{pose:`calcio`,d:.55,push:1.5}],au={roof:6,safe:2.6},ou=e=>e>au.safe?Math.round(e/au.roof*50):0,su=.45,cu=.42,lu=.38,uu=1.7,du=2.5,fu=2.1,pu=e=>e-Math.floor(e);function mu(){let e=0,t=0,n=!1,r=0,i=9,a=0,o=9,s=9,c=0,l=0,u=0,d=-9,f=!1,p=0,m=0,h=1,g=0,_=()=>performance.now()/1e3;return{want:!1,get drip(){return m},wall:null,fade(e){return this.wall&&e.act?.k===`in`?1-e.act.t/e.act.d:1},jump(e,t,n,r){t?(e.vy=n,a=1,o=9):a<2?(e.vy=r,a=2,o=0):f&&(f=!1,a=3)},weigh(e){return a===2&&!f&&o>=cu&&e.vy<0&&(f=!0,e.vy*=.3,g*=.09),h=f?.09:1},fall(e,t){if(g=e>0?g+e*h:0,!t)return 0;let n=g;return g=0,f?0:ou(n)},get sail(){return p},strike(e){let t=_();return u=t<d?(u+1)%iu.length:0,d=t+iu[u].d+su,e.act={k:`melee`,t:0,d:iu[u].d},iu[u]},get gone(){return l>1.2},pose(h,v,y=!1){let b=_(),x=Math.min(.05,b-e);if(e=b,h.inv>c+.5&&(s=0),c=h.inv,s+=x,o+=x,i+=x,h.hp<=0&&(this.want=!1),h.hp<=0)return[`morte`,Math.min(.999,(l+=x)/.9)];l=0,v?r+=x:(r>.25&&(i=0),r=0,h.vy<=0&&(a=0,o=9,f=!1),g=0),m=Math.max(0,Math.min(1,m+(this.want&&o>=cu?x/.22:-x/.12))),p+=(+!!f-p)*(1-Math.exp(-x*(f?9:16)));let S=h.moving?Math.hypot(h.vx,h.vz):0;n=S>(n?1.8:fu),t=pu(t+x*S/(n?du:uu));let C=h.act;if(C){C.k===`melee`&&(d=b+su);let e=Math.min(.999,C.t/C.d);return C.k===`melee`?[iu[u].pose,e]:C.k===`in`&&this.wall?[`salto`,.35]:[`sciogli`,C.k===`in`?e:.999-e]}return y?[`salto`,.3]:r>.05||v&&h.vy>0?o<cu?[`capriola`,o/cu]:f?[`appeso`,pu(b/1.6)]:[`salto`,((h.vy>3.4?0:h.vy>1.2?1:h.vy>-1.2?2:h.vy>-3.6?3:4)+.5)/7]:s<lu?[`colpito`,s/lu]:i<(S?.07:.2)?[`salto`,((i<.1?5:6)+.5)/7]:S?[n?`corsa`:`passo`,t]:[`fermo`,pu(b/1.9)]}}}var hu=(e,t,n,r)=>e>0?[iu[Math.floor(r)%3].pose,Math.min(.999,1-e/t)]:n?[`corsa`,pu(r/12)]:[`fermo`,0];new Uint8Array(8160).fill(1),Array.from({length:8},(e,t)=>7*(8-t)+28);var gu=12;-gu,-gu,-gu,-gu,kl/(2*Math.PI)/64+1;var q={};function _u(e){return Promise.all(e.map(e=>new Promise((t,n)=>{let r=new Image;r.onload=()=>{q[e]=r,t()},r.onerror=n,r.src=`./assets/${e}.png`})))}function vu(t,n=!1){let i=new qt(t);return i.magFilter=r,i.minFilter=o,i.generateMipmaps=!1,i.colorSpace=Ne,n&&(i.wrapS=i.wrapT=e),i.needsUpdate=!0,i}new U(0,1,0),new U(0,-1,0);var yu=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,bu=`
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
}`,xu=class{mesh;mat;tex;def;constructor(e,t,n={}){this.def=e;let r=e.img.width,i=e.img.height,a=e.px/64,o=new Yi(e.cw*a,e.ch*a);o.translate((e.cw/2-e.ax)*a,(e.ay-e.ch/2)*a,0),this.tex=vu(e.img),this.tex.repeat.set(e.cw/r,e.ch/i),this.mat=new oa({uniforms:{map:{value:this.tex},rect:{value:new Jt(0,0,e.cw/r,e.ch/i)},texel:{value:new Ot(1/r,1/i)},light:{value:new Fn(1,1,1)},outline:{value:n.outline??.16},alpha:{value:1},redGlow:{value:n.redGlow??0}},vertexShader:yu,fragmentShader:bu,transparent:!0,depthWrite:!0,side:2,blending:5,blendSrc:201,blendDst:205}),this.mesh=new G(o,this.mat),this.mesh.castShadow=!1,t.add(this.mesh)}frame(e,t){let n=this.def,r=n.img.width,i=n.img.height,a=t*n.cw/r,o=1-(e+1)*n.ch/i;this.mat.uniforms.rect.value.x=a,this.mat.uniforms.rect.value.y=o,this.tex.offset.set(a,o)}place(e,t,n){this.mesh.position.copy(e),this.mesh.rotation.y=t,this.mesh.scale.x=n?-1:1}setLight(e){this.mat.uniforms.light.value.copy(e)}set alpha(e){this.mat.uniforms.alpha.value=e,this.mesh.visible=e>.01}},Su=[],Cu={exitOpen:!1},wu=2.1,Tu=[],Eu=[],Du,Ou=.7,ku=6.7,Au=[],J=1;function ju(e){J=e;let t=Au[e];for(let[e,n]of[[Su,t.grid],[Tu,t.torches],[Eu,t.enemies]])e.splice(0,e.length,...n)}var Mu=(e,t)=>Math.floor(t)*22+Math.floor(e),Nu=(e,t)=>Au[J].wood.get(Mu(e,t))??60,Pu=(e,t,n)=>{let r=Math.max(0,Nu(e,t)-n);return Au[J].wood.set(Mu(e,t),r),r},Fu=(e,t)=>Au[J].doors.has(Mu(e,t))||Nu(e,t)<=0,Iu=(e,t)=>{Au[J].doors.set(Mu(e,t),2)},Lu={from:1,f:1,lo:17,len:8,open:3,steps:3},Ru=ku/(Lu.len*Lu.steps),zu={from:1,f:0,u:9.5,w:.72,d:.46},Bu={from:2,f:3,u:17,len:5,d0:1,d1:3,steps:3,rise:2.1},Vu={from:0,f:0,u:5.5,d:2.5,r:.6},Hu={from:1,x0:10,x1:16,z0:2,z1:5,deck:.95,pole:1.4,bar:.075,speed:1.7},Uu={x:0,v:0},Wu=Hu.x0+Hu.pole+Hu.bar,Gu=Hu.x1-Hu.pole-Hu.bar;Uu.x=Gu;var Ku=e=>J===Hu.from&&e>=Hu.z0&&e<=Hu.z1,qu=()=>[Uu.x<Wu+.01?Hu.x0:Uu.x-Hu.deck,Uu.x>Gu-.01?Hu.x1:Uu.x+Hu.deck],Ju=e=>{let[t,n]=qu();e.x=Math.max(t+.02,Math.min(n-.02,e.x))},Yu=(e,t)=>{if(!Ku(t))return!1;let[n,r]=qu();return e>=n&&e<=r},Xu=e=>e===`S`||e===`R`,Zu=(e,t,n)=>{let r=t,i=17+n;for(let t=0;t<e;t++)[r,i]=[i,22-r];return[r,i]},Qu=(e,t,n)=>{for(let r=0;r<e;r++)[t,n]=[22-n,t];return[t,n-5-12]};function $u(e,t,n){let r=t,i=17+n;for(let t=0;t<e;t++)[r,i]=[i,21-r];return[r,i]}var ed=(e,t,n,r)=>{let[i,a]=$u(e,t,n);Su[a][i]=r},td=(e,t,n)=>{let[r,i]=$u(e,t,n);return{x:r+.5,z:i+.5,face:e}},nd=(e,t,n,r)=>{for(let n=0;n<5;n++)ed(e,t,n,`#`);ed(e,t,n,r)},rd=()=>{Su.length=0,Tu.length=0,Eu.length=0;for(let e=0;e<22;e++)Su.push(Array.from({length:22},(t,n)=>n>=5&&n<17&&e>=5&&e<17?`T`:`.`))},id=()=>{Au.push({grid:[...Su],torches:[...Tu],enemies:[...Eu],doors:new Map,wood:new Map})},ad=e=>{for(let[t,n,r,i]of e)Eu.push({...td(t,n,r),sheet:i})},od=e=>e.forEach((e,t)=>{for(let n of e)Tu.push(td(t,n,0))}),sd=(e,t,n)=>{nd(e,t,n,`D`),Tu.push({...td(e,t+1,n-1),face:(e+1)%4})},cd=e=>{for(let t=0;t<e;t++)ed(Lu.f,Lu.lo-Lu.len+t,0,`S`)};function ld(){Au.length=0,rd(),nd(1,6,2,`G`);for(let e of[11,12])for(let t of[2,3])ed(1,e,t,`P`);od([[7,12],[5,14],[5,13],[6,15]]),sd(3,12,2),ad([[0,14,2,`z_donna`],[1,14,1,`z_uomo`],[3,6,2,`z_uomo`]]),id(),rd(),Du=td(0,7,2),nd(1,8,2,`G`);for(let e=0;e<5;e++)for(let t=6;t<12;t++)ed(2,t,e,`V`);for(let e of[15,16])for(let t of[1,2])ed(2,e,t,`P`);nd(3,13,2,`#`),cd(Lu.len),od([[6,11],[6,16],[5,14],[6,11]]),sd(0,13,2),ad([[0,16,2,`z_uomo`],[1,5,2,`z_donna`],[2,4,2,`z_uomo`],[3,3,3,`z_donna`]]),id(),rd(),cd(Lu.open),nd(2,10,2,`G`);for(let e of[8,9])for(let t of[1,2])ed(3,e,t,`P`);nd(Bu.f,Bu.u-1,2,`X`);for(let e=Bu.u;e<Bu.u+Bu.len;e++)for(let t=0;t<5;t++)ed(Bu.f,e,t,t<Bu.d0||t>Bu.d1?`#`:`R`);od([[6,13],[7,14],[6,13],[6,14]]),sd(0,9,2),ad([[2,4,2,`z_uomo`],[0,5,2,`z_donna`],[2,14,2,`z_donna`],[3,4,3,`z_uomo`]]),id(),ju(1)}var ud=(e,t)=>Su[Math.floor(t)]?.[Math.floor(e)]??` `,dd=e=>e===`T`?99:e===`#`?6:e===`P`?1:e===`V`||e===` `?-99:0,fd=(e,t)=>Math.max(0,Math.min(Lu.len,Lu.lo-Qu(Lu.f,e,t)[0])),pd=(e,t)=>Math.max(0,Math.min(Bu.len,Qu(Bu.f,e,t)[0]-Bu.u)),md=()=>J>Lu.from?-6.7:0,hd=(e,t)=>{let n=ud(e,t);return n===`S`?md()+Ru*Math.min(Lu.len*Lu.steps,Math.floor(fd(e,t)*Lu.steps+1e-6)+1):n===`R`?Bu.rise/(Bu.len*Bu.steps)*Math.min(Bu.len*Bu.steps,Math.floor(pd(e,t)*Bu.steps+1e-6)+1):n===`V`&&Yu(e,t)?0:dd(n)},gd=(e,t)=>ud(e,t)===`S`?md()+Math.min(ku,fd(e,t)/Lu.len*ku+Ru/2):ud(e,t)===`R`?pd(e,t)/Bu.len*Bu.rise+.07:ud(e,t)===`V`&&Ku(t)&&Math.abs(e-Uu.x)<=Hu.pole+Hu.bar+.001?0:dd(ud(e,t)),_d=(e,t)=>ud(e,t)===`V`?gd(e,t):hd(e,t),vd=(e,t)=>`#T`.includes(ud(e,t-1))||`#T`.includes(ud(e,t+1)),yd=(e,t,n)=>{let r=ud(e,t);return r===`V`?!1:`DGX`.includes(r)?n>=wu:hd(e,t)>n},bd=[[0,4.7],[1,3.6],[2,2.95],[3,2.6],[3.5,1.75],[4.2,1.15],[5,.75]],xd=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},Sd=(e,t)=>Math.max(5-e,e-5-12,5-t,t-5-12);function Cd(e,t){let n=Math.max(0,Math.min(5,Sd(e,t))),r=1;for(;r<bd.length-1&&bd[r][0]<n;)r++;let[i,a]=bd[r-1],[o,s]=bd[r],c=a+(s-a)*(n-i)/(o-i),l=n===5-e||n===e-5-12?Math.floor(t):Math.floor(e)+40,u=(xd(Math.floor(n*3.3),l)-.5)*.5,d=(xd(Math.round(e*9),Math.round(t*9))-.5)*.16;return Math.max(n>1.95&&n<3.05?2.42:.5,c+u+d)+(J===Bu.from?pd(e,t)/Bu.len*Bu.rise*+(e<5&&t>17):0)}var wd=1.6;function Td(e,t,n,r,i=wd,a=1){let o=Math.hypot(n-e,r-t);for(let s=.08;s<o;s+=.08){let c=s/o,l=e+(n-e)*c,u=t+(r-t)*c,d=i+(a-i)*c,f=ud(l,u);if((f===`#`||f===`T`)&&d<dd(f)||`DGX`.includes(f)&&d>=2.1||Xu(f)&&d<gd(l,u)-.4||f===`D`&&d<2.1&&!Fu(l,u)&&Math.abs((vd(l,u)?l-Math.floor(l):u-Math.floor(u))-.5)<.08)return!1}return!0}var Ed=Math.sqrt(.8)/2,Dd=3.6*Ed,Od=3*Ed,kd=[],Ad=()=>[...Tu.filter(e=>!e.off&&!e.gone).map(e=>({t:e,r:Dd})),...kd.map(e=>({t:e,r:Od}))].map(({t:e,r:t})=>({x:e.x,y:wd,z:e.z,r:t,depth:n=>t-Math.hypot(n.x-e.x,Math.max(0,n.y-wd),n.z-e.z),sees:t=>Td(e.x,e.z,t.x+t.nx*.05,t.z+t.nz*.05,wd,t.y)})),jd=(e,t,n=0)=>Tu.some(r=>!r.off&&!r.gone&&Math.hypot(e-r.x,t-r.z,Math.max(0,n-wd))<=Dd&&Td(r.x,r.z,e,t,wd,n))||kd.some(r=>Math.hypot(e-r.x,t-r.z,Math.max(0,n-wd))<=Od&&Td(r.x,r.z,e,t,wd,n)),Md=e=>({x:e.x,y:e.y,z:e.z,nx:e.nx,ny:e.ny,nz:e.nz}),Nd=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z),Pd=(e,t)=>e.hole?0:Nd(e,t),Fd=(e,t)=>e.nx===t.nx&&e.ny===t.ny&&e.nz===t.nz,Id=.012,Ld=hd,Rd=-50,zd=e=>ud(e.x-e.nx*.05,e.z-e.nz*.05)===`T`?-1.3:-.65,Bd=(e,t,...n)=>{let r=n.some(Xu)?Lu.steps:1,i=Math.floor(e*r);return(t>0?i:i+1)/r},Vd=e=>`PSR.`.includes(e),Hd=(e,t)=>`DGX`.includes(ud(e,t)),Ud=(e,t,n,r,i=0)=>{let a=ud(n,r);return(a!==`X`||Cu.exitOpen)&&!(a===`D`&&i>.28&&!Fu(n,r))?!1:vd(n,r)?(e-Math.floor(n)-.5)*(n-Math.floor(n)-.5)<=0:(t-Math.floor(r)-.5)*(r-Math.floor(r)-.5)<=0},Wd=e=>{e.nx=0,e.ny=1,e.nz=0},Gd=(e,t,n)=>{e.nx=t===`x`?n:0,e.ny=0,e.nz=t===`z`?n:0};function Kd(e,t,n,r){if(!n||!e.ny)return;let i=Math.sign(n),a=e[t]+n,o=t===`x`?a:e.x,s=t===`z`?a:e.z;if(Ud(e.x,e.z,o,s))return;let c=Ld(o,s);if(Math.abs(c-e.y)<.01){e[t]=a;return}let l=Bd(a,i,ud(e.x,e.z),ud(o,s));if(c>e.y){if(Hd(e.x,e.z)){e[t]=l-i*Id;return}if(r){let r=t===`x`?`z`:`x`,i=e[r]-Math.floor(e[r]);for(let a of[-1,1]){let c=a<0?i:1-i;if(c<.35&&Hd(t===`x`?o:o+a*(c+.01),t===`z`?s:s+a*(c+.01))){e[r]+=a*Math.min(c+Id,Math.abs(n));return}}}let a=t===`x`?l-i*Id:e.x,c=t===`z`?l-i*Id:e.z;if(e.y+.05>qd(a,c,t===`x`?-i:0,t===`z`?-i:0)){e[t]=l-i*Id;return}e[t]=l-i*Id,e.y+=Math.min(Math.abs(n),.1),Gd(e,t,-i)}else{if(c<Rd&&(e.y<.01||ud(o,s)===` `))return;e[t]=l+i*Id,e.y-=Math.min(Math.abs(n),.1),Gd(e,t,i)}}function qd(e,t,n,r){let i=e-n*.05,a=t-r*.05,o=ud(i,a),s=n?0:.13,c=n?.13:0,l=o===`T`?5.7:Vd(o)?Ld(i,a):Math.min(Cd(i,a),Cd(i+s,a+c),Cd(i-s,a-c))-.3;return`DGX`.includes(ud(e,t))?Math.min(l,wu-.15):l}function Jd(e,t,n){let r=e.x-e.nx*.05,i=e.z-e.nz*.05,a=qd(e.x,e.z,e.nx,e.nz),o=Ld(e.x,e.z),s=e.y+n;if(Hd(r,i)&&(s=Math.max(s,wu+.001)),s>=a){if(!Vd(ud(r,i)))s=Math.max(.001,a);else{e.x-=e.nx*2*Id,e.z-=e.nz*2*Id,e.y=a,Wd(e);return}}let c=ud(e.x,e.z)===`V`&&(o<Rd||e.y<-.001);if(s<=(c?zd(e):o<Rd?0:o)){if(c)s=zd(e);else if(o<Rd)s=.001;else{e.x+=e.nx*Id,e.z+=e.nz*Id,e.y=o,Wd(e);return}}if(e.y=s,!t)return;let l=e.nx?`z`:`x`,u=Math.sign(t),d=e[l]+t,f=l===`x`?d:e.x,p=l===`z`?d:e.z;if(Ud(e.x,e.z,f,p,s)||ud(f,p)===` `||ud(f-e.nx*.05,p-e.nz*.05)===` `)return;let m=Bd(d,u,ud(e.x,e.z),ud(f,p),ud(r,i),ud(f-e.nx*.05,p-e.nz*.05));if(yd(f,p,s)){let t=m-u*Id;if(s>qd(l===`x`?t:e.x,l===`z`?t:e.z,l===`x`?-u:0,l===`z`?-u:0))return;e[l]=m-u*Id,Gd(e,l,-u)}else yd(f-e.nx*.05,p-e.nz*.05,s)?(e[l]=d,Vd(ud(e.x-e.nx*.05,e.z-e.nz*.05))||(e.y=Math.min(s,Math.max(.001,qd(e.x,e.z,e.nx,e.nz))))):(e.x-=e.nx*2*Id,e.z-=e.nz*2*Id,e[l]=m+u*Id,Gd(e,l,u))}var Yd=(e,t)=>e&&t?[t,-e]:[+!e,+!!e];function Xd(e,t,n,r,i,a,o,s=!1){let[c,l]=Yd(e,t);if(s||e*Math.sin(o)+t*Math.cos(o)<=.1)return[n*c+r*l,-(n*e+r*t)];let u=c*Math.cos(o)-l*Math.sin(o),d=c*Math.sin(o)+l*Math.cos(o),f=Math.abs(u)>.2?i/u:0,p=(-a+f*d*Math.sqrt(1/3))/Math.sqrt(2/3),m=Math.max(1,Math.hypot(f,p));return[f/m,p/m]}function Zd(e,t,n,r,i,a,o){let s=Math.max(1,Math.ceil(o/.04)),c=o/s;for(let o=0;o<s;o++){if(e.ny){let r=Md(e);Kd(e,`x`,t*c,!0),Fd(e,r)&&Kd(e,`z`,n*c,!0);continue}let o=Xu(ud(e.x,e.z))&&Xu(ud(e.x-e.nx*.05,e.z-e.nz*.05)),[s,l]=Xd(e.nx,e.nz,t,n,r,i,a,o);Jd(e,s*c,l*c)}}function Qd(e,t,n,r,i){if(!e.ny)Jd(e,e.nx?r:t,n-(t*e.nx+r*e.nz));else if(Kd(e,`x`,t,!1),Kd(e,`z`,r,!1),!(!e.ny||Math.abs(i)<.03))for(let[t,n]of[[`x`,1],[`x`,-1],[`z`,1],[`z`,-1]]){let r=Ld(e.x+(t===`x`?n*.05:0),e.z+(t===`z`?n*.05:0));if((i>0?r>e.y+.01:r<e.y-.01)&&(Kd(e,t,n*.055,!1),!e.ny))return}}var $d=e=>e.ny?Math.abs(Ld(e.x,e.z)-e.y)<.01:e.y>=(ud(e.x,e.z)===`V`?zd(e):Ld(e.x,e.z)<Rd?0:Ld(e.x,e.z))&&!yd(e.x,e.z,e.y)&&yd(e.x-e.nx*.05,e.z-e.nz*.05,e.y)&&e.y<=qd(e.x,e.z,e.nx,e.nz)+.01;function ef(e){for(let t=.1;t<3.2;t+=.05){let n=e.x-e.nx*t,r=e.z-e.nz*t,i=ud(n,r);if(i===` `||i===`T`)return null;if(yd(n,r,e.y))continue;if(i===`R`||ud(e.x,e.z)===`R`)return null;let a={x:n,y:e.y,z:r,nx:-e.nx,ny:0,nz:-e.nz};return e.nx?a.x=(e.nx>0?Math.floor(n)+1:Math.floor(n))-e.nx*Id:a.z=(e.nz>0?Math.floor(r)+1:Math.floor(r))-e.nz*Id,a.y=Math.min(a.y,qd(a.x,a.z,a.nx,a.nz)),a.y>.02&&$d(a)?a:null}return null}function tf(e,t,n){let r=t.nx*n.nx+t.ny*n.ny+t.nz*n.nz;if(Math.abs(r)>1e-6&&r>-.99){let i=[t.ny*n.nz-t.nz*n.ny,t.nz*n.nx-t.nx*n.nz,t.nx*n.ny-t.ny*n.nx],a=(i[0]*e[0]+i[1]*e[1]+i[2]*e[2])/(1+r);return[e[0]*r+i[1]*e[2]-i[2]*e[1]+i[0]*a,e[1]*r+i[2]*e[0]-i[0]*e[2]+i[1]*a,e[2]*r+i[0]*e[1]-i[1]*e[0]+i[2]*a]}let i=e[0]*n.nx+e[1]*n.ny+e[2]*n.nz,a=Math.abs(i)*(i<0?1:-1);return[e[0]-i*n.nx+t.nx*a,e[1]-i*n.ny+t.ny*a,e[2]-i*n.nz+t.nz*a]}function nf(e){let t=e[e.length-1],n=e.length-2;for(;n>0&&Nd(e[n],t)<.7;)n--;let r=e[n],i=[t.x-r.x,t.y-r.y,t.z-r.z];for(;n<e.length-1&&Fd(e[n],t);)n++;r=n<e.length-1?e[n]:t;let a=tf(i,r,t),o=Math.hypot(...a)||1;return a.map(e=>e/o)}function rf(e,t,n,r=Qd){let i=e[e.length-1],a=Md(i);return r(i,t[0]*n,t[1]*n,t[2]*n,0),Nd(i,a)<n*.25?null:(of(e,1,a),Fd(i,a)?t:tf(t,a,i))}var af=e=>{let t=0;for(let n=1;n<e.length;n++)t+=Pd(e[n-1],e[n]);return t};function of(e,t,n){let r=t?e.length-1:0,i=e[r],a=e[t?r-1:1];(!Fd(i,n)||Nd(i,a)>.16)&&e.splice(t?r:1,0,n)}function sf(e,t,n){for(;n>0&&e.length>1;){let r=t?e.length-1:0,i=e[r],a=e[t?r-1:1],o=t?Pd(a,i):Pd(i,a);if(o>n&&Fd(i,a)){let e=n/o;i.x+=(a.x-i.x)*e,i.y+=(a.y-i.y)*e,i.z+=(a.z-i.z)*e;return}e.splice(r,1),n-=o}e.length===1&&e.push(Md(e[0]))}function cf(e,t,n,r,i=$d){for(let a=0;a<t;a++)for(let t=1;t<e.length-1;t++){let a=e[t-1],o=e[t+1],s=e[t];if(!s.hole){if(s.nx&&s.nz){let[e,t]=Yd(s.nx,s.nz),c=(((a.x+o.x)/2-s.x)*e+((a.z+o.z)/2-s.z)*t)*n,l=s.x,u=s.y,d=s.z;s.x+=e*c,s.z+=t*c,i(s)||(s.x=l,s.z=d),s.y+=((a.y+o.y)/2-u)*n,i(s)||(s.y=u),r?.(s)}else{for(let e of[`x`,`y`,`z`]){if(e===`x`&&s.nx||e===`y`&&s.ny||e===`z`&&s.nz)continue;let t=s[e];s[e]+=((a[e]+o[e])/2-t)*n,i(s)||(s[e]=t)}r?.(s)}}}for(let t=e.length-2;t>0;t--){let n=e[t-1],r=e[t+1],i=e[t];!i.hole&&Nd(n,r)<.2&&(Fd(n,r)||Fd(n,i)||Fd(i,r))&&e.splice(t,1)}}var lf=900;function uf(e,t,n,r,i=$d){for(let a=Math.max(1,Math.round(lf*t));a>0;a-=6)n(),cf(e,Math.min(6,a),.5,r,i)}function df(e,t,n,r,i,a,o,s){let c=null,l=r+.03;for(let r=Math.floor(t)-1;r<=Math.floor(t)+1;r++)for(let u=Math.floor(e)-1;u<=Math.floor(e)+1;u++){if(!o(u+.5,r+.5,n+.15))continue;let d=e-Math.max(u,Math.min(u+1,e)),f=t-Math.max(r,Math.min(r+1,t)),p=Math.hypot(d,f);if(p>=l||p<1e-5)continue;let m=Math.abs(d)>=Math.abs(f)?`x`:`z`,h=Math.sign(m===`x`?d:f);if((m===`x`?i:a)*h>-.15||o(u+.5+(m===`x`?h:0),r+.5+(m===`z`?h:0),n+.15))continue;let g=(e,t)=>Math.max(t+.02,Math.min(t+.98,e)),_={x:m===`x`?u+ +(h>0)+h*Id:g(e,u),y:n,z:m===`z`?r+ +(h>0)+h*Id:g(t,r),nx:0,ny:0,nz:0};Gd(_,m,h),_.y=Math.min(n+.7,s(_)-.04),l=p,c=_}return c}var ff=(e,t,n,r,i,a)=>df(e,t,n,r,i,a,(e,t,n)=>ud(e,t)!==` `&&!Xu(ud(e,t))&&yd(e,t,n),e=>qd(e.x,e.z,e.nx,e.nz)),pf=.09;function mf(e,t,n,r,i=!1){let a=Xu(ud(e,t))?.4:.15,o=e=>Math.max(r,Math.min(22-r,e));e=o(e),t=o(t);for(let o=0;o<3;o++)for(let o=Math.floor(t)-1;o<=Math.floor(t)+1;o++)for(let s=Math.floor(e)-1;s<=Math.floor(e)+1;s++){let c=ud(s+.5,o+.5),l=s,u=s+1,d=o,f=o+1;if(c===`D`||c===`G`||c===`X`&&!Cu.exitOpen){if(n>2||c===`D`&&Fu(s,o))continue;vd(s,o)?(l=s+.5-pf,u=s+.5+pf):(d=o+.5-pf,f=o+.5+pf)}else if(!Xu(c)&&dd(c)<=n+a)continue;let p=Math.max(l,Math.min(u,e)),m=Math.max(d,Math.min(f,t)),h=e-p,g=t-m,_=Math.hypot(h,g);if(_>=r||Xu(c)&&!i&&gd(Math.max(s+.001,Math.min(s+.999,p)),Math.max(o+.001,Math.min(o+.999,m)))<=n+.4)continue;if(_>1e-5){e=p+h/_*r,t=m+g/_*r;continue}let v=[e-l,u-e,t-d,f-t],y=v.indexOf(Math.min(...v));y===0?e=l-r:y===1?e=u+r:t=y===2?d-r:f+r}return[o(e),o(t)]}var hf=.68,gf=Math.PI*4/3;function _f(e,t,n,r,i){if(r||!(t[0]&&t[1]))return n;let a=0,o=e.length-1;for(;a<o&&!i(e[a]);)a++;for(;o>a&&!i(e[o]);)o--;let s=af(e.slice(0,a+1)),c=af(e.slice(o));return Math.abs(s-c)<.15?n:s<c?0:1}var vf=e=>e.flat?.35:e.hh??.68,yf=14,bf=null,xf=e=>{bf=e},Sf=(e,t)=>bf?bf(e,t):hd(e,t),Cf=(e,t)=>bf?bf(e,t):_d(e,t),wf=e=>e.r+(e.box?.14:.16),Tf=e=>.75*(e.box?8*(e.hw??.4):2*Math.PI*(e.r+.13)),Ef=e=>e.r+.7;function Df(e,t){if(!(!e.ny||Math.abs(e.y)>.1))for(let n of t){if(n.cool>0||n.y<-.1)continue;let t=e.x-n.x,r=e.z-n.z,i=Math.hypot(t,r),a=wf(n);if(i>=a||i<1e-4)continue;let o=n.x+t/i*a,s=n.z+r/i*a;Sf(o,s)===0&&(e.x=o,e.z=s)}}function Of(e,t,n){let r=e.x-t.x,i=e.z-t.z,a=Math.hypot(r,i);if(!e.ny||!t.ny||(Df(e,n),a<1e-4||(e.x-t.x)*r+(e.z-t.z)*i>a*a*.5))return;let o=n.find(t=>t.cool<=0&&Math.abs(Math.hypot(e.x-t.x,e.z-t.z)-wf(t))<.05);if(!o)return;let s=Math.hypot(e.x-o.x,e.z-o.z),c=-(e.z-o.z)/s,l=(e.x-o.x)/s,u=(r*c+i*l)/a,d=t=>Sf(e.x+c*t*a,e.z+l*t*a)===0,f=Math.abs(u)>.02?Math.sign(u):d(1)?1:-1;d(f)&&(e.x+=c*f*a*.8,e.z+=l*f*a*.8,Df(e,n))}function kf(e,t){for(let n=e.length-1;n>0;n--){let r=e[n-1],i=e[n];if(!r.ny||!i.ny||r.y!==i.y||Nd(r,i)<.3)continue;let a={...Md(r),x:(r.x+i.x)/2,z:(r.z+i.z)/2};Sf(a.x,a.z)===r.y&&t.some(e=>Math.hypot(a.x-e.x,a.z-e.z)<e.r+1)&&e.splice(n,0,a)}}function Af(e,t){let n=0,r=e=>{let n=Math.hypot(e.x-t.x,e.z-t.z);return Math.abs(e.y)<.6&&n<t.r+.95&&n>.12};for(let i=1;i<e.length;i++){let a=e[i-1],o=e[i];if(!r(a)||!r(o))continue;let s=Math.atan2(o.z-t.z,o.x-t.x)-Math.atan2(a.z-t.z,a.x-t.x);n+=Math.atan2(Math.sin(s),Math.cos(s))}return n}function jf(e,t,n){t===0&&e.reverse();let r=e.findIndex(e=>Math.abs(e.y)<.6&&Math.hypot(e.x-n.x,e.z-n.z)<n.r+.35);r<0&&(r=e.length-1),e.length=Math.max(1,r+1),e.push({x:n.x,y:0,z:n.z,nx:0,ny:1,nz:0}),t===0&&e.reverse()}function Mf(e,t){let n=e=>e.ny>0&&Math.abs(e.y)<.1&&Math.hypot(e.x-t.x,e.z-t.z)<t.r+1,r=0;for(;r<e.length&&!n(e[r]);)r++;let i=e.length-1;for(;i>r&&!n(e[i]);)i--;if(i-r<2)return;let a=e[r],o=e[i],s=Math.ceil(Nd(a,o)/.1);for(let e=1;e<s;e++)if(Sf(a.x+(o.x-a.x)*e/s,a.z+(o.z-a.z)*e/s)!==0)return;e.splice(r+1,i-r-1)}function Nf(e,t,n){if(Cf(n.x,n.z)!==0)return;let r=e[t?e.length-1:0],i=Md(r);for(r.x=n.x,r.z=n.z;e.length>2&&!e[t?e.length-2:1].hole&&Nd(r,e[t?e.length-2:1])<.25;)e.splice(t?e.length-2:1,1);Nd(r,e[t?e.length-2:1])>.3&&Nd(r,i)>.02&&e.splice(t?e.length-1:1,0,i)}function Pf(e,t,n){for(let r=1;r<e.length;r++){let i=e[t?e.length-1-r:r],a=i.x-n.x,o=i.z-n.z,s=Math.hypot(a,o);if(s>.4||r===e.length-1)return s>.05?[a/s,o/s]:[0,0]}return[0,0]}var Ff=.75;function If(e,t,n,r,i){let a=t?e:[...e].reverse(),o=a[0];if(n<1||!o.ny||Math.abs(o.y)>.1)return null;let s=i.filter(e=>e.y>-.1&&Math.hypot(e.x-o.x,e.z-o.z)<Ff);if(!s.length)return null;let c=a.find(e=>Math.hypot(e.x-o.x,e.z-o.z)>.9)??a[a.length-1],l=Math.hypot(o.x-c.x,o.z-c.z);return l<.3?null:{hits:s,dx:(o.x-c.x)/l,dz:(o.z-c.z)/l,power:Math.min(1,(n-1)/Math.max(.5,r-1))}}function Lf(e,t,n,r,i,a){for(let o of i){if(o===a||n>=o.y+vf(o)-.2||o.y>n+1.7||o.y<-.3||o.flat&&!a?.box)continue;let i=o.hw??.4,s=Math.max(o.x-i,Math.min(o.x+i,e)),c=Math.max(o.z-i,Math.min(o.z+i,t)),l=e-s,u=t-c,d=Math.hypot(l,u);d>=r||(d>1e-5?(e=s+l/d*r,t=c+u/d*r):Math.abs(e-o.x)>Math.abs(t-o.z)?e=o.x+Math.sign(e-o.x||1)*(i+r):t=o.z+Math.sign(t-o.z||1)*(i+r))}return[Math.max(r,Math.min(22-r,e)),Math.max(r,Math.min(22-r,t))]}var Rf=(e,t,n,r)=>r.reduce((r,i)=>(i.hh??0)<1.3&&n>=i.y+(i.flat?-.05:vf(i)-.2)&&Math.abs(e-i.x)<(i.hw??.4)+.12&&Math.abs(t-i.z)<(i.hw??.4)+.12?Math.max(r,i.y+(i.flat?.18:vf(i))):r,gd(e,t));function zf(e,t,n,r){let i=e.x,a=e.z,o=_d(e.x,e.z);if(e.y>Math.max(0,o)+.01)e.top=Math.max(e.top??e.y,e.y),e.vy-=yf*r,e.y+=e.vy*r,o>=0&&e.y<=o+.01&&(e.y=o,e.vy=0,e.fell=e.top-o,e.top=void 0);else if(e.y<0||o<0)e.vy-=yf*r,e.y+=e.vy*r;else if(!t){let t=Math.exp(-4*r);e.vx*=t,e.vz*=t}if(e.sunk)return 0;let s=Math.max(1,Math.ceil(Math.hypot(e.vx,e.vz)*r/.1));for(let t=0;t<s&&((e.vx||e.vz||e.y<0)&&([e.x,e.z]=mf(e.x+e.vx*r/s,e.z+e.vz*r/s,e.y,e.r,!0)),[e.x,e.z]=Lf(e.x,e.z,e.y,e.r,n,e),!(e.y>=0&&_d(e.x,e.z)<0));t++);return r>0?Math.hypot(e.x-i,e.z-a)/r:0}var Bf=.3,Vf=[[0,1],[1,0],[0,-1],[-1,0]].map(([e,t])=>({nx:e,nz:t,plane:e+t>0?17:5})),Hf=(e,t)=>t%2?e.z:e.x,Uf=(e,t,n)=>{t%2?e.z=n:e.x=n},Wf=(e,t)=>{let n=Vf[t];return e.nx===n.nx&&e.nz===n.nz&&Math.abs((t%2?e.x:e.z)-n.plane)<.06},Gf=(e,t)=>Math.hypot(Hf(e,t.f)-t.x,e.y-t.y),Kf=(e,t)=>Wf(e,t.f)&&Gf(e,t)<Bf*1.7;function qf(e,t){for(let n of t)if(Wf(e,n.f)){let t=Gf(e,n);t<Bf&&t>1e-4&&(Uf(e,n.f,n.x+(Hf(e,n.f)-n.x)/t*Bf),e.y=n.y+(e.y-n.y)/t*Bf)}}function Jf(e,t,n){let r=n.find(n=>Wf(e,n.f)&&Wf(t,n.f));if(!r)return;let i=r.f,a=Hf(e,i)-Hf(t,i),o=e.y-t.y,s=Math.hypot(a,o);if(qf(e,n),s<1e-4||(Hf(e,i)-Hf(t,i))*a+(e.y-t.y)*o>s*s*.5)return;let c=n.find(t=>t.f===i&&Math.abs(Gf(e,t)-Bf)<.05);if(!c)return;let l=-(e.y-c.y)/Bf,u=(Hf(e,i)-c.x)/Bf,d=a*l+o*u>=0?1:-1;Uf(e,i,Hf(e,i)+l*d*s*.8),e.y+=u*d*s*.8,qf(e,n)}function Yf(e,t){let n=0,r=e=>Math.atan2(e.y-t.y,Hf(e,t.f)-t.x);for(let i=1;i<e.length;i++)if(Kf(e[i-1],t)&&Kf(e[i],t)){let t=r(e[i])-r(e[i-1]);n+=Math.atan2(Math.sin(t),Math.cos(t))}return n}function Xf(e,t){for(let n=e.length-1;n>0;n--){let r=e[n-1],i=e[n];if(r.ny||i.ny||r.nx!==i.nx||r.nz!==i.nz||Nd(r,i)<.3)continue;let a={...Md(r),x:(r.x+i.x)/2,y:(r.y+i.y)/2,z:(r.z+i.z)/2};t.some(e=>Wf(a,e.f)&&Gf(a,e)<1.3)&&e.splice(n,0,a)}}function Zf(e,t,n,r,i){for(let a of t){let t=Yf(e,a);if(Math.abs(t)<gf)continue;let o=_f(e,n,r,i,e=>Wf(e,a.f)&&Gf(e,a)<.6),{nx:s,nz:c,plane:l}=Vf[a.f],u=l+(s+c)*.012,d={i:a.i,end:o,t:0,free:0,spin:o?Math.sign(t):-Math.sign(t)};Qf(e,d,a),o||e.reverse();let f=e[e.length-1],p=Math.atan2(f.y-a.y,Hf(f,a.f)-a.x);for(let t=0;t<=9;t++){let n=p+d.spin*t*.52,r=a.x+Math.cos(n)*Bf;e.push({x:s?u:r,y:a.y+Math.sin(n)*Bf,z:s?r:u,nx:s,ny:0,nz:c})}return o||e.reverse(),d}return null}function Qf(e,t,n){t.end||e.reverse();let r=e.findIndex(e=>Wf(e,n.f)&&Gf(e,n)<.6);r>=0&&(e.length=Math.max(1,r)),e.length===1&&e.push(Md(e[0])),t.end||e.reverse()}function $f(e,t,n,r){let i=t.end?[...e].reverse():e;for(let e of i){if(!Wf(e,n.f)||Gf(e,n)>.42)break;e.x+=r}}function ep(e,t,n){let{nx:r,nz:i,plane:a}=Vf[n.f],o=e=>[Hf(e,n.f)-n.x,(e.ny?e.y-((n.f%2?e.x:e.z)-a)*(r+i):e.y)-n.y],s=t?[...e].reverse():e,c=o(s.find(e=>Math.hypot(...o(e))>.7)??s[s.length-1]),l=Math.hypot(c[0],c[1])||1;return[c[0]/l,c[1]/l]}var tp={z_donna:{cone:120,see:3,hear:2,speed:2,alarm:!0,wait:!0,relight:!0},z_uomo:{cone:20,see:5,hear:4,speed:4,torch:!0}},np=.6,rp=1,ip=.55,ap=.5,op=()=>({mode:`patrol`,ang:Math.random()*6.28,path:[],plan:0,rest:Math.random()*1.5,base:0,roam:!0,last:null,mem:0,sure:!1,lamp:null,work:0,caller:null,home:null,stuck:0,halt:0,torch:0,pick:0}),sp=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),[cp,lp]=[Math.floor(Zu(Vu.f,Vu.u,Vu.d)[0]),Math.floor(Zu(Vu.f,Vu.u,Vu.d)[1])];function up(e,t){let n=new Uint8Array(484);for(let e=0;e<22;e++)for(let t=0;t<22;t++){let r=ud(t,e);n[e*22+t]=+(r===`.`||r===`D`)}for(let t of e)if(!t.flat&&t.y>-.3)for(let e=Math.floor(t.z)-1;e<=t.z+1;e++)for(let r=Math.floor(t.x)-1;r<=t.x+1;r++)r>=0&&e>=0&&r<22&&e<22&&Math.abs(r+.5-t.x)<(t.hw??.4)+.32&&Math.abs(e+.5-t.z)<(t.hw??.4)+.32&&(n[e*22+r]=0);return t&&dp()&&(n[lp*22+cp]=0),n}var dp=()=>!1,fp=e=>{dp=e};function pp(e,t){let n=Math.floor(e.z)*22+Math.floor(e.x),r=new Float32Array(484).fill(1/0),i=new Int16Array(484).fill(-1),a=[n];r[n]=0;for(let e=0;e<a.length;e++){let n=a[e],o=n%22,s=(n-o)/22;for(let e=-1;e<=1;e++)for(let c=-1;c<=1;c++){let l=o+c,u=s+e;if(!c&&!e||l<0||u<0||l>=22||u>=22||!t[u*22+l]||c&&e&&!(t[s*22+l]&&t[u*22+o]))continue;let d=r[n]+(c&&e?1.414:1);d<r[u*22+l]-.001&&(r[u*22+l]=d,i[u*22+l]=n,a.push(u*22+l))}}return{d:r,prev:i}}var mp=(e,t,n)=>{let r=Math.hypot(n.x-t.x,n.z-t.z),i=Math.ceil(r/.12);for(let r=1;r<=i;r++){let a=t.x+(n.x-t.x)*r/i,o=t.z+(n.z-t.z)*r/i;for(let[t,n]of[[.32,.32],[-.32,.32],[.32,-.32],[-.32,-.32]])if(!e[Math.floor(o+n)*22+Math.floor(a+t)])return!1}return!0};function hp(e,t,n,r=!1){let i=up(n,r),{d:a,prev:o}=pp(e,i),s=Math.floor(t.z)*22+Math.floor(t.x),c=a[s]<1/0;if(!c){let e=1/0;for(let n=0;n<484;n++)if(a[n]<1/0){let r=Math.hypot(n%22+.5-t.x,Math.floor(n/22)+.5-t.z);r<e&&(e=r,s=n)}}let l=[];for(let e=s;e>=0&&o[e]>=0;e=o[e])l.unshift({x:e%22+.5,z:Math.floor(e/22)+.5});if(c){let e={x:t.x,z:t.z};if(!l.length)return[e];mp(i,l[l.length-1],e)&&l.push(e)}let u=[],d=e;for(let e=0;e<l.length;){let t=l.length-1;for(;t>e&&!mp(i,d,l[t]);)t--;u.push(d=l[t]),e=t+1}return u}function gp(e,t){let{d:n}=pp(e,up(t,!0)),r=e.mind.home,i=[],a=[];for(let e=0;e<484;e++)n[e]>=1&&n[e]<=14&&ud(e%22,Math.floor(e/22))!==`D`&&(a.push(e),n[e]>=3&&(!r||Math.hypot(e%22+.5-r.x,Math.floor(e/22)+.5-r.z)<5)&&i.push(e));let o=i.length?i:a;if(!o.length)return[];let s=o[Math.floor(Math.random()*o.length)];return hp(e,{x:s%22+.5,z:Math.floor(s/22)+.5},t,!0)}function _p(e,t,n){let{d:r}=pp(e,up(t,!1)),i=null,a=1/0;for(let e of Tu){let t=r[Math.floor(e.z)*22+Math.floor(e.x)];n(e)&&t<a&&(a=t,i=e)}return i}function vp(e,t,n,r){let i=tp[e.sheet],a=Math.hypot(t-e.x,n-e.z);return a<=i.see&&(a<.3||Math.abs(sp(e.mind.ang,Math.atan2(n-e.z,t-e.x)))<=i.cone*Math.PI/360)&&(Td(e.x,e.z,t,n,e.y+1.5,r)||Td(e.x,e.z,t,n,e.y+1.5,e.y+1))}var yp=(e,t,n=4)=>{for(let r=.1;r<n;r+=.1){let n=e.x+Math.cos(t)*r,i=e.z+Math.sin(t)*r;if(n<0||i<0||n>=22||i>=22||!Td(e.x,e.z,n,i,1.5,1.5))return r}return n},bp=.9;function xp(e,t){let n=t=>Math.min(...[-1,-.5,0,.5,1].map(n=>yp(e,t+n*bp)));if(n(t)>=2)return t;let r=Array.from({length:24},(e,r)=>{let i=r*Math.PI/12;return{b:i,r:n(i),t:Math.abs(sp(t,i))}}),i=Math.min(2,Math.max(...r.map(e=>e.r))-.1);return r.filter(e=>e.r>=i).sort((e,t)=>e.t-t.t)[0].b}var Sp=e=>!e.off&&!e.gone,Cp=e=>e.mind.mode===`chase`||e.mind.mode===`wait`;function wp(e){let t=e.mind;Object.assign(t,{mode:`patrol`,path:[],plan:0,rest:1.2,base:t.ang,roam:!1,last:null,sure:!1,lamp:null,caller:null,home:tp[e.sheet].torch?{x:e.x,z:e.z}:null})}function Tp(e,t,n){let r=e.mind;(r.mode===`patrol`||r.mode===`light`)&&Object.assign(r,{mode:`patrol`,path:[],lamp:null,rest:2,roam:!1,base:Math.atan2(n-e.z,t-e.x)})}function Ep(e,t,n){let r=e.mind;return r.torch===1&&(Object.assign(r,{torch:2,mode:`fetch`,lamp:null,path:[],last:{x:t,z:n}}),!0)}function Dp(e,t){let n=Math.hypot(t.x-e.x,t.z-e.z),r=tp[e.sheet].hear,i=t.pts.some(t=>vp(e,t.x,t.z,t.y)),a=n<=r||t.pts.some(t=>Math.hypot(t.x-e.x,t.z-e.z)<=r),o=i&&t.seen,s=o||t.human&&(t.noisy&&n<=r||n<.6);return{prey:t,gap:n,cone:i,near:a,sees:o,sensed:s,rank:s?0:i||a?1:2}}function Op(e,t,n,r,i,a){let o=e.mind,s=tp[e.sheet];if(o.plan-=i,o.halt-=i,e.mire&&(o.mode===`fetch`||o.mode===`light`)&&wp(e),o.pick>0){o.pick-=i,e.walk=e.wx=e.wz=0;return}let{prey:c,gap:l,cone:u,near:d,sees:f,sensed:p}=r.map(t=>Dp(e,t)).sort((e,t)=>e.rank-t.rank||e.gap-t.gap)[0]??{prey:null,gap:1/0,cone:!1,near:!1,sees:!1,sensed:!1};if(p){if(f&&s.alarm){Cp(e)||a(c);for(let n of t)n!==e&&(n.mind.caller=e)}if(o.last={x:c.x,z:c.z},o.mem=rp,o.home=null,o.sure=!f&&l>=.6&&c.human,o.mode!==`fetch`){let t=!e.mire&&s.torch&&o.torch!==1?_p(e,n,Sp):null;t?(o.mode=`fetch`,o.lamp=t,o.path=[]):(Cp(e)||(o.plan=0),o.mode=`chase`)}}else o.mode===`chase`?s.wait&&!o.sure&&(u||d)?o.mode=`wait`:!o.sure&&(o.mem-=i)<=0&&wp(e):o.mode===`wait`&&!u&&!d&&wp(e);if(o.caller&&!(t.includes(o.caller)&&Cp(o.caller))&&(o.mode===`rally`&&wp(e),o.caller=null),o.caller&&(o.mode===`patrol`||o.mode===`light`)&&(o.mode=`rally`,o.plan=0),s.relight&&!e.mire&&o.mode===`patrol`){let t=Tu.find(t=>t.off&&!t.gone&&vp(e,t.x,t.z,1.5));t&&_p(e,n,e=>e===t)&&(o.mode=`light`,o.lamp=t,o.path=[],o.plan=0)}let m=null,h=.1,g=(t,r,i=.1)=>{h=i,o.plan<=0&&(o.plan=r,o.path=hp(e,t,n)),Math.hypot(t.x-e.x,t.z-e.z)<i&&(o.path=[]),m=Math.atan2(t.z-e.z,t.x-e.x)};if(o.mode===`patrol`){if(o.path.length===1){let t=o.path[0];Math.hypot(t.x-e.x,t.z-e.z)<1.2&&yp(e,Math.atan2(t.z-e.z,t.x-e.x),1.6)<1.6&&(o.path=[])}o.path.length?(o.base=o.ang,o.roam=!0):(o.roam&&(o.roam=!1,o.base=xp(e,o.base)),o.rest-=i,m=o.base+Math.sin(o.rest*2.6)*bp,o.rest<=0&&(o.path=gp(e,n),o.rest=1.6+Math.random()))}else if(o.mode===`chase`)g(o.last,.3,c&&!c.human&&!o.sure?.9:.35),o.sure&&!o.path.length&&(o.sure=!1,o.mem=rp);else if(o.mode===`wait`)o.path=[],m=Math.atan2(o.last.z-e.z,o.last.x-e.x);else if(o.mode===`rally`){let n=o.caller,r=t.indexOf(e)*2.4;g({x:n.x+Math.cos(r)*1.1,z:n.z+Math.sin(r)*1.1},.5,.35),o.path.length||(m=Math.atan2(n.mind.last.z-e.z,n.mind.last.x-e.x))}else{let t=o.mode===`fetch`?Sp:e=>!!e.off&&!e.gone;if(o.lamp&&t(o.lamp)||(o.lamp=o.mode===`fetch`?_p(e,n,Sp):null,o.work=0,o.plan=0),!o.lamp)o.mode===`fetch`?(o.mode=`chase`,o.mem=rp):wp(e);else{let t=o.lamp;g(t,1,.3),Math.hypot(t.x-e.x,t.z-e.z)<.4?(o.path=[],m=Math.PI/2-t.face*Math.PI/2+Math.PI,o.work+=i,o.work>.55&&(o.work=0,o.lamp=null,o.plan=0,o.mode===`light`?(t.off=!1,wp(e),o.roam=!0):(o.torch===2?t.off=!0:(t.gone=!0,o.pick=ap),o.torch=1,o.mode=`chase`,o.sure=!0))):o.work=0}}e.mire&&(o.path=[],o.roam=!1,o.stuck=0);let _=e.x,v=e.z,y=o.path[0],b=m??o.ang,x=0;if(y){let t=y.x-e.x,n=y.z-e.z,r=Math.hypot(t,n);if(r<(o.path.length>1?.1:h))o.path.shift();else{b=Math.atan2(n,t);let a=t/r,c=n/r;for(let t of[0,.35,.75]){let n=e.x+a*t,r=e.z+c*t;if(ud(n,r)===`D`){Fu(n,r)||(o.halt=.3),Iu(n,r);break}}if(x=o.halt>0?0:Math.min(r,s.speed*np*i*Math.max(.1,Math.cos(sp(o.ang,b)))),x>0){let[t,n]=mf(e.x+a*x,e.z+c*x,0,e.r,!0),r=hd(t,n);(r===0||r>0&&r<=e.y+.01)&&(e.x=t,e.z=n)}}}let S=Math.hypot(e.x-_,e.z-v);if(o.stuck=x>0&&S<x*.3?o.stuck+i:0,o.stuck>.7&&(o.stuck=0,o.path=[],o.plan=0),!e.mire)for(let n of t){let t=e.x-n.x,r=e.z-n.z,a=Math.hypot(t,r);if(n===e||a>.6||n.y<0)continue;let o=(.6-a)*Math.min(.5,i*5),s=a>.01?0:1,[c,l]=mf(e.x+(s||t/a)*o,e.z+(s?0:r/a)*o,0,e.r,!0);hd(c,l)===hd(e.x,e.z)&&(e.x=c,e.z=l)}let C=e.mire?1.5:7;o.ang+=Math.max(-1,Math.min(1,sp(o.ang,b)/(i*C||1)))*i*C,e.fx=Math.cos(o.ang),e.fz=Math.sin(o.ang),e.wx=i?(e.x-_)/i:0,e.wz=i?(e.z-v)/i:0,e.walk=S>.2*i?e.walk+S*6.2:0}var kp=.075;function Ap(e){let t=document.createElement(`canvas`);t.width=16,t.height=72;let n=t.getContext(`2d`),r=7,i=()=>(r=r*16807%0x7fffffff)/0x7fffffff,a=[.34,.42,.55,.8,1.25,.95,.62,.44];for(let e=0;e<72;e++)for(let t=0;t<16;t++){let r=i()<.5*Math.max(0,1-e/12),o=a[t%8]*(.93+.14*i());n.fillStyle=r?`rgb(${120*o},${74*o},${52*o})`:`rgb(${150*o},${172*o},${204*o})`,n.fillRect(t,e,1,1)}for(let e=0;e<7;e++)n.fillStyle=e%2?`#c8d8ee`:`#30343e`,n.fillRect(Math.floor(i()*16),14+Math.floor(i()*50),1,2+Math.floor(i()*3));return{iron:new ca({map:vu(t,!0),emissive:921620,roughness:.3,metalness:.6}),rim:new ca({color:4866104,emissive:789001,roughness:.8,metalness:.3}),rod:new Gi(kp,kp,e+.2,10).rotateX(-Math.PI/2),collar:new Gi(kp*1.9,kp*2.3,.14,8).rotateX(Math.PI/2)}}var jp=60,Mp=6.2,Np=2.5,Pp=.2,Fp=(e,t,n,r)=>{let[i,a]=Zu(t,n,Np);return{k:r,fl:e,f:t,x:i,z:a,y:3.7,hp:jp,hpMax:jp,squeeze:!1,tight:0,hit:0,wet:!1}},Ip=[[0,2,9],[1,2,13.5],[0,1,13.45],[2,3,12]].map(([e,t,n],r)=>Fp(e,t,n,r)),Lp=Ip[0];function Rp(){for(let e of Ip)Object.assign(e,{hp:jp,squeeze:!1,tight:0,hit:0,wet:Math.random()<Pp});Ip.some(e=>e.wet)||(Ip[Math.floor(Math.random()*Ip.length)].wet=!0)}var zp=.007,Bp=86*zp/2,Vp=Mp/2/zp,Hp=Mp/2-88*zp,Up=Bp*.72,Wp=e=>[-1,1].map((t,n)=>({i:2+e.k*2+n,f:e.f,x:Hf(e,e.f)+t*Hp,y:e.y,pipe:e.k})),Gp=e=>[Math.PI,-Math.PI/2,0,Math.PI/2][e];function Kp(e,t,n,r,i=0,a=1,o=1,s=1){let c=t.clone().sub(e).normalize(),l=n.clone().addScaledVector(c,-n.dot(c)).normalize(),u=c.clone().cross(l),d=[],f=[],p=[],m=[],h=[];(u.y>.1||Math.abs(u.y)<=.1&&u.x<0)&&u.negate();for(let n=0;n<=20;n++)for(let c of[0,1]){let g=n/20*Math.PI*2,_=l.clone().multiplyScalar(Math.cos(g)).addScaledVector(u,Math.sin(g)),v=(c?t:e).clone().addScaledVector(_,r),y=c?s:o;if(d.push(v.x,v.y,v.z),f.push(_.x,_.y,_.z),p.push(c?a:i,.5-.5*Math.sin(g)),m.push(y,y,y),n<20&&!c){let e=n*2;h.push(e,e+1,e+2,e+1,e+3,e+2)}}let g=new Ar;return g.setAttribute(`position`,new W(d,3)),g.setAttribute(`normal`,new W(f,3)),g.setAttribute(`uv`,new W(p,2)),g.setAttribute(`color`,new W(m,3)),g.setIndex(h),g}var qp=new U(0,.6,-1),Jp=(e,t,n,r)=>{let i=document.createElement(`canvas`);return i.width=n,i.height=r,i.getContext(`2d`).drawImage(q.tubo,e,t,n,r,0,0,n,r),vu(i,!0)},Yp=(e,t={})=>new ca({map:e,color:0xffe2c4,emissive:0x9a7a5c,emissiveMap:e,roughness:.85,metalness:.1,vertexColors:!0,side:2,alphaTest:.5,...t}),Xp=14,Zp={uSpot:{value:Array.from({length:Xp},()=>new Jt)},uSpots:{value:0}};function Qp(e,t,n){let r=new U;e.updateMatrixWorld(),t.length>Xp&&t.sort((e,t)=>Math.hypot(e.x-n.x,e.z-n.z)-Math.hypot(t.x-n.x,t.z-n.z)),Zp.uSpots.value=Math.min(Xp,t.length),t.slice(0,Xp).forEach((t,n)=>{r.set(t.x,t.y,t.z).applyMatrix4(e.matrixWorldInverse),Zp.uSpot.value[n].set(r.x,r.y,-r.z,t.r)})}var $p=(e,t=!1)=>(e.transparent=!0,e.forceSinglePass=!0,e.customProgramCacheKey=()=>`veil`+t,e.onBeforeCompile=e=>{Object.assign(e.uniforms,Zp),e.fragmentShader=`uniform vec4 uSpot[${Xp}]; uniform int uSpots;
`+e.fragmentShader.replace(`#include <alphatest_fragment>`,`#include <alphatest_fragment>
  ${t?``:`if (vNormal.z < 0.0) discard;`}
  float veil = 1.0;
  for (int i = 0; i < ${Xp}; i++) { if (i >= uSpots) break; vec4 s = uSpot[i]; if (vViewPosition.z > s.z - 0.25) continue; vec2 d = -vViewPosition.xy - s.xy; if (s.w < 0.0) d.y *= 0.6; veil = min(veil, smoothstep(abs(s.w), abs(s.w) * 2.6, length(d))); }
  diffuseColor.a = mix(0.16, 1.0, veil);`)},e),em=()=>Yp(Jp(0,163,180,86));function tm(e,t,n,r){let i=new Hr({color:7321855}),a=new Ui(.045,.13,.045),o=new On;e.add(o);let s=t.flatMap((e,t)=>Array.from({length:9},(n,r)=>{let s=new G(a,i);return o.add(s),{d:s,o:e,ph:r/9+t*.37}})),c=new Hr({color:3111128,transparent:!0,opacity:.42,depthWrite:!1}),l=t.map(e=>{let t=new G(new Wi(r,18).rotateX(-Math.PI/2),c);return t.position.set(e[0],n+.015,e[2]),t.scale.z=.75,o.add(t),t});return(e,t)=>{if(o.visible=e,e){for(let{d:e,o:r,ph:i}of s){let a=r[1]-n,o=Math.sqrt(a/7)+.12,s=(t*.9+i)%1*o,c=r[1]-7*s*s;e.visible=c>n,e.position.set(r[0]+Math.sin(i*40)*.06,c,r[2]+Math.cos(i*40)*.06)}l.forEach((e,n)=>{let r=1+.05*Math.sin(t*3+n);e.scale.set(r,1,.75*r)})}}}function nm(e,t){let n=new On,r=em(),i=new U;n.rotation.y=Gp(t.f),e.add(n);for(let e of[1,-1])n.add(new G(Kp(i,new U(e*.56,0,0),qp,hf/2,96/180,1),r));let a=tm(n,[[-.5,-.1,-.1],[.5,-.1,.05]],-hf/2,.42);return n.mats=[r],n.tick=e=>a(t.wet,e),n}function rm(e,t,n=0,r=!1){let{y:i}=t,a=new On;a.position.set(t.x,0,t.z),a.rotation.y=Gp(t.f),e.add(a);let o=(e,t=i,n=0)=>new U(e,t,n),s=qp,c=$p(Yp(Jp(20,27,170,86))),l=$p(Yp(Jp(20,18,35,101))),u=$p(em(),!0),d=$p(new ca({color:1840658,roughness:1,side:2}),!0),f=new ca({color:4866104,emissive:789001,roughness:.8,metalness:.3}),p=(e,t,n)=>{let r=new G(t,n);return r.renderOrder=3,e.add(r),r},m=(e,t,n,r=s,i=l,a=35*zp,o=Bp*101/86,c=Bp*.9)=>{let u=t.clone().addScaledVector(n,-a/2),f=t.clone().addScaledVector(n,a/2);p(e,Kp(u,f,r,o),i);for(let t of[u,f]){let r=p(e,new Xi(c,o,20),d);r.position.copy(t),r.quaternion.setFromUnitVectors(new U(0,0,1),n)}},h=new U(1,0,0),g=new U(0,1,0),_=new On,v=new On,y=new On;a.add(_),_.add(v,y);for(let e of[1,-1]){let t=t=>0-e*(Vp-t)*zp,n=t(0);p(v,Kp(o(n),o(0),s,Bp,-20/170,2.4873949579831933),c);for(let e=207;e<422.85714285714283;e+=170)m(v,o(t(e)),h);p(y,Kp(o(n),o(t(180)),s,Bp,0,1),u),m(_,o(t(37)),h);let r=.36,a=new Zi(r,Bp,16,8,Math.PI/2),d=a.attributes.uv;for(let e=0;e<d.count;e++)d.setXY(e,.3+d.getX(e)*.4,1-Math.abs(2*(d.getY(e)%1)-1)*.9);let f=p(_,a,$p(Yp(c.map,{vertexColors:!1})));f.position.set(n,i+r,0),f.rotation.z=e>0?Math.PI:-Math.PI/2;let b=n-e*r,x=new U(0,0,-1);p(_,Kp(o(b,i+r),o(b,ku-.05),x,Bp,.3,1.8,1,0),$p(Yp(c.map,{emissiveMap:null,emissive:0,color:0xffd8b0}))),m(_,o(b,i+r+.1),g,x,l,.16);let S=t(88),C=new U(0,0,1),w=new U(0,.8,-.6);p(_,Kp(o(S,i,.18059999999999998),o(S,i,2.6),w,Up,.25,3.1678338001867417),c),m(_,o(S,i,2.45),C,w,l,.1,Up*1.32,Up*.9),m(_,o(S,i,.371),C,w,l,.13,Up*1.22,Up*.9),m(_,o(S),h,s,c,Up*2.5,Bp*1.1)}let b=Array.from({length:16},(e,t)=>{let n=p(a,new Ui(.05+t%3*.03,.05,.07),f);return n.visible=!1,{m:n,v:new U}}),x=tm(a,(r?[-1]:[-1,1]).map(e=>[e*277.85714285714283*zp,i-Bp*.6,0]),n,r?.001:.38),S=e=>{for(let t of b.slice(0,e))t.m.visible=!0,t.m.position.set(0+(Math.random()-.5)*2.6,i,0+(Math.random()-.5)*.5),t.v.set((Math.random()-.5)*3,Math.random()*2.5,(Math.random()-.5)*3)},C=t.hp,w=0;return(e,r)=>{let i=t.hp>0;t.hp<C&&r>=0&&((w+=C-t.hp)>5||!i)&&(w=0,S(i?6:16)),C=t.hp,v.visible=i,y.visible=!i,r=Math.max(0,r);let a=(t.squeeze?.02+.03*t.tight:0)+Math.max(0,t.hit)*.25;_.position.set(0,Math.sin(e*47)*a,Math.sin(e*39)*a),x(!i&&t.wet,e);for(let e of b)e.m.visible&&(e.v.y-=14*r,e.m.position.addScaledVector(e.v,r),e.m.rotation.x+=r*9,e.m.rotation.z+=r*7,e.m.position.y<n&&(e.m.visible=!1))}}function im(e,t,n,r,i,a=1,o=1){let s=document.createElement(`canvas`);s.width=r,s.height=i,s.getContext(`2d`).drawImage(e,t,n,r,i,0,0,r,i);let c=vu(s,!0);return c.repeat.set(a,o),c}var am=(e,t=0xffffff)=>new ca({map:e,color:t,roughness:1,metalness:0});function om(e,t,n,r){let i={p:[],uv:[]},a={p:[],uv:[]},o=(i,a)=>r??Math.max(n+.01,Cd(e+i/9,t+a/9)),s=(e,t,n)=>{for(let r of[0,1,2,0,2,3])e.p.push(t[r][0]-.5,t[r][1],t[r][2]-.5),e.uv.push(...n[r])};for(let e=0;e<9;e++)for(let t=0;t<9;t++){let r=[[e,t+1],[e+1,t+1],[e+1,t],[e,t]];s(a,r.map(([e,t])=>[e/9,o(e,t),t/9]),r.map(([e,t])=>[e/9,1-t/9])),n>1&&s(i,[...r].reverse().map(([e,t])=>[e/9,n,t/9]),r.map(([e,t])=>[e/9,t/9]))}for(let[r,a]of[[1,0],[-1,0],[0,1],[0,-1]])if(!(n<=1&&yd(e+r+.5,t+a+.5,.2)&&!`PR`.includes(ud(e+r,t+a))))for(let e=0;e<9;e++){let t=e=>a>0?[e,9]:a<0?[9-e,0]:r>0?[9,9-e]:[0,e],[c,l]=t(e),[u,d]=t(e+1),f=o(c,l),p=o(u,d);s(i,[[c/9,n,l/9],[u/9,n,d/9],[u/9,p,d/9],[c/9,f,l/9]],[[e/9,n/2],[(e+1)/9,n/2],[(e+1)/9,p/2],[e/9,f/2]])}let c=e=>{let t=new Ar;return t.setAttribute(`position`,new W(e.p,3)),t.setAttribute(`uv`,new W(e.uv,2)),t.computeVertexNormals(),t};return{side:c(i),top:c(a)}}function sm(e){let t=document.createElement(`canvas`);t.width=t.height=e*64;let n=t.getContext(`2d`);n.imageSmoothingEnabled=!1;let r=(e,t,n)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7+(J-1)*19.3)*43758.5453;return r-Math.floor(r)},i=(e,t)=>{let n=t*e.reduce((e,t)=>e+t,0),r=0;for(;r<e.length-1&&(n-=e[r])>0;)r++;return r},a=[5,2,3,2,2,1.5],o=[3,2,3,4,3,3,1.5,1,.5,.7];for(let t=0;t<e;t++)for(let s=0;s<e;s++){let e=i(a,r(s,t,1));n.drawImage(q.slabs,e*128+s%2*64,t%2*64,64,64,s*64,t*64,64,64);let c=r(s,t,2)-.5;n.fillStyle=c>0?`rgba(255,235,205,${c*.16})`:`rgba(0,0,0,${-c*.4})`,n.fillRect(s*64,t*64,64,64),r(s,t,3)>.42||(n.save(),n.translate((s+.5)*64,(t+.5)*64),n.rotate(Math.floor(r(s,t,4)*4)*Math.PI/2),r(s,t,5)>.5&&n.scale(-1,1),n.drawImage(q.slabs,i(o,r(s,t,6))*64,128,64,64,-32,-32,64,64),n.restore())}return t}function cm(e){let t=sm(22),n=t.getContext(`2d`);if(J===zu.from){let[e,t]=Zu(zu.f,zu.u-zu.w/2,0),[r,i]=Zu(zu.f,zu.u+zu.w/2,zu.d);n.fillStyle=`#020203`,n.fillRect(Math.min(e,r)*64,Math.min(t,i)*64,Math.abs(r-e)*64,Math.abs(i-t)*64)}let r=[],i=[];for(let[t,n,a]of e)for(let[e,o]of[[0,0],[0,1],[1,1],[0,0],[1,1],[1,0]]){let s=t-.5+e,c=a-.5+o;r.push(s,n+.35,c),i.push(s/22,1-c/22)}let a=new Ar;return a.setAttribute(`position`,new W(r,3)),a.setAttribute(`uv`,new W(i,2)),a.computeVertexNormals(),new G(a,am(vu(t),9736847))}var lm=()=>({p:[],uv:[]}),um=(e,t,n)=>{for(let r of[0,1,2,0,2,3])e.p.push(...t[r]),e.uv.push(...n[r])},dm=(e,t)=>{let n=new Ar;return n.setAttribute(`position`,new W(e.p,3)),n.setAttribute(`uv`,new W(e.uv,2)),n.computeVertexNormals(),new G(n,t)},fm=(e,t)=>{let n=Math.sin(e*91.7+t*47.3)*43758.5;return n-Math.floor(n)};function pm(e,t){let{f:n,lo:r,len:i,steps:a}=Lu,o=i*a,s=t?-ku:0,c=t?-2.7:0,l=lm(),u=lm(),d=(e,t,r)=>{let[i,a]=Zu(n,e,t);return[i,r,a]};for(let e=0;e<o;e++){let t=r-e/a,n=r-(e+1)/a,i=s+(e+1)*Ru,o=i-Ru;i<c||(um(l,[d(n,1,i),d(t,1,i),d(t,0,i),d(n,0,i)],[[n/2,0],[t/2,0],[t/2,.5],[n/2,.5]]),um(u,[d(t,1,o),d(t,0,o),d(t,0,i),d(t,1,i)],[[0,0],[1,0],[1,.14],[0,.14]]),um(u,[d(n,1,c),d(t,1,c),d(t,1,i),d(n,1,i)],[[n,c/2],[t,c/2],[t,i/2],[n,i/2]]))}let f=r-i,p=s+ku;um(u,[d(f,0,c),d(f,1,c),d(f,1,p),d(f,0,p)],[[0,0],[1,0],[1,(p-c)/2],[0,(p-c)/2]]);let m=am(im(q.slabs,0,0,128,128),0xa8a49e),h=am(im(q.walls,0,0,85,170),0xb8aea2);m.side=h.side=2,e.add(dm(l,m),dm(u,h))}function mm(e,t){let n=new ca({color:0x9aa0b2,roughness:.5,metalness:.4}),{f:r,u:i,w:a,d:o}=zu,s=(i,a,o,s)=>{let[c,l]=Zu(r,i,a),u=new G(r%2?new Ui(s,.05,o):new Ui(o,.05,s),n);u.position.set(c,t+.02,l),e.add(u)};s(i,o,a+.08,.07),s(i,.03,a+.08,.06);for(let e of[-1,1])s(i+e*a/2,o/2,.07,o);for(let e=1;e<5;e++)s(i-a/2+a*e/5,o/2,.045,o)}function hm(e){let{f:t,u:n,len:r,steps:i,d0:a,d1:o,rise:s}=Bu,c=r*i,l=s/c,u=a,d=o+1,f=lm(),p=lm(),m=lm(),h=lm(),g=(e,n,r)=>{let[i,a]=Zu(t,e,n);return[i,r,a]};for(let e=0;e<c;e++){let t=n+e/i,r=t+1/i,a=(e+1)*l;um(f,[g(t,d,a),g(r,d,a),g(r,u,a),g(t,u,a)],[[t/2,0],[r/2,0],[r/2,(d-u)/2],[t/2,(d-u)/2]]),um(p,[g(t,u,a-l),g(t,d,a-l),g(t,d,a),g(t,u,a)],[[0,0],[d-u,0],[d-u,.08],[0,.08]])}let _=n+r,v=(e,t)=>{let n=e/18,r=Math.abs((t+.5)/28-.5)*2;return e>=0&&e<18&&t>=0&&t<28&&r<.98-.5*n*n-.3*fm(Math.floor(e/2),t<14?3:8)},y=(e,t)=>{let n=-1+t/4,r=n>u-.01&&n<d+.01;return s+(e<=0?0:r?(fm(e,t)-.5)*.05:(fm(e,t)-.3)*.35)},b=(e,t,n=y(e,t))=>g(_+e/4,-1+t/4,n);for(let e=0;e<18;e++)for(let t=0;t<28;t++)if(v(e,t)){let n=(n,r)=>[(e+n)/4/2,(t+r)/4/2];um(m,[b(e,t+1),b(e+1,t+1),b(e+1,t),b(e,t)],[n(0,1),n(1,1),n(1,0),n(0,0)]);for(let[n,r,i,a]of[[1,0,[1,0],[1,1]],[-1,0,[0,1],[0,0]],[0,1,[1,1],[0,1]],[0,-1,[0,0],[1,0]]]){if(v(e+n,t+r))continue;let o=t/4+e/4,c=-1.5-2.5*fm(e+3,t);um(h,[b(e+i[0],t+i[1],c),b(e+a[0],t+a[1],c),b(e+a[0],t+a[1]),b(e+i[0],t+i[1])],[[o,c/2],[o+.25,c/2],[o+.25,s/2],[o,s/2]])}}let x=im(q.slabs,0,0,128,128),S=im(q.walls,0,0,85,170),C=am(x,0xa8a49e),w=am(S,0xb8aea2),T=new Hr({map:im(q.walls,208,60,85,85),color:9414348}),E=new Hr({map:S,color:3819622});for(let e of[C,w,T,E])e.side=2;e.add(dm(f,C),dm(p,w),dm(m,T),dm(h,E));let D=new Ar,O=[g(n,u,.2),g(n,d,.2),g(_,d,s+.18),g(n,u,.2),g(_,d,s+.18),g(_,u,s+.18)];D.setAttribute(`position`,new W(O.flat(),3)),D.setAttribute(`color`,new W([0,0,1,0,1,1].flatMap(e=>[.02*e,.035*e,.08*e]),3)),e.add(new G(D,new Hr({vertexColors:!0,transparent:!0,blending:2,depthWrite:!1,side:2})))}function gm(e){let[t,n]=Zu(Vu.f,Vu.u,Vu.d),r=Vu.r*2+.1,i=document.createElement(`canvas`);i.width=i.height=32;let a=i.getContext(`2d`);a.fillStyle=`#565a66`,a.fillRect(0,0,32,32),a.fillStyle=`#3c3f49`;for(let e=0;e<90;e++)a.fillRect(fm(e,1)*32|0,fm(e,2)*32|0,2,1);a.strokeStyle=`#24262d`,a.lineWidth=2,a.strokeRect(1,1,30,30),a.strokeRect(6,6,20,20),a.fillStyle=`#8b909e`;for(let e of[3,27])for(let t of[3,27])a.fillRect(e,t,2,2);let o=new G(new Ui(r+.24,.06,r+.24),am(im(q.walls,208,60,85,85),9076856));o.position.set(t,.03,n);let s=new G(new Ui(r,.14,r),am(vu(i))),c=new G(new Yi(.42,.42).rotateX(-Math.PI/2).rotateY(Math.PI/4),new Hr({color:0xd83a30}));return c.position.y=.072,s.add(c),s.position.set(t,.06,n),e.add(o,s),(e,t)=>{s.position.y+=((e?0:.06)-s.position.y)*(t<0?1:Math.min(1,t*12)),c.material.color.set(e?4906624:0xd83a30)}}function _m(e){let{x0:t,x1:n,z0:r,z1:i,deck:a,pole:o}=Hu,s=i-r,{iron:c,rim:l,rod:u,collar:d}=Ap(s),f=new On;e.add(f);for(let e of[-1,1]){let t=new G(u,c);t.rotation.y=Math.PI,t.position.set(e*o,-kp,i-s/2+.1),f.add(t);let n=new G(d,l);n.position.set(e*o,-kp,i-.06),f.add(n)}let p=new Gi(.045,.045,o*2,8).rotateZ(Math.PI/2);for(let e of[r+.35,i-.55]){let t=new G(p,c);t.position.set(0,-.16,e),f.add(t)}let m=document.createElement(`canvas`);m.width=80,m.height=192;let h=m.getContext(`2d`);for(let e=0;e<9;e++){let t=Math.round(e*192/9),n=Math.round((e+1)*192/9)-t,r=.8+.3*fm(e,4);h.fillStyle=`rgb(${104*r},${74*r},${48*r})`,h.fillRect(0,t,80,n);for(let r=0;r<14;r++)h.fillStyle=fm(e,r+20)>.5?`rgba(20,12,8,.35)`:`rgba(190,150,105,.16)`,h.fillRect(fm(e,r)*70|0,t+1+(fm(r,e)*(n-3)|0),6+fm(r,e+9)*22|0,1);h.fillStyle=`#1a110a`,h.fillRect(0,t+n-2,80,2),h.fillStyle=`#8b909e`;for(let e of[5,73])h.fillRect(e,t+(n>>1)-1,2,2)}let g=am(vu(m)),_=am(vu(m),9076856);f.add(Object.assign(new G(new Ui(a*2,.12,s-.04),[_,_,g,_,_,_])).translateY(-.06).translateZ(r+s/2));let v=new G(new Yi(n-t,.2).rotateY(Math.PI),new Hr({color:131587}));v.position.set((t+n)/2,-kp,i-.006),e.add(v);for(let r of[-1,1]){let a=new G(new Ui(n-t,.045,.05),l);a.position.set((t+n)/2,-kp+r*.12,i-.02),e.add(a)}return()=>{f.position.x=Uu.x}}function vm(e,t){let n=lm(),r=lm(),i=ku;ku-Ou;for(let e=0;e<4;e++){let a=(t,n,r)=>{let[i,a]=Zu(e,5+t/5,n);return[i,r,a]},o=n=>{let r=5+(n+.5)/5;return t===Lu.from&&e===Lu.f&&r>Lu.lo-Lu.len&&r<Lu.lo-Lu.len+Lu.open},s=n=>t===zu.from-1&&e===zu.f&&Math.abs(5+(n+.5)/5-zu.u)<zu.w/2+.12,c=(n,r)=>n<0||n>=60?.3:s(n)?.05:[.75,.55,.3][r]*(.35+1.1*fm(Math.floor((n+r*1.3)/2.5),e*7+r+t*31)),l=Ou/3;for(let e=-1;e<=60;e++)if(!o(e))for(let t=0;t<3;t++){let o=c(e,t),s=i-t*l,u=s-l,d=e/5,f=(e+1)/5,p=1-t/3;um(n,[a(e,o,u),a(e+1,o,u),a(e+1,o,s),a(e,o,s)],[[d,p-.33],[f,p-.33],[f,p],[d,p]]),um(r,[a(e,o,s),a(e+1,o,s),a(e+1,0,s),a(e,0,s)],[[d,0],[f,0],[f,o],[d,o]]),um(r,[a(e,0,u),a(e+1,0,u),a(e+1,o,u),a(e,o,u)],[[d,0],[f,0],[f,o],[d,o]]);for(let t of[e,e+1])um(r,[a(t,0,u),a(t,o,u),a(t,o,s),a(t,0,s)],[[0,0],[o,0],[o,.23],[0,.23]])}}let a=im(q.walls,208,60,85,85),o=am(im(q.floors,0,18,85,78),0xf0e6d8),s=am(a,0xffffff);o.emissive.set(4866104),o.emissiveMap=o.map,s.emissive.set(9075304),s.emissiveMap=a,o.side=s.side=2,e.add(dm(n,o),dm(r,s)),t===zu.from-1&&mm(e,ku-.06)}function ym(e){let t=new Hr({visible:!1}),n=am(im(q.floors,0,18,85,78)),r=[n,n,t,am(im(q.walls,208,0,85,85),5591114),n,n],i=new Ui(1,.7,1),a=new Dn,o=[];for(let e=0;e<22;e++)for(let t=0;t<22;t++){let n=Su[e][t];n!==`T`&&n!==`V`&&!(n===`S`&&J>Lu.from)&&o.push([t+.5,-.35,e+.5])}let s=new di(i,r,o.length);s.frustumCulled=!1,o.forEach((e,t)=>{a.position.set(...e),a.updateMatrix(),s.setMatrixAt(t,a.matrix)}),e.add(s),e.add(cm(o)),(J===Lu.from||J===Lu.from+1)&&pm(e,J>Lu.from),J===zu.from&&mm(e,0),J===Bu.from&&hm(e);let c=Ip.filter(e=>e.fl===J).map(t=>rm(e,t)),l=J===Hu.from?_m(e):null,u=J===Vu.from?gm(e):null;if(J<Au.length-1)vm(e,J);else{let t=new G(new Ui(12.7,.4,12.7),am(im(q.floors,0,18,832,78,1.2,1)));t.position.set(11,6.2,11),e.add(t)}let d=[],f=[],p=im(q.walls,0,0,85,170),m=im(q.walls,208,60,85,85),h=im(q.walls,416,0,85,85);for(let t=0;t<22;t++)for(let n=0;n<22;n++){let r=Su[t][n];if(!`#PDGX`.includes(r))continue;let i=new On;i.position.set(n+.5,0,t+.5),e.add(i);let a=[],o=(e,t=0xffffff)=>{let n=am(e,t);return a.push(n),n},s=(e,t,n,r,a,o=0,s=0)=>{let c=new G(new Ui(e,t,n),a);return c.position.set(o,r,s),i.add(c),c},c=vd(n,t),l=(e,t,n,r)=>s(c?.14:e,t,c?e:.14,n,r),u=.4,g=(e,r,a,o)=>{let s=om(n,t,e,r);i.add(new G(s.side,a)),o&&i.add(new G(s.top,o))};if(r===`#`||`DGX`.includes(r)){let e=o(m,0xffffff);if(e.emissive.set(9075304),e.emissiveMap=m,g(r===`#`?u:wu,void 0,o(p,0xf0e6d8),e),r===`#`){let e=am(p,0xf0e6d8),t=am(m,0xffffff);e.emissive.set(1315086),t.emissive.set(6970960),t.emissiveMap=m,g(0,u,e,t)}}if(r===`P`){let e=o(p,0xc09a78),t=o(h,0xc09a78);s(1,1,1,.5,[e,e,t,t,e,e])}if(r===`D`){let e=l(1,wu-.28,.28+(wu-.28)/2,o(vu(q.door))),r=new On,a=c?`z`:`x`;r.position[a]=-.5,e.position[a]=.5,r.add(e),i.add(r),f.push({key:t*22+n,pivot:r,k:0,hp:60,shake:0})}let _=new On;if(i.add(_),r===`G`||r===`X`){let e=i.children.length,t=new ca({color:r===`G`?9278374:0xa02a24,roughness:.5,metalness:.6});a.push(t);for(let e=0;e<6;e++){let n=-.42+e*.168;s(.06,wu,.06,wu/2,t,c?0:n,c?n:0)}l(1,.08,.7,t),l(1,.08,wu-.04,t);for(let t of i.children.slice(e))_.add(t)}for(let e of a)e.transparent=!0;d.push({x:n+.5,z:t+.5,c:r,h:r===`P`?1:Cd(n+.5,t+.5),obj:_,mats:a})}{let t=.26,n={p:[],uv:[]},r={p:[],uv:[]},i=(e,t)=>{let n=Math.sin(e*91.7+t*47.3)*43758.5;return n-Math.floor(n)};for(let e=0;e<4;e++){let a=(t,n,r)=>{let i=t/4,a=22+n;return e===0?[i,r,a]:e===1?[a,r,22-i]:e===2?[22-i,r,-n]:[-n,r,i]},o=(t,n)=>.3+(i(Math.floor(t/3),e)-.5)*.16+(i(t,e+9+(n?5:0))-.5)*.12,s=(e,t,n)=>{for(let r of[0,1,2,0,2,3])e.p.push(...t[r]),e.uv.push(...n[r])};for(let i=-1;i<=88;i++){if(J===Bu.from&&e===(Bu.f+1)%4&&i>=(5-Bu.d1-1)*4&&i<(5-Bu.d0)*4)continue;let c=i/4,l=(i+1)/4,u=o(i,t),d=o(i+1,t),f=o(i,0),p=o(i+1,0);s(n,[a(i,t,-.7),a(i+1,t,-.7),a(i+1,t,d),a(i,t,u)],[[c,0],[l,0],[l,.5],[c,.5]]),s(n,[a(i+1,0,-.7),a(i,0,-.7),a(i,0,f),a(i+1,0,p)],[[l,0],[c,0],[c,.5],[l,.5]]),s(r,[a(i,t,u),a(i+1,t,d),a(i+1,0,p),a(i,0,f)],[[c,0],[l,0],[l,.3],[c,.3]])}}let a=am(p,0xf0e6d8),o=am(m,0xffffff);a.emissive.set(1315086),o.emissive.set(6970960),o.emissiveMap=m;for(let[t,i]of[[n,a],[r,o]]){let n=new Ar;n.setAttribute(`position`,new W(t.p,3)),n.setAttribute(`uv`,new W(t.uv,2)),n.computeVertexNormals(),e.add(new G(n,i))}}let g=[];return Tu.forEach((t,n)=>{let r=[[0,1],[1,0],[0,-1],[-1,0]][t.face],i=vu(q.torce);i.repeat.set(1/11,1);let a=new G(new Yi(.75,1.125),new Hr({map:i,transparent:!0,alphaTest:.1}));a.position.set(t.x-r[0]*.47,1.5,t.z-r[1]*.47),a.rotation.y=t.face*Math.PI/2,e.add(a),g.push({tex:i,ph:n*1.7})}),{blocks:d,flames:g,plate:u,doors:f,ride:l,tubes:c}}function bm(e){let t=36+2*ku,n=new G(new Ui(12,t,12),am(im(q.walls,0,0,624,208,12/7.3,t/2.4),0xb8b0a8));e.add(n);let r=Au.map((t,n)=>{ju(n);let r=new On;e.add(r);let i=new Pr(new U(0,-1,0),50),a=ym(r);return r.traverse(e=>{let t=e.material;for(let e of Array.isArray(t)?t:t?[t]:[])e.clippingPlanes=[i]}),{...a,group:r,plane:i,k:+(n===1)}});ju(1);let i=Array.from({length:8},()=>{let t=new qa(0xff9c58,14,7.5*Ed,1.3);return e.add(t),t}),a=()=>{n.position.set(11,10+(1-J)*ku,11),r.forEach((e,t)=>e.group.position.y=(t-J)*ku)};return a(),{show(e){n.visible=e;for(let t of r)t.group.visible=e;for(let t of i)t.visible=e},get blocks(){return r[J].blocks},exit:r[Bu.from].blocks.filter(e=>e.c===`X`),plate:r[Vu.from].plate,place:a,update(e,t,n){r.forEach((e,n)=>{e.k=t<0?+(n===J):Math.max(0,Math.min(1,e.k+(n===J?t/.4:-t/.12))),e.group.visible=n===J||e.k>0,e.plane.constant=e.k===1?50:(n-J)*ku-Ou+e.k*(ku+Ou+.5),n<J&&(e.plane.constant=50)}),r[Hu.from].ride();for(let n of r[J].tubes)n(e,t);r[J].flames.forEach((t,n)=>{let r=Tu[n];t.tex.offset.x=(r.gone?10:r.off?9:1+Math.floor(e*11+t.ph*3)%8)/11});let a=[...kd.map((e,t)=>[e.x,e.y+1.5,e.z,11,t+20]),...Tu.flatMap((e,t)=>{let n=[[0,1],[1,0],[0,-1],[-1,0]][e.face];return e.off||e.gone?[]:[[e.x-n[0]*.1,1.6,e.z-n[1]*.1,14,t]]})];a.length>i.length&&a.sort((e,t)=>Math.hypot(e[0]-n.x,e[2]-n.z)-Math.hypot(t[0]-n.x,t[2]-n.z)),i.forEach((t,n)=>{let r=a[n];if(!r){t.intensity=0;return}t.position.set(r[0],r[1],r[2]);let i=r[4]*1.7;t.intensity=r[3]*Ed**1.3*(1+.06*Math.sin(e*13+i)+.04*Math.sin(e*7.7+i*2))});for(let n of r[J].doors){let r=+!!Au[J].doors.has(n.key);n.k=t<0?r:n.k+(r-n.k)*Math.min(1,t*9),n.pivot.rotation.y=-n.k*1.75;let i=Au[J].wood.get(n.key)??60;i<n.hp&&t>=0&&(n.shake=.25),n.hp=i,n.shake=Math.max(0,n.shake-Math.max(0,t)),n.pivot.visible=i>0,n.pivot.rotation.y+=Math.sin(e*70)*.22*n.shake}}}}var xm=30,Sm=48,Cm=12,wm=Cm*522,Tm=[.009,.05,.015],Em=[.003,.018,.006],Dm=[8e-4,.002,.007],Om=[.005,.014,.045],km=[0,0,0];function Am(e){let t=new gr(new Float32Array(wm*3),3),n=new gr(new Float32Array(wm*3),3),r=new Ar;r.setAttribute(`position`,t),r.setAttribute(`color`,n);let i=new G(r,new Hr({vertexColors:!0,transparent:!0,blending:2,depthWrite:!1,side:2}));i.frustumCulled=!1,e.add(i);let a=0,o=(e,r,i,o)=>{t.setXYZ(a,Math.max(0,Math.min(22,e)),r,Math.max(0,Math.min(22,i))),n.setXYZ(a++,...o)},s=(e,t,n,r)=>{let i=r=>Td(e.x,e.z,e.x+t*r,e.z+n*r,e.y+1.5,e.y+1);if(i(r))return r;let a=0,o=r;for(let e=0;e<6;e++){let e=(a+o)/2;i(e)?a=e:o=e}return a};return(e,c)=>{if(a=0,i.visible=c,c){for(let t of e.slice(0,Cm)){let e=tp[t.sheet],n=t.y+.04,r=e.cone*Math.PI/360,i=null;for(let a=0;a<=xm;a++){let c=t.mind.ang-r+2*r*a/xm,l=Math.cos(c),u=Math.sin(c),d=s(t,l,u,e.see),f=[t.x+l*d,t.z+u*d,d/e.see];if(i){o(t.x,n,t.z,Tm);for(let[e,t,r]of[i,f])o(e,n,t,Tm.map((e,t)=>e+(Em[t]-e)*r))}i=f}for(let r=0;r<Sm;r++){let i=r/Sm*Math.PI*2,a=(r+1)/Sm*Math.PI*2,s=e.hear,c=s-.16,l=(e,r,i)=>o(t.x+Math.cos(e)*r,n,t.z+Math.sin(e)*r,i);l(i,0,km),l(i,c,Dm),l(a,c,Dm),l(i,c,Dm),l(i,s,Om),l(a,s,Om),l(i,c,Dm),l(a,s,Om),l(a,c,Dm)}}r.setDrawRange(0,a),t.needsUpdate=n.needsUpdate=!0}}}var jm=.14,Mm=.04;function Nm(e,t,n){let r=e=>Math.max(...t.map(t=>e.depth(t)));return e.map(e=>({d:e,k:r(e)})).filter(e=>e.k>-n).sort((e,t)=>t.k-e.k).slice(0,4).map(e=>e.d)}var Pm=(e,t)=>t.map(t=>{let n=t.depth(e);return n>-.14&&t.sees(e)?n+jm:0});function Fm(e,t,n,r,i,a){for(let o=0;o<2;o++)n.forEach((n,s)=>{let c=n.depth(e)-r[s]+i*Math.max(.3,1-r[s]*5);if(c<=0||r[s]>50)return;let[l,u]=e.ny?[1,0]:Yd(e.nx,e.nz),d=[l,0,u],f=e.ny?[0,0,1]:[0,1,0],p=(t,r)=>n.depth({...Md(e),x:e.x+t[0]*r,y:e.y+t[1]*r,z:e.z+t[2]*r}),m=p(d,-.04)-p(d,Mm),h=p(f,-.04)-p(f,Mm),g=Math.hypot(m,h);if(g<1e-6)return;m/=g,h/=g;let _=[e.x-t[0],e.y-t[1],e.z-t[2]].reduce((e,t,n)=>e+t*(f[n]*m-d[n]*h),0),v=o?0:Math.sign(_)*c*a,y=m*c-h*v,b=h*c+m*v;e.x+=d[0]*y+f[0]*b,e.y+=d[1]*y+f[1]*b,e.z+=d[2]*y+f[2]*b})}var Im=38,Lm=20,Rm=.088,zm=e=>e.replace(`void main(){`,`attribute vec4 aOwn, aU; attribute vec3 aSide; varying vec4 vOwn, vU; varying vec3 vSide;
void main(){ vOwn = aOwn; vU = aU; vSide = aSide;`),Bm=`
uniform vec4 uL[4]; uniform vec3 uC, uC2, uH; uniform float uTime, uRefl, uGhost, uHole, uWater;
varying vec3 vP, vN, vW, vSide; varying vec4 vOwn, vU;   // vU: di traverso (-1, 1), lungo il corpo in caselle, profondità nel mucchio (0 sotto, 1 sopra), seme
void main(){
  float cut = -9.0; for (int j = 0; j < 4; j++) { vec3 q = vW - uL[j].xyz;
#ifndef RAD
    q.y = max(0.0, q.y);
#endif
    cut = max(cut, uL[j].w - length(q) - vOwn[j]); }
  if (cut > 0.0) discard;
  float x = vU.x, ax = abs(x), z = sqrt(max(0.0, 1.0 - x * x)); vec3 n = normalize(vSide * x + vN * z);
  float hd = min(distance(vP, uC2), distance(vP, uH)); if (uHole > 0.5 && hd < 0.35) discard;
  float lit = max(0.0, dot(n, normalize(vN + vec3(-0.4, 0.35, 0.15)))), shine = pow(max(0.0, dot(n, normalize(vN + vec3(0.1, 0.35, 0.3)))), 22.0);
  float scale = 0.72 + 0.28 * sin(vU.y * 75.0 + ax * 5.0) * sin(x * 9.0 + 1.6);
  float line = smoothstep(0.2, 0.09, ax) + 0.3 * smoothstep(0.14, 0.05, abs(ax - 0.62));   // la riga chiara sul dorso e le due sui fianchi
  // il pelo del liquido: passa sopra e a tratti li copre
  float film = 0.5 + 0.5 * sin(vP.x * 5.1 + vP.y * 4.3 + uTime * 0.9 + 1.7 * sin(vP.z * 4.2 - uTime * 0.7)); film = mix(0.5, 1.0, film) * mix(0.35, 1.0, vU.z);
  vec3 pale = mix(vec3(0.50, 0.42, 0.66), vec3(0.30, 0.52, 0.85), uWater), hot = mix(vec3(1.0, 0.1, 0.1), vec3(0.1, 0.45, 1.0), uWater);
  vec3 col = vec3(0.27, 0.2, 0.39) * (0.1 + 1.0 * lit * lit) * scale + mix(pale * 0.6, hot, smoothstep(0.03, 0.6, uRefl)) * line * (0.35 + 0.65 * lit) + vec3(0.5, 0.45, 0.62) * shine * 0.5;
  col *= film * smoothstep(1.0, 0.7, ax);
  float dd = min(distance(vP, uC), distance(vP, uC2)) * 64.0; col += vec3(1.0, 0.25, 0.2) * (smoothstep(22.0, 0.0, dd) * 0.18 + smoothstep(5.0, 3.0, dd) * 2.0);
  col = mix(col, vec3(0.34, 0.18, 0.6), 0.75 * smoothstep(-0.07, -0.02, cut));
  gl_FragColor = vec4(col, 1.0) * smoothstep(1.0, 0.86, ax) * uGhost;
}`,Vm=e=>{let t=Math.sin(e*127.1+3.7)*43758.5453;return t-Math.floor(t)};function Hm(e,t,n,r,i){let a=e=>{let t=new gr(new Float32Array(1520*e),e);return t.setUsage(ze),t},o=a(3),s=a(3),c=a(3),l=a(4),u=a(4),d=[];for(let e=0;e<Im;e++)for(let t=0;t+1<Lm;t++){let n=(e*Lm+t)*2;d.push(n,n+1,n+3,n,n+3,n+2)}let f=new Ar;f.setAttribute(`position`,o),f.setAttribute(`normal`,s),f.setAttribute(`aSide`,c),f.setAttribute(`aOwn`,l),f.setAttribute(`aU`,u),f.setIndex(d);let p=[[3,1],[6,.3]].map(([i,a])=>{let o=new G(f,new oa({uniforms:{...n,uGhost:{value:a}},vertexShader:zm(t),fragmentShader:Bm,defines:r,transparent:!0,depthWrite:!1,side:2,depthFunc:i,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,blending:5,blendSrc:201,blendDst:205}));return o.frustumCulled=!1,o.renderOrder=5.5,o.visible=!1,e.add(o),o}),m=Array.from({length:Im},(e,t)=>({t:Vm(t)*40,a:.75+.6*Vm(t+50),cx:Math.cos(t*2.4)*.52*Math.sqrt(Vm(t+90)),cy:Math.sin(t*2.4)*.52*Math.sqrt(Vm(t+90)),r:.24+.36*Vm(t+330),turn:Vm(t+370)<.5?-1:1,p:Vm(t+130)*6.3,q:Vm(t+170)*6.3,len:.95+.75*Vm(t+210),fat:.8+.45*Vm(t+250),v:.3+.3*Vm(t+290),in:0,rank:(t*17%Im+.5)/Im})),h=[1,0,0],g=0,_=!0;return{show(e){for(let t of p)t.visible=e;e||(_=!0)},draw(e,t,n){let{c:r,pool:a,rope:d}=e,f=af(r),p=[0];for(let e=1;e<r.length;e++)p.push(p[e-1]+Pd(r[e-1],r[e]));let v=r[0],y=r[r.length-1],b=y.x-v.x,x=y.y-v.y,S=y.z-v.z,C=Math.hypot(b,x,S);if(C>.08){let e=_?1:Math.min(1,t*9);h=h.map((t,n)=>t+([b,x,S][n]/C-t)*e)}let w=+!!e.body;g=_?w:g+Math.max(-1,Math.min(1,(w-g)*20))*Math.min(Math.abs(w-g),t*9/Math.max(.6,f));let T=g*f,E=Md(v),D=[0,0,0],O=[0,1,0],k=1,A=(e,t)=>{let n=Math.max(0,Math.min(f,e));for(;k<r.length-1&&p[k]<n;)k++;for(;k>1&&p[k-1]>n;)k--;let a=r[k-1],o=r[k],s=p[k]-p[k-1],c=s>1e-5?(n-p[k-1])/s:0,l=c<.5?a:o;E.x=a.x+(o.x-a.x)*c,E.y=a.y+(o.y-a.y)*c,E.z=a.z+(o.z-a.z)*c,a.hole&&(E.x=l.x,E.y=l.y,E.z=l.z),E.nx=l.nx,E.ny=l.ny,E.nz=l.nz;let u=Math.max(0,Math.min(1,(f-.2)/.6)),d=r[Math.min(r.length-1,k+1)],m=r[Math.max(0,k-2)],g=d.x-m.x,_=d.y-m.y,v=d.z-m.z,y=Math.hypot(g,_,v)||1;g=g/y*u+h[0]*(1-u),_=_/y*u+h[1]*(1-u),v=v/y*u+h[2]*(1-u);let b=g*E.nx+_*E.ny+v*E.nz;g-=E.nx*b,_-=E.ny*b,v-=E.nz*b;let x=Math.hypot(g,_,v);if(x<.05){if(E.ny)g=1,_=v=0;else{let[e,t]=Yd(E.nx,E.nz);g=e,_=0,v=t}x=1}g/=x,_/=x,v/=x;let S=e-n,C=g*S+(E.ny*v-E.nz*_)*t,w=_*S+(E.nz*g-E.nx*v)*t,T=v*S+(E.nx*_-E.ny*g)*t,D=Math.ceil(Math.hypot(C,w,T)/.2);for(let e=0;e<D;e++)i(E,C/D,w/D,T/D,0);return n},j=Rm*Math.sqrt(e.K),M=new Float32Array(60),N=new Float32Array(60),P=[];m.forEach((r,i)=>{let p=e.coil&&i%3==0,m=+(r.rank<e.arm);r.in=_?m:r.in+Math.max(-1,Math.min(1,(m-r.in)*8))*Math.min(1,t*4);let h=f-T>T?f+.22:-.22,g=e=>{let t=e*r.turn,i=a*(r.cx+.1*Math.sin(n*.5+r.q)+r.r*Math.cos(t+r.p)+.2*Math.cos(2.31*t+r.q)),o=a*(r.cy+.1*Math.cos(n*.43+r.p)+r.r*Math.sin(t+r.p)-.2*Math.sin(1.73*t+r.q));if(r.in<.001)return[T+i,o];let s=.5-.5*Math.cos(e*r.a*.8+r.p),c=T+(h-T)*s,l=d*(1-.35*s)*Math.sin(c*4.6+r.q+e*.5);return[(T+i)*(1-r.in)+c*r.in,o*(1-r.in)+l*r.in]},v=e=>{let t=g(e),n=g(e+.03);return Math.max(.12,Math.hypot(n[0]-t[0],n[1]-t[1])/.03)};r.t+=t*(r.v+e.speed*.25)/v(r.t);let y=r.len*Math.sqrt(e.K),b=y/19,x=r.t,S=Math.min(.3,b/v(x)),C=0,w=0;for(let t=0;t<Lm;t++){if(p){let r=e.coil,a=(Math.floor(i/3)+.5)/Math.ceil(Im/3),o=r.spin*(t*b/.43+n*.8+i*1.9),s=r.r(o)*(1-.14*r.tight*(.7+.3*Math.sin(n*9+i)))+.03+i%2*.02;D[0]=r.x+Math.cos(o)*s,D[1]=r.y+.08+r.h*Math.max(0,Math.min(.96,a+.09*Math.sin(o*1.3+i))),D[2]=r.z+Math.sin(o)*s,O[0]=Math.cos(o),O[1]=0,O[2]=Math.sin(o),P[t]=[99,99,99,99]}else{let[n,r]=g(x),i=A(n,r);t&&(S=Math.min(.3,S*Math.max(.5,Math.min(2,b/(Math.hypot(n-C,r-w)+1e-4))))),C=n,w=r,x-=S,D[0]=E.x,D[1]=E.y,D[2]=E.z,O[0]=E.nx,O[1]=E.ny,O[2]=E.nz,P[t]=e.own(E,i)}M.set(D,t*3),N.set(O,t*3)}for(let e=0;e<3;e++)for(let e=1;e<19;e++){let t=e*3,n=t-3,r=t+3;if(N[n]===N[r]&&N[n+1]===N[r+1]&&N[n+2]===N[r+2]&&N[n]===N[t]&&N[n+1]===N[t+1])for(let e=0;e<3;e++)M[t+e]=M[t+e]*.4+(M[n+e]+M[r+e])*.3}for(let e=0;e<Lm;e++){let t=Math.max(0,e-1)*3,n=Math.min(19,e+1)*3,a=e*3,d=M[n]-M[t],f=M[n+1]-M[t+1],p=M[n+2]-M[t+2],m=N[a],h=N[a+1],g=N[a+2],_=h*p-g*f,v=g*d-m*p,x=m*f-h*d,S=Math.hypot(_,v,x)||1;_/=S,v/=S,x/=S;let C=e/19,w=Math.hypot(d,f,p)>b*6+.15?0:j*r.fat*Math.min(1,Math.sqrt(C*9+.02))*Math.min(1,(1-C)*2.2),T=.004+.004*i/Im;for(let t of[0,1]){let n=(i*Lm+e)*2+t,d=t?1:-1;o.setXYZ(n,M[a]+_*w*d+m*T,M[a+1]+v*w*d+h*T,M[a+2]+x*w*d+g*T),s.setXYZ(n,m,h,g),c.setXYZ(n,_,v,x);let f=P[e];l.setXYZW(n,f[0]??0,f[1]??0,f[2]??0,f[3]??0),u.setXYZW(n,d,C*y,(i+1)/Im,r.p)}}}),_=!1;for(let e of[o,s,c,l,u])e.needsUpdate=!0}}}var Um=(e,t)=>.2*Dt.smoothstep(e,.7,1.1)+.8*Math.max(0,Math.min(1,(e-1)/Math.max(.5,t-1))),Wm=3,Gm=68,Km=.34,qm=32,Jm=`varying vec3 vP, vN, vW; 
#ifdef RAD
uniform float uAxis;
#endif
void main(){ vP = position; vN = normal; vec3 p = position;
#ifdef RAD
  float f = -uAxis / RAD, s = p.x - uAxis, k = max(1e-4, clamp(1. - p.z / FLAT, 0., 1.) / RAD);   // il silo: la carta (vedi chart in silo.ts) si incurva solo qui
  float u = sin(k * s) / k, w = RAD - p.z - (1. - cos(k * s)) / k; p = vec3(w * sin(f) - u * cos(f), p.y, w * cos(f) + u * sin(f));
#endif
  vW = p; gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.0); }`,Ym=`
uniform vec4 uB[${Gm}], uO[${Gm}], uL[4], uS[${qm}]; uniform vec4 uT[${Wm}], uTN[${Wm}], uTO[${Wm}]; uniform vec3 uTD[${Wm}]; uniform int uN; uniform vec3 uC, uC2; uniform float uTime, uRefl, uGhost, uHole, uWater; uniform vec3 uH;
uniform sampler2D uWords; uniform vec3 uWT;
varying vec3 vP, vN, vW;
vec2 flat2(vec3 p){ return vN.y > 0.5 ? p.xz : abs(vN.x * vN.z) > 0.01 ? vec2(p.x * vN.z - p.z * vN.x, -p.y) : abs(vN.x) > 0.5 ? vec2(p.z, -p.y) : vec2(p.x, -p.y); }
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
  for (int i = 0; i < ${Gm}; i++) { vec3 d = p - uB[i].xyz; float w = max(0.0, 1.0 - dot(d,d) / (uB[i].w*uB[i].w)); if (w <= 0.0) continue;
    vec4 o = dome - uO[i]; float cut = max(max(o.x, o.y), max(o.z, o.w)); w *= w * (1.0 - smoothstep(-0.02, 0.0, cut)); f += w; rimL += w * smoothstep(-0.07, -0.03, cut); }
  // il filo: un pezzo d'ombra minimo lungo tutta la corda, che la luce non taglia e che non si sgrana mai
  float sd = 9.0;
  for (int i = 1; i < ${qm}; i++) { if (i >= uN) break; if (uS[i].w < 0.5) continue; vec3 s = uS[i].xyz - uS[i-1].xyz, o = p - uS[i-1].xyz; sd = min(sd, length(o - s * clamp(dot(o, s) / max(1e-5, dot(s, s)), 0.0, 1.0))); }
  f += 1.6 * (1.0 - smoothstep(0.06, 0.14, sd));
  // le punte di freccia: da goccia tonda a cuspide con le alette all'indietro; oltre uno spigolo si piegano con la superficie
  for (int j = 0; j < ${Wm}; j++) { float k = uT[j].w; if (k < 0.01) continue; vec3 N = uTN[j].xyz, q = p - uT[j].xyz; float h = dot(q, N), nn = dot(vN, N);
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
  vec3 col = mix(vec3(0.9, 0.08, 0.1), vec3(0.08, 0.42, 1.0), uWater) * m * 0.4 + vec3(0.12, 0.07, 0.2) * halo;   // le parole restano sul fondo, sotto i vermi
  col += vec3(1.0, 0.25, 0.2) * (smoothstep(22.0, 0.0, dd)*0.18 + smoothstep(5.0, 3.0, dd)*2.0) * a;
  col = mix(col, vec3(0.34, 0.18, 0.6), 0.75 * a * smoothstep(0.3, 0.9, rimL / f));   // il filo viola dove preme contro la luce
  // il punto bloccato è un buco: nero pieno, con l'orlo che ribolle
  float rim = 0.33 + 0.02*sin(uTime*5.0 + vP.x*14.0 + vP.y*11.0 + vP.z*17.0), h = uHole * a;
  col = mix(col, vec3(0.0), h * (1.0 - smoothstep(rim - 0.05, rim, hd)));
  col += h * vec3(0.55, 0.22, 0.95) * smoothstep(0.05, 0.0, abs(hd - rim));
  gl_FragColor = vec4(col, max(a*0.94, halo*0.45)) * uGhost;
}`,Xm=`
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
}`;function Zm(e,t){let n=new ru(t,e,Xm),r={uTime:{value:0},uFade:{value:0},uSize:{value:n.size},uWords:{value:Nl()},uWT:{value:new U(jl.w,jl.h,jl.scale)}};return Object.assign(n.mat.uniforms,r),n.mesh.visible=!1,{actor:n,u:r}}function Qm(e){let t={uTime:{value:0},uOpen:{value:0},uPull:{value:0},uLen:{value:2.2}},n=.3,r=new G(new Yi(2.6,ku+n).translate(0,(ku+n)/2,0),new oa({uniforms:t,vertexShader:Jm,transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205,fragmentShader:`uniform float uTime, uOpen, uPull, uLen; varying vec3 vP;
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
      const float PX = 0.036; vec2 p = (floor(vec2(vP.x, ${ku.toFixed(2)} - vP.y) / PX) + 0.5) * PX;   // a scatti di pixel, come i personaggi
      if (body(p) > 0.5) { gl_FragColor = vec4(0.008, 0.005, 0.014, 1.0); return; }
      float r = max(max(body(p + vec2(PX, 0.0)), body(p - vec2(PX, 0.0))), max(body(p + vec2(0.0, PX)), body(p - vec2(0.0, PX))));
      if (r < 0.5) discard; gl_FragColor = vec4(0.34, 0.18, 0.6, 1.0) * 0.8;   // bordo viola, come l'ombra a terra
    }`}));r.renderOrder=6,r.visible=!1,r.frustumCulled=!1,e.add(r);let i=0;return(e,n,a,o,s)=>{if(e&&!r.visible&&(i=a),r.visible=!!e,!e)return;let c=Math.min(1,(a-i)/1.2);r.position.set(e.x,e.y,e.z),r.rotation.y=n,t.uTime.value=a,t.uOpen.value=1-(1-c)**3,t.uPull.value=o,t.uLen.value=s}}var $m=(e,t)=>e.ring??(e.flat?.5:e.box?(.4+.03)/Math.max(Math.abs(Math.cos(t)),Math.abs(Math.sin(t))):.43),eh=e=>e.high??(e.box?vf(e)+(e.flat?.08:0):1.45),th=.47,nh=24,rh=5;function ih(){let e=[],t=[],n=[],r=(r,i,a,o)=>{for(let[n,s]of[[0,0],[1,0],[1,1],[0,1]])e.push(...r.map((e,t)=>e+i[t]*n+a[t]*s+o[t]*.012)),t.push(...o);n.push(...r.map((e,t)=>e+i[t]/2+a[t]/2))};for(let e=0;e<22;e++)for(let t=0;t<22;t++){let n=dd(ud(t,e));if(!(n<0||Xu(ud(t,e)))){n<5&&r([t,n,e],[1,0,0],[0,0,1],[0,1,0]);for(let[i,a]of[[1,0],[-1,0],[0,1],[0,-1]]){let o=[-2,-1,0,1,2.1,3,4,5,6];for(let s=ud(t+i,e+a)===`V`&&n!==6?0:2;s<8;s++){let n=o[s],c=o[s+1]-n,l=n+c/2;!yd(t+.5,e+.5,l)||!Xu(ud(t+i,e+a))&&yd(t+i+.5,e+a+.5,l)||r([t+ +(i>0),n,e+ +(a>0)],i?[0,0,1]:[1,0,0],[0,c,0],[i,0,a])}}}}if(J===Lu.from||J===Lu.from+1){let{f:e,lo:t,len:n,steps:i,open:a}=Lu,o=n*i,s=J>Lu.from,c=s?-ku:0,l=(t,n)=>{let r=Zu(e,0,0),i=Zu(e,t,n);return[i[0]-r[0],0,i[1]-r[1]]},u=(t,n,r)=>{let[i,a]=Zu(e,t,n);return[i,r,a]};for(let e=s?o-a*i:0;e<o;e++){let n=t-(e+1)/i,a=c+(e+1)*Ru,o=1/i;if(r(u(n,0,a),l(o,0),l(0,1),[0,1,0]),r(u(n+o,0,a-Ru),l(0,1),[0,Ru,0],l(1,0)),s)r(u(n,1,a),l(o,0),[0,-a,0],l(0,-1));else for(let e=0;e<a;e++)r(u(n,1,e),l(o,0),[0,Math.min(1,a-e),0],l(0,1))}if(s){let e=t-n+a;for(let t=0;t<2.6;t+=1.3)r(u(e,0,-t),l(0,1),[0,-1.3,0],l(-1,0))}}if(J===Bu.from){let{f:e,u:t,len:n,steps:i,d0:a,d1:o,rise:s}=Bu,c=n*i,l=s/c,u=Zu(e,0,0),d=Zu(e,1,0),f=Zu(e,0,1),p=[d[0]-u[0],0,d[1]-u[1]],m=[f[0]-u[0],0,f[1]-u[1]];for(let n=0;n<c;n++)for(let s=a;s<=o;s++){let[a,o]=Zu(e,t+n/i,s);r([a,(n+1)*l,o],p.map(e=>e/i),m,[0,1,0]),r([a,n*l,o],m,[0,l,0],p.map(e=>-e))}}let i=J===Hu.from?n.length/3:-1;if(i>=0)for(let e=Hu.z0;e<Hu.z1;e++)for(let t=0;t<2;t++)r([-1,0,e],[2,0,0],[0,0,1],[0,1,0]);let a=new Ar;a.setAttribute(`position`,new W(e,3)),a.setAttribute(`normal`,new W(t,3));let o=new gr(new Uint16Array(n.length*2),1);return o.setUsage(ze),a.setIndex(o),{g:a,mid:n,index:o,deck:i,at:0}}function ah(e,t,n){let r=n?[{...n.skin,deck:-1,at:0}]:Au.map((e,t)=>(ju(t),ih())),i=n?.drift??Qd;n||ju(Lu.from);let{g:a,mid:o,index:s}=r[n?0:J],c={uB:{value:Array.from({length:Gm},()=>new Jt)},uO:{value:Array.from({length:Gm},()=>new Jt)},uN:{value:0},uS:{value:Array.from({length:qm},()=>new Jt)},uL:{value:Array.from({length:4},()=>new Jt)},uC:{value:new U},uC2:{value:new U},uT:{value:Array.from({length:Wm},()=>new Jt)},uTN:{value:Array.from({length:Wm},()=>new Jt)},uTO:{value:Array.from({length:Wm},()=>new Jt)},uTD:{value:Array.from({length:Wm},()=>new U)},uAxis:{value:0},uTime:{value:0},uRefl:{value:0},uHole:{value:0},uWater:{value:0},uH:{value:new U},uWords:{value:Nl()},uWT:{value:new U(jl.w,jl.h,jl.scale)}},l=Qm(e),u=Hm(e,Jm,c,n?.radius?{RAD:n.radius.toFixed(5),FLAT:n.flat.toFixed(5)}:{},i),d=[[3,1],[6,.4]].map(([t,r])=>{let i=new G(a,new oa({uniforms:{...c,uGhost:{value:r}},vertexShader:Jm,fragmentShader:Ym,defines:n?.radius?{RAD:n.radius.toFixed(5),FLAT:n.flat.toFixed(5)}:{},transparent:!0,depthWrite:!1,side:2,depthFunc:t,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,blending:5,blendSrc:201,blendDst:205}));return i.frustumCulled=!1,i.renderOrder=5,e.add(i),i}),f=new Ar,p=new gr(new Float32Array(450),3),m=new gr(new Float32Array(450),3),h=[];for(let e=0;e<rh;e++)for(let t=0;t<nh;t++){let n=e*25+t,r=n+nh+1;h.push(n,n+1,r+1,n,r+1,r)}f.setAttribute(`position`,p),f.setAttribute(`normal`,m),f.setIndex(h);let g=new G(f,d[0].material);g.frustumCulled=!1,g.renderOrder=6,g.visible=!1,e.add(g);let _=Array.from({length:Gm},(e,t)=>({x:0,y:0,z:0,nx:0,ny:1,nz:0,vx:0,vy:0,vz:0,q:(t+.5)/Gm,k:74-50*Math.sqrt(t*.755%1),r:Math.sqrt(t*.755%1),a:t*2.4,w:.25+.5*(t*.37%1),u:0,size:1,arm:0,coil:!1,own:[],free:[0,0,0]})),v=1,y=1,b=1;function x(e){let t=_.filter(e=>!e.coil),n={x:0,y:0,z:0,nx:0,ny:1,nz:0},r=0,i=t.map(t=>e?[t.x,t.y,t.z]:t.free),a=t.map(t=>(.75*Km*(e?v:b)*t.size)**2);return t.forEach((o,s)=>{let c=Math.sqrt(a[s]),l=+!!o.ny,[u,d]=l?[1,0]:Yd(o.nx,o.nz);n.nx=o.nx,n.ny=o.ny,n.nz=o.nz;for(let f=0;f<7;f++){let p=f*2.4+s,m=c*Math.sqrt((f+.5)/7),h=Math.cos(p)*m,g=Math.sin(p)*m;n.x=i[s][0]+u*h,n.y=i[s][1]+(l?0:g),n.z=i[s][2]+(l?g:d*h);let _=e?S.map(e=>e.depth(n)):[],v=e=>_.every((t,n)=>t<e[n]);if(!v(o.own))continue;let y=0;for(let r=0;r<t.length;r++){let o=i[r][0]-n.x,s=i[r][1]-n.y,c=i[r][2]-n.z;o*o+s*s+c*c<=a[r]&&(!e||v(t[r].own))&&y++}r+=a[s]/7/Math.max(1,y)}}),r}let S=[],C=0,w=!1,T=Array.from({length:Wm},()=>({e:{x:0,y:0,z:0,nx:0,ny:1,nz:0},d:[1,0,0],k:0,stem:0})),E=!1,D=[0,0,0],O=[0,0,0];function k(e,t,n,r,a,o,s,c){let l=af(e),u=Math.min(1,l/Math.max(.1,n)),d=Math.min(1,l/.7),f=[0];for(let t=1;t<e.length;t++)f.push(f[t-1]+Pd(e[t-1],e[t]));let p=d*(.22+.43*u),m=.56*v*Math.sqrt(1-p),h=Pm(e[0],S),g=Pm(e[e.length-1],S),y=_.map(n=>{let i=!!c&&n.q>.53,o=c?n.q/.53:n.q;if(n.coil&&!i&&(Math.abs(hd(n.x,n.z))<.01?Object.assign(n,{y:0,nx:0,ny:1,nz:0}):Object.assign(n,Md(e[Math.round(n.u*(e.length-1))])),n.vx=n.vy=n.vz=0),n.coil=i,i){n.own=S.map(()=>99);let e=c.b,t=(n.q-1+th)/th,i=c.spin*t*Math.PI*3.4+r*.5,a=e.box?1:1-.16*c.tight+(.03+.05*c.tight)*Math.sin(r*(4+8*c.tight)+t*4),o=$m(e,i)*a;return n.u=c.end,n.arm=1,n.size=e.box?.95:.92-.14*t,[e.x+Math.cos(i)*o,e.y+.1+t*(eh(e)-.3),e.z+Math.sin(i)*o]}let s=0;if(o>1-p){let e=(o-1+p)/p;s=1.35-Math.sqrt(1.8225-1.7*e)}let _=t?1-s:s,y=(6+7*n.w)/Math.max(.5,l)*a;n.u+=Math.max(-y,Math.min(y,_-n.u));let x=n.u,w=t?1-x:x,E=1;for(;E<e.length-1&&f[E]<x*l;)E++;let D=e[E-1],O=e[E],k=f[E]-f[E-1],A=k>1e-5?Math.max(0,Math.min(1,(x*l-f[E-1])/k)):0,j=A<.5?D:O,M=[D.x+(O.x-D.x)*A,D.y+(O.y-D.y)*A,D.z+(O.z-D.z)*A],[N,P]=j.ny?[1,0]:Yd(j.nx,j.nz),F=[N,0,P],I=j.ny?[0,0,1]:[0,1,0],L=n.a+r*n.w*.45+.6*Math.sin(r*.7+n.a*1.7),ee=1+.3*Math.sin(3*L-r*.8)+.22*Math.sin(5*L+r*1.3)+.14*Math.sin(2*L+r*1.9+n.q*9),te=Math.max(0,1-w*l/(.9*v)),ne=w<.01?m:m*.55*te*te+.07*v*(1-w),R=Math.max(T[0].k*(1-x*l/.9),T[1].k*(1-(1-x)*l/.9),0),re=ne*n.r*ee*(1-.65*Math.min(1,R*1.4)),z=Math.cos(L)*re,B=Math.sin(L)*re;n.arm=Math.min(1,w*l/.5),n.size=1-w*.3*d-.1*u;let ie={x:M[0]+F[0]*z+I[0]*B,y:M[1]+F[1]*z+I[1]*B,z:M[2]+F[2]*z+I[2]*B,nx:j.nx,ny:j.ny,nz:j.nz};return n.own=S.map((e,t)=>e.depth(n)>-.5&&!e.sees(n)?99:Math.max(C,h[t]-.45*x*l,g[t]-.45*(1-x)*l)),n.free=M.map((e,t)=>e+(F[t]*z+I[t]*B)*b/v),Fm(ie,M,S,n.own,(.06+.12*n.arm)*v,.6*(1-n.arm)),[ie.x,ie.y,ie.z]}),x=_.map((e,t)=>{let n=e.k+(150-e.k)*e.arm;return[(y[t][0]-e.x)*n,(y[t][1]-e.y)*n,(y[t][2]-e.z)*n]});for(let[t,n]of[[e[0],o],[e[e.length-1],s]])_.forEach((e,r)=>{let i=1-Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)/(.55*v);i<=0||e.arm>.5||(x[r][0]+=(n[0]-e.vx)*7*i,x[r][1]+=(n[1]-e.vy)*7*i,x[r][2]+=(n[2]-e.vz)*7*i)});for(let e=0;e<Gm;e++)for(let t=e+1;t<Gm;t++){let n=_[e],r=_[t],i=(r.x-n.x)/v,a=(r.y-n.y)/v,o=(r.z-n.z)/v,s=i*i+a*a+o*o;if(s>.1||s<1e-8)continue;let c=Math.sqrt(s),l=1-c/.3162,u=(c<.15?-30*(1-c/.15):1.1*l*(1-Math.max(n.arm,r.arm)))/c*v,d=5*l,f=i*u+(r.vx-n.vx)*d,p=a*u+(r.vy-n.vy)*d,m=o*u+(r.vz-n.vz)*d;x[e][0]+=f,x[e][1]+=p,x[e][2]+=m,x[t][0]-=f,x[t][1]-=p,x[t][2]-=m}_.forEach((t,n)=>{let r=Math.exp(-(4.8+9*t.arm)*a);t.vx=(t.vx+x[n][0]*a)*r,t.vy=(t.vy+x[n][1]*a)*r,t.vz=(t.vz+x[n][2]*a)*r;let o=t.x,s=t.y,c=t.z,l=e=>Math.max(-.2,Math.min(.2,e*a));t.coil?(t.x+=l(t.vx),t.y+=l(t.vy),t.z+=l(t.vz)):(i(t,l(t.vx),l(t.vy),l(t.vz),y[n][1]-t.y),t.vx=(t.x-o)/a,t.vz=(t.z-c)/a,t.vy=(t.y-s)/a,Math.hypot(y[n][0]-t.x,y[n][1]-t.y,y[n][2]-t.z)>(1.6-.8*t.arm)*v&&Object.assign(t,Md(e[Math.round(t.u*(e.length-1))]),{vx:0,vy:0,vz:0}))})}return{drops:_,arrows:T,get swell(){return y},cover:x,coil(e){w=e},drink(e,t){let n=c.uWater;n.value+=(+!!e-n.value)*Math.min(1,t*5)},grow(e,t){b+=(e-b)*Math.min(1,t*9),v=b*y},hole(e,t,n,r,i,a=0,o=2.2){c.uHole.value=+!!e;let s=t??{x:0,y:-999,z:0};c.uH.value.set(s.x,s.y,s.z),l(n,r,i,a,o)},move(){({g:a,mid:o,index:s}=r[n?0:J]);for(let e of d)e.geometry=a;E=!1},wear(e){a.dispose(),{g:a,mid:o,index:s}=e;for(let e of d)e.geometry=a;E=!1},ferry(){let e=r[n?0:J],t=Uu.x-e.at;if(e.deck<0||!t)return;e.at=Uu.x;let i=e.g.getAttribute(`position`),[a,o]=qu(),s=i.count/4;for(let t=e.deck;t<s;t++){let n=(t-e.deck)%2,r=n?(a+o)/2:a,s=n?o:(a+o)/2;e.mid[t*3]=(r+s)/2,[r,s,s,r].forEach((e,n)=>i.setX(t*4+n,e))}if(i.needsUpdate=!0,Math.abs(t)<.5)for(let e of _)e.ny&&Math.abs(e.y)<.01&&ud(e.x,e.z)===`V`&&(e.x+=t,Ju(e))},turn(e,t,n){c.uAxis.value=e;for(let e of _)e.ny&&n(e),t(e);for(let e of T)if(e.e.ny){let t={vx:e.d[0],vz:e.d[2]};n(t),e.d=[t.vx,0,t.vz]}for(let e of[D,O]){let n={x:e[0],y:e[1],z:e[2]};t(n),e[0]=n.x,e[2]=n.z}},update(e,n,r,i,l,f,h,A,j=[]){for(let t of d)t.visible=e;if(g.visible=e&&!!A,u.show(e),!e){E=!1;for(let e of T)e.k=0;return}if(!E){E=!0;for(let e of _)Object.assign(e,Md(n[0]),{vx:0,vy:0,vz:0,u:0,coil:!1});for(let e of[D,O])[e[0],e[1],e[2]]=[n[0].x,n[0].y,n[0].z]}let M=(e,t)=>{let n=[t.x-e[0],t.y-e[1],t.z-e[2]].map(e=>h?Math.max(-6,Math.min(6,e/h)):0);return[e[0],e[1],e[2]]=[t.x,t.y,t.z],n},N=M(D,n[0]),P=M(O,n[n.length-1]);S=Nm(t(),n,1.6*v);let F=w||!!A||[n[0],n[n.length-1]].some(e=>S.some(t=>t.depth(e)>0&&t.sees(e)));C=Math.max(0,Math.min(4,C+(F?9:-9)*h)),T.forEach((e,t)=>{let r=j[t],i=e.e;if(e.k+=((r?.k??0)-e.k)*Math.min(1,h*(r?12:9)),e.k<.01&&!r&&(e.k=0),r){e.stem=r.stem??0,e.e=Md(r.e);let t=e.k>.05&&i.nx===r.e.nx&&i.ny===r.e.ny&&i.nz===r.e.nz?Math.min(1,h*14):1,n=e.d.map((e,n)=>e+(r.d[n]-e)*t),a=Math.hypot(...n);e.d=a>.2?n.map(e=>e/a):r.d}else t<2&&(e.e={...Md(t?n[n.length-1]:n[0])});Math.abs(e.d[0]*e.e.nx+e.d[1]*e.e.ny+e.d[2]*e.e.nz)>.5&&(e.k=0);let a=Pm(e.e,S);c.uT.value[t].set(e.e.x,e.e.y,e.e.z,e.k),c.uTN.value[t].set(e.e.nx,e.e.ny,e.e.nz,e.stem),c.uTD.value[t].set(e.d[0],e.d[1],e.d[2]),c.uTO.value[t].fromArray([0,1,2,3].map(t=>S[t]?S[t].depth(e.e)>-.5&&!S[t].sees(e.e)?99:Math.max(C,a[t]):0))});let I=Math.ceil(h/.009);for(let e=0;e<I;e++)k(n,r,i,l-h+h*(e+1)/I,h/I,N,P,A);if(A){let e=A.b;for(let t=0;t<=rh;t++)for(let n=0;n<=nh;n++){let r=n/nh*Math.PI*2+Math.PI/4,i=Math.cos(r),a=Math.sin(r),o=t*25+n,s=$m(e,r)+.02,c=Math.abs(i)>Math.abs(a);p.setXYZ(o,e.x+i*s,e.y+.01+t/rh*eh(e),e.z+a*s),m.setXYZ(o,c?Math.sign(i):0,0,c?0:Math.sign(a))}p.needsUpdate=m.needsUpdate=!0}if(h){let e=S.length&&_.some(e=>!e.coil&&S.some((t,n)=>t.depth(e)>e.own[n]-Km*v))?Math.max(1,Math.min(2.2,y*Math.sqrt(x(!1)*(1+.13*Math.min(1,af(n)/2))/Math.max(.05,x(!0))))):1;y+=(e-y)*Math.min(1,h*5),v=b*y}_.forEach((e,t)=>c.uB.value[t].set(e.x,e.y,e.z,Km*.88*(e.coil?1:v)*e.size*(.88+.16*Math.sin(l*2.1*e.w+e.a*5)))),_.forEach((e,t)=>c.uO.value[t].fromArray([0,1,2,3].map(t=>e.own[t]??0))),c.uL.value.forEach((e,t)=>{let n=S[t];n?e.set(n.x,n.y,n.z,n.r):e.set(0,0,0,-99)});let L=af(n),ee=c.uS.value;if(c.uN.value=L>.25?qm:0,L>.25){let e=Pm(n[0],S),t=Pm(n[n.length-1],S),r=1,i=0,a=Pd(n[0],n[1]),o=0,s=0,c=0;for(let l=0;l<qm;l++){let u=l/31*L;for(;r<n.length-1&&i+a<u;)i+=a,r++,a=Pd(n[r-1],n[r]);let d=n[r-1],f=n[r],p=a>1e-5?Math.max(0,Math.min(1,(u-i)/a)):1,m=p<.5?d:f,h={x:d.x+(f.x-d.x)*p,y:d.y+(f.y-d.y)*p,z:d.z+(f.z-d.z)*p,nx:m.nx,ny:m.ny,nz:m.nz},g=l&&Math.hypot(h.x-o,h.y-s,h.z-c)<1.5*L/31+.05?1:0;o=h.x,s=h.y,c=h.z,Fm(h,[h.x,h.y,h.z],S,S.map((n,r)=>n.depth(h)>-.5&&!n.sees(h)?99:Math.max(C,e[r]-.45*u,t[r]-.45*(L-u))),.15*v,0),ee[l].set(h.x,h.y,h.z,g)}}{let e=Pm(n[0],S),t=Pm(n[n.length-1],S),a=Math.min(1,L/Math.max(.1,i)),o=Math.min(1,L/.7)*(.22+.43*a),s=A?.b;u.draw({c:n,body:r,pool:(.56*Math.sqrt(1-o)+.13)*v,rope:.15*v,arm:o,K:v,speed:Math.max(Math.hypot(...N),Math.hypot(...P)),own:(n,r)=>S.map((i,a)=>i.depth(n)<-.15?0:i.sees(n)?Math.max(C,e[a]-.45*r,t[a]-.45*(L-r)):99),coil:s?{x:s.x,y:s.y,z:s.z,r:e=>$m(s,e),h:eh(s),spin:A.spin,tight:A.tight}:null},h,l)}let te=0,ne=s.array,R=.55+Km*v+.06,re=[..._,n[0],n[n.length-1],...c.uN.value?ee:[],...c.uHole.value?[c.uH.value]:[]],z=[0,1,2].map(()=>1e9),B=z.map(()=>-1e9);for(let e of re)[e.x,e.y,e.z].forEach((e,t)=>{z[t]=Math.min(z[t],e-3.5),B[t]=Math.max(B[t],e+3.5)});for(let e=0;e<o.length/3;e++){let t=o[e*3],r=o[e*3+1],i=o[e*3+2];if(t<z[0]||t>B[0]||i<z[2]||i>B[2]||r<z[1]||r>B[1])continue;let a=e=>Math.abs(e.x-t)<R&&Math.abs(e.y-r)<R&&Math.abs(e.z-i)<R;if(_.some(a)||T.some(e=>e.k>.01&&Math.hypot(e.e.x-t,e.e.y-r,e.e.z-i)<1.6+e.stem)||c.uN.value&&ee.some(a)||c.uHole.value&&(a(c.uH.value)||a(n[n.length-1])))for(let t of[0,1,2,0,2,3])ne[te++]=e*4+t}s.needsUpdate=!0,a.setDrawRange(0,te);let ie=n[0],ae=n[n.length-1];c.uC.value.set(ie.x,ie.y,ie.z),c.uC2.value.set(ae.x,ae.y,ae.z),c.uTime.value=l,c.uRefl.value=f}}}var oh={gap:.4,dive:2,seek:5,fight:3,boss:3,speed:6},sh=.32,ch=.3,lh=.32,uh=-1.9,dh=.94;function fh(){let e=0,t=-9,n=[];return{queue:n,clear(){e=0,n.length=0},live:()=>e>0&&performance.now()/1e3-t<=oh.gap,press(n){let r=performance.now()/1e3,i=r-t<=oh.gap;if(n===`melee`)return e=i?e+1:1,t=r,!1;let a=i&&e>=2;return e=0,a},next(e){return!n.length||e!==null&&(n[0]===`melee`||e<.2)?null:n.shift()}}}function ph({t:e,from:t,at:n,out:r}){let i=(e,t,n)=>({x:e.x+(t.x-e.x)*n,z:e.z+(t.z-e.z)*n});if(e<sh){let r=e/sh;return{...i(t,n,Math.min(1,r/.6)),y:2.8*r-4.7*r*r,show:!0}}if(e<.62)return{...i(n,r,(e-sh)/ch),y:uh,show:!1};let a=Math.min(1,(e-sh-ch)/lh);return{...r,y:uh*(1-a)*(1-a),show:!0}}var mh=e=>e.t>=sh,hh=e=>[{key:`in`,...e.at,y:0,r:e.t<.62?e.r:0},{key:`out`,...e.out,y:0,r:e.t>sh*.8&&e.t<.86?.5:0}];function gh(e,t,n,r,i){let a=Math.atan2(-n,-t);for(let t of[0,.4,-.4,.8,-.8,1.3,-1.3,1.9,-1.9,2.5,-2.5,Math.PI]){let n=e.x+Math.cos(a+t)*r,o=e.z+Math.sin(a+t)*r;if(i(n,o))return{x:n,z:o}}return null}function _h(e){let t=new Yi(2,2).rotateX(-Math.PI/2),n=new Map,r=()=>{let n=new oa({uniforms:{uTime:{value:0},uR:{value:0}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,blending:5,blendSrc:201,blendDst:205,vertexShader:`varying vec2 v; void main(){ v = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform float uTime, uR; varying vec2 v;
        void main(){ float a = atan(v.y, v.x), d = length(v), r = uR * (0.94 + 0.05 * sin(a * 3.0 + uTime * 2.1) + 0.035 * sin(a * 7.0 - uTime * 3.3));
          float in_ = smoothstep(r, r - 0.04, d), rim = smoothstep(0.07, 0.0, abs(d - r + 0.02)), sw = smoothstep(0.75, 1.0, sin(a * 2.0 + d * 16.0 - uTime * 4.0)) * smoothstep(r, r * 0.4, d) * smoothstep(0.02, 0.2, d);
          vec3 c = vec3(0.45, 0.2, 0.8) * rim * 0.8 + vec3(0.8, 0.07, 0.09) * sw * 0.6 * in_; float k = max(in_ * 0.96, rim * 0.5); if (k < 0.02) discard; gl_FragColor = vec4(c, k); }`}),r=new G(t,n);return r.renderOrder=4,r.userData.free=!0,e.add(r),{m:r,mat:n,r:0}};return{clear(){for(let e of n.values())e.m.removeFromParent(),e.mat.dispose();n.clear()},update(e,t,i){for(let t of e)!n.has(t.key)&&t.r&&n.set(t.key,r()),n.get(t.key)?.m.position.set(t.x,t.y+.02,t.z);for(let[r,a]of n)a.r+=((e.find(e=>e.key===r)?.r??0)-a.r)*Math.min(1,i*13),a.mat.uniforms.uTime.value=t,a.mat.uniforms.uR.value=a.r,a.r<.03&&!e.some(e=>e.key===r&&e.r)&&(a.m.removeFromParent(),a.mat.dispose(),n.delete(r))}}}var vh={cestino:[17,8,50,73],cabina:[105,1,47,84],scooter:[181,12,74,67],bidone:[272,3,60,78],idrante:[367,4,38,76],panchina:[433,5,80,78],stop:[544,1,30,80],posta:[620,3,50,79],sedia:[17,89,50,80],lampada:[113,87,30,83],comodino:[188,90,56,78],pianta:[282,90,44,78],cono:[359,95,54,68],flebo:[459,87,30,81],tavolo:[526,95,66,69],barile:[623,90,44,75],carne:[7,179,71,64],biomassa:[91,184,76,62],ruota:[186,191,57,48],portiera:[263,184,76,61],r_ferro:[348,186,76,55],r_legno:[434,187,78,53],r_vetro:[520,187,77,54],r_palo:[606,176,77,73],letto:[1,266,82,72],poltrona:[97,264,64,75],armadio:[188,259,53,82],tv:[274,269,54,72],carrello:[352,262,68,79],acqua:[455,259,36,82],carrozzina:[526,262,65,78],scatola:[616,276,60,61]},yh={fusto:[1,1,36,57],armadietto:[67,1,40,63],scaffale:[133,1,54,63],schedario:[199,1,40,61],banco:[265,1,62,55],cisterna:[1,67,45,62],branda:[67,67,60,42],frigo:[133,67,40,63],guardaroba:[199,67,45,63],credenza:[265,67,62,56],poltrona_t:[1,133,52,58],cassettiera:[67,133,61,60],sedia_t:[133,133,38,60],cassa_t:[199,133,46,49],tavolaccio:[265,133,62,51],generatore:[1,199,43,51],medicinali:[67,199,36,59],farmacia:[133,199,57,64],ossigeno:[199,199,32,62],lavandino:[265,199,42,46]},bh=(e,t)=>({w:e,d:t,h:new Float32Array(e*t),own:new Int16Array(e*t),posts:[]}),xh=bh(1,1),Sh=e=>{xh=e},Ch=(e,t)=>xh.hex?xh.hex.outside(e,t):e<0||t<0||e>=xh.w||t>=xh.d,wh=(e,t)=>xh.hex?xh.hex.high(e,t):Ch(e,t)?0:xh.h[Math.floor(t)*xh.w+Math.floor(e)],Th=(e,t)=>xh.hex?xh.hex.foot(e,t):wh(e,t),Eh=()=>!!xh.hex,Dh=(e,t)=>xh.hex||Ch(e,t)?0:xh.own[Math.floor(t)*xh.w+Math.floor(e)],Oh=.012,kh=(e,t)=>{e.y=t,e.nx=0,e.ny=1,e.nz=0},Ah=(e,t,n)=>{e.nx=t===`x`?n:0,e.ny=0,e.nz=t===`z`?n:0};function jh(e,t,n){if(!n||!e.ny)return;let r=Math.sign(n),i=e[t]+n,a=t===`x`?i:e.x,o=t===`z`?i:e.z;if(Ch(a,o))return;let s=wh(a,o);if(Math.abs(s-e.y)<.01){e[t]=i;return}let c=r>0?Math.floor(i):Math.floor(i)+1,l=Math.min(Math.abs(n),.1,Math.abs(s-e.y)/2);s>e.y?(e[t]=c-r*Oh,e.y+=l,Ah(e,t,-r)):(e[t]=c+r*Oh,e.y-=l,Ah(e,t,r))}function Mh(e,t,n){let r=wh(e.x-e.nx*.05,e.z-e.nz*.05),i=wh(e.x,e.z),a=e.y+n;if(a>=r)return e.x-=e.nx*2*Oh,e.z-=e.nz*2*Oh,kh(e,r);if(a<=i)return e.x+=e.nx*Oh,e.z+=e.nz*Oh,kh(e,i);if(e.y=a,!t)return;let o=e.nx?`z`:`x`,s=Math.sign(t),c=e[o]+t,l=o===`x`?c:e.x,u=o===`z`?c:e.z;if(Ch(l,u))return;let d=s>0?Math.floor(c):Math.floor(c)+1;wh(l,u)>a?(e[o]=d-s*Oh,Ah(e,o,-s)):wh(l-e.nx*.05,u-e.nz*.05)<=a?(e.x-=e.nx*2*Oh,e.z-=e.nz*2*Oh,e[o]=d+s*Oh,Ah(e,o,s)):e[o]=c}function Nh(e,t,n,r,i,a,o){if(xh.hex)return xh.hex.steer(e,t,n,r,i,a,o);let s=Math.max(1,Math.ceil(o/.04)),c=o/s;for(let o=0;o<s;o++){if(e.ny){let r=Md(e);jh(e,`x`,t*c),Fd(e,r)&&jh(e,`z`,n*c);continue}let[o,s]=Xd(e.nx,e.nz,t,n,r,i,a);Mh(e,o*c,s*c)}}function Ph(e,t,n,r,i){if(xh.hex)return xh.hex.drift(e,t,n,r,i);if(!e.ny)return Mh(e,e.nx?r:t,n-(t*e.nx+r*e.nz));if(jh(e,`x`,t),jh(e,`z`,r),!(!e.ny||Math.abs(i)<.03))for(let[t,n]of[[`x`,1],[`x`,-1],[`z`,1],[`z`,-1]]){let r=e.x+(t===`x`?n*.05:0),a=e.z+(t===`z`?n*.05:0),o=wh(r,a);if(!Ch(r,a)&&(i>0?o>e.y+.01:o<e.y-.01)&&(jh(e,t,n*.055),!e.ny))return}}var Fh=e=>xh.hex?xh.hex.valid(e):!Ch(e.x,e.z)&&(e.ny?Math.abs(wh(e.x,e.z)-e.y)<.01:e.y>=wh(e.x,e.z)&&e.y<=wh(e.x-e.nx*.05,e.z-e.nz*.05));function Ih(e,t,n,r){if(xh.hex)return xh.hex.collide(e,t,n,r);let i=()=>{e=Math.max(r,Math.min(xh.w-r,e)),t=Math.max(r,Math.min(xh.d-r,t))};i();for(let a=0;a<3;a++){for(let i=Math.floor(t)-1;i<=Math.floor(t)+1;i++)for(let a=Math.floor(e)-1;a<=Math.floor(e)+1;a++){if(wh(a+.5,i+.5)<=n+.15)continue;let o=Math.max(a,Math.min(a+1,e)),s=Math.max(i,Math.min(i+1,t)),c=e-o,l=t-s,u=Math.hypot(c,l);if(u>=r)continue;if(u>1e-5){e=o+c/u*r,t=s+l/u*r;continue}let d=[e-a,a+1-e,t-i,i+1-t],f=d.indexOf(Math.min(...d));f===0?e=a-r:f===1?e=a+1+r:t=f===2?i-r:i+1+r}if(n<2.5)for(let n of xh.posts){let i=e-n.x,a=t-n.z,o=Math.hypot(i,a),s=r+n.r;o<s&&o>1e-5&&(e=n.x+i/o*s,t=n.z+a/o*s)}i()}return[e,t]}var Lh=(e,t,n,r,i,a)=>xh.hex?xh.hex.wallAhead(e,t,n,r,i,a):df(e,t,n,r,i,a,(e,t,n)=>!Ch(e,t)&&wh(e,t)>n,e=>wh(e.x-e.nx*.05,e.z-e.nz*.05));function Rh(e){if(e.hex)return e.hex.skin();let t=[],n=[],r=[],i=(e,i,a,o)=>{for(let[r,s]of[[0,0],[1,0],[1,1],[0,1]])t.push(...e.map((e,t)=>e+i[t]*r+a[t]*s+o[t]*Oh)),n.push(...o);r.push(...e.map((e,t)=>e+(i[t]+a[t])/2))},a=(t,n)=>t<0||n<0||t>=e.w||n>=e.d?1e9:e.h[n*e.w+t];for(let t=0;t<e.d;t++)for(let n=0;n<e.w;n++){let e=a(n,t);i([n,e,t],[1,0,0],[0,0,1],[0,1,0]);for(let[r,o]of[[1,0],[-1,0],[0,1],[0,-1]]){let s=a(n+r,t+o);for(let a=s;a<e-.001;a+=1)i([n+ +(r>0),a,t+ +(o>0)],r?[0,0,1]:[1,0,0],[0,Math.min(1,e-a),0],[r,0,o])}}let o=new Ar;o.setAttribute(`position`,new W(t,3)),o.setAttribute(`normal`,new W(n,3));let s=new gr(new Uint16Array(r.length*2),1);return s.setUsage(ze),o.setIndex(s),{g:o,mid:r,index:s}}var zh=30,Bh=60,Vh=90,Hh={cestino:{w:.55,d:.55,h:.85,hp:zh,junk:`r_ferro`},bidone:{w:.7,d:.7,h:1.05,hp:Bh,junk:`r_ferro`,pull:1.5},cabina:{w:.95,d:.95,h:2.3,hp:Bh,junk:`r_vetro`,fixed:!0},scooter:{w:.7,d:1.35,h:.85,hp:Bh,junk:`r_ferro`,pull:1.4},idrante:{w:.4,d:.4,h:.8,hp:Bh,junk:`r_ferro`,fixed:!0},panchina:{w:1.4,d:.6,h:.75,hp:Bh,junk:`r_legno`,pull:1.2},stop:{w:.3,d:.3,h:2.3,hp:Bh,junk:`r_ferro`,fixed:!0},posta:{w:.6,d:.6,h:1.15,hp:Bh,junk:`r_ferro`,fixed:!0},cono:{w:.45,d:.45,h:.55,hp:zh,junk:`r_ferro`},barile:{w:.6,d:.6,h:.95,hp:Bh,junk:`r_ferro`,pull:1.5},sedia:{w:.55,d:.55,h:.85,hp:zh,junk:`r_legno`},lampada:{w:.4,d:.4,h:1.55,hp:zh,junk:`r_ferro`},comodino:{w:.6,d:.6,h:.7,hp:zh,junk:`r_ferro`},pianta:{w:.45,d:.45,h:.8,hp:zh,junk:`r_legno`},flebo:{w:.4,d:.4,h:1.6,hp:zh,junk:`r_ferro`},tavolo:{w:.95,d:.95,h:.65,hp:Bh,junk:`r_legno`,pull:1.5},letto:{w:1.2,d:1.8,h:.7,hp:Bh,junk:`r_ferro`,pull:1},poltrona:{w:.85,d:.85,h:.85,hp:Bh,junk:`r_legno`,pull:1.3},armadio:{w:1,d:.7,h:1.85,hp:Bh,junk:`r_legno`,pull:1.1},tv:{w:.75,d:.6,h:.95,hp:zh,junk:`r_vetro`},carrello:{w:.6,d:.9,h:.8,hp:zh,junk:`r_ferro`},acqua:{w:.42,d:.42,h:1.25,hp:zh,junk:`r_vetro`},carrozzina:{w:.65,d:.75,h:.9,hp:zh,junk:`r_ferro`},scatola:{w:.55,d:.55,h:.5,hp:zh,junk:`r_legno`},fusto:{w:.62,d:.62,h:.95,hp:Bh,junk:`r_ferro`,pull:1.5},armadietto:{w:.85,d:.85,h:1.55,hp:Bh,junk:`r_ferro`,pull:1.1},scaffale:{w:1.1,d:1.1,h:1.35,hp:Bh,junk:`r_ferro`,pull:1.2},schedario:{w:.72,d:.72,h:1.2,hp:Bh,junk:`r_ferro`,pull:1.3},banco:{w:1.1,d:1.1,h:.7,hp:Bh,junk:`r_ferro`,pull:1.2},cisterna:{w:.95,d:.95,h:1.35,hp:Vh,junk:`r_ferro`,pull:1},branda:{w:1.15,d:1.15,h:.5,hp:Bh,junk:`r_ferro`,pull:1.2},frigo:{w:.8,d:.8,h:1.4,hp:Bh,junk:`r_ferro`,pull:1.1},guardaroba:{w:.95,d:.95,h:1.4,hp:Bh,junk:`r_legno`,pull:1.1},credenza:{w:1.1,d:1.1,h:.7,hp:Bh,junk:`r_legno`,pull:1.2},cassettiera:{w:1.1,d:1.1,h:.8,hp:Bh,junk:`r_legno`,pull:1.2},sedia_t:{w:.6,d:.6,h:.95,hp:zh,junk:`r_legno`},cassa_t:{w:.8,d:.8,h:.68,hp:zh,junk:`r_legno`,pull:1.5},tavolaccio:{w:1.1,d:1.1,h:.65,hp:Bh,junk:`r_legno`,pull:1.4},generatore:{w:.85,d:.85,h:.9,hp:Bh,junk:`r_ferro`,pull:1.2},poltrona_t:{w:.95,d:.95,h:.88,hp:Bh,junk:`r_legno`,pull:1.3},medicinali:{w:.85,d:.85,h:1.5,hp:zh,junk:`r_vetro`,fixed:!0},farmacia:{w:1.25,d:1.25,h:1.25,hp:zh,junk:`r_vetro`,fixed:!0},ossigeno:{w:.65,d:.65,h:1.4,hp:zh,junk:`r_ferro`,fixed:!0},lavandino:{w:.8,d:.8,h:.8,hp:zh,junk:`r_ferro`,fixed:!0},cassa:{w:.9,d:.9,h:1.35,hp:ou(5.7)+1,junk:``,pull:2,tough:!0},auto:{w:1.75,d:3.1,h:1.2,hp:Vh,junk:`r_ferro`,fixed:!0,big:!0},lampione:{w:.24,d:.24,h:3.7,hp:Bh,junk:``,fixed:!0},libro:{w:.7,d:.7,h:1.15,hp:9e3,junk:``,fixed:!0,big:!0}},Uh={carne:{hp:20,size:[.55,.55,.22]},biomassa:{x:1,size:[.6,.6,.3]},r_palo:{x:1,size:[1.1,.5,.3]}},Wh=()=>{let e=Math.random();return e<.25?`carne`:e<.5?`biomassa`:``},Gh=new U(.5,Math.SQRT1_2,.5).set(1,1,1).normalize(),Kh=new U(1,0,-1).normalize(),qh=new U().crossVectors(Gh,Kh),Jh={},Yh=e=>Jh[e]??=vu(q[e]);function Xh(e,t,n,r,i,a=!1,o=0xffffff,s=0,c=[0,0,1,1],l){let u=q[e],[d,f,p,m]=t,h=l??i*qh.y-(n+r)*qh.x,g=h*p/m,_=(n+r)/2*qh.x,v=[],y=[],b=[],x=[],S=new U;for(let e=0;e<=14;e++)for(let t=0;t<=14;t++){let o=c[0]+(c[2]-c[0])*t/14,s=c[1]+(c[3]-c[1])*e/14,l=a?1-o:o;S.set(0,0,0).addScaledVector(Kh,(l-.5)*g).addScaledVector(qh,_+s*h);let C=Math.min((n/2-S.x)/Gh.x,(i-S.y)/Gh.y,(r/2-S.z)/Gh.z),w=Math.max((-n/2-S.x)/Gh.x,-S.y/Gh.y,(-r/2-S.z)/Gh.z);if(S.addScaledVector(Gh,Math.max(C>w?C:(w+C)/2,(.02-S.y)/Gh.y)),v.push(S.x,S.y,S.z),b.push(.45,.77,.45),y.push((d+.05+o*(p-.1))/u.width,1-(f+.05+(1-s)*(m-.1))/u.height),t<14&&e<14){let n=e*15+t;x.push(n,n+1,n+14+2,n,n+14+2,n+14+1)}}let C=new Ar;C.setAttribute(`position`,new W(v,3)),C.setAttribute(`normal`,new W(b,3)),C.setAttribute(`uv`,new W(y,2)),C.setIndex(x);let w=new ca({map:Yh(e),color:o,roughness:1,metalness:0,alphaTest:.5,side:2,emissive:0xffffff,emissiveMap:Yh(e),emissiveIntensity:s});return w.userData.glow=s,new G(C,w)}var Zh={w:256,h:186,tall:2.6,cuts:[[.53,.19,.73,.75],[.35,0,.52,.25],[.8,.3,.98,.6]]},Qh=(e,t=!1,n=0xffffff)=>{let r=Hh[e],i=t?{...r,w:r.d,d:r.w}:r,a=yh[e];return Xh(a?`c_torre`:`c_oggetti`,a??vh[e],i.w,i.d,i.h,t,n)};function $h(e,t){let n=Uh[e],[r,i,a]=t?n.size:e===`ruota`||e===`portiera`?[.7,.7,.14]:[.9,.9,.12];return Xh(`c_oggetti`,vh[e],r,i,a,!1,0xffffff,t?.5:0)}var eg=(e,t)=>e+(t===`carne`?`: carne putrida`:t===`biomassa`?`: biomassa`:``),tg=e=>{e.removeFromParent(),e.traverse(e=>{e.geometry?.dispose(),e.material?.dispose?.()})};function ng(e){let t=new gr(new Float32Array(270).fill(-999),3),n=Array.from({length:90},()=>({x:0,y:-999,z:0,vx:0,vy:0,vz:0,t:9})),r=new Ii(new Ar().setAttribute(`position`,t),new ji({color:9076600,size:5,sizeAttenuation:!1}));r.frustumCulled=!1,e.add(r);let i=0;return{burst(e,t,r,a=18){for(let o=0;o<a;o++){let a=Math.random()*6.3,o=.5+Math.random()*2;Object.assign(n[i=(i+1)%90],{x:e,y:t*Math.random()+.1,z:r,vx:Math.cos(a)*o,vz:Math.sin(a)*o,vy:1+Math.random()*3,t:0})}},tick(e){n.forEach((n,r)=>{n.t>1.4?t.setXYZ(r,0,-999,0):(n.t+=e,n.vy-=9*e,n.x+=n.vx*e,n.y=Math.max(.04,n.y+n.vy*e),n.z+=n.vz*e,n.y<=.05&&(n.vx=n.vz=0),t.setXYZ(r,n.x,n.y,n.z))}),t.needsUpdate=!0}}}function rg(e,t){let n=[],r=[],i=[],a=[],o=[],s=()=>{},c=ng(e),l=c.burst;function u(t){let n=Hh[t.k],r=t.flip?{...n,w:n.d,d:n.w}:n,i=[],a=t.mesh;if(t.k===`libro`)a=Xh(`c_libro`,[0,0,q.c_libro.width,q.c_libro.height],r.w,r.d,r.h,!1,0xffffff,.55);else if(t.k===`auto`){a=new On,a.add(Xh(`c_auto`,[0,0,Zh.w,Zh.h],r.w,r.d,r.h,t.flip,t.tint,0,void 0,Zh.tall));let e=n.w/2+.1;[[`portiera`,.45],[`ruota`,1.05],[`ruota`,-1.05]].forEach(([n,o],s)=>{let c=Xh(`c_auto`,[Zh.w,0,Zh.w,Zh.h],r.w,r.d,r.h,t.flip,t.tint,0,Zh.cuts[s],Zh.tall);c.position.copy(Gh).multiplyScalar(.04),c.visible=!1,a.add(c),i.push({s:n,x:t.flip?o:e,z:t.flip?e:o,nx:+!t.flip,nz:+!!t.flip,gone:!1,mesh:c})})}else a||=Qh(t.k,t.flip,t.tint);let o=[];return t.mesh||a.traverse(e=>{let t=e.material;t&&o.push(t)}),e.add(a),{...t,K:r,mesh:a,mats:o,parts:i,y:t.y??0,vx:0,vy:0,vz:0,r:Math.min(r.w,r.d)/2+Math.abs(r.w-r.d)*.32+.02,box:!1,cool:0,pull:r.fixed?0:r.pull??1.8,hp:r.hp,hpMax:r.hp,hit:0,hw:r.w/2,hd:r.d/2,ring:r.tough?.68:Math.max(r.w,r.d)/2+.1,high:Math.min(r.h,1.4)}}function d(t,n,i,a){let o=$h(t,a);[n,i]=Ih(n,i,0,a?.35:.2),o.position.set(n,0,i),e.add(o),r.push({s:t,x:n,z:i,food:a,mesh:o})}let f=(e,t,n)=>(e&&d(e,t+.28,n+.28,!0),e),p=(e,n)=>t(eg(e,n));function m(e,t){if(t.gone)return;t.gone=!0,t.mesh&&(t.mesh.visible=!0);let n=e.x+t.x+t.nx*.55,r=e.z+t.z+t.nz*.55;l(n,.5,r,10),d(t.s,n,r,!1),p(t.s===`ruota`?`Ruota strappata`:`Portiera strappata`,f(Wh(),n,r))}function h(e){if(e.k===`auto`){for(let t of e.parts)m(e,t);e.hp=0;for(let t of e.mats)t.color.multiplyScalar(.6);t(`Auto distrutta`)}else if(n.splice(n.indexOf(e),1),l(e.x,e.K.h*.8,e.z),e.lamp){e.lamp.off=!0;for(let t of e.lamp.lit)t.visible=!1;i.push({o:e.mesh,t:0,x:e.x,z:e.z}),t(`Lampione strappato: puoi mangiarlo`)}else tg(e.mesh),d(e.K.junk,e.x,e.z,!1),e.card?(a.push({name:e.card,x:e.x+.4,y:0,z:e.z+.4}),s(),t(`Dentro c'era una tessera`)):p(`Distrutto`,f(Wh(),e.x,e.z))}function g(e,t){return e.hp<=0||e.k===`libro`||e.K.tough||(e.hp-=t,e.hit=.15,l(e.x+(e.K.big?e.hw:0),Math.min(1,e.K.h),e.z,5),e.hp>.001)?!1:(h(e),!0)}function _(e,t,r,i,a){for(let o of n){if(o===a||r>=o.y+o.K.h-.2||o.y>r+1.6)continue;if(o.K.tough){let n=e-o.x,r=t-o.z,a=Math.hypot(n,r)||1e-5,s=i+.48;a<s&&(e=o.x+n/a*s,t=o.z+r/a*s);continue}let n=Math.max(o.x-o.hw,Math.min(o.x+o.hw,e)),s=Math.max(o.z-o.hd,Math.min(o.z+o.hd,t)),c=e-n,l=t-s,u=Math.hypot(c,l);u>=i||(u>1e-5?(e=n+c/u*i,t=s+l/u*i):o.hw-Math.abs(e-o.x)<o.hd-Math.abs(t-o.z)?e=o.x+Math.sign(e-o.x||1)*(o.hw+i):t=o.z+Math.sign(t-o.z||1)*(o.hd+i))}return[e,t]}let v=(e,t,r)=>n.reduce((n,i)=>i.K.h<1.3&&r>=i.y+i.K.h-.2&&Math.abs(e-i.x)<i.hw+.1&&Math.abs(t-i.z)<i.hd+.1?Math.max(n,i.y+i.K.h):n,Th(e,t));function y(e,t){let n=e.x,r=e.z,i=Math.max(1,Math.ceil(Math.hypot(e.vx,e.vz)*t/.1)),a=Math.min(e.hw,e.hd);for(let n=0;n<i;n++)[e.x,e.z]=Ih(e.x+e.vx*t/i,e.z+e.vz*t/i,e.y,a),[e.x,e.z]=_(e.x,e.z,e.y,a,e);return t>0?Math.hypot(e.x-n,e.z-r)/t:0}let b=()=>{for(let e of n)tg(e.mesh);for(let e of r)tg(e.mesh);for(let e of i)tg(e.o);n=[],r=[],i=[]};return{get all(){return n},get left(){return r},hurt:g,smash:h,rip:m,out:_,floor:v,move:y,burst:l,get bodies(){return n.filter(e=>!e.K.big&&e.y<.1)},load(e,t,r,i,c){b(),o=t,a=r,s=c;let l=i&&new Map(i.p.map(e=>[e[0],e]));for(let t of e){let e=l?.get(t.id);if(l&&!e&&!Hh[t.k].tough){if(t.lamp){t.lamp.off=!0;for(let e of t.lamp.lit)e.visible=!1}t.mesh?.removeFromParent();continue}let r=u(t);if(e&&(r.x=e[1],r.z=e[2],r.y=e[5]??0,r.hp=Math.min(r.hpMax,e[3]),r.parts.forEach((t,n)=>{e[4]>>n&1&&(t.gone=!0,t.mesh.visible=!0)}),r.hp<=0))for(let e of r.mats)e.color.multiplyScalar(.6);r.mesh.position.set(r.x,r.y,r.z),n.push(r)}if(i){a.splice(0,a.length,...i.items.map(e=>({...e})));for(let[e,t,n,r]of i.l)d(e,t,n,!!r);i.off.forEach(e=>{let t=o[e];if(t){t.off=!0;for(let e of t.lit)e.visible=!1}})}},pack(){for(let e of i)d(`r_palo`,e.x,e.z,!0);for(let e of i)tg(e.o);i=[];let e=e=>Math.round(e*100)/100;return{p:n.map(t=>[t.id,e(t.x),e(t.z),Math.min(9999,e(t.hp)),t.parts.reduce((e,t,n)=>e|(t.gone?1<<n:0),0),...t.K.tough?[e(t.y)]:[]]),l:r.map(t=>[t.s,e(t.x),e(t.z),+!!t.food]),off:o.flatMap((e,t)=>e.off?[t]:[]),items:a.map(e=>({...e}))}},eaten(e){r.splice(r.indexOf(e),1),tg(e.mesh)},clear:b,tick(e,t){for(let r of n)if(r.cool-=e,r.hit-=e,r!==t&&r.K.tough){if(r.vx||r.vz){y(r,e);let t=Math.exp(-12*e);r.vx*=t,r.vz*=t,Math.hypot(r.vx,r.vz)<.05&&(r.vx=r.vz=0)}}else if(r!==t&&(r.vx||r.vz)){let t=Math.exp((r.K.tough?-12:-4)*e);r.vx*=t,r.vz*=t,Math.hypot(r.vx,r.vz)<.05?r.vx=r.vz=0:y(r,e)}for(let t of[...i])t.t+=e,t.o.rotation.z=-Math.min(1.45,1.45*(t.t/.55)**2),t.t>.7&&(i.splice(i.indexOf(t),1),tg(t.o),l(t.x+.8,.4,t.z,14),d(`r_palo`,t.x+.5,t.z+.1,!0));c.tick(e)},draw(e,t,i){for(let r of n){let n=r===t?Math.sin(e*45)*(.006+.025*i):0;r.mesh.position.set(r.x+n,r.y,r.z-n);for(let e of r.mats)e.emissiveIntensity=r.hit>0?1.4:e.userData.glow}for(let t of r)t.food&&(t.mesh.material.emissiveIntensity=.4+.25*Math.sin(e*4+t.x))}}}var ig=[[`medicinali`,12,4.4],[`farmacia`,27,4.6],[`ossigeno`,56,4.2],[`lavandino`,65,4.4],[`medicinali`,73,5],[`farmacia`,92,4.6]],ag=83.5,og=8.3,sg=2.5,cg=1.95,lg=2.48,ug=60,dg=10;function fg(e,t,n){let r=ng(t),i={k:9,fl:0,f:2,x:0,z:0,y:3.7,hp:ug,hpMax:ug,squeeze:!1,tight:0,hit:0,wet:!0},a=new On,o=Y_(ag);K_(ag,og-i.y,sg,a.position),a.rotation.y=Math.atan2(o.dx,o.dz),e.add(a);let s=rm(a,i,i.y-og,!0),c=K_(ag,0,sg),l=q_(c.x-o.dz*cg,c.z+o.dx*cg),u={x:l.x,z:l.z},d=new G(new Wi(.75,26).rotateX(-Math.PI/2),new Hr({color:3111128,transparent:!0,opacity:.55,depthWrite:!1})),f=new G(new Xi(.4,.46,26).rotateX(-Math.PI/2),new Hr({color:0xa8dcff,transparent:!0,opacity:.5,depthWrite:!1}));f.position.y=.004,d.add(f),K_(u.x,.02,u.z,d.position),e.add(d),d.userData.free=!0;let p={s:`acqua`,x:u.x,z:u.z,food:!0,water:!0,mesh:d},m=[],h=[],g=0,_=(e,n,r,i)=>{let a=$h(e,i);K_(n,0,r,a.position),t.add(a),h.push({s:e,x:n,z:r,food:i,mesh:a})},v=()=>{for(let e of m)tg(e.mesh);for(let e of h)tg(e.mesh);m=[],h=[]};function y(){v(),g=0,Object.assign(i,{hp:ug,squeeze:!1,tight:0,hit:0}),m=ig.map(([e,n,r],i)=>{let a=Hh[e],o=Qh(e);return K_(n,0,r,o.position),t.add(o),{id:i,k:e,x:n,z:r,r:(a.w+a.d)/4+.02,h:a.h,hp:a.hp,hpMax:a.hp,hit:0,mesh:o}})}function b(e,t){e.hp-=t,e.hit=.15;let i=K_(e.x,0,e.z);return r.burst(i.x,Math.min(1,e.h),i.z,e.hp>.001?5:20),e.hp>.001?!1:(m.splice(m.indexOf(e),1),tg(e.mesh),_(Hh[e.k].junk,e.x,e.z,!1),_(`carne`,e.x+.35,e.z+.35,!0),n(`Distrutto: carne putrida`),!0)}return{pipe:i,get all(){return m},get left(){return h},get full(){return g>=dg},water:p,hurt:b,reset:y,clear:v,crush(e){let t=Math.floor(i.hp/5);return i.hp=i.hp-e<.01?0:i.hp-e,Math.floor(i.hp/5)!==t&&(i.hit=.15),!i.hp&&(g=0,n(`Il tubo si spezza e gocciola: ogni 10 secondi una pozzanghera`),!0)},holds:()=>[...i.hp>0?[-1,1].map((e,t)=>({i:200+t,x:ag+e*lg,y:og,r:.3})):[],...m.map(e=>({i:100+e.id,x:e.x,y:-e.z,r:e.r+.14}))],food:()=>[...h.filter(e=>e.food),...g>=dg?[p]:[]],eaten(e){e.water?g=0:(h.splice(h.indexOf(e),1),tg(e.mesh))},bump:(e,t,n,r)=>m.some(i=>t<i.h-.2&&J_(e,n,i.x,i.z)<i.r+r),top:(e,t,n)=>m.reduce((r,i)=>i.h<1.3&&t>=i.h-.25&&J_(e,n,i.x,i.z)<i.r+.1?Math.max(r,i.h):r,0),trample(e,t,n){for(let r of[...m])J_(e,t,r.x,r.z)<r.r+n&&b(r,r.hp)},tick(e){!i.hp&&g<dg&&(g+=e)>=dg&&n(`La pozzanghera è pronta`)},show(e){for(let t of[...m,...h])t.mesh.visible=e;a.visible=d.visible=e,e||r.tick(9)},draw(e,t,n,o,c,l,u){r.tick(t),i.hit-=t;let p=i.hp?0:Math.sqrt(g/dg);d.visible=p>.02,d.scale.set(p*(1+.03*Math.sin(e*3)),1,p*(1+.03*Math.cos(e*2.6))),d.material.opacity=g>=dg?.62+.1*Math.sin(e*4):.4,f.visible=g>=dg,f.scale.setScalar(.6+e*.5%1),a.visible=l.distanceToPoint(a.position)>0,(a.visible||!i.hp)&&s(e,t);for(let r of m){r.hit-=t;let i=o===r.id?Math.sin(e*45)*(.006+.025*c):0;K_(r.x,0,r.z,r.mesh.position),r.mesh.position.x+=i,r.mesh.rotation.y=n,r.mesh.material.emissiveIntensity=r.hit>0?1.4:.12}for(let t of h)t.mesh.rotation.y=n,t.food&&(t.mesh.material.emissiveIntensity=.4+.25*Math.sin(e*4+t.x)),u?.b!==t&&(t.mesh.scale.setScalar(1),t.mesh.renderOrder=0)},pack:()=>({hp:i.hp,all:m.map(e=>[e.id,e.hp]),left:h.map(e=>[e.s,e.x,e.z,+!!e.food])}),unpack(e){if(y(),e){i.hp=e.hp;for(let t of[...m]){let n=e.all.find(e=>e[0]===t.id);n?t.hp=n[1]:(tg(t.mesh),m.splice(m.indexOf(t),1))}for(let[t,n,r,i]of e.left)_(t,n,r,!!i)}}}}var pg=[`VITA`,`VELOCITÀ`,`FORZA`,`TEMPO COMBO`],mg=.05,hg={x:0,lv:[0,0,0,0]},gg=e=>10*(hg.lv[e]+1),_g=()=>pg.some((e,t)=>hg.x>=gg(t)),vg,yg;function bg(e=vg){vg=e,yg??={hpMax:e.hpMax,speed:e.speed,liquidSpeed:e.liquidSpeed,melee:e.melee,gap:oh.gap};let t=hg.lv.map(e=>1+mg*e);e.hpMax=Math.round(yg.hpMax*t[0]),e.speed=yg.speed*t[1],e.liquidSpeed=yg.liquidSpeed*t[1],e.melee=yg.melee*t[2],oh.gap=yg.gap*t[3]}function xg(e,t){let n=gg(e);if(hg.x<n)return!1;let r=vg.hpMax;return hg.x-=n,hg.lv[e]++,bg(),t.hp+=vg.hpMax-r,!0}function Sg(e=0,t=[0,0,0,0]){hg.x=e,hg.lv=[...t],bg()}function Cg(e,t,n){e.res<=0&&!e.tired&&(e.tired=3),e.tired&&(e.res=0,e.tired=Math.max(0,e.tired-n),e.tired)||(e.res=Math.min(e.max,e.res+t*n))}var wg={rise:.26,snap:.44,shut:.58,sink:1.3,end:1.62,foe:10,spider:50},Tg=160,Eg=149,Dg=1.5,Og=.28,kg=34,Ag=e=>1-(1-Math.max(0,Math.min(1,e)))**3,jg=e=>e<wg.rise?Ag(e/wg.rise)*1.12:e<wg.snap?1.12-.12*Ag((e-wg.rise)/(wg.snap-wg.rise)):e<wg.sink?1:1-Math.min(1,(e-wg.sink)/(wg.end-wg.sink))**2,Mg=(e,t=1)=>Math.max(0,jg(Math.max(0,e-.05)))*1.35*t,Ng=e=>1-.7*Math.max(0,Math.min(1,(e-wg.snap)/(wg.shut-wg.snap))),Pg=e=>e<wg.shut||e>wg.shut+.3?0:Math.sin((e-wg.shut)*75)*.09*(1-(e-wg.shut)/.3);function Fg(e){let t=q.fauci.width/Tg,n=Tg*Dg/64,r=new xu({img:q.fauci,cw:Tg,ch:Tg,ax:Tg/2,ay:Eg,px:Dg},e,{outline:0,redGlow:1.1}),i={value:0};r.mat.uniforms.uCut=i,r.mat.fragmentShader=r.mat.fragmentShader.replace(`void main(){`,`uniform float uCut; void main(){
  float side = (vUv.x - .5) / .46; if (vUv.y < uCut - .075 * sqrt(max(0., 1. - side * side)) + .006 * sin(vUv.x * 60.)) discard;`),r.mesh.renderOrder=7,r.mesh.frustumCulled=!1,r.mesh.visible=!1;let a=new Ar,o=new gr(new Float32Array(102),3),s=new Float32Array(102),c=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};for(let e=0;e<kg;e++)s.set(e%2?[.62,.05,.07]:e%4?[.03,.02,.05]:[.24,.12,.42],e*3);a.setAttribute(`position`,o),a.setAttribute(`color`,new gr(s,3));let l=new Ii(a,new ji({size:3*Math.min(2,devicePixelRatio||1),sizeAttenuation:!1,vertexColors:!0,depthTest:!1,transparent:!0}));l.renderOrder=9,l.frustumCulled=!1,l.visible=!1,e.add(l);let u=new U;return{draw(e,a,s,d,f,p,m=1){if(r.mesh.visible=l.visible=!!e,!e)return;let h=(1-jg(d))*n*.95,g=d<(m<0?wg.snap+.05:wg.shut)?m:1.6,_=d<wg.snap?0:d<wg.shut?Math.min(Ig,1+Math.floor((d-wg.snap)/(wg.shut-wg.snap)*Ig)):Ig+Math.floor((d-wg.shut)*12)%Math.max(1,t-Ig);r.frame(0,Math.min(t-1,_)),u.copy(e).addScaledVector(a,g),u.y-=(h+Og)*f,r.place(u,s,!1),r.mesh.scale.set(f,f*1.1,f),r.setLight(p),i.value=11/Tg+(h+Og)/n/1.1+.03;for(let t=0;t<kg;t++){let n=d-(t%2?wg.shut:.03),r=(t%2?1.2:0)*f,i=c(t,1)*6.3,a=(.6+1.6*c(t,2))*f,s=r+(2.5+2.5*c(t,3))*n*Math.sqrt(f)-7*n*n;n<0||s<0?o.setXYZ(t,0,-999,0):o.setXYZ(t,e.x+Math.cos(i)*a*(.3+n),e.y+s,e.z+Math.sin(i)*a*(.3+n))}o.needsUpdate=!0}}}var Ig=4,Lg={hp:300,half:150,legs:3,down:10,move:[10,5],walk:[3.2,4.4],hunt:[2.7,3.4],cone:20,see:4,webs:3,memory:1,stun:4,guard:6,body:1.1,foot:.5,reach:3.1,wind:.6,rest:1.3,blow:.85},Rg=[[-1.5,1.5],[-2.1,0],[-1.5,-1.6],[1.5,1.5],[2.1,0],[1.5,-1.6]],zg=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),Bg=(e,t)=>e+Math.random()*(t-e);function Vg(e,t){let n={x:0,y:0,z:.9,ang:0,floor:0,mode:`sit`,hp:Lg.hp,phase:0,timer:0,vy:0,down:0,flash:0,held:0,stun:0,guard:0,mud:0,deep:0,legs:Rg.map(([e,t])=>({x:0,y:0,ox:e,oy:t,t:1,fx:0,fy:0,tx:0,ty:0,up:!1})),cones:[0,1,2,3].map(e=>({a:e*Math.PI/2+.7,to:0,t:0})),goal:{x:0,y:0},last:null,mem:0,lamp:null,cool:0,webs:[],lift:0,eaten:!1,blow:null,still:!1,feet:()=>n.legs.map(e=>t1(r,e)),centre:()=>n.mode===`down`||n.mode===`dead`?{x:n.x,y:n.floor?n.y:-n.z}:t1(r,n),front:()=>{let e=e=>{let t=t1(r,{x:n.x-Math.sin(n.ang)*e,y:Math.min(-.01,n.y+Math.cos(n.ang)*e)});return K_(t.x,0,-t.y)},t=e(0),i=e(.5);return[i.x-t.x,i.z-t.z]},planted:d,hurtLeg:g,touched:_,daze:v,mire:y,hit:b,reset:f,update:O,draw:ye},r=0,i=e=>e1(r,e),a=()=>n.y<0;function o(e){let t=W_(e,r);if(Math.abs(t)<1e-4)return;let i=r;r=U_(e);let a=(e,t,n)=>{let a=e1(r,t1(i,{x:e[t],y:e[n]}));e[t]=a.x,e[n]=a.y};if(n.y<0){n.ang+=t/z_;for(let e of n.cones)e.a+=t/z_,e.to+=t/z_}a(n,`x`,`y`);for(let e of n.legs)a(e,`x`,`y`),a(e,`fx`,`fy`),a(e,`tx`,`ty`)}let s=()=>{let e=t1(r,n);return e.y>-7&&Math.abs(W_(e.x,r))>.02&&o(e.x),-e.y},c=e=>e.y<1.3&&e.z>(a()?.6:3)?{x:e.x,y:-e.z}:{x:e.x,y:e.y},l=e=>(e.y>=0&&a()&&s()>8&&o(e.x),i(e)),u=(e,t=0)=>{let r=Math.cos(n.ang),i=Math.sin(n.ang);return{x:n.x+e.ox*r-(e.oy+t)*i,y:Math.min(20.7,n.y+e.ox*i+(e.oy+t)*r)}};function d(e){let t=n.legs[e];return!t.up&&t.t>=1&&n.blow?.leg!==e&&`sit walk hunt lamp`.includes(n.mode)}function f(e,t){r=U_(e),Object.assign(n,{x:U_(e),y:t,z:.9,ang:0,mode:`sit`,hp:Lg.hp,phase:0,timer:Lg.move[0],down:0,last:null,lamp:null,blow:null,cool:1,held:0,stun:0,guard:0,mud:0,deep:0,mem:0,flash:0,lift:0,eaten:!1}),n.webs.length=0;for(let e of n.legs)e.up=!1,e.t=1,Object.assign(e,u(e))}function p(e){for((n.mode===`sit`||n.mode===`down`)&&n.webs.push({p:[t1(r,n)],old:0}),n.mode=e;n.webs.filter(e=>!e.old).length>Lg.webs;)n.webs.find(e=>!e.old).old=.001}function m(){n.mode=`sit`,n.timer=Lg.move[n.phase],n.last=null,n.lamp=null}function h(){let e=a(),t=t1(r,n);if(Math.random()<(e?.5:.4))for(let t=0;t<40;t++){n.goal=e?{x:Bg(0,2*Math.PI*z_),y:Bg(3.5,z_)-z_-2.5}:{x:U_(n.x+Bg(-4,4)),y:-Bg(5,16)};let t=i(n.goal),r=Math.hypot(t.x-n.x,t.y-n.y);if(!e||r>5&&r<15)break}else for(let r=0;r<40;r++){let r=U_(t.x+(e?Bg(-5,5):(Math.random()<.5?-1:1)*Bg(5,13))),i=Bg(2.6,e?9:17.8);if(!H_.some(e=>G_(e,r,1)&&Math.abs(e.y-i)<1.9)){n.goal={x:r,y:i};break}}p(`walk`)}function g(e,i){let o=n.legs[e];if(o.up)return;o.up=!0,n.flash=.25;let s=n.legs.filter(e=>e.up).length;if(s<Lg.legs)return t(`Zampa ${i}: ${s} su ${Lg.legs}`);if(n.blow=null,n.last=null,n.stun=0,a()){let e=t1(r,n);return Object.assign(n,{x:e.x,y:.6,z:-e.y,floor:0,mode:`down`,down:Lg.down}),t(`È a terra: colpiscilo!`)}let c=H_.filter(e=>e.y<n.y-.3&&G_(e,n.x,.8)).sort((e,t)=>t.y-e.y)[0]??H_[0];n.floor=c.y,n.goal.x=c.len>20?n.x:U_(c.x0+Math.max(1.4,Math.min(c.len-1.4,W_(n.x,c.x0)))),n.mode=`fall`,n.vy=0,t(`Il ragno cade!`)}function _(e){if(!`sit walk hunt lamp`.includes(n.mode))return!1;let t=i(c(e));return Math.hypot(t.x-n.x,t.y-n.y)<Lg.body||n.legs.some(e=>!e.up&&Math.hypot(t.x-e.x,t.y-e.y)<Lg.foot)}function v(e=Lg.stun,r=`Ragno stordito!`){return n.stun>0?!1:n.guard>0?(t(`Il ragno resiste: si è appena ripreso`),!1):(m(),n.blow=null,n.stun=e,n.flash=.2,r&&t(r),!0)}function y(e){return n.mode===`down`?(n.mud=e,n.down=Math.max(n.down,e),!0):!`sit walk hunt lamp`.includes(n.mode)||!a()||!v(e,`Ragno sprofondato!`)?!1:(n.mud=e,!0)}function b(e){if(n.mode===`down`){if(n.hp=Math.max(0,n.hp-e),n.flash=.15,n.hp)!n.phase&&n.hp<=Lg.half&&(n.phase=1,t(`Il ragno è furioso: scintille a ogni passo`));else{n.mode=`dead`;for(let e of n.webs)e.old||=.001;t(`Il ragno è morto: divoralo con l'ombra`)}}}let x=e=>Math.max(0,e-3),S=e=>{let t=i(c(e)),r=t.x-n.x,o=t.y-n.y;return{a:r,b:o,d:Math.hypot(r,o,a()||t.y<0?0:x(e.z))}},C=(e,t)=>t.d<=Lg.see&&Math.abs(zg(e.a,Math.atan2(t.b,t.a)))<=Lg.cone*Math.PI/360,w=(e,t,n)=>e.y<0?t.y<(n?.95:.1)&&J_(e.x,-e.y,t.x,t.z)<(n?.42:.36):Math.abs(W_(e.x,t.x))>.5?!1:n?t.z<.62&&[-.6,0,.6].some(n=>Math.hypot(W_(e.x,t.x),e.y-t.y-n)<.42):t.z<.3&&Math.hypot(W_(e.x,t.x),e.y-t.y)<.36,T=e=>n.webs.some(t=>!t.old&&e.pts.some(n=>t.p.some(t=>w(t,n,e.human))));function E(e,t,i,o){let c=e.x-n.x,l=e.y-n.y,u=Math.hypot(c,l);if(u<=i)return!0;let d=Math.min(u-i+.001,t*o),f=n.y>=1.7&&e.y>0?1.7:-99;n.x+=c/u*d,n.y=Math.max(f,Math.min(19,n.y+l/u*d)),n.ang+=zg(n.ang,Math.atan2(-c,l))*Math.min(1,o*4),s(),a()||(n.x=U_(n.x));let p=n.webs[n.webs.length-1],m=p?.p[p.p.length-1],h=t1(r,n);return p&&!p.old&&(m.y<0||h.y<0?J_(h.x,Math.max(0,-h.y),m.x,Math.max(0,-m.y))+Math.abs(Math.max(0,h.y)-Math.max(0,m.y)):Math.hypot(W_(h.x,m.x),h.y-m.y))>.35&&(p.p.push(h),p.p.length>90&&(p.p.shift(),p.cut=(p.cut??0)+1)),!1}function D(e,t,r,a){let o=c({x:e,y:t,z:r}),s=i(o),l=-1,d=99;n.legs.forEach((e,t)=>{let n=u(e),r=Math.hypot(n.x-s.x,n.y-s.y);!e.up&&e.t>=1&&r<d&&(d=r,l=t)}),l>=0&&(n.blow={leg:l,x:e,y:t,z:r,t:0,lamp:a,to:o})}function O(e,a,o){n.flash-=e,n.cool-=e,n.mud-=e;for(let t of n.webs)t.old&&(t.old+=e);if(n.webs=n.webs.filter(e=>e.old<.8),n.mode===`fall`)n.vy-=14*e,n.y+=n.vy*e,n.x=U_(n.x+W_(n.goal.x,n.x)*Math.min(1,e*5)),n.z+=(1.5-n.z)*Math.min(1,e*5),n.ang+=zg(n.ang,0)*Math.min(1,e*5),n.y<=n.floor+.6&&(n.y=n.floor+.6,n.mode=`down`,n.down=Lg.down,t(`È a terra: colpiscilo!`));else if(n.mode===`down`&&(n.down-=e)<=0){r=n.x,n.mode=`sit`,n.floor?n.y=Math.max(1.7,n.y):(n.y=-n.z,n.z=.5);for(let e of n.legs)e.up=!1,e.t=1,Object.assign(e,u(e));h(),t(`Il ragno si rialza`)}if(n.mode===`fall`||n.mode===`down`||n.mode===`dead`)return;if(n.z+=(.9-n.z)*Math.min(1,e*3),s(),n.guard-=e,n.stun>0){for(let t of n.legs)!t.up&&t.t<1&&(t.t=Math.min(1,t.t+e/.2),t.x=t.fx+W_(t.tx,t.fx)*t.t,t.y=t.fy+(t.ty-t.fy)*t.t);if((n.stun-=e)>0)return;n.stun=0,n.guard=Lg.guard,n.timer=.6,n.cool=.5,t(`Il ragno si riprende`)}if(n.still)return;let d=null,f=99;for(let t of n.cones){(t.t-=e)<=0&&(t.t=Bg(1.2,3),t.to=t.a+Bg(-1.9,1.9));let n=null;for(let e of a)if(e.seen)for(let r of e.pts){let i=S(r);C(t,i)&&(n??=r,i.d<f&&(f=i.d,d={t:e,q:r}))}if(n){let e=S(n);t.to=t.a+zg(t.a,Math.atan2(e.b,e.a)),t.t=.4}let r=t.to-t.a;t.a+=Math.sign(r)*Math.min(Math.abs(r),(n?3:1.1)*e)}let g=d?null:a.find(T);if(d||g){let e=d?.q??g.pts[0];n.mode!==`hunt`&&(t(d?`Il ragno ti ha visto!`:`La tela vibra: il ragno ti sente!`),p(`hunt`)),n.last={x:e.x,y:e.y,z:e.z},n.mem=Lg.memory}if(n.blow){let r=n.blow;if((r.t+=e)>=Lg.wind){if(o1(r.x,r.y,r.z),r.lamp)r.lamp.off=!1,t(`Il ragno riaccende la torcia`);else for(let e of a)e.human&&e.pts.some(e=>Math.hypot(J_(e.x,e.z,r.x,r.z),e.y-r.y)<Lg.blow)&&e.hit();let e=n.legs[r.leg],o=i(r.to);Object.assign(e,{fx:o.x,fy:o.y,t:0,tx:u(e).x,ty:u(e).y}),n.blow=null,n.cool=Lg.rest}}n.held=o?n.held+e:0;let _=o&&n.held<5||!!n.blow;if(n.mode===`hunt`){let t=n.last,r=l(c(t)),i=S(t),a=Math.hypot(i.a,i.b),o=!!(d||g);_||E(r,Lg.hunt[n.phase],2,e),o&&i.d<Lg.reach&&n.cool<=0&&!n.blow&&D(t.x,t.y,t.z,null),!o&&!n.blow&&a<2.3&&(n.mem-=e)<=0&&m()}else if(n.mode===`lamp`){let t=n.lamp;t.off?!_&&E(l(t),Lg.walk[n.phase],2.4,e)&&n.cool<=0&&D(t.x,t.y,.15,t):m()}else{let t=r1.find(e=>e.off&&n.cones.some(t=>C(t,S({x:e.x,y:e.y,z:.1}))));t?(n.lamp=t,p(`lamp`)):n.mode===`sit`?(n.timer-=e)<=0&&!_&&h():!_&&E(l(n.goal),Lg.walk[n.phase],.05,e)&&m()}n.legs.forEach((t,i)=>{if(t.up||n.blow?.leg===i)return;if(t.t<1){if(t.t=Math.min(1,t.t+e/.2),t.x=t.fx+W_(t.tx,t.fx)*t.t,t.y=t.fy+(t.ty-t.fy)*t.t,t.t===1&&n.phase&&n.mode!==`sit`){let e=t1(r,t);e.y<0?o1(e.x,.1,-e.y):o1(e.x,e.y)}return}let a=u(t);if(Math.hypot(W_(a.x,t.x),a.y-t.y)<.75||n.legs.filter(e=>e.t<1).length>=3)return;let o=u(t,n.mode===`sit`?0:.5);Object.assign(t,{fx:t.x,fy:t.y,tx:o.x,ty:o.y,t:0})})}let k=new On;e.add(k);let A=(e,t,n,r)=>{let i=vu(e);i.repeat.set(1/t,1/n);let a=new ca({map:i,emissiveMap:i,emissive:0xffffff,roughness:1,metalness:0,side:2,alphaTest:.5}),o=new G(r,a);return o.frustumCulled=!1,o.userData.boss=!0,k.add(o),{m:o,mat:a,frame(e,r){i.offset.set(r/t,1-(e+1)/n)}}},j=128/52,M=A(q.ragno,9,4,new Yi(j,j)),N=A(q.ragno,9,4,new Yi(j*1.3,j*1.3).translate(-.05,j*.56,0)),P=new Yi(1,1).translate(0,.5,0),F=Rg.map(()=>[0,1].map(e=>{let t=A(q.ragno_zampa,2,1,P);return t.frame(0,e),t})),I=new U,L=new U,ee=new U,te=new U,ne=new U,R=new U,re=new $t,z=(e,t,n,r,i,a)=>{te.subVectors(t,n);let o=te.length()||.001;te.divideScalar(o),ne.crossVectors(te,i).normalize(),R.crossVectors(ne,te),e.quaternion.setFromRotationMatrix(re.makeBasis(ne,te,R)),e.position.copy(n).addScaledVector(te,-a),e.scale.set(r,o+a*2,1)},B=(e,t)=>{n.flash>0?e.emissive.setRGB(2.4,1.6,1.5):t?e.emissive.setRGB(1.1,.22,.16):n.phase&&n.mode!==`dead`?e.emissive.setRGB(.62,.34,.32):e.emissive.setRGB(.42,.4,.44)},ie=0,ae=0,oe=(t,n)=>{let r=new gr(new Float32Array(t*3),3),i=new gr(new Float32Array(t*(n?4:3)),n?4:3),a=new gr(new Float32Array(t*2),2),o=new Ar;o.setAttribute(`position`,r),o.setAttribute(`color`,i),o.setAttribute(`uv`,a);let s=new G(o,new Hr({vertexColors:!0,map:n??null,transparent:!0,blending:n?1:2,depthWrite:!1,side:2}));return s.frustumCulled=!1,s.userData.free=!0,e.add(s),{m:s,g:o,pos:r,col:i,uv:a}},se=Array.from({length:6},(t,n)=>{let r=new G(new Ji(.11),new Hr({color:n%2?0xffe08a:0xc9a4ff}));return r.visible=!1,r.userData.free=!0,e.add(r),r}),ce=oe(720),le=oe(144),ue=oe(2700,vu(q.tela,!0)),de=(e,t,n)=>{if(e.y>=0)return K_(e.x,e.y,t,n);let[i,a]=Q_(r,r+W_(e.x,r),-e.y);return n.set(i,t,a)},fe=new U,pe=new U,me=new U,he=new U,ge=new U,_e=new U,ve=new U;function ye(e,t,i,o,s,c){let l=n.mode===`down`||n.mode===`dead`,d=Math.cos(n.ang),f=Math.sin(n.ang),p=n.stun>0,m=l?0:p?(n.mud>0?0:-.22)+Math.sin(e*9)*.02:Math.sin(e*2)*.05,h=n.mode===`fall`||l,g=h?0:Math.min(1,Math.max(0,(1.3-n.y)/2.6)),_=g*g*(3-2*g),v=Y_(h||!a()?n.x:r);pe.set(v.tx,0,v.tz),he.set(-v.dx*(1-_),_,-v.dz*(1-_)).normalize(),me.crossVectors(he,pe),n.deep+=(+(n.mud>0&&n.mode!==`dead`)-n.deep)*Math.min(1,t*9),h?K_(n.x,n.y,n.z,fe):de(n,0,fe).addScaledVector(he,n.z*(1+.4*Math.sin(_*Math.PI))),fe.y-=.55*n.deep,ve.copy(he).lerp(o,.7*_).normalize(),_e.copy(pe).multiplyScalar(-f).addScaledVector(me,d),_e.addScaledVector(ve,-_e.dot(ve)).normalize(),ge.crossVectors(_e,ve);let y=(e,t,n,r)=>r.copy(fe).addScaledVector(he,m).addScaledVector(ge,e).addScaledVector(_e,t).addScaledVector(ve,n);ie+=t*(p?0:n.mode===`sit`?6:12),ae=n.mode===`dead`?ae+t:0,M.m.visible=!l,N.m.visible=l&&!n.eaten;for(let e of F)for(let t of e)t.m.visible=!n.eaten;y(0,-.25,0,M.m.position),M.m.quaternion.setFromRotationMatrix(re.makeBasis(ge,_e,ve)),n.blow?M.frame(1,Math.min(8,Math.floor(n.blow.t/Lg.wind*9))):M.frame(0,Math.floor(ie)%8),l&&(K_(n.x,n.floor+n.lift-.45*n.deep,n.z,N.m.position),N.m.rotation.y=s,n.mode===`dead`?N.frame(3,Math.min(8,Math.floor(ae*8))):N.frame(2,Math.floor(e*7)%8)),B(M.mat,!1),B(N.mat,!1);let b=Math.min(1,ae*1.4);n.legs.forEach((t,r)=>{let i=Math.sign(t.ox),a=t.up&&!l;if(y(i*.53,.1+t.oy*.16,.05,I),l){let a=1-.45*b,o=n.floor+n.lift-.45*n.deep,c=Math.cos(s),l=Math.sin(s),u=(e,t,r,i)=>{K_(n.x,o+r,n.z,e),e.x+=t*c+i*l,e.z+=-t*l+i*c},d=Math.max(-1.4,Math.min(1.45,-t.oy*.9*a));u(I,i*.35,.6-.25*b,-.12),u(L,t.ox*1.05*a,.05,d),u(ee,t.ox*(.62+.12*b),1.3-.55*b+.06*Math.sin(e*5+r*2)*(1-b),d*.6)}else if(n.blow?.leg===r){let e=n.blow,r=e.t/Lg.wind,i=r<.75?0:(r-.75)/.25,a=.4+.6*i;de(u(t),0,ee),K_(e.x,e.y,e.z,L),L.lerp(ee,1-a).addScaledVector(he,(1-i)*2.2),L.y+=(1-i)*.7,ee.copy(I).lerp(L,.5),ee.y+=.9}else t.up||n.mode===`fall`?(y(t.ox*.75,t.oy*.7,1.5+.12*Math.sin(e*9+r),L),y(t.ox*.55,t.oy*.5,.9,ee)):(de(t,t.t<1?Math.sin(t.t*Math.PI)*.5:0,L),L.y-=.55*n.deep,ee.copy(I).lerp(L,.5).addScaledVector(he,t.t<1?1.5:1.15),ee.y+=.5*(1-_));z(F[r][0].m,I,ee,.5*i,o,.08),z(F[r][1].m,ee,L,.5*i,o,.05);for(let e of F[r])B(e.mat,a)}),se.forEach((t,n)=>{if(t.visible=p,!p)return;let r=e*4+n*Math.PI*2/se.length;y(Math.cos(r)*.85,.25+Math.sin(r)*.85,.95+.12*Math.sin(e*7+n),t.position),t.rotation.set(e*3+n,e*5,0),t.scale.setScalar(.7+.3*Math.sin(e*11+n*2))});let x=0,S=new U,C=!l&&!p&&n.mode!==`fall`;if(ce.m.visible=i&&C,i&&C)for(let e of n.cones)for(let t=0;t<6;t++)for(let r=0;r<5;r++){let i=Lg.cone*Math.PI/360,a=(t,r)=>{let a=e.a-i+2*i*t/6,o=Lg.see*r/5,s=n.y+Math.sin(a)*o;de({x:n.x+Math.cos(a)*o,y:s},.05,S),s>.5&&c.distanceToPoint(S)<0&&de(n,.05,S);let l=1-.65*r/5;ce.pos.setXYZ(x,S.x,S.y,S.z),ce.col.setXYZ(x++,.012*l,.075*l,.022*l)};a(t,r),a(t+1,r),a(t+1,r+1),a(t,r),a(t+1,r+1),a(t,r+1)}if(ce.g.setDrawRange(0,x),ce.pos.needsUpdate=ce.col.needsUpdate=!0,x=0,n.blow)for(let e=0;e<24;e++){let t=n.blow,r=Lg.blow,i=t.z<.4,a=(e,n)=>{let r=e/24*Math.PI*2,a=Math.cos(r)*n,o=Math.sin(r)*n;i?K_(t.x+a,t.y+o,.06,S):(K_(t.x,Math.max(.05,t.y-.75),t.z,S),S.x+=a,S.z+=o),le.pos.setXYZ(x,S.x,S.y,S.z),le.col.setXYZ(x++,.9,.12,.06)};a(e,r),a(e+1,r),a(e+1,r-.09),a(e,r),a(e+1,r-.09),a(e,r-.09)}le.g.setDrawRange(0,x),le.pos.needsUpdate=le.col.needsUpdate=!0,x=0;for(let e of n.webs.slice(-5)){let t=e.p.map(e=>K_(e.x,e.y<0?.035:e.y,e.y<0?-e.y:.035)),n=t.map((n,r)=>{if(I.subVectors(t[Math.min(t.length-1,r+1)],t[Math.max(0,r-1)]),e.p[r].y<0)he.set(0,1,0);else{let t=Y_(e.p[r].x);he.set(-t.dx,0,-t.dz)}return new U().crossVectors(he,I).setLength(.46)}),r=.75*(1-Math.min(1,e.old/.8));for(let i=1;i<t.length;i++)if(!(e.p[i].y>.5&&c.distanceToPoint(t[i])<0))for(let[a,o,s]of[[i-1,0,1],[i,1,1],[i,1,0],[i-1,0,1],[i,1,0],[i-1,0,0]])S.copy(t[a]).addScaledVector(n[a],s?1:-1),ue.pos.setXYZ(x,S.x,S.y,S.z),ue.col.setXYZW(x,1,1,1,r),ue.uv.setXY(x++,(i+o+(e.cut??0))*.123,s)}ue.g.setDrawRange(0,x),ue.pos.needsUpdate=ue.col.needsUpdate=ue.uv.needsUpdate=!0}return n}var Hg=new Set,Ug=e=>Hg.has(e),Wg=e=>{Hg.add(e)},Gg=()=>Hg.clear(),Kg=`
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
}`;function qg(e,t){let n={uS:{value:new Ot(e,t)},uTime:{value:0},uK:{value:1},uWords:{value:Nl()},uWT:{value:new U(jl.w,jl.h,jl.scale)}},r=new G(new Yi(e,t),new oa({uniforms:n,vertexShader:`varying vec2 v; void main(){ v = uv - 0.5; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:Kg,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,blending:5,blendSrc:201,blendDst:205}));return r.renderOrder=4,{mesh:r,tick(e,t,i){n.uTime.value=t,n.uK.value=Math.max(0,Math.min(1,n.uK.value+(e?3:-1.1)*i)),r.visible=n.uK.value>0}}}function Jg(){let e=new On,t=new G(new Yi(2.2,2.2),new oa({transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 v; void main(){ v = uv - 0.5; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec2 v; void main(){ float d = max(0.0, 1.0 - length(v) * 2.0); gl_FragColor = vec4(vec3(0.75, 0.16, 0.14) * d * d, 1.0); }`})),n=new G(new Yi(.8,.8*q.c_tessera.height/q.c_tessera.width),new Hr({map:vu(q.c_tessera),transparent:!0,alphaTest:.4,side:2}));return n.renderOrder=6,t.renderOrder=5,e.add(t,n),{mesh:e,place(t,r,i,a,o){e.position.set(t,r+.75+.09*Math.sin(o*2.4),i),e.rotation.y=a,n.rotation.y=.55*Math.sin(o*1.7)}}}var Yg=null,Xg=()=>{if(Yg)return Yg;let e=document.createElement(`canvas`);e.width=264,e.height=32;let t=e.getContext(`2d`);return t.font=`bold 30px monospace`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillStyle=`#fff`,[...`0123456789M`].forEach((e,n)=>t.fillText(e,n*24+12,17,22)),Yg=new zi(e),Yg.generateMipmaps=!1,Yg.minFilter=o,Yg};function Zg(e,t,n){let r=e.getAttribute(`position`).array,i=e.getAttribute(`normal`).array,a=[];for(let e=0;e<r.length;e+=12){let o=[0,3,6,9].map(t=>[r[e+t],r[e+t+1],r[e+t+2]]),s=[i[e],i[e+1],i[e+2]],c=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]);if(c(o[0],o[1])<.7||c(o[1],o[2])<.7||c(o[0],o[1])>1.2)continue;let l=(o[0][0]+o[2][0])/2,u=(o[0][2]+o[2][2])/2;a.push({v:o,n:s,zone:t(l-s[0]*.5,u-s[2]*.5),sort:s[1]?n?.(l,u)??[u,l]:[+!s[0],o[0][1],s[0]?l:u,s[0]?-u:l]})}return a}function Qg(e,t,n=3,r=.03){let i={},a=new Map,o=[],s=[],c=[],l=[],u=[],d=new Map;for(let r of e){let e=[0,1,2].map(e=>(r.v[0][e]+r.v[2][e])/2),i=r.part??(r.n[1]?[r.zone,`p`,e[1].toFixed(1),t(e[0]),t(e[2])]:[r.zone,`m`,r.n[0],r.n[2],(e[0]*r.n[0]+e[2]*r.n[2]).toFixed(1),t(r.n[0]?e[2]:e[0]),Math.floor(e[1]/n)]).join(`|`),a=d.get(i);a||d.set(i,a={l:[],key:[],m:[]}),a.l.push({t:r,c:e})}let f=[...d.values()],p={};for(let e of f){let t=e.l[0].t.zone+e.l[0].t.n[1];p[t]=Math.max(p[t]??0,e.l.length)}let m=f.filter(e=>e.l.length>=Math.min(24,p[e.l[0].t.zone+e.l[0].t.n[1]])),h=[];for(let e of m)e.m=[0,1,2].map(t=>e.l.reduce((e,n)=>e+n.c[t],0)/e.l.length),e.key=e.l.map(e=>e.t.sort).reduce((e,t)=>{for(let n=0;n<e.length;n++)if(Math.abs(e[n]-t[n])>.01)return e[n]<t[n]?e:t;return e}),e.l[0].t.n[1]&&(e.key=[Math.round(e.m[1]),...e.key]);m.sort((e,t)=>{let n=t.l[0].t.n[1]-e.l[0].t.n[1];if(n)return n;for(let n=0;n<e.key.length;n++){let r=e.key[n]-t.key[n];if(Math.abs(r)>.01)return r}return 0});for(let{l:e,m:t}of m){e[0].t.n[1]&&!e[0].t.cell&&(t[0]+=1.5,t[2]+=1.5);let{t:n,c:d}=e.reduce((e,n)=>Math.hypot(...e.c.map((e,n)=>e-t[n]))<=Math.hypot(...n.c.map((e,n)=>e-t[n]))?e:n),f=n.zone+(n.n[1]?``:`|m`),p=i[f]=(i[f]??0)+1,m=(n.n[1]?``:`M`)+p,g=o.length/3,_=n.n[1]?[1,0,0]:[n.n[2],0,-n.n[0]],v=n.n[1]?[0,0,-1]:[0,1,0],y=[...m].map(e=>e===`M`?10:+e),b=e.map(e=>e.c[0]*_[0]+e.c[2]*_[2]),x=Math.max(...b)-Math.min(...b)+1,S=Math.min(2,x/(m.length*.66+.3)),C=n.n[1]?m.length*.4*S+.3:S*.55,w=m.length*.4*S+.3;for(;y.length<5;)y.push(0);for(let[e,t]of[[-w,-C],[w,-C],[w,C],[-w,C]])o.push(...d.map((i,a)=>i+_[a]*e+v[a]*t+n.n[a]*r)),s.push(e/S,t/S),c.push(...y.slice(0,4)),l.push(m.length,+!!n.n[1],y[4]);u.push(g,g+1,g+2,g,g+2,g+3),n.n[1]&&h.push({zone:n.zone,x:t[0],z:t[2],name:`${n.zone} ${m}`});for(let t of e){let e=`${n.zone} ${m}`;t.t.cell?a.set(t.t.cell,e):n.n[1]&&a.set(Math.floor(t.c[0])+`,`+Math.floor(t.c[2]),e)}}for(let e of f)if(e.l[0].t.n[1]&&!m.includes(e))for(let t of e.l){let e=Math.floor(t.c[0])+`,`+Math.floor(t.c[2]),n=h.filter(e=>e.zone===t.t.zone).sort((e,n)=>Math.hypot(e.x-t.c[0],e.z-t.c[2])-Math.hypot(n.x-t.c[0],n.z-t.c[2]))[0];n&&!a.has(e)&&a.set(e,n.name)}let g=new Ar;g.setAttribute(`position`,new W(o,3)),g.setAttribute(`loc`,new W(s,2)),g.setAttribute(`code`,new W(c,4)),g.setAttribute(`num`,new W(l,3)),g.setIndex(u);let _={value:new Ot(1,0)},v=new oa({uniforms:{uGlyph:{value:Xg()},uTurn:_},transparent:!0,depthWrite:!1,vertexShader:`attribute vec2 loc; attribute vec3 num; attribute vec4 code; uniform vec2 uTurn; varying vec2 l; varying vec4 c; varying vec2 n; void main(){ l = num.y > 0.5 ? vec2(loc.x * uTurn.x - loc.y * uTurn.y, loc.x * uTurn.y + loc.y * uTurn.x) : loc; c = code; n = num.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform sampler2D uGlyph; varying vec2 l; varying vec4 c; varying vec2 n; void main(){ vec2 q = vec2(l.x / 0.62 + n.x * 0.5, l.y + 0.5); if (q.x < 0.0 || q.x >= n.x || q.y < 0.0 || q.y > 1.0) discard; float i = floor(q.x), k = i < 0.5 ? c.x : i < 1.5 ? c.y : i < 2.5 ? c.z : i < 3.5 ? c.w : n.y; float a = texture2D(uGlyph, vec2((floor(k + 0.5) + fract(q.x)) / 11.0, q.y)).a; if (a < 0.15) discard; gl_FragColor = vec4(vec3(0.72, 0.9, 1.0), a * 0.6); }`}),y=new G(g,v);return y.renderOrder=2,y.frustumCulled=!1,{mesh:y,find:e=>a.get(e)??``,where:(e,t)=>a.get(Math.floor(e)+`,`+Math.floor(t))??``,face(e,t=!1){let n=t?e:Math.round((e-Math.PI/4)/(Math.PI/2))*Math.PI/2;_.value.set(Math.cos(n),Math.sin(n))},dispose(){y.removeFromParent(),g.dispose(),v.dispose()}}}var $g={mx:0,my:0,ax:0,ay:0,lh:!1,rh:!1},e_=1,t_=1,n_=!1,r_=!0;try{e_=+(localStorage.getItem(`zoom`)||1)||1,t_=+(localStorage.getItem(`light`)||1)||1,n_=localStorage.getItem(`sensi`)===`1`,r_=localStorage.getItem(`scritte`)!==`0`}catch{}var i_={w:0,h:0,rot:!1},a_=e=>document.getElementById(e),o_=a_(`game`),s_=a_(`hud`),c_=s_.getContext(`2d`),l_=null,u_=null,d_=``,f_=0,p_=null,m_=e=>{d_=e,f_=1.8},h_=e=>i_.rot?[e.clientY,innerWidth-e.clientX]:[e.clientX,e.clientY],g_;function __(e){let t=()=>{i_.rot=innerHeight>innerWidth,i_.w=i_.rot?innerHeight:innerWidth,i_.h=i_.rot?innerWidth:innerHeight,Object.assign(o_.style,{width:i_.w+`px`,height:i_.h+`px`,transform:i_.rot?`translateX(${innerWidth}px) rotate(90deg)`:`none`});let t=Math.min(2,devicePixelRatio||1);s_.width=i_.w*t,s_.height=i_.h*t,c_.setTransform(t,0,0,t,0,0),l_=u_=null,e.resize()};addEventListener(`resize`,t),t();let n=t=>{S_[t]=performance.now(),e.action(t)};s_.addEventListener(`pointerdown`,t=>{t.preventDefault(),s_.setPointerCapture?.(t.pointerId);let[r,a]=h_(t);if(p_?.over)return e.restart();let o={id:t.pointerId,x:r,y:a,dx:0,dy:0,fx:0,fy:0,t:performance.now(),far:!1};if(r<i_.w/2)l_??=o;else if(p_?.liquid)u_??=o,clearTimeout(i);else{let e=P_().find(e=>Math.hypot(r-e.x,a-e.y)<e.r*1.15);e&&n(e.id)}}),s_.addEventListener(`pointermove`,e=>{let[t,n]=h_(e);for(let r of[l_,u_]){if(!r||r.id!==e.pointerId)continue;let i=45*D_(),a=t-r.x,o=n-r.y,s=Math.hypot(a,o),c=s>i?i/s:1;r.dx=a*c/i,r.dy=o*c/i;let l=s>i*1.7?1.7/s:1/i;r.fx=a*l,r.fy=o*l,s>i*y_&&(r.far=!0)}});let r=0,i=0,a=0,o=t=>{if(l_?.id===t.pointerId){let t=performance.now(),n=!l_.far&&t-l_.t<220;l_=null,n&&a&&t-a<450?(a=0,e.action(`floor`)):a=n?t:0}if(u_?.id===t.pointerId){let t=performance.now(),n=!u_.far&&t-u_.t<220;u_=null,n&&r&&t-r<450?(r=0,e.action(`pin`)):n?(r=t,i=window.setTimeout(()=>{r=0,e.action(`human`)},280)):r=0}};s_.addEventListener(`pointerup`,o),s_.addEventListener(`pointercancel`,o);let s=()=>{l_=u_=null};for(let e of[`touchend`,`touchcancel`])addEventListener(e,e=>{e.touches.length||s()});addEventListener(`blur`,()=>{s(),v_.clear()});let c={j:`decoy`,k:`jump`,l:`shadow`,i:`melee`,o:`pin`,u:`floor`};addEventListener(`keydown`,e=>{let t=e.key.toLowerCase();v_.add(t),!e.repeat&&c[t]&&n(t===`l`&&p_?.liquid?`human`:c[t])}),addEventListener(`keyup`,e=>v_.delete(e.key.toLowerCase()));let l=(e,t)=>{try{localStorage.setItem(e,t)}catch{}},u=(e,t,n)=>Math.round(Math.min(n,Math.max(t,e))*10)/10,d=()=>{a_(`gl`).style.filter=t_===1?``:`brightness(${t_})`};g_={zoom:t=>{e_=u(e_+t,.5,2),l(`zoom`,String(e_)),e.resize()},light:e=>{t_=u(t_+e,.5,2.5),l(`light`,String(t_)),d()},senses:()=>{n_=!n_,l(`sensi`,n_?`1`:`0`)},notes:()=>{r_=!r_,l(`scritte`,r_?`1`:`0`)},release:()=>{s(),v_.clear()}},a_(`gear`).onclick=e.menu,d()}var v_=new Set,y_=.35,b_=e=>{let t=e?Math.hypot(e.dx,e.dy):0;if(!e||t<y_)return[0,0];let n=(.16+.84*(t-y_)/.65)/t;return[e.dx*n,e.dy*n]};function x_(){let e=e=>+!!v_.has(e),t=b_(l_),n=b_(u_);return $g.mx=t[0]+e(`d`)-e(`a`),$g.my=t[1]+e(`s`)-e(`w`),$g.ax=n[0]+e(`arrowright`)-e(`arrowleft`),$g.ay=n[1]+e(`arrowdown`)-e(`arrowup`),$g.lh=!!l_||!!(e(`w`)||e(`a`)||e(`s`)||e(`d`)),$g.rh=!!(u_&&(u_.far||performance.now()-u_.t>220))||!!(e(`arrowup`)||e(`arrowdown`)||e(`arrowleft`)||e(`arrowright`)),$g}var S_={},C_=e=>(performance.now()-(S_[e]??-1e9))/1e3,w_=[null,null],T_=()=>[l_,u_].map((e,t)=>{let n=D_(),r=!!e&&e!==w_[t],i=e?.x??E_[t]?.x,a=e?.y??E_[t]?.y;return w_[t]=e,e?E_[t]={x:e.x,y:e.y,t:performance.now()}:E_[t]&&performance.now()-E_[t].t>260&&(E_[t]=null),{x:i??(t?i_.w-100*n:90*n),y:a??i_.h-(t?100:90)*n,fx:(e?.fx??0)*45,fy:(e?.fy??0)*45,held:!!e,fresh:r,push:!!e&&Math.hypot(e.dx,e.dy)>y_}}),E_=[null,null],D_=()=>Math.min(1.6,Math.max(.8,Math.min(i_.w,i_.h)/390)),O_={melee:`COLPO`,shadow:`OMBRA`,decoy:`ESCA`,jump:`SALTO`},k_=[`melee`,`shadow`,`decoy`,`jump`],A_=[...k_];try{let e=(localStorage.getItem(`tasti`)??``).split(`,`);k_.every(t=>e.includes(t))&&e.length===4&&(A_=e)}catch{}var j_=()=>{try{localStorage.setItem(`tasti`,A_.join())}catch{}};function M_(e){let t=k_[(k_.indexOf(A_[e])+1)%4],n=A_.indexOf(t);A_[n]=A_[e],A_[e]=t,j_()}function N_(){A_=[...k_],j_()}function P_(){let e=D_(),t=i_.w-100*e,n=i_.h-100*e,r=58*e,i=30*e;return[{id:A_[1],dots:2,x:t,y:n-r,r:i},{id:A_[3],dots:4,x:t,y:n+r,r:i},{id:A_[0],dots:1,x:t-r,y:n,r:i},{id:A_[2],dots:3,x:t+r,y:n,r:i}]}var F_=``,I_={n:0,sum:0,worst:0,work:0};function L_(e,t,n){if(!(e<=0)){if(e>1e3)return void Object.assign(I_,{n:0,sum:0,worst:0,work:0});I_.n++,I_.sum+=e,I_.work+=t,I_.worst=Math.max(I_.worst,e),I_.sum<500||(F_=`${Math.round(1e3*I_.n/I_.sum)} fps · peggiore ${Math.round(I_.worst)} ms · calcolo ${(I_.work/I_.n).toFixed(1)} ms · ${n.width}x${n.height}`,Object.assign(I_,{n:0,sum:0,worst:0,work:0}))}}function R_(e,t,n=!1){p_=e;let r=D_(),i=i_.w,a=i_.h;if(c_.clearRect(0,0,i,a),n)return;let o=(e,t,n,r,i)=>{c_.beginPath(),c_.arc(e,t,n,0,7),c_.fillStyle=r,c_.fill(),i&&(c_.strokeStyle=i,c_.lineWidth=2,c_.stroke())};for(let t of e.bars){let e=Math.round(t.x*i-17),n=Math.round(t.y*a);c_.fillStyle=`rgba(10,6,8,.8)`,c_.fillRect(e,n,34,5),c_.fillStyle=`#d63a3a`,c_.fillRect(e+1,n+1,32*Math.max(0,t.k),3)}if(c_.textAlign=`center`,c_.textBaseline=`middle`,c_.font=`bold ${12*r}px monospace`,c_.fillStyle=`#e8dfd0`,c_.textAlign=`left`,c_.font=`bold 13px monospace`,r_&&c_.fillText(`${e.liquid?`OMBRA`:`UMANO`} ${Math.ceil(e.res)}/${e.resMax}${e.lit&&e.liquid?`  in luce`:``}`,12,46),r_&&e.liquid&&c_.fillText(e.prey?`doppio tocco a sinistra: mangia`:e.pinned||`tocco a destra: umano · doppio tocco a destra: blocca il punto`,12,64),c_.textAlign=`center`,e.boss){let t=Math.min(260,i-460),n=i/2-t/2;c_.fillStyle=`rgba(10,6,8,.8)`,c_.fillRect(n-2,14,t+4,14),c_.fillStyle=`#b8283a`,c_.fillRect(n,16,t*e.boss.k,10),c_.fillStyle=`#e8dfd0`,c_.fillRect(n+t/2-1,14,2,14);for(let t=0;t<3;t++)o(i/2+(t-1)*18,40,5,t<e.boss.legs?`#e0503c`:`rgba(232,223,208,.15)`,`rgba(232,223,208,.6)`);c_.fillStyle=`#e8dfd0`,r_&&e.boss.stun>0&&c_.fillText(`stordito ${Math.ceil(e.boss.stun)}`,i/2,58),r_&&e.boss.down>0&&c_.fillText(`a terra ${Math.ceil(e.boss.down)}`,i/2,58)}f_>0&&(f_-=t,r_&&c_.fillText(d_,i/2,80)),r_&&(c_.fillText(F_,i/2,a-12),c_.fillText(e.where,i/2,a-28)),c_.textAlign=`right`,c_.font=`bold 15px monospace`,c_.fillStyle=e.grow&&performance.now()%700<350?`#fff`:`#ff4a3c`,c_.shadowColor=`#ff2a1c`,c_.shadowBlur=8,c_.fillText(`X ${e.x}${e.grow?` +`:``}`,i-76,34),c_.shadowBlur=0,c_.textAlign=`center`,e.over&&(c_.fillStyle=`rgba(0,0,0,.75)`,c_.fillRect(0,a/2-50,i,100),c_.fillStyle=`#e8dfd0`,c_.font=`bold 20px monospace`,c_.fillText(e.over,i/2,a/2-12),c_.fillText(`tocca per ricominciare`,i/2,a/2+18))}var z_=96/(2*Math.PI),B_=3.6*Ed,V_=1.7*Ed,H_=[{x0:0,len:96,y:0},...Array.from({length:32},(e,t)=>({x0:(t%16*8+(t>15?48:0))%96,len:7,y:t%16+1}))],U_=e=>(e%96+96)%96,W_=(e,t)=>U_(e-t+48)-48,G_=(e,t,n=0)=>e.len===96||U_(t-e.x0+n)<e.len+2*n,K_=(e,t,n,r=new U)=>{let i=-e/z_,a=z_-n;return r.set(a*Math.sin(i),t,a*Math.cos(i))},q_=(e,t)=>({x:U_(-Math.atan2(e,t)*z_),z:z_-Math.hypot(e,t)}),J_=(e,t,n,r)=>{let i=z_-t,a=z_-r;return Math.sqrt(Math.max(0,i*i+a*a-2*i*a*Math.cos(W_(e,n)/z_)))},Y_=e=>{let t=-e/z_,n=Math.sin(t),r=Math.cos(t);return{dx:n,dz:r,tx:-r,tz:n}},X_=5,Z_=e=>Math.max(1e-4,Math.min(1,Math.max(0,1-e/X_))/z_);function Q_(e,t,n){let r=Z_(n),i=t-e,a=Math.sin(r*i)/r,o=z_-n-(1-Math.cos(r*i))/r,s=Y_(e);return[o*s.dx+a*s.tx,o*s.dz+a*s.tz]}function $_(e,t,n){let r=Y_(e),i=t*r.tx+n*r.tz,a=z_-t*r.dx-n*r.dz,o=a,s=i;for(let e=0;e<8;e++){let e=Z_(o);s=Math.asin(Math.max(-1,Math.min(1,i*e)))/e,o=a-(1-Math.cos(e*s))/e}return{x:e+s,z:o}}var e1=(e,t)=>{if(t.y>=0)return{x:e+W_(t.x,e),y:t.y};let n=K_(t.x,0,-t.y),r=$_(e,n.x,n.z);return{x:r.x,y:Math.min(-.001,-r.z)}},t1=(e,t)=>{if(t.y>=0)return{x:U_(t.x),y:t.y};let[n,r]=Q_(e,e+W_(t.x,e),-t.y),i=q_(n,r);return{x:i.x,y:Math.min(-.001,-i.z)}},n1=e=>-e/z_+Math.PI,r1=Array.from({length:12},(e,t)=>{let n=t%6*3;return{x:U_(8*n+3.5+(t>5?48:0)),y:n+2.9,off:!1}}),i1=[],a1=(e,t,n)=>r1.some(r=>!r.off&&Math.hypot(J_(e,n,r.x,0),t-r.y)<B_)||i1.some(r=>Math.hypot(J_(e,n,r.x,r.z),t-r.y)<V_),o1=(e,t,n=.1)=>{i1.push({x:e,y:t,z:n,t:0}),i1.length>24&&i1.shift()},s1=.012,c1=20.4,l1=(e,t)=>Object.assign(e,{y:t,z:0,nx:0,ny:0,nz:1});function u1(e,t,n){e.x+=t,e.y=Math.min(c1,e.y+n),n<0&&e.y<s1&&Object.assign(e,{y:0,z:s1,nx:0,ny:1,nz:0})}function d1(e,t,n){e.x+=t,e.z+n<=0?l1(e,Math.max(s1*2,-n)):e.z+=n}function f1(e,t,n,r,i){if(!e.ny)return u1(e,t,n-r);d1(e,t,r),e.ny&&i>.03&&e.z<.08&&l1(e,.05)}var p1=e=>e.ny?e.z>=0:e.y>=0&&e.y<=c1;function m1(){let e=[],t=[],n=[],r=(r,i)=>{for(let n of r)e.push(...n),t.push(...i);n.push(...[0,1,2].map(e=>(r[0][e]+r[2][e])/2))};for(let e=-10;e<106;e++){for(let t=0;t<21;t++)r([[e,t,s1],[e+1,t,s1],[e+1,t+1,s1],[e,t+1,s1]],[0,0,1]);for(let t=0;t<2*z_;t++)r([[e,s1,t],[e+1,s1,t],[e+1,s1,t+1],[e,s1,t+1]],[0,1,0])}let i=new Ar;i.setAttribute(`position`,new W(e,3)),i.setAttribute(`normal`,new W(t,3));let a=new gr(new Uint16Array(n.length*2),1);return a.setUsage(ze),i.setIndex(a),{g:i,mid:n,index:a}}var h1=.3;function g1(){let e=new On,t=(e,t)=>{let n=new Ar;return n.setAttribute(`position`,new W(e,3)),n.setAttribute(`uv`,new W(t,2)),n.computeVertexNormals(),n},n=(e,n,r,i)=>{let a=[],o=[];for(let t=0;t<n;t++){let[n,s]=r(e+t),[c,l]=r(e+t+1),u=i(t);for(let[e,t]of[[n,0],[c,1],[l,2],[n,0],[l,2],[s,3]])a.push(...K_(e[0],e[1],e[2]).toArray()),o.push(...u[t])}return t(a,o)},r=new ca({map:vu(q.walls,!0),color:0xc8c0b8,roughness:1,metalness:0,side:2}),i=14/96;for(let t=0;t*3<21;t++)e.add(new G(n(0,96,e=>[[e,t*3,0],[e,t*3+3,0]],e=>[[e*i,t],[(e+1)*i,t],[(e+1)*i,t+1],[e*i,t+1]].map(([e,n])=>[e+t%3/3,n])),r));let{iron:a,rim:o,rod:s,collar:c}=Ap(3),l=[];for(let t of H_)if(t.y){let n=a.clone(),r=o.clone();l.push({p:t,mats:[n,r],o:1});let i=Math.round(t.len/.7),u=new di(s,n,i),d=new di(c,r,i),f=new Dn;for(let e=0;e<i;e++){let n=t.x0+(e+.5)*t.len/i;f.rotation.set(0,n1(n),0),K_(n,t.y-kp,1.4,f.position),f.updateMatrix(),u.setMatrixAt(e,f.matrix),K_(n,t.y-kp,.06,f.position),f.updateMatrix(),d.setMatrixAt(e,f.matrix)}e.add(u,d)}let u=2*z_/32,d=new Wi(z_,96).rotateX(-Math.PI/2),f=d.getAttribute(`uv`);for(let e=0;e<f.count;e++)f.setXY(e,f.getX(e)*u,f.getY(e)*u);let p=new G(d,new ca({map:vu(sm(32),!0),color:9736847,roughness:1,metalness:0}));p.userData.floor=!0,e.add(p);let m=new G(new Yi(1.4,2.1),new ca({map:vu(q.door),color:0xd0c0b0,roughness:1,metalness:0,transparent:!0,alphaTest:.1}));K_(_1,1.05,.05,m.position),m.rotation.y=n1(_1),e.add(m);let h=m.clone();K_(y1,v1.y+1.05,.05,h.position),h.rotation.y=n1(y1),e.add(h);let g=r1.map((t,n)=>{let r=vu(q.torce);r.repeat.set(1/11,1);let i=new G(new Yi(.75,1.125),new Hr({map:r,transparent:!0,alphaTest:.1}));return K_(t.x,t.y,.1,i.position),i.rotation.y=n1(t.x),e.add(i),{tex:r,ph:n*1.7}}),_=Array.from({length:8},()=>{let t=new qa(0xff9c58,14,7.5*Ed,1.3);return e.add(t),t}),v=new gr(new Float32Array(864),3),y=new Ar().setAttribute(`position`,v),b=new Ii(y,new ji({color:0xffc860,size:4,sizeAttenuation:!1,transparent:!0,blending:2,depthWrite:!1}));b.frustumCulled=!1,b.userData.free=!0,e.add(b);let x=new gr(new Float32Array(432),3),S=new gr(new Float32Array(288),2),C=new gr(new Float32Array(576),4),w=new Ar().setAttribute(`position`,x).setAttribute(`uv`,S).setAttribute(`color`,C),T=new G(w,new Hr({map:vu(q.scintille),vertexColors:!0,transparent:!0,depthWrite:!1,side:2}));return T.frustumCulled=!1,T.userData.free=!0,T.renderOrder=7,e.add(T),{G:e,draw(e,t,n,r,i,a){for(let e of l){let r=e.p.y-t.y,i=r>.5&&t.z+1.41*(r-1.8)<3&&G_(e.p,t.x,1.2)?.16:1;e.o+=(i-e.o)*Math.min(1,n*8),e.o>.98&&(e.o=1);for(let t of e.mats)t.opacity=e.o,t.transparent=e.o<1,t.depthWrite=e.o===1}r1.forEach((t,n)=>{g[n].tex.offset.x=(t.off?9:1+Math.floor(e*11+g[n].ph*3)%8)/11});let o=[...r1.filter(e=>!e.off).map((e,t)=>({x:e.x,y:e.y+.1,z:.5,k:14,ph:t})),...i1.map(e=>({x:e.x,y:e.y,z:e.z+.4,k:12*(1-e.t),ph:e.x}))].map(e=>({...e,d:Math.hypot(J_(e.x,e.z,t.x,t.z),e.y-t.y)})).sort((e,t)=>e.d-t.d);_.forEach((t,n)=>{let r=o[n];r?(K_(r.x,r.y,r.z,t.position),t.intensity=r.k*Ed**1.3*(1+.06*Math.sin(e*13+r.ph*1.7)+.04*Math.sin(e*7.7+r.ph*3.4))):t.intensity=0});let s=0,c=new U;for(let e of i1)for(let t=0;t<12;t++){let n=t*2.4+e.x*7,r=1.6*e.t*(.5+t%5/5);e.t>.55+t%4*.15||(K_(e.x+Math.cos(n)*r,e.y+Math.sin(n)*r+.6*e.t-2.4*e.t*e.t,e.z+.05+r*.6,c),e.y>.6&&a.distanceToPoint(c)<0||(c.y=Math.max(.03,c.y),v.setXYZ(s++,c.x,c.y,c.z)))}y.setDrawRange(0,s),v.needsUpdate=!0,s=0;for(let e of i1){let t=Math.min(6,Math.floor(e.t*9)),n=e.x*5+e.y*3,o=.8,l=Math.cos(n)*o,u=Math.sin(n)*o,d=1-Math.max(0,e.t-.7)/.3;if(K_(e.x,e.y,e.z+.22,c),!(e.y>.6&&a.distanceToPoint(c)<0))for(let[e,n]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let a=e*l-n*u,o=e*u+n*l;x.setXYZ(s,c.x+r.x*a+i.x*o,c.y+r.y*a+i.y*o,c.z+r.z*a+i.z*o),S.setXY(s,(t+(e+1)/2)/7,(n+1)/2),C.setXYZW(s++,1,1,1,d)}}w.setDrawRange(0,s),x.needsUpdate=S.needsUpdate=C.needsUpdate=!0}}}var _1=43.5,v1=H_[16],y1=v1.x0+5.6,b1=`ospedale-fogne`;function x1({scene:e,camera:t,renderer:n,CFG:r,hero:i,body:a,lure:o,maw:s,pools:c,say:l,senses:u}){let d=()=>[...r1.filter(e=>!e.off).map(e=>({...e,z:0,r:B_})),...i1.map(e=>({...e,r:V_}))].map(e=>{let t=K_(e.x,e.y,e.z);return{x:t.x,y:t.y,z:t.z,r:e.r,sees:()=>!0,depth:t=>{let n=Te(t);return e.r-Math.hypot(J_(n.x,n.z,e.x,e.z),n.y-e.y)}}}),f=g1(),p=ah(e,d,{skin:m1(),drift:f1,radius:z_,flat:X_}),m=Vg(f.G,l);f.G.visible=!1,e.add(f.G);let h=fg(e,e,l);h.show(!1);let g=new Pr,_=new Pr;f.G.traverse(e=>{let t=e.material;t&&!e.userData.floor&&!e.userData.free&&(t.clippingPlanes=[e.userData.boss?_:g])});let v,y=null,b=null,x=null,S=[!1,!1],C=null,w=[],T=(e,t)=>K_(e,t,.01).toArray();for(let e=0;e<96;e++)for(let t=0;t<21;t++){let n=Y_(e+.5);w.push({v:[T(e,t),T(e+1,t),T(e+1,t+1),T(e,t+1)],n:[-n.dx,0,-n.dz],zone:`silo`,sort:[Math.floor(t/10.5),U_(e-_1+6)],part:`m${Math.floor(t/10.5)}|${Math.floor(U_(e-_1+6)/12)}`,cell:`w${e},${t}`})}for(let e=-16;e<16;e++)for(let t=-16;t<16;t++)Math.hypot(t+.5,e+.5)<z_&&w.push({v:[[t,0,e],[t+1,0,e],[t+1,0,e+1],[t,0,e+1]],n:[0,1,0],zone:`silo`,sort:[e,t]});let E=Qg(w,e=>Math.floor((e+5)/10),7,.25);E.mesh.visible=!1,f.G.add(E.mesh);let D=Jg();D.mesh.visible=!1,e.add(D.mesh);let O=[[_1,0,`torre`],[y1,v1.y,`citta`]].map(([t,n,r])=>{let i=qg(1.5,2.1);return K_(t,n+1.05,.09,i.mesh.position),i.mesh.rotation.y=n1(t),i.mesh.visible=!1,e.add(i.mesh),{x:t,y:n,to:r,s:i}}),k=null,A=null,j=!1,M=null,N=!1,P=null,F=null,I=!1,L=0,ee=[`fermo`,0],te=0,ne=``,R=0,re=0,z={a:0,x:0,y:0,z:0},B=0,ie=0,ae=0,oe=null,se={x:0,y:0,z:0};function ce(e,t=null){A=null;for(let e of O)e.s.tick(!t,0,9);t?m.hp>0&&(j=!0,m.reset(36,8),Object.assign(m,{hp:0,mode:`dead`,x:0,y:0,z:9,floor:0})):(k=null,j=!1);let n=t===`citta`?y1:_1;if(M=t,ue=null,le.clear(),c.clear(),v=e,Object.assign(v,{x:U_(n),y:t===`citta`?v1.y:0,z:t?1.4:2.5,fx:t?-Y_(n).dx:Y_(n).tx,fz:t?-Y_(n).dz:Y_(n).tz,vx:0,vy:0,vz:0,liquid:!1,act:null}),y=b=x=C=F=P=null,S=[!1,!1],ne=``,R=0,i1.length=0,t)N||h.reset();else{for(let e of r1)e.off=!1;m.reset(36,8),h.reset()}N=!0,h.show(!0),ie=ae=B=z.a=v.x,oe=null;let r=K_(v.x,0,v.z);Object.assign(z,{x:r.x,y:v.y,z:r.z}),f.G.visible=!0,p.move(),l(t?M===`citta`?`Il silo, in cima`:`Il silo`:`Il silo del ragno: tre zampe e cade`)}let le=fh(),ue=null,de=()=>{let e=m.centre(),t=K_(e.x,0,m.mode===`down`?m.z:-e.y);return{x:t.x,z:t.z}},fe=()=>m.mode===`down`?m.floor<.1:m.mode!==`dead`&&m.mode!==`fall`&&m.y<0,pe=(e,t)=>{let n=K_(e,0,t),r=de();return{dx:r.x-n.x,dz:r.z-n.z,d:Math.hypot(r.x-n.x,r.z-n.z)}},me=1.1,he=()=>{if(!fe()||Math.abs(v.y)>.05||v.vy)return!1;let e=pe(v.x,v.z);return e.d<=oh.dive+me&&(e.d<.9||(e.dx*v.fx+e.dz*v.fz)/e.d>.3)},ge=e=>fe()&&e.y<.5&&pe(e.x,e.z).d<=oh.seek+me;function _e(){let e=de(),t=K_(v.x,0,v.z),n={x:t.x,z:t.z},r=(e,t)=>{let n=q_(e,t);return n.z>.45&&!Oe(n.x,0,n.z)},i=n.x-e.x,a=n.z-e.z;m.mode!==`down`&&([i,a]=m.front());let o=m.mire(oh.boss+.3);ue={t:0,from:n,at:e,out:gh(e,i,a,1.9,r)??n,r:o?1.5:.62,done:!o},v.act=null,v.vx=v.vz=v.vy=0,v.moving=!1}function ve(e){let t=ue;t.t+=e;let n=ph(t);if(Object.assign(v,q_(n.x,n.z)),v.y=n.y,v.z<7&&(ie=v.x),mh(t)&&(t.done=!0),t.t<.94)return;v.y=0,v.inv=Math.max(v.inv,.3);let r=t.at.x-t.out.x,i=t.at.z-t.out.z,a=Math.hypot(r,i)||1;v.fx=r/a,v.fz=i/a,v.right=gt(v)[0]>0,ue=null}function ye(e,t){let n=e.fight,i=ge(e),a=m.mode===`down`?1.2:1.7;n.limit-=t,n.cd-=t;let o=!1;if(i){let i=pe(e.x,e.z);if(e.fx=i.dx/(i.d||1),e.fz=i.dz/(i.d||1),i.d>a+.05){let r=Math.min(i.d-a,oh.speed*t),s=K_(e.x,0,e.z),c=q_(s.x+e.fx*r,s.z+e.fz*r);Oe(c.x,e.y,c.z)||(e.x=c.x,e.z=Math.max(.32,c.z)),n.walk+=t*18,o=!0}else n.cd<=0&&(n.cd=r.meleeCd,n.walk=Math.floor(n.walk)+1,m.hit(r.melee))}o||(n.left-=t),e.shot=hu(n.cd,r.meleeCd,o,n.walk),(n.left<=0||n.limit<=0)&&(e.gone=.001)}function be(){P=ue=null,h.show(!1),c.clear(),s.draw(null,ut,0,0,1,lt),f.G.visible=D.mesh.visible=!1;for(let e of O)e.s.mesh.visible=!1;p.update(!1,[],0,1,re,0,0,null)}function xe(e,t){v.z<7&&(ie=v.x);let n=Math.hypot(e,t)>.15,r=Math.atan2(t,e);Math.abs(W_(ie,ae))<.5*z_||!n||oe!==null&&Math.cos(r-oe)<.75?(ae=ie,oe=null):oe??=r}let Se=e=>{let t=Y_(ae);return[t.tx*e.x-t.dx*e.z,t.tz*e.x-t.dz*e.z]},Ce=(e,t,n,r)=>{let i=Y_(e),a=Y_(t),o=i.tx*n-i.dx*r,s=i.tz*n-i.dz*r;return[o*a.tx+s*a.tz,-o*a.dx-s*a.dz]},we=(e,t,n,r)=>{let i=Y_(e),a=Y_(t),o=i.tx*n+i.tz*r,s=i.dx*n+i.dz*r;return[o*a.tx+s*a.dx,o*a.tz+s*a.dz]},Te=e=>{if(!e.ny)return{...e,x:U_(e.x)};let[t,n]=Q_(B,e.x,e.z);return{...e,...q_(t,n)}};function Ee(e){let t=B;B=U_(e);let n=e=>{if(e.ny??(e.y<s1&&e.z>s1/2)){let[n,r]=Q_(t,e.x,e.z);Object.assign(e,$_(B,n,r))}else e.x=B+W_(e.x,B)};for(let e of new Set([...v.chain,...F?.c??[],...y?[y.e]:[]]))n(e);x&&v.chain[v.chain.length-1].ny&&([x.t[0],x.t[2]]=Ce(t,B,x.t[0],x.t[2]));for(let e of[v.va,v.vb])[e[0],e[1]]=Ce(t,B,e[0],e[1]);p.turn(B,n,e=>{[e.vx,e.vz]=Ce(t,B,e.vx,e.vz)})}let De=(e,t,n)=>H_.reduce((r,i)=>i.y<=t+.25&&i.y>r&&n<3.1&&G_(i,e,.12)?i.y:r,h.top(e,t,n)),Oe=(e,t,n)=>n<3.2&&H_.some(n=>n.y>t+.25&&n.y<t+1.5&&G_(n,e,.25));function V(e,t){Cg(v,r.resRecharge,t);let n=De(v.x,v.y,v.z),i=v.y>n+.01||v.vy>0,o=1-Math.exp(-(i?r.airCtl:e.mag>.15?r.accel:r.brake)*t),s=e.mag>.15?r.speed:0,c=Se(e);v.vx+=(c[0]*s-v.vx)*o,v.vz+=(c[1]*s-v.vz)*o;let u=K_(v.x,0,v.z),d=q_(u.x+v.vx*t,u.z+v.vz*t),f=Oe(v.x,v.y,v.z),p=h.bump(v.x,v.y,v.z,.22),m=d.z<.3199;d.z=Math.max(.32,d.z);let g=[d,{x:d.x,z:v.z},{x:v.x,z:d.z}].find(e=>(f||!Oe(e.x,v.y,e.z))&&(p||!h.bump(e.x,v.y,e.z,.22)));g&&(oe===null&&v.z<7&&([v.vx,v.vz]=we(v.x,g.x,v.vx,v.vz)),v.x=g.x,v.z=g.z);let _=t>0?u.distanceTo(K_(v.x,0,v.z))/t:0;v.moving=_>.35,v.walk+=t*11*_/r.speed;let y=De(v.x,v.y,v.z),b=v.y;v.vy-=r.gravity*a.weigh(v)*t,v.y+=v.vy*t,v.vy<=0&&v.y<=y&&(v.y=y,v.vy=0);let x=a.fall(b-v.y,v.vy===0);if(a.want){if(v.vy===0&&(a.want=!1,ot(`shadow`),v.liquid))return;if(m&&v.z<.33)return at(v.y+.7,!0)}x&&(v.hp=Math.max(0,v.hp-x),v.inv=1.2,l(`Caduta: -${x}`)),v.lit=a1(v.x,v.y+.8,v.z)}function ke(){if(!v.liquid)return;if(P){v.res=Math.max(1,v.res);return}let e=Te(v.chain[v.anchor?v.chain.length-1:0]);y=b=x=F=null,Object.assign(v,{liquid:!1,x:e.x,y:e.y,z:Math.max(.35,e.z),vx:0,vy:0,vz:0,act:{k:`out`,t:0,d:r.transDur}})}let Ae=()=>[...m.feet().map((e,t)=>({i:t,r:h1,...e1(B,e),ok:m.planted(t)})).filter(e=>e.ok),...h.holds().map(e=>({...e,...e1(B,e),ok:!0}))],je=e=>e.ny?-e.z:e.y,H=(e,t,n)=>{e.x=t,e.ny?e.z=-n:e.y=n},Me=(e,t)=>Math.hypot(e.x-t.x,je(e)-t.y),Ne=(e,t)=>t>=0?{x:e,y:Math.max(.02,t),z:0,nx:0,ny:0,nz:1}:{x:e,y:0,z:Math.max(.02,-t),nx:0,ny:1,nz:0},Pe=(e,t)=>{for(let n of t){if(!!e.ny!=n.y<0)continue;let t=e.x-n.x,r=je(e)-n.y,i=Math.hypot(t,r),a=n.r,o=n.y+r/i*a;i<a&&i>1e-4&&(e.ny?o<-.02:o>.02)&&H(e,n.x+t/i*a,o)}};function Fe(e,t,n){if(!Fd(e,t))return;let r=e.x-t.x,i=je(e)-je(t),a=Math.hypot(r,i);if(Pe(e,n),a<1e-4||(e.x-t.x)*r+(je(e)-je(t))*i>a*a*.5)return;let o=n.find(t=>Math.abs(Me(e,t)-t.r)<.05);if(!o)return;let s=-(je(e)-o.y)/o.r,c=(e.x-o.x)/o.r,l=r*s+i*c>=0?1:-1,u=je(e)+c*l*a*.8;(e.ny?u<-.01:u>.01)&&H(e,e.x+s*l*a*.8,u),Pe(e,n)}function Ie(e,t){let n=0,r=e=>Me(e,t)<t.r+.21;for(let i=1;i<e.length;i++)if(r(e[i-1])&&r(e[i])){let r=Math.atan2(je(e[i])-t.y,e[i].x-t.x)-Math.atan2(je(e[i-1])-t.y,e[i-1].x-t.x);n+=Math.atan2(Math.sin(r),Math.cos(r))}return n}function Le(e,t){let n=0,r=0,i=0,a=0,o=0,s=0,c=0,l=0;for(let u=1;u<e.length;u++){let d=e[u-1].x-t.x,f=je(e[u-1])-t.y,p=e[u].x-t.x,m=je(e[u])-t.y;n+=Math.atan2(d*m-f*p,d*p+f*m),n<r&&(r=n,a=u),n>i&&(i=n,o=u),n-r>Math.abs(s)&&(s=n-r,c=a,l=u),i-n>Math.abs(s)&&(s=n-i,c=o,l=u)}return{turn:s,from:c,to:l}}function Re(e,t){let n=t.filter(t=>Math.abs(Le(e,t).turn)>Math.PI*1.05);return n.length?{legs:n,...Le(e,{x:n.reduce((e,t)=>e+t.x,0)/n.length,y:n.reduce((e,t)=>e+t.y,0)/n.length})}:null}function ze(e,t){for(let n=e.length-1;n>0;n--){let r=e[n-1],i=e[n];if(!Fd(r,i)||Nd(r,i)<.3)continue;let a={...Md(r),x:(r.x+i.x)/2,y:(r.y+i.y)/2,z:(r.z+i.z)/2};t.some(e=>Me(a,e)<e.r+1)&&e.splice(n,0,a)}}function Be(e,t,n,r){t.end===0&&(e.reverse(),r=e.length-1-r);let i=e.findIndex(e=>Me(e,n)<n.r+.3);(i<0||i>r)&&(i=r),e.length=Math.max(1,i);{let t=e[e.length-1],r=je(t),i=Me(t,n),a=Math.floor((i-n.r)/.3);for(let o=1;o<=a;o++){let a=o*.3/i;e.push(Ne(t.x+(n.x-t.x)*a,r+(n.y-r)*a))}}let a=e[e.length-1],o=Math.atan2(je(a)-n.y,a.x-n.x);for(let r=0;r<=9;r++){let i=o+t.spin*r*.52;e.push(Ne(n.x+Math.cos(i)*n.r,n.y+Math.sin(i)*n.r))}t.end===0&&e.reverse()}let Ve=!1;function He(e,t,n,r,i,a){let o=Ae().find(t=>t.i===e.leg);if(!o||e.free>.25){b=null,Ge=.6;return}let s=e.end?[...t].reverse():t,c=s.find(e=>Me(e,o)>o.r+.4)??s[s.length-1],l=c.x-o.x,u=je(c)-o.y,d=Math.hypot(l,u)||1,f=e=>e.mag>.5?(e.x*l-e.z*u)/d/e.mag:0,p=Math.max(f(r),-f(i));Ve=p>(e.tight?.35:.5)&&af(t)>n-(e.tight?.4:.15),We=Ve?Math.max(.5,p):Math.max(0,p)*.5,e.tight=Ve?Math.min(1,(e.tight??0)+a*3):0,e.leg>=200&&(h.pipe.squeeze=Ve,h.pipe.tight=e.tight)}let Ue=1,We=0,Ge=0;function Ke(){let e=v.chain,t=[null,null,null];if(!v.liquid||P)return t;let n=(n,r)=>{let i=n?e:[...e].reverse();r>.01&&i.length>1&&(t[n]={e:i[i.length-1],d:nf(i),k:r})};if(x){let n=Math.max(.35,x.power)*(x.load?1:Math.min(1,.3+1.4*x.left/x.all));return t[1]={e:e[e.length-1],d:x.t,k:n},t}if(e.length<2)return t;let r=af(e),i=Um(r,Ue);if(b)return n(+!b.end,i*We),t;if(!S[0]||!S[1]||r<.7)return t;let a=t=>r>=1&&m.touched(Te(e[t?e.length-1:0]));return a(1)?n(1,i):a(0)?n(0,i):y||n(1,i),t}function qe(e,t){b=null,m.hurtLeg(e,t)}function Je(e){for(let t of r1)!t.off&&Math.hypot(W_(e.x,t.x),(e.y-t.y)*.8,e.z)<.7&&(t.off=!0,l(`Torcia spenta`))}function Ye(){if(!v.liquid||y||b)return;let e=v.chain,t=e[e.length-1];if(F&&re-F.t<1.1){let n=0;F.c.forEach((e,r)=>{Nd(e,t)<Nd(F.c[n],t)&&(n=r)}),Nd(F.c[n],t)<.5&&e.push(...F.c.slice(n+1).map(Md))}let n=Md(e[e.length-1]);v.lit&&l(`In luce: il punto si blocca, ma niente buco`),y={e:n,open:!v.lit},F=x=null,v.anchor=1}function Xe(e,t,n,i){Ve=h.pipe.squeeze=!1,y&&e.rh&&n.mag>.15&&(y=null),e.rh&&n.mag>.15&&(I=!0),S[1]&&!e.rh&&!y&&!b&&(I||!F||re-F.t>1)&&(F={c:v.chain.map(Md),t:re},I=!1),y&&(v.anchor=1);let a=v.chain,o=[e.lh,e.rh||!!y],s=Ae(),c=b?[]:s,u=e=>Pe(e,c),d=0;for(let e of c)d=Math.max(d,Math.abs(Ie(a,e)));let f=b||!(o[0]&&o[1])?null:Re(a,c);f&&(d=Math.max(d,(Math.abs(f.turn)-Math.PI)/(gf-Math.PI)*gf));let g=r.stretchMax*v.res/r.resMax+r.reach*(b?1:Math.min(1,d/gf))+(f?Math.min(2,f.legs.length-1)*1.1*Math.max(0,Math.min(1,(Math.abs(f.turn)-Math.PI)/(gf-Math.PI)*3)):0);p.coil(d>1.8||!!b),Ue=g,We=0,o[0]!==o[1]&&(v.anchor=+!o[0]);for(let e of[0,1]){let s=e?v.vb:v.va,l=e?n:t;if([l.x,l.z].forEach((t,n)=>s[n]+=((o[e]&&!(y&&e)?t:0)-s[n])*Math.min(1,i*10)),y&&e||b?.end===e||!(o[e]||e===v.anchor))continue;let d=a[e?a.length-1:0],f=Md(d),p=r.liquidSpeed*i,m=Math.max(1,Math.ceil(p/.04));if(Math.hypot(s[0],s[1])>.02){for(let e=0;e<m;e++)d.ny?d1(d,s[0]*p/m,s[1]*p/m):u1(d,s[0]*p/m,-s[1]*p/m);e!==v.anchor&&af(a)>.5&&Fe(d,f,c),of(a,e,f)}ze(a,c),af(a)>g*.9&&cf(a,8,.6,u,p1);let h=af(a)-g;h>0&&sf(a,e,h)}let _=+!v.anchor;if(!(S[_]&&!o[_]&&o[1-_]&&!b&&af(a)>=1&&m.touched(Te(a[_?0:a.length-1]))&&m.daze())&&S[_]&&!o[_]&&o[1-_]&&!b&&_===0&&e.rh){let e=af(a);e>=1&&(x={t:nf(a),left:0,all:0,power:Math.min(1,(e-1)/Math.max(.5,g-1)),load:!0})}if(o[_]&&(x=null),S=o,x?.load)sf(a,0,r.snapSpeed*i),af(a)<.45&&(x.load=!1,x.left=x.all=r.dashMin+(r.dashMax-r.dashMin)*x.power);else if(x){let e=r.dashSpeed*(.35+.65*x.left/x.all)*i;for(x.left-=e;e>1e-6&&x;e-=.05){let t=rf(a,x.t,Math.min(e,.05),f1),n=a[a.length-1];Je(n),!t||m.touched(Te(n))&&m.daze()?x=null:x.t=t}x&&x.left<=0&&(x=null);let t=af(a)-1.1;t>0&&sf(a,0,t)}else!(o[0]&&o[1])&&b?.end!==_&&sf(a,_,Math.max(3,af(a)*3.2)*i);if(b||uf(a,i,()=>ze(a,c),u,p1),b){let e=b;if(e.t+=i,e.free=o[e.end]?0:e.free+i,e.leg>=100)He(e,a,g,e.end?t:n,e.end?n:t,i);else if(!m.planted(e.leg)||e.free>.25||e.t>6)e.t>6&&l(`La zampa ti sfugge`),b=null;else{let r=e1(B,m.feet()[e.leg]),o=e1(B,m.centre()),s=a[e.end?0:a.length-1],c=e.end?t:n,l=r.x-o.x,u=r.y-o.y,d=s.x-r.x,f=je(s)-r.y,p=(l*d+u*f)/(Math.hypot(l,u)*Math.hypot(d,f)||1);We=c.mag>.3?Math.max(0,Math.min(1,p/.4)):0,e.pull=af(a)>g-.15&&c.mag>.5&&p>.2?e.pull+i:0,e.pull>.3&&qe(e.leg,`strappata`)}}else if(!x&&!y&&(Ge-=i)<=0){let e=Re(a,s);if(e&&Math.abs(e.turn)>=gf){let r=new Set(a.slice(e.from,e.to+1)),i=o[0]&&o[1]&&Math.abs(t.mag-n.mag)>.3?t.mag>n.mag?0:1:_f(a,o,_,!1,e=>r.has(e)),s=a[i?a.length-1:0],c=e.legs.reduce((e,t)=>Me(s,t)<Me(s,e)?t:e);b={leg:c.i,end:i,pull:0,t:0,free:0,spin:i?Math.sign(e.turn):-Math.sign(e.turn)},Be(a,b,c,i?e.from:e.to),Ge=.6,l(c.i>=100?`Presa! Tira forte per stritolare`:`Presa! Tira lontano dal ragno`)}}if(y?.open){for(let e of s)if(e.i<100&&!!y.e.ny==e.y<0&&Me(y.e,e)<.5){qe(e.i,`nel buco`);break}}let C=a[0],w=a[a.length-1];{let e=Te(C),t=Te(w),n=K_(e.x,0,e.z).add(K_(t.x,0,t.z)).multiplyScalar(.5);Object.assign(v,q_(n.x,n.z)),v.y=(C.y+w.y)/2,!C.ny&&!w.ny&&(v.z=0)}if(v.z<7&&Math.abs(W_(v.x,B))>.05&&Ee(v.x),v.moving=Math.hypot(v.va[0],v.va[1])>.15||Math.hypot(v.vb[0],v.vb[1])>.15,v.water)for(let e of[C,w]){let t=r1.find(t=>!t.off&&Math.hypot(W_(e.x,t.x),(e.y-t.y)*.8,e.z)<.45);t&&v.water&&(t.off=!0,v.water=!1,l(`L'acqua spegne la fiamma`))}v.lit=[C,w].map(Te).some(e=>a1(e.x,e.y,e.z+.05));let T=(v.lit?r.resDrain:0)+(b?b.leg<100?r.grabCost:Ve?r.crushCost:0:0);if(T){let e=v.res;if(v.res=Math.max(0,e-T*i),Ve&&b){let t=e-v.res,n=b.leg;if(n>=200)h.crush(t)&&(b=null);else{let e=h.all.find(e=>e.id===n-100);e?e.hp-t<.01?(b=null,h.hurt(e,e.hp)):e.hp-=t:b=null}b||(Ge=.6)}v.res===0&&ke()}}let Ze=()=>v.liquid&&!P&&!y?.open&&m.mode===`dead`&&!m.eaten&&R>1.2&&[v.chain[0],v.chain[v.chain.length-1],...tt(4)].map(Te).some(e=>K_(e.x,e.y,e.z).distanceTo(K_(m.x,m.floor,m.z))<1.8);function Qe(){if(!v?.liquid||P||y?.open)return null;let e=null,t=1.05,n=[v.chain[0],v.chain[v.chain.length-1],...tt(3)].map(Te).filter(e=>e.y<.4);for(let r of h.food())for(let i of n){let n=J_(i.x,i.z,r.x,r.z)-(r.water?.4:0);n<t&&(t=n,e=r)}return e}function $e(){let e=Qe();if(!e&&!Ze()){v.liquid&&!P&&!y?.open&&l(m.mode===`dead`&&!m.eaten?`Avvicinati al ragno`:`Niente da mangiare`);return}if(e&&Uh[e.s]?.hp&&v.hp>=r.hpMax)return l(`Vita già piena: tienila per dopo`);if(e?.water&&v.water)return l(`Hai già l'acqua: spegni prima una fiamma`);let t=e1(B,e?{x:e.x,y:-e.z}:m.centre()),n=Ne(t.x,t.y),i=v.chain,a=Nd(i[0],n)<=Nd(i[i.length-1],n)?0:1;y=b=x=F=null,S=[!1,!1],a?i.push(n):i.unshift(n),v.anchor=a,P={t:0,end:a,bit:!1,b:e??void 0}}function et(e){let t=P;t.t+=e,t.b||(m.lift=t.bit?0:Mg(t.t,1.2)),!t.bit&&t.t>=wg.shut&&(t.bit=!0,t.b?(h.eaten(t.b),t.b.water?(v.water=!0,l(`Acqua: la prossima fiamma che tocchi si spegne`)):(v.hp=Math.min(r.hpMax,v.hp+(Uh[t.b.s].hp??0)),l(`Vita ${Math.round(v.hp)}/${r.hpMax}`))):(m.eaten=!0,v.max+=wg.spider,v.res+=wg.spider,l(`Divorato: resistenza totale ${v.max}`))),t.t>=wg.end&&(t.b||(R=0),P=null)}let tt=e=>v.act?.k===`in`?[]:p.drops.filter((t,n)=>n%e===0),nt=()=>v.moving||!!b||!!x;function rt(e){if(P)return;if(e===`floor`)return $e();if(e===`human`)return ke();if(e===`pin`)return Ye();if(v.liquid||ue)return;let t=le.press(e);t&&e===`shadow`&&he()||t&&e===`decoy`&&ge(v)?le.queue.push(e===`shadow`?`dive`:`fight`):e===`melee`&&v.act?.k===`melee`?le.queue.length||le.queue.push(e):(le.queue.length=0,ot(e))}function it(){let e=le.next(v.act?.k===`melee`?v.act.t:null);e&&(e===`dive`?he()?_e():ot(`shadow`):e===`fight`?ot(`decoy`,ge(v)):ot(e))}function at(e,t=!1){se={x:v.x,y:v.y,z:v.z},a.want=!1,a.wall=t?se:null,le.clear(),Ee(v.x);let n=e?l1({x:B,y:0,z:0,nx:0,ny:0,nz:1},Math.min(c1,e)):{x:B,y:0,z:v.z,nx:0,ny:1,nz:0};Object.assign(v,{liquid:!0,chain:[n,Md(n)],va:[0,0,0,0],vb:[0,0,0,0],anchor:0,act:{k:`in`,t:0,d:t?.2:r.transDur}}),S=[!1,!1],x=null}function ot(e,t=!1){let n=v.vy===0&&v.y===De(v.x,v.y,v.z);if(e===`jump`&&a.jump(v,n,r.jumpVel,r.jumpVel2),e===`shadow`){if(v.res<5)return l(v.tired?`Resistenza finita: aspetta`:`Resistenza troppo bassa`);if(!n){a.want=!0;return}at(v.y>.01?v.y+.35:0)}if(e===`decoy`){if(v.res<r.decoyCost)return l(`Resistenza troppo bassa`);v.res-=r.decoyCost,C={x:U_(v.x),y:v.y,z:v.z,vy:0,hp:r.decoyRes,hpMax:r.decoyRes,fx:v.fx,fz:v.fz,row:L,shot:ee,gone:0,fight:t?{left:oh.fight,cd:0,limit:oh.fight*2,walk:0}:void 0},t&&l(`L'esca attacca!`)}if(e===`melee`){a.strike(v);let e=K_(v.x,0,v.z),t=K_(m.x,0,m.z),n=t.x-e.x,i=t.z-e.z,o=Math.hypot(n,i);m.mode===`down`&&Math.abs(m.floor-v.y)<.8&&o<2.1&&(o<.9||(n*v.fx+i*v.fz)/o>.2)&&m.hit(r.melee);for(let t of[...h.all]){let n=K_(t.x,0,t.z),i=n.x-e.x,a=n.z-e.z,o=Math.hypot(i,a);v.y<t.h&&o<t.r+1.1&&(o<t.r+.2||(i*v.fx+a*v.fz)/o>.3)&&h.hurt(t,r.melee)}}}let st=(e,t)=>{let n=Math.min(1,Math.hypot(e,t)),r=t*Math.sqrt(3),i=Math.hypot(e,r)||1;return{x:e/i*n,z:r/i*n,mag:n}};function ct(e,t){re+=e,v.inv-=e,v.act&&(v.act.t+=e)>=v.act.d&&(v.act=null),!v.liquid&&!ue&&it();let n=st(t.mx,t.my),i=st(t.ax,t.ay);if(ue)for(let e of[n,i])e.x=e.z=e.mag=0;let a=v.liquid&&i.mag>n.mag?i:n;if(xe(a.x,a.z),n.mag>.15&&([v.fx,v.fz]=Se(n).map(e=>e/n.mag),Math.abs(n.x)>.15*n.mag&&(v.right=n.x>0)),P&&et(e),P){t={mx:0,my:0,ax:0,ay:0,lh:!P.end,rh:!!P.end};for(let e of[n,i])e.x=e.z=e.mag=0}if(v.liquid){for(let e of[n,i])[e.x,e.z]=Ce(ae,B,e.x,e.z);Xe(t,n,i,e)}else ue?ve(e):V(n,e);for(let t of i1)t.t+=e;for(;i1[0]?.t>1;)i1.shift();if(C){let t=C;if(t.gone)(t.gone+=e)>.4&&(C=null);else{t.fight&&ye(t,e),t.vy-=r.gravity*e,t.y+=t.vy*e;let n=De(t.x,t.y,t.z);t.y<=n&&(t.y=n,t.vy=0),a1(t.x,t.y+.8,t.z)&&(t.hp-=r.resDrain*e),t.hp<=0&&(t.gone=.001)}}let o=v.liquid?[v.chain[0],v.chain[v.chain.length-1],...tt(6)].map(Te):[{x:v.x,y:v.y+.8,z:v.z}];if(m.update(e,[{pts:o,seen:!ue&&(!v.liquid||nt()),human:!v.liquid&&!ue,hit(){v.liquid||ue||v.inv>0||(v.hp-=r.blow,v.inv=1.2)}},...C&&!C.gone?[{pts:[{x:C.x,y:C.y+.8,z:C.z}],seen:!0,human:!0,hit(){C.hp-=5,C.hp<=0&&(C.gone=.001)}}]:[]],!!b&&b.leg<100),h.tick(e),fe()&&m.mode!==`down`){let e=m.centre();h.trample(e.x,-e.y,.7)}if(v.hp<=0)ne=`SEI STATO SCONFITTO`;else if(m.mode===`dead`){if(R+=e,!k&&!j&&!Ug(`ospedale-fogne`)&&R>1){let e=[[0,1.9],[2,.3],[-2,.3]].map(([e,t])=>({x:U_(m.x+e),y:0,z:Math.max(.8,Math.min(z_-.5,m.z+t))})),t=e=>J_(e.x,e.z,v.x,v.z);k=e.sort((e,n)=>t(n)-t(e))[0],k.y=De(k.x,m.floor+.1,k.z),l(`Il ragno lascia una tessera, e le porte si aprono`)}if(k&&!Ug(`ospedale-fogne`)&&R>2){let e=K_(k.x,k.y,k.z);(v.liquid?[v.chain[0],v.chain[v.chain.length-1]].map(Te):[v]).some(t=>K_(t.x,t.y,t.z).distanceTo(e)<.9)&&(Wg(b1),l(`Tessera: ${b1.replace(`-`,`, `)}`))}if(!v.liquid&&!ue&&v.z<.5&&n.mag>.15)for(let e of O){if(Math.abs(v.y-e.y)>.1)continue;let t=Y_(e.x),r=Se(n);Math.abs(W_(v.x,e.x))<.6&&r[0]*t.dx+r[1]*t.dz>.4*n.mag&&(A=e.to)}}}let lt=new Fn,ut=new U(0,1,0),dt=new U,ft=new U,pt=new U,mt=new U,ht=(e,t,n)=>{let r=Math.atan2(e,t)/(Math.PI/4);return Math.abs(((r-n+4)%8+8)%8-4)<.62?n:(Math.round(r)+8)%8},gt=e=>{let t=Y_(z.a);return[e.fx*t.tx+e.fz*t.tz,-e.fx*t.dx-e.fz*t.dz]};function _t(l){let d=W_(ie,z.a)*Math.min(1,l*6),x=2.4*z_*l;z.a=U_(z.a+Math.max(-x,Math.min(x,d)));let w=K_(v.x,0,Math.max(1,v.z));z.x+=(w.x-z.x)*Math.min(1,l*6),z.z+=(w.z-z.z)*Math.min(1,l*6),z.y+=(Math.max(0,v.y)-z.y)*Math.min(1,l*5);let T=-z.a/z_,A=dt.set(Math.sin(T),0,Math.cos(T)).clone(),j=Math.atan(Math.SQRT1_2),M=new U(z.x,z.y+1.6,z.z);t.position.copy(M).addScaledVector(A,-Math.cos(j)*40).addScaledVector(ut,Math.sin(j)*40),t.lookAt(M),P&&(t.position.y+=Pg(P.t)),g.normal.copy(A),g.constant=-1.5,_.normal.copy(A),_.constant=m.mode===`down`||m.mode===`dead`||m.y<1.5?99:-1.5,t.updateMatrixWorld(),t.matrixWorld.extractBasis(ft,pt,mt),f.draw(re,v,l,ft,pt,g),m.draw(re,l,u(),mt,n1(z.a),g),E.mesh.visible=r_,E.face(n1(z.a));let N=v.act,F=!!N&&N.k!==`melee`,I=v.hp>0&&v.inv>0&&(v.inv*20|0)%2?.45:1;i.alpha=v.liquid&&!F||ue&&!ph(ue).show?0:I*a.fade(v);{let e=gt(v);L=ht(e[0],e[1],L)}i.drip=a.drip,i.show(ee=a.pose(v,!v.liquid&&v.vy!==0,!!ue),L),i.sail(a.sail,L);{let e=N?.k===`in`?se:v;i.place(K_(e.x,e.y+.09,e.z+.13),n1(z.a)),i.lit(v.lit)}{let e=ue?hh(ue):[],t=de();if(m.mud>0&&fe()){let n=e.find(e=>e.key===`in`);n?n.r=.95:e.push({key:`in`,x:t.x,y:0,z:t.z,r:.95})}c.update(e,re,l)}let ne=P?.b,R=ne&&!ne.water&&!P.bit?Mg(P.t):0;h.draw(re,l,n1(z.a)-Math.PI/4,b?b.leg-100:-1,b?.tight??0,g,P),ne&&!ne.water&&!P.bit&&(K_(ne.x,R,ne.z,ne.mesh.position),R&&ne.mesh.position.addScaledVector(mt,1.3),ne.mesh.scale.setScalar(Ng(P.t)),ne.mesh.renderOrder=8),Qp(t,(v.liquid?[v.chain[0],v.chain[v.chain.length-1]].map(Te):[{x:v.x,y:v.y+1,z:v.z}]).map(e=>{let t=K_(e.x,e.y,e.z);return{x:t.x,y:t.y,z:t.z,r:v.liquid?.45:-.62}}),M),s.draw(P&&(ne?K_(ne.x,0,ne.z):K_(m.x,m.floor,m.z)),mt,n1(z.a),P?.t??0,ne?1:1.5,v.lit?lt.setRGB(2.4,2.1,1.9):lt.setRGB(1.9,1.8,2),ne?0:-.35);for(let{s:e}of O)e.tick(m.mode!==`dead`,re,l),g.distanceToPoint(e.mesh.position)<0&&(e.mesh.visible=!1);if(D.mesh.visible=!!k&&!Ug(`ospedale-fogne`)){let e=K_(k.x,k.y,k.z);D.place(e.x,e.y,e.z,n1(z.a),re)}if(o.actor.mesh.visible=!!C,C){let e=gt(C);C.row=ht(e[0],e[1],C.row),o.actor.show(C.shot,C.row),o.actor.place(K_(C.x,C.y+.09,C.z+.13),n1(z.a)),o.u.uTime.value=re,o.u.uFade.value=Math.min(1,C.gone/.4)}te+=((v.liquid?nt():v.moving)?1-te:-te)*Math.min(1,l*6),p.drink(v.water,l),p.grow(v.max/r.resMax*(P?1.7:1),l),p.hole(!!y?.open,void 0,void 0,0,re),p.update(v.liquid,v.chain,S[0]&&S[1]?0:v.anchor,r.stretchMax*v.res/r.resMax,re,te,l,null,Ke()),n.render(e,t)}let vt=(e,n,r)=>{let i=K_(e,n,r).project(t);return{x:(i.x+1)/2,y:(1-i.y)/2}};return{pack:()=>({off:r1.map(e=>e.off),eaten:m.eaten,given:j,prize:k,things:h.pack()}),unpack(e){m.reset(36,8),Object.assign(m,{hp:0,mode:`dead`,x:0,y:0,z:9,floor:0,eaten:e.eaten}),r1.forEach((t,n)=>t.off=!!e.off[n]),j=e.given,k=e.prize,R=0,h.unpack(e.things),N=!0,h.show(!1)},where(){if(v.y>.5||v.liquid&&!v.chain[0].ny)return E.find(`w${Math.floor(U_(v.x))},${Math.floor(v.y)}`);let e=K_(v.x,0,v.z);return E.where(e.x,e.z)},prey:()=>Ze()||!!Qe(),things:h,get meal(){return P},get dive(){return ue},combo:le,core:de,local:e=>e1(B,e),enter:ce,exit:be,update:ct,render:_t,action:rt,boss:m,sparks:i1,lamps:r1,isLit:a1,get P(){return v},get over(){return ne},get leaving(){return A},get prize(){return k},get pin(){return y},get grab(){return b},get dash(){return x},get decoy(){return C},get drops(){return p.drops},bars:()=>[...C&&!C.gone&&C.hp<C.hpMax?[{...vt(C.x,C.y+2.35,C.z),k:C.hp/C.hpMax}]:[],...h.all.filter(e=>e.hp<e.hpMax||b?.leg===e.id+100).map(e=>({...vt(e.x,e.h+.45,e.z),k:e.hp/e.hpMax})),...h.holds().filter(e=>e.i===200&&(h.pipe.hp<h.pipe.hpMax||(b?.leg??0)>=200)).map(e=>({...vt(e.x+2.48,e.y+.8,2.5),k:h.pipe.hp/h.pipe.hpMax}))]}}var S1=[[[`fusto`,0,10.8,1.3],[`cisterna`,0,16.2,3.9],[`scaffale`,1,8.8,1.2],[`generatore`,1,16,1.3],[`armadietto`,2,15,1.2],[`schedario`,3,8.5,1.2],[`branda`,3,15,3.8]],[[`tavolaccio`,0,9,3.8],[`sedia_t`,0,10.4,3.7],[`credenza`,0,15.5,3.9],[`frigo`,1,6.6,1.2],[`poltrona_t`,1,14,3.8],[`guardaroba`,3,8.5,1.2],[`cassettiera`,3,5.4,3.9]],[[`armadietto`,0,12,1.2],[`banco`,0,15,3.8],[`cassa_t`,1,6,3.9],[`fusto`,1,13,1.3],[`scaffale`,2,7.2,1.2],[`credenza`,3,12,1.2]]];function C1(e,t){return S1[t].map(([n,r,i,a],o)=>{let s=Hh[n],[c,l]=Zu(r,i,a),u=Qh(n);e.add(u);let d=(s.w+s.d)/4;return{x:c,y:0,z:l,vx:0,vy:0,vz:0,r:d+.02,box:!0,cool:0,pull:s.pull??1.8,hp:s.hp,hpMax:s.hp,hit:0,hx:c,hz:l,hw:d,hh:s.h,ring:d+.12,high:Math.min(s.h,1.4),mesh:u,item:{id:t*100+o,k:n,mats:[u.material]}}})}function w1(e,t,n,r,i,a){let o=$h(t,a);return o.position.set(n,r,i),e.add(o),{s:t,x:n,y:r,z:i,food:a,mesh:o}}var T1=[[[-26,98],[-24,98],[-23,95],[-22,93],[-23,94],[-25,97],[-27,98],[-28,96],[-27,92]],[[-7,92],[-6,92],[-5,90],[-5,88],[-6,89],[-8,91],[-8,91],[-10,90],[-11,87]],[[17,95],[19,94],[19,92],[19,91],[18,94],[19,96],[20,95],[21,92],[21,90]],[[-10,107],[-11,106],[-13,105],[-13,102],[-14,101],[-13,102],[-11,103],[-10,105],[-7,103]],[[21,105],[21,103],[22,101],[22,99],[21,100],[19,102],[19,103],[19,102],[19,100]],[[5,106],[7,105],[9,102],[11,102],[10,104],[9,105],[7,105],[5,103],[3,101]],[[-22,102],[-21,101],[-20,99],[-19,98],[-20,100],[-22,102],[-23,103],[-24,100],[-24,98]],[[-32,100],[-30,100],[-31,96],[-32,94],[-32,94],[-34,96],[-35,97],[-35,94],[-35,91]],[null,[13,95],[35,88],[45,38],[18,5],[12,-1],[23,4],[28,24],[28,38]],[null,[-14,95],[-35,88],[-46,38],[-20,5],[-13,-1],[-24,4],[-29,24],[-29,38]],[null,null,null,null,[-5,106],[-5,106],[-5,106],[-6,107],[-6,107]],[null,null,null,null,[3,106],[3,106],[5,106],[5,107],[5,107]]],E1=`uniform float uSize; varying vec2 v; void main(){ v = position.xy * uSize; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,D1=`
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
}`,O1={x:27,y:22,full:160,max:320,R:12,r:3.6},k1=`uniform vec4 uBox; varying vec2 v; void main(){ v = uBox.xy + position.xy * uBox.zw; gl_Position = projectionMatrix * modelViewMatrix * vec4(v, 0.0, 1.0); }`,A1=`
uniform float uRes, uHp, uTime, uRefl, uGain, uLow, uHit; uniform sampler2D uWords; uniform vec3 uWT; varying vec2 v;
float bar(vec2 p, float l){ return length(p - vec2(clamp(p.x, 0.0, max(l, 0.0)), 0.0)); }
void main(){
  float w = (sin(v.x * 0.10 + v.y * 0.16 + uTime * 2.1) * 1.0 + sin(v.x * 0.23 - v.y * 0.2 - uTime * 2.7) * 0.7) * (1.0 + 0.7 * uRefl);
  float R = ${O1.R}.0 * smoothstep(0.0, 14.0, uRes), d = R < 0.5 ? 99.0 : bar(v, uRes) - R - w * min(1.0, R / 8.0);
  float a = smoothstep(0.8, -1.4, d), halo = smoothstep(7.0, 0.0, d) * (1.0 - a), rim = smoothstep(2.2, 0.0, abs(d + 0.8));
  float r = ${O1.r} * (1.0 + 0.5 * uHit) * smoothstep(0.0, 6.0, uHp), h = r < 0.3 ? 99.0 : bar(v, uHp) - r - w * 0.22, core = smoothstep(0.8, -0.8, h), glow = h > 90.0 ? 0.0 : exp(-max(h, 0.0) * max(h, 0.0) / 14.0);
  if (a + halo + core + glow < 0.01) discard;
  vec2 q = v * 1.5; q.x += uTime * 26.0; q.y += sin(q.x * 0.07 + uTime * 5.0) * 3.5; vec2 uv = q / uWT.z;
  float m = texture2D(uWords, vec2(uv.x, -uv.y) / uWT.xy).a * a * smoothstep(0.03, 0.45, uRefl) * smoothstep(1.0, 3.5, h);   // le scritte lasciano libera la vita
  vec3 c = vec3(0.95, 0.09, 0.11) * m * 1.1 + mix(vec3(0.4, 0.22, 0.72) * 0.75, vec3(0.96, 0.92, 1.0), uLow) * rim + mix(vec3(0.16, 0.09, 0.28), vec3(0.4, 0.34, 0.5), uLow) * halo;
  c = mix(c + vec3(1.0, 0.16, 0.13) * glow * 0.36, mix(vec3(1.0, 0.3, 0.24), vec3(1.0, 0.92, 0.88), uHit), core);
  gl_FragColor = vec4(c * uGain, max(max(a * 0.86, halo * 0.4), max(core, glow * 0.45)));
}`,j1=[[[0,0]],[[-7,0],[7,0]],[[0,-7.5],[-7.5,5.5],[7.5,5.5]],[[-6.5,-6.5],[6.5,-6.5],[-6.5,6.5],[6.5,6.5]]];function M1(e){let t=new Ln,n=new Ja(0,1,0,1,-1,1),r=new Yi(2,2),i=(e,n,i,a)=>{let o={uSize:{value:e},uC:{value:new Ot},uF:{value:new Ot},uD:{value:[0,1,2,3].map(e=>new Ot(...i[e]??[0,0]))},uN:{value:i.length},uR:{value:n},uTip:{value:14},uTime:{value:0},uRefl:{value:0},uGain:{value:1},uDot:{value:a},uShow:{value:0},uWords:{value:Nl()},uWT:{value:new U(jl.w,jl.h,jl.scale)}},s=new G(r,new oa({uniforms:o,vertexShader:E1,fragmentShader:D1,transparent:!0,depthTest:!1,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205}));return s.frustumCulled=!1,t.add(s),{m:s,u:o,size:e,refl:0,show:0,f:[0,0,0,0],c:[0,0,0,0]}},a=[0,1].map(()=>i(112,42,[[0,0]],5)),o=P_().map(e=>i(48,29,j1[e.dots-1],2.9)),s={uBox:{value:new Jt(O1.max/2,0,O1.max/2+34,26)},uRes:{value:0},uHp:{value:0},uTime:{value:0},uRefl:{value:0},uGain:{value:1},uLow:{value:0},uHit:{value:0},uWords:{value:Nl()},uWT:{value:new U(jl.w,jl.h,jl.scale)}},c=new G(r,new oa({uniforms:s,vertexShader:k1,fragmentShader:A1,transparent:!0,depthTest:!1,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205}));c.frustumCulled=!1,c.position.set(O1.x,O1.y,0),t.add(c);let l=[0,0,0,0],u={hp:1,res:0},d=0,f=(e,t,n,r,i,a)=>{for(let o=Math.ceil(a/.008),s=a/(o||1);o>0;o--)e[2]+=((t-e[0])*r-e[2]*i)*s,e[3]+=((n-e[1])*r-e[3]*i)*s,e[0]+=e[2]*s,e[1]+=e[3]*s},p=(e,t,n,r,i,a,o,s)=>{let c=D_();e.show+=(+!!r-e.show)*Math.min(1,s*14),e.refl+=(i-e.refl)*Math.min(1,s*(i>e.refl?30:a?24:7)),e.m.visible=e.show>.04,e.m.position.set(t,n,0),e.m.scale.set(e.size*c,e.size*c,1),e.u.uShow.value=e.show,e.u.uRefl.value=e.refl,e.u.uTime.value=o,e.u.uGain.value=1/t_};return{pools:a,keys:o,bar:s,draw(r,i,m,h,g,_=`all`,v=[]){if(_===`none`)return;let y=c.visible=_===`all`;y||(h=.016),h&&(d=g.res<u.res-1e-4?.25:d-h,g.hp<u.hp&&(s.uHit.value=1),u={hp:g.hp,res:g.res},f(l,Math.min(O1.max,O1.full*g.resMax/100)*g.res/g.resMax,O1.full*Math.max(0,g.hp),170,17,h),s.uHit.value*=Math.exp(-h*5),s.uRefl.value+=(+(d>0)-s.uRefl.value)*Math.min(1,h*(d>0?16:7))),s.uRes.value=l[0],s.uHp.value=l[1],s.uTime.value=m,s.uGain.value=1/t_,s.uLow.value=+(g.res<=30&&m%.5<.25),T_().forEach((e,t)=>{let n=a[t],i=Math.hypot(e.fx,e.fy),o=y&&(!t||r);e.fresh&&(n.f.fill(0),n.c.fill(0)),e.held?(n.f[0]=e.fx,n.f[1]=e.fy,n.f[2]=n.f[3]=0):f(n.f,0,0,320,17,h),f(n.c,n.f[0]*.2,n.f[1]*.2,150,13,h),p(n,e.x,e.y,o,e.held&&i>0&&e.push?1:0,!1,m,h),n.u.uF.value.set(n.f[0],n.f[1]),n.u.uC.value.set(n.c[0],n.c[1]),n.u.uD.value[0].set(n.f[0],n.f[1])}),P_().forEach((e,t)=>{let n=C_(e.id)<.2,a=y?n||e.id===`melee`&&i:v[e.dots-1]>.3;p(o[t],e.x,e.y,!r||!y,+!!a,!0,m,h),o[t].u.uR.value=29*(1+.07*o[t].refl)}),n.right=i_.w,n.bottom=i_.h,n.updateProjectionMatrix();let b=e.autoClear;e.autoClear=!1,e.render(t,n),e.autoClear=b}}}var N1={A:[`0602204246`,`0444`],B:[`003041423303`,`334445360600`],C:[`4130100105163645`],D:[`06002042442606`],E:[`40000646`,`0333`],F:[`400006`,`0333`],G:[`41301001051636454323`],H:[`0006`,`4046`,`0343`],I:[`0006`],J:[`4045361605`],K:[`0006`,`400346`],L:[`000646`],M:[`0600234046`],N:[`06004640`],O:[`103041453616050110`],P:[`06003041423303`],Q:[`103041453616050110`,`2446`],R:[`06003041423303`,`2346`],S:[`413010010213334445361605`],T:[`0040`,`2026`],U:[`000516364540`],V:[`002640`],W:[`0016233640`],X:[`0046`,`4006`],Y:[`002340`,`2326`],Z:[`00400646`],0:[`103041453616050110`,`3214`],1:[`011016`],2:[`01103041420646`],3:[`0110304142334445361605`,`1333`],4:[`36300444`],5:[`4000023243453606`],6:[`30100105163645443303`],7:[`004016`],8:[`103041423344453616050413020110`,`1333`],9:[`16364541301001021343`],"+":[`0343`,`2125`],"-":[`0343`],"=":[`0242`,`0444`],"%":[`4006`,`0101`,`4545`],":":[`0202`,`0505`],"/":[`3006`],"≡":[`0141`,`0343`,`0545`],"<":[`300336`],">":[`003306`],"?":[`01103041422324`,`2626`]},P1={À:`A`,Ì:`I`,Ù:`U`,È:`E`,Ò:`O`},F1=e=>e===` `?2.2:Math.max(0,...(N1[P1[e]??e]??[]).flatMap(e=>[...e].filter((e,t)=>t%2==0).map(Number))),I1=1.75,L1=(e,t)=>([...e].reduce((e,t)=>e+F1(t)+I1,0)-I1)*t/6;function R1(e,t,n,r,i){let a=i/6,o=n-L1(t,i)/2,s=r-i/2;for(let n of t){for(let t of N1[P1[n]??n]??[])for(let n=0;n<t.length;n+=2){let r=o+ +t[n]*a,i=s+ +t[n+1]*a;n?e.lineTo(r+(t.length===4&&t[0]===t[2]&&t[1]===t[3]?.01:0),i):e.moveTo(r,i)}if(P1[n]){let t=o+F1(n)*a/2;e.moveTo(t-.9*a,s-2.1*a),e.lineTo(t+.5*a,s-1.3*a)}o+=(F1(n)+I1)*a}}var z1=[{title:`MUOVERSI`,pic:`muoversi`,text:e=>[`La levetta sinistra ti fa camminare: appoggia il dito nella metà sinistra dello schermo e trascina.`,`Salti con il ${e(`jump`)}, e in aria una seconda volta: poi si apre il paracadute, che un altro tocco richiude. Cadere dall'alto senza paracadute fa male.`,`In alto a sinistra la linea rossa è la vita, l'ombra attorno è la resistenza.`]},{title:`COLPIRE`,pic:`colpire`,text:e=>[`Tira pugni con il ${e(`melee`)}, nella direzione in cui guardi.`,`Ogni pugno toglie 10 punti: un nemico sano cade al quinto.`,`I nemici ti vedono davanti a loro e sentono i rumori vicini: arrivare alle spalle conviene.`]},{title:`DIVENTARE OMBRA`,pic:`ombra`,text:e=>[`Il ${e(`shadow`)} ti scioglie in una pozza d'ombra. In volo entri nella prima superficie che tocchi, senza farti male.`,`Hai due punti rossi: la levetta sinistra muove uno, la destra l'altro. Così ti allunghi, giri gli spigoli e sali sui muri.`,`Un tocco nella metà destra ti fa tornare umano.`]},{title:`LUCE E RESISTENZA`,pic:`luce`,text:()=>[`La luce delle torce consuma la resistenza dell'ombra, e in luce non puoi strangolare i nemici né aprire buchi. Gli oggetti invece sì.`,`Con meno resistenza l'ombra si allunga di meno. Se finisce, torni umano.`,`Si ricarica da sola quando sei umano.`]},{title:`FIONDA`,pic:`fionda`,text:()=>[`Allunga l'ombra tenendo entrambe le levette, poi lascia la sinistra: vieni scagliato verso il punto destro. La freccia indica dove andrai.`,`Se un punto è sotto un nemico e lasci l'altro, è il nemico a essere scagliato.`,`La fionda spegne le torce che colpisce.`]},{title:`STRANGOLARE`,pic:`strangolare`,text:()=>[`Gira attorno a un nemico con un punto finché l'ombra lo avvolge: è preso, e puoi trascinarlo.`,`Tira i due punti in direzioni opposte, al massimo, per stringere.`,`Ogni punto di resistenza che spendi ne toglie uno al nemico. Vale anche per gli oggetti; quelli che non si spostano, come i lampioni, basta tirarli.`]},{title:`BUCHI`,pic:`buco`,text:()=>[`Doppio tocco a destra: il punto destro si blocca e, al buio, si apre un buco nel pavimento o nella parete.`,`Chi ci sta sopra cade al piano di sotto.`,`Doppio tocco a sinistra: passi tu al piano di sotto, o risali.`]},{title:`MANGIARE`,pic:`mangiare`,text:()=>[`Porta l'ombra sotto un cadavere e fai doppio tocco a sinistra: lo divori.`,`Ogni cadavere aumenta di 10 la resistenza totale.`,`L'ombra diventa più grande e si allunga di più.`]},{title:`ESCA`,pic:`esca`,text:e=>[`Il ${e(`decoy`)} lascia un'esca con la tua forma e costa 10 di resistenza.`,`I nemici che la vedono la attaccano al posto tuo.`,`In luce si consuma, come l'ombra.`]},{title:`COMBO`,pic:`combo`,text:e=>[`Premi ogni tasto entro 0,4 secondi dal precedente: finché il tasto del pugno mostra le parole rosse sei in tempo.`,`Due pugni e ${e(`shadow`)}: ti tuffi sotto un nemico vicino, lo sprofondi nel pavimento ed esci alle sue spalle.`,`Due pugni e ${e(`decoy`)}: l'esca va a combattere per te.`]}],B1=`uniform vec2 uExt; varying vec2 v; void main(){ v = position.xy * uExt; gl_Position = projectionMatrix * modelViewMatrix * vec4(v, 0.0, 1.0); }`,V1=`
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
}`;function H1(e,{on:t,saved:n,fresh:r,short:i,toggle:a,buy:s,status:c}){let l=document.getElementById(`title`),u=document.getElementById(`lesson`),d=document.getElementById(`lpic`),f=document.getElementById(`ltext`),p=new Ln,m=new Ja(0,1,0,1,-1,1),h=new Yi(2,2),g=new G(h,new Hr({color:`#050406`,transparent:!0,opacity:.6,depthTest:!1,depthWrite:!1,side:2}));g.renderOrder=-1,p.add(g);let _=`home`,v=`home`,y=0,b=!1,x=!1,S=[],C=0,w=0,T=null,E=0,D=!1,O=!1,k=(e,t)=>{let n=D_(),r=!!e.act,i=r?e.h*.5+13.5*n:0,a=r?Math.max((e.w??0)/2-i,L1(e.t,e.h)/2+2*n,0):0,s=Math.max(a+i,L1(e.t,e.h)/2)+Math.max(16,e.h*1.3),c=Math.max(i,e.h)+Math.max(16,e.h*1.1),l=Math.min(2,devicePixelRatio||1),u=document.createElement(`canvas`);u.width=Math.ceil(s*2*l),u.height=Math.ceil(c*2*l);let d=u.getContext(`2d`);d.fillStyle=`#000`,d.fillRect(0,0,u.width,u.height),d.lineCap=d.lineJoin=`round`,d.globalCompositeOperation=`lighter`;let f=u.width*2,m=()=>{d.beginPath(),R1(d,e.t,0,0,e.h),d.stroke()};d.lineWidth=e.h*.2,d.save(),d.setTransform(l,0,0,l,u.width/2-f,u.height/2),d.shadowColor=`#0f0`,d.shadowOffsetX=f,d.shadowBlur=e.h*.55*l,d.strokeStyle=`#0f0`,m(),m(),d.restore(),d.setTransform(l,0,0,l,u.width/2,u.height/2),d.strokeStyle=`#f00`,m();let g=new zi(u);g.generateMipmaps=!1,g.minFilter=o;let _={uExt:{value:new Ot(s,c)},uHalf:{value:a},uR:{value:i},uTime:{value:0},uRefl:{value:0},uGain:{value:1},uShow:{value:0},uSeed:{value:e.y*.13+e.x*.05},uFill:{value:b?.86:.3},uWords:{value:Nl()},uText:{value:g},uWT:{value:new U(jl.w,jl.h,jl.scale)}},v=new G(h,new oa({uniforms:_,vertexShader:B1,fragmentShader:V1,transparent:!0,depthTest:!1,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205}));return v.frustumCulled=!1,v.position.set(e.x,e.y,0),p.add(v),{...e,m:v,u:_,r:i,half:a,refl:0,born:t}},A=()=>{for(let e of S)e.m.removeFromParent(),e.u.uText.value.dispose(),e.m.material.dispose();S=[]},j=e=>{D=O=!1,_=e,y=0,M(!0)};function M(e=!1){if(!b){A(),C=i_.w,w=i_.h,S=[k({t:`≡`,x:C-38,y:34,h:15,w:52,act:()=>{}},0)];return}let t=D_(),o=C=i_.w,l=w=i_.h,p=performance.now()/1e3,m=e=>l*e/390,h=[],T=S.map(e=>e.refl),E=e=>e?`SÌ`:`NO`;if(_===`home`){h.push({t:`SHADOW OF ANGER`,x:o/2,y:m(86),h:Math.min(40*t,40*t*(o-60)/L1(`SHADOW OF ANGER`,40*t))});let e=[[x||n()?`CONTINUA`:`GIOCA`,P],[`TUTORIAL`,()=>j(`tutorial`)],[`OPZIONI`,()=>j(`opzioni`)]],s=n()?4:3;s===4&&e.push([D?`CANCELLO TUTTO?`:`NUOVA PARTITA`,()=>{if(!D)return D=!0,M();D=!1,r(),P()}]),e.forEach(([e,n],r)=>h.push({t:e,x:o/2,y:m((s===4?160:184)+r*(s===4?58:66)),h:18*t,w:(s===4?290:230)*t,act:n}));let c=i();c&&h.push({t:O?`LASCIO LA PARTITA?`:`SCORCIATOIA: ${c}`,x:o-122*t,y:m(28),h:11*t,w:212*t,act:()=>{if(x&&!O)return O=!0,M();O=x=!1,a(),M()}})}if(_===`libro`&&h.push({t:`PARTITA SALVATA`,x:o/2,y:m(110),h:26*t},{t:c(),x:o/2,y:m(170),h:12*t},{t:`CRESCITA`,x:o/2-110*t,y:m(260),h:16*t,w:200*t,act:()=>{v=`libro`,j(`crescita`)}},{t:`CONTINUA`,x:o/2+110*t,y:m(260),h:16*t,w:200*t,act:P}),_===`crescita`&&(h.push({t:`ELEMENTO X: ${hg.x}`,x:o/2,y:m(40),h:20*t}),pg.forEach((e,n)=>{let r=gg(n),i=hg.x>=r;h.push({t:`${e} +${hg.lv[n]*5}%`,x:o/2-130*t,y:m(100+n*56),h:14*t},{t:i?`+5% COSTA ${r} X`:`MANCANO ${r-hg.x} X`,x:o/2+130*t,y:m(100+n*56),h:14*t,w:250*t,act:()=>s(n),again:!0})}),h.push({t:`INDIETRO`,x:o/2,y:m(340),h:14*t,w:190*t,act:()=>j(v)})),_===`opzioni`||_===`pausa`){h.push({t:_===`pausa`?`PAUSA`:`OPZIONI`,x:o/2,y:m(36),h:20*t});let e=(e,n,r,i,a)=>h.push({t:e,x:o/2-120*t,y:n,h:14*t},{t:`-`,x:o/2+30*t,y:n,h:14*t,w:56*t,act:i,again:!0},{t:r,x:o/2+104*t,y:n,h:14*t},{t:`+`,x:o/2+178*t,y:n,h:14*t,w:56*t,act:a,again:!0});e(`ZOOM`,m(90),Math.round(e_*100)+`%`,()=>g_.zoom(-.1),()=>g_.zoom(.1)),e(`LUMINOSITÀ`,m(144),Math.round(t_*100)+`%`,()=>g_.light(-.1),()=>g_.light(.1)),h.push({t:`VISTA E UDITO NEMICI: ${E(n_)}`,x:o/2,y:m(200),h:14*t,w:420*t,act:g_.senses,again:!0},{t:`SCRITTE DIAGNOSTICHE: ${E(r_)}`,x:o/2,y:m(256),h:14*t,w:420*t,act:g_.notes,again:!0});let n=()=>{v=_,j(`tasti`)};_===`pausa`?h.push({t:`TASTI`,x:o/2-300*t,y:m(330),h:13*t,w:110*t,act:n},{t:`CRESCITA`,x:o/2-158*t,y:m(330),h:13*t,w:150*t,act:()=>{v=_,j(`crescita`)}},{t:`MENU INIZIALE`,x:o/2+36*t,y:m(330),h:13*t,w:215*t,act:()=>j(`home`)},{t:`CONTINUA`,x:o/2+232*t,y:m(330),h:13*t,w:150*t,act:P}):h.push({t:`TASTI`,x:o/2-108*t,y:m(330),h:16*t,w:200*t,act:n},{t:`INDIETRO`,x:o/2+108*t,y:m(330),h:16*t,w:200*t,act:()=>j(`home`)})}if(_===`tasti`){let e=Math.max(215*t,(o-180*t)/2);h.push({t:`TASTI`,x:e,y:m(30),h:20*t},{t:`TOCCA PER CAMBIARE`,x:e,y:m(62),h:9*t}),A_.forEach((n,r)=>h.push({t:`${r+1} = ${O_[n]}`,x:e,y:m(106+r*54),h:15*t,w:260*t,act:()=>M_(r),again:!0})),h.push({t:`RIPRISTINA`,x:e-100*t,y:m(340),h:14*t,w:190*t,act:N_,again:!0},{t:`INDIETRO`,x:e+100*t,y:m(340),h:14*t,w:190*t,act:()=>j(v)})}if(u.hidden=_!==`tutorial`,_===`tutorial`){let e=z1[y],n=e=>()=>{y+=e,M(!0)},r=m(350);h.push({t:e.title,x:o/2,y:m(32),h:20*t},{t:`MENU`,x:o/2-190*t,y:r,h:14*t,w:130*t,act:()=>j(`home`)},{t:`${y+1}/${z1.length}`,x:o/2+40*t,y:r,h:14*t}),y&&h.push({t:`<`,x:o/2-55*t,y:r,h:14*t,w:90*t,act:n(-1)}),h.push(y<z1.length-1?{t:`>`,x:o/2+135*t,y:r,h:14*t,w:90*t,act:n(1)}:{t:x?`CONTINUA`:`GIOCA`,x:o/2+175*t,y:r,h:14*t,w:170*t,act:P}),Object.assign(u.style,{top:m(58)+`px`,height:m(256)+`px`,fontSize:15*t+`px`}),d.src=`tutorial/${e.pic}.webp`,d.alt=e.title.toLowerCase(),f.replaceChildren(...e.text(e=>`tasto ${A_.indexOf(e)+1} (${O_[e]})`).map(e=>{let t=document.createElement(`p`);return t.textContent=e,t}))}A();let N=0;S=h.map(t=>k(t,e?p+(t.act?N++*.06:0):0)),e||S.forEach((e,t)=>e.refl=T[t]??0),g.material.opacity=_===`home`?.55:_===`pausa`?.5:.8}function N(e=`home`){g_.release(),b=!0,l.hidden=!1,document.getElementById(`gear`).hidden=!0,_=e,y=0,D=O=!1,M(!0),t(!0)}function P(){b=!1,x=!0,E=0,T=null,l.hidden=!0,document.getElementById(`gear`).hidden=!1,M(),t(!1)}let F=e=>{let[t,n]=h_(e);return S.find(e=>e.act&&Math.abs(t-e.x)<e.half+e.r+4&&Math.abs(n-e.y)<e.r+4)??null};l.addEventListener(`pointerdown`,e=>{if(e.preventDefault(),T||E)return;l.setPointerCapture?.(e.pointerId);let t=F(e);if(!t&&_===`tasti`){let[n,r]=h_(e),i=P_().find(e=>Math.hypot(n-e.x,r-e.y)<e.r*1.15);i&&(t=S.find(e=>e.t.startsWith(`${i.dots} =`))??null)}T={id:e.pointerId,it:t}});let I=(e,t)=>{if(T?.id!==e.pointerId)return;let n=T.it;if(T=null,n&&t&&(F(e)===n||_===`tasti`)){if(n.again)return n.refl=1,n.act(),M();n.refl=1,E=performance.now()+170,setTimeout(()=>{E&&b&&(E=0,n.act())},170)}};return l.addEventListener(`pointerup`,e=>I(e,!0)),l.addEventListener(`pointercancel`,e=>I(e,!1)),{show:N,close:P,get open(){return b},get page(){return _},get items(){return S},turn(e){y=e,M()},get held(){return _===`tasti`?S.filter(e=>/ = /.test(e.t)).map(e=>e.refl):[]},draw(t,n){(i_.w!==C||i_.h!==w)&&M();let r=performance.now()/1e3;for(let e of S){let i=T?.it===e||!!E&&e.refl>.9;e.refl+=(+!!i-e.refl)*Math.min(1,n*(i?30:5));let a=Math.max(0,Math.min(1,(r-e.born)/.38));e.u.uShow.value=1-(1-a)**3,e.u.uRefl.value=e.refl,e.u.uTime.value=t,e.u.uGain.value=1/t_}g.visible=b,g.position.set(i_.w/2,i_.h/2,0),g.scale.set(i_.w/2,i_.h/2,1),m.right=i_.w,m.bottom=i_.h,m.updateProjectionMatrix();let i=e.autoClear;e.autoClear=!1,e.render(p,m),e.autoClear=i}}}var U1=16*Math.sqrt(3)/2,Y=[0,1,2,3,4,5].map(e=>{let t=e*Math.PI/3,n=e%3?Math.sin(t):0,r=e%3?Math.cos(t):e?-1:1;return{a:t,nx:n,nz:r,tx:r||0,tz:-n||0}}),W1=(e,t,n)=>U1+t*Y[e].nx+n*Y[e].nz,G1=(e,t,n)=>t*Y[e].tx+n*Y[e].tz,K1=(e,t,n)=>{let r=Y[e];return[(n-U1)*r.nx+t*r.tx,(n-U1)*r.nz+t*r.tz]},q1=4/3,J1=ku/24,Y1=.012,X1=[0,1,2,3,4,5],Z1=(e,t)=>{e.y=t,e.nx=0,e.ny=1,e.nz=0},Q1=(e,t,n)=>{e.nx=t===`x`?n:0,e.ny=0,e.nz=t===`z`?n:0},$1=e=>X1.find(t=>Math.abs(Y[t].nx-e.nx)+Math.abs(Y[t].nz-e.nz)<1e-6&&W1(t,e.x,e.z)<.05)??-1,e0=(e,t)=>{let n=Y[t],r=Y1-W1(t,e.x,e.z);e.x+=n.nx*r,e.z+=n.nz*r,e.nx=n.nx,e.ny=0,e.nz=n.nz};function t0(e,t=ku){let n=t-.3,r=(e,t)=>X1.some(n=>W1(n,e,t)<-1e-6),i=(t,n)=>{for(let r of e){let e=r.lo-G1(r.f,t,n);if(W1(r.f,t,n)<1.3333333333333333&&e>=(r.above?5:0)&&e<8)return{s:r,c:e}}return null},a=(e,t)=>{let n=i(e,t);return n?(n.s.above?-ku:0)+J1*(Math.min(23,Math.floor(n.c*3+1e-6))+1):0},o=(e,t)=>{let n=i(e,t);return n?(n.s.above?-ku:0)+Math.min(ku,n.c/8*ku+J1/2):0},s=(e,t,n,r)=>{let i=e[t],a=n;for(let n=0;n<14;n++){let n=(i+a)/2;r(t===`x`?n:e.x,t===`z`?n:e.z)?i=n:a=n}return a};function c(e,t,n){if(!n||!e.ny)return;let r=Math.sign(n),i=e[t]+n,o=t===`x`?i:e.x,c=t===`z`?i:e.z,l=a(o,c);if(Math.abs(l-e.y)<.01){e[t]=i;return}let u=s(e,t,i,(t,n)=>Math.abs(a(t,n)-e.y)<.01),d=Math.min(Math.abs(n),.1,Math.abs(l-e.y)/2);l>e.y?(e[t]=u-r*Y1,e.y+=d,Q1(e,t,-r)):(e[t]=u+r*Y1,e.y-=d,Q1(e,t,r))}function l(e,t,n){let r=X1.find(r=>W1(r,e.x+t,e.z+n)<0&&t*Y[r].nx+n*Y[r].nz<0);if(r!==void 0)return e.y+=Math.min(Math.hypot(t,n),.1),e0(e,r);let i=Md(e);c(e,`x`,t),Fd(e,i)&&c(e,`z`,n)}function u(e,t,r){let i=$1(e),o=a(e.x,e.z),c=e.y+r,l=i<0?a(e.x-e.nx*.05,e.z-e.nz*.05):n;if(c>=l){if(i>=0)e.y=l;else return e.x-=e.nx*2*Y1,e.z-=e.nz*2*Y1,Z1(e,l)}else if(c<=o)return e.x+=e.nx*Y1,e.z+=e.nz*Y1,Z1(e,a(e.x,e.z));else e.y=c;if(!t)return;let[u,d]=Yd(e.nx,e.nz),f=e.x+u*t,p=e.z+d*t,m=X1.find(e=>e!==i&&W1(e,f,p)<Y1&&u*t*Y[e].nx+d*t*Y[e].nz<-1e-9);if(m!==void 0)return e.x=f,e.z=p,e0(e,m);let h=u&&!d?`x`:`z`,g=Math.sign(t),_=e[h]+t;if(u&&d)e.x=f,e.z=p;else if(a(f,p)>e.y)e[h]=s(e,h,_,(t,n)=>a(t,n)<=e.y)-g*Y1,Q1(e,h,-g);else if(i<0&&a(f-e.nx*.05,p-e.nz*.05)<=e.y){let t=s(e,h,_,(t,n)=>a(t-e.nx*.05,n-e.nz*.05)>e.y);e.x-=e.nx*2*Y1,e.z-=e.nz*2*Y1,e[h]=t+g*Y1,Q1(e,h,g)}else e[h]=_}function d(e,t,n,i,o){if(!e.ny){let[r,a]=Yd(e.nx,e.nz);return u(e,t*r+i*a,n-(t*e.nx+i*e.nz))}if(l(e,t,i),!(!e.ny||Math.abs(o)<.03)){if(o>0){let t=X1.find(t=>W1(t,e.x,e.z)<.06);if(t!==void 0)return e.y+=.05,e0(e,t)}for(let[t,n]of[[`x`,1],[`x`,-1],[`z`,1],[`z`,-1]]){let i=e.x+(t===`x`?n*.05:0),s=e.z+(t===`z`?n*.05:0),l=a(i,s);if(!r(i,s)&&(o>0?l>e.y+.01:l<e.y-.01)&&(c(e,t,n*.055),!e.ny))return}}}function f(t,n,r,i){let a=()=>X1.forEach(e=>{let r=i-W1(e,t,n);r>0&&(t+=Y[e].nx*r,n+=Y[e].nz*r)});for(let o=0;o<3;o++){a();for(let{f:a,lo:o,above:s}of e){let e=G1(a,t,n),c=W1(a,t,n),l=o-8;if(s){if(r>-.3||c>1.3333333333333333||e<l||e>l+3)continue;c=Math.min(c,q1-i),e=Math.min(e,l+3-i),r<-.5&&(e=Math.max(e,l+i))}else{let t=Math.max(0,Math.floor((r+.5)/J1))/3;if(t>=8)continue;let n=o-t,a=Math.max(l,Math.min(n,e)),s=Math.max(0,Math.min(q1,c)),u=e-a,d=c-s,f=Math.hypot(u,d);if(f>=i)continue;if(f>1e-5)e=a+u/f*i,c=s+d/f*i;else{let t=[n-e,e-l,q1-c],r=t.indexOf(Math.min(...t));r===0?e=n+i:r===1?e=l-i:c=q1+i}}[t,n]=K1(a,e,c)}}return a(),[t,n]}function p(e,t,r,i,a,o){let s=-1,c=i+.03;for(let n of X1){let r=W1(n,e,t);r<c&&a*Y[n].nx+o*Y[n].nz<-.15&&(c=r,s=n)}if(s<0)return null;let l={x:e,y:Math.min(n-.04,r+.7),z:t,nx:0,ny:0,nz:0};return e0(l,s),l}function m(){let n=[],r=[],i=[],a=(e,t)=>{for(let i of e)n.push(i[0]+t[0]*Y1,i[1]+t[1]*Y1,i[2]+t[2]*Y1),r.push(...t);i.push(...[0,1,2].map(t=>(e[0][t]+e[2][t])/2))};n0(e,(e,t)=>{for(let n=1;n+1<e.length;n+=2)a([e[0],e[n],e[n+1],e[n+2]??e[n+1]].map(e=>[e[0],t,e[1]]),[0,1,0])});let o=(e,t,n,r)=>{let[i,a]=K1(e,t,n);return[i,r,a]},s=Math.round(t),c=t/s,l=(e,t,n,r,i,s,c,l)=>{let u=Math.max(1,Math.round(c-s));for(let d=0;d<u;d++){let f=s+(c-s)*d/u,p=s+(c-s)*(d+1)/u;a([o(e,t,n,f),o(e,r,i,f),o(e,r,i,p),o(e,t,n,p)],l)}};for(let e of X1){let t=Y[e];for(let n=-8;n<8;n++)for(let r=0;r<s;r++)a([o(e,n,0,r*c),o(e,n+1,0,r*c),o(e,n+1,0,r*c+c),o(e,n,0,r*c+c)],[t.nx,0,t.nz])}for(let{f:t,lo:n,above:r}of e){let e=Y[t],i=[e.tx,0,e.tz],s=[e.nx,0,e.nz],c=e=>e.map(e=>-e||0),u=r?-ku:0;for(let e=r?15:0;e<24;e++){let d=n-e/3,f=n-(e+1)/3,p=u+(e+1)*J1;a([o(t,f,0,p),o(t,d,0,p),o(t,d,q1,p),o(t,f,q1,p)],[0,1,0]),a([o(t,d,q1,p-J1),o(t,d,0,p-J1),o(t,d,0,p),o(t,d,q1,p)],i),r?p<-.01&&(l(t,f,q1,d,q1,p,0,c(s)),l(t,f,0,d,0,p,0,s)):l(t,f,q1,d,q1,0,p,s)}let d=n-8;r?l(t,d+3,0,d+3,q1,u+15*J1,0,c(i)):l(t,d,0,d,q1,0,ku,c(i))}let u=new Ar;u.setAttribute(`position`,new W(n,3)),u.setAttribute(`normal`,new W(r,3));let d=new gr(new Uint16Array(i.length*2),1);return d.setUsage(ze),u.setIndex(d),{g:u,mid:i,index:d}}return{outside:r,high:a,foot:o,drift:d,valid:e=>!r(e.x,e.z)&&(e.ny?Math.abs(a(e.x,e.z)-e.y)<.01:e.y>=a(e.x,e.z)&&e.y<=($1(e)<0?a(e.x-e.nx*.05,e.z-e.nz*.05):n)),collide:f,wallAhead:p,skin:m,steer(e,t,n,r,i,a,o){let s=Math.max(1,Math.ceil(o/.04)),c=o/s;for(let o=0;o<s;o++)if(e.ny)l(e,t*c,n*c);else{let[o,s]=Xd(e.nx,e.nz,t,n,r,i,a,$1(e)<0);u(e,o*c,s*c)}}}}function n0(e,t){let n=U1-q1,r=Math.round(2*n),i=[-U1,...Array.from({length:r+1},(e,t)=>-n+2*n*t/r),U1];for(let n=0;n+1<i.length;n++)for(let r=-16;r<16;r++){let a=r+.5,o=n===0?0:n+2===i.length?3:-1;if(e.some(e=>{let t=e.lo-a*Y[e.f].tx;return e.f===o&&t>=(e.above?5:0)&&t<8}))continue;let s=[[r,i[n]],[r+1,i[n]],[r+1,i[n+1]],[r,i[n+1]]];for(let e of[1,2,4,5]){let t=[];s.forEach((n,r)=>{let i=s[(r+1)%s.length],a=W1(e,n[0],n[1]),o=W1(e,i[0],i[1]);if(a>=0&&t.push(n),a*o<0){let e=a/(a-o);t.push([n[0]+(i[0]-n[0])*e,n[1]+(i[1]-n[1])*e])}}),s=t}s.length>2&&t(s,0,n,r+16)}}var r0={w:2,h:1.5,t:.24,across:2.35,up:1.9,low:.35,cols:6,hp:20},i0=e=>(e-(r0.cols-1)/2)*r0.across,a0=e=>Math.floor((e-.8-r0.low-r0.h)/r0.up)+1;function o0(e,t,n){let r=[],{w:i,h:a,t:o,hp:s}=r0,c=vu(q.o_ferro),l=a0(t),u=new Ui(i,a,o).translate(0,a/2,-o/2),d=u.getAttribute(`normal`),f=[];for(let e=0;e<d.count;e++)f.push(...d.getZ(e)>.5?[1,1,1]:d.getZ(e)<-.5?[3.4,3.4,3.3]:d.getY(e)>.5?[5,4.6,3.8]:[.5,.5,.55]);u.setAttribute(`color`,new W(f,3));let p=new $t,m=new $t,h=new $t;return Y.forEach((t,d)=>{let f=[];for(let e=0;e<l;e++)for(let t=0;t<r0.cols;t++)n(d,t,e)||f.push({c:t,r:e});let g=new la({map:c,vertexColors:!0,emissive:9082008,emissiveMap:c,emissiveIntensity:.4}),_=Array.from({length:Math.ceil(l/6)},(e,t)=>{let n=new di(u,g,f.filter(e=>Math.floor(e.r/6)===t).length),[r,i]=K1(d,0,0);return n.instanceMatrix.setUsage(ze),n.boundingSphere=new Sr(new U(r,r0.low+(t+.5)*6*r0.up,i),12),n}),v=_.map(()=>0),y=[],b=[],x=(e,t,n,r,i,a)=>{let o=(a,o)=>{let[s,c]=K1(d,e+a*n/2,i);return[s,t+o*r/2,c]};for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])y.push(...o(e,t)),b.push(a,a*1.02,a)},S=new Hr({map:c0(),transparent:!0,depthWrite:!1}),C=new ca({color:0x9aa3a6,roughness:.6,metalness:.3});e[d].add(new G(new Yi(.001,.001),S)),e[d].add(new G(new Yi(.001,.001),C)),f.forEach(({c:e,r:n})=>{let c=Math.floor(n/6),l=_[c],u=v[c]++,f=i0(e),g=r0.low+n*r0.up,[y,b]=K1(d,f,.008);x(f,g+a/2,i+.26,a+.26,.004,.055),x(f,g+a/2,i,a,.006,.0015);let w=new $t().makeRotationY(t.a).setPosition(y,g,b),T=null,E=(e,n)=>{if(l.setMatrixAt(u,p.copy(w).multiply(m.makeRotationX(e)).multiply(h.makeScale(1,1,Math.min(1,.03+e*3)))),l.instanceMatrix.needsUpdate=!0,n&&!T){T=new On,T.position.set(y,g,b),T.rotation.y=t.a;let e=new G(new Yi(i+.3,1.5),S);e.position.set(0,-.78,.012),e.renderOrder=1,T.add(e);let n=new Ui(.05,Math.hypot(a-.1,a-o),.05);for(let e of[-1,1]){let t=new G(n,C);t.position.set(e*(i/2-.06),(a+o)/2,(a-.1)/2),t.rotation.x=-Math.atan2(a-.1,a-o),T.add(t)}l.parent.add(T)}};E(0,!1),r.push({id:`${d}.${e}.${n}`,say:`Porta`,becomes:`mensola`,x:y,y:g,z:b,n:[t.nx,0,t.nz],t:[t.tx,t.tz],w:i,h:a,top:g+o,hp:s,hpMax:s,gone:-1,pose:E})});let w=new Ar;w.setAttribute(`position`,new W(y,3)),w.setAttribute(`color`,new W(b,3));let T=new G(w,new Hr({vertexColors:!0,side:2}));T.renderOrder=.1,e[d].add(T);for(let t of _)t.renderOrder=.2,e[d].add(t)}),r}var s0=null;function c0(){if(s0)return s0;let e=document.createElement(`canvas`);e.width=1,e.height=8;let t=e.getContext(`2d`);for(let e=0;e<8;e++)t.fillStyle=`rgba(0,0,0,${.75*(1-e/8)})`,t.fillRect(0,e,1,1);return s0=vu(e)}function l0(){let e=new qi([[.27,0],[.27,.035],[.24,.05],[.13,.055],[.1,.12],[.09,.2],[.1,.27],[.165,.31],[.175,.35],[.15,.39],[.09,.415],[0,.425]].map(([e,t])=>new Ot(e,t)),12).rotateX(Math.PI/2),t=e.getAttribute(`position`),n=[],r=[];for(let e=0;e<t.count;e++){let i=t.getX(e),a=t.getY(e),o=t.getZ(e);n.push(.5+i/.6,.5+a/.6);let s=o>.3?1.35:o>.06?.6:.9;r.push(s,s,s)}return e.setAttribute(`uv`,new W(n,2)),e.setAttribute(`color`,new W(r,3)),e}function u0(e,t){let n=a0(t),r=r0.cols-1,i=l0(),a=e=>(i0(e)+i0(e+1))/2,o=e=>r0.low+e*r0.up-(r0.up-r0.h)/2,s=vu(q.o_paletto);return Y.forEach((t,c)=>{let l=new di(i,new la({map:s,vertexColors:!0,emissive:0xffffff,emissiveMap:s,emissiveIntensity:.3}),r*(n-1)),u=new $t;for(let e=1;e<n;e++)for(let n=0;n<r;n++){let[i,s]=K1(c,a(n),.01);l.setMatrixAt((e-1)*r+n,u.makeRotationY(t.a).setPosition(i,o(e),s))}l.frustumCulled=!1,l.renderOrder=.3,e[c].add(l)}),e=>{let t=Y.findIndex(t=>Math.abs(t.nx-e.nx)+Math.abs(t.nz-e.nz)<1e-6);if(t<0||W1(t,e.x,e.z)>.1)return null;let i=(e,t,n)=>Math.max(t,Math.min(n,Math.round(e))),s=Y[t],c=i(G1(t,e.x,e.z)/r0.across+(r-1)/2,0,r-1),l=i((e.y-o(0))/r0.up,1,n-1),[u,d]=K1(t,a(c),.012);return{id:`${t}.${c}.${l}`,x:u,y:o(l),z:d,n:[s.nx,s.nz],t:[s.tx,s.tz]}}}function d0(e){let t=q.o_vaso,n=new On,r=Xh(`o_vaso`,[0,0,t.width,t.height],.6,.6,1.36,!1,0xffffff,.3),i=r.material,a=i.map;n.add(r);let o=[2,5].map(e=>{let n=document.createElement(`canvas`);n.width=t.width,n.height=t.height;let r=n.getContext(`2d`);r.drawImage(t,0,0);let i=7,a=()=>(i=i*16807%0x7fffffff)/0x7fffffff,o=t.width,s=t.height;for(let t=0;t<e;t++){let e=o*(.3+.1*t),n=s*(t%2?.3:.78),i=t%2?1:-1,c=t%2?.9:-.7;for(let t=0;t<s*.42&&(e+=c*(a()*2-.55),n+=i,!(e<4||e>o-5||n<s*.22||n>s*.82));t++)if(r.fillStyle=`rgba(40,20,5,.7)`,r.fillRect(Math.round(e)+1,Math.round(n),1,1),r.fillStyle=`#f4fbf4`,r.fillRect(Math.round(e),Math.round(n),1,1),a()<.12)for(let t=1;t<5;t++)r.fillRect(Math.round(e+t*c),Math.round(n-t*i*.5),1,1)}return vu(n)}),s=-1;return n.userData.crack=e=>{let t=e>.99?0:e>.1?1:2;t!==s&&(s=t,i.map=i.emissiveMap=t?o[t-1]:a)},{id:`cassa.alta`,k:`cassa`,x:e.x-e.n[0]*.6,y:e.top,z:e.z-e.n[2]*.6,mesh:n}}function f0(e,t){let n=document.createElement(`canvas`);n.width=30,n.height=26;let r=n.getContext(`2d`);for(let e=0;e<22;e++)for(let t of[4+e,25-e]){let n=4+(e*7+t)%2;r.fillStyle=(e*5+t)%7?`#d01818`:`#8e0f12`,r.fillRect(t-2,1+e,n,2)}r.fillStyle=`#a81216`;for(let[e,t,n]of[[5,22,3],[9,18,4],[22,20,5],[25,22,2]])r.fillRect(e,t,1,n);let i=Math.atan2(e.n[0],e.n[2]),a=new G(new Yi(1.35,1.17).translate(0,e.h/2,.02),new Hr({map:vu(n),alphaTest:.5}));a.position.set(e.x,e.y,e.z),a.rotation.order=`YXZ`,a.rotation.y=i,a.renderOrder=.25,t.add(a);let o=e.pose;e.pose=(e,t)=>{o(e,t),a.rotation.x=e,a.visible=!t}}function p0(e,t){let n=new On,r=new ca({color:5988966,roughness:.7,metalness:.3}),i=new Hr({color:0xff3526}),a=new G(new Gi(.95,1.02,.06,8),r),o=new G(new Gi(.82,.82,.075,24),i),s=new G(new Gi(.68,.68,.16,24),new ca({color:0x9b2a20,roughness:.6,emissive:5246984}));return a.position.y=.03,o.position.y=.035,s.position.y=.08,n.add(a,o,s),n.position.set(e,0,t),{o:n,plate:{x:e,z:t,show(e){i.color.setHex(e?5570442:0xff3526),s.position.y=e?.02:.08}}}}function m0(e,t,n,r,i,a){let o=Y[e],s=.95,c=!r,[l,u]=K1(e,t,1),d=new ca({color:7042426,roughness:.7,metalness:.3}),f=new On,[p,m]=K1(e,t,0),h=n||3.1,g=(e,t,n,r,i,a,o,s)=>{let c=new G(new Ui(a,o,s),t);return c.position.set(n,r,i),e.add(c),c};f.position.set(p,0,m),f.rotation.y=o.a,g(f,new ca({color:1382170,roughness:1}),0,h/2,.01,2.05,h,.02);for(let e of[-1,1])g(f,d,e*1.06,h/2,.07,.1,h,.14);let _=new di(new Ui(2.05,.07,.05),d,Math.floor(h/1.9));for(let e=0;e<_.count;e++)_.setMatrixAt(e,new $t().makeTranslation(0,1.9*(e+1),.04));_.frustumCulled=!1,f.add(_),n||g(f,d,0,h,.07,2.22,.14,.14),i.add(f);let v=new On,y=new ca({color:6120028,roughness:.8}),b=new Hr({color:0xff3526});v.position.set(l,0,u),v.rotation.y=o.a,g(v,y,0,-.03,0,2,.1,s*2);for(let e of[-1,1])g(v,d,+e,.06,0,.06,.16,s*2),g(v,d,+e,.75,-.95+.06,.07,1.5,.07);return g(v,d,0,1.45,-.95+.06,2,.1,.07),g(v,b,0,1.45,-.84,.5,.06,.04),a.add(v),{x:l,z:u,t:[o.tx,o.tz],n:[o.nx,o.nz],hw:1,hd:s,deep:c,up:n,down:r,way:1,y:0,run:0,wait:0,held:!1,told:!1,show(e){v.position.y=this.y,b.color.setHex(e?5570442:0xff3526)}}}var h0=Math.PI/.8,g0={w:1.4,h:2.1,across:2,cols:7,hp:20,pegY:1.5},_0=e=>(e-(g0.cols-1)/2)*g0.across;function v0(e,t){let{w:n,h:r,hp:i}=g0,a=[],o=vu(q.o_porta),s=new Ui(n,r,.1).translate(0,r/2,-.05),c=s.getAttribute(`normal`),l=s.getAttribute(`uv`),u=[];for(let e=0;e<c.count;e++){let t=Math.abs(c.getZ(e))>.5;t||l.setXY(e,.06,l.getY(e)),u.push(...t?[1,1,1]:c.getY(e)>.5?[1.5,1.5,1.5]:[.75,.75,.75])}s.setAttribute(`color`,new W(u,3));let d=new $t,f=new $t;return Y.forEach((c,l)=>{let u=new la({map:o,vertexColors:!0,color:0xb4bab0,emissive:9081992,emissiveMap:o,emissiveIntensity:.22}),p=new Hr({color:197380}),m=new ca({color:3751997,roughness:.8,metalness:.2}),h=new Ui(1,1,1);for(let o=0;o<g0.cols;o++){let g=_0(o);if(t(l,g-n/2,g+n/2))continue;let[_,v]=K1(l,g,0),y=new On,b=new G(s,u);y.position.set(_,0,v),y.rotation.y=c.a;let x=new G(new Yi(n,r).translate(0,r/2,.006),p),S=(e,t,n,r)=>{let i=new G(h,m);i.position.set(e,t,.02),i.scale.set(n,r,.1),y.add(i)};S(-n/2-.04,r/2,.08,r),S(n/2+.04,r/2,.08,r),S(0,r+.04,n+.16,.08),b.matrixAutoUpdate=!1,y.add(x,b),e[l].add(y);let C={id:`${l}.${o}`,say:`Porta`,becomes:`anta`,side:1,x:_,y:.02,z:v,n:[c.nx,0,c.nz],t:[c.tx,c.tz],w:n,h:r,top:r,hp:i,hpMax:i,gone:-1,pose(e){let t=C.side,r=e*.8;d.makeTranslation(t*n/2,.01,.03).multiply(f.makeRotationY(t*r)).multiply(f.makeTranslation(-t*n/2,0,0)),(r<.02||r>Math.PI-.02)&&d.multiply(f.makeScale(1,1,.3)),b.matrix.copy(d),b.matrixWorldNeedsUpdate=!0}};C.pose(0,!1),a.push(C)}}),a}function y0(e,t){let n=vu(q.o_paletto),r=l0(),i=Y.map((i,a)=>{let o=Array.from({length:g0.cols+1},(e,t)=>_0(t)-g0.across/2).filter(e=>!t(a,e-.28,e+.28)),s=new di(r,new la({map:n,vertexColors:!0,emissive:0xffffff,emissiveMap:n,emissiveIntensity:.3}),o.length),c=new $t;return o.forEach((e,t)=>{let[n,r]=K1(a,e,.01);s.setMatrixAt(t,c.makeRotationY(i.a).setPosition(n,g0.pegY,r))}),s.frustumCulled=!1,e[a].add(s),o});return e=>{let t=Y.findIndex(t=>Math.abs(t.nx-e.nx)+Math.abs(t.nz-e.nz)<1e-6);if(t<0||W1(t,e.x,e.z)>.1||!i[t].length)return null;let n=G1(t,e.x,e.z),r=i[t].reduce((e,t)=>Math.abs(t-n)<Math.abs(e-n)?t:e),[a,o]=K1(t,r,.012),s=Y[t];return{id:`p${t}.${r}`,x:a,y:g0.pegY,z:o,n:[s.nx,s.nz],t:[s.tx,s.tz]}}}function b0(e,t,n,r,i){if(e&&r<g0.h){for(let r of e)if(r.becomes===`anta`&&r.gone>=.3&&r.flat===void 0){let e=r.side*r.w/2,a=r.x+r.t[0]*e,o=r.z+r.t[1]*e,s=Math.cos(Math.PI*.4)*-r.side,c=r.t[0]*s+r.n[0]*.95,l=r.t[1]*s+r.n[2]*.95,u=Math.max(0,Math.min(r.w,(t-a)*c+(n-o)*l)),d=t-a-c*u,f=n-o-l*u,p=Math.hypot(d,f);p<i&&p>1e-5&&(t+=d/p*(i-p),n+=f/p*(i-p))}}return[t,n]}var x0=.5,S0=.4,C0=new WeakMap,w0=e=>{if(!e)return[];let t=C0.get(e);return t||C0.set(e,t=e.filter(e=>e.gone>=0)),t};function T0(e,t,n=0){let r=w0(e);t.hp=0,t.gone=n,r.includes(t)||r.push(t)}function E0(e,t){let n=w0(e),r=n.indexOf(t);r>=0&&n.splice(r,1),t.gone=-1,t.hp=t.hpMax,t.flat=void 0}var D0=(e,t,n)=>[(t-e.x)*e.t[0]+(n-e.z)*e.t[1],(t-e.x)*e.n[0]+(n-e.z)*e.n[2]],O0=(e,t)=>e?.find(e=>{if(e.gone>=0||t.y<=e.y||t.y>=e.y+e.h||t.nx*e.n[0]+t.nz*e.n[2]<.9)return!1;let[n,r]=D0(e,t.x,t.z);return Math.abs(n)<e.w/2&&Math.abs(r)<.1})??null,k0=(e,t,n,r)=>{let[i,a]=D0(e,t,n);return Math.abs(i)<e.w/2+r&&a>-.1&&a<e.h+r},A0=(e,t,n,r,i=.1)=>{let a=null;for(let o of w0(e))o.becomes===`mensola`&&o.gone>=.5&&o.top<=r+S0&&(!a||o.top>a.top)&&k0(o,t,n,i)&&(a=o);return a},j0=(e,t,n,r,i=1.5)=>w0(e).some(e=>e.becomes===`mensola`&&e.gone>=.5&&e.top>n+S0&&e.top<n+i&&k0(e,t,r,.22));function M0(e,t,n,r,i){let a=[];for(let n of w0(e)){if(n.gone>3)continue;let e=n.gone;if(n.gone+=t,e<.5&&n.gone>=.5&&a.push(n),n.flat!==void 0)continue;let r=Math.min(1,n.gone/x0),i=n.gone-x0;n.pose(Math.PI/2*r*r+(i>0?.07*Math.exp(-7*i)*Math.sin(i*34):0),r===1)}return r&&r.gone<0&&N0(r,i*.02*(1+Math.sin(n*47))),a}var N0=(e,t=0)=>e.pose(.16*(1-e.hp/e.hpMax)+t,!1);function P0(e,t,n){let r=e.find(e=>e.id===t);r&&(r.becomes===`anta`&&n<=0&&(r.side=n<0?-1:1),n>0?(r.hp=n,N0(r)):(T0(e,r,9),r.pose(Math.PI/2,!0)))}var F0={times:3,hp:25,lap:6,rest:3,warn:1,stuck:5,hurt:10,top:.8,lane:.75},I0=.56,L0=1,R0=.5,z0=[[115,152],[152,192],[192,235],[235,289],[288,394]],B0=89,V0=[66,116],H0=(e=0,t=0,n=0)=>new U(e,t,n),U0=e=>Math.max(0,Math.min(1,e));function W0(e){let t=[0];for(let n=1;n<e.length;n++)t.push(t[n-1]+e[n].distanceTo(e[n-1]));let n=t[e.length-1];return{p:e,at:t,L:n,get(r){r=Math.max(0,Math.min(n,r));let i=0,a=e.length-1;for(;a-i>1;){let e=i+a>>1;t[e]<=r?i=e:a=e}return e[i].clone().lerp(e[a],(r-t[i])/(t[a]-t[i]||1))},find(n,r,i=0){let a=-1,o=1e9;return e.forEach((e,s)=>{let c=Math.hypot(e.x-n,e.z-r);t[s]>=i&&c<o&&(o=c,a=t[s])}),{s:a,d:o}}}}var G0=.3,K0=(e,t,n)=>r=>{let i=G1(e,r.x,r.z);if(r.ny)return[i-t,-Math.max(0,W1(e,r.x,r.z))-n];let a=Y[e],o=r.nx*a.nx+r.nz*a.nz;if(o>.9)return[i-t,r.y-n];if(o<.4)return null;let s=Math.sign(i);return[s*(8+Math.hypot(i-s*8,W1(e,r.x,r.z)))-t,r.y-n]},q0=10,J0=2.7;function Y0(e){let t=Y.findIndex(t=>Math.abs(t.nx-e.n[0])+Math.abs(t.nz-e.n[2])<1e-6),n=e.side,r=G1(t,e.x,e.z),i=2*U1,a=(e,r)=>{let[i,a]=K1(t,n*e,r);return H0(i,R0,a)},o=e=>8+Math.min(e,i-e)*Math.tan(Math.PI/6)-1.55,s=(i-2.5-J0)/9,c=[a(n*r,.2),a(n*r,J0)];for(let e=0;e<q0;e++){let t=J0+s*e,n=e%2==0;e&&c.push(a(n?.5:o(t),t)),c.push(a(n?o(t):.5,t))}let l=F0.lane,u=8-l/Math.sqrt(3),d=(e,t)=>{let[n,r]=K1(e,t,l);return H0(n,R0,r)},f=c.length;c.push(a(-1.6,i-l));let[p,m]=[Y[t].nx,Y[t].nz],h=Y.map((e,t)=>d(t,u)).filter(e=>(e.x*Y[t].tx+e.z*Y[t].tz)*n<-.1).sort((e,t)=>t.x*p+t.z*m-(e.x*p+e.z*m));c.push(...h,a(n*r-.5,l),a(n*r,.15));let g=[c[0]],_=(e,t)=>{let n=Math.max(1,Math.round(e.distanceTo(t)/.3));for(let r=1;r<=n;r++)g.push(e.clone().lerp(t,r/n))},v=0;for(let e=1;e<c.length;e++)_(c[e-1],c[e]),e===f&&(v=g.length-1);for(let e=0;e<7;e++)g=g.map((e,t)=>t&&t<g.length-1?H0().addScaledVector(g[t-1],.25).addScaledVector(e,.5).addScaledVector(g[t+1],.25):e);g.unshift(a(n*r,-.9)),g.push(a(n*r,-.9));let y=W0(g);return{...y,wall:y.at[v+1]}}function X0(e,t){let n=vu(q.m_coda),r=q.m_coda.width,i=new Hr({map:n,alphaTest:.5,side:2}),a=([e,t])=>{let n=new Yi(1,1),i=n.getAttribute(`uv`);for(let n=0;n<4;n++)i.setX(n,(e+i.getX(n)*(t-e))/r);return n},o=new di(a(V0),i,360),s=z0.map(t=>{let n=new G(a(t),i);return n.matrixAutoUpdate=!1,n.frustumCulled=!1,e.add(n),n});o.frustumCulled=!1,o.count=0,e.add(o);let c=new di(new Wi(.62,10).rotateX(-Math.PI/2),new Hr({color:0,transparent:!0,opacity:.3,depthWrite:!1}),360);c.frustumCulled=!1,c.count=0,c.renderOrder=1,e.add(c);let l=vu(q.scintille);l.repeat.set(1/7,1);let u=new G(new Yi(1.6,1.6),new Hr({map:l,transparent:!0,depthWrite:!1,side:2}));u.renderOrder=7,u.visible=!1,e.add(u);let d=new gr(new Float32Array(240).fill(-999),3),f=Array.from({length:80},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,t:9})),p=new Ii(new Ar().setAttribute(`position`,d),new ji({color:0xffc860,size:4,sizeAttenuation:!1,transparent:!0,blending:2,depthWrite:!1}));p.frustumCulled=!1,e.add(p);let m=0,h=`wait`,g=0,_=null,v=0,y=null,b=null,x=null,S=0,C=F0.hp,w=0,T=0,E=!1,D=1,O=[],k=0,A=0,j=null,M=[],N=e=>e.becomes===`anta`&&e.gone>=.5,P=e=>Y.findIndex(t=>Math.abs(t.nx-e.n[0])+Math.abs(t.nz-e.n[2])<1e-6),F=e=>{let t=e.side*e.w/2,n=x.find(e.x+e.t[0]*t+e.n[0]*F0.lane,e.z+e.t[1]*t+e.n[2]*F0.lane,x.wall);return n.d<.5&&n.s>x.wall+.8?n.s-.75:-1},I=e=>e.reduce((t,n,r)=>r?t+n.distanceTo(e[r-1]):0,0);function L(e){let t=x,n=[];for(let r=0;r<t.p.length&&t.at[r]<e-.02;r++)n.push(t.p[r].clone());return n.push(t.get(e)),n}function ee(){let e=L(Math.max(.2,S-3)),t=e[e.length-1],n=x.get(S-1.2),r=j,i=H0(r.x+r.n[0]*.3,r.y,r.z+r.n[1]*.3),a=H0(r.x-r.n[0]*1.1,r.y-.05,r.z-r.n[1]*1.1);n.y=1.7;for(let r=1;r<=8;r++){let a=r/8,o=1-a;e.push(H0().addScaledVector(t,o*o).addScaledVector(n,2*o*a).addScaledVector(i,a*a))}return e.push(a),e}let te=e=>{h=`wait`,v=e,y=b=null,x=null,j=null,O=[],k=0,w=0};function ne(e){let n=t.filter(t=>t.gone<0&&!e.busy(t));if(!n.length)return;y=n[Math.floor(Math.random()*n.length)];let[r,i]=y.t;y.side=(_?r*_[0]+i*_[1]<0:Math.random()<.5)?1:-1,_=[r*y.side,i*y.side],T0(t,y),e.comes(y)}function R(){if(!y)return te(F0.rest);x=Y0(y),S=0,h=`lap`,v=0}function re(){h=`back`,v=0,k=I(O),D=Math.max(24,k/1.2),j=null}let z=(e,t)=>(n,r,i,a)=>{if(r>F0.top)return null;let o=a+L0*.42,s=null;for(let r=Math.max(1,t);r<e.length;r++){let t=e[r-1],c=e[r],l=c.x-t.x,u=c.z-t.z,d=U0(((n-t.x)*l+(i-t.z)*u)/(l*l+u*u||1)),f=t.x+l*d,p=t.z+u*d,m=Math.hypot(n-f,i-p);if(m<o){o=m;let e=Math.hypot(l,u)||1,t=a+L0*.42-m;s=m>.05?{x:(n-f)/m,z:(i-p)/m,by:t}:{x:-u/e,z:l/e,by:t}}}if(s&&Y.some(e=>U1+n*e.nx+i*e.nz<F0.lane+.1)){let e=Math.hypot(n,i)||1;s.x=-n/e,s.z=-i/e,s.by+=.5}return s};function B(e,t){for(let n=0;n<t;n++)Object.assign(f[m=(m+1)%80],{x:e.x,y:Math.max(.1,e.y-.3),z:e.z,vx:(Math.random()-.5)*5,vy:Math.random()*4,vz:(Math.random()-.5)*5,t:Math.random()*.3})}return{get n(){return g},get done(){return g>=F0.times},get phase(){return h},get left(){return h===`stuck`?F0.stuck-v:v},get way(){return x},get q(){return S},get alarm(){return h===`wait`&&v<F0.warn?1-v/F0.warn*.6:h===`lap`?.5:0},pegs:()=>j&&h===`stuck`?[j]:[],get grip(){return h===`stuck`&&j?{peg:j,k:C/F0.hp}:null},crush(e,t,n){if(h!==`stuck`)return!1;w=t;let r=Math.floor(C/5);return C-=n,Math.floor(C/5)!==r&&(T=.12),C>.01?!1:(g++,E=!0,re(),!0)},tick(e,n){if(T-=e,w=Math.max(0,w-e*4),h===`wait`)v-=e,!y&&v<=F0.warn&&ne(n),v<=0&&R();else if(h===`lap`){let r=S;S=Math.min(x.L,S+x.L/F0.lap*e);let i=t.filter(e=>e!==y&&N(e)).map(e=>({d:e,at:F(e)})).filter(e=>e.at>r-.01&&e.at<=S).sort((e,t)=>e.at-t.at)[0];if(i&&(S=i.at),O=L(S),n.hit(z(O,2),e),B(O[O.length-1],Math.ceil(e*60)),i){b=i.d;let e=x.get(S-.3),t=x.get(S+.3),r=b.side,a=((t.x-e.x)*b.t[0]+(t.z-e.z)*b.t[1])*r>0,o=P(b),s=Y[o],c=Math.max(-7.3,Math.min(7.3,G1(o,b.x,b.z)+(a?r*b.w:0))),[l,u]=K1(o,c,.012),[d,f]=K1(o,c,F0.lane);b.flat=a?h0:0,S=x.find(d,f,x.wall).s,j={id:`coda.${g}`,x:l,y:1.25,z:u,n:[s.nx,s.nz],t:[s.tx,s.tz],r:G0,spread:K0(o,c,1.25)},C=F0.hp,h=`stuck`,v=A=0,O=ee(),B(H0(l,1.5,u),24),n.blocked(b)}else S>=x.L&&(E=!1,re())}else if(h===`stuck`)w<.3&&(v+=e),v>=F0.stuck&&(E=!1,re(),n.freed());else if(h===`back`){if(v+=e,(k-=D*e)>.3)return;for(let e of t.filter(e=>e.gone>=0))M.push({q:e,t:0,from:e.flat??Math.PI/2}),E0(t,e);if(n.shuts(E,g>=F0.times),E=!1,g>=F0.times){h=`done`,O=[],y=b=null;return}te(F0.rest)}},draw(e,t,n,r){for(let t of[...M])t.t+=e,t.q.gone<0&&t.q.pose(t.from*Math.max(0,1-(t.t/.22)**2),!1),t.t>.22&&M.splice(M.indexOf(t),1);if(b?.flat!==void 0&&b.gone>=0){let t=h===`stuck`?Math.min(1,(A+=e)/.12):1;b.pose(Math.PI/2+(b.flat-Math.PI/2)*t,!0)}f.forEach((t,n)=>{t.t>.7?d.setXYZ(n,0,-999,0):(t.t+=e,t.vy-=14*e,t.x+=t.vx*e,t.y=Math.max(.04,t.y+t.vy*e),t.z+=t.vz*e,d.setXYZ(n,t.x,t.y,t.z))}),d.needsUpdate=!0;let a=O.length>1,p=new $t,m=0;o.visible=c.visible=a;for(let e of s)e.visible=a;if(u.visible=!1,!a)return;let g=I(O),_=h===`back`?Math.max(0,k):g,v=[0];for(let e=1;e<O.length;e++)v.push(v[e-1]+O[e].distanceTo(O[e-1]));let y=O.length-1,x=e=>{for(e=Math.max(0,Math.min(g,e));y>1&&v[y-1]>e;)y--;for(;y<O.length-1&&v[y]<e;)y++;return O[y-1].clone().lerp(O[y],(e-v[y-1])/(v[y]-v[y-1]||1))},S=(e,t,r,i,a)=>{let o=t.clone().sub(e),s=o.length()||.01,c=n.clone().cross(o).normalize();return c.y<0&&c.negate(),p.makeBasis(o.multiplyScalar(i),c.multiplyScalar(r),n).setPosition(e.add(t).multiplyScalar(.5).addScaledVector(n,a+s*0))},C=(e,n)=>{if(h===`stuck`){let r=.05+w*.1,i=U0((g-n)/2);e.x+=Math.sin(t*(9+w*40)+n*1.7)*r*i,e.z+=Math.cos(t*(8+w*37)+n*1.7)*r*i}else e.y+=Math.sin(n*2.2-t*20)*.04;return e},E=_;for(let e=s.length-1;e>=0;e--){let t=(z0[e][1]-z0[e][0])/B0*L0,n=x(E),r=x(E-t);E-=t,s[e].matrix.copy(S(C(r,E),C(n,E+t),94/B0*L0,1.08,.3+e*.01)),s[e].visible=E>0}for(;E>.1&&m<360;E-=I0){let e=x(E),t=x(E-I0),n=C(t,E-I0).clone();o.setMatrixAt(m,S(t,C(e,E),94/B0*L0,1.16,.3-Math.min(.25,m*.002))),c.setMatrixAt(m,p.makeTranslation(n.x,.015,n.z)),m++}o.count=c.count=m,o.instanceMatrix.needsUpdate=c.instanceMatrix.needsUpdate=!0,i.color.setHex(T>0?0xffb0a0:0xffffff),h===`lap`&&(u.visible=!0,u.position.copy(O[O.length-1]).addScaledVector(n,1.2),u.quaternion.setFromEuler(new un(-Math.atan(Math.SQRT1_2),r,Math.floor(t*22)*1.9,`YXZ`)),l.offset.x=(1+Math.floor(t*22)%3)/7)},pack:()=>g,load(e=0){g=e,E=!1,M.length=0,te(F0.rest),g>=F0.times&&(h=`done`)}}}var Z0={count:6,hp:30,every:3,wind:1,blows:2,away:5,slash:.55,hurt:10,odds:.45,dry:2,radius:7.6,near:1.9,spark:.85,thick:.55},Q0=6.2,$0=8.2,ev=1.7,tv=(e=0,t=0,n=0)=>new U(e,t,n),nv=e=>e*e*(3-2*e),rv=e=>Math.max(0,Math.min(1,e));function iv(e,t,n){let r=n[0]-t[0],i=t[1]-n[1],a=Math.hypot(r,i),o=r/a,s=i/a,c=[],l=[];for(let[n,r]of[[0,160],[396,160],[396,0],[0,160],[396,0],[0,0]]){let i=n-t[0],u=t[1]-r;c.push((i*o+u*s)/a,(-i*s+u*o)/a,0),l.push(n/396,1-(e+r)/320)}let u=new Ar;return u.setAttribute(`position`,new W(c,3)),u.setAttribute(`uv`,new W(l,2)),u}function av(e,t,n,r){let i=[],a=0,o=0,s=null,c=[],l=[iv(0,[14,78],[372,88]),iv(160,[96,100],[366,152])],u=[],d=[],f=vu(q.m_zampa),p=Z0.radius,m=new Xi(p-.05,p+.07,60,1,Math.PI,Math.PI),h=new gr(new Float32Array(288).fill(-999),3),g=Array.from({length:96},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,t:9})),_=0,v=new Ii(new Ar().setAttribute(`position`,h),new ji({color:0xffc860,size:4,sizeAttenuation:!1,transparent:!0,blending:2,depthWrite:!1}));v.frustumCulled=!1,t.add(v);let y=new Yi(1.6,1.6),b=()=>{let e=vu(q.scintille);e.repeat.set(1/7,1);let n=new G(y,new Hr({map:e,transparent:!0,depthWrite:!1,side:2}));return n.renderOrder=7,n.visible=!1,n.frustumCulled=!1,t.add(n),n},x=(e,t,n,r)=>{let[i,a]=K1(e,t,r);return tv(i,n,a)},S=(e,t,n,i=0)=>x(e.f,-Math.cos(t)*p,Math.max(.12,Math.min(r-1.2,e.q.y+e.up*Math.sin(t)*p))+i,n),C=(e,t)=>{let n=m.clone(),i=n.getAttribute(`position`);for(let n=0;n<i.count;n++){let a=Math.hypot(i.getX(n),i.getY(n))>p?.06:-.06;i.setY(n,t>0?Math.min(r-1.2-e+a,-i.getY(n)):Math.max(.12-e-a,i.getY(n)))}return n},w=(e,t)=>{e.up=t,e.trail.geometry.dispose(),e.trail.geometry=C(e.q.y,t)};function T(t,n=Z0.hp,r=!1){let a=Y.findIndex(e=>Math.abs(e.nx-t.n[0])+Math.abs(e.nz-t.n[2])<1e-6),o=G1(a,t.x,t.z),s=Y[a],c=x(a,o,0,.012);u[a]??=new Hr({map:f,alphaTest:.5,side:2}),d[a]??=new Hr({color:0xff8a30,side:2,transparent:!0,blending:2,depthWrite:!1});let p=l.map(t=>{let n=new G(t,u[a]);return n.matrixAutoUpdate=!1,n.frustumCulled=!1,e[a].add(n),n}),m=new G(C(t.y,1),d[a]);m.position.copy(x(a,0,t.y,.03)),m.rotation.y=s.a,m.renderOrder=.5,e[a].add(m);let h={q:t,f:a,u:o,hp:n,phase:r?`on`:`out`,t:0,blow:0,up:1,dir:o>0?-1:1,a:o>0?Math.PI:0,tight:0,hit:0,parts:p,bang:b(),fade:9,trail:m,tip:tv(),peg:{id:`zampa.`+t.id,x:c.x,y:t.y+t.h*.56,z:c.z,n:[s.nx,s.nz],t:[s.tx,s.tz],r:.62}};return i.push(h),h}let E=e=>{i.splice(i.indexOf(e),1);for(let t of e.parts)t.removeFromParent();e.trail.removeFromParent(),e.trail.geometry.dispose(),e.bang.removeFromParent(),e.bang.material.map.dispose(),e.bang.material.dispose()},D=e=>x(e.f,e.u,e.q.y+e.q.h*.5,.1);function O(e,t,n=1){let i=D(e),a=Y[e.f],o=t.clone().sub(i),s=Math.max(.01,o.length()),c=Q0*Math.max(.05,n),l=$0*Math.max(.05,n),u=Math.max(-c,Math.min(c,(c*c-l*l+s*s)/(2*s))),d=Math.sqrt(Math.max(0,c*c-u*u)),f=o.clone().divideScalar(s),p=i.clone().addScaledVector(f,u),m=p;for(let e=1;e>-1.6;e-=.1){let t=tv(a.nx*.55,e,a.nz*.55);if(t.addScaledVector(f,-t.dot(f)).normalize(),m=p.clone().addScaledVector(t,d),m.y<r-ev)break}return{base:i,elbow:m,end:m.clone().add(t.clone().sub(m).setLength(l))}}function k(e,t,n,r){let i=Y[t];for(let t=0;t<n;t++){let t=r*(1+Math.random()*5)+(Math.random()-.5)*2,n=.5+Math.random()*3;Object.assign(g[_=(_+1)%96],{x:e.x,y:e.y,z:e.z,vx:i.tx*t+i.nx*n,vz:i.tz*t+i.nz*n,vy:Math.random()*4.5,t:Math.random()*.25})}}return{get all(){return i},get count(){return a},get away(){return s?.wait??0},opened(e){return a||e===n?!1:o<Z0.dry&&Math.random()>Z0.odds?(o++,!1):(o=0,a=1,T(e),!0)},pegs:()=>i.filter(e=>e.phase===`on`||e.phase===`out`).map(e=>e.peg),crush(e,t,n){let r=i.find(t=>t.peg.id===e);if(!r||r.phase===`die`||r.phase===`back`)return!1;r.tight=t;let a=Math.floor(r.hp/5);return r.hp-=n,Math.floor(r.hp/5)!==a&&(r.hit=.12),r.hp>.01?!1:(r.hp=0,r.phase=`die`,r.t=0,!0)},leave(){for(let e of i)e.phase!==`die`&&(e.phase=`die`,e.t=0);a=Z0.count,s=null},tick(e,t,r,o){if(s&&(s.wait-=e)<=0){let e=c.filter(e=>e.gone>.8&&e!==n),t=e.filter(e=>e.id!==s.from),r=t.length?t:e,i=r[Math.floor(Math.random()*r.length)];if(i){let{hp:e,fresh:t}=s;s=null,t&&a++,T(i,e),o(i,t)}}for(let n of[...i]){let i=n.tight>.3;if(n.hit-=e,n.tight=Math.max(0,n.tight-e*4),n.phase===`die`){(n.t+=e)>.9&&(E(n),a<Z0.count&&(s={wait:Z0.away,hp:Z0.hp,fresh:!0,from:n.q.id}));continue}if(n.phase===`back`){(n.t+=e)>.9&&(E(n),s={wait:Z0.away,hp:n.hp,fresh:!1,from:n.q.id});continue}if(i){n.t=Math.min(n.t,Z0.every-Z0.wind-Z0.slash),n.a=n.dir>0?0:Math.PI;continue}let o=n.t;if(n.t+=e,n.blow>=Z0.blows){n.t>.6&&(n.phase=`back`,n.t=0);continue}if(n.phase===`out`){n.t>.8&&(n.phase=`on`,n.t=0);continue}n.up>0&&n.blow===1&&n.t>.3&&w(n,-1);let c=Z0.every-Z0.slash;if(n.t<=c)continue;let l=rv((o-c)/Z0.slash),u=rv((n.t-c)/Z0.slash),d=e=>n.dir>0?Math.PI*nv(e):Math.PI*(1-nv(e)),f=Math.max(1,Math.ceil(Math.abs(d(u)-d(l))*p/.5)),m=Array.from({length:f},(e,t)=>{let r=S(n,d(l+(u-l)*(t+1)/f),.15);return{tip:r,...O(n,r)}});n.a=d(u),n.fade=0,k(m[f-1].tip,n.f,Math.ceil(e*50),-n.dir);let h=tv(),g=e=>e.addScaledVector(t,-e.dot(t)).length(),_=(e,n,r)=>{let i=r.clone().sub(n),a=e.clone().sub(n);return i.addScaledVector(t,-i.dot(t)),a.addScaledVector(t,-a.dot(t)),a.addScaledVector(i,-rv(a.dot(i)/(i.lengthSq()||1))).length()};r((e,t,r)=>{let i=W1(n.f,e,r);if(i<-.1||i>Z0.near||(n.up>0?t<n.q.y+n.q.h+.3:t>n.q.y-.1))return``;let a=h.set(e,t,r);return m.some(e=>g(e.tip.clone().sub(a))<Z0.spark)?`punta`:m.some(e=>_(a,e.elbow,e.end)<Z0.thick||_(a,e.base,e.elbow)<Z0.thick*1.6)?`zampa`:``},n,n.dir),n.t>=Z0.every&&(n.t=0,n.blow++,n.dir=-n.dir)}},draw(e,t,n,a){g.forEach((t,n)=>{t.t>.7?h.setXYZ(n,0,-999,0):(t.t+=e,t.vy-=14*e,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,h.setXYZ(n,t.x,t.y,t.z))}),h.needsUpdate=!0;for(let o of i){let i=Y[o.f],s=Z0.every-Z0.wind-Z0.slash,c=Z0.every-Z0.slash,l=o.phase===`on`?nv(rv((o.t-s)/(Z0.wind*.8))):0,u=o.t>c&&o.phase===`on`,d=Math.sin(t*2.2+o.q.y)*.25,f=o.tight*.16+(l>.9?.05:0),p=D(o),m=S(o,o.a,1.5+l*1.6,.5+d-o.up*l*2.6),h=o.phase===`out`?nv(rv(o.t/.8)):o.phase===`die`||o.phase===`back`?1-nv(rv((o.t-.15)/.7)):1;l&&m.addScaledVector(tv(i.tx,0,i.tz),(o.a<1?-1:1)*-.6*l),m.y=Math.max(.3,Math.min(m.y,r-1.2));let g=u?S(o,o.a,.15):m;u||o.phase===`out`&&o.t<.05?o.tip.copy(g):o.tip.lerp(g,Math.min(1,e*7));let _=o.tip.clone().lerp(p,1-h);f&&_.add(tv(Math.sin(t*61)*f,Math.sin(t*73)*f,Math.cos(t*67)*f));let{elbow:v,end:y}=O(o,_,h),b=(e,t,r,i,a)=>{let o=r.clone().sub(t),s=o.length()||.01,c=n.clone().cross(o).normalize();c.dot(i.clone().sub(t))>0&&c.negate(),c.multiplyScalar(s);let l=n.clone(),u=t.clone().addScaledVector(n,a);e.matrix.makeBasis(o,c,l).setPosition(u)};b(o.parts[0],p,v,y,.9),b(o.parts[1],v,y,p,1);for(let e of o.parts)e.visible=h>.02;u||(o.fade+=e);let x=u?1+Math.floor(t*22)%3:3+Math.floor(o.fade*12);(o.bang.visible=u||x<7&&o.fade<9)&&(u&&o.bang.position.copy(y).addScaledVector(n,1.3),o.bang.quaternion.setFromEuler(new un(-Math.atan(Math.SQRT1_2),a,u?Math.floor(t*22)*1.9:0,`YXZ`)),o.bang.material.map.offset.x=x/7);let C=u?rv((o.dir>0?o.a:Math.PI-o.a)/Math.PI):0;if(u){let e=Math.round(C*60)*6;o.trail.geometry.setDrawRange(o.dir>0?0:360-e,e)}o.trail.visible=u||o.phase===`on`&&o.t<.25}for(let e of Y.keys())if(u[e]){let t=i.filter(t=>t.f===e);u[e].color.setHex(t.some(e=>e.hit>0)?0xffb0a0:0xffffff)}},pack:()=>({n:a,dry:o,on:s&&!s.fresh?[[``,Math.ceil(s.hp)]]:i.filter(e=>e.phase!==`die`).map(e=>[e.phase===`back`?``:e.q.id,Math.ceil(e.hp)])}),load(e,t){for(let e of[...i])E(e);s=null,c=t,a=e?.n??0,o=e?.dry??0;let n=e?.on??[];if(n.length>1&&(a-=n.length-1),n.length){let[e,r]=n[0],i=t.find(t=>t.id===e);i&&i.gone>=0?T(i,r,!0):s={wait:Z0.away,hp:r,fresh:!1,from:e}}else a&&a<Z0.count&&(s={wait:Z0.away,hp:Z0.hp,fresh:!0,from:``})}}}var ov=[{title:`Ospedale, sotterraneo`,deep:!0,tall:60,door:{name:`fogne`,f:4,u:1.175,to:[`citta`,`ospedale-fogne`]},neon:[[4,3.525,2],[0,-3.525,1],[2,-1.175,1]]},{title:`Ospedale, piano terra`,grate:{f:2,u:3},door:{name:`est`,f:1,u:0,to:[`citta`,`ospedale-est`]},neon:[[1,3.4,1],[1,-4,0],[0,3,1],[2,-1,1],[3,6.2,1],[4,-3.5,2],[4,4,0],[5,1,1]]},{title:`Ospedale, primo piano`,grate:{f:5,u:-4},door:{name:`tetto`,f:0,u:-2.4,to:[`citta`,`ospedale-tetto`]},neon:[[0,3.6,1],[0,-5,1],[1,2,0],[2,0,2],[3,4,1],[4,0,1],[5,1.5,1],[5,-6,0]]}],sv={f:0,u:1.175},cv=e=>ov[e].tall??6.7,lv=e=>`ospedale-${e}`,uv=.72,dv=.46,fv=3,pv=()=>({p:[],uv:[]}),mv=(e,t,n)=>{for(let r of[0,1,2,0,2,3])e.p.push(...t[r]),e.uv.push(...n[r])},hv=(e,t)=>{let n=new Ar;return n.setAttribute(`position`,new W(e.p,3)),n.setAttribute(`uv`,new W(e.uv,2)),e.c&&n.setAttribute(`color`,new W(e.c,3)),n.computeVertexNormals(),new G(n,t)},gv=(e,t,n={})=>new ca({map:e,color:t,roughness:1,metalness:0,side:2,...n}),_v=(e,t)=>{let n=Math.sin(e*91.7+t*47.3)*43758.5;return n-Math.floor(n)};function vv(e){let t=ov[e],r=cv(e),i=ov[e-1],a=ov[e+1],o=new On,s=[...t.up?[{...t.up,above:!1}]:[],...i?.up?[{...i.up,above:!0}]:[]],c=t0(s,r),l=[],u=(e,t,n,r)=>{let[i,a]=K1(e,t,n);return[i,r,a]},d=Y.map(e=>{let t=new On,n={mats:[],o:1,n:[e.nx,e.nz]};return o.add(t),l.push(n),{add(e){return e.traverse(e=>{let t=e.material;t&&!n.mats.includes(t)&&n.mats.push(t)}),t.add(e),e}}}),f=vu(t.deep?q.o_pietra:q.o_muro,!0),p=vu(t.deep?q.o_pietra:q.o_alto,!0),m=[0xb4b2b8,0xffffff,0xe2eaf6][e],h=bv();Y.forEach((e,i)=>{let a=pv(),o=pv(),s=pv(),c=Math.max(2,Math.round((r-.7)/fv)),l=t.deep?(r-.7)/c:fv;for(let e=0;e<4;e++)for(let n=0;n<c;n++){let r=e*4-8,s=e=>e?[[1,0],[0,0],[0,1],[1,1]]:[[0,0],[1,0],[1,1],[0,1]],c=(e+i+n)%2>0,d=(i*2+1)/4;mv(n?o:a,[u(i,r,0,n*l),u(i,r+4,0,n*l),u(i,r+4,0,(n+1)*l),u(i,r,0,(n+1)*l)],s(c).map(([e,r])=>[t.deep||!n?e:e+(c?d:-d),r]))}for(let[e,t,n,a]of[[.09,r-.7,.09,r],[.09,r,-.45,r],[0,r-.7,.09,r-.7]]){let r=8-e/Math.sqrt(3),o=8-n/Math.sqrt(3);mv(s,[u(i,-r,e,t),u(i,r,e,t),u(i,o,n,a),u(i,-o,n,a)],[[0,0],[8,0],[8,.35],[0,.35]])}p.wrapS=n;for(let[e,n,r]of[[a,f,m],[o,p,m],[s,h,t.deep?4999760:7370607]])d[i].add(hv(e,gv(n,r)))});let g=pv(),_=[];n0(s,(t,n)=>{let r=t.reduce((e,t)=>e+t[0],0)/t.length,i=t.reduce((e,t)=>e+t[1],0)/t.length,a=Math.floor(r/4),o=Math.floor(i/4),s=Math.floor(_v(a+e*13,o+5)*4),c=([e,t])=>{let n=e/4-a,r=t/4-o;return s&1&&([n,r]=[r,n]),s&2&&(n=1-n,r=1-r),[n,r]};for(let e=1;e+1<t.length;e++)for(let r of[t[0],t[e+1],t[e]]){g.p.push(r[0],n,r[1]),g.uv.push(...c(r));let e=Math.min(...Y.map((e,t)=>W1(t,r[0],r[1]))),t=.5+.5*Math.min(1,e/1.6);_.push(t,t,t)}}),g.c=_,o.add(hv(g,gv(vu(t.deep?q.o_cemento:q.o_pav,!0),t.deep?0xffffff:0xb9bdb4,{vertexColors:!0})));let v=pv();Y.forEach((e,t)=>mv(v,[u(t,-8,0,-.75),u(t,8,0,-.75),u(t,8,0,0),u(t,-8,0,0)],[[0,0],[8,0],[8,.37],[0,.37]])),o.add(hv(v,gv(h,6052446)));for(let{f:e,lo:n,above:r}of s){let i=pv(),a=pv(),s=r?-ku:0,c=r?15:0,d=r?s+(c+1)*J1-.5:0,f=n-8;for(let t=c;t<24;t++){let o=n-t/3,c=n-(t+1)/3,l=s+(t+1)*J1;mv(i,[u(e,c,q1,l),u(e,o,q1,l),u(e,o,0,l),u(e,c,0,l)],[[c/2,0],[o/2,0],[o/2,.66],[c/2,.66]]),mv(a,[u(e,o,q1,l-J1),u(e,o,0,l-J1),u(e,o,0,l),u(e,o,q1,l)],[[0,0],[.66,0],[.66,.14],[0,.14]]),mv(a,[u(e,c,q1,d),u(e,o,q1,d),u(e,o,q1,l),u(e,c,q1,l)],[[c/2,d/2],[o/2,d/2],[o/2,l/2],[c/2,l/2]]),r&&mv(a,[u(e,c,0,l),u(e,o,0,l),u(e,o,0,0),u(e,c,0,0)],[[c/2,l/2],[o/2,l/2],[o/2,0],[c/2,0]])}r?mv(a,[u(e,f+3,0,d),u(e,f+3,q1,d),u(e,f+3,q1,0),u(e,f+3,0,0)],[[0,d/2],[.66,d/2],[.66,0],[0,0]]):mv(a,[u(e,f,0,0),u(e,f,q1,0),u(e,f,q1,ku),u(e,f,0,ku)],[[0,0],[.66,0],[.66,ku/2],[0,ku/2]]);let p=gv(h,t.deep?9732716:0xa9aca2),m=gv(h,t.deep?7233874:8225401);if(o.add(hv(i,p),hv(a,m)),r){let t=new ca({color:6122082,roughness:.7,metalness:.3}),n=Y[e].a,r=(r,i,a,s,c,l)=>{let u=new G(new Ui(s,c,l),t),[d,f]=K1(e,r,i);u.position.set(d,a,f),u.rotation.y=n,o.add(u)};for(let e of[.02,.1])r(f+1.5,q1+.04,e,3.1,.05,.06);for(let e of[.02,.1])r(f+3+.04,q1/2,e,.06,.05,q1)}r||l.push({mats:[p,m],o:1,n:[Y[e].nx,Y[e].nz],low:.28})}let y=({f:e,u:t},n)=>{let r=new On,i=new ca({color:0x9aa0a2,roughness:.5,metalness:.4}),[a,o]=K1(e,t,0),s=(e,t,n,a)=>{let o=new G(new Ui(n,.05,a),i);o.position.set(e,.02,t),r.add(o)};s(0,dv,.7999999999999999,.07),s(0,.03,.7999999999999999,.06);for(let e of[-1,1])s(e*uv/2,dv/2,.07,dv);for(let e=1;e<5;e++)s(-.36+uv*e/5,dv/2,.045,dv);let c=new G(new Yi(uv,dv).rotateX(-Math.PI/2),new Hr({color:131587,side:2}));return c.position.set(0,.004,dv/2),r.add(c),r.position.set(a,n,o),r.rotation.y=Y[e].a,r};t.grate&&o.add(y(t.grate,0)),a?.grate&&d[a.grate.f].add(y(a.grate,r-.2));let{door:b}=t,x=Y[b.f],[S,C]=K1(b.f,b.u,0),w=vu(q.c_osp_porta);w.repeat.set(.335,.665),w.offset.set(.335,.005);let T=new G(new Yi(1.4,2.05),gv(w,t.deep?0x9a8f88:0xffffff));T.position.set(S+x.nx*.03,1.025,C+x.nz*.03),T.rotation.y=x.a,d[b.f].add(T);let E=[{name:b.name,x:S,y:0,z:C,nx:x.nx,ny:0,nz:x.nz,w:1.4,h:2.05,card:!1,to:b.to}],D,O,k,A,j,M,N=[];if(t.deep){let e=new Set(t.neon.map(([e,t])=>`${e}.${Math.round(t/r0.across+(r0.cols-1)/2)}.1`)),n=[5,2,a0(r)-1],i=D=o0(d,r,(t,n,r)=>t===sv.f&&i0(n)===sv.u||t===b.f&&i0(n)===b.u&&r===0||e.has(`${t}.${n}.${r}`));k=u0(d,r);let a=i.find(e=>e.id===n.join(`.`));N.push(d0(a)),A=a,j=av(d,o,a,r),f0(a,d[n[0]]);let s=p0(0,0);o.add(s.o),O=s.plate}if(e===1){let e=[[b.f,b.u-.7,b.u+.7],[sv.f,sv.u-1.2,sv.u+1.2]],t=(t,n,r)=>e.some(([e,i,a])=>e===t&&n<a&&r>i);D=v0(d,t),k=y0(d,t),M=X0(o,D)}let P=m0(sv.f,sv.u,a?r:0,e?cv(e-1):0,d[sv.f],o),F=[],I=Sv(),L=new Ui(1.5,.1,.12),ee=new Ui(1.3,.07,.07);for(let[e,n,r]of t.neon){let i=Y[e],a=new On,o=(e,t,n)=>(e.position.set(0,t,n),a.add(e),e),[s,c]=K1(e,n,0);a.position.set(s,2.85,c),a.rotation.y=i.a;let l=o(new G(L,new ca({color:5857628,roughness:.8})),.07,.07);if(l.rotation.z=0,o(new G(ee,new ca({color:7173743,roughness:.6})),0,.09),r||(a.rotation.z=0,l.parent.children.forEach(e=>{e.rotation.z=-.07})),r){let i=o(new G(ee,new Hr({color:t.deep?0xffe2ae:0xe6fff0})),0,.095);i.scale.setScalar(1.05);let a=o(new G(new Yi(4.4,3),new Hr({map:I,color:t.deep?5915422:3955784,transparent:!0,depthWrite:!1,blending:2})),0,.03);a.userData.glow=!0;let[l,u]=K1(e,n,.8);F.push({x:s,y:.9,z:c,r:2.6,lx:l,ly:2.3,lz:u,power:r===2?15:19,off:!1,lit:[i,a],color:t.deep?0xffcf90:0xd2ffe0,wall:!0,flick:r===2})}d[e].add(a)}o.add(new Na(0xaebfb8,2303532,t.deep?1.15:.8));let te=new Xa(0xc4d6e8,t.deep?.5:.75);o.add(te,te.target);let ne=n=>{let i=e=>({nx:Y[e].nx,ny:0,nz:Y[e].nz});if(t.grate&&n.ny&&Math.abs(n.y)<.01){let{f:r,u:a}=t.grate,o=W1(r,n.x,n.z);if(Math.abs(G1(r,n.x,n.z)-a)<uv/2&&o>0&&o<dv){let[t,n]=K1(r,a,.012);return{to:lv(e-1),dy:cv(e-1),grate:!0,e:{x:t,y:cv(e-1)-2.1,z:n,...i(r)}}}}if(a?.grate&&!n.ny&&n.y>r-1.35){let{f:t,u:i}=a.grate;if(W1(t,n.x,n.z)<.1&&Math.abs(G1(t,n.x,n.z)-i)<.9){let[n,a]=K1(t,i,.76);return{to:lv(e+1),dy:-r,grate:!0,e:{x:n,y:0,z:a,nx:0,ny:1,nz:0}}}}let o=re(n.x,n.y,n.z);return o&&{...o,grate:!1,e:{x:n.x,y:c.high(n.x,n.z)+o.dy,z:n.z,nx:0,ny:1,nz:0}}},R=(e,t,n)=>{let r=e.lo-G1(e.f,t,n);return W1(e.f,t,n)<1.3333333333333333&&r>=5&&r<8};function re(t,n,r){for(let i of s)if(R(i,t,r)){if(!i.above&&n>6.7-.6)return{to:lv(e+1),dy:-ku};if(i.above&&n<-1.2)return{to:lv(e-1),dy:ku}}return null}let z=bh(1,1);z.hex=c;let B=[`sotterraneo`,`piano terra`,`primo piano`][e];return{map:z,G:o,doors:E,lamps:F,items:[],solids:l,tall:r,props:N,tears:D,peg:k,nest:A,arms:j,tail:M,plate:O,lift:P,zone:()=>B,sector:e=>Math.floor((e+15)/10),sun:te,pass:ne,climb:re,part(e){let t=(e.v[0][0]+e.v[2][0])/2,n=(e.v[0][2]+e.v[2][2])/2,r=Y.findIndex(t=>Math.hypot(t.nx-e.n[0],t.nz-e.n[2])<.01);if(e.n[1]||r<0||W1(r,t,n)>.1||e.v[0][1]<-.01)return;let i=G1(r,t,n)<0?0:1,a=Math.floor((e.v[0][1]+e.v[2][1])/2/12);e.part=`m${r}|${i}|${a}`,e.sort=[a,(6-r)%6,i]},view(e,t,n){let r=Y.map((n,r)=>W1(r,e,t)),i=r.indexOf(Math.min(...r)),a=Y.findIndex(e=>Math.abs(Math.sin((e.a-n)/2))<.1);return r[i]<7&&(a<0||r[i]<r[a]-.6)?Y[i].a:n}}}var yv=null;function bv(){if(yv)return yv;let e=document.createElement(`canvas`);return e.width=e.height=128,e.getContext(`2d`).drawImage(q.slabs,4,4,120,120,0,0,128,128),yv=vu(e,!0)}var xv=null;function Sv(){if(xv)return xv;let e=document.createElement(`canvas`);e.width=64,e.height=44;let t=e.getContext(`2d`);for(let e=0;e<44;e++)for(let n=0;n<64;n++){let r=Math.max(0,1-Math.hypot((n-31.5)/32,(e-21.5)/22)),i=Math.round(255*Math.floor(r*r*10)/10);t.fillStyle=`rgb(${i},${i},${i})`,t.fillRect(n,e,1,1)}return xv=vu(e)}var Cv=[`o_muro`,`o_alto`,`o_pav`,`o_pietra`,`o_cemento`,`o_ferro`,`o_paletto`,`o_vaso`,`o_porta`,`m_coda`,`c_osp_porta`,`c_tessera`,`c_oggetti`,`m_zampa`,`scintille`],wv=Object.fromEntries(ov.map((e,t)=>[lv(t),{title:e.title,images:Cv,keep:!0,near:[t-1,t+1].filter(e=>ov[e]).map(lv),build:()=>vv(t)}])),Tv=64,Ev=12,Dv=6,Ov=18,kv=3,Av={},jv={},Mv=(e,t,n)=>e[t]??=n(),Nv=e=>Mv(jv,e,()=>vu(q[e],!0)),Pv=e=>Mv(Av,e,()=>{let t=q[e],n=document.createElement(`canvas`);n.width=t.width,n.height=t.height;let r=n.getContext(`2d`);r.drawImage(t,0,0);let i=r.getImageData(0,0,n.width,n.height);for(let e=0;e<i.data.length;e+=4){let[t,,n]=i.data.slice(e,e+3);t>125&&t-n>62||(i.data[e]=i.data[e+1]=i.data[e+2]=0)}return r.putImageData(i,0,0),vu(n,!0)}),Fv=class{G=new On;doors=[];lamps=[];items=[];solids=[{mats:[],o:1}];tall=0;props=[];zone=()=>``;order;sector=e=>e<Ev?0:e<18?1:2;map;bufs=[{}];constructor(e,t){this.map=bh(e,t)}quad(e,t,n,r){let i=this.bufs[e][t]??={p:[],uv:[]},[a,o,s,c]=r,l=[[a,o],[s,o],[s,c],[a,c]];for(let e of[0,1,2,0,2,3])i.p.push(...n[e]),i.uv.push(...l[e])}box(e,t,n,r,i,a,o,s,c=`c_tet`){let l=this.solids.push({mats:[],o:1})-1,u=i+a,d=this.map;this.bufs.push({}),this.tall=Math.max(this.tall,u);for(let i=t;i<t+r;i++)for(let t=e;t<e+n;t++)d.h[i*d.w+t]=u,d.own[i*d.w+t]=l;this.face(l,e,t+r,n,i,u,0,o),this.face(l,e+n,t+r,r,i,u,1,s),this.quad(l,c,[[e,u,t+r],[e+n,u,t+r],[e+n,u,t],[e,u,t]],[e/4,-(t+r)/4,(e+n)/4,-t/4]);let f=.14,p=(e,t,n,r)=>this.quad(l,`rim`,[[e,u+.004,r],[n,u+.004,r],[n,u+.004,t],[e,u+.004,t]],[0,0,1,1]);return p(e,t,e+n,t+f),p(e,t+r-f,e+n,t+r),p(e,t,e+f,t+r),p(e+n-f,t,e+n,t+r),l}face(e,t,n,r,i,a,o,s){let{mw:c=4,mh:l=kv}=s;for(let u=0;i+u*l<a-.001;u++)for(let d=0;d*c<r-.001;d++){let f=d*c,p=Math.min(r,f+c),m=i+u*l,h=Math.min(a,m+l),g=s.at(d,u),_=typeof g==`string`?g:g.k,v=typeof g==`string`?0:g.u,y=v+(p-f)/c*(typeof g==`string`?1:g.uw??1),b=(e,r)=>o?[t,r,n-e]:[t+e,r,n];this.quad(e,_,[b(f,m),b(p,m),b(p,h),b(f,h)],[v,0,y,(h-m)/l])}}door(e,t,n,r,i,a,o,s=!0,c=null){this.doors.push({name:e,x:t,y:n,z:r,nx:+(i===`e`),ny:+(i===`up`),nz:+(i===`s`),w:a,h:o,card:s,to:c})}prop(e,t,n,r={}){this.props.push({id:`${e}${this.props.filter(t=>t.k===e).length}`,k:e,x:t,z:n,...r})}add(e){return this.G.add(e),e}flat(e,t,n,r,i){let a=new G(new Yi(r,i).rotateX(-Math.PI/2),new ca({map:vu(e),roughness:1,metalness:0}));return a.position.set(t+r/2,0,n+i/2),this.add(a)}street(e,t,n,r){let i=3.7,a=.75,o=new ca({color:4868693,roughness:.8}),s=new On,c=(e,t,n,r,i)=>{let a=new G(new Gi(e*.8,e,t,8),o);return a.position.set(n,r,i),s.add(a),a};c(.13,.5,0,.25,0),c(.065,i,0,i/2,0),c(.045,a,n*a/2,3.64,r*a/2).rotation.set(r?Math.PI/2:0,0,n?Math.PI/2:0);let l=new G(new Ui(.42,.12,.42),o),u=new G(new Ui(.3,.07,.3),new Hr({color:0xffdc96}));l.position.set(n*a,i,r*a),u.position.set(n*a,3.6100000000000003,r*a),s.add(l,u),s.position.set(e,0,t);let d=new G(new Gi(.16,2.45*.92,3.5500000000000003,40,1,!0),new oa({transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`varying float h; varying vec3 n; void main(){ h = uv.y; vec4 q = modelViewMatrix * vec4(position, 1.0); n = normalMatrix * normal; gl_Position = projectionMatrix * q; }`,fragmentShader:`varying float h; varying vec3 n; void main(){ float k = pow(abs(normalize(n).z), 1.6); gl_FragColor = vec4(vec3(1.0, 0.72, 0.38) * k * (0.02 + 0.2 * h * h), 1.0); }`}));d.position.set(n*a,1.7950000000000002,r*a),d.renderOrder=6,s.add(d);let f={x:e+n*a,y:.9,z:t+r*a,r:2.6,lx:e+n*a,ly:2.7,lz:t+r*a,power:30,off:!1,lit:[u,d]};this.lamps.push(f),this.prop(`lampione`,e,t,{lamp:f,mesh:s})}done(){return this.bufs.forEach((e,t)=>{for(let[n,r]of Object.entries(e)){let e=new Ar;e.setAttribute(`position`,new W(r.p,3)),e.setAttribute(`uv`,new W(r.uv,2)),e.computeVertexNormals();let[i,a]=n.split(`|`),o=i.startsWith(`c_osp`)||i.startsWith(`c_con`),s=n===`rim`?new ca({color:7828604,roughness:1}):new ca({map:Nv(i),color:a?6974076:0xffffff,roughness:1,metalness:0,...o?{emissive:0xffffff,emissiveMap:Pv(i),emissiveIntensity:a?.55:1.1}:{}});this.solids[t].mats.push(s),this.G.add(new G(e,s))}}),{map:this.map,G:this.G,doors:this.doors,lamps:this.lamps,items:this.items,solids:this.solids,tall:this.tall,props:this.props,zone:this.zone,order:this.order,sector:this.sector}}},Iv=e=>({at:()=>e}),Lv=(e,t)=>({at:(n,r)=>r===0&&n===t?e+`_porta`:e}),Rv=e=>({mw:2,mh:2.4,at:()=>({k:e+`_porta`,u:.27,uw:.47})}),zv=e=>({mw:2,mh:2.4,at:()=>({k:e+`_porta`,u:.03,uw:.24})}),Bv={mw:3,mh:3,at:(e,t)=>({k:`walls`,u:(e*2+t)%3?0:1/3,uw:1/3})},Vv={mw:1,mh:1,at:()=>`c_ac`},Hv=(e,t)=>{let n=document.createElement(`canvas`);n.width=e*Tv,n.height=t*Tv;let r=n.getContext(`2d`);return r.imageSmoothingEnabled=!1,r.scale(Tv,Tv),{c:n,g:r}};function Uv(e,t,n,r,i,a,o=!0){e.save(),e.beginPath(),e.rect(n,r,i,a),e.clip();for(let s=Math.floor(r/4);s*4<r+a;s++)for(let r=Math.floor(n/4);r*4<n+i;r++){let n=o&&r%2?-1:1,i=o&&s%2?-1:1;e.save(),e.translate(r*4+2,s*4+2),e.scale(n,i),e.drawImage(q[t],-2,-2,4,4),e.restore()}e.restore()}var Wv=(e,t,n,r)=>{e.fillStyle=`rgba(8,8,22,${r})`,e.fillRect(0,0,t,n)};function Gv(e){let{c:t,g:n}=Hv(Ev,Ev);return Uv(n,`c_mar`,0,0,Ev,Ev,!1),Wv(n,Ev,Ev,.34),e?.(n),t}var Kv=(e,t,n,r,i)=>{e.fillStyle=`#5d5f6b`,e.fillRect(t,n,r,i),e.fillStyle=`rgba(0,0,0,.45)`,r<i?e.fillRect(t<1?t+r:t-.06,n,.06,i):e.fillRect(t,n<1?n+i:n-.06,r,.06)},qv=(e,t,n,r,i,a)=>{e.fillStyle=a;for(let a=0;a<r-.001;a+=1/16)for(let r=0;r<i-.001;r+=1/16){let i=Math.sin((t+a)*91.7+(n+r)*47.3)*43758.5;i-Math.floor(i)>.2&&e.fillRect(t+a,n+r,1/16,1/16)}};function Jv(e,t){let{c:n,g:r}=Hv(e?Dv:Ev,e?Ev:Dv);Uv(r,`c_asf`,0,0,Ev,Ev);let i=.16,a=(t,n,i,a,o)=>{let s=e?[t,n,i,a]:[n,t,a,i];o?qv(r,s[0],s[1],s[2],s[3],o):Kv(r,s[0],s[1],s[2],s[3])};for(let e=2.25;e<9.8;e+=1.75)a(Dv/2-.07,e,.14,.9,`rgba(176,172,160,.5)`);return t.forEach((e,t)=>{if(e)for(let e=0;e<6;e++)a(.45+e*.9,t?10.25:.35,.5,1.4,`rgba(188,184,172,.6)`)}),a(0,0,i,Ev),a(5.84,0,i,Ev),n}var Yv={ospedale(e,t,n){e.flat(Gv(e=>{e.drawImage(q.c_tombino,10.5,3.5,1,1)}),t,n,Ev,Ev),e.box(t+2,n+2,8,8,0,6,Iv(`c_osp`),Lv(`c_osp`,0)),e.box(t+4,n+3,2,2,6,2.4,zv(`c_osp`),Rv(`c_osp`)),e.box(t+7,n+7,1,1,6,1,Vv,Vv),e.box(t+3,n+8,1,1,6,1,Vv,Vv),e.door(`ospedale-est`,t+10,0,n+8,`e`,1.5,2.05,!0,[`ospedale-1`,`est`]),e.door(`ospedale-tetto`,t+6,6,n+4,`e`,1.4,2,!0,[`ospedale-2`,`tetto`]),e.door(`ospedale-fogne`,t+11,0,n+4,`up`,1.15,1.15,!0,[`ospedale-0`,`fogne`]),e.street(t+11.5,n+1.4,1,0),e.street(t+5,n+11.5,0,1),e.prop(`cestino`,t+11.4,n+6.2),e.prop(`panchina`,t+7.4,n+10.5),e.prop(`posta`,t+2,n+11.3),e.prop(`idrante`,t+11.4,n+11.4),e.prop(`bidone`,t+.8,n+10.6),e.prop(`cono`,t+10.4,n+3.1),e.prop(`cono`,t+11.5,n+5.1),e.prop(`carrozzina`,t+11,n+9.6)},condominio(e,t,n){e.flat(Gv(),t,n,Ev,Ev),e.box(t+4,n+2,4,8,0,12,Lv(`c_con`,0),Iv(`c_con`)),e.box(t+8,n+3,2,4,0,3,{at:()=>({k:`c_con`,u:.5,uw:.5}),mw:2,mh:3},Iv(`c_con`)),e.box(t+5,n+4,2,2,12,2.4,zv(`c_con`),Rv(`c_con`)),e.box(t+5,n+8,1,1,12,1,Vv,Vv),e.door(`condominio-sud`,t+6,0,n+10,`s`,1.3,2.05),e.door(`condominio-tetto`,t+7,12,n+5,`e`,1.3,2),e.street(t+.5,n+4,-1,0),e.street(t+10.5,n+11.5,0,1),e.prop(`bidone`,t+4.6,n+10.7),e.prop(`bidone`,t+3.5,n+10.9),e.prop(`cabina`,t+1.4,n+10.8),e.prop(`scooter`,t+8.9,n+8.6),e.prop(`cestino`,t+7.6,n+10.6),e.prop(`pianta`,t+8.4,n+7.5),e.prop(`poltrona`,t+11,n+8.4),e.prop(`scatola`,t+2.2,n+8.2),e.prop(`stop`,t+.6,n+11.5)},silo(e,t,n){e.flat(Gv(e=>{e.drawImage(sm(8),2,2,8,8),e.fillStyle=`rgba(8,8,22,.42)`,e.fillRect(2,2,8,8)}),t,n,Ev,Ev),e.box(t+3,n+3,6,6,0,4.5,Bv,Bv),e.door(`silo`,t+9,0,n+6,`e`,1.4,2.1,!1,[`silo`,`uscita`]);let r=new G(new Yi(1.4,2.1),new ca({map:vu(q.door),color:0xd0c0b0,roughness:1}));r.position.set(t+9.02,1.05,n+6),r.rotation.y=Math.PI/2,e.add(r),e.street(t+11.5,n+2,1,0),e.prop(`libro`,t+10.6,n+8.6),e.prop(`barile`,t+9.7,n+3.4),e.prop(`barile`,t+10.4,n+3),e.prop(`cestino`,t+6,n+10.6),e.prop(`panchina`,t+3,n+10.7),e.prop(`cabina`,t+8.4,n+10.8),e.prop(`stop`,t+11.5,n+.6),e.prop(`cono`,t+11.4,n+10.6)},basket(e,t,n){e.flat(Gv(e=>{Uv(e,`c_cam`,2,2,8,8),e.fillStyle=`rgba(8,8,22,.25)`,e.fillRect(2,2,8,8);let t=`rgba(214,206,186,.72)`,n=.08;for(let[r,i,a,o]of[[2.3,2.3,7.4,n],[2.3,9.6,7.4,n],[2.3,2.3,n,7.4],[9.62,2.3,n,7.4],[4.8,2.3,n,3.2],[7.12,2.3,n,3.2],[4.8,5.5,2.4,n]])qv(e,r,i,a,o,t);let r=(r,i,a,o,s)=>{for(let c=o;c<s;c+=.5/a/16)qv(e,Math.round((r+Math.cos(c)*a)*16)/16,Math.round((i+Math.sin(c)*a)*16)/16,n,n,t)};r(6,5.5,1.2,0,Math.PI),r(6,3.2,3.2,.05,Math.PI-.05),r(6,9.6,1.2,Math.PI,2*Math.PI)}),t,n,Ev,Ev);let r=new ca({color:5920096,roughness:.8}),i=new ca({color:0xb8401e,roughness:.7}),a=(r,i,a,o,s,c=0)=>{let l=new G(r,i);return l.position.set(t+a,o,n+s),l.rotation.x=c,e.add(l),l};a(new Gi(.08,.1,3.2,8),r,6,1.6,2.55),a(new Gi(.05,.05,.6,6),r,6,3.1,2.8,Math.PI/2),a(new Ui(1.9,1.15,.06),r,6,3.1,3.06),a(new Yi(1.9,1.15),new ca({map:vu(q.c_tabellone),color:0xc8c4d0,roughness:1}),6,3.1,3.1),a(new Zi(.27,.03,6,18),i,6,2.78,3.4,Math.PI/2);let o=new vi({color:9407110}),s=[];for(let e=0;e<10;e++)for(let t of[1,-1]){let n=e*Math.PI/5,r=n+t*Math.PI/5;s.push(Math.cos(n)*.27,0,Math.sin(n)*.27,Math.cos(r)*.17,-.42,Math.sin(r)*.17)}let c=new Ai(new Ar().setAttribute(`position`,new W(s,3)),o);c.position.set(t+6,2.77,n+3.4),e.add(c),e.map.posts.push({x:t+6,z:n+2.55,r:.12}),e.street(t+.5,n+1.4,-1,0),e.street(t+10.6,n+10.4,-1,0),e.prop(`panchina`,t+10.9,n+5,{flip:!0}),e.prop(`cestino`,t+10.9,n+7),e.prop(`panchina`,t+1,n+6,{flip:!0}),e.prop(`posta`,t+1,n+10.8),e.prop(`scooter`,t+3.4,n+11),e.prop(`bidone`,t+7.6,n+11.2)}},Xv=[[`ospedale`,`condominio`],[`silo`,`basket`]];function Zv(){let e=Xv[0].length,t=Xv.length,n=e*Ov-Dv,r=t*Ov-Dv,i=new Fv(n,r);Xv.forEach((n,r)=>n.forEach((n,a)=>{Yv[n](i,a*Ov,r*Ov);let o=a<e-1,s=r<t-1;if(o&&i.flat(Jv(!0,[r>0,s]),a*Ov+Ev,r*Ov,Dv,Ev),s&&i.flat(Jv(!1,[a>0,o]),a*Ov,r*Ov+Ev,Ev,Dv),o&&s){let{c:e,g:t}=Hv(Dv,Dv);Uv(t,`c_asf`,0,0,Dv,Dv),i.flat(e,a*Ov+Ev,r*Ov+Ev,Dv,Dv)}})),i.prop(`auto`,13.15,6.4),i.prop(`auto`,16.85,8,{tint:0xffb09a}),i.prop(`auto`,9.3,13.15,{flip:!0,tint:0xe8d8c0}),i.prop(`auto`,16.85,24),i.prop(`scooter`,12.8,27.4),i.zone=(e,t)=>{let n=Math.floor(e/Ov),r=Math.floor(t/Ov);return e-n*Ov<Ev&&t-r*Ov<Ev?Xv[r]?.[n]??`strada`:`strada`};let a=e=>{let t=Math.sin(e*127.1)*43758.5;return t-Math.floor(t)};for(let e of[0,1])for(let t=0,o=0;o<(e?r:n);t++){let s=e?r:n,c=Math.min(4*(1+Math.floor(a(t+e*50)*2)),s-o),l=15+3*Math.floor(a(t*3+7+e*31)*4),u=a(t*7+e*13)>.5?`c_osp|1`:`c_con|1`;i.face(0,e?0:o,e?o+c:0,c,0,l,e,Iv(u)),o+=c}Qv(i,n,r);let o=new Xa(9215200,.75);return o.position.set(6,20,14),i.add(o),i.add(o.target),i.done()}function Qv(e,t,n){let r=new oa({uniforms:{map:{value:vu(q.walls,!0)}},vertexShader:`varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform sampler2D map; varying vec2 v; void main(){ gl_FragColor = vec4(texture2D(map, vec2(fract(v.x) / 3.0, v.y)).rgb * 0.42 * smoothstep(0.0, 1.0, v.y), 1.0); }`});for(let[i,a,o,s]of[[t,t/2,n,0],[n,t,n/2,Math.PI/2]]){let t=new Yi(i,3),n=t.getAttribute(`uv`);for(let e=0;e<4;e++)n.setX(e,n.getX(e)*i/3);let c=new G(t,r);c.position.set(a,-1.5,o),c.rotation.y=s,e.add(c)}}var $v={citta:{title:`Superficie`,keep:!0,images:[`c_osp`,`c_osp_porta`,`c_con`,`c_con_porta`,`c_asf`,`c_mar`,`c_tet`,`c_cam`,`c_tombino`,`c_ac`,`c_tabellone`,`c_tessera`,`c_oggetti`,`c_auto`,`c_libro`],build:Zv},...wv},ey=.3,ty=e=>e.r??ey,ny=(e,t)=>!e.ny&&Math.abs(e.nx-t.n[0])+Math.abs(e.nz-t.n[1])<1e-6,ry=(e,t)=>[(e.x-t.x)*t.t[0]+(e.z-t.z)*t.t[1],e.y-t.y],iy=(e,t)=>Math.hypot(...ry(e,t)),ay=(e,t,n,r)=>{e.x+=t.t[0]*n,e.z+=t.t[1]*n,e.y+=r};function oy(e,t){let n=new Map;for(let r of e)if(!r.ny){let e=t(r);e&&iy(r,e)<1.3&&n.set(e.id,e)}return[...n.values()]}function sy(e,t){for(let n of t)if(ny(e,n)){let[t,r]=ry(e,n),i=Math.hypot(t,r),a=ty(n);i<a&&i>1e-4&&ay(e,n,t/i*a-t,r/i*a-r)}}function cy(e,t,n){let r=n.find(n=>ny(e,n)&&ny(t,n)&&iy(e,n)<ty(n));if(!r)return;let i=ty(r),[a,o]=ry(t,r),[s,c]=ry(e,r),l=s-a,u=c-o,d=Math.hypot(l,u);sy(e,n);let[f,p]=ry(e,r);if(d<1e-4||(f-a)*l+(p-o)*u>d*d*.5)return;let m=l*-p+u*f>=0?1:-1;ay(e,r,-p/i*m*d*.8,f/i*m*d*.8),sy(e,n)}function ly(e,t){for(let n=e.length-1;n>0;n--){let r=e[n-1],i=e[n];if(r.ny||i.ny||r.nx!==i.nx||r.nz!==i.nz||Nd(r,i)<.3)continue;let a={...Md(r),x:(r.x+i.x)/2,y:(r.y+i.y)/2,z:(r.z+i.z)/2};t.some(e=>ny(a,e)&&iy(a,e)<ty(e)+1)&&e.splice(n,0,a)}}function uy(e,t){let n=0;if(t.spread){let r=null;for(let i of e){let e=t.spread(i),a=e&&Math.atan2(e[1],e[0]);a!==null&&r!==null&&(n+=Math.atan2(Math.sin(a-r),Math.cos(a-r))),r=a}return n}let r=e=>ny(e,t)&&iy(e,t)<ty(t)+(t.r?.45:.21),i=e=>{let[n,r]=ry(e,t);return Math.atan2(r,n)};for(let t=1;t<e.length;t++)if(r(e[t-1])&&r(e[t])){let r=i(e[t])-i(e[t-1]);n+=Math.atan2(Math.sin(r),Math.cos(r))}return n}var dy=(e,t)=>t.find(t=>Math.abs(uy(e,t))>=gf)??null;function fy(e,t){e.reverse();let n=e.findIndex(e=>ny(e,t)&&iy(e,t)<.6);n>=0&&(e.length=Math.max(1,n)),e.length===1&&e.push(Md(e[0])),e.reverse()}function py(e,t){let n=-Math.sign(uy(e,t));fy(e,t),e.reverse();let[r,i]=ry(e[e.length-1],t),a=Math.atan2(i,r);for(let r=0;r<=17;r++){let i=a+n*r*.52,o={x:t.x,y:t.y,z:t.z,nx:t.n[0],ny:0,nz:t.n[1]};ay(o,t,Math.cos(i)*ey,Math.sin(i)*ey),e.push(o)}return e.reverse(),{p:t,tight:0}}function my(e,t,n){t||e.reverse();let r=e.findIndex(e=>ny(e,n)&&iy(e,n)<ty(n)+.45);r>=0&&(e.length=r+1),e.push({x:n.x,y:n.y,z:n.z,nx:n.n[0],ny:0,nz:n.n[1]}),t||e.reverse()}function hy(e,t,n){t||e.reverse();let r=e[e.length-1],i=Md(r);for(r.x=n.x,r.y=n.y,r.z=n.z;e.length>2&&Nd(r,e[e.length-2])<.25;)e.splice(e.length-2,1);Nd(r,e[e.length-2])>.3&&Nd(r,i)>.02&&e.splice(e.length-1,0,i),t||e.reverse()}var gy=(e,t)=>ny(e,t)&&iy(e,t)<ty(t)+.45,_y=Math.PI/4,vy=Math.atan(Math.SQRT1_2),yy=new U,by=_y,xy=0,Sy=0,Cy=e=>{by=e,xy=Math.sin(e),Sy=Math.cos(e),yy.set(xy*Math.cos(vy),Math.sin(vy),Sy*Math.cos(vy))};Cy(_y);var wy=e=>Math.atan2(Math.sin(e),Math.cos(e)),Ty=e=>e.replace(`-`,`, `),Ey=document.createElement(`div`);Ey.style.cssText=`position:fixed;inset:0;background:#050406;opacity:0;pointer-events:none;transition:opacity .28s;z-index:3`,document.body.append(Ey);var Dy=e=>new Promise(t=>setTimeout(t,e));function Oy({scene:e,camera:t,renderer:n,CFG:r,hero:i,body:a,lure:o,maw:s,book:c,say:l,toSilo:u}){let d=rg(e,l),f={},p=null,m=null,h=0,g=0,_=!0,v=null,y=t=>{let n=Jg();e.add(n.mesh),pe.push({...t,c:n})},b,x=null,S=``,C=null,w=0,T=!1,E=null,D=0,O=0,k=[`fermo`,0],A=null,j=null,M=null,N=!1,P=!1,F=null,I=[!1,!1],L=null,ee=!1,te=1,ne={x:0,y:0,z:0},R=null,re=``,z=_y,B=_y,ie=null,ae=0,oe=[{x:0,z:0},{x:0,z:0}],se=fh(),ce=new U,le={},ue=new Fn,de=Array.from({length:6},()=>{let t=new qa(0xffb060,0,6.2,1.2);return t.visible=!1,e.add(t),t}),fe=[],pe=[],me=(e,t,n)=>!!x?.lamps.some(r=>!r.off&&Math.hypot(e-r.x,t-r.y,n-r.z)<r.r),he=()=>(x?.lamps??[]).filter(e=>!e.off).map(e=>({x:e.x,y:e.y,z:e.z,r:e.r,sees:()=>!0,depth:t=>e.r-Math.hypot(t.x-e.x,Math.max(0,t.y-e.y),t.z-e.z)})),ge=0,_e=``,ve=!1,ye=0,be=0,xe=(e,t,n=0)=>{let r=x.lift,i=e-r.x,a=t-r.z;return Math.abs(i*r.t[0]+a*r.t[1])<r.hw+n&&Math.abs(i*r.n[0]+a*r.n[1])<r.hd+n},Se=()=>({...d.pack(),...x?.tears?{t:x.tears.filter(e=>e.hp<e.hpMax).map(e=>[e.id,e.gone<0?Math.ceil(e.hp):e.side===-1?-1:0])}:{},...x?.lift?.deep?{lift:ve}:{},...x?.arms?{a:x.arms.pack()}:{},...x?.tail?{c:x.tail.pack()}:{}}),Ce=(e,t,n)=>{let r=d.floor(e,t,n),i=A0(x?.tears,e,t,n),a=x?.lift;return Math.max(r,i?i.top:0,a&&a.y>0&&n>=a.y-.3&&xe(e,t)?a.y:0)},we=e=>e.card&&!Ug(e.name);function Te(){if(x){f[S]=Se(),d.clear(),v?.dispose(),v=null,p=null,M=null,m=null,s.draw(null,yy,by,0,1,ue),xf(null),e.remove(x.G);for(let{s:t}of fe)e.remove(t.mesh),t.mesh.material.dispose(),t.mesh.geometry.dispose();for(let{c:t}of pe)e.remove(t.mesh);fe=[],pe=[],$v[S].keep||x.G.traverse(e=>{let t=e;t.geometry?.dispose(),t.material?.dispose?.()}),x=null}}async function Ee(e,t){if(T)return;if(T=!0,Ey.style.opacity=`1`,await Dy(300),e===`silo`){Ae(),u(),T=!1,Ey.style.opacity=`0`;return}await _u($v[e].images.filter(e=>!q[e])),Te(),_e&&=(delete f[_e],delete le[_e],``);for(let t of $v[e].near??[])le[t]??=$v[t].build();V(e);let n=typeof t==`string`?null:t,r=n?{...n,nx:0,ny:0,nz:1}:x.doors.find(e=>e.name===t);Object.assign(b,{x:r.x+(n?0:(r.nx||r.ny)*.9),y:r.y,z:r.z+(n?0:r.nz*.9),fx:r.nx||r.ny,fz:r.nz,vx:0,vy:0,vz:0,liquid:!1,act:null,moving:!1}),A=F=L=R=null,I=[!1,!1],se.clear(),E=`new`,ae=0,ce.set(b.x,b.y,b.z),z=B=x.view?x.view(b.x,b.z,9):_y,ie=null,Cy(z);for(let e of x.solids)e.n&&(e.o=De(e.n)?1:e.low??0);l($v[e].title),T=!1,Ey.style.opacity=`0`}let De=e=>e[0]*xy+e[1]*Sy>.1;function Oe(e,t,n){Ve(),Te(),V(e),A=F=L=R=null,b.y+=t,ce.y+=t,n&&(b.chain=[n,Md(n)],b.x=n.x,b.y=n.y,b.z=n.z);for(let e of x.solids)e.n&&(e.o=De(e.n)?1:e.low??0);l($v[e].title)}function V(t){S=t,x=le[t]??=$v[t].build(),$v[t].keep||delete le[t],e.add(x.G),Sh(x.map),xf(wh);let n=Rh(x.map),r=Zg(n.g,x.zone,x.order);x.part&&r.forEach(x.part),v=Qg(r,x.sector,12),e.add(v.mesh),C?C.wear(n):C=ah(e,he,{skin:n,drift:Ph});for(let e of de)e.visible=!0;if(fe=x.doors.filter(e=>e.card).map(t=>{let n=qg(t.w,t.h),r=.035;return n.mesh.position.set(t.x+t.nx*r,t.y+(t.ny?r:t.h/2),t.z+t.nz*r),t.ny?n.mesh.rotation.set(-Math.PI/2,0,0):n.mesh.rotation.y=Math.atan2(t.nx,t.nz),we(t)||n.tick(!1,0,9),e.add(n.mesh),{d:t,s:n}}),x.tears)for(let[e,n]of f[t]?.t??[])P0(x.tears,e,n);if(x.arms&&x.arms.load(f[t]?.a,x.tears),x.tail?.load(f[t]?.c),j=null,x.lift&&(ve=Object.values(f).some(e=>e.lift),Object.assign(x.lift,{y:0,run:0,wait:0,held:!0,told:!1,way:1}),x.plate?.show(ve)),ye=0,d.load(x.props,x.lamps,x.items,f[t],()=>y(x.items[x.items.length-1])),_=!0,re&&t===`citta`){let e=x.items.findIndex(e=>e.name===re);e>=0&&x.items.splice(e,1),x.items.push({name:re,x:14.5,y:0,z:26.5}),re=``}pe=[],x.items.filter(e=>!Ug(e.name)).forEach(y)}function ke(e,t=`citta`,n=`silo`){b=e,Ee(t,n)}function Ae(){Te(),C?.update(!1,[],0,1,w,0,0,null);for(let e of de)e.visible=!1;o.actor.mesh.visible=!1}let je=e=>{p?.b===e&&Ve(),d.burst(e.x,e.y+.9,e.z,40),Object.assign(e,{x:0,y:-9,z:0,vx:0,vy:0,vz:0,top:void 0,hp:e.hpMax}),ye=1.2},H=()=>d.all.find(e=>e.K.tough);function Me(e,t){let n=x.tears&&H();if(!n||n===p?.b||e.mag<.15||Math.abs(b.y-n.y)>.4||t<=0)return;let i=n.x-b.x,a=n.z-b.z,o=Math.hypot(i,a)||1;if(o>.48+r.body+.05)return;let s=e.x/e.mag,c=e.z/e.mag;if((s*i+c*a)/o<.55)return;let l=A0(x.tears,n.x,n.z,n.y,.3);if(l){let e=i*l.t[0]+a*l.t[1],t=i*l.n[0]+a*l.n[2],[n,r,o]=Math.abs(e)>Math.abs(t)?[l.t[0],l.t[1],Math.sign(e)]:[l.n[0],l.n[2],Math.sign(t)];if((s*n+c*r)*o<.5)return;s=n*o,c=r*o}n.vx=s*1.5,n.vz=c*1.5}function Ne(e=H()){let t=e&&x.tears&&e.mesh.visible&&A0(x.tears,e.x,e.z,e.y,.3);if(!t||Math.abs(e.y-t.top)>.02)return null;let[n,r]=D0(t,e.x,e.z);return r<.4?null:{id:`cassa`,x:t.x+t.t[0]*n+t.n[0]*.004,y:e.y+.45,z:t.z+t.t[1]*n+t.n[2]*.004,n:[t.n[0],t.n[2]],t:t.t,r:.62}}function Pe(e){let t=x.tears&&H();if(!t)return;if(t.y<-1&&ye<=0&&(ye=.01),ye>0){if(p?.b===t&&Ve(),t.mesh.visible=!1,(ye-=e)<=0){let e=x.props.find(e=>e.id===t.id);Object.assign(t,{x:e.x,y:e.y??0,z:e.z,vx:0,vy:0,vz:0,top:void 0}),l(`Il vaso è di nuovo in cima`)}return}t.mesh.rotation.y=by-_y,t.mesh.userData.crack(t.hp/t.hpMax);let n=x.nest,[i,a]=D0(n,t.x,t.z);if(Math.abs(t.y-n.top)<.05&&Math.abs(i)<.1&&a<.46){if(t.mesh.visible=n.gone>=0,t.vx=t.vz=0,be=.5,n.gone>.4){let r=Math.min(.8-a,1.9*e);t.x+=n.n[0]*r,t.z+=n.n[2]*r}return}t.mesh.visible=!0;let o=A0(x.tears,t.x,t.z,t.y,.3),s=o?o.top:0;if(t.y>s+.001||t.vy>0){if(p?.b===t&&Ve(),t.top??=t.y,t.vx=t.vz=0,t.vy-=r.gravity*e,t.y+=t.vy*e,t.y>s)return;t.y=s,t.vy=0;let n=t.top-s;t.top=void 0,be=.35,d.burst(t.x,s,t.z,8);let i=ou(Math.round(n*100)/100);if(i){if(t.hp-=i,t.hit=.15,d.burst(t.x,s+.9,t.z,14),t.hp<=0){je(t),l(`Vaso in frantumi: caduta -${i}`);return}l(`Il vaso si incrina: -${i}`)}}if(o&&be>0){be-=e;let[n,r]=D0(o,t.x,t.z),i=Math.min(1,e*12),a=Math.max(-.6,Math.min(.6,n))-n,s=Math.max(.6,Math.min(.95,r))-r;t.x+=(o.t[0]*a+o.n[0]*s)*i,t.z+=(o.t[1]*a+o.n[2]*s)*i}let c=x.plate;c&&!ve&&t.y<.01&&Math.hypot(t.x-c.x,t.z-c.z)<.6&&(ve=!0,c.show(!0),x.arms?.leave(),t.vx=t.vz=0,d.burst(c.x,.3,c.z,12),l(`Ascensore sbloccato`))}let Fe=()=>x.tail?x.tail.done:(f[`ospedale-1`]?.c??0)>=F0.times;function Ie(e){let t=x.lift;if(!t)return!1;let n=+S.slice(-1),r=S.slice(0,-1),i=e=>e>0?!!t.up&&(n?Fe():ve):!!t.down&&(n>1?Fe():ve),a=i(t.way)?t.way:i(-t.way)?-t.way:0;t.show(!!a);let o=!b.liquid&&xe(b.x,b.z)&&Math.abs(b.y-t.y)<.3;if(t.run){let i=t.run>0?t.up-t.y:t.y,a=t.up-i;if(t.y+=t.run*Math.min(i,Math.min(11,1+5*Math.sqrt(a),1+4*Math.sqrt(i))*e),o){b.y=t.y,b.vy=0;let e=b.x-t.x,n=b.z-t.z,r=Math.max(-.6,Math.min(.6,e*t.t[0]+n*t.t[1])),i=Math.max(-.5,Math.min(.5,e*t.n[0]+n*t.n[1]));b.x=t.x+t.t[0]*r+t.n[0]*i,b.z=t.z+t.t[1]*r+t.n[1]*i}return t.run>0&&!o&&(t.run=-1),t.run>0&&t.y>=t.up-.01?(t.run=0,t.y=0,Oe(r+(n+1),-t.up),b.y=0,!0):(t.run<0&&t.y<=.01&&(t.y=0,t.run=0,o&&(b.y=0),t.held=!0),!1)}if(!o||b.vy!==0)return xe(b.x,b.z,.1)||(t.held=t.told=!1),t.wait=0,!1;if(t.held)return!1;if(!a)return t.told||(t.told=!0,l(t.deep?`Ascensore fermo: qualcosa di pesante sul pulsante`:n>1?`Ascensore fermo: si sblocca da sotto`:`Ascensore fermo: prima va battuta la coda`)),!1;if((t.wait+=e)<.6)return!1;if(t.wait=0,a>0)return t.run=1,!1;Oe(r+(n-1),t.down);let s=x.lift;return s.y=s.up,s.run=s.way=-1,b.y=s.y,b.vy=0,!0}function Le(e,t){Cg(b,r.resRecharge,t);let n=Ce(b.x,b.z,b.y),i=b.y>n+.01||b.vy>0,o=1-Math.exp(-(i?r.airCtl:e.mag>.15?r.accel:r.brake)*t),s=e.mag>.15?r.speed:0;b.vx+=(e.x*s-b.vx)*o,b.vz+=(e.z*s-b.vz)*o;let u=b.x,f=b.z;[b.x,b.z]=Ih(b.x+b.vx*t,b.z+b.vz*t,b.y,r.body),Me(e,t),[b.x,b.z]=d.out(b.x,b.z,b.y,r.body),[b.x,b.z]=b0(x.tears,b.x,b.z,b.y,r.body),j0(x.tears,b.x,b.y,b.z)&&!j0(x.tears,u,b.y,f)&&(b.x=u,b.z=f,b.vx=b.vz=0);let p=t>0?Math.hypot(b.x-u,b.z-f)/t:0;b.moving=p>.35,b.walk+=t*11*p/r.speed,b.vy>0&&j0(x.tears,b.x,b.y,b.z)&&(b.vy=0);let m=Ce(b.x,b.z,b.y),h=b.y;b.vy-=r.gravity*a.weigh(b)*t,b.y+=b.vy*t,b.vy<=0&&(b.y<=m||!i&&Eh()&&b.y-m<.4)&&(b.y=m,b.vy=0);let g=a.fall(h-b.y,b.vy===0);if(a.want){if(b.vy===0&&(a.want=!1,st(`shadow`),b.liquid))return;let e=Lh(b.x,b.z,b.y,r.body,b.vx,b.vz);if(e)return ot(e,!0)}if(g&&(b.hp=Math.max(0,b.hp-g),b.inv=1.2,l(`Caduta: -${g}`),!b.hp))return;b.lit=me(b.x,b.y+.8,b.z);let v=d.all.find(e=>e.k===`libro`);if(v){let t=v.x-b.x,n=v.z-b.z,i=Math.hypot(t,n);if(i>1.3)_=!1;else if(!_&&b.y<.3&&i<v.hw+r.body+.2&&e.mag>.15&&(t*e.x+n*e.z)/(i*e.mag)>.6)return _=!0,b.vx=b.vz=0,b.moving=!1,c()}for(let t of x.doors){if(Math.abs(b.y-t.y)>.3)continue;let n=b.x-t.x,i=b.z-t.z,a=n*t.nx+i*t.nz,o=Math.abs(n*t.nz-i*t.nx);if(!(t.ny?Math.hypot(n,i)>.35:a<0||a>r.body+.12||o>t.w/2-.1||e.mag<.15||e.x*t.nx+e.z*t.nz>-.4*e.mag)){we(t)?l(`Chiusa: serve la tessera "${Ty(t.name)}"`):t.to?Ee(...t.to):l(`Non ancora costruito`);return}}let y=x.climb?.(b.x,b.y,b.z);y&&Oe(y.to,y.dy)}function Re(){if(!b.liquid)return;if(m){b.res=Math.max(1,b.res);return}let e=b.chain[b.anchor?b.chain.length-1:0],[t,n]=Ih(e.x+e.nx*.32,e.z+e.nz*.32,e.y,r.body);Ve(),A=F=L=null;for(let i=0;i<3;i++)[t,n]=d.out(t,n,e.y,r.body),[t,n]=Ih(t,n,e.y,r.body);Object.assign(b,{liquid:!1,x:t,y:e.y,z:n,vx:0,vy:0,vz:0,act:{k:`out`,t:0,d:r.transDur}})}function ze(){let e=b.chain,t=[null,null,null];if(!b.liquid||m)return t;if(M){let n=Um(af(e),te)*h;return n>.01&&(t[1]={e:e[e.length-1],d:nf(e),k:n}),t}if(p){let n=p.end?[...e].reverse():e,r=Um(af(e),te)*h;return r>.01&&n.length>1&&(t[+!p.end]={e:n[n.length-1],d:nf(n),k:r}),t}if(F)return t[1]={e:e[e.length-1],d:F.t,k:Math.max(.35,F.power)*(F.load?1:Math.min(1,.3+1.4*F.left/F.all))},t;let n=af(e),r=Um(n,te);return e.length>1&&I[0]&&I[1]&&n>=.7&&!A&&r>.01&&(t[1]={e:e[e.length-1],d:nf(e),k:r}),t}function Be(){if(!b.liquid||A||p?.end===1)return;let e=b.chain,t=e[e.length-1];if(L&&w-L.t<1.1){let n=0;L.c.forEach((e,r)=>{Nd(e,t)<Nd(L.c[n],t)&&(n=r)}),Nd(L.c[n],t)<.5&&e.push(...L.c.slice(n+1).map(Md))}A=Md(e[e.length-1]),P=!1,L=F=null,b.anchor=1;let n=O0(x.tears,A);n&&(me(A.x,A.y,A.z)?l(`In luce: il punto si blocca, ma niente buco`):(A.open=n,l(n.becomes===`anta`?`Buco aperto: avvolgi l'altro punto a un paletto accanto alla porta`:`Buco aperto: avvolgi l'altro punto a un paletto più in basso`)))}function Ve(){if(M&&=(b.liquid&&fy(b.chain,M.p),null),!p)return;let e=p;p=null,e.b.cool=.35,e.b.spent=!0,e.b.vx=e.b.vz=0,e.b.y<.1&&Mf(b.chain,e.b)}let He=(e,t)=>{let n=Math.max(0,Math.min(1,(Math.min(e,t)-.15)/.35));return n*n*(3-2*n)};function Ue(e,t,n,r,i){let a=p,o=a.b,s=af(e),c=s-r,l=n[a.end],u=n[1-a.end];if(a.free>0&&t[a.end]||!t[0]&&!t[1])return Ve();a.t+=i,a.free=t[a.end]?0:a.free+i;let f=t[a.end]?l.x:0,m=t[a.end]?l.z:0,[g,_]=Pf(e,a.end,o),v=a.squeeze?.35:.5,y=-(l.x*g+l.z*_)/(l.mag||1),b=(u.x*g+u.z*_)/(u.mag||1);h=t[0]&&t[1]&&l.mag>.3&&u.mag>.3?He(y,b):0;let x=t[0]&&t[1]&&l.mag>.5&&u.mag>.5&&s>r-(a.squeeze?.3:.08)&&y>v&&b>v,S=o.K.fixed?a.t>.35&&(t[a.end]&&l.mag>.5||t[1-a.end]&&u.mag>.5&&b>v&&s>r-(a.squeeze?.3:.08)):a.strain>.5;if(a.squeeze=(x||S)&&!o.K.tough,S&&!x&&(h=Math.max(h,.5)),a.tight+=(+!!a.squeeze-a.tight)*Math.min(1,i*6),!o.K.fixed){x?f=m=0:(c>0||!t[a.end]&&s>o.r+.6)&&(f+=g,m+=_);let n=Math.max(1,Math.hypot(f,m)),r=Math.min(1,i*9);o.vx+=(f/n*o.pull-o.vx)*r,o.vz+=(m/n*o.pull-o.vz)*r;let l=d.move(o,i),u=Ne(o);u?hy(e,a.end,u):Nf(e,a.end,o),a.strain=!x&&c>.2&&Math.hypot(f,m)>.6&&l<.3?a.strain+i:0}if(a.free>.25&&s<o.r+.7||a.free>2)return Ve()}function We(e){if(!p?.squeeze)return;let t=p,n=t.b;n.hp-e<.01?(Ve(),d.hurt(n,n.hp)):(n.hp-=e,(t.bite+=e)>5&&(t.bite=0,n.hit=.15,d.burst(n.x,Math.min(1,n.K.h),n.z,5)))}function Ge(e,t){let n=Math.hypot(e.mx,e.my),r=A?.open;N=e.lh&&n>.5&&(r?.becomes===`anta`?e.mx*r.side:e.my)/n>.7,M.tight+=(+!!N-M.tight)*Math.min(1,t*6),h=M.tight}function Ke(e){let t=A?.open;if(!N||!t)return;let n=Math.floor(t.hp/6);t.hp-=e;let r=t.x+t.n[0]*.2,i=t.z+t.n[2]*.2;Math.floor(t.hp/6)!==n&&d.burst(r,t.y+t.h/2,i,4),t.hp>.01||(T0(x.tears,t),N=!1,A=null,Ve(),d.burst(r,t.y+t.h,i,22),l(`${t.say}: strappata`))}function qe(e,t){let n=dy(e,t);if(!n)return;let r=A.open;if(r.becomes===`anta`)return r.side=D0(r,n.x,n.z)[0]>0?1:-1,M=py(e,n),l(`Agganciato! Tira verso ${r.side>0?`destra`:`sinistra`} per strappare`);n.y>=A.y?P||(P=!0,l(`Serve un paletto più in basso del buco`)):(M=py(e,n),l(`Agganciato! Tira giù per strappare`))}function Je(e,t,n,r,i){if(t[0]&&t[1]&&af(e)>r-.25&&r>.8){for(let t of d.all)for(let r of t.parts)if(!r.gone)for(let a of[0,1]){let o=e[a?e.length-1:0],s=n[1-a];if(!(Math.abs(o.y)>.1||Math.hypot(o.x-t.x-r.x,o.z-t.z-r.z)>.6||s.mag<.5||(s.x*r.nx+s.z*r.nz)/s.mag<.4)){g+=i,t.hit=Math.max(t.hit,.02),g>.8&&(g=0,d.rip(t,r));return}}}g=0}function Ye(){if(!b?.liquid||m||!x)return null;let e=null,t=1.05,n=[...b.chain,...C.drops.filter((e,t)=>t%3==0)].filter(e=>Math.abs(e.y)<.4);for(let r of d.left)if(r.food)for(let i of n){let n=Math.hypot(i.x-r.x,i.z-r.z);n<t&&(t=n,e=r)}return e}function Xe(){let e=Ye();if(!e){b.liquid&&!m&&l(`Niente da mangiare sotto l'ombra`);return}if(Uh[e.s].hp&&b.hp>=r.hpMax)return l(`Vita già piena: tienila per dopo`);Ve(),A=F=L=null;let t=b.chain,n={x:e.x,y:0,z:e.z,nx:0,ny:1,nz:0},i=Nd(t[0],n)<=Nd(t[t.length-1],n)?0:1;i?t.push(n):t.unshift(n),I=[!1,!1],b.anchor=i,m={t:0,end:i,bit:!1,b:e}}function Ze(e){let t=m;if(t.t+=e,!t.bit&&t.t>=wg.shut){t.bit=!0,d.eaten(t.b);let e=Uh[t.b.s];e.hp&&(b.hp=Math.min(r.hpMax,b.hp+e.hp),l(`Vita ${Math.round(b.hp)}/${r.hpMax}`)),e.x&&(hg.x+=e.x,l(`Elemento X: ${hg.x}`))}t.t>=wg.end&&(m=null)}function Qe(e,t,n,i){A&&e.rh&&n.mag>.15&&(A=null,M&&Ve()),e.rh&&n.mag>.15&&(ee=!0),I[1]&&!e.rh&&!A&&!p&&(ee||!L||w-L.t>1)&&(L={c:b.chain.map(Md),t:w},ee=!1);let a=b.chain,o=[e.lh,e.rh||!!A],s=p?[]:d.bodies,c=!p&&!M&&x.nest&&(H()?.cool??1)<=0?Ne():null,u=!p&&!M&&(x.arms||x.tail)?(x.arms??x.tail).pegs().filter(e=>e.spread||a.some(t=>gy(t,{...e,r:1.6}))):[],f=A?.open&&x.peg?oy(a,x.peg):[],m=[...f,...u],g=e=>{Df(e,s),sy(e,m),c&&sy(e,[c])},_=0;for(let e of s)if(e.cool<=0){let t=Math.abs(Af(a,e));e.spent&&t<2.6&&(e.spent=!1),e.spent||(_=Math.max(_,t))}if(c){let e=H(),t=Math.abs(uy(a,c));e.spent&&t<2.6&&(e.spent=!1),e.spent||(_=Math.max(_,t))}let v=u.map(e=>({p:e,w:Math.abs(uy(a,e))})).sort((e,t)=>t.w-e.w)[0];v&&(_=Math.max(_,v.w));let y=r.stretchMax*b.res/r.resMax+r.reach*(p?1:Math.min(1,_/gf))+(A?.open?3.5:0),S=te=p?Math.max(Ef(p.b),y-Tf(p.b)):y;h=0,C.coil(_>1.8),o[0]!==o[1]&&(b.anchor=+!o[0]),A&&(b.anchor=1);for(let l of[0,1]){let u=l?b.vb:b.va,d=l?n:t,f=l?[e.ax,e.ay]:[e.mx,e.my];if([d.x,d.z,...f].forEach((e,t)=>u[t]+=((o[l]&&!(A&&l)?e:0)-u[t])*Math.min(1,i*10)),A&&l||p?.end===l||M&&!l||!(o[l]||l===b.anchor))continue;let h=a[l?a.length-1:0],_=Md(h);Math.hypot(u[0],u[1])>.02&&(Nh(h,u[0],u[1],u[2],u[3],B,r.liquidSpeed*i),l!==b.anchor&&af(a)>.7&&(Of(h,_,s),cy(h,_,c?[...m,c]:m)),of(a,l,_)),kf(a,s),ly(a,c?[...m,c]:m),af(a)>S*.9&&cf(a,8,.6,g,Fh);let v=af(a)-S-(p?.25:0);v>0&&sf(a,l,v)}let T=+!b.anchor;if(I[T]&&!o[T]&&o[1-T]&&!p&&T===0&&e.rh){let e=af(a);e>=1&&(F={t:nf(a),left:0,all:0,power:Math.min(1,(e-1)/Math.max(.5,S-1)),load:!0})}if(o[T]&&(F=null),I=o,F?.load)sf(a,0,r.snapSpeed*i),af(a)<.45&&(F.load=!1,F.left=F.all=r.dashMin+(r.dashMax-r.dashMin)*F.power);else if(F){let e=r.dashSpeed*(.35+.65*F.left/F.all)*i;for(F.left-=e;e>1e-6&&F;e-=.05){let t=rf(a,F.t,Math.min(e,.05),Ph),n=a[a.length-1],r=n.ny?d.bodies.find(e=>Math.abs(n.y)<.5&&Math.hypot(e.x-n.x,e.z-n.z)<e.r+.2):null;if(it(n),r&&t&&!r.K.fixed){let e=6+8*F.power,n=Math.hypot(t[0],t[2])||1;r.vx=t[0]/n*e,r.vz=t[2]/n*e}!t||r?F=null:F.t=t}F&&F.left<=0&&(F=null);let t=af(a)-1.1;t>0&&sf(a,0,t)}else!(o[0]&&o[1])&&p?.end!==T&&!M&&sf(a,T,Math.max(3,af(a)*3.2)*i);if(j?cf(a,2,.12,g,Fh):uf(a,i,()=>{kf(a,s),ly(a,c?[...m,c]:m)},g,Fh),$e(a,v,o,[t,n],[e.mx,e.my,e.ax,e.ay],S,i)||(j=null),N=!1,M)Ge(e,i);else if(p)Ue(a,o,[t,n],S,i);else if(c&&!H().spent&&Math.abs(uy(a,c))>=gf){let e=H(),t=uy(a,c),n=_f(a,o,T,!!A,e=>gy(e,c));p={b:e,end:n,t:0,bite:0,strain:0,free:0,squeeze:!1,tight:0,spin:n?Math.sign(t):-Math.sign(t)},e.vx=e.vz=0,my(a,n,c),l(`Preso! Trascinalo`)}else if(f.length)qe(a,f);else if(Je(a,o,[t,n],S,i),!F)for(let e of s){let t=Af(a,e);if(e.cool>0||e.spent||Math.abs(t)<gf)continue;let n=_f(a,o,T,!!A,t=>Math.abs(t.y)<.6&&Math.hypot(t.x-e.x,t.z-e.z)<e.r+.35);p={b:e,end:n,t:0,bite:0,strain:0,free:0,squeeze:!1,tight:0,spin:n?Math.sign(t):-Math.sign(t)},e.vx=e.vz=0,jf(a,n,e),l(e.K.fixed?`Preso! Tira per strapparlo`:`Preso!`);break}let E=a[0],D=a[a.length-1];b.x=(E.x+D.x)/2,b.y=(E.y+D.y)/2,b.z=(E.z+D.z)/2,b.moving=Math.hypot(b.va[0],b.va[1])>.15||Math.hypot(b.vb[0],b.vb[1])>.15,b.lit=[E,D].some(e=>me(e.x,e.y,e.z));let O=(b.lit?r.resDrain:0)+(p?.squeeze||N||j?.on?r.crushCost:0);if(O){let e=b.res;if(b.res=Math.max(0,e-O*i),We(e-b.res),Ke(e-b.res),j?.on&&x.tail){let t=x.tail.grip;x.tail.crush(j.id,j.tight,e-b.res)&&(t&&d.burst(t.peg.x,t.peg.y,t.peg.z,30),j=null,l(`Coda strangolata: ${x.tail.n} di ${F0.times}`))}else if(j?.on&&x.arms.crush(j.id,j.tight,e-b.res)){let e=x.arms.all.find(e=>e.peg.id===j.id).peg;d.burst(e.x,e.y,e.z,30),j=null,l(x.arms.count<Z0.count?`Zampa ${x.arms.count} di ${Z0.count} strangolata`:`Tutte le zampe strangolate`)}b.res||Re()}}function $e(e,t,n,r,i,a,o){if(!t||t.w<gf*(j?.id===t.p.id?.45:1))return!1;let{p:s}=t;j?.id!==s.id&&(j={id:s.id,tight:0,on:!1},l(`Presa! Tira i due punti in direzioni opposte`));let c=t=>{let a=r[t],o=e[t?e.length-1:0];if(!n[t]||a.mag<.5)return 0;if(o.ny){if(!s.spread)return 0;let e=o.x-s.x,t=o.z-s.z;return(a.x*e+a.z*t)/(Math.hypot(a.x,a.z)*Math.hypot(e,t)||1)}let[c,l]=Xd(o.nx,o.nz,a.x,a.z,i[t*2],i[t*2+1],B),u=(o.x-s.x)*s.t[0]+(o.z-s.z)*s.t[1],d=o.y-s.y;return(c*u+l*d)/(Math.hypot(c,l)*Math.hypot(u,d)||1)},u=Math.max(c(0),c(1)),d=j;return d.on=n[0]&&n[1]&&u>(d.on?.25:.4)&&af(e)>a-(d.on?.45:.2),d.tight=Math.max(0,Math.min(1,d.tight+(d.on?4:-4)*o)),h=Math.max(h,d.tight),!0}let et=!1,tt={hit(e,t){if(b.liquid){if(b.inv<=0&&!m&&b.chain.some(t=>e(t.x,t.y,t.z,t.ny?.1:.4))){b.inv=1.2,b.res=Math.max(0,b.res-F0.hurt);let e=b.chain[0];d.burst(e.x,e.y,e.z,14),l(`Codata: -${F0.hurt} resistenza`),b.res||Re()}}else{let n=!x.lift?.run&&e(b.x,b.y,b.z,r.body*.7);if(n){let e=Math.min(n.by+.02,7*t);[b.x,b.z]=Ih(b.x+n.x*e,b.z+n.z*e,b.y,r.body)}n&&b.inv<=0&&(b.inv=1.2,b.hp=Math.max(0,b.hp-F0.hurt),b.vx=n.x*4,b.vz=n.z*4,b.act=null,d.burst(b.x,b.y+.6,b.z,10),l(`Codata: -${F0.hurt}`))}R&&!R.gone&&e(R.x,R.y,R.z,.2)&&(R.hp-=F0.hurt*2,R.hp<=0&&(R.gone=.001))},blocked(e){d.burst(e.x+e.n[0]*.6,1.8,e.z+e.n[2]*.6,24),l(`La coda è bloccata! Avvolgi la punta conficcata nella porta`)},freed(){l(`La coda si libera`)},busy:e=>A?.open===e,comes(e){d.burst(e.x+e.n[0]*.6,1.6,e.z+e.n[2]*.6,24),!x.tail.n&&!et&&(et=!0,l(`La coda! Apri una porta sul muro lungo cui rientra`))},shuts(e,t){for(let e of x.tears)Math.hypot(e.x-b.x,e.z-b.z)<9&&d.burst(e.x+e.n[0]*.3,1,e.z+e.n[2]*.3,5);e&&l(t?`La coda si ritira per sempre: ora l'ascensore sale`:`Le porte si richiudono: ${x.tail.n} di ${F0.times}`)}},nt=(e,t)=>{d.burst(e.x+e.n[0]*.6,e.top+.6,e.z+e.n[2]*.6,24),t&&l(`Zampa ${x.arms.count} di ${Z0.count}`)};function rt(e,t,n){let r=(t,n,r)=>[.2,.9,1.5].map(i=>e(t,n+i,r));if(b.liquid){if(b.inv<=0&&!m&&b.chain.some(t=>e(t.x,t.y,t.z)===`punta`)){b.inv=1.2,b.res=Math.max(0,b.res-Z0.hurt);let e=b.chain[0];d.burst(e.x,e.y,e.z,14),l(`Zampata: -${Z0.hurt} resistenza`),b.res||Re()}}else{let e=r(b.x,b.y,b.z);if(b.inv<=0&&e.includes(`punta`))b.inv=1.2,b.hp=Math.max(0,b.hp-Z0.hurt),l(`Zampata: -${Z0.hurt}`);else if(ge<=0&&!x.lift?.run&&e.includes(`zampa`)){ge=1;let e=t.q.n,r=t.q.t;b.vx=e[0]*8.5+r[0]*n*3,b.vz=e[2]*8.5+r[1]*n*3,b.vy=2.5,b.act=null,l(`La zampa ti butta giù!`)}}R&&!R.gone&&r(R.x,R.y,R.z).some(Boolean)&&(R.hp-=Z0.hurt*2,R.hp<=0&&(R.gone=.001));let i=H();i&&i.mesh.visible&&ye<=0&&e(i.x,i.y+.45,i.z)&&(je(i),l(`Vaso distrutto dalla zampa: torna in cima`))}function it(e){for(let t of x.lamps)if(t.wall&&!t.off&&Math.hypot(e.x-t.lx,(e.y-t.ly)*.8,e.z-t.lz)<1.15){t.off=!0;for(let e of t.lit)e.visible=!1;l(`Neon rotto`)}if(e.y<2.5)for(let t of x.lamps){let n=d.all.find(e=>e.lamp===t);if(!t.off&&n&&Math.hypot(e.x-n.x,e.z-n.z)<.4){t.off=!0;for(let e of t.lit)e.visible=!1;l(`Lampione spento`)}}}function at(e){if(!(T||!x||m)){if(e===`floor`)return Xe();if(e===`human`)return Re();if(e===`pin`)return Be();b.liquid||(se.press(e),e===`melee`&&b.act?.k===`melee`?se.queue.length||se.queue.push(e):(se.queue.length=0,st(e)))}}function ot(e,t=!1){ne={x:b.x,y:b.y,z:b.z},a.want=!1,a.wall=t?ne:null,se.clear(),Object.assign(b,{liquid:!0,chain:[e,Md(e)],va:[0,0,0,0],vb:[0,0,0,0],anchor:0,act:{k:`in`,t:0,d:t?.2:r.transDur}}),I=[!1,!1],F=null}function st(e){if(x.lift?.run&&xe(b.x,b.z)&&e!==`melee`)return;let t=Ce(b.x,b.z,b.y),n=b.vy===0&&b.y===t;if(e===`jump`&&a.jump(b,n,r.jumpVel,r.jumpVel2),e===`melee`){let e=a.strike(b),t=null,n=.75;for(let e of d.all){let r=Math.max(e.x-e.hw,Math.min(e.x+e.hw,b.x))-b.x,i=Math.max(e.z-e.hd,Math.min(e.z+e.hd,b.z))-b.z,a=Math.hypot(r,i);a<n&&b.y<e.y+e.K.h&&b.y+1.5>e.y&&(a<.05||(r*b.fx+i*b.fz)/a>.4)&&(n=a,t=e)}if(t&&t.k!==`libro`){if(!t.K.fixed){let n=e.push/iu[0].push;t.vx=b.fx*n,t.vz=b.fz*n}d.hurt(t,r.melee)}}if(e===`shadow`){if(b.res<5)return l(b.tired?`Resistenza finita: aspetta`:`Resistenza troppo bassa`);if(!n){a.want=!0;return}let e=A0(x.tears,b.x,b.z,b.y);if(e&&b.y>=e.top){let[t,n]=[-e.n[0],-e.n[2]],r=Lh(b.x,b.z,b.y,9,t,n);if(r)return ot({...r,y:b.y+.35})}let r=wh(b.x,b.z),i=b.x,o=b.z;if(t!==Th(b.x,b.z))for(let e=0;e<3;e++)[i,o]=d.out(i,o,r,.15),[i,o]=Ih(i,o,r,.15);ot({x:i,y:wh(i,o),z:o,nx:0,ny:1,nz:0})}if(e===`decoy`){if(b.res<r.decoyCost)return l(`Resistenza troppo bassa`);b.res-=r.decoyCost,R={x:b.x,y:b.y,z:b.z,vy:0,hp:r.decoyRes,hpMax:r.decoyRes,fx:b.fx,fz:b.fz,row:O,shot:k,gone:0}}}let ct=(e,t)=>{let n=Math.min(1,Math.hypot(e,t)),r=t*Math.sqrt(3),i=Math.sin(B),a=Math.cos(B),o=e*a+r*i,s=-e*i+r*a,c=Math.hypot(o,s)||1;return{x:o/c*n,z:s/c*n,mag:n}};function lt(e){if(!x.view)return;z=x.view(b.x,b.z,z);let[t,n]=b.liquid&&Math.hypot(e.ax,e.ay)>Math.hypot(e.mx,e.my)?[e.ax,e.ay]:[e.mx,e.my],r=Math.hypot(t,n)>.15,i=Math.atan2(n,t);Math.abs(wy(z-B))<.01||!r||ie!==null&&Math.cos(i-ie)<.75?(B=z,ie=null):ie??=i}function ut(){let e=!1;for(let t of A?[0]:[0,b.chain.length-1]){let n=x.pass(b.chain[t]);if(n&&(n.grate&&n.dy>0&&(e=!0),!(n.grate&&ae)))return n.grate&&(ae=2),Oe(n.to,n.dy,n.e),!0}return!e&&ae===1&&(ae=0),!1}function dt(t,n){if(w+=t,T||!x)return;if(b.inv-=t,b.act&&(b.act.t+=t)>=b.act.d&&(b.act=null),!b.liquid){let e=se.next(b.act?.k===`melee`?b.act.t:null);e&&st(e)}if(m&&(Ze(t),m&&(n={mx:0,my:0,ax:0,ay:0,lh:!m.end,rh:!!m.end})),d.tick(t,p?.b??null),Pe(t),ge-=t,x.arms?.tick(t,yy,rt,nt),x.tail&&!T&&(x.tail.tick(t,tt),x.tail.alarm&&Math.random()<x.tail.alarm*t*14)){let e=Math.random()*6.3,t=Math.random()*6;d.burst(b.x+Math.cos(e)*t,x.tall-.6,b.z+Math.sin(e)*t,5)}if(Ie(t))return;lt(n);let i=ct(n.mx,n.my),a=ct(n.ax,n.ay);if(E){E===`new`&&(E={x:i.x,z:i.z});let e=Math.hypot(E.x,E.z);i.mag>.15&&e>.15&&(i.x*E.x+i.z*E.z)/(i.mag*e)>.6?i.x=i.z=i.mag=0:E=null}if(ae===2){let e=[i,a].map((e,t)=>e.mag>.15&&e.x*oe[t].x+e.z*oe[t].z>.6*e.mag*Math.hypot(oe[t].x,oe[t].z)&&Math.hypot(oe[t].x,oe[t].z)>.15);!e[0]&&!e[1]?ae=1:[i,a].forEach((t,r)=>{e[r]&&(t.x=t.z=t.mag=0,n=r?{...n,ax:0,ay:0}:{...n,mx:0,my:0})})}else oe=[{x:i.x,z:i.z},{x:a.x,z:a.z}];if(i.mag>.15){b.fx=i.x/i.mag,b.fz=i.z/i.mag;let e=b.fx*Sy-b.fz*xy;Math.abs(e)>.15&&(b.right=e>0)}if(b.liquid?(x.pass&&!m&&ut()&&(I=[n.lh,n.rh]),Qe(n,i,a,t)):Le(i,t),T)return;if(R){let e=R;if(e.gone)(e.gone+=t)>.4&&(R=null);else{e.vy-=r.gravity*t,e.y+=e.vy*t;let n=Ce(e.x,e.z,e.y);e.y<=n&&(e.y=n,e.vy=0),me(e.x,e.y+.8,e.z)&&(e.hp-=r.resDrain*t),e.hp<=0&&(e.gone=.001)}}let o=b.liquid?[b.chain[0],b.chain[b.chain.length-1]]:[b];pe=pe.filter(t=>!o.some(e=>Math.hypot(e.x-t.x,e.z-t.z)<.75&&Math.abs(e.y-t.y)<1)||(Wg(t.name),e.remove(t.c.mesh),x.items.splice(x.items.findIndex(e=>e.name===t.name),1),l(`Tessera: ${Ty(t.name)}`),!1))}let ft=(e,t,n)=>{let r=Math.atan2(e*Sy-t*xy,e*xy+t*Sy)/(Math.PI/4);return Math.abs(((r-n+4)%8+8)%8-4)<.62?n:(Math.round(r)+8)%8};function pt(e,t,n,r){if(!(Eh()||wh(e,n)>t))for(let i=.3;t+i*.7071<x.tall;i+=.4){let a=e+xy*i,o=n+Sy*i;if(Ch(a,o))return;wh(a,o)>t+i*.7071&&r.add(Dh(a,o))}}function mt(c){if(!x){n.render(e,t);return}if(x.view){let e=wy(z-by),t=2.4*c;Cy(by+Math.max(-t,Math.min(t,e*Math.min(1,c*6)))),v.face(by,!0),x.sun?.position.set(Math.sin(by+.6),1.1,Math.cos(by+.6))}ce.lerp(new U(b.x,b.y,b.z),Math.min(1,c*8));let u=ce.clone();u.y+=.8,t.position.copy(u).addScaledVector(yy,40),t.lookAt(u),m&&(t.position.y+=Pg(m.t)),t.updateMatrixWorld();let f=new Set;for(let e of b.liquid?[b.chain[0],b.chain[b.chain.length-1]]:[b,{...b,y:b.y+1.5}])for(let t of[-.45,0,.45])pt(e.x+t*Sy,e.y+.1,e.z-t*xy,f);x.solids.forEach((e,t)=>{let n=e.n?De(e.n)?1:e.low??0:f.has(t)?.2:1;e.o+=(n-e.o)*Math.min(1,c*9),e.o>.985&&(e.o=1);for(let t of e.mats){t.visible=e.o>.015;let n=t.userData.own??={clear:t.transparent,write:t.depthWrite},r=n.clear||e.o<1;t.transparent!==r&&(t.transparent=r,t.needsUpdate=!0),t.opacity=e.o,t.depthWrite=n.write&&e.o===1}});let h=x.lamps.filter(e=>!e.off).sort((e,t)=>Math.hypot(e.x-b.x,e.z-b.z)-Math.hypot(t.x-b.x,t.z-b.z));de.forEach((e,t)=>{let n=h[t];e.intensity=n?n.power*(x.tail?.alarm&&Math.random()<x.tail.alarm?.15+Math.random()*.5:1)*(n.flick&&Math.sin(w*31)+Math.sin(w*7.3)+Math.sin(w*1.9)>1.55?.25:1):0,n&&e.color.setHex(n.color??0xffb060),n&&e.position.set(n.lx,n.ly,n.lz)});for(let{d:e,s:t}of fe)t.tick(we(e),w,c);for(let e of pe)e.c.place(e.x,e.y,e.z,by,w);if(x.tears)for(let e of M0(x.tears,c,w,A?.open??null,M?.tight??0))d.burst(e.x+e.n[0]*.4,e.top,e.z+e.n[2]*.4,12),!ve&&x.arms?.opened(e)&&(d.burst(e.x+e.n[0]*.6,e.top+.6,e.z+e.n[2]*.6,24),l(`Una zampa! Strangolala alla base, tra un colpo e l'altro`));x.arms?.draw(c,w,yy,by),x.tail?.draw(c,w,yy,by),v.mesh.visible=r_,d.draw(w,p?.b??null,p?.tight??0);let g=m&&!m.bit?Mg(m.t):0;for(let e of d.left)e.mesh.renderOrder=0;if(m&&!m.bit){let e=m.b.mesh,t=Ng(m.t);e.position.set(m.b.x,g,m.b.z).addScaledVector(yy,g?1.3:0),e.scale.setScalar(t),e.renderOrder=8}{let e=m&&b.chain[m.end?b.chain.length-1:0];s.draw(e?new U(e.x,e.y,e.z):null,yy,by,m?.t??0,1,b.lit?ue.setRGB(2.4,2.1,1.9):ue.setRGB(1.9,1.8,2))}let _=b.act,y=!!_&&_.k!==`melee`;i.alpha=b.liquid&&!y?0:a.fade(b),O=ft(b.fx,b.fz,O),i.drip=a.drip,i.show(k=a.pose(b,!b.liquid&&b.vy!==0),O),i.sail(a.sail,O);let S=e=>new U(e.x,e.y,e.z).addScaledVector(yy,.16);i.place(S(_?.k===`in`?ne:b),by),i.lit(b.lit),o.actor.mesh.visible=!!R,R&&(R.row=ft(R.fx,R.fz,R.row),o.actor.show(R.shot,R.row),o.actor.place(S(R),by),o.u.uTime.value=w,o.u.uFade.value=Math.min(1,R.gone/.4)),D+=(b.moving||b.liquid&&F?1-D:-D)*Math.min(1,c*6);let T=C;T.drink(b.water,c),T.grow(b.max/r.resMax*(m?1.45:1),c),T.hole(!!A?.open,void 0,void 0,by,w),T.update(b.liquid,b.chain,I[0]&&I[1]?0:b.anchor,r.stretchMax*b.res/r.resMax,w,D,c,p,ze()),n.render(e,t)}let ht=(e,n,r,i)=>{let a=new U(e,n,r).project(t);return{x:(a.x+1)/2,y:(1-a.y)/2,k:i}};return{get inside(){return S.startsWith(`ospedale`)&&!!x},retry(e){b=e,(x.tail?x.tail.done:ve)||(_e=S),Ee(S,x.doors[0].name)},get vise(){return j},enter:ke,exit:Ae,update:dt,render:mt,action:at,combo:se,bars:()=>[...R&&!R.gone&&R.hp<R.hpMax?[ht(R.x,R.y+2.35,R.z,R.hp/R.hpMax)]:[],...(x?d.all:[]).filter(e=>e.hp>0&&e.y>-1&&(e.hp<e.hpMax||!e.K.tough&&p?.b===e)).map(e=>ht(e.x,e.y+Math.min(e.K.h,2)+.45,e.z,e.hp/e.hpMax)),...(x?.tears??[]).filter(e=>e.gone<0&&(e.hp<e.hpMax||A?.open===e)).map(e=>ht(e.x,e.y+e.h+.25,e.z,e.hp/e.hpMax)),...(x?.arms?.all??[]).filter(e=>e.phase===`on`&&(e.hp<Z0.hp||j?.id===e.peg.id)).map(e=>ht(e.peg.x,e.peg.y+1.1,e.peg.z,e.hp/Z0.hp)),...x?.tail?.grip?[ht(x.tail.grip.peg.x,x.tail.grip.peg.y+1.1,x.tail.grip.peg.z,x.tail.grip.k)]:[]],get over(){return b&&b.hp<=0?`SEI STATO SCONFITTO`:``},prey:()=>!!Ye(),go:Ee,props:d,get meal(){return m},get grab(){return p},get knot(){return M},where:()=>v?.where(b.x,b.z)??``,pack:()=>({place:S,at:{x:b.x,y:b.y,z:b.z},memo:{...f,...x?{[S]:Se()}:{}}}),wipe(e={}){f=e;for(let e of Object.keys(le))delete le[e]},isLit:me,high:wh,tearOff:e=>T0(x.tears,e),set gift(e){re=e},get busy(){return T},get place(){return x},get name(){return S},get P(){return b},get pin(){return A&&{open:!!A.open}},get dash(){return F},get drops(){return C?.drops},get cards(){return pe}}}var X={hpMax:100,blow:10,melee:10,foeHp:50,speed:3.2,body:.3,accel:13,brake:17,airCtl:5,liquidSpeed:3.2,jumpVel:6,jumpVel2:5.7,gravity:14,resMax:100,resDrain:5,resRecharge:5,stretchMax:4,grabCost:5,crushCost:10,corpseHp:100,pieceHp:30,reach:1.5,liftSpeed:2.2,fallMin:1,fallBox:.075,snapSpeed:24,throwMin:1.5,throwMax:4,dashMin:1.5,dashMax:5,dashSpeed:15,decoyCost:10,decoyRes:10,decoyHit:5,flow:7,meleeCd:.45,meleeRange:1.2,transDur:.4};ld(),bg(X);var ky=new Dl({canvas:document.getElementById(`gl`),antialias:!1});ky.setPixelRatio(Math.min(2,devicePixelRatio||1)),ky.localClippingEnabled=!0;var Ay=new Ln;Ay.background=new Fn(328710),Ay.add(new Za(9078448,1.3));var jy=new Ja(-1,1,1,-1,.1,200),My=()=>{if(!i_.w)return;ky.setSize(i_.w,i_.h);let e=11/e_,t=e*i_.w/i_.h;Object.assign(jy,{left:-t/2,right:t/2,top:e/2,bottom:-e/2}),jy.updateProjectionMatrix()},Z,Ny=[],Py=[],Q=null,Fy=null,Iy=[!1,!1],Ly=null,Ry=fh(),zy=null,By,Vy=[],Hy=ng(Ay),Uy=null,Wy=0,Gy=[{x:0,z:0},{x:0,z:0}],$=null,Ky=null,qy=!1,Jy=null,Yy=``,Xy=!1,Zy=0,Qy=0,$y=Math.PI/4,e2=!1;fp(()=>J===Vu.from);var t2=new U,n2=0;function r2(){return{x:Du.x,z:Du.z,y:0,vy:0,fx:1,fz:0,right:!0,hp:X.hpMax,res:X.resMax,max:X.resMax,liquid:!1,lit:!1,water:!1,inv:0,tired:0,vx:0,vz:0,walk:0,moving:!1,safe:{x:Du.x,z:Du.z},chain:[],va:[0,0,0,0],vb:[0,0,0,0],anchor:0,act:null}}var i2=mu(),a2=null,o2=0,s2=(e=!1)=>[...Ip.filter(t=>t.fl===J&&(e||t.hp>0)).flatMap(Wp),...J===Hu.from?[0,1].map(e=>({i:e,f:2,x:Uu.x+(e?1:-1)*Hu.pole,y:-Hu.bar})).filter(t=>e||(t.i?Gu-Uu.x:Uu.x-Wu)>.35):[]],c2=e=>s2(!0).find(t=>t.i===e.i),l2=1,u2=0,d2=null,f2=(e,t)=>{let n=Math.max(0,Math.min(1,(Math.min(e,t)-.15)/.35));return Z.lit?0:n*n*(3-2*n)};function p2(){let e=Z.chain,t=[null,null,null];if(!Z.liquid||Jy||e.length<2&&!Uy)return t;let n=(n,r)=>{let i=n?e:[...e].reverse();r>.01&&i.length>1&&(t[n]={e:i[i.length-1],d:nf(i),k:r})};if(Uy&&!Fy)return t[1]={e:e[e.length-1],d:Uy.t,k:Math.max(.35,Uy.power)*Math.min(1,.3+1.4*Uy.left/Uy.all)},t;if(Fy)return n(Uy?1:Z.anchor,.2+.8*Fy.power),t;let r=af(e),i=Um(r,l2);if(Q||a2){let e=(Q??a2).end;if(!d2||u2*i<.01)return t;n(+!e,i*u2);let r=[Md(d2.e),Md(d2.e)],a=d2.r+.2+.45*i*u2,o=d2.d;for(let e=0;e<a&&o;e+=.1){let t=rf(r,o,Math.min(.1,a-e));if(!t)break;o=t}return t[2]={e:r[r.length-1],d:o,k:i*u2,stem:a},t}if(!Iy[0]||!Iy[1]||r<.7)return t;let a=t=>!!If(e,+!t,r,l2,[...Ny,...Py]);return a(1)?n(1,i):a(0)?n(0,i):!$&&!M2()&&n(1,i),t}function m2(e,t,n,r,i){let a=a2,o=c2(a),s=af(e),c=s-r;if(a.free>0&&t[a.end]||!t[0]&&!t[1])return C2();if(a.t+=i,a.free=t[a.end]?0:a.free+i,o.pipe!==void 0)return h2(Ip[o.pipe],o,e,t,n,c,i);let l=t[a.end]?n[a.end].x:0;if(c>0||!t[a.end]&&s>1){let t=a.end?[...e].reverse():e,n=t.find(e=>Math.hypot(e.x-o.x,e.y-o.y,e.z-Hu.z1)>.7)??t[t.length-1];l+=Math.sign(n.x-o.x)*Math.min(1,Math.abs(n.x-o.x)*2)}let u=Uu.x;if(Uu.v+=(Math.max(-1,Math.min(1,l))*Hu.speed-Uu.v)*Math.min(1,i*9),b2(i),$f(e,a,o,Uu.x-u),a.free>2)return C2();Uu.x!==u&&(Uu.x===Wu||Uu.x===Gu)&&(m_(`La piattaforma tocca la sponda`),C2())}function h2(e,t,n,r,i,a,o){let s=a2,{nx:c,nz:l}=Vf[t.f],[u,d]=ep(n,s.end,t),f=x_(),p=e.squeeze?.35:.5,m=e=>{let a=n[e?n.length-1:0],o=i[e],[s,p]=a.ny?[Hf(o,t.f),-(o.x*c+o.z*l)]:Xd(a.nx,a.nz,o.x,o.z,e?f.ax:f.mx,e?f.ay:f.my,$y),m=Math.hypot(s,p);return r[e]&&o.mag>.5&&m>.1?(s*u+p*d)/m:0},h=t.f%2,g=m(+!s.end);u2=f2(-m(s.end),g);let _=Vf[t.f].plane+(c+l)*.01;d2={e:{x:h?_:t.x,y:t.y,z:h?t.x:_,nx:c,ny:0,nz:l},d:h?[0,-d,-u]:[-u,-d,0],r:.3};let v=a>-(e.squeeze?.3:.08)&&(-m(s.end)>p||g>p);if(e.squeeze=v,v&&(u2=Math.max(u2,.5)),e.tight+=(+!!e.squeeze-e.tight)*Math.min(1,o*6),s.free>2)return C2()}function g2(e){if(Q?.squeeze&&!Q.b.box){let t=Q.b;Q.bite+=e,t.hp-e<.01?Z2(t,t.hp):(t.hp-=e,Q.bite>5&&(Q.bite=0,Z2(t,0)));return}if(Q?.squeeze){let t=Q.b;Q.bite+=e,t.hp-e<.01?t4(t,t.hp):(t.hp-=e,Q.bite>5&&(Q.bite=0,t.hit=.15));return}let t=a2,n=Ip.find(e=>e.squeeze);t&&n&&(t.bite=(t.bite??0)+e,n.hp=n.hp-e<.01?0:n.hp-e,n.hp>0?t.bite>5&&(t.bite=0,n.hit=.15,m_(`Il tubo cede…`)):(C2(),Py.push(_2(n)),m_(`Il tubo si spezza${n.wet?` e perde acqua`:``}${n===Lp?`: ora dal vuoto si atterra qui`:``}`)))}function _2(e){let t=nm(Ay,e);return{x:e.x,y:e.y-.4,z:e.z,vx:0,vy:0,vz:0,r:.4,box:!0,cool:0,pull:1.7,hp:X.pieceHp,hpMax:X.pieceHp,hit:0,hx:e.x,hz:e.z,mesh:t,tube:{piece:t,of:e,fresh:!0}}}var v2=(e,t=Vy[J])=>{for(let n of[...t.enemies])n.y>-.1&&n.y<e.y+.8&&Math.hypot(n.x-e.x,n.z-e.z)<.8&&(Z2(n,n.hp,t),m_(`Schiacciato!`))},y2=()=>J===Lp.fl+1&&Lp.hp<=0;function b2(e){let t=Math.max(Wu,Math.min(Gu,Uu.x+Uu.v*e)),n=t-Uu.x;if((t===Wu||t===Gu)&&(Uu.v=0),!n)return;let r=e=>e.y>-.05&&e.y<2.5&&Math.abs(e.vy)<.01&&ud(e.x,e.z)===`V`&&_d(e.x,e.z)===0,i=[...Vy[Hu.from].enemies,...Vy[Hu.from].crates,...Ly?.fl===Hu.from?[Ly]:[],...Z.liquid||J!==Hu.from?[]:[Z]].filter(r),a=J===Hu.from&&Z.liquid?new Set([...Z.chain,...$?[$.e]:[],...Ky?.c??[]].filter(e=>e.ny&&Math.abs(e.y)<.01&&ud(e.x,e.z)===`V`)):[];Uu.x=t;for(let e of i)e.x+=n;for(let e of a)e.x+=n,Ju(e)}var x2=gd,S2=()=>Rf(Z.x,Z.z,Z.y,Py),C2=(e=1.2)=>{if(a2){Z.liquid&&Qf(Z.chain,a2,c2(a2)),a2=null;for(let e of Ip)e.squeeze=!1;o2=.8}Q&&=(Q.b.cool=.8,Q.b.spent=!0,Z.liquid&&Mf(Z.chain,Q.b),Q.b.box||(Q.b.stun=e),null)},w2=()=>Vy.forEach((e,t)=>{for(let n of e.enemies)n.actor.mesh.visible=t===J;for(let n of e.crates)n.mesh.visible=t===J});function T2(e){for(let e of[...Ny,...Py])(e.sunk||e.y<-.1&&y2())&&U2(e);ju(J+e),{enemies:Ny,crates:Py}=Vy[J],w2(),Z.y-=e*ku,t2.y-=e*ku,R4.place(),z4.move()}function E2(e,t,n,r){let i=(X.throwMin+(X.throwMax-X.throwMin)*r)*4;for(let r of e)r.mire||(r.vx=t*i,r.vz=n*i),r.cool=.8,r.hit=.12,r.box||(r.stun=1.2,Ep(r,Z.x,Z.z)&&m_(`Torcia spenta`))}function D2(e){for(let t of Tu){let n=t.x-b3[t.face][0]*.5,r=t.z-b3[t.face][1]*.5;!t.off&&!t.gone&&Math.hypot(e.x-n,(e.y-1.5)*.8,e.z-r)<.7&&(t.off=!0,m_(`Torcia spenta`))}}function O2(e,t){C2(),Fy=Uy=null,$=Ky=null,T2(e),t&&(Z.chain=[t,Md(t)],Z.x=t.x,Z.y=t.y,Z.z=t.z);let[n,r]=Qu(Lu.f,Z.x,Z.z),[i,a]=ud(Z.x,Z.z)===`S`&&r<1.2&&n>0?Zu(Lu.f,e>0?Lu.lo-Lu.len-.5:Lu.lo+.5,.5):[Z.x+(t?.nx??0)*.5,Z.z+(t?.nz??0)*.5];Z.safe={x:i,z:a},m_([`Piano di sotto`,`Piano di partenza`,`Piano di sopra`][J])}var k2=(e,t)=>{let[n,r]=Qu(zu.f,e,t);return J===zu.from&&Math.abs(n-zu.u)<zu.w/2+.1&&r>0&&r<zu.d+.1};function A2(e){let t=Zu(zu.f,0,1),n=Zu(zu.f,0,0),[r,i]=Zu(zu.f,zu.u,.012);return{x:r,y:e,z:i,nx:Math.round(t[0]-n[0]),ny:0,nz:Math.round(t[1]-n[1])}}function j2(e){let[t,n]=Qu(zu.f,e.x,e.z),r=Zu(zu.f,0,1),i=Zu(zu.f,0,0),a=Math.round(r[0]-i[0]),o=Math.round(r[1]-i[1]),s=J===zu.from&&e.ny&&Math.abs(e.y)<.01&&Math.abs(t-zu.u)<zu.w/2&&n>0&&n<zu.d;if(!s&&Wy===1&&(Wy=0),!Wy&&s){Wy=2;let[e,t]=Zu(zu.f,zu.u,.012);return O2(-1,{x:e,y:ku-2.1,z:t,nx:a,ny:0,nz:o}),!0}if(!Wy&&J===zu.from-1&&!e.ny&&n<.1&&n>0&&Math.abs(t-zu.u)<.9&&e.y>5.35){Wy=2;let[e,t]=Zu(zu.f,zu.u,zu.d+.3);return O2(1,{x:e,y:0,z:t,nx:0,ny:1,nz:0}),!0}let c=J===Lu.from&&e.y>6.7-.6,l=J===Lu.from+1&&e.y<-1.2;if(!(c||l)||ud(e.x,e.z)!==`S`)return!1;ju(J+(c?1:-1));let u=hd(e.x,e.z);return ju(J+(c?-1:1)),O2(c?1:-1,{x:e.x,y:u,z:e.z,nx:0,ny:1,nz:0}),!0}var M2=()=>Z.chain.some(e=>e.hole),N2=()=>M2()?$.far:$.e,P2=()=>!!$&&!!$.e.ny&&J<$.fl;function F2(e,t){let n=Md($.e);t&&n.ny&&(n.y=ku),Z.chain=t?[...e,{...$.far,hole:!0},n]:[...e,n]}function I2(){if(!Z.liquid||$||Q?.end===1||a2?.end===1)return;let e=Z.chain,t=e[e.length-1];if(Ky&&Zy-Ky.t<1.1&&Ky.fl===J){let n=0;Ky.c.forEach((e,r)=>{Nd(e,t)<Nd(Ky.c[n],t)&&(n=r)}),Nd(Ky.c[n],t)<.5&&e.push(...Ky.c.slice(n+1).map(Md))}let n=Md(e[e.length-1]),r=null;if(Z.lit)m_(`In luce: il punto si blocca, ma niente buco`);else if(!n.ny)r=ef(n);else if(J>0&&ud(n.x,n.z)===`.`){ju(J-1);let e=hd(n.x,n.z);ju(J+1),e>=0&&e<4&&(r={x:n.x,y:e,z:n.z,nx:0,ny:1,nz:0})}if($={e:n,fl:J,far:r,armed:!1,spare:new Set},r&&n.ny)for(let e of[...Ny,...Py])e!==Q?.b&&Math.abs(e.y)<.1&&Math.hypot(e.x-n.x,e.z-n.z)<.8&&K2(e);Ky=Fy=Uy=null,Z.anchor=1}function L2(){Q?.lift&&C2();let e=Z.chain.findIndex(e=>e.hole);e>=0&&(Z.chain.length=e+1,delete Z.chain[e].hole,Z.chain.length===1&&Z.chain.push(Md(Z.chain[0]))),$=null}function R2(){if(!Z.liquid||!$?.far||!$.e.ny)return;C2(),Fy=Uy=null;let e=!M2();T2(e?-1:1),$.armed=!1,F2([Md(e?$.far:$.e)],e),z4.move()}function z2(){if(!Z.liquid||Jy||$?.far)return null;let e=null,t=1.05,n=[...Z.chain,...m3(2)];for(let r of Vy[J].left)if(r.food){let i=Math.min(...n.map(e=>Math.abs(e.y-r.y)<.4?Math.hypot(e.x-r.x,e.z-r.z):9));i<t&&(t=i,e=r)}for(let r of Py){if(!(r.tube?.of.wet||r.dead&&r.dead.t>=.7)||r.sunk||r.y<-.01||Math.abs(hd(r.x,r.z)-r.y)>.05)continue;let i=Q?.b===r?0:Math.min(...n.map(e=>Math.abs(e.y-r.y)<.4?Math.hypot(e.x-r.x,e.z-r.z):9));i<t&&(t=i,e=r)}return e}function B2(){let e=z2();if(!e){Z.liquid&&!Jy&&!$?.far&&m_(`Niente da mangiare sotto l'ombra`);return}if(`s`in e&&Uh[e.s].hp&&Z.hp>=X.hpMax)return m_(`Vita già piena: tienila per dopo`);let t=Z.chain,n=Q?.b===e?Q.end:Nd(t[0],e)<=Nd(t[t.length-1],e)?0:1;C2(),$&&L2();let r={x:e.x,y:e.y,z:e.z,nx:0,ny:1,nz:0};n?Z.chain.push(r):Z.chain.unshift(r),Fy=Uy=Ky=null,Iy=[!1,!1],Z.anchor=n,`s`in e||(e.vx=e.vz=0),Jy={t:0,end:n,bit:!1,b:e}}function V2(e){let t=Jy;if(t.t+=e,!t.bit&&t.t>=wg.shut&&`s`in t.b){let e=Vy[J].left,n=Uh[t.b.s];t.bit=!0,e.splice(e.indexOf(t.b),1),tg(t.b.mesh),n.hp&&(Z.hp=Math.min(X.hpMax,Z.hp+n.hp),m_(`Vita ${Math.round(Z.hp)}/${X.hpMax}`)),n.x&&(hg.x+=n.x,m_(`Elemento X: ${hg.x}`))}!t.bit&&t.t>=wg.shut&&!(`s`in t.b)&&(t.bit=!0,t.b.mesh.removeFromParent(),Py.splice(Py.indexOf(t.b),1),t.b.tube?(Z.water=!0,m_(`Acqua: la prossima fiamma che tocchi si spegne`)):(Z.max+=wg.foe,Z.res+=wg.foe,m_(`Divorato: resistenza totale ${Z.max}`))),t.t>=wg.end&&(Jy=null)}function H2(){let e=Nd(Z.chain[0],N2()),t=!M2();$.far&&!$.e.ny&&(e>.5&&($.armed=!0),!$.armed||e>.28||($.armed=!1,F2([Md(t?$.far:$.e)],t),z4.move()))}function U2(e){let t=Vy[J],n=Vy[J-1];e.sunk=!1,e.vx=e.vy=e.vz=0,ju(J-1),e.y=Math.max(0,hd(e.x,e.z)),ju(J+1),W2(e,t,n),e.tube&&v2(e,n),e.fell=ku-e.y,G2(e,n)}function W2(e,t,n){if(e.box){let r=e;t.crates.splice(t.crates.indexOf(r),1),n.crates.push(r),r.hx=e.x,r.hz=e.z,r.mesh.visible=n===Vy[J]}else{let r=e;t.enemies.splice(t.enemies.indexOf(r),1),n.enemies.push(r),wp(r),r.hx=e.x,r.hz=e.z,r.actor.mesh.visible=n===Vy[J]}}function G2(e,t=Vy[J]){let n=e.fell??0;if(e.fell=void 0,!(n<X.fallMin)){if(e.box)t4(e,e.hpMax*n*X.fallBox,t);else{e.stun=Math.max(e.stun,1.5);let r=ou(n);r&&Z2(e,r,t)}}}var K2=e=>{e.sunk=!0,e.y=-.02,e.vx=e.vz=0,e.vy=-1};function q2(e,t,n){if(e.sunk)$?.e.ny&&J===$.fl&&(e.x+=($.e.x-e.x)*.25,e.z+=($.e.z-e.z)*.25),e.y<-1.6&&U2(e);else{if(e.y<-1.6&&y2())return U2(e);if(!(!$?.far||e.y>.1||e.y<0)){if($.e.ny){if(J!==$.fl)return;let t=Math.hypot(e.x-$.e.x,e.z-$.e.z);t>.8&&$.spare.delete(e),t<.38&&!$.spare.has(e)&&K2(e)}else for(let[r,i]of[[$.e,$.far],[$.far,$.e]])if(r.y<1.1&&J2(e,r,.1)&&-(t*r.nx+n*r.nz)>.4){e.x=i.x+i.nx*(e.r+.03),e.z=i.z+i.nz*(e.r+.03);return}}}}var J2=(e,t,n,r=.4)=>{let i=(e.x-t.x)*t.nx+(e.z-t.z)*t.nz,a=t.nx?e.z-t.z:e.x-t.x;return i>0&&i<e.r+n&&Math.abs(a)<r},Y2=(e,t)=>{let n={x:e.x,y:0,z:e.z,nx:0,ny:1,nz:0};return t.ny?[n]:[n,{...Md(t),x:t.nx?t.x:e.x,z:t.nx?e.z:t.z,y:.02}]};function X2(e,t,n,r,i,a,o){let s=e.b,c=N2(),l=M2();if(!t)return e.lift?(C2(),!0):!1;if(P2()){if(!e.lift){if(Math.hypot(s.x-c.x,s.z-c.z)>.4||i>-.5)return!1;e.lift={nx:0,nz:0}}let t=Math.min(1,o*8);if(s.vx=s.vz=s.vy=0,s.x+=(c.x-s.x)*t,s.z+=(c.z-s.z)*t,s.y=Math.max(c.y,s.y+(Math.abs(i)>.15?-i:0)*X.liftSpeed*o),s.y===c.y&&i>.3)e.lift=null,F2(Y2(s,c),!0);else if(s.y>6){W2(s,Vy[J],Vy[J+1]),T2(1),e.lift=null,s.y=0,$.spare.add(s);for(let e=0;e<12;e++){let t=e*Math.PI/6+$y,n=$.e.x+Math.sin(t)*.72,r=$.e.z+Math.cos(t)*.72,[i,a]=mf(n,r,0,s.r,!0);if(hd(n,r)===0&&Math.hypot(i-n,a-r)<.05||e===11){s.x=i,s.z=a;break}}F2(Y2(s,$.e),!1),z4.move()}return!0}if(c.ny){let t=Math.hypot(s.x-c.x,s.z-c.z);return t>.8&&$.spare.delete(s),!$.far||t>.35||$.spare.has(s)?!1:(W2(s,Vy[J],Vy[J-1]),T2(-1),s.y=ku-.9,s.vx=s.vz=s.vy=0,e.lift={nx:0,nz:0},$.armed=!1,F2([Md($.far)],!0),z4.move(),!0)}let[,u]=Xd(c.nx,c.nz,n.x,n.z,r,i,$y),d=c.y-.5,f=a>.05&&u>-.2?Math.max(u,.6):u,p=()=>{let t=l?$.e:$.far;s.x=t.x+t.nx*(s.r+.03),s.z=t.z+t.nz*(s.r+.03),s.vx=s.vz=0,e.into=0,$.armed=!1,e.lift&&={nx:t.nx,nz:t.nz},F2(e.lift?[{...Md(t),y:Math.min(t.y,s.y+.4)}]:Y2(s,t),!l),z4.move()};if(!e.lift){if(!J2(s,c,.2,1.6)||f<.4)return!1;if(d<.2)return!$.far||!J2(s,c,.2)?!1:(p(),!0);e.lift={nx:c.nx,nz:c.nz},e.into=0}let m=c.nx?`z`:`x`,h=(Math.abs(f)>.15?f:0)*X.liftSpeed*o,g=d-s.y;if(s.vx=s.vz=s.vy=0,e.strain=0,h>0&&(s[m]+=(c[m]-s[m])*Math.min(1,h/Math.max(.01,g))),c.nx?s.x=c.x+c.nx*(s.r+.03):s.z=c.z+c.nz*(s.r+.03),s.y=Math.max(0,Math.min(d,s.y+h)),s.y===0&&h<0)return e.lift=null,F2(Y2(s,c),l),!0;let _={...Md(c),y:Math.min(c.y,s.y+.4)};return _[m]=s[m],F2([_],l),e.into=s.y>=d-.02&&u>.4?(e.into??0)+o:0,e.into>.4&&$.far&&p(),!0}function Z2(e,t,n=Vy[J],r=Z){e.hp-=t,e.hit=.15,n===Vy[J]&&Tp(e,r.x,r.z),e.hp<=0&&e4(e,n)}var Q2=7,$2={z_uomo:{cw:144,ch:144,ax:72,ay:113,px:1.5},z_donna:{cw:144,ch:144,ax:72,ay:119,px:1.27}};function e4(e,t,n=!1){if(Q?.b===e&&C2(),e.actor.mesh.removeFromParent(),v3(e),t.enemies.splice(t.enemies.indexOf(e),1),n)return;let r=new xu({img:q[e.sheet+`_morte`],...$2[e.sheet]},Ay);r.mesh.visible=t===Vy[J];let i={x:e.x,y:e.y,z:e.z,vx:e.vx,vy:e.vy,vz:e.vz,r:.4,box:!0,flat:!0,cool:Math.max(0,e.cool),spent:e.spent,sunk:e.sunk,top:e.top,pull:1.7,hp:X.corpseHp,hpMax:X.corpseHp,hit:0,hx:e.x,hz:e.z,mesh:r.mesh,dead:{id:e.id,actor:r,fx:e.fx,fz:e.fz,dir:e.dir,t:0}};$?.spare.has(e)&&$.spare.add(i),t.crates.push(i)}function t4(e,t,n=Vy[J]){let{crates:r}=n,i=e.item&&Hh[e.item.k],a=n===Vy[J];if(e.hp-=t,e.hit=.15,i&&a&&Hy.burst(e.x,e.y+Math.min(1,i.h),e.z,e.hp>.001?5:20),!(e.hp>.001)){if(Q?.b===e&&C2(),i){tg(e.mesh),r.splice(r.indexOf(e),1);let t=Wh(),a=Math.max(0,e.y);n.left.push(w1(Ay,i.junk,e.x,a,e.z,!1)),t&&n.left.push(w1(Ay,t,e.x+.28,a,e.z+.28,!0)),m_(eg(`Distrutto`,t))}else e.mesh.removeFromParent(),r.splice(r.indexOf(e),1),m_(e.flat?`Cadavere distrutto`:`Pezzo di tubo distrutto`)}}function n4(){if(!Z.liquid)return;if(Jy){Z.res=Math.max(1,Z.res);return}let e=Z.chain[Z.anchor&&!M2()?Z.chain.length-1:0];if(a2&&C2(),$=Ky=null,Z.liquid=!1,Z.y=e.y,Z.vy=Z.vx=Z.vz=0,[Z.x,Z.z]=mf(e.x+e.nx*X.body,e.z+e.nz*X.body,e.y,X.body),Q){let e=Q.b,t=Math.atan2(Z.z-e.z,Z.x-e.x),n=e.r+X.body+.25;if(Math.hypot(Z.x-e.x,Z.z-e.z)<n)for(let r of[0,.8,-.8,1.6,-1.6,2.4,-2.4,3.14]){let i=e.x+Math.cos(t+r)*n,a=e.z+Math.sin(t+r)*n,[o,s]=mf(i,a,0,X.body);if(x2(i,a)===0&&Math.hypot(o-i,s-a)<.05){Z.x=i,Z.z=a;break}}C2(),Z.inv=Math.max(Z.inv,.8)}[Z.x,Z.z]=Lf(Z.x,Z.z,Z.y,X.body,Py),Z.act={k:`out`,t:0,d:X.transDur}}function r4(e=!1){if(Z.res<X.decoyCost)return m_(`Resistenza troppo bassa`);Z.res-=X.decoyCost,Ly={x:Z.x,y:Z.y,z:Z.z,vy:0,fl:J,hp:X.decoyRes,hpMax:X.decoyRes,cool:0,fx:Z.fx,fz:Z.fz,row:U4,shot:W4,gone:0,fight:e?{left:oh.fight,cd:0,limit:oh.fight*2,walk:0}:void 0},e&&m_(`L'esca attacca!`)}var i4=(e,t)=>t.filter(t=>t.y>-.05&&Math.abs(t.y-e.y)<.6&&Math.hypot(t.x-e.x,t.z-e.z)<oh.seek&&Td(e.x,e.z,t.x,t.z)).sort((t,n)=>Math.hypot(t.x-e.x,t.z-e.z)-Math.hypot(n.x-e.x,n.z-e.z))[0];function a4(e,t,n){let r=Ly,i=r.fight,a=i4(r,e);i.limit-=n,i.cd-=n;let o=!1;if(a){let e=a.x-r.x,s=a.z-r.z,c=Math.hypot(e,s)||1;if(r.fx=e/c,r.fz=s/c,c>.9){let e=Math.min(c-.85,oh.speed*n);[r.x,r.z]=mf(r.x+r.fx*e,r.z+r.fz*e,r.y,X.body),[r.x,r.z]=Lf(r.x,r.z,r.y,X.body,t),i.walk+=n*18,o=!0}else i.cd<=0&&(i.cd=X.meleeCd,i.walk=Math.floor(i.walk)+1,o4(a,r.fx,r.fz,r,Vy[r.fl]))}o||(i.left-=n),r.shot=hu(i.cd,X.meleeCd,o,i.walk),(i.left<=0||i.limit<=0)&&(r.gone=.001)}function o4(e,t,n,r,i=Vy[J],a=.6){for(let r=a;r>.01;r-=.6){let i=Math.min(.6,r),[a,o]=mf(e.x+t*i,e.z+n*i,0,X.body,!0);if(e.mire||x2(a,o)!==0)break;e.x=a,e.z=o}Z2(e,X.melee,i,r)}function s4(){return Math.abs(Z.y)>.05||Z.vy!==0?null:Ny.filter(e=>{let t=e.x-Z.x,n=e.z-Z.z,r=Math.hypot(t,n);return e.y>=0&&e.y<.05&&r<=oh.dive&&(r<.4||(t*Z.fx+n*Z.fz)/r>.3)&&_d(e.x,e.z)===0&&Td(Z.x,Z.z,e.x,e.z)}).sort((e,t)=>Math.hypot(e.x-Z.x,e.z-Z.z)-Math.hypot(t.x-Z.x,t.z-Z.z))[0]??null}function c4(e){let t={x:e.x,z:e.z},n=Math.hypot(e.fx,e.fz)||1;zy={t:0,from:{x:Z.x,z:Z.z},at:t,out:gh(t,e.fx/n,e.fz/n,.85,(n,r)=>{let[i,a]=mf(n,r,0,X.body),[o,s]=Lf(n,r,0,X.body,Py);return _d(n,r)===0&&Math.hypot(i-n,a-r)<.05&&Math.hypot(o-n,s-r)<.05&&Td(t.x,t.z,n,r)&&!Ny.some(t=>t!==e&&Math.hypot(t.x-n,t.z-r)<.5)})??{x:Z.x,z:Z.z},r:.62,done:!1,e},e.stun=Math.max(e.stun,dh+.15),e.vx=e.vz=0,Z.act=null,Z.vx=Z.vz=Z.vy=0,Z.moving=!1}function l4(e){let t=zy,n=t.e;t.t+=e;let r=ph(t);if(Z.x=r.x,Z.y=r.y,Z.z=r.z,!t.done&&mh(t)&&(t.done=!0,Ny.includes(n)&&(n.mire||m_(`Sprofondato!`),n.mire=!0,n.vx=n.vz=0)),t.t<.94)return;Z.y=0,Z.inv=Math.max(Z.inv,.3);let i=t.at.x-Z.x,a=t.at.z-Z.z,o=Math.hypot(i,a);o>.1&&(Z.fx=i/o,Z.fz=a/o,v4(Z.fx,Z.fz)),zy=null}function u4(e,t,n){let r=Ly;if(r.gone||r.fight&&(a4(e,t,n),r.gone))return;let i=Rf(r.x,r.z,r.y,t);r.cool-=n,r.vy-=X.gravity*n,r.y+=r.vy*n,r.y<=i&&r.y>i-.5&&(r.y=i,r.vy=0),jd(r.x,r.z,r.y)&&(r.hp-=X.resDrain*n);for(let t of e)r.cool>0||t.stun>0||t.y<0||t.y>.05||Q?.b===t||Math.hypot(r.x-t.x,r.z-t.z)>=.6||r.y>=.8||!Td(t.x,t.z,r.x,r.z)||!d4(t,r)||(r.hp-=X.decoyHit,r.cool=1.2,t.atk=.5,t.fx=r.x-t.x,t.fz=r.z-t.z,t.mind.ang=Math.atan2(t.fz,t.fx));r.y<-1.6&&y2()&&(r.fl=Lp.fl,r.y+=ku),(r.hp<=0||r.y<-5)&&(r.gone=.001)}var d4=(e,t)=>!e.mire||(t.x-e.x)*e.fx+(t.z-e.z)*e.fz>.35*Math.hypot(t.x-e.x,t.z-e.z)*Math.hypot(e.fx,e.fz),f4=e=>Ly&&!Ly.gone&&Ly.fl===e?[{bait:!0,x:Ly.x,z:Ly.z,human:!0,seen:!0,noisy:!0,pts:[{x:Ly.x,y:Ly.y+1,z:Ly.z}]}]:[],p4=()=>Su.flatMap((e,t)=>e.flatMap((e,n)=>e===`D`?[[n+.5,t+.5]]:[]));function m4(e){if(Yy||Xy)return;if(N4)return N4.action(e);if(Jy||zy)return;if(e===`human`)return n4();if(e===`pin`)return I2();if(e===`floor`)return $?.far&&$.e.ny?R2():B2();if(Z.liquid)return;let t=Ry.press(e);t&&e===`shadow`&&s4()||t&&e===`decoy`&&i4(Z,Ny)?Ry.queue.push(e===`shadow`?`dive`:`fight`):e===`melee`&&Z.act?.k===`melee`?Ry.queue.length||Ry.queue.push(e):(Ry.queue.length=0,_4(e))}function h4(){let e=Ry.next(Z.act?.k===`melee`?Z.act.t:null);if(e){if(e===`dive`){let e=s4();e?c4(e):_4(`shadow`)}else e===`fight`?r4(!!i4(Z,Ny)):_4(e)}}function g4(e,t=!1){i2.want=!1,i2.wall=t?{x:Z.x,y:Z.y,z:Z.z}:null,Ry.clear(),Z.liquid=!0,Z.chain=[e,Md(e)],Z.va=[0,0,0,0],Z.vb=[0,0,0,0],Z.anchor=0,a2=Fy=Uy=null,Iy=[!1,!1],Z.act={k:`in`,t:0,d:t?.2:X.transDur}}function _4(e){if(e===`shadow`){if(Z.res<5)return m_(Z.tired?`Resistenza finita: aspetta`:`Resistenza troppo bassa`);if(Z.y!==S2()){i2.want=!0;return}g4(k2(Z.x,Z.z)&&Z.y<.01?A2(.35):ud(Z.x,Z.z)===`V`&&Math.abs(Z.x-Uu.x)>Hu.deck?{x:Z.x,y:.35,z:Hu.z1-.012,nx:0,ny:0,nz:-1}:{x:Z.x,y:hd(Z.x,Z.z),z:Z.z,nx:0,ny:1,nz:0})}if(e===`jump`&&i2.jump(Z,Z.vy===0&&Z.y===S2(),X.jumpVel,X.jumpVel2),e===`decoy`&&r4(),e===`melee`){let e=i2.strike(Z),t=[...Py];for(let t of[...Ny]){let n=t.x-Z.x,r=t.z-Z.z,i=Math.hypot(n,r);i<X.meleeRange&&(i<.4||(n*Z.fx+r*Z.fz)/i>.2)&&o4(t,Z.fx,Z.fz,Z,Vy[J],e.push)}for(let e of t){let t=e.x-Z.x,n=e.z-Z.z,r=Math.hypot(t,n);r<X.meleeRange&&Z.y<.68&&(t*Z.fx+n*Z.fz)/r>.5&&t4(e,X.melee)}for(let[e,t]of p4()){let n=e-Z.x,r=t-Z.z,i=Math.hypot(n,r);i<X.meleeRange&&Z.y<1&&(n*Z.fx+r*Z.fz)/i>.5&&!Fu(e,t)&&!Pu(e,t,X.melee)&&m_(`Porta distrutta`)}}}var v4=(e,t)=>{let n=e*Math.cos($y)-t*Math.sin($y);Math.abs(n)>.15&&(Z.right=n>0)},y4=(e,t,n)=>{let r=Math.atan2(e*Math.cos($y)-t*Math.sin($y),e*Math.sin($y)+t*Math.cos($y))/(Math.PI/4);return Math.abs(((r-n+4)%8+8)%8-4)<.62?n:(Math.round(r)+8)%8},b4={name:`CODA`,place:`ospedale-1`,at:{x:-1,y:0,z:-9.8}},x4=[`#silo`,`#torre`,`#citta`].includes(location.hash)?location.hash:``,S4=x4===`#silo`,C4=!1;try{C4=!x4&&localStorage.getItem(`scorciatoia`)===`1`}catch{}var w4=()=>C4||x4===`#citta`,T4=()=>!C4&&!S4&&x4!==`#torre`,E4=w4(),D4=null;function O4(){let e=x_();if(!D4)return e;D4===`new`&&(D4={x:e.mx,y:e.my});let t=Math.hypot(e.mx,e.my),n=Math.hypot(D4.x,D4.y);return t>.15&&n>.15&&(e.mx*D4.x+e.my*D4.y)/(t*n)>.6?{...e,mx:0,my:0}:(D4=null,e)}var k4=!1,A4=X.resMax,j4,M4,N4=null;function P4(){o3.forEach(e=>e.mesh.visible=!1),C2(),Jy=null,Fy=Uy=$=Ky=null,Ly=zy=null,Ry.clear(),By.clear(),Yy=``,R4.show(!1),z4.update(!1,[],0,1,Zy,0,0,null),B4([],!1);for(let e of Vy){for(let t of e.enemies)t.actor.mesh.visible=!1,t.held&&(t.held.mesh.visible=t.held.actor.mesh.visible=!1);for(let t of[...e.crates,...e.left])t.mesh.visible=!1}}function F4(){j4.exit(),N4=null,D4=`new`,R4.show(!0),ju(Bu.from),{enemies:Ny,crates:Py}=Vy[J],w2(),R4.place(),Cu.exitOpen=!0,R4.exit.forEach(e=>e.obj.visible=!1);let[e,t]=Zu(Bu.f,Bu.u+Bu.len-1.1,(Bu.d0+Bu.d1+1)/2),[n,r]=Zu(Bu.f,Bu.u+Bu.len-2.1,(Bu.d0+Bu.d1+1)/2);Object.assign(Z,{x:e,z:t,y:gd(e,t),fx:n-e,fz:r-t,vx:0,vy:0,vz:0,liquid:!1,act:null,safe:{x:e,z:t}}),Iy=[!1,!1],Wy=0,Qy=Bu.f,$y=Bu.f*Math.PI/2+Math.PI/4,t2.set(e,Z.y,t),z4.move(),z4.ferry(),R4.update(Zy,-1,Z),m_(`La torre`)}function I4(e,t){N4===j4?j4.exit():P4(),o3.forEach(e=>e.mesh.visible=!1),N4=M4,M4.enter(Z,e,t)}function L4(e=Z.max,t=Z.water){if(D4=`new`,E4)return P4(),N4=j4,j4.enter(Z,`torre`);P4(),A4=e,k4=t,N4=j4,Z=r2(),Z.max=Z.res=e,Z.water=t,j4.enter(Z)}var R4,z4,B4,V4,H4,U4=0,W4=[`fermo`,0],G4;function K4(e){return{enemies:Eu.map((t,n)=>({id:e*100+n,x:t.x,z:t.z,y:0,vx:0,vy:0,vz:0,r:X.body,box:!1,cool:0,stun:0,pull:1.9,hpMax:X.foeHp,hx:t.x,hz:t.z,hp:X.foeHp,hit:0,walk:0,fx:0,fz:1,wx:0,wz:0,dir:0,atk:0,sheet:t.sheet,mind:op(),actor:new xu({img:q[t.sheet+`8`],...t.sheet===`z_uomo`?{cw:112,ch:112,ax:56,ay:97,px:1.5}:{cw:124,ch:124,ax:62,ay:109,px:1.27}},Ay)})),crates:C1(Ay,e),left:[]}}function q4(){if(N4===j4&&(Z.hp<=0||S4))return L4(A4,k4);if(N4===M4&&Z.hp<=0&&M4.inside){let{max:e,water:t}=Z;return Z=r2(),Object.assign(Z,{max:e,res:e,water:t,hp:X.hpMax}),Yy=``,D4=`new`,Ry.clear(),M4.retry(Z)}N4&&(N4.exit(),N4=null,R4.show(!0)),M4?.wipe(),Sg(),Gg(),E4=w4();for(let e of Vy){for(let t of e.enemies)t.actor.mesh.removeFromParent(),v3(t);for(let t of e.crates)t.mesh.removeFromParent();for(let t of e.left)tg(t.mesh)}Q=a2=Fy=Uy=$=Ky=Jy=null,Uu.x=Gu,Uu.v=0;for(let e of Au){e.doors.clear(),e.wood.clear();for(let t of e.torches)t.off=t.gone=!1}Iy=[!1,!1],Vy=Au.map((e,t)=>(ju(t),K4(t))),ju(1),{enemies:Ny,crates:Py}=Vy[J],Wy=0,Vy.forEach((e,t)=>{for(let n of e.enemies)n.actor.mesh.visible=t===J;for(let n of e.crates)n.mesh.visible=t===J}),Rp(),Z=r2(),Ly=zy=null,Ry.clear(),By.clear(),Cu.exitOpen=!1,Yy=``,Qy=Du.face,$y=Math.PI/4,t2.set(Z.x,0,Z.z),R4.exit.forEach(e=>e.obj.visible=!0),R4.plate(!1,-1),R4.place(),z4.move(),z4.ferry(),R4.update(Zy,-1,Z),M4&&r3()}function J4(){M4.gift=w4()?`ospedale-fogne`:``,C4?I4(b4.place,b4.at):w4()&&I4()}var Y4=`partita`,X4=e=>Math.round(e*100)/100,Z4=()=>{try{return localStorage.getItem(Y4)}catch{return null}};function Q4(){return{v:2,hp:Z.hp,res:Z.res,max:Z.max,water:Z.water,x:hg.x,lv:hg.lv,cards:[...Hg],city:M4.pack(),silo:j4.boss.hp<=0?j4.pack():null,tower:{raft:X4(Uu.x),pipes:Ip.map(e=>[e.hp,e.wet]),floors:Au.map((e,t)=>({torches:e.torches.map(e=>e.gone?2:+!!e.off),wood:[...e.wood],foes:Vy[t].enemies.map(e=>[e.id,X4(e.x),X4(e.z),X4(e.fx),X4(e.fz),e.hp,e.mind.torch]),dead:Vy[t].crates.flatMap(e=>e.dead?[[e.dead.id,X4(e.x),X4(e.z),X4(e.dead.fx),X4(e.dead.fz),e.hp]]:[]),tubes:Vy[t].crates.flatMap(e=>e.tube?[[e.tube.of.k,X4(e.x),X4(e.z),e.hp]]:[]),items:Vy[t].crates.flatMap(e=>e.item?[[e.item.id,X4(e.x),X4(e.z),X4(e.hp)]]:[]),left:Vy[t].left.map(e=>[e.s,X4(e.x),X4(e.y),X4(e.z),+!!e.food])}))}}}var $4=!1;function e3(){try{return localStorage.setItem(Y4,JSON.stringify(Q4())),!0}catch{return!1}}function t3(e){if(e.v===1){e.v=2,e.tower.pipes=e.tower.pipes.map(([e,t])=>[e*20,t]);for(let t of e.tower.floors)t.wood=t.wood.map(([e,t])=>[e,t*6]),t.foes=t.foes.map(([e,t,n,r,i,a,o])=>[e,t,n,r,i,a*X.foeHp/6,o]),t.dead=t.dead.map(([e,t,n,r,i,a])=>[e,t,n,r,i,a*5]),t.tubes=t.tubes.map(([e,t,n,r])=>[e,t,n,r*1.5]);for(let t of Object.values(e.city.memo))for(let e of t.p)e[3]>0&&(e[3]=9999)}return e.v===2?e:null}function n3(e){Sg(e.x,e.lv),Object.assign(Z,{hp:e.hp,res:e.res,max:e.max,water:e.water}),e.cards.forEach(Wg),Hg.has(`ospedale-est`)&&Wg(`ospedale-fogne`),Uu.x=e.tower.raft,Ip.forEach((t,n)=>{[t.hp,t.wet]=e.tower.pipes[n]});let t=new Map(Vy.flatMap(e=>e.enemies.splice(0)).map(e=>[e.id,e])),n=J;if(e.tower.floors[0].items){let t=new Map(Vy.flatMap(e=>{let t=e.crates.filter(e=>e.item);return e.crates=e.crates.filter(e=>!e.item),t}).map(e=>[e.item.id,e]));e.tower.floors.forEach((e,n)=>{ju(n);for(let[r,i,a,o]of e.items){let e=t.get(r);e&&(t.delete(r),Object.assign(e,{x:i,z:a,hx:i,hz:a,hp:o,y:Math.max(0,hd(i,a))}),Vy[n].crates.push(e))}Vy[n].left=e.left.map(([e,t,n,r,i])=>w1(Ay,e,t,n,r,!!i))});for(let e of t.values())tg(e.mesh)}e.tower.floors.forEach((e,n)=>{ju(n);let r=Vy[n];Au[n].torches.forEach((t,n)=>{t.off=e.torches[n]===1,t.gone=e.torches[n]===2});for(let[t,r]of e.wood)Au[n].wood.set(t,r);for(let[n,i,a,o,s,c,l]of e.foes){let e=t.get(n);e&&(t.delete(n),Object.assign(e,{x:i,z:a,fx:o,fz:s,hp:c,hx:i,hz:a,y:Math.max(0,hd(i,a))}),e.mind.torch=l,r.enemies.push(e))}for(let[n,i,a,o,s,c]of e.dead){let e=t.get(n);if(!e)continue;t.delete(n),Object.assign(e,{x:i,z:a,fx:o,fz:s,y:Math.max(0,hd(i,a))}),r.enemies.push(e),e4(e,r);let l=r.crates[r.crates.length-1];l.hp=c,l.dead.t=9}for(let[t,n,i,a]of e.tubes){let e=_2(Ip[t]);Object.assign(e,{x:n,z:i,hx:n,hz:i,hp:a,y:Math.max(0,hd(n,i))}),e.tube.fresh=!1,r.crates.push(e)}});for(let e of t.values())e.actor.mesh.removeFromParent(),v3(e);ju(n),{enemies:Ny,crates:Py}=Vy[J],z4.ferry(),e.silo&&j4.unpack(e.silo),M4.wipe(e.city.memo),I4(e.city.place,e.city.at)}function r3(){let e=T4()?Z4():null;if(!e)return J4();let t;try{t=t3(JSON.parse(e))}catch{return J4()}t?(E4=!0,M4.gift=``,n3(t)):J4()}function i3(){try{localStorage.removeItem(Y4)}catch{}Z.hp=X.hpMax,q4()}function a3(){C4=!C4;try{localStorage.setItem(`scorciatoia`,C4?`1`:`0`)}catch{}Z.hp=X.hpMax,q4()}var o3=[];function s3(){let e=J;o3=Au.map((e,t)=>{ju(t);let n=Qg(Zg(ih().g,()=>`torre `+[`sotto`,`centro`,`sopra`][t]).filter(e=>e.v[0][1]>=-.01),e=>e<11?0:1,8);return n.mesh.visible=!1,Ay.add(n.mesh),n}),ju(e)}function c3(e){Jy&&V2(e);let t=Jy?{mx:0,my:0,ax:0,ay:0,lh:!Jy.end,rh:!!Jy.end}:O4(),n=(e,t)=>{let n=Math.min(1,Math.hypot(e,t)),r=Math.cos($y),i=Math.sin($y),a=t*Math.sqrt(3),o=e*r+a*i,s=-e*i+a*r,c=Math.hypot(o,s)||1;return{x:o/c*n,z:s/c*n,mag:n}},r=n(t.mx,t.my),i=n(t.ax,t.ay);if(zy)for(let e of[r,i])e.x=e.z=e.mag=0;if(r.mag>.15&&(Z.fx=r.x/r.mag,Z.fz=r.z/r.mag,v4(Z.fx,Z.fz)),Z.inv-=e,Z.act&&(Z.act.t+=e)>=Z.act.d&&(Z.act=null),!Z.liquid&&!zy&&h4(),Wy===2){let e=[r,i].map((e,t)=>e.mag>.15&&e.x*Gy[t].x+e.z*Gy[t].z>.6*e.mag*Math.hypot(Gy[t].x,Gy[t].z)&&Math.hypot(Gy[t].x,Gy[t].z)>.15);!e[0]&&!e[1]?Wy=1:[r,i].forEach((n,r)=>{e[r]&&(n.x=n.z=n.mag=0,r?t.ax=t.ay=0:t.mx=t.my=0)})}else Gy=[{x:r.x,z:r.z},{x:i.x,z:i.z}];if(Z.liquid){$&&t.rh&&i.mag>.15&&L2(),t.rh&&i.mag>.15&&(qy=!0),Iy[1]&&!t.rh&&!$&&!Q&&!a2&&(qy||!Ky||Zy-Ky.t>1)&&(Ky={c:Z.chain.map(Md),t:Zy,fl:J},qy=!1),($?[0]:[0,Z.chain.length-1]).some(e=>j2(Z.chain[e]))&&(Iy=[t.lh,t.rh]),$&&(Z.anchor=1,i.x=i.z=i.mag=0,t.ax=t.ay=0);let n=Z.chain,a=[t.lh,t.rh||!!$],o=Q?[]:[...Ny,...Py],s=s2(),c=e=>{Df(e,o),qf(e,s)},l=0,u=null;for(let e of o)if(e.cool<=0){let t=Math.abs(Af(n,e));if(e.spent&&t<2.6&&(e.spent=!1),e.spent)continue;t>l&&(l=t,u=e)}for(let e of s)l=Math.max(l,Math.abs(Yf(n,e)));let d=X.reach+($?1.2:0),f=X.stretchMax*Z.res/X.resMax+d*(Q||a2?1:Math.min(1,l/gf)),p=Q?Math.max(Ef(Q.b),f-Tf(Q.b)):f;l2=p,u2=0;let m=X.stretchMax*Z.res/X.resMax,h=u?Math.max(Ef(u),m+d-Tf(u)):m,g=Q||a2||!u||M2()?1/0:m+(Math.min(m,h)-m)*Math.max(0,Math.min(1,(l-3.25)/.8));z4.coil(l>1.8),a[0]!==a[1]&&(Z.anchor=+!a[0]);for(let l of[0,1]){let d=l?Z.vb:Z.va,f=l?i:r,m=l?t.ax:t.mx,h=l?t.ay:t.my;if([f.x,f.z,m,h].forEach((t,n)=>d[n]+=((a[l]?t:0)-d[n])*Math.min(1,e*10)),!($&&l)&&Q?.end!==l&&a2?.end!==l&&(a[l]||l===Z.anchor)){let t=n[l?n.length-1:0],r=Md(t);Math.hypot(d[0],d[1])>.02&&(Zd(t,d[0],d[1],d[2],d[3],$y,X.liquidSpeed*e),l!==Z.anchor&&af(n)>.7&&(Of(t,r,o),a2||Jf(t,r,s)),of(n,l,r)),kf(n,o),Xf(n,s),af(n)>p*.9&&cf(n,8,.6,c);let i=af(n)-p-(Q||a2?.25:0);i>0&&sf(n,l,i);let a=n[0],f=n[n.length-1],m=l?f:a,h=Math.hypot(a.x-f.x,a.y-f.y,a.z-f.z)-g;h>0&&(l===Z.anchor||Math.hypot(m.x-u.x,m.z-u.z)>u.r+1)&&sf(n,l,Math.min(h,(X.liquidSpeed+4)*e))}}let _=+!Z.anchor;if(Iy[_]&&!a[_]&&a[1-_]&&!Q&&!a2){let e=af(n);if(Fy=If(n,_,e,p,[...Ny,...Py]),!Fy&&_===0&&t.rh&&!M2()&&e>=1){let t=nf(n);Fy={hits:[],dx:0,dz:0,power:Math.min(1,(e-1)/Math.max(.5,p-1))},Uy={t,left:0,all:0,power:Fy.power}}}if(a[_]&&(Fy=null,Uy&&=null),Iy=a,Fy)sf(n,_,X.snapSpeed*e),af(n)<.45&&(E2(Fy.hits,Fy.dx,Fy.dz,Fy.power),Uy?($&&L2(),Uy.left=Uy.all=X.dashMin+(X.dashMax-X.dashMin)*Uy.power):D2(n[n.length-1]),Fy=null);else if(Uy){let t=X.dashSpeed*(.35+.65*Uy.left/Uy.all)*e;for(Uy.left-=t;t>1e-6&&Uy;t-=.05){let e=rf(n,Uy.t,Math.min(t,.05)),r=n[n.length-1];if(D2(r),!e){Uy=null;break}Uy.t=e;let i=Math.hypot(e[0],e[2]),a=r.ny?[...Ny,...Py].filter(e=>e.cool<=0&&Math.abs(e.y-r.y)<.5&&Math.hypot(e.x-r.x,e.z-r.z)<e.r+.2):[];a.length&&i>.1&&(E2(a,e[0]/i,e[2]/i,Uy.power),Uy=null)}Uy&&Uy.left<=0&&(Uy=null);let r=af(n)-1.1;r>0&&sf(n,0,r)}else if(!(a[0]&&a[1])&&Q?.end!==_&&a2?.end!==_){let t=Math.max(3,af(n)*3.2)*e,r=P2()&&M2();sf(n,_,r?Math.min(t,af(n)-.001):t),r&&n[0].hole&&n.unshift(Md(n[0]))}if(uf(n,e,()=>{kf(n,o),Xf(n,s)},c),$&&!Q&&!a2&&!Fy&&a[0]&&r.mag>.15&&(H2(),n=Z.chain),(o2-=e)<=0&&!Q&&!a2&&!Fy&&!Uy&&(a2=Zf(n,s,a,_,!!$))&&m_(a2.i>1?`Presa! Tira i due punti in direzioni opposte`:`Presa! Trascina la piattaforma`),a2)m2(n,a,[r,i],p,e);else if(Q)h3(n,a,[r,i],[t.mx,t.my],p,e),n=Z.chain;else if(!Fy)for(let e of o){let t=Af(n,e);if(e.cool>0||e.spent||e.y<0||Math.abs(t)<gf)continue;let r=_f(n,a,_,!!$,t=>Math.abs(t.y)<.6&&Math.hypot(t.x-e.x,t.z-e.z)<e.r+.35);Q={b:e,end:r,t:0,bite:0,strain:0,free:0,squeeze:!1,tight:0,spin:r?Math.sign(t):-Math.sign(t)},e.vx=e.vz=0,jf(n,r,e),m_(`Preso!`);break}let v=n[0],y=M2()?v:n[n.length-1];if(Z.x=(v.x+y.x)/2,Z.z=(v.z+y.z)/2,Z.y=(v.y+y.y)/2,Z.moving=Math.hypot(Z.va[0],Z.va[1])>.15||Math.hypot(Z.vb[0],Z.vb[1])>.15,Z.water)for(let e of[v,y])u3(e);Z.lit=[v,y].some(e=>jd(e.x+e.nx*.05,e.z+e.nz*.05,e.y));let b=(Z.lit?X.resDrain:0)+(Ip.some(e=>e.squeeze)?X.crushCost:0)+(Q?Q.squeeze?X.crushCost:Q.b.box?0:X.grabCost:0);if(b){let t=Z.res;Z.res=Math.max(0,t-b*e),g2(t-Z.res),Z.res||n4()}}else if(zy)l4(e);else{Cg(Z,X.resRecharge,e);let t=Z.y>S2()+.01||Z.vy>0?X.airCtl:r.mag>.15?X.accel:X.brake,n=1-Math.exp(-t*e),i=r.mag>.15?X.speed:0;Z.vx+=(r.x*i-Z.vx)*n,Z.vz+=(r.z*i-Z.vz)*n;let a=Z.x,o=Z.z;[Z.x,Z.z]=mf(Z.x+Z.vx*e,Z.z+Z.vz*e,Math.min(Z.y,2),X.body),[Z.x,Z.z]=Lf(Z.x,Z.z,Z.y,X.body,Py);let s=e>0?Math.hypot(Z.x-a,Z.z-o)/e:0;Z.moving=s>.35,Z.walk+=e*11*s/X.speed,Z.lit=jd(Z.x,Z.z,Z.y);let c=S2(),l=Z.vy===0&&Xu(ud(Z.x,Z.z))&&Z.y-c<.25,u=Z.y;Z.vy-=X.gravity*i2.weigh(Z)*e,Z.y+=Z.vy*e,(Z.y<=c||l)&&(Z.y>c-.5||Xu(ud(Z.x,Z.z)))&&(Z.y=c,Z.vy=0);let d=i2.fall(u-Z.y,Z.vy===0);if(i2.want){if(Z.vy===0&&(i2.want=!1,_4(`shadow`),Z.liquid))return;let e=ff(Z.x,Z.z,Z.y,X.body,Z.vx,Z.vz);if(e)return g4(e,!0)}d&&(Z.hp=Math.max(0,Z.hp-d),Z.inv=1.2,m_(`Caduta: -${d}`)),Z.y===0&&ud(Z.x,Z.z)===`.`&&(Z.safe={x:Math.floor(Z.x)+.5,z:Math.floor(Z.z)+.5}),ud(Z.x,Z.z)===`S`&&(J===Lu.from?Z.y>6.7-.6:Z.y<-1.2)&&O2(J===Lu.from?1:-1),Z.y<-1.6&&y2()&&O2(-1),Z.y<-5&&(i2.want=!1,Z.hp-=X.blow,Z.x=Z.safe.x,Z.z=Z.safe.z,Z.y=0,Z.vy=0,Z.inv=1)}let[a,o]=Zu(Vu.f,Vu.u,Vu.d),s=e=>e.y<.3&&e.y>-.02&&Math.max(Math.abs(e.x-a),Math.abs(e.z-o))<Vu.r,c=[...Vy[Vu.from].crates,...Vy[Vu.from].enemies].some(s)||J===Vu.from&&!Z.liquid&&s(Z);if(E4?Cu.exitOpen||(Cu.exitOpen=!0,R4.exit.forEach(e=>e.obj.visible=!1)):c!==Cu.exitOpen&&(Cu.exitOpen=c,m_(c?`In alto, l'uscita si apre`:`L'uscita si richiude`),R4.exit.forEach(e=>e.obj.visible=!c)),R4.plate(c,e),!Z.liquid&&ud(Z.x,Z.z)===`R`&&pd(Z.x,Z.z)>Bu.len-.5)return L4();if(!a2||a2.i>1){let t=Uu.x-Wu,n=Gu-Uu.x,r=t>0&&t<.45?-.7:n>0&&n<.45?.7:0;Uu.v+=(r-Uu.v)*(1-Math.exp(-8*e)),!r&&Math.abs(Uu.v)<.02&&(Uu.v=0),Uu.v&&b2(e)}for(let t of[...Py])t.cool-=e,t.hit-=e,t.dead&&(t.dead.t+=e),Q?.b!==t&&(zf(t,!1,Py,e),t.tube&&t.vy<-2&&t.y<1.6&&t.y>-.1&&v2(t),t.fell&&(t.tube?.fresh&&(t.fell=void 0,t.tube.fresh=!1),G2(t)),q2(t,t.vx,t.vz)),t.y<-7&&Object.assign(t,{x:t.hx,z:t.hz,y:0,vx:0,vy:0,vz:0,hp:t.hpMax});let l=[d3(),...f4(J)];for(let t of[...Ny]){if(t.hit-=e,t.atk-=e,t.cool-=e,t.stun-=e,t.mire&&(t.sunk||t.y<-.05)&&(t.mire=!1),t.mire&&(t.vx=t.vz=0),Q?.b===t){t.walk=0;continue}if(zf(t,!1,Py,e),t.fell&&(G2(t),t.hp<=0)||(q2(t,t.vx+(t.walk?t.wx:0),t.vz+(t.walk?t.wz:0)),!Ny.includes(t)))continue;if(t.y<-7){e4(t,Vy[J],!0);continue}if(t.y<0||t.y>.05&&hd(t.x,t.z)<t.y-.05||t.stun>0){t.walk=0;continue}e2?t.walk=0:Op(t,Ny,Py,l,e,e=>m_(e.bait?`Ha visto l'esca: chiama gli altri!`:`Ti ha visto: chiama gli altri!`));let n=Math.hypot(Z.x-t.x,Z.z-t.z);!Z.liquid&&!zy&&n<.6&&Z.y<.8&&Z.inv<=0&&Td(t.x,t.z,Z.x,Z.z)&&d4(t,Z)&&(Z.hp-=X.blow,Z.inv=1.2,t.atk=.5,t.fx=Z.x-t.x,t.fz=Z.z-t.z,t.mind.ang=Math.atan2(t.fz,t.fx))}Ly?.fl===J&&u4(Ny,Py,e),Ly?.gone&&(Ly.gone+=e)>.4&&(Ly=null),p3(e),f3(Ny),Z.hp<=0&&(Yy=`SEI STATO SCONFITTO`)}var l3=()=>Z.moving||!!Q||!!a2||!!Uy||!!Fy;function u3(e){if(!Z.water)return;let t=Tu.find(t=>!t.off&&!t.gone&&Math.hypot(e.x-t.x+b3[t.face][0]*.5,(e.y-1.5)*.8,e.z-t.z+b3[t.face][1]*.5)<.45);if(t)t.off=!0;else if(!Ny.some(t=>t.mind.torch===1&&Math.abs(t.y-e.y)<.6&&Math.hypot(t.x-e.x,t.z-e.z)<.4&&Ep(t,Z.x,Z.z)))return;Z.water=!1,m_(`L'acqua spegne la fiamma`)}function d3(){if(zy)return{x:Z.x,z:Z.z,human:!1,pts:[{x:Z.x,y:.1,z:Z.z}],seen:!1,noisy:!1};let e=!Z.liquid,t=Z.chain,n=t.findIndex(e=>e.hole),r=n<0?t.length-1:n,i=e?[{x:Z.x,y:Z.y+1,z:Z.z}]:[t[0],t[r],...m3(6)].map(e=>({x:e.x+e.nx*.1,y:e.y+.1,z:e.z+e.nz*.1}));return{x:Z.x,z:Z.z,human:e,pts:i,seen:e||l3(),noisy:e&&(Z.moving||Z.vy!==0||Z.act?.k===`melee`)}}var f3=e=>kd.splice(0,kd.length,...e.filter(e=>e.mind.torch===1&&e.y>-1));function p3(e){let t=J,n=!1;for(let t of Ip)t.hit-=e;Au.forEach((r,i)=>{let a=Vy[i];if(i!==t&&!e2){ju(i);for(let t of[...a.enemies])t.stun-=e,t.hit-=e,t.cool-=e,zf(t,!1,a.crates,e),t.fell=void 0,t.y<-1.6&&y2()?(U2(t),n=!0):t.y<-7?e4(t,a,!0):t.stun>0||t.y<0||t.y>.05&&hd(t.x,t.z)<t.y-.05?t.walk=0:Op(t,a.enemies,a.crates,f4(i),e,()=>{});Ly?.fl===i&&(f3(a.enemies),u4(a.enemies,a.crates,e))}for(let[n,o]of r.doors){let s=n%22+.5,c=Math.floor(n/22)+.5,l=[...a.enemies,...a.crates,...i===t&&!Z.liquid?[Z]:[]].some(e=>Math.max(Math.abs(e.x-s),Math.abs(e.z-c))<.8);o-e>0||l?r.doors.set(n,l?Math.max(o-e,.5):o-e):r.doors.delete(n)}}),J!==t&&ju(t),n&&w2()}var m3=e=>Z.act?.k===`in`?[]:z4.drops.filter((t,n)=>n%e===0&&!t.coil);function h3(e,t,n,r,i,a){let o=Q,s=o.b,c=af(e),l=c-i,u=s.mire?0:s.pull,d=n[o.end],f=n[1-o.end];if(o.free>0&&t[o.end]||!t[0]&&!t[1])return C2();if(o.t+=a,o.free=t[o.end]?0:o.free+a,$&&!s.mire&&X2(o,t[0],d,r[0],r[1],l,a))return;let p=t[o.end]?d.x:0,m=t[o.end]?d.z:0,[h,g]=Pf(e,o.end,s),_=o.squeeze?.35:.5;u2=t[0]&&t[1]&&d.mag>.3&&f.mag>.3?f2(-(d.x*h+d.z*g)/d.mag,(f.x*h+f.z*g)/f.mag):0,d2={e:{x:s.x,y:s.y,z:s.z,nx:0,ny:1,nz:0},d:[-h,0,-g],r:s.r};let v=t[0]&&t[1]&&d.mag>.5&&f.mag>.5&&c>i-(o.squeeze?.3:.08)&&-(d.x*h+d.z*g)/d.mag>_&&(f.x*h+f.z*g)/f.mag>_,y=s.box&&o.strain>.5;o.squeeze=v&&(s.box||!Z.lit)||y,v&&!o.squeeze&&m_(`In luce non puoi stritolare un nemico`),o.tight+=(+!!o.squeeze-o.tight)*Math.min(1,a*6),v?p=m=0:(l>0||!t[o.end]&&c>s.r+.6)&&(p+=h,m+=g);let b=Math.max(1,Math.hypot(p,m)),x=Math.min(1,a*9);s.vx+=(p/b*u-s.vx)*x,s.vz+=(m/b*u-s.vz)*x;let S=zf(s,!0,Py,a);if(Nf(e,o.end,s),o.strain=(y||!o.squeeze)&&l>.2&&Math.hypot(p,m)>.6&&S<.3?o.strain+a:0,x2(s.x,s.z)<0)return C2(9);if(o.strain>.8&&!s.box)return m_(`La presa si spezza`),C2();if(o.free>.25&&c<s.r+.7||o.free>2)return C2()}function g3(e){let t=e.mind,n=t.pick>0;return!n&&(t.torch||t.mode!==`fetch`||t.work<=0)?null:[10+(e.dir<4?0:1),n?Math.min(8,4+Math.floor((1-t.pick/ap)*5)):Math.min(3,Math.floor(t.work/ip*4))]}function _3(e){let t=!!e.mind.torch||!!g3(e);if(e.actor.mesh.visible=!t,!t)return e.held&&(e.held.mesh.visible=e.held.actor.mesh.visible=!1),e.actor;if(!e.held){let t=vu(q.torcia_mano),n=new Yi(.8,.45);t.repeat.set(.1,.375),t.offset.y=.625,n.translate(.06875,.17,0),e.held={actor:new xu({img:q.z_uomo_torcia,cw:158,ch:158,ax:79,ay:120,px:1.5},Ay),tex:t,mesh:new G(n,new Hr({map:t,transparent:!0,alphaTest:.1}))},Ay.add(e.held.mesh)}return e.held.actor.mesh.visible=!0,e.held.actor}var v3=e=>{e.held?.actor.mesh.removeFromParent(),e.held?.mesh.removeFromParent()};function y3(e,t,n,r){let{mesh:i,tex:a}=e.held,o=T1[n][r],s=1.5/64;if(!(i.visible=!!o&&e.mind.torch===1))return;let c=Math.sin($y),l=Math.cos($y),u=o[0]*s;i.position.set(t.x+u*l+.03*c,t.y+o[1]*s*1.15,t.z-u*c+.03*l),i.rotation.y=$y,a.offset.x=(1+Math.floor(Zy*11+e.hx)%8)/10}var b3=[[0,1],[1,0],[0,-1],[-1,0]];function x3(e){let t=Z.x,n=Z.z,r=e=>(t-11)*b3[e][0]+(n-11)*b3[e][1];if(ud(t,n)===`R`)Qy=Bu.f;else for(let e=0;e<4;e++)r(e)>r(Qy)+1.5&&(Qy=e);let i=Qy*Math.PI/2+Math.PI/4;i+=2*Math.PI*Math.round(($y-i)/(2*Math.PI)),$y+=(i-$y)*Math.min(1,e*4),t2.lerp(new U(t,(Xu(ud(t,n))?Z.y:Math.max(0,Z.y)*(Z.liquid?.9:.5))+.8,n),Math.min(1,e*8));let a=Math.atan(Math.SQRT1_2),o=Math.sin($y),s=Math.cos($y);jy.position.set(t2.x+o*Math.cos(a)*40,t2.y+Math.sin(a)*40,t2.z+s*Math.cos(a)*40),jy.lookAt(t2),Jy&&(jy.position.y+=Pg(Jy.t));let c=e=>({x:e.x,y:e.y+1,z:e.z,r:-.62});Qp(jy,[...Z.liquid?[Z.chain[0],Z.chain[Z.chain.length-1]].map(e=>({x:e.x,y:e.y,z:e.z,r:.45})):[c(Z)],...Ny.map(c),...Ly?.fl===J?[c(Ly)]:[],...Tu.filter(e=>!e.off&&!e.gone).map(e=>({x:e.x-b3[e.face][0]*.47,y:1.65,z:e.z-b3[e.face][1]*.47,r:.55}))],t2);for(let r of R4.blocks){let i=r.x-t,a=r.z-n,c=i*o+a*s,l=Math.abs(i*s-a*o),u=r.c!==`P`&&Z.y<1.5&&c>.4&&l<1.3&&r.h>.72*(c-.6)?.3:1;for(let t of r.mats)t.opacity+=(u-t.opacity)*Math.min(1,e*9),t.opacity>.985&&(t.opacity=1),t.depthWrite=t.opacity===1}R4.update(Zy,e,Z);let l=(e,t,n)=>jd(e,t)?n.setRGB(1.5,1.25,1.05):n.setRGB(.75,.72,.9),u=new Fn,d=Z.act,f=!!d&&d.k!==`melee`,p=Z.hp>0&&Z.inv>0&&(Z.inv*20|0)%2?.45:1;V4.alpha=Z.liquid&&!f||zy&&!ph(zy).show?0:p*i2.fade(Z),U4=y4(Z.fx,Z.fz,U4),V4.drip=i2.drip,V4.show(W4=i2.pose(Z,!Z.liquid&&(Z.vy>0||Z.y>S2()+.03),!!zy),U4),V4.sail(i2.sail,U4);let m=.16,h=(e,t,n)=>new U(e+o*Math.cos(a)*m,t+Math.sin(a)*m,n+s*Math.cos(a)*m),g=new U(o*Math.cos(a),Math.sin(a),s*Math.cos(a));V4.place(d?.k===`in`?i2.wall?h(i2.wall.x,i2.wall.y,i2.wall.z):h(Z.chain[0].x,Z.chain[0].y,Z.chain[0].z):h(Z.x,Z.y,Z.z),$y),V4.lit(Z.lit);for(let t of Ny){t.atk<=0&&(t.dir=y4(t.fx,t.fz,t.dir));let n=t.atk>0?[t.fx*s-t.fz*o>0?8:9,1+Math.min(7,Math.floor((.5-t.atk)/.5*8))]:g3(t)??[t.dir,t.walk?1+Math.floor(t.walk)%8:0],r=_3(t);r.frame(n[0],n[1]);let i=Q?.b===t?Math.sin(Zy*38)*(.012+.035*Q.tight):0;t.deep=(t.deep??0)+(+!!t.mire-(t.deep??0))*Math.min(1,e*9);let a=h(t.x+i*s,t.y-.5*t.deep,t.z-i*o);r.place(a,$y,!1),r.mesh.scale.y=1.15,r.setLight(t.hit>0?u.setRGB(3,3,3):l(t.x,t.z,u)),t.held&&r===t.held.actor&&y3(t,a,n[0],n[1])}let _=Ny.filter(e=>e.mire&&e.y>-.05).map(e=>({key:e,x:e.x,y:e.y,z:e.z,r:.46}));zy&&_.push(...hh(zy)),By.update(_,Zy,e),Vy.forEach((e,t)=>{if(t!==J)for(let t of e.enemies)t.held&&(t.held.mesh.visible=t.held.actor.mesh.visible=!1)});let v=Ly&&Ly.fl===J;H4.actor.mesh.visible=!!v,Ly&&v&&(Ly.row=y4(Ly.fx,Ly.fz,Ly.row),H4.actor.show(Ly.shot,Ly.row),H4.actor.place(h(Ly.x,Ly.y,Ly.z),$y),H4.u.uTime.value=Zy,H4.u.uFade.value=Math.min(1,Ly.gone/.4)),Hy.tick(Xy?0:e),Vy.forEach((e,t)=>{for(let n of e.left){if(n.mesh.visible=t===J,t!==J)continue;let e=Jy?.b===n?Mg(Jy.t):0;n.mesh.rotation.y=$y-Math.PI/4,n.mesh.position.set(n.x,n.y+e,n.z),e&&n.mesh.position.addScaledVector(g,1.3),n.mesh.scale.setScalar(e?Ng(Jy.t):1),n.mesh.renderOrder=e?8:0,n.food&&(n.mesh.material.emissiveIntensity=.4+.25*Math.sin(Zy*4+n.x))}});for(let e of Py){if(e.item){let t=Math.sin(Zy*45)*(Q?.b===e?.006+.025*Q.tight:0);e.mesh.position.set(e.x+t,e.y,e.z-t),e.mesh.rotation.y=$y-Math.PI/4;for(let t of e.item.mats)t.emissiveIntensity=e.hit>0?1.4:.1;continue}let t=Q?.b===e?Q.tight:0,n=Math.sin(Zy*45)*.015*t;if(e.dead){let t=e.dead;t.dir=y4(t.fx,t.fz,t.dir),t.actor.frame(t.dir,Math.min(6,Math.floor(t.t/.7*Q2)));let r=Jy?.b===e?Mg(Jy.t):0,i=h(e.x+n,e.y+r,e.z-n);r&&i.addScaledVector(g,1.3),t.actor.mesh.renderOrder=r?8:0,t.actor.place(i,$y,!1);let a=r?Ng(Jy.t):1;t.actor.mesh.scale.set(a,1.15*a,1),t.actor.setLight(e.hit>0&&t.t>.3?u.setRGB(3,3,3):l(e.x,e.z,u));continue}let r=Jy?.b===e?Mg(Jy.t):0,i=r?Ng(Jy.t):1;e.mesh.position.set(e.x+n,e.y+hf/2+r,e.z-n),r&&e.mesh.position.addScaledVector(g,1.3),e.mesh.scale.set(i*(1-.05*t),i*(1+.03*t),i*(1-.05*t)),e.tube.piece.tick(Zy),e.mesh.traverse(e=>e.renderOrder=r?8:0);for(let t of e.tube.piece.mats)t.emissive.set(e.hit>0?0xffffff:0x9a7a5c)}let y=Jy&&Z.chain[Jy.end?Z.chain.length-1:0];G4.draw(y?new U(y.x,y.y,y.z):null,g,$y,Jy?.t??0,1,Z.lit?u.setRGB(2.4,2.1,1.9):u.setRGB(1.9,1.8,2)),B4(Ny.filter(e=>e.y>-.1&&e.stun<=0&&Q?.b!==e),n_),n2+=((Z.liquid?l3():Z.moving)?1-n2:-n2)*Math.min(1,e*6),z4.ferry();let b=P2()&&M2();z4.hole(!!$?.far,$?.far&&!$.e.ny?$.far:void 0,b?{...$.far,y:0}:void 0,$y,Zy,b&&Q?.lift?Math.max(0,ku-Q.b.y-.5):0,Math.min(5,Math.max(2.2,ku-jy.top*1.2+1.7))),z4.drink(Z.water,e),z4.grow(Z.max/X.resMax*(Jy?1.45:1),e),z4.update(Z.liquid,Z.chain,Iy[0]&&Iy[1]?0:Z.anchor,X.stretchMax*Z.res/X.resMax,Zy,n2,Xy||Yy?0:e,Q,p2()),o3.forEach((e,t)=>e.mesh.visible=r_&&t===J),o3[J]?.face($y),ky.render(Ay,jy)}async function S3(){await _u([...Xl,`walls`,`floors`,`slabs`,`torce`,`torcia_mano`,`z_uomo_torcia`,`ragno`,`ragno_zampa`,`tela`,`scintille`,`door`,`z_uomo8`,`z_donna8`,`z_uomo_morte`,`z_donna_morte`,`fauci`,`tubo`,`c_tessera`,`c_oggetti`,`c_torre`]),R4=bm(Ay),z4=ah(Ay,Ad),B4=Am(Ay),V4=new ru(Ay,Xl.map(e=>q[e])),H4=Zm(V4,Ay),s3(),G4=Fg(Ay),By=_h(Ay),q4(),M4=Oy({scene:Ay,camera:jy,renderer:ky,CFG:X,hero:V4,body:i2,lure:H4,maw:G4,book:()=>{if(C4)return m_(`Con la scorciatoia non si salva`);m_(e3()?`Partita salvata`:`Questo browser non permette di salvare`),$4=!0,t.show(`libro`)},say:m_,toSilo:()=>{N4=j4,D4=`new`,j4.enter(Z,`citta`)}}),j4=x1({scene:Ay,camera:jy,renderer:ky,CFG:X,hero:V4,body:i2,lure:H4,maw:G4,pools:By,say:m_,senses:()=>n_}),__({action:m4,restart:q4,resize:My,menu:()=>t.open?t.close():t.show(`pausa`)});let e=M1(ky),t=H1(ky,{on:e=>{Xy=e,e||($4=!1)},saved:()=>T4()&&!!Z4(),fresh:i3,short:()=>x4?null:C4?b4.name:`NO`,toggle:a3,buy:e=>{xg(e,Z),Z4()&&t.page===`crescita`&&$4&&e3()},status:()=>`VITA ${Math.round(Z.hp)}/${X.hpMax}  X ${hg.x}  TESSERE ${Hg.size}`}),n=performance.now(),r=i=>{requestAnimationFrame(r);let a=performance.now(),o=i-n,s=Math.max(0,Math.min(.033,(i-n)/1e3));n=i,!Xy&&!Yy&&(Zy+=s,N4?(N4.update(s,O4()),Yy=N4.over,N4===j4&&(j4.boss.mode===`dead`&&(E4=!0),j4.leaving&&(j4.leaving===`torre`?F4():I4()))):c3(s)),N4?N4.render(Xy||Yy?0:s):x3(s),t.draw(i/1e3,s),e.draw(Z.liquid,(N4?N4.combo:Ry).live(),i/1e3,Xy?0:s,{hp:Z.hp/X.hpMax,res:Z.res,resMax:Z.max},t.open?t.page===`tasti`?`keys`:`none`:`all`,t.held),R_({x:hg.x,grow:_g(),where:N4?N4.where():o3[J]?.where(Z.x,Z.z)??``,hp:Z.hp,hpMax:X.hpMax,res:Z.res,resMax:Z.max,liquid:Z.liquid,lit:Z.lit,over:Yy&&Z.hp<=0&&!i2.gone?``:Yy,prey:N4?N4.prey():!!z2(),boss:N4===j4&&j4.boss.hp>0?{k:j4.boss.hp/Lg.hp,legs:j4.boss.legs.filter(e=>e.up).length,down:j4.boss.mode===`down`?j4.boss.down:0,stun:j4.boss.stun}:void 0,pinned:N4?N4.pin?`bloccato${N4.pin.open?` · buco aperto`:``} · levetta destra: sblocca`:``:$?`bloccato${$.far?` · buco aperto`:``} · levetta destra: ${M2()?`passa`:`sblocca`}${$.far&&$.e.ny?` · doppio tocco a sinistra: ${M2()?`risali`:`scendi`}`:``}`:``,bars:Yy?[]:N4?N4.bars():[...Ip.filter(e=>e.fl===J&&e.hp>0&&(e.hp<e.hpMax||a2&&c2(a2)?.pipe===e.k)).map(e=>({...e,flat:!0,box:!1})),...Ly&&!Ly.gone&&Ly.fl===J&&Ly.hp<Ly.hpMax?[{...Ly,flat:!1,box:!1}]:[],...[...Ny,...Py].filter(e=>e.y>-.5&&(e.hp<e.hpMax||Q?.b===e)),...p4().map(([e,t])=>({x:e,y:0,z:t,hp:Nu(e,t),hpMax:60,flat:!1,box:!1})).filter(e=>e.hp>0&&e.hp<e.hpMax)].map(e=>{let t=new U(e.x,e.y+(e.flat?.75:e.box?(`hh`in e&&e.hh||.68)+.42:2.35),e.z).project(jy);return{x:(t.x+1)/2,y:(1-t.y)/2,k:e.hp/e.hpMax}})},s,t.open),L_(o,performance.now()-a,ky.domElement)};requestAnimationFrame(r),S4?L4():r3(),t.show(),window.__g={get at(){return N4?N4===j4?`silo`:M4.name:`torre`},get left(){return Vy[J].left},grow:hg,save:e3,CFG:X,combo:Ry,pads:e,title:t,get dive(){return zy},get lure(){return Ly},pipes:Ip,toFloor:T2,piece(e,t,n=1){let r=_2(Ip[n]);return Object.assign(r,{x:e,z:t,y:0,hx:e,hz:t}),r.tube.fresh=!1,Py.push(r),r},domes:Ad,get shade(){return z4},get meal(){return Jy},overDrain:k2,raft:Uu,get hook(){return a2},poleWinding:Yf,get silo(){return j4},get city(){return M4},get arena(){return N4===j4},enterSilo:L4,get calm(){return e2},set calm(e){e2=e},inCone:vp,KINDS:tp,floors:Au,brands:kd,get P(){return Z},get floor(){return J},get decoy(){return Ly},get enemies(){return Ny},get crates(){return Py},get grab(){return Q},get pin(){return $},get dash(){return Uy},get people(){return Vy},get through(){return M2()},winding:Af,get over(){return Yy},get exitOpen(){return Cu.exitOpen},get dir(){return U4},get face(){return Qy},grid:Su,torches:Tu,collide:mf,get drops(){return z4.drops},get yaw(){return $y},action:m4,input:x_}}S3();